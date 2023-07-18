/*****************************************************************************
 * Copyright (c) 2023 Stephan Spengler
 *
 * The Train Valley 2 Ressource Flow Visualiser is licensed
 * under the GNU General Public License version 3.
 *****************************************************************************/

// MINING
const IRON_ORE: Ressource = {
    id: "iron_ore",
    name: "Iron ore",
    requires: [],
};
const COAL: Ressource = {
    id: "coal",
    name: "Coal",
    requires: [],
};
const STEEL_SLABS: Ressource = {
    id: "steel_slabs",
    name: "Steel slabs",
    requires: [COAL, IRON_ORE],
};
const STEEL_PLATES: Ressource = {
    id: "steel_plates",
    name: "Steel plates",
    requires: [STEEL_SLABS],
    needsPower: true,
};
const COPPER_ORE: Ressource = {
    id: "copper_ore",
    name: "Copper ore",
    requires: [],
};
const COPPER_INGOTS: Ressource = {
    id: "copper_ingots",
    name: "Copper ingots",
    requires: [COAL, COPPER_ORE],
};
const GRAIN: Ressource = {
    id: "grain",
    name: "Grain",
    requires: [],
};
const CATTLE: Ressource = {
    id: "cattle",
    name: "Cattle",
    requires: [GRAIN],
};
const CANNED_GOODS: Ressource = {
    id: "canned_goods",
    name: "Canned goods",
    requires: [GRAIN, CATTLE, STEEL_PLATES],
    needsPower: true,
};

// CONSTRUCTION
const LOGS: Ressource = {
    id: "logs",
    name: "Logs",
    requires: [],
};
const BOARDS: Ressource = {
    id: "boards",
    name: "Boards",
    requires: [LOGS],
};
const PAPER: Ressource = {
    id: "paper",
    name: "Paper",
    requires: [LOGS],
};
const SAND: Ressource = {
    id: "sand",
    name: "Sand",
    requires: [],
};
const BRICKS: Ressource = {
    id: "bricks",
    name: "Bricks",
    requires: [SAND],
};
const GLASS: Ressource = {
    id: "glass",
    name: "Glass",
    requires: [SAND],
};
const TOOLS: Ressource = {
    id: "tools",
    name: "tools",
    requires: [BOARDS, STEEL_SLABS],
    needsPower: true,
};
const BUILDING_MATERIALS: Ressource = {
    id: "building_materials",
    name: "Building materials",
    requires: [STEEL_PLATES, GLASS],
    needsPower: true,
};
const FURNITURE: Ressource = {
    id: "furniture",
    name: "Furniture",
    requires: [GLASS, BOARDS],
};

// ENGINEERING
const NATURAL_RUBBER: Ressource = {
    id: "natural_rubber",
    name: "Natural rubber",
    requires: [],
};
const GLUE: Ressource = {
    id: "glue",
    name: "Glue",
    requires: [NATURAL_RUBBER],
};
const BOOKS: Ressource = {
    id: "books",
    name: "Books",
    requires: [PAPER, GLUE],
    needsPower: true,
};
const PROCESSED_RUBBER: Ressource = {
    id: "processed_rubber",
    name: "Processed Rubber",
    requires: [NATURAL_RUBBER],
};
const APPLIANCES: Ressource = {
    id: "appliances",
    name: "Appliances",
    requires: [COPPER_INGOTS, PROCESSED_RUBBER],
};
const ENGINEERS: Ressource = {
    id: "engineers",
    name: "Engineers",
    requires: [BOOKS, APPLIANCES],
    needsPower: true,
};

// FINANCE
const GOLD_ORE: Ressource = {
    id: "gold_ore",
    name: "Gold ore",
    requires: [],
};
const GOLD_INGOTS: Ressource = {
    id: "gold_ingots",
    name: "Gold ingots",
    requires: [COAL, GOLD_ORE],
};
const JEWELRY: Ressource = {
    id: "jewelry",
    name: "Jewelry",
    requires: [GOLD_INGOTS, GLASS],
};
const BONDS: Ressource = {
    id: "bonds",
    name: "Bonds",
    requires: [PAPER, GOLD_INGOTS],
    needsPower: true,
};
const MONEY: Ressource = {
    id: "money",
    name: "Money",
    requires: [BONDS],
    needsPower: true,
};

// ELECTRONICS
const OIL: Ressource = {
    id: "oil",
    name: "Oil",
    requires: [],
};
const FUEL: Ressource = {
    id: "fuel",
    name: "Fuel",
    requires: [OIL],
    needsPower: true,
};
const POLYMERS: Ressource = {
    id: "polymers",
    name: "Polymers",
    requires: [OIL],
    needsPower: true,
};
const GOODS: Ressource = {
    id: "goods",
    name: "Goods",
    requires: [POLYMERS, BOARDS],
    needsPower: true,
};
const WIRE: Ressource = {
    id: "wire",
    name: "Wire",
    requires: [COPPER_INGOTS, POLYMERS],
    needsPower: true,
};
const MACHINE_TOOLS: Ressource = {
    id: "machine_tools",
    name: "Machine tools",
    requires: [STEEL_PLATES, WIRE],
    needsPower: true,
};
const MICROCHIPS: Ressource = {
    id: "microchips",
    name: "Microchips",
    requires: [ENGINEERS, POLYMERS, WIRE, SAND],
    needsPower: true,
};
const COMPUTERS: Ressource = {
    id: "computers",
    name: "Computers",
    requires: [ENGINEERS, MICROCHIPS, POLYMERS, GLASS],
    needsPower: true,
};

