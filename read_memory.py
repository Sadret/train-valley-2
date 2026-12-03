"""Read the level that is loaded in the running Train Valley 2 from the
game's memory: its factories with their inputs and outputs and the amounts
its stations demand, and open them in the web app, served from this
repository.

The game runs on Unity's Mono runtime and keeps the level in a managed
object, Client.Game._instance._controller._model (Shared.Model.TVModel):

  LevelObjectsModel.Productions  factories: RequiredResources, ProducingResource(s)
  LevelObjectsModel.Cities       stations: Quests, a resource and a count each
  LevelObjectsModel.Objects      all objects, by the same ids: PrefabId, Cell

The parameters of each prefab, among them its special mechanics (customs,
warehouse, market, ...), are in Client.Game._instance._synchronizedConfiguration.

Like Cheat Engine, the script only reads the game's memory
(ReadProcessMemory). It starts at the root domain, which the Mono runtime
exports through mono_get_root_domain, and follows Mono's own bookkeeping: the
domain's assemblies, an image's class cache, a class's static fields and the
field offsets of an object's class. So the game's classes and fields are
found by name and none of their offsets are hard-coded, only those of Mono's
structures, which depend on the Unity version (2021.3, 64 bit).

The web app's restrictions apply: only factories are kept (plain ones,
markets, decompositors, colour stations and those with level specific
requirements), not cities (no inputs, only people as output), storage (one
input, the same as the only output) or colour sources (no inputs, only
colours as outputs, e.g. colour stations). People as input becomes the factory's
"needs people" flag, electricity its "needs power" flag; as outputs they are
left out, e.g. the people of a decompositor. Factories with resources the app
does not know are skipped. Amounts are the sums over all quests, and only
those of resources of the factories are passed on.

Usage:
  python read_memory.py [--json level.json] [--print | --app-url URL]
"""

import argparse
import ctypes
import functools
import http.server
import json
import re
import struct
import webbrowser
from collections import Counter
from ctypes import wintypes
from pathlib import Path
from urllib.parse import urlencode

APP_DIR = Path(__file__).resolve().parent
EXE = "TrainValley2.exe"
MONO_DLL = "mono-2.0-bdwgc.dll"
ASSEMBLY = "Assembly-CSharp"

# Offsets into Mono's structures for Unity 2021.3, 64 bit, found by inspecting
# the running game; they follow the definitions in Unity's fork of Mono.
DOMAIN_ASSEMBLIES = 0xA0  # MonoDomain.domain_assemblies, GSList of MonoAssembly*
ASSEMBLY_NAME = 0x10  # MonoAssembly.aname.name
ASSEMBLY_IMAGE = 0x60  # MonoAssembly.image
IMAGE_CLASS_CACHE = 0x4D0  # MonoImage.class_cache, MonoInternalHashTable
HASH_SIZE, HASH_TABLE = 0x18, 0x20  # MonoInternalHashTable.size, .table
CLASS_KIND = 0x1B  # MonoClass.class_kind
CLASS_PARENT = 0x30
CLASS_NESTED_IN = 0x38
CLASS_NAME = 0x48
CLASS_NAMESPACE = 0x50
CLASS_VTABLE_SIZE = 0x5C
CLASS_ELEMENT_SIZE = 0x90  # MonoClass.sizes.element_size, for array classes
CLASS_FIELDS = 0x98  # MonoClassField[]
CLASS_RUNTIME_INFO = 0xD0  # MonoClassRuntimeInfo: max_domain, domain_vtables[]
CLASS_GENERIC_CLASS = 0xF0  # MonoClassGenericInst.generic_class, container class first
CLASS_FIELD_COUNT = 0x100  # MonoClassDef.field_count
CLASS_NEXT_CACHE = 0x108  # MonoClassDef.next_class_cache
KIND_DEF, KIND_GTD, KIND_GINST = 1, 2, 3
FIELD_SIZE = 0x20  # MonoClassField: type, name, parent, offset
TYPE_ATTRS = 0x08  # MonoType.attrs, the field's flags
FIELD_STATIC = 0x10
RUNTIME_INFO_VTABLES = 0x08
VTABLE_SLOTS = 0x48  # MonoVTable.vtable[]; the static data follows the methods
OBJECT_HEADER = 0x10  # vtable, sync; included in field offsets, also of structs
STRING_LENGTH, STRING_CHARS = 0x10, 0x14
ARRAY_LENGTH, ARRAY_DATA = 0x18, 0x20

