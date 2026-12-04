/*****************************************************************************
 * Copyright (c) 2023-2026 Stephan Spengler
 *
 * The Train Valley 2 Resource Flow Visualiser is licensed
 * under the GNU General Public License version 3.
 *****************************************************************************/
export type Resource =
    // MINING
    "iron_ore" |
    "coal" |
    "steel_slabs" |
    "steel_plates" |
    "copper_ore" |
    "copper_ingots" |
    "grain" |
    "cattle" |
    "canned_goods" |

    // CONSTRUCTION
    "logs" |
    "boards" |
    "paper" |
    "sand" |
    "bricks" |
    "glass" |
    "tools" |
    "building_materials" |
    "furniture" |

    // ENGINEERING
    "natural_rubber" |
    "glue" |
    "books" |
    "processed_rubber" |
    "appliances" |
    "engineers" |

    // FINANCE
    "gold_ore" |
    "gold_ingots" |
    "jewelry" |
    "bonds" |
    "money" |

    // ELECTRONICS
    "oil" |
    "fuel" |
    "polymers" |
    "goods" |
    "wire" |
    "machine_tools" |
    "microchips" |
    "computers" |

    // VEHICELS
    "car" |
    "buses" |
    "vans" |
    "truck" |
    "buggy" |
    "tank" |
    "airplanes" |
    "rockets" |

    // POTIONS
    "red_potion" |
    "yellow_potion" |
    "green_potion" |
    "blue_potion" |
    "violet_potion" |
    "black_potion" |

    // FANTASTIC
    "spider" |
    "bats" |
    "pumpkin" |
    "cyber_crystal" |
    "artifact" |

    // CHRISTMAS
    "teddy_bears" |
    "present" |
    "chocolate" |
    "candy" |
    "christmas_tree" |
    "candle" |
    "toys" |
    "elf" |
    "snowman" |
    "snow_globe" |

    // MISC
    "fish" |
    "potato" |
    "dynamite" |
    "uranium" |
    "kimberlite" |
    "diamonds" |
    "letter" |
    "torch" |

    // UPDATE
    "cheese" |
    "milk" |
    "honey" |
    "cocoa" |
    "cheesecake" |
    "lightning_juice" |
    "textiles" |
    "radios" |
    "cameras" |
    "medical_kits" |
    "chemical_suit" |
    "electric_motors" |
    "robots" |

    // PATENT PENDING
    "chewing_gum" |
    "duct_tape" |
    "garland" |
    "hot_drink" |
    "magnets" |
    "mecha_cow" |
    "mirrors" |
    "paper_clips" |
    "player_log" |
    "soup" |

    // JAPANESE TRAILS
    "ramen" |
    "manga" |
    "ice_cream" |
    "fireworks" |
    "consoles" |

    // COLOURS
    "colour_a" |
    "colour_b" |
    "colour_c" |
    "colour_d" |
    "colour_e" |
    "colour_f" |
    "colour_g" |
    "colour_h";

export type FactoryDesc = {
    inputs: Resource[];
    outputs: Resource[];
    needsPeople: boolean;
    needsPower: boolean;
}