// VEHICELS
const CAR: Ressource = {
    id: "car",
    name: "Car",
    requires: [STEEL_PLATES, PROCESSED_RUBBER, FUEL, ENGINEERS],
    needsPower: true,
};
const BUSES: Ressource = {
    id: "buses",
    name: "Buses",
    requires: [STEEL_PLATES, PROCESSED_RUBBER, GLASS, FUEL],
};
const VANS: Ressource = {
    id: "vans",
    name: "Vans",
    requires: [STEEL_PLATES, PROCESSED_RUBBER, FUEL],
    needsPower: true,
};
const TRUCK: Ressource = {
    id: "truck",
    name: "Truck",
    requires: [STEEL_PLATES, PROCESSED_RUBBER, FUEL],
};
const BUGGY: Ressource = {
    id: "buggy",
    name: "Buggy",
    requires: [STEEL_SLABS, APPLIANCES, FUEL, ENGINEERS],
    needsPower: true,
};
const TANK: Ressource = {
    id: "tank",
    name: "Tank",
    requires: [STEEL_SLABS, APPLIANCES, FUEL, ENGINEERS],
    needsPower: true,
};
const AIRPLANES: Ressource = {
    id: "airplanes",
    name: "Airplanes",
    requires: [ENGINEERS, STEEL_PLATES, BOARDS, FUEL],
    needsPower: true,
};
const ROCKETS: Ressource = {
    id: "rockets",
    name: "Rockets",
    requires: [STEEL_PLATES, MICROCHIPS, FUEL, COMPUTERS, POLYMERS, ENGINEERS],
    needsPower: true,
};

// POTIONS
const RED_POTION: Ressource = {
    id: "red_potion",
    name: "Red potion",
    requires: [],
};
const YELLOW_POTION: Ressource = {
    id: "yellow_potion",
    name: "Yellow potion",
    requires: [],
};
const GREEN_POTION: Ressource = {
    id: "green_potion",
    name: "Green potion",
    requires: [],
};
const BLUE_POTION: Ressource = {
    id: "blue_potion",
    name: "Blue potion",
    requires: [],
};
const VIOLET_POTION: Ressource = {
    id: "violet_potion",
    name: "Violet potion",
    requires: [],
};
const BLACK_POTION: Ressource = {
    id: "black_potion",
    name: "Black potion",
    requires: [],
};

// FANTASTIC
const SPIDER: Ressource = {
    id: "spider",
    name: "Spider",
    requires: [],
};
const BATS: Ressource = {
    id: "bats",
    name: "Bats",
    requires: [],
};
const PUMPKIN: Ressource = {
    id: "pumpkin",
    name: "Pumpkin",
    requires: [],
};
const CYBER_CRYSTAL: Ressource = {
    id: "cyber_crystal",
    name: "Cyber crystal",
    requires: [],
};
const ARTIFACT: Ressource = {
    id: "artifact",
    name: "Artifact",
    requires: [],
};

// CHRISTMAS
const TEDDY_BEARS: Ressource = {
    id: "teddy_bears",
    name: "Teddy bears",
    requires: [],
};
const PRESENT: Ressource = {
    id: "present",
    name: "Present",
    requires: [PAPER, TEDDY_BEARS],
    needsPower: true,
};
const CHOCOLATE: Ressource = {
    id: "chocolate",
    name: "Chocolate",
    requires: [],
};
const CANDY: Ressource = {
    id: "candy",
    name: "Candy",
    requires: [PAPER, CHOCOLATE],
};
const CHRISTMAS_TREE: Ressource = {
    id: "christmas_tree",
    name: "Christmas tree",
    requires: [],
};
const CANDLE: Ressource = {
    id: "candle",
    name: "Candle",
    requires: [],
};
const TOYS: Ressource = {
    id: "toys",
    name: "Toys",
    requires: [GLASS, GLUE],
    needsPower: true,
};
const ELF: Ressource = {
    id: "elf",
    name: "Elf",
    requires: [],
};
const SNOWMAN: Ressource = {
    id: "snowman",
    name: "Snowman",
    requires: [],
};
const SNOW_GLOBE: Ressource = {
    id: "snow_globe",
    name: "Snow globe",
    requires: [],
};