# Shared.Model.ResourceType by value, named as the web app's resources and
# icons; workers are "people", the colours are lettered colour badges that
# colour stations produce.
RESOURCES = [
    "airplanes", "boards", "bricks", "building_materials", "canned_goods", "natural_rubber", "car", "coal",
    "computers", "copper_ingots", "copper_ore", "jewelry", "appliances", "fuel", "furniture", "glass",
    "gold_ingots", "gold_ore", "goods", "grain", "tools", "iron_ore", "cattle", "machine_tools", "microchips",
    "oil", "people", "polymers", "rockets", "processed_rubber", "sand", "steel_slabs", "steel_plates", "uranium",
    "wire", "logs", "electricity", "glue", "paper", "books", "engineers", "bonds", "dynamite", "money",
    "colour_a", "colour_b", "colour_c", "colour_d", "colour_e", "colour_f", "colour_g", "colour_h", "candy",
    "chocolate", "christmas_tree", "present", "teddy_bears", "toys", "bats", "pumpkin", "spider",
    "black_potion", "blue_potion", "green_potion", "red_potion", "violet_potion", "yellow_potion", "tank",
    "buses", "vans", "truck", "diamonds", "kimberlite", "fish", "torch", "potato", "buggy", "cyber_crystal",
    "artifact", "letter", "candle", "snow_globe", "snowman", "elf", "cocoa", "cameras", "cheese", "cheesecake",
    "electric_motors", "honey", "lightning_juice", "medical_kits", "milk", "chemical_suit", "radios", "robots",
    "textiles", "mecha_cow", "ice_cream", "garland", "fireworks", "duct_tape", "paper_clips", "mirrors",
    "magnets", "chewing_gum", "hot_drink", "soup", "player_log", "consoles", "manga", "ramen",
]

# Shared.Model.ProductionObjectSpecialMechanics by value; values with
# HYPERLOOP set are hyperloop stations.
MECHANICS = [
    "none", "long non-controllable train", "customs", "market", "exploding mountain", "kings cross", "hogwarts",
    "ushuaia", "paid drive-through", "one-way drive-through", "embargo station", "custom requirements",
    "colour station", "decompositor", "warehouse", "counted drive-through", "fast track", "gates",
    "incremental paid drive-through", "time freeze", "booster", "short non-controllable train",
    "cloning facility",
]
HYPERLOOP = 0x1000
FACTORY_MECHANICS = {"none", "custom requirements", "market", "decompositor", "colour station"}
FLAGS = ("people", "electricity")  # what factories need, not resources in the web app

k32 = ctypes.WinDLL("kernel32", use_last_error=True)
psapi = ctypes.WinDLL("psapi", use_last_error=True)
k32.OpenProcess.restype = wintypes.HANDLE
k32.OpenProcess.argtypes = [wintypes.DWORD, wintypes.BOOL, wintypes.DWORD]
k32.CloseHandle.argtypes = [wintypes.HANDLE]
k32.QueryFullProcessImageNameW.argtypes = [wintypes.HANDLE, wintypes.DWORD, wintypes.LPWSTR,
                                           ctypes.POINTER(wintypes.DWORD)]
k32.ReadProcessMemory.argtypes = [wintypes.HANDLE, ctypes.c_void_p, ctypes.c_void_p, ctypes.c_size_t,
                                  ctypes.POINTER(ctypes.c_size_t)]
psapi.EnumProcesses.argtypes = [ctypes.POINTER(wintypes.DWORD), wintypes.DWORD, ctypes.POINTER(wintypes.DWORD)]
psapi.EnumProcessModulesEx.argtypes = [wintypes.HANDLE, ctypes.POINTER(ctypes.c_void_p), wintypes.DWORD,
                                       ctypes.POINTER(wintypes.DWORD), wintypes.DWORD]
psapi.GetModuleFileNameExW.argtypes = [wintypes.HANDLE, ctypes.c_void_p, wintypes.LPWSTR, wintypes.DWORD]
PROCESS_QUERY_LIMITED_INFORMATION = 0x1000
PROCESS_QUERY_INFORMATION = 0x0400
PROCESS_VM_READ = 0x0010
LIST_MODULES_ALL = 3


