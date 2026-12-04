/*****************************************************************************
 * Copyright (c) 2023-2026 Stephan Spengler
 *
 * The Train Valley 2 Resource Flow Visualiser is licensed
 * under the GNU General Public License version 3.
 *****************************************************************************/

export const presets = [
    // MINING
    [
        { outputs: ["iron_ore"], },
        { outputs: ["coal"], },
        { outputs: ["steel_slabs"], inputs: ["coal", "iron_ore"] },
        { outputs: ["steel_plates"], inputs: ["steel_slabs"], needsPower: true },
        { outputs: ["copper_ore"], },
        { outputs: ["copper_ingots"], inputs: ["coal", "copper_ore"] },
        { outputs: ["grain"], },
        { outputs: ["cattle"], inputs: ["grain"] },
        { outputs: ["canned_goods"], inputs: ["grain", "cattle", "steel_plates"], needsPower: true },
    ],

    // CONSTRUCTION
    [
        { outputs: ["logs"], },
        { outputs: ["boards"], inputs: ["logs"] },
        { outputs: ["paper"], inputs: ["logs"] },
        { outputs: ["sand"], },
        { outputs: ["bricks"], inputs: ["sand"] },
        { outputs: ["glass"], inputs: ["sand"] },
        { outputs: ["tools"], inputs: ["boards", "steel_slabs"], needsPower: true },
        { outputs: ["building_materials"], inputs: ["steel_plates", "glass"], needsPower: true },
        { outputs: ["furniture"], inputs: ["glass", "boards"] },
    ],

    // ENGINEERING
    [
        { outputs: ["natural_rubber"], },
        { outputs: ["glue"], inputs: ["natural_rubber"] },
        { outputs: ["books"], inputs: ["paper", "glue"], needsPower: true },
        { outputs: ["processed_rubber"], inputs: ["natural_rubber"] },
        { outputs: ["appliances"], inputs: ["copper_ingots", "processed_rubber"] },
        { outputs: ["engineers"], inputs: ["books", "appliances"], needsPower: true },
    ],

    // FINANCE
    [
        { outputs: ["gold_ore"], },
        { outputs: ["gold_ingots"], inputs: ["coal", "gold_ore"] },
        { outputs: ["jewelry"], inputs: ["gold_ingots", "glass"] },
        { outputs: ["bonds"], inputs: ["paper", "gold_ingots"], needsPower: true },
        { outputs: ["money"], inputs: ["bonds"], needsPower: true },
    ],

    // ELECTRONICS
    [
        { outputs: ["oil"], },
        { outputs: ["fuel"], inputs: ["oil"], needsPower: true },
        { outputs: ["polymers"], inputs: ["oil"], needsPower: true },
        { outputs: ["goods"], inputs: ["polymers", "boards"], needsPower: true },
        { outputs: ["wire"], inputs: ["copper_ingots", "polymers"], needsPower: true },
        { outputs: ["machine_tools"], inputs: ["steel_plates", "wire"], needsPower: true },
        { outputs: ["microchips"], inputs: ["engineers", "polymers", "wire", "sand"], needsPower: true },
        { outputs: ["computers"], inputs: ["engineers", "microchips", "polymers", "glass"], needsPower: true },
    ],

    // VEHICLES
    [
        { outputs: ["car"], inputs: ["steel_plates", "processed_rubber", "fuel", "engineers"], needsPower: true },
        { outputs: ["buses"], inputs: ["steel_plates", "processed_rubber", "glass", "fuel"] },
        { outputs: ["vans"], inputs: ["steel_plates", "processed_rubber", "fuel"], needsPower: true },
        { outputs: ["truck"], inputs: ["steel_plates", "processed_rubber", "fuel"] },
        { outputs: ["buggy"], inputs: ["steel_slabs", "appliances", "fuel", "engineers"], needsPower: true },
        { outputs: ["tank"], inputs: ["steel_slabs", "appliances", "fuel", "engineers"], needsPower: true },
        { outputs: ["airplanes"], inputs: ["engineers", "steel_plates", "boards", "fuel"], needsPower: true },
        { outputs: ["rockets"], inputs: ["steel_plates", "microchips", "fuel", "computers", "polymers", "engineers"], needsPower: true },
    ],

    // POTIONS
    [
        { outputs: ["red_potion"], },
        { outputs: ["yellow_potion"], },
        { outputs: ["green_potion"], },
        { outputs: ["blue_potion"], },
        { outputs: ["violet_potion"], },
        { outputs: ["black_potion"], },
    ],

    // FANTASTIC
    [
        { outputs: ["spider"], },
        { outputs: ["bats"], },
        { outputs: ["pumpkin"], },
        { outputs: ["cyber_crystal"], },
        { outputs: ["artifact"], },
    ],

    // CHRISTMAS
    [
        { outputs: ["teddy_bears"], },
        { outputs: ["present"], inputs: ["paper", "teddy_bears"], needsPower: true },
        { outputs: ["chocolate"], },
        { outputs: ["candy"], inputs: ["paper", "chocolate"] },
        { outputs: ["christmas_tree"], },
        { outputs: ["candle"], },
        { outputs: ["toys"], inputs: ["glass", "glue"], needsPower: true },
        { outputs: ["elf"], },
        { outputs: ["snowman"], },
        { outputs: ["snow_globe"], },
    ],

    // MISC
    [
        { outputs: ["fish"], },
        { outputs: ["potato"], },
        { outputs: ["dynamite"], },
        { outputs: ["uranium"], },
        { outputs: ["kimberlite"], },
        { outputs: ["diamonds"], },
        { outputs: ["letter"], },
        { outputs: ["torch"], },
    ],

    // UPDATE
    [
        { outputs: ["cheese"], },
        { outputs: ["milk"], },
        { outputs: ["honey"], },
        { outputs: ["cocoa"], },
        { outputs: ["cheesecake"], },
        { outputs: ["lightning_juice"], },
        { outputs: ["textiles"], },
        { outputs: ["radios"], },
        { outputs: ["cameras"], },
        { outputs: ["medical_kits"], },
        { outputs: ["chemical_suit"], },
        { outputs: ["electric_motors"], },
        { outputs: ["robots"], },
    ],

    // PATENT PENDING
    [
        { outputs: ["chewing_gum"], },
        { outputs: ["duct_tape"], },
        { outputs: ["garland"], },
        { outputs: ["hot_drink"], },
        { outputs: ["magnets"], },
        { outputs: ["mecha_cow"], },
        { outputs: ["mirrors"], },
        { outputs: ["paper_clips"], },
        { outputs: ["player_log"], },
        { outputs: ["soup"], },
    ],

    // JAPANESE TRAILS
    [
        { outputs: ["ramen"], },
        { outputs: ["manga"], },
        { outputs: ["ice_cream"], },
        { outputs: ["fireworks"], },
        { outputs: ["consoles"], },
    ],

    // COLOURS
    [
        { outputs: ["colour_a"], needsPeople: false },
        { outputs: ["colour_b"], needsPeople: false },
        { outputs: ["colour_c"], needsPeople: false },
        { outputs: ["colour_d"], needsPeople: false },
        { outputs: ["colour_e"], needsPeople: false },
        { outputs: ["colour_f"], needsPeople: false },
        { outputs: ["colour_g"], needsPeople: false },
        { outputs: ["colour_h"], needsPeople: false },
    ],

] as const;

export type Resource = (typeof presets)[number][number]["outputs"][number];
export type FactoryDesc = {
    inputs: readonly Resource[];
    outputs: readonly Resource[];
    needsPeople: boolean;
    needsPower: boolean;
};

export const DEFAULT = {
    inputs: [],
    outputs: [],
    needsPeople: true,
    needsPower: false,
} as const satisfies FactoryDesc;