// MISC
const FISH: Ressource = {
    id: "fish",
    name: "Fish",
    requires: [],
};
const POTATO: Ressource = {
    id: "potato",
    name: "Potato",
    requires: [],
};
const DYNAMITE: Ressource = {
    id: "dynamite",
    name: "Dynamite",
    requires: [],
};
const URANIUM: Ressource = {
    id: "uranium",
    name: "Uranium",
    requires: [],
};
const KIMBERLITE: Ressource = {
    id: "kimberlite",
    name: "Kimberlite",
    requires: [],
};
const DIAMONDS: Ressource = {
    id: "diamonds",
    name: "Diamonds",
    requires: [],
};
const LETTER: Ressource = {
    id: "letter",
    name: "Letter",
    requires: [],
};
const TORCH: Ressource = {
    id: "torch",
    name: "Torch",
    requires: [],
};

// UPDATE
const CHEESE: Ressource = {
    id: "cheese",
    name: "Cheese",
    requires: [],
};
const MILK: Ressource = {
    id: "milk",
    name: "Milk",
    requires: [],
};
const HONEY: Ressource = {
    id: "honey",
    name: "Honey",
    requires: [],
};
const COCOA: Ressource = {
    id: "cocoa",
    name: "Cocoa",
    requires: [],
};
const CHEESECAKE: Ressource = {
    id: "cheesecake",
    name: "Cheesecake",
    requires: [],
};
const LIGHTNING_JUICE: Ressource = {
    id: "lightning_juice",
    name: "Lightning juice",
    requires: [],
};
const TEXTILES: Ressource = {
    id: "textiles",
    name: "Textiles",
    requires: [],
};
const RADIOS: Ressource = {
    id: "radios",
    name: "Radios",
    requires: [],
};
const CAMERAS: Ressource = {
    id: "cameras",
    name: "Cameras",
    requires: [],
};
const MEDICAL_KITS: Ressource = {
    id: "medical_kits",
    name: "Medical kits",
    requires: [],
};
const CHEMICAL_SUIT: Ressource = {
    id: "chemical_suit",
    name: "Chemical suit",
    requires: [],
};
const ELECTRIC_MOTORS: Ressource = {
    id: "electric_motors",
    name: "Electric motors",
    requires: [],
};
const ROBOTS: Ressource = {
    id: "robots",
    name: "Robots",
    requires: [],
};

export const groups: RessourceGroup[] = [{
    id: "mining",
    name: "Metals and Farming",
    elements: [
        IRON_ORE,
        COAL,
        STEEL_SLABS,
        STEEL_PLATES,
        COPPER_ORE,
        COPPER_INGOTS,
        GRAIN,
        CATTLE,
        CANNED_GOODS,
    ],
}, {
    id: "construction",
    name: "Construction Materials",
    elements: [
        LOGS,
        BOARDS,
        PAPER,
        SAND,
        BRICKS,
        GLASS,
        TOOLS,
        BUILDING_MATERIALS,
        FURNITURE,
    ],
}, {
    id: "engineering",
    name: "Mechanical Engineering",
    elements: [
        NATURAL_RUBBER,
        GLUE,
        BOOKS,
        PROCESSED_RUBBER,
        APPLIANCES,
        ENGINEERS,
    ],
}, {
    id: "finance",
    name: "Valuables and Finance",
    elements: [
        GOLD_ORE,
        GOLD_INGOTS,
        JEWELRY,
        BONDS,
        MONEY,
    ],
}, {
    id: "electronics",
    name: "Electrical Engineering",
    elements: [
        OIL,
        FUEL,
        POLYMERS,
        GOODS,
        WIRE,
        MACHINE_TOOLS,
        MICROCHIPS,
        COMPUTERS,
    ],
}, {
    id: "vehicles",
    name: "Vehicles",
    elements: [
        CAR,
        BUSES,
        VANS,
        TRUCK,
        BUGGY,
        TANK,
        AIRPLANES,
        ROCKETS,
    ],
}, {
    id: "potions",
    name: "Potions",
    elements: [
        RED_POTION,
        YELLOW_POTION,
        GREEN_POTION,
        BLUE_POTION,
        VIOLET_POTION,
        BLACK_POTION,
    ],
}, {
    id: "fantastic",
    name: "Halloween and Sci-Fi",
    elements: [
        SPIDER,
        BATS,
        PUMPKIN,
        CYBER_CRYSTAL,
        ARTIFACT,
    ],
}, {
    id: "christmas",
    name: "Christmas",
    elements: [
        TEDDY_BEARS,
        PRESENT,
        CHOCOLATE,
        CANDY,
        CHRISTMAS_TREE,
        CANDLE,
        TOYS,
        ELF,
        SNOWMAN,
        SNOW_GLOBE,
    ],
}, {
    id: "miscellaneous",
    name: "Miscellaneous",
    elements: [
        FISH,
        POTATO,
        DYNAMITE,
        URANIUM,
        KIMBERLITE,
        DIAMONDS,
        LETTER,
        TORCH,
    ],
}, {
    id: "update",
    name: "Unknown Update",
    elements: [
        CHEESE,
        MILK,
        HONEY,
        COCOA,
        CHEESECAKE,
        LIGHTNING_JUICE,
        TEXTILES,
        RADIOS,
        CAMERAS,
        MEDICAL_KITS,
        CHEMICAL_SUIT,
        ELECTRIC_MOTORS,
        ROBOTS,
    ],
},];