export const presets: { [K in Resource]: FactoryDesc } = {
    // MINING
    iron_ore: {
        inputs: [],
        outputs: ["iron_ore"],
        needsPeople: true,
        needsPower: false,
    },
    coal: {
        inputs: [],
        outputs: ["coal"],
        needsPeople: true,
        needsPower: false,
    },
    steel_slabs: {
        inputs: ["coal", "iron_ore"],
        outputs: ["steel_slabs"],
        needsPeople: true,
        needsPower: false,
    },
    steel_plates: {
        inputs: ["steel_slabs"],
        outputs: ["steel_plates"],
        needsPeople: true,
        needsPower: true,
    },
    copper_ore: {
        inputs: [],
        outputs: ["copper_ore"],
        needsPeople: true,
        needsPower: false,
    },
    copper_ingots: {
        inputs: ["coal", "copper_ore"],
        outputs: ["copper_ingots"],
        needsPeople: true,
        needsPower: false,
    },
    grain: {
        inputs: [],
        outputs: ["grain"],
        needsPeople: true,
        needsPower: false,
    },
    cattle: {
        inputs: ["grain"],
        outputs: ["cattle"],
        needsPeople: true,
        needsPower: false,
    },
    canned_goods: {
        inputs: ["grain", "cattle", "steel_plates"],
        outputs: ["canned_goods"],
        needsPeople: true,
        needsPower: true,
    },

    // CONSTRUCTION
    logs: {
        inputs: [],
        outputs: ["logs"],
        needsPeople: true,
        needsPower: false,
    },
    boards: {
        inputs: ["logs"],
        outputs: ["boards"],
        needsPeople: true,
        needsPower: false,
    },
    paper: {
        inputs: ["logs"],
        outputs: ["paper"],
        needsPeople: true,
        needsPower: false,
    },
    sand: {
        inputs: [],
        outputs: ["sand"],
        needsPeople: true,
        needsPower: false,
    },
    bricks: {
        inputs: ["sand"],
        outputs: ["bricks"],
        needsPeople: true,
        needsPower: false,
    },
    glass: {
        inputs: ["sand"],
        outputs: ["glass"],
        needsPeople: true,
        needsPower: false,
    },
    tools: {
        inputs: ["boards", "steel_slabs"],
        outputs: ["tools"],
        needsPeople: true,
        needsPower: true,
    },
    building_materials: {
        inputs: ["steel_plates", "glass"],
        outputs: ["building_materials"],
        needsPeople: true,
        needsPower: true,
    },
    furniture: {
        inputs: ["glass", "boards"],
        outputs: ["furniture"],
        needsPeople: true,
        needsPower: false,
    },

    // ENGINEERING
    natural_rubber: {
        inputs: [],
        outputs: ["natural_rubber"],
        needsPeople: true,
        needsPower: false,
    },
    glue: {
        inputs: ["natural_rubber"],
        outputs: ["glue"],
        needsPeople: true,
        needsPower: false,
    },
    books: {
        inputs: ["paper", "glue"],
        outputs: ["books"],
        needsPeople: true,
        needsPower: true,
    },
    processed_rubber: {
        inputs: ["natural_rubber"],
        outputs: ["processed_rubber"],
        needsPeople: true,
        needsPower: false,
    },
    appliances: {
        inputs: ["copper_ingots", "processed_rubber"],
        outputs: ["appliances"],
        needsPeople: true,
        needsPower: false,
    },
    engineers: {
        inputs: ["books", "appliances"],
        outputs: ["engineers"],
        needsPeople: true,
        needsPower: true,
    },

    // FINANCE
    gold_ore: {
        inputs: [],
        outputs: ["gold_ore"],
        needsPeople: true,
        needsPower: false,
    },
    gold_ingots: {
        inputs: ["coal", "gold_ore"],
        outputs: ["gold_ingots"],
        needsPeople: true,
        needsPower: false,
    },
    jewelry: {
        inputs: ["gold_ingots", "glass"],
        outputs: ["jewelry"],
        needsPeople: true,
        needsPower: false,
    },
    bonds: {
        inputs: ["paper", "gold_ingots"],
        outputs: ["bonds"],
        needsPeople: true,
        needsPower: true,
    },
    money: {
        inputs: ["bonds"],
        outputs: ["money"],
        needsPeople: true,
        needsPower: true,
    },

    // ELECTRONICS
    oil: {
        inputs: [],
        outputs: ["oil"],
        needsPeople: true,
        needsPower: false,
    },
    fuel: {
        inputs: ["oil"],
        outputs: ["fuel"],
        needsPeople: true,
        needsPower: true,
    },
    polymers: {
        inputs: ["oil"],
        outputs: ["polymers"],
        needsPeople: true,
        needsPower: true,
    },
    goods: {
        inputs: ["polymers", "boards"],
        outputs: ["goods"],
        needsPeople: true,
        needsPower: true,
    },
    wire: {
        inputs: ["copper_ingots", "polymers"],
        outputs: ["wire"],
        needsPeople: true,
        needsPower: true,
    },
    machine_tools: {
        inputs: ["steel_plates", "wire"],
        outputs: ["machine_tools"],
        needsPeople: true,
        needsPower: true,
    },
    microchips: {
        inputs: ["engineers", "polymers", "wire", "sand"],
        outputs: ["microchips"],
        needsPeople: true,
        needsPower: true,
    },
    computers: {
        inputs: ["engineers", "microchips", "polymers", "glass"],
        outputs: ["computers"],
        needsPeople: true,
        needsPower: true,
    },

    // VEHICLES
    car: {
        inputs: ["steel_plates", "processed_rubber", "fuel", "engineers"],
        outputs: ["car"],
        needsPeople: true,
        needsPower: true,
    },
    buses: {
        inputs: ["steel_plates", "processed_rubber", "glass", "fuel"],
        outputs: ["buses"],
        needsPeople: true,
        needsPower: false,
    },
    vans: {
        inputs: ["steel_plates", "processed_rubber", "fuel"],
        outputs: ["vans"],
        needsPeople: true,
        needsPower: true,
    },
    truck: {
        inputs: ["steel_plates", "processed_rubber", "fuel"],
        outputs: ["truck"],
        needsPeople: true,
        needsPower: false,
    },
    buggy: {
        inputs: ["steel_slabs", "appliances", "fuel", "engineers"],
        outputs: ["buggy"],
        needsPeople: true,
        needsPower: true,
    },
    tank: {
        inputs: ["steel_slabs", "appliances", "fuel", "engineers"],
        outputs: ["tank"],
        needsPeople: true,
        needsPower: true,
    },
    airplanes: {
        inputs: ["engineers", "steel_plates", "boards", "fuel"],
        outputs: ["airplanes"],
        needsPeople: true,
        needsPower: true,
    },
    rockets: {
        inputs: ["steel_plates", "microchips", "fuel", "computers", "polymers", "engineers"],
        outputs: ["rockets"],
        needsPeople: true,
        needsPower: true,
    },

    // POTIONS
    red_potion: {
        inputs: [],
        outputs: ["red_potion"],
        needsPeople: true,
        needsPower: false,
    },
    yellow_potion: {
        inputs: [],
        outputs: ["yellow_potion"],
        needsPeople: true,
        needsPower: false,
    },
    green_potion: {
        inputs: [],
        outputs: ["green_potion"],
        needsPeople: true,
        needsPower: false,
    },
    blue_potion: {
        inputs: [],
        outputs: ["blue_potion"],
        needsPeople: true,
        needsPower: false,
    },
    violet_potion: {
        inputs: [],
        outputs: ["violet_potion"],
        needsPeople: true,
        needsPower: false,
    },
    black_potion: {
        inputs: [],
        outputs: ["black_potion"],
        needsPeople: true,
        needsPower: false,
    },

    // FANTASTIC
    spider: {
        inputs: [],
        outputs: ["spider"],
        needsPeople: true,
        needsPower: false,
    },
    bats: {
        inputs: [],
        outputs: ["bats"],
        needsPeople: true,
        needsPower: false,
    },
    pumpkin: {
        inputs: [],
        outputs: ["pumpkin"],
        needsPeople: true,
        needsPower: false,
    },
    cyber_crystal: {
        inputs: [],
        outputs: ["cyber_crystal"],
        needsPeople: true,
        needsPower: false,
    },
    artifact: {
        inputs: [],
        outputs: ["artifact"],
        needsPeople: true,
        needsPower: false,
    },

    // CHRISTMAS
    teddy_bears: {
        inputs: [],
        outputs: ["teddy_bears"],
        needsPeople: true,
        needsPower: false,
    },
    present: {
        inputs: ["paper", "teddy_bears"],
        outputs: ["present"],
        needsPeople: true,
        needsPower: true,
    },
    chocolate: {
        inputs: [],
        outputs: ["chocolate"],
        needsPeople: true,
        needsPower: false,
    },
    candy: {
        inputs: ["paper", "chocolate"],
        outputs: ["candy"],
        needsPeople: true,
        needsPower: false,
    },
    christmas_tree: {
        inputs: [],
        outputs: ["christmas_tree"],
        needsPeople: true,
        needsPower: false,
    },
    candle: {
        inputs: [],
        outputs: ["candle"],
        needsPeople: true,
        needsPower: false,
    },
    toys: {
        inputs: ["glass", "glue"],
        outputs: ["toys"],
        needsPeople: true,
        needsPower: true,
    },
    elf: {
        inputs: [],
        outputs: ["elf"],
        needsPeople: true,
        needsPower: false,
    },
    snowman: {
        inputs: [],
        outputs: ["snowman"],
        needsPeople: true,
        needsPower: false,
    },
    snow_globe: {
        inputs: [],
        outputs: ["snow_globe"],
        needsPeople: true,
        needsPower: false,
    },

    // MISC
    fish: {
        inputs: [],
        outputs: ["fish"],
        needsPeople: true,
        needsPower: false,
    },
    potato: {
        inputs: [],
        outputs: ["potato"],
        needsPeople: true,
        needsPower: false,
    },
    dynamite: {
        inputs: [],
        outputs: ["dynamite"],
        needsPeople: true,
        needsPower: false,
    },
    uranium: {
        inputs: [],
        outputs: ["uranium"],
        needsPeople: true,
        needsPower: false,
    },
    kimberlite: {
        inputs: [],
        outputs: ["kimberlite"],
        needsPeople: true,
        needsPower: false,
    },
    diamonds: {
        inputs: [],
        outputs: ["diamonds"],
        needsPeople: true,
        needsPower: false,
    },
    letter: {
        inputs: [],
        outputs: ["letter"],
        needsPeople: true,
        needsPower: false,
    },
    torch: {
        inputs: [],
        outputs: ["torch"],
        needsPeople: true,
        needsPower: false,
    },

    // UPDATE
    cheese: {
        inputs: [],
        outputs: ["cheese"],
        needsPeople: true,
        needsPower: false,
    },
    milk: {
        inputs: [],
        outputs: ["milk"],
        needsPeople: true,
        needsPower: false,
    },
    honey: {
        inputs: [],
        outputs: ["honey"],
        needsPeople: true,
        needsPower: false,
    },
    cocoa: {
        inputs: [],
        outputs: ["cocoa"],
        needsPeople: true,
        needsPower: false,
    },
    cheesecake: {
        inputs: [],
        outputs: ["cheesecake"],
        needsPeople: true,
        needsPower: false,
    },
    lightning_juice: {
        inputs: [],
        outputs: ["lightning_juice"],
        needsPeople: true,
        needsPower: false,
    },
    textiles: {
        inputs: [],
        outputs: ["textiles"],
        needsPeople: true,
        needsPower: false,
    },
    radios: {
        inputs: [],
        outputs: ["radios"],
        needsPeople: true,
        needsPower: false,
    },
    cameras: {
        inputs: [],
        outputs: ["cameras"],
        needsPeople: true,
        needsPower: false,
    },
    medical_kits: {
        inputs: [],
        outputs: ["medical_kits"],
        needsPeople: true,
        needsPower: false,
    },
    chemical_suit: {
        inputs: [],
        outputs: ["chemical_suit"],
        needsPeople: true,
        needsPower: false,
    },
    electric_motors: {
        inputs: [],
        outputs: ["electric_motors"],
        needsPeople: true,
        needsPower: false,
    },
    robots: {
        inputs: [],
        outputs: ["robots"],
        needsPeople: true,
        needsPower: false,
    },

    // PATENT PENDING
    chewing_gum: {
        inputs: [],
        outputs: ["chewing_gum"],
        needsPeople: true,
        needsPower: false,
    },
    duct_tape: {
        inputs: [],
        outputs: ["duct_tape"],
        needsPeople: true,
        needsPower: false,
    },
    garland: {
        inputs: [],
        outputs: ["garland"],
        needsPeople: true,
        needsPower: false,
    },
    hot_drink: {
        inputs: [],
        outputs: ["hot_drink"],
        needsPeople: true,
        needsPower: false,
    },
    magnets: {
        inputs: [],
        outputs: ["magnets"],
        needsPeople: true,
        needsPower: false,
    },
    mecha_cow: {
        inputs: [],
        outputs: ["mecha_cow"],
        needsPeople: true,
        needsPower: false,
    },
    mirrors: {
        inputs: [],
        outputs: ["mirrors"],
        needsPeople: true,
        needsPower: false,
    },
    paper_clips: {
        inputs: [],
        outputs: ["paper_clips"],
        needsPeople: true,
        needsPower: false,
    },
    player_log: {
        inputs: [],
        outputs: ["player_log"],
        needsPeople: true,
        needsPower: false,
    },
    soup: {
        inputs: [],
        outputs: ["soup"],
        needsPeople: true,
        needsPower: false,
    },

    // JAPANESE TRAILS
    ramen: {
        inputs: [],
        outputs: ["ramen"],
        needsPeople: true,
        needsPower: false,
    },
    manga: {
        inputs: [],
        outputs: ["manga"],
        needsPeople: true,
        needsPower: false,
    },
    ice_cream: {
        inputs: [],
        outputs: ["ice_cream"],
        needsPeople: true,
        needsPower: false,
    },
    fireworks: {
        inputs: [],
        outputs: ["fireworks"],
        needsPeople: true,
        needsPower: false,
    },
    consoles: {
        inputs: [],
        outputs: ["consoles"],
        needsPeople: true,
        needsPower: false,
    },

    // COLOURS
    colour_a: {
        inputs: [],
        outputs: ["colour_a"],
        needsPeople: false,
        needsPower: false,
    },
    colour_b: {
        inputs: [],
        outputs: ["colour_b"],
        needsPeople: false,
        needsPower: false,
    },
    colour_c: {
        inputs: [],
        outputs: ["colour_c"],
        needsPeople: false,
        needsPower: false,
    },
    colour_d: {
        inputs: [],
        outputs: ["colour_d"],
        needsPeople: false,
        needsPower: false,
    },
    colour_e: {
        inputs: [],
        outputs: ["colour_e"],
        needsPeople: false,
        needsPower: false,
    },
    colour_f: {
        inputs: [],
        outputs: ["colour_f"],
        needsPeople: false,
        needsPower: false,
    },
    colour_g: {
        inputs: [],
        outputs: ["colour_g"],
        needsPeople: false,
        needsPower: false,
    },
    colour_h: {
        inputs: [],
        outputs: ["colour_h"],
        needsPeople: false,
        needsPower: false,
    },
};