class Process:
    """Read-only access to the memory of a running program (Windows only)."""

    def __init__(self, exe):
        pids, size = (wintypes.DWORD * 8192)(), wintypes.DWORD()
        psapi.EnumProcesses(pids, ctypes.sizeof(pids), ctypes.byref(size))
        for pid in pids[:size.value // ctypes.sizeof(wintypes.DWORD)]:
            if Path(self.image_name(pid)).name.lower() == exe.lower():
                self.handle = k32.OpenProcess(PROCESS_QUERY_INFORMATION | PROCESS_VM_READ, False, pid)
                if not self.handle:
                    raise OSError(ctypes.get_last_error(), f"cannot read the memory of {exe}")
                return
        raise SystemExit(f"{exe} is not running")

    @staticmethod
    def image_name(pid):
        handle = k32.OpenProcess(PROCESS_QUERY_LIMITED_INFORMATION, False, pid)
        if not handle:
            return ""
        try:
            name, size = ctypes.create_unicode_buffer(1024), wintypes.DWORD(1024)
            return name.value if k32.QueryFullProcessImageNameW(handle, 0, name, ctypes.byref(size)) else ""
        finally:
            k32.CloseHandle(handle)

    def read(self, address, size):
        buffer, done = ctypes.create_string_buffer(size), ctypes.c_size_t()
        if not k32.ReadProcessMemory(self.handle, address, buffer, size, ctypes.byref(done)) or done.value != size:
            raise MemoryError(f"cannot read {size} bytes at {address:#x}")
        return buffer.raw

    def u8(self, address):
        return self.read(address, 1)[0]

    def u16(self, address):
        return struct.unpack("<H", self.read(address, 2))[0]

    def i32(self, address):
        return struct.unpack("<i", self.read(address, 4))[0]

    def u32(self, address):
        return struct.unpack("<I", self.read(address, 4))[0]

    def ptr(self, address):
        return struct.unpack("<Q", self.read(address, 8))[0]

    def cstr(self, address, limit=1024):
        data = b""
        while b"\0" not in data and len(data) < limit:
            data += self.read(address + len(data), 16)
        return data.split(b"\0")[0].decode("utf-8", "replace")

    def module(self, filename):
        """Base address of the loaded module with this file name."""
        modules, size = (ctypes.c_void_p * 2048)(), wintypes.DWORD()
        psapi.EnumProcessModulesEx(self.handle, modules, ctypes.sizeof(modules), ctypes.byref(size), LIST_MODULES_ALL)
        for base in modules[:size.value // ctypes.sizeof(ctypes.c_void_p)]:
            path = ctypes.create_unicode_buffer(1024)
            psapi.GetModuleFileNameExW(self.handle, base, path, 1024)
            if Path(path.value).name.lower() == filename.lower():
                return base
        raise SystemExit(f"{filename} is not loaded, is this a Mono build of the game?")

    def export(self, base, name):
        """Address of an exported function of the module at base, from its
        export directory (PE32+), which is mapped along with the module."""
        directory = base + self.u32(base + self.u32(base + 0x3C) + 0x88)
        count, functions, names, ordinals = struct.unpack("<IIII", self.read(directory + 0x18, 16))
        for i in range(count):
            if self.cstr(base + self.u32(base + names + 4 * i)) == name:
                return base + self.u32(base + functions + 4 * self.u16(base + ordinals + 2 * i))
        raise KeyError(name)


class Mono:
    """Classes and objects of the Mono runtime in a process."""

    def __init__(self, process):
        self.p = p = process
        get_root_domain = p.export(p.module(MONO_DLL), "mono_get_root_domain")
        code = p.read(get_root_domain, 8)  # mov rax, [rip + disp32]; ret
        if code[:3] != b"\x48\x8b\x05" or code[7] != 0xC3:
            raise SystemExit(f"unexpected mono_get_root_domain ({code.hex()}), another Mono version?")
        domain = p.ptr(get_root_domain + 7 + struct.unpack_from("<i", code, 3)[0])
        self.images = {}
        node = p.ptr(domain + DOMAIN_ASSEMBLIES)
        while node:
            assembly, node = p.ptr(node), p.ptr(node + 8)
            self.images[p.cstr(p.ptr(assembly + ASSEMBLY_NAME))] = p.ptr(assembly + ASSEMBLY_IMAGE)
        self._fields = {}

    # classes

    def class_name(self, klass):
        name = self.p.cstr(self.p.ptr(klass + CLASS_NAME))
        outer = self.p.ptr(klass + CLASS_NESTED_IN)
        if outer:
            return f"{self.class_name(outer)}/{name}"
        namespace = self.p.cstr(self.p.ptr(klass + CLASS_NAMESPACE))
        return f"{namespace}.{name}" if namespace else name

    def find_class(self, assembly, name):
        """The loaded class with this full name, e.g. Client.Game."""
        p, image = self.p, self.images[assembly]
        table = p.ptr(image + IMAGE_CLASS_CACHE + HASH_TABLE)
        for i in range(p.i32(image + IMAGE_CLASS_CACHE + HASH_SIZE)):
            klass = p.ptr(table + 8 * i)
            while klass:
                if self.class_name(klass) == name:
                    return klass
                klass = p.ptr(klass + CLASS_NEXT_CACHE)
        raise LookupError(f"class {name} is not loaded")

    def fields(self, klass):
        """{name: (offset, flags)} of the fields the class declares."""
        if klass not in self._fields:
            p = self.p
            kind = p.u8(klass + CLASS_KIND)
            definition = p.ptr(p.ptr(klass + CLASS_GENERIC_CLASS)) if kind == KIND_GINST else klass
            count = p.u32(definition + CLASS_FIELD_COUNT) if kind in (KIND_DEF, KIND_GTD, KIND_GINST) else 0
            array = p.ptr(klass + CLASS_FIELDS)
            fields = {}
            if array and count:
                raw = p.read(array, count * FIELD_SIZE)
                for i in range(count):
                    type_, name, _, offset = struct.unpack_from("<QQQi", raw, i * FIELD_SIZE)
                    fields[p.cstr(name)] = (offset, p.u16(type_ + TYPE_ATTRS))
            self._fields[klass] = fields
        return self._fields[klass]

    def offset(self, klass, name):
        """Offset of a field of the class or its ancestors."""
        while klass:
            if name in self.fields(klass):
                return self.fields(klass)[name][0]
            klass = self.p.ptr(klass + CLASS_PARENT)
        raise KeyError(name)

    def static(self, assembly, class_name, field):
        """Value of a static reference field."""
        p, klass = self.p, self.find_class(assembly, class_name)
        offset, flags = self.fields(klass)[field]
        assert flags & FIELD_STATIC, f"{class_name}.{field} is not static"
        info = p.ptr(klass + CLASS_RUNTIME_INFO)
        if not info:
            raise LookupError(f"class {class_name} is not initialised")
        vtable = p.ptr(info + RUNTIME_INFO_VTABLES)  # of the root domain, the only one
        data = p.ptr(vtable + VTABLE_SLOTS + 8 * p.i32(klass + CLASS_VTABLE_SIZE))
        return p.ptr(data + offset)

    # objects

    def klass(self, obj):
        return self.p.ptr(self.p.ptr(obj))  # vtable, its class

    def at(self, obj, name):
        """Address of a field of the object."""
        return obj + self.offset(self.klass(obj), name)

    def ref(self, obj, name):
        """Value of a reference field of the object."""
        return self.p.ptr(self.at(obj, name))

    def struct_offsets(self, klass):
        """{name: offset} of the fields of a value type, without the header."""
        return {n: o - OBJECT_HEADER for n, (o, flags) in self.fields(klass).items() if not flags & FIELD_STATIC}

    def string(self, s):
        return self.p.read(s + STRING_CHARS, 2 * self.p.i32(s + STRING_LENGTH)).decode("utf-16-le") if s else None

    def array(self, a):
        """Addresses of the elements of an array, and their class."""
        if not a:
            return [], None
        array_class = self.klass(a)
        size = self.p.i32(array_class + CLASS_ELEMENT_SIZE)
        return [a + ARRAY_DATA + i * size for i in range(self.p.u32(a + ARRAY_LENGTH))], self.p.ptr(array_class)

    def list(self, lst):
        """Addresses of the elements of a List<T>, and their class."""
        if not lst:
            return [], None
        items, element = self.array(self.ref(lst, "_items"))
        return items[:self.p.i32(self.at(lst, "_size"))], element

    def dict(self, d):
        """(key address, value address) of the entries of a Dictionary<K, V>."""
        if not d:
            return []
        new = "_entries" in self.fields(self.klass(d))  # field names differ between versions
        entries, entry = self.array(self.ref(d, "_entries" if new else "entries"))
        count = self.p.i32(self.at(d, "_count" if new else "count"))
        offsets = self.struct_offsets(entry)
        return [(e + offsets["key"], e + offsets["value"]) for e in entries[:count]
                if self.p.i32(e + offsets["hashCode"]) >= 0]  # free entries have -1

    def property(self, model, name):
        """Address of the value of a Replicator model property."""
        return self.at(self.ref(model, name), "_value")


def resource(value):
    return RESOURCES[value] if 0 <= value < len(RESOURCES) else f"resource_{value}"


def mechanics(value):
    if value & HYPERLOOP:
        return "hyperloop"
    return MECHANICS[value] if 0 <= value < len(MECHANICS) else f"mechanics_{value}"


def read_level(mono):
    """The level loaded in the game, as a JSON-compatible dict."""
    m, p = mono, mono.p
    game = m.static(ASSEMBLY, "Client.Game", "_instance")
    model = m.ref(m.ref(game, "_controller"), "_model") if game else 0
    if not model:
        raise LookupError("no level is loaded")
    general, objects = m.ref(model, "GeneralModel"), m.ref(model, "LevelObjectsModel")

    def string(model, name):
        return m.string(p.ptr(m.property(model, name)))

    def dictionary(model, name):
        return {m.string(p.ptr(k)): p.ptr(v) for k, v in m.dict(p.ptr(m.property(model, name)))}

    def resources(model, name):
        items, _ = m.list(p.ptr(m.property(model, name)))
        return [resource(p.i32(i)) for i in items]

    config = m.at(game, "_synchronizedConfiguration")  # a struct inside Game
    config_offsets = m.struct_offsets(m.find_class(ASSEMBLY, "Shared.Actions.SynchronizeObjectParametersAction"))
    prefab_parameters = {m.string(p.ptr(k)): p.ptr(v)
                         for k, v in m.dict(p.ptr(config + config_offsets["ProductionObjectParameters"]))}
    level_objects = dictionary(objects, "Objects")

    def placement(object_id):
        obj = level_objects.get(object_id)
        if not obj:
            return None, None
        return string(obj, "PrefabId"), list(struct.unpack("<ii", p.read(m.property(obj, "Cell"), 8)))

    productions = []
    for object_id, production in dictionary(objects, "Productions").items():
        prefab, cell = placement(object_id)
        parameters = prefab_parameters.get(prefab)
        # factories with several outputs list them all, and the one they are producing
        # at the moment, which changes, as the ProducingResource of all factories
        outputs = resources(production, "ProducingResources") or [resource(p.i32(m.property(production, "ProducingResource")))]
        productions.append({
            "id": object_id, "prefab": prefab, "cell": cell,
            "mechanics": mechanics(p.i32(m.at(parameters, "SpecialMechanics"))) if parameters else None,
            "inputs": resources(production, "RequiredResources"), "outputs": outputs,
            "built": not p.u8(m.property(production, "Incomplete")),
        })

    cities = []
    for object_id, city in dictionary(objects, "Cities").items():
        prefab, cell = placement(object_id)
        items, quest = m.list(p.ptr(m.property(city, "Quests")))
        quests = []
        if items:
            offsets = m.struct_offsets(quest)
            quests = [{"resource": resource(p.i32(q + offsets["ResourceType"])), "count": p.i32(q + offsets["Count"])}
                      for q in items]
        cities.append({"id": object_id, "prefab": prefab, "cell": cell, "quests": quests})

    return {"name": string(general, "LevelName"), "title": string(general, "Title"),
            "productions": productions, "cities": cities}


def app_resources():
    """Names of the resources the web app knows, from its type definition."""
    source = (APP_DIR / "ts" / "data.ts").read_text(encoding="utf-8")
    return set(re.findall(r'"(\w+)"', re.search(r"export type Resource =(.*?);", source, re.S).group(1)))


def to_presets(productions, resources):
    """(production, factory description for the web app) for the productions
    it can show, and (production, reason) for the others. People and
    electricity are no resources of the web app: as inputs they become the
    factory's flags, as outputs they are left out."""
    presets, skipped = [], []
    for f in productions:
        all_inputs, all_outputs = f["inputs"], f["outputs"]
        inputs = [r for r in all_inputs if r not in FLAGS]
        outputs = [r for r in all_outputs if r not in FLAGS]
        unknown = [r for r in inputs + outputs if r not in resources]
        if f["mechanics"] not in FACTORY_MECHANICS:
            reason = f["mechanics"] or "unknown prefab"
        elif not all_inputs and all_outputs == ["people"]:
            reason = "city"
        elif len(all_inputs) == 1 and all_inputs == all_outputs:
            reason = "storage"
        elif not all_inputs and all(r.startswith("colour_") for r in all_outputs):
            reason = "colour source"
        elif not outputs:
            reason = f"produces only {', '.join(all_outputs)}"
        elif unknown:
            reason = f"unknown to the web app: {', '.join(unknown)}"
        elif set(inputs) & set(outputs):
            reason = "an input is also an output"
        else:
            presets.append((f, {"inputs": inputs, "outputs": outputs, "needsPeople": "people" in all_inputs,
                                "needsPower": "electricity" in all_inputs}))
            continue
        skipped.append((f, reason))
    return presets, skipped


class AppRequestHandler(http.server.SimpleHTTPRequestHandler):
    # the Windows registry may map .js to text/plain, which workers refuse
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map, ".js": "text/javascript"}

    def log_message(self, format, *args):
        pass


def serve_app(query):
    """Serve the web app locally and open it; blocks until Ctrl+C."""
    handler = functools.partial(AppRequestHandler, directory=str(APP_DIR))
    with http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler) as server:
        url = f"http://127.0.0.1:{server.server_port}/index.html?{query}"
        webbrowser.open(url)
        print(f"serving the web app at {url}\npress Ctrl+C to stop")
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


