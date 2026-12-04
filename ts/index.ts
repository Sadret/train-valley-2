/*****************************************************************************
 * Copyright (c) 2023-2026 Stephan Spengler
 *
 * The Train Valley 2 Resource Flow Visualiser is licensed
 * under the GNU General Public License version 3.
 *****************************************************************************/

import { DEFAULT, FactoryDesc, Resource, presets } from "./data";
import { DisplaySettings, Factory, Model, Role } from "./model";

function byId(id: string): HTMLElement {
    return document.getElementById(id) as HTMLElement;
}

function div(className: string, ...children: (Node | string)[]): HTMLDivElement {
    const element = document.createElement("div");
    element.className = className;
    element.append(...children);
    return element;
}

function icon(className: string, image: string): HTMLDivElement {
    const element = div(`icon ${className}`.trimEnd());
    element.style.backgroundImage = `url("images/${image}.png")`;
    return element;
}

function onClick<T extends HTMLElement>(element: T, listener: (event: MouseEvent) => void): T {
    element.addEventListener("click", listener);
    return element;
}

document.addEventListener("DOMContentLoaded", () => {

    const model = new Model(byId("canvas"));

    // the rows of the resource list, to set the amounts passed in the url
    const rows = new Map<Resource, { row: HTMLElement, number: HTMLElement }>();
    model.onResourceCreate = resource => {
        const number = div("number", "0");
        // double-clicking the amount resets it
        number.addEventListener("dblclick", () => {
            number.textContent = "0";
            model.setAmount(resource, 0);
        });
        const row = div(`${resource} flex`,
            icon("", resource),
            div("separator"),
            createSpinnerDiv(resource, number, -5),
            createSpinnerDiv(resource, number, -1),
            number,
            createSpinnerDiv(resource, number, +1),
            createSpinnerDiv(resource, number, +5),
        );
        byId("resources").append(row);
        rows.set(resource, { row, number });
    };
    model.onResourceDelete = resource => {
        rows.get(resource)?.row.remove();
        rows.delete(resource);
    };

    const resourceSelect = byId("resource-select");
    // set by selectResource, called when a preset in #resource-select is clicked
    let onSelect: (preset: FactoryDesc) => void = () => { };
    resourceSelect.append(
        ...presets.map(group =>
            div("group",
                ...group.map(preset =>
                    onClick(icon("", preset.outputs[0]), () => onSelect({ ...DEFAULT, ...preset }))
                )
            )
        )
    );
    const hideResourceSelect = () => resourceSelect.style.display = "none";
    resourceSelect.addEventListener("mouseleave", hideResourceSelect);
    document.addEventListener("keydown", event => event.key === "Escape" && hideResourceSelect());

    // the state passed in the url: display settings, and factories and amounts, e.g. by read_memory.py
    const params = new URLSearchParams(location.search);

    // #train-select, with the display settings in the url where they are valid
    const modes = [["both", "XX: X|X"], ["total", "XX"], ["trains", "X|X"]] as const;
    const lengths = [2, 3, 4, 5, 6, 7] as const;
    const display: DisplaySettings = {
        mode: modes.find(([mode]) => mode === params.get("mode"))?.[0] ?? "both",
        primary: lengths.find(length => String(length) === params.get("primary")) ?? null,
        secondary: lengths.find(length => String(length) === params.get("secondary")) ?? null,
    };
    modes.forEach(([mode, text]) =>
        byId("mode").append(createOptionDiv(text, mode === display.mode, () => model.setDisplay("mode", mode)))
    );
    (["primary", "secondary"] as const).forEach(id =>
        [null, ...lengths].forEach(length =>
            byId(id).append(createOptionDiv(String(length ?? "-"), length === display[id], () => model.setDisplay(id, length)))
        )
    );
    model.setDisplay("mode", display.mode);
    model.setDisplay("primary", display.primary);
    model.setDisplay("secondary", display.secondary);

    const factoryAdd = byId("factory-add");
    factoryAdd.classList.add("add");
    onClick(factoryAdd, event => selectResource(event, addFactory));

    const factories = JSON.parse(params.get("factories") || "[]") as FactoryDesc[];
    factories.forEach(addFactory);
    // only resources of the factories have a row to set the amount in
    const amounts = JSON.parse(params.get("amounts") || "{}") as Record<string, number>;
    Object.keys(amounts).forEach(resource => {
        const row = rows.get(resource as Resource);
        if (row) {
            row.number.textContent = String(amounts[resource]);
            model.setAmount(resource as Resource, amounts[resource]);
        }
    });

    // keep the url up to date, so that the page can be bookmarked, shared or duplicated,
    // with a history entry for each change, so that going back undoes it;
    // changes in quick succession make one entry, as browsers limit how often the url can change
    let urlTimeout: number | undefined;
    model.onChange = () => {
        clearTimeout(urlTimeout);
        urlTimeout = setTimeout(() => {
            const url = getUrl();
            if (url.href !== location.href)
                history.pushState(null, "", url);
        }, 200);
    };
    history.replaceState(null, "", getUrl());
    // going back or forward loads the state in the url
    window.addEventListener("popstate", () => location.reload());

    function getUrl(): URL {
        const url = new URL(location.href);
        ["factories", "amounts", "mode", "primary", "secondary"].forEach(key => url.searchParams.delete(key));
        const factories = model.getFactories();
        if (factories.length)
            url.searchParams.set("factories", JSON.stringify(factories));
        const amounts = model.getAmounts();
        if (Object.keys(amounts).length)
            url.searchParams.set("amounts", JSON.stringify(amounts));
        const { mode, primary, secondary } = model.getDisplay();
        if (mode !== "both")
            url.searchParams.set("mode", mode);
        if (primary)
            url.searchParams.set("primary", String(primary));
        if (secondary)
            url.searchParams.set("secondary", String(secondary));
        return url;
    }

    function createOptionDiv(text: string, active: boolean, select: () => void): HTMLDivElement {
        const option = div(active ? "active" : "", text);
        return onClick(option, () => {
            select();
            option.parentElement?.querySelectorAll(":scope>div").forEach(sibling => sibling.classList.remove("active"));
            option.classList.add("active");
        });
    }

    function createSpinnerDiv(resource: Resource, number: HTMLElement, step: number): HTMLDivElement {
        return onClick(div("icon button spinner", `${step > 0 ? "+" : ""}${step}`), () => {
            const amount = (Number(number.textContent) || 0) + step;
            number.textContent = String(amount);
            model.setAmount(resource, amount);
        });
    }

    function createResourceDiv(factory: Factory, resource: Resource, role: Role, updateModel: boolean): HTMLDivElement {
        if (updateModel)
            model.addResource(factory, resource, role);
        const element = icon("toggle", resource);
        return onClick(element, () => {
            const resources = element.parentElement as HTMLElement;
            element.remove();
            if (role === "output" && resources.childElementCount === 0) {
                // a factory without outputs is removed completely
                resources.closest(".factory")?.remove();
                model.removeFactory(factory);
            } else
                model.removeResource(factory, resource, role);
        });
    }

    function createToggleDiv(name: string, on: boolean, set: (on: boolean) => void): HTMLDivElement {
        const element = icon(`${name} toggle${on ? "" : " off"}`, name);
        return onClick(element, () => set(!element.classList.toggle("off")));
    }

    function addFactory(preset: FactoryDesc) {
        const factory = model.addFactory(preset);
        const inputs = div("resources flex",
            ...preset.inputs.map(resource => createResourceDiv(factory, resource, "input", false))
        );
        const outputs = div("resources flex",
            ...preset.outputs.map(resource => createResourceDiv(factory, resource, "output", false))
        );
        byId("factories").append(
            div("factory box",
                div("input flex",
                    onClick(div("icon button plus"), event => selectResource(event, resource =>
                        inputs.append(createResourceDiv(factory, resource.outputs[0], "input", true))
                    )),
                    inputs,
                ),
                div("separator"),
                div("flex",
                    createToggleDiv("people", preset.needsPeople, on => model.setNeedsPeople(factory, on)),
                    createToggleDiv("electricity", preset.needsPower, on => model.setNeedsPower(factory, on)),
                ),
                div("separator"),
                div("output flex",
                    outputs,
                    onClick(div("icon button plus"), event => selectResource(event, resource =>
                        outputs.append(createResourceDiv(factory, resource.outputs[0], "output", true))
                    )),
                ),
            )
        );
    }

    function selectResource(event: MouseEvent, callback: (resource: FactoryDesc) => void) {
        onSelect = callback;

        // block, not the flex of .box, so that the groups are stacked
        resourceSelect.style.display = "block";

        const style = getComputedStyle(resourceSelect);
        const w = resourceSelect.offsetWidth + parseFloat(style.marginLeft) + parseFloat(style.marginRight);
        const h = resourceSelect.offsetHeight + parseFloat(style.marginTop) + parseFloat(style.marginBottom);

        // centred on the click, but inside the window,
        // and at its left or top edge if it is too wide or too high to fit
        const x = Math.max(0, Math.min(event.clientX - w / 2, document.documentElement.clientWidth - w));
        const y = Math.max(0, Math.min(event.clientY - h / 2, document.documentElement.clientHeight - h));

        // the overlay is positioned in the page, not in the window
        resourceSelect.style.left = `${window.scrollX + x}px`;
        resourceSelect.style.top = `${window.scrollY + y}px`;
    }
});