export const groups: Resource[][] = [
    // MINING
    [
        "iron_ore",
        "coal",
        "steel_slabs",
        "steel_plates",
        "copper_ore",
        "copper_ingots",
        "grain",
        "cattle",
        "canned_goods",
    ],

    // CONSTRUCTION
    [
        "logs",
        "boards",
        "paper",
        "sand",
        "bricks",
        "glass",
        "tools",
        "building_materials",
        "furniture",
    ],

    // ENGINEERING
    [
        "natural_rubber",
        "glue",
        "books",
        "processed_rubber",
        "appliances",
        "engineers",
    ],

    // FINANCE
    [
        "gold_ore",
        "gold_ingots",
        "jewelry",
        "bonds",
        "money",
    ],

    // ELECTRONICS
    [
        "oil",
        "fuel",
        "polymers",
        "goods",
        "wire",
        "machine_tools",
        "microchips",
        "computers",
    ],

    // VEHICLES
    [
        "car",
        "buses",
        "vans",
        "truck",
        "buggy",
        "tank",
        "airplanes",
        "rockets",
    ],

    // POTIONS
    [
        "red_potion",
        "yellow_potion",
        "green_potion",
        "blue_potion",
        "violet_potion",
        "black_potion",
    ],

    // FANTASTIC
    [
        "spider",
        "bats",
        "pumpkin",
        "cyber_crystal",
        "artifact",
    ],

    // CHRISTMAS
    [
        "teddy_bears",
        "present",
        "chocolate",
        "candy",
        "christmas_tree",
        "candle",
        "toys",
        "elf",
        "snowman",
        "snow_globe",
    ],

    // MISC
    [
        "fish",
        "potato",
        "dynamite",
        "uranium",
        "kimberlite",
        "diamonds",
        "letter",
        "torch",
    ],

    // UPDATE
    [
        "cheese",
        "milk",
        "honey",
        "cocoa",
        "cheesecake",
        "lightning_juice",
        "textiles",
        "radios",
        "cameras",
        "medical_kits",
        "chemical_suit",
        "electric_motors",
        "robots",
    ],

    // PATENT PENDING
    [
        "chewing_gum",
        "duct_tape",
        "garland",
        "hot_drink",
        "magnets",
        "mecha_cow",
        "mirrors",
        "paper_clips",
        "player_log",
        "soup",
    ],

    // JAPANESE TRAILS
    [
        "ramen",
        "manga",
        "ice_cream",
        "fireworks",
        "consoles",
    ],

    // COLOURS
    [
        "colour_a",
        "colour_b",
        "colour_c",
        "colour_d",
        "colour_e",
        "colour_f",
        "colour_g",
        "colour_h",
    ],
];