def main():
    parser = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    parser.add_argument("--json", type=Path, help="save everything read from the game to this file")
    group = parser.add_mutually_exclusive_group()
    group.add_argument("--print", action="store_true", help="only print the level, do not open the web app")
    group.add_argument("--app-url", help="open this deployment of the web app instead of serving it locally")
    args = parser.parse_args()

    mono = Mono(Process(EXE))
    for attempt in range(3):  # the game keeps running, so a read may catch a change halfway
        try:
            level = read_level(mono)
            break
        except MemoryError:
            if attempt == 2:
                raise
        except LookupError as e:
            raise SystemExit(f"{e}, open a level in the game first")
    if args.json:
        args.json.write_text(json.dumps(level, indent=2), encoding="utf-8")
        print(f"level saved to {args.json}")

    print(f"level: {level['title']} ({level['name']})")
    kept, skipped = to_presets(level["productions"], app_resources())
    presets = [p for _, p in kept]
    for f, p in kept:
        needs = [need for need, flag in (("people", p["needsPeople"]), ("power", p["needsPower"])) if flag]
        needs = f"  (needs {' and '.join(needs)})" if needs else ""
        left_out = [r for r in f["outputs"] if r not in p["outputs"]]
        left_out = f"  (also produces {', '.join(left_out)}, not in the web app)" if left_out else ""
        print(f"{', '.join(p['inputs']) or '-'}  ->  {', '.join(p['outputs'])}{needs}{left_out}")
    for f, reason in skipped:
        print(f"skipped {', '.join(f['inputs']) or '-'} -> {', '.join(f['outputs'])} at {f['cell']}: {reason}")

    amounts = Counter()
    for city in level["cities"]:
        for q in city["quests"]:
            amounts[q["resource"]] += q["count"]
    used = {r for p in presets for r in p["inputs"] + p["outputs"]}
    print("demands: " + (", ".join(f"{amounts[r]} {r}" for r in sorted(amounts)) or "none"))
    for r in sorted(amounts.keys() - used):
        print(f"not in the web app: {amounts[r]} {r}, no factory uses it")

    if not args.print:
        if not presets:
            raise SystemExit("no factories to show")
        query = urlencode({
            "factories": json.dumps(presets, separators=(",", ":")),
            "amounts": json.dumps({r: a for r, a in amounts.items() if r in used}, separators=(",", ":")),
        })
        if args.app_url:
            webbrowser.open(f"{args.app_url}?{query}")
        else:
            serve_app(query)


if __name__ == "__main__":
    main()
