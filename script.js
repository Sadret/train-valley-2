(function (require$$1, require$$2) {
    'use strict';

    var presets = {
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
    };
    var groups = [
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
    ];

    var commonjsGlobal = typeof globalThis !== 'undefined' ? globalThis : typeof window !== 'undefined' ? window : typeof global !== 'undefined' ? global : typeof self !== 'undefined' ? self : {};

    function getDefaultExportFromCjs (x) {
    	return x && x.__esModule && Object.prototype.hasOwnProperty.call(x, 'default') ? x['default'] : x;
    }

    function commonjsRequire(path) {
    	throw new Error('Could not dynamically require "' + path + '". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.');
    }

    /**
     * Removes all key-value entries from the list cache.
     *
     * @private
     * @name clear
     * @memberOf ListCache
     */

    var _listCacheClear;
    var hasRequired_listCacheClear;

    function require_listCacheClear () {
    	if (hasRequired_listCacheClear) return _listCacheClear;
    	hasRequired_listCacheClear = 1;
    	function listCacheClear() {
    	  this.__data__ = [];
    	  this.size = 0;
    	}

    	_listCacheClear = listCacheClear;
    	return _listCacheClear;
    }

    /**
     * Performs a
     * [`SameValueZero`](http://ecma-international.org/ecma-262/7.0/#sec-samevaluezero)
     * comparison between two values to determine if they are equivalent.
     *
     * @static
     * @memberOf _
     * @since 4.0.0
     * @category Lang
     * @param {*} value The value to compare.
     * @param {*} other The other value to compare.
     * @returns {boolean} Returns `true` if the values are equivalent, else `false`.
     * @example
     *
     * var object = { 'a': 1 };
     * var other = { 'a': 1 };
     *
     * _.eq(object, object);
     * // => true
     *
     * _.eq(object, other);
     * // => false
     *
     * _.eq('a', 'a');
     * // => true
     *
     * _.eq('a', Object('a'));
     * // => false
     *
     * _.eq(NaN, NaN);
     * // => true
     */

    var eq_1;
    var hasRequiredEq;

    function requireEq () {
    	if (hasRequiredEq) return eq_1;
    	hasRequiredEq = 1;
    	function eq(value, other) {
    	  return value === other || (value !== value && other !== other);
    	}

    	eq_1 = eq;
    	return eq_1;
    }

    var _assocIndexOf;
    var hasRequired_assocIndexOf;

    function require_assocIndexOf () {
    	if (hasRequired_assocIndexOf) return _assocIndexOf;
    	hasRequired_assocIndexOf = 1;
    	var eq = requireEq();

    	/**
    	 * Gets the index at which the `key` is found in `array` of key-value pairs.
    	 *
    	 * @private
    	 * @param {Array} array The array to inspect.
    	 * @param {*} key The key to search for.
    	 * @returns {number} Returns the index of the matched value, else `-1`.
    	 */
    	function assocIndexOf(array, key) {
    	  var length = array.length;
    	  while (length--) {
    	    if (eq(array[length][0], key)) {
    	      return length;
    	    }
    	  }
    	  return -1;
    	}

    	_assocIndexOf = assocIndexOf;
    	return _assocIndexOf;
    }

    var _listCacheDelete;
    var hasRequired_listCacheDelete;

    function require_listCacheDelete () {
    	if (hasRequired_listCacheDelete) return _listCacheDelete;
    	hasRequired_listCacheDelete = 1;
    	var assocIndexOf = require_assocIndexOf();

    	/** Used for built-in method references. */
    	var arrayProto = Array.prototype;

    	/** Built-in value references. */
    	var splice = arrayProto.splice;

    	/**
    	 * Removes `key` and its value from the list cache.
    	 *
    	 * @private
    	 * @name delete
    	 * @memberOf ListCache
    	 * @param {string} key The key of the value to remove.
    	 * @returns {boolean} Returns `true` if the entry was removed, else `false`.
    	 */
    	function listCacheDelete(key) {
    	  var data = this.__data__,
    	      index = assocIndexOf(data, key);

    	  if (index < 0) {
    	    return false;
    	  }
    	  var lastIndex = data.length - 1;
    	  if (index == lastIndex) {
    	    data.pop();
    	  } else {
    	    splice.call(data, index, 1);
    	  }
    	  --this.size;
    	  return true;
    	}

    	_listCacheDelete = listCacheDelete;
    	return _listCacheDelete;
    }

    var _listCacheGet;
    var hasRequired_listCacheGet;

    function require_listCacheGet () {
    	if (hasRequired_listCacheGet) return _listCacheGet;
    	hasRequired_listCacheGet = 1;
    	var assocIndexOf = require_assocIndexOf();

    	/**
    	 * Gets the list cache value for `key`.
    	 *
    	 * @private
    	 * @name get
    	 * @memberOf ListCache
    	 * @param {string} key The key of the value to get.
    	 * @returns {*} Returns the entry value.
    	 */
    	function listCacheGet(key) {
    	  var data = this.__data__,
    	      index = assocIndexOf(data, key);

    	  return index < 0 ? undefined : data[index][1];
    	}

    	_listCacheGet = listCacheGet;
    	return _listCacheGet;
    }

    var _listCacheHas;
    var hasRequired_listCacheHas;

    function require_listCacheHas () {
    	if (hasRequired_listCacheHas) return _listCacheHas;
    	hasRequired_listCacheHas = 1;
    	var assocIndexOf = require_assocIndexOf();

    	/**
    	 * Checks if a list cache value for `key` exists.
    	 *
    	 * @private
    	 * @name has
    	 * @memberOf ListCache
    	 * @param {string} key The key of the entry to check.
    	 * @returns {boolean} Returns `true` if an entry for `key` exists, else `false`.
    	 */
    	function listCacheHas(key) {
    	  return assocIndexOf(this.__data__, key) > -1;
    	}

    	_listCacheHas = listCacheHas;
    	return _listCacheHas;
    }

    var _listCacheSet;
    var hasRequired_listCacheSet;

    function require_listCacheSet () {
    	if (hasRequired_listCacheSet) return _listCacheSet;
    	hasRequired_listCacheSet = 1;
    	var assocIndexOf = require_assocIndexOf();

    	/**
    	 * Sets the list cache `key` to `value`.
    	 *
    	 * @private
    	 * @name set
    	 * @memberOf ListCache
    	 * @param {string} key The key of the value to set.
    	 * @param {*} value The value to set.
    	 * @returns {Object} Returns the list cache instance.
    	 */
    	function listCacheSet(key, value) {
    	  var data = this.__data__,
    	      index = assocIndexOf(data, key);

    	  if (index < 0) {
    	    ++this.size;
    	    data.push([key, value]);
    	  } else {
    	    data[index][1] = value;
    	  }
    	  return this;
    	}

    	_listCacheSet = listCacheSet;
    	return _listCacheSet;
    }

    var _ListCache;
    var hasRequired_ListCache;

    function require_ListCache () {
    	if (hasRequired_ListCache) return _ListCache;
    	hasRequired_ListCache = 1;
    	var listCacheClear = require_listCacheClear(),
    	    listCacheDelete = require_listCacheDelete(),
    	    listCacheGet = require_listCacheGet(),
    	    listCacheHas = require_listCacheHas(),
    	    listCacheSet = require_listCacheSet();

    	/**
    	 * Creates an list cache object.
    	 *
    	 * @private
    	 * @constructor
    	 * @param {Array} [entries] The key-value pairs to cache.
    	 */
    	function ListCache(entries) {
    	  var index = -1,
    	      length = entries == null ? 0 : entries.length;

    	  this.clear();
    	  while (++index < length) {
    	    var entry = entries[index];
    	    this.set(entry[0], entry[1]);
    	  }
    	}

    	// Add methods to `ListCache`.
    	ListCache.prototype.clear = listCacheClear;
    	ListCache.prototype['delete'] = listCacheDelete;
    	ListCache.prototype.get = listCacheGet;
    	ListCache.prototype.has = listCacheHas;
    	ListCache.prototype.set = listCacheSet;

    	_ListCache = ListCache;
    	return _ListCache;
    }

    var _stackClear;
    var hasRequired_stackClear;

    function require_stackClear () {
    	if (hasRequired_stackClear) return _stackClear;
    	hasRequired_stackClear = 1;
    	var ListCache = require_ListCache();

    	/**
    	 * Removes all key-value entries from the stack.
    	 *
    	 * @private
    	 * @name clear
    	 * @memberOf Stack
    	 */
    	function stackClear() {
    	  this.__data__ = new ListCache;
    	  this.size = 0;
    	}

    	_stackClear = stackClear;
    	return _stackClear;
    }

    /**
     * Removes `key` and its value from the stack.
     *
     * @private
     * @name delete
     * @memberOf Stack
     * @param {string} key The key of the value to remove.
     * @returns {boolean} Returns `true` if the entry was removed, else `false`.
     */

    var _stackDelete;
    var hasRequired_stackDelete;

    function require_stackDelete () {
    	if (hasRequired_stackDelete) return _stackDelete;
    	hasRequired_stackDelete = 1;
    	function stackDelete(key) {
    	  var data = this.__data__,
    	      result = data['delete'](key);

    	  this.size = data.size;
    	  return result;
    	}

    	_stackDelete = stackDelete;
    	return _stackDelete;
    }

    /**
     * Gets the stack value for `key`.
     *
     * @private
     * @name get
     * @memberOf Stack
     * @param {string} key The key of the value to get.
     * @returns {*} Returns the entry value.
     */

    var _stackGet;
    var hasRequired_stackGet;

    function require_stackGet () {
    	if (hasRequired_stackGet) return _stackGet;
    	hasRequired_stackGet = 1;
    	function stackGet(key) {
    	  return this.__data__.get(key);
    	}

    	_stackGet = stackGet;
    	return _stackGet;
    }

    /**
     * Checks if a stack value for `key` exists.
     *
     * @private
     * @name has
     * @memberOf Stack
     * @param {string} key The key of the entry to check.
     * @returns {boolean} Returns `true` if an entry for `key` exists, else `false`.
     */

    var _stackHas;
    var hasRequired_stackHas;

    function require_stackHas () {
    	if (hasRequired_stackHas) return _stackHas;
    	hasRequired_stackHas = 1;
    	function stackHas(key) {
    	  return this.__data__.has(key);
    	}

    	_stackHas = stackHas;
    	return _stackHas;
    }

    /** Detect free variable `global` from Node.js. */

    var _freeGlobal;
    var hasRequired_freeGlobal;

    function require_freeGlobal () {
    	if (hasRequired_freeGlobal) return _freeGlobal;
    	hasRequired_freeGlobal = 1;
    	var freeGlobal = typeof commonjsGlobal == 'object' && commonjsGlobal && commonjsGlobal.Object === Object && commonjsGlobal;

    	_freeGlobal = freeGlobal;
    	return _freeGlobal;
    }

    var _root;
    var hasRequired_root;

    function require_root () {
    	if (hasRequired_root) return _root;
    	hasRequired_root = 1;
    	var freeGlobal = require_freeGlobal();

    	/** Detect free variable `self`. */
    	var freeSelf = typeof self == 'object' && self && self.Object === Object && self;

    	/** Used as a reference to the global object. */
    	var root = freeGlobal || freeSelf || Function('return this')();

    	_root = root;
    	return _root;
    }

    var _Symbol;
    var hasRequired_Symbol;

    function require_Symbol () {
    	if (hasRequired_Symbol) return _Symbol;
    	hasRequired_Symbol = 1;
    	var root = require_root();

    	/** Built-in value references. */
    	var Symbol = root.Symbol;

    	_Symbol = Symbol;
    	return _Symbol;
    }

    var _getRawTag;
    var hasRequired_getRawTag;

    function require_getRawTag () {
    	if (hasRequired_getRawTag) return _getRawTag;
    	hasRequired_getRawTag = 1;
    	var Symbol = require_Symbol();

    	/** Used for built-in method references. */
    	var objectProto = Object.prototype;

    	/** Used to check objects for own properties. */
    	var hasOwnProperty = objectProto.hasOwnProperty;

    	/**
    	 * Used to resolve the
    	 * [`toStringTag`](http://ecma-international.org/ecma-262/7.0/#sec-object.prototype.tostring)
    	 * of values.
    	 */
    	var nativeObjectToString = objectProto.toString;

    	/** Built-in value references. */
    	var symToStringTag = Symbol ? Symbol.toStringTag : undefined;

    	/**
    	 * A specialized version of `baseGetTag` which ignores `Symbol.toStringTag` values.
    	 *
    	 * @private
    	 * @param {*} value The value to query.
    	 * @returns {string} Returns the raw `toStringTag`.
    	 */
    	function getRawTag(value) {
    	  var isOwn = hasOwnProperty.call(value, symToStringTag),
    	      tag = value[symToStringTag];

    	  try {
    	    value[symToStringTag] = undefined;
    	    var unmasked = true;
    	  } catch (e) {}

    	  var result = nativeObjectToString.call(value);
    	  if (unmasked) {
    	    if (isOwn) {
    	      value[symToStringTag] = tag;
    	    } else {
    	      delete value[symToStringTag];
    	    }
    	  }
    	  return result;
    	}

    	_getRawTag = getRawTag;
    	return _getRawTag;
    }

    /** Used for built-in method references. */

    var _objectToString;
    var hasRequired_objectToString;

    function require_objectToString () {
    	if (hasRequired_objectToString) return _objectToString;
    	hasRequired_objectToString = 1;
    	var objectProto = Object.prototype;

    	/**
    	 * Used to resolve the
    	 * [`toStringTag`](http://ecma-international.org/ecma-262/7.0/#sec-object.prototype.tostring)
    	 * of values.
    	 */
    	var nativeObjectToString = objectProto.toString;

    	/**
    	 * Converts `value` to a string using `Object.prototype.toString`.
    	 *
    	 * @private
    	 * @param {*} value The value to convert.
    	 * @returns {string} Returns the converted string.
    	 */
    	function objectToString(value) {
    	  return nativeObjectToString.call(value);
    	}

    	_objectToString = objectToString;
    	return _objectToString;
    }

    var _baseGetTag;
    var hasRequired_baseGetTag;

    function require_baseGetTag () {
    	if (hasRequired_baseGetTag) return _baseGetTag;
    	hasRequired_baseGetTag = 1;
    	var Symbol = require_Symbol(),
    	    getRawTag = require_getRawTag(),
    	    objectToString = require_objectToString();

    	/** `Object#toString` result references. */
    	var nullTag = '[object Null]',
    	    undefinedTag = '[object Undefined]';

    	/** Built-in value references. */
    	var symToStringTag = Symbol ? Symbol.toStringTag : undefined;

    	/**
    	 * The base implementation of `getTag` without fallbacks for buggy environments.
    	 *
    	 * @private
    	 * @param {*} value The value to query.
    	 * @returns {string} Returns the `toStringTag`.
    	 */
    	function baseGetTag(value) {
    	  if (value == null) {
    	    return value === undefined ? undefinedTag : nullTag;
    	  }
    	  return (symToStringTag && symToStringTag in Object(value))
    	    ? getRawTag(value)
    	    : objectToString(value);
    	}

    	_baseGetTag = baseGetTag;
    	return _baseGetTag;
    }

    /**
     * Checks if `value` is the
     * [language type](http://www.ecma-international.org/ecma-262/7.0/#sec-ecmascript-language-types)
     * of `Object`. (e.g. arrays, functions, objects, regexes, `new Number(0)`, and `new String('')`)
     *
     * @static
     * @memberOf _
     * @since 0.1.0
     * @category Lang
     * @param {*} value The value to check.
     * @returns {boolean} Returns `true` if `value` is an object, else `false`.
     * @example
     *
     * _.isObject({});
     * // => true
     *
     * _.isObject([1, 2, 3]);
     * // => true
     *
     * _.isObject(_.noop);
     * // => true
     *
     * _.isObject(null);
     * // => false
     */

    var isObject_1;
    var hasRequiredIsObject;

    function requireIsObject () {
    	if (hasRequiredIsObject) return isObject_1;
    	hasRequiredIsObject = 1;
    	function isObject(value) {
    	  var type = typeof value;
    	  return value != null && (type == 'object' || type == 'function');
    	}

    	isObject_1 = isObject;
    	return isObject_1;
    }

    var isFunction_1;
    var hasRequiredIsFunction;

    function requireIsFunction () {
    	if (hasRequiredIsFunction) return isFunction_1;
    	hasRequiredIsFunction = 1;
    	var baseGetTag = require_baseGetTag(),
    	    isObject = requireIsObject();

    	/** `Object#toString` result references. */
    	var asyncTag = '[object AsyncFunction]',
    	    funcTag = '[object Function]',
    	    genTag = '[object GeneratorFunction]',
    	    proxyTag = '[object Proxy]';

    	/**
    	 * Checks if `value` is classified as a `Function` object.
    	 *
    	 * @static
    	 * @memberOf _
    	 * @since 0.1.0
    	 * @category Lang
    	 * @param {*} value The value to check.
    	 * @returns {boolean} Returns `true` if `value` is a function, else `false`.
    	 * @example
    	 *
    	 * _.isFunction(_);
    	 * // => true
    	 *
    	 * _.isFunction(/abc/);
    	 * // => false
    	 */
    	function isFunction(value) {
    	  if (!isObject(value)) {
    	    return false;
    	  }
    	  // The use of `Object#toString` avoids issues with the `typeof` operator
    	  // in Safari 9 which returns 'object' for typed arrays and other constructors.
    	  var tag = baseGetTag(value);
    	  return tag == funcTag || tag == genTag || tag == asyncTag || tag == proxyTag;
    	}

    	isFunction_1 = isFunction;
    	return isFunction_1;
    }

    var _coreJsData;
    var hasRequired_coreJsData;

    function require_coreJsData () {
    	if (hasRequired_coreJsData) return _coreJsData;
    	hasRequired_coreJsData = 1;
    	var root = require_root();

    	/** Used to detect overreaching core-js shims. */
    	var coreJsData = root['__core-js_shared__'];

    	_coreJsData = coreJsData;
    	return _coreJsData;
    }

    var _isMasked;
    var hasRequired_isMasked;

    function require_isMasked () {
    	if (hasRequired_isMasked) return _isMasked;
    	hasRequired_isMasked = 1;
    	var coreJsData = require_coreJsData();

    	/** Used to detect methods masquerading as native. */
    	var maskSrcKey = (function() {
    	  var uid = /[^.]+$/.exec(coreJsData && coreJsData.keys && coreJsData.keys.IE_PROTO || '');
    	  return uid ? ('Symbol(src)_1.' + uid) : '';
    	}());

    	/**
    	 * Checks if `func` has its source masked.
    	 *
    	 * @private
    	 * @param {Function} func The function to check.
    	 * @returns {boolean} Returns `true` if `func` is masked, else `false`.
    	 */
    	function isMasked(func) {
    	  return !!maskSrcKey && (maskSrcKey in func);
    	}

    	_isMasked = isMasked;
    	return _isMasked;
    }

    /** Used for built-in method references. */

    var _toSource;
    var hasRequired_toSource;

    function require_toSource () {
    	if (hasRequired_toSource) return _toSource;
    	hasRequired_toSource = 1;
    	var funcProto = Function.prototype;

    	/** Used to resolve the decompiled source of functions. */
    	var funcToString = funcProto.toString;

    	/**
    	 * Converts `func` to its source code.
    	 *
    	 * @private
    	 * @param {Function} func The function to convert.
    	 * @returns {string} Returns the source code.
    	 */
    	function toSource(func) {
    	  if (func != null) {
    	    try {
    	      return funcToString.call(func);
    	    } catch (e) {}
    	    try {
    	      return (func + '');
    	    } catch (e) {}
    	  }
    	  return '';
    	}

    	_toSource = toSource;
    	return _toSource;
    }

    var _baseIsNative;
    var hasRequired_baseIsNative;

    function require_baseIsNative () {
    	if (hasRequired_baseIsNative) return _baseIsNative;
    	hasRequired_baseIsNative = 1;
    	var isFunction = requireIsFunction(),
    	    isMasked = require_isMasked(),
    	    isObject = requireIsObject(),
    	    toSource = require_toSource();

    	/**
    	 * Used to match `RegExp`
    	 * [syntax characters](http://ecma-international.org/ecma-262/7.0/#sec-patterns).
    	 */
    	var reRegExpChar = /[\\^$.*+?()[\]{}|]/g;

    	/** Used to detect host constructors (Safari). */
    	var reIsHostCtor = /^\[object .+?Constructor\]$/;

    	/** Used for built-in method references. */
    	var funcProto = Function.prototype,
    	    objectProto = Object.prototype;

    	/** Used to resolve the decompiled source of functions. */
    	var funcToString = funcProto.toString;

    	/** Used to check objects for own properties. */
    	var hasOwnProperty = objectProto.hasOwnProperty;

    	/** Used to detect if a method is native. */
    	var reIsNative = RegExp('^' +
    	  funcToString.call(hasOwnProperty).replace(reRegExpChar, '\\$&')
    	  .replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, '$1.*?') + '$'
    	);

    	/**
    	 * The base implementation of `_.isNative` without bad shim checks.
    	 *
    	 * @private
    	 * @param {*} value The value to check.
    	 * @returns {boolean} Returns `true` if `value` is a native function,
    	 *  else `false`.
    	 */
    	function baseIsNative(value) {
    	  if (!isObject(value) || isMasked(value)) {
    	    return false;
    	  }
    	  var pattern = isFunction(value) ? reIsNative : reIsHostCtor;
    	  return pattern.test(toSource(value));
    	}

    	_baseIsNative = baseIsNative;
    	return _baseIsNative;
    }

    /**
     * Gets the value at `key` of `object`.
     *
     * @private
     * @param {Object} [object] The object to query.
     * @param {string} key The key of the property to get.
     * @returns {*} Returns the property value.
     */

    var _getValue;
    var hasRequired_getValue;

    function require_getValue () {
    	if (hasRequired_getValue) return _getValue;
    	hasRequired_getValue = 1;
    	function getValue(object, key) {
    	  return object == null ? undefined : object[key];
    	}

    	_getValue = getValue;
    	return _getValue;
    }

    var _getNative;
    var hasRequired_getNative;

    function require_getNative () {
    	if (hasRequired_getNative) return _getNative;
    	hasRequired_getNative = 1;
    	var baseIsNative = require_baseIsNative(),
    	    getValue = require_getValue();

    	/**
    	 * Gets the native function at `key` of `object`.
    	 *
    	 * @private
    	 * @param {Object} object The object to query.
    	 * @param {string} key The key of the method to get.
    	 * @returns {*} Returns the function if it's native, else `undefined`.
    	 */
    	function getNative(object, key) {
    	  var value = getValue(object, key);
    	  return baseIsNative(value) ? value : undefined;
    	}

    	_getNative = getNative;
    	return _getNative;
    }

    var _Map;
    var hasRequired_Map;

    function require_Map () {
    	if (hasRequired_Map) return _Map;
    	hasRequired_Map = 1;
    	var getNative = require_getNative(),
    	    root = require_root();

    	/* Built-in method references that are verified to be native. */
    	var Map = getNative(root, 'Map');

    	_Map = Map;
    	return _Map;
    }

    var _nativeCreate;
    var hasRequired_nativeCreate;

    function require_nativeCreate () {
    	if (hasRequired_nativeCreate) return _nativeCreate;
    	hasRequired_nativeCreate = 1;
    	var getNative = require_getNative();

    	/* Built-in method references that are verified to be native. */
    	var nativeCreate = getNative(Object, 'create');

    	_nativeCreate = nativeCreate;
    	return _nativeCreate;
    }

    var _hashClear;
    var hasRequired_hashClear;

    function require_hashClear () {
    	if (hasRequired_hashClear) return _hashClear;
    	hasRequired_hashClear = 1;
    	var nativeCreate = require_nativeCreate();

    	/**
    	 * Removes all key-value entries from the hash.
    	 *
    	 * @private
    	 * @name clear
    	 * @memberOf Hash
    	 */
    	function hashClear() {
    	  this.__data__ = nativeCreate ? nativeCreate(null) : {};
    	  this.size = 0;
    	}

    	_hashClear = hashClear;
    	return _hashClear;
    }

    /**
     * Removes `key` and its value from the hash.
     *
     * @private
     * @name delete
     * @memberOf Hash
     * @param {Object} hash The hash to modify.
     * @param {string} key The key of the value to remove.
     * @returns {boolean} Returns `true` if the entry was removed, else `false`.
     */

    var _hashDelete;
    var hasRequired_hashDelete;

    function require_hashDelete () {
    	if (hasRequired_hashDelete) return _hashDelete;
    	hasRequired_hashDelete = 1;
    	function hashDelete(key) {
    	  var result = this.has(key) && delete this.__data__[key];
    	  this.size -= result ? 1 : 0;
    	  return result;
    	}

    	_hashDelete = hashDelete;
    	return _hashDelete;
    }

    var _hashGet;
    var hasRequired_hashGet;

    function require_hashGet () {
    	if (hasRequired_hashGet) return _hashGet;
    	hasRequired_hashGet = 1;
    	var nativeCreate = require_nativeCreate();

    	/** Used to stand-in for `undefined` hash values. */
    	var HASH_UNDEFINED = '__lodash_hash_undefined__';

    	/** Used for built-in method references. */
    	var objectProto = Object.prototype;

    	/** Used to check objects for own properties. */
    	var hasOwnProperty = objectProto.hasOwnProperty;

    	/**
    	 * Gets the hash value for `key`.
    	 *
    	 * @private
    	 * @name get
    	 * @memberOf Hash
    	 * @param {string} key The key of the value to get.
    	 * @returns {*} Returns the entry value.
    	 */
    	function hashGet(key) {
    	  var data = this.__data__;
    	  if (nativeCreate) {
    	    var result = data[key];
    	    return result === HASH_UNDEFINED ? undefined : result;
    	  }
    	  return hasOwnProperty.call(data, key) ? data[key] : undefined;
    	}

    	_hashGet = hashGet;
    	return _hashGet;
    }

    var _hashHas;
    var hasRequired_hashHas;

    function require_hashHas () {
    	if (hasRequired_hashHas) return _hashHas;
    	hasRequired_hashHas = 1;
    	var nativeCreate = require_nativeCreate();

    	/** Used for built-in method references. */
    	var objectProto = Object.prototype;

    	/** Used to check objects for own properties. */
    	var hasOwnProperty = objectProto.hasOwnProperty;

    	/**
    	 * Checks if a hash value for `key` exists.
    	 *
    	 * @private
    	 * @name has
    	 * @memberOf Hash
    	 * @param {string} key The key of the entry to check.
    	 * @returns {boolean} Returns `true` if an entry for `key` exists, else `false`.
    	 */
    	function hashHas(key) {
    	  var data = this.__data__;
    	  return nativeCreate ? (data[key] !== undefined) : hasOwnProperty.call(data, key);
    	}

    	_hashHas = hashHas;
    	return _hashHas;
    }

    var _hashSet;
    var hasRequired_hashSet;

    function require_hashSet () {
    	if (hasRequired_hashSet) return _hashSet;
    	hasRequired_hashSet = 1;
    	var nativeCreate = require_nativeCreate();

    	/** Used to stand-in for `undefined` hash values. */
    	var HASH_UNDEFINED = '__lodash_hash_undefined__';

    	/**
    	 * Sets the hash `key` to `value`.
    	 *
    	 * @private
    	 * @name set
    	 * @memberOf Hash
    	 * @param {string} key The key of the value to set.
    	 * @param {*} value The value to set.
    	 * @returns {Object} Returns the hash instance.
    	 */
    	function hashSet(key, value) {
    	  var data = this.__data__;
    	  this.size += this.has(key) ? 0 : 1;
    	  data[key] = (nativeCreate && value === undefined) ? HASH_UNDEFINED : value;
    	  return this;
    	}

    	_hashSet = hashSet;
    	return _hashSet;
    }

    var _Hash;
    var hasRequired_Hash;

    function require_Hash () {
    	if (hasRequired_Hash) return _Hash;
    	hasRequired_Hash = 1;
    	var hashClear = require_hashClear(),
    	    hashDelete = require_hashDelete(),
    	    hashGet = require_hashGet(),
    	    hashHas = require_hashHas(),
    	    hashSet = require_hashSet();

    	/**
    	 * Creates a hash object.
    	 *
    	 * @private
    	 * @constructor
    	 * @param {Array} [entries] The key-value pairs to cache.
    	 */
    	function Hash(entries) {
    	  var index = -1,
    	      length = entries == null ? 0 : entries.length;

    	  this.clear();
    	  while (++index < length) {
    	    var entry = entries[index];
    	    this.set(entry[0], entry[1]);
    	  }
    	}

    	// Add methods to `Hash`.
    	Hash.prototype.clear = hashClear;
    	Hash.prototype['delete'] = hashDelete;
    	Hash.prototype.get = hashGet;
    	Hash.prototype.has = hashHas;
    	Hash.prototype.set = hashSet;

    	_Hash = Hash;
    	return _Hash;
    }

    var _mapCacheClear;
    var hasRequired_mapCacheClear;

    function require_mapCacheClear () {
    	if (hasRequired_mapCacheClear) return _mapCacheClear;
    	hasRequired_mapCacheClear = 1;
    	var Hash = require_Hash(),
    	    ListCache = require_ListCache(),
    	    Map = require_Map();

    	/**
    	 * Removes all key-value entries from the map.
    	 *
    	 * @private
    	 * @name clear
    	 * @memberOf MapCache
    	 */
    	function mapCacheClear() {
    	  this.size = 0;
    	  this.__data__ = {
    	    'hash': new Hash,
    	    'map': new (Map || ListCache),
    	    'string': new Hash
    	  };
    	}

    	_mapCacheClear = mapCacheClear;
    	return _mapCacheClear;
    }

    /**
     * Checks if `value` is suitable for use as unique object key.
     *
     * @private
     * @param {*} value The value to check.
     * @returns {boolean} Returns `true` if `value` is suitable, else `false`.
     */

    var _isKeyable;
    var hasRequired_isKeyable;

    function require_isKeyable () {
    	if (hasRequired_isKeyable) return _isKeyable;
    	hasRequired_isKeyable = 1;
    	function isKeyable(value) {
    	  var type = typeof value;
    	  return (type == 'string' || type == 'number' || type == 'symbol' || type == 'boolean')
    	    ? (value !== '__proto__')
    	    : (value === null);
    	}

    	_isKeyable = isKeyable;
    	return _isKeyable;
    }

    var _getMapData;
    var hasRequired_getMapData;

    function require_getMapData () {
    	if (hasRequired_getMapData) return _getMapData;
    	hasRequired_getMapData = 1;
    	var isKeyable = require_isKeyable();

    	/**
    	 * Gets the data for `map`.
    	 *
    	 * @private
    	 * @param {Object} map The map to query.
    	 * @param {string} key The reference key.
    	 * @returns {*} Returns the map data.
    	 */
    	function getMapData(map, key) {
    	  var data = map.__data__;
    	  return isKeyable(key)
    	    ? data[typeof key == 'string' ? 'string' : 'hash']
    	    : data.map;
    	}

    	_getMapData = getMapData;
    	return _getMapData;
    }

    var _mapCacheDelete;
    var hasRequired_mapCacheDelete;

    function require_mapCacheDelete () {
    	if (hasRequired_mapCacheDelete) return _mapCacheDelete;
    	hasRequired_mapCacheDelete = 1;
    	var getMapData = require_getMapData();

    	/**
    	 * Removes `key` and its value from the map.
    	 *
    	 * @private
    	 * @name delete
    	 * @memberOf MapCache
    	 * @param {string} key The key of the value to remove.
    	 * @returns {boolean} Returns `true` if the entry was removed, else `false`.
    	 */
    	function mapCacheDelete(key) {
    	  var result = getMapData(this, key)['delete'](key);
    	  this.size -= result ? 1 : 0;
    	  return result;
    	}

    	_mapCacheDelete = mapCacheDelete;
    	return _mapCacheDelete;
    }

    var _mapCacheGet;
    var hasRequired_mapCacheGet;

    function require_mapCacheGet () {
    	if (hasRequired_mapCacheGet) return _mapCacheGet;
    	hasRequired_mapCacheGet = 1;
    	var getMapData = require_getMapData();

    	/**
    	 * Gets the map value for `key`.
    	 *
    	 * @private
    	 * @name get
    	 * @memberOf MapCache
    	 * @param {string} key The key of the value to get.
    	 * @returns {*} Returns the entry value.
    	 */
    	function mapCacheGet(key) {
    	  return getMapData(this, key).get(key);
    	}

    	_mapCacheGet = mapCacheGet;
    	return _mapCacheGet;
    }

    var _mapCacheHas;
    var hasRequired_mapCacheHas;

    function require_mapCacheHas () {
    	if (hasRequired_mapCacheHas) return _mapCacheHas;
    	hasRequired_mapCacheHas = 1;
    	var getMapData = require_getMapData();

    	/**
    	 * Checks if a map value for `key` exists.
    	 *
    	 * @private
    	 * @name has
    	 * @memberOf MapCache
    	 * @param {string} key The key of the entry to check.
    	 * @returns {boolean} Returns `true` if an entry for `key` exists, else `false`.
    	 */
    	function mapCacheHas(key) {
    	  return getMapData(this, key).has(key);
    	}

    	_mapCacheHas = mapCacheHas;
    	return _mapCacheHas;
    }

    var _mapCacheSet;
    var hasRequired_mapCacheSet;

    function require_mapCacheSet () {
    	if (hasRequired_mapCacheSet) return _mapCacheSet;
    	hasRequired_mapCacheSet = 1;
    	var getMapData = require_getMapData();

    	/**
    	 * Sets the map `key` to `value`.
    	 *
    	 * @private
    	 * @name set
    	 * @memberOf MapCache
    	 * @param {string} key The key of the value to set.
    	 * @param {*} value The value to set.
    	 * @returns {Object} Returns the map cache instance.
    	 */
    	function mapCacheSet(key, value) {
    	  var data = getMapData(this, key),
    	      size = data.size;

    	  data.set(key, value);
    	  this.size += data.size == size ? 0 : 1;
    	  return this;
    	}

    	_mapCacheSet = mapCacheSet;
    	return _mapCacheSet;
    }

    var _MapCache;
    var hasRequired_MapCache;

    function require_MapCache () {
    	if (hasRequired_MapCache) return _MapCache;
    	hasRequired_MapCache = 1;
    	var mapCacheClear = require_mapCacheClear(),
    	    mapCacheDelete = require_mapCacheDelete(),
    	    mapCacheGet = require_mapCacheGet(),
    	    mapCacheHas = require_mapCacheHas(),
    	    mapCacheSet = require_mapCacheSet();

    	/**
    	 * Creates a map cache object to store key-value pairs.
    	 *
    	 * @private
    	 * @constructor
    	 * @param {Array} [entries] The key-value pairs to cache.
    	 */
    	function MapCache(entries) {
    	  var index = -1,
    	      length = entries == null ? 0 : entries.length;

    	  this.clear();
    	  while (++index < length) {
    	    var entry = entries[index];
    	    this.set(entry[0], entry[1]);
    	  }
    	}

    	// Add methods to `MapCache`.
    	MapCache.prototype.clear = mapCacheClear;
    	MapCache.prototype['delete'] = mapCacheDelete;
    	MapCache.prototype.get = mapCacheGet;
    	MapCache.prototype.has = mapCacheHas;
    	MapCache.prototype.set = mapCacheSet;

    	_MapCache = MapCache;
    	return _MapCache;
    }

    var _stackSet;
    var hasRequired_stackSet;

    function require_stackSet () {
    	if (hasRequired_stackSet) return _stackSet;
    	hasRequired_stackSet = 1;
    	var ListCache = require_ListCache(),
    	    Map = require_Map(),
    	    MapCache = require_MapCache();

    	/** Used as the size to enable large array optimizations. */
    	var LARGE_ARRAY_SIZE = 200;

    	/**
    	 * Sets the stack `key` to `value`.
    	 *
    	 * @private
    	 * @name set
    	 * @memberOf Stack
    	 * @param {string} key The key of the value to set.
    	 * @param {*} value The value to set.
    	 * @returns {Object} Returns the stack cache instance.
    	 */
    	function stackSet(key, value) {
    	  var data = this.__data__;
    	  if (data instanceof ListCache) {
    	    var pairs = data.__data__;
    	    if (!Map || (pairs.length < LARGE_ARRAY_SIZE - 1)) {
    	      pairs.push([key, value]);
    	      this.size = ++data.size;
    	      return this;
    	    }
    	    data = this.__data__ = new MapCache(pairs);
    	  }
    	  data.set(key, value);
    	  this.size = data.size;
    	  return this;
    	}

    	_stackSet = stackSet;
    	return _stackSet;
    }

    var _Stack;
    var hasRequired_Stack;

    function require_Stack () {
    	if (hasRequired_Stack) return _Stack;
    	hasRequired_Stack = 1;
    	var ListCache = require_ListCache(),
    	    stackClear = require_stackClear(),
    	    stackDelete = require_stackDelete(),
    	    stackGet = require_stackGet(),
    	    stackHas = require_stackHas(),
    	    stackSet = require_stackSet();

    	/**
    	 * Creates a stack cache object to store key-value pairs.
    	 *
    	 * @private
    	 * @constructor
    	 * @param {Array} [entries] The key-value pairs to cache.
    	 */
    	function Stack(entries) {
    	  var data = this.__data__ = new ListCache(entries);
    	  this.size = data.size;
    	}

    	// Add methods to `Stack`.
    	Stack.prototype.clear = stackClear;
    	Stack.prototype['delete'] = stackDelete;
    	Stack.prototype.get = stackGet;
    	Stack.prototype.has = stackHas;
    	Stack.prototype.set = stackSet;

    	_Stack = Stack;
    	return _Stack;
    }

    /**
     * A specialized version of `_.forEach` for arrays without support for
     * iteratee shorthands.
     *
     * @private
     * @param {Array} [array] The array to iterate over.
     * @param {Function} iteratee The function invoked per iteration.
     * @returns {Array} Returns `array`.
     */

    var _arrayEach;
    var hasRequired_arrayEach;

    function require_arrayEach () {
    	if (hasRequired_arrayEach) return _arrayEach;
    	hasRequired_arrayEach = 1;
    	function arrayEach(array, iteratee) {
    	  var index = -1,
    	      length = array == null ? 0 : array.length;

    	  while (++index < length) {
    	    if (iteratee(array[index], index, array) === false) {
    	      break;
    	    }
    	  }
    	  return array;
    	}

    	_arrayEach = arrayEach;
    	return _arrayEach;
    }

    var _defineProperty;
    var hasRequired_defineProperty;

    function require_defineProperty () {
    	if (hasRequired_defineProperty) return _defineProperty;
    	hasRequired_defineProperty = 1;
    	var getNative = require_getNative();

    	var defineProperty = (function() {
    	  try {
    	    var func = getNative(Object, 'defineProperty');
    	    func({}, '', {});
    	    return func;
    	  } catch (e) {}
    	}());

    	_defineProperty = defineProperty;
    	return _defineProperty;
    }

    var _baseAssignValue;
    var hasRequired_baseAssignValue;

    function require_baseAssignValue () {
    	if (hasRequired_baseAssignValue) return _baseAssignValue;
    	hasRequired_baseAssignValue = 1;
    	var defineProperty = require_defineProperty();

    	/**
    	 * The base implementation of `assignValue` and `assignMergeValue` without
    	 * value checks.
    	 *
    	 * @private
    	 * @param {Object} object The object to modify.
    	 * @param {string} key The key of the property to assign.
    	 * @param {*} value The value to assign.
    	 */
    	function baseAssignValue(object, key, value) {
    	  if (key == '__proto__' && defineProperty) {
    	    defineProperty(object, key, {
    	      'configurable': true,
    	      'enumerable': true,
    	      'value': value,
    	      'writable': true
    	    });
    	  } else {
    	    object[key] = value;
    	  }
    	}

    	_baseAssignValue = baseAssignValue;
    	return _baseAssignValue;
    }

    var _assignValue;
    var hasRequired_assignValue;

    function require_assignValue () {
    	if (hasRequired_assignValue) return _assignValue;
    	hasRequired_assignValue = 1;
    	var baseAssignValue = require_baseAssignValue(),
    	    eq = requireEq();

    	/** Used for built-in method references. */
    	var objectProto = Object.prototype;

    	/** Used to check objects for own properties. */
    	var hasOwnProperty = objectProto.hasOwnProperty;

    	/**
    	 * Assigns `value` to `key` of `object` if the existing value is not equivalent
    	 * using [`SameValueZero`](http://ecma-international.org/ecma-262/7.0/#sec-samevaluezero)
    	 * for equality comparisons.
    	 *
    	 * @private
    	 * @param {Object} object The object to modify.
    	 * @param {string} key The key of the property to assign.
    	 * @param {*} value The value to assign.
    	 */
    	function assignValue(object, key, value) {
    	  var objValue = object[key];
    	  if (!(hasOwnProperty.call(object, key) && eq(objValue, value)) ||
    	      (value === undefined && !(key in object))) {
    	    baseAssignValue(object, key, value);
    	  }
    	}

    	_assignValue = assignValue;
    	return _assignValue;
    }

    var _copyObject;
    var hasRequired_copyObject;

    function require_copyObject () {
    	if (hasRequired_copyObject) return _copyObject;
    	hasRequired_copyObject = 1;
    	var assignValue = require_assignValue(),
    	    baseAssignValue = require_baseAssignValue();

    	/**
    	 * Copies properties of `source` to `object`.
    	 *
    	 * @private
    	 * @param {Object} source The object to copy properties from.
    	 * @param {Array} props The property identifiers to copy.
    	 * @param {Object} [object={}] The object to copy properties to.
    	 * @param {Function} [customizer] The function to customize copied values.
    	 * @returns {Object} Returns `object`.
    	 */
    	function copyObject(source, props, object, customizer) {
    	  var isNew = !object;
    	  object || (object = {});

    	  var index = -1,
    	      length = props.length;

    	  while (++index < length) {
    	    var key = props[index];

    	    var newValue = customizer
    	      ? customizer(object[key], source[key], key, object, source)
    	      : undefined;

    	    if (newValue === undefined) {
    	      newValue = source[key];
    	    }
    	    if (isNew) {
    	      baseAssignValue(object, key, newValue);
    	    } else {
    	      assignValue(object, key, newValue);
    	    }
    	  }
    	  return object;
    	}

    	_copyObject = copyObject;
    	return _copyObject;
    }

    /**
     * The base implementation of `_.times` without support for iteratee shorthands
     * or max array length checks.
     *
     * @private
     * @param {number} n The number of times to invoke `iteratee`.
     * @param {Function} iteratee The function invoked per iteration.
     * @returns {Array} Returns the array of results.
     */

    var _baseTimes;
    var hasRequired_baseTimes;

    function require_baseTimes () {
    	if (hasRequired_baseTimes) return _baseTimes;
    	hasRequired_baseTimes = 1;
    	function baseTimes(n, iteratee) {
    	  var index = -1,
    	      result = Array(n);

    	  while (++index < n) {
    	    result[index] = iteratee(index);
    	  }
    	  return result;
    	}

    	_baseTimes = baseTimes;
    	return _baseTimes;
    }

    /**
     * Checks if `value` is object-like. A value is object-like if it's not `null`
     * and has a `typeof` result of "object".
     *
     * @static
     * @memberOf _
     * @since 4.0.0
     * @category Lang
     * @param {*} value The value to check.
     * @returns {boolean} Returns `true` if `value` is object-like, else `false`.
     * @example
     *
     * _.isObjectLike({});
     * // => true
     *
     * _.isObjectLike([1, 2, 3]);
     * // => true
     *
     * _.isObjectLike(_.noop);
     * // => false
     *
     * _.isObjectLike(null);
     * // => false
     */

    var isObjectLike_1;
    var hasRequiredIsObjectLike;

    function requireIsObjectLike () {
    	if (hasRequiredIsObjectLike) return isObjectLike_1;
    	hasRequiredIsObjectLike = 1;
    	function isObjectLike(value) {
    	  return value != null && typeof value == 'object';
    	}

    	isObjectLike_1 = isObjectLike;
    	return isObjectLike_1;
    }

    var _baseIsArguments;
    var hasRequired_baseIsArguments;

    function require_baseIsArguments () {
    	if (hasRequired_baseIsArguments) return _baseIsArguments;
    	hasRequired_baseIsArguments = 1;
    	var baseGetTag = require_baseGetTag(),
    	    isObjectLike = requireIsObjectLike();

    	/** `Object#toString` result references. */
    	var argsTag = '[object Arguments]';

    	/**
    	 * The base implementation of `_.isArguments`.
    	 *
    	 * @private
    	 * @param {*} value The value to check.
    	 * @returns {boolean} Returns `true` if `value` is an `arguments` object,
    	 */
    	function baseIsArguments(value) {
    	  return isObjectLike(value) && baseGetTag(value) == argsTag;
    	}

    	_baseIsArguments = baseIsArguments;
    	return _baseIsArguments;
    }

    var isArguments_1;
    var hasRequiredIsArguments;

    function requireIsArguments () {
    	if (hasRequiredIsArguments) return isArguments_1;
    	hasRequiredIsArguments = 1;
    	var baseIsArguments = require_baseIsArguments(),
    	    isObjectLike = requireIsObjectLike();

    	/** Used for built-in method references. */
    	var objectProto = Object.prototype;

    	/** Used to check objects for own properties. */
    	var hasOwnProperty = objectProto.hasOwnProperty;

    	/** Built-in value references. */
    	var propertyIsEnumerable = objectProto.propertyIsEnumerable;

    	/**
    	 * Checks if `value` is likely an `arguments` object.
    	 *
    	 * @static
    	 * @memberOf _
    	 * @since 0.1.0
    	 * @category Lang
    	 * @param {*} value The value to check.
    	 * @returns {boolean} Returns `true` if `value` is an `arguments` object,
    	 *  else `false`.
    	 * @example
    	 *
    	 * _.isArguments(function() { return arguments; }());
    	 * // => true
    	 *
    	 * _.isArguments([1, 2, 3]);
    	 * // => false
    	 */
    	var isArguments = baseIsArguments(function() { return arguments; }()) ? baseIsArguments : function(value) {
    	  return isObjectLike(value) && hasOwnProperty.call(value, 'callee') &&
    	    !propertyIsEnumerable.call(value, 'callee');
    	};

    	isArguments_1 = isArguments;
    	return isArguments_1;
    }

    /**
     * Checks if `value` is classified as an `Array` object.
     *
     * @static
     * @memberOf _
     * @since 0.1.0
     * @category Lang
     * @param {*} value The value to check.
     * @returns {boolean} Returns `true` if `value` is an array, else `false`.
     * @example
     *
     * _.isArray([1, 2, 3]);
     * // => true
     *
     * _.isArray(document.body.children);
     * // => false
     *
     * _.isArray('abc');
     * // => false
     *
     * _.isArray(_.noop);
     * // => false
     */

    var isArray_1;
    var hasRequiredIsArray;

    function requireIsArray () {
    	if (hasRequiredIsArray) return isArray_1;
    	hasRequiredIsArray = 1;
    	var isArray = Array.isArray;

    	isArray_1 = isArray;
    	return isArray_1;
    }

    var isBuffer = {exports: {}};

    /**
     * This method returns `false`.
     *
     * @static
     * @memberOf _
     * @since 4.13.0
     * @category Util
     * @returns {boolean} Returns `false`.
     * @example
     *
     * _.times(2, _.stubFalse);
     * // => [false, false]
     */

    var stubFalse_1;
    var hasRequiredStubFalse;

    function requireStubFalse () {
    	if (hasRequiredStubFalse) return stubFalse_1;
    	hasRequiredStubFalse = 1;
    	function stubFalse() {
    	  return false;
    	}

    	stubFalse_1 = stubFalse;
    	return stubFalse_1;
    }

    isBuffer.exports;

    var hasRequiredIsBuffer;

    function requireIsBuffer () {
    	if (hasRequiredIsBuffer) return isBuffer.exports;
    	hasRequiredIsBuffer = 1;
    	(function (module, exports) {
    		var root = require_root(),
    		    stubFalse = requireStubFalse();

    		/** Detect free variable `exports`. */
    		var freeExports = exports && !exports.nodeType && exports;

    		/** Detect free variable `module`. */
    		var freeModule = freeExports && 'object' == 'object' && module && !module.nodeType && module;

    		/** Detect the popular CommonJS extension `module.exports`. */
    		var moduleExports = freeModule && freeModule.exports === freeExports;

    		/** Built-in value references. */
    		var Buffer = moduleExports ? root.Buffer : undefined;

    		/* Built-in method references for those with the same name as other `lodash` methods. */
    		var nativeIsBuffer = Buffer ? Buffer.isBuffer : undefined;

    		/**
    		 * Checks if `value` is a buffer.
    		 *
    		 * @static
    		 * @memberOf _
    		 * @since 4.3.0
    		 * @category Lang
    		 * @param {*} value The value to check.
    		 * @returns {boolean} Returns `true` if `value` is a buffer, else `false`.
    		 * @example
    		 *
    		 * _.isBuffer(new Buffer(2));
    		 * // => true
    		 *
    		 * _.isBuffer(new Uint8Array(2));
    		 * // => false
    		 */
    		var isBuffer = nativeIsBuffer || stubFalse;

    		module.exports = isBuffer; 
    	} (isBuffer, isBuffer.exports));
    	return isBuffer.exports;
    }

    /** Used as references for various `Number` constants. */

    var _isIndex;
    var hasRequired_isIndex;

    function require_isIndex () {
    	if (hasRequired_isIndex) return _isIndex;
    	hasRequired_isIndex = 1;
    	var MAX_SAFE_INTEGER = 9007199254740991;

    	/** Used to detect unsigned integer values. */
    	var reIsUint = /^(?:0|[1-9]\d*)$/;

    	/**
    	 * Checks if `value` is a valid array-like index.
    	 *
    	 * @private
    	 * @param {*} value The value to check.
    	 * @param {number} [length=MAX_SAFE_INTEGER] The upper bounds of a valid index.
    	 * @returns {boolean} Returns `true` if `value` is a valid index, else `false`.
    	 */
    	function isIndex(value, length) {
    	  var type = typeof value;
    	  length = length == null ? MAX_SAFE_INTEGER : length;

    	  return !!length &&
    	    (type == 'number' ||
    	      (type != 'symbol' && reIsUint.test(value))) &&
    	        (value > -1 && value % 1 == 0 && value < length);
    	}

    	_isIndex = isIndex;
    	return _isIndex;
    }

    /** Used as references for various `Number` constants. */

    var isLength_1;
    var hasRequiredIsLength;

    function requireIsLength () {
    	if (hasRequiredIsLength) return isLength_1;
    	hasRequiredIsLength = 1;
    	var MAX_SAFE_INTEGER = 9007199254740991;

    	/**
    	 * Checks if `value` is a valid array-like length.
    	 *
    	 * **Note:** This method is loosely based on
    	 * [`ToLength`](http://ecma-international.org/ecma-262/7.0/#sec-tolength).
    	 *
    	 * @static
    	 * @memberOf _
    	 * @since 4.0.0
    	 * @category Lang
    	 * @param {*} value The value to check.
    	 * @returns {boolean} Returns `true` if `value` is a valid length, else `false`.
    	 * @example
    	 *
    	 * _.isLength(3);
    	 * // => true
    	 *
    	 * _.isLength(Number.MIN_VALUE);
    	 * // => false
    	 *
    	 * _.isLength(Infinity);
    	 * // => false
    	 *
    	 * _.isLength('3');
    	 * // => false
    	 */
    	function isLength(value) {
    	  return typeof value == 'number' &&
    	    value > -1 && value % 1 == 0 && value <= MAX_SAFE_INTEGER;
    	}

    	isLength_1 = isLength;
    	return isLength_1;
    }

    var _baseIsTypedArray;
    var hasRequired_baseIsTypedArray;

    function require_baseIsTypedArray () {
    	if (hasRequired_baseIsTypedArray) return _baseIsTypedArray;
    	hasRequired_baseIsTypedArray = 1;
    	var baseGetTag = require_baseGetTag(),
    	    isLength = requireIsLength(),
    	    isObjectLike = requireIsObjectLike();

    	/** `Object#toString` result references. */
    	var argsTag = '[object Arguments]',
    	    arrayTag = '[object Array]',
    	    boolTag = '[object Boolean]',
    	    dateTag = '[object Date]',
    	    errorTag = '[object Error]',
    	    funcTag = '[object Function]',
    	    mapTag = '[object Map]',
    	    numberTag = '[object Number]',
    	    objectTag = '[object Object]',
    	    regexpTag = '[object RegExp]',
    	    setTag = '[object Set]',
    	    stringTag = '[object String]',
    	    weakMapTag = '[object WeakMap]';

    	var arrayBufferTag = '[object ArrayBuffer]',
    	    dataViewTag = '[object DataView]',
    	    float32Tag = '[object Float32Array]',
    	    float64Tag = '[object Float64Array]',
    	    int8Tag = '[object Int8Array]',
    	    int16Tag = '[object Int16Array]',
    	    int32Tag = '[object Int32Array]',
    	    uint8Tag = '[object Uint8Array]',
    	    uint8ClampedTag = '[object Uint8ClampedArray]',
    	    uint16Tag = '[object Uint16Array]',
    	    uint32Tag = '[object Uint32Array]';

    	/** Used to identify `toStringTag` values of typed arrays. */
    	var typedArrayTags = {};
    	typedArrayTags[float32Tag] = typedArrayTags[float64Tag] =
    	typedArrayTags[int8Tag] = typedArrayTags[int16Tag] =
    	typedArrayTags[int32Tag] = typedArrayTags[uint8Tag] =
    	typedArrayTags[uint8ClampedTag] = typedArrayTags[uint16Tag] =
    	typedArrayTags[uint32Tag] = true;
    	typedArrayTags[argsTag] = typedArrayTags[arrayTag] =
    	typedArrayTags[arrayBufferTag] = typedArrayTags[boolTag] =
    	typedArrayTags[dataViewTag] = typedArrayTags[dateTag] =
    	typedArrayTags[errorTag] = typedArrayTags[funcTag] =
    	typedArrayTags[mapTag] = typedArrayTags[numberTag] =
    	typedArrayTags[objectTag] = typedArrayTags[regexpTag] =
    	typedArrayTags[setTag] = typedArrayTags[stringTag] =
    	typedArrayTags[weakMapTag] = false;

    	/**
    	 * The base implementation of `_.isTypedArray` without Node.js optimizations.
    	 *
    	 * @private
    	 * @param {*} value The value to check.
    	 * @returns {boolean} Returns `true` if `value` is a typed array, else `false`.
    	 */
    	function baseIsTypedArray(value) {
    	  return isObjectLike(value) &&
    	    isLength(value.length) && !!typedArrayTags[baseGetTag(value)];
    	}

    	_baseIsTypedArray = baseIsTypedArray;
    	return _baseIsTypedArray;
    }

    /**
     * The base implementation of `_.unary` without support for storing metadata.
     *
     * @private
     * @param {Function} func The function to cap arguments for.
     * @returns {Function} Returns the new capped function.
     */

    var _baseUnary;
    var hasRequired_baseUnary;

    function require_baseUnary () {
    	if (hasRequired_baseUnary) return _baseUnary;
    	hasRequired_baseUnary = 1;
    	function baseUnary(func) {
    	  return function(value) {
    	    return func(value);
    	  };
    	}

    	_baseUnary = baseUnary;
    	return _baseUnary;
    }

    var _nodeUtil = {exports: {}};

    _nodeUtil.exports;

    var hasRequired_nodeUtil;

    function require_nodeUtil () {
    	if (hasRequired_nodeUtil) return _nodeUtil.exports;
    	hasRequired_nodeUtil = 1;
    	(function (module, exports) {
    		var freeGlobal = require_freeGlobal();

    		/** Detect free variable `exports`. */
    		var freeExports = exports && !exports.nodeType && exports;

    		/** Detect free variable `module`. */
    		var freeModule = freeExports && 'object' == 'object' && module && !module.nodeType && module;

    		/** Detect the popular CommonJS extension `module.exports`. */
    		var moduleExports = freeModule && freeModule.exports === freeExports;

    		/** Detect free variable `process` from Node.js. */
    		var freeProcess = moduleExports && freeGlobal.process;

    		/** Used to access faster Node.js helpers. */
    		var nodeUtil = (function() {
    		  try {
    		    // Use `util.types` for Node.js 10+.
    		    var types = freeModule && freeModule.require && freeModule.require('util').types;

    		    if (types) {
    		      return types;
    		    }

    		    // Legacy `process.binding('util')` for Node.js < 10.
    		    return freeProcess && freeProcess.binding && freeProcess.binding('util');
    		  } catch (e) {}
    		}());

    		module.exports = nodeUtil; 
    	} (_nodeUtil, _nodeUtil.exports));
    	return _nodeUtil.exports;
    }

    var isTypedArray_1;
    var hasRequiredIsTypedArray;

    function requireIsTypedArray () {
    	if (hasRequiredIsTypedArray) return isTypedArray_1;
    	hasRequiredIsTypedArray = 1;
    	var baseIsTypedArray = require_baseIsTypedArray(),
    	    baseUnary = require_baseUnary(),
    	    nodeUtil = require_nodeUtil();

    	/* Node.js helper references. */
    	var nodeIsTypedArray = nodeUtil && nodeUtil.isTypedArray;

    	/**
    	 * Checks if `value` is classified as a typed array.
    	 *
    	 * @static
    	 * @memberOf _
    	 * @since 3.0.0
    	 * @category Lang
    	 * @param {*} value The value to check.
    	 * @returns {boolean} Returns `true` if `value` is a typed array, else `false`.
    	 * @example
    	 *
    	 * _.isTypedArray(new Uint8Array);
    	 * // => true
    	 *
    	 * _.isTypedArray([]);
    	 * // => false
    	 */
    	var isTypedArray = nodeIsTypedArray ? baseUnary(nodeIsTypedArray) : baseIsTypedArray;

    	isTypedArray_1 = isTypedArray;
    	return isTypedArray_1;
    }

    var _arrayLikeKeys;
    var hasRequired_arrayLikeKeys;

    function require_arrayLikeKeys () {
    	if (hasRequired_arrayLikeKeys) return _arrayLikeKeys;
    	hasRequired_arrayLikeKeys = 1;
    	var baseTimes = require_baseTimes(),
    	    isArguments = requireIsArguments(),
    	    isArray = requireIsArray(),
    	    isBuffer = requireIsBuffer(),
    	    isIndex = require_isIndex(),
    	    isTypedArray = requireIsTypedArray();

    	/** Used for built-in method references. */
    	var objectProto = Object.prototype;

    	/** Used to check objects for own properties. */
    	var hasOwnProperty = objectProto.hasOwnProperty;

    	/**
    	 * Creates an array of the enumerable property names of the array-like `value`.
    	 *
    	 * @private
    	 * @param {*} value The value to query.
    	 * @param {boolean} inherited Specify returning inherited property names.
    	 * @returns {Array} Returns the array of property names.
    	 */
    	function arrayLikeKeys(value, inherited) {
    	  var isArr = isArray(value),
    	      isArg = !isArr && isArguments(value),
    	      isBuff = !isArr && !isArg && isBuffer(value),
    	      isType = !isArr && !isArg && !isBuff && isTypedArray(value),
    	      skipIndexes = isArr || isArg || isBuff || isType,
    	      result = skipIndexes ? baseTimes(value.length, String) : [],
    	      length = result.length;

    	  for (var key in value) {
    	    if ((inherited || hasOwnProperty.call(value, key)) &&
    	        !(skipIndexes && (
    	           // Safari 9 has enumerable `arguments.length` in strict mode.
    	           key == 'length' ||
    	           // Node.js 0.10 has enumerable non-index properties on buffers.
    	           (isBuff && (key == 'offset' || key == 'parent')) ||
    	           // PhantomJS 2 has enumerable non-index properties on typed arrays.
    	           (isType && (key == 'buffer' || key == 'byteLength' || key == 'byteOffset')) ||
    	           // Skip index properties.
    	           isIndex(key, length)
    	        ))) {
    	      result.push(key);
    	    }
    	  }
    	  return result;
    	}

    	_arrayLikeKeys = arrayLikeKeys;
    	return _arrayLikeKeys;
    }

    /** Used for built-in method references. */

    var _isPrototype;
    var hasRequired_isPrototype;

    function require_isPrototype () {
    	if (hasRequired_isPrototype) return _isPrototype;
    	hasRequired_isPrototype = 1;
    	var objectProto = Object.prototype;

    	/**
    	 * Checks if `value` is likely a prototype object.
    	 *
    	 * @private
    	 * @param {*} value The value to check.
    	 * @returns {boolean} Returns `true` if `value` is a prototype, else `false`.
    	 */
    	function isPrototype(value) {
    	  var Ctor = value && value.constructor,
    	      proto = (typeof Ctor == 'function' && Ctor.prototype) || objectProto;

    	  return value === proto;
    	}

    	_isPrototype = isPrototype;
    	return _isPrototype;
    }

    /**
     * Creates a unary function that invokes `func` with its argument transformed.
     *
     * @private
     * @param {Function} func The function to wrap.
     * @param {Function} transform The argument transform.
     * @returns {Function} Returns the new function.
     */

    var _overArg;
    var hasRequired_overArg;

    function require_overArg () {
    	if (hasRequired_overArg) return _overArg;
    	hasRequired_overArg = 1;
    	function overArg(func, transform) {
    	  return function(arg) {
    	    return func(transform(arg));
    	  };
    	}

    	_overArg = overArg;
    	return _overArg;
    }

    var _nativeKeys;
    var hasRequired_nativeKeys;

    function require_nativeKeys () {
    	if (hasRequired_nativeKeys) return _nativeKeys;
    	hasRequired_nativeKeys = 1;
    	var overArg = require_overArg();

    	/* Built-in method references for those with the same name as other `lodash` methods. */
    	var nativeKeys = overArg(Object.keys, Object);

    	_nativeKeys = nativeKeys;
    	return _nativeKeys;
    }

    var _baseKeys;
    var hasRequired_baseKeys;

    function require_baseKeys () {
    	if (hasRequired_baseKeys) return _baseKeys;
    	hasRequired_baseKeys = 1;
    	var isPrototype = require_isPrototype(),
    	    nativeKeys = require_nativeKeys();

    	/** Used for built-in method references. */
    	var objectProto = Object.prototype;

    	/** Used to check objects for own properties. */
    	var hasOwnProperty = objectProto.hasOwnProperty;

    	/**
    	 * The base implementation of `_.keys` which doesn't treat sparse arrays as dense.
    	 *
    	 * @private
    	 * @param {Object} object The object to query.
    	 * @returns {Array} Returns the array of property names.
    	 */
    	function baseKeys(object) {
    	  if (!isPrototype(object)) {
    	    return nativeKeys(object);
    	  }
    	  var result = [];
    	  for (var key in Object(object)) {
    	    if (hasOwnProperty.call(object, key) && key != 'constructor') {
    	      result.push(key);
    	    }
    	  }
    	  return result;
    	}

    	_baseKeys = baseKeys;
    	return _baseKeys;
    }

    var isArrayLike_1;
    var hasRequiredIsArrayLike;

    function requireIsArrayLike () {
    	if (hasRequiredIsArrayLike) return isArrayLike_1;
    	hasRequiredIsArrayLike = 1;
    	var isFunction = requireIsFunction(),
    	    isLength = requireIsLength();

    	/**
    	 * Checks if `value` is array-like. A value is considered array-like if it's
    	 * not a function and has a `value.length` that's an integer greater than or
    	 * equal to `0` and less than or equal to `Number.MAX_SAFE_INTEGER`.
    	 *
    	 * @static
    	 * @memberOf _
    	 * @since 4.0.0
    	 * @category Lang
    	 * @param {*} value The value to check.
    	 * @returns {boolean} Returns `true` if `value` is array-like, else `false`.
    	 * @example
    	 *
    	 * _.isArrayLike([1, 2, 3]);
    	 * // => true
    	 *
    	 * _.isArrayLike(document.body.children);
    	 * // => true
    	 *
    	 * _.isArrayLike('abc');
    	 * // => true
    	 *
    	 * _.isArrayLike(_.noop);
    	 * // => false
    	 */
    	function isArrayLike(value) {
    	  return value != null && isLength(value.length) && !isFunction(value);
    	}

    	isArrayLike_1 = isArrayLike;
    	return isArrayLike_1;
    }

    var keys_1;
    var hasRequiredKeys;

    function requireKeys () {
    	if (hasRequiredKeys) return keys_1;
    	hasRequiredKeys = 1;
    	var arrayLikeKeys = require_arrayLikeKeys(),
    	    baseKeys = require_baseKeys(),
    	    isArrayLike = requireIsArrayLike();

    	/**
    	 * Creates an array of the own enumerable property names of `object`.
    	 *
    	 * **Note:** Non-object values are coerced to objects. See the
    	 * [ES spec](http://ecma-international.org/ecma-262/7.0/#sec-object.keys)
    	 * for more details.
    	 *
    	 * @static
    	 * @since 0.1.0
    	 * @memberOf _
    	 * @category Object
    	 * @param {Object} object The object to query.
    	 * @returns {Array} Returns the array of property names.
    	 * @example
    	 *
    	 * function Foo() {
    	 *   this.a = 1;
    	 *   this.b = 2;
    	 * }
    	 *
    	 * Foo.prototype.c = 3;
    	 *
    	 * _.keys(new Foo);
    	 * // => ['a', 'b'] (iteration order is not guaranteed)
    	 *
    	 * _.keys('hi');
    	 * // => ['0', '1']
    	 */
    	function keys(object) {
    	  return isArrayLike(object) ? arrayLikeKeys(object) : baseKeys(object);
    	}

    	keys_1 = keys;
    	return keys_1;
    }

    var _baseAssign;
    var hasRequired_baseAssign;

    function require_baseAssign () {
    	if (hasRequired_baseAssign) return _baseAssign;
    	hasRequired_baseAssign = 1;
    	var copyObject = require_copyObject(),
    	    keys = requireKeys();

    	/**
    	 * The base implementation of `_.assign` without support for multiple sources
    	 * or `customizer` functions.
    	 *
    	 * @private
    	 * @param {Object} object The destination object.
    	 * @param {Object} source The source object.
    	 * @returns {Object} Returns `object`.
    	 */
    	function baseAssign(object, source) {
    	  return object && copyObject(source, keys(source), object);
    	}

    	_baseAssign = baseAssign;
    	return _baseAssign;
    }

    /**
     * This function is like
     * [`Object.keys`](http://ecma-international.org/ecma-262/7.0/#sec-object.keys)
     * except that it includes inherited enumerable properties.
     *
     * @private
     * @param {Object} object The object to query.
     * @returns {Array} Returns the array of property names.
     */

    var _nativeKeysIn;
    var hasRequired_nativeKeysIn;

    function require_nativeKeysIn () {
    	if (hasRequired_nativeKeysIn) return _nativeKeysIn;
    	hasRequired_nativeKeysIn = 1;
    	function nativeKeysIn(object) {
    	  var result = [];
    	  if (object != null) {
    	    for (var key in Object(object)) {
    	      result.push(key);
    	    }
    	  }
    	  return result;
    	}

    	_nativeKeysIn = nativeKeysIn;
    	return _nativeKeysIn;
    }

    var _baseKeysIn;
    var hasRequired_baseKeysIn;

    function require_baseKeysIn () {
    	if (hasRequired_baseKeysIn) return _baseKeysIn;
    	hasRequired_baseKeysIn = 1;
    	var isObject = requireIsObject(),
    	    isPrototype = require_isPrototype(),
    	    nativeKeysIn = require_nativeKeysIn();

    	/** Used for built-in method references. */
    	var objectProto = Object.prototype;

    	/** Used to check objects for own properties. */
    	var hasOwnProperty = objectProto.hasOwnProperty;

    	/**
    	 * The base implementation of `_.keysIn` which doesn't treat sparse arrays as dense.
    	 *
    	 * @private
    	 * @param {Object} object The object to query.
    	 * @returns {Array} Returns the array of property names.
    	 */
    	function baseKeysIn(object) {
    	  if (!isObject(object)) {
    	    return nativeKeysIn(object);
    	  }
    	  var isProto = isPrototype(object),
    	      result = [];

    	  for (var key in object) {
    	    if (!(key == 'constructor' && (isProto || !hasOwnProperty.call(object, key)))) {
    	      result.push(key);
    	    }
    	  }
    	  return result;
    	}

    	_baseKeysIn = baseKeysIn;
    	return _baseKeysIn;
    }

    var keysIn_1;
    var hasRequiredKeysIn;

    function requireKeysIn () {
    	if (hasRequiredKeysIn) return keysIn_1;
    	hasRequiredKeysIn = 1;
    	var arrayLikeKeys = require_arrayLikeKeys(),
    	    baseKeysIn = require_baseKeysIn(),
    	    isArrayLike = requireIsArrayLike();

    	/**
    	 * Creates an array of the own and inherited enumerable property names of `object`.
    	 *
    	 * **Note:** Non-object values are coerced to objects.
    	 *
    	 * @static
    	 * @memberOf _
    	 * @since 3.0.0
    	 * @category Object
    	 * @param {Object} object The object to query.
    	 * @returns {Array} Returns the array of property names.
    	 * @example
    	 *
    	 * function Foo() {
    	 *   this.a = 1;
    	 *   this.b = 2;
    	 * }
    	 *
    	 * Foo.prototype.c = 3;
    	 *
    	 * _.keysIn(new Foo);
    	 * // => ['a', 'b', 'c'] (iteration order is not guaranteed)
    	 */
    	function keysIn(object) {
    	  return isArrayLike(object) ? arrayLikeKeys(object, true) : baseKeysIn(object);
    	}

    	keysIn_1 = keysIn;
    	return keysIn_1;
    }

    var _baseAssignIn;
    var hasRequired_baseAssignIn;

    function require_baseAssignIn () {
    	if (hasRequired_baseAssignIn) return _baseAssignIn;
    	hasRequired_baseAssignIn = 1;
    	var copyObject = require_copyObject(),
    	    keysIn = requireKeysIn();

    	/**
    	 * The base implementation of `_.assignIn` without support for multiple sources
    	 * or `customizer` functions.
    	 *
    	 * @private
    	 * @param {Object} object The destination object.
    	 * @param {Object} source The source object.
    	 * @returns {Object} Returns `object`.
    	 */
    	function baseAssignIn(object, source) {
    	  return object && copyObject(source, keysIn(source), object);
    	}

    	_baseAssignIn = baseAssignIn;
    	return _baseAssignIn;
    }

    var _cloneBuffer = {exports: {}};

    _cloneBuffer.exports;

    var hasRequired_cloneBuffer;

    function require_cloneBuffer () {
    	if (hasRequired_cloneBuffer) return _cloneBuffer.exports;
    	hasRequired_cloneBuffer = 1;
    	(function (module, exports) {
    		var root = require_root();

    		/** Detect free variable `exports`. */
    		var freeExports = exports && !exports.nodeType && exports;

    		/** Detect free variable `module`. */
    		var freeModule = freeExports && 'object' == 'object' && module && !module.nodeType && module;

    		/** Detect the popular CommonJS extension `module.exports`. */
    		var moduleExports = freeModule && freeModule.exports === freeExports;

    		/** Built-in value references. */
    		var Buffer = moduleExports ? root.Buffer : undefined,
    		    allocUnsafe = Buffer ? Buffer.allocUnsafe : undefined;

    		/**
    		 * Creates a clone of  `buffer`.
    		 *
    		 * @private
    		 * @param {Buffer} buffer The buffer to clone.
    		 * @param {boolean} [isDeep] Specify a deep clone.
    		 * @returns {Buffer} Returns the cloned buffer.
    		 */
    		function cloneBuffer(buffer, isDeep) {
    		  if (isDeep) {
    		    return buffer.slice();
    		  }
    		  var length = buffer.length,
    		      result = allocUnsafe ? allocUnsafe(length) : new buffer.constructor(length);

    		  buffer.copy(result);
    		  return result;
    		}

    		module.exports = cloneBuffer; 
    	} (_cloneBuffer, _cloneBuffer.exports));
    	return _cloneBuffer.exports;
    }

    /**
     * Copies the values of `source` to `array`.
     *
     * @private
     * @param {Array} source The array to copy values from.
     * @param {Array} [array=[]] The array to copy values to.
     * @returns {Array} Returns `array`.
     */

    var _copyArray;
    var hasRequired_copyArray;

    function require_copyArray () {
    	if (hasRequired_copyArray) return _copyArray;
    	hasRequired_copyArray = 1;
    	function copyArray(source, array) {
    	  var index = -1,
    	      length = source.length;

    	  array || (array = Array(length));
    	  while (++index < length) {
    	    array[index] = source[index];
    	  }
    	  return array;
    	}

    	_copyArray = copyArray;
    	return _copyArray;
    }

    /**
     * A specialized version of `_.filter` for arrays without support for
     * iteratee shorthands.
     *
     * @private
     * @param {Array} [array] The array to iterate over.
     * @param {Function} predicate The function invoked per iteration.
     * @returns {Array} Returns the new filtered array.
     */

    var _arrayFilter;
    var hasRequired_arrayFilter;

    function require_arrayFilter () {
    	if (hasRequired_arrayFilter) return _arrayFilter;
    	hasRequired_arrayFilter = 1;
    	function arrayFilter(array, predicate) {
    	  var index = -1,
    	      length = array == null ? 0 : array.length,
    	      resIndex = 0,
    	      result = [];

    	  while (++index < length) {
    	    var value = array[index];
    	    if (predicate(value, index, array)) {
    	      result[resIndex++] = value;
    	    }
    	  }
    	  return result;
    	}

    	_arrayFilter = arrayFilter;
    	return _arrayFilter;
    }

    /**
     * This method returns a new empty array.
     *
     * @static
     * @memberOf _
     * @since 4.13.0
     * @category Util
     * @returns {Array} Returns the new empty array.
     * @example
     *
     * var arrays = _.times(2, _.stubArray);
     *
     * console.log(arrays);
     * // => [[], []]
     *
     * console.log(arrays[0] === arrays[1]);
     * // => false
     */

    var stubArray_1;
    var hasRequiredStubArray;

    function requireStubArray () {
    	if (hasRequiredStubArray) return stubArray_1;
    	hasRequiredStubArray = 1;
    	function stubArray() {
    	  return [];
    	}

    	stubArray_1 = stubArray;
    	return stubArray_1;
    }

    var _getSymbols;
    var hasRequired_getSymbols;

    function require_getSymbols () {
    	if (hasRequired_getSymbols) return _getSymbols;
    	hasRequired_getSymbols = 1;
    	var arrayFilter = require_arrayFilter(),
    	    stubArray = requireStubArray();

    	/** Used for built-in method references. */
    	var objectProto = Object.prototype;

    	/** Built-in value references. */
    	var propertyIsEnumerable = objectProto.propertyIsEnumerable;

    	/* Built-in method references for those with the same name as other `lodash` methods. */
    	var nativeGetSymbols = Object.getOwnPropertySymbols;

    	/**
    	 * Creates an array of the own enumerable symbols of `object`.
    	 *
    	 * @private
    	 * @param {Object} object The object to query.
    	 * @returns {Array} Returns the array of symbols.
    	 */
    	var getSymbols = !nativeGetSymbols ? stubArray : function(object) {
    	  if (object == null) {
    	    return [];
    	  }
    	  object = Object(object);
    	  return arrayFilter(nativeGetSymbols(object), function(symbol) {
    	    return propertyIsEnumerable.call(object, symbol);
    	  });
    	};

    	_getSymbols = getSymbols;
    	return _getSymbols;
    }

    var _copySymbols;
    var hasRequired_copySymbols;

    function require_copySymbols () {
    	if (hasRequired_copySymbols) return _copySymbols;
    	hasRequired_copySymbols = 1;
    	var copyObject = require_copyObject(),
    	    getSymbols = require_getSymbols();

    	/**
    	 * Copies own symbols of `source` to `object`.
    	 *
    	 * @private
    	 * @param {Object} source The object to copy symbols from.
    	 * @param {Object} [object={}] The object to copy symbols to.
    	 * @returns {Object} Returns `object`.
    	 */
    	function copySymbols(source, object) {
    	  return copyObject(source, getSymbols(source), object);
    	}

    	_copySymbols = copySymbols;
    	return _copySymbols;
    }

    /**
     * Appends the elements of `values` to `array`.
     *
     * @private
     * @param {Array} array The array to modify.
     * @param {Array} values The values to append.
     * @returns {Array} Returns `array`.
     */

    var _arrayPush;
    var hasRequired_arrayPush;

    function require_arrayPush () {
    	if (hasRequired_arrayPush) return _arrayPush;
    	hasRequired_arrayPush = 1;
    	function arrayPush(array, values) {
    	  var index = -1,
    	      length = values.length,
    	      offset = array.length;

    	  while (++index < length) {
    	    array[offset + index] = values[index];
    	  }
    	  return array;
    	}

    	_arrayPush = arrayPush;
    	return _arrayPush;
    }

    var _getPrototype;
    var hasRequired_getPrototype;

    function require_getPrototype () {
    	if (hasRequired_getPrototype) return _getPrototype;
    	hasRequired_getPrototype = 1;
    	var overArg = require_overArg();

    	/** Built-in value references. */
    	var getPrototype = overArg(Object.getPrototypeOf, Object);

    	_getPrototype = getPrototype;
    	return _getPrototype;
    }

    var _getSymbolsIn;
    var hasRequired_getSymbolsIn;

    function require_getSymbolsIn () {
    	if (hasRequired_getSymbolsIn) return _getSymbolsIn;
    	hasRequired_getSymbolsIn = 1;
    	var arrayPush = require_arrayPush(),
    	    getPrototype = require_getPrototype(),
    	    getSymbols = require_getSymbols(),
    	    stubArray = requireStubArray();

    	/* Built-in method references for those with the same name as other `lodash` methods. */
    	var nativeGetSymbols = Object.getOwnPropertySymbols;

    	/**
    	 * Creates an array of the own and inherited enumerable symbols of `object`.
    	 *
    	 * @private
    	 * @param {Object} object The object to query.
    	 * @returns {Array} Returns the array of symbols.
    	 */
    	var getSymbolsIn = !nativeGetSymbols ? stubArray : function(object) {
    	  var result = [];
    	  while (object) {
    	    arrayPush(result, getSymbols(object));
    	    object = getPrototype(object);
    	  }
    	  return result;
    	};

    	_getSymbolsIn = getSymbolsIn;
    	return _getSymbolsIn;
    }

    var _copySymbolsIn;
    var hasRequired_copySymbolsIn;

    function require_copySymbolsIn () {
    	if (hasRequired_copySymbolsIn) return _copySymbolsIn;
    	hasRequired_copySymbolsIn = 1;
    	var copyObject = require_copyObject(),
    	    getSymbolsIn = require_getSymbolsIn();

    	/**
    	 * Copies own and inherited symbols of `source` to `object`.
    	 *
    	 * @private
    	 * @param {Object} source The object to copy symbols from.
    	 * @param {Object} [object={}] The object to copy symbols to.
    	 * @returns {Object} Returns `object`.
    	 */
    	function copySymbolsIn(source, object) {
    	  return copyObject(source, getSymbolsIn(source), object);
    	}

    	_copySymbolsIn = copySymbolsIn;
    	return _copySymbolsIn;
    }

    var _baseGetAllKeys;
    var hasRequired_baseGetAllKeys;

    function require_baseGetAllKeys () {
    	if (hasRequired_baseGetAllKeys) return _baseGetAllKeys;
    	hasRequired_baseGetAllKeys = 1;
    	var arrayPush = require_arrayPush(),
    	    isArray = requireIsArray();

    	/**
    	 * The base implementation of `getAllKeys` and `getAllKeysIn` which uses
    	 * `keysFunc` and `symbolsFunc` to get the enumerable property names and
    	 * symbols of `object`.
    	 *
    	 * @private
    	 * @param {Object} object The object to query.
    	 * @param {Function} keysFunc The function to get the keys of `object`.
    	 * @param {Function} symbolsFunc The function to get the symbols of `object`.
    	 * @returns {Array} Returns the array of property names and symbols.
    	 */
    	function baseGetAllKeys(object, keysFunc, symbolsFunc) {
    	  var result = keysFunc(object);
    	  return isArray(object) ? result : arrayPush(result, symbolsFunc(object));
    	}

    	_baseGetAllKeys = baseGetAllKeys;
    	return _baseGetAllKeys;
    }

    var _getAllKeys;
    var hasRequired_getAllKeys;

    function require_getAllKeys () {
    	if (hasRequired_getAllKeys) return _getAllKeys;
    	hasRequired_getAllKeys = 1;
    	var baseGetAllKeys = require_baseGetAllKeys(),
    	    getSymbols = require_getSymbols(),
    	    keys = requireKeys();

    	/**
    	 * Creates an array of own enumerable property names and symbols of `object`.
    	 *
    	 * @private
    	 * @param {Object} object The object to query.
    	 * @returns {Array} Returns the array of property names and symbols.
    	 */
    	function getAllKeys(object) {
    	  return baseGetAllKeys(object, keys, getSymbols);
    	}

    	_getAllKeys = getAllKeys;
    	return _getAllKeys;
    }

    var _getAllKeysIn;
    var hasRequired_getAllKeysIn;

    function require_getAllKeysIn () {
    	if (hasRequired_getAllKeysIn) return _getAllKeysIn;
    	hasRequired_getAllKeysIn = 1;
    	var baseGetAllKeys = require_baseGetAllKeys(),
    	    getSymbolsIn = require_getSymbolsIn(),
    	    keysIn = requireKeysIn();

    	/**
    	 * Creates an array of own and inherited enumerable property names and
    	 * symbols of `object`.
    	 *
    	 * @private
    	 * @param {Object} object The object to query.
    	 * @returns {Array} Returns the array of property names and symbols.
    	 */
    	function getAllKeysIn(object) {
    	  return baseGetAllKeys(object, keysIn, getSymbolsIn);
    	}

    	_getAllKeysIn = getAllKeysIn;
    	return _getAllKeysIn;
    }

    var _DataView;
    var hasRequired_DataView;

    function require_DataView () {
    	if (hasRequired_DataView) return _DataView;
    	hasRequired_DataView = 1;
    	var getNative = require_getNative(),
    	    root = require_root();

    	/* Built-in method references that are verified to be native. */
    	var DataView = getNative(root, 'DataView');

    	_DataView = DataView;
    	return _DataView;
    }

    var _Promise;
    var hasRequired_Promise;

    function require_Promise () {
    	if (hasRequired_Promise) return _Promise;
    	hasRequired_Promise = 1;
    	var getNative = require_getNative(),
    	    root = require_root();

    	/* Built-in method references that are verified to be native. */
    	var Promise = getNative(root, 'Promise');

    	_Promise = Promise;
    	return _Promise;
    }

    var _Set;
    var hasRequired_Set;

    function require_Set () {
    	if (hasRequired_Set) return _Set;
    	hasRequired_Set = 1;
    	var getNative = require_getNative(),
    	    root = require_root();

    	/* Built-in method references that are verified to be native. */
    	var Set = getNative(root, 'Set');

    	_Set = Set;
    	return _Set;
    }

    var _WeakMap;
    var hasRequired_WeakMap;

    function require_WeakMap () {
    	if (hasRequired_WeakMap) return _WeakMap;
    	hasRequired_WeakMap = 1;
    	var getNative = require_getNative(),
    	    root = require_root();

    	/* Built-in method references that are verified to be native. */
    	var WeakMap = getNative(root, 'WeakMap');

    	_WeakMap = WeakMap;
    	return _WeakMap;
    }

    var _getTag;
    var hasRequired_getTag;

    function require_getTag () {
    	if (hasRequired_getTag) return _getTag;
    	hasRequired_getTag = 1;
    	var DataView = require_DataView(),
    	    Map = require_Map(),
    	    Promise = require_Promise(),
    	    Set = require_Set(),
    	    WeakMap = require_WeakMap(),
    	    baseGetTag = require_baseGetTag(),
    	    toSource = require_toSource();

    	/** `Object#toString` result references. */
    	var mapTag = '[object Map]',
    	    objectTag = '[object Object]',
    	    promiseTag = '[object Promise]',
    	    setTag = '[object Set]',
    	    weakMapTag = '[object WeakMap]';

    	var dataViewTag = '[object DataView]';

    	/** Used to detect maps, sets, and weakmaps. */
    	var dataViewCtorString = toSource(DataView),
    	    mapCtorString = toSource(Map),
    	    promiseCtorString = toSource(Promise),
    	    setCtorString = toSource(Set),
    	    weakMapCtorString = toSource(WeakMap);

    	/**
    	 * Gets the `toStringTag` of `value`.
    	 *
    	 * @private
    	 * @param {*} value The value to query.
    	 * @returns {string} Returns the `toStringTag`.
    	 */
    	var getTag = baseGetTag;

    	// Fallback for data views, maps, sets, and weak maps in IE 11 and promises in Node.js < 6.
    	if ((DataView && getTag(new DataView(new ArrayBuffer(1))) != dataViewTag) ||
    	    (Map && getTag(new Map) != mapTag) ||
    	    (Promise && getTag(Promise.resolve()) != promiseTag) ||
    	    (Set && getTag(new Set) != setTag) ||
    	    (WeakMap && getTag(new WeakMap) != weakMapTag)) {
    	  getTag = function(value) {
    	    var result = baseGetTag(value),
    	        Ctor = result == objectTag ? value.constructor : undefined,
    	        ctorString = Ctor ? toSource(Ctor) : '';

    	    if (ctorString) {
    	      switch (ctorString) {
    	        case dataViewCtorString: return dataViewTag;
    	        case mapCtorString: return mapTag;
    	        case promiseCtorString: return promiseTag;
    	        case setCtorString: return setTag;
    	        case weakMapCtorString: return weakMapTag;
    	      }
    	    }
    	    return result;
    	  };
    	}

    	_getTag = getTag;
    	return _getTag;
    }

    /** Used for built-in method references. */

    var _initCloneArray;
    var hasRequired_initCloneArray;

    function require_initCloneArray () {
    	if (hasRequired_initCloneArray) return _initCloneArray;
    	hasRequired_initCloneArray = 1;
    	var objectProto = Object.prototype;

    	/** Used to check objects for own properties. */
    	var hasOwnProperty = objectProto.hasOwnProperty;

    	/**
    	 * Initializes an array clone.
    	 *
    	 * @private
    	 * @param {Array} array The array to clone.
    	 * @returns {Array} Returns the initialized clone.
    	 */
    	function initCloneArray(array) {
    	  var length = array.length,
    	      result = new array.constructor(length);

    	  // Add properties assigned by `RegExp#exec`.
    	  if (length && typeof array[0] == 'string' && hasOwnProperty.call(array, 'index')) {
    	    result.index = array.index;
    	    result.input = array.input;
    	  }
    	  return result;
    	}

    	_initCloneArray = initCloneArray;
    	return _initCloneArray;
    }

    var _Uint8Array;
    var hasRequired_Uint8Array;

    function require_Uint8Array () {
    	if (hasRequired_Uint8Array) return _Uint8Array;
    	hasRequired_Uint8Array = 1;
    	var root = require_root();

    	/** Built-in value references. */
    	var Uint8Array = root.Uint8Array;

    	_Uint8Array = Uint8Array;
    	return _Uint8Array;
    }

    var _cloneArrayBuffer;
    var hasRequired_cloneArrayBuffer;

    function require_cloneArrayBuffer () {
    	if (hasRequired_cloneArrayBuffer) return _cloneArrayBuffer;
    	hasRequired_cloneArrayBuffer = 1;
    	var Uint8Array = require_Uint8Array();

    	/**
    	 * Creates a clone of `arrayBuffer`.
    	 *
    	 * @private
    	 * @param {ArrayBuffer} arrayBuffer The array buffer to clone.
    	 * @returns {ArrayBuffer} Returns the cloned array buffer.
    	 */
    	function cloneArrayBuffer(arrayBuffer) {
    	  var result = new arrayBuffer.constructor(arrayBuffer.byteLength);
    	  new Uint8Array(result).set(new Uint8Array(arrayBuffer));
    	  return result;
    	}

    	_cloneArrayBuffer = cloneArrayBuffer;
    	return _cloneArrayBuffer;
    }

    var _cloneDataView;
    var hasRequired_cloneDataView;

    function require_cloneDataView () {
    	if (hasRequired_cloneDataView) return _cloneDataView;
    	hasRequired_cloneDataView = 1;
    	var cloneArrayBuffer = require_cloneArrayBuffer();

    	/**
    	 * Creates a clone of `dataView`.
    	 *
    	 * @private
    	 * @param {Object} dataView The data view to clone.
    	 * @param {boolean} [isDeep] Specify a deep clone.
    	 * @returns {Object} Returns the cloned data view.
    	 */
    	function cloneDataView(dataView, isDeep) {
    	  var buffer = isDeep ? cloneArrayBuffer(dataView.buffer) : dataView.buffer;
    	  return new dataView.constructor(buffer, dataView.byteOffset, dataView.byteLength);
    	}

    	_cloneDataView = cloneDataView;
    	return _cloneDataView;
    }

    /** Used to match `RegExp` flags from their coerced string values. */

    var _cloneRegExp;
    var hasRequired_cloneRegExp;

    function require_cloneRegExp () {
    	if (hasRequired_cloneRegExp) return _cloneRegExp;
    	hasRequired_cloneRegExp = 1;
    	var reFlags = /\w*$/;

    	/**
    	 * Creates a clone of `regexp`.
    	 *
    	 * @private
    	 * @param {Object} regexp The regexp to clone.
    	 * @returns {Object} Returns the cloned regexp.
    	 */
    	function cloneRegExp(regexp) {
    	  var result = new regexp.constructor(regexp.source, reFlags.exec(regexp));
    	  result.lastIndex = regexp.lastIndex;
    	  return result;
    	}

    	_cloneRegExp = cloneRegExp;
    	return _cloneRegExp;
    }

    var _cloneSymbol;
    var hasRequired_cloneSymbol;

    function require_cloneSymbol () {
    	if (hasRequired_cloneSymbol) return _cloneSymbol;
    	hasRequired_cloneSymbol = 1;
    	var Symbol = require_Symbol();

    	/** Used to convert symbols to primitives and strings. */
    	var symbolProto = Symbol ? Symbol.prototype : undefined,
    	    symbolValueOf = symbolProto ? symbolProto.valueOf : undefined;

    	/**
    	 * Creates a clone of the `symbol` object.
    	 *
    	 * @private
    	 * @param {Object} symbol The symbol object to clone.
    	 * @returns {Object} Returns the cloned symbol object.
    	 */
    	function cloneSymbol(symbol) {
    	  return symbolValueOf ? Object(symbolValueOf.call(symbol)) : {};
    	}

    	_cloneSymbol = cloneSymbol;
    	return _cloneSymbol;
    }

    var _cloneTypedArray;
    var hasRequired_cloneTypedArray;

    function require_cloneTypedArray () {
    	if (hasRequired_cloneTypedArray) return _cloneTypedArray;
    	hasRequired_cloneTypedArray = 1;
    	var cloneArrayBuffer = require_cloneArrayBuffer();

    	/**
    	 * Creates a clone of `typedArray`.
    	 *
    	 * @private
    	 * @param {Object} typedArray The typed array to clone.
    	 * @param {boolean} [isDeep] Specify a deep clone.
    	 * @returns {Object} Returns the cloned typed array.
    	 */
    	function cloneTypedArray(typedArray, isDeep) {
    	  var buffer = isDeep ? cloneArrayBuffer(typedArray.buffer) : typedArray.buffer;
    	  return new typedArray.constructor(buffer, typedArray.byteOffset, typedArray.length);
    	}

    	_cloneTypedArray = cloneTypedArray;
    	return _cloneTypedArray;
    }

    var _initCloneByTag;
    var hasRequired_initCloneByTag;

    function require_initCloneByTag () {
    	if (hasRequired_initCloneByTag) return _initCloneByTag;
    	hasRequired_initCloneByTag = 1;
    	var cloneArrayBuffer = require_cloneArrayBuffer(),
    	    cloneDataView = require_cloneDataView(),
    	    cloneRegExp = require_cloneRegExp(),
    	    cloneSymbol = require_cloneSymbol(),
    	    cloneTypedArray = require_cloneTypedArray();

    	/** `Object#toString` result references. */
    	var boolTag = '[object Boolean]',
    	    dateTag = '[object Date]',
    	    mapTag = '[object Map]',
    	    numberTag = '[object Number]',
    	    regexpTag = '[object RegExp]',
    	    setTag = '[object Set]',
    	    stringTag = '[object String]',
    	    symbolTag = '[object Symbol]';

    	var arrayBufferTag = '[object ArrayBuffer]',
    	    dataViewTag = '[object DataView]',
    	    float32Tag = '[object Float32Array]',
    	    float64Tag = '[object Float64Array]',
    	    int8Tag = '[object Int8Array]',
    	    int16Tag = '[object Int16Array]',
    	    int32Tag = '[object Int32Array]',
    	    uint8Tag = '[object Uint8Array]',
    	    uint8ClampedTag = '[object Uint8ClampedArray]',
    	    uint16Tag = '[object Uint16Array]',
    	    uint32Tag = '[object Uint32Array]';

    	/**
    	 * Initializes an object clone based on its `toStringTag`.
    	 *
    	 * **Note:** This function only supports cloning values with tags of
    	 * `Boolean`, `Date`, `Error`, `Map`, `Number`, `RegExp`, `Set`, or `String`.
    	 *
    	 * @private
    	 * @param {Object} object The object to clone.
    	 * @param {string} tag The `toStringTag` of the object to clone.
    	 * @param {boolean} [isDeep] Specify a deep clone.
    	 * @returns {Object} Returns the initialized clone.
    	 */
    	function initCloneByTag(object, tag, isDeep) {
    	  var Ctor = object.constructor;
    	  switch (tag) {
    	    case arrayBufferTag:
    	      return cloneArrayBuffer(object);

    	    case boolTag:
    	    case dateTag:
    	      return new Ctor(+object);

    	    case dataViewTag:
    	      return cloneDataView(object, isDeep);

    	    case float32Tag: case float64Tag:
    	    case int8Tag: case int16Tag: case int32Tag:
    	    case uint8Tag: case uint8ClampedTag: case uint16Tag: case uint32Tag:
    	      return cloneTypedArray(object, isDeep);

    	    case mapTag:
    	      return new Ctor;

    	    case numberTag:
    	    case stringTag:
    	      return new Ctor(object);

    	    case regexpTag:
    	      return cloneRegExp(object);

    	    case setTag:
    	      return new Ctor;

    	    case symbolTag:
    	      return cloneSymbol(object);
    	  }
    	}

    	_initCloneByTag = initCloneByTag;
    	return _initCloneByTag;
    }

    var _baseCreate;
    var hasRequired_baseCreate;

    function require_baseCreate () {
    	if (hasRequired_baseCreate) return _baseCreate;
    	hasRequired_baseCreate = 1;
    	var isObject = requireIsObject();

    	/** Built-in value references. */
    	var objectCreate = Object.create;

    	/**
    	 * The base implementation of `_.create` without support for assigning
    	 * properties to the created object.
    	 *
    	 * @private
    	 * @param {Object} proto The object to inherit from.
    	 * @returns {Object} Returns the new object.
    	 */
    	var baseCreate = (function() {
    	  function object() {}
    	  return function(proto) {
    	    if (!isObject(proto)) {
    	      return {};
    	    }
    	    if (objectCreate) {
    	      return objectCreate(proto);
    	    }
    	    object.prototype = proto;
    	    var result = new object;
    	    object.prototype = undefined;
    	    return result;
    	  };
    	}());

    	_baseCreate = baseCreate;
    	return _baseCreate;
    }

    var _initCloneObject;
    var hasRequired_initCloneObject;

    function require_initCloneObject () {
    	if (hasRequired_initCloneObject) return _initCloneObject;
    	hasRequired_initCloneObject = 1;
    	var baseCreate = require_baseCreate(),
    	    getPrototype = require_getPrototype(),
    	    isPrototype = require_isPrototype();

    	/**
    	 * Initializes an object clone.
    	 *
    	 * @private
    	 * @param {Object} object The object to clone.
    	 * @returns {Object} Returns the initialized clone.
    	 */
    	function initCloneObject(object) {
    	  return (typeof object.constructor == 'function' && !isPrototype(object))
    	    ? baseCreate(getPrototype(object))
    	    : {};
    	}

    	_initCloneObject = initCloneObject;
    	return _initCloneObject;
    }

    var _baseIsMap;
    var hasRequired_baseIsMap;

    function require_baseIsMap () {
    	if (hasRequired_baseIsMap) return _baseIsMap;
    	hasRequired_baseIsMap = 1;
    	var getTag = require_getTag(),
    	    isObjectLike = requireIsObjectLike();

    	/** `Object#toString` result references. */
    	var mapTag = '[object Map]';

    	/**
    	 * The base implementation of `_.isMap` without Node.js optimizations.
    	 *
    	 * @private
    	 * @param {*} value The value to check.
    	 * @returns {boolean} Returns `true` if `value` is a map, else `false`.
    	 */
    	function baseIsMap(value) {
    	  return isObjectLike(value) && getTag(value) == mapTag;
    	}

    	_baseIsMap = baseIsMap;
    	return _baseIsMap;
    }

    var isMap_1;
    var hasRequiredIsMap;

    function requireIsMap () {
    	if (hasRequiredIsMap) return isMap_1;
    	hasRequiredIsMap = 1;
    	var baseIsMap = require_baseIsMap(),
    	    baseUnary = require_baseUnary(),
    	    nodeUtil = require_nodeUtil();

    	/* Node.js helper references. */
    	var nodeIsMap = nodeUtil && nodeUtil.isMap;

    	/**
    	 * Checks if `value` is classified as a `Map` object.
    	 *
    	 * @static
    	 * @memberOf _
    	 * @since 4.3.0
    	 * @category Lang
    	 * @param {*} value The value to check.
    	 * @returns {boolean} Returns `true` if `value` is a map, else `false`.
    	 * @example
    	 *
    	 * _.isMap(new Map);
    	 * // => true
    	 *
    	 * _.isMap(new WeakMap);
    	 * // => false
    	 */
    	var isMap = nodeIsMap ? baseUnary(nodeIsMap) : baseIsMap;

    	isMap_1 = isMap;
    	return isMap_1;
    }

    var _baseIsSet;
    var hasRequired_baseIsSet;

    function require_baseIsSet () {
    	if (hasRequired_baseIsSet) return _baseIsSet;
    	hasRequired_baseIsSet = 1;
    	var getTag = require_getTag(),
    	    isObjectLike = requireIsObjectLike();

    	/** `Object#toString` result references. */
    	var setTag = '[object Set]';

    	/**
    	 * The base implementation of `_.isSet` without Node.js optimizations.
    	 *
    	 * @private
    	 * @param {*} value The value to check.
    	 * @returns {boolean} Returns `true` if `value` is a set, else `false`.
    	 */
    	function baseIsSet(value) {
    	  return isObjectLike(value) && getTag(value) == setTag;
    	}

    	_baseIsSet = baseIsSet;
    	return _baseIsSet;
    }

    var isSet_1;
    var hasRequiredIsSet;

    function requireIsSet () {
    	if (hasRequiredIsSet) return isSet_1;
    	hasRequiredIsSet = 1;
    	var baseIsSet = require_baseIsSet(),
    	    baseUnary = require_baseUnary(),
    	    nodeUtil = require_nodeUtil();

    	/* Node.js helper references. */
    	var nodeIsSet = nodeUtil && nodeUtil.isSet;

    	/**
    	 * Checks if `value` is classified as a `Set` object.
    	 *
    	 * @static
    	 * @memberOf _
    	 * @since 4.3.0
    	 * @category Lang
    	 * @param {*} value The value to check.
    	 * @returns {boolean} Returns `true` if `value` is a set, else `false`.
    	 * @example
    	 *
    	 * _.isSet(new Set);
    	 * // => true
    	 *
    	 * _.isSet(new WeakSet);
    	 * // => false
    	 */
    	var isSet = nodeIsSet ? baseUnary(nodeIsSet) : baseIsSet;

    	isSet_1 = isSet;
    	return isSet_1;
    }

    var _baseClone;
    var hasRequired_baseClone;

    function require_baseClone () {
    	if (hasRequired_baseClone) return _baseClone;
    	hasRequired_baseClone = 1;
    	var Stack = require_Stack(),
    	    arrayEach = require_arrayEach(),
    	    assignValue = require_assignValue(),
    	    baseAssign = require_baseAssign(),
    	    baseAssignIn = require_baseAssignIn(),
    	    cloneBuffer = require_cloneBuffer(),
    	    copyArray = require_copyArray(),
    	    copySymbols = require_copySymbols(),
    	    copySymbolsIn = require_copySymbolsIn(),
    	    getAllKeys = require_getAllKeys(),
    	    getAllKeysIn = require_getAllKeysIn(),
    	    getTag = require_getTag(),
    	    initCloneArray = require_initCloneArray(),
    	    initCloneByTag = require_initCloneByTag(),
    	    initCloneObject = require_initCloneObject(),
    	    isArray = requireIsArray(),
    	    isBuffer = requireIsBuffer(),
    	    isMap = requireIsMap(),
    	    isObject = requireIsObject(),
    	    isSet = requireIsSet(),
    	    keys = requireKeys(),
    	    keysIn = requireKeysIn();

    	/** Used to compose bitmasks for cloning. */
    	var CLONE_DEEP_FLAG = 1,
    	    CLONE_FLAT_FLAG = 2,
    	    CLONE_SYMBOLS_FLAG = 4;

    	/** `Object#toString` result references. */
    	var argsTag = '[object Arguments]',
    	    arrayTag = '[object Array]',
    	    boolTag = '[object Boolean]',
    	    dateTag = '[object Date]',
    	    errorTag = '[object Error]',
    	    funcTag = '[object Function]',
    	    genTag = '[object GeneratorFunction]',
    	    mapTag = '[object Map]',
    	    numberTag = '[object Number]',
    	    objectTag = '[object Object]',
    	    regexpTag = '[object RegExp]',
    	    setTag = '[object Set]',
    	    stringTag = '[object String]',
    	    symbolTag = '[object Symbol]',
    	    weakMapTag = '[object WeakMap]';

    	var arrayBufferTag = '[object ArrayBuffer]',
    	    dataViewTag = '[object DataView]',
    	    float32Tag = '[object Float32Array]',
    	    float64Tag = '[object Float64Array]',
    	    int8Tag = '[object Int8Array]',
    	    int16Tag = '[object Int16Array]',
    	    int32Tag = '[object Int32Array]',
    	    uint8Tag = '[object Uint8Array]',
    	    uint8ClampedTag = '[object Uint8ClampedArray]',
    	    uint16Tag = '[object Uint16Array]',
    	    uint32Tag = '[object Uint32Array]';

    	/** Used to identify `toStringTag` values supported by `_.clone`. */
    	var cloneableTags = {};
    	cloneableTags[argsTag] = cloneableTags[arrayTag] =
    	cloneableTags[arrayBufferTag] = cloneableTags[dataViewTag] =
    	cloneableTags[boolTag] = cloneableTags[dateTag] =
    	cloneableTags[float32Tag] = cloneableTags[float64Tag] =
    	cloneableTags[int8Tag] = cloneableTags[int16Tag] =
    	cloneableTags[int32Tag] = cloneableTags[mapTag] =
    	cloneableTags[numberTag] = cloneableTags[objectTag] =
    	cloneableTags[regexpTag] = cloneableTags[setTag] =
    	cloneableTags[stringTag] = cloneableTags[symbolTag] =
    	cloneableTags[uint8Tag] = cloneableTags[uint8ClampedTag] =
    	cloneableTags[uint16Tag] = cloneableTags[uint32Tag] = true;
    	cloneableTags[errorTag] = cloneableTags[funcTag] =
    	cloneableTags[weakMapTag] = false;

    	/**
    	 * The base implementation of `_.clone` and `_.cloneDeep` which tracks
    	 * traversed objects.
    	 *
    	 * @private
    	 * @param {*} value The value to clone.
    	 * @param {boolean} bitmask The bitmask flags.
    	 *  1 - Deep clone
    	 *  2 - Flatten inherited properties
    	 *  4 - Clone symbols
    	 * @param {Function} [customizer] The function to customize cloning.
    	 * @param {string} [key] The key of `value`.
    	 * @param {Object} [object] The parent object of `value`.
    	 * @param {Object} [stack] Tracks traversed objects and their clone counterparts.
    	 * @returns {*} Returns the cloned value.
    	 */
    	function baseClone(value, bitmask, customizer, key, object, stack) {
    	  var result,
    	      isDeep = bitmask & CLONE_DEEP_FLAG,
    	      isFlat = bitmask & CLONE_FLAT_FLAG,
    	      isFull = bitmask & CLONE_SYMBOLS_FLAG;

    	  if (customizer) {
    	    result = object ? customizer(value, key, object, stack) : customizer(value);
    	  }
    	  if (result !== undefined) {
    	    return result;
    	  }
    	  if (!isObject(value)) {
    	    return value;
    	  }
    	  var isArr = isArray(value);
    	  if (isArr) {
    	    result = initCloneArray(value);
    	    if (!isDeep) {
    	      return copyArray(value, result);
    	    }
    	  } else {
    	    var tag = getTag(value),
    	        isFunc = tag == funcTag || tag == genTag;

    	    if (isBuffer(value)) {
    	      return cloneBuffer(value, isDeep);
    	    }
    	    if (tag == objectTag || tag == argsTag || (isFunc && !object)) {
    	      result = (isFlat || isFunc) ? {} : initCloneObject(value);
    	      if (!isDeep) {
    	        return isFlat
    	          ? copySymbolsIn(value, baseAssignIn(result, value))
    	          : copySymbols(value, baseAssign(result, value));
    	      }
    	    } else {
    	      if (!cloneableTags[tag]) {
    	        return object ? value : {};
    	      }
    	      result = initCloneByTag(value, tag, isDeep);
    	    }
    	  }
    	  // Check for circular references and return its corresponding clone.
    	  stack || (stack = new Stack);
    	  var stacked = stack.get(value);
    	  if (stacked) {
    	    return stacked;
    	  }
    	  stack.set(value, result);

    	  if (isSet(value)) {
    	    value.forEach(function(subValue) {
    	      result.add(baseClone(subValue, bitmask, customizer, subValue, value, stack));
    	    });
    	  } else if (isMap(value)) {
    	    value.forEach(function(subValue, key) {
    	      result.set(key, baseClone(subValue, bitmask, customizer, key, value, stack));
    	    });
    	  }

    	  var keysFunc = isFull
    	    ? (isFlat ? getAllKeysIn : getAllKeys)
    	    : (isFlat ? keysIn : keys);

    	  var props = isArr ? undefined : keysFunc(value);
    	  arrayEach(props || value, function(subValue, key) {
    	    if (props) {
    	      key = subValue;
    	      subValue = value[key];
    	    }
    	    // Recursively populate clone (susceptible to call stack limits).
    	    assignValue(result, key, baseClone(subValue, bitmask, customizer, key, value, stack));
    	  });
    	  return result;
    	}

    	_baseClone = baseClone;
    	return _baseClone;
    }

    var clone_1;
    var hasRequiredClone;

    function requireClone () {
    	if (hasRequiredClone) return clone_1;
    	hasRequiredClone = 1;
    	var baseClone = require_baseClone();

    	/** Used to compose bitmasks for cloning. */
    	var CLONE_SYMBOLS_FLAG = 4;

    	/**
    	 * Creates a shallow clone of `value`.
    	 *
    	 * **Note:** This method is loosely based on the
    	 * [structured clone algorithm](https://mdn.io/Structured_clone_algorithm)
    	 * and supports cloning arrays, array buffers, booleans, date objects, maps,
    	 * numbers, `Object` objects, regexes, sets, strings, symbols, and typed
    	 * arrays. The own enumerable properties of `arguments` objects are cloned
    	 * as plain objects. An empty object is returned for uncloneable values such
    	 * as error objects, functions, DOM nodes, and WeakMaps.
    	 *
    	 * @static
    	 * @memberOf _
    	 * @since 0.1.0
    	 * @category Lang
    	 * @param {*} value The value to clone.
    	 * @returns {*} Returns the cloned value.
    	 * @see _.cloneDeep
    	 * @example
    	 *
    	 * var objects = [{ 'a': 1 }, { 'b': 2 }];
    	 *
    	 * var shallow = _.clone(objects);
    	 * console.log(shallow[0] === objects[0]);
    	 * // => true
    	 */
    	function clone(value) {
    	  return baseClone(value, CLONE_SYMBOLS_FLAG);
    	}

    	clone_1 = clone;
    	return clone_1;
    }

    /**
     * Creates a function that returns `value`.
     *
     * @static
     * @memberOf _
     * @since 2.4.0
     * @category Util
     * @param {*} value The value to return from the new function.
     * @returns {Function} Returns the new constant function.
     * @example
     *
     * var objects = _.times(2, _.constant({ 'a': 1 }));
     *
     * console.log(objects);
     * // => [{ 'a': 1 }, { 'a': 1 }]
     *
     * console.log(objects[0] === objects[1]);
     * // => true
     */

    var constant_1;
    var hasRequiredConstant;

    function requireConstant () {
    	if (hasRequiredConstant) return constant_1;
    	hasRequiredConstant = 1;
    	function constant(value) {
    	  return function() {
    	    return value;
    	  };
    	}

    	constant_1 = constant;
    	return constant_1;
    }

    /**
     * Creates a base function for methods like `_.forIn` and `_.forOwn`.
     *
     * @private
     * @param {boolean} [fromRight] Specify iterating from right to left.
     * @returns {Function} Returns the new base function.
     */

    var _createBaseFor;
    var hasRequired_createBaseFor;

    function require_createBaseFor () {
    	if (hasRequired_createBaseFor) return _createBaseFor;
    	hasRequired_createBaseFor = 1;
    	function createBaseFor(fromRight) {
    	  return function(object, iteratee, keysFunc) {
    	    var index = -1,
    	        iterable = Object(object),
    	        props = keysFunc(object),
    	        length = props.length;

    	    while (length--) {
    	      var key = props[fromRight ? length : ++index];
    	      if (iteratee(iterable[key], key, iterable) === false) {
    	        break;
    	      }
    	    }
    	    return object;
    	  };
    	}

    	_createBaseFor = createBaseFor;
    	return _createBaseFor;
    }

    var _baseFor;
    var hasRequired_baseFor;

    function require_baseFor () {
    	if (hasRequired_baseFor) return _baseFor;
    	hasRequired_baseFor = 1;
    	var createBaseFor = require_createBaseFor();

    	/**
    	 * The base implementation of `baseForOwn` which iterates over `object`
    	 * properties returned by `keysFunc` and invokes `iteratee` for each property.
    	 * Iteratee functions may exit iteration early by explicitly returning `false`.
    	 *
    	 * @private
    	 * @param {Object} object The object to iterate over.
    	 * @param {Function} iteratee The function invoked per iteration.
    	 * @param {Function} keysFunc The function to get the keys of `object`.
    	 * @returns {Object} Returns `object`.
    	 */
    	var baseFor = createBaseFor();

    	_baseFor = baseFor;
    	return _baseFor;
    }

    var _baseForOwn;
    var hasRequired_baseForOwn;

    function require_baseForOwn () {
    	if (hasRequired_baseForOwn) return _baseForOwn;
    	hasRequired_baseForOwn = 1;
    	var baseFor = require_baseFor(),
    	    keys = requireKeys();

    	/**
    	 * The base implementation of `_.forOwn` without support for iteratee shorthands.
    	 *
    	 * @private
    	 * @param {Object} object The object to iterate over.
    	 * @param {Function} iteratee The function invoked per iteration.
    	 * @returns {Object} Returns `object`.
    	 */
    	function baseForOwn(object, iteratee) {
    	  return object && baseFor(object, iteratee, keys);
    	}

    	_baseForOwn = baseForOwn;
    	return _baseForOwn;
    }

    var _createBaseEach;
    var hasRequired_createBaseEach;

    function require_createBaseEach () {
    	if (hasRequired_createBaseEach) return _createBaseEach;
    	hasRequired_createBaseEach = 1;
    	var isArrayLike = requireIsArrayLike();

    	/**
    	 * Creates a `baseEach` or `baseEachRight` function.
    	 *
    	 * @private
    	 * @param {Function} eachFunc The function to iterate over a collection.
    	 * @param {boolean} [fromRight] Specify iterating from right to left.
    	 * @returns {Function} Returns the new base function.
    	 */
    	function createBaseEach(eachFunc, fromRight) {
    	  return function(collection, iteratee) {
    	    if (collection == null) {
    	      return collection;
    	    }
    	    if (!isArrayLike(collection)) {
    	      return eachFunc(collection, iteratee);
    	    }
    	    var length = collection.length,
    	        index = fromRight ? length : -1,
    	        iterable = Object(collection);

    	    while ((fromRight ? index-- : ++index < length)) {
    	      if (iteratee(iterable[index], index, iterable) === false) {
    	        break;
    	      }
    	    }
    	    return collection;
    	  };
    	}

    	_createBaseEach = createBaseEach;
    	return _createBaseEach;
    }

    var _baseEach;
    var hasRequired_baseEach;

    function require_baseEach () {
    	if (hasRequired_baseEach) return _baseEach;
    	hasRequired_baseEach = 1;
    	var baseForOwn = require_baseForOwn(),
    	    createBaseEach = require_createBaseEach();

    	/**
    	 * The base implementation of `_.forEach` without support for iteratee shorthands.
    	 *
    	 * @private
    	 * @param {Array|Object} collection The collection to iterate over.
    	 * @param {Function} iteratee The function invoked per iteration.
    	 * @returns {Array|Object} Returns `collection`.
    	 */
    	var baseEach = createBaseEach(baseForOwn);

    	_baseEach = baseEach;
    	return _baseEach;
    }

    /**
     * This method returns the first argument it receives.
     *
     * @static
     * @since 0.1.0
     * @memberOf _
     * @category Util
     * @param {*} value Any value.
     * @returns {*} Returns `value`.
     * @example
     *
     * var object = { 'a': 1 };
     *
     * console.log(_.identity(object) === object);
     * // => true
     */

    var identity_1;
    var hasRequiredIdentity;

    function requireIdentity () {
    	if (hasRequiredIdentity) return identity_1;
    	hasRequiredIdentity = 1;
    	function identity(value) {
    	  return value;
    	}

    	identity_1 = identity;
    	return identity_1;
    }

    var _castFunction;
    var hasRequired_castFunction;

    function require_castFunction () {
    	if (hasRequired_castFunction) return _castFunction;
    	hasRequired_castFunction = 1;
    	var identity = requireIdentity();

    	/**
    	 * Casts `value` to `identity` if it's not a function.
    	 *
    	 * @private
    	 * @param {*} value The value to inspect.
    	 * @returns {Function} Returns cast function.
    	 */
    	function castFunction(value) {
    	  return typeof value == 'function' ? value : identity;
    	}

    	_castFunction = castFunction;
    	return _castFunction;
    }

    var forEach_1;
    var hasRequiredForEach;

    function requireForEach () {
    	if (hasRequiredForEach) return forEach_1;
    	hasRequiredForEach = 1;
    	var arrayEach = require_arrayEach(),
    	    baseEach = require_baseEach(),
    	    castFunction = require_castFunction(),
    	    isArray = requireIsArray();

    	/**
    	 * Iterates over elements of `collection` and invokes `iteratee` for each element.
    	 * The iteratee is invoked with three arguments: (value, index|key, collection).
    	 * Iteratee functions may exit iteration early by explicitly returning `false`.
    	 *
    	 * **Note:** As with other "Collections" methods, objects with a "length"
    	 * property are iterated like arrays. To avoid this behavior use `_.forIn`
    	 * or `_.forOwn` for object iteration.
    	 *
    	 * @static
    	 * @memberOf _
    	 * @since 0.1.0
    	 * @alias each
    	 * @category Collection
    	 * @param {Array|Object} collection The collection to iterate over.
    	 * @param {Function} [iteratee=_.identity] The function invoked per iteration.
    	 * @returns {Array|Object} Returns `collection`.
    	 * @see _.forEachRight
    	 * @example
    	 *
    	 * _.forEach([1, 2], function(value) {
    	 *   console.log(value);
    	 * });
    	 * // => Logs `1` then `2`.
    	 *
    	 * _.forEach({ 'a': 1, 'b': 2 }, function(value, key) {
    	 *   console.log(key);
    	 * });
    	 * // => Logs 'a' then 'b' (iteration order is not guaranteed).
    	 */
    	function forEach(collection, iteratee) {
    	  var func = isArray(collection) ? arrayEach : baseEach;
    	  return func(collection, castFunction(iteratee));
    	}

    	forEach_1 = forEach;
    	return forEach_1;
    }

    var each;
    var hasRequiredEach;

    function requireEach () {
    	if (hasRequiredEach) return each;
    	hasRequiredEach = 1;
    	each = requireForEach();
    	return each;
    }

    var _baseFilter;
    var hasRequired_baseFilter;

    function require_baseFilter () {
    	if (hasRequired_baseFilter) return _baseFilter;
    	hasRequired_baseFilter = 1;
    	var baseEach = require_baseEach();

    	/**
    	 * The base implementation of `_.filter` without support for iteratee shorthands.
    	 *
    	 * @private
    	 * @param {Array|Object} collection The collection to iterate over.
    	 * @param {Function} predicate The function invoked per iteration.
    	 * @returns {Array} Returns the new filtered array.
    	 */
    	function baseFilter(collection, predicate) {
    	  var result = [];
    	  baseEach(collection, function(value, index, collection) {
    	    if (predicate(value, index, collection)) {
    	      result.push(value);
    	    }
    	  });
    	  return result;
    	}

    	_baseFilter = baseFilter;
    	return _baseFilter;
    }

    /** Used to stand-in for `undefined` hash values. */

    var _setCacheAdd;
    var hasRequired_setCacheAdd;

    function require_setCacheAdd () {
    	if (hasRequired_setCacheAdd) return _setCacheAdd;
    	hasRequired_setCacheAdd = 1;
    	var HASH_UNDEFINED = '__lodash_hash_undefined__';

    	/**
    	 * Adds `value` to the array cache.
    	 *
    	 * @private
    	 * @name add
    	 * @memberOf SetCache
    	 * @alias push
    	 * @param {*} value The value to cache.
    	 * @returns {Object} Returns the cache instance.
    	 */
    	function setCacheAdd(value) {
    	  this.__data__.set(value, HASH_UNDEFINED);
    	  return this;
    	}

    	_setCacheAdd = setCacheAdd;
    	return _setCacheAdd;
    }

    /**
     * Checks if `value` is in the array cache.
     *
     * @private
     * @name has
     * @memberOf SetCache
     * @param {*} value The value to search for.
     * @returns {number} Returns `true` if `value` is found, else `false`.
     */

    var _setCacheHas;
    var hasRequired_setCacheHas;

    function require_setCacheHas () {
    	if (hasRequired_setCacheHas) return _setCacheHas;
    	hasRequired_setCacheHas = 1;
    	function setCacheHas(value) {
    	  return this.__data__.has(value);
    	}

    	_setCacheHas = setCacheHas;
    	return _setCacheHas;
    }

    var _SetCache;
    var hasRequired_SetCache;

    function require_SetCache () {
    	if (hasRequired_SetCache) return _SetCache;
    	hasRequired_SetCache = 1;
    	var MapCache = require_MapCache(),
    	    setCacheAdd = require_setCacheAdd(),
    	    setCacheHas = require_setCacheHas();

    	/**
    	 *
    	 * Creates an array cache object to store unique values.
    	 *
    	 * @private
    	 * @constructor
    	 * @param {Array} [values] The values to cache.
    	 */
    	function SetCache(values) {
    	  var index = -1,
    	      length = values == null ? 0 : values.length;

    	  this.__data__ = new MapCache;
    	  while (++index < length) {
    	    this.add(values[index]);
    	  }
    	}

    	// Add methods to `SetCache`.
    	SetCache.prototype.add = SetCache.prototype.push = setCacheAdd;
    	SetCache.prototype.has = setCacheHas;

    	_SetCache = SetCache;
    	return _SetCache;
    }

    /**
     * A specialized version of `_.some` for arrays without support for iteratee
     * shorthands.
     *
     * @private
     * @param {Array} [array] The array to iterate over.
     * @param {Function} predicate The function invoked per iteration.
     * @returns {boolean} Returns `true` if any element passes the predicate check,
     *  else `false`.
     */

    var _arraySome;
    var hasRequired_arraySome;

    function require_arraySome () {
    	if (hasRequired_arraySome) return _arraySome;
    	hasRequired_arraySome = 1;
    	function arraySome(array, predicate) {
    	  var index = -1,
    	      length = array == null ? 0 : array.length;

    	  while (++index < length) {
    	    if (predicate(array[index], index, array)) {
    	      return true;
    	    }
    	  }
    	  return false;
    	}

    	_arraySome = arraySome;
    	return _arraySome;
    }

    /**
     * Checks if a `cache` value for `key` exists.
     *
     * @private
     * @param {Object} cache The cache to query.
     * @param {string} key The key of the entry to check.
     * @returns {boolean} Returns `true` if an entry for `key` exists, else `false`.
     */

    var _cacheHas;
    var hasRequired_cacheHas;

    function require_cacheHas () {
    	if (hasRequired_cacheHas) return _cacheHas;
    	hasRequired_cacheHas = 1;
    	function cacheHas(cache, key) {
    	  return cache.has(key);
    	}

    	_cacheHas = cacheHas;
    	return _cacheHas;
    }

    var _equalArrays;
    var hasRequired_equalArrays;

    function require_equalArrays () {
    	if (hasRequired_equalArrays) return _equalArrays;
    	hasRequired_equalArrays = 1;
    	var SetCache = require_SetCache(),
    	    arraySome = require_arraySome(),
    	    cacheHas = require_cacheHas();

    	/** Used to compose bitmasks for value comparisons. */
    	var COMPARE_PARTIAL_FLAG = 1,
    	    COMPARE_UNORDERED_FLAG = 2;

    	/**
    	 * A specialized version of `baseIsEqualDeep` for arrays with support for
    	 * partial deep comparisons.
    	 *
    	 * @private
    	 * @param {Array} array The array to compare.
    	 * @param {Array} other The other array to compare.
    	 * @param {number} bitmask The bitmask flags. See `baseIsEqual` for more details.
    	 * @param {Function} customizer The function to customize comparisons.
    	 * @param {Function} equalFunc The function to determine equivalents of values.
    	 * @param {Object} stack Tracks traversed `array` and `other` objects.
    	 * @returns {boolean} Returns `true` if the arrays are equivalent, else `false`.
    	 */
    	function equalArrays(array, other, bitmask, customizer, equalFunc, stack) {
    	  var isPartial = bitmask & COMPARE_PARTIAL_FLAG,
    	      arrLength = array.length,
    	      othLength = other.length;

    	  if (arrLength != othLength && !(isPartial && othLength > arrLength)) {
    	    return false;
    	  }
    	  // Check that cyclic values are equal.
    	  var arrStacked = stack.get(array);
    	  var othStacked = stack.get(other);
    	  if (arrStacked && othStacked) {
    	    return arrStacked == other && othStacked == array;
    	  }
    	  var index = -1,
    	      result = true,
    	      seen = (bitmask & COMPARE_UNORDERED_FLAG) ? new SetCache : undefined;

    	  stack.set(array, other);
    	  stack.set(other, array);

    	  // Ignore non-index properties.
    	  while (++index < arrLength) {
    	    var arrValue = array[index],
    	        othValue = other[index];

    	    if (customizer) {
    	      var compared = isPartial
    	        ? customizer(othValue, arrValue, index, other, array, stack)
    	        : customizer(arrValue, othValue, index, array, other, stack);
    	    }
    	    if (compared !== undefined) {
    	      if (compared) {
    	        continue;
    	      }
    	      result = false;
    	      break;
    	    }
    	    // Recursively compare arrays (susceptible to call stack limits).
    	    if (seen) {
    	      if (!arraySome(other, function(othValue, othIndex) {
    	            if (!cacheHas(seen, othIndex) &&
    	                (arrValue === othValue || equalFunc(arrValue, othValue, bitmask, customizer, stack))) {
    	              return seen.push(othIndex);
    	            }
    	          })) {
    	        result = false;
    	        break;
    	      }
    	    } else if (!(
    	          arrValue === othValue ||
    	            equalFunc(arrValue, othValue, bitmask, customizer, stack)
    	        )) {
    	      result = false;
    	      break;
    	    }
    	  }
    	  stack['delete'](array);
    	  stack['delete'](other);
    	  return result;
    	}

    	_equalArrays = equalArrays;
    	return _equalArrays;
    }

    /**
     * Converts `map` to its key-value pairs.
     *
     * @private
     * @param {Object} map The map to convert.
     * @returns {Array} Returns the key-value pairs.
     */

    var _mapToArray;
    var hasRequired_mapToArray;

    function require_mapToArray () {
    	if (hasRequired_mapToArray) return _mapToArray;
    	hasRequired_mapToArray = 1;
    	function mapToArray(map) {
    	  var index = -1,
    	      result = Array(map.size);

    	  map.forEach(function(value, key) {
    	    result[++index] = [key, value];
    	  });
    	  return result;
    	}

    	_mapToArray = mapToArray;
    	return _mapToArray;
    }

    /**
     * Converts `set` to an array of its values.
     *
     * @private
     * @param {Object} set The set to convert.
     * @returns {Array} Returns the values.
     */

    var _setToArray;
    var hasRequired_setToArray;

    function require_setToArray () {
    	if (hasRequired_setToArray) return _setToArray;
    	hasRequired_setToArray = 1;
    	function setToArray(set) {
    	  var index = -1,
    	      result = Array(set.size);

    	  set.forEach(function(value) {
    	    result[++index] = value;
    	  });
    	  return result;
    	}

    	_setToArray = setToArray;
    	return _setToArray;
    }

    var _equalByTag;
    var hasRequired_equalByTag;

    function require_equalByTag () {
    	if (hasRequired_equalByTag) return _equalByTag;
    	hasRequired_equalByTag = 1;
    	var Symbol = require_Symbol(),
    	    Uint8Array = require_Uint8Array(),
    	    eq = requireEq(),
    	    equalArrays = require_equalArrays(),
    	    mapToArray = require_mapToArray(),
    	    setToArray = require_setToArray();

    	/** Used to compose bitmasks for value comparisons. */
    	var COMPARE_PARTIAL_FLAG = 1,
    	    COMPARE_UNORDERED_FLAG = 2;

    	/** `Object#toString` result references. */
    	var boolTag = '[object Boolean]',
    	    dateTag = '[object Date]',
    	    errorTag = '[object Error]',
    	    mapTag = '[object Map]',
    	    numberTag = '[object Number]',
    	    regexpTag = '[object RegExp]',
    	    setTag = '[object Set]',
    	    stringTag = '[object String]',
    	    symbolTag = '[object Symbol]';

    	var arrayBufferTag = '[object ArrayBuffer]',
    	    dataViewTag = '[object DataView]';

    	/** Used to convert symbols to primitives and strings. */
    	var symbolProto = Symbol ? Symbol.prototype : undefined,
    	    symbolValueOf = symbolProto ? symbolProto.valueOf : undefined;

    	/**
    	 * A specialized version of `baseIsEqualDeep` for comparing objects of
    	 * the same `toStringTag`.
    	 *
    	 * **Note:** This function only supports comparing values with tags of
    	 * `Boolean`, `Date`, `Error`, `Number`, `RegExp`, or `String`.
    	 *
    	 * @private
    	 * @param {Object} object The object to compare.
    	 * @param {Object} other The other object to compare.
    	 * @param {string} tag The `toStringTag` of the objects to compare.
    	 * @param {number} bitmask The bitmask flags. See `baseIsEqual` for more details.
    	 * @param {Function} customizer The function to customize comparisons.
    	 * @param {Function} equalFunc The function to determine equivalents of values.
    	 * @param {Object} stack Tracks traversed `object` and `other` objects.
    	 * @returns {boolean} Returns `true` if the objects are equivalent, else `false`.
    	 */
    	function equalByTag(object, other, tag, bitmask, customizer, equalFunc, stack) {
    	  switch (tag) {
    	    case dataViewTag:
    	      if ((object.byteLength != other.byteLength) ||
    	          (object.byteOffset != other.byteOffset)) {
    	        return false;
    	      }
    	      object = object.buffer;
    	      other = other.buffer;

    	    case arrayBufferTag:
    	      if ((object.byteLength != other.byteLength) ||
    	          !equalFunc(new Uint8Array(object), new Uint8Array(other))) {
    	        return false;
    	      }
    	      return true;

    	    case boolTag:
    	    case dateTag:
    	    case numberTag:
    	      // Coerce booleans to `1` or `0` and dates to milliseconds.
    	      // Invalid dates are coerced to `NaN`.
    	      return eq(+object, +other);

    	    case errorTag:
    	      return object.name == other.name && object.message == other.message;

    	    case regexpTag:
    	    case stringTag:
    	      // Coerce regexes to strings and treat strings, primitives and objects,
    	      // as equal. See http://www.ecma-international.org/ecma-262/7.0/#sec-regexp.prototype.tostring
    	      // for more details.
    	      return object == (other + '');

    	    case mapTag:
    	      var convert = mapToArray;

    	    case setTag:
    	      var isPartial = bitmask & COMPARE_PARTIAL_FLAG;
    	      convert || (convert = setToArray);

    	      if (object.size != other.size && !isPartial) {
    	        return false;
    	      }
    	      // Assume cyclic values are equal.
    	      var stacked = stack.get(object);
    	      if (stacked) {
    	        return stacked == other;
    	      }
    	      bitmask |= COMPARE_UNORDERED_FLAG;

    	      // Recursively compare objects (susceptible to call stack limits).
    	      stack.set(object, other);
    	      var result = equalArrays(convert(object), convert(other), bitmask, customizer, equalFunc, stack);
    	      stack['delete'](object);
    	      return result;

    	    case symbolTag:
    	      if (symbolValueOf) {
    	        return symbolValueOf.call(object) == symbolValueOf.call(other);
    	      }
    	  }
    	  return false;
    	}

    	_equalByTag = equalByTag;
    	return _equalByTag;
    }

    var _equalObjects;
    var hasRequired_equalObjects;

    function require_equalObjects () {
    	if (hasRequired_equalObjects) return _equalObjects;
    	hasRequired_equalObjects = 1;
    	var getAllKeys = require_getAllKeys();

    	/** Used to compose bitmasks for value comparisons. */
    	var COMPARE_PARTIAL_FLAG = 1;

    	/** Used for built-in method references. */
    	var objectProto = Object.prototype;

    	/** Used to check objects for own properties. */
    	var hasOwnProperty = objectProto.hasOwnProperty;

    	/**
    	 * A specialized version of `baseIsEqualDeep` for objects with support for
    	 * partial deep comparisons.
    	 *
    	 * @private
    	 * @param {Object} object The object to compare.
    	 * @param {Object} other The other object to compare.
    	 * @param {number} bitmask The bitmask flags. See `baseIsEqual` for more details.
    	 * @param {Function} customizer The function to customize comparisons.
    	 * @param {Function} equalFunc The function to determine equivalents of values.
    	 * @param {Object} stack Tracks traversed `object` and `other` objects.
    	 * @returns {boolean} Returns `true` if the objects are equivalent, else `false`.
    	 */
    	function equalObjects(object, other, bitmask, customizer, equalFunc, stack) {
    	  var isPartial = bitmask & COMPARE_PARTIAL_FLAG,
    	      objProps = getAllKeys(object),
    	      objLength = objProps.length,
    	      othProps = getAllKeys(other),
    	      othLength = othProps.length;

    	  if (objLength != othLength && !isPartial) {
    	    return false;
    	  }
    	  var index = objLength;
    	  while (index--) {
    	    var key = objProps[index];
    	    if (!(isPartial ? key in other : hasOwnProperty.call(other, key))) {
    	      return false;
    	    }
    	  }
    	  // Check that cyclic values are equal.
    	  var objStacked = stack.get(object);
    	  var othStacked = stack.get(other);
    	  if (objStacked && othStacked) {
    	    return objStacked == other && othStacked == object;
    	  }
    	  var result = true;
    	  stack.set(object, other);
    	  stack.set(other, object);

    	  var skipCtor = isPartial;
    	  while (++index < objLength) {
    	    key = objProps[index];
    	    var objValue = object[key],
    	        othValue = other[key];

    	    if (customizer) {
    	      var compared = isPartial
    	        ? customizer(othValue, objValue, key, other, object, stack)
    	        : customizer(objValue, othValue, key, object, other, stack);
    	    }
    	    // Recursively compare objects (susceptible to call stack limits).
    	    if (!(compared === undefined
    	          ? (objValue === othValue || equalFunc(objValue, othValue, bitmask, customizer, stack))
    	          : compared
    	        )) {
    	      result = false;
    	      break;
    	    }
    	    skipCtor || (skipCtor = key == 'constructor');
    	  }
    	  if (result && !skipCtor) {
    	    var objCtor = object.constructor,
    	        othCtor = other.constructor;

    	    // Non `Object` object instances with different constructors are not equal.
    	    if (objCtor != othCtor &&
    	        ('constructor' in object && 'constructor' in other) &&
    	        !(typeof objCtor == 'function' && objCtor instanceof objCtor &&
    	          typeof othCtor == 'function' && othCtor instanceof othCtor)) {
    	      result = false;
    	    }
    	  }
    	  stack['delete'](object);
    	  stack['delete'](other);
    	  return result;
    	}

    	_equalObjects = equalObjects;
    	return _equalObjects;
    }

    var _baseIsEqualDeep;
    var hasRequired_baseIsEqualDeep;

    function require_baseIsEqualDeep () {
    	if (hasRequired_baseIsEqualDeep) return _baseIsEqualDeep;
    	hasRequired_baseIsEqualDeep = 1;
    	var Stack = require_Stack(),
    	    equalArrays = require_equalArrays(),
    	    equalByTag = require_equalByTag(),
    	    equalObjects = require_equalObjects(),
    	    getTag = require_getTag(),
    	    isArray = requireIsArray(),
    	    isBuffer = requireIsBuffer(),
    	    isTypedArray = requireIsTypedArray();

    	/** Used to compose bitmasks for value comparisons. */
    	var COMPARE_PARTIAL_FLAG = 1;

    	/** `Object#toString` result references. */
    	var argsTag = '[object Arguments]',
    	    arrayTag = '[object Array]',
    	    objectTag = '[object Object]';

    	/** Used for built-in method references. */
    	var objectProto = Object.prototype;

    	/** Used to check objects for own properties. */
    	var hasOwnProperty = objectProto.hasOwnProperty;

    	/**
    	 * A specialized version of `baseIsEqual` for arrays and objects which performs
    	 * deep comparisons and tracks traversed objects enabling objects with circular
    	 * references to be compared.
    	 *
    	 * @private
    	 * @param {Object} object The object to compare.
    	 * @param {Object} other The other object to compare.
    	 * @param {number} bitmask The bitmask flags. See `baseIsEqual` for more details.
    	 * @param {Function} customizer The function to customize comparisons.
    	 * @param {Function} equalFunc The function to determine equivalents of values.
    	 * @param {Object} [stack] Tracks traversed `object` and `other` objects.
    	 * @returns {boolean} Returns `true` if the objects are equivalent, else `false`.
    	 */
    	function baseIsEqualDeep(object, other, bitmask, customizer, equalFunc, stack) {
    	  var objIsArr = isArray(object),
    	      othIsArr = isArray(other),
    	      objTag = objIsArr ? arrayTag : getTag(object),
    	      othTag = othIsArr ? arrayTag : getTag(other);

    	  objTag = objTag == argsTag ? objectTag : objTag;
    	  othTag = othTag == argsTag ? objectTag : othTag;

    	  var objIsObj = objTag == objectTag,
    	      othIsObj = othTag == objectTag,
    	      isSameTag = objTag == othTag;

    	  if (isSameTag && isBuffer(object)) {
    	    if (!isBuffer(other)) {
    	      return false;
    	    }
    	    objIsArr = true;
    	    objIsObj = false;
    	  }
    	  if (isSameTag && !objIsObj) {
    	    stack || (stack = new Stack);
    	    return (objIsArr || isTypedArray(object))
    	      ? equalArrays(object, other, bitmask, customizer, equalFunc, stack)
    	      : equalByTag(object, other, objTag, bitmask, customizer, equalFunc, stack);
    	  }
    	  if (!(bitmask & COMPARE_PARTIAL_FLAG)) {
    	    var objIsWrapped = objIsObj && hasOwnProperty.call(object, '__wrapped__'),
    	        othIsWrapped = othIsObj && hasOwnProperty.call(other, '__wrapped__');

    	    if (objIsWrapped || othIsWrapped) {
    	      var objUnwrapped = objIsWrapped ? object.value() : object,
    	          othUnwrapped = othIsWrapped ? other.value() : other;

    	      stack || (stack = new Stack);
    	      return equalFunc(objUnwrapped, othUnwrapped, bitmask, customizer, stack);
    	    }
    	  }
    	  if (!isSameTag) {
    	    return false;
    	  }
    	  stack || (stack = new Stack);
    	  return equalObjects(object, other, bitmask, customizer, equalFunc, stack);
    	}

    	_baseIsEqualDeep = baseIsEqualDeep;
    	return _baseIsEqualDeep;
    }

    var _baseIsEqual;
    var hasRequired_baseIsEqual;

    function require_baseIsEqual () {
    	if (hasRequired_baseIsEqual) return _baseIsEqual;
    	hasRequired_baseIsEqual = 1;
    	var baseIsEqualDeep = require_baseIsEqualDeep(),
    	    isObjectLike = requireIsObjectLike();

    	/**
    	 * The base implementation of `_.isEqual` which supports partial comparisons
    	 * and tracks traversed objects.
    	 *
    	 * @private
    	 * @param {*} value The value to compare.
    	 * @param {*} other The other value to compare.
    	 * @param {boolean} bitmask The bitmask flags.
    	 *  1 - Unordered comparison
    	 *  2 - Partial comparison
    	 * @param {Function} [customizer] The function to customize comparisons.
    	 * @param {Object} [stack] Tracks traversed `value` and `other` objects.
    	 * @returns {boolean} Returns `true` if the values are equivalent, else `false`.
    	 */
    	function baseIsEqual(value, other, bitmask, customizer, stack) {
    	  if (value === other) {
    	    return true;
    	  }
    	  if (value == null || other == null || (!isObjectLike(value) && !isObjectLike(other))) {
    	    return value !== value && other !== other;
    	  }
    	  return baseIsEqualDeep(value, other, bitmask, customizer, baseIsEqual, stack);
    	}

    	_baseIsEqual = baseIsEqual;
    	return _baseIsEqual;
    }

    var _baseIsMatch;
    var hasRequired_baseIsMatch;

    function require_baseIsMatch () {
    	if (hasRequired_baseIsMatch) return _baseIsMatch;
    	hasRequired_baseIsMatch = 1;
    	var Stack = require_Stack(),
    	    baseIsEqual = require_baseIsEqual();

    	/** Used to compose bitmasks for value comparisons. */
    	var COMPARE_PARTIAL_FLAG = 1,
    	    COMPARE_UNORDERED_FLAG = 2;

    	/**
    	 * The base implementation of `_.isMatch` without support for iteratee shorthands.
    	 *
    	 * @private
    	 * @param {Object} object The object to inspect.
    	 * @param {Object} source The object of property values to match.
    	 * @param {Array} matchData The property names, values, and compare flags to match.
    	 * @param {Function} [customizer] The function to customize comparisons.
    	 * @returns {boolean} Returns `true` if `object` is a match, else `false`.
    	 */
    	function baseIsMatch(object, source, matchData, customizer) {
    	  var index = matchData.length,
    	      length = index,
    	      noCustomizer = !customizer;

    	  if (object == null) {
    	    return !length;
    	  }
    	  object = Object(object);
    	  while (index--) {
    	    var data = matchData[index];
    	    if ((noCustomizer && data[2])
    	          ? data[1] !== object[data[0]]
    	          : !(data[0] in object)
    	        ) {
    	      return false;
    	    }
    	  }
    	  while (++index < length) {
    	    data = matchData[index];
    	    var key = data[0],
    	        objValue = object[key],
    	        srcValue = data[1];

    	    if (noCustomizer && data[2]) {
    	      if (objValue === undefined && !(key in object)) {
    	        return false;
    	      }
    	    } else {
    	      var stack = new Stack;
    	      if (customizer) {
    	        var result = customizer(objValue, srcValue, key, object, source, stack);
    	      }
    	      if (!(result === undefined
    	            ? baseIsEqual(srcValue, objValue, COMPARE_PARTIAL_FLAG | COMPARE_UNORDERED_FLAG, customizer, stack)
    	            : result
    	          )) {
    	        return false;
    	      }
    	    }
    	  }
    	  return true;
    	}

    	_baseIsMatch = baseIsMatch;
    	return _baseIsMatch;
    }

    var _isStrictComparable;
    var hasRequired_isStrictComparable;

    function require_isStrictComparable () {
    	if (hasRequired_isStrictComparable) return _isStrictComparable;
    	hasRequired_isStrictComparable = 1;
    	var isObject = requireIsObject();

    	/**
    	 * Checks if `value` is suitable for strict equality comparisons, i.e. `===`.
    	 *
    	 * @private
    	 * @param {*} value The value to check.
    	 * @returns {boolean} Returns `true` if `value` if suitable for strict
    	 *  equality comparisons, else `false`.
    	 */
    	function isStrictComparable(value) {
    	  return value === value && !isObject(value);
    	}

    	_isStrictComparable = isStrictComparable;
    	return _isStrictComparable;
    }

    var _getMatchData;
    var hasRequired_getMatchData;

    function require_getMatchData () {
    	if (hasRequired_getMatchData) return _getMatchData;
    	hasRequired_getMatchData = 1;
    	var isStrictComparable = require_isStrictComparable(),
    	    keys = requireKeys();

    	/**
    	 * Gets the property names, values, and compare flags of `object`.
    	 *
    	 * @private
    	 * @param {Object} object The object to query.
    	 * @returns {Array} Returns the match data of `object`.
    	 */
    	function getMatchData(object) {
    	  var result = keys(object),
    	      length = result.length;

    	  while (length--) {
    	    var key = result[length],
    	        value = object[key];

    	    result[length] = [key, value, isStrictComparable(value)];
    	  }
    	  return result;
    	}

    	_getMatchData = getMatchData;
    	return _getMatchData;
    }

    /**
     * A specialized version of `matchesProperty` for source values suitable
     * for strict equality comparisons, i.e. `===`.
     *
     * @private
     * @param {string} key The key of the property to get.
     * @param {*} srcValue The value to match.
     * @returns {Function} Returns the new spec function.
     */

    var _matchesStrictComparable;
    var hasRequired_matchesStrictComparable;

    function require_matchesStrictComparable () {
    	if (hasRequired_matchesStrictComparable) return _matchesStrictComparable;
    	hasRequired_matchesStrictComparable = 1;
    	function matchesStrictComparable(key, srcValue) {
    	  return function(object) {
    	    if (object == null) {
    	      return false;
    	    }
    	    return object[key] === srcValue &&
    	      (srcValue !== undefined || (key in Object(object)));
    	  };
    	}

    	_matchesStrictComparable = matchesStrictComparable;
    	return _matchesStrictComparable;
    }

    var _baseMatches;
    var hasRequired_baseMatches;

    function require_baseMatches () {
    	if (hasRequired_baseMatches) return _baseMatches;
    	hasRequired_baseMatches = 1;
    	var baseIsMatch = require_baseIsMatch(),
    	    getMatchData = require_getMatchData(),
    	    matchesStrictComparable = require_matchesStrictComparable();

    	/**
    	 * The base implementation of `_.matches` which doesn't clone `source`.
    	 *
    	 * @private
    	 * @param {Object} source The object of property values to match.
    	 * @returns {Function} Returns the new spec function.
    	 */
    	function baseMatches(source) {
    	  var matchData = getMatchData(source);
    	  if (matchData.length == 1 && matchData[0][2]) {
    	    return matchesStrictComparable(matchData[0][0], matchData[0][1]);
    	  }
    	  return function(object) {
    	    return object === source || baseIsMatch(object, source, matchData);
    	  };
    	}

    	_baseMatches = baseMatches;
    	return _baseMatches;
    }

    var isSymbol_1;
    var hasRequiredIsSymbol;

    function requireIsSymbol () {
    	if (hasRequiredIsSymbol) return isSymbol_1;
    	hasRequiredIsSymbol = 1;
    	var baseGetTag = require_baseGetTag(),
    	    isObjectLike = requireIsObjectLike();

    	/** `Object#toString` result references. */
    	var symbolTag = '[object Symbol]';

    	/**
    	 * Checks if `value` is classified as a `Symbol` primitive or object.
    	 *
    	 * @static
    	 * @memberOf _
    	 * @since 4.0.0
    	 * @category Lang
    	 * @param {*} value The value to check.
    	 * @returns {boolean} Returns `true` if `value` is a symbol, else `false`.
    	 * @example
    	 *
    	 * _.isSymbol(Symbol.iterator);
    	 * // => true
    	 *
    	 * _.isSymbol('abc');
    	 * // => false
    	 */
    	function isSymbol(value) {
    	  return typeof value == 'symbol' ||
    	    (isObjectLike(value) && baseGetTag(value) == symbolTag);
    	}

    	isSymbol_1 = isSymbol;
    	return isSymbol_1;
    }

    var _isKey;
    var hasRequired_isKey;

    function require_isKey () {
    	if (hasRequired_isKey) return _isKey;
    	hasRequired_isKey = 1;
    	var isArray = requireIsArray(),
    	    isSymbol = requireIsSymbol();

    	/** Used to match property names within property paths. */
    	var reIsDeepProp = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
    	    reIsPlainProp = /^\w*$/;

    	/**
    	 * Checks if `value` is a property name and not a property path.
    	 *
    	 * @private
    	 * @param {*} value The value to check.
    	 * @param {Object} [object] The object to query keys on.
    	 * @returns {boolean} Returns `true` if `value` is a property name, else `false`.
    	 */
    	function isKey(value, object) {
    	  if (isArray(value)) {
    	    return false;
    	  }
    	  var type = typeof value;
    	  if (type == 'number' || type == 'symbol' || type == 'boolean' ||
    	      value == null || isSymbol(value)) {
    	    return true;
    	  }
    	  return reIsPlainProp.test(value) || !reIsDeepProp.test(value) ||
    	    (object != null && value in Object(object));
    	}

    	_isKey = isKey;
    	return _isKey;
    }

    var memoize_1;
    var hasRequiredMemoize;

    function requireMemoize () {
    	if (hasRequiredMemoize) return memoize_1;
    	hasRequiredMemoize = 1;
    	var MapCache = require_MapCache();

    	/** Error message constants. */
    	var FUNC_ERROR_TEXT = 'Expected a function';

    	/**
    	 * Creates a function that memoizes the result of `func`. If `resolver` is
    	 * provided, it determines the cache key for storing the result based on the
    	 * arguments provided to the memoized function. By default, the first argument
    	 * provided to the memoized function is used as the map cache key. The `func`
    	 * is invoked with the `this` binding of the memoized function.
    	 *
    	 * **Note:** The cache is exposed as the `cache` property on the memoized
    	 * function. Its creation may be customized by replacing the `_.memoize.Cache`
    	 * constructor with one whose instances implement the
    	 * [`Map`](http://ecma-international.org/ecma-262/7.0/#sec-properties-of-the-map-prototype-object)
    	 * method interface of `clear`, `delete`, `get`, `has`, and `set`.
    	 *
    	 * @static
    	 * @memberOf _
    	 * @since 0.1.0
    	 * @category Function
    	 * @param {Function} func The function to have its output memoized.
    	 * @param {Function} [resolver] The function to resolve the cache key.
    	 * @returns {Function} Returns the new memoized function.
    	 * @example
    	 *
    	 * var object = { 'a': 1, 'b': 2 };
    	 * var other = { 'c': 3, 'd': 4 };
    	 *
    	 * var values = _.memoize(_.values);
    	 * values(object);
    	 * // => [1, 2]
    	 *
    	 * values(other);
    	 * // => [3, 4]
    	 *
    	 * object.a = 2;
    	 * values(object);
    	 * // => [1, 2]
    	 *
    	 * // Modify the result cache.
    	 * values.cache.set(object, ['a', 'b']);
    	 * values(object);
    	 * // => ['a', 'b']
    	 *
    	 * // Replace `_.memoize.Cache`.
    	 * _.memoize.Cache = WeakMap;
    	 */
    	function memoize(func, resolver) {
    	  if (typeof func != 'function' || (resolver != null && typeof resolver != 'function')) {
    	    throw new TypeError(FUNC_ERROR_TEXT);
    	  }
    	  var memoized = function() {
    	    var args = arguments,
    	        key = resolver ? resolver.apply(this, args) : args[0],
    	        cache = memoized.cache;

    	    if (cache.has(key)) {
    	      return cache.get(key);
    	    }
    	    var result = func.apply(this, args);
    	    memoized.cache = cache.set(key, result) || cache;
    	    return result;
    	  };
    	  memoized.cache = new (memoize.Cache || MapCache);
    	  return memoized;
    	}

    	// Expose `MapCache`.
    	memoize.Cache = MapCache;

    	memoize_1 = memoize;
    	return memoize_1;
    }

    var _memoizeCapped;
    var hasRequired_memoizeCapped;

    function require_memoizeCapped () {
    	if (hasRequired_memoizeCapped) return _memoizeCapped;
    	hasRequired_memoizeCapped = 1;
    	var memoize = requireMemoize();

    	/** Used as the maximum memoize cache size. */
    	var MAX_MEMOIZE_SIZE = 500;

    	/**
    	 * A specialized version of `_.memoize` which clears the memoized function's
    	 * cache when it exceeds `MAX_MEMOIZE_SIZE`.
    	 *
    	 * @private
    	 * @param {Function} func The function to have its output memoized.
    	 * @returns {Function} Returns the new memoized function.
    	 */
    	function memoizeCapped(func) {
    	  var result = memoize(func, function(key) {
    	    if (cache.size === MAX_MEMOIZE_SIZE) {
    	      cache.clear();
    	    }
    	    return key;
    	  });

    	  var cache = result.cache;
    	  return result;
    	}

    	_memoizeCapped = memoizeCapped;
    	return _memoizeCapped;
    }

    var _stringToPath;
    var hasRequired_stringToPath;

    function require_stringToPath () {
    	if (hasRequired_stringToPath) return _stringToPath;
    	hasRequired_stringToPath = 1;
    	var memoizeCapped = require_memoizeCapped();

    	/** Used to match property names within property paths. */
    	var rePropName = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g;

    	/** Used to match backslashes in property paths. */
    	var reEscapeChar = /\\(\\)?/g;

    	/**
    	 * Converts `string` to a property path array.
    	 *
    	 * @private
    	 * @param {string} string The string to convert.
    	 * @returns {Array} Returns the property path array.
    	 */
    	var stringToPath = memoizeCapped(function(string) {
    	  var result = [];
    	  if (string.charCodeAt(0) === 46 /* . */) {
    	    result.push('');
    	  }
    	  string.replace(rePropName, function(match, number, quote, subString) {
    	    result.push(quote ? subString.replace(reEscapeChar, '$1') : (number || match));
    	  });
    	  return result;
    	});

    	_stringToPath = stringToPath;
    	return _stringToPath;
    }

    /**
     * A specialized version of `_.map` for arrays without support for iteratee
     * shorthands.
     *
     * @private
     * @param {Array} [array] The array to iterate over.
     * @param {Function} iteratee The function invoked per iteration.
     * @returns {Array} Returns the new mapped array.
     */

    var _arrayMap;
    var hasRequired_arrayMap;

    function require_arrayMap () {
    	if (hasRequired_arrayMap) return _arrayMap;
    	hasRequired_arrayMap = 1;
    	function arrayMap(array, iteratee) {
    	  var index = -1,
    	      length = array == null ? 0 : array.length,
    	      result = Array(length);

    	  while (++index < length) {
    	    result[index] = iteratee(array[index], index, array);
    	  }
    	  return result;
    	}

    	_arrayMap = arrayMap;
    	return _arrayMap;
    }

    var _baseToString;
    var hasRequired_baseToString;

    function require_baseToString () {
    	if (hasRequired_baseToString) return _baseToString;
    	hasRequired_baseToString = 1;
    	var Symbol = require_Symbol(),
    	    arrayMap = require_arrayMap(),
    	    isArray = requireIsArray(),
    	    isSymbol = requireIsSymbol();

    	/** Used as references for various `Number` constants. */
    	var INFINITY = 1 / 0;

    	/** Used to convert symbols to primitives and strings. */
    	var symbolProto = Symbol ? Symbol.prototype : undefined,
    	    symbolToString = symbolProto ? symbolProto.toString : undefined;

    	/**
    	 * The base implementation of `_.toString` which doesn't convert nullish
    	 * values to empty strings.
    	 *
    	 * @private
    	 * @param {*} value The value to process.
    	 * @returns {string} Returns the string.
    	 */
    	function baseToString(value) {
    	  // Exit early for strings to avoid a performance hit in some environments.
    	  if (typeof value == 'string') {
    	    return value;
    	  }
    	  if (isArray(value)) {
    	    // Recursively convert values (susceptible to call stack limits).
    	    return arrayMap(value, baseToString) + '';
    	  }
    	  if (isSymbol(value)) {
    	    return symbolToString ? symbolToString.call(value) : '';
    	  }
    	  var result = (value + '');
    	  return (result == '0' && (1 / value) == -INFINITY) ? '-0' : result;
    	}

    	_baseToString = baseToString;
    	return _baseToString;
    }

    var toString_1;
    var hasRequiredToString;

    function requireToString () {
    	if (hasRequiredToString) return toString_1;
    	hasRequiredToString = 1;
    	var baseToString = require_baseToString();

    	/**
    	 * Converts `value` to a string. An empty string is returned for `null`
    	 * and `undefined` values. The sign of `-0` is preserved.
    	 *
    	 * @static
    	 * @memberOf _
    	 * @since 4.0.0
    	 * @category Lang
    	 * @param {*} value The value to convert.
    	 * @returns {string} Returns the converted string.
    	 * @example
    	 *
    	 * _.toString(null);
    	 * // => ''
    	 *
    	 * _.toString(-0);
    	 * // => '-0'
    	 *
    	 * _.toString([1, 2, 3]);
    	 * // => '1,2,3'
    	 */
    	function toString(value) {
    	  return value == null ? '' : baseToString(value);
    	}

    	toString_1 = toString;
    	return toString_1;
    }

    var _castPath;
    var hasRequired_castPath;

    function require_castPath () {
    	if (hasRequired_castPath) return _castPath;
    	hasRequired_castPath = 1;
    	var isArray = requireIsArray(),
    	    isKey = require_isKey(),
    	    stringToPath = require_stringToPath(),
    	    toString = requireToString();

    	/**
    	 * Casts `value` to a path array if it's not one.
    	 *
    	 * @private
    	 * @param {*} value The value to inspect.
    	 * @param {Object} [object] The object to query keys on.
    	 * @returns {Array} Returns the cast property path array.
    	 */
    	function castPath(value, object) {
    	  if (isArray(value)) {
    	    return value;
    	  }
    	  return isKey(value, object) ? [value] : stringToPath(toString(value));
    	}

    	_castPath = castPath;
    	return _castPath;
    }

    var _toKey;
    var hasRequired_toKey;

    function require_toKey () {
    	if (hasRequired_toKey) return _toKey;
    	hasRequired_toKey = 1;
    	var isSymbol = requireIsSymbol();

    	/** Used as references for various `Number` constants. */
    	var INFINITY = 1 / 0;

    	/**
    	 * Converts `value` to a string key if it's not a string or symbol.
    	 *
    	 * @private
    	 * @param {*} value The value to inspect.
    	 * @returns {string|symbol} Returns the key.
    	 */
    	function toKey(value) {
    	  if (typeof value == 'string' || isSymbol(value)) {
    	    return value;
    	  }
    	  var result = (value + '');
    	  return (result == '0' && (1 / value) == -INFINITY) ? '-0' : result;
    	}

    	_toKey = toKey;
    	return _toKey;
    }

    var _baseGet;
    var hasRequired_baseGet;

    function require_baseGet () {
    	if (hasRequired_baseGet) return _baseGet;
    	hasRequired_baseGet = 1;
    	var castPath = require_castPath(),
    	    toKey = require_toKey();

    	/**
    	 * The base implementation of `_.get` without support for default values.
    	 *
    	 * @private
    	 * @param {Object} object The object to query.
    	 * @param {Array|string} path The path of the property to get.
    	 * @returns {*} Returns the resolved value.
    	 */
    	function baseGet(object, path) {
    	  path = castPath(path, object);

    	  var index = 0,
    	      length = path.length;

    	  while (object != null && index < length) {
    	    object = object[toKey(path[index++])];
    	  }
    	  return (index && index == length) ? object : undefined;
    	}

    	_baseGet = baseGet;
    	return _baseGet;
    }

    var get_1;
    var hasRequiredGet;

    function requireGet () {
    	if (hasRequiredGet) return get_1;
    	hasRequiredGet = 1;
    	var baseGet = require_baseGet();

    	/**
    	 * Gets the value at `path` of `object`. If the resolved value is
    	 * `undefined`, the `defaultValue` is returned in its place.
    	 *
    	 * @static
    	 * @memberOf _
    	 * @since 3.7.0
    	 * @category Object
    	 * @param {Object} object The object to query.
    	 * @param {Array|string} path The path of the property to get.
    	 * @param {*} [defaultValue] The value returned for `undefined` resolved values.
    	 * @returns {*} Returns the resolved value.
    	 * @example
    	 *
    	 * var object = { 'a': [{ 'b': { 'c': 3 } }] };
    	 *
    	 * _.get(object, 'a[0].b.c');
    	 * // => 3
    	 *
    	 * _.get(object, ['a', '0', 'b', 'c']);
    	 * // => 3
    	 *
    	 * _.get(object, 'a.b.c', 'default');
    	 * // => 'default'
    	 */
    	function get(object, path, defaultValue) {
    	  var result = object == null ? undefined : baseGet(object, path);
    	  return result === undefined ? defaultValue : result;
    	}

    	get_1 = get;
    	return get_1;
    }

    /**
     * The base implementation of `_.hasIn` without support for deep paths.
     *
     * @private
     * @param {Object} [object] The object to query.
     * @param {Array|string} key The key to check.
     * @returns {boolean} Returns `true` if `key` exists, else `false`.
     */

    var _baseHasIn;
    var hasRequired_baseHasIn;

    function require_baseHasIn () {
    	if (hasRequired_baseHasIn) return _baseHasIn;
    	hasRequired_baseHasIn = 1;
    	function baseHasIn(object, key) {
    	  return object != null && key in Object(object);
    	}

    	_baseHasIn = baseHasIn;
    	return _baseHasIn;
    }

    var _hasPath;
    var hasRequired_hasPath;

    function require_hasPath () {
    	if (hasRequired_hasPath) return _hasPath;
    	hasRequired_hasPath = 1;
    	var castPath = require_castPath(),
    	    isArguments = requireIsArguments(),
    	    isArray = requireIsArray(),
    	    isIndex = require_isIndex(),
    	    isLength = requireIsLength(),
    	    toKey = require_toKey();

    	/**
    	 * Checks if `path` exists on `object`.
    	 *
    	 * @private
    	 * @param {Object} object The object to query.
    	 * @param {Array|string} path The path to check.
    	 * @param {Function} hasFunc The function to check properties.
    	 * @returns {boolean} Returns `true` if `path` exists, else `false`.
    	 */
    	function hasPath(object, path, hasFunc) {
    	  path = castPath(path, object);

    	  var index = -1,
    	      length = path.length,
    	      result = false;

    	  while (++index < length) {
    	    var key = toKey(path[index]);
    	    if (!(result = object != null && hasFunc(object, key))) {
    	      break;
    	    }
    	    object = object[key];
    	  }
    	  if (result || ++index != length) {
    	    return result;
    	  }
    	  length = object == null ? 0 : object.length;
    	  return !!length && isLength(length) && isIndex(key, length) &&
    	    (isArray(object) || isArguments(object));
    	}

    	_hasPath = hasPath;
    	return _hasPath;
    }

    var hasIn_1;
    var hasRequiredHasIn;

    function requireHasIn () {
    	if (hasRequiredHasIn) return hasIn_1;
    	hasRequiredHasIn = 1;
    	var baseHasIn = require_baseHasIn(),
    	    hasPath = require_hasPath();

    	/**
    	 * Checks if `path` is a direct or inherited property of `object`.
    	 *
    	 * @static
    	 * @memberOf _
    	 * @since 4.0.0
    	 * @category Object
    	 * @param {Object} object The object to query.
    	 * @param {Array|string} path The path to check.
    	 * @returns {boolean} Returns `true` if `path` exists, else `false`.
    	 * @example
    	 *
    	 * var object = _.create({ 'a': _.create({ 'b': 2 }) });
    	 *
    	 * _.hasIn(object, 'a');
    	 * // => true
    	 *
    	 * _.hasIn(object, 'a.b');
    	 * // => true
    	 *
    	 * _.hasIn(object, ['a', 'b']);
    	 * // => true
    	 *
    	 * _.hasIn(object, 'b');
    	 * // => false
    	 */
    	function hasIn(object, path) {
    	  return object != null && hasPath(object, path, baseHasIn);
    	}

    	hasIn_1 = hasIn;
    	return hasIn_1;
    }

    var _baseMatchesProperty;
    var hasRequired_baseMatchesProperty;

    function require_baseMatchesProperty () {
    	if (hasRequired_baseMatchesProperty) return _baseMatchesProperty;
    	hasRequired_baseMatchesProperty = 1;
    	var baseIsEqual = require_baseIsEqual(),
    	    get = requireGet(),
    	    hasIn = requireHasIn(),
    	    isKey = require_isKey(),
    	    isStrictComparable = require_isStrictComparable(),
    	    matchesStrictComparable = require_matchesStrictComparable(),
    	    toKey = require_toKey();

    	/** Used to compose bitmasks for value comparisons. */
    	var COMPARE_PARTIAL_FLAG = 1,
    	    COMPARE_UNORDERED_FLAG = 2;

    	/**
    	 * The base implementation of `_.matchesProperty` which doesn't clone `srcValue`.
    	 *
    	 * @private
    	 * @param {string} path The path of the property to get.
    	 * @param {*} srcValue The value to match.
    	 * @returns {Function} Returns the new spec function.
    	 */
    	function baseMatchesProperty(path, srcValue) {
    	  if (isKey(path) && isStrictComparable(srcValue)) {
    	    return matchesStrictComparable(toKey(path), srcValue);
    	  }
    	  return function(object) {
    	    var objValue = get(object, path);
    	    return (objValue === undefined && objValue === srcValue)
    	      ? hasIn(object, path)
    	      : baseIsEqual(srcValue, objValue, COMPARE_PARTIAL_FLAG | COMPARE_UNORDERED_FLAG);
    	  };
    	}

    	_baseMatchesProperty = baseMatchesProperty;
    	return _baseMatchesProperty;
    }

    /**
     * The base implementation of `_.property` without support for deep paths.
     *
     * @private
     * @param {string} key The key of the property to get.
     * @returns {Function} Returns the new accessor function.
     */

    var _baseProperty;
    var hasRequired_baseProperty;

    function require_baseProperty () {
    	if (hasRequired_baseProperty) return _baseProperty;
    	hasRequired_baseProperty = 1;
    	function baseProperty(key) {
    	  return function(object) {
    	    return object == null ? undefined : object[key];
    	  };
    	}

    	_baseProperty = baseProperty;
    	return _baseProperty;
    }

    var _basePropertyDeep;
    var hasRequired_basePropertyDeep;

    function require_basePropertyDeep () {
    	if (hasRequired_basePropertyDeep) return _basePropertyDeep;
    	hasRequired_basePropertyDeep = 1;
    	var baseGet = require_baseGet();

    	/**
    	 * A specialized version of `baseProperty` which supports deep paths.
    	 *
    	 * @private
    	 * @param {Array|string} path The path of the property to get.
    	 * @returns {Function} Returns the new accessor function.
    	 */
    	function basePropertyDeep(path) {
    	  return function(object) {
    	    return baseGet(object, path);
    	  };
    	}

    	_basePropertyDeep = basePropertyDeep;
    	return _basePropertyDeep;
    }

    var property_1;
    var hasRequiredProperty;

    function requireProperty () {
    	if (hasRequiredProperty) return property_1;
    	hasRequiredProperty = 1;
    	var baseProperty = require_baseProperty(),
    	    basePropertyDeep = require_basePropertyDeep(),
    	    isKey = require_isKey(),
    	    toKey = require_toKey();

    	/**
    	 * Creates a function that returns the value at `path` of a given object.
    	 *
    	 * @static
    	 * @memberOf _
    	 * @since 2.4.0
    	 * @category Util
    	 * @param {Array|string} path The path of the property to get.
    	 * @returns {Function} Returns the new accessor function.
    	 * @example
    	 *
    	 * var objects = [
    	 *   { 'a': { 'b': 2 } },
    	 *   { 'a': { 'b': 1 } }
    	 * ];
    	 *
    	 * _.map(objects, _.property('a.b'));
    	 * // => [2, 1]
    	 *
    	 * _.map(_.sortBy(objects, _.property(['a', 'b'])), 'a.b');
    	 * // => [1, 2]
    	 */
    	function property(path) {
    	  return isKey(path) ? baseProperty(toKey(path)) : basePropertyDeep(path);
    	}

    	property_1 = property;
    	return property_1;
    }

    var _baseIteratee;
    var hasRequired_baseIteratee;

    function require_baseIteratee () {
    	if (hasRequired_baseIteratee) return _baseIteratee;
    	hasRequired_baseIteratee = 1;
    	var baseMatches = require_baseMatches(),
    	    baseMatchesProperty = require_baseMatchesProperty(),
    	    identity = requireIdentity(),
    	    isArray = requireIsArray(),
    	    property = requireProperty();

    	/**
    	 * The base implementation of `_.iteratee`.
    	 *
    	 * @private
    	 * @param {*} [value=_.identity] The value to convert to an iteratee.
    	 * @returns {Function} Returns the iteratee.
    	 */
    	function baseIteratee(value) {
    	  // Don't store the `typeof` result in a variable to avoid a JIT bug in Safari 9.
    	  // See https://bugs.webkit.org/show_bug.cgi?id=156034 for more details.
    	  if (typeof value == 'function') {
    	    return value;
    	  }
    	  if (value == null) {
    	    return identity;
    	  }
    	  if (typeof value == 'object') {
    	    return isArray(value)
    	      ? baseMatchesProperty(value[0], value[1])
    	      : baseMatches(value);
    	  }
    	  return property(value);
    	}

    	_baseIteratee = baseIteratee;
    	return _baseIteratee;
    }

    var filter_1;
    var hasRequiredFilter;

    function requireFilter () {
    	if (hasRequiredFilter) return filter_1;
    	hasRequiredFilter = 1;
    	var arrayFilter = require_arrayFilter(),
    	    baseFilter = require_baseFilter(),
    	    baseIteratee = require_baseIteratee(),
    	    isArray = requireIsArray();

    	/**
    	 * Iterates over elements of `collection`, returning an array of all elements
    	 * `predicate` returns truthy for. The predicate is invoked with three
    	 * arguments: (value, index|key, collection).
    	 *
    	 * **Note:** Unlike `_.remove`, this method returns a new array.
    	 *
    	 * @static
    	 * @memberOf _
    	 * @since 0.1.0
    	 * @category Collection
    	 * @param {Array|Object} collection The collection to iterate over.
    	 * @param {Function} [predicate=_.identity] The function invoked per iteration.
    	 * @returns {Array} Returns the new filtered array.
    	 * @see _.reject
    	 * @example
    	 *
    	 * var users = [
    	 *   { 'user': 'barney', 'age': 36, 'active': true },
    	 *   { 'user': 'fred',   'age': 40, 'active': false }
    	 * ];
    	 *
    	 * _.filter(users, function(o) { return !o.active; });
    	 * // => objects for ['fred']
    	 *
    	 * // The `_.matches` iteratee shorthand.
    	 * _.filter(users, { 'age': 36, 'active': true });
    	 * // => objects for ['barney']
    	 *
    	 * // The `_.matchesProperty` iteratee shorthand.
    	 * _.filter(users, ['active', false]);
    	 * // => objects for ['fred']
    	 *
    	 * // The `_.property` iteratee shorthand.
    	 * _.filter(users, 'active');
    	 * // => objects for ['barney']
    	 *
    	 * // Combining several predicates using `_.overEvery` or `_.overSome`.
    	 * _.filter(users, _.overSome([{ 'age': 36 }, ['age', 40]]));
    	 * // => objects for ['fred', 'barney']
    	 */
    	function filter(collection, predicate) {
    	  var func = isArray(collection) ? arrayFilter : baseFilter;
    	  return func(collection, baseIteratee(predicate, 3));
    	}

    	filter_1 = filter;
    	return filter_1;
    }

    /** Used for built-in method references. */

    var _baseHas;
    var hasRequired_baseHas;

    function require_baseHas () {
    	if (hasRequired_baseHas) return _baseHas;
    	hasRequired_baseHas = 1;
    	var objectProto = Object.prototype;

    	/** Used to check objects for own properties. */
    	var hasOwnProperty = objectProto.hasOwnProperty;

    	/**
    	 * The base implementation of `_.has` without support for deep paths.
    	 *
    	 * @private
    	 * @param {Object} [object] The object to query.
    	 * @param {Array|string} key The key to check.
    	 * @returns {boolean} Returns `true` if `key` exists, else `false`.
    	 */
    	function baseHas(object, key) {
    	  return object != null && hasOwnProperty.call(object, key);
    	}

    	_baseHas = baseHas;
    	return _baseHas;
    }

    var has_1;
    var hasRequiredHas;

    function requireHas () {
    	if (hasRequiredHas) return has_1;
    	hasRequiredHas = 1;
    	var baseHas = require_baseHas(),
    	    hasPath = require_hasPath();

    	/**
    	 * Checks if `path` is a direct property of `object`.
    	 *
    	 * @static
    	 * @since 0.1.0
    	 * @memberOf _
    	 * @category Object
    	 * @param {Object} object The object to query.
    	 * @param {Array|string} path The path to check.
    	 * @returns {boolean} Returns `true` if `path` exists, else `false`.
    	 * @example
    	 *
    	 * var object = { 'a': { 'b': 2 } };
    	 * var other = _.create({ 'a': _.create({ 'b': 2 }) });
    	 *
    	 * _.has(object, 'a');
    	 * // => true
    	 *
    	 * _.has(object, 'a.b');
    	 * // => true
    	 *
    	 * _.has(object, ['a', 'b']);
    	 * // => true
    	 *
    	 * _.has(other, 'a');
    	 * // => false
    	 */
    	function has(object, path) {
    	  return object != null && hasPath(object, path, baseHas);
    	}

    	has_1 = has;
    	return has_1;
    }

    var isEmpty_1;
    var hasRequiredIsEmpty;

    function requireIsEmpty () {
    	if (hasRequiredIsEmpty) return isEmpty_1;
    	hasRequiredIsEmpty = 1;
    	var baseKeys = require_baseKeys(),
    	    getTag = require_getTag(),
    	    isArguments = requireIsArguments(),
    	    isArray = requireIsArray(),
    	    isArrayLike = requireIsArrayLike(),
    	    isBuffer = requireIsBuffer(),
    	    isPrototype = require_isPrototype(),
    	    isTypedArray = requireIsTypedArray();

    	/** `Object#toString` result references. */
    	var mapTag = '[object Map]',
    	    setTag = '[object Set]';

    	/** Used for built-in method references. */
    	var objectProto = Object.prototype;

    	/** Used to check objects for own properties. */
    	var hasOwnProperty = objectProto.hasOwnProperty;

    	/**
    	 * Checks if `value` is an empty object, collection, map, or set.
    	 *
    	 * Objects are considered empty if they have no own enumerable string keyed
    	 * properties.
    	 *
    	 * Array-like values such as `arguments` objects, arrays, buffers, strings, or
    	 * jQuery-like collections are considered empty if they have a `length` of `0`.
    	 * Similarly, maps and sets are considered empty if they have a `size` of `0`.
    	 *
    	 * @static
    	 * @memberOf _
    	 * @since 0.1.0
    	 * @category Lang
    	 * @param {*} value The value to check.
    	 * @returns {boolean} Returns `true` if `value` is empty, else `false`.
    	 * @example
    	 *
    	 * _.isEmpty(null);
    	 * // => true
    	 *
    	 * _.isEmpty(true);
    	 * // => true
    	 *
    	 * _.isEmpty(1);
    	 * // => true
    	 *
    	 * _.isEmpty([1, 2, 3]);
    	 * // => false
    	 *
    	 * _.isEmpty({ 'a': 1 });
    	 * // => false
    	 */
    	function isEmpty(value) {
    	  if (value == null) {
    	    return true;
    	  }
    	  if (isArrayLike(value) &&
    	      (isArray(value) || typeof value == 'string' || typeof value.splice == 'function' ||
    	        isBuffer(value) || isTypedArray(value) || isArguments(value))) {
    	    return !value.length;
    	  }
    	  var tag = getTag(value);
    	  if (tag == mapTag || tag == setTag) {
    	    return !value.size;
    	  }
    	  if (isPrototype(value)) {
    	    return !baseKeys(value).length;
    	  }
    	  for (var key in value) {
    	    if (hasOwnProperty.call(value, key)) {
    	      return false;
    	    }
    	  }
    	  return true;
    	}

    	isEmpty_1 = isEmpty;
    	return isEmpty_1;
    }

    /**
     * Checks if `value` is `undefined`.
     *
     * @static
     * @since 0.1.0
     * @memberOf _
     * @category Lang
     * @param {*} value The value to check.
     * @returns {boolean} Returns `true` if `value` is `undefined`, else `false`.
     * @example
     *
     * _.isUndefined(void 0);
     * // => true
     *
     * _.isUndefined(null);
     * // => false
     */

    var isUndefined_1;
    var hasRequiredIsUndefined;

    function requireIsUndefined () {
    	if (hasRequiredIsUndefined) return isUndefined_1;
    	hasRequiredIsUndefined = 1;
    	function isUndefined(value) {
    	  return value === undefined;
    	}

    	isUndefined_1 = isUndefined;
    	return isUndefined_1;
    }

    var _baseMap;
    var hasRequired_baseMap;

    function require_baseMap () {
    	if (hasRequired_baseMap) return _baseMap;
    	hasRequired_baseMap = 1;
    	var baseEach = require_baseEach(),
    	    isArrayLike = requireIsArrayLike();

    	/**
    	 * The base implementation of `_.map` without support for iteratee shorthands.
    	 *
    	 * @private
    	 * @param {Array|Object} collection The collection to iterate over.
    	 * @param {Function} iteratee The function invoked per iteration.
    	 * @returns {Array} Returns the new mapped array.
    	 */
    	function baseMap(collection, iteratee) {
    	  var index = -1,
    	      result = isArrayLike(collection) ? Array(collection.length) : [];

    	  baseEach(collection, function(value, key, collection) {
    	    result[++index] = iteratee(value, key, collection);
    	  });
    	  return result;
    	}

    	_baseMap = baseMap;
    	return _baseMap;
    }

    var map_1;
    var hasRequiredMap;

    function requireMap () {
    	if (hasRequiredMap) return map_1;
    	hasRequiredMap = 1;
    	var arrayMap = require_arrayMap(),
    	    baseIteratee = require_baseIteratee(),
    	    baseMap = require_baseMap(),
    	    isArray = requireIsArray();

    	/**
    	 * Creates an array of values by running each element in `collection` thru
    	 * `iteratee`. The iteratee is invoked with three arguments:
    	 * (value, index|key, collection).
    	 *
    	 * Many lodash methods are guarded to work as iteratees for methods like
    	 * `_.every`, `_.filter`, `_.map`, `_.mapValues`, `_.reject`, and `_.some`.
    	 *
    	 * The guarded methods are:
    	 * `ary`, `chunk`, `curry`, `curryRight`, `drop`, `dropRight`, `every`,
    	 * `fill`, `invert`, `parseInt`, `random`, `range`, `rangeRight`, `repeat`,
    	 * `sampleSize`, `slice`, `some`, `sortBy`, `split`, `take`, `takeRight`,
    	 * `template`, `trim`, `trimEnd`, `trimStart`, and `words`
    	 *
    	 * @static
    	 * @memberOf _
    	 * @since 0.1.0
    	 * @category Collection
    	 * @param {Array|Object} collection The collection to iterate over.
    	 * @param {Function} [iteratee=_.identity] The function invoked per iteration.
    	 * @returns {Array} Returns the new mapped array.
    	 * @example
    	 *
    	 * function square(n) {
    	 *   return n * n;
    	 * }
    	 *
    	 * _.map([4, 8], square);
    	 * // => [16, 64]
    	 *
    	 * _.map({ 'a': 4, 'b': 8 }, square);
    	 * // => [16, 64] (iteration order is not guaranteed)
    	 *
    	 * var users = [
    	 *   { 'user': 'barney' },
    	 *   { 'user': 'fred' }
    	 * ];
    	 *
    	 * // The `_.property` iteratee shorthand.
    	 * _.map(users, 'user');
    	 * // => ['barney', 'fred']
    	 */
    	function map(collection, iteratee) {
    	  var func = isArray(collection) ? arrayMap : baseMap;
    	  return func(collection, baseIteratee(iteratee, 3));
    	}

    	map_1 = map;
    	return map_1;
    }

    /**
     * A specialized version of `_.reduce` for arrays without support for
     * iteratee shorthands.
     *
     * @private
     * @param {Array} [array] The array to iterate over.
     * @param {Function} iteratee The function invoked per iteration.
     * @param {*} [accumulator] The initial value.
     * @param {boolean} [initAccum] Specify using the first element of `array` as
     *  the initial value.
     * @returns {*} Returns the accumulated value.
     */

    var _arrayReduce;
    var hasRequired_arrayReduce;

    function require_arrayReduce () {
    	if (hasRequired_arrayReduce) return _arrayReduce;
    	hasRequired_arrayReduce = 1;
    	function arrayReduce(array, iteratee, accumulator, initAccum) {
    	  var index = -1,
    	      length = array == null ? 0 : array.length;

    	  if (initAccum && length) {
    	    accumulator = array[++index];
    	  }
    	  while (++index < length) {
    	    accumulator = iteratee(accumulator, array[index], index, array);
    	  }
    	  return accumulator;
    	}

    	_arrayReduce = arrayReduce;
    	return _arrayReduce;
    }

    /**
     * The base implementation of `_.reduce` and `_.reduceRight`, without support
     * for iteratee shorthands, which iterates over `collection` using `eachFunc`.
     *
     * @private
     * @param {Array|Object} collection The collection to iterate over.
     * @param {Function} iteratee The function invoked per iteration.
     * @param {*} accumulator The initial value.
     * @param {boolean} initAccum Specify using the first or last element of
     *  `collection` as the initial value.
     * @param {Function} eachFunc The function to iterate over `collection`.
     * @returns {*} Returns the accumulated value.
     */

    var _baseReduce;
    var hasRequired_baseReduce;

    function require_baseReduce () {
    	if (hasRequired_baseReduce) return _baseReduce;
    	hasRequired_baseReduce = 1;
    	function baseReduce(collection, iteratee, accumulator, initAccum, eachFunc) {
    	  eachFunc(collection, function(value, index, collection) {
    	    accumulator = initAccum
    	      ? (initAccum = false, value)
    	      : iteratee(accumulator, value, index, collection);
    	  });
    	  return accumulator;
    	}

    	_baseReduce = baseReduce;
    	return _baseReduce;
    }

    var reduce_1;
    var hasRequiredReduce;

    function requireReduce () {
    	if (hasRequiredReduce) return reduce_1;
    	hasRequiredReduce = 1;
    	var arrayReduce = require_arrayReduce(),
    	    baseEach = require_baseEach(),
    	    baseIteratee = require_baseIteratee(),
    	    baseReduce = require_baseReduce(),
    	    isArray = requireIsArray();

    	/**
    	 * Reduces `collection` to a value which is the accumulated result of running
    	 * each element in `collection` thru `iteratee`, where each successive
    	 * invocation is supplied the return value of the previous. If `accumulator`
    	 * is not given, the first element of `collection` is used as the initial
    	 * value. The iteratee is invoked with four arguments:
    	 * (accumulator, value, index|key, collection).
    	 *
    	 * Many lodash methods are guarded to work as iteratees for methods like
    	 * `_.reduce`, `_.reduceRight`, and `_.transform`.
    	 *
    	 * The guarded methods are:
    	 * `assign`, `defaults`, `defaultsDeep`, `includes`, `merge`, `orderBy`,
    	 * and `sortBy`
    	 *
    	 * @static
    	 * @memberOf _
    	 * @since 0.1.0
    	 * @category Collection
    	 * @param {Array|Object} collection The collection to iterate over.
    	 * @param {Function} [iteratee=_.identity] The function invoked per iteration.
    	 * @param {*} [accumulator] The initial value.
    	 * @returns {*} Returns the accumulated value.
    	 * @see _.reduceRight
    	 * @example
    	 *
    	 * _.reduce([1, 2], function(sum, n) {
    	 *   return sum + n;
    	 * }, 0);
    	 * // => 3
    	 *
    	 * _.reduce({ 'a': 1, 'b': 2, 'c': 1 }, function(result, value, key) {
    	 *   (result[value] || (result[value] = [])).push(key);
    	 *   return result;
    	 * }, {});
    	 * // => { '1': ['a', 'c'], '2': ['b'] } (iteration order is not guaranteed)
    	 */
    	function reduce(collection, iteratee, accumulator) {
    	  var func = isArray(collection) ? arrayReduce : baseReduce,
    	      initAccum = arguments.length < 3;

    	  return func(collection, baseIteratee(iteratee, 4), accumulator, initAccum, baseEach);
    	}

    	reduce_1 = reduce;
    	return reduce_1;
    }

    var isString_1;
    var hasRequiredIsString;

    function requireIsString () {
    	if (hasRequiredIsString) return isString_1;
    	hasRequiredIsString = 1;
    	var baseGetTag = require_baseGetTag(),
    	    isArray = requireIsArray(),
    	    isObjectLike = requireIsObjectLike();

    	/** `Object#toString` result references. */
    	var stringTag = '[object String]';

    	/**
    	 * Checks if `value` is classified as a `String` primitive or object.
    	 *
    	 * @static
    	 * @since 0.1.0
    	 * @memberOf _
    	 * @category Lang
    	 * @param {*} value The value to check.
    	 * @returns {boolean} Returns `true` if `value` is a string, else `false`.
    	 * @example
    	 *
    	 * _.isString('abc');
    	 * // => true
    	 *
    	 * _.isString(1);
    	 * // => false
    	 */
    	function isString(value) {
    	  return typeof value == 'string' ||
    	    (!isArray(value) && isObjectLike(value) && baseGetTag(value) == stringTag);
    	}

    	isString_1 = isString;
    	return isString_1;
    }

    var _asciiSize;
    var hasRequired_asciiSize;

    function require_asciiSize () {
    	if (hasRequired_asciiSize) return _asciiSize;
    	hasRequired_asciiSize = 1;
    	var baseProperty = require_baseProperty();

    	/**
    	 * Gets the size of an ASCII `string`.
    	 *
    	 * @private
    	 * @param {string} string The string inspect.
    	 * @returns {number} Returns the string size.
    	 */
    	var asciiSize = baseProperty('length');

    	_asciiSize = asciiSize;
    	return _asciiSize;
    }

    /** Used to compose unicode character classes. */

    var _hasUnicode;
    var hasRequired_hasUnicode;

    function require_hasUnicode () {
    	if (hasRequired_hasUnicode) return _hasUnicode;
    	hasRequired_hasUnicode = 1;
    	var rsAstralRange = '\\ud800-\\udfff',
    	    rsComboMarksRange = '\\u0300-\\u036f',
    	    reComboHalfMarksRange = '\\ufe20-\\ufe2f',
    	    rsComboSymbolsRange = '\\u20d0-\\u20ff',
    	    rsComboRange = rsComboMarksRange + reComboHalfMarksRange + rsComboSymbolsRange,
    	    rsVarRange = '\\ufe0e\\ufe0f';

    	/** Used to compose unicode capture groups. */
    	var rsZWJ = '\\u200d';

    	/** Used to detect strings with [zero-width joiners or code points from the astral planes](http://eev.ee/blog/2015/09/12/dark-corners-of-unicode/). */
    	var reHasUnicode = RegExp('[' + rsZWJ + rsAstralRange  + rsComboRange + rsVarRange + ']');

    	/**
    	 * Checks if `string` contains Unicode symbols.
    	 *
    	 * @private
    	 * @param {string} string The string to inspect.
    	 * @returns {boolean} Returns `true` if a symbol is found, else `false`.
    	 */
    	function hasUnicode(string) {
    	  return reHasUnicode.test(string);
    	}

    	_hasUnicode = hasUnicode;
    	return _hasUnicode;
    }

    /** Used to compose unicode character classes. */

    var _unicodeSize;
    var hasRequired_unicodeSize;

    function require_unicodeSize () {
    	if (hasRequired_unicodeSize) return _unicodeSize;
    	hasRequired_unicodeSize = 1;
    	var rsAstralRange = '\\ud800-\\udfff',
    	    rsComboMarksRange = '\\u0300-\\u036f',
    	    reComboHalfMarksRange = '\\ufe20-\\ufe2f',
    	    rsComboSymbolsRange = '\\u20d0-\\u20ff',
    	    rsComboRange = rsComboMarksRange + reComboHalfMarksRange + rsComboSymbolsRange,
    	    rsVarRange = '\\ufe0e\\ufe0f';

    	/** Used to compose unicode capture groups. */
    	var rsAstral = '[' + rsAstralRange + ']',
    	    rsCombo = '[' + rsComboRange + ']',
    	    rsFitz = '\\ud83c[\\udffb-\\udfff]',
    	    rsModifier = '(?:' + rsCombo + '|' + rsFitz + ')',
    	    rsNonAstral = '[^' + rsAstralRange + ']',
    	    rsRegional = '(?:\\ud83c[\\udde6-\\uddff]){2}',
    	    rsSurrPair = '[\\ud800-\\udbff][\\udc00-\\udfff]',
    	    rsZWJ = '\\u200d';

    	/** Used to compose unicode regexes. */
    	var reOptMod = rsModifier + '?',
    	    rsOptVar = '[' + rsVarRange + ']?',
    	    rsOptJoin = '(?:' + rsZWJ + '(?:' + [rsNonAstral, rsRegional, rsSurrPair].join('|') + ')' + rsOptVar + reOptMod + ')*',
    	    rsSeq = rsOptVar + reOptMod + rsOptJoin,
    	    rsSymbol = '(?:' + [rsNonAstral + rsCombo + '?', rsCombo, rsRegional, rsSurrPair, rsAstral].join('|') + ')';

    	/** Used to match [string symbols](https://mathiasbynens.be/notes/javascript-unicode). */
    	var reUnicode = RegExp(rsFitz + '(?=' + rsFitz + ')|' + rsSymbol + rsSeq, 'g');

    	/**
    	 * Gets the size of a Unicode `string`.
    	 *
    	 * @private
    	 * @param {string} string The string inspect.
    	 * @returns {number} Returns the string size.
    	 */
    	function unicodeSize(string) {
    	  var result = reUnicode.lastIndex = 0;
    	  while (reUnicode.test(string)) {
    	    ++result;
    	  }
    	  return result;
    	}

    	_unicodeSize = unicodeSize;
    	return _unicodeSize;
    }

    var _stringSize;
    var hasRequired_stringSize;

    function require_stringSize () {
    	if (hasRequired_stringSize) return _stringSize;
    	hasRequired_stringSize = 1;
    	var asciiSize = require_asciiSize(),
    	    hasUnicode = require_hasUnicode(),
    	    unicodeSize = require_unicodeSize();

    	/**
    	 * Gets the number of symbols in `string`.
    	 *
    	 * @private
    	 * @param {string} string The string to inspect.
    	 * @returns {number} Returns the string size.
    	 */
    	function stringSize(string) {
    	  return hasUnicode(string)
    	    ? unicodeSize(string)
    	    : asciiSize(string);
    	}

    	_stringSize = stringSize;
    	return _stringSize;
    }

    var size_1;
    var hasRequiredSize;

    function requireSize () {
    	if (hasRequiredSize) return size_1;
    	hasRequiredSize = 1;
    	var baseKeys = require_baseKeys(),
    	    getTag = require_getTag(),
    	    isArrayLike = requireIsArrayLike(),
    	    isString = requireIsString(),
    	    stringSize = require_stringSize();

    	/** `Object#toString` result references. */
    	var mapTag = '[object Map]',
    	    setTag = '[object Set]';

    	/**
    	 * Gets the size of `collection` by returning its length for array-like
    	 * values or the number of own enumerable string keyed properties for objects.
    	 *
    	 * @static
    	 * @memberOf _
    	 * @since 0.1.0
    	 * @category Collection
    	 * @param {Array|Object|string} collection The collection to inspect.
    	 * @returns {number} Returns the collection size.
    	 * @example
    	 *
    	 * _.size([1, 2, 3]);
    	 * // => 3
    	 *
    	 * _.size({ 'a': 1, 'b': 2 });
    	 * // => 2
    	 *
    	 * _.size('pebbles');
    	 * // => 7
    	 */
    	function size(collection) {
    	  if (collection == null) {
    	    return 0;
    	  }
    	  if (isArrayLike(collection)) {
    	    return isString(collection) ? stringSize(collection) : collection.length;
    	  }
    	  var tag = getTag(collection);
    	  if (tag == mapTag || tag == setTag) {
    	    return collection.size;
    	  }
    	  return baseKeys(collection).length;
    	}

    	size_1 = size;
    	return size_1;
    }

    var transform_1;
    var hasRequiredTransform;

    function requireTransform () {
    	if (hasRequiredTransform) return transform_1;
    	hasRequiredTransform = 1;
    	var arrayEach = require_arrayEach(),
    	    baseCreate = require_baseCreate(),
    	    baseForOwn = require_baseForOwn(),
    	    baseIteratee = require_baseIteratee(),
    	    getPrototype = require_getPrototype(),
    	    isArray = requireIsArray(),
    	    isBuffer = requireIsBuffer(),
    	    isFunction = requireIsFunction(),
    	    isObject = requireIsObject(),
    	    isTypedArray = requireIsTypedArray();

    	/**
    	 * An alternative to `_.reduce`; this method transforms `object` to a new
    	 * `accumulator` object which is the result of running each of its own
    	 * enumerable string keyed properties thru `iteratee`, with each invocation
    	 * potentially mutating the `accumulator` object. If `accumulator` is not
    	 * provided, a new object with the same `[[Prototype]]` will be used. The
    	 * iteratee is invoked with four arguments: (accumulator, value, key, object).
    	 * Iteratee functions may exit iteration early by explicitly returning `false`.
    	 *
    	 * @static
    	 * @memberOf _
    	 * @since 1.3.0
    	 * @category Object
    	 * @param {Object} object The object to iterate over.
    	 * @param {Function} [iteratee=_.identity] The function invoked per iteration.
    	 * @param {*} [accumulator] The custom accumulator value.
    	 * @returns {*} Returns the accumulated value.
    	 * @example
    	 *
    	 * _.transform([2, 3, 4], function(result, n) {
    	 *   result.push(n *= n);
    	 *   return n % 2 == 0;
    	 * }, []);
    	 * // => [4, 9]
    	 *
    	 * _.transform({ 'a': 1, 'b': 2, 'c': 1 }, function(result, value, key) {
    	 *   (result[value] || (result[value] = [])).push(key);
    	 * }, {});
    	 * // => { '1': ['a', 'c'], '2': ['b'] }
    	 */
    	function transform(object, iteratee, accumulator) {
    	  var isArr = isArray(object),
    	      isArrLike = isArr || isBuffer(object) || isTypedArray(object);

    	  iteratee = baseIteratee(iteratee, 4);
    	  if (accumulator == null) {
    	    var Ctor = object && object.constructor;
    	    if (isArrLike) {
    	      accumulator = isArr ? new Ctor : [];
    	    }
    	    else if (isObject(object)) {
    	      accumulator = isFunction(Ctor) ? baseCreate(getPrototype(object)) : {};
    	    }
    	    else {
    	      accumulator = {};
    	    }
    	  }
    	  (isArrLike ? arrayEach : baseForOwn)(object, function(value, index, object) {
    	    return iteratee(accumulator, value, index, object);
    	  });
    	  return accumulator;
    	}

    	transform_1 = transform;
    	return transform_1;
    }

    var _isFlattenable;
    var hasRequired_isFlattenable;

    function require_isFlattenable () {
    	if (hasRequired_isFlattenable) return _isFlattenable;
    	hasRequired_isFlattenable = 1;
    	var Symbol = require_Symbol(),
    	    isArguments = requireIsArguments(),
    	    isArray = requireIsArray();

    	/** Built-in value references. */
    	var spreadableSymbol = Symbol ? Symbol.isConcatSpreadable : undefined;

    	/**
    	 * Checks if `value` is a flattenable `arguments` object or array.
    	 *
    	 * @private
    	 * @param {*} value The value to check.
    	 * @returns {boolean} Returns `true` if `value` is flattenable, else `false`.
    	 */
    	function isFlattenable(value) {
    	  return isArray(value) || isArguments(value) ||
    	    !!(spreadableSymbol && value && value[spreadableSymbol]);
    	}

    	_isFlattenable = isFlattenable;
    	return _isFlattenable;
    }

    var _baseFlatten;
    var hasRequired_baseFlatten;

    function require_baseFlatten () {
    	if (hasRequired_baseFlatten) return _baseFlatten;
    	hasRequired_baseFlatten = 1;
    	var arrayPush = require_arrayPush(),
    	    isFlattenable = require_isFlattenable();

    	/**
    	 * The base implementation of `_.flatten` with support for restricting flattening.
    	 *
    	 * @private
    	 * @param {Array} array The array to flatten.
    	 * @param {number} depth The maximum recursion depth.
    	 * @param {boolean} [predicate=isFlattenable] The function invoked per iteration.
    	 * @param {boolean} [isStrict] Restrict to values that pass `predicate` checks.
    	 * @param {Array} [result=[]] The initial result value.
    	 * @returns {Array} Returns the new flattened array.
    	 */
    	function baseFlatten(array, depth, predicate, isStrict, result) {
    	  var index = -1,
    	      length = array.length;

    	  predicate || (predicate = isFlattenable);
    	  result || (result = []);

    	  while (++index < length) {
    	    var value = array[index];
    	    if (depth > 0 && predicate(value)) {
    	      if (depth > 1) {
    	        // Recursively flatten arrays (susceptible to call stack limits).
    	        baseFlatten(value, depth - 1, predicate, isStrict, result);
    	      } else {
    	        arrayPush(result, value);
    	      }
    	    } else if (!isStrict) {
    	      result[result.length] = value;
    	    }
    	  }
    	  return result;
    	}

    	_baseFlatten = baseFlatten;
    	return _baseFlatten;
    }

    /**
     * A faster alternative to `Function#apply`, this function invokes `func`
     * with the `this` binding of `thisArg` and the arguments of `args`.
     *
     * @private
     * @param {Function} func The function to invoke.
     * @param {*} thisArg The `this` binding of `func`.
     * @param {Array} args The arguments to invoke `func` with.
     * @returns {*} Returns the result of `func`.
     */

    var _apply;
    var hasRequired_apply;

    function require_apply () {
    	if (hasRequired_apply) return _apply;
    	hasRequired_apply = 1;
    	function apply(func, thisArg, args) {
    	  switch (args.length) {
    	    case 0: return func.call(thisArg);
    	    case 1: return func.call(thisArg, args[0]);
    	    case 2: return func.call(thisArg, args[0], args[1]);
    	    case 3: return func.call(thisArg, args[0], args[1], args[2]);
    	  }
    	  return func.apply(thisArg, args);
    	}

    	_apply = apply;
    	return _apply;
    }

    var _overRest;
    var hasRequired_overRest;

    function require_overRest () {
    	if (hasRequired_overRest) return _overRest;
    	hasRequired_overRest = 1;
    	var apply = require_apply();

    	/* Built-in method references for those with the same name as other `lodash` methods. */
    	var nativeMax = Math.max;

    	/**
    	 * A specialized version of `baseRest` which transforms the rest array.
    	 *
    	 * @private
    	 * @param {Function} func The function to apply a rest parameter to.
    	 * @param {number} [start=func.length-1] The start position of the rest parameter.
    	 * @param {Function} transform The rest array transform.
    	 * @returns {Function} Returns the new function.
    	 */
    	function overRest(func, start, transform) {
    	  start = nativeMax(start === undefined ? (func.length - 1) : start, 0);
    	  return function() {
    	    var args = arguments,
    	        index = -1,
    	        length = nativeMax(args.length - start, 0),
    	        array = Array(length);

    	    while (++index < length) {
    	      array[index] = args[start + index];
    	    }
    	    index = -1;
    	    var otherArgs = Array(start + 1);
    	    while (++index < start) {
    	      otherArgs[index] = args[index];
    	    }
    	    otherArgs[start] = transform(array);
    	    return apply(func, this, otherArgs);
    	  };
    	}

    	_overRest = overRest;
    	return _overRest;
    }

    var _baseSetToString;
    var hasRequired_baseSetToString;

    function require_baseSetToString () {
    	if (hasRequired_baseSetToString) return _baseSetToString;
    	hasRequired_baseSetToString = 1;
    	var constant = requireConstant(),
    	    defineProperty = require_defineProperty(),
    	    identity = requireIdentity();

    	/**
    	 * The base implementation of `setToString` without support for hot loop shorting.
    	 *
    	 * @private
    	 * @param {Function} func The function to modify.
    	 * @param {Function} string The `toString` result.
    	 * @returns {Function} Returns `func`.
    	 */
    	var baseSetToString = !defineProperty ? identity : function(func, string) {
    	  return defineProperty(func, 'toString', {
    	    'configurable': true,
    	    'enumerable': false,
    	    'value': constant(string),
    	    'writable': true
    	  });
    	};

    	_baseSetToString = baseSetToString;
    	return _baseSetToString;
    }

    /** Used to detect hot functions by number of calls within a span of milliseconds. */

    var _shortOut;
    var hasRequired_shortOut;

    function require_shortOut () {
    	if (hasRequired_shortOut) return _shortOut;
    	hasRequired_shortOut = 1;
    	var HOT_COUNT = 800,
    	    HOT_SPAN = 16;

    	/* Built-in method references for those with the same name as other `lodash` methods. */
    	var nativeNow = Date.now;

    	/**
    	 * Creates a function that'll short out and invoke `identity` instead
    	 * of `func` when it's called `HOT_COUNT` or more times in `HOT_SPAN`
    	 * milliseconds.
    	 *
    	 * @private
    	 * @param {Function} func The function to restrict.
    	 * @returns {Function} Returns the new shortable function.
    	 */
    	function shortOut(func) {
    	  var count = 0,
    	      lastCalled = 0;

    	  return function() {
    	    var stamp = nativeNow(),
    	        remaining = HOT_SPAN - (stamp - lastCalled);

    	    lastCalled = stamp;
    	    if (remaining > 0) {
    	      if (++count >= HOT_COUNT) {
    	        return arguments[0];
    	      }
    	    } else {
    	      count = 0;
    	    }
    	    return func.apply(undefined, arguments);
    	  };
    	}

    	_shortOut = shortOut;
    	return _shortOut;
    }

    var _setToString;
    var hasRequired_setToString;

    function require_setToString () {
    	if (hasRequired_setToString) return _setToString;
    	hasRequired_setToString = 1;
    	var baseSetToString = require_baseSetToString(),
    	    shortOut = require_shortOut();

    	/**
    	 * Sets the `toString` method of `func` to return `string`.
    	 *
    	 * @private
    	 * @param {Function} func The function to modify.
    	 * @param {Function} string The `toString` result.
    	 * @returns {Function} Returns `func`.
    	 */
    	var setToString = shortOut(baseSetToString);

    	_setToString = setToString;
    	return _setToString;
    }

    var _baseRest;
    var hasRequired_baseRest;

    function require_baseRest () {
    	if (hasRequired_baseRest) return _baseRest;
    	hasRequired_baseRest = 1;
    	var identity = requireIdentity(),
    	    overRest = require_overRest(),
    	    setToString = require_setToString();

    	/**
    	 * The base implementation of `_.rest` which doesn't validate or coerce arguments.
    	 *
    	 * @private
    	 * @param {Function} func The function to apply a rest parameter to.
    	 * @param {number} [start=func.length-1] The start position of the rest parameter.
    	 * @returns {Function} Returns the new function.
    	 */
    	function baseRest(func, start) {
    	  return setToString(overRest(func, start, identity), func + '');
    	}

    	_baseRest = baseRest;
    	return _baseRest;
    }

    /**
     * The base implementation of `_.findIndex` and `_.findLastIndex` without
     * support for iteratee shorthands.
     *
     * @private
     * @param {Array} array The array to inspect.
     * @param {Function} predicate The function invoked per iteration.
     * @param {number} fromIndex The index to search from.
     * @param {boolean} [fromRight] Specify iterating from right to left.
     * @returns {number} Returns the index of the matched value, else `-1`.
     */

    var _baseFindIndex;
    var hasRequired_baseFindIndex;

    function require_baseFindIndex () {
    	if (hasRequired_baseFindIndex) return _baseFindIndex;
    	hasRequired_baseFindIndex = 1;
    	function baseFindIndex(array, predicate, fromIndex, fromRight) {
    	  var length = array.length,
    	      index = fromIndex + (fromRight ? 1 : -1);

    	  while ((fromRight ? index-- : ++index < length)) {
    	    if (predicate(array[index], index, array)) {
    	      return index;
    	    }
    	  }
    	  return -1;
    	}

    	_baseFindIndex = baseFindIndex;
    	return _baseFindIndex;
    }

    /**
     * The base implementation of `_.isNaN` without support for number objects.
     *
     * @private
     * @param {*} value The value to check.
     * @returns {boolean} Returns `true` if `value` is `NaN`, else `false`.
     */

    var _baseIsNaN;
    var hasRequired_baseIsNaN;

    function require_baseIsNaN () {
    	if (hasRequired_baseIsNaN) return _baseIsNaN;
    	hasRequired_baseIsNaN = 1;
    	function baseIsNaN(value) {
    	  return value !== value;
    	}

    	_baseIsNaN = baseIsNaN;
    	return _baseIsNaN;
    }

    /**
     * A specialized version of `_.indexOf` which performs strict equality
     * comparisons of values, i.e. `===`.
     *
     * @private
     * @param {Array} array The array to inspect.
     * @param {*} value The value to search for.
     * @param {number} fromIndex The index to search from.
     * @returns {number} Returns the index of the matched value, else `-1`.
     */

    var _strictIndexOf;
    var hasRequired_strictIndexOf;

    function require_strictIndexOf () {
    	if (hasRequired_strictIndexOf) return _strictIndexOf;
    	hasRequired_strictIndexOf = 1;
    	function strictIndexOf(array, value, fromIndex) {
    	  var index = fromIndex - 1,
    	      length = array.length;

    	  while (++index < length) {
    	    if (array[index] === value) {
    	      return index;
    	    }
    	  }
    	  return -1;
    	}

    	_strictIndexOf = strictIndexOf;
    	return _strictIndexOf;
    }

    var _baseIndexOf;
    var hasRequired_baseIndexOf;

    function require_baseIndexOf () {
    	if (hasRequired_baseIndexOf) return _baseIndexOf;
    	hasRequired_baseIndexOf = 1;
    	var baseFindIndex = require_baseFindIndex(),
    	    baseIsNaN = require_baseIsNaN(),
    	    strictIndexOf = require_strictIndexOf();

    	/**
    	 * The base implementation of `_.indexOf` without `fromIndex` bounds checks.
    	 *
    	 * @private
    	 * @param {Array} array The array to inspect.
    	 * @param {*} value The value to search for.
    	 * @param {number} fromIndex The index to search from.
    	 * @returns {number} Returns the index of the matched value, else `-1`.
    	 */
    	function baseIndexOf(array, value, fromIndex) {
    	  return value === value
    	    ? strictIndexOf(array, value, fromIndex)
    	    : baseFindIndex(array, baseIsNaN, fromIndex);
    	}

    	_baseIndexOf = baseIndexOf;
    	return _baseIndexOf;
    }

    var _arrayIncludes;
    var hasRequired_arrayIncludes;

    function require_arrayIncludes () {
    	if (hasRequired_arrayIncludes) return _arrayIncludes;
    	hasRequired_arrayIncludes = 1;
    	var baseIndexOf = require_baseIndexOf();

    	/**
    	 * A specialized version of `_.includes` for arrays without support for
    	 * specifying an index to search from.
    	 *
    	 * @private
    	 * @param {Array} [array] The array to inspect.
    	 * @param {*} target The value to search for.
    	 * @returns {boolean} Returns `true` if `target` is found, else `false`.
    	 */
    	function arrayIncludes(array, value) {
    	  var length = array == null ? 0 : array.length;
    	  return !!length && baseIndexOf(array, value, 0) > -1;
    	}

    	_arrayIncludes = arrayIncludes;
    	return _arrayIncludes;
    }

    /**
     * This function is like `arrayIncludes` except that it accepts a comparator.
     *
     * @private
     * @param {Array} [array] The array to inspect.
     * @param {*} target The value to search for.
     * @param {Function} comparator The comparator invoked per element.
     * @returns {boolean} Returns `true` if `target` is found, else `false`.
     */

    var _arrayIncludesWith;
    var hasRequired_arrayIncludesWith;

    function require_arrayIncludesWith () {
    	if (hasRequired_arrayIncludesWith) return _arrayIncludesWith;
    	hasRequired_arrayIncludesWith = 1;
    	function arrayIncludesWith(array, value, comparator) {
    	  var index = -1,
    	      length = array == null ? 0 : array.length;

    	  while (++index < length) {
    	    if (comparator(value, array[index])) {
    	      return true;
    	    }
    	  }
    	  return false;
    	}

    	_arrayIncludesWith = arrayIncludesWith;
    	return _arrayIncludesWith;
    }

    /**
     * This method returns `undefined`.
     *
     * @static
     * @memberOf _
     * @since 2.3.0
     * @category Util
     * @example
     *
     * _.times(2, _.noop);
     * // => [undefined, undefined]
     */

    var noop_1;
    var hasRequiredNoop;

    function requireNoop () {
    	if (hasRequiredNoop) return noop_1;
    	hasRequiredNoop = 1;
    	function noop() {
    	  // No operation performed.
    	}

    	noop_1 = noop;
    	return noop_1;
    }

    var _createSet;
    var hasRequired_createSet;

    function require_createSet () {
    	if (hasRequired_createSet) return _createSet;
    	hasRequired_createSet = 1;
    	var Set = require_Set(),
    	    noop = requireNoop(),
    	    setToArray = require_setToArray();

    	/** Used as references for various `Number` constants. */
    	var INFINITY = 1 / 0;

    	/**
    	 * Creates a set object of `values`.
    	 *
    	 * @private
    	 * @param {Array} values The values to add to the set.
    	 * @returns {Object} Returns the new set.
    	 */
    	var createSet = !(Set && (1 / setToArray(new Set([,-0]))[1]) == INFINITY) ? noop : function(values) {
    	  return new Set(values);
    	};

    	_createSet = createSet;
    	return _createSet;
    }

    var _baseUniq;
    var hasRequired_baseUniq;

    function require_baseUniq () {
    	if (hasRequired_baseUniq) return _baseUniq;
    	hasRequired_baseUniq = 1;
    	var SetCache = require_SetCache(),
    	    arrayIncludes = require_arrayIncludes(),
    	    arrayIncludesWith = require_arrayIncludesWith(),
    	    cacheHas = require_cacheHas(),
    	    createSet = require_createSet(),
    	    setToArray = require_setToArray();

    	/** Used as the size to enable large array optimizations. */
    	var LARGE_ARRAY_SIZE = 200;

    	/**
    	 * The base implementation of `_.uniqBy` without support for iteratee shorthands.
    	 *
    	 * @private
    	 * @param {Array} array The array to inspect.
    	 * @param {Function} [iteratee] The iteratee invoked per element.
    	 * @param {Function} [comparator] The comparator invoked per element.
    	 * @returns {Array} Returns the new duplicate free array.
    	 */
    	function baseUniq(array, iteratee, comparator) {
    	  var index = -1,
    	      includes = arrayIncludes,
    	      length = array.length,
    	      isCommon = true,
    	      result = [],
    	      seen = result;

    	  if (comparator) {
    	    isCommon = false;
    	    includes = arrayIncludesWith;
    	  }
    	  else if (length >= LARGE_ARRAY_SIZE) {
    	    var set = iteratee ? null : createSet(array);
    	    if (set) {
    	      return setToArray(set);
    	    }
    	    isCommon = false;
    	    includes = cacheHas;
    	    seen = new SetCache;
    	  }
    	  else {
    	    seen = iteratee ? [] : result;
    	  }
    	  outer:
    	  while (++index < length) {
    	    var value = array[index],
    	        computed = iteratee ? iteratee(value) : value;

    	    value = (comparator || value !== 0) ? value : 0;
    	    if (isCommon && computed === computed) {
    	      var seenIndex = seen.length;
    	      while (seenIndex--) {
    	        if (seen[seenIndex] === computed) {
    	          continue outer;
    	        }
    	      }
    	      if (iteratee) {
    	        seen.push(computed);
    	      }
    	      result.push(value);
    	    }
    	    else if (!includes(seen, computed, comparator)) {
    	      if (seen !== result) {
    	        seen.push(computed);
    	      }
    	      result.push(value);
    	    }
    	  }
    	  return result;
    	}

    	_baseUniq = baseUniq;
    	return _baseUniq;
    }

    var isArrayLikeObject_1;
    var hasRequiredIsArrayLikeObject;

    function requireIsArrayLikeObject () {
    	if (hasRequiredIsArrayLikeObject) return isArrayLikeObject_1;
    	hasRequiredIsArrayLikeObject = 1;
    	var isArrayLike = requireIsArrayLike(),
    	    isObjectLike = requireIsObjectLike();

    	/**
    	 * This method is like `_.isArrayLike` except that it also checks if `value`
    	 * is an object.
    	 *
    	 * @static
    	 * @memberOf _
    	 * @since 4.0.0
    	 * @category Lang
    	 * @param {*} value The value to check.
    	 * @returns {boolean} Returns `true` if `value` is an array-like object,
    	 *  else `false`.
    	 * @example
    	 *
    	 * _.isArrayLikeObject([1, 2, 3]);
    	 * // => true
    	 *
    	 * _.isArrayLikeObject(document.body.children);
    	 * // => true
    	 *
    	 * _.isArrayLikeObject('abc');
    	 * // => false
    	 *
    	 * _.isArrayLikeObject(_.noop);
    	 * // => false
    	 */
    	function isArrayLikeObject(value) {
    	  return isObjectLike(value) && isArrayLike(value);
    	}

    	isArrayLikeObject_1 = isArrayLikeObject;
    	return isArrayLikeObject_1;
    }

    var union_1;
    var hasRequiredUnion;

    function requireUnion () {
    	if (hasRequiredUnion) return union_1;
    	hasRequiredUnion = 1;
    	var baseFlatten = require_baseFlatten(),
    	    baseRest = require_baseRest(),
    	    baseUniq = require_baseUniq(),
    	    isArrayLikeObject = requireIsArrayLikeObject();

    	/**
    	 * Creates an array of unique values, in order, from all given arrays using
    	 * [`SameValueZero`](http://ecma-international.org/ecma-262/7.0/#sec-samevaluezero)
    	 * for equality comparisons.
    	 *
    	 * @static
    	 * @memberOf _
    	 * @since 0.1.0
    	 * @category Array
    	 * @param {...Array} [arrays] The arrays to inspect.
    	 * @returns {Array} Returns the new array of combined values.
    	 * @example
    	 *
    	 * _.union([2], [1, 2]);
    	 * // => [2, 1]
    	 */
    	var union = baseRest(function(arrays) {
    	  return baseUniq(baseFlatten(arrays, 1, isArrayLikeObject, true));
    	});

    	union_1 = union;
    	return union_1;
    }

    var _baseValues;
    var hasRequired_baseValues;

    function require_baseValues () {
    	if (hasRequired_baseValues) return _baseValues;
    	hasRequired_baseValues = 1;
    	var arrayMap = require_arrayMap();

    	/**
    	 * The base implementation of `_.values` and `_.valuesIn` which creates an
    	 * array of `object` property values corresponding to the property names
    	 * of `props`.
    	 *
    	 * @private
    	 * @param {Object} object The object to query.
    	 * @param {Array} props The property names to get values for.
    	 * @returns {Object} Returns the array of property values.
    	 */
    	function baseValues(object, props) {
    	  return arrayMap(props, function(key) {
    	    return object[key];
    	  });
    	}

    	_baseValues = baseValues;
    	return _baseValues;
    }

    var values_1;
    var hasRequiredValues;

    function requireValues () {
    	if (hasRequiredValues) return values_1;
    	hasRequiredValues = 1;
    	var baseValues = require_baseValues(),
    	    keys = requireKeys();

    	/**
    	 * Creates an array of the own enumerable string keyed property values of `object`.
    	 *
    	 * **Note:** Non-object values are coerced to objects.
    	 *
    	 * @static
    	 * @since 0.1.0
    	 * @memberOf _
    	 * @category Object
    	 * @param {Object} object The object to query.
    	 * @returns {Array} Returns the array of property values.
    	 * @example
    	 *
    	 * function Foo() {
    	 *   this.a = 1;
    	 *   this.b = 2;
    	 * }
    	 *
    	 * Foo.prototype.c = 3;
    	 *
    	 * _.values(new Foo);
    	 * // => [1, 2] (iteration order is not guaranteed)
    	 *
    	 * _.values('hi');
    	 * // => ['h', 'i']
    	 */
    	function values(object) {
    	  return object == null ? [] : baseValues(object, keys(object));
    	}

    	values_1 = values;
    	return values_1;
    }

    /* global window */

    var lodash$1;

    if (typeof commonjsRequire === "function") {
      try {
        lodash$1 = {
          clone: requireClone(),
          constant: requireConstant(),
          each: requireEach(),
          filter: requireFilter(),
          has:  requireHas(),
          isArray: requireIsArray(),
          isEmpty: requireIsEmpty(),
          isFunction: requireIsFunction(),
          isUndefined: requireIsUndefined(),
          keys: requireKeys(),
          map: requireMap(),
          reduce: requireReduce(),
          size: requireSize(),
          transform: requireTransform(),
          union: requireUnion(),
          values: requireValues()
        };
      } catch (e) {
        // continue regardless of error
      }
    }

    if (!lodash$1) {
      lodash$1 = window._;
    }

    var lodash_1$1 = lodash$1;

    var _$z = lodash_1$1;

    var graph = Graph$b;

    var DEFAULT_EDGE_NAME = "\x00";
    var GRAPH_NODE = "\x00";
    var EDGE_KEY_DELIM = "\x01";

    // Implementation notes:
    //
    //  * Node id query functions should return string ids for the nodes
    //  * Edge id query functions should return an "edgeObj", edge object, that is
    //    composed of enough information to uniquely identify an edge: {v, w, name}.
    //  * Internally we use an "edgeId", a stringified form of the edgeObj, to
    //    reference edges. This is because we need a performant way to look these
    //    edges up and, object properties, which have string keys, are the closest
    //    we're going to get to a performant hashtable in JavaScript.

    function Graph$b(opts) {
      this._isDirected = _$z.has(opts, "directed") ? opts.directed : true;
      this._isMultigraph = _$z.has(opts, "multigraph") ? opts.multigraph : false;
      this._isCompound = _$z.has(opts, "compound") ? opts.compound : false;

      // Label for the graph itself
      this._label = undefined;

      // Defaults to be set when creating a new node
      this._defaultNodeLabelFn = _$z.constant(undefined);

      // Defaults to be set when creating a new edge
      this._defaultEdgeLabelFn = _$z.constant(undefined);

      // v -> label
      this._nodes = {};

      if (this._isCompound) {
        // v -> parent
        this._parent = {};

        // v -> children
        this._children = {};
        this._children[GRAPH_NODE] = {};
      }

      // v -> edgeObj
      this._in = {};

      // u -> v -> Number
      this._preds = {};

      // v -> edgeObj
      this._out = {};

      // v -> w -> Number
      this._sucs = {};

      // e -> edgeObj
      this._edgeObjs = {};

      // e -> label
      this._edgeLabels = {};
    }

    /* Number of nodes in the graph. Should only be changed by the implementation. */
    Graph$b.prototype._nodeCount = 0;

    /* Number of edges in the graph. Should only be changed by the implementation. */
    Graph$b.prototype._edgeCount = 0;


    /* === Graph functions ========= */

    Graph$b.prototype.isDirected = function() {
      return this._isDirected;
    };

    Graph$b.prototype.isMultigraph = function() {
      return this._isMultigraph;
    };

    Graph$b.prototype.isCompound = function() {
      return this._isCompound;
    };

    Graph$b.prototype.setGraph = function(label) {
      this._label = label;
      return this;
    };

    Graph$b.prototype.graph = function() {
      return this._label;
    };


    /* === Node functions ========== */

    Graph$b.prototype.setDefaultNodeLabel = function(newDefault) {
      if (!_$z.isFunction(newDefault)) {
        newDefault = _$z.constant(newDefault);
      }
      this._defaultNodeLabelFn = newDefault;
      return this;
    };

    Graph$b.prototype.nodeCount = function() {
      return this._nodeCount;
    };

    Graph$b.prototype.nodes = function() {
      return _$z.keys(this._nodes);
    };

    Graph$b.prototype.sources = function() {
      var self = this;
      return _$z.filter(this.nodes(), function(v) {
        return _$z.isEmpty(self._in[v]);
      });
    };

    Graph$b.prototype.sinks = function() {
      var self = this;
      return _$z.filter(this.nodes(), function(v) {
        return _$z.isEmpty(self._out[v]);
      });
    };

    Graph$b.prototype.setNodes = function(vs, value) {
      var args = arguments;
      var self = this;
      _$z.each(vs, function(v) {
        if (args.length > 1) {
          self.setNode(v, value);
        } else {
          self.setNode(v);
        }
      });
      return this;
    };

    Graph$b.prototype.setNode = function(v, value) {
      if (_$z.has(this._nodes, v)) {
        if (arguments.length > 1) {
          this._nodes[v] = value;
        }
        return this;
      }

      this._nodes[v] = arguments.length > 1 ? value : this._defaultNodeLabelFn(v);
      if (this._isCompound) {
        this._parent[v] = GRAPH_NODE;
        this._children[v] = {};
        this._children[GRAPH_NODE][v] = true;
      }
      this._in[v] = {};
      this._preds[v] = {};
      this._out[v] = {};
      this._sucs[v] = {};
      ++this._nodeCount;
      return this;
    };

    Graph$b.prototype.node = function(v) {
      return this._nodes[v];
    };

    Graph$b.prototype.hasNode = function(v) {
      return _$z.has(this._nodes, v);
    };

    Graph$b.prototype.removeNode =  function(v) {
      var self = this;
      if (_$z.has(this._nodes, v)) {
        var removeEdge = function(e) { self.removeEdge(self._edgeObjs[e]); };
        delete this._nodes[v];
        if (this._isCompound) {
          this._removeFromParentsChildList(v);
          delete this._parent[v];
          _$z.each(this.children(v), function(child) {
            self.setParent(child);
          });
          delete this._children[v];
        }
        _$z.each(_$z.keys(this._in[v]), removeEdge);
        delete this._in[v];
        delete this._preds[v];
        _$z.each(_$z.keys(this._out[v]), removeEdge);
        delete this._out[v];
        delete this._sucs[v];
        --this._nodeCount;
      }
      return this;
    };

    Graph$b.prototype.setParent = function(v, parent) {
      if (!this._isCompound) {
        throw new Error("Cannot set parent in a non-compound graph");
      }

      if (_$z.isUndefined(parent)) {
        parent = GRAPH_NODE;
      } else {
        // Coerce parent to string
        parent += "";
        for (var ancestor = parent;
          !_$z.isUndefined(ancestor);
          ancestor = this.parent(ancestor)) {
          if (ancestor === v) {
            throw new Error("Setting " + parent+ " as parent of " + v +
                            " would create a cycle");
          }
        }

        this.setNode(parent);
      }

      this.setNode(v);
      this._removeFromParentsChildList(v);
      this._parent[v] = parent;
      this._children[parent][v] = true;
      return this;
    };

    Graph$b.prototype._removeFromParentsChildList = function(v) {
      delete this._children[this._parent[v]][v];
    };

    Graph$b.prototype.parent = function(v) {
      if (this._isCompound) {
        var parent = this._parent[v];
        if (parent !== GRAPH_NODE) {
          return parent;
        }
      }
    };

    Graph$b.prototype.children = function(v) {
      if (_$z.isUndefined(v)) {
        v = GRAPH_NODE;
      }

      if (this._isCompound) {
        var children = this._children[v];
        if (children) {
          return _$z.keys(children);
        }
      } else if (v === GRAPH_NODE) {
        return this.nodes();
      } else if (this.hasNode(v)) {
        return [];
      }
    };

    Graph$b.prototype.predecessors = function(v) {
      var predsV = this._preds[v];
      if (predsV) {
        return _$z.keys(predsV);
      }
    };

    Graph$b.prototype.successors = function(v) {
      var sucsV = this._sucs[v];
      if (sucsV) {
        return _$z.keys(sucsV);
      }
    };

    Graph$b.prototype.neighbors = function(v) {
      var preds = this.predecessors(v);
      if (preds) {
        return _$z.union(preds, this.successors(v));
      }
    };

    Graph$b.prototype.isLeaf = function (v) {
      var neighbors;
      if (this.isDirected()) {
        neighbors = this.successors(v);
      } else {
        neighbors = this.neighbors(v);
      }
      return neighbors.length === 0;
    };

    Graph$b.prototype.filterNodes = function(filter) {
      var copy = new this.constructor({
        directed: this._isDirected,
        multigraph: this._isMultigraph,
        compound: this._isCompound
      });

      copy.setGraph(this.graph());

      var self = this;
      _$z.each(this._nodes, function(value, v) {
        if (filter(v)) {
          copy.setNode(v, value);
        }
      });

      _$z.each(this._edgeObjs, function(e) {
        if (copy.hasNode(e.v) && copy.hasNode(e.w)) {
          copy.setEdge(e, self.edge(e));
        }
      });

      var parents = {};
      function findParent(v) {
        var parent = self.parent(v);
        if (parent === undefined || copy.hasNode(parent)) {
          parents[v] = parent;
          return parent;
        } else if (parent in parents) {
          return parents[parent];
        } else {
          return findParent(parent);
        }
      }

      if (this._isCompound) {
        _$z.each(copy.nodes(), function(v) {
          copy.setParent(v, findParent(v));
        });
      }

      return copy;
    };

    /* === Edge functions ========== */

    Graph$b.prototype.setDefaultEdgeLabel = function(newDefault) {
      if (!_$z.isFunction(newDefault)) {
        newDefault = _$z.constant(newDefault);
      }
      this._defaultEdgeLabelFn = newDefault;
      return this;
    };

    Graph$b.prototype.edgeCount = function() {
      return this._edgeCount;
    };

    Graph$b.prototype.edges = function() {
      return _$z.values(this._edgeObjs);
    };

    Graph$b.prototype.setPath = function(vs, value) {
      var self = this;
      var args = arguments;
      _$z.reduce(vs, function(v, w) {
        if (args.length > 1) {
          self.setEdge(v, w, value);
        } else {
          self.setEdge(v, w);
        }
        return w;
      });
      return this;
    };

    /*
     * setEdge(v, w, [value, [name]])
     * setEdge({ v, w, [name] }, [value])
     */
    Graph$b.prototype.setEdge = function() {
      var v, w, name, value;
      var valueSpecified = false;
      var arg0 = arguments[0];

      if (typeof arg0 === "object" && arg0 !== null && "v" in arg0) {
        v = arg0.v;
        w = arg0.w;
        name = arg0.name;
        if (arguments.length === 2) {
          value = arguments[1];
          valueSpecified = true;
        }
      } else {
        v = arg0;
        w = arguments[1];
        name = arguments[3];
        if (arguments.length > 2) {
          value = arguments[2];
          valueSpecified = true;
        }
      }

      v = "" + v;
      w = "" + w;
      if (!_$z.isUndefined(name)) {
        name = "" + name;
      }

      var e = edgeArgsToId(this._isDirected, v, w, name);
      if (_$z.has(this._edgeLabels, e)) {
        if (valueSpecified) {
          this._edgeLabels[e] = value;
        }
        return this;
      }

      if (!_$z.isUndefined(name) && !this._isMultigraph) {
        throw new Error("Cannot set a named edge when isMultigraph = false");
      }

      // It didn't exist, so we need to create it.
      // First ensure the nodes exist.
      this.setNode(v);
      this.setNode(w);

      this._edgeLabels[e] = valueSpecified ? value : this._defaultEdgeLabelFn(v, w, name);

      var edgeObj = edgeArgsToObj(this._isDirected, v, w, name);
      // Ensure we add undirected edges in a consistent way.
      v = edgeObj.v;
      w = edgeObj.w;

      Object.freeze(edgeObj);
      this._edgeObjs[e] = edgeObj;
      incrementOrInitEntry(this._preds[w], v);
      incrementOrInitEntry(this._sucs[v], w);
      this._in[w][e] = edgeObj;
      this._out[v][e] = edgeObj;
      this._edgeCount++;
      return this;
    };

    Graph$b.prototype.edge = function(v, w, name) {
      var e = (arguments.length === 1
        ? edgeObjToId(this._isDirected, arguments[0])
        : edgeArgsToId(this._isDirected, v, w, name));
      return this._edgeLabels[e];
    };

    Graph$b.prototype.hasEdge = function(v, w, name) {
      var e = (arguments.length === 1
        ? edgeObjToId(this._isDirected, arguments[0])
        : edgeArgsToId(this._isDirected, v, w, name));
      return _$z.has(this._edgeLabels, e);
    };

    Graph$b.prototype.removeEdge = function(v, w, name) {
      var e = (arguments.length === 1
        ? edgeObjToId(this._isDirected, arguments[0])
        : edgeArgsToId(this._isDirected, v, w, name));
      var edge = this._edgeObjs[e];
      if (edge) {
        v = edge.v;
        w = edge.w;
        delete this._edgeLabels[e];
        delete this._edgeObjs[e];
        decrementOrRemoveEntry(this._preds[w], v);
        decrementOrRemoveEntry(this._sucs[v], w);
        delete this._in[w][e];
        delete this._out[v][e];
        this._edgeCount--;
      }
      return this;
    };

    Graph$b.prototype.inEdges = function(v, u) {
      var inV = this._in[v];
      if (inV) {
        var edges = _$z.values(inV);
        if (!u) {
          return edges;
        }
        return _$z.filter(edges, function(edge) { return edge.v === u; });
      }
    };

    Graph$b.prototype.outEdges = function(v, w) {
      var outV = this._out[v];
      if (outV) {
        var edges = _$z.values(outV);
        if (!w) {
          return edges;
        }
        return _$z.filter(edges, function(edge) { return edge.w === w; });
      }
    };

    Graph$b.prototype.nodeEdges = function(v, w) {
      var inEdges = this.inEdges(v, w);
      if (inEdges) {
        return inEdges.concat(this.outEdges(v, w));
      }
    };

    function incrementOrInitEntry(map, k) {
      if (map[k]) {
        map[k]++;
      } else {
        map[k] = 1;
      }
    }

    function decrementOrRemoveEntry(map, k) {
      if (!--map[k]) { delete map[k]; }
    }

    function edgeArgsToId(isDirected, v_, w_, name) {
      var v = "" + v_;
      var w = "" + w_;
      if (!isDirected && v > w) {
        var tmp = v;
        v = w;
        w = tmp;
      }
      return v + EDGE_KEY_DELIM + w + EDGE_KEY_DELIM +
                 (_$z.isUndefined(name) ? DEFAULT_EDGE_NAME : name);
    }

    function edgeArgsToObj(isDirected, v_, w_, name) {
      var v = "" + v_;
      var w = "" + w_;
      if (!isDirected && v > w) {
        var tmp = v;
        v = w;
        w = tmp;
      }
      var edgeObj =  { v: v, w: w };
      if (name) {
        edgeObj.name = name;
      }
      return edgeObj;
    }

    function edgeObjToId(isDirected, edgeObj) {
      return edgeArgsToId(isDirected, edgeObj.v, edgeObj.w, edgeObj.name);
    }

    var version$1 = '2.1.8';

    // Includes only the "core" of graphlib
    var lib$1 = {
      Graph: graph,
      version: version$1
    };

    var _$y = lodash_1$1;
    var Graph$a = graph;

    var json = {
      write: write,
      read: read
    };

    function write(g) {
      var json = {
        options: {
          directed: g.isDirected(),
          multigraph: g.isMultigraph(),
          compound: g.isCompound()
        },
        nodes: writeNodes(g),
        edges: writeEdges(g)
      };
      if (!_$y.isUndefined(g.graph())) {
        json.value = _$y.clone(g.graph());
      }
      return json;
    }

    function writeNodes(g) {
      return _$y.map(g.nodes(), function(v) {
        var nodeValue = g.node(v);
        var parent = g.parent(v);
        var node = { v: v };
        if (!_$y.isUndefined(nodeValue)) {
          node.value = nodeValue;
        }
        if (!_$y.isUndefined(parent)) {
          node.parent = parent;
        }
        return node;
      });
    }

    function writeEdges(g) {
      return _$y.map(g.edges(), function(e) {
        var edgeValue = g.edge(e);
        var edge = { v: e.v, w: e.w };
        if (!_$y.isUndefined(e.name)) {
          edge.name = e.name;
        }
        if (!_$y.isUndefined(edgeValue)) {
          edge.value = edgeValue;
        }
        return edge;
      });
    }

    function read(json) {
      var g = new Graph$a(json.options).setGraph(json.value);
      _$y.each(json.nodes, function(entry) {
        g.setNode(entry.v, entry.value);
        if (entry.parent) {
          g.setParent(entry.v, entry.parent);
        }
      });
      _$y.each(json.edges, function(entry) {
        g.setEdge({ v: entry.v, w: entry.w, name: entry.name }, entry.value);
      });
      return g;
    }

    var _$x = lodash_1$1;

    var components_1 = components;

    function components(g) {
      var visited = {};
      var cmpts = [];
      var cmpt;

      function dfs(v) {
        if (_$x.has(visited, v)) return;
        visited[v] = true;
        cmpt.push(v);
        _$x.each(g.successors(v), dfs);
        _$x.each(g.predecessors(v), dfs);
      }

      _$x.each(g.nodes(), function(v) {
        cmpt = [];
        dfs(v);
        if (cmpt.length) {
          cmpts.push(cmpt);
        }
      });

      return cmpts;
    }

    var _$w = lodash_1$1;

    var priorityQueue = PriorityQueue$2;

    /**
     * A min-priority queue data structure. This algorithm is derived from Cormen,
     * et al., "Introduction to Algorithms". The basic idea of a min-priority
     * queue is that you can efficiently (in O(1) time) get the smallest key in
     * the queue. Adding and removing elements takes O(log n) time. A key can
     * have its priority decreased in O(log n) time.
     */
    function PriorityQueue$2() {
      this._arr = [];
      this._keyIndices = {};
    }

    /**
     * Returns the number of elements in the queue. Takes `O(1)` time.
     */
    PriorityQueue$2.prototype.size = function() {
      return this._arr.length;
    };

    /**
     * Returns the keys that are in the queue. Takes `O(n)` time.
     */
    PriorityQueue$2.prototype.keys = function() {
      return this._arr.map(function(x) { return x.key; });
    };

    /**
     * Returns `true` if **key** is in the queue and `false` if not.
     */
    PriorityQueue$2.prototype.has = function(key) {
      return _$w.has(this._keyIndices, key);
    };

    /**
     * Returns the priority for **key**. If **key** is not present in the queue
     * then this function returns `undefined`. Takes `O(1)` time.
     *
     * @param {Object} key
     */
    PriorityQueue$2.prototype.priority = function(key) {
      var index = this._keyIndices[key];
      if (index !== undefined) {
        return this._arr[index].priority;
      }
    };

    /**
     * Returns the key for the minimum element in this queue. If the queue is
     * empty this function throws an Error. Takes `O(1)` time.
     */
    PriorityQueue$2.prototype.min = function() {
      if (this.size() === 0) {
        throw new Error("Queue underflow");
      }
      return this._arr[0].key;
    };

    /**
     * Inserts a new key into the priority queue. If the key already exists in
     * the queue this function returns `false`; otherwise it will return `true`.
     * Takes `O(n)` time.
     *
     * @param {Object} key the key to add
     * @param {Number} priority the initial priority for the key
     */
    PriorityQueue$2.prototype.add = function(key, priority) {
      var keyIndices = this._keyIndices;
      key = String(key);
      if (!_$w.has(keyIndices, key)) {
        var arr = this._arr;
        var index = arr.length;
        keyIndices[key] = index;
        arr.push({key: key, priority: priority});
        this._decrease(index);
        return true;
      }
      return false;
    };

    /**
     * Removes and returns the smallest key in the queue. Takes `O(log n)` time.
     */
    PriorityQueue$2.prototype.removeMin = function() {
      this._swap(0, this._arr.length - 1);
      var min = this._arr.pop();
      delete this._keyIndices[min.key];
      this._heapify(0);
      return min.key;
    };

    /**
     * Decreases the priority for **key** to **priority**. If the new priority is
     * greater than the previous priority, this function will throw an Error.
     *
     * @param {Object} key the key for which to raise priority
     * @param {Number} priority the new priority for the key
     */
    PriorityQueue$2.prototype.decrease = function(key, priority) {
      var index = this._keyIndices[key];
      if (priority > this._arr[index].priority) {
        throw new Error("New priority is greater than current priority. " +
            "Key: " + key + " Old: " + this._arr[index].priority + " New: " + priority);
      }
      this._arr[index].priority = priority;
      this._decrease(index);
    };

    PriorityQueue$2.prototype._heapify = function(i) {
      var arr = this._arr;
      var l = 2 * i;
      var r = l + 1;
      var largest = i;
      if (l < arr.length) {
        largest = arr[l].priority < arr[largest].priority ? l : largest;
        if (r < arr.length) {
          largest = arr[r].priority < arr[largest].priority ? r : largest;
        }
        if (largest !== i) {
          this._swap(i, largest);
          this._heapify(largest);
        }
      }
    };

    PriorityQueue$2.prototype._decrease = function(index) {
      var arr = this._arr;
      var priority = arr[index].priority;
      var parent;
      while (index !== 0) {
        parent = index >> 1;
        if (arr[parent].priority < priority) {
          break;
        }
        this._swap(index, parent);
        index = parent;
      }
    };

    PriorityQueue$2.prototype._swap = function(i, j) {
      var arr = this._arr;
      var keyIndices = this._keyIndices;
      var origArrI = arr[i];
      var origArrJ = arr[j];
      arr[i] = origArrJ;
      arr[j] = origArrI;
      keyIndices[origArrJ.key] = i;
      keyIndices[origArrI.key] = j;
    };

    var _$v = lodash_1$1;
    var PriorityQueue$1 = priorityQueue;

    var dijkstra_1 = dijkstra$1;

    var DEFAULT_WEIGHT_FUNC$1 = _$v.constant(1);

    function dijkstra$1(g, source, weightFn, edgeFn) {
      return runDijkstra(g, String(source),
        weightFn || DEFAULT_WEIGHT_FUNC$1,
        edgeFn || function(v) { return g.outEdges(v); });
    }

    function runDijkstra(g, source, weightFn, edgeFn) {
      var results = {};
      var pq = new PriorityQueue$1();
      var v, vEntry;

      var updateNeighbors = function(edge) {
        var w = edge.v !== v ? edge.v : edge.w;
        var wEntry = results[w];
        var weight = weightFn(edge);
        var distance = vEntry.distance + weight;

        if (weight < 0) {
          throw new Error("dijkstra does not allow negative edge weights. " +
                          "Bad edge: " + edge + " Weight: " + weight);
        }

        if (distance < wEntry.distance) {
          wEntry.distance = distance;
          wEntry.predecessor = v;
          pq.decrease(w, distance);
        }
      };

      g.nodes().forEach(function(v) {
        var distance = v === source ? 0 : Number.POSITIVE_INFINITY;
        results[v] = { distance: distance };
        pq.add(v, distance);
      });

      while (pq.size() > 0) {
        v = pq.removeMin();
        vEntry = results[v];
        if (vEntry.distance === Number.POSITIVE_INFINITY) {
          break;
        }

        edgeFn(v).forEach(updateNeighbors);
      }

      return results;
    }

    var dijkstra = dijkstra_1;
    var _$u = lodash_1$1;

    var dijkstraAll_1 = dijkstraAll;

    function dijkstraAll(g, weightFunc, edgeFunc) {
      return _$u.transform(g.nodes(), function(acc, v) {
        acc[v] = dijkstra(g, v, weightFunc, edgeFunc);
      }, {});
    }

    var _$t = lodash_1$1;

    var tarjan_1 = tarjan$1;

    function tarjan$1(g) {
      var index = 0;
      var stack = [];
      var visited = {}; // node id -> { onStack, lowlink, index }
      var results = [];

      function dfs(v) {
        var entry = visited[v] = {
          onStack: true,
          lowlink: index,
          index: index++
        };
        stack.push(v);

        g.successors(v).forEach(function(w) {
          if (!_$t.has(visited, w)) {
            dfs(w);
            entry.lowlink = Math.min(entry.lowlink, visited[w].lowlink);
          } else if (visited[w].onStack) {
            entry.lowlink = Math.min(entry.lowlink, visited[w].index);
          }
        });

        if (entry.lowlink === entry.index) {
          var cmpt = [];
          var w;
          do {
            w = stack.pop();
            visited[w].onStack = false;
            cmpt.push(w);
          } while (v !== w);
          results.push(cmpt);
        }
      }

      g.nodes().forEach(function(v) {
        if (!_$t.has(visited, v)) {
          dfs(v);
        }
      });

      return results;
    }

    var _$s = lodash_1$1;
    var tarjan = tarjan_1;

    var findCycles_1 = findCycles;

    function findCycles(g) {
      return _$s.filter(tarjan(g), function(cmpt) {
        return cmpt.length > 1 || (cmpt.length === 1 && g.hasEdge(cmpt[0], cmpt[0]));
      });
    }

    var _$r = lodash_1$1;

    var floydWarshall_1 = floydWarshall;

    var DEFAULT_WEIGHT_FUNC = _$r.constant(1);

    function floydWarshall(g, weightFn, edgeFn) {
      return runFloydWarshall(g,
        weightFn || DEFAULT_WEIGHT_FUNC,
        edgeFn || function(v) { return g.outEdges(v); });
    }

    function runFloydWarshall(g, weightFn, edgeFn) {
      var results = {};
      var nodes = g.nodes();

      nodes.forEach(function(v) {
        results[v] = {};
        results[v][v] = { distance: 0 };
        nodes.forEach(function(w) {
          if (v !== w) {
            results[v][w] = { distance: Number.POSITIVE_INFINITY };
          }
        });
        edgeFn(v).forEach(function(edge) {
          var w = edge.v === v ? edge.w : edge.v;
          var d = weightFn(edge);
          results[v][w] = { distance: d, predecessor: v };
        });
      });

      nodes.forEach(function(k) {
        var rowK = results[k];
        nodes.forEach(function(i) {
          var rowI = results[i];
          nodes.forEach(function(j) {
            var ik = rowI[k];
            var kj = rowK[j];
            var ij = rowI[j];
            var altDistance = ik.distance + kj.distance;
            if (altDistance < ij.distance) {
              ij.distance = altDistance;
              ij.predecessor = kj.predecessor;
            }
          });
        });
      });

      return results;
    }

    var _$q = lodash_1$1;

    var topsort_1 = topsort$1;
    topsort$1.CycleException = CycleException;

    function topsort$1(g) {
      var visited = {};
      var stack = {};
      var results = [];

      function visit(node) {
        if (_$q.has(stack, node)) {
          throw new CycleException();
        }

        if (!_$q.has(visited, node)) {
          stack[node] = true;
          visited[node] = true;
          _$q.each(g.predecessors(node), visit);
          delete stack[node];
          results.push(node);
        }
      }

      _$q.each(g.sinks(), visit);

      if (_$q.size(visited) !== g.nodeCount()) {
        throw new CycleException();
      }

      return results;
    }

    function CycleException() {}
    CycleException.prototype = new Error(); // must be an instance of Error to pass testing

    var topsort = topsort_1;

    var isAcyclic_1 = isAcyclic;

    function isAcyclic(g) {
      try {
        topsort(g);
      } catch (e) {
        if (e instanceof topsort.CycleException) {
          return false;
        }
        throw e;
      }
      return true;
    }

    var _$p = lodash_1$1;

    var dfs_1 = dfs$3;

    /*
     * A helper that preforms a pre- or post-order traversal on the input graph
     * and returns the nodes in the order they were visited. If the graph is
     * undirected then this algorithm will navigate using neighbors. If the graph
     * is directed then this algorithm will navigate using successors.
     *
     * Order must be one of "pre" or "post".
     */
    function dfs$3(g, vs, order) {
      if (!_$p.isArray(vs)) {
        vs = [vs];
      }

      var navigation = (g.isDirected() ? g.successors : g.neighbors).bind(g);

      var acc = [];
      var visited = {};
      _$p.each(vs, function(v) {
        if (!g.hasNode(v)) {
          throw new Error("Graph does not have node: " + v);
        }

        doDfs(g, v, order === "post", visited, navigation, acc);
      });
      return acc;
    }

    function doDfs(g, v, postorder, visited, navigation, acc) {
      if (!_$p.has(visited, v)) {
        visited[v] = true;

        if (!postorder) { acc.push(v); }
        _$p.each(navigation(v), function(w) {
          doDfs(g, w, postorder, visited, navigation, acc);
        });
        if (postorder) { acc.push(v); }
      }
    }

    var dfs$2 = dfs_1;

    var postorder_1 = postorder$2;

    function postorder$2(g, vs) {
      return dfs$2(g, vs, "post");
    }

    var dfs$1 = dfs_1;

    var preorder_1 = preorder$1;

    function preorder$1(g, vs) {
      return dfs$1(g, vs, "pre");
    }

    var _$o = lodash_1$1;
    var Graph$9 = graph;
    var PriorityQueue = priorityQueue;

    var prim_1 = prim;

    function prim(g, weightFunc) {
      var result = new Graph$9();
      var parents = {};
      var pq = new PriorityQueue();
      var v;

      function updateNeighbors(edge) {
        var w = edge.v === v ? edge.w : edge.v;
        var pri = pq.priority(w);
        if (pri !== undefined) {
          var edgeWeight = weightFunc(edge);
          if (edgeWeight < pri) {
            parents[w] = v;
            pq.decrease(w, edgeWeight);
          }
        }
      }

      if (g.nodeCount() === 0) {
        return result;
      }

      _$o.each(g.nodes(), function(v) {
        pq.add(v, Number.POSITIVE_INFINITY);
        result.setNode(v);
      });

      // Start from an arbitrary node
      pq.decrease(g.nodes()[0], 0);

      var init = false;
      while (pq.size() > 0) {
        v = pq.removeMin();
        if (_$o.has(parents, v)) {
          result.setEdge(v, parents[v]);
        } else if (init) {
          throw new Error("Input graph is not connected: " + g);
        } else {
          init = true;
        }

        g.nodeEdges(v).forEach(updateNeighbors);
      }

      return result;
    }

    var alg = {
      components: components_1,
      dijkstra: dijkstra_1,
      dijkstraAll: dijkstraAll_1,
      findCycles: findCycles_1,
      floydWarshall: floydWarshall_1,
      isAcyclic: isAcyclic_1,
      postorder: postorder_1,
      preorder: preorder_1,
      prim: prim_1,
      tarjan: tarjan_1,
      topsort: topsort_1
    };

    /**
     * Copyright (c) 2014, Chris Pettitt
     * All rights reserved.
     *
     * Redistribution and use in source and binary forms, with or without
     * modification, are permitted provided that the following conditions are met:
     *
     * 1. Redistributions of source code must retain the above copyright notice, this
     * list of conditions and the following disclaimer.
     *
     * 2. Redistributions in binary form must reproduce the above copyright notice,
     * this list of conditions and the following disclaimer in the documentation
     * and/or other materials provided with the distribution.
     *
     * 3. Neither the name of the copyright holder nor the names of its contributors
     * may be used to endorse or promote products derived from this software without
     * specific prior written permission.
     *
     * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND
     * ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED
     * WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
     * DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE
     * FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
     * DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR
     * SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER
     * CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY,
     * OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
     * OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
     */

    var lib = lib$1;

    var graphlib$1 = {
      Graph: lib.Graph,
      json: json,
      alg: alg,
      version: lib.version
    };

    /* global window */

    var graphlib;

    if (typeof commonjsRequire === "function") {
      try {
        graphlib = graphlib$1;
      } catch (e) {
        // continue regardless of error
      }
    }

    if (!graphlib) {
      graphlib = window.graphlib;
    }

    var graphlib_1 = graphlib;

    var cloneDeep_1;
    var hasRequiredCloneDeep;

    function requireCloneDeep () {
    	if (hasRequiredCloneDeep) return cloneDeep_1;
    	hasRequiredCloneDeep = 1;
    	var baseClone = require_baseClone();

    	/** Used to compose bitmasks for cloning. */
    	var CLONE_DEEP_FLAG = 1,
    	    CLONE_SYMBOLS_FLAG = 4;

    	/**
    	 * This method is like `_.clone` except that it recursively clones `value`.
    	 *
    	 * @static
    	 * @memberOf _
    	 * @since 1.0.0
    	 * @category Lang
    	 * @param {*} value The value to recursively clone.
    	 * @returns {*} Returns the deep cloned value.
    	 * @see _.clone
    	 * @example
    	 *
    	 * var objects = [{ 'a': 1 }, { 'b': 2 }];
    	 *
    	 * var deep = _.cloneDeep(objects);
    	 * console.log(deep[0] === objects[0]);
    	 * // => false
    	 */
    	function cloneDeep(value) {
    	  return baseClone(value, CLONE_DEEP_FLAG | CLONE_SYMBOLS_FLAG);
    	}

    	cloneDeep_1 = cloneDeep;
    	return cloneDeep_1;
    }

    var _isIterateeCall;
    var hasRequired_isIterateeCall;

    function require_isIterateeCall () {
    	if (hasRequired_isIterateeCall) return _isIterateeCall;
    	hasRequired_isIterateeCall = 1;
    	var eq = requireEq(),
    	    isArrayLike = requireIsArrayLike(),
    	    isIndex = require_isIndex(),
    	    isObject = requireIsObject();

    	/**
    	 * Checks if the given arguments are from an iteratee call.
    	 *
    	 * @private
    	 * @param {*} value The potential iteratee value argument.
    	 * @param {*} index The potential iteratee index or key argument.
    	 * @param {*} object The potential iteratee object argument.
    	 * @returns {boolean} Returns `true` if the arguments are from an iteratee call,
    	 *  else `false`.
    	 */
    	function isIterateeCall(value, index, object) {
    	  if (!isObject(object)) {
    	    return false;
    	  }
    	  var type = typeof index;
    	  if (type == 'number'
    	        ? (isArrayLike(object) && isIndex(index, object.length))
    	        : (type == 'string' && index in object)
    	      ) {
    	    return eq(object[index], value);
    	  }
    	  return false;
    	}

    	_isIterateeCall = isIterateeCall;
    	return _isIterateeCall;
    }

    var defaults_1;
    var hasRequiredDefaults;

    function requireDefaults () {
    	if (hasRequiredDefaults) return defaults_1;
    	hasRequiredDefaults = 1;
    	var baseRest = require_baseRest(),
    	    eq = requireEq(),
    	    isIterateeCall = require_isIterateeCall(),
    	    keysIn = requireKeysIn();

    	/** Used for built-in method references. */
    	var objectProto = Object.prototype;

    	/** Used to check objects for own properties. */
    	var hasOwnProperty = objectProto.hasOwnProperty;

    	/**
    	 * Assigns own and inherited enumerable string keyed properties of source
    	 * objects to the destination object for all destination properties that
    	 * resolve to `undefined`. Source objects are applied from left to right.
    	 * Once a property is set, additional values of the same property are ignored.
    	 *
    	 * **Note:** This method mutates `object`.
    	 *
    	 * @static
    	 * @since 0.1.0
    	 * @memberOf _
    	 * @category Object
    	 * @param {Object} object The destination object.
    	 * @param {...Object} [sources] The source objects.
    	 * @returns {Object} Returns `object`.
    	 * @see _.defaultsDeep
    	 * @example
    	 *
    	 * _.defaults({ 'a': 1 }, { 'b': 2 }, { 'a': 3 });
    	 * // => { 'a': 1, 'b': 2 }
    	 */
    	var defaults = baseRest(function(object, sources) {
    	  object = Object(object);

    	  var index = -1;
    	  var length = sources.length;
    	  var guard = length > 2 ? sources[2] : undefined;

    	  if (guard && isIterateeCall(sources[0], sources[1], guard)) {
    	    length = 1;
    	  }

    	  while (++index < length) {
    	    var source = sources[index];
    	    var props = keysIn(source);
    	    var propsIndex = -1;
    	    var propsLength = props.length;

    	    while (++propsIndex < propsLength) {
    	      var key = props[propsIndex];
    	      var value = object[key];

    	      if (value === undefined ||
    	          (eq(value, objectProto[key]) && !hasOwnProperty.call(object, key))) {
    	        object[key] = source[key];
    	      }
    	    }
    	  }

    	  return object;
    	});

    	defaults_1 = defaults;
    	return defaults_1;
    }

    var _createFind;
    var hasRequired_createFind;

    function require_createFind () {
    	if (hasRequired_createFind) return _createFind;
    	hasRequired_createFind = 1;
    	var baseIteratee = require_baseIteratee(),
    	    isArrayLike = requireIsArrayLike(),
    	    keys = requireKeys();

    	/**
    	 * Creates a `_.find` or `_.findLast` function.
    	 *
    	 * @private
    	 * @param {Function} findIndexFunc The function to find the collection index.
    	 * @returns {Function} Returns the new find function.
    	 */
    	function createFind(findIndexFunc) {
    	  return function(collection, predicate, fromIndex) {
    	    var iterable = Object(collection);
    	    if (!isArrayLike(collection)) {
    	      var iteratee = baseIteratee(predicate, 3);
    	      collection = keys(collection);
    	      predicate = function(key) { return iteratee(iterable[key], key, iterable); };
    	    }
    	    var index = findIndexFunc(collection, predicate, fromIndex);
    	    return index > -1 ? iterable[iteratee ? collection[index] : index] : undefined;
    	  };
    	}

    	_createFind = createFind;
    	return _createFind;
    }

    /** Used to match a single whitespace character. */

    var _trimmedEndIndex;
    var hasRequired_trimmedEndIndex;

    function require_trimmedEndIndex () {
    	if (hasRequired_trimmedEndIndex) return _trimmedEndIndex;
    	hasRequired_trimmedEndIndex = 1;
    	var reWhitespace = /\s/;

    	/**
    	 * Used by `_.trim` and `_.trimEnd` to get the index of the last non-whitespace
    	 * character of `string`.
    	 *
    	 * @private
    	 * @param {string} string The string to inspect.
    	 * @returns {number} Returns the index of the last non-whitespace character.
    	 */
    	function trimmedEndIndex(string) {
    	  var index = string.length;

    	  while (index-- && reWhitespace.test(string.charAt(index))) {}
    	  return index;
    	}

    	_trimmedEndIndex = trimmedEndIndex;
    	return _trimmedEndIndex;
    }

    var _baseTrim;
    var hasRequired_baseTrim;

    function require_baseTrim () {
    	if (hasRequired_baseTrim) return _baseTrim;
    	hasRequired_baseTrim = 1;
    	var trimmedEndIndex = require_trimmedEndIndex();

    	/** Used to match leading whitespace. */
    	var reTrimStart = /^\s+/;

    	/**
    	 * The base implementation of `_.trim`.
    	 *
    	 * @private
    	 * @param {string} string The string to trim.
    	 * @returns {string} Returns the trimmed string.
    	 */
    	function baseTrim(string) {
    	  return string
    	    ? string.slice(0, trimmedEndIndex(string) + 1).replace(reTrimStart, '')
    	    : string;
    	}

    	_baseTrim = baseTrim;
    	return _baseTrim;
    }

    var toNumber_1;
    var hasRequiredToNumber;

    function requireToNumber () {
    	if (hasRequiredToNumber) return toNumber_1;
    	hasRequiredToNumber = 1;
    	var baseTrim = require_baseTrim(),
    	    isObject = requireIsObject(),
    	    isSymbol = requireIsSymbol();

    	/** Used as references for various `Number` constants. */
    	var NAN = 0 / 0;

    	/** Used to detect bad signed hexadecimal string values. */
    	var reIsBadHex = /^[-+]0x[0-9a-f]+$/i;

    	/** Used to detect binary string values. */
    	var reIsBinary = /^0b[01]+$/i;

    	/** Used to detect octal string values. */
    	var reIsOctal = /^0o[0-7]+$/i;

    	/** Built-in method references without a dependency on `root`. */
    	var freeParseInt = parseInt;

    	/**
    	 * Converts `value` to a number.
    	 *
    	 * @static
    	 * @memberOf _
    	 * @since 4.0.0
    	 * @category Lang
    	 * @param {*} value The value to process.
    	 * @returns {number} Returns the number.
    	 * @example
    	 *
    	 * _.toNumber(3.2);
    	 * // => 3.2
    	 *
    	 * _.toNumber(Number.MIN_VALUE);
    	 * // => 5e-324
    	 *
    	 * _.toNumber(Infinity);
    	 * // => Infinity
    	 *
    	 * _.toNumber('3.2');
    	 * // => 3.2
    	 */
    	function toNumber(value) {
    	  if (typeof value == 'number') {
    	    return value;
    	  }
    	  if (isSymbol(value)) {
    	    return NAN;
    	  }
    	  if (isObject(value)) {
    	    var other = typeof value.valueOf == 'function' ? value.valueOf() : value;
    	    value = isObject(other) ? (other + '') : other;
    	  }
    	  if (typeof value != 'string') {
    	    return value === 0 ? value : +value;
    	  }
    	  value = baseTrim(value);
    	  var isBinary = reIsBinary.test(value);
    	  return (isBinary || reIsOctal.test(value))
    	    ? freeParseInt(value.slice(2), isBinary ? 2 : 8)
    	    : (reIsBadHex.test(value) ? NAN : +value);
    	}

    	toNumber_1 = toNumber;
    	return toNumber_1;
    }

    var toFinite_1;
    var hasRequiredToFinite;

    function requireToFinite () {
    	if (hasRequiredToFinite) return toFinite_1;
    	hasRequiredToFinite = 1;
    	var toNumber = requireToNumber();

    	/** Used as references for various `Number` constants. */
    	var INFINITY = 1 / 0,
    	    MAX_INTEGER = 1.7976931348623157e+308;

    	/**
    	 * Converts `value` to a finite number.
    	 *
    	 * @static
    	 * @memberOf _
    	 * @since 4.12.0
    	 * @category Lang
    	 * @param {*} value The value to convert.
    	 * @returns {number} Returns the converted number.
    	 * @example
    	 *
    	 * _.toFinite(3.2);
    	 * // => 3.2
    	 *
    	 * _.toFinite(Number.MIN_VALUE);
    	 * // => 5e-324
    	 *
    	 * _.toFinite(Infinity);
    	 * // => 1.7976931348623157e+308
    	 *
    	 * _.toFinite('3.2');
    	 * // => 3.2
    	 */
    	function toFinite(value) {
    	  if (!value) {
    	    return value === 0 ? value : 0;
    	  }
    	  value = toNumber(value);
    	  if (value === INFINITY || value === -INFINITY) {
    	    var sign = (value < 0 ? -1 : 1);
    	    return sign * MAX_INTEGER;
    	  }
    	  return value === value ? value : 0;
    	}

    	toFinite_1 = toFinite;
    	return toFinite_1;
    }

    var toInteger_1;
    var hasRequiredToInteger;

    function requireToInteger () {
    	if (hasRequiredToInteger) return toInteger_1;
    	hasRequiredToInteger = 1;
    	var toFinite = requireToFinite();

    	/**
    	 * Converts `value` to an integer.
    	 *
    	 * **Note:** This method is loosely based on
    	 * [`ToInteger`](http://www.ecma-international.org/ecma-262/7.0/#sec-tointeger).
    	 *
    	 * @static
    	 * @memberOf _
    	 * @since 4.0.0
    	 * @category Lang
    	 * @param {*} value The value to convert.
    	 * @returns {number} Returns the converted integer.
    	 * @example
    	 *
    	 * _.toInteger(3.2);
    	 * // => 3
    	 *
    	 * _.toInteger(Number.MIN_VALUE);
    	 * // => 0
    	 *
    	 * _.toInteger(Infinity);
    	 * // => 1.7976931348623157e+308
    	 *
    	 * _.toInteger('3.2');
    	 * // => 3
    	 */
    	function toInteger(value) {
    	  var result = toFinite(value),
    	      remainder = result % 1;

    	  return result === result ? (remainder ? result - remainder : result) : 0;
    	}

    	toInteger_1 = toInteger;
    	return toInteger_1;
    }

    var findIndex_1;
    var hasRequiredFindIndex;

    function requireFindIndex () {
    	if (hasRequiredFindIndex) return findIndex_1;
    	hasRequiredFindIndex = 1;
    	var baseFindIndex = require_baseFindIndex(),
    	    baseIteratee = require_baseIteratee(),
    	    toInteger = requireToInteger();

    	/* Built-in method references for those with the same name as other `lodash` methods. */
    	var nativeMax = Math.max;

    	/**
    	 * This method is like `_.find` except that it returns the index of the first
    	 * element `predicate` returns truthy for instead of the element itself.
    	 *
    	 * @static
    	 * @memberOf _
    	 * @since 1.1.0
    	 * @category Array
    	 * @param {Array} array The array to inspect.
    	 * @param {Function} [predicate=_.identity] The function invoked per iteration.
    	 * @param {number} [fromIndex=0] The index to search from.
    	 * @returns {number} Returns the index of the found element, else `-1`.
    	 * @example
    	 *
    	 * var users = [
    	 *   { 'user': 'barney',  'active': false },
    	 *   { 'user': 'fred',    'active': false },
    	 *   { 'user': 'pebbles', 'active': true }
    	 * ];
    	 *
    	 * _.findIndex(users, function(o) { return o.user == 'barney'; });
    	 * // => 0
    	 *
    	 * // The `_.matches` iteratee shorthand.
    	 * _.findIndex(users, { 'user': 'fred', 'active': false });
    	 * // => 1
    	 *
    	 * // The `_.matchesProperty` iteratee shorthand.
    	 * _.findIndex(users, ['active', false]);
    	 * // => 0
    	 *
    	 * // The `_.property` iteratee shorthand.
    	 * _.findIndex(users, 'active');
    	 * // => 2
    	 */
    	function findIndex(array, predicate, fromIndex) {
    	  var length = array == null ? 0 : array.length;
    	  if (!length) {
    	    return -1;
    	  }
    	  var index = fromIndex == null ? 0 : toInteger(fromIndex);
    	  if (index < 0) {
    	    index = nativeMax(length + index, 0);
    	  }
    	  return baseFindIndex(array, baseIteratee(predicate, 3), index);
    	}

    	findIndex_1 = findIndex;
    	return findIndex_1;
    }

    var find_1;
    var hasRequiredFind;

    function requireFind () {
    	if (hasRequiredFind) return find_1;
    	hasRequiredFind = 1;
    	var createFind = require_createFind(),
    	    findIndex = requireFindIndex();

    	/**
    	 * Iterates over elements of `collection`, returning the first element
    	 * `predicate` returns truthy for. The predicate is invoked with three
    	 * arguments: (value, index|key, collection).
    	 *
    	 * @static
    	 * @memberOf _
    	 * @since 0.1.0
    	 * @category Collection
    	 * @param {Array|Object} collection The collection to inspect.
    	 * @param {Function} [predicate=_.identity] The function invoked per iteration.
    	 * @param {number} [fromIndex=0] The index to search from.
    	 * @returns {*} Returns the matched element, else `undefined`.
    	 * @example
    	 *
    	 * var users = [
    	 *   { 'user': 'barney',  'age': 36, 'active': true },
    	 *   { 'user': 'fred',    'age': 40, 'active': false },
    	 *   { 'user': 'pebbles', 'age': 1,  'active': true }
    	 * ];
    	 *
    	 * _.find(users, function(o) { return o.age < 40; });
    	 * // => object for 'barney'
    	 *
    	 * // The `_.matches` iteratee shorthand.
    	 * _.find(users, { 'age': 1, 'active': true });
    	 * // => object for 'pebbles'
    	 *
    	 * // The `_.matchesProperty` iteratee shorthand.
    	 * _.find(users, ['active', false]);
    	 * // => object for 'fred'
    	 *
    	 * // The `_.property` iteratee shorthand.
    	 * _.find(users, 'active');
    	 * // => object for 'barney'
    	 */
    	var find = createFind(findIndex);

    	find_1 = find;
    	return find_1;
    }

    var flatten_1;
    var hasRequiredFlatten;

    function requireFlatten () {
    	if (hasRequiredFlatten) return flatten_1;
    	hasRequiredFlatten = 1;
    	var baseFlatten = require_baseFlatten();

    	/**
    	 * Flattens `array` a single level deep.
    	 *
    	 * @static
    	 * @memberOf _
    	 * @since 0.1.0
    	 * @category Array
    	 * @param {Array} array The array to flatten.
    	 * @returns {Array} Returns the new flattened array.
    	 * @example
    	 *
    	 * _.flatten([1, [2, [3, [4]], 5]]);
    	 * // => [1, 2, [3, [4]], 5]
    	 */
    	function flatten(array) {
    	  var length = array == null ? 0 : array.length;
    	  return length ? baseFlatten(array, 1) : [];
    	}

    	flatten_1 = flatten;
    	return flatten_1;
    }

    var forIn_1;
    var hasRequiredForIn;

    function requireForIn () {
    	if (hasRequiredForIn) return forIn_1;
    	hasRequiredForIn = 1;
    	var baseFor = require_baseFor(),
    	    castFunction = require_castFunction(),
    	    keysIn = requireKeysIn();

    	/**
    	 * Iterates over own and inherited enumerable string keyed properties of an
    	 * object and invokes `iteratee` for each property. The iteratee is invoked
    	 * with three arguments: (value, key, object). Iteratee functions may exit
    	 * iteration early by explicitly returning `false`.
    	 *
    	 * @static
    	 * @memberOf _
    	 * @since 0.3.0
    	 * @category Object
    	 * @param {Object} object The object to iterate over.
    	 * @param {Function} [iteratee=_.identity] The function invoked per iteration.
    	 * @returns {Object} Returns `object`.
    	 * @see _.forInRight
    	 * @example
    	 *
    	 * function Foo() {
    	 *   this.a = 1;
    	 *   this.b = 2;
    	 * }
    	 *
    	 * Foo.prototype.c = 3;
    	 *
    	 * _.forIn(new Foo, function(value, key) {
    	 *   console.log(key);
    	 * });
    	 * // => Logs 'a', 'b', then 'c' (iteration order is not guaranteed).
    	 */
    	function forIn(object, iteratee) {
    	  return object == null
    	    ? object
    	    : baseFor(object, castFunction(iteratee), keysIn);
    	}

    	forIn_1 = forIn;
    	return forIn_1;
    }

    /**
     * Gets the last element of `array`.
     *
     * @static
     * @memberOf _
     * @since 0.1.0
     * @category Array
     * @param {Array} array The array to query.
     * @returns {*} Returns the last element of `array`.
     * @example
     *
     * _.last([1, 2, 3]);
     * // => 3
     */

    var last_1;
    var hasRequiredLast;

    function requireLast () {
    	if (hasRequiredLast) return last_1;
    	hasRequiredLast = 1;
    	function last(array) {
    	  var length = array == null ? 0 : array.length;
    	  return length ? array[length - 1] : undefined;
    	}

    	last_1 = last;
    	return last_1;
    }

    var mapValues_1;
    var hasRequiredMapValues;

    function requireMapValues () {
    	if (hasRequiredMapValues) return mapValues_1;
    	hasRequiredMapValues = 1;
    	var baseAssignValue = require_baseAssignValue(),
    	    baseForOwn = require_baseForOwn(),
    	    baseIteratee = require_baseIteratee();

    	/**
    	 * Creates an object with the same keys as `object` and values generated
    	 * by running each own enumerable string keyed property of `object` thru
    	 * `iteratee`. The iteratee is invoked with three arguments:
    	 * (value, key, object).
    	 *
    	 * @static
    	 * @memberOf _
    	 * @since 2.4.0
    	 * @category Object
    	 * @param {Object} object The object to iterate over.
    	 * @param {Function} [iteratee=_.identity] The function invoked per iteration.
    	 * @returns {Object} Returns the new mapped object.
    	 * @see _.mapKeys
    	 * @example
    	 *
    	 * var users = {
    	 *   'fred':    { 'user': 'fred',    'age': 40 },
    	 *   'pebbles': { 'user': 'pebbles', 'age': 1 }
    	 * };
    	 *
    	 * _.mapValues(users, function(o) { return o.age; });
    	 * // => { 'fred': 40, 'pebbles': 1 } (iteration order is not guaranteed)
    	 *
    	 * // The `_.property` iteratee shorthand.
    	 * _.mapValues(users, 'age');
    	 * // => { 'fred': 40, 'pebbles': 1 } (iteration order is not guaranteed)
    	 */
    	function mapValues(object, iteratee) {
    	  var result = {};
    	  iteratee = baseIteratee(iteratee, 3);

    	  baseForOwn(object, function(value, key, object) {
    	    baseAssignValue(result, key, iteratee(value, key, object));
    	  });
    	  return result;
    	}

    	mapValues_1 = mapValues;
    	return mapValues_1;
    }

    var _baseExtremum;
    var hasRequired_baseExtremum;

    function require_baseExtremum () {
    	if (hasRequired_baseExtremum) return _baseExtremum;
    	hasRequired_baseExtremum = 1;
    	var isSymbol = requireIsSymbol();

    	/**
    	 * The base implementation of methods like `_.max` and `_.min` which accepts a
    	 * `comparator` to determine the extremum value.
    	 *
    	 * @private
    	 * @param {Array} array The array to iterate over.
    	 * @param {Function} iteratee The iteratee invoked per iteration.
    	 * @param {Function} comparator The comparator used to compare values.
    	 * @returns {*} Returns the extremum value.
    	 */
    	function baseExtremum(array, iteratee, comparator) {
    	  var index = -1,
    	      length = array.length;

    	  while (++index < length) {
    	    var value = array[index],
    	        current = iteratee(value);

    	    if (current != null && (computed === undefined
    	          ? (current === current && !isSymbol(current))
    	          : comparator(current, computed)
    	        )) {
    	      var computed = current,
    	          result = value;
    	    }
    	  }
    	  return result;
    	}

    	_baseExtremum = baseExtremum;
    	return _baseExtremum;
    }

    /**
     * The base implementation of `_.gt` which doesn't coerce arguments.
     *
     * @private
     * @param {*} value The value to compare.
     * @param {*} other The other value to compare.
     * @returns {boolean} Returns `true` if `value` is greater than `other`,
     *  else `false`.
     */

    var _baseGt;
    var hasRequired_baseGt;

    function require_baseGt () {
    	if (hasRequired_baseGt) return _baseGt;
    	hasRequired_baseGt = 1;
    	function baseGt(value, other) {
    	  return value > other;
    	}

    	_baseGt = baseGt;
    	return _baseGt;
    }

    var max_1;
    var hasRequiredMax;

    function requireMax () {
    	if (hasRequiredMax) return max_1;
    	hasRequiredMax = 1;
    	var baseExtremum = require_baseExtremum(),
    	    baseGt = require_baseGt(),
    	    identity = requireIdentity();

    	/**
    	 * Computes the maximum value of `array`. If `array` is empty or falsey,
    	 * `undefined` is returned.
    	 *
    	 * @static
    	 * @since 0.1.0
    	 * @memberOf _
    	 * @category Math
    	 * @param {Array} array The array to iterate over.
    	 * @returns {*} Returns the maximum value.
    	 * @example
    	 *
    	 * _.max([4, 2, 8, 6]);
    	 * // => 8
    	 *
    	 * _.max([]);
    	 * // => undefined
    	 */
    	function max(array) {
    	  return (array && array.length)
    	    ? baseExtremum(array, identity, baseGt)
    	    : undefined;
    	}

    	max_1 = max;
    	return max_1;
    }

    var _assignMergeValue;
    var hasRequired_assignMergeValue;

    function require_assignMergeValue () {
    	if (hasRequired_assignMergeValue) return _assignMergeValue;
    	hasRequired_assignMergeValue = 1;
    	var baseAssignValue = require_baseAssignValue(),
    	    eq = requireEq();

    	/**
    	 * This function is like `assignValue` except that it doesn't assign
    	 * `undefined` values.
    	 *
    	 * @private
    	 * @param {Object} object The object to modify.
    	 * @param {string} key The key of the property to assign.
    	 * @param {*} value The value to assign.
    	 */
    	function assignMergeValue(object, key, value) {
    	  if ((value !== undefined && !eq(object[key], value)) ||
    	      (value === undefined && !(key in object))) {
    	    baseAssignValue(object, key, value);
    	  }
    	}

    	_assignMergeValue = assignMergeValue;
    	return _assignMergeValue;
    }

    var isPlainObject_1;
    var hasRequiredIsPlainObject;

    function requireIsPlainObject () {
    	if (hasRequiredIsPlainObject) return isPlainObject_1;
    	hasRequiredIsPlainObject = 1;
    	var baseGetTag = require_baseGetTag(),
    	    getPrototype = require_getPrototype(),
    	    isObjectLike = requireIsObjectLike();

    	/** `Object#toString` result references. */
    	var objectTag = '[object Object]';

    	/** Used for built-in method references. */
    	var funcProto = Function.prototype,
    	    objectProto = Object.prototype;

    	/** Used to resolve the decompiled source of functions. */
    	var funcToString = funcProto.toString;

    	/** Used to check objects for own properties. */
    	var hasOwnProperty = objectProto.hasOwnProperty;

    	/** Used to infer the `Object` constructor. */
    	var objectCtorString = funcToString.call(Object);

    	/**
    	 * Checks if `value` is a plain object, that is, an object created by the
    	 * `Object` constructor or one with a `[[Prototype]]` of `null`.
    	 *
    	 * @static
    	 * @memberOf _
    	 * @since 0.8.0
    	 * @category Lang
    	 * @param {*} value The value to check.
    	 * @returns {boolean} Returns `true` if `value` is a plain object, else `false`.
    	 * @example
    	 *
    	 * function Foo() {
    	 *   this.a = 1;
    	 * }
    	 *
    	 * _.isPlainObject(new Foo);
    	 * // => false
    	 *
    	 * _.isPlainObject([1, 2, 3]);
    	 * // => false
    	 *
    	 * _.isPlainObject({ 'x': 0, 'y': 0 });
    	 * // => true
    	 *
    	 * _.isPlainObject(Object.create(null));
    	 * // => true
    	 */
    	function isPlainObject(value) {
    	  if (!isObjectLike(value) || baseGetTag(value) != objectTag) {
    	    return false;
    	  }
    	  var proto = getPrototype(value);
    	  if (proto === null) {
    	    return true;
    	  }
    	  var Ctor = hasOwnProperty.call(proto, 'constructor') && proto.constructor;
    	  return typeof Ctor == 'function' && Ctor instanceof Ctor &&
    	    funcToString.call(Ctor) == objectCtorString;
    	}

    	isPlainObject_1 = isPlainObject;
    	return isPlainObject_1;
    }

    /**
     * Gets the value at `key`, unless `key` is "__proto__" or "constructor".
     *
     * @private
     * @param {Object} object The object to query.
     * @param {string} key The key of the property to get.
     * @returns {*} Returns the property value.
     */

    var _safeGet;
    var hasRequired_safeGet;

    function require_safeGet () {
    	if (hasRequired_safeGet) return _safeGet;
    	hasRequired_safeGet = 1;
    	function safeGet(object, key) {
    	  if (key === 'constructor' && typeof object[key] === 'function') {
    	    return;
    	  }

    	  if (key == '__proto__') {
    	    return;
    	  }

    	  return object[key];
    	}

    	_safeGet = safeGet;
    	return _safeGet;
    }

    var toPlainObject_1;
    var hasRequiredToPlainObject;

    function requireToPlainObject () {
    	if (hasRequiredToPlainObject) return toPlainObject_1;
    	hasRequiredToPlainObject = 1;
    	var copyObject = require_copyObject(),
    	    keysIn = requireKeysIn();

    	/**
    	 * Converts `value` to a plain object flattening inherited enumerable string
    	 * keyed properties of `value` to own properties of the plain object.
    	 *
    	 * @static
    	 * @memberOf _
    	 * @since 3.0.0
    	 * @category Lang
    	 * @param {*} value The value to convert.
    	 * @returns {Object} Returns the converted plain object.
    	 * @example
    	 *
    	 * function Foo() {
    	 *   this.b = 2;
    	 * }
    	 *
    	 * Foo.prototype.c = 3;
    	 *
    	 * _.assign({ 'a': 1 }, new Foo);
    	 * // => { 'a': 1, 'b': 2 }
    	 *
    	 * _.assign({ 'a': 1 }, _.toPlainObject(new Foo));
    	 * // => { 'a': 1, 'b': 2, 'c': 3 }
    	 */
    	function toPlainObject(value) {
    	  return copyObject(value, keysIn(value));
    	}

    	toPlainObject_1 = toPlainObject;
    	return toPlainObject_1;
    }

    var _baseMergeDeep;
    var hasRequired_baseMergeDeep;

    function require_baseMergeDeep () {
    	if (hasRequired_baseMergeDeep) return _baseMergeDeep;
    	hasRequired_baseMergeDeep = 1;
    	var assignMergeValue = require_assignMergeValue(),
    	    cloneBuffer = require_cloneBuffer(),
    	    cloneTypedArray = require_cloneTypedArray(),
    	    copyArray = require_copyArray(),
    	    initCloneObject = require_initCloneObject(),
    	    isArguments = requireIsArguments(),
    	    isArray = requireIsArray(),
    	    isArrayLikeObject = requireIsArrayLikeObject(),
    	    isBuffer = requireIsBuffer(),
    	    isFunction = requireIsFunction(),
    	    isObject = requireIsObject(),
    	    isPlainObject = requireIsPlainObject(),
    	    isTypedArray = requireIsTypedArray(),
    	    safeGet = require_safeGet(),
    	    toPlainObject = requireToPlainObject();

    	/**
    	 * A specialized version of `baseMerge` for arrays and objects which performs
    	 * deep merges and tracks traversed objects enabling objects with circular
    	 * references to be merged.
    	 *
    	 * @private
    	 * @param {Object} object The destination object.
    	 * @param {Object} source The source object.
    	 * @param {string} key The key of the value to merge.
    	 * @param {number} srcIndex The index of `source`.
    	 * @param {Function} mergeFunc The function to merge values.
    	 * @param {Function} [customizer] The function to customize assigned values.
    	 * @param {Object} [stack] Tracks traversed source values and their merged
    	 *  counterparts.
    	 */
    	function baseMergeDeep(object, source, key, srcIndex, mergeFunc, customizer, stack) {
    	  var objValue = safeGet(object, key),
    	      srcValue = safeGet(source, key),
    	      stacked = stack.get(srcValue);

    	  if (stacked) {
    	    assignMergeValue(object, key, stacked);
    	    return;
    	  }
    	  var newValue = customizer
    	    ? customizer(objValue, srcValue, (key + ''), object, source, stack)
    	    : undefined;

    	  var isCommon = newValue === undefined;

    	  if (isCommon) {
    	    var isArr = isArray(srcValue),
    	        isBuff = !isArr && isBuffer(srcValue),
    	        isTyped = !isArr && !isBuff && isTypedArray(srcValue);

    	    newValue = srcValue;
    	    if (isArr || isBuff || isTyped) {
    	      if (isArray(objValue)) {
    	        newValue = objValue;
    	      }
    	      else if (isArrayLikeObject(objValue)) {
    	        newValue = copyArray(objValue);
    	      }
    	      else if (isBuff) {
    	        isCommon = false;
    	        newValue = cloneBuffer(srcValue, true);
    	      }
    	      else if (isTyped) {
    	        isCommon = false;
    	        newValue = cloneTypedArray(srcValue, true);
    	      }
    	      else {
    	        newValue = [];
    	      }
    	    }
    	    else if (isPlainObject(srcValue) || isArguments(srcValue)) {
    	      newValue = objValue;
    	      if (isArguments(objValue)) {
    	        newValue = toPlainObject(objValue);
    	      }
    	      else if (!isObject(objValue) || isFunction(objValue)) {
    	        newValue = initCloneObject(srcValue);
    	      }
    	    }
    	    else {
    	      isCommon = false;
    	    }
    	  }
    	  if (isCommon) {
    	    // Recursively merge objects and arrays (susceptible to call stack limits).
    	    stack.set(srcValue, newValue);
    	    mergeFunc(newValue, srcValue, srcIndex, customizer, stack);
    	    stack['delete'](srcValue);
    	  }
    	  assignMergeValue(object, key, newValue);
    	}

    	_baseMergeDeep = baseMergeDeep;
    	return _baseMergeDeep;
    }

    var _baseMerge;
    var hasRequired_baseMerge;

    function require_baseMerge () {
    	if (hasRequired_baseMerge) return _baseMerge;
    	hasRequired_baseMerge = 1;
    	var Stack = require_Stack(),
    	    assignMergeValue = require_assignMergeValue(),
    	    baseFor = require_baseFor(),
    	    baseMergeDeep = require_baseMergeDeep(),
    	    isObject = requireIsObject(),
    	    keysIn = requireKeysIn(),
    	    safeGet = require_safeGet();

    	/**
    	 * The base implementation of `_.merge` without support for multiple sources.
    	 *
    	 * @private
    	 * @param {Object} object The destination object.
    	 * @param {Object} source The source object.
    	 * @param {number} srcIndex The index of `source`.
    	 * @param {Function} [customizer] The function to customize merged values.
    	 * @param {Object} [stack] Tracks traversed source values and their merged
    	 *  counterparts.
    	 */
    	function baseMerge(object, source, srcIndex, customizer, stack) {
    	  if (object === source) {
    	    return;
    	  }
    	  baseFor(source, function(srcValue, key) {
    	    stack || (stack = new Stack);
    	    if (isObject(srcValue)) {
    	      baseMergeDeep(object, source, key, srcIndex, baseMerge, customizer, stack);
    	    }
    	    else {
    	      var newValue = customizer
    	        ? customizer(safeGet(object, key), srcValue, (key + ''), object, source, stack)
    	        : undefined;

    	      if (newValue === undefined) {
    	        newValue = srcValue;
    	      }
    	      assignMergeValue(object, key, newValue);
    	    }
    	  }, keysIn);
    	}

    	_baseMerge = baseMerge;
    	return _baseMerge;
    }

    var _createAssigner;
    var hasRequired_createAssigner;

    function require_createAssigner () {
    	if (hasRequired_createAssigner) return _createAssigner;
    	hasRequired_createAssigner = 1;
    	var baseRest = require_baseRest(),
    	    isIterateeCall = require_isIterateeCall();

    	/**
    	 * Creates a function like `_.assign`.
    	 *
    	 * @private
    	 * @param {Function} assigner The function to assign values.
    	 * @returns {Function} Returns the new assigner function.
    	 */
    	function createAssigner(assigner) {
    	  return baseRest(function(object, sources) {
    	    var index = -1,
    	        length = sources.length,
    	        customizer = length > 1 ? sources[length - 1] : undefined,
    	        guard = length > 2 ? sources[2] : undefined;

    	    customizer = (assigner.length > 3 && typeof customizer == 'function')
    	      ? (length--, customizer)
    	      : undefined;

    	    if (guard && isIterateeCall(sources[0], sources[1], guard)) {
    	      customizer = length < 3 ? undefined : customizer;
    	      length = 1;
    	    }
    	    object = Object(object);
    	    while (++index < length) {
    	      var source = sources[index];
    	      if (source) {
    	        assigner(object, source, index, customizer);
    	      }
    	    }
    	    return object;
    	  });
    	}

    	_createAssigner = createAssigner;
    	return _createAssigner;
    }

    var merge_1;
    var hasRequiredMerge;

    function requireMerge () {
    	if (hasRequiredMerge) return merge_1;
    	hasRequiredMerge = 1;
    	var baseMerge = require_baseMerge(),
    	    createAssigner = require_createAssigner();

    	/**
    	 * This method is like `_.assign` except that it recursively merges own and
    	 * inherited enumerable string keyed properties of source objects into the
    	 * destination object. Source properties that resolve to `undefined` are
    	 * skipped if a destination value exists. Array and plain object properties
    	 * are merged recursively. Other objects and value types are overridden by
    	 * assignment. Source objects are applied from left to right. Subsequent
    	 * sources overwrite property assignments of previous sources.
    	 *
    	 * **Note:** This method mutates `object`.
    	 *
    	 * @static
    	 * @memberOf _
    	 * @since 0.5.0
    	 * @category Object
    	 * @param {Object} object The destination object.
    	 * @param {...Object} [sources] The source objects.
    	 * @returns {Object} Returns `object`.
    	 * @example
    	 *
    	 * var object = {
    	 *   'a': [{ 'b': 2 }, { 'd': 4 }]
    	 * };
    	 *
    	 * var other = {
    	 *   'a': [{ 'c': 3 }, { 'e': 5 }]
    	 * };
    	 *
    	 * _.merge(object, other);
    	 * // => { 'a': [{ 'b': 2, 'c': 3 }, { 'd': 4, 'e': 5 }] }
    	 */
    	var merge = createAssigner(function(object, source, srcIndex) {
    	  baseMerge(object, source, srcIndex);
    	});

    	merge_1 = merge;
    	return merge_1;
    }

    /**
     * The base implementation of `_.lt` which doesn't coerce arguments.
     *
     * @private
     * @param {*} value The value to compare.
     * @param {*} other The other value to compare.
     * @returns {boolean} Returns `true` if `value` is less than `other`,
     *  else `false`.
     */

    var _baseLt;
    var hasRequired_baseLt;

    function require_baseLt () {
    	if (hasRequired_baseLt) return _baseLt;
    	hasRequired_baseLt = 1;
    	function baseLt(value, other) {
    	  return value < other;
    	}

    	_baseLt = baseLt;
    	return _baseLt;
    }

    var min_1;
    var hasRequiredMin;

    function requireMin () {
    	if (hasRequiredMin) return min_1;
    	hasRequiredMin = 1;
    	var baseExtremum = require_baseExtremum(),
    	    baseLt = require_baseLt(),
    	    identity = requireIdentity();

    	/**
    	 * Computes the minimum value of `array`. If `array` is empty or falsey,
    	 * `undefined` is returned.
    	 *
    	 * @static
    	 * @since 0.1.0
    	 * @memberOf _
    	 * @category Math
    	 * @param {Array} array The array to iterate over.
    	 * @returns {*} Returns the minimum value.
    	 * @example
    	 *
    	 * _.min([4, 2, 8, 6]);
    	 * // => 2
    	 *
    	 * _.min([]);
    	 * // => undefined
    	 */
    	function min(array) {
    	  return (array && array.length)
    	    ? baseExtremum(array, identity, baseLt)
    	    : undefined;
    	}

    	min_1 = min;
    	return min_1;
    }

    var minBy_1;
    var hasRequiredMinBy;

    function requireMinBy () {
    	if (hasRequiredMinBy) return minBy_1;
    	hasRequiredMinBy = 1;
    	var baseExtremum = require_baseExtremum(),
    	    baseIteratee = require_baseIteratee(),
    	    baseLt = require_baseLt();

    	/**
    	 * This method is like `_.min` except that it accepts `iteratee` which is
    	 * invoked for each element in `array` to generate the criterion by which
    	 * the value is ranked. The iteratee is invoked with one argument: (value).
    	 *
    	 * @static
    	 * @memberOf _
    	 * @since 4.0.0
    	 * @category Math
    	 * @param {Array} array The array to iterate over.
    	 * @param {Function} [iteratee=_.identity] The iteratee invoked per element.
    	 * @returns {*} Returns the minimum value.
    	 * @example
    	 *
    	 * var objects = [{ 'n': 1 }, { 'n': 2 }];
    	 *
    	 * _.minBy(objects, function(o) { return o.n; });
    	 * // => { 'n': 1 }
    	 *
    	 * // The `_.property` iteratee shorthand.
    	 * _.minBy(objects, 'n');
    	 * // => { 'n': 1 }
    	 */
    	function minBy(array, iteratee) {
    	  return (array && array.length)
    	    ? baseExtremum(array, baseIteratee(iteratee, 2), baseLt)
    	    : undefined;
    	}

    	minBy_1 = minBy;
    	return minBy_1;
    }

    var now_1;
    var hasRequiredNow;

    function requireNow () {
    	if (hasRequiredNow) return now_1;
    	hasRequiredNow = 1;
    	var root = require_root();

    	/**
    	 * Gets the timestamp of the number of milliseconds that have elapsed since
    	 * the Unix epoch (1 January 1970 00:00:00 UTC).
    	 *
    	 * @static
    	 * @memberOf _
    	 * @since 2.4.0
    	 * @category Date
    	 * @returns {number} Returns the timestamp.
    	 * @example
    	 *
    	 * _.defer(function(stamp) {
    	 *   console.log(_.now() - stamp);
    	 * }, _.now());
    	 * // => Logs the number of milliseconds it took for the deferred invocation.
    	 */
    	var now = function() {
    	  return root.Date.now();
    	};

    	now_1 = now;
    	return now_1;
    }

    var _baseSet;
    var hasRequired_baseSet;

    function require_baseSet () {
    	if (hasRequired_baseSet) return _baseSet;
    	hasRequired_baseSet = 1;
    	var assignValue = require_assignValue(),
    	    castPath = require_castPath(),
    	    isIndex = require_isIndex(),
    	    isObject = requireIsObject(),
    	    toKey = require_toKey();

    	/**
    	 * The base implementation of `_.set`.
    	 *
    	 * @private
    	 * @param {Object} object The object to modify.
    	 * @param {Array|string} path The path of the property to set.
    	 * @param {*} value The value to set.
    	 * @param {Function} [customizer] The function to customize path creation.
    	 * @returns {Object} Returns `object`.
    	 */
    	function baseSet(object, path, value, customizer) {
    	  if (!isObject(object)) {
    	    return object;
    	  }
    	  path = castPath(path, object);

    	  var index = -1,
    	      length = path.length,
    	      lastIndex = length - 1,
    	      nested = object;

    	  while (nested != null && ++index < length) {
    	    var key = toKey(path[index]),
    	        newValue = value;

    	    if (key === '__proto__' || key === 'constructor' || key === 'prototype') {
    	      return object;
    	    }

    	    if (index != lastIndex) {
    	      var objValue = nested[key];
    	      newValue = customizer ? customizer(objValue, key, nested) : undefined;
    	      if (newValue === undefined) {
    	        newValue = isObject(objValue)
    	          ? objValue
    	          : (isIndex(path[index + 1]) ? [] : {});
    	      }
    	    }
    	    assignValue(nested, key, newValue);
    	    nested = nested[key];
    	  }
    	  return object;
    	}

    	_baseSet = baseSet;
    	return _baseSet;
    }

    var _basePickBy;
    var hasRequired_basePickBy;

    function require_basePickBy () {
    	if (hasRequired_basePickBy) return _basePickBy;
    	hasRequired_basePickBy = 1;
    	var baseGet = require_baseGet(),
    	    baseSet = require_baseSet(),
    	    castPath = require_castPath();

    	/**
    	 * The base implementation of  `_.pickBy` without support for iteratee shorthands.
    	 *
    	 * @private
    	 * @param {Object} object The source object.
    	 * @param {string[]} paths The property paths to pick.
    	 * @param {Function} predicate The function invoked per property.
    	 * @returns {Object} Returns the new object.
    	 */
    	function basePickBy(object, paths, predicate) {
    	  var index = -1,
    	      length = paths.length,
    	      result = {};

    	  while (++index < length) {
    	    var path = paths[index],
    	        value = baseGet(object, path);

    	    if (predicate(value, path)) {
    	      baseSet(result, castPath(path, object), value);
    	    }
    	  }
    	  return result;
    	}

    	_basePickBy = basePickBy;
    	return _basePickBy;
    }

    var _basePick;
    var hasRequired_basePick;

    function require_basePick () {
    	if (hasRequired_basePick) return _basePick;
    	hasRequired_basePick = 1;
    	var basePickBy = require_basePickBy(),
    	    hasIn = requireHasIn();

    	/**
    	 * The base implementation of `_.pick` without support for individual
    	 * property identifiers.
    	 *
    	 * @private
    	 * @param {Object} object The source object.
    	 * @param {string[]} paths The property paths to pick.
    	 * @returns {Object} Returns the new object.
    	 */
    	function basePick(object, paths) {
    	  return basePickBy(object, paths, function(value, path) {
    	    return hasIn(object, path);
    	  });
    	}

    	_basePick = basePick;
    	return _basePick;
    }

    var _flatRest;
    var hasRequired_flatRest;

    function require_flatRest () {
    	if (hasRequired_flatRest) return _flatRest;
    	hasRequired_flatRest = 1;
    	var flatten = requireFlatten(),
    	    overRest = require_overRest(),
    	    setToString = require_setToString();

    	/**
    	 * A specialized version of `baseRest` which flattens the rest array.
    	 *
    	 * @private
    	 * @param {Function} func The function to apply a rest parameter to.
    	 * @returns {Function} Returns the new function.
    	 */
    	function flatRest(func) {
    	  return setToString(overRest(func, undefined, flatten), func + '');
    	}

    	_flatRest = flatRest;
    	return _flatRest;
    }

    var pick_1;
    var hasRequiredPick;

    function requirePick () {
    	if (hasRequiredPick) return pick_1;
    	hasRequiredPick = 1;
    	var basePick = require_basePick(),
    	    flatRest = require_flatRest();

    	/**
    	 * Creates an object composed of the picked `object` properties.
    	 *
    	 * @static
    	 * @since 0.1.0
    	 * @memberOf _
    	 * @category Object
    	 * @param {Object} object The source object.
    	 * @param {...(string|string[])} [paths] The property paths to pick.
    	 * @returns {Object} Returns the new object.
    	 * @example
    	 *
    	 * var object = { 'a': 1, 'b': '2', 'c': 3 };
    	 *
    	 * _.pick(object, ['a', 'c']);
    	 * // => { 'a': 1, 'c': 3 }
    	 */
    	var pick = flatRest(function(object, paths) {
    	  return object == null ? {} : basePick(object, paths);
    	});

    	pick_1 = pick;
    	return pick_1;
    }

    /* Built-in method references for those with the same name as other `lodash` methods. */

    var _baseRange;
    var hasRequired_baseRange;

    function require_baseRange () {
    	if (hasRequired_baseRange) return _baseRange;
    	hasRequired_baseRange = 1;
    	var nativeCeil = Math.ceil,
    	    nativeMax = Math.max;

    	/**
    	 * The base implementation of `_.range` and `_.rangeRight` which doesn't
    	 * coerce arguments.
    	 *
    	 * @private
    	 * @param {number} start The start of the range.
    	 * @param {number} end The end of the range.
    	 * @param {number} step The value to increment or decrement by.
    	 * @param {boolean} [fromRight] Specify iterating from right to left.
    	 * @returns {Array} Returns the range of numbers.
    	 */
    	function baseRange(start, end, step, fromRight) {
    	  var index = -1,
    	      length = nativeMax(nativeCeil((end - start) / (step || 1)), 0),
    	      result = Array(length);

    	  while (length--) {
    	    result[fromRight ? length : ++index] = start;
    	    start += step;
    	  }
    	  return result;
    	}

    	_baseRange = baseRange;
    	return _baseRange;
    }

    var _createRange;
    var hasRequired_createRange;

    function require_createRange () {
    	if (hasRequired_createRange) return _createRange;
    	hasRequired_createRange = 1;
    	var baseRange = require_baseRange(),
    	    isIterateeCall = require_isIterateeCall(),
    	    toFinite = requireToFinite();

    	/**
    	 * Creates a `_.range` or `_.rangeRight` function.
    	 *
    	 * @private
    	 * @param {boolean} [fromRight] Specify iterating from right to left.
    	 * @returns {Function} Returns the new range function.
    	 */
    	function createRange(fromRight) {
    	  return function(start, end, step) {
    	    if (step && typeof step != 'number' && isIterateeCall(start, end, step)) {
    	      end = step = undefined;
    	    }
    	    // Ensure the sign of `-0` is preserved.
    	    start = toFinite(start);
    	    if (end === undefined) {
    	      end = start;
    	      start = 0;
    	    } else {
    	      end = toFinite(end);
    	    }
    	    step = step === undefined ? (start < end ? 1 : -1) : toFinite(step);
    	    return baseRange(start, end, step, fromRight);
    	  };
    	}

    	_createRange = createRange;
    	return _createRange;
    }

    var range_1;
    var hasRequiredRange;

    function requireRange () {
    	if (hasRequiredRange) return range_1;
    	hasRequiredRange = 1;
    	var createRange = require_createRange();

    	/**
    	 * Creates an array of numbers (positive and/or negative) progressing from
    	 * `start` up to, but not including, `end`. A step of `-1` is used if a negative
    	 * `start` is specified without an `end` or `step`. If `end` is not specified,
    	 * it's set to `start` with `start` then set to `0`.
    	 *
    	 * **Note:** JavaScript follows the IEEE-754 standard for resolving
    	 * floating-point values which can produce unexpected results.
    	 *
    	 * @static
    	 * @since 0.1.0
    	 * @memberOf _
    	 * @category Util
    	 * @param {number} [start=0] The start of the range.
    	 * @param {number} end The end of the range.
    	 * @param {number} [step=1] The value to increment or decrement by.
    	 * @returns {Array} Returns the range of numbers.
    	 * @see _.inRange, _.rangeRight
    	 * @example
    	 *
    	 * _.range(4);
    	 * // => [0, 1, 2, 3]
    	 *
    	 * _.range(-4);
    	 * // => [0, -1, -2, -3]
    	 *
    	 * _.range(1, 5);
    	 * // => [1, 2, 3, 4]
    	 *
    	 * _.range(0, 20, 5);
    	 * // => [0, 5, 10, 15]
    	 *
    	 * _.range(0, -4, -1);
    	 * // => [0, -1, -2, -3]
    	 *
    	 * _.range(1, 4, 0);
    	 * // => [1, 1, 1]
    	 *
    	 * _.range(0);
    	 * // => []
    	 */
    	var range = createRange();

    	range_1 = range;
    	return range_1;
    }

    /**
     * The base implementation of `_.sortBy` which uses `comparer` to define the
     * sort order of `array` and replaces criteria objects with their corresponding
     * values.
     *
     * @private
     * @param {Array} array The array to sort.
     * @param {Function} comparer The function to define sort order.
     * @returns {Array} Returns `array`.
     */

    var _baseSortBy;
    var hasRequired_baseSortBy;

    function require_baseSortBy () {
    	if (hasRequired_baseSortBy) return _baseSortBy;
    	hasRequired_baseSortBy = 1;
    	function baseSortBy(array, comparer) {
    	  var length = array.length;

    	  array.sort(comparer);
    	  while (length--) {
    	    array[length] = array[length].value;
    	  }
    	  return array;
    	}

    	_baseSortBy = baseSortBy;
    	return _baseSortBy;
    }

    var _compareAscending;
    var hasRequired_compareAscending;

    function require_compareAscending () {
    	if (hasRequired_compareAscending) return _compareAscending;
    	hasRequired_compareAscending = 1;
    	var isSymbol = requireIsSymbol();

    	/**
    	 * Compares values to sort them in ascending order.
    	 *
    	 * @private
    	 * @param {*} value The value to compare.
    	 * @param {*} other The other value to compare.
    	 * @returns {number} Returns the sort order indicator for `value`.
    	 */
    	function compareAscending(value, other) {
    	  if (value !== other) {
    	    var valIsDefined = value !== undefined,
    	        valIsNull = value === null,
    	        valIsReflexive = value === value,
    	        valIsSymbol = isSymbol(value);

    	    var othIsDefined = other !== undefined,
    	        othIsNull = other === null,
    	        othIsReflexive = other === other,
    	        othIsSymbol = isSymbol(other);

    	    if ((!othIsNull && !othIsSymbol && !valIsSymbol && value > other) ||
    	        (valIsSymbol && othIsDefined && othIsReflexive && !othIsNull && !othIsSymbol) ||
    	        (valIsNull && othIsDefined && othIsReflexive) ||
    	        (!valIsDefined && othIsReflexive) ||
    	        !valIsReflexive) {
    	      return 1;
    	    }
    	    if ((!valIsNull && !valIsSymbol && !othIsSymbol && value < other) ||
    	        (othIsSymbol && valIsDefined && valIsReflexive && !valIsNull && !valIsSymbol) ||
    	        (othIsNull && valIsDefined && valIsReflexive) ||
    	        (!othIsDefined && valIsReflexive) ||
    	        !othIsReflexive) {
    	      return -1;
    	    }
    	  }
    	  return 0;
    	}

    	_compareAscending = compareAscending;
    	return _compareAscending;
    }

    var _compareMultiple;
    var hasRequired_compareMultiple;

    function require_compareMultiple () {
    	if (hasRequired_compareMultiple) return _compareMultiple;
    	hasRequired_compareMultiple = 1;
    	var compareAscending = require_compareAscending();

    	/**
    	 * Used by `_.orderBy` to compare multiple properties of a value to another
    	 * and stable sort them.
    	 *
    	 * If `orders` is unspecified, all values are sorted in ascending order. Otherwise,
    	 * specify an order of "desc" for descending or "asc" for ascending sort order
    	 * of corresponding values.
    	 *
    	 * @private
    	 * @param {Object} object The object to compare.
    	 * @param {Object} other The other object to compare.
    	 * @param {boolean[]|string[]} orders The order to sort by for each property.
    	 * @returns {number} Returns the sort order indicator for `object`.
    	 */
    	function compareMultiple(object, other, orders) {
    	  var index = -1,
    	      objCriteria = object.criteria,
    	      othCriteria = other.criteria,
    	      length = objCriteria.length,
    	      ordersLength = orders.length;

    	  while (++index < length) {
    	    var result = compareAscending(objCriteria[index], othCriteria[index]);
    	    if (result) {
    	      if (index >= ordersLength) {
    	        return result;
    	      }
    	      var order = orders[index];
    	      return result * (order == 'desc' ? -1 : 1);
    	    }
    	  }
    	  // Fixes an `Array#sort` bug in the JS engine embedded in Adobe applications
    	  // that causes it, under certain circumstances, to provide the same value for
    	  // `object` and `other`. See https://github.com/jashkenas/underscore/pull/1247
    	  // for more details.
    	  //
    	  // This also ensures a stable sort in V8 and other engines.
    	  // See https://bugs.chromium.org/p/v8/issues/detail?id=90 for more details.
    	  return object.index - other.index;
    	}

    	_compareMultiple = compareMultiple;
    	return _compareMultiple;
    }

    var _baseOrderBy;
    var hasRequired_baseOrderBy;

    function require_baseOrderBy () {
    	if (hasRequired_baseOrderBy) return _baseOrderBy;
    	hasRequired_baseOrderBy = 1;
    	var arrayMap = require_arrayMap(),
    	    baseGet = require_baseGet(),
    	    baseIteratee = require_baseIteratee(),
    	    baseMap = require_baseMap(),
    	    baseSortBy = require_baseSortBy(),
    	    baseUnary = require_baseUnary(),
    	    compareMultiple = require_compareMultiple(),
    	    identity = requireIdentity(),
    	    isArray = requireIsArray();

    	/**
    	 * The base implementation of `_.orderBy` without param guards.
    	 *
    	 * @private
    	 * @param {Array|Object} collection The collection to iterate over.
    	 * @param {Function[]|Object[]|string[]} iteratees The iteratees to sort by.
    	 * @param {string[]} orders The sort orders of `iteratees`.
    	 * @returns {Array} Returns the new sorted array.
    	 */
    	function baseOrderBy(collection, iteratees, orders) {
    	  if (iteratees.length) {
    	    iteratees = arrayMap(iteratees, function(iteratee) {
    	      if (isArray(iteratee)) {
    	        return function(value) {
    	          return baseGet(value, iteratee.length === 1 ? iteratee[0] : iteratee);
    	        }
    	      }
    	      return iteratee;
    	    });
    	  } else {
    	    iteratees = [identity];
    	  }

    	  var index = -1;
    	  iteratees = arrayMap(iteratees, baseUnary(baseIteratee));

    	  var result = baseMap(collection, function(value, key, collection) {
    	    var criteria = arrayMap(iteratees, function(iteratee) {
    	      return iteratee(value);
    	    });
    	    return { 'criteria': criteria, 'index': ++index, 'value': value };
    	  });

    	  return baseSortBy(result, function(object, other) {
    	    return compareMultiple(object, other, orders);
    	  });
    	}

    	_baseOrderBy = baseOrderBy;
    	return _baseOrderBy;
    }

    var sortBy_1;
    var hasRequiredSortBy;

    function requireSortBy () {
    	if (hasRequiredSortBy) return sortBy_1;
    	hasRequiredSortBy = 1;
    	var baseFlatten = require_baseFlatten(),
    	    baseOrderBy = require_baseOrderBy(),
    	    baseRest = require_baseRest(),
    	    isIterateeCall = require_isIterateeCall();

    	/**
    	 * Creates an array of elements, sorted in ascending order by the results of
    	 * running each element in a collection thru each iteratee. This method
    	 * performs a stable sort, that is, it preserves the original sort order of
    	 * equal elements. The iteratees are invoked with one argument: (value).
    	 *
    	 * @static
    	 * @memberOf _
    	 * @since 0.1.0
    	 * @category Collection
    	 * @param {Array|Object} collection The collection to iterate over.
    	 * @param {...(Function|Function[])} [iteratees=[_.identity]]
    	 *  The iteratees to sort by.
    	 * @returns {Array} Returns the new sorted array.
    	 * @example
    	 *
    	 * var users = [
    	 *   { 'user': 'fred',   'age': 48 },
    	 *   { 'user': 'barney', 'age': 36 },
    	 *   { 'user': 'fred',   'age': 30 },
    	 *   { 'user': 'barney', 'age': 34 }
    	 * ];
    	 *
    	 * _.sortBy(users, [function(o) { return o.user; }]);
    	 * // => objects for [['barney', 36], ['barney', 34], ['fred', 48], ['fred', 30]]
    	 *
    	 * _.sortBy(users, ['user', 'age']);
    	 * // => objects for [['barney', 34], ['barney', 36], ['fred', 30], ['fred', 48]]
    	 */
    	var sortBy = baseRest(function(collection, iteratees) {
    	  if (collection == null) {
    	    return [];
    	  }
    	  var length = iteratees.length;
    	  if (length > 1 && isIterateeCall(collection, iteratees[0], iteratees[1])) {
    	    iteratees = [];
    	  } else if (length > 2 && isIterateeCall(iteratees[0], iteratees[1], iteratees[2])) {
    	    iteratees = [iteratees[0]];
    	  }
    	  return baseOrderBy(collection, baseFlatten(iteratees, 1), []);
    	});

    	sortBy_1 = sortBy;
    	return sortBy_1;
    }

    var uniqueId_1;
    var hasRequiredUniqueId;

    function requireUniqueId () {
    	if (hasRequiredUniqueId) return uniqueId_1;
    	hasRequiredUniqueId = 1;
    	var toString = requireToString();

    	/** Used to generate unique IDs. */
    	var idCounter = 0;

    	/**
    	 * Generates a unique ID. If `prefix` is given, the ID is appended to it.
    	 *
    	 * @static
    	 * @since 0.1.0
    	 * @memberOf _
    	 * @category Util
    	 * @param {string} [prefix=''] The value to prefix the ID with.
    	 * @returns {string} Returns the unique ID.
    	 * @example
    	 *
    	 * _.uniqueId('contact_');
    	 * // => 'contact_104'
    	 *
    	 * _.uniqueId();
    	 * // => '105'
    	 */
    	function uniqueId(prefix) {
    	  var id = ++idCounter;
    	  return toString(prefix) + id;
    	}

    	uniqueId_1 = uniqueId;
    	return uniqueId_1;
    }

    /**
     * This base implementation of `_.zipObject` which assigns values using `assignFunc`.
     *
     * @private
     * @param {Array} props The property identifiers.
     * @param {Array} values The property values.
     * @param {Function} assignFunc The function to assign values.
     * @returns {Object} Returns the new object.
     */

    var _baseZipObject;
    var hasRequired_baseZipObject;

    function require_baseZipObject () {
    	if (hasRequired_baseZipObject) return _baseZipObject;
    	hasRequired_baseZipObject = 1;
    	function baseZipObject(props, values, assignFunc) {
    	  var index = -1,
    	      length = props.length,
    	      valsLength = values.length,
    	      result = {};

    	  while (++index < length) {
    	    var value = index < valsLength ? values[index] : undefined;
    	    assignFunc(result, props[index], value);
    	  }
    	  return result;
    	}

    	_baseZipObject = baseZipObject;
    	return _baseZipObject;
    }

    var zipObject_1;
    var hasRequiredZipObject;

    function requireZipObject () {
    	if (hasRequiredZipObject) return zipObject_1;
    	hasRequiredZipObject = 1;
    	var assignValue = require_assignValue(),
    	    baseZipObject = require_baseZipObject();

    	/**
    	 * This method is like `_.fromPairs` except that it accepts two arrays,
    	 * one of property identifiers and one of corresponding values.
    	 *
    	 * @static
    	 * @memberOf _
    	 * @since 0.4.0
    	 * @category Array
    	 * @param {Array} [props=[]] The property identifiers.
    	 * @param {Array} [values=[]] The property values.
    	 * @returns {Object} Returns the new object.
    	 * @example
    	 *
    	 * _.zipObject(['a', 'b'], [1, 2]);
    	 * // => { 'a': 1, 'b': 2 }
    	 */
    	function zipObject(props, values) {
    	  return baseZipObject(props || [], values || [], assignValue);
    	}

    	zipObject_1 = zipObject;
    	return zipObject_1;
    }

    /* global window */

    var lodash;

    if (typeof commonjsRequire === "function") {
      try {
        lodash = {
          cloneDeep: requireCloneDeep(),
          constant: requireConstant(),
          defaults: requireDefaults(),
          each: requireEach(),
          filter: requireFilter(),
          find: requireFind(),
          flatten: requireFlatten(),
          forEach: requireForEach(),
          forIn: requireForIn(),
          has:  requireHas(),
          isUndefined: requireIsUndefined(),
          last: requireLast(),
          map: requireMap(),
          mapValues: requireMapValues(),
          max: requireMax(),
          merge: requireMerge(),
          min: requireMin(),
          minBy: requireMinBy(),
          now: requireNow(),
          pick: requirePick(),
          range: requireRange(),
          reduce: requireReduce(),
          sortBy: requireSortBy(),
          uniqueId: requireUniqueId(),
          values: requireValues(),
          zipObject: requireZipObject(),
        };
      } catch (e) {
        // continue regardless of error
      }
    }

    if (!lodash) {
      lodash = window._;
    }

    var lodash_1 = lodash;

    /*
     * Simple doubly linked list implementation derived from Cormen, et al.,
     * "Introduction to Algorithms".
     */

    var list = List$1;

    function List$1() {
      var sentinel = {};
      sentinel._next = sentinel._prev = sentinel;
      this._sentinel = sentinel;
    }

    List$1.prototype.dequeue = function() {
      var sentinel = this._sentinel;
      var entry = sentinel._prev;
      if (entry !== sentinel) {
        unlink(entry);
        return entry;
      }
    };

    List$1.prototype.enqueue = function(entry) {
      var sentinel = this._sentinel;
      if (entry._prev && entry._next) {
        unlink(entry);
      }
      entry._next = sentinel._next;
      sentinel._next._prev = entry;
      sentinel._next = entry;
      entry._prev = sentinel;
    };

    List$1.prototype.toString = function() {
      var strs = [];
      var sentinel = this._sentinel;
      var curr = sentinel._prev;
      while (curr !== sentinel) {
        strs.push(JSON.stringify(curr, filterOutLinks));
        curr = curr._prev;
      }
      return "[" + strs.join(", ") + "]";
    };

    function unlink(entry) {
      entry._prev._next = entry._next;
      entry._next._prev = entry._prev;
      delete entry._next;
      delete entry._prev;
    }

    function filterOutLinks(k, v) {
      if (k !== "_next" && k !== "_prev") {
        return v;
      }
    }

    var _$n = lodash_1;
    var Graph$8 = graphlib_1.Graph;
    var List = list;

    /*
     * A greedy heuristic for finding a feedback arc set for a graph. A feedback
     * arc set is a set of edges that can be removed to make a graph acyclic.
     * The algorithm comes from: P. Eades, X. Lin, and W. F. Smyth, "A fast and
     * effective heuristic for the feedback arc set problem." This implementation
     * adjusts that from the paper to allow for weighted edges.
     */
    var greedyFas = greedyFAS$1;

    var DEFAULT_WEIGHT_FN = _$n.constant(1);

    function greedyFAS$1(g, weightFn) {
      if (g.nodeCount() <= 1) {
        return [];
      }
      var state = buildState(g, weightFn || DEFAULT_WEIGHT_FN);
      var results = doGreedyFAS(state.graph, state.buckets, state.zeroIdx);

      // Expand multi-edges
      return _$n.flatten(_$n.map(results, function(e) {
        return g.outEdges(e.v, e.w);
      }), true);
    }

    function doGreedyFAS(g, buckets, zeroIdx) {
      var results = [];
      var sources = buckets[buckets.length - 1];
      var sinks = buckets[0];

      var entry;
      while (g.nodeCount()) {
        while ((entry = sinks.dequeue()))   { removeNode(g, buckets, zeroIdx, entry); }
        while ((entry = sources.dequeue())) { removeNode(g, buckets, zeroIdx, entry); }
        if (g.nodeCount()) {
          for (var i = buckets.length - 2; i > 0; --i) {
            entry = buckets[i].dequeue();
            if (entry) {
              results = results.concat(removeNode(g, buckets, zeroIdx, entry, true));
              break;
            }
          }
        }
      }

      return results;
    }

    function removeNode(g, buckets, zeroIdx, entry, collectPredecessors) {
      var results = collectPredecessors ? [] : undefined;

      _$n.forEach(g.inEdges(entry.v), function(edge) {
        var weight = g.edge(edge);
        var uEntry = g.node(edge.v);

        if (collectPredecessors) {
          results.push({ v: edge.v, w: edge.w });
        }

        uEntry.out -= weight;
        assignBucket(buckets, zeroIdx, uEntry);
      });

      _$n.forEach(g.outEdges(entry.v), function(edge) {
        var weight = g.edge(edge);
        var w = edge.w;
        var wEntry = g.node(w);
        wEntry["in"] -= weight;
        assignBucket(buckets, zeroIdx, wEntry);
      });

      g.removeNode(entry.v);

      return results;
    }

    function buildState(g, weightFn) {
      var fasGraph = new Graph$8();
      var maxIn = 0;
      var maxOut = 0;

      _$n.forEach(g.nodes(), function(v) {
        fasGraph.setNode(v, { v: v, "in": 0, out: 0 });
      });

      // Aggregate weights on nodes, but also sum the weights across multi-edges
      // into a single edge for the fasGraph.
      _$n.forEach(g.edges(), function(e) {
        var prevWeight = fasGraph.edge(e.v, e.w) || 0;
        var weight = weightFn(e);
        var edgeWeight = prevWeight + weight;
        fasGraph.setEdge(e.v, e.w, edgeWeight);
        maxOut = Math.max(maxOut, fasGraph.node(e.v).out += weight);
        maxIn  = Math.max(maxIn,  fasGraph.node(e.w)["in"]  += weight);
      });

      var buckets = _$n.range(maxOut + maxIn + 3).map(function() { return new List(); });
      var zeroIdx = maxIn + 1;

      _$n.forEach(fasGraph.nodes(), function(v) {
        assignBucket(buckets, zeroIdx, fasGraph.node(v));
      });

      return { graph: fasGraph, buckets: buckets, zeroIdx: zeroIdx };
    }

    function assignBucket(buckets, zeroIdx, entry) {
      if (!entry.out) {
        buckets[0].enqueue(entry);
      } else if (!entry["in"]) {
        buckets[buckets.length - 1].enqueue(entry);
      } else {
        buckets[entry.out - entry["in"] + zeroIdx].enqueue(entry);
      }
    }

    var _$m = lodash_1;
    var greedyFAS = greedyFas;

    var acyclic$1 = {
      run: run$2,
      undo: undo$2
    };

    function run$2(g) {
      var fas = (g.graph().acyclicer === "greedy"
        ? greedyFAS(g, weightFn(g))
        : dfsFAS(g));
      _$m.forEach(fas, function(e) {
        var label = g.edge(e);
        g.removeEdge(e);
        label.forwardName = e.name;
        label.reversed = true;
        g.setEdge(e.w, e.v, label, _$m.uniqueId("rev"));
      });

      function weightFn(g) {
        return function(e) {
          return g.edge(e).weight;
        };
      }
    }

    function dfsFAS(g) {
      var fas = [];
      var stack = {};
      var visited = {};

      function dfs(v) {
        if (_$m.has(visited, v)) {
          return;
        }
        visited[v] = true;
        stack[v] = true;
        _$m.forEach(g.outEdges(v), function(e) {
          if (_$m.has(stack, e.w)) {
            fas.push(e);
          } else {
            dfs(e.w);
          }
        });
        delete stack[v];
      }

      _$m.forEach(g.nodes(), dfs);
      return fas;
    }

    function undo$2(g) {
      _$m.forEach(g.edges(), function(e) {
        var label = g.edge(e);
        if (label.reversed) {
          g.removeEdge(e);

          var forwardName = label.forwardName;
          delete label.reversed;
          delete label.forwardName;
          g.setEdge(e.w, e.v, label, forwardName);
        }
      });
    }

    /* eslint "no-console": off */

    var _$l = lodash_1;
    var Graph$7 = graphlib_1.Graph;

    var util$a = {
      addDummyNode: addDummyNode,
      simplify: simplify$1,
      asNonCompoundGraph: asNonCompoundGraph,
      successorWeights: successorWeights,
      predecessorWeights: predecessorWeights,
      intersectRect: intersectRect,
      buildLayerMatrix: buildLayerMatrix,
      normalizeRanks: normalizeRanks$1,
      removeEmptyRanks: removeEmptyRanks$1,
      addBorderNode: addBorderNode$1,
      maxRank: maxRank,
      partition: partition,
      time: time,
      notime: notime
    };

    /*
     * Adds a dummy node to the graph and return v.
     */
    function addDummyNode(g, type, attrs, name) {
      var v;
      do {
        v = _$l.uniqueId(name);
      } while (g.hasNode(v));

      attrs.dummy = type;
      g.setNode(v, attrs);
      return v;
    }

    /*
     * Returns a new graph with only simple edges. Handles aggregation of data
     * associated with multi-edges.
     */
    function simplify$1(g) {
      var simplified = new Graph$7().setGraph(g.graph());
      _$l.forEach(g.nodes(), function(v) { simplified.setNode(v, g.node(v)); });
      _$l.forEach(g.edges(), function(e) {
        var simpleLabel = simplified.edge(e.v, e.w) || { weight: 0, minlen: 1 };
        var label = g.edge(e);
        simplified.setEdge(e.v, e.w, {
          weight: simpleLabel.weight + label.weight,
          minlen: Math.max(simpleLabel.minlen, label.minlen)
        });
      });
      return simplified;
    }

    function asNonCompoundGraph(g) {
      var simplified = new Graph$7({ multigraph: g.isMultigraph() }).setGraph(g.graph());
      _$l.forEach(g.nodes(), function(v) {
        if (!g.children(v).length) {
          simplified.setNode(v, g.node(v));
        }
      });
      _$l.forEach(g.edges(), function(e) {
        simplified.setEdge(e, g.edge(e));
      });
      return simplified;
    }

    function successorWeights(g) {
      var weightMap = _$l.map(g.nodes(), function(v) {
        var sucs = {};
        _$l.forEach(g.outEdges(v), function(e) {
          sucs[e.w] = (sucs[e.w] || 0) + g.edge(e).weight;
        });
        return sucs;
      });
      return _$l.zipObject(g.nodes(), weightMap);
    }

    function predecessorWeights(g) {
      var weightMap = _$l.map(g.nodes(), function(v) {
        var preds = {};
        _$l.forEach(g.inEdges(v), function(e) {
          preds[e.v] = (preds[e.v] || 0) + g.edge(e).weight;
        });
        return preds;
      });
      return _$l.zipObject(g.nodes(), weightMap);
    }

    /*
     * Finds where a line starting at point ({x, y}) would intersect a rectangle
     * ({x, y, width, height}) if it were pointing at the rectangle's center.
     */
    function intersectRect(rect, point) {
      var x = rect.x;
      var y = rect.y;

      // Rectangle intersection algorithm from:
      // http://math.stackexchange.com/questions/108113/find-edge-between-two-boxes
      var dx = point.x - x;
      var dy = point.y - y;
      var w = rect.width / 2;
      var h = rect.height / 2;

      if (!dx && !dy) {
        throw new Error("Not possible to find intersection inside of the rectangle");
      }

      var sx, sy;
      if (Math.abs(dy) * w > Math.abs(dx) * h) {
        // Intersection is top or bottom of rect.
        if (dy < 0) {
          h = -h;
        }
        sx = h * dx / dy;
        sy = h;
      } else {
        // Intersection is left or right of rect.
        if (dx < 0) {
          w = -w;
        }
        sx = w;
        sy = w * dy / dx;
      }

      return { x: x + sx, y: y + sy };
    }

    /*
     * Given a DAG with each node assigned "rank" and "order" properties, this
     * function will produce a matrix with the ids of each node.
     */
    function buildLayerMatrix(g) {
      var layering = _$l.map(_$l.range(maxRank(g) + 1), function() { return []; });
      _$l.forEach(g.nodes(), function(v) {
        var node = g.node(v);
        var rank = node.rank;
        if (!_$l.isUndefined(rank)) {
          layering[rank][node.order] = v;
        }
      });
      return layering;
    }

    /*
     * Adjusts the ranks for all nodes in the graph such that all nodes v have
     * rank(v) >= 0 and at least one node w has rank(w) = 0.
     */
    function normalizeRanks$1(g) {
      var min = _$l.min(_$l.map(g.nodes(), function(v) { return g.node(v).rank; }));
      _$l.forEach(g.nodes(), function(v) {
        var node = g.node(v);
        if (_$l.has(node, "rank")) {
          node.rank -= min;
        }
      });
    }

    function removeEmptyRanks$1(g) {
      // Ranks may not start at 0, so we need to offset them
      var offset = _$l.min(_$l.map(g.nodes(), function(v) { return g.node(v).rank; }));

      var layers = [];
      _$l.forEach(g.nodes(), function(v) {
        var rank = g.node(v).rank - offset;
        if (!layers[rank]) {
          layers[rank] = [];
        }
        layers[rank].push(v);
      });

      var delta = 0;
      var nodeRankFactor = g.graph().nodeRankFactor;
      _$l.forEach(layers, function(vs, i) {
        if (_$l.isUndefined(vs) && i % nodeRankFactor !== 0) {
          --delta;
        } else if (delta) {
          _$l.forEach(vs, function(v) { g.node(v).rank += delta; });
        }
      });
    }

    function addBorderNode$1(g, prefix, rank, order) {
      var node = {
        width: 0,
        height: 0
      };
      if (arguments.length >= 4) {
        node.rank = rank;
        node.order = order;
      }
      return addDummyNode(g, "border", node, prefix);
    }

    function maxRank(g) {
      return _$l.max(_$l.map(g.nodes(), function(v) {
        var rank = g.node(v).rank;
        if (!_$l.isUndefined(rank)) {
          return rank;
        }
      }));
    }

    /*
     * Partition a collection into two groups: `lhs` and `rhs`. If the supplied
     * function returns true for an entry it goes into `lhs`. Otherwise it goes
     * into `rhs.
     */
    function partition(collection, fn) {
      var result = { lhs: [], rhs: [] };
      _$l.forEach(collection, function(value) {
        if (fn(value)) {
          result.lhs.push(value);
        } else {
          result.rhs.push(value);
        }
      });
      return result;
    }

    /*
     * Returns a new function that wraps `fn` with a timer. The wrapper logs the
     * time it takes to execute the function.
     */
    function time(name, fn) {
      var start = _$l.now();
      try {
        return fn();
      } finally {
        console.log(name + " time: " + (_$l.now() - start) + "ms");
      }
    }

    function notime(name, fn) {
      return fn();
    }

    var _$k = lodash_1;
    var util$9 = util$a;

    var normalize$1 = {
      run: run$1,
      undo: undo$1
    };

    /*
     * Breaks any long edges in the graph into short segments that span 1 layer
     * each. This operation is undoable with the denormalize function.
     *
     * Pre-conditions:
     *
     *    1. The input graph is a DAG.
     *    2. Each node in the graph has a "rank" property.
     *
     * Post-condition:
     *
     *    1. All edges in the graph have a length of 1.
     *    2. Dummy nodes are added where edges have been split into segments.
     *    3. The graph is augmented with a "dummyChains" attribute which contains
     *       the first dummy in each chain of dummy nodes produced.
     */
    function run$1(g) {
      g.graph().dummyChains = [];
      _$k.forEach(g.edges(), function(edge) { normalizeEdge(g, edge); });
    }

    function normalizeEdge(g, e) {
      var v = e.v;
      var vRank = g.node(v).rank;
      var w = e.w;
      var wRank = g.node(w).rank;
      var name = e.name;
      var edgeLabel = g.edge(e);
      var labelRank = edgeLabel.labelRank;

      if (wRank === vRank + 1) return;

      g.removeEdge(e);

      var dummy, attrs, i;
      for (i = 0, ++vRank; vRank < wRank; ++i, ++vRank) {
        edgeLabel.points = [];
        attrs = {
          width: 0, height: 0,
          edgeLabel: edgeLabel, edgeObj: e,
          rank: vRank
        };
        dummy = util$9.addDummyNode(g, "edge", attrs, "_d");
        if (vRank === labelRank) {
          attrs.width = edgeLabel.width;
          attrs.height = edgeLabel.height;
          attrs.dummy = "edge-label";
          attrs.labelpos = edgeLabel.labelpos;
        }
        g.setEdge(v, dummy, { weight: edgeLabel.weight }, name);
        if (i === 0) {
          g.graph().dummyChains.push(dummy);
        }
        v = dummy;
      }

      g.setEdge(v, w, { weight: edgeLabel.weight }, name);
    }

    function undo$1(g) {
      _$k.forEach(g.graph().dummyChains, function(v) {
        var node = g.node(v);
        var origLabel = node.edgeLabel;
        var w;
        g.setEdge(node.edgeObj, origLabel);
        while (node.dummy) {
          w = g.successors(v)[0];
          g.removeNode(v);
          origLabel.points.push({ x: node.x, y: node.y });
          if (node.dummy === "edge-label") {
            origLabel.x = node.x;
            origLabel.y = node.y;
            origLabel.width = node.width;
            origLabel.height = node.height;
          }
          v = w;
          node = g.node(v);
        }
      });
    }

    var _$j = lodash_1;

    var util$8 = {
      longestPath: longestPath$1,
      slack: slack$2
    };

    /*
     * Initializes ranks for the input graph using the longest path algorithm. This
     * algorithm scales well and is fast in practice, it yields rather poor
     * solutions. Nodes are pushed to the lowest layer possible, leaving the bottom
     * ranks wide and leaving edges longer than necessary. However, due to its
     * speed, this algorithm is good for getting an initial ranking that can be fed
     * into other algorithms.
     *
     * This algorithm does not normalize layers because it will be used by other
     * algorithms in most cases. If using this algorithm directly, be sure to
     * run normalize at the end.
     *
     * Pre-conditions:
     *
     *    1. Input graph is a DAG.
     *    2. Input graph node labels can be assigned properties.
     *
     * Post-conditions:
     *
     *    1. Each node will be assign an (unnormalized) "rank" property.
     */
    function longestPath$1(g) {
      var visited = {};

      function dfs(v) {
        var label = g.node(v);
        if (_$j.has(visited, v)) {
          return label.rank;
        }
        visited[v] = true;

        var rank = _$j.min(_$j.map(g.outEdges(v), function(e) {
          return dfs(e.w) - g.edge(e).minlen;
        }));

        if (rank === Number.POSITIVE_INFINITY || // return value of _.map([]) for Lodash 3
            rank === undefined || // return value of _.map([]) for Lodash 4
            rank === null) { // return value of _.map([null])
          rank = 0;
        }

        return (label.rank = rank);
      }

      _$j.forEach(g.sources(), dfs);
    }

    /*
     * Returns the amount of slack for the given edge. The slack is defined as the
     * difference between the length of the edge and its minimum length.
     */
    function slack$2(g, e) {
      return g.node(e.w).rank - g.node(e.v).rank - g.edge(e).minlen;
    }

    var _$i = lodash_1;
    var Graph$6 = graphlib_1.Graph;
    var slack$1 = util$8.slack;

    var feasibleTree_1 = feasibleTree$2;

    /*
     * Constructs a spanning tree with tight edges and adjusted the input node's
     * ranks to achieve this. A tight edge is one that is has a length that matches
     * its "minlen" attribute.
     *
     * The basic structure for this function is derived from Gansner, et al., "A
     * Technique for Drawing Directed Graphs."
     *
     * Pre-conditions:
     *
     *    1. Graph must be a DAG.
     *    2. Graph must be connected.
     *    3. Graph must have at least one node.
     *    5. Graph nodes must have been previously assigned a "rank" property that
     *       respects the "minlen" property of incident edges.
     *    6. Graph edges must have a "minlen" property.
     *
     * Post-conditions:
     *
     *    - Graph nodes will have their rank adjusted to ensure that all edges are
     *      tight.
     *
     * Returns a tree (undirected graph) that is constructed using only "tight"
     * edges.
     */
    function feasibleTree$2(g) {
      var t = new Graph$6({ directed: false });

      // Choose arbitrary node from which to start our tree
      var start = g.nodes()[0];
      var size = g.nodeCount();
      t.setNode(start, {});

      var edge, delta;
      while (tightTree(t, g) < size) {
        edge = findMinSlackEdge(t, g);
        delta = t.hasNode(edge.v) ? slack$1(g, edge) : -slack$1(g, edge);
        shiftRanks(t, g, delta);
      }

      return t;
    }

    /*
     * Finds a maximal tree of tight edges and returns the number of nodes in the
     * tree.
     */
    function tightTree(t, g) {
      function dfs(v) {
        _$i.forEach(g.nodeEdges(v), function(e) {
          var edgeV = e.v,
            w = (v === edgeV) ? e.w : edgeV;
          if (!t.hasNode(w) && !slack$1(g, e)) {
            t.setNode(w, {});
            t.setEdge(v, w, {});
            dfs(w);
          }
        });
      }

      _$i.forEach(t.nodes(), dfs);
      return t.nodeCount();
    }

    /*
     * Finds the edge with the smallest slack that is incident on tree and returns
     * it.
     */
    function findMinSlackEdge(t, g) {
      return _$i.minBy(g.edges(), function(e) {
        if (t.hasNode(e.v) !== t.hasNode(e.w)) {
          return slack$1(g, e);
        }
      });
    }

    function shiftRanks(t, g, delta) {
      _$i.forEach(t.nodes(), function(v) {
        g.node(v).rank += delta;
      });
    }

    var _$h = lodash_1;
    var feasibleTree$1 = feasibleTree_1;
    var slack = util$8.slack;
    var initRank = util$8.longestPath;
    var preorder = graphlib_1.alg.preorder;
    var postorder$1 = graphlib_1.alg.postorder;
    var simplify = util$a.simplify;

    var networkSimplex_1 = networkSimplex$1;

    // Expose some internals for testing purposes
    networkSimplex$1.initLowLimValues = initLowLimValues;
    networkSimplex$1.initCutValues = initCutValues;
    networkSimplex$1.calcCutValue = calcCutValue;
    networkSimplex$1.leaveEdge = leaveEdge;
    networkSimplex$1.enterEdge = enterEdge;
    networkSimplex$1.exchangeEdges = exchangeEdges;

    /*
     * The network simplex algorithm assigns ranks to each node in the input graph
     * and iteratively improves the ranking to reduce the length of edges.
     *
     * Preconditions:
     *
     *    1. The input graph must be a DAG.
     *    2. All nodes in the graph must have an object value.
     *    3. All edges in the graph must have "minlen" and "weight" attributes.
     *
     * Postconditions:
     *
     *    1. All nodes in the graph will have an assigned "rank" attribute that has
     *       been optimized by the network simplex algorithm. Ranks start at 0.
     *
     *
     * A rough sketch of the algorithm is as follows:
     *
     *    1. Assign initial ranks to each node. We use the longest path algorithm,
     *       which assigns ranks to the lowest position possible. In general this
     *       leads to very wide bottom ranks and unnecessarily long edges.
     *    2. Construct a feasible tight tree. A tight tree is one such that all
     *       edges in the tree have no slack (difference between length of edge
     *       and minlen for the edge). This by itself greatly improves the assigned
     *       rankings by shorting edges.
     *    3. Iteratively find edges that have negative cut values. Generally a
     *       negative cut value indicates that the edge could be removed and a new
     *       tree edge could be added to produce a more compact graph.
     *
     * Much of the algorithms here are derived from Gansner, et al., "A Technique
     * for Drawing Directed Graphs." The structure of the file roughly follows the
     * structure of the overall algorithm.
     */
    function networkSimplex$1(g) {
      g = simplify(g);
      initRank(g);
      var t = feasibleTree$1(g);
      initLowLimValues(t);
      initCutValues(t, g);

      var e, f;
      while ((e = leaveEdge(t))) {
        f = enterEdge(t, g, e);
        exchangeEdges(t, g, e, f);
      }
    }

    /*
     * Initializes cut values for all edges in the tree.
     */
    function initCutValues(t, g) {
      var vs = postorder$1(t, t.nodes());
      vs = vs.slice(0, vs.length - 1);
      _$h.forEach(vs, function(v) {
        assignCutValue(t, g, v);
      });
    }

    function assignCutValue(t, g, child) {
      var childLab = t.node(child);
      var parent = childLab.parent;
      t.edge(child, parent).cutvalue = calcCutValue(t, g, child);
    }

    /*
     * Given the tight tree, its graph, and a child in the graph calculate and
     * return the cut value for the edge between the child and its parent.
     */
    function calcCutValue(t, g, child) {
      var childLab = t.node(child);
      var parent = childLab.parent;
      // True if the child is on the tail end of the edge in the directed graph
      var childIsTail = true;
      // The graph's view of the tree edge we're inspecting
      var graphEdge = g.edge(child, parent);
      // The accumulated cut value for the edge between this node and its parent
      var cutValue = 0;

      if (!graphEdge) {
        childIsTail = false;
        graphEdge = g.edge(parent, child);
      }

      cutValue = graphEdge.weight;

      _$h.forEach(g.nodeEdges(child), function(e) {
        var isOutEdge = e.v === child,
          other = isOutEdge ? e.w : e.v;

        if (other !== parent) {
          var pointsToHead = isOutEdge === childIsTail,
            otherWeight = g.edge(e).weight;

          cutValue += pointsToHead ? otherWeight : -otherWeight;
          if (isTreeEdge(t, child, other)) {
            var otherCutValue = t.edge(child, other).cutvalue;
            cutValue += pointsToHead ? -otherCutValue : otherCutValue;
          }
        }
      });

      return cutValue;
    }

    function initLowLimValues(tree, root) {
      if (arguments.length < 2) {
        root = tree.nodes()[0];
      }
      dfsAssignLowLim(tree, {}, 1, root);
    }

    function dfsAssignLowLim(tree, visited, nextLim, v, parent) {
      var low = nextLim;
      var label = tree.node(v);

      visited[v] = true;
      _$h.forEach(tree.neighbors(v), function(w) {
        if (!_$h.has(visited, w)) {
          nextLim = dfsAssignLowLim(tree, visited, nextLim, w, v);
        }
      });

      label.low = low;
      label.lim = nextLim++;
      if (parent) {
        label.parent = parent;
      } else {
        // TODO should be able to remove this when we incrementally update low lim
        delete label.parent;
      }

      return nextLim;
    }

    function leaveEdge(tree) {
      return _$h.find(tree.edges(), function(e) {
        return tree.edge(e).cutvalue < 0;
      });
    }

    function enterEdge(t, g, edge) {
      var v = edge.v;
      var w = edge.w;

      // For the rest of this function we assume that v is the tail and w is the
      // head, so if we don't have this edge in the graph we should flip it to
      // match the correct orientation.
      if (!g.hasEdge(v, w)) {
        v = edge.w;
        w = edge.v;
      }

      var vLabel = t.node(v);
      var wLabel = t.node(w);
      var tailLabel = vLabel;
      var flip = false;

      // If the root is in the tail of the edge then we need to flip the logic that
      // checks for the head and tail nodes in the candidates function below.
      if (vLabel.lim > wLabel.lim) {
        tailLabel = wLabel;
        flip = true;
      }

      var candidates = _$h.filter(g.edges(), function(edge) {
        return flip === isDescendant(t, t.node(edge.v), tailLabel) &&
               flip !== isDescendant(t, t.node(edge.w), tailLabel);
      });

      return _$h.minBy(candidates, function(edge) { return slack(g, edge); });
    }

    function exchangeEdges(t, g, e, f) {
      var v = e.v;
      var w = e.w;
      t.removeEdge(v, w);
      t.setEdge(f.v, f.w, {});
      initLowLimValues(t);
      initCutValues(t, g);
      updateRanks(t, g);
    }

    function updateRanks(t, g) {
      var root = _$h.find(t.nodes(), function(v) { return !g.node(v).parent; });
      var vs = preorder(t, root);
      vs = vs.slice(1);
      _$h.forEach(vs, function(v) {
        var parent = t.node(v).parent,
          edge = g.edge(v, parent),
          flipped = false;

        if (!edge) {
          edge = g.edge(parent, v);
          flipped = true;
        }

        g.node(v).rank = g.node(parent).rank + (flipped ? edge.minlen : -edge.minlen);
      });
    }

    /*
     * Returns true if the edge is in the tree.
     */
    function isTreeEdge(tree, u, v) {
      return tree.hasEdge(u, v);
    }

    /*
     * Returns true if the specified node is descendant of the root node per the
     * assigned low and lim attributes in the tree.
     */
    function isDescendant(tree, vLabel, rootLabel) {
      return rootLabel.low <= vLabel.lim && vLabel.lim <= rootLabel.lim;
    }

    var rankUtil = util$8;
    var longestPath = rankUtil.longestPath;
    var feasibleTree = feasibleTree_1;
    var networkSimplex = networkSimplex_1;

    var rank_1 = rank$1;

    /*
     * Assigns a rank to each node in the input graph that respects the "minlen"
     * constraint specified on edges between nodes.
     *
     * This basic structure is derived from Gansner, et al., "A Technique for
     * Drawing Directed Graphs."
     *
     * Pre-conditions:
     *
     *    1. Graph must be a connected DAG
     *    2. Graph nodes must be objects
     *    3. Graph edges must have "weight" and "minlen" attributes
     *
     * Post-conditions:
     *
     *    1. Graph nodes will have a "rank" attribute based on the results of the
     *       algorithm. Ranks can start at any index (including negative), we'll
     *       fix them up later.
     */
    function rank$1(g) {
      switch(g.graph().ranker) {
      case "network-simplex": networkSimplexRanker(g); break;
      case "tight-tree": tightTreeRanker(g); break;
      case "longest-path": longestPathRanker(g); break;
      default: networkSimplexRanker(g);
      }
    }

    // A fast and simple ranker, but results are far from optimal.
    var longestPathRanker = longestPath;

    function tightTreeRanker(g) {
      longestPath(g);
      feasibleTree(g);
    }

    function networkSimplexRanker(g) {
      networkSimplex(g);
    }

    var _$g = lodash_1;

    var parentDummyChains_1 = parentDummyChains$1;

    function parentDummyChains$1(g) {
      var postorderNums = postorder(g);

      _$g.forEach(g.graph().dummyChains, function(v) {
        var node = g.node(v);
        var edgeObj = node.edgeObj;
        var pathData = findPath(g, postorderNums, edgeObj.v, edgeObj.w);
        var path = pathData.path;
        var lca = pathData.lca;
        var pathIdx = 0;
        var pathV = path[pathIdx];
        var ascending = true;

        while (v !== edgeObj.w) {
          node = g.node(v);

          if (ascending) {
            while ((pathV = path[pathIdx]) !== lca &&
                   g.node(pathV).maxRank < node.rank) {
              pathIdx++;
            }

            if (pathV === lca) {
              ascending = false;
            }
          }

          if (!ascending) {
            while (pathIdx < path.length - 1 &&
                   g.node(pathV = path[pathIdx + 1]).minRank <= node.rank) {
              pathIdx++;
            }
            pathV = path[pathIdx];
          }

          g.setParent(v, pathV);
          v = g.successors(v)[0];
        }
      });
    }

    // Find a path from v to w through the lowest common ancestor (LCA). Return the
    // full path and the LCA.
    function findPath(g, postorderNums, v, w) {
      var vPath = [];
      var wPath = [];
      var low = Math.min(postorderNums[v].low, postorderNums[w].low);
      var lim = Math.max(postorderNums[v].lim, postorderNums[w].lim);
      var parent;
      var lca;

      // Traverse up from v to find the LCA
      parent = v;
      do {
        parent = g.parent(parent);
        vPath.push(parent);
      } while (parent &&
               (postorderNums[parent].low > low || lim > postorderNums[parent].lim));
      lca = parent;

      // Traverse from w to LCA
      parent = w;
      while ((parent = g.parent(parent)) !== lca) {
        wPath.push(parent);
      }

      return { path: vPath.concat(wPath.reverse()), lca: lca };
    }

    function postorder(g) {
      var result = {};
      var lim = 0;

      function dfs(v) {
        var low = lim;
        _$g.forEach(g.children(v), dfs);
        result[v] = { low: low, lim: lim++ };
      }
      _$g.forEach(g.children(), dfs);

      return result;
    }

    var _$f = lodash_1;
    var util$7 = util$a;

    var nestingGraph$1 = {
      run: run,
      cleanup: cleanup
    };

    /*
     * A nesting graph creates dummy nodes for the tops and bottoms of subgraphs,
     * adds appropriate edges to ensure that all cluster nodes are placed between
     * these boundries, and ensures that the graph is connected.
     *
     * In addition we ensure, through the use of the minlen property, that nodes
     * and subgraph border nodes to not end up on the same rank.
     *
     * Preconditions:
     *
     *    1. Input graph is a DAG
     *    2. Nodes in the input graph has a minlen attribute
     *
     * Postconditions:
     *
     *    1. Input graph is connected.
     *    2. Dummy nodes are added for the tops and bottoms of subgraphs.
     *    3. The minlen attribute for nodes is adjusted to ensure nodes do not
     *       get placed on the same rank as subgraph border nodes.
     *
     * The nesting graph idea comes from Sander, "Layout of Compound Directed
     * Graphs."
     */
    function run(g) {
      var root = util$7.addDummyNode(g, "root", {}, "_root");
      var depths = treeDepths(g);
      var height = _$f.max(_$f.values(depths)) - 1; // Note: depths is an Object not an array
      var nodeSep = 2 * height + 1;

      g.graph().nestingRoot = root;

      // Multiply minlen by nodeSep to align nodes on non-border ranks.
      _$f.forEach(g.edges(), function(e) { g.edge(e).minlen *= nodeSep; });

      // Calculate a weight that is sufficient to keep subgraphs vertically compact
      var weight = sumWeights(g) + 1;

      // Create border nodes and link them up
      _$f.forEach(g.children(), function(child) {
        dfs(g, root, nodeSep, weight, height, depths, child);
      });

      // Save the multiplier for node layers for later removal of empty border
      // layers.
      g.graph().nodeRankFactor = nodeSep;
    }

    function dfs(g, root, nodeSep, weight, height, depths, v) {
      var children = g.children(v);
      if (!children.length) {
        if (v !== root) {
          g.setEdge(root, v, { weight: 0, minlen: nodeSep });
        }
        return;
      }

      var top = util$7.addBorderNode(g, "_bt");
      var bottom = util$7.addBorderNode(g, "_bb");
      var label = g.node(v);

      g.setParent(top, v);
      label.borderTop = top;
      g.setParent(bottom, v);
      label.borderBottom = bottom;

      _$f.forEach(children, function(child) {
        dfs(g, root, nodeSep, weight, height, depths, child);

        var childNode = g.node(child);
        var childTop = childNode.borderTop ? childNode.borderTop : child;
        var childBottom = childNode.borderBottom ? childNode.borderBottom : child;
        var thisWeight = childNode.borderTop ? weight : 2 * weight;
        var minlen = childTop !== childBottom ? 1 : height - depths[v] + 1;

        g.setEdge(top, childTop, {
          weight: thisWeight,
          minlen: minlen,
          nestingEdge: true
        });

        g.setEdge(childBottom, bottom, {
          weight: thisWeight,
          minlen: minlen,
          nestingEdge: true
        });
      });

      if (!g.parent(v)) {
        g.setEdge(root, top, { weight: 0, minlen: height + depths[v] });
      }
    }

    function treeDepths(g) {
      var depths = {};
      function dfs(v, depth) {
        var children = g.children(v);
        if (children && children.length) {
          _$f.forEach(children, function(child) {
            dfs(child, depth + 1);
          });
        }
        depths[v] = depth;
      }
      _$f.forEach(g.children(), function(v) { dfs(v, 1); });
      return depths;
    }

    function sumWeights(g) {
      return _$f.reduce(g.edges(), function(acc, e) {
        return acc + g.edge(e).weight;
      }, 0);
    }

    function cleanup(g) {
      var graphLabel = g.graph();
      g.removeNode(graphLabel.nestingRoot);
      delete graphLabel.nestingRoot;
      _$f.forEach(g.edges(), function(e) {
        var edge = g.edge(e);
        if (edge.nestingEdge) {
          g.removeEdge(e);
        }
      });
    }

    var _$e = lodash_1;
    var util$6 = util$a;

    var addBorderSegments_1 = addBorderSegments$1;

    function addBorderSegments$1(g) {
      function dfs(v) {
        var children = g.children(v);
        var node = g.node(v);
        if (children.length) {
          _$e.forEach(children, dfs);
        }

        if (_$e.has(node, "minRank")) {
          node.borderLeft = [];
          node.borderRight = [];
          for (var rank = node.minRank, maxRank = node.maxRank + 1;
            rank < maxRank;
            ++rank) {
            addBorderNode(g, "borderLeft", "_bl", v, node, rank);
            addBorderNode(g, "borderRight", "_br", v, node, rank);
          }
        }
      }

      _$e.forEach(g.children(), dfs);
    }

    function addBorderNode(g, prop, prefix, sg, sgNode, rank) {
      var label = { width: 0, height: 0, rank: rank, borderType: prop };
      var prev = sgNode[prop][rank - 1];
      var curr = util$6.addDummyNode(g, "border", label, prefix);
      sgNode[prop][rank] = curr;
      g.setParent(curr, sg);
      if (prev) {
        g.setEdge(prev, curr, { weight: 1 });
      }
    }

    var _$d = lodash_1;

    var coordinateSystem$1 = {
      adjust: adjust,
      undo: undo
    };

    function adjust(g) {
      var rankDir = g.graph().rankdir.toLowerCase();
      if (rankDir === "lr" || rankDir === "rl") {
        swapWidthHeight(g);
      }
    }

    function undo(g) {
      var rankDir = g.graph().rankdir.toLowerCase();
      if (rankDir === "bt" || rankDir === "rl") {
        reverseY(g);
      }

      if (rankDir === "lr" || rankDir === "rl") {
        swapXY(g);
        swapWidthHeight(g);
      }
    }

    function swapWidthHeight(g) {
      _$d.forEach(g.nodes(), function(v) { swapWidthHeightOne(g.node(v)); });
      _$d.forEach(g.edges(), function(e) { swapWidthHeightOne(g.edge(e)); });
    }

    function swapWidthHeightOne(attrs) {
      var w = attrs.width;
      attrs.width = attrs.height;
      attrs.height = w;
    }

    function reverseY(g) {
      _$d.forEach(g.nodes(), function(v) { reverseYOne(g.node(v)); });

      _$d.forEach(g.edges(), function(e) {
        var edge = g.edge(e);
        _$d.forEach(edge.points, reverseYOne);
        if (_$d.has(edge, "y")) {
          reverseYOne(edge);
        }
      });
    }

    function reverseYOne(attrs) {
      attrs.y = -attrs.y;
    }

    function swapXY(g) {
      _$d.forEach(g.nodes(), function(v) { swapXYOne(g.node(v)); });

      _$d.forEach(g.edges(), function(e) {
        var edge = g.edge(e);
        _$d.forEach(edge.points, swapXYOne);
        if (_$d.has(edge, "x")) {
          swapXYOne(edge);
        }
      });
    }

    function swapXYOne(attrs) {
      var x = attrs.x;
      attrs.x = attrs.y;
      attrs.y = x;
    }

    var _$c = lodash_1;

    var initOrder_1 = initOrder$1;

    /*
     * Assigns an initial order value for each node by performing a DFS search
     * starting from nodes in the first rank. Nodes are assigned an order in their
     * rank as they are first visited.
     *
     * This approach comes from Gansner, et al., "A Technique for Drawing Directed
     * Graphs."
     *
     * Returns a layering matrix with an array per layer and each layer sorted by
     * the order of its nodes.
     */
    function initOrder$1(g) {
      var visited = {};
      var simpleNodes = _$c.filter(g.nodes(), function(v) {
        return !g.children(v).length;
      });
      var maxRank = _$c.max(_$c.map(simpleNodes, function(v) { return g.node(v).rank; }));
      var layers = _$c.map(_$c.range(maxRank + 1), function() { return []; });

      function dfs(v) {
        if (_$c.has(visited, v)) return;
        visited[v] = true;
        var node = g.node(v);
        layers[node.rank].push(v);
        _$c.forEach(g.successors(v), dfs);
      }

      var orderedVs = _$c.sortBy(simpleNodes, function(v) { return g.node(v).rank; });
      _$c.forEach(orderedVs, dfs);

      return layers;
    }

    var _$b = lodash_1;

    var crossCount_1 = crossCount$1;

    /*
     * A function that takes a layering (an array of layers, each with an array of
     * ordererd nodes) and a graph and returns a weighted crossing count.
     *
     * Pre-conditions:
     *
     *    1. Input graph must be simple (not a multigraph), directed, and include
     *       only simple edges.
     *    2. Edges in the input graph must have assigned weights.
     *
     * Post-conditions:
     *
     *    1. The graph and layering matrix are left unchanged.
     *
     * This algorithm is derived from Barth, et al., "Bilayer Cross Counting."
     */
    function crossCount$1(g, layering) {
      var cc = 0;
      for (var i = 1; i < layering.length; ++i) {
        cc += twoLayerCrossCount(g, layering[i-1], layering[i]);
      }
      return cc;
    }

    function twoLayerCrossCount(g, northLayer, southLayer) {
      // Sort all of the edges between the north and south layers by their position
      // in the north layer and then the south. Map these edges to the position of
      // their head in the south layer.
      var southPos = _$b.zipObject(southLayer,
        _$b.map(southLayer, function (v, i) { return i; }));
      var southEntries = _$b.flatten(_$b.map(northLayer, function(v) {
        return _$b.sortBy(_$b.map(g.outEdges(v), function(e) {
          return { pos: southPos[e.w], weight: g.edge(e).weight };
        }), "pos");
      }), true);

      // Build the accumulator tree
      var firstIndex = 1;
      while (firstIndex < southLayer.length) firstIndex <<= 1;
      var treeSize = 2 * firstIndex - 1;
      firstIndex -= 1;
      var tree = _$b.map(new Array(treeSize), function() { return 0; });

      // Calculate the weighted crossings
      var cc = 0;
      _$b.forEach(southEntries.forEach(function(entry) {
        var index = entry.pos + firstIndex;
        tree[index] += entry.weight;
        var weightSum = 0;
        while (index > 0) {
          if (index % 2) {
            weightSum += tree[index + 1];
          }
          index = (index - 1) >> 1;
          tree[index] += entry.weight;
        }
        cc += entry.weight * weightSum;
      }));

      return cc;
    }

    var _$a = lodash_1;

    var barycenter_1 = barycenter$1;

    function barycenter$1(g, movable) {
      return _$a.map(movable, function(v) {
        var inV = g.inEdges(v);
        if (!inV.length) {
          return { v: v };
        } else {
          var result = _$a.reduce(inV, function(acc, e) {
            var edge = g.edge(e),
              nodeU = g.node(e.v);
            return {
              sum: acc.sum + (edge.weight * nodeU.order),
              weight: acc.weight + edge.weight
            };
          }, { sum: 0, weight: 0 });

          return {
            v: v,
            barycenter: result.sum / result.weight,
            weight: result.weight
          };
        }
      });
    }

    var _$9 = lodash_1;

    var resolveConflicts_1 = resolveConflicts$1;

    /*
     * Given a list of entries of the form {v, barycenter, weight} and a
     * constraint graph this function will resolve any conflicts between the
     * constraint graph and the barycenters for the entries. If the barycenters for
     * an entry would violate a constraint in the constraint graph then we coalesce
     * the nodes in the conflict into a new node that respects the contraint and
     * aggregates barycenter and weight information.
     *
     * This implementation is based on the description in Forster, "A Fast and
     * Simple Hueristic for Constrained Two-Level Crossing Reduction," thought it
     * differs in some specific details.
     *
     * Pre-conditions:
     *
     *    1. Each entry has the form {v, barycenter, weight}, or if the node has
     *       no barycenter, then {v}.
     *
     * Returns:
     *
     *    A new list of entries of the form {vs, i, barycenter, weight}. The list
     *    `vs` may either be a singleton or it may be an aggregation of nodes
     *    ordered such that they do not violate constraints from the constraint
     *    graph. The property `i` is the lowest original index of any of the
     *    elements in `vs`.
     */
    function resolveConflicts$1(entries, cg) {
      var mappedEntries = {};
      _$9.forEach(entries, function(entry, i) {
        var tmp = mappedEntries[entry.v] = {
          indegree: 0,
          "in": [],
          out: [],
          vs: [entry.v],
          i: i
        };
        if (!_$9.isUndefined(entry.barycenter)) {
          tmp.barycenter = entry.barycenter;
          tmp.weight = entry.weight;
        }
      });

      _$9.forEach(cg.edges(), function(e) {
        var entryV = mappedEntries[e.v];
        var entryW = mappedEntries[e.w];
        if (!_$9.isUndefined(entryV) && !_$9.isUndefined(entryW)) {
          entryW.indegree++;
          entryV.out.push(mappedEntries[e.w]);
        }
      });

      var sourceSet = _$9.filter(mappedEntries, function(entry) {
        return !entry.indegree;
      });

      return doResolveConflicts(sourceSet);
    }

    function doResolveConflicts(sourceSet) {
      var entries = [];

      function handleIn(vEntry) {
        return function(uEntry) {
          if (uEntry.merged) {
            return;
          }
          if (_$9.isUndefined(uEntry.barycenter) ||
              _$9.isUndefined(vEntry.barycenter) ||
              uEntry.barycenter >= vEntry.barycenter) {
            mergeEntries(vEntry, uEntry);
          }
        };
      }

      function handleOut(vEntry) {
        return function(wEntry) {
          wEntry["in"].push(vEntry);
          if (--wEntry.indegree === 0) {
            sourceSet.push(wEntry);
          }
        };
      }

      while (sourceSet.length) {
        var entry = sourceSet.pop();
        entries.push(entry);
        _$9.forEach(entry["in"].reverse(), handleIn(entry));
        _$9.forEach(entry.out, handleOut(entry));
      }

      return _$9.map(_$9.filter(entries, function(entry) { return !entry.merged; }),
        function(entry) {
          return _$9.pick(entry, ["vs", "i", "barycenter", "weight"]);
        });

    }

    function mergeEntries(target, source) {
      var sum = 0;
      var weight = 0;

      if (target.weight) {
        sum += target.barycenter * target.weight;
        weight += target.weight;
      }

      if (source.weight) {
        sum += source.barycenter * source.weight;
        weight += source.weight;
      }

      target.vs = source.vs.concat(target.vs);
      target.barycenter = sum / weight;
      target.weight = weight;
      target.i = Math.min(source.i, target.i);
      source.merged = true;
    }

    var _$8 = lodash_1;
    var util$5 = util$a;

    var sort_1 = sort$1;

    function sort$1(entries, biasRight) {
      var parts = util$5.partition(entries, function(entry) {
        return _$8.has(entry, "barycenter");
      });
      var sortable = parts.lhs,
        unsortable = _$8.sortBy(parts.rhs, function(entry) { return -entry.i; }),
        vs = [],
        sum = 0,
        weight = 0,
        vsIndex = 0;

      sortable.sort(compareWithBias(!!biasRight));

      vsIndex = consumeUnsortable(vs, unsortable, vsIndex);

      _$8.forEach(sortable, function (entry) {
        vsIndex += entry.vs.length;
        vs.push(entry.vs);
        sum += entry.barycenter * entry.weight;
        weight += entry.weight;
        vsIndex = consumeUnsortable(vs, unsortable, vsIndex);
      });

      var result = { vs: _$8.flatten(vs, true) };
      if (weight) {
        result.barycenter = sum / weight;
        result.weight = weight;
      }
      return result;
    }

    function consumeUnsortable(vs, unsortable, index) {
      var last;
      while (unsortable.length && (last = _$8.last(unsortable)).i <= index) {
        unsortable.pop();
        vs.push(last.vs);
        index++;
      }
      return index;
    }

    function compareWithBias(bias) {
      return function(entryV, entryW) {
        if (entryV.barycenter < entryW.barycenter) {
          return -1;
        } else if (entryV.barycenter > entryW.barycenter) {
          return 1;
        }

        return !bias ? entryV.i - entryW.i : entryW.i - entryV.i;
      };
    }

    var _$7 = lodash_1;
    var barycenter = barycenter_1;
    var resolveConflicts = resolveConflicts_1;
    var sort = sort_1;

    var sortSubgraph_1 = sortSubgraph$1;

    function sortSubgraph$1(g, v, cg, biasRight) {
      var movable = g.children(v);
      var node = g.node(v);
      var bl = node ? node.borderLeft : undefined;
      var br = node ? node.borderRight: undefined;
      var subgraphs = {};

      if (bl) {
        movable = _$7.filter(movable, function(w) {
          return w !== bl && w !== br;
        });
      }

      var barycenters = barycenter(g, movable);
      _$7.forEach(barycenters, function(entry) {
        if (g.children(entry.v).length) {
          var subgraphResult = sortSubgraph$1(g, entry.v, cg, biasRight);
          subgraphs[entry.v] = subgraphResult;
          if (_$7.has(subgraphResult, "barycenter")) {
            mergeBarycenters(entry, subgraphResult);
          }
        }
      });

      var entries = resolveConflicts(barycenters, cg);
      expandSubgraphs(entries, subgraphs);

      var result = sort(entries, biasRight);

      if (bl) {
        result.vs = _$7.flatten([bl, result.vs, br], true);
        if (g.predecessors(bl).length) {
          var blPred = g.node(g.predecessors(bl)[0]),
            brPred = g.node(g.predecessors(br)[0]);
          if (!_$7.has(result, "barycenter")) {
            result.barycenter = 0;
            result.weight = 0;
          }
          result.barycenter = (result.barycenter * result.weight +
                               blPred.order + brPred.order) / (result.weight + 2);
          result.weight += 2;
        }
      }

      return result;
    }

    function expandSubgraphs(entries, subgraphs) {
      _$7.forEach(entries, function(entry) {
        entry.vs = _$7.flatten(entry.vs.map(function(v) {
          if (subgraphs[v]) {
            return subgraphs[v].vs;
          }
          return v;
        }), true);
      });
    }

    function mergeBarycenters(target, other) {
      if (!_$7.isUndefined(target.barycenter)) {
        target.barycenter = (target.barycenter * target.weight +
                             other.barycenter * other.weight) /
                            (target.weight + other.weight);
        target.weight += other.weight;
      } else {
        target.barycenter = other.barycenter;
        target.weight = other.weight;
      }
    }

    var _$6 = lodash_1;
    var Graph$5 = graphlib_1.Graph;

    var buildLayerGraph_1 = buildLayerGraph$1;

    /*
     * Constructs a graph that can be used to sort a layer of nodes. The graph will
     * contain all base and subgraph nodes from the request layer in their original
     * hierarchy and any edges that are incident on these nodes and are of the type
     * requested by the "relationship" parameter.
     *
     * Nodes from the requested rank that do not have parents are assigned a root
     * node in the output graph, which is set in the root graph attribute. This
     * makes it easy to walk the hierarchy of movable nodes during ordering.
     *
     * Pre-conditions:
     *
     *    1. Input graph is a DAG
     *    2. Base nodes in the input graph have a rank attribute
     *    3. Subgraph nodes in the input graph has minRank and maxRank attributes
     *    4. Edges have an assigned weight
     *
     * Post-conditions:
     *
     *    1. Output graph has all nodes in the movable rank with preserved
     *       hierarchy.
     *    2. Root nodes in the movable layer are made children of the node
     *       indicated by the root attribute of the graph.
     *    3. Non-movable nodes incident on movable nodes, selected by the
     *       relationship parameter, are included in the graph (without hierarchy).
     *    4. Edges incident on movable nodes, selected by the relationship
     *       parameter, are added to the output graph.
     *    5. The weights for copied edges are aggregated as need, since the output
     *       graph is not a multi-graph.
     */
    function buildLayerGraph$1(g, rank, relationship) {
      var root = createRootNode(g),
        result = new Graph$5({ compound: true }).setGraph({ root: root })
          .setDefaultNodeLabel(function(v) { return g.node(v); });

      _$6.forEach(g.nodes(), function(v) {
        var node = g.node(v),
          parent = g.parent(v);

        if (node.rank === rank || node.minRank <= rank && rank <= node.maxRank) {
          result.setNode(v);
          result.setParent(v, parent || root);

          // This assumes we have only short edges!
          _$6.forEach(g[relationship](v), function(e) {
            var u = e.v === v ? e.w : e.v,
              edge = result.edge(u, v),
              weight = !_$6.isUndefined(edge) ? edge.weight : 0;
            result.setEdge(u, v, { weight: g.edge(e).weight + weight });
          });

          if (_$6.has(node, "minRank")) {
            result.setNode(v, {
              borderLeft: node.borderLeft[rank],
              borderRight: node.borderRight[rank]
            });
          }
        }
      });

      return result;
    }

    function createRootNode(g) {
      var v;
      while (g.hasNode((v = _$6.uniqueId("_root"))));
      return v;
    }

    var _$5 = lodash_1;

    var addSubgraphConstraints_1 = addSubgraphConstraints$1;

    function addSubgraphConstraints$1(g, cg, vs) {
      var prev = {},
        rootPrev;

      _$5.forEach(vs, function(v) {
        var child = g.parent(v),
          parent,
          prevChild;
        while (child) {
          parent = g.parent(child);
          if (parent) {
            prevChild = prev[parent];
            prev[parent] = child;
          } else {
            prevChild = rootPrev;
            rootPrev = child;
          }
          if (prevChild && prevChild !== child) {
            cg.setEdge(prevChild, child);
            return;
          }
          child = parent;
        }
      });

      /*
      function dfs(v) {
        var children = v ? g.children(v) : g.children();
        if (children.length) {
          var min = Number.POSITIVE_INFINITY,
              subgraphs = [];
          _.each(children, function(child) {
            var childMin = dfs(child);
            if (g.children(child).length) {
              subgraphs.push({ v: child, order: childMin });
            }
            min = Math.min(min, childMin);
          });
          _.reduce(_.sortBy(subgraphs, "order"), function(prev, curr) {
            cg.setEdge(prev.v, curr.v);
            return curr;
          });
          return min;
        }
        return g.node(v).order;
      }
      dfs(undefined);
      */
    }

    var _$4 = lodash_1;
    var initOrder = initOrder_1;
    var crossCount = crossCount_1;
    var sortSubgraph = sortSubgraph_1;
    var buildLayerGraph = buildLayerGraph_1;
    var addSubgraphConstraints = addSubgraphConstraints_1;
    var Graph$4 = graphlib_1.Graph;
    var util$4 = util$a;

    var order_1 = order$1;

    /*
     * Applies heuristics to minimize edge crossings in the graph and sets the best
     * order solution as an order attribute on each node.
     *
     * Pre-conditions:
     *
     *    1. Graph must be DAG
     *    2. Graph nodes must be objects with a "rank" attribute
     *    3. Graph edges must have the "weight" attribute
     *
     * Post-conditions:
     *
     *    1. Graph nodes will have an "order" attribute based on the results of the
     *       algorithm.
     */
    function order$1(g) {
      var maxRank = util$4.maxRank(g),
        downLayerGraphs = buildLayerGraphs(g, _$4.range(1, maxRank + 1), "inEdges"),
        upLayerGraphs = buildLayerGraphs(g, _$4.range(maxRank - 1, -1, -1), "outEdges");

      var layering = initOrder(g);
      assignOrder(g, layering);

      var bestCC = Number.POSITIVE_INFINITY,
        best;

      for (var i = 0, lastBest = 0; lastBest < 4; ++i, ++lastBest) {
        sweepLayerGraphs(i % 2 ? downLayerGraphs : upLayerGraphs, i % 4 >= 2);

        layering = util$4.buildLayerMatrix(g);
        var cc = crossCount(g, layering);
        if (cc < bestCC) {
          lastBest = 0;
          best = _$4.cloneDeep(layering);
          bestCC = cc;
        }
      }

      assignOrder(g, best);
    }

    function buildLayerGraphs(g, ranks, relationship) {
      return _$4.map(ranks, function(rank) {
        return buildLayerGraph(g, rank, relationship);
      });
    }

    function sweepLayerGraphs(layerGraphs, biasRight) {
      var cg = new Graph$4();
      _$4.forEach(layerGraphs, function(lg) {
        var root = lg.graph().root;
        var sorted = sortSubgraph(lg, root, cg, biasRight);
        _$4.forEach(sorted.vs, function(v, i) {
          lg.node(v).order = i;
        });
        addSubgraphConstraints(lg, cg, sorted.vs);
      });
    }

    function assignOrder(g, layering) {
      _$4.forEach(layering, function(layer) {
        _$4.forEach(layer, function(v, i) {
          g.node(v).order = i;
        });
      });
    }

    var _$3 = lodash_1;
    var Graph$3 = graphlib_1.Graph;
    var util$3 = util$a;

    /*
     * This module provides coordinate assignment based on Brandes and Köpf, "Fast
     * and Simple Horizontal Coordinate Assignment."
     */

    var bk = {
      positionX: positionX$1,
      findType1Conflicts: findType1Conflicts,
      findType2Conflicts: findType2Conflicts,
      addConflict: addConflict,
      hasConflict: hasConflict,
      verticalAlignment: verticalAlignment,
      horizontalCompaction: horizontalCompaction,
      alignCoordinates: alignCoordinates,
      findSmallestWidthAlignment: findSmallestWidthAlignment,
      balance: balance
    };

    /*
     * Marks all edges in the graph with a type-1 conflict with the "type1Conflict"
     * property. A type-1 conflict is one where a non-inner segment crosses an
     * inner segment. An inner segment is an edge with both incident nodes marked
     * with the "dummy" property.
     *
     * This algorithm scans layer by layer, starting with the second, for type-1
     * conflicts between the current layer and the previous layer. For each layer
     * it scans the nodes from left to right until it reaches one that is incident
     * on an inner segment. It then scans predecessors to determine if they have
     * edges that cross that inner segment. At the end a final scan is done for all
     * nodes on the current rank to see if they cross the last visited inner
     * segment.
     *
     * This algorithm (safely) assumes that a dummy node will only be incident on a
     * single node in the layers being scanned.
     */
    function findType1Conflicts(g, layering) {
      var conflicts = {};

      function visitLayer(prevLayer, layer) {
        var
          // last visited node in the previous layer that is incident on an inner
          // segment.
          k0 = 0,
          // Tracks the last node in this layer scanned for crossings with a type-1
          // segment.
          scanPos = 0,
          prevLayerLength = prevLayer.length,
          lastNode = _$3.last(layer);

        _$3.forEach(layer, function(v, i) {
          var w = findOtherInnerSegmentNode(g, v),
            k1 = w ? g.node(w).order : prevLayerLength;

          if (w || v === lastNode) {
            _$3.forEach(layer.slice(scanPos, i +1), function(scanNode) {
              _$3.forEach(g.predecessors(scanNode), function(u) {
                var uLabel = g.node(u),
                  uPos = uLabel.order;
                if ((uPos < k0 || k1 < uPos) &&
                    !(uLabel.dummy && g.node(scanNode).dummy)) {
                  addConflict(conflicts, u, scanNode);
                }
              });
            });
            scanPos = i + 1;
            k0 = k1;
          }
        });

        return layer;
      }

      _$3.reduce(layering, visitLayer);
      return conflicts;
    }

    function findType2Conflicts(g, layering) {
      var conflicts = {};

      function scan(south, southPos, southEnd, prevNorthBorder, nextNorthBorder) {
        var v;
        _$3.forEach(_$3.range(southPos, southEnd), function(i) {
          v = south[i];
          if (g.node(v).dummy) {
            _$3.forEach(g.predecessors(v), function(u) {
              var uNode = g.node(u);
              if (uNode.dummy &&
                  (uNode.order < prevNorthBorder || uNode.order > nextNorthBorder)) {
                addConflict(conflicts, u, v);
              }
            });
          }
        });
      }


      function visitLayer(north, south) {
        var prevNorthPos = -1,
          nextNorthPos,
          southPos = 0;

        _$3.forEach(south, function(v, southLookahead) {
          if (g.node(v).dummy === "border") {
            var predecessors = g.predecessors(v);
            if (predecessors.length) {
              nextNorthPos = g.node(predecessors[0]).order;
              scan(south, southPos, southLookahead, prevNorthPos, nextNorthPos);
              southPos = southLookahead;
              prevNorthPos = nextNorthPos;
            }
          }
          scan(south, southPos, south.length, nextNorthPos, north.length);
        });

        return south;
      }

      _$3.reduce(layering, visitLayer);
      return conflicts;
    }

    function findOtherInnerSegmentNode(g, v) {
      if (g.node(v).dummy) {
        return _$3.find(g.predecessors(v), function(u) {
          return g.node(u).dummy;
        });
      }
    }

    function addConflict(conflicts, v, w) {
      if (v > w) {
        var tmp = v;
        v = w;
        w = tmp;
      }

      var conflictsV = conflicts[v];
      if (!conflictsV) {
        conflicts[v] = conflictsV = {};
      }
      conflictsV[w] = true;
    }

    function hasConflict(conflicts, v, w) {
      if (v > w) {
        var tmp = v;
        v = w;
        w = tmp;
      }
      return _$3.has(conflicts[v], w);
    }

    /*
     * Try to align nodes into vertical "blocks" where possible. This algorithm
     * attempts to align a node with one of its median neighbors. If the edge
     * connecting a neighbor is a type-1 conflict then we ignore that possibility.
     * If a previous node has already formed a block with a node after the node
     * we're trying to form a block with, we also ignore that possibility - our
     * blocks would be split in that scenario.
     */
    function verticalAlignment(g, layering, conflicts, neighborFn) {
      var root = {},
        align = {},
        pos = {};

      // We cache the position here based on the layering because the graph and
      // layering may be out of sync. The layering matrix is manipulated to
      // generate different extreme alignments.
      _$3.forEach(layering, function(layer) {
        _$3.forEach(layer, function(v, order) {
          root[v] = v;
          align[v] = v;
          pos[v] = order;
        });
      });

      _$3.forEach(layering, function(layer) {
        var prevIdx = -1;
        _$3.forEach(layer, function(v) {
          var ws = neighborFn(v);
          if (ws.length) {
            ws = _$3.sortBy(ws, function(w) { return pos[w]; });
            var mp = (ws.length - 1) / 2;
            for (var i = Math.floor(mp), il = Math.ceil(mp); i <= il; ++i) {
              var w = ws[i];
              if (align[v] === v &&
                  prevIdx < pos[w] &&
                  !hasConflict(conflicts, v, w)) {
                align[w] = v;
                align[v] = root[v] = root[w];
                prevIdx = pos[w];
              }
            }
          }
        });
      });

      return { root: root, align: align };
    }

    function horizontalCompaction(g, layering, root, align, reverseSep) {
      // This portion of the algorithm differs from BK due to a number of problems.
      // Instead of their algorithm we construct a new block graph and do two
      // sweeps. The first sweep places blocks with the smallest possible
      // coordinates. The second sweep removes unused space by moving blocks to the
      // greatest coordinates without violating separation.
      var xs = {},
        blockG = buildBlockGraph(g, layering, root, reverseSep),
        borderType = reverseSep ? "borderLeft" : "borderRight";

      function iterate(setXsFunc, nextNodesFunc) {
        var stack = blockG.nodes();
        var elem = stack.pop();
        var visited = {};
        while (elem) {
          if (visited[elem]) {
            setXsFunc(elem);
          } else {
            visited[elem] = true;
            stack.push(elem);
            stack = stack.concat(nextNodesFunc(elem));
          }

          elem = stack.pop();
        }
      }

      // First pass, assign smallest coordinates
      function pass1(elem) {
        xs[elem] = blockG.inEdges(elem).reduce(function(acc, e) {
          return Math.max(acc, xs[e.v] + blockG.edge(e));
        }, 0);
      }

      // Second pass, assign greatest coordinates
      function pass2(elem) {
        var min = blockG.outEdges(elem).reduce(function(acc, e) {
          return Math.min(acc, xs[e.w] - blockG.edge(e));
        }, Number.POSITIVE_INFINITY);

        var node = g.node(elem);
        if (min !== Number.POSITIVE_INFINITY && node.borderType !== borderType) {
          xs[elem] = Math.max(xs[elem], min);
        }
      }

      iterate(pass1, blockG.predecessors.bind(blockG));
      iterate(pass2, blockG.successors.bind(blockG));

      // Assign x coordinates to all nodes
      _$3.forEach(align, function(v) {
        xs[v] = xs[root[v]];
      });

      return xs;
    }


    function buildBlockGraph(g, layering, root, reverseSep) {
      var blockGraph = new Graph$3(),
        graphLabel = g.graph(),
        sepFn = sep(graphLabel.nodesep, graphLabel.edgesep, reverseSep);

      _$3.forEach(layering, function(layer) {
        var u;
        _$3.forEach(layer, function(v) {
          var vRoot = root[v];
          blockGraph.setNode(vRoot);
          if (u) {
            var uRoot = root[u],
              prevMax = blockGraph.edge(uRoot, vRoot);
            blockGraph.setEdge(uRoot, vRoot, Math.max(sepFn(g, v, u), prevMax || 0));
          }
          u = v;
        });
      });

      return blockGraph;
    }

    /*
     * Returns the alignment that has the smallest width of the given alignments.
     */
    function findSmallestWidthAlignment(g, xss) {
      return _$3.minBy(_$3.values(xss), function (xs) {
        var max = Number.NEGATIVE_INFINITY;
        var min = Number.POSITIVE_INFINITY;

        _$3.forIn(xs, function (x, v) {
          var halfWidth = width(g, v) / 2;

          max = Math.max(x + halfWidth, max);
          min = Math.min(x - halfWidth, min);
        });

        return max - min;
      });
    }

    /*
     * Align the coordinates of each of the layout alignments such that
     * left-biased alignments have their minimum coordinate at the same point as
     * the minimum coordinate of the smallest width alignment and right-biased
     * alignments have their maximum coordinate at the same point as the maximum
     * coordinate of the smallest width alignment.
     */
    function alignCoordinates(xss, alignTo) {
      var alignToVals = _$3.values(alignTo),
        alignToMin = _$3.min(alignToVals),
        alignToMax = _$3.max(alignToVals);

      _$3.forEach(["u", "d"], function(vert) {
        _$3.forEach(["l", "r"], function(horiz) {
          var alignment = vert + horiz,
            xs = xss[alignment],
            delta;
          if (xs === alignTo) return;

          var xsVals = _$3.values(xs);
          delta = horiz === "l" ? alignToMin - _$3.min(xsVals) : alignToMax - _$3.max(xsVals);

          if (delta) {
            xss[alignment] = _$3.mapValues(xs, function(x) { return x + delta; });
          }
        });
      });
    }

    function balance(xss, align) {
      return _$3.mapValues(xss.ul, function(ignore, v) {
        if (align) {
          return xss[align.toLowerCase()][v];
        } else {
          var xs = _$3.sortBy(_$3.map(xss, v));
          return (xs[1] + xs[2]) / 2;
        }
      });
    }

    function positionX$1(g) {
      var layering = util$3.buildLayerMatrix(g);
      var conflicts = _$3.merge(
        findType1Conflicts(g, layering),
        findType2Conflicts(g, layering));

      var xss = {};
      var adjustedLayering;
      _$3.forEach(["u", "d"], function(vert) {
        adjustedLayering = vert === "u" ? layering : _$3.values(layering).reverse();
        _$3.forEach(["l", "r"], function(horiz) {
          if (horiz === "r") {
            adjustedLayering = _$3.map(adjustedLayering, function(inner) {
              return _$3.values(inner).reverse();
            });
          }

          var neighborFn = (vert === "u" ? g.predecessors : g.successors).bind(g);
          var align = verticalAlignment(g, adjustedLayering, conflicts, neighborFn);
          var xs = horizontalCompaction(g, adjustedLayering,
            align.root, align.align, horiz === "r");
          if (horiz === "r") {
            xs = _$3.mapValues(xs, function(x) { return -x; });
          }
          xss[vert + horiz] = xs;
        });
      });

      var smallestWidth = findSmallestWidthAlignment(g, xss);
      alignCoordinates(xss, smallestWidth);
      return balance(xss, g.graph().align);
    }

    function sep(nodeSep, edgeSep, reverseSep) {
      return function(g, v, w) {
        var vLabel = g.node(v);
        var wLabel = g.node(w);
        var sum = 0;
        var delta;

        sum += vLabel.width / 2;
        if (_$3.has(vLabel, "labelpos")) {
          switch (vLabel.labelpos.toLowerCase()) {
          case "l": delta = -vLabel.width / 2; break;
          case "r": delta = vLabel.width / 2; break;
          }
        }
        if (delta) {
          sum += reverseSep ? delta : -delta;
        }
        delta = 0;

        sum += (vLabel.dummy ? edgeSep : nodeSep) / 2;
        sum += (wLabel.dummy ? edgeSep : nodeSep) / 2;

        sum += wLabel.width / 2;
        if (_$3.has(wLabel, "labelpos")) {
          switch (wLabel.labelpos.toLowerCase()) {
          case "l": delta = wLabel.width / 2; break;
          case "r": delta = -wLabel.width / 2; break;
          }
        }
        if (delta) {
          sum += reverseSep ? delta : -delta;
        }
        delta = 0;

        return sum;
      };
    }

    function width(g, v) {
      return g.node(v).width;
    }

    var _$2 = lodash_1;
    var util$2 = util$a;
    var positionX = bk.positionX;

    var position_1 = position$1;

    function position$1(g) {
      g = util$2.asNonCompoundGraph(g);

      positionY(g);
      _$2.forEach(positionX(g), function(x, v) {
        g.node(v).x = x;
      });
    }

    function positionY(g) {
      var layering = util$2.buildLayerMatrix(g);
      var rankSep = g.graph().ranksep;
      var prevY = 0;
      _$2.forEach(layering, function(layer) {
        var maxHeight = _$2.max(_$2.map(layer, function(v) { return g.node(v).height; }));
        _$2.forEach(layer, function(v) {
          g.node(v).y = prevY + maxHeight / 2;
        });
        prevY += maxHeight + rankSep;
      });
    }

    var _$1 = lodash_1;
    var acyclic = acyclic$1;
    var normalize = normalize$1;
    var rank = rank_1;
    var normalizeRanks = util$a.normalizeRanks;
    var parentDummyChains = parentDummyChains_1;
    var removeEmptyRanks = util$a.removeEmptyRanks;
    var nestingGraph = nestingGraph$1;
    var addBorderSegments = addBorderSegments_1;
    var coordinateSystem = coordinateSystem$1;
    var order = order_1;
    var position = position_1;
    var util$1 = util$a;
    var Graph$2 = graphlib_1.Graph;

    var layout_1 = layout;

    function layout(g, opts) {
      var time = opts && opts.debugTiming ? util$1.time : util$1.notime;
      time("layout", function() {
        var layoutGraph = 
          time("  buildLayoutGraph", function() { return buildLayoutGraph(g); });
        time("  runLayout",        function() { runLayout(layoutGraph, time); });
        time("  updateInputGraph", function() { updateInputGraph(g, layoutGraph); });
      });
    }

    function runLayout(g, time) {
      time("    makeSpaceForEdgeLabels", function() { makeSpaceForEdgeLabels(g); });
      time("    removeSelfEdges",        function() { removeSelfEdges(g); });
      time("    acyclic",                function() { acyclic.run(g); });
      time("    nestingGraph.run",       function() { nestingGraph.run(g); });
      time("    rank",                   function() { rank(util$1.asNonCompoundGraph(g)); });
      time("    injectEdgeLabelProxies", function() { injectEdgeLabelProxies(g); });
      time("    removeEmptyRanks",       function() { removeEmptyRanks(g); });
      time("    nestingGraph.cleanup",   function() { nestingGraph.cleanup(g); });
      time("    normalizeRanks",         function() { normalizeRanks(g); });
      time("    assignRankMinMax",       function() { assignRankMinMax(g); });
      time("    removeEdgeLabelProxies", function() { removeEdgeLabelProxies(g); });
      time("    normalize.run",          function() { normalize.run(g); });
      time("    parentDummyChains",      function() { parentDummyChains(g); });
      time("    addBorderSegments",      function() { addBorderSegments(g); });
      time("    order",                  function() { order(g); });
      time("    insertSelfEdges",        function() { insertSelfEdges(g); });
      time("    adjustCoordinateSystem", function() { coordinateSystem.adjust(g); });
      time("    position",               function() { position(g); });
      time("    positionSelfEdges",      function() { positionSelfEdges(g); });
      time("    removeBorderNodes",      function() { removeBorderNodes(g); });
      time("    normalize.undo",         function() { normalize.undo(g); });
      time("    fixupEdgeLabelCoords",   function() { fixupEdgeLabelCoords(g); });
      time("    undoCoordinateSystem",   function() { coordinateSystem.undo(g); });
      time("    translateGraph",         function() { translateGraph(g); });
      time("    assignNodeIntersects",   function() { assignNodeIntersects(g); });
      time("    reversePoints",          function() { reversePointsForReversedEdges(g); });
      time("    acyclic.undo",           function() { acyclic.undo(g); });
    }

    /*
     * Copies final layout information from the layout graph back to the input
     * graph. This process only copies whitelisted attributes from the layout graph
     * to the input graph, so it serves as a good place to determine what
     * attributes can influence layout.
     */
    function updateInputGraph(inputGraph, layoutGraph) {
      _$1.forEach(inputGraph.nodes(), function(v) {
        var inputLabel = inputGraph.node(v);
        var layoutLabel = layoutGraph.node(v);

        if (inputLabel) {
          inputLabel.x = layoutLabel.x;
          inputLabel.y = layoutLabel.y;

          if (layoutGraph.children(v).length) {
            inputLabel.width = layoutLabel.width;
            inputLabel.height = layoutLabel.height;
          }
        }
      });

      _$1.forEach(inputGraph.edges(), function(e) {
        var inputLabel = inputGraph.edge(e);
        var layoutLabel = layoutGraph.edge(e);

        inputLabel.points = layoutLabel.points;
        if (_$1.has(layoutLabel, "x")) {
          inputLabel.x = layoutLabel.x;
          inputLabel.y = layoutLabel.y;
        }
      });

      inputGraph.graph().width = layoutGraph.graph().width;
      inputGraph.graph().height = layoutGraph.graph().height;
    }

    var graphNumAttrs = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"];
    var graphDefaults = { ranksep: 50, edgesep: 20, nodesep: 50, rankdir: "tb" };
    var graphAttrs = ["acyclicer", "ranker", "rankdir", "align"];
    var nodeNumAttrs = ["width", "height"];
    var nodeDefaults = { width: 0, height: 0 };
    var edgeNumAttrs = ["minlen", "weight", "width", "height", "labeloffset"];
    var edgeDefaults = {
      minlen: 1, weight: 1, width: 0, height: 0,
      labeloffset: 10, labelpos: "r"
    };
    var edgeAttrs = ["labelpos"];

    /*
     * Constructs a new graph from the input graph, which can be used for layout.
     * This process copies only whitelisted attributes from the input graph to the
     * layout graph. Thus this function serves as a good place to determine what
     * attributes can influence layout.
     */
    function buildLayoutGraph(inputGraph) {
      var g = new Graph$2({ multigraph: true, compound: true });
      var graph = canonicalize(inputGraph.graph());

      g.setGraph(_$1.merge({},
        graphDefaults,
        selectNumberAttrs(graph, graphNumAttrs),
        _$1.pick(graph, graphAttrs)));

      _$1.forEach(inputGraph.nodes(), function(v) {
        var node = canonicalize(inputGraph.node(v));
        g.setNode(v, _$1.defaults(selectNumberAttrs(node, nodeNumAttrs), nodeDefaults));
        g.setParent(v, inputGraph.parent(v));
      });

      _$1.forEach(inputGraph.edges(), function(e) {
        var edge = canonicalize(inputGraph.edge(e));
        g.setEdge(e, _$1.merge({},
          edgeDefaults,
          selectNumberAttrs(edge, edgeNumAttrs),
          _$1.pick(edge, edgeAttrs)));
      });

      return g;
    }

    /*
     * This idea comes from the Gansner paper: to account for edge labels in our
     * layout we split each rank in half by doubling minlen and halving ranksep.
     * Then we can place labels at these mid-points between nodes.
     *
     * We also add some minimal padding to the width to push the label for the edge
     * away from the edge itself a bit.
     */
    function makeSpaceForEdgeLabels(g) {
      var graph = g.graph();
      graph.ranksep /= 2;
      _$1.forEach(g.edges(), function(e) {
        var edge = g.edge(e);
        edge.minlen *= 2;
        if (edge.labelpos.toLowerCase() !== "c") {
          if (graph.rankdir === "TB" || graph.rankdir === "BT") {
            edge.width += edge.labeloffset;
          } else {
            edge.height += edge.labeloffset;
          }
        }
      });
    }

    /*
     * Creates temporary dummy nodes that capture the rank in which each edge's
     * label is going to, if it has one of non-zero width and height. We do this
     * so that we can safely remove empty ranks while preserving balance for the
     * label's position.
     */
    function injectEdgeLabelProxies(g) {
      _$1.forEach(g.edges(), function(e) {
        var edge = g.edge(e);
        if (edge.width && edge.height) {
          var v = g.node(e.v);
          var w = g.node(e.w);
          var label = { rank: (w.rank - v.rank) / 2 + v.rank, e: e };
          util$1.addDummyNode(g, "edge-proxy", label, "_ep");
        }
      });
    }

    function assignRankMinMax(g) {
      var maxRank = 0;
      _$1.forEach(g.nodes(), function(v) {
        var node = g.node(v);
        if (node.borderTop) {
          node.minRank = g.node(node.borderTop).rank;
          node.maxRank = g.node(node.borderBottom).rank;
          maxRank = _$1.max(maxRank, node.maxRank);
        }
      });
      g.graph().maxRank = maxRank;
    }

    function removeEdgeLabelProxies(g) {
      _$1.forEach(g.nodes(), function(v) {
        var node = g.node(v);
        if (node.dummy === "edge-proxy") {
          g.edge(node.e).labelRank = node.rank;
          g.removeNode(v);
        }
      });
    }

    function translateGraph(g) {
      var minX = Number.POSITIVE_INFINITY;
      var maxX = 0;
      var minY = Number.POSITIVE_INFINITY;
      var maxY = 0;
      var graphLabel = g.graph();
      var marginX = graphLabel.marginx || 0;
      var marginY = graphLabel.marginy || 0;

      function getExtremes(attrs) {
        var x = attrs.x;
        var y = attrs.y;
        var w = attrs.width;
        var h = attrs.height;
        minX = Math.min(minX, x - w / 2);
        maxX = Math.max(maxX, x + w / 2);
        minY = Math.min(minY, y - h / 2);
        maxY = Math.max(maxY, y + h / 2);
      }

      _$1.forEach(g.nodes(), function(v) { getExtremes(g.node(v)); });
      _$1.forEach(g.edges(), function(e) {
        var edge = g.edge(e);
        if (_$1.has(edge, "x")) {
          getExtremes(edge);
        }
      });

      minX -= marginX;
      minY -= marginY;

      _$1.forEach(g.nodes(), function(v) {
        var node = g.node(v);
        node.x -= minX;
        node.y -= minY;
      });

      _$1.forEach(g.edges(), function(e) {
        var edge = g.edge(e);
        _$1.forEach(edge.points, function(p) {
          p.x -= minX;
          p.y -= minY;
        });
        if (_$1.has(edge, "x")) { edge.x -= minX; }
        if (_$1.has(edge, "y")) { edge.y -= minY; }
      });

      graphLabel.width = maxX - minX + marginX;
      graphLabel.height = maxY - minY + marginY;
    }

    function assignNodeIntersects(g) {
      _$1.forEach(g.edges(), function(e) {
        var edge = g.edge(e);
        var nodeV = g.node(e.v);
        var nodeW = g.node(e.w);
        var p1, p2;
        if (!edge.points) {
          edge.points = [];
          p1 = nodeW;
          p2 = nodeV;
        } else {
          p1 = edge.points[0];
          p2 = edge.points[edge.points.length - 1];
        }
        edge.points.unshift(util$1.intersectRect(nodeV, p1));
        edge.points.push(util$1.intersectRect(nodeW, p2));
      });
    }

    function fixupEdgeLabelCoords(g) {
      _$1.forEach(g.edges(), function(e) {
        var edge = g.edge(e);
        if (_$1.has(edge, "x")) {
          if (edge.labelpos === "l" || edge.labelpos === "r") {
            edge.width -= edge.labeloffset;
          }
          switch (edge.labelpos) {
          case "l": edge.x -= edge.width / 2 + edge.labeloffset; break;
          case "r": edge.x += edge.width / 2 + edge.labeloffset; break;
          }
        }
      });
    }

    function reversePointsForReversedEdges(g) {
      _$1.forEach(g.edges(), function(e) {
        var edge = g.edge(e);
        if (edge.reversed) {
          edge.points.reverse();
        }
      });
    }

    function removeBorderNodes(g) {
      _$1.forEach(g.nodes(), function(v) {
        if (g.children(v).length) {
          var node = g.node(v);
          var t = g.node(node.borderTop);
          var b = g.node(node.borderBottom);
          var l = g.node(_$1.last(node.borderLeft));
          var r = g.node(_$1.last(node.borderRight));

          node.width = Math.abs(r.x - l.x);
          node.height = Math.abs(b.y - t.y);
          node.x = l.x + node.width / 2;
          node.y = t.y + node.height / 2;
        }
      });

      _$1.forEach(g.nodes(), function(v) {
        if (g.node(v).dummy === "border") {
          g.removeNode(v);
        }
      });
    }

    function removeSelfEdges(g) {
      _$1.forEach(g.edges(), function(e) {
        if (e.v === e.w) {
          var node = g.node(e.v);
          if (!node.selfEdges) {
            node.selfEdges = [];
          }
          node.selfEdges.push({ e: e, label: g.edge(e) });
          g.removeEdge(e);
        }
      });
    }

    function insertSelfEdges(g) {
      var layers = util$1.buildLayerMatrix(g);
      _$1.forEach(layers, function(layer) {
        var orderShift = 0;
        _$1.forEach(layer, function(v, i) {
          var node = g.node(v);
          node.order = i + orderShift;
          _$1.forEach(node.selfEdges, function(selfEdge) {
            util$1.addDummyNode(g, "selfedge", {
              width: selfEdge.label.width,
              height: selfEdge.label.height,
              rank: node.rank,
              order: i + (++orderShift),
              e: selfEdge.e,
              label: selfEdge.label
            }, "_se");
          });
          delete node.selfEdges;
        });
      });
    }

    function positionSelfEdges(g) {
      _$1.forEach(g.nodes(), function(v) {
        var node = g.node(v);
        if (node.dummy === "selfedge") {
          var selfNode = g.node(node.e.v);
          var x = selfNode.x + selfNode.width / 2;
          var y = selfNode.y;
          var dx = node.x - x;
          var dy = selfNode.height / 2;
          g.setEdge(node.e, node.label);
          g.removeNode(v);
          node.label.points = [
            { x: x + 2 * dx / 3, y: y - dy },
            { x: x + 5 * dx / 6, y: y - dy },
            { x: x +     dx    , y: y },
            { x: x + 5 * dx / 6, y: y + dy },
            { x: x + 2 * dx / 3, y: y + dy }
          ];
          node.label.x = node.x;
          node.label.y = node.y;
        }
      });
    }

    function selectNumberAttrs(obj, attrs) {
      return _$1.mapValues(_$1.pick(obj, attrs), Number);
    }

    function canonicalize(attrs) {
      var newAttrs = {};
      _$1.forEach(attrs, function(v, k) {
        newAttrs[k.toLowerCase()] = v;
      });
      return newAttrs;
    }

    var _ = lodash_1;
    var util = util$a;
    var Graph$1 = graphlib_1.Graph;

    var debug = {
      debugOrdering: debugOrdering
    };

    /* istanbul ignore next */
    function debugOrdering(g) {
      var layerMatrix = util.buildLayerMatrix(g);

      var h = new Graph$1({ compound: true, multigraph: true }).setGraph({});

      _.forEach(g.nodes(), function(v) {
        h.setNode(v, { label: v });
        h.setParent(v, "layer" + g.node(v).rank);
      });

      _.forEach(g.edges(), function(e) {
        h.setEdge(e.v, e.w, {}, e.name);
      });

      _.forEach(layerMatrix, function(layer, i) {
        var layerV = "layer" + i;
        h.setNode(layerV, { rank: "same" });
        _.reduce(layer, function(u, v) {
          h.setEdge(u, v, { style: "invis" });
          return v;
        });
      });

      return h;
    }

    var version = "0.8.5";

    /*
    Copyright (c) 2012-2014 Chris Pettitt

    Permission is hereby granted, free of charge, to any person obtaining a copy
    of this software and associated documentation files (the "Software"), to deal
    in the Software without restriction, including without limitation the rights
    to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
    copies of the Software, and to permit persons to whom the Software is
    furnished to do so, subject to the following conditions:

    The above copyright notice and this permission notice shall be included in
    all copies or substantial portions of the Software.

    THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
    IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
    FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
    AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
    LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
    OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
    THE SOFTWARE.
    */

    var dagre = {
      graphlib: graphlib_1,

      layout: layout_1,
      debug: debug,
      util: {
        time: util$a.time,
        notime: util$a.notime
      },
      version: version
    };

    /******************************************************************************
    Copyright (c) Microsoft Corporation.

    Permission to use, copy, modify, and/or distribute this software for any
    purpose with or without fee is hereby granted.

    THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
    REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
    AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
    INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
    LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
    OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
    PERFORMANCE OF THIS SOFTWARE.
    ***************************************************************************** */
    /* global Reflect, Promise, SuppressedError, Symbol */

    var extendStatics = function(d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };

    function __extends(d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    }

    var __assign = function() {
        __assign = Object.assign || function __assign(t) {
            for (var s, i = 1, n = arguments.length; i < n; i++) {
                s = arguments[i];
                for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p)) t[p] = s[p];
            }
            return t;
        };
        return __assign.apply(this, arguments);
    };

    typeof SuppressedError === "function" ? SuppressedError : function (error, suppressed, message) {
        var e = new Error(message);
        return e.name = "SuppressedError", e.error = error, e.suppressed = suppressed, e;
    };

    var jquery = {exports: {}};

    /*!
     * jQuery JavaScript Library v3.7.0
     * https://jquery.com/
     *
     * Copyright OpenJS Foundation and other contributors
     * Released under the MIT license
     * https://jquery.org/license
     *
     * Date: 2023-05-11T18:29Z
     */

    (function (module) {
    	( function( global, factory ) {

    		{

    			// For CommonJS and CommonJS-like environments where a proper `window`
    			// is present, execute the factory and get jQuery.
    			// For environments that do not have a `window` with a `document`
    			// (such as Node.js), expose a factory as module.exports.
    			// This accentuates the need for the creation of a real `window`.
    			// e.g. var jQuery = require("jquery")(window);
    			// See ticket trac-14549 for more info.
    			module.exports = global.document ?
    				factory( global, true ) :
    				function( w ) {
    					if ( !w.document ) {
    						throw new Error( "jQuery requires a window with a document" );
    					}
    					return factory( w );
    				};
    		}

    	// Pass this if window is not defined yet
    	} )( typeof window !== "undefined" ? window : commonjsGlobal, function( window, noGlobal ) {

    	var arr = [];

    	var getProto = Object.getPrototypeOf;

    	var slice = arr.slice;

    	var flat = arr.flat ? function( array ) {
    		return arr.flat.call( array );
    	} : function( array ) {
    		return arr.concat.apply( [], array );
    	};


    	var push = arr.push;

    	var indexOf = arr.indexOf;

    	var class2type = {};

    	var toString = class2type.toString;

    	var hasOwn = class2type.hasOwnProperty;

    	var fnToString = hasOwn.toString;

    	var ObjectFunctionString = fnToString.call( Object );

    	var support = {};

    	var isFunction = function isFunction( obj ) {

    			// Support: Chrome <=57, Firefox <=52
    			// In some browsers, typeof returns "function" for HTML <object> elements
    			// (i.e., `typeof document.createElement( "object" ) === "function"`).
    			// We don't want to classify *any* DOM node as a function.
    			// Support: QtWeb <=3.8.5, WebKit <=534.34, wkhtmltopdf tool <=0.12.5
    			// Plus for old WebKit, typeof returns "function" for HTML collections
    			// (e.g., `typeof document.getElementsByTagName("div") === "function"`). (gh-4756)
    			return typeof obj === "function" && typeof obj.nodeType !== "number" &&
    				typeof obj.item !== "function";
    		};


    	var isWindow = function isWindow( obj ) {
    			return obj != null && obj === obj.window;
    		};


    	var document = window.document;



    		var preservedScriptAttributes = {
    			type: true,
    			src: true,
    			nonce: true,
    			noModule: true
    		};

    		function DOMEval( code, node, doc ) {
    			doc = doc || document;

    			var i, val,
    				script = doc.createElement( "script" );

    			script.text = code;
    			if ( node ) {
    				for ( i in preservedScriptAttributes ) {

    					// Support: Firefox 64+, Edge 18+
    					// Some browsers don't support the "nonce" property on scripts.
    					// On the other hand, just using `getAttribute` is not enough as
    					// the `nonce` attribute is reset to an empty string whenever it
    					// becomes browsing-context connected.
    					// See https://github.com/whatwg/html/issues/2369
    					// See https://html.spec.whatwg.org/#nonce-attributes
    					// The `node.getAttribute` check was added for the sake of
    					// `jQuery.globalEval` so that it can fake a nonce-containing node
    					// via an object.
    					val = node[ i ] || node.getAttribute && node.getAttribute( i );
    					if ( val ) {
    						script.setAttribute( i, val );
    					}
    				}
    			}
    			doc.head.appendChild( script ).parentNode.removeChild( script );
    		}


    	function toType( obj ) {
    		if ( obj == null ) {
    			return obj + "";
    		}

    		// Support: Android <=2.3 only (functionish RegExp)
    		return typeof obj === "object" || typeof obj === "function" ?
    			class2type[ toString.call( obj ) ] || "object" :
    			typeof obj;
    	}
    	/* global Symbol */
    	// Defining this global in .eslintrc.json would create a danger of using the global
    	// unguarded in another place, it seems safer to define global only for this module



    	var version = "3.7.0",

    		rhtmlSuffix = /HTML$/i,

    		// Define a local copy of jQuery
    		jQuery = function( selector, context ) {

    			// The jQuery object is actually just the init constructor 'enhanced'
    			// Need init if jQuery is called (just allow error to be thrown if not included)
    			return new jQuery.fn.init( selector, context );
    		};

    	jQuery.fn = jQuery.prototype = {

    		// The current version of jQuery being used
    		jquery: version,

    		constructor: jQuery,

    		// The default length of a jQuery object is 0
    		length: 0,

    		toArray: function() {
    			return slice.call( this );
    		},

    		// Get the Nth element in the matched element set OR
    		// Get the whole matched element set as a clean array
    		get: function( num ) {

    			// Return all the elements in a clean array
    			if ( num == null ) {
    				return slice.call( this );
    			}

    			// Return just the one element from the set
    			return num < 0 ? this[ num + this.length ] : this[ num ];
    		},

    		// Take an array of elements and push it onto the stack
    		// (returning the new matched element set)
    		pushStack: function( elems ) {

    			// Build a new jQuery matched element set
    			var ret = jQuery.merge( this.constructor(), elems );

    			// Add the old object onto the stack (as a reference)
    			ret.prevObject = this;

    			// Return the newly-formed element set
    			return ret;
    		},

    		// Execute a callback for every element in the matched set.
    		each: function( callback ) {
    			return jQuery.each( this, callback );
    		},

    		map: function( callback ) {
    			return this.pushStack( jQuery.map( this, function( elem, i ) {
    				return callback.call( elem, i, elem );
    			} ) );
    		},

    		slice: function() {
    			return this.pushStack( slice.apply( this, arguments ) );
    		},

    		first: function() {
    			return this.eq( 0 );
    		},

    		last: function() {
    			return this.eq( -1 );
    		},

    		even: function() {
    			return this.pushStack( jQuery.grep( this, function( _elem, i ) {
    				return ( i + 1 ) % 2;
    			} ) );
    		},

    		odd: function() {
    			return this.pushStack( jQuery.grep( this, function( _elem, i ) {
    				return i % 2;
    			} ) );
    		},

    		eq: function( i ) {
    			var len = this.length,
    				j = +i + ( i < 0 ? len : 0 );
    			return this.pushStack( j >= 0 && j < len ? [ this[ j ] ] : [] );
    		},

    		end: function() {
    			return this.prevObject || this.constructor();
    		},

    		// For internal use only.
    		// Behaves like an Array's method, not like a jQuery method.
    		push: push,
    		sort: arr.sort,
    		splice: arr.splice
    	};

    	jQuery.extend = jQuery.fn.extend = function() {
    		var options, name, src, copy, copyIsArray, clone,
    			target = arguments[ 0 ] || {},
    			i = 1,
    			length = arguments.length,
    			deep = false;

    		// Handle a deep copy situation
    		if ( typeof target === "boolean" ) {
    			deep = target;

    			// Skip the boolean and the target
    			target = arguments[ i ] || {};
    			i++;
    		}

    		// Handle case when target is a string or something (possible in deep copy)
    		if ( typeof target !== "object" && !isFunction( target ) ) {
    			target = {};
    		}

    		// Extend jQuery itself if only one argument is passed
    		if ( i === length ) {
    			target = this;
    			i--;
    		}

    		for ( ; i < length; i++ ) {

    			// Only deal with non-null/undefined values
    			if ( ( options = arguments[ i ] ) != null ) {

    				// Extend the base object
    				for ( name in options ) {
    					copy = options[ name ];

    					// Prevent Object.prototype pollution
    					// Prevent never-ending loop
    					if ( name === "__proto__" || target === copy ) {
    						continue;
    					}

    					// Recurse if we're merging plain objects or arrays
    					if ( deep && copy && ( jQuery.isPlainObject( copy ) ||
    						( copyIsArray = Array.isArray( copy ) ) ) ) {
    						src = target[ name ];

    						// Ensure proper type for the source value
    						if ( copyIsArray && !Array.isArray( src ) ) {
    							clone = [];
    						} else if ( !copyIsArray && !jQuery.isPlainObject( src ) ) {
    							clone = {};
    						} else {
    							clone = src;
    						}
    						copyIsArray = false;

    						// Never move original objects, clone them
    						target[ name ] = jQuery.extend( deep, clone, copy );

    					// Don't bring in undefined values
    					} else if ( copy !== undefined ) {
    						target[ name ] = copy;
    					}
    				}
    			}
    		}

    		// Return the modified object
    		return target;
    	};

    	jQuery.extend( {

    		// Unique for each copy of jQuery on the page
    		expando: "jQuery" + ( version + Math.random() ).replace( /\D/g, "" ),

    		// Assume jQuery is ready without the ready module
    		isReady: true,

    		error: function( msg ) {
    			throw new Error( msg );
    		},

    		noop: function() {},

    		isPlainObject: function( obj ) {
    			var proto, Ctor;

    			// Detect obvious negatives
    			// Use toString instead of jQuery.type to catch host objects
    			if ( !obj || toString.call( obj ) !== "[object Object]" ) {
    				return false;
    			}

    			proto = getProto( obj );

    			// Objects with no prototype (e.g., `Object.create( null )`) are plain
    			if ( !proto ) {
    				return true;
    			}

    			// Objects with prototype are plain iff they were constructed by a global Object function
    			Ctor = hasOwn.call( proto, "constructor" ) && proto.constructor;
    			return typeof Ctor === "function" && fnToString.call( Ctor ) === ObjectFunctionString;
    		},

    		isEmptyObject: function( obj ) {
    			var name;

    			for ( name in obj ) {
    				return false;
    			}
    			return true;
    		},

    		// Evaluates a script in a provided context; falls back to the global one
    		// if not specified.
    		globalEval: function( code, options, doc ) {
    			DOMEval( code, { nonce: options && options.nonce }, doc );
    		},

    		each: function( obj, callback ) {
    			var length, i = 0;

    			if ( isArrayLike( obj ) ) {
    				length = obj.length;
    				for ( ; i < length; i++ ) {
    					if ( callback.call( obj[ i ], i, obj[ i ] ) === false ) {
    						break;
    					}
    				}
    			} else {
    				for ( i in obj ) {
    					if ( callback.call( obj[ i ], i, obj[ i ] ) === false ) {
    						break;
    					}
    				}
    			}

    			return obj;
    		},


    		// Retrieve the text value of an array of DOM nodes
    		text: function( elem ) {
    			var node,
    				ret = "",
    				i = 0,
    				nodeType = elem.nodeType;

    			if ( !nodeType ) {

    				// If no nodeType, this is expected to be an array
    				while ( ( node = elem[ i++ ] ) ) {

    					// Do not traverse comment nodes
    					ret += jQuery.text( node );
    				}
    			} else if ( nodeType === 1 || nodeType === 9 || nodeType === 11 ) {
    				return elem.textContent;
    			} else if ( nodeType === 3 || nodeType === 4 ) {
    				return elem.nodeValue;
    			}

    			// Do not include comment or processing instruction nodes

    			return ret;
    		},

    		// results is for internal usage only
    		makeArray: function( arr, results ) {
    			var ret = results || [];

    			if ( arr != null ) {
    				if ( isArrayLike( Object( arr ) ) ) {
    					jQuery.merge( ret,
    						typeof arr === "string" ?
    							[ arr ] : arr
    					);
    				} else {
    					push.call( ret, arr );
    				}
    			}

    			return ret;
    		},

    		inArray: function( elem, arr, i ) {
    			return arr == null ? -1 : indexOf.call( arr, elem, i );
    		},

    		isXMLDoc: function( elem ) {
    			var namespace = elem && elem.namespaceURI,
    				docElem = elem && ( elem.ownerDocument || elem ).documentElement;

    			// Assume HTML when documentElement doesn't yet exist, such as inside
    			// document fragments.
    			return !rhtmlSuffix.test( namespace || docElem && docElem.nodeName || "HTML" );
    		},

    		// Support: Android <=4.0 only, PhantomJS 1 only
    		// push.apply(_, arraylike) throws on ancient WebKit
    		merge: function( first, second ) {
    			var len = +second.length,
    				j = 0,
    				i = first.length;

    			for ( ; j < len; j++ ) {
    				first[ i++ ] = second[ j ];
    			}

    			first.length = i;

    			return first;
    		},

    		grep: function( elems, callback, invert ) {
    			var callbackInverse,
    				matches = [],
    				i = 0,
    				length = elems.length,
    				callbackExpect = !invert;

    			// Go through the array, only saving the items
    			// that pass the validator function
    			for ( ; i < length; i++ ) {
    				callbackInverse = !callback( elems[ i ], i );
    				if ( callbackInverse !== callbackExpect ) {
    					matches.push( elems[ i ] );
    				}
    			}

    			return matches;
    		},

    		// arg is for internal usage only
    		map: function( elems, callback, arg ) {
    			var length, value,
    				i = 0,
    				ret = [];

    			// Go through the array, translating each of the items to their new values
    			if ( isArrayLike( elems ) ) {
    				length = elems.length;
    				for ( ; i < length; i++ ) {
    					value = callback( elems[ i ], i, arg );

    					if ( value != null ) {
    						ret.push( value );
    					}
    				}

    			// Go through every key on the object,
    			} else {
    				for ( i in elems ) {
    					value = callback( elems[ i ], i, arg );

    					if ( value != null ) {
    						ret.push( value );
    					}
    				}
    			}

    			// Flatten any nested arrays
    			return flat( ret );
    		},

    		// A global GUID counter for objects
    		guid: 1,

    		// jQuery.support is not used in Core but other projects attach their
    		// properties to it so it needs to exist.
    		support: support
    	} );

    	if ( typeof Symbol === "function" ) {
    		jQuery.fn[ Symbol.iterator ] = arr[ Symbol.iterator ];
    	}

    	// Populate the class2type map
    	jQuery.each( "Boolean Number String Function Array Date RegExp Object Error Symbol".split( " " ),
    		function( _i, name ) {
    			class2type[ "[object " + name + "]" ] = name.toLowerCase();
    		} );

    	function isArrayLike( obj ) {

    		// Support: real iOS 8.2 only (not reproducible in simulator)
    		// `in` check used to prevent JIT error (gh-2145)
    		// hasOwn isn't used here due to false negatives
    		// regarding Nodelist length in IE
    		var length = !!obj && "length" in obj && obj.length,
    			type = toType( obj );

    		if ( isFunction( obj ) || isWindow( obj ) ) {
    			return false;
    		}

    		return type === "array" || length === 0 ||
    			typeof length === "number" && length > 0 && ( length - 1 ) in obj;
    	}


    	function nodeName( elem, name ) {

    		return elem.nodeName && elem.nodeName.toLowerCase() === name.toLowerCase();

    	}
    	var pop = arr.pop;


    	var sort = arr.sort;


    	var splice = arr.splice;


    	var whitespace = "[\\x20\\t\\r\\n\\f]";


    	var rtrimCSS = new RegExp(
    		"^" + whitespace + "+|((?:^|[^\\\\])(?:\\\\.)*)" + whitespace + "+$",
    		"g"
    	);




    	// Note: an element does not contain itself
    	jQuery.contains = function( a, b ) {
    		var bup = b && b.parentNode;

    		return a === bup || !!( bup && bup.nodeType === 1 && (

    			// Support: IE 9 - 11+
    			// IE doesn't have `contains` on SVG.
    			a.contains ?
    				a.contains( bup ) :
    				a.compareDocumentPosition && a.compareDocumentPosition( bup ) & 16
    		) );
    	};




    	// CSS string/identifier serialization
    	// https://drafts.csswg.org/cssom/#common-serializing-idioms
    	var rcssescape = /([\0-\x1f\x7f]|^-?\d)|^-$|[^\x80-\uFFFF\w-]/g;

    	function fcssescape( ch, asCodePoint ) {
    		if ( asCodePoint ) {

    			// U+0000 NULL becomes U+FFFD REPLACEMENT CHARACTER
    			if ( ch === "\0" ) {
    				return "\uFFFD";
    			}

    			// Control characters and (dependent upon position) numbers get escaped as code points
    			return ch.slice( 0, -1 ) + "\\" + ch.charCodeAt( ch.length - 1 ).toString( 16 ) + " ";
    		}

    		// Other potentially-special ASCII characters get backslash-escaped
    		return "\\" + ch;
    	}

    	jQuery.escapeSelector = function( sel ) {
    		return ( sel + "" ).replace( rcssescape, fcssescape );
    	};




    	var preferredDoc = document,
    		pushNative = push;

    	( function() {

    	var i,
    		Expr,
    		outermostContext,
    		sortInput,
    		hasDuplicate,
    		push = pushNative,

    		// Local document vars
    		document,
    		documentElement,
    		documentIsHTML,
    		rbuggyQSA,
    		matches,

    		// Instance-specific data
    		expando = jQuery.expando,
    		dirruns = 0,
    		done = 0,
    		classCache = createCache(),
    		tokenCache = createCache(),
    		compilerCache = createCache(),
    		nonnativeSelectorCache = createCache(),
    		sortOrder = function( a, b ) {
    			if ( a === b ) {
    				hasDuplicate = true;
    			}
    			return 0;
    		},

    		booleans = "checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|" +
    			"loop|multiple|open|readonly|required|scoped",

    		// Regular expressions

    		// https://www.w3.org/TR/css-syntax-3/#ident-token-diagram
    		identifier = "(?:\\\\[\\da-fA-F]{1,6}" + whitespace +
    			"?|\\\\[^\\r\\n\\f]|[\\w-]|[^\0-\\x7f])+",

    		// Attribute selectors: https://www.w3.org/TR/selectors/#attribute-selectors
    		attributes = "\\[" + whitespace + "*(" + identifier + ")(?:" + whitespace +

    			// Operator (capture 2)
    			"*([*^$|!~]?=)" + whitespace +

    			// "Attribute values must be CSS identifiers [capture 5] or strings [capture 3 or capture 4]"
    			"*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|(" + identifier + "))|)" +
    			whitespace + "*\\]",

    		pseudos = ":(" + identifier + ")(?:\\((" +

    			// To reduce the number of selectors needing tokenize in the preFilter, prefer arguments:
    			// 1. quoted (capture 3; capture 4 or capture 5)
    			"('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|" +

    			// 2. simple (capture 6)
    			"((?:\\\\.|[^\\\\()[\\]]|" + attributes + ")*)|" +

    			// 3. anything else (capture 2)
    			".*" +
    			")\\)|)",

    		// Leading and non-escaped trailing whitespace, capturing some non-whitespace characters preceding the latter
    		rwhitespace = new RegExp( whitespace + "+", "g" ),

    		rcomma = new RegExp( "^" + whitespace + "*," + whitespace + "*" ),
    		rleadingCombinator = new RegExp( "^" + whitespace + "*([>+~]|" + whitespace + ")" +
    			whitespace + "*" ),
    		rdescend = new RegExp( whitespace + "|>" ),

    		rpseudo = new RegExp( pseudos ),
    		ridentifier = new RegExp( "^" + identifier + "$" ),

    		matchExpr = {
    			ID: new RegExp( "^#(" + identifier + ")" ),
    			CLASS: new RegExp( "^\\.(" + identifier + ")" ),
    			TAG: new RegExp( "^(" + identifier + "|[*])" ),
    			ATTR: new RegExp( "^" + attributes ),
    			PSEUDO: new RegExp( "^" + pseudos ),
    			CHILD: new RegExp(
    				"^:(only|first|last|nth|nth-last)-(child|of-type)(?:\\(" +
    					whitespace + "*(even|odd|(([+-]|)(\\d*)n|)" + whitespace + "*(?:([+-]|)" +
    					whitespace + "*(\\d+)|))" + whitespace + "*\\)|)", "i" ),
    			bool: new RegExp( "^(?:" + booleans + ")$", "i" ),

    			// For use in libraries implementing .is()
    			// We use this for POS matching in `select`
    			needsContext: new RegExp( "^" + whitespace +
    				"*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\(" + whitespace +
    				"*((?:-\\d)?\\d*)" + whitespace + "*\\)|)(?=[^-]|$)", "i" )
    		},

    		rinputs = /^(?:input|select|textarea|button)$/i,
    		rheader = /^h\d$/i,

    		// Easily-parseable/retrievable ID or TAG or CLASS selectors
    		rquickExpr = /^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,

    		rsibling = /[+~]/,

    		// CSS escapes
    		// https://www.w3.org/TR/CSS21/syndata.html#escaped-characters
    		runescape = new RegExp( "\\\\[\\da-fA-F]{1,6}" + whitespace +
    			"?|\\\\([^\\r\\n\\f])", "g" ),
    		funescape = function( escape, nonHex ) {
    			var high = "0x" + escape.slice( 1 ) - 0x10000;

    			if ( nonHex ) {

    				// Strip the backslash prefix from a non-hex escape sequence
    				return nonHex;
    			}

    			// Replace a hexadecimal escape sequence with the encoded Unicode code point
    			// Support: IE <=11+
    			// For values outside the Basic Multilingual Plane (BMP), manually construct a
    			// surrogate pair
    			return high < 0 ?
    				String.fromCharCode( high + 0x10000 ) :
    				String.fromCharCode( high >> 10 | 0xD800, high & 0x3FF | 0xDC00 );
    		},

    		// Used for iframes; see `setDocument`.
    		// Support: IE 9 - 11+, Edge 12 - 18+
    		// Removing the function wrapper causes a "Permission Denied"
    		// error in IE/Edge.
    		unloadHandler = function() {
    			setDocument();
    		},

    		inDisabledFieldset = addCombinator(
    			function( elem ) {
    				return elem.disabled === true && nodeName( elem, "fieldset" );
    			},
    			{ dir: "parentNode", next: "legend" }
    		);

    	// Support: IE <=9 only
    	// Accessing document.activeElement can throw unexpectedly
    	// https://bugs.jquery.com/ticket/13393
    	function safeActiveElement() {
    		try {
    			return document.activeElement;
    		} catch ( err ) { }
    	}

    	// Optimize for push.apply( _, NodeList )
    	try {
    		push.apply(
    			( arr = slice.call( preferredDoc.childNodes ) ),
    			preferredDoc.childNodes
    		);

    		// Support: Android <=4.0
    		// Detect silently failing push.apply
    		// eslint-disable-next-line no-unused-expressions
    		arr[ preferredDoc.childNodes.length ].nodeType;
    	} catch ( e ) {
    		push = {
    			apply: function( target, els ) {
    				pushNative.apply( target, slice.call( els ) );
    			},
    			call: function( target ) {
    				pushNative.apply( target, slice.call( arguments, 1 ) );
    			}
    		};
    	}

    	function find( selector, context, results, seed ) {
    		var m, i, elem, nid, match, groups, newSelector,
    			newContext = context && context.ownerDocument,

    			// nodeType defaults to 9, since context defaults to document
    			nodeType = context ? context.nodeType : 9;

    		results = results || [];

    		// Return early from calls with invalid selector or context
    		if ( typeof selector !== "string" || !selector ||
    			nodeType !== 1 && nodeType !== 9 && nodeType !== 11 ) {

    			return results;
    		}

    		// Try to shortcut find operations (as opposed to filters) in HTML documents
    		if ( !seed ) {
    			setDocument( context );
    			context = context || document;

    			if ( documentIsHTML ) {

    				// If the selector is sufficiently simple, try using a "get*By*" DOM method
    				// (excepting DocumentFragment context, where the methods don't exist)
    				if ( nodeType !== 11 && ( match = rquickExpr.exec( selector ) ) ) {

    					// ID selector
    					if ( ( m = match[ 1 ] ) ) {

    						// Document context
    						if ( nodeType === 9 ) {
    							if ( ( elem = context.getElementById( m ) ) ) {

    								// Support: IE 9 only
    								// getElementById can match elements by name instead of ID
    								if ( elem.id === m ) {
    									push.call( results, elem );
    									return results;
    								}
    							} else {
    								return results;
    							}

    						// Element context
    						} else {

    							// Support: IE 9 only
    							// getElementById can match elements by name instead of ID
    							if ( newContext && ( elem = newContext.getElementById( m ) ) &&
    								find.contains( context, elem ) &&
    								elem.id === m ) {

    								push.call( results, elem );
    								return results;
    							}
    						}

    					// Type selector
    					} else if ( match[ 2 ] ) {
    						push.apply( results, context.getElementsByTagName( selector ) );
    						return results;

    					// Class selector
    					} else if ( ( m = match[ 3 ] ) && context.getElementsByClassName ) {
    						push.apply( results, context.getElementsByClassName( m ) );
    						return results;
    					}
    				}

    				// Take advantage of querySelectorAll
    				if ( !nonnativeSelectorCache[ selector + " " ] &&
    					( !rbuggyQSA || !rbuggyQSA.test( selector ) ) ) {

    					newSelector = selector;
    					newContext = context;

    					// qSA considers elements outside a scoping root when evaluating child or
    					// descendant combinators, which is not what we want.
    					// In such cases, we work around the behavior by prefixing every selector in the
    					// list with an ID selector referencing the scope context.
    					// The technique has to be used as well when a leading combinator is used
    					// as such selectors are not recognized by querySelectorAll.
    					// Thanks to Andrew Dupont for this technique.
    					if ( nodeType === 1 &&
    						( rdescend.test( selector ) || rleadingCombinator.test( selector ) ) ) {

    						// Expand context for sibling selectors
    						newContext = rsibling.test( selector ) && testContext( context.parentNode ) ||
    							context;

    						// We can use :scope instead of the ID hack if the browser
    						// supports it & if we're not changing the context.
    						// Support: IE 11+, Edge 17 - 18+
    						// IE/Edge sometimes throw a "Permission denied" error when
    						// strict-comparing two documents; shallow comparisons work.
    						// eslint-disable-next-line eqeqeq
    						if ( newContext != context || !support.scope ) {

    							// Capture the context ID, setting it first if necessary
    							if ( ( nid = context.getAttribute( "id" ) ) ) {
    								nid = jQuery.escapeSelector( nid );
    							} else {
    								context.setAttribute( "id", ( nid = expando ) );
    							}
    						}

    						// Prefix every selector in the list
    						groups = tokenize( selector );
    						i = groups.length;
    						while ( i-- ) {
    							groups[ i ] = ( nid ? "#" + nid : ":scope" ) + " " +
    								toSelector( groups[ i ] );
    						}
    						newSelector = groups.join( "," );
    					}

    					try {
    						push.apply( results,
    							newContext.querySelectorAll( newSelector )
    						);
    						return results;
    					} catch ( qsaError ) {
    						nonnativeSelectorCache( selector, true );
    					} finally {
    						if ( nid === expando ) {
    							context.removeAttribute( "id" );
    						}
    					}
    				}
    			}
    		}

    		// All others
    		return select( selector.replace( rtrimCSS, "$1" ), context, results, seed );
    	}

    	/**
    	 * Create key-value caches of limited size
    	 * @returns {function(string, object)} Returns the Object data after storing it on itself with
    	 *	property name the (space-suffixed) string and (if the cache is larger than Expr.cacheLength)
    	 *	deleting the oldest entry
    	 */
    	function createCache() {
    		var keys = [];

    		function cache( key, value ) {

    			// Use (key + " ") to avoid collision with native prototype properties
    			// (see https://github.com/jquery/sizzle/issues/157)
    			if ( keys.push( key + " " ) > Expr.cacheLength ) {

    				// Only keep the most recent entries
    				delete cache[ keys.shift() ];
    			}
    			return ( cache[ key + " " ] = value );
    		}
    		return cache;
    	}

    	/**
    	 * Mark a function for special use by jQuery selector module
    	 * @param {Function} fn The function to mark
    	 */
    	function markFunction( fn ) {
    		fn[ expando ] = true;
    		return fn;
    	}

    	/**
    	 * Support testing using an element
    	 * @param {Function} fn Passed the created element and returns a boolean result
    	 */
    	function assert( fn ) {
    		var el = document.createElement( "fieldset" );

    		try {
    			return !!fn( el );
    		} catch ( e ) {
    			return false;
    		} finally {

    			// Remove from its parent by default
    			if ( el.parentNode ) {
    				el.parentNode.removeChild( el );
    			}

    			// release memory in IE
    			el = null;
    		}
    	}

    	/**
    	 * Returns a function to use in pseudos for input types
    	 * @param {String} type
    	 */
    	function createInputPseudo( type ) {
    		return function( elem ) {
    			return nodeName( elem, "input" ) && elem.type === type;
    		};
    	}

    	/**
    	 * Returns a function to use in pseudos for buttons
    	 * @param {String} type
    	 */
    	function createButtonPseudo( type ) {
    		return function( elem ) {
    			return ( nodeName( elem, "input" ) || nodeName( elem, "button" ) ) &&
    				elem.type === type;
    		};
    	}

    	/**
    	 * Returns a function to use in pseudos for :enabled/:disabled
    	 * @param {Boolean} disabled true for :disabled; false for :enabled
    	 */
    	function createDisabledPseudo( disabled ) {

    		// Known :disabled false positives: fieldset[disabled] > legend:nth-of-type(n+2) :can-disable
    		return function( elem ) {

    			// Only certain elements can match :enabled or :disabled
    			// https://html.spec.whatwg.org/multipage/scripting.html#selector-enabled
    			// https://html.spec.whatwg.org/multipage/scripting.html#selector-disabled
    			if ( "form" in elem ) {

    				// Check for inherited disabledness on relevant non-disabled elements:
    				// * listed form-associated elements in a disabled fieldset
    				//   https://html.spec.whatwg.org/multipage/forms.html#category-listed
    				//   https://html.spec.whatwg.org/multipage/forms.html#concept-fe-disabled
    				// * option elements in a disabled optgroup
    				//   https://html.spec.whatwg.org/multipage/forms.html#concept-option-disabled
    				// All such elements have a "form" property.
    				if ( elem.parentNode && elem.disabled === false ) {

    					// Option elements defer to a parent optgroup if present
    					if ( "label" in elem ) {
    						if ( "label" in elem.parentNode ) {
    							return elem.parentNode.disabled === disabled;
    						} else {
    							return elem.disabled === disabled;
    						}
    					}

    					// Support: IE 6 - 11+
    					// Use the isDisabled shortcut property to check for disabled fieldset ancestors
    					return elem.isDisabled === disabled ||

    						// Where there is no isDisabled, check manually
    						elem.isDisabled !== !disabled &&
    							inDisabledFieldset( elem ) === disabled;
    				}

    				return elem.disabled === disabled;

    			// Try to winnow out elements that can't be disabled before trusting the disabled property.
    			// Some victims get caught in our net (label, legend, menu, track), but it shouldn't
    			// even exist on them, let alone have a boolean value.
    			} else if ( "label" in elem ) {
    				return elem.disabled === disabled;
    			}

    			// Remaining elements are neither :enabled nor :disabled
    			return false;
    		};
    	}

    	/**
    	 * Returns a function to use in pseudos for positionals
    	 * @param {Function} fn
    	 */
    	function createPositionalPseudo( fn ) {
    		return markFunction( function( argument ) {
    			argument = +argument;
    			return markFunction( function( seed, matches ) {
    				var j,
    					matchIndexes = fn( [], seed.length, argument ),
    					i = matchIndexes.length;

    				// Match elements found at the specified indexes
    				while ( i-- ) {
    					if ( seed[ ( j = matchIndexes[ i ] ) ] ) {
    						seed[ j ] = !( matches[ j ] = seed[ j ] );
    					}
    				}
    			} );
    		} );
    	}

    	/**
    	 * Checks a node for validity as a jQuery selector context
    	 * @param {Element|Object=} context
    	 * @returns {Element|Object|Boolean} The input node if acceptable, otherwise a falsy value
    	 */
    	function testContext( context ) {
    		return context && typeof context.getElementsByTagName !== "undefined" && context;
    	}

    	/**
    	 * Sets document-related variables once based on the current document
    	 * @param {Element|Object} [node] An element or document object to use to set the document
    	 * @returns {Object} Returns the current document
    	 */
    	function setDocument( node ) {
    		var subWindow,
    			doc = node ? node.ownerDocument || node : preferredDoc;

    		// Return early if doc is invalid or already selected
    		// Support: IE 11+, Edge 17 - 18+
    		// IE/Edge sometimes throw a "Permission denied" error when strict-comparing
    		// two documents; shallow comparisons work.
    		// eslint-disable-next-line eqeqeq
    		if ( doc == document || doc.nodeType !== 9 || !doc.documentElement ) {
    			return document;
    		}

    		// Update global variables
    		document = doc;
    		documentElement = document.documentElement;
    		documentIsHTML = !jQuery.isXMLDoc( document );

    		// Support: iOS 7 only, IE 9 - 11+
    		// Older browsers didn't support unprefixed `matches`.
    		matches = documentElement.matches ||
    			documentElement.webkitMatchesSelector ||
    			documentElement.msMatchesSelector;

    		// Support: IE 9 - 11+, Edge 12 - 18+
    		// Accessing iframe documents after unload throws "permission denied" errors (see trac-13936)
    		// Support: IE 11+, Edge 17 - 18+
    		// IE/Edge sometimes throw a "Permission denied" error when strict-comparing
    		// two documents; shallow comparisons work.
    		// eslint-disable-next-line eqeqeq
    		if ( preferredDoc != document &&
    			( subWindow = document.defaultView ) && subWindow.top !== subWindow ) {

    			// Support: IE 9 - 11+, Edge 12 - 18+
    			subWindow.addEventListener( "unload", unloadHandler );
    		}

    		// Support: IE <10
    		// Check if getElementById returns elements by name
    		// The broken getElementById methods don't pick up programmatically-set names,
    		// so use a roundabout getElementsByName test
    		support.getById = assert( function( el ) {
    			documentElement.appendChild( el ).id = jQuery.expando;
    			return !document.getElementsByName ||
    				!document.getElementsByName( jQuery.expando ).length;
    		} );

    		// Support: IE 9 only
    		// Check to see if it's possible to do matchesSelector
    		// on a disconnected node.
    		support.disconnectedMatch = assert( function( el ) {
    			return matches.call( el, "*" );
    		} );

    		// Support: IE 9 - 11+, Edge 12 - 18+
    		// IE/Edge don't support the :scope pseudo-class.
    		support.scope = assert( function() {
    			return document.querySelectorAll( ":scope" );
    		} );

    		// Support: Chrome 105 - 111 only, Safari 15.4 - 16.3 only
    		// Make sure the `:has()` argument is parsed unforgivingly.
    		// We include `*` in the test to detect buggy implementations that are
    		// _selectively_ forgiving (specifically when the list includes at least
    		// one valid selector).
    		// Note that we treat complete lack of support for `:has()` as if it were
    		// spec-compliant support, which is fine because use of `:has()` in such
    		// environments will fail in the qSA path and fall back to jQuery traversal
    		// anyway.
    		support.cssHas = assert( function() {
    			try {
    				document.querySelector( ":has(*,:jqfake)" );
    				return false;
    			} catch ( e ) {
    				return true;
    			}
    		} );

    		// ID filter and find
    		if ( support.getById ) {
    			Expr.filter.ID = function( id ) {
    				var attrId = id.replace( runescape, funescape );
    				return function( elem ) {
    					return elem.getAttribute( "id" ) === attrId;
    				};
    			};
    			Expr.find.ID = function( id, context ) {
    				if ( typeof context.getElementById !== "undefined" && documentIsHTML ) {
    					var elem = context.getElementById( id );
    					return elem ? [ elem ] : [];
    				}
    			};
    		} else {
    			Expr.filter.ID =  function( id ) {
    				var attrId = id.replace( runescape, funescape );
    				return function( elem ) {
    					var node = typeof elem.getAttributeNode !== "undefined" &&
    						elem.getAttributeNode( "id" );
    					return node && node.value === attrId;
    				};
    			};

    			// Support: IE 6 - 7 only
    			// getElementById is not reliable as a find shortcut
    			Expr.find.ID = function( id, context ) {
    				if ( typeof context.getElementById !== "undefined" && documentIsHTML ) {
    					var node, i, elems,
    						elem = context.getElementById( id );

    					if ( elem ) {

    						// Verify the id attribute
    						node = elem.getAttributeNode( "id" );
    						if ( node && node.value === id ) {
    							return [ elem ];
    						}

    						// Fall back on getElementsByName
    						elems = context.getElementsByName( id );
    						i = 0;
    						while ( ( elem = elems[ i++ ] ) ) {
    							node = elem.getAttributeNode( "id" );
    							if ( node && node.value === id ) {
    								return [ elem ];
    							}
    						}
    					}

    					return [];
    				}
    			};
    		}

    		// Tag
    		Expr.find.TAG = function( tag, context ) {
    			if ( typeof context.getElementsByTagName !== "undefined" ) {
    				return context.getElementsByTagName( tag );

    			// DocumentFragment nodes don't have gEBTN
    			} else {
    				return context.querySelectorAll( tag );
    			}
    		};

    		// Class
    		Expr.find.CLASS = function( className, context ) {
    			if ( typeof context.getElementsByClassName !== "undefined" && documentIsHTML ) {
    				return context.getElementsByClassName( className );
    			}
    		};

    		/* QSA/matchesSelector
    		---------------------------------------------------------------------- */

    		// QSA and matchesSelector support

    		rbuggyQSA = [];

    		// Build QSA regex
    		// Regex strategy adopted from Diego Perini
    		assert( function( el ) {

    			var input;

    			documentElement.appendChild( el ).innerHTML =
    				"<a id='" + expando + "' href='' disabled='disabled'></a>" +
    				"<select id='" + expando + "-\r\\' disabled='disabled'>" +
    				"<option selected=''></option></select>";

    			// Support: iOS <=7 - 8 only
    			// Boolean attributes and "value" are not treated correctly in some XML documents
    			if ( !el.querySelectorAll( "[selected]" ).length ) {
    				rbuggyQSA.push( "\\[" + whitespace + "*(?:value|" + booleans + ")" );
    			}

    			// Support: iOS <=7 - 8 only
    			if ( !el.querySelectorAll( "[id~=" + expando + "-]" ).length ) {
    				rbuggyQSA.push( "~=" );
    			}

    			// Support: iOS 8 only
    			// https://bugs.webkit.org/show_bug.cgi?id=136851
    			// In-page `selector#id sibling-combinator selector` fails
    			if ( !el.querySelectorAll( "a#" + expando + "+*" ).length ) {
    				rbuggyQSA.push( ".#.+[+~]" );
    			}

    			// Support: Chrome <=105+, Firefox <=104+, Safari <=15.4+
    			// In some of the document kinds, these selectors wouldn't work natively.
    			// This is probably OK but for backwards compatibility we want to maintain
    			// handling them through jQuery traversal in jQuery 3.x.
    			if ( !el.querySelectorAll( ":checked" ).length ) {
    				rbuggyQSA.push( ":checked" );
    			}

    			// Support: Windows 8 Native Apps
    			// The type and name attributes are restricted during .innerHTML assignment
    			input = document.createElement( "input" );
    			input.setAttribute( "type", "hidden" );
    			el.appendChild( input ).setAttribute( "name", "D" );

    			// Support: IE 9 - 11+
    			// IE's :disabled selector does not pick up the children of disabled fieldsets
    			// Support: Chrome <=105+, Firefox <=104+, Safari <=15.4+
    			// In some of the document kinds, these selectors wouldn't work natively.
    			// This is probably OK but for backwards compatibility we want to maintain
    			// handling them through jQuery traversal in jQuery 3.x.
    			documentElement.appendChild( el ).disabled = true;
    			if ( el.querySelectorAll( ":disabled" ).length !== 2 ) {
    				rbuggyQSA.push( ":enabled", ":disabled" );
    			}

    			// Support: IE 11+, Edge 15 - 18+
    			// IE 11/Edge don't find elements on a `[name='']` query in some cases.
    			// Adding a temporary attribute to the document before the selection works
    			// around the issue.
    			// Interestingly, IE 10 & older don't seem to have the issue.
    			input = document.createElement( "input" );
    			input.setAttribute( "name", "" );
    			el.appendChild( input );
    			if ( !el.querySelectorAll( "[name='']" ).length ) {
    				rbuggyQSA.push( "\\[" + whitespace + "*name" + whitespace + "*=" +
    					whitespace + "*(?:''|\"\")" );
    			}
    		} );

    		if ( !support.cssHas ) {

    			// Support: Chrome 105 - 110+, Safari 15.4 - 16.3+
    			// Our regular `try-catch` mechanism fails to detect natively-unsupported
    			// pseudo-classes inside `:has()` (such as `:has(:contains("Foo"))`)
    			// in browsers that parse the `:has()` argument as a forgiving selector list.
    			// https://drafts.csswg.org/selectors/#relational now requires the argument
    			// to be parsed unforgivingly, but browsers have not yet fully adjusted.
    			rbuggyQSA.push( ":has" );
    		}

    		rbuggyQSA = rbuggyQSA.length && new RegExp( rbuggyQSA.join( "|" ) );

    		/* Sorting
    		---------------------------------------------------------------------- */

    		// Document order sorting
    		sortOrder = function( a, b ) {

    			// Flag for duplicate removal
    			if ( a === b ) {
    				hasDuplicate = true;
    				return 0;
    			}

    			// Sort on method existence if only one input has compareDocumentPosition
    			var compare = !a.compareDocumentPosition - !b.compareDocumentPosition;
    			if ( compare ) {
    				return compare;
    			}

    			// Calculate position if both inputs belong to the same document
    			// Support: IE 11+, Edge 17 - 18+
    			// IE/Edge sometimes throw a "Permission denied" error when strict-comparing
    			// two documents; shallow comparisons work.
    			// eslint-disable-next-line eqeqeq
    			compare = ( a.ownerDocument || a ) == ( b.ownerDocument || b ) ?
    				a.compareDocumentPosition( b ) :

    				// Otherwise we know they are disconnected
    				1;

    			// Disconnected nodes
    			if ( compare & 1 ||
    				( !support.sortDetached && b.compareDocumentPosition( a ) === compare ) ) {

    				// Choose the first element that is related to our preferred document
    				// Support: IE 11+, Edge 17 - 18+
    				// IE/Edge sometimes throw a "Permission denied" error when strict-comparing
    				// two documents; shallow comparisons work.
    				// eslint-disable-next-line eqeqeq
    				if ( a === document || a.ownerDocument == preferredDoc &&
    					find.contains( preferredDoc, a ) ) {
    					return -1;
    				}

    				// Support: IE 11+, Edge 17 - 18+
    				// IE/Edge sometimes throw a "Permission denied" error when strict-comparing
    				// two documents; shallow comparisons work.
    				// eslint-disable-next-line eqeqeq
    				if ( b === document || b.ownerDocument == preferredDoc &&
    					find.contains( preferredDoc, b ) ) {
    					return 1;
    				}

    				// Maintain original order
    				return sortInput ?
    					( indexOf.call( sortInput, a ) - indexOf.call( sortInput, b ) ) :
    					0;
    			}

    			return compare & 4 ? -1 : 1;
    		};

    		return document;
    	}

    	find.matches = function( expr, elements ) {
    		return find( expr, null, null, elements );
    	};

    	find.matchesSelector = function( elem, expr ) {
    		setDocument( elem );

    		if ( documentIsHTML &&
    			!nonnativeSelectorCache[ expr + " " ] &&
    			( !rbuggyQSA || !rbuggyQSA.test( expr ) ) ) {

    			try {
    				var ret = matches.call( elem, expr );

    				// IE 9's matchesSelector returns false on disconnected nodes
    				if ( ret || support.disconnectedMatch ||

    						// As well, disconnected nodes are said to be in a document
    						// fragment in IE 9
    						elem.document && elem.document.nodeType !== 11 ) {
    					return ret;
    				}
    			} catch ( e ) {
    				nonnativeSelectorCache( expr, true );
    			}
    		}

    		return find( expr, document, null, [ elem ] ).length > 0;
    	};

    	find.contains = function( context, elem ) {

    		// Set document vars if needed
    		// Support: IE 11+, Edge 17 - 18+
    		// IE/Edge sometimes throw a "Permission denied" error when strict-comparing
    		// two documents; shallow comparisons work.
    		// eslint-disable-next-line eqeqeq
    		if ( ( context.ownerDocument || context ) != document ) {
    			setDocument( context );
    		}
    		return jQuery.contains( context, elem );
    	};


    	find.attr = function( elem, name ) {

    		// Set document vars if needed
    		// Support: IE 11+, Edge 17 - 18+
    		// IE/Edge sometimes throw a "Permission denied" error when strict-comparing
    		// two documents; shallow comparisons work.
    		// eslint-disable-next-line eqeqeq
    		if ( ( elem.ownerDocument || elem ) != document ) {
    			setDocument( elem );
    		}

    		var fn = Expr.attrHandle[ name.toLowerCase() ],

    			// Don't get fooled by Object.prototype properties (see trac-13807)
    			val = fn && hasOwn.call( Expr.attrHandle, name.toLowerCase() ) ?
    				fn( elem, name, !documentIsHTML ) :
    				undefined;

    		if ( val !== undefined ) {
    			return val;
    		}

    		return elem.getAttribute( name );
    	};

    	find.error = function( msg ) {
    		throw new Error( "Syntax error, unrecognized expression: " + msg );
    	};

    	/**
    	 * Document sorting and removing duplicates
    	 * @param {ArrayLike} results
    	 */
    	jQuery.uniqueSort = function( results ) {
    		var elem,
    			duplicates = [],
    			j = 0,
    			i = 0;

    		// Unless we *know* we can detect duplicates, assume their presence
    		//
    		// Support: Android <=4.0+
    		// Testing for detecting duplicates is unpredictable so instead assume we can't
    		// depend on duplicate detection in all browsers without a stable sort.
    		hasDuplicate = !support.sortStable;
    		sortInput = !support.sortStable && slice.call( results, 0 );
    		sort.call( results, sortOrder );

    		if ( hasDuplicate ) {
    			while ( ( elem = results[ i++ ] ) ) {
    				if ( elem === results[ i ] ) {
    					j = duplicates.push( i );
    				}
    			}
    			while ( j-- ) {
    				splice.call( results, duplicates[ j ], 1 );
    			}
    		}

    		// Clear input after sorting to release objects
    		// See https://github.com/jquery/sizzle/pull/225
    		sortInput = null;

    		return results;
    	};

    	jQuery.fn.uniqueSort = function() {
    		return this.pushStack( jQuery.uniqueSort( slice.apply( this ) ) );
    	};

    	Expr = jQuery.expr = {

    		// Can be adjusted by the user
    		cacheLength: 50,

    		createPseudo: markFunction,

    		match: matchExpr,

    		attrHandle: {},

    		find: {},

    		relative: {
    			">": { dir: "parentNode", first: true },
    			" ": { dir: "parentNode" },
    			"+": { dir: "previousSibling", first: true },
    			"~": { dir: "previousSibling" }
    		},

    		preFilter: {
    			ATTR: function( match ) {
    				match[ 1 ] = match[ 1 ].replace( runescape, funescape );

    				// Move the given value to match[3] whether quoted or unquoted
    				match[ 3 ] = ( match[ 3 ] || match[ 4 ] || match[ 5 ] || "" )
    					.replace( runescape, funescape );

    				if ( match[ 2 ] === "~=" ) {
    					match[ 3 ] = " " + match[ 3 ] + " ";
    				}

    				return match.slice( 0, 4 );
    			},

    			CHILD: function( match ) {

    				/* matches from matchExpr["CHILD"]
    					1 type (only|nth|...)
    					2 what (child|of-type)
    					3 argument (even|odd|\d*|\d*n([+-]\d+)?|...)
    					4 xn-component of xn+y argument ([+-]?\d*n|)
    					5 sign of xn-component
    					6 x of xn-component
    					7 sign of y-component
    					8 y of y-component
    				*/
    				match[ 1 ] = match[ 1 ].toLowerCase();

    				if ( match[ 1 ].slice( 0, 3 ) === "nth" ) {

    					// nth-* requires argument
    					if ( !match[ 3 ] ) {
    						find.error( match[ 0 ] );
    					}

    					// numeric x and y parameters for Expr.filter.CHILD
    					// remember that false/true cast respectively to 0/1
    					match[ 4 ] = +( match[ 4 ] ?
    						match[ 5 ] + ( match[ 6 ] || 1 ) :
    						2 * ( match[ 3 ] === "even" || match[ 3 ] === "odd" )
    					);
    					match[ 5 ] = +( ( match[ 7 ] + match[ 8 ] ) || match[ 3 ] === "odd" );

    				// other types prohibit arguments
    				} else if ( match[ 3 ] ) {
    					find.error( match[ 0 ] );
    				}

    				return match;
    			},

    			PSEUDO: function( match ) {
    				var excess,
    					unquoted = !match[ 6 ] && match[ 2 ];

    				if ( matchExpr.CHILD.test( match[ 0 ] ) ) {
    					return null;
    				}

    				// Accept quoted arguments as-is
    				if ( match[ 3 ] ) {
    					match[ 2 ] = match[ 4 ] || match[ 5 ] || "";

    				// Strip excess characters from unquoted arguments
    				} else if ( unquoted && rpseudo.test( unquoted ) &&

    					// Get excess from tokenize (recursively)
    					( excess = tokenize( unquoted, true ) ) &&

    					// advance to the next closing parenthesis
    					( excess = unquoted.indexOf( ")", unquoted.length - excess ) - unquoted.length ) ) {

    					// excess is a negative index
    					match[ 0 ] = match[ 0 ].slice( 0, excess );
    					match[ 2 ] = unquoted.slice( 0, excess );
    				}

    				// Return only captures needed by the pseudo filter method (type and argument)
    				return match.slice( 0, 3 );
    			}
    		},

    		filter: {

    			TAG: function( nodeNameSelector ) {
    				var expectedNodeName = nodeNameSelector.replace( runescape, funescape ).toLowerCase();
    				return nodeNameSelector === "*" ?
    					function() {
    						return true;
    					} :
    					function( elem ) {
    						return nodeName( elem, expectedNodeName );
    					};
    			},

    			CLASS: function( className ) {
    				var pattern = classCache[ className + " " ];

    				return pattern ||
    					( pattern = new RegExp( "(^|" + whitespace + ")" + className +
    						"(" + whitespace + "|$)" ) ) &&
    					classCache( className, function( elem ) {
    						return pattern.test(
    							typeof elem.className === "string" && elem.className ||
    								typeof elem.getAttribute !== "undefined" &&
    									elem.getAttribute( "class" ) ||
    								""
    						);
    					} );
    			},

    			ATTR: function( name, operator, check ) {
    				return function( elem ) {
    					var result = find.attr( elem, name );

    					if ( result == null ) {
    						return operator === "!=";
    					}
    					if ( !operator ) {
    						return true;
    					}

    					result += "";

    					if ( operator === "=" ) {
    						return result === check;
    					}
    					if ( operator === "!=" ) {
    						return result !== check;
    					}
    					if ( operator === "^=" ) {
    						return check && result.indexOf( check ) === 0;
    					}
    					if ( operator === "*=" ) {
    						return check && result.indexOf( check ) > -1;
    					}
    					if ( operator === "$=" ) {
    						return check && result.slice( -check.length ) === check;
    					}
    					if ( operator === "~=" ) {
    						return ( " " + result.replace( rwhitespace, " " ) + " " )
    							.indexOf( check ) > -1;
    					}
    					if ( operator === "|=" ) {
    						return result === check || result.slice( 0, check.length + 1 ) === check + "-";
    					}

    					return false;
    				};
    			},

    			CHILD: function( type, what, _argument, first, last ) {
    				var simple = type.slice( 0, 3 ) !== "nth",
    					forward = type.slice( -4 ) !== "last",
    					ofType = what === "of-type";

    				return first === 1 && last === 0 ?

    					// Shortcut for :nth-*(n)
    					function( elem ) {
    						return !!elem.parentNode;
    					} :

    					function( elem, _context, xml ) {
    						var cache, outerCache, node, nodeIndex, start,
    							dir = simple !== forward ? "nextSibling" : "previousSibling",
    							parent = elem.parentNode,
    							name = ofType && elem.nodeName.toLowerCase(),
    							useCache = !xml && !ofType,
    							diff = false;

    						if ( parent ) {

    							// :(first|last|only)-(child|of-type)
    							if ( simple ) {
    								while ( dir ) {
    									node = elem;
    									while ( ( node = node[ dir ] ) ) {
    										if ( ofType ?
    											nodeName( node, name ) :
    											node.nodeType === 1 ) {

    											return false;
    										}
    									}

    									// Reverse direction for :only-* (if we haven't yet done so)
    									start = dir = type === "only" && !start && "nextSibling";
    								}
    								return true;
    							}

    							start = [ forward ? parent.firstChild : parent.lastChild ];

    							// non-xml :nth-child(...) stores cache data on `parent`
    							if ( forward && useCache ) {

    								// Seek `elem` from a previously-cached index
    								outerCache = parent[ expando ] || ( parent[ expando ] = {} );
    								cache = outerCache[ type ] || [];
    								nodeIndex = cache[ 0 ] === dirruns && cache[ 1 ];
    								diff = nodeIndex && cache[ 2 ];
    								node = nodeIndex && parent.childNodes[ nodeIndex ];

    								while ( ( node = ++nodeIndex && node && node[ dir ] ||

    									// Fallback to seeking `elem` from the start
    									( diff = nodeIndex = 0 ) || start.pop() ) ) {

    									// When found, cache indexes on `parent` and break
    									if ( node.nodeType === 1 && ++diff && node === elem ) {
    										outerCache[ type ] = [ dirruns, nodeIndex, diff ];
    										break;
    									}
    								}

    							} else {

    								// Use previously-cached element index if available
    								if ( useCache ) {
    									outerCache = elem[ expando ] || ( elem[ expando ] = {} );
    									cache = outerCache[ type ] || [];
    									nodeIndex = cache[ 0 ] === dirruns && cache[ 1 ];
    									diff = nodeIndex;
    								}

    								// xml :nth-child(...)
    								// or :nth-last-child(...) or :nth(-last)?-of-type(...)
    								if ( diff === false ) {

    									// Use the same loop as above to seek `elem` from the start
    									while ( ( node = ++nodeIndex && node && node[ dir ] ||
    										( diff = nodeIndex = 0 ) || start.pop() ) ) {

    										if ( ( ofType ?
    											nodeName( node, name ) :
    											node.nodeType === 1 ) &&
    											++diff ) {

    											// Cache the index of each encountered element
    											if ( useCache ) {
    												outerCache = node[ expando ] ||
    													( node[ expando ] = {} );
    												outerCache[ type ] = [ dirruns, diff ];
    											}

    											if ( node === elem ) {
    												break;
    											}
    										}
    									}
    								}
    							}

    							// Incorporate the offset, then check against cycle size
    							diff -= last;
    							return diff === first || ( diff % first === 0 && diff / first >= 0 );
    						}
    					};
    			},

    			PSEUDO: function( pseudo, argument ) {

    				// pseudo-class names are case-insensitive
    				// https://www.w3.org/TR/selectors/#pseudo-classes
    				// Prioritize by case sensitivity in case custom pseudos are added with uppercase letters
    				// Remember that setFilters inherits from pseudos
    				var args,
    					fn = Expr.pseudos[ pseudo ] || Expr.setFilters[ pseudo.toLowerCase() ] ||
    						find.error( "unsupported pseudo: " + pseudo );

    				// The user may use createPseudo to indicate that
    				// arguments are needed to create the filter function
    				// just as jQuery does
    				if ( fn[ expando ] ) {
    					return fn( argument );
    				}

    				// But maintain support for old signatures
    				if ( fn.length > 1 ) {
    					args = [ pseudo, pseudo, "", argument ];
    					return Expr.setFilters.hasOwnProperty( pseudo.toLowerCase() ) ?
    						markFunction( function( seed, matches ) {
    							var idx,
    								matched = fn( seed, argument ),
    								i = matched.length;
    							while ( i-- ) {
    								idx = indexOf.call( seed, matched[ i ] );
    								seed[ idx ] = !( matches[ idx ] = matched[ i ] );
    							}
    						} ) :
    						function( elem ) {
    							return fn( elem, 0, args );
    						};
    				}

    				return fn;
    			}
    		},

    		pseudos: {

    			// Potentially complex pseudos
    			not: markFunction( function( selector ) {

    				// Trim the selector passed to compile
    				// to avoid treating leading and trailing
    				// spaces as combinators
    				var input = [],
    					results = [],
    					matcher = compile( selector.replace( rtrimCSS, "$1" ) );

    				return matcher[ expando ] ?
    					markFunction( function( seed, matches, _context, xml ) {
    						var elem,
    							unmatched = matcher( seed, null, xml, [] ),
    							i = seed.length;

    						// Match elements unmatched by `matcher`
    						while ( i-- ) {
    							if ( ( elem = unmatched[ i ] ) ) {
    								seed[ i ] = !( matches[ i ] = elem );
    							}
    						}
    					} ) :
    					function( elem, _context, xml ) {
    						input[ 0 ] = elem;
    						matcher( input, null, xml, results );

    						// Don't keep the element
    						// (see https://github.com/jquery/sizzle/issues/299)
    						input[ 0 ] = null;
    						return !results.pop();
    					};
    			} ),

    			has: markFunction( function( selector ) {
    				return function( elem ) {
    					return find( selector, elem ).length > 0;
    				};
    			} ),

    			contains: markFunction( function( text ) {
    				text = text.replace( runescape, funescape );
    				return function( elem ) {
    					return ( elem.textContent || jQuery.text( elem ) ).indexOf( text ) > -1;
    				};
    			} ),

    			// "Whether an element is represented by a :lang() selector
    			// is based solely on the element's language value
    			// being equal to the identifier C,
    			// or beginning with the identifier C immediately followed by "-".
    			// The matching of C against the element's language value is performed case-insensitively.
    			// The identifier C does not have to be a valid language name."
    			// https://www.w3.org/TR/selectors/#lang-pseudo
    			lang: markFunction( function( lang ) {

    				// lang value must be a valid identifier
    				if ( !ridentifier.test( lang || "" ) ) {
    					find.error( "unsupported lang: " + lang );
    				}
    				lang = lang.replace( runescape, funescape ).toLowerCase();
    				return function( elem ) {
    					var elemLang;
    					do {
    						if ( ( elemLang = documentIsHTML ?
    							elem.lang :
    							elem.getAttribute( "xml:lang" ) || elem.getAttribute( "lang" ) ) ) {

    							elemLang = elemLang.toLowerCase();
    							return elemLang === lang || elemLang.indexOf( lang + "-" ) === 0;
    						}
    					} while ( ( elem = elem.parentNode ) && elem.nodeType === 1 );
    					return false;
    				};
    			} ),

    			// Miscellaneous
    			target: function( elem ) {
    				var hash = window.location && window.location.hash;
    				return hash && hash.slice( 1 ) === elem.id;
    			},

    			root: function( elem ) {
    				return elem === documentElement;
    			},

    			focus: function( elem ) {
    				return elem === safeActiveElement() &&
    					document.hasFocus() &&
    					!!( elem.type || elem.href || ~elem.tabIndex );
    			},

    			// Boolean properties
    			enabled: createDisabledPseudo( false ),
    			disabled: createDisabledPseudo( true ),

    			checked: function( elem ) {

    				// In CSS3, :checked should return both checked and selected elements
    				// https://www.w3.org/TR/2011/REC-css3-selectors-20110929/#checked
    				return ( nodeName( elem, "input" ) && !!elem.checked ) ||
    					( nodeName( elem, "option" ) && !!elem.selected );
    			},

    			selected: function( elem ) {

    				// Support: IE <=11+
    				// Accessing the selectedIndex property
    				// forces the browser to treat the default option as
    				// selected when in an optgroup.
    				if ( elem.parentNode ) {
    					// eslint-disable-next-line no-unused-expressions
    					elem.parentNode.selectedIndex;
    				}

    				return elem.selected === true;
    			},

    			// Contents
    			empty: function( elem ) {

    				// https://www.w3.org/TR/selectors/#empty-pseudo
    				// :empty is negated by element (1) or content nodes (text: 3; cdata: 4; entity ref: 5),
    				//   but not by others (comment: 8; processing instruction: 7; etc.)
    				// nodeType < 6 works because attributes (2) do not appear as children
    				for ( elem = elem.firstChild; elem; elem = elem.nextSibling ) {
    					if ( elem.nodeType < 6 ) {
    						return false;
    					}
    				}
    				return true;
    			},

    			parent: function( elem ) {
    				return !Expr.pseudos.empty( elem );
    			},

    			// Element/input types
    			header: function( elem ) {
    				return rheader.test( elem.nodeName );
    			},

    			input: function( elem ) {
    				return rinputs.test( elem.nodeName );
    			},

    			button: function( elem ) {
    				return nodeName( elem, "input" ) && elem.type === "button" ||
    					nodeName( elem, "button" );
    			},

    			text: function( elem ) {
    				var attr;
    				return nodeName( elem, "input" ) && elem.type === "text" &&

    					// Support: IE <10 only
    					// New HTML5 attribute values (e.g., "search") appear
    					// with elem.type === "text"
    					( ( attr = elem.getAttribute( "type" ) ) == null ||
    						attr.toLowerCase() === "text" );
    			},

    			// Position-in-collection
    			first: createPositionalPseudo( function() {
    				return [ 0 ];
    			} ),

    			last: createPositionalPseudo( function( _matchIndexes, length ) {
    				return [ length - 1 ];
    			} ),

    			eq: createPositionalPseudo( function( _matchIndexes, length, argument ) {
    				return [ argument < 0 ? argument + length : argument ];
    			} ),

    			even: createPositionalPseudo( function( matchIndexes, length ) {
    				var i = 0;
    				for ( ; i < length; i += 2 ) {
    					matchIndexes.push( i );
    				}
    				return matchIndexes;
    			} ),

    			odd: createPositionalPseudo( function( matchIndexes, length ) {
    				var i = 1;
    				for ( ; i < length; i += 2 ) {
    					matchIndexes.push( i );
    				}
    				return matchIndexes;
    			} ),

    			lt: createPositionalPseudo( function( matchIndexes, length, argument ) {
    				var i;

    				if ( argument < 0 ) {
    					i = argument + length;
    				} else if ( argument > length ) {
    					i = length;
    				} else {
    					i = argument;
    				}

    				for ( ; --i >= 0; ) {
    					matchIndexes.push( i );
    				}
    				return matchIndexes;
    			} ),

    			gt: createPositionalPseudo( function( matchIndexes, length, argument ) {
    				var i = argument < 0 ? argument + length : argument;
    				for ( ; ++i < length; ) {
    					matchIndexes.push( i );
    				}
    				return matchIndexes;
    			} )
    		}
    	};

    	Expr.pseudos.nth = Expr.pseudos.eq;

    	// Add button/input type pseudos
    	for ( i in { radio: true, checkbox: true, file: true, password: true, image: true } ) {
    		Expr.pseudos[ i ] = createInputPseudo( i );
    	}
    	for ( i in { submit: true, reset: true } ) {
    		Expr.pseudos[ i ] = createButtonPseudo( i );
    	}

    	// Easy API for creating new setFilters
    	function setFilters() {}
    	setFilters.prototype = Expr.filters = Expr.pseudos;
    	Expr.setFilters = new setFilters();

    	function tokenize( selector, parseOnly ) {
    		var matched, match, tokens, type,
    			soFar, groups, preFilters,
    			cached = tokenCache[ selector + " " ];

    		if ( cached ) {
    			return parseOnly ? 0 : cached.slice( 0 );
    		}

    		soFar = selector;
    		groups = [];
    		preFilters = Expr.preFilter;

    		while ( soFar ) {

    			// Comma and first run
    			if ( !matched || ( match = rcomma.exec( soFar ) ) ) {
    				if ( match ) {

    					// Don't consume trailing commas as valid
    					soFar = soFar.slice( match[ 0 ].length ) || soFar;
    				}
    				groups.push( ( tokens = [] ) );
    			}

    			matched = false;

    			// Combinators
    			if ( ( match = rleadingCombinator.exec( soFar ) ) ) {
    				matched = match.shift();
    				tokens.push( {
    					value: matched,

    					// Cast descendant combinators to space
    					type: match[ 0 ].replace( rtrimCSS, " " )
    				} );
    				soFar = soFar.slice( matched.length );
    			}

    			// Filters
    			for ( type in Expr.filter ) {
    				if ( ( match = matchExpr[ type ].exec( soFar ) ) && ( !preFilters[ type ] ||
    					( match = preFilters[ type ]( match ) ) ) ) {
    					matched = match.shift();
    					tokens.push( {
    						value: matched,
    						type: type,
    						matches: match
    					} );
    					soFar = soFar.slice( matched.length );
    				}
    			}

    			if ( !matched ) {
    				break;
    			}
    		}

    		// Return the length of the invalid excess
    		// if we're just parsing
    		// Otherwise, throw an error or return tokens
    		if ( parseOnly ) {
    			return soFar.length;
    		}

    		return soFar ?
    			find.error( selector ) :

    			// Cache the tokens
    			tokenCache( selector, groups ).slice( 0 );
    	}

    	function toSelector( tokens ) {
    		var i = 0,
    			len = tokens.length,
    			selector = "";
    		for ( ; i < len; i++ ) {
    			selector += tokens[ i ].value;
    		}
    		return selector;
    	}

    	function addCombinator( matcher, combinator, base ) {
    		var dir = combinator.dir,
    			skip = combinator.next,
    			key = skip || dir,
    			checkNonElements = base && key === "parentNode",
    			doneName = done++;

    		return combinator.first ?

    			// Check against closest ancestor/preceding element
    			function( elem, context, xml ) {
    				while ( ( elem = elem[ dir ] ) ) {
    					if ( elem.nodeType === 1 || checkNonElements ) {
    						return matcher( elem, context, xml );
    					}
    				}
    				return false;
    			} :

    			// Check against all ancestor/preceding elements
    			function( elem, context, xml ) {
    				var oldCache, outerCache,
    					newCache = [ dirruns, doneName ];

    				// We can't set arbitrary data on XML nodes, so they don't benefit from combinator caching
    				if ( xml ) {
    					while ( ( elem = elem[ dir ] ) ) {
    						if ( elem.nodeType === 1 || checkNonElements ) {
    							if ( matcher( elem, context, xml ) ) {
    								return true;
    							}
    						}
    					}
    				} else {
    					while ( ( elem = elem[ dir ] ) ) {
    						if ( elem.nodeType === 1 || checkNonElements ) {
    							outerCache = elem[ expando ] || ( elem[ expando ] = {} );

    							if ( skip && nodeName( elem, skip ) ) {
    								elem = elem[ dir ] || elem;
    							} else if ( ( oldCache = outerCache[ key ] ) &&
    								oldCache[ 0 ] === dirruns && oldCache[ 1 ] === doneName ) {

    								// Assign to newCache so results back-propagate to previous elements
    								return ( newCache[ 2 ] = oldCache[ 2 ] );
    							} else {

    								// Reuse newcache so results back-propagate to previous elements
    								outerCache[ key ] = newCache;

    								// A match means we're done; a fail means we have to keep checking
    								if ( ( newCache[ 2 ] = matcher( elem, context, xml ) ) ) {
    									return true;
    								}
    							}
    						}
    					}
    				}
    				return false;
    			};
    	}

    	function elementMatcher( matchers ) {
    		return matchers.length > 1 ?
    			function( elem, context, xml ) {
    				var i = matchers.length;
    				while ( i-- ) {
    					if ( !matchers[ i ]( elem, context, xml ) ) {
    						return false;
    					}
    				}
    				return true;
    			} :
    			matchers[ 0 ];
    	}

    	function multipleContexts( selector, contexts, results ) {
    		var i = 0,
    			len = contexts.length;
    		for ( ; i < len; i++ ) {
    			find( selector, contexts[ i ], results );
    		}
    		return results;
    	}

    	function condense( unmatched, map, filter, context, xml ) {
    		var elem,
    			newUnmatched = [],
    			i = 0,
    			len = unmatched.length,
    			mapped = map != null;

    		for ( ; i < len; i++ ) {
    			if ( ( elem = unmatched[ i ] ) ) {
    				if ( !filter || filter( elem, context, xml ) ) {
    					newUnmatched.push( elem );
    					if ( mapped ) {
    						map.push( i );
    					}
    				}
    			}
    		}

    		return newUnmatched;
    	}

    	function setMatcher( preFilter, selector, matcher, postFilter, postFinder, postSelector ) {
    		if ( postFilter && !postFilter[ expando ] ) {
    			postFilter = setMatcher( postFilter );
    		}
    		if ( postFinder && !postFinder[ expando ] ) {
    			postFinder = setMatcher( postFinder, postSelector );
    		}
    		return markFunction( function( seed, results, context, xml ) {
    			var temp, i, elem, matcherOut,
    				preMap = [],
    				postMap = [],
    				preexisting = results.length,

    				// Get initial elements from seed or context
    				elems = seed ||
    					multipleContexts( selector || "*",
    						context.nodeType ? [ context ] : context, [] ),

    				// Prefilter to get matcher input, preserving a map for seed-results synchronization
    				matcherIn = preFilter && ( seed || !selector ) ?
    					condense( elems, preMap, preFilter, context, xml ) :
    					elems;

    			if ( matcher ) {

    				// If we have a postFinder, or filtered seed, or non-seed postFilter
    				// or preexisting results,
    				matcherOut = postFinder || ( seed ? preFilter : preexisting || postFilter ) ?

    					// ...intermediate processing is necessary
    					[] :

    					// ...otherwise use results directly
    					results;

    				// Find primary matches
    				matcher( matcherIn, matcherOut, context, xml );
    			} else {
    				matcherOut = matcherIn;
    			}

    			// Apply postFilter
    			if ( postFilter ) {
    				temp = condense( matcherOut, postMap );
    				postFilter( temp, [], context, xml );

    				// Un-match failing elements by moving them back to matcherIn
    				i = temp.length;
    				while ( i-- ) {
    					if ( ( elem = temp[ i ] ) ) {
    						matcherOut[ postMap[ i ] ] = !( matcherIn[ postMap[ i ] ] = elem );
    					}
    				}
    			}

    			if ( seed ) {
    				if ( postFinder || preFilter ) {
    					if ( postFinder ) {

    						// Get the final matcherOut by condensing this intermediate into postFinder contexts
    						temp = [];
    						i = matcherOut.length;
    						while ( i-- ) {
    							if ( ( elem = matcherOut[ i ] ) ) {

    								// Restore matcherIn since elem is not yet a final match
    								temp.push( ( matcherIn[ i ] = elem ) );
    							}
    						}
    						postFinder( null, ( matcherOut = [] ), temp, xml );
    					}

    					// Move matched elements from seed to results to keep them synchronized
    					i = matcherOut.length;
    					while ( i-- ) {
    						if ( ( elem = matcherOut[ i ] ) &&
    							( temp = postFinder ? indexOf.call( seed, elem ) : preMap[ i ] ) > -1 ) {

    							seed[ temp ] = !( results[ temp ] = elem );
    						}
    					}
    				}

    			// Add elements to results, through postFinder if defined
    			} else {
    				matcherOut = condense(
    					matcherOut === results ?
    						matcherOut.splice( preexisting, matcherOut.length ) :
    						matcherOut
    				);
    				if ( postFinder ) {
    					postFinder( null, results, matcherOut, xml );
    				} else {
    					push.apply( results, matcherOut );
    				}
    			}
    		} );
    	}

    	function matcherFromTokens( tokens ) {
    		var checkContext, matcher, j,
    			len = tokens.length,
    			leadingRelative = Expr.relative[ tokens[ 0 ].type ],
    			implicitRelative = leadingRelative || Expr.relative[ " " ],
    			i = leadingRelative ? 1 : 0,

    			// The foundational matcher ensures that elements are reachable from top-level context(s)
    			matchContext = addCombinator( function( elem ) {
    				return elem === checkContext;
    			}, implicitRelative, true ),
    			matchAnyContext = addCombinator( function( elem ) {
    				return indexOf.call( checkContext, elem ) > -1;
    			}, implicitRelative, true ),
    			matchers = [ function( elem, context, xml ) {

    				// Support: IE 11+, Edge 17 - 18+
    				// IE/Edge sometimes throw a "Permission denied" error when strict-comparing
    				// two documents; shallow comparisons work.
    				// eslint-disable-next-line eqeqeq
    				var ret = ( !leadingRelative && ( xml || context != outermostContext ) ) || (
    					( checkContext = context ).nodeType ?
    						matchContext( elem, context, xml ) :
    						matchAnyContext( elem, context, xml ) );

    				// Avoid hanging onto element
    				// (see https://github.com/jquery/sizzle/issues/299)
    				checkContext = null;
    				return ret;
    			} ];

    		for ( ; i < len; i++ ) {
    			if ( ( matcher = Expr.relative[ tokens[ i ].type ] ) ) {
    				matchers = [ addCombinator( elementMatcher( matchers ), matcher ) ];
    			} else {
    				matcher = Expr.filter[ tokens[ i ].type ].apply( null, tokens[ i ].matches );

    				// Return special upon seeing a positional matcher
    				if ( matcher[ expando ] ) {

    					// Find the next relative operator (if any) for proper handling
    					j = ++i;
    					for ( ; j < len; j++ ) {
    						if ( Expr.relative[ tokens[ j ].type ] ) {
    							break;
    						}
    					}
    					return setMatcher(
    						i > 1 && elementMatcher( matchers ),
    						i > 1 && toSelector(

    							// If the preceding token was a descendant combinator, insert an implicit any-element `*`
    							tokens.slice( 0, i - 1 )
    								.concat( { value: tokens[ i - 2 ].type === " " ? "*" : "" } )
    						).replace( rtrimCSS, "$1" ),
    						matcher,
    						i < j && matcherFromTokens( tokens.slice( i, j ) ),
    						j < len && matcherFromTokens( ( tokens = tokens.slice( j ) ) ),
    						j < len && toSelector( tokens )
    					);
    				}
    				matchers.push( matcher );
    			}
    		}

    		return elementMatcher( matchers );
    	}

    	function matcherFromGroupMatchers( elementMatchers, setMatchers ) {
    		var bySet = setMatchers.length > 0,
    			byElement = elementMatchers.length > 0,
    			superMatcher = function( seed, context, xml, results, outermost ) {
    				var elem, j, matcher,
    					matchedCount = 0,
    					i = "0",
    					unmatched = seed && [],
    					setMatched = [],
    					contextBackup = outermostContext,

    					// We must always have either seed elements or outermost context
    					elems = seed || byElement && Expr.find.TAG( "*", outermost ),

    					// Use integer dirruns iff this is the outermost matcher
    					dirrunsUnique = ( dirruns += contextBackup == null ? 1 : Math.random() || 0.1 ),
    					len = elems.length;

    				if ( outermost ) {

    					// Support: IE 11+, Edge 17 - 18+
    					// IE/Edge sometimes throw a "Permission denied" error when strict-comparing
    					// two documents; shallow comparisons work.
    					// eslint-disable-next-line eqeqeq
    					outermostContext = context == document || context || outermost;
    				}

    				// Add elements passing elementMatchers directly to results
    				// Support: iOS <=7 - 9 only
    				// Tolerate NodeList properties (IE: "length"; Safari: <number>) matching
    				// elements by id. (see trac-14142)
    				for ( ; i !== len && ( elem = elems[ i ] ) != null; i++ ) {
    					if ( byElement && elem ) {
    						j = 0;

    						// Support: IE 11+, Edge 17 - 18+
    						// IE/Edge sometimes throw a "Permission denied" error when strict-comparing
    						// two documents; shallow comparisons work.
    						// eslint-disable-next-line eqeqeq
    						if ( !context && elem.ownerDocument != document ) {
    							setDocument( elem );
    							xml = !documentIsHTML;
    						}
    						while ( ( matcher = elementMatchers[ j++ ] ) ) {
    							if ( matcher( elem, context || document, xml ) ) {
    								push.call( results, elem );
    								break;
    							}
    						}
    						if ( outermost ) {
    							dirruns = dirrunsUnique;
    						}
    					}

    					// Track unmatched elements for set filters
    					if ( bySet ) {

    						// They will have gone through all possible matchers
    						if ( ( elem = !matcher && elem ) ) {
    							matchedCount--;
    						}

    						// Lengthen the array for every element, matched or not
    						if ( seed ) {
    							unmatched.push( elem );
    						}
    					}
    				}

    				// `i` is now the count of elements visited above, and adding it to `matchedCount`
    				// makes the latter nonnegative.
    				matchedCount += i;

    				// Apply set filters to unmatched elements
    				// NOTE: This can be skipped if there are no unmatched elements (i.e., `matchedCount`
    				// equals `i`), unless we didn't visit _any_ elements in the above loop because we have
    				// no element matchers and no seed.
    				// Incrementing an initially-string "0" `i` allows `i` to remain a string only in that
    				// case, which will result in a "00" `matchedCount` that differs from `i` but is also
    				// numerically zero.
    				if ( bySet && i !== matchedCount ) {
    					j = 0;
    					while ( ( matcher = setMatchers[ j++ ] ) ) {
    						matcher( unmatched, setMatched, context, xml );
    					}

    					if ( seed ) {

    						// Reintegrate element matches to eliminate the need for sorting
    						if ( matchedCount > 0 ) {
    							while ( i-- ) {
    								if ( !( unmatched[ i ] || setMatched[ i ] ) ) {
    									setMatched[ i ] = pop.call( results );
    								}
    							}
    						}

    						// Discard index placeholder values to get only actual matches
    						setMatched = condense( setMatched );
    					}

    					// Add matches to results
    					push.apply( results, setMatched );

    					// Seedless set matches succeeding multiple successful matchers stipulate sorting
    					if ( outermost && !seed && setMatched.length > 0 &&
    						( matchedCount + setMatchers.length ) > 1 ) {

    						jQuery.uniqueSort( results );
    					}
    				}

    				// Override manipulation of globals by nested matchers
    				if ( outermost ) {
    					dirruns = dirrunsUnique;
    					outermostContext = contextBackup;
    				}

    				return unmatched;
    			};

    		return bySet ?
    			markFunction( superMatcher ) :
    			superMatcher;
    	}

    	function compile( selector, match /* Internal Use Only */ ) {
    		var i,
    			setMatchers = [],
    			elementMatchers = [],
    			cached = compilerCache[ selector + " " ];

    		if ( !cached ) {

    			// Generate a function of recursive functions that can be used to check each element
    			if ( !match ) {
    				match = tokenize( selector );
    			}
    			i = match.length;
    			while ( i-- ) {
    				cached = matcherFromTokens( match[ i ] );
    				if ( cached[ expando ] ) {
    					setMatchers.push( cached );
    				} else {
    					elementMatchers.push( cached );
    				}
    			}

    			// Cache the compiled function
    			cached = compilerCache( selector,
    				matcherFromGroupMatchers( elementMatchers, setMatchers ) );

    			// Save selector and tokenization
    			cached.selector = selector;
    		}
    		return cached;
    	}

    	/**
    	 * A low-level selection function that works with jQuery's compiled
    	 *  selector functions
    	 * @param {String|Function} selector A selector or a pre-compiled
    	 *  selector function built with jQuery selector compile
    	 * @param {Element} context
    	 * @param {Array} [results]
    	 * @param {Array} [seed] A set of elements to match against
    	 */
    	function select( selector, context, results, seed ) {
    		var i, tokens, token, type, find,
    			compiled = typeof selector === "function" && selector,
    			match = !seed && tokenize( ( selector = compiled.selector || selector ) );

    		results = results || [];

    		// Try to minimize operations if there is only one selector in the list and no seed
    		// (the latter of which guarantees us context)
    		if ( match.length === 1 ) {

    			// Reduce context if the leading compound selector is an ID
    			tokens = match[ 0 ] = match[ 0 ].slice( 0 );
    			if ( tokens.length > 2 && ( token = tokens[ 0 ] ).type === "ID" &&
    					context.nodeType === 9 && documentIsHTML && Expr.relative[ tokens[ 1 ].type ] ) {

    				context = ( Expr.find.ID(
    					token.matches[ 0 ].replace( runescape, funescape ),
    					context
    				) || [] )[ 0 ];
    				if ( !context ) {
    					return results;

    				// Precompiled matchers will still verify ancestry, so step up a level
    				} else if ( compiled ) {
    					context = context.parentNode;
    				}

    				selector = selector.slice( tokens.shift().value.length );
    			}

    			// Fetch a seed set for right-to-left matching
    			i = matchExpr.needsContext.test( selector ) ? 0 : tokens.length;
    			while ( i-- ) {
    				token = tokens[ i ];

    				// Abort if we hit a combinator
    				if ( Expr.relative[ ( type = token.type ) ] ) {
    					break;
    				}
    				if ( ( find = Expr.find[ type ] ) ) {

    					// Search, expanding context for leading sibling combinators
    					if ( ( seed = find(
    						token.matches[ 0 ].replace( runescape, funescape ),
    						rsibling.test( tokens[ 0 ].type ) &&
    							testContext( context.parentNode ) || context
    					) ) ) {

    						// If seed is empty or no tokens remain, we can return early
    						tokens.splice( i, 1 );
    						selector = seed.length && toSelector( tokens );
    						if ( !selector ) {
    							push.apply( results, seed );
    							return results;
    						}

    						break;
    					}
    				}
    			}
    		}

    		// Compile and execute a filtering function if one is not provided
    		// Provide `match` to avoid retokenization if we modified the selector above
    		( compiled || compile( selector, match ) )(
    			seed,
    			context,
    			!documentIsHTML,
    			results,
    			!context || rsibling.test( selector ) && testContext( context.parentNode ) || context
    		);
    		return results;
    	}

    	// One-time assignments

    	// Support: Android <=4.0 - 4.1+
    	// Sort stability
    	support.sortStable = expando.split( "" ).sort( sortOrder ).join( "" ) === expando;

    	// Initialize against the default document
    	setDocument();

    	// Support: Android <=4.0 - 4.1+
    	// Detached nodes confoundingly follow *each other*
    	support.sortDetached = assert( function( el ) {

    		// Should return 1, but returns 4 (following)
    		return el.compareDocumentPosition( document.createElement( "fieldset" ) ) & 1;
    	} );

    	jQuery.find = find;

    	// Deprecated
    	jQuery.expr[ ":" ] = jQuery.expr.pseudos;
    	jQuery.unique = jQuery.uniqueSort;

    	// These have always been private, but they used to be documented
    	// as part of Sizzle so let's maintain them in the 3.x line
    	// for backwards compatibility purposes.
    	find.compile = compile;
    	find.select = select;
    	find.setDocument = setDocument;

    	find.escape = jQuery.escapeSelector;
    	find.getText = jQuery.text;
    	find.isXML = jQuery.isXMLDoc;
    	find.selectors = jQuery.expr;
    	find.support = jQuery.support;
    	find.uniqueSort = jQuery.uniqueSort;

    		/* eslint-enable */

    	} )();


    	var dir = function( elem, dir, until ) {
    		var matched = [],
    			truncate = until !== undefined;

    		while ( ( elem = elem[ dir ] ) && elem.nodeType !== 9 ) {
    			if ( elem.nodeType === 1 ) {
    				if ( truncate && jQuery( elem ).is( until ) ) {
    					break;
    				}
    				matched.push( elem );
    			}
    		}
    		return matched;
    	};


    	var siblings = function( n, elem ) {
    		var matched = [];

    		for ( ; n; n = n.nextSibling ) {
    			if ( n.nodeType === 1 && n !== elem ) {
    				matched.push( n );
    			}
    		}

    		return matched;
    	};


    	var rneedsContext = jQuery.expr.match.needsContext;

    	var rsingleTag = ( /^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i );



    	// Implement the identical functionality for filter and not
    	function winnow( elements, qualifier, not ) {
    		if ( isFunction( qualifier ) ) {
    			return jQuery.grep( elements, function( elem, i ) {
    				return !!qualifier.call( elem, i, elem ) !== not;
    			} );
    		}

    		// Single element
    		if ( qualifier.nodeType ) {
    			return jQuery.grep( elements, function( elem ) {
    				return ( elem === qualifier ) !== not;
    			} );
    		}

    		// Arraylike of elements (jQuery, arguments, Array)
    		if ( typeof qualifier !== "string" ) {
    			return jQuery.grep( elements, function( elem ) {
    				return ( indexOf.call( qualifier, elem ) > -1 ) !== not;
    			} );
    		}

    		// Filtered directly for both simple and complex selectors
    		return jQuery.filter( qualifier, elements, not );
    	}

    	jQuery.filter = function( expr, elems, not ) {
    		var elem = elems[ 0 ];

    		if ( not ) {
    			expr = ":not(" + expr + ")";
    		}

    		if ( elems.length === 1 && elem.nodeType === 1 ) {
    			return jQuery.find.matchesSelector( elem, expr ) ? [ elem ] : [];
    		}

    		return jQuery.find.matches( expr, jQuery.grep( elems, function( elem ) {
    			return elem.nodeType === 1;
    		} ) );
    	};

    	jQuery.fn.extend( {
    		find: function( selector ) {
    			var i, ret,
    				len = this.length,
    				self = this;

    			if ( typeof selector !== "string" ) {
    				return this.pushStack( jQuery( selector ).filter( function() {
    					for ( i = 0; i < len; i++ ) {
    						if ( jQuery.contains( self[ i ], this ) ) {
    							return true;
    						}
    					}
    				} ) );
    			}

    			ret = this.pushStack( [] );

    			for ( i = 0; i < len; i++ ) {
    				jQuery.find( selector, self[ i ], ret );
    			}

    			return len > 1 ? jQuery.uniqueSort( ret ) : ret;
    		},
    		filter: function( selector ) {
    			return this.pushStack( winnow( this, selector || [], false ) );
    		},
    		not: function( selector ) {
    			return this.pushStack( winnow( this, selector || [], true ) );
    		},
    		is: function( selector ) {
    			return !!winnow(
    				this,

    				// If this is a positional/relative selector, check membership in the returned set
    				// so $("p:first").is("p:last") won't return true for a doc with two "p".
    				typeof selector === "string" && rneedsContext.test( selector ) ?
    					jQuery( selector ) :
    					selector || [],
    				false
    			).length;
    		}
    	} );


    	// Initialize a jQuery object


    	// A central reference to the root jQuery(document)
    	var rootjQuery,

    		// A simple way to check for HTML strings
    		// Prioritize #id over <tag> to avoid XSS via location.hash (trac-9521)
    		// Strict HTML recognition (trac-11290: must start with <)
    		// Shortcut simple #id case for speed
    		rquickExpr = /^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/,

    		init = jQuery.fn.init = function( selector, context, root ) {
    			var match, elem;

    			// HANDLE: $(""), $(null), $(undefined), $(false)
    			if ( !selector ) {
    				return this;
    			}

    			// Method init() accepts an alternate rootjQuery
    			// so migrate can support jQuery.sub (gh-2101)
    			root = root || rootjQuery;

    			// Handle HTML strings
    			if ( typeof selector === "string" ) {
    				if ( selector[ 0 ] === "<" &&
    					selector[ selector.length - 1 ] === ">" &&
    					selector.length >= 3 ) {

    					// Assume that strings that start and end with <> are HTML and skip the regex check
    					match = [ null, selector, null ];

    				} else {
    					match = rquickExpr.exec( selector );
    				}

    				// Match html or make sure no context is specified for #id
    				if ( match && ( match[ 1 ] || !context ) ) {

    					// HANDLE: $(html) -> $(array)
    					if ( match[ 1 ] ) {
    						context = context instanceof jQuery ? context[ 0 ] : context;

    						// Option to run scripts is true for back-compat
    						// Intentionally let the error be thrown if parseHTML is not present
    						jQuery.merge( this, jQuery.parseHTML(
    							match[ 1 ],
    							context && context.nodeType ? context.ownerDocument || context : document,
    							true
    						) );

    						// HANDLE: $(html, props)
    						if ( rsingleTag.test( match[ 1 ] ) && jQuery.isPlainObject( context ) ) {
    							for ( match in context ) {

    								// Properties of context are called as methods if possible
    								if ( isFunction( this[ match ] ) ) {
    									this[ match ]( context[ match ] );

    								// ...and otherwise set as attributes
    								} else {
    									this.attr( match, context[ match ] );
    								}
    							}
    						}

    						return this;

    					// HANDLE: $(#id)
    					} else {
    						elem = document.getElementById( match[ 2 ] );

    						if ( elem ) {

    							// Inject the element directly into the jQuery object
    							this[ 0 ] = elem;
    							this.length = 1;
    						}
    						return this;
    					}

    				// HANDLE: $(expr, $(...))
    				} else if ( !context || context.jquery ) {
    					return ( context || root ).find( selector );

    				// HANDLE: $(expr, context)
    				// (which is just equivalent to: $(context).find(expr)
    				} else {
    					return this.constructor( context ).find( selector );
    				}

    			// HANDLE: $(DOMElement)
    			} else if ( selector.nodeType ) {
    				this[ 0 ] = selector;
    				this.length = 1;
    				return this;

    			// HANDLE: $(function)
    			// Shortcut for document ready
    			} else if ( isFunction( selector ) ) {
    				return root.ready !== undefined ?
    					root.ready( selector ) :

    					// Execute immediately if ready is not present
    					selector( jQuery );
    			}

    			return jQuery.makeArray( selector, this );
    		};

    	// Give the init function the jQuery prototype for later instantiation
    	init.prototype = jQuery.fn;

    	// Initialize central reference
    	rootjQuery = jQuery( document );


    	var rparentsprev = /^(?:parents|prev(?:Until|All))/,

    		// Methods guaranteed to produce a unique set when starting from a unique set
    		guaranteedUnique = {
    			children: true,
    			contents: true,
    			next: true,
    			prev: true
    		};

    	jQuery.fn.extend( {
    		has: function( target ) {
    			var targets = jQuery( target, this ),
    				l = targets.length;

    			return this.filter( function() {
    				var i = 0;
    				for ( ; i < l; i++ ) {
    					if ( jQuery.contains( this, targets[ i ] ) ) {
    						return true;
    					}
    				}
    			} );
    		},

    		closest: function( selectors, context ) {
    			var cur,
    				i = 0,
    				l = this.length,
    				matched = [],
    				targets = typeof selectors !== "string" && jQuery( selectors );

    			// Positional selectors never match, since there's no _selection_ context
    			if ( !rneedsContext.test( selectors ) ) {
    				for ( ; i < l; i++ ) {
    					for ( cur = this[ i ]; cur && cur !== context; cur = cur.parentNode ) {

    						// Always skip document fragments
    						if ( cur.nodeType < 11 && ( targets ?
    							targets.index( cur ) > -1 :

    							// Don't pass non-elements to jQuery#find
    							cur.nodeType === 1 &&
    								jQuery.find.matchesSelector( cur, selectors ) ) ) {

    							matched.push( cur );
    							break;
    						}
    					}
    				}
    			}

    			return this.pushStack( matched.length > 1 ? jQuery.uniqueSort( matched ) : matched );
    		},

    		// Determine the position of an element within the set
    		index: function( elem ) {

    			// No argument, return index in parent
    			if ( !elem ) {
    				return ( this[ 0 ] && this[ 0 ].parentNode ) ? this.first().prevAll().length : -1;
    			}

    			// Index in selector
    			if ( typeof elem === "string" ) {
    				return indexOf.call( jQuery( elem ), this[ 0 ] );
    			}

    			// Locate the position of the desired element
    			return indexOf.call( this,

    				// If it receives a jQuery object, the first element is used
    				elem.jquery ? elem[ 0 ] : elem
    			);
    		},

    		add: function( selector, context ) {
    			return this.pushStack(
    				jQuery.uniqueSort(
    					jQuery.merge( this.get(), jQuery( selector, context ) )
    				)
    			);
    		},

    		addBack: function( selector ) {
    			return this.add( selector == null ?
    				this.prevObject : this.prevObject.filter( selector )
    			);
    		}
    	} );

    	function sibling( cur, dir ) {
    		while ( ( cur = cur[ dir ] ) && cur.nodeType !== 1 ) {}
    		return cur;
    	}

    	jQuery.each( {
    		parent: function( elem ) {
    			var parent = elem.parentNode;
    			return parent && parent.nodeType !== 11 ? parent : null;
    		},
    		parents: function( elem ) {
    			return dir( elem, "parentNode" );
    		},
    		parentsUntil: function( elem, _i, until ) {
    			return dir( elem, "parentNode", until );
    		},
    		next: function( elem ) {
    			return sibling( elem, "nextSibling" );
    		},
    		prev: function( elem ) {
    			return sibling( elem, "previousSibling" );
    		},
    		nextAll: function( elem ) {
    			return dir( elem, "nextSibling" );
    		},
    		prevAll: function( elem ) {
    			return dir( elem, "previousSibling" );
    		},
    		nextUntil: function( elem, _i, until ) {
    			return dir( elem, "nextSibling", until );
    		},
    		prevUntil: function( elem, _i, until ) {
    			return dir( elem, "previousSibling", until );
    		},
    		siblings: function( elem ) {
    			return siblings( ( elem.parentNode || {} ).firstChild, elem );
    		},
    		children: function( elem ) {
    			return siblings( elem.firstChild );
    		},
    		contents: function( elem ) {
    			if ( elem.contentDocument != null &&

    				// Support: IE 11+
    				// <object> elements with no `data` attribute has an object
    				// `contentDocument` with a `null` prototype.
    				getProto( elem.contentDocument ) ) {

    				return elem.contentDocument;
    			}

    			// Support: IE 9 - 11 only, iOS 7 only, Android Browser <=4.3 only
    			// Treat the template element as a regular one in browsers that
    			// don't support it.
    			if ( nodeName( elem, "template" ) ) {
    				elem = elem.content || elem;
    			}

    			return jQuery.merge( [], elem.childNodes );
    		}
    	}, function( name, fn ) {
    		jQuery.fn[ name ] = function( until, selector ) {
    			var matched = jQuery.map( this, fn, until );

    			if ( name.slice( -5 ) !== "Until" ) {
    				selector = until;
    			}

    			if ( selector && typeof selector === "string" ) {
    				matched = jQuery.filter( selector, matched );
    			}

    			if ( this.length > 1 ) {

    				// Remove duplicates
    				if ( !guaranteedUnique[ name ] ) {
    					jQuery.uniqueSort( matched );
    				}

    				// Reverse order for parents* and prev-derivatives
    				if ( rparentsprev.test( name ) ) {
    					matched.reverse();
    				}
    			}

    			return this.pushStack( matched );
    		};
    	} );
    	var rnothtmlwhite = ( /[^\x20\t\r\n\f]+/g );



    	// Convert String-formatted options into Object-formatted ones
    	function createOptions( options ) {
    		var object = {};
    		jQuery.each( options.match( rnothtmlwhite ) || [], function( _, flag ) {
    			object[ flag ] = true;
    		} );
    		return object;
    	}

    	/*
    	 * Create a callback list using the following parameters:
    	 *
    	 *	options: an optional list of space-separated options that will change how
    	 *			the callback list behaves or a more traditional option object
    	 *
    	 * By default a callback list will act like an event callback list and can be
    	 * "fired" multiple times.
    	 *
    	 * Possible options:
    	 *
    	 *	once:			will ensure the callback list can only be fired once (like a Deferred)
    	 *
    	 *	memory:			will keep track of previous values and will call any callback added
    	 *					after the list has been fired right away with the latest "memorized"
    	 *					values (like a Deferred)
    	 *
    	 *	unique:			will ensure a callback can only be added once (no duplicate in the list)
    	 *
    	 *	stopOnFalse:	interrupt callings when a callback returns false
    	 *
    	 */
    	jQuery.Callbacks = function( options ) {

    		// Convert options from String-formatted to Object-formatted if needed
    		// (we check in cache first)
    		options = typeof options === "string" ?
    			createOptions( options ) :
    			jQuery.extend( {}, options );

    		var // Flag to know if list is currently firing
    			firing,

    			// Last fire value for non-forgettable lists
    			memory,

    			// Flag to know if list was already fired
    			fired,

    			// Flag to prevent firing
    			locked,

    			// Actual callback list
    			list = [],

    			// Queue of execution data for repeatable lists
    			queue = [],

    			// Index of currently firing callback (modified by add/remove as needed)
    			firingIndex = -1,

    			// Fire callbacks
    			fire = function() {

    				// Enforce single-firing
    				locked = locked || options.once;

    				// Execute callbacks for all pending executions,
    				// respecting firingIndex overrides and runtime changes
    				fired = firing = true;
    				for ( ; queue.length; firingIndex = -1 ) {
    					memory = queue.shift();
    					while ( ++firingIndex < list.length ) {

    						// Run callback and check for early termination
    						if ( list[ firingIndex ].apply( memory[ 0 ], memory[ 1 ] ) === false &&
    							options.stopOnFalse ) {

    							// Jump to end and forget the data so .add doesn't re-fire
    							firingIndex = list.length;
    							memory = false;
    						}
    					}
    				}

    				// Forget the data if we're done with it
    				if ( !options.memory ) {
    					memory = false;
    				}

    				firing = false;

    				// Clean up if we're done firing for good
    				if ( locked ) {

    					// Keep an empty list if we have data for future add calls
    					if ( memory ) {
    						list = [];

    					// Otherwise, this object is spent
    					} else {
    						list = "";
    					}
    				}
    			},

    			// Actual Callbacks object
    			self = {

    				// Add a callback or a collection of callbacks to the list
    				add: function() {
    					if ( list ) {

    						// If we have memory from a past run, we should fire after adding
    						if ( memory && !firing ) {
    							firingIndex = list.length - 1;
    							queue.push( memory );
    						}

    						( function add( args ) {
    							jQuery.each( args, function( _, arg ) {
    								if ( isFunction( arg ) ) {
    									if ( !options.unique || !self.has( arg ) ) {
    										list.push( arg );
    									}
    								} else if ( arg && arg.length && toType( arg ) !== "string" ) {

    									// Inspect recursively
    									add( arg );
    								}
    							} );
    						} )( arguments );

    						if ( memory && !firing ) {
    							fire();
    						}
    					}
    					return this;
    				},

    				// Remove a callback from the list
    				remove: function() {
    					jQuery.each( arguments, function( _, arg ) {
    						var index;
    						while ( ( index = jQuery.inArray( arg, list, index ) ) > -1 ) {
    							list.splice( index, 1 );

    							// Handle firing indexes
    							if ( index <= firingIndex ) {
    								firingIndex--;
    							}
    						}
    					} );
    					return this;
    				},

    				// Check if a given callback is in the list.
    				// If no argument is given, return whether or not list has callbacks attached.
    				has: function( fn ) {
    					return fn ?
    						jQuery.inArray( fn, list ) > -1 :
    						list.length > 0;
    				},

    				// Remove all callbacks from the list
    				empty: function() {
    					if ( list ) {
    						list = [];
    					}
    					return this;
    				},

    				// Disable .fire and .add
    				// Abort any current/pending executions
    				// Clear all callbacks and values
    				disable: function() {
    					locked = queue = [];
    					list = memory = "";
    					return this;
    				},
    				disabled: function() {
    					return !list;
    				},

    				// Disable .fire
    				// Also disable .add unless we have memory (since it would have no effect)
    				// Abort any pending executions
    				lock: function() {
    					locked = queue = [];
    					if ( !memory && !firing ) {
    						list = memory = "";
    					}
    					return this;
    				},
    				locked: function() {
    					return !!locked;
    				},

    				// Call all callbacks with the given context and arguments
    				fireWith: function( context, args ) {
    					if ( !locked ) {
    						args = args || [];
    						args = [ context, args.slice ? args.slice() : args ];
    						queue.push( args );
    						if ( !firing ) {
    							fire();
    						}
    					}
    					return this;
    				},

    				// Call all the callbacks with the given arguments
    				fire: function() {
    					self.fireWith( this, arguments );
    					return this;
    				},

    				// To know if the callbacks have already been called at least once
    				fired: function() {
    					return !!fired;
    				}
    			};

    		return self;
    	};


    	function Identity( v ) {
    		return v;
    	}
    	function Thrower( ex ) {
    		throw ex;
    	}

    	function adoptValue( value, resolve, reject, noValue ) {
    		var method;

    		try {

    			// Check for promise aspect first to privilege synchronous behavior
    			if ( value && isFunction( ( method = value.promise ) ) ) {
    				method.call( value ).done( resolve ).fail( reject );

    			// Other thenables
    			} else if ( value && isFunction( ( method = value.then ) ) ) {
    				method.call( value, resolve, reject );

    			// Other non-thenables
    			} else {

    				// Control `resolve` arguments by letting Array#slice cast boolean `noValue` to integer:
    				// * false: [ value ].slice( 0 ) => resolve( value )
    				// * true: [ value ].slice( 1 ) => resolve()
    				resolve.apply( undefined, [ value ].slice( noValue ) );
    			}

    		// For Promises/A+, convert exceptions into rejections
    		// Since jQuery.when doesn't unwrap thenables, we can skip the extra checks appearing in
    		// Deferred#then to conditionally suppress rejection.
    		} catch ( value ) {

    			// Support: Android 4.0 only
    			// Strict mode functions invoked without .call/.apply get global-object context
    			reject.apply( undefined, [ value ] );
    		}
    	}

    	jQuery.extend( {

    		Deferred: function( func ) {
    			var tuples = [

    					// action, add listener, callbacks,
    					// ... .then handlers, argument index, [final state]
    					[ "notify", "progress", jQuery.Callbacks( "memory" ),
    						jQuery.Callbacks( "memory" ), 2 ],
    					[ "resolve", "done", jQuery.Callbacks( "once memory" ),
    						jQuery.Callbacks( "once memory" ), 0, "resolved" ],
    					[ "reject", "fail", jQuery.Callbacks( "once memory" ),
    						jQuery.Callbacks( "once memory" ), 1, "rejected" ]
    				],
    				state = "pending",
    				promise = {
    					state: function() {
    						return state;
    					},
    					always: function() {
    						deferred.done( arguments ).fail( arguments );
    						return this;
    					},
    					"catch": function( fn ) {
    						return promise.then( null, fn );
    					},

    					// Keep pipe for back-compat
    					pipe: function( /* fnDone, fnFail, fnProgress */ ) {
    						var fns = arguments;

    						return jQuery.Deferred( function( newDefer ) {
    							jQuery.each( tuples, function( _i, tuple ) {

    								// Map tuples (progress, done, fail) to arguments (done, fail, progress)
    								var fn = isFunction( fns[ tuple[ 4 ] ] ) && fns[ tuple[ 4 ] ];

    								// deferred.progress(function() { bind to newDefer or newDefer.notify })
    								// deferred.done(function() { bind to newDefer or newDefer.resolve })
    								// deferred.fail(function() { bind to newDefer or newDefer.reject })
    								deferred[ tuple[ 1 ] ]( function() {
    									var returned = fn && fn.apply( this, arguments );
    									if ( returned && isFunction( returned.promise ) ) {
    										returned.promise()
    											.progress( newDefer.notify )
    											.done( newDefer.resolve )
    											.fail( newDefer.reject );
    									} else {
    										newDefer[ tuple[ 0 ] + "With" ](
    											this,
    											fn ? [ returned ] : arguments
    										);
    									}
    								} );
    							} );
    							fns = null;
    						} ).promise();
    					},
    					then: function( onFulfilled, onRejected, onProgress ) {
    						var maxDepth = 0;
    						function resolve( depth, deferred, handler, special ) {
    							return function() {
    								var that = this,
    									args = arguments,
    									mightThrow = function() {
    										var returned, then;

    										// Support: Promises/A+ section 2.3.3.3.3
    										// https://promisesaplus.com/#point-59
    										// Ignore double-resolution attempts
    										if ( depth < maxDepth ) {
    											return;
    										}

    										returned = handler.apply( that, args );

    										// Support: Promises/A+ section 2.3.1
    										// https://promisesaplus.com/#point-48
    										if ( returned === deferred.promise() ) {
    											throw new TypeError( "Thenable self-resolution" );
    										}

    										// Support: Promises/A+ sections 2.3.3.1, 3.5
    										// https://promisesaplus.com/#point-54
    										// https://promisesaplus.com/#point-75
    										// Retrieve `then` only once
    										then = returned &&

    											// Support: Promises/A+ section 2.3.4
    											// https://promisesaplus.com/#point-64
    											// Only check objects and functions for thenability
    											( typeof returned === "object" ||
    												typeof returned === "function" ) &&
    											returned.then;

    										// Handle a returned thenable
    										if ( isFunction( then ) ) {

    											// Special processors (notify) just wait for resolution
    											if ( special ) {
    												then.call(
    													returned,
    													resolve( maxDepth, deferred, Identity, special ),
    													resolve( maxDepth, deferred, Thrower, special )
    												);

    											// Normal processors (resolve) also hook into progress
    											} else {

    												// ...and disregard older resolution values
    												maxDepth++;

    												then.call(
    													returned,
    													resolve( maxDepth, deferred, Identity, special ),
    													resolve( maxDepth, deferred, Thrower, special ),
    													resolve( maxDepth, deferred, Identity,
    														deferred.notifyWith )
    												);
    											}

    										// Handle all other returned values
    										} else {

    											// Only substitute handlers pass on context
    											// and multiple values (non-spec behavior)
    											if ( handler !== Identity ) {
    												that = undefined;
    												args = [ returned ];
    											}

    											// Process the value(s)
    											// Default process is resolve
    											( special || deferred.resolveWith )( that, args );
    										}
    									},

    									// Only normal processors (resolve) catch and reject exceptions
    									process = special ?
    										mightThrow :
    										function() {
    											try {
    												mightThrow();
    											} catch ( e ) {

    												if ( jQuery.Deferred.exceptionHook ) {
    													jQuery.Deferred.exceptionHook( e,
    														process.error );
    												}

    												// Support: Promises/A+ section 2.3.3.3.4.1
    												// https://promisesaplus.com/#point-61
    												// Ignore post-resolution exceptions
    												if ( depth + 1 >= maxDepth ) {

    													// Only substitute handlers pass on context
    													// and multiple values (non-spec behavior)
    													if ( handler !== Thrower ) {
    														that = undefined;
    														args = [ e ];
    													}

    													deferred.rejectWith( that, args );
    												}
    											}
    										};

    								// Support: Promises/A+ section 2.3.3.3.1
    								// https://promisesaplus.com/#point-57
    								// Re-resolve promises immediately to dodge false rejection from
    								// subsequent errors
    								if ( depth ) {
    									process();
    								} else {

    									// Call an optional hook to record the error, in case of exception
    									// since it's otherwise lost when execution goes async
    									if ( jQuery.Deferred.getErrorHook ) {
    										process.error = jQuery.Deferred.getErrorHook();

    									// The deprecated alias of the above. While the name suggests
    									// returning the stack, not an error instance, jQuery just passes
    									// it directly to `console.warn` so both will work; an instance
    									// just better cooperates with source maps.
    									} else if ( jQuery.Deferred.getStackHook ) {
    										process.error = jQuery.Deferred.getStackHook();
    									}
    									window.setTimeout( process );
    								}
    							};
    						}

    						return jQuery.Deferred( function( newDefer ) {

    							// progress_handlers.add( ... )
    							tuples[ 0 ][ 3 ].add(
    								resolve(
    									0,
    									newDefer,
    									isFunction( onProgress ) ?
    										onProgress :
    										Identity,
    									newDefer.notifyWith
    								)
    							);

    							// fulfilled_handlers.add( ... )
    							tuples[ 1 ][ 3 ].add(
    								resolve(
    									0,
    									newDefer,
    									isFunction( onFulfilled ) ?
    										onFulfilled :
    										Identity
    								)
    							);

    							// rejected_handlers.add( ... )
    							tuples[ 2 ][ 3 ].add(
    								resolve(
    									0,
    									newDefer,
    									isFunction( onRejected ) ?
    										onRejected :
    										Thrower
    								)
    							);
    						} ).promise();
    					},

    					// Get a promise for this deferred
    					// If obj is provided, the promise aspect is added to the object
    					promise: function( obj ) {
    						return obj != null ? jQuery.extend( obj, promise ) : promise;
    					}
    				},
    				deferred = {};

    			// Add list-specific methods
    			jQuery.each( tuples, function( i, tuple ) {
    				var list = tuple[ 2 ],
    					stateString = tuple[ 5 ];

    				// promise.progress = list.add
    				// promise.done = list.add
    				// promise.fail = list.add
    				promise[ tuple[ 1 ] ] = list.add;

    				// Handle state
    				if ( stateString ) {
    					list.add(
    						function() {

    							// state = "resolved" (i.e., fulfilled)
    							// state = "rejected"
    							state = stateString;
    						},

    						// rejected_callbacks.disable
    						// fulfilled_callbacks.disable
    						tuples[ 3 - i ][ 2 ].disable,

    						// rejected_handlers.disable
    						// fulfilled_handlers.disable
    						tuples[ 3 - i ][ 3 ].disable,

    						// progress_callbacks.lock
    						tuples[ 0 ][ 2 ].lock,

    						// progress_handlers.lock
    						tuples[ 0 ][ 3 ].lock
    					);
    				}

    				// progress_handlers.fire
    				// fulfilled_handlers.fire
    				// rejected_handlers.fire
    				list.add( tuple[ 3 ].fire );

    				// deferred.notify = function() { deferred.notifyWith(...) }
    				// deferred.resolve = function() { deferred.resolveWith(...) }
    				// deferred.reject = function() { deferred.rejectWith(...) }
    				deferred[ tuple[ 0 ] ] = function() {
    					deferred[ tuple[ 0 ] + "With" ]( this === deferred ? undefined : this, arguments );
    					return this;
    				};

    				// deferred.notifyWith = list.fireWith
    				// deferred.resolveWith = list.fireWith
    				// deferred.rejectWith = list.fireWith
    				deferred[ tuple[ 0 ] + "With" ] = list.fireWith;
    			} );

    			// Make the deferred a promise
    			promise.promise( deferred );

    			// Call given func if any
    			if ( func ) {
    				func.call( deferred, deferred );
    			}

    			// All done!
    			return deferred;
    		},

    		// Deferred helper
    		when: function( singleValue ) {
    			var

    				// count of uncompleted subordinates
    				remaining = arguments.length,

    				// count of unprocessed arguments
    				i = remaining,

    				// subordinate fulfillment data
    				resolveContexts = Array( i ),
    				resolveValues = slice.call( arguments ),

    				// the primary Deferred
    				primary = jQuery.Deferred(),

    				// subordinate callback factory
    				updateFunc = function( i ) {
    					return function( value ) {
    						resolveContexts[ i ] = this;
    						resolveValues[ i ] = arguments.length > 1 ? slice.call( arguments ) : value;
    						if ( !( --remaining ) ) {
    							primary.resolveWith( resolveContexts, resolveValues );
    						}
    					};
    				};

    			// Single- and empty arguments are adopted like Promise.resolve
    			if ( remaining <= 1 ) {
    				adoptValue( singleValue, primary.done( updateFunc( i ) ).resolve, primary.reject,
    					!remaining );

    				// Use .then() to unwrap secondary thenables (cf. gh-3000)
    				if ( primary.state() === "pending" ||
    					isFunction( resolveValues[ i ] && resolveValues[ i ].then ) ) {

    					return primary.then();
    				}
    			}

    			// Multiple arguments are aggregated like Promise.all array elements
    			while ( i-- ) {
    				adoptValue( resolveValues[ i ], updateFunc( i ), primary.reject );
    			}

    			return primary.promise();
    		}
    	} );


    	// These usually indicate a programmer mistake during development,
    	// warn about them ASAP rather than swallowing them by default.
    	var rerrorNames = /^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;

    	// If `jQuery.Deferred.getErrorHook` is defined, `asyncError` is an error
    	// captured before the async barrier to get the original error cause
    	// which may otherwise be hidden.
    	jQuery.Deferred.exceptionHook = function( error, asyncError ) {

    		// Support: IE 8 - 9 only
    		// Console exists when dev tools are open, which can happen at any time
    		if ( window.console && window.console.warn && error && rerrorNames.test( error.name ) ) {
    			window.console.warn( "jQuery.Deferred exception: " + error.message,
    				error.stack, asyncError );
    		}
    	};




    	jQuery.readyException = function( error ) {
    		window.setTimeout( function() {
    			throw error;
    		} );
    	};




    	// The deferred used on DOM ready
    	var readyList = jQuery.Deferred();

    	jQuery.fn.ready = function( fn ) {

    		readyList
    			.then( fn )

    			// Wrap jQuery.readyException in a function so that the lookup
    			// happens at the time of error handling instead of callback
    			// registration.
    			.catch( function( error ) {
    				jQuery.readyException( error );
    			} );

    		return this;
    	};

    	jQuery.extend( {

    		// Is the DOM ready to be used? Set to true once it occurs.
    		isReady: false,

    		// A counter to track how many items to wait for before
    		// the ready event fires. See trac-6781
    		readyWait: 1,

    		// Handle when the DOM is ready
    		ready: function( wait ) {

    			// Abort if there are pending holds or we're already ready
    			if ( wait === true ? --jQuery.readyWait : jQuery.isReady ) {
    				return;
    			}

    			// Remember that the DOM is ready
    			jQuery.isReady = true;

    			// If a normal DOM Ready event fired, decrement, and wait if need be
    			if ( wait !== true && --jQuery.readyWait > 0 ) {
    				return;
    			}

    			// If there are functions bound, to execute
    			readyList.resolveWith( document, [ jQuery ] );
    		}
    	} );

    	jQuery.ready.then = readyList.then;

    	// The ready event handler and self cleanup method
    	function completed() {
    		document.removeEventListener( "DOMContentLoaded", completed );
    		window.removeEventListener( "load", completed );
    		jQuery.ready();
    	}

    	// Catch cases where $(document).ready() is called
    	// after the browser event has already occurred.
    	// Support: IE <=9 - 10 only
    	// Older IE sometimes signals "interactive" too soon
    	if ( document.readyState === "complete" ||
    		( document.readyState !== "loading" && !document.documentElement.doScroll ) ) {

    		// Handle it asynchronously to allow scripts the opportunity to delay ready
    		window.setTimeout( jQuery.ready );

    	} else {

    		// Use the handy event callback
    		document.addEventListener( "DOMContentLoaded", completed );

    		// A fallback to window.onload, that will always work
    		window.addEventListener( "load", completed );
    	}




    	// Multifunctional method to get and set values of a collection
    	// The value/s can optionally be executed if it's a function
    	var access = function( elems, fn, key, value, chainable, emptyGet, raw ) {
    		var i = 0,
    			len = elems.length,
    			bulk = key == null;

    		// Sets many values
    		if ( toType( key ) === "object" ) {
    			chainable = true;
    			for ( i in key ) {
    				access( elems, fn, i, key[ i ], true, emptyGet, raw );
    			}

    		// Sets one value
    		} else if ( value !== undefined ) {
    			chainable = true;

    			if ( !isFunction( value ) ) {
    				raw = true;
    			}

    			if ( bulk ) {

    				// Bulk operations run against the entire set
    				if ( raw ) {
    					fn.call( elems, value );
    					fn = null;

    				// ...except when executing function values
    				} else {
    					bulk = fn;
    					fn = function( elem, _key, value ) {
    						return bulk.call( jQuery( elem ), value );
    					};
    				}
    			}

    			if ( fn ) {
    				for ( ; i < len; i++ ) {
    					fn(
    						elems[ i ], key, raw ?
    							value :
    							value.call( elems[ i ], i, fn( elems[ i ], key ) )
    					);
    				}
    			}
    		}

    		if ( chainable ) {
    			return elems;
    		}

    		// Gets
    		if ( bulk ) {
    			return fn.call( elems );
    		}

    		return len ? fn( elems[ 0 ], key ) : emptyGet;
    	};


    	// Matches dashed string for camelizing
    	var rmsPrefix = /^-ms-/,
    		rdashAlpha = /-([a-z])/g;

    	// Used by camelCase as callback to replace()
    	function fcamelCase( _all, letter ) {
    		return letter.toUpperCase();
    	}

    	// Convert dashed to camelCase; used by the css and data modules
    	// Support: IE <=9 - 11, Edge 12 - 15
    	// Microsoft forgot to hump their vendor prefix (trac-9572)
    	function camelCase( string ) {
    		return string.replace( rmsPrefix, "ms-" ).replace( rdashAlpha, fcamelCase );
    	}
    	var acceptData = function( owner ) {

    		// Accepts only:
    		//  - Node
    		//    - Node.ELEMENT_NODE
    		//    - Node.DOCUMENT_NODE
    		//  - Object
    		//    - Any
    		return owner.nodeType === 1 || owner.nodeType === 9 || !( +owner.nodeType );
    	};




    	function Data() {
    		this.expando = jQuery.expando + Data.uid++;
    	}

    	Data.uid = 1;

    	Data.prototype = {

    		cache: function( owner ) {

    			// Check if the owner object already has a cache
    			var value = owner[ this.expando ];

    			// If not, create one
    			if ( !value ) {
    				value = {};

    				// We can accept data for non-element nodes in modern browsers,
    				// but we should not, see trac-8335.
    				// Always return an empty object.
    				if ( acceptData( owner ) ) {

    					// If it is a node unlikely to be stringify-ed or looped over
    					// use plain assignment
    					if ( owner.nodeType ) {
    						owner[ this.expando ] = value;

    					// Otherwise secure it in a non-enumerable property
    					// configurable must be true to allow the property to be
    					// deleted when data is removed
    					} else {
    						Object.defineProperty( owner, this.expando, {
    							value: value,
    							configurable: true
    						} );
    					}
    				}
    			}

    			return value;
    		},
    		set: function( owner, data, value ) {
    			var prop,
    				cache = this.cache( owner );

    			// Handle: [ owner, key, value ] args
    			// Always use camelCase key (gh-2257)
    			if ( typeof data === "string" ) {
    				cache[ camelCase( data ) ] = value;

    			// Handle: [ owner, { properties } ] args
    			} else {

    				// Copy the properties one-by-one to the cache object
    				for ( prop in data ) {
    					cache[ camelCase( prop ) ] = data[ prop ];
    				}
    			}
    			return cache;
    		},
    		get: function( owner, key ) {
    			return key === undefined ?
    				this.cache( owner ) :

    				// Always use camelCase key (gh-2257)
    				owner[ this.expando ] && owner[ this.expando ][ camelCase( key ) ];
    		},
    		access: function( owner, key, value ) {

    			// In cases where either:
    			//
    			//   1. No key was specified
    			//   2. A string key was specified, but no value provided
    			//
    			// Take the "read" path and allow the get method to determine
    			// which value to return, respectively either:
    			//
    			//   1. The entire cache object
    			//   2. The data stored at the key
    			//
    			if ( key === undefined ||
    					( ( key && typeof key === "string" ) && value === undefined ) ) {

    				return this.get( owner, key );
    			}

    			// When the key is not a string, or both a key and value
    			// are specified, set or extend (existing objects) with either:
    			//
    			//   1. An object of properties
    			//   2. A key and value
    			//
    			this.set( owner, key, value );

    			// Since the "set" path can have two possible entry points
    			// return the expected data based on which path was taken[*]
    			return value !== undefined ? value : key;
    		},
    		remove: function( owner, key ) {
    			var i,
    				cache = owner[ this.expando ];

    			if ( cache === undefined ) {
    				return;
    			}

    			if ( key !== undefined ) {

    				// Support array or space separated string of keys
    				if ( Array.isArray( key ) ) {

    					// If key is an array of keys...
    					// We always set camelCase keys, so remove that.
    					key = key.map( camelCase );
    				} else {
    					key = camelCase( key );

    					// If a key with the spaces exists, use it.
    					// Otherwise, create an array by matching non-whitespace
    					key = key in cache ?
    						[ key ] :
    						( key.match( rnothtmlwhite ) || [] );
    				}

    				i = key.length;

    				while ( i-- ) {
    					delete cache[ key[ i ] ];
    				}
    			}

    			// Remove the expando if there's no more data
    			if ( key === undefined || jQuery.isEmptyObject( cache ) ) {

    				// Support: Chrome <=35 - 45
    				// Webkit & Blink performance suffers when deleting properties
    				// from DOM nodes, so set to undefined instead
    				// https://bugs.chromium.org/p/chromium/issues/detail?id=378607 (bug restricted)
    				if ( owner.nodeType ) {
    					owner[ this.expando ] = undefined;
    				} else {
    					delete owner[ this.expando ];
    				}
    			}
    		},
    		hasData: function( owner ) {
    			var cache = owner[ this.expando ];
    			return cache !== undefined && !jQuery.isEmptyObject( cache );
    		}
    	};
    	var dataPriv = new Data();

    	var dataUser = new Data();



    	//	Implementation Summary
    	//
    	//	1. Enforce API surface and semantic compatibility with 1.9.x branch
    	//	2. Improve the module's maintainability by reducing the storage
    	//		paths to a single mechanism.
    	//	3. Use the same single mechanism to support "private" and "user" data.
    	//	4. _Never_ expose "private" data to user code (TODO: Drop _data, _removeData)
    	//	5. Avoid exposing implementation details on user objects (eg. expando properties)
    	//	6. Provide a clear path for implementation upgrade to WeakMap in 2014

    	var rbrace = /^(?:\{[\w\W]*\}|\[[\w\W]*\])$/,
    		rmultiDash = /[A-Z]/g;

    	function getData( data ) {
    		if ( data === "true" ) {
    			return true;
    		}

    		if ( data === "false" ) {
    			return false;
    		}

    		if ( data === "null" ) {
    			return null;
    		}

    		// Only convert to a number if it doesn't change the string
    		if ( data === +data + "" ) {
    			return +data;
    		}

    		if ( rbrace.test( data ) ) {
    			return JSON.parse( data );
    		}

    		return data;
    	}

    	function dataAttr( elem, key, data ) {
    		var name;

    		// If nothing was found internally, try to fetch any
    		// data from the HTML5 data-* attribute
    		if ( data === undefined && elem.nodeType === 1 ) {
    			name = "data-" + key.replace( rmultiDash, "-$&" ).toLowerCase();
    			data = elem.getAttribute( name );

    			if ( typeof data === "string" ) {
    				try {
    					data = getData( data );
    				} catch ( e ) {}

    				// Make sure we set the data so it isn't changed later
    				dataUser.set( elem, key, data );
    			} else {
    				data = undefined;
    			}
    		}
    		return data;
    	}

    	jQuery.extend( {
    		hasData: function( elem ) {
    			return dataUser.hasData( elem ) || dataPriv.hasData( elem );
    		},

    		data: function( elem, name, data ) {
    			return dataUser.access( elem, name, data );
    		},

    		removeData: function( elem, name ) {
    			dataUser.remove( elem, name );
    		},

    		// TODO: Now that all calls to _data and _removeData have been replaced
    		// with direct calls to dataPriv methods, these can be deprecated.
    		_data: function( elem, name, data ) {
    			return dataPriv.access( elem, name, data );
    		},

    		_removeData: function( elem, name ) {
    			dataPriv.remove( elem, name );
    		}
    	} );

    	jQuery.fn.extend( {
    		data: function( key, value ) {
    			var i, name, data,
    				elem = this[ 0 ],
    				attrs = elem && elem.attributes;

    			// Gets all values
    			if ( key === undefined ) {
    				if ( this.length ) {
    					data = dataUser.get( elem );

    					if ( elem.nodeType === 1 && !dataPriv.get( elem, "hasDataAttrs" ) ) {
    						i = attrs.length;
    						while ( i-- ) {

    							// Support: IE 11 only
    							// The attrs elements can be null (trac-14894)
    							if ( attrs[ i ] ) {
    								name = attrs[ i ].name;
    								if ( name.indexOf( "data-" ) === 0 ) {
    									name = camelCase( name.slice( 5 ) );
    									dataAttr( elem, name, data[ name ] );
    								}
    							}
    						}
    						dataPriv.set( elem, "hasDataAttrs", true );
    					}
    				}

    				return data;
    			}

    			// Sets multiple values
    			if ( typeof key === "object" ) {
    				return this.each( function() {
    					dataUser.set( this, key );
    				} );
    			}

    			return access( this, function( value ) {
    				var data;

    				// The calling jQuery object (element matches) is not empty
    				// (and therefore has an element appears at this[ 0 ]) and the
    				// `value` parameter was not undefined. An empty jQuery object
    				// will result in `undefined` for elem = this[ 0 ] which will
    				// throw an exception if an attempt to read a data cache is made.
    				if ( elem && value === undefined ) {

    					// Attempt to get data from the cache
    					// The key will always be camelCased in Data
    					data = dataUser.get( elem, key );
    					if ( data !== undefined ) {
    						return data;
    					}

    					// Attempt to "discover" the data in
    					// HTML5 custom data-* attrs
    					data = dataAttr( elem, key );
    					if ( data !== undefined ) {
    						return data;
    					}

    					// We tried really hard, but the data doesn't exist.
    					return;
    				}

    				// Set the data...
    				this.each( function() {

    					// We always store the camelCased key
    					dataUser.set( this, key, value );
    				} );
    			}, null, value, arguments.length > 1, null, true );
    		},

    		removeData: function( key ) {
    			return this.each( function() {
    				dataUser.remove( this, key );
    			} );
    		}
    	} );


    	jQuery.extend( {
    		queue: function( elem, type, data ) {
    			var queue;

    			if ( elem ) {
    				type = ( type || "fx" ) + "queue";
    				queue = dataPriv.get( elem, type );

    				// Speed up dequeue by getting out quickly if this is just a lookup
    				if ( data ) {
    					if ( !queue || Array.isArray( data ) ) {
    						queue = dataPriv.access( elem, type, jQuery.makeArray( data ) );
    					} else {
    						queue.push( data );
    					}
    				}
    				return queue || [];
    			}
    		},

    		dequeue: function( elem, type ) {
    			type = type || "fx";

    			var queue = jQuery.queue( elem, type ),
    				startLength = queue.length,
    				fn = queue.shift(),
    				hooks = jQuery._queueHooks( elem, type ),
    				next = function() {
    					jQuery.dequeue( elem, type );
    				};

    			// If the fx queue is dequeued, always remove the progress sentinel
    			if ( fn === "inprogress" ) {
    				fn = queue.shift();
    				startLength--;
    			}

    			if ( fn ) {

    				// Add a progress sentinel to prevent the fx queue from being
    				// automatically dequeued
    				if ( type === "fx" ) {
    					queue.unshift( "inprogress" );
    				}

    				// Clear up the last queue stop function
    				delete hooks.stop;
    				fn.call( elem, next, hooks );
    			}

    			if ( !startLength && hooks ) {
    				hooks.empty.fire();
    			}
    		},

    		// Not public - generate a queueHooks object, or return the current one
    		_queueHooks: function( elem, type ) {
    			var key = type + "queueHooks";
    			return dataPriv.get( elem, key ) || dataPriv.access( elem, key, {
    				empty: jQuery.Callbacks( "once memory" ).add( function() {
    					dataPriv.remove( elem, [ type + "queue", key ] );
    				} )
    			} );
    		}
    	} );

    	jQuery.fn.extend( {
    		queue: function( type, data ) {
    			var setter = 2;

    			if ( typeof type !== "string" ) {
    				data = type;
    				type = "fx";
    				setter--;
    			}

    			if ( arguments.length < setter ) {
    				return jQuery.queue( this[ 0 ], type );
    			}

    			return data === undefined ?
    				this :
    				this.each( function() {
    					var queue = jQuery.queue( this, type, data );

    					// Ensure a hooks for this queue
    					jQuery._queueHooks( this, type );

    					if ( type === "fx" && queue[ 0 ] !== "inprogress" ) {
    						jQuery.dequeue( this, type );
    					}
    				} );
    		},
    		dequeue: function( type ) {
    			return this.each( function() {
    				jQuery.dequeue( this, type );
    			} );
    		},
    		clearQueue: function( type ) {
    			return this.queue( type || "fx", [] );
    		},

    		// Get a promise resolved when queues of a certain type
    		// are emptied (fx is the type by default)
    		promise: function( type, obj ) {
    			var tmp,
    				count = 1,
    				defer = jQuery.Deferred(),
    				elements = this,
    				i = this.length,
    				resolve = function() {
    					if ( !( --count ) ) {
    						defer.resolveWith( elements, [ elements ] );
    					}
    				};

    			if ( typeof type !== "string" ) {
    				obj = type;
    				type = undefined;
    			}
    			type = type || "fx";

    			while ( i-- ) {
    				tmp = dataPriv.get( elements[ i ], type + "queueHooks" );
    				if ( tmp && tmp.empty ) {
    					count++;
    					tmp.empty.add( resolve );
    				}
    			}
    			resolve();
    			return defer.promise( obj );
    		}
    	} );
    	var pnum = ( /[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/ ).source;

    	var rcssNum = new RegExp( "^(?:([+-])=|)(" + pnum + ")([a-z%]*)$", "i" );


    	var cssExpand = [ "Top", "Right", "Bottom", "Left" ];

    	var documentElement = document.documentElement;



    		var isAttached = function( elem ) {
    				return jQuery.contains( elem.ownerDocument, elem );
    			},
    			composed = { composed: true };

    		// Support: IE 9 - 11+, Edge 12 - 18+, iOS 10.0 - 10.2 only
    		// Check attachment across shadow DOM boundaries when possible (gh-3504)
    		// Support: iOS 10.0-10.2 only
    		// Early iOS 10 versions support `attachShadow` but not `getRootNode`,
    		// leading to errors. We need to check for `getRootNode`.
    		if ( documentElement.getRootNode ) {
    			isAttached = function( elem ) {
    				return jQuery.contains( elem.ownerDocument, elem ) ||
    					elem.getRootNode( composed ) === elem.ownerDocument;
    			};
    		}
    	var isHiddenWithinTree = function( elem, el ) {

    			// isHiddenWithinTree might be called from jQuery#filter function;
    			// in that case, element will be second argument
    			elem = el || elem;

    			// Inline style trumps all
    			return elem.style.display === "none" ||
    				elem.style.display === "" &&

    				// Otherwise, check computed style
    				// Support: Firefox <=43 - 45
    				// Disconnected elements can have computed display: none, so first confirm that elem is
    				// in the document.
    				isAttached( elem ) &&

    				jQuery.css( elem, "display" ) === "none";
    		};



    	function adjustCSS( elem, prop, valueParts, tween ) {
    		var adjusted, scale,
    			maxIterations = 20,
    			currentValue = tween ?
    				function() {
    					return tween.cur();
    				} :
    				function() {
    					return jQuery.css( elem, prop, "" );
    				},
    			initial = currentValue(),
    			unit = valueParts && valueParts[ 3 ] || ( jQuery.cssNumber[ prop ] ? "" : "px" ),

    			// Starting value computation is required for potential unit mismatches
    			initialInUnit = elem.nodeType &&
    				( jQuery.cssNumber[ prop ] || unit !== "px" && +initial ) &&
    				rcssNum.exec( jQuery.css( elem, prop ) );

    		if ( initialInUnit && initialInUnit[ 3 ] !== unit ) {

    			// Support: Firefox <=54
    			// Halve the iteration target value to prevent interference from CSS upper bounds (gh-2144)
    			initial = initial / 2;

    			// Trust units reported by jQuery.css
    			unit = unit || initialInUnit[ 3 ];

    			// Iteratively approximate from a nonzero starting point
    			initialInUnit = +initial || 1;

    			while ( maxIterations-- ) {

    				// Evaluate and update our best guess (doubling guesses that zero out).
    				// Finish if the scale equals or crosses 1 (making the old*new product non-positive).
    				jQuery.style( elem, prop, initialInUnit + unit );
    				if ( ( 1 - scale ) * ( 1 - ( scale = currentValue() / initial || 0.5 ) ) <= 0 ) {
    					maxIterations = 0;
    				}
    				initialInUnit = initialInUnit / scale;

    			}

    			initialInUnit = initialInUnit * 2;
    			jQuery.style( elem, prop, initialInUnit + unit );

    			// Make sure we update the tween properties later on
    			valueParts = valueParts || [];
    		}

    		if ( valueParts ) {
    			initialInUnit = +initialInUnit || +initial || 0;

    			// Apply relative offset (+=/-=) if specified
    			adjusted = valueParts[ 1 ] ?
    				initialInUnit + ( valueParts[ 1 ] + 1 ) * valueParts[ 2 ] :
    				+valueParts[ 2 ];
    			if ( tween ) {
    				tween.unit = unit;
    				tween.start = initialInUnit;
    				tween.end = adjusted;
    			}
    		}
    		return adjusted;
    	}


    	var defaultDisplayMap = {};

    	function getDefaultDisplay( elem ) {
    		var temp,
    			doc = elem.ownerDocument,
    			nodeName = elem.nodeName,
    			display = defaultDisplayMap[ nodeName ];

    		if ( display ) {
    			return display;
    		}

    		temp = doc.body.appendChild( doc.createElement( nodeName ) );
    		display = jQuery.css( temp, "display" );

    		temp.parentNode.removeChild( temp );

    		if ( display === "none" ) {
    			display = "block";
    		}
    		defaultDisplayMap[ nodeName ] = display;

    		return display;
    	}

    	function showHide( elements, show ) {
    		var display, elem,
    			values = [],
    			index = 0,
    			length = elements.length;

    		// Determine new display value for elements that need to change
    		for ( ; index < length; index++ ) {
    			elem = elements[ index ];
    			if ( !elem.style ) {
    				continue;
    			}

    			display = elem.style.display;
    			if ( show ) {

    				// Since we force visibility upon cascade-hidden elements, an immediate (and slow)
    				// check is required in this first loop unless we have a nonempty display value (either
    				// inline or about-to-be-restored)
    				if ( display === "none" ) {
    					values[ index ] = dataPriv.get( elem, "display" ) || null;
    					if ( !values[ index ] ) {
    						elem.style.display = "";
    					}
    				}
    				if ( elem.style.display === "" && isHiddenWithinTree( elem ) ) {
    					values[ index ] = getDefaultDisplay( elem );
    				}
    			} else {
    				if ( display !== "none" ) {
    					values[ index ] = "none";

    					// Remember what we're overwriting
    					dataPriv.set( elem, "display", display );
    				}
    			}
    		}

    		// Set the display of the elements in a second loop to avoid constant reflow
    		for ( index = 0; index < length; index++ ) {
    			if ( values[ index ] != null ) {
    				elements[ index ].style.display = values[ index ];
    			}
    		}

    		return elements;
    	}

    	jQuery.fn.extend( {
    		show: function() {
    			return showHide( this, true );
    		},
    		hide: function() {
    			return showHide( this );
    		},
    		toggle: function( state ) {
    			if ( typeof state === "boolean" ) {
    				return state ? this.show() : this.hide();
    			}

    			return this.each( function() {
    				if ( isHiddenWithinTree( this ) ) {
    					jQuery( this ).show();
    				} else {
    					jQuery( this ).hide();
    				}
    			} );
    		}
    	} );
    	var rcheckableType = ( /^(?:checkbox|radio)$/i );

    	var rtagName = ( /<([a-z][^\/\0>\x20\t\r\n\f]*)/i );

    	var rscriptType = ( /^$|^module$|\/(?:java|ecma)script/i );



    	( function() {
    		var fragment = document.createDocumentFragment(),
    			div = fragment.appendChild( document.createElement( "div" ) ),
    			input = document.createElement( "input" );

    		// Support: Android 4.0 - 4.3 only
    		// Check state lost if the name is set (trac-11217)
    		// Support: Windows Web Apps (WWA)
    		// `name` and `type` must use .setAttribute for WWA (trac-14901)
    		input.setAttribute( "type", "radio" );
    		input.setAttribute( "checked", "checked" );
    		input.setAttribute( "name", "t" );

    		div.appendChild( input );

    		// Support: Android <=4.1 only
    		// Older WebKit doesn't clone checked state correctly in fragments
    		support.checkClone = div.cloneNode( true ).cloneNode( true ).lastChild.checked;

    		// Support: IE <=11 only
    		// Make sure textarea (and checkbox) defaultValue is properly cloned
    		div.innerHTML = "<textarea>x</textarea>";
    		support.noCloneChecked = !!div.cloneNode( true ).lastChild.defaultValue;

    		// Support: IE <=9 only
    		// IE <=9 replaces <option> tags with their contents when inserted outside of
    		// the select element.
    		div.innerHTML = "<option></option>";
    		support.option = !!div.lastChild;
    	} )();


    	// We have to close these tags to support XHTML (trac-13200)
    	var wrapMap = {

    		// XHTML parsers do not magically insert elements in the
    		// same way that tag soup parsers do. So we cannot shorten
    		// this by omitting <tbody> or other required elements.
    		thead: [ 1, "<table>", "</table>" ],
    		col: [ 2, "<table><colgroup>", "</colgroup></table>" ],
    		tr: [ 2, "<table><tbody>", "</tbody></table>" ],
    		td: [ 3, "<table><tbody><tr>", "</tr></tbody></table>" ],

    		_default: [ 0, "", "" ]
    	};

    	wrapMap.tbody = wrapMap.tfoot = wrapMap.colgroup = wrapMap.caption = wrapMap.thead;
    	wrapMap.th = wrapMap.td;

    	// Support: IE <=9 only
    	if ( !support.option ) {
    		wrapMap.optgroup = wrapMap.option = [ 1, "<select multiple='multiple'>", "</select>" ];
    	}


    	function getAll( context, tag ) {

    		// Support: IE <=9 - 11 only
    		// Use typeof to avoid zero-argument method invocation on host objects (trac-15151)
    		var ret;

    		if ( typeof context.getElementsByTagName !== "undefined" ) {
    			ret = context.getElementsByTagName( tag || "*" );

    		} else if ( typeof context.querySelectorAll !== "undefined" ) {
    			ret = context.querySelectorAll( tag || "*" );

    		} else {
    			ret = [];
    		}

    		if ( tag === undefined || tag && nodeName( context, tag ) ) {
    			return jQuery.merge( [ context ], ret );
    		}

    		return ret;
    	}


    	// Mark scripts as having already been evaluated
    	function setGlobalEval( elems, refElements ) {
    		var i = 0,
    			l = elems.length;

    		for ( ; i < l; i++ ) {
    			dataPriv.set(
    				elems[ i ],
    				"globalEval",
    				!refElements || dataPriv.get( refElements[ i ], "globalEval" )
    			);
    		}
    	}


    	var rhtml = /<|&#?\w+;/;

    	function buildFragment( elems, context, scripts, selection, ignored ) {
    		var elem, tmp, tag, wrap, attached, j,
    			fragment = context.createDocumentFragment(),
    			nodes = [],
    			i = 0,
    			l = elems.length;

    		for ( ; i < l; i++ ) {
    			elem = elems[ i ];

    			if ( elem || elem === 0 ) {

    				// Add nodes directly
    				if ( toType( elem ) === "object" ) {

    					// Support: Android <=4.0 only, PhantomJS 1 only
    					// push.apply(_, arraylike) throws on ancient WebKit
    					jQuery.merge( nodes, elem.nodeType ? [ elem ] : elem );

    				// Convert non-html into a text node
    				} else if ( !rhtml.test( elem ) ) {
    					nodes.push( context.createTextNode( elem ) );

    				// Convert html into DOM nodes
    				} else {
    					tmp = tmp || fragment.appendChild( context.createElement( "div" ) );

    					// Deserialize a standard representation
    					tag = ( rtagName.exec( elem ) || [ "", "" ] )[ 1 ].toLowerCase();
    					wrap = wrapMap[ tag ] || wrapMap._default;
    					tmp.innerHTML = wrap[ 1 ] + jQuery.htmlPrefilter( elem ) + wrap[ 2 ];

    					// Descend through wrappers to the right content
    					j = wrap[ 0 ];
    					while ( j-- ) {
    						tmp = tmp.lastChild;
    					}

    					// Support: Android <=4.0 only, PhantomJS 1 only
    					// push.apply(_, arraylike) throws on ancient WebKit
    					jQuery.merge( nodes, tmp.childNodes );

    					// Remember the top-level container
    					tmp = fragment.firstChild;

    					// Ensure the created nodes are orphaned (trac-12392)
    					tmp.textContent = "";
    				}
    			}
    		}

    		// Remove wrapper from fragment
    		fragment.textContent = "";

    		i = 0;
    		while ( ( elem = nodes[ i++ ] ) ) {

    			// Skip elements already in the context collection (trac-4087)
    			if ( selection && jQuery.inArray( elem, selection ) > -1 ) {
    				if ( ignored ) {
    					ignored.push( elem );
    				}
    				continue;
    			}

    			attached = isAttached( elem );

    			// Append to fragment
    			tmp = getAll( fragment.appendChild( elem ), "script" );

    			// Preserve script evaluation history
    			if ( attached ) {
    				setGlobalEval( tmp );
    			}

    			// Capture executables
    			if ( scripts ) {
    				j = 0;
    				while ( ( elem = tmp[ j++ ] ) ) {
    					if ( rscriptType.test( elem.type || "" ) ) {
    						scripts.push( elem );
    					}
    				}
    			}
    		}

    		return fragment;
    	}


    	var rtypenamespace = /^([^.]*)(?:\.(.+)|)/;

    	function returnTrue() {
    		return true;
    	}

    	function returnFalse() {
    		return false;
    	}

    	function on( elem, types, selector, data, fn, one ) {
    		var origFn, type;

    		// Types can be a map of types/handlers
    		if ( typeof types === "object" ) {

    			// ( types-Object, selector, data )
    			if ( typeof selector !== "string" ) {

    				// ( types-Object, data )
    				data = data || selector;
    				selector = undefined;
    			}
    			for ( type in types ) {
    				on( elem, type, selector, data, types[ type ], one );
    			}
    			return elem;
    		}

    		if ( data == null && fn == null ) {

    			// ( types, fn )
    			fn = selector;
    			data = selector = undefined;
    		} else if ( fn == null ) {
    			if ( typeof selector === "string" ) {

    				// ( types, selector, fn )
    				fn = data;
    				data = undefined;
    			} else {

    				// ( types, data, fn )
    				fn = data;
    				data = selector;
    				selector = undefined;
    			}
    		}
    		if ( fn === false ) {
    			fn = returnFalse;
    		} else if ( !fn ) {
    			return elem;
    		}

    		if ( one === 1 ) {
    			origFn = fn;
    			fn = function( event ) {

    				// Can use an empty set, since event contains the info
    				jQuery().off( event );
    				return origFn.apply( this, arguments );
    			};

    			// Use same guid so caller can remove using origFn
    			fn.guid = origFn.guid || ( origFn.guid = jQuery.guid++ );
    		}
    		return elem.each( function() {
    			jQuery.event.add( this, types, fn, data, selector );
    		} );
    	}

    	/*
    	 * Helper functions for managing events -- not part of the public interface.
    	 * Props to Dean Edwards' addEvent library for many of the ideas.
    	 */
    	jQuery.event = {

    		global: {},

    		add: function( elem, types, handler, data, selector ) {

    			var handleObjIn, eventHandle, tmp,
    				events, t, handleObj,
    				special, handlers, type, namespaces, origType,
    				elemData = dataPriv.get( elem );

    			// Only attach events to objects that accept data
    			if ( !acceptData( elem ) ) {
    				return;
    			}

    			// Caller can pass in an object of custom data in lieu of the handler
    			if ( handler.handler ) {
    				handleObjIn = handler;
    				handler = handleObjIn.handler;
    				selector = handleObjIn.selector;
    			}

    			// Ensure that invalid selectors throw exceptions at attach time
    			// Evaluate against documentElement in case elem is a non-element node (e.g., document)
    			if ( selector ) {
    				jQuery.find.matchesSelector( documentElement, selector );
    			}

    			// Make sure that the handler has a unique ID, used to find/remove it later
    			if ( !handler.guid ) {
    				handler.guid = jQuery.guid++;
    			}

    			// Init the element's event structure and main handler, if this is the first
    			if ( !( events = elemData.events ) ) {
    				events = elemData.events = Object.create( null );
    			}
    			if ( !( eventHandle = elemData.handle ) ) {
    				eventHandle = elemData.handle = function( e ) {

    					// Discard the second event of a jQuery.event.trigger() and
    					// when an event is called after a page has unloaded
    					return typeof jQuery !== "undefined" && jQuery.event.triggered !== e.type ?
    						jQuery.event.dispatch.apply( elem, arguments ) : undefined;
    				};
    			}

    			// Handle multiple events separated by a space
    			types = ( types || "" ).match( rnothtmlwhite ) || [ "" ];
    			t = types.length;
    			while ( t-- ) {
    				tmp = rtypenamespace.exec( types[ t ] ) || [];
    				type = origType = tmp[ 1 ];
    				namespaces = ( tmp[ 2 ] || "" ).split( "." ).sort();

    				// There *must* be a type, no attaching namespace-only handlers
    				if ( !type ) {
    					continue;
    				}

    				// If event changes its type, use the special event handlers for the changed type
    				special = jQuery.event.special[ type ] || {};

    				// If selector defined, determine special event api type, otherwise given type
    				type = ( selector ? special.delegateType : special.bindType ) || type;

    				// Update special based on newly reset type
    				special = jQuery.event.special[ type ] || {};

    				// handleObj is passed to all event handlers
    				handleObj = jQuery.extend( {
    					type: type,
    					origType: origType,
    					data: data,
    					handler: handler,
    					guid: handler.guid,
    					selector: selector,
    					needsContext: selector && jQuery.expr.match.needsContext.test( selector ),
    					namespace: namespaces.join( "." )
    				}, handleObjIn );

    				// Init the event handler queue if we're the first
    				if ( !( handlers = events[ type ] ) ) {
    					handlers = events[ type ] = [];
    					handlers.delegateCount = 0;

    					// Only use addEventListener if the special events handler returns false
    					if ( !special.setup ||
    						special.setup.call( elem, data, namespaces, eventHandle ) === false ) {

    						if ( elem.addEventListener ) {
    							elem.addEventListener( type, eventHandle );
    						}
    					}
    				}

    				if ( special.add ) {
    					special.add.call( elem, handleObj );

    					if ( !handleObj.handler.guid ) {
    						handleObj.handler.guid = handler.guid;
    					}
    				}

    				// Add to the element's handler list, delegates in front
    				if ( selector ) {
    					handlers.splice( handlers.delegateCount++, 0, handleObj );
    				} else {
    					handlers.push( handleObj );
    				}

    				// Keep track of which events have ever been used, for event optimization
    				jQuery.event.global[ type ] = true;
    			}

    		},

    		// Detach an event or set of events from an element
    		remove: function( elem, types, handler, selector, mappedTypes ) {

    			var j, origCount, tmp,
    				events, t, handleObj,
    				special, handlers, type, namespaces, origType,
    				elemData = dataPriv.hasData( elem ) && dataPriv.get( elem );

    			if ( !elemData || !( events = elemData.events ) ) {
    				return;
    			}

    			// Once for each type.namespace in types; type may be omitted
    			types = ( types || "" ).match( rnothtmlwhite ) || [ "" ];
    			t = types.length;
    			while ( t-- ) {
    				tmp = rtypenamespace.exec( types[ t ] ) || [];
    				type = origType = tmp[ 1 ];
    				namespaces = ( tmp[ 2 ] || "" ).split( "." ).sort();

    				// Unbind all events (on this namespace, if provided) for the element
    				if ( !type ) {
    					for ( type in events ) {
    						jQuery.event.remove( elem, type + types[ t ], handler, selector, true );
    					}
    					continue;
    				}

    				special = jQuery.event.special[ type ] || {};
    				type = ( selector ? special.delegateType : special.bindType ) || type;
    				handlers = events[ type ] || [];
    				tmp = tmp[ 2 ] &&
    					new RegExp( "(^|\\.)" + namespaces.join( "\\.(?:.*\\.|)" ) + "(\\.|$)" );

    				// Remove matching events
    				origCount = j = handlers.length;
    				while ( j-- ) {
    					handleObj = handlers[ j ];

    					if ( ( mappedTypes || origType === handleObj.origType ) &&
    						( !handler || handler.guid === handleObj.guid ) &&
    						( !tmp || tmp.test( handleObj.namespace ) ) &&
    						( !selector || selector === handleObj.selector ||
    							selector === "**" && handleObj.selector ) ) {
    						handlers.splice( j, 1 );

    						if ( handleObj.selector ) {
    							handlers.delegateCount--;
    						}
    						if ( special.remove ) {
    							special.remove.call( elem, handleObj );
    						}
    					}
    				}

    				// Remove generic event handler if we removed something and no more handlers exist
    				// (avoids potential for endless recursion during removal of special event handlers)
    				if ( origCount && !handlers.length ) {
    					if ( !special.teardown ||
    						special.teardown.call( elem, namespaces, elemData.handle ) === false ) {

    						jQuery.removeEvent( elem, type, elemData.handle );
    					}

    					delete events[ type ];
    				}
    			}

    			// Remove data and the expando if it's no longer used
    			if ( jQuery.isEmptyObject( events ) ) {
    				dataPriv.remove( elem, "handle events" );
    			}
    		},

    		dispatch: function( nativeEvent ) {

    			var i, j, ret, matched, handleObj, handlerQueue,
    				args = new Array( arguments.length ),

    				// Make a writable jQuery.Event from the native event object
    				event = jQuery.event.fix( nativeEvent ),

    				handlers = (
    					dataPriv.get( this, "events" ) || Object.create( null )
    				)[ event.type ] || [],
    				special = jQuery.event.special[ event.type ] || {};

    			// Use the fix-ed jQuery.Event rather than the (read-only) native event
    			args[ 0 ] = event;

    			for ( i = 1; i < arguments.length; i++ ) {
    				args[ i ] = arguments[ i ];
    			}

    			event.delegateTarget = this;

    			// Call the preDispatch hook for the mapped type, and let it bail if desired
    			if ( special.preDispatch && special.preDispatch.call( this, event ) === false ) {
    				return;
    			}

    			// Determine handlers
    			handlerQueue = jQuery.event.handlers.call( this, event, handlers );

    			// Run delegates first; they may want to stop propagation beneath us
    			i = 0;
    			while ( ( matched = handlerQueue[ i++ ] ) && !event.isPropagationStopped() ) {
    				event.currentTarget = matched.elem;

    				j = 0;
    				while ( ( handleObj = matched.handlers[ j++ ] ) &&
    					!event.isImmediatePropagationStopped() ) {

    					// If the event is namespaced, then each handler is only invoked if it is
    					// specially universal or its namespaces are a superset of the event's.
    					if ( !event.rnamespace || handleObj.namespace === false ||
    						event.rnamespace.test( handleObj.namespace ) ) {

    						event.handleObj = handleObj;
    						event.data = handleObj.data;

    						ret = ( ( jQuery.event.special[ handleObj.origType ] || {} ).handle ||
    							handleObj.handler ).apply( matched.elem, args );

    						if ( ret !== undefined ) {
    							if ( ( event.result = ret ) === false ) {
    								event.preventDefault();
    								event.stopPropagation();
    							}
    						}
    					}
    				}
    			}

    			// Call the postDispatch hook for the mapped type
    			if ( special.postDispatch ) {
    				special.postDispatch.call( this, event );
    			}

    			return event.result;
    		},

    		handlers: function( event, handlers ) {
    			var i, handleObj, sel, matchedHandlers, matchedSelectors,
    				handlerQueue = [],
    				delegateCount = handlers.delegateCount,
    				cur = event.target;

    			// Find delegate handlers
    			if ( delegateCount &&

    				// Support: IE <=9
    				// Black-hole SVG <use> instance trees (trac-13180)
    				cur.nodeType &&

    				// Support: Firefox <=42
    				// Suppress spec-violating clicks indicating a non-primary pointer button (trac-3861)
    				// https://www.w3.org/TR/DOM-Level-3-Events/#event-type-click
    				// Support: IE 11 only
    				// ...but not arrow key "clicks" of radio inputs, which can have `button` -1 (gh-2343)
    				!( event.type === "click" && event.button >= 1 ) ) {

    				for ( ; cur !== this; cur = cur.parentNode || this ) {

    					// Don't check non-elements (trac-13208)
    					// Don't process clicks on disabled elements (trac-6911, trac-8165, trac-11382, trac-11764)
    					if ( cur.nodeType === 1 && !( event.type === "click" && cur.disabled === true ) ) {
    						matchedHandlers = [];
    						matchedSelectors = {};
    						for ( i = 0; i < delegateCount; i++ ) {
    							handleObj = handlers[ i ];

    							// Don't conflict with Object.prototype properties (trac-13203)
    							sel = handleObj.selector + " ";

    							if ( matchedSelectors[ sel ] === undefined ) {
    								matchedSelectors[ sel ] = handleObj.needsContext ?
    									jQuery( sel, this ).index( cur ) > -1 :
    									jQuery.find( sel, this, null, [ cur ] ).length;
    							}
    							if ( matchedSelectors[ sel ] ) {
    								matchedHandlers.push( handleObj );
    							}
    						}
    						if ( matchedHandlers.length ) {
    							handlerQueue.push( { elem: cur, handlers: matchedHandlers } );
    						}
    					}
    				}
    			}

    			// Add the remaining (directly-bound) handlers
    			cur = this;
    			if ( delegateCount < handlers.length ) {
    				handlerQueue.push( { elem: cur, handlers: handlers.slice( delegateCount ) } );
    			}

    			return handlerQueue;
    		},

    		addProp: function( name, hook ) {
    			Object.defineProperty( jQuery.Event.prototype, name, {
    				enumerable: true,
    				configurable: true,

    				get: isFunction( hook ) ?
    					function() {
    						if ( this.originalEvent ) {
    							return hook( this.originalEvent );
    						}
    					} :
    					function() {
    						if ( this.originalEvent ) {
    							return this.originalEvent[ name ];
    						}
    					},

    				set: function( value ) {
    					Object.defineProperty( this, name, {
    						enumerable: true,
    						configurable: true,
    						writable: true,
    						value: value
    					} );
    				}
    			} );
    		},

    		fix: function( originalEvent ) {
    			return originalEvent[ jQuery.expando ] ?
    				originalEvent :
    				new jQuery.Event( originalEvent );
    		},

    		special: {
    			load: {

    				// Prevent triggered image.load events from bubbling to window.load
    				noBubble: true
    			},
    			click: {

    				// Utilize native event to ensure correct state for checkable inputs
    				setup: function( data ) {

    					// For mutual compressibility with _default, replace `this` access with a local var.
    					// `|| data` is dead code meant only to preserve the variable through minification.
    					var el = this || data;

    					// Claim the first handler
    					if ( rcheckableType.test( el.type ) &&
    						el.click && nodeName( el, "input" ) ) {

    						// dataPriv.set( el, "click", ... )
    						leverageNative( el, "click", true );
    					}

    					// Return false to allow normal processing in the caller
    					return false;
    				},
    				trigger: function( data ) {

    					// For mutual compressibility with _default, replace `this` access with a local var.
    					// `|| data` is dead code meant only to preserve the variable through minification.
    					var el = this || data;

    					// Force setup before triggering a click
    					if ( rcheckableType.test( el.type ) &&
    						el.click && nodeName( el, "input" ) ) {

    						leverageNative( el, "click" );
    					}

    					// Return non-false to allow normal event-path propagation
    					return true;
    				},

    				// For cross-browser consistency, suppress native .click() on links
    				// Also prevent it if we're currently inside a leveraged native-event stack
    				_default: function( event ) {
    					var target = event.target;
    					return rcheckableType.test( target.type ) &&
    						target.click && nodeName( target, "input" ) &&
    						dataPriv.get( target, "click" ) ||
    						nodeName( target, "a" );
    				}
    			},

    			beforeunload: {
    				postDispatch: function( event ) {

    					// Support: Firefox 20+
    					// Firefox doesn't alert if the returnValue field is not set.
    					if ( event.result !== undefined && event.originalEvent ) {
    						event.originalEvent.returnValue = event.result;
    					}
    				}
    			}
    		}
    	};

    	// Ensure the presence of an event listener that handles manually-triggered
    	// synthetic events by interrupting progress until reinvoked in response to
    	// *native* events that it fires directly, ensuring that state changes have
    	// already occurred before other listeners are invoked.
    	function leverageNative( el, type, isSetup ) {

    		// Missing `isSetup` indicates a trigger call, which must force setup through jQuery.event.add
    		if ( !isSetup ) {
    			if ( dataPriv.get( el, type ) === undefined ) {
    				jQuery.event.add( el, type, returnTrue );
    			}
    			return;
    		}

    		// Register the controller as a special universal handler for all event namespaces
    		dataPriv.set( el, type, false );
    		jQuery.event.add( el, type, {
    			namespace: false,
    			handler: function( event ) {
    				var result,
    					saved = dataPriv.get( this, type );

    				if ( ( event.isTrigger & 1 ) && this[ type ] ) {

    					// Interrupt processing of the outer synthetic .trigger()ed event
    					if ( !saved ) {

    						// Store arguments for use when handling the inner native event
    						// There will always be at least one argument (an event object), so this array
    						// will not be confused with a leftover capture object.
    						saved = slice.call( arguments );
    						dataPriv.set( this, type, saved );

    						// Trigger the native event and capture its result
    						this[ type ]();
    						result = dataPriv.get( this, type );
    						dataPriv.set( this, type, false );

    						if ( saved !== result ) {

    							// Cancel the outer synthetic event
    							event.stopImmediatePropagation();
    							event.preventDefault();

    							return result;
    						}

    					// If this is an inner synthetic event for an event with a bubbling surrogate
    					// (focus or blur), assume that the surrogate already propagated from triggering
    					// the native event and prevent that from happening again here.
    					// This technically gets the ordering wrong w.r.t. to `.trigger()` (in which the
    					// bubbling surrogate propagates *after* the non-bubbling base), but that seems
    					// less bad than duplication.
    					} else if ( ( jQuery.event.special[ type ] || {} ).delegateType ) {
    						event.stopPropagation();
    					}

    				// If this is a native event triggered above, everything is now in order
    				// Fire an inner synthetic event with the original arguments
    				} else if ( saved ) {

    					// ...and capture the result
    					dataPriv.set( this, type, jQuery.event.trigger(
    						saved[ 0 ],
    						saved.slice( 1 ),
    						this
    					) );

    					// Abort handling of the native event by all jQuery handlers while allowing
    					// native handlers on the same element to run. On target, this is achieved
    					// by stopping immediate propagation just on the jQuery event. However,
    					// the native event is re-wrapped by a jQuery one on each level of the
    					// propagation so the only way to stop it for jQuery is to stop it for
    					// everyone via native `stopPropagation()`. This is not a problem for
    					// focus/blur which don't bubble, but it does also stop click on checkboxes
    					// and radios. We accept this limitation.
    					event.stopPropagation();
    					event.isImmediatePropagationStopped = returnTrue;
    				}
    			}
    		} );
    	}

    	jQuery.removeEvent = function( elem, type, handle ) {

    		// This "if" is needed for plain objects
    		if ( elem.removeEventListener ) {
    			elem.removeEventListener( type, handle );
    		}
    	};

    	jQuery.Event = function( src, props ) {

    		// Allow instantiation without the 'new' keyword
    		if ( !( this instanceof jQuery.Event ) ) {
    			return new jQuery.Event( src, props );
    		}

    		// Event object
    		if ( src && src.type ) {
    			this.originalEvent = src;
    			this.type = src.type;

    			// Events bubbling up the document may have been marked as prevented
    			// by a handler lower down the tree; reflect the correct value.
    			this.isDefaultPrevented = src.defaultPrevented ||
    					src.defaultPrevented === undefined &&

    					// Support: Android <=2.3 only
    					src.returnValue === false ?
    				returnTrue :
    				returnFalse;

    			// Create target properties
    			// Support: Safari <=6 - 7 only
    			// Target should not be a text node (trac-504, trac-13143)
    			this.target = ( src.target && src.target.nodeType === 3 ) ?
    				src.target.parentNode :
    				src.target;

    			this.currentTarget = src.currentTarget;
    			this.relatedTarget = src.relatedTarget;

    		// Event type
    		} else {
    			this.type = src;
    		}

    		// Put explicitly provided properties onto the event object
    		if ( props ) {
    			jQuery.extend( this, props );
    		}

    		// Create a timestamp if incoming event doesn't have one
    		this.timeStamp = src && src.timeStamp || Date.now();

    		// Mark it as fixed
    		this[ jQuery.expando ] = true;
    	};

    	// jQuery.Event is based on DOM3 Events as specified by the ECMAScript Language Binding
    	// https://www.w3.org/TR/2003/WD-DOM-Level-3-Events-20030331/ecma-script-binding.html
    	jQuery.Event.prototype = {
    		constructor: jQuery.Event,
    		isDefaultPrevented: returnFalse,
    		isPropagationStopped: returnFalse,
    		isImmediatePropagationStopped: returnFalse,
    		isSimulated: false,

    		preventDefault: function() {
    			var e = this.originalEvent;

    			this.isDefaultPrevented = returnTrue;

    			if ( e && !this.isSimulated ) {
    				e.preventDefault();
    			}
    		},
    		stopPropagation: function() {
    			var e = this.originalEvent;

    			this.isPropagationStopped = returnTrue;

    			if ( e && !this.isSimulated ) {
    				e.stopPropagation();
    			}
    		},
    		stopImmediatePropagation: function() {
    			var e = this.originalEvent;

    			this.isImmediatePropagationStopped = returnTrue;

    			if ( e && !this.isSimulated ) {
    				e.stopImmediatePropagation();
    			}

    			this.stopPropagation();
    		}
    	};

    	// Includes all common event props including KeyEvent and MouseEvent specific props
    	jQuery.each( {
    		altKey: true,
    		bubbles: true,
    		cancelable: true,
    		changedTouches: true,
    		ctrlKey: true,
    		detail: true,
    		eventPhase: true,
    		metaKey: true,
    		pageX: true,
    		pageY: true,
    		shiftKey: true,
    		view: true,
    		"char": true,
    		code: true,
    		charCode: true,
    		key: true,
    		keyCode: true,
    		button: true,
    		buttons: true,
    		clientX: true,
    		clientY: true,
    		offsetX: true,
    		offsetY: true,
    		pointerId: true,
    		pointerType: true,
    		screenX: true,
    		screenY: true,
    		targetTouches: true,
    		toElement: true,
    		touches: true,
    		which: true
    	}, jQuery.event.addProp );

    	jQuery.each( { focus: "focusin", blur: "focusout" }, function( type, delegateType ) {

    		function focusMappedHandler( nativeEvent ) {
    			if ( document.documentMode ) {

    				// Support: IE 11+
    				// Attach a single focusin/focusout handler on the document while someone wants
    				// focus/blur. This is because the former are synchronous in IE while the latter
    				// are async. In other browsers, all those handlers are invoked synchronously.

    				// `handle` from private data would already wrap the event, but we need
    				// to change the `type` here.
    				var handle = dataPriv.get( this, "handle" ),
    					event = jQuery.event.fix( nativeEvent );
    				event.type = nativeEvent.type === "focusin" ? "focus" : "blur";
    				event.isSimulated = true;

    				// First, handle focusin/focusout
    				handle( nativeEvent );

    				// ...then, handle focus/blur
    				//
    				// focus/blur don't bubble while focusin/focusout do; simulate the former by only
    				// invoking the handler at the lower level.
    				if ( event.target === event.currentTarget ) {

    					// The setup part calls `leverageNative`, which, in turn, calls
    					// `jQuery.event.add`, so event handle will already have been set
    					// by this point.
    					handle( event );
    				}
    			} else {

    				// For non-IE browsers, attach a single capturing handler on the document
    				// while someone wants focusin/focusout.
    				jQuery.event.simulate( delegateType, nativeEvent.target,
    					jQuery.event.fix( nativeEvent ) );
    			}
    		}

    		jQuery.event.special[ type ] = {

    			// Utilize native event if possible so blur/focus sequence is correct
    			setup: function() {

    				var attaches;

    				// Claim the first handler
    				// dataPriv.set( this, "focus", ... )
    				// dataPriv.set( this, "blur", ... )
    				leverageNative( this, type, true );

    				if ( document.documentMode ) {

    					// Support: IE 9 - 11+
    					// We use the same native handler for focusin & focus (and focusout & blur)
    					// so we need to coordinate setup & teardown parts between those events.
    					// Use `delegateType` as the key as `type` is already used by `leverageNative`.
    					attaches = dataPriv.get( this, delegateType );
    					if ( !attaches ) {
    						this.addEventListener( delegateType, focusMappedHandler );
    					}
    					dataPriv.set( this, delegateType, ( attaches || 0 ) + 1 );
    				} else {

    					// Return false to allow normal processing in the caller
    					return false;
    				}
    			},
    			trigger: function() {

    				// Force setup before trigger
    				leverageNative( this, type );

    				// Return non-false to allow normal event-path propagation
    				return true;
    			},

    			teardown: function() {
    				var attaches;

    				if ( document.documentMode ) {
    					attaches = dataPriv.get( this, delegateType ) - 1;
    					if ( !attaches ) {
    						this.removeEventListener( delegateType, focusMappedHandler );
    						dataPriv.remove( this, delegateType );
    					} else {
    						dataPriv.set( this, delegateType, attaches );
    					}
    				} else {

    					// Return false to indicate standard teardown should be applied
    					return false;
    				}
    			},

    			// Suppress native focus or blur if we're currently inside
    			// a leveraged native-event stack
    			_default: function( event ) {
    				return dataPriv.get( event.target, type );
    			},

    			delegateType: delegateType
    		};

    		// Support: Firefox <=44
    		// Firefox doesn't have focus(in | out) events
    		// Related ticket - https://bugzilla.mozilla.org/show_bug.cgi?id=687787
    		//
    		// Support: Chrome <=48 - 49, Safari <=9.0 - 9.1
    		// focus(in | out) events fire after focus & blur events,
    		// which is spec violation - http://www.w3.org/TR/DOM-Level-3-Events/#events-focusevent-event-order
    		// Related ticket - https://bugs.chromium.org/p/chromium/issues/detail?id=449857
    		//
    		// Support: IE 9 - 11+
    		// To preserve relative focusin/focus & focusout/blur event order guaranteed on the 3.x branch,
    		// attach a single handler for both events in IE.
    		jQuery.event.special[ delegateType ] = {
    			setup: function() {

    				// Handle: regular nodes (via `this.ownerDocument`), window
    				// (via `this.document`) & document (via `this`).
    				var doc = this.ownerDocument || this.document || this,
    					dataHolder = document.documentMode ? this : doc,
    					attaches = dataPriv.get( dataHolder, delegateType );

    				// Support: IE 9 - 11+
    				// We use the same native handler for focusin & focus (and focusout & blur)
    				// so we need to coordinate setup & teardown parts between those events.
    				// Use `delegateType` as the key as `type` is already used by `leverageNative`.
    				if ( !attaches ) {
    					if ( document.documentMode ) {
    						this.addEventListener( delegateType, focusMappedHandler );
    					} else {
    						doc.addEventListener( type, focusMappedHandler, true );
    					}
    				}
    				dataPriv.set( dataHolder, delegateType, ( attaches || 0 ) + 1 );
    			},
    			teardown: function() {
    				var doc = this.ownerDocument || this.document || this,
    					dataHolder = document.documentMode ? this : doc,
    					attaches = dataPriv.get( dataHolder, delegateType ) - 1;

    				if ( !attaches ) {
    					if ( document.documentMode ) {
    						this.removeEventListener( delegateType, focusMappedHandler );
    					} else {
    						doc.removeEventListener( type, focusMappedHandler, true );
    					}
    					dataPriv.remove( dataHolder, delegateType );
    				} else {
    					dataPriv.set( dataHolder, delegateType, attaches );
    				}
    			}
    		};
    	} );

    	// Create mouseenter/leave events using mouseover/out and event-time checks
    	// so that event delegation works in jQuery.
    	// Do the same for pointerenter/pointerleave and pointerover/pointerout
    	//
    	// Support: Safari 7 only
    	// Safari sends mouseenter too often; see:
    	// https://bugs.chromium.org/p/chromium/issues/detail?id=470258
    	// for the description of the bug (it existed in older Chrome versions as well).
    	jQuery.each( {
    		mouseenter: "mouseover",
    		mouseleave: "mouseout",
    		pointerenter: "pointerover",
    		pointerleave: "pointerout"
    	}, function( orig, fix ) {
    		jQuery.event.special[ orig ] = {
    			delegateType: fix,
    			bindType: fix,

    			handle: function( event ) {
    				var ret,
    					target = this,
    					related = event.relatedTarget,
    					handleObj = event.handleObj;

    				// For mouseenter/leave call the handler if related is outside the target.
    				// NB: No relatedTarget if the mouse left/entered the browser window
    				if ( !related || ( related !== target && !jQuery.contains( target, related ) ) ) {
    					event.type = handleObj.origType;
    					ret = handleObj.handler.apply( this, arguments );
    					event.type = fix;
    				}
    				return ret;
    			}
    		};
    	} );

    	jQuery.fn.extend( {

    		on: function( types, selector, data, fn ) {
    			return on( this, types, selector, data, fn );
    		},
    		one: function( types, selector, data, fn ) {
    			return on( this, types, selector, data, fn, 1 );
    		},
    		off: function( types, selector, fn ) {
    			var handleObj, type;
    			if ( types && types.preventDefault && types.handleObj ) {

    				// ( event )  dispatched jQuery.Event
    				handleObj = types.handleObj;
    				jQuery( types.delegateTarget ).off(
    					handleObj.namespace ?
    						handleObj.origType + "." + handleObj.namespace :
    						handleObj.origType,
    					handleObj.selector,
    					handleObj.handler
    				);
    				return this;
    			}
    			if ( typeof types === "object" ) {

    				// ( types-object [, selector] )
    				for ( type in types ) {
    					this.off( type, selector, types[ type ] );
    				}
    				return this;
    			}
    			if ( selector === false || typeof selector === "function" ) {

    				// ( types [, fn] )
    				fn = selector;
    				selector = undefined;
    			}
    			if ( fn === false ) {
    				fn = returnFalse;
    			}
    			return this.each( function() {
    				jQuery.event.remove( this, types, fn, selector );
    			} );
    		}
    	} );


    	var

    		// Support: IE <=10 - 11, Edge 12 - 13 only
    		// In IE/Edge using regex groups here causes severe slowdowns.
    		// See https://connect.microsoft.com/IE/feedback/details/1736512/
    		rnoInnerhtml = /<script|<style|<link/i,

    		// checked="checked" or checked
    		rchecked = /checked\s*(?:[^=]|=\s*.checked.)/i,

    		rcleanScript = /^\s*<!\[CDATA\[|\]\]>\s*$/g;

    	// Prefer a tbody over its parent table for containing new rows
    	function manipulationTarget( elem, content ) {
    		if ( nodeName( elem, "table" ) &&
    			nodeName( content.nodeType !== 11 ? content : content.firstChild, "tr" ) ) {

    			return jQuery( elem ).children( "tbody" )[ 0 ] || elem;
    		}

    		return elem;
    	}

    	// Replace/restore the type attribute of script elements for safe DOM manipulation
    	function disableScript( elem ) {
    		elem.type = ( elem.getAttribute( "type" ) !== null ) + "/" + elem.type;
    		return elem;
    	}
    	function restoreScript( elem ) {
    		if ( ( elem.type || "" ).slice( 0, 5 ) === "true/" ) {
    			elem.type = elem.type.slice( 5 );
    		} else {
    			elem.removeAttribute( "type" );
    		}

    		return elem;
    	}

    	function cloneCopyEvent( src, dest ) {
    		var i, l, type, pdataOld, udataOld, udataCur, events;

    		if ( dest.nodeType !== 1 ) {
    			return;
    		}

    		// 1. Copy private data: events, handlers, etc.
    		if ( dataPriv.hasData( src ) ) {
    			pdataOld = dataPriv.get( src );
    			events = pdataOld.events;

    			if ( events ) {
    				dataPriv.remove( dest, "handle events" );

    				for ( type in events ) {
    					for ( i = 0, l = events[ type ].length; i < l; i++ ) {
    						jQuery.event.add( dest, type, events[ type ][ i ] );
    					}
    				}
    			}
    		}

    		// 2. Copy user data
    		if ( dataUser.hasData( src ) ) {
    			udataOld = dataUser.access( src );
    			udataCur = jQuery.extend( {}, udataOld );

    			dataUser.set( dest, udataCur );
    		}
    	}

    	// Fix IE bugs, see support tests
    	function fixInput( src, dest ) {
    		var nodeName = dest.nodeName.toLowerCase();

    		// Fails to persist the checked state of a cloned checkbox or radio button.
    		if ( nodeName === "input" && rcheckableType.test( src.type ) ) {
    			dest.checked = src.checked;

    		// Fails to return the selected option to the default selected state when cloning options
    		} else if ( nodeName === "input" || nodeName === "textarea" ) {
    			dest.defaultValue = src.defaultValue;
    		}
    	}

    	function domManip( collection, args, callback, ignored ) {

    		// Flatten any nested arrays
    		args = flat( args );

    		var fragment, first, scripts, hasScripts, node, doc,
    			i = 0,
    			l = collection.length,
    			iNoClone = l - 1,
    			value = args[ 0 ],
    			valueIsFunction = isFunction( value );

    		// We can't cloneNode fragments that contain checked, in WebKit
    		if ( valueIsFunction ||
    				( l > 1 && typeof value === "string" &&
    					!support.checkClone && rchecked.test( value ) ) ) {
    			return collection.each( function( index ) {
    				var self = collection.eq( index );
    				if ( valueIsFunction ) {
    					args[ 0 ] = value.call( this, index, self.html() );
    				}
    				domManip( self, args, callback, ignored );
    			} );
    		}

    		if ( l ) {
    			fragment = buildFragment( args, collection[ 0 ].ownerDocument, false, collection, ignored );
    			first = fragment.firstChild;

    			if ( fragment.childNodes.length === 1 ) {
    				fragment = first;
    			}

    			// Require either new content or an interest in ignored elements to invoke the callback
    			if ( first || ignored ) {
    				scripts = jQuery.map( getAll( fragment, "script" ), disableScript );
    				hasScripts = scripts.length;

    				// Use the original fragment for the last item
    				// instead of the first because it can end up
    				// being emptied incorrectly in certain situations (trac-8070).
    				for ( ; i < l; i++ ) {
    					node = fragment;

    					if ( i !== iNoClone ) {
    						node = jQuery.clone( node, true, true );

    						// Keep references to cloned scripts for later restoration
    						if ( hasScripts ) {

    							// Support: Android <=4.0 only, PhantomJS 1 only
    							// push.apply(_, arraylike) throws on ancient WebKit
    							jQuery.merge( scripts, getAll( node, "script" ) );
    						}
    					}

    					callback.call( collection[ i ], node, i );
    				}

    				if ( hasScripts ) {
    					doc = scripts[ scripts.length - 1 ].ownerDocument;

    					// Reenable scripts
    					jQuery.map( scripts, restoreScript );

    					// Evaluate executable scripts on first document insertion
    					for ( i = 0; i < hasScripts; i++ ) {
    						node = scripts[ i ];
    						if ( rscriptType.test( node.type || "" ) &&
    							!dataPriv.access( node, "globalEval" ) &&
    							jQuery.contains( doc, node ) ) {

    							if ( node.src && ( node.type || "" ).toLowerCase()  !== "module" ) {

    								// Optional AJAX dependency, but won't run scripts if not present
    								if ( jQuery._evalUrl && !node.noModule ) {
    									jQuery._evalUrl( node.src, {
    										nonce: node.nonce || node.getAttribute( "nonce" )
    									}, doc );
    								}
    							} else {

    								// Unwrap a CDATA section containing script contents. This shouldn't be
    								// needed as in XML documents they're already not visible when
    								// inspecting element contents and in HTML documents they have no
    								// meaning but we're preserving that logic for backwards compatibility.
    								// This will be removed completely in 4.0. See gh-4904.
    								DOMEval( node.textContent.replace( rcleanScript, "" ), node, doc );
    							}
    						}
    					}
    				}
    			}
    		}

    		return collection;
    	}

    	function remove( elem, selector, keepData ) {
    		var node,
    			nodes = selector ? jQuery.filter( selector, elem ) : elem,
    			i = 0;

    		for ( ; ( node = nodes[ i ] ) != null; i++ ) {
    			if ( !keepData && node.nodeType === 1 ) {
    				jQuery.cleanData( getAll( node ) );
    			}

    			if ( node.parentNode ) {
    				if ( keepData && isAttached( node ) ) {
    					setGlobalEval( getAll( node, "script" ) );
    				}
    				node.parentNode.removeChild( node );
    			}
    		}

    		return elem;
    	}

    	jQuery.extend( {
    		htmlPrefilter: function( html ) {
    			return html;
    		},

    		clone: function( elem, dataAndEvents, deepDataAndEvents ) {
    			var i, l, srcElements, destElements,
    				clone = elem.cloneNode( true ),
    				inPage = isAttached( elem );

    			// Fix IE cloning issues
    			if ( !support.noCloneChecked && ( elem.nodeType === 1 || elem.nodeType === 11 ) &&
    					!jQuery.isXMLDoc( elem ) ) {

    				// We eschew jQuery#find here for performance reasons:
    				// https://jsperf.com/getall-vs-sizzle/2
    				destElements = getAll( clone );
    				srcElements = getAll( elem );

    				for ( i = 0, l = srcElements.length; i < l; i++ ) {
    					fixInput( srcElements[ i ], destElements[ i ] );
    				}
    			}

    			// Copy the events from the original to the clone
    			if ( dataAndEvents ) {
    				if ( deepDataAndEvents ) {
    					srcElements = srcElements || getAll( elem );
    					destElements = destElements || getAll( clone );

    					for ( i = 0, l = srcElements.length; i < l; i++ ) {
    						cloneCopyEvent( srcElements[ i ], destElements[ i ] );
    					}
    				} else {
    					cloneCopyEvent( elem, clone );
    				}
    			}

    			// Preserve script evaluation history
    			destElements = getAll( clone, "script" );
    			if ( destElements.length > 0 ) {
    				setGlobalEval( destElements, !inPage && getAll( elem, "script" ) );
    			}

    			// Return the cloned set
    			return clone;
    		},

    		cleanData: function( elems ) {
    			var data, elem, type,
    				special = jQuery.event.special,
    				i = 0;

    			for ( ; ( elem = elems[ i ] ) !== undefined; i++ ) {
    				if ( acceptData( elem ) ) {
    					if ( ( data = elem[ dataPriv.expando ] ) ) {
    						if ( data.events ) {
    							for ( type in data.events ) {
    								if ( special[ type ] ) {
    									jQuery.event.remove( elem, type );

    								// This is a shortcut to avoid jQuery.event.remove's overhead
    								} else {
    									jQuery.removeEvent( elem, type, data.handle );
    								}
    							}
    						}

    						// Support: Chrome <=35 - 45+
    						// Assign undefined instead of using delete, see Data#remove
    						elem[ dataPriv.expando ] = undefined;
    					}
    					if ( elem[ dataUser.expando ] ) {

    						// Support: Chrome <=35 - 45+
    						// Assign undefined instead of using delete, see Data#remove
    						elem[ dataUser.expando ] = undefined;
    					}
    				}
    			}
    		}
    	} );

    	jQuery.fn.extend( {
    		detach: function( selector ) {
    			return remove( this, selector, true );
    		},

    		remove: function( selector ) {
    			return remove( this, selector );
    		},

    		text: function( value ) {
    			return access( this, function( value ) {
    				return value === undefined ?
    					jQuery.text( this ) :
    					this.empty().each( function() {
    						if ( this.nodeType === 1 || this.nodeType === 11 || this.nodeType === 9 ) {
    							this.textContent = value;
    						}
    					} );
    			}, null, value, arguments.length );
    		},

    		append: function() {
    			return domManip( this, arguments, function( elem ) {
    				if ( this.nodeType === 1 || this.nodeType === 11 || this.nodeType === 9 ) {
    					var target = manipulationTarget( this, elem );
    					target.appendChild( elem );
    				}
    			} );
    		},

    		prepend: function() {
    			return domManip( this, arguments, function( elem ) {
    				if ( this.nodeType === 1 || this.nodeType === 11 || this.nodeType === 9 ) {
    					var target = manipulationTarget( this, elem );
    					target.insertBefore( elem, target.firstChild );
    				}
    			} );
    		},

    		before: function() {
    			return domManip( this, arguments, function( elem ) {
    				if ( this.parentNode ) {
    					this.parentNode.insertBefore( elem, this );
    				}
    			} );
    		},

    		after: function() {
    			return domManip( this, arguments, function( elem ) {
    				if ( this.parentNode ) {
    					this.parentNode.insertBefore( elem, this.nextSibling );
    				}
    			} );
    		},

    		empty: function() {
    			var elem,
    				i = 0;

    			for ( ; ( elem = this[ i ] ) != null; i++ ) {
    				if ( elem.nodeType === 1 ) {

    					// Prevent memory leaks
    					jQuery.cleanData( getAll( elem, false ) );

    					// Remove any remaining nodes
    					elem.textContent = "";
    				}
    			}

    			return this;
    		},

    		clone: function( dataAndEvents, deepDataAndEvents ) {
    			dataAndEvents = dataAndEvents == null ? false : dataAndEvents;
    			deepDataAndEvents = deepDataAndEvents == null ? dataAndEvents : deepDataAndEvents;

    			return this.map( function() {
    				return jQuery.clone( this, dataAndEvents, deepDataAndEvents );
    			} );
    		},

    		html: function( value ) {
    			return access( this, function( value ) {
    				var elem = this[ 0 ] || {},
    					i = 0,
    					l = this.length;

    				if ( value === undefined && elem.nodeType === 1 ) {
    					return elem.innerHTML;
    				}

    				// See if we can take a shortcut and just use innerHTML
    				if ( typeof value === "string" && !rnoInnerhtml.test( value ) &&
    					!wrapMap[ ( rtagName.exec( value ) || [ "", "" ] )[ 1 ].toLowerCase() ] ) {

    					value = jQuery.htmlPrefilter( value );

    					try {
    						for ( ; i < l; i++ ) {
    							elem = this[ i ] || {};

    							// Remove element nodes and prevent memory leaks
    							if ( elem.nodeType === 1 ) {
    								jQuery.cleanData( getAll( elem, false ) );
    								elem.innerHTML = value;
    							}
    						}

    						elem = 0;

    					// If using innerHTML throws an exception, use the fallback method
    					} catch ( e ) {}
    				}

    				if ( elem ) {
    					this.empty().append( value );
    				}
    			}, null, value, arguments.length );
    		},

    		replaceWith: function() {
    			var ignored = [];

    			// Make the changes, replacing each non-ignored context element with the new content
    			return domManip( this, arguments, function( elem ) {
    				var parent = this.parentNode;

    				if ( jQuery.inArray( this, ignored ) < 0 ) {
    					jQuery.cleanData( getAll( this ) );
    					if ( parent ) {
    						parent.replaceChild( elem, this );
    					}
    				}

    			// Force callback invocation
    			}, ignored );
    		}
    	} );

    	jQuery.each( {
    		appendTo: "append",
    		prependTo: "prepend",
    		insertBefore: "before",
    		insertAfter: "after",
    		replaceAll: "replaceWith"
    	}, function( name, original ) {
    		jQuery.fn[ name ] = function( selector ) {
    			var elems,
    				ret = [],
    				insert = jQuery( selector ),
    				last = insert.length - 1,
    				i = 0;

    			for ( ; i <= last; i++ ) {
    				elems = i === last ? this : this.clone( true );
    				jQuery( insert[ i ] )[ original ]( elems );

    				// Support: Android <=4.0 only, PhantomJS 1 only
    				// .get() because push.apply(_, arraylike) throws on ancient WebKit
    				push.apply( ret, elems.get() );
    			}

    			return this.pushStack( ret );
    		};
    	} );
    	var rnumnonpx = new RegExp( "^(" + pnum + ")(?!px)[a-z%]+$", "i" );

    	var rcustomProp = /^--/;


    	var getStyles = function( elem ) {

    			// Support: IE <=11 only, Firefox <=30 (trac-15098, trac-14150)
    			// IE throws on elements created in popups
    			// FF meanwhile throws on frame elements through "defaultView.getComputedStyle"
    			var view = elem.ownerDocument.defaultView;

    			if ( !view || !view.opener ) {
    				view = window;
    			}

    			return view.getComputedStyle( elem );
    		};

    	var swap = function( elem, options, callback ) {
    		var ret, name,
    			old = {};

    		// Remember the old values, and insert the new ones
    		for ( name in options ) {
    			old[ name ] = elem.style[ name ];
    			elem.style[ name ] = options[ name ];
    		}

    		ret = callback.call( elem );

    		// Revert the old values
    		for ( name in options ) {
    			elem.style[ name ] = old[ name ];
    		}

    		return ret;
    	};


    	var rboxStyle = new RegExp( cssExpand.join( "|" ), "i" );



    	( function() {

    		// Executing both pixelPosition & boxSizingReliable tests require only one layout
    		// so they're executed at the same time to save the second computation.
    		function computeStyleTests() {

    			// This is a singleton, we need to execute it only once
    			if ( !div ) {
    				return;
    			}

    			container.style.cssText = "position:absolute;left:-11111px;width:60px;" +
    				"margin-top:1px;padding:0;border:0";
    			div.style.cssText =
    				"position:relative;display:block;box-sizing:border-box;overflow:scroll;" +
    				"margin:auto;border:1px;padding:1px;" +
    				"width:60%;top:1%";
    			documentElement.appendChild( container ).appendChild( div );

    			var divStyle = window.getComputedStyle( div );
    			pixelPositionVal = divStyle.top !== "1%";

    			// Support: Android 4.0 - 4.3 only, Firefox <=3 - 44
    			reliableMarginLeftVal = roundPixelMeasures( divStyle.marginLeft ) === 12;

    			// Support: Android 4.0 - 4.3 only, Safari <=9.1 - 10.1, iOS <=7.0 - 9.3
    			// Some styles come back with percentage values, even though they shouldn't
    			div.style.right = "60%";
    			pixelBoxStylesVal = roundPixelMeasures( divStyle.right ) === 36;

    			// Support: IE 9 - 11 only
    			// Detect misreporting of content dimensions for box-sizing:border-box elements
    			boxSizingReliableVal = roundPixelMeasures( divStyle.width ) === 36;

    			// Support: IE 9 only
    			// Detect overflow:scroll screwiness (gh-3699)
    			// Support: Chrome <=64
    			// Don't get tricked when zoom affects offsetWidth (gh-4029)
    			div.style.position = "absolute";
    			scrollboxSizeVal = roundPixelMeasures( div.offsetWidth / 3 ) === 12;

    			documentElement.removeChild( container );

    			// Nullify the div so it wouldn't be stored in the memory and
    			// it will also be a sign that checks already performed
    			div = null;
    		}

    		function roundPixelMeasures( measure ) {
    			return Math.round( parseFloat( measure ) );
    		}

    		var pixelPositionVal, boxSizingReliableVal, scrollboxSizeVal, pixelBoxStylesVal,
    			reliableTrDimensionsVal, reliableMarginLeftVal,
    			container = document.createElement( "div" ),
    			div = document.createElement( "div" );

    		// Finish early in limited (non-browser) environments
    		if ( !div.style ) {
    			return;
    		}

    		// Support: IE <=9 - 11 only
    		// Style of cloned element affects source element cloned (trac-8908)
    		div.style.backgroundClip = "content-box";
    		div.cloneNode( true ).style.backgroundClip = "";
    		support.clearCloneStyle = div.style.backgroundClip === "content-box";

    		jQuery.extend( support, {
    			boxSizingReliable: function() {
    				computeStyleTests();
    				return boxSizingReliableVal;
    			},
    			pixelBoxStyles: function() {
    				computeStyleTests();
    				return pixelBoxStylesVal;
    			},
    			pixelPosition: function() {
    				computeStyleTests();
    				return pixelPositionVal;
    			},
    			reliableMarginLeft: function() {
    				computeStyleTests();
    				return reliableMarginLeftVal;
    			},
    			scrollboxSize: function() {
    				computeStyleTests();
    				return scrollboxSizeVal;
    			},

    			// Support: IE 9 - 11+, Edge 15 - 18+
    			// IE/Edge misreport `getComputedStyle` of table rows with width/height
    			// set in CSS while `offset*` properties report correct values.
    			// Behavior in IE 9 is more subtle than in newer versions & it passes
    			// some versions of this test; make sure not to make it pass there!
    			//
    			// Support: Firefox 70+
    			// Only Firefox includes border widths
    			// in computed dimensions. (gh-4529)
    			reliableTrDimensions: function() {
    				var table, tr, trChild, trStyle;
    				if ( reliableTrDimensionsVal == null ) {
    					table = document.createElement( "table" );
    					tr = document.createElement( "tr" );
    					trChild = document.createElement( "div" );

    					table.style.cssText = "position:absolute;left:-11111px;border-collapse:separate";
    					tr.style.cssText = "border:1px solid";

    					// Support: Chrome 86+
    					// Height set through cssText does not get applied.
    					// Computed height then comes back as 0.
    					tr.style.height = "1px";
    					trChild.style.height = "9px";

    					// Support: Android 8 Chrome 86+
    					// In our bodyBackground.html iframe,
    					// display for all div elements is set to "inline",
    					// which causes a problem only in Android 8 Chrome 86.
    					// Ensuring the div is display: block
    					// gets around this issue.
    					trChild.style.display = "block";

    					documentElement
    						.appendChild( table )
    						.appendChild( tr )
    						.appendChild( trChild );

    					trStyle = window.getComputedStyle( tr );
    					reliableTrDimensionsVal = ( parseInt( trStyle.height, 10 ) +
    						parseInt( trStyle.borderTopWidth, 10 ) +
    						parseInt( trStyle.borderBottomWidth, 10 ) ) === tr.offsetHeight;

    					documentElement.removeChild( table );
    				}
    				return reliableTrDimensionsVal;
    			}
    		} );
    	} )();


    	function curCSS( elem, name, computed ) {
    		var width, minWidth, maxWidth, ret,
    			isCustomProp = rcustomProp.test( name ),

    			// Support: Firefox 51+
    			// Retrieving style before computed somehow
    			// fixes an issue with getting wrong values
    			// on detached elements
    			style = elem.style;

    		computed = computed || getStyles( elem );

    		// getPropertyValue is needed for:
    		//   .css('filter') (IE 9 only, trac-12537)
    		//   .css('--customProperty) (gh-3144)
    		if ( computed ) {

    			// Support: IE <=9 - 11+
    			// IE only supports `"float"` in `getPropertyValue`; in computed styles
    			// it's only available as `"cssFloat"`. We no longer modify properties
    			// sent to `.css()` apart from camelCasing, so we need to check both.
    			// Normally, this would create difference in behavior: if
    			// `getPropertyValue` returns an empty string, the value returned
    			// by `.css()` would be `undefined`. This is usually the case for
    			// disconnected elements. However, in IE even disconnected elements
    			// with no styles return `"none"` for `getPropertyValue( "float" )`
    			ret = computed.getPropertyValue( name ) || computed[ name ];

    			if ( isCustomProp && ret ) {

    				// Support: Firefox 105+, Chrome <=105+
    				// Spec requires trimming whitespace for custom properties (gh-4926).
    				// Firefox only trims leading whitespace. Chrome just collapses
    				// both leading & trailing whitespace to a single space.
    				//
    				// Fall back to `undefined` if empty string returned.
    				// This collapses a missing definition with property defined
    				// and set to an empty string but there's no standard API
    				// allowing us to differentiate them without a performance penalty
    				// and returning `undefined` aligns with older jQuery.
    				//
    				// rtrimCSS treats U+000D CARRIAGE RETURN and U+000C FORM FEED
    				// as whitespace while CSS does not, but this is not a problem
    				// because CSS preprocessing replaces them with U+000A LINE FEED
    				// (which *is* CSS whitespace)
    				// https://www.w3.org/TR/css-syntax-3/#input-preprocessing
    				ret = ret.replace( rtrimCSS, "$1" ) || undefined;
    			}

    			if ( ret === "" && !isAttached( elem ) ) {
    				ret = jQuery.style( elem, name );
    			}

    			// A tribute to the "awesome hack by Dean Edwards"
    			// Android Browser returns percentage for some values,
    			// but width seems to be reliably pixels.
    			// This is against the CSSOM draft spec:
    			// https://drafts.csswg.org/cssom/#resolved-values
    			if ( !support.pixelBoxStyles() && rnumnonpx.test( ret ) && rboxStyle.test( name ) ) {

    				// Remember the original values
    				width = style.width;
    				minWidth = style.minWidth;
    				maxWidth = style.maxWidth;

    				// Put in the new values to get a computed value out
    				style.minWidth = style.maxWidth = style.width = ret;
    				ret = computed.width;

    				// Revert the changed values
    				style.width = width;
    				style.minWidth = minWidth;
    				style.maxWidth = maxWidth;
    			}
    		}

    		return ret !== undefined ?

    			// Support: IE <=9 - 11 only
    			// IE returns zIndex value as an integer.
    			ret + "" :
    			ret;
    	}


    	function addGetHookIf( conditionFn, hookFn ) {

    		// Define the hook, we'll check on the first run if it's really needed.
    		return {
    			get: function() {
    				if ( conditionFn() ) {

    					// Hook not needed (or it's not possible to use it due
    					// to missing dependency), remove it.
    					delete this.get;
    					return;
    				}

    				// Hook needed; redefine it so that the support test is not executed again.
    				return ( this.get = hookFn ).apply( this, arguments );
    			}
    		};
    	}


    	var cssPrefixes = [ "Webkit", "Moz", "ms" ],
    		emptyStyle = document.createElement( "div" ).style,
    		vendorProps = {};

    	// Return a vendor-prefixed property or undefined
    	function vendorPropName( name ) {

    		// Check for vendor prefixed names
    		var capName = name[ 0 ].toUpperCase() + name.slice( 1 ),
    			i = cssPrefixes.length;

    		while ( i-- ) {
    			name = cssPrefixes[ i ] + capName;
    			if ( name in emptyStyle ) {
    				return name;
    			}
    		}
    	}

    	// Return a potentially-mapped jQuery.cssProps or vendor prefixed property
    	function finalPropName( name ) {
    		var final = jQuery.cssProps[ name ] || vendorProps[ name ];

    		if ( final ) {
    			return final;
    		}
    		if ( name in emptyStyle ) {
    			return name;
    		}
    		return vendorProps[ name ] = vendorPropName( name ) || name;
    	}


    	var

    		// Swappable if display is none or starts with table
    		// except "table", "table-cell", or "table-caption"
    		// See here for display values: https://developer.mozilla.org/en-US/docs/CSS/display
    		rdisplayswap = /^(none|table(?!-c[ea]).+)/,
    		cssShow = { position: "absolute", visibility: "hidden", display: "block" },
    		cssNormalTransform = {
    			letterSpacing: "0",
    			fontWeight: "400"
    		};

    	function setPositiveNumber( _elem, value, subtract ) {

    		// Any relative (+/-) values have already been
    		// normalized at this point
    		var matches = rcssNum.exec( value );
    		return matches ?

    			// Guard against undefined "subtract", e.g., when used as in cssHooks
    			Math.max( 0, matches[ 2 ] - ( subtract || 0 ) ) + ( matches[ 3 ] || "px" ) :
    			value;
    	}

    	function boxModelAdjustment( elem, dimension, box, isBorderBox, styles, computedVal ) {
    		var i = dimension === "width" ? 1 : 0,
    			extra = 0,
    			delta = 0,
    			marginDelta = 0;

    		// Adjustment may not be necessary
    		if ( box === ( isBorderBox ? "border" : "content" ) ) {
    			return 0;
    		}

    		for ( ; i < 4; i += 2 ) {

    			// Both box models exclude margin
    			// Count margin delta separately to only add it after scroll gutter adjustment.
    			// This is needed to make negative margins work with `outerHeight( true )` (gh-3982).
    			if ( box === "margin" ) {
    				marginDelta += jQuery.css( elem, box + cssExpand[ i ], true, styles );
    			}

    			// If we get here with a content-box, we're seeking "padding" or "border" or "margin"
    			if ( !isBorderBox ) {

    				// Add padding
    				delta += jQuery.css( elem, "padding" + cssExpand[ i ], true, styles );

    				// For "border" or "margin", add border
    				if ( box !== "padding" ) {
    					delta += jQuery.css( elem, "border" + cssExpand[ i ] + "Width", true, styles );

    				// But still keep track of it otherwise
    				} else {
    					extra += jQuery.css( elem, "border" + cssExpand[ i ] + "Width", true, styles );
    				}

    			// If we get here with a border-box (content + padding + border), we're seeking "content" or
    			// "padding" or "margin"
    			} else {

    				// For "content", subtract padding
    				if ( box === "content" ) {
    					delta -= jQuery.css( elem, "padding" + cssExpand[ i ], true, styles );
    				}

    				// For "content" or "padding", subtract border
    				if ( box !== "margin" ) {
    					delta -= jQuery.css( elem, "border" + cssExpand[ i ] + "Width", true, styles );
    				}
    			}
    		}

    		// Account for positive content-box scroll gutter when requested by providing computedVal
    		if ( !isBorderBox && computedVal >= 0 ) {

    			// offsetWidth/offsetHeight is a rounded sum of content, padding, scroll gutter, and border
    			// Assuming integer scroll gutter, subtract the rest and round down
    			delta += Math.max( 0, Math.ceil(
    				elem[ "offset" + dimension[ 0 ].toUpperCase() + dimension.slice( 1 ) ] -
    				computedVal -
    				delta -
    				extra -
    				0.5

    			// If offsetWidth/offsetHeight is unknown, then we can't determine content-box scroll gutter
    			// Use an explicit zero to avoid NaN (gh-3964)
    			) ) || 0;
    		}

    		return delta + marginDelta;
    	}

    	function getWidthOrHeight( elem, dimension, extra ) {

    		// Start with computed style
    		var styles = getStyles( elem ),

    			// To avoid forcing a reflow, only fetch boxSizing if we need it (gh-4322).
    			// Fake content-box until we know it's needed to know the true value.
    			boxSizingNeeded = !support.boxSizingReliable() || extra,
    			isBorderBox = boxSizingNeeded &&
    				jQuery.css( elem, "boxSizing", false, styles ) === "border-box",
    			valueIsBorderBox = isBorderBox,

    			val = curCSS( elem, dimension, styles ),
    			offsetProp = "offset" + dimension[ 0 ].toUpperCase() + dimension.slice( 1 );

    		// Support: Firefox <=54
    		// Return a confounding non-pixel value or feign ignorance, as appropriate.
    		if ( rnumnonpx.test( val ) ) {
    			if ( !extra ) {
    				return val;
    			}
    			val = "auto";
    		}


    		// Support: IE 9 - 11 only
    		// Use offsetWidth/offsetHeight for when box sizing is unreliable.
    		// In those cases, the computed value can be trusted to be border-box.
    		if ( ( !support.boxSizingReliable() && isBorderBox ||

    			// Support: IE 10 - 11+, Edge 15 - 18+
    			// IE/Edge misreport `getComputedStyle` of table rows with width/height
    			// set in CSS while `offset*` properties report correct values.
    			// Interestingly, in some cases IE 9 doesn't suffer from this issue.
    			!support.reliableTrDimensions() && nodeName( elem, "tr" ) ||

    			// Fall back to offsetWidth/offsetHeight when value is "auto"
    			// This happens for inline elements with no explicit setting (gh-3571)
    			val === "auto" ||

    			// Support: Android <=4.1 - 4.3 only
    			// Also use offsetWidth/offsetHeight for misreported inline dimensions (gh-3602)
    			!parseFloat( val ) && jQuery.css( elem, "display", false, styles ) === "inline" ) &&

    			// Make sure the element is visible & connected
    			elem.getClientRects().length ) {

    			isBorderBox = jQuery.css( elem, "boxSizing", false, styles ) === "border-box";

    			// Where available, offsetWidth/offsetHeight approximate border box dimensions.
    			// Where not available (e.g., SVG), assume unreliable box-sizing and interpret the
    			// retrieved value as a content box dimension.
    			valueIsBorderBox = offsetProp in elem;
    			if ( valueIsBorderBox ) {
    				val = elem[ offsetProp ];
    			}
    		}

    		// Normalize "" and auto
    		val = parseFloat( val ) || 0;

    		// Adjust for the element's box model
    		return ( val +
    			boxModelAdjustment(
    				elem,
    				dimension,
    				extra || ( isBorderBox ? "border" : "content" ),
    				valueIsBorderBox,
    				styles,

    				// Provide the current computed size to request scroll gutter calculation (gh-3589)
    				val
    			)
    		) + "px";
    	}

    	jQuery.extend( {

    		// Add in style property hooks for overriding the default
    		// behavior of getting and setting a style property
    		cssHooks: {
    			opacity: {
    				get: function( elem, computed ) {
    					if ( computed ) {

    						// We should always get a number back from opacity
    						var ret = curCSS( elem, "opacity" );
    						return ret === "" ? "1" : ret;
    					}
    				}
    			}
    		},

    		// Don't automatically add "px" to these possibly-unitless properties
    		cssNumber: {
    			animationIterationCount: true,
    			aspectRatio: true,
    			borderImageSlice: true,
    			columnCount: true,
    			flexGrow: true,
    			flexShrink: true,
    			fontWeight: true,
    			gridArea: true,
    			gridColumn: true,
    			gridColumnEnd: true,
    			gridColumnStart: true,
    			gridRow: true,
    			gridRowEnd: true,
    			gridRowStart: true,
    			lineHeight: true,
    			opacity: true,
    			order: true,
    			orphans: true,
    			scale: true,
    			widows: true,
    			zIndex: true,
    			zoom: true,

    			// SVG-related
    			fillOpacity: true,
    			floodOpacity: true,
    			stopOpacity: true,
    			strokeMiterlimit: true,
    			strokeOpacity: true
    		},

    		// Add in properties whose names you wish to fix before
    		// setting or getting the value
    		cssProps: {},

    		// Get and set the style property on a DOM Node
    		style: function( elem, name, value, extra ) {

    			// Don't set styles on text and comment nodes
    			if ( !elem || elem.nodeType === 3 || elem.nodeType === 8 || !elem.style ) {
    				return;
    			}

    			// Make sure that we're working with the right name
    			var ret, type, hooks,
    				origName = camelCase( name ),
    				isCustomProp = rcustomProp.test( name ),
    				style = elem.style;

    			// Make sure that we're working with the right name. We don't
    			// want to query the value if it is a CSS custom property
    			// since they are user-defined.
    			if ( !isCustomProp ) {
    				name = finalPropName( origName );
    			}

    			// Gets hook for the prefixed version, then unprefixed version
    			hooks = jQuery.cssHooks[ name ] || jQuery.cssHooks[ origName ];

    			// Check if we're setting a value
    			if ( value !== undefined ) {
    				type = typeof value;

    				// Convert "+=" or "-=" to relative numbers (trac-7345)
    				if ( type === "string" && ( ret = rcssNum.exec( value ) ) && ret[ 1 ] ) {
    					value = adjustCSS( elem, name, ret );

    					// Fixes bug trac-9237
    					type = "number";
    				}

    				// Make sure that null and NaN values aren't set (trac-7116)
    				if ( value == null || value !== value ) {
    					return;
    				}

    				// If a number was passed in, add the unit (except for certain CSS properties)
    				// The isCustomProp check can be removed in jQuery 4.0 when we only auto-append
    				// "px" to a few hardcoded values.
    				if ( type === "number" && !isCustomProp ) {
    					value += ret && ret[ 3 ] || ( jQuery.cssNumber[ origName ] ? "" : "px" );
    				}

    				// background-* props affect original clone's values
    				if ( !support.clearCloneStyle && value === "" && name.indexOf( "background" ) === 0 ) {
    					style[ name ] = "inherit";
    				}

    				// If a hook was provided, use that value, otherwise just set the specified value
    				if ( !hooks || !( "set" in hooks ) ||
    					( value = hooks.set( elem, value, extra ) ) !== undefined ) {

    					if ( isCustomProp ) {
    						style.setProperty( name, value );
    					} else {
    						style[ name ] = value;
    					}
    				}

    			} else {

    				// If a hook was provided get the non-computed value from there
    				if ( hooks && "get" in hooks &&
    					( ret = hooks.get( elem, false, extra ) ) !== undefined ) {

    					return ret;
    				}

    				// Otherwise just get the value from the style object
    				return style[ name ];
    			}
    		},

    		css: function( elem, name, extra, styles ) {
    			var val, num, hooks,
    				origName = camelCase( name ),
    				isCustomProp = rcustomProp.test( name );

    			// Make sure that we're working with the right name. We don't
    			// want to modify the value if it is a CSS custom property
    			// since they are user-defined.
    			if ( !isCustomProp ) {
    				name = finalPropName( origName );
    			}

    			// Try prefixed name followed by the unprefixed name
    			hooks = jQuery.cssHooks[ name ] || jQuery.cssHooks[ origName ];

    			// If a hook was provided get the computed value from there
    			if ( hooks && "get" in hooks ) {
    				val = hooks.get( elem, true, extra );
    			}

    			// Otherwise, if a way to get the computed value exists, use that
    			if ( val === undefined ) {
    				val = curCSS( elem, name, styles );
    			}

    			// Convert "normal" to computed value
    			if ( val === "normal" && name in cssNormalTransform ) {
    				val = cssNormalTransform[ name ];
    			}

    			// Make numeric if forced or a qualifier was provided and val looks numeric
    			if ( extra === "" || extra ) {
    				num = parseFloat( val );
    				return extra === true || isFinite( num ) ? num || 0 : val;
    			}

    			return val;
    		}
    	} );

    	jQuery.each( [ "height", "width" ], function( _i, dimension ) {
    		jQuery.cssHooks[ dimension ] = {
    			get: function( elem, computed, extra ) {
    				if ( computed ) {

    					// Certain elements can have dimension info if we invisibly show them
    					// but it must have a current display style that would benefit
    					return rdisplayswap.test( jQuery.css( elem, "display" ) ) &&

    						// Support: Safari 8+
    						// Table columns in Safari have non-zero offsetWidth & zero
    						// getBoundingClientRect().width unless display is changed.
    						// Support: IE <=11 only
    						// Running getBoundingClientRect on a disconnected node
    						// in IE throws an error.
    						( !elem.getClientRects().length || !elem.getBoundingClientRect().width ) ?
    						swap( elem, cssShow, function() {
    							return getWidthOrHeight( elem, dimension, extra );
    						} ) :
    						getWidthOrHeight( elem, dimension, extra );
    				}
    			},

    			set: function( elem, value, extra ) {
    				var matches,
    					styles = getStyles( elem ),

    					// Only read styles.position if the test has a chance to fail
    					// to avoid forcing a reflow.
    					scrollboxSizeBuggy = !support.scrollboxSize() &&
    						styles.position === "absolute",

    					// To avoid forcing a reflow, only fetch boxSizing if we need it (gh-3991)
    					boxSizingNeeded = scrollboxSizeBuggy || extra,
    					isBorderBox = boxSizingNeeded &&
    						jQuery.css( elem, "boxSizing", false, styles ) === "border-box",
    					subtract = extra ?
    						boxModelAdjustment(
    							elem,
    							dimension,
    							extra,
    							isBorderBox,
    							styles
    						) :
    						0;

    				// Account for unreliable border-box dimensions by comparing offset* to computed and
    				// faking a content-box to get border and padding (gh-3699)
    				if ( isBorderBox && scrollboxSizeBuggy ) {
    					subtract -= Math.ceil(
    						elem[ "offset" + dimension[ 0 ].toUpperCase() + dimension.slice( 1 ) ] -
    						parseFloat( styles[ dimension ] ) -
    						boxModelAdjustment( elem, dimension, "border", false, styles ) -
    						0.5
    					);
    				}

    				// Convert to pixels if value adjustment is needed
    				if ( subtract && ( matches = rcssNum.exec( value ) ) &&
    					( matches[ 3 ] || "px" ) !== "px" ) {

    					elem.style[ dimension ] = value;
    					value = jQuery.css( elem, dimension );
    				}

    				return setPositiveNumber( elem, value, subtract );
    			}
    		};
    	} );

    	jQuery.cssHooks.marginLeft = addGetHookIf( support.reliableMarginLeft,
    		function( elem, computed ) {
    			if ( computed ) {
    				return ( parseFloat( curCSS( elem, "marginLeft" ) ) ||
    					elem.getBoundingClientRect().left -
    						swap( elem, { marginLeft: 0 }, function() {
    							return elem.getBoundingClientRect().left;
    						} )
    				) + "px";
    			}
    		}
    	);

    	// These hooks are used by animate to expand properties
    	jQuery.each( {
    		margin: "",
    		padding: "",
    		border: "Width"
    	}, function( prefix, suffix ) {
    		jQuery.cssHooks[ prefix + suffix ] = {
    			expand: function( value ) {
    				var i = 0,
    					expanded = {},

    					// Assumes a single number if not a string
    					parts = typeof value === "string" ? value.split( " " ) : [ value ];

    				for ( ; i < 4; i++ ) {
    					expanded[ prefix + cssExpand[ i ] + suffix ] =
    						parts[ i ] || parts[ i - 2 ] || parts[ 0 ];
    				}

    				return expanded;
    			}
    		};

    		if ( prefix !== "margin" ) {
    			jQuery.cssHooks[ prefix + suffix ].set = setPositiveNumber;
    		}
    	} );

    	jQuery.fn.extend( {
    		css: function( name, value ) {
    			return access( this, function( elem, name, value ) {
    				var styles, len,
    					map = {},
    					i = 0;

    				if ( Array.isArray( name ) ) {
    					styles = getStyles( elem );
    					len = name.length;

    					for ( ; i < len; i++ ) {
    						map[ name[ i ] ] = jQuery.css( elem, name[ i ], false, styles );
    					}

    					return map;
    				}

    				return value !== undefined ?
    					jQuery.style( elem, name, value ) :
    					jQuery.css( elem, name );
    			}, name, value, arguments.length > 1 );
    		}
    	} );


    	function Tween( elem, options, prop, end, easing ) {
    		return new Tween.prototype.init( elem, options, prop, end, easing );
    	}
    	jQuery.Tween = Tween;

    	Tween.prototype = {
    		constructor: Tween,
    		init: function( elem, options, prop, end, easing, unit ) {
    			this.elem = elem;
    			this.prop = prop;
    			this.easing = easing || jQuery.easing._default;
    			this.options = options;
    			this.start = this.now = this.cur();
    			this.end = end;
    			this.unit = unit || ( jQuery.cssNumber[ prop ] ? "" : "px" );
    		},
    		cur: function() {
    			var hooks = Tween.propHooks[ this.prop ];

    			return hooks && hooks.get ?
    				hooks.get( this ) :
    				Tween.propHooks._default.get( this );
    		},
    		run: function( percent ) {
    			var eased,
    				hooks = Tween.propHooks[ this.prop ];

    			if ( this.options.duration ) {
    				this.pos = eased = jQuery.easing[ this.easing ](
    					percent, this.options.duration * percent, 0, 1, this.options.duration
    				);
    			} else {
    				this.pos = eased = percent;
    			}
    			this.now = ( this.end - this.start ) * eased + this.start;

    			if ( this.options.step ) {
    				this.options.step.call( this.elem, this.now, this );
    			}

    			if ( hooks && hooks.set ) {
    				hooks.set( this );
    			} else {
    				Tween.propHooks._default.set( this );
    			}
    			return this;
    		}
    	};

    	Tween.prototype.init.prototype = Tween.prototype;

    	Tween.propHooks = {
    		_default: {
    			get: function( tween ) {
    				var result;

    				// Use a property on the element directly when it is not a DOM element,
    				// or when there is no matching style property that exists.
    				if ( tween.elem.nodeType !== 1 ||
    					tween.elem[ tween.prop ] != null && tween.elem.style[ tween.prop ] == null ) {
    					return tween.elem[ tween.prop ];
    				}

    				// Passing an empty string as a 3rd parameter to .css will automatically
    				// attempt a parseFloat and fallback to a string if the parse fails.
    				// Simple values such as "10px" are parsed to Float;
    				// complex values such as "rotate(1rad)" are returned as-is.
    				result = jQuery.css( tween.elem, tween.prop, "" );

    				// Empty strings, null, undefined and "auto" are converted to 0.
    				return !result || result === "auto" ? 0 : result;
    			},
    			set: function( tween ) {

    				// Use step hook for back compat.
    				// Use cssHook if its there.
    				// Use .style if available and use plain properties where available.
    				if ( jQuery.fx.step[ tween.prop ] ) {
    					jQuery.fx.step[ tween.prop ]( tween );
    				} else if ( tween.elem.nodeType === 1 && (
    					jQuery.cssHooks[ tween.prop ] ||
    						tween.elem.style[ finalPropName( tween.prop ) ] != null ) ) {
    					jQuery.style( tween.elem, tween.prop, tween.now + tween.unit );
    				} else {
    					tween.elem[ tween.prop ] = tween.now;
    				}
    			}
    		}
    	};

    	// Support: IE <=9 only
    	// Panic based approach to setting things on disconnected nodes
    	Tween.propHooks.scrollTop = Tween.propHooks.scrollLeft = {
    		set: function( tween ) {
    			if ( tween.elem.nodeType && tween.elem.parentNode ) {
    				tween.elem[ tween.prop ] = tween.now;
    			}
    		}
    	};

    	jQuery.easing = {
    		linear: function( p ) {
    			return p;
    		},
    		swing: function( p ) {
    			return 0.5 - Math.cos( p * Math.PI ) / 2;
    		},
    		_default: "swing"
    	};

    	jQuery.fx = Tween.prototype.init;

    	// Back compat <1.8 extension point
    	jQuery.fx.step = {};




    	var
    		fxNow, inProgress,
    		rfxtypes = /^(?:toggle|show|hide)$/,
    		rrun = /queueHooks$/;

    	function schedule() {
    		if ( inProgress ) {
    			if ( document.hidden === false && window.requestAnimationFrame ) {
    				window.requestAnimationFrame( schedule );
    			} else {
    				window.setTimeout( schedule, jQuery.fx.interval );
    			}

    			jQuery.fx.tick();
    		}
    	}

    	// Animations created synchronously will run synchronously
    	function createFxNow() {
    		window.setTimeout( function() {
    			fxNow = undefined;
    		} );
    		return ( fxNow = Date.now() );
    	}

    	// Generate parameters to create a standard animation
    	function genFx( type, includeWidth ) {
    		var which,
    			i = 0,
    			attrs = { height: type };

    		// If we include width, step value is 1 to do all cssExpand values,
    		// otherwise step value is 2 to skip over Left and Right
    		includeWidth = includeWidth ? 1 : 0;
    		for ( ; i < 4; i += 2 - includeWidth ) {
    			which = cssExpand[ i ];
    			attrs[ "margin" + which ] = attrs[ "padding" + which ] = type;
    		}

    		if ( includeWidth ) {
    			attrs.opacity = attrs.width = type;
    		}

    		return attrs;
    	}

    	function createTween( value, prop, animation ) {
    		var tween,
    			collection = ( Animation.tweeners[ prop ] || [] ).concat( Animation.tweeners[ "*" ] ),
    			index = 0,
    			length = collection.length;
    		for ( ; index < length; index++ ) {
    			if ( ( tween = collection[ index ].call( animation, prop, value ) ) ) {

    				// We're done with this property
    				return tween;
    			}
    		}
    	}

    	function defaultPrefilter( elem, props, opts ) {
    		var prop, value, toggle, hooks, oldfire, propTween, restoreDisplay, display,
    			isBox = "width" in props || "height" in props,
    			anim = this,
    			orig = {},
    			style = elem.style,
    			hidden = elem.nodeType && isHiddenWithinTree( elem ),
    			dataShow = dataPriv.get( elem, "fxshow" );

    		// Queue-skipping animations hijack the fx hooks
    		if ( !opts.queue ) {
    			hooks = jQuery._queueHooks( elem, "fx" );
    			if ( hooks.unqueued == null ) {
    				hooks.unqueued = 0;
    				oldfire = hooks.empty.fire;
    				hooks.empty.fire = function() {
    					if ( !hooks.unqueued ) {
    						oldfire();
    					}
    				};
    			}
    			hooks.unqueued++;

    			anim.always( function() {

    				// Ensure the complete handler is called before this completes
    				anim.always( function() {
    					hooks.unqueued--;
    					if ( !jQuery.queue( elem, "fx" ).length ) {
    						hooks.empty.fire();
    					}
    				} );
    			} );
    		}

    		// Detect show/hide animations
    		for ( prop in props ) {
    			value = props[ prop ];
    			if ( rfxtypes.test( value ) ) {
    				delete props[ prop ];
    				toggle = toggle || value === "toggle";
    				if ( value === ( hidden ? "hide" : "show" ) ) {

    					// Pretend to be hidden if this is a "show" and
    					// there is still data from a stopped show/hide
    					if ( value === "show" && dataShow && dataShow[ prop ] !== undefined ) {
    						hidden = true;

    					// Ignore all other no-op show/hide data
    					} else {
    						continue;
    					}
    				}
    				orig[ prop ] = dataShow && dataShow[ prop ] || jQuery.style( elem, prop );
    			}
    		}

    		// Bail out if this is a no-op like .hide().hide()
    		propTween = !jQuery.isEmptyObject( props );
    		if ( !propTween && jQuery.isEmptyObject( orig ) ) {
    			return;
    		}

    		// Restrict "overflow" and "display" styles during box animations
    		if ( isBox && elem.nodeType === 1 ) {

    			// Support: IE <=9 - 11, Edge 12 - 15
    			// Record all 3 overflow attributes because IE does not infer the shorthand
    			// from identically-valued overflowX and overflowY and Edge just mirrors
    			// the overflowX value there.
    			opts.overflow = [ style.overflow, style.overflowX, style.overflowY ];

    			// Identify a display type, preferring old show/hide data over the CSS cascade
    			restoreDisplay = dataShow && dataShow.display;
    			if ( restoreDisplay == null ) {
    				restoreDisplay = dataPriv.get( elem, "display" );
    			}
    			display = jQuery.css( elem, "display" );
    			if ( display === "none" ) {
    				if ( restoreDisplay ) {
    					display = restoreDisplay;
    				} else {

    					// Get nonempty value(s) by temporarily forcing visibility
    					showHide( [ elem ], true );
    					restoreDisplay = elem.style.display || restoreDisplay;
    					display = jQuery.css( elem, "display" );
    					showHide( [ elem ] );
    				}
    			}

    			// Animate inline elements as inline-block
    			if ( display === "inline" || display === "inline-block" && restoreDisplay != null ) {
    				if ( jQuery.css( elem, "float" ) === "none" ) {

    					// Restore the original display value at the end of pure show/hide animations
    					if ( !propTween ) {
    						anim.done( function() {
    							style.display = restoreDisplay;
    						} );
    						if ( restoreDisplay == null ) {
    							display = style.display;
    							restoreDisplay = display === "none" ? "" : display;
    						}
    					}
    					style.display = "inline-block";
    				}
    			}
    		}

    		if ( opts.overflow ) {
    			style.overflow = "hidden";
    			anim.always( function() {
    				style.overflow = opts.overflow[ 0 ];
    				style.overflowX = opts.overflow[ 1 ];
    				style.overflowY = opts.overflow[ 2 ];
    			} );
    		}

    		// Implement show/hide animations
    		propTween = false;
    		for ( prop in orig ) {

    			// General show/hide setup for this element animation
    			if ( !propTween ) {
    				if ( dataShow ) {
    					if ( "hidden" in dataShow ) {
    						hidden = dataShow.hidden;
    					}
    				} else {
    					dataShow = dataPriv.access( elem, "fxshow", { display: restoreDisplay } );
    				}

    				// Store hidden/visible for toggle so `.stop().toggle()` "reverses"
    				if ( toggle ) {
    					dataShow.hidden = !hidden;
    				}

    				// Show elements before animating them
    				if ( hidden ) {
    					showHide( [ elem ], true );
    				}

    				/* eslint-disable no-loop-func */

    				anim.done( function() {

    					/* eslint-enable no-loop-func */

    					// The final step of a "hide" animation is actually hiding the element
    					if ( !hidden ) {
    						showHide( [ elem ] );
    					}
    					dataPriv.remove( elem, "fxshow" );
    					for ( prop in orig ) {
    						jQuery.style( elem, prop, orig[ prop ] );
    					}
    				} );
    			}

    			// Per-property setup
    			propTween = createTween( hidden ? dataShow[ prop ] : 0, prop, anim );
    			if ( !( prop in dataShow ) ) {
    				dataShow[ prop ] = propTween.start;
    				if ( hidden ) {
    					propTween.end = propTween.start;
    					propTween.start = 0;
    				}
    			}
    		}
    	}

    	function propFilter( props, specialEasing ) {
    		var index, name, easing, value, hooks;

    		// camelCase, specialEasing and expand cssHook pass
    		for ( index in props ) {
    			name = camelCase( index );
    			easing = specialEasing[ name ];
    			value = props[ index ];
    			if ( Array.isArray( value ) ) {
    				easing = value[ 1 ];
    				value = props[ index ] = value[ 0 ];
    			}

    			if ( index !== name ) {
    				props[ name ] = value;
    				delete props[ index ];
    			}

    			hooks = jQuery.cssHooks[ name ];
    			if ( hooks && "expand" in hooks ) {
    				value = hooks.expand( value );
    				delete props[ name ];

    				// Not quite $.extend, this won't overwrite existing keys.
    				// Reusing 'index' because we have the correct "name"
    				for ( index in value ) {
    					if ( !( index in props ) ) {
    						props[ index ] = value[ index ];
    						specialEasing[ index ] = easing;
    					}
    				}
    			} else {
    				specialEasing[ name ] = easing;
    			}
    		}
    	}

    	function Animation( elem, properties, options ) {
    		var result,
    			stopped,
    			index = 0,
    			length = Animation.prefilters.length,
    			deferred = jQuery.Deferred().always( function() {

    				// Don't match elem in the :animated selector
    				delete tick.elem;
    			} ),
    			tick = function() {
    				if ( stopped ) {
    					return false;
    				}
    				var currentTime = fxNow || createFxNow(),
    					remaining = Math.max( 0, animation.startTime + animation.duration - currentTime ),

    					// Support: Android 2.3 only
    					// Archaic crash bug won't allow us to use `1 - ( 0.5 || 0 )` (trac-12497)
    					temp = remaining / animation.duration || 0,
    					percent = 1 - temp,
    					index = 0,
    					length = animation.tweens.length;

    				for ( ; index < length; index++ ) {
    					animation.tweens[ index ].run( percent );
    				}

    				deferred.notifyWith( elem, [ animation, percent, remaining ] );

    				// If there's more to do, yield
    				if ( percent < 1 && length ) {
    					return remaining;
    				}

    				// If this was an empty animation, synthesize a final progress notification
    				if ( !length ) {
    					deferred.notifyWith( elem, [ animation, 1, 0 ] );
    				}

    				// Resolve the animation and report its conclusion
    				deferred.resolveWith( elem, [ animation ] );
    				return false;
    			},
    			animation = deferred.promise( {
    				elem: elem,
    				props: jQuery.extend( {}, properties ),
    				opts: jQuery.extend( true, {
    					specialEasing: {},
    					easing: jQuery.easing._default
    				}, options ),
    				originalProperties: properties,
    				originalOptions: options,
    				startTime: fxNow || createFxNow(),
    				duration: options.duration,
    				tweens: [],
    				createTween: function( prop, end ) {
    					var tween = jQuery.Tween( elem, animation.opts, prop, end,
    						animation.opts.specialEasing[ prop ] || animation.opts.easing );
    					animation.tweens.push( tween );
    					return tween;
    				},
    				stop: function( gotoEnd ) {
    					var index = 0,

    						// If we are going to the end, we want to run all the tweens
    						// otherwise we skip this part
    						length = gotoEnd ? animation.tweens.length : 0;
    					if ( stopped ) {
    						return this;
    					}
    					stopped = true;
    					for ( ; index < length; index++ ) {
    						animation.tweens[ index ].run( 1 );
    					}

    					// Resolve when we played the last frame; otherwise, reject
    					if ( gotoEnd ) {
    						deferred.notifyWith( elem, [ animation, 1, 0 ] );
    						deferred.resolveWith( elem, [ animation, gotoEnd ] );
    					} else {
    						deferred.rejectWith( elem, [ animation, gotoEnd ] );
    					}
    					return this;
    				}
    			} ),
    			props = animation.props;

    		propFilter( props, animation.opts.specialEasing );

    		for ( ; index < length; index++ ) {
    			result = Animation.prefilters[ index ].call( animation, elem, props, animation.opts );
    			if ( result ) {
    				if ( isFunction( result.stop ) ) {
    					jQuery._queueHooks( animation.elem, animation.opts.queue ).stop =
    						result.stop.bind( result );
    				}
    				return result;
    			}
    		}

    		jQuery.map( props, createTween, animation );

    		if ( isFunction( animation.opts.start ) ) {
    			animation.opts.start.call( elem, animation );
    		}

    		// Attach callbacks from options
    		animation
    			.progress( animation.opts.progress )
    			.done( animation.opts.done, animation.opts.complete )
    			.fail( animation.opts.fail )
    			.always( animation.opts.always );

    		jQuery.fx.timer(
    			jQuery.extend( tick, {
    				elem: elem,
    				anim: animation,
    				queue: animation.opts.queue
    			} )
    		);

    		return animation;
    	}

    	jQuery.Animation = jQuery.extend( Animation, {

    		tweeners: {
    			"*": [ function( prop, value ) {
    				var tween = this.createTween( prop, value );
    				adjustCSS( tween.elem, prop, rcssNum.exec( value ), tween );
    				return tween;
    			} ]
    		},

    		tweener: function( props, callback ) {
    			if ( isFunction( props ) ) {
    				callback = props;
    				props = [ "*" ];
    			} else {
    				props = props.match( rnothtmlwhite );
    			}

    			var prop,
    				index = 0,
    				length = props.length;

    			for ( ; index < length; index++ ) {
    				prop = props[ index ];
    				Animation.tweeners[ prop ] = Animation.tweeners[ prop ] || [];
    				Animation.tweeners[ prop ].unshift( callback );
    			}
    		},

    		prefilters: [ defaultPrefilter ],

    		prefilter: function( callback, prepend ) {
    			if ( prepend ) {
    				Animation.prefilters.unshift( callback );
    			} else {
    				Animation.prefilters.push( callback );
    			}
    		}
    	} );

    	jQuery.speed = function( speed, easing, fn ) {
    		var opt = speed && typeof speed === "object" ? jQuery.extend( {}, speed ) : {
    			complete: fn || !fn && easing ||
    				isFunction( speed ) && speed,
    			duration: speed,
    			easing: fn && easing || easing && !isFunction( easing ) && easing
    		};

    		// Go to the end state if fx are off
    		if ( jQuery.fx.off ) {
    			opt.duration = 0;

    		} else {
    			if ( typeof opt.duration !== "number" ) {
    				if ( opt.duration in jQuery.fx.speeds ) {
    					opt.duration = jQuery.fx.speeds[ opt.duration ];

    				} else {
    					opt.duration = jQuery.fx.speeds._default;
    				}
    			}
    		}

    		// Normalize opt.queue - true/undefined/null -> "fx"
    		if ( opt.queue == null || opt.queue === true ) {
    			opt.queue = "fx";
    		}

    		// Queueing
    		opt.old = opt.complete;

    		opt.complete = function() {
    			if ( isFunction( opt.old ) ) {
    				opt.old.call( this );
    			}

    			if ( opt.queue ) {
    				jQuery.dequeue( this, opt.queue );
    			}
    		};

    		return opt;
    	};

    	jQuery.fn.extend( {
    		fadeTo: function( speed, to, easing, callback ) {

    			// Show any hidden elements after setting opacity to 0
    			return this.filter( isHiddenWithinTree ).css( "opacity", 0 ).show()

    				// Animate to the value specified
    				.end().animate( { opacity: to }, speed, easing, callback );
    		},
    		animate: function( prop, speed, easing, callback ) {
    			var empty = jQuery.isEmptyObject( prop ),
    				optall = jQuery.speed( speed, easing, callback ),
    				doAnimation = function() {

    					// Operate on a copy of prop so per-property easing won't be lost
    					var anim = Animation( this, jQuery.extend( {}, prop ), optall );

    					// Empty animations, or finishing resolves immediately
    					if ( empty || dataPriv.get( this, "finish" ) ) {
    						anim.stop( true );
    					}
    				};

    			doAnimation.finish = doAnimation;

    			return empty || optall.queue === false ?
    				this.each( doAnimation ) :
    				this.queue( optall.queue, doAnimation );
    		},
    		stop: function( type, clearQueue, gotoEnd ) {
    			var stopQueue = function( hooks ) {
    				var stop = hooks.stop;
    				delete hooks.stop;
    				stop( gotoEnd );
    			};

    			if ( typeof type !== "string" ) {
    				gotoEnd = clearQueue;
    				clearQueue = type;
    				type = undefined;
    			}
    			if ( clearQueue ) {
    				this.queue( type || "fx", [] );
    			}

    			return this.each( function() {
    				var dequeue = true,
    					index = type != null && type + "queueHooks",
    					timers = jQuery.timers,
    					data = dataPriv.get( this );

    				if ( index ) {
    					if ( data[ index ] && data[ index ].stop ) {
    						stopQueue( data[ index ] );
    					}
    				} else {
    					for ( index in data ) {
    						if ( data[ index ] && data[ index ].stop && rrun.test( index ) ) {
    							stopQueue( data[ index ] );
    						}
    					}
    				}

    				for ( index = timers.length; index--; ) {
    					if ( timers[ index ].elem === this &&
    						( type == null || timers[ index ].queue === type ) ) {

    						timers[ index ].anim.stop( gotoEnd );
    						dequeue = false;
    						timers.splice( index, 1 );
    					}
    				}

    				// Start the next in the queue if the last step wasn't forced.
    				// Timers currently will call their complete callbacks, which
    				// will dequeue but only if they were gotoEnd.
    				if ( dequeue || !gotoEnd ) {
    					jQuery.dequeue( this, type );
    				}
    			} );
    		},
    		finish: function( type ) {
    			if ( type !== false ) {
    				type = type || "fx";
    			}
    			return this.each( function() {
    				var index,
    					data = dataPriv.get( this ),
    					queue = data[ type + "queue" ],
    					hooks = data[ type + "queueHooks" ],
    					timers = jQuery.timers,
    					length = queue ? queue.length : 0;

    				// Enable finishing flag on private data
    				data.finish = true;

    				// Empty the queue first
    				jQuery.queue( this, type, [] );

    				if ( hooks && hooks.stop ) {
    					hooks.stop.call( this, true );
    				}

    				// Look for any active animations, and finish them
    				for ( index = timers.length; index--; ) {
    					if ( timers[ index ].elem === this && timers[ index ].queue === type ) {
    						timers[ index ].anim.stop( true );
    						timers.splice( index, 1 );
    					}
    				}

    				// Look for any animations in the old queue and finish them
    				for ( index = 0; index < length; index++ ) {
    					if ( queue[ index ] && queue[ index ].finish ) {
    						queue[ index ].finish.call( this );
    					}
    				}

    				// Turn off finishing flag
    				delete data.finish;
    			} );
    		}
    	} );

    	jQuery.each( [ "toggle", "show", "hide" ], function( _i, name ) {
    		var cssFn = jQuery.fn[ name ];
    		jQuery.fn[ name ] = function( speed, easing, callback ) {
    			return speed == null || typeof speed === "boolean" ?
    				cssFn.apply( this, arguments ) :
    				this.animate( genFx( name, true ), speed, easing, callback );
    		};
    	} );

    	// Generate shortcuts for custom animations
    	jQuery.each( {
    		slideDown: genFx( "show" ),
    		slideUp: genFx( "hide" ),
    		slideToggle: genFx( "toggle" ),
    		fadeIn: { opacity: "show" },
    		fadeOut: { opacity: "hide" },
    		fadeToggle: { opacity: "toggle" }
    	}, function( name, props ) {
    		jQuery.fn[ name ] = function( speed, easing, callback ) {
    			return this.animate( props, speed, easing, callback );
    		};
    	} );

    	jQuery.timers = [];
    	jQuery.fx.tick = function() {
    		var timer,
    			i = 0,
    			timers = jQuery.timers;

    		fxNow = Date.now();

    		for ( ; i < timers.length; i++ ) {
    			timer = timers[ i ];

    			// Run the timer and safely remove it when done (allowing for external removal)
    			if ( !timer() && timers[ i ] === timer ) {
    				timers.splice( i--, 1 );
    			}
    		}

    		if ( !timers.length ) {
    			jQuery.fx.stop();
    		}
    		fxNow = undefined;
    	};

    	jQuery.fx.timer = function( timer ) {
    		jQuery.timers.push( timer );
    		jQuery.fx.start();
    	};

    	jQuery.fx.interval = 13;
    	jQuery.fx.start = function() {
    		if ( inProgress ) {
    			return;
    		}

    		inProgress = true;
    		schedule();
    	};

    	jQuery.fx.stop = function() {
    		inProgress = null;
    	};

    	jQuery.fx.speeds = {
    		slow: 600,
    		fast: 200,

    		// Default speed
    		_default: 400
    	};


    	// Based off of the plugin by Clint Helfers, with permission.
    	jQuery.fn.delay = function( time, type ) {
    		time = jQuery.fx ? jQuery.fx.speeds[ time ] || time : time;
    		type = type || "fx";

    		return this.queue( type, function( next, hooks ) {
    			var timeout = window.setTimeout( next, time );
    			hooks.stop = function() {
    				window.clearTimeout( timeout );
    			};
    		} );
    	};


    	( function() {
    		var input = document.createElement( "input" ),
    			select = document.createElement( "select" ),
    			opt = select.appendChild( document.createElement( "option" ) );

    		input.type = "checkbox";

    		// Support: Android <=4.3 only
    		// Default value for a checkbox should be "on"
    		support.checkOn = input.value !== "";

    		// Support: IE <=11 only
    		// Must access selectedIndex to make default options select
    		support.optSelected = opt.selected;

    		// Support: IE <=11 only
    		// An input loses its value after becoming a radio
    		input = document.createElement( "input" );
    		input.value = "t";
    		input.type = "radio";
    		support.radioValue = input.value === "t";
    	} )();


    	var boolHook,
    		attrHandle = jQuery.expr.attrHandle;

    	jQuery.fn.extend( {
    		attr: function( name, value ) {
    			return access( this, jQuery.attr, name, value, arguments.length > 1 );
    		},

    		removeAttr: function( name ) {
    			return this.each( function() {
    				jQuery.removeAttr( this, name );
    			} );
    		}
    	} );

    	jQuery.extend( {
    		attr: function( elem, name, value ) {
    			var ret, hooks,
    				nType = elem.nodeType;

    			// Don't get/set attributes on text, comment and attribute nodes
    			if ( nType === 3 || nType === 8 || nType === 2 ) {
    				return;
    			}

    			// Fallback to prop when attributes are not supported
    			if ( typeof elem.getAttribute === "undefined" ) {
    				return jQuery.prop( elem, name, value );
    			}

    			// Attribute hooks are determined by the lowercase version
    			// Grab necessary hook if one is defined
    			if ( nType !== 1 || !jQuery.isXMLDoc( elem ) ) {
    				hooks = jQuery.attrHooks[ name.toLowerCase() ] ||
    					( jQuery.expr.match.bool.test( name ) ? boolHook : undefined );
    			}

    			if ( value !== undefined ) {
    				if ( value === null ) {
    					jQuery.removeAttr( elem, name );
    					return;
    				}

    				if ( hooks && "set" in hooks &&
    					( ret = hooks.set( elem, value, name ) ) !== undefined ) {
    					return ret;
    				}

    				elem.setAttribute( name, value + "" );
    				return value;
    			}

    			if ( hooks && "get" in hooks && ( ret = hooks.get( elem, name ) ) !== null ) {
    				return ret;
    			}

    			ret = jQuery.find.attr( elem, name );

    			// Non-existent attributes return null, we normalize to undefined
    			return ret == null ? undefined : ret;
    		},

    		attrHooks: {
    			type: {
    				set: function( elem, value ) {
    					if ( !support.radioValue && value === "radio" &&
    						nodeName( elem, "input" ) ) {
    						var val = elem.value;
    						elem.setAttribute( "type", value );
    						if ( val ) {
    							elem.value = val;
    						}
    						return value;
    					}
    				}
    			}
    		},

    		removeAttr: function( elem, value ) {
    			var name,
    				i = 0,

    				// Attribute names can contain non-HTML whitespace characters
    				// https://html.spec.whatwg.org/multipage/syntax.html#attributes-2
    				attrNames = value && value.match( rnothtmlwhite );

    			if ( attrNames && elem.nodeType === 1 ) {
    				while ( ( name = attrNames[ i++ ] ) ) {
    					elem.removeAttribute( name );
    				}
    			}
    		}
    	} );

    	// Hooks for boolean attributes
    	boolHook = {
    		set: function( elem, value, name ) {
    			if ( value === false ) {

    				// Remove boolean attributes when set to false
    				jQuery.removeAttr( elem, name );
    			} else {
    				elem.setAttribute( name, name );
    			}
    			return name;
    		}
    	};

    	jQuery.each( jQuery.expr.match.bool.source.match( /\w+/g ), function( _i, name ) {
    		var getter = attrHandle[ name ] || jQuery.find.attr;

    		attrHandle[ name ] = function( elem, name, isXML ) {
    			var ret, handle,
    				lowercaseName = name.toLowerCase();

    			if ( !isXML ) {

    				// Avoid an infinite loop by temporarily removing this function from the getter
    				handle = attrHandle[ lowercaseName ];
    				attrHandle[ lowercaseName ] = ret;
    				ret = getter( elem, name, isXML ) != null ?
    					lowercaseName :
    					null;
    				attrHandle[ lowercaseName ] = handle;
    			}
    			return ret;
    		};
    	} );




    	var rfocusable = /^(?:input|select|textarea|button)$/i,
    		rclickable = /^(?:a|area)$/i;

    	jQuery.fn.extend( {
    		prop: function( name, value ) {
    			return access( this, jQuery.prop, name, value, arguments.length > 1 );
    		},

    		removeProp: function( name ) {
    			return this.each( function() {
    				delete this[ jQuery.propFix[ name ] || name ];
    			} );
    		}
    	} );

    	jQuery.extend( {
    		prop: function( elem, name, value ) {
    			var ret, hooks,
    				nType = elem.nodeType;

    			// Don't get/set properties on text, comment and attribute nodes
    			if ( nType === 3 || nType === 8 || nType === 2 ) {
    				return;
    			}

    			if ( nType !== 1 || !jQuery.isXMLDoc( elem ) ) {

    				// Fix name and attach hooks
    				name = jQuery.propFix[ name ] || name;
    				hooks = jQuery.propHooks[ name ];
    			}

    			if ( value !== undefined ) {
    				if ( hooks && "set" in hooks &&
    					( ret = hooks.set( elem, value, name ) ) !== undefined ) {
    					return ret;
    				}

    				return ( elem[ name ] = value );
    			}

    			if ( hooks && "get" in hooks && ( ret = hooks.get( elem, name ) ) !== null ) {
    				return ret;
    			}

    			return elem[ name ];
    		},

    		propHooks: {
    			tabIndex: {
    				get: function( elem ) {

    					// Support: IE <=9 - 11 only
    					// elem.tabIndex doesn't always return the
    					// correct value when it hasn't been explicitly set
    					// Use proper attribute retrieval (trac-12072)
    					var tabindex = jQuery.find.attr( elem, "tabindex" );

    					if ( tabindex ) {
    						return parseInt( tabindex, 10 );
    					}

    					if (
    						rfocusable.test( elem.nodeName ) ||
    						rclickable.test( elem.nodeName ) &&
    						elem.href
    					) {
    						return 0;
    					}

    					return -1;
    				}
    			}
    		},

    		propFix: {
    			"for": "htmlFor",
    			"class": "className"
    		}
    	} );

    	// Support: IE <=11 only
    	// Accessing the selectedIndex property
    	// forces the browser to respect setting selected
    	// on the option
    	// The getter ensures a default option is selected
    	// when in an optgroup
    	// eslint rule "no-unused-expressions" is disabled for this code
    	// since it considers such accessions noop
    	if ( !support.optSelected ) {
    		jQuery.propHooks.selected = {
    			get: function( elem ) {

    				/* eslint no-unused-expressions: "off" */

    				var parent = elem.parentNode;
    				if ( parent && parent.parentNode ) {
    					parent.parentNode.selectedIndex;
    				}
    				return null;
    			},
    			set: function( elem ) {

    				/* eslint no-unused-expressions: "off" */

    				var parent = elem.parentNode;
    				if ( parent ) {
    					parent.selectedIndex;

    					if ( parent.parentNode ) {
    						parent.parentNode.selectedIndex;
    					}
    				}
    			}
    		};
    	}

    	jQuery.each( [
    		"tabIndex",
    		"readOnly",
    		"maxLength",
    		"cellSpacing",
    		"cellPadding",
    		"rowSpan",
    		"colSpan",
    		"useMap",
    		"frameBorder",
    		"contentEditable"
    	], function() {
    		jQuery.propFix[ this.toLowerCase() ] = this;
    	} );




    		// Strip and collapse whitespace according to HTML spec
    		// https://infra.spec.whatwg.org/#strip-and-collapse-ascii-whitespace
    		function stripAndCollapse( value ) {
    			var tokens = value.match( rnothtmlwhite ) || [];
    			return tokens.join( " " );
    		}


    	function getClass( elem ) {
    		return elem.getAttribute && elem.getAttribute( "class" ) || "";
    	}

    	function classesToArray( value ) {
    		if ( Array.isArray( value ) ) {
    			return value;
    		}
    		if ( typeof value === "string" ) {
    			return value.match( rnothtmlwhite ) || [];
    		}
    		return [];
    	}

    	jQuery.fn.extend( {
    		addClass: function( value ) {
    			var classNames, cur, curValue, className, i, finalValue;

    			if ( isFunction( value ) ) {
    				return this.each( function( j ) {
    					jQuery( this ).addClass( value.call( this, j, getClass( this ) ) );
    				} );
    			}

    			classNames = classesToArray( value );

    			if ( classNames.length ) {
    				return this.each( function() {
    					curValue = getClass( this );
    					cur = this.nodeType === 1 && ( " " + stripAndCollapse( curValue ) + " " );

    					if ( cur ) {
    						for ( i = 0; i < classNames.length; i++ ) {
    							className = classNames[ i ];
    							if ( cur.indexOf( " " + className + " " ) < 0 ) {
    								cur += className + " ";
    							}
    						}

    						// Only assign if different to avoid unneeded rendering.
    						finalValue = stripAndCollapse( cur );
    						if ( curValue !== finalValue ) {
    							this.setAttribute( "class", finalValue );
    						}
    					}
    				} );
    			}

    			return this;
    		},

    		removeClass: function( value ) {
    			var classNames, cur, curValue, className, i, finalValue;

    			if ( isFunction( value ) ) {
    				return this.each( function( j ) {
    					jQuery( this ).removeClass( value.call( this, j, getClass( this ) ) );
    				} );
    			}

    			if ( !arguments.length ) {
    				return this.attr( "class", "" );
    			}

    			classNames = classesToArray( value );

    			if ( classNames.length ) {
    				return this.each( function() {
    					curValue = getClass( this );

    					// This expression is here for better compressibility (see addClass)
    					cur = this.nodeType === 1 && ( " " + stripAndCollapse( curValue ) + " " );

    					if ( cur ) {
    						for ( i = 0; i < classNames.length; i++ ) {
    							className = classNames[ i ];

    							// Remove *all* instances
    							while ( cur.indexOf( " " + className + " " ) > -1 ) {
    								cur = cur.replace( " " + className + " ", " " );
    							}
    						}

    						// Only assign if different to avoid unneeded rendering.
    						finalValue = stripAndCollapse( cur );
    						if ( curValue !== finalValue ) {
    							this.setAttribute( "class", finalValue );
    						}
    					}
    				} );
    			}

    			return this;
    		},

    		toggleClass: function( value, stateVal ) {
    			var classNames, className, i, self,
    				type = typeof value,
    				isValidValue = type === "string" || Array.isArray( value );

    			if ( isFunction( value ) ) {
    				return this.each( function( i ) {
    					jQuery( this ).toggleClass(
    						value.call( this, i, getClass( this ), stateVal ),
    						stateVal
    					);
    				} );
    			}

    			if ( typeof stateVal === "boolean" && isValidValue ) {
    				return stateVal ? this.addClass( value ) : this.removeClass( value );
    			}

    			classNames = classesToArray( value );

    			return this.each( function() {
    				if ( isValidValue ) {

    					// Toggle individual class names
    					self = jQuery( this );

    					for ( i = 0; i < classNames.length; i++ ) {
    						className = classNames[ i ];

    						// Check each className given, space separated list
    						if ( self.hasClass( className ) ) {
    							self.removeClass( className );
    						} else {
    							self.addClass( className );
    						}
    					}

    				// Toggle whole class name
    				} else if ( value === undefined || type === "boolean" ) {
    					className = getClass( this );
    					if ( className ) {

    						// Store className if set
    						dataPriv.set( this, "__className__", className );
    					}

    					// If the element has a class name or if we're passed `false`,
    					// then remove the whole classname (if there was one, the above saved it).
    					// Otherwise bring back whatever was previously saved (if anything),
    					// falling back to the empty string if nothing was stored.
    					if ( this.setAttribute ) {
    						this.setAttribute( "class",
    							className || value === false ?
    								"" :
    								dataPriv.get( this, "__className__" ) || ""
    						);
    					}
    				}
    			} );
    		},

    		hasClass: function( selector ) {
    			var className, elem,
    				i = 0;

    			className = " " + selector + " ";
    			while ( ( elem = this[ i++ ] ) ) {
    				if ( elem.nodeType === 1 &&
    					( " " + stripAndCollapse( getClass( elem ) ) + " " ).indexOf( className ) > -1 ) {
    					return true;
    				}
    			}

    			return false;
    		}
    	} );




    	var rreturn = /\r/g;

    	jQuery.fn.extend( {
    		val: function( value ) {
    			var hooks, ret, valueIsFunction,
    				elem = this[ 0 ];

    			if ( !arguments.length ) {
    				if ( elem ) {
    					hooks = jQuery.valHooks[ elem.type ] ||
    						jQuery.valHooks[ elem.nodeName.toLowerCase() ];

    					if ( hooks &&
    						"get" in hooks &&
    						( ret = hooks.get( elem, "value" ) ) !== undefined
    					) {
    						return ret;
    					}

    					ret = elem.value;

    					// Handle most common string cases
    					if ( typeof ret === "string" ) {
    						return ret.replace( rreturn, "" );
    					}

    					// Handle cases where value is null/undef or number
    					return ret == null ? "" : ret;
    				}

    				return;
    			}

    			valueIsFunction = isFunction( value );

    			return this.each( function( i ) {
    				var val;

    				if ( this.nodeType !== 1 ) {
    					return;
    				}

    				if ( valueIsFunction ) {
    					val = value.call( this, i, jQuery( this ).val() );
    				} else {
    					val = value;
    				}

    				// Treat null/undefined as ""; convert numbers to string
    				if ( val == null ) {
    					val = "";

    				} else if ( typeof val === "number" ) {
    					val += "";

    				} else if ( Array.isArray( val ) ) {
    					val = jQuery.map( val, function( value ) {
    						return value == null ? "" : value + "";
    					} );
    				}

    				hooks = jQuery.valHooks[ this.type ] || jQuery.valHooks[ this.nodeName.toLowerCase() ];

    				// If set returns undefined, fall back to normal setting
    				if ( !hooks || !( "set" in hooks ) || hooks.set( this, val, "value" ) === undefined ) {
    					this.value = val;
    				}
    			} );
    		}
    	} );

    	jQuery.extend( {
    		valHooks: {
    			option: {
    				get: function( elem ) {

    					var val = jQuery.find.attr( elem, "value" );
    					return val != null ?
    						val :

    						// Support: IE <=10 - 11 only
    						// option.text throws exceptions (trac-14686, trac-14858)
    						// Strip and collapse whitespace
    						// https://html.spec.whatwg.org/#strip-and-collapse-whitespace
    						stripAndCollapse( jQuery.text( elem ) );
    				}
    			},
    			select: {
    				get: function( elem ) {
    					var value, option, i,
    						options = elem.options,
    						index = elem.selectedIndex,
    						one = elem.type === "select-one",
    						values = one ? null : [],
    						max = one ? index + 1 : options.length;

    					if ( index < 0 ) {
    						i = max;

    					} else {
    						i = one ? index : 0;
    					}

    					// Loop through all the selected options
    					for ( ; i < max; i++ ) {
    						option = options[ i ];

    						// Support: IE <=9 only
    						// IE8-9 doesn't update selected after form reset (trac-2551)
    						if ( ( option.selected || i === index ) &&

    								// Don't return options that are disabled or in a disabled optgroup
    								!option.disabled &&
    								( !option.parentNode.disabled ||
    									!nodeName( option.parentNode, "optgroup" ) ) ) {

    							// Get the specific value for the option
    							value = jQuery( option ).val();

    							// We don't need an array for one selects
    							if ( one ) {
    								return value;
    							}

    							// Multi-Selects return an array
    							values.push( value );
    						}
    					}

    					return values;
    				},

    				set: function( elem, value ) {
    					var optionSet, option,
    						options = elem.options,
    						values = jQuery.makeArray( value ),
    						i = options.length;

    					while ( i-- ) {
    						option = options[ i ];

    						/* eslint-disable no-cond-assign */

    						if ( option.selected =
    							jQuery.inArray( jQuery.valHooks.option.get( option ), values ) > -1
    						) {
    							optionSet = true;
    						}

    						/* eslint-enable no-cond-assign */
    					}

    					// Force browsers to behave consistently when non-matching value is set
    					if ( !optionSet ) {
    						elem.selectedIndex = -1;
    					}
    					return values;
    				}
    			}
    		}
    	} );

    	// Radios and checkboxes getter/setter
    	jQuery.each( [ "radio", "checkbox" ], function() {
    		jQuery.valHooks[ this ] = {
    			set: function( elem, value ) {
    				if ( Array.isArray( value ) ) {
    					return ( elem.checked = jQuery.inArray( jQuery( elem ).val(), value ) > -1 );
    				}
    			}
    		};
    		if ( !support.checkOn ) {
    			jQuery.valHooks[ this ].get = function( elem ) {
    				return elem.getAttribute( "value" ) === null ? "on" : elem.value;
    			};
    		}
    	} );




    	// Return jQuery for attributes-only inclusion
    	var location = window.location;

    	var nonce = { guid: Date.now() };

    	var rquery = ( /\?/ );



    	// Cross-browser xml parsing
    	jQuery.parseXML = function( data ) {
    		var xml, parserErrorElem;
    		if ( !data || typeof data !== "string" ) {
    			return null;
    		}

    		// Support: IE 9 - 11 only
    		// IE throws on parseFromString with invalid input.
    		try {
    			xml = ( new window.DOMParser() ).parseFromString( data, "text/xml" );
    		} catch ( e ) {}

    		parserErrorElem = xml && xml.getElementsByTagName( "parsererror" )[ 0 ];
    		if ( !xml || parserErrorElem ) {
    			jQuery.error( "Invalid XML: " + (
    				parserErrorElem ?
    					jQuery.map( parserErrorElem.childNodes, function( el ) {
    						return el.textContent;
    					} ).join( "\n" ) :
    					data
    			) );
    		}
    		return xml;
    	};


    	var rfocusMorph = /^(?:focusinfocus|focusoutblur)$/,
    		stopPropagationCallback = function( e ) {
    			e.stopPropagation();
    		};

    	jQuery.extend( jQuery.event, {

    		trigger: function( event, data, elem, onlyHandlers ) {

    			var i, cur, tmp, bubbleType, ontype, handle, special, lastElement,
    				eventPath = [ elem || document ],
    				type = hasOwn.call( event, "type" ) ? event.type : event,
    				namespaces = hasOwn.call( event, "namespace" ) ? event.namespace.split( "." ) : [];

    			cur = lastElement = tmp = elem = elem || document;

    			// Don't do events on text and comment nodes
    			if ( elem.nodeType === 3 || elem.nodeType === 8 ) {
    				return;
    			}

    			// focus/blur morphs to focusin/out; ensure we're not firing them right now
    			if ( rfocusMorph.test( type + jQuery.event.triggered ) ) {
    				return;
    			}

    			if ( type.indexOf( "." ) > -1 ) {

    				// Namespaced trigger; create a regexp to match event type in handle()
    				namespaces = type.split( "." );
    				type = namespaces.shift();
    				namespaces.sort();
    			}
    			ontype = type.indexOf( ":" ) < 0 && "on" + type;

    			// Caller can pass in a jQuery.Event object, Object, or just an event type string
    			event = event[ jQuery.expando ] ?
    				event :
    				new jQuery.Event( type, typeof event === "object" && event );

    			// Trigger bitmask: & 1 for native handlers; & 2 for jQuery (always true)
    			event.isTrigger = onlyHandlers ? 2 : 3;
    			event.namespace = namespaces.join( "." );
    			event.rnamespace = event.namespace ?
    				new RegExp( "(^|\\.)" + namespaces.join( "\\.(?:.*\\.|)" ) + "(\\.|$)" ) :
    				null;

    			// Clean up the event in case it is being reused
    			event.result = undefined;
    			if ( !event.target ) {
    				event.target = elem;
    			}

    			// Clone any incoming data and prepend the event, creating the handler arg list
    			data = data == null ?
    				[ event ] :
    				jQuery.makeArray( data, [ event ] );

    			// Allow special events to draw outside the lines
    			special = jQuery.event.special[ type ] || {};
    			if ( !onlyHandlers && special.trigger && special.trigger.apply( elem, data ) === false ) {
    				return;
    			}

    			// Determine event propagation path in advance, per W3C events spec (trac-9951)
    			// Bubble up to document, then to window; watch for a global ownerDocument var (trac-9724)
    			if ( !onlyHandlers && !special.noBubble && !isWindow( elem ) ) {

    				bubbleType = special.delegateType || type;
    				if ( !rfocusMorph.test( bubbleType + type ) ) {
    					cur = cur.parentNode;
    				}
    				for ( ; cur; cur = cur.parentNode ) {
    					eventPath.push( cur );
    					tmp = cur;
    				}

    				// Only add window if we got to document (e.g., not plain obj or detached DOM)
    				if ( tmp === ( elem.ownerDocument || document ) ) {
    					eventPath.push( tmp.defaultView || tmp.parentWindow || window );
    				}
    			}

    			// Fire handlers on the event path
    			i = 0;
    			while ( ( cur = eventPath[ i++ ] ) && !event.isPropagationStopped() ) {
    				lastElement = cur;
    				event.type = i > 1 ?
    					bubbleType :
    					special.bindType || type;

    				// jQuery handler
    				handle = ( dataPriv.get( cur, "events" ) || Object.create( null ) )[ event.type ] &&
    					dataPriv.get( cur, "handle" );
    				if ( handle ) {
    					handle.apply( cur, data );
    				}

    				// Native handler
    				handle = ontype && cur[ ontype ];
    				if ( handle && handle.apply && acceptData( cur ) ) {
    					event.result = handle.apply( cur, data );
    					if ( event.result === false ) {
    						event.preventDefault();
    					}
    				}
    			}
    			event.type = type;

    			// If nobody prevented the default action, do it now
    			if ( !onlyHandlers && !event.isDefaultPrevented() ) {

    				if ( ( !special._default ||
    					special._default.apply( eventPath.pop(), data ) === false ) &&
    					acceptData( elem ) ) {

    					// Call a native DOM method on the target with the same name as the event.
    					// Don't do default actions on window, that's where global variables be (trac-6170)
    					if ( ontype && isFunction( elem[ type ] ) && !isWindow( elem ) ) {

    						// Don't re-trigger an onFOO event when we call its FOO() method
    						tmp = elem[ ontype ];

    						if ( tmp ) {
    							elem[ ontype ] = null;
    						}

    						// Prevent re-triggering of the same event, since we already bubbled it above
    						jQuery.event.triggered = type;

    						if ( event.isPropagationStopped() ) {
    							lastElement.addEventListener( type, stopPropagationCallback );
    						}

    						elem[ type ]();

    						if ( event.isPropagationStopped() ) {
    							lastElement.removeEventListener( type, stopPropagationCallback );
    						}

    						jQuery.event.triggered = undefined;

    						if ( tmp ) {
    							elem[ ontype ] = tmp;
    						}
    					}
    				}
    			}

    			return event.result;
    		},

    		// Piggyback on a donor event to simulate a different one
    		// Used only for `focus(in | out)` events
    		simulate: function( type, elem, event ) {
    			var e = jQuery.extend(
    				new jQuery.Event(),
    				event,
    				{
    					type: type,
    					isSimulated: true
    				}
    			);

    			jQuery.event.trigger( e, null, elem );
    		}

    	} );

    	jQuery.fn.extend( {

    		trigger: function( type, data ) {
    			return this.each( function() {
    				jQuery.event.trigger( type, data, this );
    			} );
    		},
    		triggerHandler: function( type, data ) {
    			var elem = this[ 0 ];
    			if ( elem ) {
    				return jQuery.event.trigger( type, data, elem, true );
    			}
    		}
    	} );


    	var
    		rbracket = /\[\]$/,
    		rCRLF = /\r?\n/g,
    		rsubmitterTypes = /^(?:submit|button|image|reset|file)$/i,
    		rsubmittable = /^(?:input|select|textarea|keygen)/i;

    	function buildParams( prefix, obj, traditional, add ) {
    		var name;

    		if ( Array.isArray( obj ) ) {

    			// Serialize array item.
    			jQuery.each( obj, function( i, v ) {
    				if ( traditional || rbracket.test( prefix ) ) {

    					// Treat each array item as a scalar.
    					add( prefix, v );

    				} else {

    					// Item is non-scalar (array or object), encode its numeric index.
    					buildParams(
    						prefix + "[" + ( typeof v === "object" && v != null ? i : "" ) + "]",
    						v,
    						traditional,
    						add
    					);
    				}
    			} );

    		} else if ( !traditional && toType( obj ) === "object" ) {

    			// Serialize object item.
    			for ( name in obj ) {
    				buildParams( prefix + "[" + name + "]", obj[ name ], traditional, add );
    			}

    		} else {

    			// Serialize scalar item.
    			add( prefix, obj );
    		}
    	}

    	// Serialize an array of form elements or a set of
    	// key/values into a query string
    	jQuery.param = function( a, traditional ) {
    		var prefix,
    			s = [],
    			add = function( key, valueOrFunction ) {

    				// If value is a function, invoke it and use its return value
    				var value = isFunction( valueOrFunction ) ?
    					valueOrFunction() :
    					valueOrFunction;

    				s[ s.length ] = encodeURIComponent( key ) + "=" +
    					encodeURIComponent( value == null ? "" : value );
    			};

    		if ( a == null ) {
    			return "";
    		}

    		// If an array was passed in, assume that it is an array of form elements.
    		if ( Array.isArray( a ) || ( a.jquery && !jQuery.isPlainObject( a ) ) ) {

    			// Serialize the form elements
    			jQuery.each( a, function() {
    				add( this.name, this.value );
    			} );

    		} else {

    			// If traditional, encode the "old" way (the way 1.3.2 or older
    			// did it), otherwise encode params recursively.
    			for ( prefix in a ) {
    				buildParams( prefix, a[ prefix ], traditional, add );
    			}
    		}

    		// Return the resulting serialization
    		return s.join( "&" );
    	};

    	jQuery.fn.extend( {
    		serialize: function() {
    			return jQuery.param( this.serializeArray() );
    		},
    		serializeArray: function() {
    			return this.map( function() {

    				// Can add propHook for "elements" to filter or add form elements
    				var elements = jQuery.prop( this, "elements" );
    				return elements ? jQuery.makeArray( elements ) : this;
    			} ).filter( function() {
    				var type = this.type;

    				// Use .is( ":disabled" ) so that fieldset[disabled] works
    				return this.name && !jQuery( this ).is( ":disabled" ) &&
    					rsubmittable.test( this.nodeName ) && !rsubmitterTypes.test( type ) &&
    					( this.checked || !rcheckableType.test( type ) );
    			} ).map( function( _i, elem ) {
    				var val = jQuery( this ).val();

    				if ( val == null ) {
    					return null;
    				}

    				if ( Array.isArray( val ) ) {
    					return jQuery.map( val, function( val ) {
    						return { name: elem.name, value: val.replace( rCRLF, "\r\n" ) };
    					} );
    				}

    				return { name: elem.name, value: val.replace( rCRLF, "\r\n" ) };
    			} ).get();
    		}
    	} );


    	var
    		r20 = /%20/g,
    		rhash = /#.*$/,
    		rantiCache = /([?&])_=[^&]*/,
    		rheaders = /^(.*?):[ \t]*([^\r\n]*)$/mg,

    		// trac-7653, trac-8125, trac-8152: local protocol detection
    		rlocalProtocol = /^(?:about|app|app-storage|.+-extension|file|res|widget):$/,
    		rnoContent = /^(?:GET|HEAD)$/,
    		rprotocol = /^\/\//,

    		/* Prefilters
    		 * 1) They are useful to introduce custom dataTypes (see ajax/jsonp.js for an example)
    		 * 2) These are called:
    		 *    - BEFORE asking for a transport
    		 *    - AFTER param serialization (s.data is a string if s.processData is true)
    		 * 3) key is the dataType
    		 * 4) the catchall symbol "*" can be used
    		 * 5) execution will start with transport dataType and THEN continue down to "*" if needed
    		 */
    		prefilters = {},

    		/* Transports bindings
    		 * 1) key is the dataType
    		 * 2) the catchall symbol "*" can be used
    		 * 3) selection will start with transport dataType and THEN go to "*" if needed
    		 */
    		transports = {},

    		// Avoid comment-prolog char sequence (trac-10098); must appease lint and evade compression
    		allTypes = "*/".concat( "*" ),

    		// Anchor tag for parsing the document origin
    		originAnchor = document.createElement( "a" );

    	originAnchor.href = location.href;

    	// Base "constructor" for jQuery.ajaxPrefilter and jQuery.ajaxTransport
    	function addToPrefiltersOrTransports( structure ) {

    		// dataTypeExpression is optional and defaults to "*"
    		return function( dataTypeExpression, func ) {

    			if ( typeof dataTypeExpression !== "string" ) {
    				func = dataTypeExpression;
    				dataTypeExpression = "*";
    			}

    			var dataType,
    				i = 0,
    				dataTypes = dataTypeExpression.toLowerCase().match( rnothtmlwhite ) || [];

    			if ( isFunction( func ) ) {

    				// For each dataType in the dataTypeExpression
    				while ( ( dataType = dataTypes[ i++ ] ) ) {

    					// Prepend if requested
    					if ( dataType[ 0 ] === "+" ) {
    						dataType = dataType.slice( 1 ) || "*";
    						( structure[ dataType ] = structure[ dataType ] || [] ).unshift( func );

    					// Otherwise append
    					} else {
    						( structure[ dataType ] = structure[ dataType ] || [] ).push( func );
    					}
    				}
    			}
    		};
    	}

    	// Base inspection function for prefilters and transports
    	function inspectPrefiltersOrTransports( structure, options, originalOptions, jqXHR ) {

    		var inspected = {},
    			seekingTransport = ( structure === transports );

    		function inspect( dataType ) {
    			var selected;
    			inspected[ dataType ] = true;
    			jQuery.each( structure[ dataType ] || [], function( _, prefilterOrFactory ) {
    				var dataTypeOrTransport = prefilterOrFactory( options, originalOptions, jqXHR );
    				if ( typeof dataTypeOrTransport === "string" &&
    					!seekingTransport && !inspected[ dataTypeOrTransport ] ) {

    					options.dataTypes.unshift( dataTypeOrTransport );
    					inspect( dataTypeOrTransport );
    					return false;
    				} else if ( seekingTransport ) {
    					return !( selected = dataTypeOrTransport );
    				}
    			} );
    			return selected;
    		}

    		return inspect( options.dataTypes[ 0 ] ) || !inspected[ "*" ] && inspect( "*" );
    	}

    	// A special extend for ajax options
    	// that takes "flat" options (not to be deep extended)
    	// Fixes trac-9887
    	function ajaxExtend( target, src ) {
    		var key, deep,
    			flatOptions = jQuery.ajaxSettings.flatOptions || {};

    		for ( key in src ) {
    			if ( src[ key ] !== undefined ) {
    				( flatOptions[ key ] ? target : ( deep || ( deep = {} ) ) )[ key ] = src[ key ];
    			}
    		}
    		if ( deep ) {
    			jQuery.extend( true, target, deep );
    		}

    		return target;
    	}

    	/* Handles responses to an ajax request:
    	 * - finds the right dataType (mediates between content-type and expected dataType)
    	 * - returns the corresponding response
    	 */
    	function ajaxHandleResponses( s, jqXHR, responses ) {

    		var ct, type, finalDataType, firstDataType,
    			contents = s.contents,
    			dataTypes = s.dataTypes;

    		// Remove auto dataType and get content-type in the process
    		while ( dataTypes[ 0 ] === "*" ) {
    			dataTypes.shift();
    			if ( ct === undefined ) {
    				ct = s.mimeType || jqXHR.getResponseHeader( "Content-Type" );
    			}
    		}

    		// Check if we're dealing with a known content-type
    		if ( ct ) {
    			for ( type in contents ) {
    				if ( contents[ type ] && contents[ type ].test( ct ) ) {
    					dataTypes.unshift( type );
    					break;
    				}
    			}
    		}

    		// Check to see if we have a response for the expected dataType
    		if ( dataTypes[ 0 ] in responses ) {
    			finalDataType = dataTypes[ 0 ];
    		} else {

    			// Try convertible dataTypes
    			for ( type in responses ) {
    				if ( !dataTypes[ 0 ] || s.converters[ type + " " + dataTypes[ 0 ] ] ) {
    					finalDataType = type;
    					break;
    				}
    				if ( !firstDataType ) {
    					firstDataType = type;
    				}
    			}

    			// Or just use first one
    			finalDataType = finalDataType || firstDataType;
    		}

    		// If we found a dataType
    		// We add the dataType to the list if needed
    		// and return the corresponding response
    		if ( finalDataType ) {
    			if ( finalDataType !== dataTypes[ 0 ] ) {
    				dataTypes.unshift( finalDataType );
    			}
    			return responses[ finalDataType ];
    		}
    	}

    	/* Chain conversions given the request and the original response
    	 * Also sets the responseXXX fields on the jqXHR instance
    	 */
    	function ajaxConvert( s, response, jqXHR, isSuccess ) {
    		var conv2, current, conv, tmp, prev,
    			converters = {},

    			// Work with a copy of dataTypes in case we need to modify it for conversion
    			dataTypes = s.dataTypes.slice();

    		// Create converters map with lowercased keys
    		if ( dataTypes[ 1 ] ) {
    			for ( conv in s.converters ) {
    				converters[ conv.toLowerCase() ] = s.converters[ conv ];
    			}
    		}

    		current = dataTypes.shift();

    		// Convert to each sequential dataType
    		while ( current ) {

    			if ( s.responseFields[ current ] ) {
    				jqXHR[ s.responseFields[ current ] ] = response;
    			}

    			// Apply the dataFilter if provided
    			if ( !prev && isSuccess && s.dataFilter ) {
    				response = s.dataFilter( response, s.dataType );
    			}

    			prev = current;
    			current = dataTypes.shift();

    			if ( current ) {

    				// There's only work to do if current dataType is non-auto
    				if ( current === "*" ) {

    					current = prev;

    				// Convert response if prev dataType is non-auto and differs from current
    				} else if ( prev !== "*" && prev !== current ) {

    					// Seek a direct converter
    					conv = converters[ prev + " " + current ] || converters[ "* " + current ];

    					// If none found, seek a pair
    					if ( !conv ) {
    						for ( conv2 in converters ) {

    							// If conv2 outputs current
    							tmp = conv2.split( " " );
    							if ( tmp[ 1 ] === current ) {

    								// If prev can be converted to accepted input
    								conv = converters[ prev + " " + tmp[ 0 ] ] ||
    									converters[ "* " + tmp[ 0 ] ];
    								if ( conv ) {

    									// Condense equivalence converters
    									if ( conv === true ) {
    										conv = converters[ conv2 ];

    									// Otherwise, insert the intermediate dataType
    									} else if ( converters[ conv2 ] !== true ) {
    										current = tmp[ 0 ];
    										dataTypes.unshift( tmp[ 1 ] );
    									}
    									break;
    								}
    							}
    						}
    					}

    					// Apply converter (if not an equivalence)
    					if ( conv !== true ) {

    						// Unless errors are allowed to bubble, catch and return them
    						if ( conv && s.throws ) {
    							response = conv( response );
    						} else {
    							try {
    								response = conv( response );
    							} catch ( e ) {
    								return {
    									state: "parsererror",
    									error: conv ? e : "No conversion from " + prev + " to " + current
    								};
    							}
    						}
    					}
    				}
    			}
    		}

    		return { state: "success", data: response };
    	}

    	jQuery.extend( {

    		// Counter for holding the number of active queries
    		active: 0,

    		// Last-Modified header cache for next request
    		lastModified: {},
    		etag: {},

    		ajaxSettings: {
    			url: location.href,
    			type: "GET",
    			isLocal: rlocalProtocol.test( location.protocol ),
    			global: true,
    			processData: true,
    			async: true,
    			contentType: "application/x-www-form-urlencoded; charset=UTF-8",

    			/*
    			timeout: 0,
    			data: null,
    			dataType: null,
    			username: null,
    			password: null,
    			cache: null,
    			throws: false,
    			traditional: false,
    			headers: {},
    			*/

    			accepts: {
    				"*": allTypes,
    				text: "text/plain",
    				html: "text/html",
    				xml: "application/xml, text/xml",
    				json: "application/json, text/javascript"
    			},

    			contents: {
    				xml: /\bxml\b/,
    				html: /\bhtml/,
    				json: /\bjson\b/
    			},

    			responseFields: {
    				xml: "responseXML",
    				text: "responseText",
    				json: "responseJSON"
    			},

    			// Data converters
    			// Keys separate source (or catchall "*") and destination types with a single space
    			converters: {

    				// Convert anything to text
    				"* text": String,

    				// Text to html (true = no transformation)
    				"text html": true,

    				// Evaluate text as a json expression
    				"text json": JSON.parse,

    				// Parse text as xml
    				"text xml": jQuery.parseXML
    			},

    			// For options that shouldn't be deep extended:
    			// you can add your own custom options here if
    			// and when you create one that shouldn't be
    			// deep extended (see ajaxExtend)
    			flatOptions: {
    				url: true,
    				context: true
    			}
    		},

    		// Creates a full fledged settings object into target
    		// with both ajaxSettings and settings fields.
    		// If target is omitted, writes into ajaxSettings.
    		ajaxSetup: function( target, settings ) {
    			return settings ?

    				// Building a settings object
    				ajaxExtend( ajaxExtend( target, jQuery.ajaxSettings ), settings ) :

    				// Extending ajaxSettings
    				ajaxExtend( jQuery.ajaxSettings, target );
    		},

    		ajaxPrefilter: addToPrefiltersOrTransports( prefilters ),
    		ajaxTransport: addToPrefiltersOrTransports( transports ),

    		// Main method
    		ajax: function( url, options ) {

    			// If url is an object, simulate pre-1.5 signature
    			if ( typeof url === "object" ) {
    				options = url;
    				url = undefined;
    			}

    			// Force options to be an object
    			options = options || {};

    			var transport,

    				// URL without anti-cache param
    				cacheURL,

    				// Response headers
    				responseHeadersString,
    				responseHeaders,

    				// timeout handle
    				timeoutTimer,

    				// Url cleanup var
    				urlAnchor,

    				// Request state (becomes false upon send and true upon completion)
    				completed,

    				// To know if global events are to be dispatched
    				fireGlobals,

    				// Loop variable
    				i,

    				// uncached part of the url
    				uncached,

    				// Create the final options object
    				s = jQuery.ajaxSetup( {}, options ),

    				// Callbacks context
    				callbackContext = s.context || s,

    				// Context for global events is callbackContext if it is a DOM node or jQuery collection
    				globalEventContext = s.context &&
    					( callbackContext.nodeType || callbackContext.jquery ) ?
    					jQuery( callbackContext ) :
    					jQuery.event,

    				// Deferreds
    				deferred = jQuery.Deferred(),
    				completeDeferred = jQuery.Callbacks( "once memory" ),

    				// Status-dependent callbacks
    				statusCode = s.statusCode || {},

    				// Headers (they are sent all at once)
    				requestHeaders = {},
    				requestHeadersNames = {},

    				// Default abort message
    				strAbort = "canceled",

    				// Fake xhr
    				jqXHR = {
    					readyState: 0,

    					// Builds headers hashtable if needed
    					getResponseHeader: function( key ) {
    						var match;
    						if ( completed ) {
    							if ( !responseHeaders ) {
    								responseHeaders = {};
    								while ( ( match = rheaders.exec( responseHeadersString ) ) ) {
    									responseHeaders[ match[ 1 ].toLowerCase() + " " ] =
    										( responseHeaders[ match[ 1 ].toLowerCase() + " " ] || [] )
    											.concat( match[ 2 ] );
    								}
    							}
    							match = responseHeaders[ key.toLowerCase() + " " ];
    						}
    						return match == null ? null : match.join( ", " );
    					},

    					// Raw string
    					getAllResponseHeaders: function() {
    						return completed ? responseHeadersString : null;
    					},

    					// Caches the header
    					setRequestHeader: function( name, value ) {
    						if ( completed == null ) {
    							name = requestHeadersNames[ name.toLowerCase() ] =
    								requestHeadersNames[ name.toLowerCase() ] || name;
    							requestHeaders[ name ] = value;
    						}
    						return this;
    					},

    					// Overrides response content-type header
    					overrideMimeType: function( type ) {
    						if ( completed == null ) {
    							s.mimeType = type;
    						}
    						return this;
    					},

    					// Status-dependent callbacks
    					statusCode: function( map ) {
    						var code;
    						if ( map ) {
    							if ( completed ) {

    								// Execute the appropriate callbacks
    								jqXHR.always( map[ jqXHR.status ] );
    							} else {

    								// Lazy-add the new callbacks in a way that preserves old ones
    								for ( code in map ) {
    									statusCode[ code ] = [ statusCode[ code ], map[ code ] ];
    								}
    							}
    						}
    						return this;
    					},

    					// Cancel the request
    					abort: function( statusText ) {
    						var finalText = statusText || strAbort;
    						if ( transport ) {
    							transport.abort( finalText );
    						}
    						done( 0, finalText );
    						return this;
    					}
    				};

    			// Attach deferreds
    			deferred.promise( jqXHR );

    			// Add protocol if not provided (prefilters might expect it)
    			// Handle falsy url in the settings object (trac-10093: consistency with old signature)
    			// We also use the url parameter if available
    			s.url = ( ( url || s.url || location.href ) + "" )
    				.replace( rprotocol, location.protocol + "//" );

    			// Alias method option to type as per ticket trac-12004
    			s.type = options.method || options.type || s.method || s.type;

    			// Extract dataTypes list
    			s.dataTypes = ( s.dataType || "*" ).toLowerCase().match( rnothtmlwhite ) || [ "" ];

    			// A cross-domain request is in order when the origin doesn't match the current origin.
    			if ( s.crossDomain == null ) {
    				urlAnchor = document.createElement( "a" );

    				// Support: IE <=8 - 11, Edge 12 - 15
    				// IE throws exception on accessing the href property if url is malformed,
    				// e.g. http://example.com:80x/
    				try {
    					urlAnchor.href = s.url;

    					// Support: IE <=8 - 11 only
    					// Anchor's host property isn't correctly set when s.url is relative
    					urlAnchor.href = urlAnchor.href;
    					s.crossDomain = originAnchor.protocol + "//" + originAnchor.host !==
    						urlAnchor.protocol + "//" + urlAnchor.host;
    				} catch ( e ) {

    					// If there is an error parsing the URL, assume it is crossDomain,
    					// it can be rejected by the transport if it is invalid
    					s.crossDomain = true;
    				}
    			}

    			// Convert data if not already a string
    			if ( s.data && s.processData && typeof s.data !== "string" ) {
    				s.data = jQuery.param( s.data, s.traditional );
    			}

    			// Apply prefilters
    			inspectPrefiltersOrTransports( prefilters, s, options, jqXHR );

    			// If request was aborted inside a prefilter, stop there
    			if ( completed ) {
    				return jqXHR;
    			}

    			// We can fire global events as of now if asked to
    			// Don't fire events if jQuery.event is undefined in an AMD-usage scenario (trac-15118)
    			fireGlobals = jQuery.event && s.global;

    			// Watch for a new set of requests
    			if ( fireGlobals && jQuery.active++ === 0 ) {
    				jQuery.event.trigger( "ajaxStart" );
    			}

    			// Uppercase the type
    			s.type = s.type.toUpperCase();

    			// Determine if request has content
    			s.hasContent = !rnoContent.test( s.type );

    			// Save the URL in case we're toying with the If-Modified-Since
    			// and/or If-None-Match header later on
    			// Remove hash to simplify url manipulation
    			cacheURL = s.url.replace( rhash, "" );

    			// More options handling for requests with no content
    			if ( !s.hasContent ) {

    				// Remember the hash so we can put it back
    				uncached = s.url.slice( cacheURL.length );

    				// If data is available and should be processed, append data to url
    				if ( s.data && ( s.processData || typeof s.data === "string" ) ) {
    					cacheURL += ( rquery.test( cacheURL ) ? "&" : "?" ) + s.data;

    					// trac-9682: remove data so that it's not used in an eventual retry
    					delete s.data;
    				}

    				// Add or update anti-cache param if needed
    				if ( s.cache === false ) {
    					cacheURL = cacheURL.replace( rantiCache, "$1" );
    					uncached = ( rquery.test( cacheURL ) ? "&" : "?" ) + "_=" + ( nonce.guid++ ) +
    						uncached;
    				}

    				// Put hash and anti-cache on the URL that will be requested (gh-1732)
    				s.url = cacheURL + uncached;

    			// Change '%20' to '+' if this is encoded form body content (gh-2658)
    			} else if ( s.data && s.processData &&
    				( s.contentType || "" ).indexOf( "application/x-www-form-urlencoded" ) === 0 ) {
    				s.data = s.data.replace( r20, "+" );
    			}

    			// Set the If-Modified-Since and/or If-None-Match header, if in ifModified mode.
    			if ( s.ifModified ) {
    				if ( jQuery.lastModified[ cacheURL ] ) {
    					jqXHR.setRequestHeader( "If-Modified-Since", jQuery.lastModified[ cacheURL ] );
    				}
    				if ( jQuery.etag[ cacheURL ] ) {
    					jqXHR.setRequestHeader( "If-None-Match", jQuery.etag[ cacheURL ] );
    				}
    			}

    			// Set the correct header, if data is being sent
    			if ( s.data && s.hasContent && s.contentType !== false || options.contentType ) {
    				jqXHR.setRequestHeader( "Content-Type", s.contentType );
    			}

    			// Set the Accepts header for the server, depending on the dataType
    			jqXHR.setRequestHeader(
    				"Accept",
    				s.dataTypes[ 0 ] && s.accepts[ s.dataTypes[ 0 ] ] ?
    					s.accepts[ s.dataTypes[ 0 ] ] +
    						( s.dataTypes[ 0 ] !== "*" ? ", " + allTypes + "; q=0.01" : "" ) :
    					s.accepts[ "*" ]
    			);

    			// Check for headers option
    			for ( i in s.headers ) {
    				jqXHR.setRequestHeader( i, s.headers[ i ] );
    			}

    			// Allow custom headers/mimetypes and early abort
    			if ( s.beforeSend &&
    				( s.beforeSend.call( callbackContext, jqXHR, s ) === false || completed ) ) {

    				// Abort if not done already and return
    				return jqXHR.abort();
    			}

    			// Aborting is no longer a cancellation
    			strAbort = "abort";

    			// Install callbacks on deferreds
    			completeDeferred.add( s.complete );
    			jqXHR.done( s.success );
    			jqXHR.fail( s.error );

    			// Get transport
    			transport = inspectPrefiltersOrTransports( transports, s, options, jqXHR );

    			// If no transport, we auto-abort
    			if ( !transport ) {
    				done( -1, "No Transport" );
    			} else {
    				jqXHR.readyState = 1;

    				// Send global event
    				if ( fireGlobals ) {
    					globalEventContext.trigger( "ajaxSend", [ jqXHR, s ] );
    				}

    				// If request was aborted inside ajaxSend, stop there
    				if ( completed ) {
    					return jqXHR;
    				}

    				// Timeout
    				if ( s.async && s.timeout > 0 ) {
    					timeoutTimer = window.setTimeout( function() {
    						jqXHR.abort( "timeout" );
    					}, s.timeout );
    				}

    				try {
    					completed = false;
    					transport.send( requestHeaders, done );
    				} catch ( e ) {

    					// Rethrow post-completion exceptions
    					if ( completed ) {
    						throw e;
    					}

    					// Propagate others as results
    					done( -1, e );
    				}
    			}

    			// Callback for when everything is done
    			function done( status, nativeStatusText, responses, headers ) {
    				var isSuccess, success, error, response, modified,
    					statusText = nativeStatusText;

    				// Ignore repeat invocations
    				if ( completed ) {
    					return;
    				}

    				completed = true;

    				// Clear timeout if it exists
    				if ( timeoutTimer ) {
    					window.clearTimeout( timeoutTimer );
    				}

    				// Dereference transport for early garbage collection
    				// (no matter how long the jqXHR object will be used)
    				transport = undefined;

    				// Cache response headers
    				responseHeadersString = headers || "";

    				// Set readyState
    				jqXHR.readyState = status > 0 ? 4 : 0;

    				// Determine if successful
    				isSuccess = status >= 200 && status < 300 || status === 304;

    				// Get response data
    				if ( responses ) {
    					response = ajaxHandleResponses( s, jqXHR, responses );
    				}

    				// Use a noop converter for missing script but not if jsonp
    				if ( !isSuccess &&
    					jQuery.inArray( "script", s.dataTypes ) > -1 &&
    					jQuery.inArray( "json", s.dataTypes ) < 0 ) {
    					s.converters[ "text script" ] = function() {};
    				}

    				// Convert no matter what (that way responseXXX fields are always set)
    				response = ajaxConvert( s, response, jqXHR, isSuccess );

    				// If successful, handle type chaining
    				if ( isSuccess ) {

    					// Set the If-Modified-Since and/or If-None-Match header, if in ifModified mode.
    					if ( s.ifModified ) {
    						modified = jqXHR.getResponseHeader( "Last-Modified" );
    						if ( modified ) {
    							jQuery.lastModified[ cacheURL ] = modified;
    						}
    						modified = jqXHR.getResponseHeader( "etag" );
    						if ( modified ) {
    							jQuery.etag[ cacheURL ] = modified;
    						}
    					}

    					// if no content
    					if ( status === 204 || s.type === "HEAD" ) {
    						statusText = "nocontent";

    					// if not modified
    					} else if ( status === 304 ) {
    						statusText = "notmodified";

    					// If we have data, let's convert it
    					} else {
    						statusText = response.state;
    						success = response.data;
    						error = response.error;
    						isSuccess = !error;
    					}
    				} else {

    					// Extract error from statusText and normalize for non-aborts
    					error = statusText;
    					if ( status || !statusText ) {
    						statusText = "error";
    						if ( status < 0 ) {
    							status = 0;
    						}
    					}
    				}

    				// Set data for the fake xhr object
    				jqXHR.status = status;
    				jqXHR.statusText = ( nativeStatusText || statusText ) + "";

    				// Success/Error
    				if ( isSuccess ) {
    					deferred.resolveWith( callbackContext, [ success, statusText, jqXHR ] );
    				} else {
    					deferred.rejectWith( callbackContext, [ jqXHR, statusText, error ] );
    				}

    				// Status-dependent callbacks
    				jqXHR.statusCode( statusCode );
    				statusCode = undefined;

    				if ( fireGlobals ) {
    					globalEventContext.trigger( isSuccess ? "ajaxSuccess" : "ajaxError",
    						[ jqXHR, s, isSuccess ? success : error ] );
    				}

    				// Complete
    				completeDeferred.fireWith( callbackContext, [ jqXHR, statusText ] );

    				if ( fireGlobals ) {
    					globalEventContext.trigger( "ajaxComplete", [ jqXHR, s ] );

    					// Handle the global AJAX counter
    					if ( !( --jQuery.active ) ) {
    						jQuery.event.trigger( "ajaxStop" );
    					}
    				}
    			}

    			return jqXHR;
    		},

    		getJSON: function( url, data, callback ) {
    			return jQuery.get( url, data, callback, "json" );
    		},

    		getScript: function( url, callback ) {
    			return jQuery.get( url, undefined, callback, "script" );
    		}
    	} );

    	jQuery.each( [ "get", "post" ], function( _i, method ) {
    		jQuery[ method ] = function( url, data, callback, type ) {

    			// Shift arguments if data argument was omitted
    			if ( isFunction( data ) ) {
    				type = type || callback;
    				callback = data;
    				data = undefined;
    			}

    			// The url can be an options object (which then must have .url)
    			return jQuery.ajax( jQuery.extend( {
    				url: url,
    				type: method,
    				dataType: type,
    				data: data,
    				success: callback
    			}, jQuery.isPlainObject( url ) && url ) );
    		};
    	} );

    	jQuery.ajaxPrefilter( function( s ) {
    		var i;
    		for ( i in s.headers ) {
    			if ( i.toLowerCase() === "content-type" ) {
    				s.contentType = s.headers[ i ] || "";
    			}
    		}
    	} );


    	jQuery._evalUrl = function( url, options, doc ) {
    		return jQuery.ajax( {
    			url: url,

    			// Make this explicit, since user can override this through ajaxSetup (trac-11264)
    			type: "GET",
    			dataType: "script",
    			cache: true,
    			async: false,
    			global: false,

    			// Only evaluate the response if it is successful (gh-4126)
    			// dataFilter is not invoked for failure responses, so using it instead
    			// of the default converter is kludgy but it works.
    			converters: {
    				"text script": function() {}
    			},
    			dataFilter: function( response ) {
    				jQuery.globalEval( response, options, doc );
    			}
    		} );
    	};


    	jQuery.fn.extend( {
    		wrapAll: function( html ) {
    			var wrap;

    			if ( this[ 0 ] ) {
    				if ( isFunction( html ) ) {
    					html = html.call( this[ 0 ] );
    				}

    				// The elements to wrap the target around
    				wrap = jQuery( html, this[ 0 ].ownerDocument ).eq( 0 ).clone( true );

    				if ( this[ 0 ].parentNode ) {
    					wrap.insertBefore( this[ 0 ] );
    				}

    				wrap.map( function() {
    					var elem = this;

    					while ( elem.firstElementChild ) {
    						elem = elem.firstElementChild;
    					}

    					return elem;
    				} ).append( this );
    			}

    			return this;
    		},

    		wrapInner: function( html ) {
    			if ( isFunction( html ) ) {
    				return this.each( function( i ) {
    					jQuery( this ).wrapInner( html.call( this, i ) );
    				} );
    			}

    			return this.each( function() {
    				var self = jQuery( this ),
    					contents = self.contents();

    				if ( contents.length ) {
    					contents.wrapAll( html );

    				} else {
    					self.append( html );
    				}
    			} );
    		},

    		wrap: function( html ) {
    			var htmlIsFunction = isFunction( html );

    			return this.each( function( i ) {
    				jQuery( this ).wrapAll( htmlIsFunction ? html.call( this, i ) : html );
    			} );
    		},

    		unwrap: function( selector ) {
    			this.parent( selector ).not( "body" ).each( function() {
    				jQuery( this ).replaceWith( this.childNodes );
    			} );
    			return this;
    		}
    	} );


    	jQuery.expr.pseudos.hidden = function( elem ) {
    		return !jQuery.expr.pseudos.visible( elem );
    	};
    	jQuery.expr.pseudos.visible = function( elem ) {
    		return !!( elem.offsetWidth || elem.offsetHeight || elem.getClientRects().length );
    	};




    	jQuery.ajaxSettings.xhr = function() {
    		try {
    			return new window.XMLHttpRequest();
    		} catch ( e ) {}
    	};

    	var xhrSuccessStatus = {

    			// File protocol always yields status code 0, assume 200
    			0: 200,

    			// Support: IE <=9 only
    			// trac-1450: sometimes IE returns 1223 when it should be 204
    			1223: 204
    		},
    		xhrSupported = jQuery.ajaxSettings.xhr();

    	support.cors = !!xhrSupported && ( "withCredentials" in xhrSupported );
    	support.ajax = xhrSupported = !!xhrSupported;

    	jQuery.ajaxTransport( function( options ) {
    		var callback, errorCallback;

    		// Cross domain only allowed if supported through XMLHttpRequest
    		if ( support.cors || xhrSupported && !options.crossDomain ) {
    			return {
    				send: function( headers, complete ) {
    					var i,
    						xhr = options.xhr();

    					xhr.open(
    						options.type,
    						options.url,
    						options.async,
    						options.username,
    						options.password
    					);

    					// Apply custom fields if provided
    					if ( options.xhrFields ) {
    						for ( i in options.xhrFields ) {
    							xhr[ i ] = options.xhrFields[ i ];
    						}
    					}

    					// Override mime type if needed
    					if ( options.mimeType && xhr.overrideMimeType ) {
    						xhr.overrideMimeType( options.mimeType );
    					}

    					// X-Requested-With header
    					// For cross-domain requests, seeing as conditions for a preflight are
    					// akin to a jigsaw puzzle, we simply never set it to be sure.
    					// (it can always be set on a per-request basis or even using ajaxSetup)
    					// For same-domain requests, won't change header if already provided.
    					if ( !options.crossDomain && !headers[ "X-Requested-With" ] ) {
    						headers[ "X-Requested-With" ] = "XMLHttpRequest";
    					}

    					// Set headers
    					for ( i in headers ) {
    						xhr.setRequestHeader( i, headers[ i ] );
    					}

    					// Callback
    					callback = function( type ) {
    						return function() {
    							if ( callback ) {
    								callback = errorCallback = xhr.onload =
    									xhr.onerror = xhr.onabort = xhr.ontimeout =
    										xhr.onreadystatechange = null;

    								if ( type === "abort" ) {
    									xhr.abort();
    								} else if ( type === "error" ) {

    									// Support: IE <=9 only
    									// On a manual native abort, IE9 throws
    									// errors on any property access that is not readyState
    									if ( typeof xhr.status !== "number" ) {
    										complete( 0, "error" );
    									} else {
    										complete(

    											// File: protocol always yields status 0; see trac-8605, trac-14207
    											xhr.status,
    											xhr.statusText
    										);
    									}
    								} else {
    									complete(
    										xhrSuccessStatus[ xhr.status ] || xhr.status,
    										xhr.statusText,

    										// Support: IE <=9 only
    										// IE9 has no XHR2 but throws on binary (trac-11426)
    										// For XHR2 non-text, let the caller handle it (gh-2498)
    										( xhr.responseType || "text" ) !== "text"  ||
    										typeof xhr.responseText !== "string" ?
    											{ binary: xhr.response } :
    											{ text: xhr.responseText },
    										xhr.getAllResponseHeaders()
    									);
    								}
    							}
    						};
    					};

    					// Listen to events
    					xhr.onload = callback();
    					errorCallback = xhr.onerror = xhr.ontimeout = callback( "error" );

    					// Support: IE 9 only
    					// Use onreadystatechange to replace onabort
    					// to handle uncaught aborts
    					if ( xhr.onabort !== undefined ) {
    						xhr.onabort = errorCallback;
    					} else {
    						xhr.onreadystatechange = function() {

    							// Check readyState before timeout as it changes
    							if ( xhr.readyState === 4 ) {

    								// Allow onerror to be called first,
    								// but that will not handle a native abort
    								// Also, save errorCallback to a variable
    								// as xhr.onerror cannot be accessed
    								window.setTimeout( function() {
    									if ( callback ) {
    										errorCallback();
    									}
    								} );
    							}
    						};
    					}

    					// Create the abort callback
    					callback = callback( "abort" );

    					try {

    						// Do send the request (this may raise an exception)
    						xhr.send( options.hasContent && options.data || null );
    					} catch ( e ) {

    						// trac-14683: Only rethrow if this hasn't been notified as an error yet
    						if ( callback ) {
    							throw e;
    						}
    					}
    				},

    				abort: function() {
    					if ( callback ) {
    						callback();
    					}
    				}
    			};
    		}
    	} );




    	// Prevent auto-execution of scripts when no explicit dataType was provided (See gh-2432)
    	jQuery.ajaxPrefilter( function( s ) {
    		if ( s.crossDomain ) {
    			s.contents.script = false;
    		}
    	} );

    	// Install script dataType
    	jQuery.ajaxSetup( {
    		accepts: {
    			script: "text/javascript, application/javascript, " +
    				"application/ecmascript, application/x-ecmascript"
    		},
    		contents: {
    			script: /\b(?:java|ecma)script\b/
    		},
    		converters: {
    			"text script": function( text ) {
    				jQuery.globalEval( text );
    				return text;
    			}
    		}
    	} );

    	// Handle cache's special case and crossDomain
    	jQuery.ajaxPrefilter( "script", function( s ) {
    		if ( s.cache === undefined ) {
    			s.cache = false;
    		}
    		if ( s.crossDomain ) {
    			s.type = "GET";
    		}
    	} );

    	// Bind script tag hack transport
    	jQuery.ajaxTransport( "script", function( s ) {

    		// This transport only deals with cross domain or forced-by-attrs requests
    		if ( s.crossDomain || s.scriptAttrs ) {
    			var script, callback;
    			return {
    				send: function( _, complete ) {
    					script = jQuery( "<script>" )
    						.attr( s.scriptAttrs || {} )
    						.prop( { charset: s.scriptCharset, src: s.url } )
    						.on( "load error", callback = function( evt ) {
    							script.remove();
    							callback = null;
    							if ( evt ) {
    								complete( evt.type === "error" ? 404 : 200, evt.type );
    							}
    						} );

    					// Use native DOM manipulation to avoid our domManip AJAX trickery
    					document.head.appendChild( script[ 0 ] );
    				},
    				abort: function() {
    					if ( callback ) {
    						callback();
    					}
    				}
    			};
    		}
    	} );




    	var oldCallbacks = [],
    		rjsonp = /(=)\?(?=&|$)|\?\?/;

    	// Default jsonp settings
    	jQuery.ajaxSetup( {
    		jsonp: "callback",
    		jsonpCallback: function() {
    			var callback = oldCallbacks.pop() || ( jQuery.expando + "_" + ( nonce.guid++ ) );
    			this[ callback ] = true;
    			return callback;
    		}
    	} );

    	// Detect, normalize options and install callbacks for jsonp requests
    	jQuery.ajaxPrefilter( "json jsonp", function( s, originalSettings, jqXHR ) {

    		var callbackName, overwritten, responseContainer,
    			jsonProp = s.jsonp !== false && ( rjsonp.test( s.url ) ?
    				"url" :
    				typeof s.data === "string" &&
    					( s.contentType || "" )
    						.indexOf( "application/x-www-form-urlencoded" ) === 0 &&
    					rjsonp.test( s.data ) && "data"
    			);

    		// Handle iff the expected data type is "jsonp" or we have a parameter to set
    		if ( jsonProp || s.dataTypes[ 0 ] === "jsonp" ) {

    			// Get callback name, remembering preexisting value associated with it
    			callbackName = s.jsonpCallback = isFunction( s.jsonpCallback ) ?
    				s.jsonpCallback() :
    				s.jsonpCallback;

    			// Insert callback into url or form data
    			if ( jsonProp ) {
    				s[ jsonProp ] = s[ jsonProp ].replace( rjsonp, "$1" + callbackName );
    			} else if ( s.jsonp !== false ) {
    				s.url += ( rquery.test( s.url ) ? "&" : "?" ) + s.jsonp + "=" + callbackName;
    			}

    			// Use data converter to retrieve json after script execution
    			s.converters[ "script json" ] = function() {
    				if ( !responseContainer ) {
    					jQuery.error( callbackName + " was not called" );
    				}
    				return responseContainer[ 0 ];
    			};

    			// Force json dataType
    			s.dataTypes[ 0 ] = "json";

    			// Install callback
    			overwritten = window[ callbackName ];
    			window[ callbackName ] = function() {
    				responseContainer = arguments;
    			};

    			// Clean-up function (fires after converters)
    			jqXHR.always( function() {

    				// If previous value didn't exist - remove it
    				if ( overwritten === undefined ) {
    					jQuery( window ).removeProp( callbackName );

    				// Otherwise restore preexisting value
    				} else {
    					window[ callbackName ] = overwritten;
    				}

    				// Save back as free
    				if ( s[ callbackName ] ) {

    					// Make sure that re-using the options doesn't screw things around
    					s.jsonpCallback = originalSettings.jsonpCallback;

    					// Save the callback name for future use
    					oldCallbacks.push( callbackName );
    				}

    				// Call if it was a function and we have a response
    				if ( responseContainer && isFunction( overwritten ) ) {
    					overwritten( responseContainer[ 0 ] );
    				}

    				responseContainer = overwritten = undefined;
    			} );

    			// Delegate to script
    			return "script";
    		}
    	} );




    	// Support: Safari 8 only
    	// In Safari 8 documents created via document.implementation.createHTMLDocument
    	// collapse sibling forms: the second one becomes a child of the first one.
    	// Because of that, this security measure has to be disabled in Safari 8.
    	// https://bugs.webkit.org/show_bug.cgi?id=137337
    	support.createHTMLDocument = ( function() {
    		var body = document.implementation.createHTMLDocument( "" ).body;
    		body.innerHTML = "<form></form><form></form>";
    		return body.childNodes.length === 2;
    	} )();


    	// Argument "data" should be string of html
    	// context (optional): If specified, the fragment will be created in this context,
    	// defaults to document
    	// keepScripts (optional): If true, will include scripts passed in the html string
    	jQuery.parseHTML = function( data, context, keepScripts ) {
    		if ( typeof data !== "string" ) {
    			return [];
    		}
    		if ( typeof context === "boolean" ) {
    			keepScripts = context;
    			context = false;
    		}

    		var base, parsed, scripts;

    		if ( !context ) {

    			// Stop scripts or inline event handlers from being executed immediately
    			// by using document.implementation
    			if ( support.createHTMLDocument ) {
    				context = document.implementation.createHTMLDocument( "" );

    				// Set the base href for the created document
    				// so any parsed elements with URLs
    				// are based on the document's URL (gh-2965)
    				base = context.createElement( "base" );
    				base.href = document.location.href;
    				context.head.appendChild( base );
    			} else {
    				context = document;
    			}
    		}

    		parsed = rsingleTag.exec( data );
    		scripts = !keepScripts && [];

    		// Single tag
    		if ( parsed ) {
    			return [ context.createElement( parsed[ 1 ] ) ];
    		}

    		parsed = buildFragment( [ data ], context, scripts );

    		if ( scripts && scripts.length ) {
    			jQuery( scripts ).remove();
    		}

    		return jQuery.merge( [], parsed.childNodes );
    	};


    	/**
    	 * Load a url into a page
    	 */
    	jQuery.fn.load = function( url, params, callback ) {
    		var selector, type, response,
    			self = this,
    			off = url.indexOf( " " );

    		if ( off > -1 ) {
    			selector = stripAndCollapse( url.slice( off ) );
    			url = url.slice( 0, off );
    		}

    		// If it's a function
    		if ( isFunction( params ) ) {

    			// We assume that it's the callback
    			callback = params;
    			params = undefined;

    		// Otherwise, build a param string
    		} else if ( params && typeof params === "object" ) {
    			type = "POST";
    		}

    		// If we have elements to modify, make the request
    		if ( self.length > 0 ) {
    			jQuery.ajax( {
    				url: url,

    				// If "type" variable is undefined, then "GET" method will be used.
    				// Make value of this field explicit since
    				// user can override it through ajaxSetup method
    				type: type || "GET",
    				dataType: "html",
    				data: params
    			} ).done( function( responseText ) {

    				// Save response for use in complete callback
    				response = arguments;

    				self.html( selector ?

    					// If a selector was specified, locate the right elements in a dummy div
    					// Exclude scripts to avoid IE 'Permission Denied' errors
    					jQuery( "<div>" ).append( jQuery.parseHTML( responseText ) ).find( selector ) :

    					// Otherwise use the full result
    					responseText );

    			// If the request succeeds, this function gets "data", "status", "jqXHR"
    			// but they are ignored because response was set above.
    			// If it fails, this function gets "jqXHR", "status", "error"
    			} ).always( callback && function( jqXHR, status ) {
    				self.each( function() {
    					callback.apply( this, response || [ jqXHR.responseText, status, jqXHR ] );
    				} );
    			} );
    		}

    		return this;
    	};




    	jQuery.expr.pseudos.animated = function( elem ) {
    		return jQuery.grep( jQuery.timers, function( fn ) {
    			return elem === fn.elem;
    		} ).length;
    	};




    	jQuery.offset = {
    		setOffset: function( elem, options, i ) {
    			var curPosition, curLeft, curCSSTop, curTop, curOffset, curCSSLeft, calculatePosition,
    				position = jQuery.css( elem, "position" ),
    				curElem = jQuery( elem ),
    				props = {};

    			// Set position first, in-case top/left are set even on static elem
    			if ( position === "static" ) {
    				elem.style.position = "relative";
    			}

    			curOffset = curElem.offset();
    			curCSSTop = jQuery.css( elem, "top" );
    			curCSSLeft = jQuery.css( elem, "left" );
    			calculatePosition = ( position === "absolute" || position === "fixed" ) &&
    				( curCSSTop + curCSSLeft ).indexOf( "auto" ) > -1;

    			// Need to be able to calculate position if either
    			// top or left is auto and position is either absolute or fixed
    			if ( calculatePosition ) {
    				curPosition = curElem.position();
    				curTop = curPosition.top;
    				curLeft = curPosition.left;

    			} else {
    				curTop = parseFloat( curCSSTop ) || 0;
    				curLeft = parseFloat( curCSSLeft ) || 0;
    			}

    			if ( isFunction( options ) ) {

    				// Use jQuery.extend here to allow modification of coordinates argument (gh-1848)
    				options = options.call( elem, i, jQuery.extend( {}, curOffset ) );
    			}

    			if ( options.top != null ) {
    				props.top = ( options.top - curOffset.top ) + curTop;
    			}
    			if ( options.left != null ) {
    				props.left = ( options.left - curOffset.left ) + curLeft;
    			}

    			if ( "using" in options ) {
    				options.using.call( elem, props );

    			} else {
    				curElem.css( props );
    			}
    		}
    	};

    	jQuery.fn.extend( {

    		// offset() relates an element's border box to the document origin
    		offset: function( options ) {

    			// Preserve chaining for setter
    			if ( arguments.length ) {
    				return options === undefined ?
    					this :
    					this.each( function( i ) {
    						jQuery.offset.setOffset( this, options, i );
    					} );
    			}

    			var rect, win,
    				elem = this[ 0 ];

    			if ( !elem ) {
    				return;
    			}

    			// Return zeros for disconnected and hidden (display: none) elements (gh-2310)
    			// Support: IE <=11 only
    			// Running getBoundingClientRect on a
    			// disconnected node in IE throws an error
    			if ( !elem.getClientRects().length ) {
    				return { top: 0, left: 0 };
    			}

    			// Get document-relative position by adding viewport scroll to viewport-relative gBCR
    			rect = elem.getBoundingClientRect();
    			win = elem.ownerDocument.defaultView;
    			return {
    				top: rect.top + win.pageYOffset,
    				left: rect.left + win.pageXOffset
    			};
    		},

    		// position() relates an element's margin box to its offset parent's padding box
    		// This corresponds to the behavior of CSS absolute positioning
    		position: function() {
    			if ( !this[ 0 ] ) {
    				return;
    			}

    			var offsetParent, offset, doc,
    				elem = this[ 0 ],
    				parentOffset = { top: 0, left: 0 };

    			// position:fixed elements are offset from the viewport, which itself always has zero offset
    			if ( jQuery.css( elem, "position" ) === "fixed" ) {

    				// Assume position:fixed implies availability of getBoundingClientRect
    				offset = elem.getBoundingClientRect();

    			} else {
    				offset = this.offset();

    				// Account for the *real* offset parent, which can be the document or its root element
    				// when a statically positioned element is identified
    				doc = elem.ownerDocument;
    				offsetParent = elem.offsetParent || doc.documentElement;
    				while ( offsetParent &&
    					( offsetParent === doc.body || offsetParent === doc.documentElement ) &&
    					jQuery.css( offsetParent, "position" ) === "static" ) {

    					offsetParent = offsetParent.parentNode;
    				}
    				if ( offsetParent && offsetParent !== elem && offsetParent.nodeType === 1 ) {

    					// Incorporate borders into its offset, since they are outside its content origin
    					parentOffset = jQuery( offsetParent ).offset();
    					parentOffset.top += jQuery.css( offsetParent, "borderTopWidth", true );
    					parentOffset.left += jQuery.css( offsetParent, "borderLeftWidth", true );
    				}
    			}

    			// Subtract parent offsets and element margins
    			return {
    				top: offset.top - parentOffset.top - jQuery.css( elem, "marginTop", true ),
    				left: offset.left - parentOffset.left - jQuery.css( elem, "marginLeft", true )
    			};
    		},

    		// This method will return documentElement in the following cases:
    		// 1) For the element inside the iframe without offsetParent, this method will return
    		//    documentElement of the parent window
    		// 2) For the hidden or detached element
    		// 3) For body or html element, i.e. in case of the html node - it will return itself
    		//
    		// but those exceptions were never presented as a real life use-cases
    		// and might be considered as more preferable results.
    		//
    		// This logic, however, is not guaranteed and can change at any point in the future
    		offsetParent: function() {
    			return this.map( function() {
    				var offsetParent = this.offsetParent;

    				while ( offsetParent && jQuery.css( offsetParent, "position" ) === "static" ) {
    					offsetParent = offsetParent.offsetParent;
    				}

    				return offsetParent || documentElement;
    			} );
    		}
    	} );

    	// Create scrollLeft and scrollTop methods
    	jQuery.each( { scrollLeft: "pageXOffset", scrollTop: "pageYOffset" }, function( method, prop ) {
    		var top = "pageYOffset" === prop;

    		jQuery.fn[ method ] = function( val ) {
    			return access( this, function( elem, method, val ) {

    				// Coalesce documents and windows
    				var win;
    				if ( isWindow( elem ) ) {
    					win = elem;
    				} else if ( elem.nodeType === 9 ) {
    					win = elem.defaultView;
    				}

    				if ( val === undefined ) {
    					return win ? win[ prop ] : elem[ method ];
    				}

    				if ( win ) {
    					win.scrollTo(
    						!top ? val : win.pageXOffset,
    						top ? val : win.pageYOffset
    					);

    				} else {
    					elem[ method ] = val;
    				}
    			}, method, val, arguments.length );
    		};
    	} );

    	// Support: Safari <=7 - 9.1, Chrome <=37 - 49
    	// Add the top/left cssHooks using jQuery.fn.position
    	// Webkit bug: https://bugs.webkit.org/show_bug.cgi?id=29084
    	// Blink bug: https://bugs.chromium.org/p/chromium/issues/detail?id=589347
    	// getComputedStyle returns percent when specified for top/left/bottom/right;
    	// rather than make the css module depend on the offset module, just check for it here
    	jQuery.each( [ "top", "left" ], function( _i, prop ) {
    		jQuery.cssHooks[ prop ] = addGetHookIf( support.pixelPosition,
    			function( elem, computed ) {
    				if ( computed ) {
    					computed = curCSS( elem, prop );

    					// If curCSS returns percentage, fallback to offset
    					return rnumnonpx.test( computed ) ?
    						jQuery( elem ).position()[ prop ] + "px" :
    						computed;
    				}
    			}
    		);
    	} );


    	// Create innerHeight, innerWidth, height, width, outerHeight and outerWidth methods
    	jQuery.each( { Height: "height", Width: "width" }, function( name, type ) {
    		jQuery.each( {
    			padding: "inner" + name,
    			content: type,
    			"": "outer" + name
    		}, function( defaultExtra, funcName ) {

    			// Margin is only for outerHeight, outerWidth
    			jQuery.fn[ funcName ] = function( margin, value ) {
    				var chainable = arguments.length && ( defaultExtra || typeof margin !== "boolean" ),
    					extra = defaultExtra || ( margin === true || value === true ? "margin" : "border" );

    				return access( this, function( elem, type, value ) {
    					var doc;

    					if ( isWindow( elem ) ) {

    						// $( window ).outerWidth/Height return w/h including scrollbars (gh-1729)
    						return funcName.indexOf( "outer" ) === 0 ?
    							elem[ "inner" + name ] :
    							elem.document.documentElement[ "client" + name ];
    					}

    					// Get document width or height
    					if ( elem.nodeType === 9 ) {
    						doc = elem.documentElement;

    						// Either scroll[Width/Height] or offset[Width/Height] or client[Width/Height],
    						// whichever is greatest
    						return Math.max(
    							elem.body[ "scroll" + name ], doc[ "scroll" + name ],
    							elem.body[ "offset" + name ], doc[ "offset" + name ],
    							doc[ "client" + name ]
    						);
    					}

    					return value === undefined ?

    						// Get width or height on the element, requesting but not forcing parseFloat
    						jQuery.css( elem, type, extra ) :

    						// Set width or height on the element
    						jQuery.style( elem, type, value, extra );
    				}, type, chainable ? margin : undefined, chainable );
    			};
    		} );
    	} );


    	jQuery.each( [
    		"ajaxStart",
    		"ajaxStop",
    		"ajaxComplete",
    		"ajaxError",
    		"ajaxSuccess",
    		"ajaxSend"
    	], function( _i, type ) {
    		jQuery.fn[ type ] = function( fn ) {
    			return this.on( type, fn );
    		};
    	} );




    	jQuery.fn.extend( {

    		bind: function( types, data, fn ) {
    			return this.on( types, null, data, fn );
    		},
    		unbind: function( types, fn ) {
    			return this.off( types, null, fn );
    		},

    		delegate: function( selector, types, data, fn ) {
    			return this.on( types, selector, data, fn );
    		},
    		undelegate: function( selector, types, fn ) {

    			// ( namespace ) or ( selector, types [, fn] )
    			return arguments.length === 1 ?
    				this.off( selector, "**" ) :
    				this.off( types, selector || "**", fn );
    		},

    		hover: function( fnOver, fnOut ) {
    			return this.mouseenter( fnOver ).mouseleave( fnOut || fnOver );
    		}
    	} );

    	jQuery.each(
    		( "blur focus focusin focusout resize scroll click dblclick " +
    		"mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave " +
    		"change select submit keydown keypress keyup contextmenu" ).split( " " ),
    		function( _i, name ) {

    			// Handle event binding
    			jQuery.fn[ name ] = function( data, fn ) {
    				return arguments.length > 0 ?
    					this.on( name, null, data, fn ) :
    					this.trigger( name );
    			};
    		}
    	);




    	// Support: Android <=4.0 only
    	// Make sure we trim BOM and NBSP
    	// Require that the "whitespace run" starts from a non-whitespace
    	// to avoid O(N^2) behavior when the engine would try matching "\s+$" at each space position.
    	var rtrim = /^[\s\uFEFF\xA0]+|([^\s\uFEFF\xA0])[\s\uFEFF\xA0]+$/g;

    	// Bind a function to a context, optionally partially applying any
    	// arguments.
    	// jQuery.proxy is deprecated to promote standards (specifically Function#bind)
    	// However, it is not slated for removal any time soon
    	jQuery.proxy = function( fn, context ) {
    		var tmp, args, proxy;

    		if ( typeof context === "string" ) {
    			tmp = fn[ context ];
    			context = fn;
    			fn = tmp;
    		}

    		// Quick check to determine if target is callable, in the spec
    		// this throws a TypeError, but we will just return undefined.
    		if ( !isFunction( fn ) ) {
    			return undefined;
    		}

    		// Simulated bind
    		args = slice.call( arguments, 2 );
    		proxy = function() {
    			return fn.apply( context || this, args.concat( slice.call( arguments ) ) );
    		};

    		// Set the guid of unique handler to the same of original handler, so it can be removed
    		proxy.guid = fn.guid = fn.guid || jQuery.guid++;

    		return proxy;
    	};

    	jQuery.holdReady = function( hold ) {
    		if ( hold ) {
    			jQuery.readyWait++;
    		} else {
    			jQuery.ready( true );
    		}
    	};
    	jQuery.isArray = Array.isArray;
    	jQuery.parseJSON = JSON.parse;
    	jQuery.nodeName = nodeName;
    	jQuery.isFunction = isFunction;
    	jQuery.isWindow = isWindow;
    	jQuery.camelCase = camelCase;
    	jQuery.type = toType;

    	jQuery.now = Date.now;

    	jQuery.isNumeric = function( obj ) {

    		// As of jQuery 3.0, isNumeric is limited to
    		// strings and numbers (primitives or objects)
    		// that can be coerced to finite numbers (gh-2662)
    		var type = jQuery.type( obj );
    		return ( type === "number" || type === "string" ) &&

    			// parseFloat NaNs numeric-cast false positives ("")
    			// ...but misinterprets leading-number strings, particularly hex literals ("0x...")
    			// subtraction forces infinities to NaN
    			!isNaN( obj - parseFloat( obj ) );
    	};

    	jQuery.trim = function( text ) {
    		return text == null ?
    			"" :
    			( text + "" ).replace( rtrim, "$1" );
    	};




    	var

    		// Map over jQuery in case of overwrite
    		_jQuery = window.jQuery,

    		// Map over the $ in case of overwrite
    		_$ = window.$;

    	jQuery.noConflict = function( deep ) {
    		if ( window.$ === jQuery ) {
    			window.$ = _$;
    		}

    		if ( deep && window.jQuery === jQuery ) {
    			window.jQuery = _jQuery;
    		}

    		return jQuery;
    	};

    	// Expose jQuery and $ identifiers, even in AMD
    	// (trac-7102#comment:10, https://github.com/jquery/jquery/pull/557)
    	// and CommonJS for browser emulators (trac-13566)
    	if ( typeof noGlobal === "undefined" ) {
    		window.jQuery = window.$ = jQuery;
    	}




    	return jQuery;
    	} ); 
    } (jquery));

    var jqueryExports = jquery.exports;
    var $ = /*@__PURE__*/getDefaultExportFromCjs(jqueryExports);

    /*****************************************************************************
     * Copyright (c) 2023 Stephan Spengler
     *
     * The Train Valley 2 Resource Flow Visualiser is licensed
     * under the GNU General Public License version 3.
     *****************************************************************************/
    var TypedGraph = /** @class */ (function () {
        function TypedGraph() {
            this.graph = new graphlib$1.Graph();
            this.graph.setGraph({});
        }
        TypedGraph.prototype.node = function (name) {
            return this.graph.node(name);
        };
        TypedGraph.prototype.nodes = function () {
            return this.graph.nodes();
        };
        TypedGraph.prototype.setNode = function (name, label) {
            this.graph.setNode(name, label);
        };
        TypedGraph.prototype.edge = function (v, w) {
            if (w)
                return this.graph.edge(v, w);
            else
                return this.graph.edge(v);
        };
        TypedGraph.prototype.edges = function () {
            return this.graph.edges();
        };
        TypedGraph.prototype.setEdge = function (v, w, label) {
            this.graph.setEdge(v, w, label);
        };
        TypedGraph.prototype.predecessors = function (v) {
            return this.graph.predecessors(v) || [];
        };
        TypedGraph.prototype.successors = function (v) {
            return this.graph.successors(v) || [];
        };
        return TypedGraph;
    }());

    /*global module*/

    function Solution$2(tableau, evaluation, feasible, bounded) {
        this.feasible = feasible;
        this.evaluation = evaluation;
        this.bounded = bounded;
        this._tableau = tableau;
    }
    var Solution_1 = Solution$2;

    Solution$2.prototype.generateSolutionSet = function () {
        var solutionSet = {};

        var tableau = this._tableau;
        var varIndexByRow = tableau.varIndexByRow;
        var variablesPerIndex = tableau.variablesPerIndex;
        var matrix = tableau.matrix;
        var rhsColumn = tableau.rhsColumn;
        var lastRow = tableau.height - 1;
        var roundingCoeff = Math.round(1 / tableau.precision);

        for (var r = 1; r <= lastRow; r += 1) {
            var varIndex = varIndexByRow[r];
            var variable = variablesPerIndex[varIndex];
            if (variable === undefined || variable.isSlack === true) {
                continue;
            }

            var varValue = matrix[r][rhsColumn];
            solutionSet[variable.id] =
                Math.round((Number.EPSILON + varValue) * roundingCoeff) / roundingCoeff;
        }

        return solutionSet;
    };

    /*global module*/

    /*global require*/
    var Solution$1 = Solution_1;

    function MilpSolution$1(tableau, evaluation, feasible, bounded, branchAndCutIterations) {
        Solution$1.call(this, tableau, evaluation, feasible, bounded);
        this.iter = branchAndCutIterations;
    }
    var MilpSolution_1 = MilpSolution$1;
    MilpSolution$1.prototype = Object.create(Solution$1.prototype);
    MilpSolution$1.constructor = MilpSolution$1;

    /*global describe*/

    /*global require*/
    /*global module*/
    /*global it*/
    /*global console*/
    /*global process*/
    var Solution = Solution_1;
    var MilpSolution = MilpSolution_1;

    /*************************************************************
     * Class: Tableau
     * Description: Simplex tableau, holding a the tableau matrix
     *              and all the information necessary to perform
     *              the simplex algorithm
     * Agruments:
     *        precision: If we're solving a MILP, how tight
     *                   do we want to define an integer, given
     *                   that 20.000000000000001 is not an integer.
     *                   (defaults to 1e-8)
     **************************************************************/
    function Tableau$b(precision) {
        this.model = null;

        this.matrix = null;
        this.width = 0;
        this.height = 0;

        this.costRowIndex = 0;
        this.rhsColumn = 0;

        this.variablesPerIndex = [];
        this.unrestrictedVars = null;

        // Solution attributes
        this.feasible = true; // until proven guilty
        this.evaluation = 0;
        this.simplexIters = 0;

        this.varIndexByRow = null;
        this.varIndexByCol = null;

        this.rowByVarIndex = null;
        this.colByVarIndex = null;

        this.precision = precision || 1e-8;

        this.optionalObjectives = [];
        this.objectivesByPriority = {};

        this.savedState = null;

        this.availableIndexes = [];
        this.lastElementIndex = 0;

        this.variables = null;
        this.nVars = 0;

        this.bounded = true;
        this.unboundedVarIndex = null;

        this.branchAndCutIterations = 0;
    }
    var Tableau_1 = Tableau$b;

    Tableau$b.prototype.solve = function () {
        if (this.model.getNumberOfIntegerVariables() > 0) {
            this.branchAndCut();
        } else {
            this.simplex();
        }
        this.updateVariableValues();
        return this.getSolution();
    };

    function OptionalObjective(priority, nColumns) {
        this.priority = priority;
        this.reducedCosts = new Array(nColumns);
        for (var c = 0; c < nColumns; c += 1) {
            this.reducedCosts[c] = 0;
        }
    }

    OptionalObjective.prototype.copy = function () {
        var copy = new OptionalObjective(this.priority, this.reducedCosts.length);
        copy.reducedCosts = this.reducedCosts.slice();
        return copy;
    };

    Tableau$b.prototype.setOptionalObjective = function (priority, column, cost) {
        var objectiveForPriority = this.objectivesByPriority[priority];
        if (objectiveForPriority === undefined) {
            var nColumns = Math.max(this.width, column + 1);
            objectiveForPriority = new OptionalObjective(priority, nColumns);
            this.objectivesByPriority[priority] = objectiveForPriority;
            this.optionalObjectives.push(objectiveForPriority);
            this.optionalObjectives.sort(function (a, b) {
                return a.priority - b.priority;
            });
        }

        objectiveForPriority.reducedCosts[column] = cost;
    };

    //-------------------------------------------------------------------
    //-------------------------------------------------------------------
    Tableau$b.prototype.initialize = function (width, height, variables, unrestrictedVars) {
        this.variables = variables;
        this.unrestrictedVars = unrestrictedVars;

        this.width = width;
        this.height = height;


    // console.time("tableau_build");
        // BUILD AN EMPTY ARRAY OF THAT WIDTH
        var tmpRow = new Array(width);
        for (var i = 0; i < width; i++) {
            tmpRow[i] = 0;
        }

        // BUILD AN EMPTY TABLEAU
        this.matrix = new Array(height);
        for (var j = 0; j < height; j++) {
            this.matrix[j] = tmpRow.slice();
        }

    //
    // TODO: Benchmark This
    //this.matrix = new Array(height).fill(0).map(() => new Array(width).fill(0));

    // console.timeEnd("tableau_build");
    // console.log("height",height);
    // console.log("width",width);
    // console.log("------");
    // console.log("");


        this.varIndexByRow = new Array(this.height);
        this.varIndexByCol = new Array(this.width);

        this.varIndexByRow[0] = -1;
        this.varIndexByCol[0] = -1;

        this.nVars = width + height - 2;
        this.rowByVarIndex = new Array(this.nVars);
        this.colByVarIndex = new Array(this.nVars);

        this.lastElementIndex = this.nVars;
    };

    Tableau$b.prototype._resetMatrix = function () {
        var variables = this.model.variables;
        var constraints = this.model.constraints;

        var nVars = variables.length;
        var nConstraints = constraints.length;

        var v, varIndex;
        var costRow = this.matrix[0];
        var coeff = (this.model.isMinimization === true) ? -1 : 1;
        for (v = 0; v < nVars; v += 1) {
            var variable = variables[v];
            var priority = variable.priority;
            var cost = coeff * variable.cost;
            if (priority === 0) {
                costRow[v + 1] = cost;
            } else {
                this.setOptionalObjective(priority, v + 1, cost);
            }

            varIndex = variables[v].index;
            this.rowByVarIndex[varIndex] = -1;
            this.colByVarIndex[varIndex] = v + 1;
            this.varIndexByCol[v + 1] = varIndex;
        }

        var rowIndex = 1;
        for (var c = 0; c < nConstraints; c += 1) {
            var constraint = constraints[c];

            var constraintIndex = constraint.index;
            this.rowByVarIndex[constraintIndex] = rowIndex;
            this.colByVarIndex[constraintIndex] = -1;
            this.varIndexByRow[rowIndex] = constraintIndex;

            var t, term, column;
            var terms = constraint.terms;
            var nTerms = terms.length;
            var row = this.matrix[rowIndex++];
            if (constraint.isUpperBound) {
                for (t = 0; t < nTerms; t += 1) {
                    term = terms[t];
                    column = this.colByVarIndex[term.variable.index];
                    row[column] = term.coefficient;
                }

                row[0] = constraint.rhs;
            } else {
                for (t = 0; t < nTerms; t += 1) {
                    term = terms[t];
                    column = this.colByVarIndex[term.variable.index];
                    row[column] = -term.coefficient;
                }

                row[0] = -constraint.rhs;
            }
        }
    };

    //-------------------------------------------------------------------
    //-------------------------------------------------------------------
    Tableau$b.prototype.setModel = function (model) {
        this.model = model;

        var width = model.nVariables + 1;
        var height = model.nConstraints + 1;


        this.initialize(width, height, model.variables, model.unrestrictedVariables);
        this._resetMatrix();
        return this;
    };

    Tableau$b.prototype.getNewElementIndex = function () {
        if (this.availableIndexes.length > 0) {
            return this.availableIndexes.pop();
        }

        var index = this.lastElementIndex;
        this.lastElementIndex += 1;
        return index;
    };

    Tableau$b.prototype.density = function () {
        var density = 0;

        var matrix = this.matrix;
        for (var r = 0; r < this.height; r++) {
            var row = matrix[r];
            for (var c = 0; c < this.width; c++) {
                if (row[c] !== 0) {
                    density += 1;
                }
            }
        }

        return density / (this.height * this.width);
    };

    //-------------------------------------------------------------------
    //-------------------------------------------------------------------
    Tableau$b.prototype.setEvaluation = function () {
        // Rounding objective value
        var roundingCoeff = Math.round(1 / this.precision);
        var evaluation = this.matrix[this.costRowIndex][this.rhsColumn];
        var roundedEvaluation =
            Math.round((Number.EPSILON + evaluation) * roundingCoeff) / roundingCoeff;

        this.evaluation = roundedEvaluation;
        if (this.simplexIters === 0) {
            this.bestPossibleEval = roundedEvaluation;
        }
    };

    //-------------------------------------------------------------------
    //-------------------------------------------------------------------
    Tableau$b.prototype.getSolution = function () {
        var evaluation = (this.model.isMinimization === true) ?
            this.evaluation : -this.evaluation;

        if (this.model.getNumberOfIntegerVariables() > 0) {
            return new MilpSolution(this, evaluation, this.feasible, this.bounded, this.branchAndCutIterations);
        } else {
            return new Solution(this, evaluation, this.feasible, this.bounded);
        }
    };

    /*global describe*/

    /*global require*/
    /*global module*/
    /*global it*/
    /*global console*/
    /*global process*/

    var Tableau$a = Tableau_1;

    //-------------------------------------------------------------------
    // Function: solve
    // Detail: Main function, linear programming solver
    //-------------------------------------------------------------------
    Tableau$a.prototype.simplex = function () {
        // Bounded until proven otherwise
        this.bounded = true;

        // Execute Phase 1 to obtain a Basic Feasible Solution (BFS)
        this.phase1();

        // Execute Phase 2
        if (this.feasible === true) {
            // Running simplex on Initial Basic Feasible Solution (BFS)
            // N.B current solution is feasible
            this.phase2();
        }

        return this;
    };

    //-------------------------------------------------------------------
    // Description: Convert a non standard form tableau
    //              to a standard form tableau by eliminating
    //              all negative values in the Right Hand Side (RHS)
    //              This results in a Basic Feasible Solution (BFS)
    //
    //-------------------------------------------------------------------
    Tableau$a.prototype.phase1 = function () {
        var debugCheckForCycles = this.model.checkForCycles;
        var varIndexesCycle = [];

        var matrix = this.matrix;
        var rhsColumn = this.rhsColumn;
        var lastColumn = this.width - 1;
        var lastRow = this.height - 1;

        var unrestricted;
        var iterations = 0;

        while (true) {
            // ******************************************
            // ** PHASE 1 - STEP  1 : FIND PIVOT ROW **
            //
            // Selecting leaving variable (feasibility condition):
            // Basic variable with most negative value
            //
            // ******************************************
            var leavingRowIndex = 0;
            var rhsValue = -this.precision;
            for (var r = 1; r <= lastRow; r++) {
                unrestricted = this.unrestrictedVars[this.varIndexByRow[r]] === true;
                
                //
                // *Don't think this does anything...
                //
                //if (unrestricted) {
                //    continue;
                //}

                var value = matrix[r][rhsColumn];
                if (value < rhsValue) {
                    rhsValue = value;
                    leavingRowIndex = r;
                }
            }

            // If nothing is strictly smaller than 0; we're done with phase 1.
            if (leavingRowIndex === 0) {
                // Feasible, champagne!
                this.feasible = true;
                return iterations;
            }


            // ******************************************
            // ** PHASE 1 - STEP  2 : FIND PIVOT COLUMN **
            //
            //
            // ******************************************
            // Selecting entering variable
            var enteringColumn = 0;
            var maxQuotient = -Infinity;
            var costRow = matrix[0];
            var leavingRow = matrix[leavingRowIndex];
            for (var c = 1; c <= lastColumn; c++) {
                var coefficient = leavingRow[c];
                //
                // *Don't think this does anything...
                //
                //if (-this.precision < coefficient && coefficient < this.precision) {
                //    continue;
                //}
                //

                unrestricted = this.unrestrictedVars[this.varIndexByCol[c]] === true;
                if (unrestricted || coefficient < -this.precision) {
                    var quotient = -costRow[c] / coefficient;
                    if (maxQuotient < quotient) {
                        maxQuotient = quotient;
                        enteringColumn = c;
                    }
                }
            }

            if (enteringColumn === 0) {
                // Not feasible
                this.feasible = false;
                return iterations;
            }

            if(debugCheckForCycles){
                varIndexesCycle.push([this.varIndexByRow[leavingRowIndex], this.varIndexByCol[enteringColumn]]);

                var cycleData = this.checkForCycles(varIndexesCycle);
                if(cycleData.length > 0){

                    this.model.messages.push("Cycle in phase 1");
                    this.model.messages.push("Start :"+ cycleData[0]);
                    this.model.messages.push("Length :"+ cycleData[1]);

                    this.feasible = false;
                    return iterations;
                    
                }
            }

            this.pivot(leavingRowIndex, enteringColumn);
            iterations += 1;
        }
    };

    //-------------------------------------------------------------------
    // Description: Apply simplex to obtain optimal solution
    //              used as phase2 of the simplex
    //
    //-------------------------------------------------------------------
    Tableau$a.prototype.phase2 = function () {
        var debugCheckForCycles = this.model.checkForCycles;
        var varIndexesCycle = [];

        var matrix = this.matrix;
        var rhsColumn = this.rhsColumn;
        var lastColumn = this.width - 1;
        var lastRow = this.height - 1;

        var precision = this.precision;
        var nOptionalObjectives = this.optionalObjectives.length;
        var optionalCostsColumns = null;

        var iterations = 0;
        var reducedCost, unrestricted;

        while (true) {
            var costRow = matrix[this.costRowIndex];

            // Selecting entering variable (optimality condition)
            if (nOptionalObjectives > 0) {
                optionalCostsColumns = [];
            }

            var enteringColumn = 0;
            var enteringValue = precision;
            var isReducedCostNegative = false;
            for (var c = 1; c <= lastColumn; c++) {
                reducedCost = costRow[c];
                unrestricted = this.unrestrictedVars[this.varIndexByCol[c]] === true;

                if (nOptionalObjectives > 0 && -precision < reducedCost && reducedCost < precision) {
                    optionalCostsColumns.push(c);
                    continue;
                }

                if (unrestricted && reducedCost < 0) {
                    if (-reducedCost > enteringValue) {
                        enteringValue = -reducedCost;
                        enteringColumn = c;
                        isReducedCostNegative = true;
                    }
                    continue;
                }

                if (reducedCost > enteringValue) {
                    enteringValue = reducedCost;
                    enteringColumn = c;
                    isReducedCostNegative = false;
                }
            }

            if (nOptionalObjectives > 0) {
                // There exist optional improvable objectives
                var o = 0;
                while (enteringColumn === 0 && optionalCostsColumns.length > 0 && o < nOptionalObjectives) {
                    var optionalCostsColumns2 = [];
                    var reducedCosts = this.optionalObjectives[o].reducedCosts;

                    enteringValue = precision;

                    for (var i = 0; i < optionalCostsColumns.length; i++) {
                        c = optionalCostsColumns[i];

                        reducedCost = reducedCosts[c];
                        unrestricted = this.unrestrictedVars[this.varIndexByCol[c]] === true;

                        if (-precision < reducedCost && reducedCost < precision) {
                            optionalCostsColumns2.push(c);
                            continue;
                        }

                        if (unrestricted && reducedCost < 0) {
                            if (-reducedCost > enteringValue) {
                                enteringValue = -reducedCost;
                                enteringColumn = c;
                                isReducedCostNegative = true;
                            }
                            continue;
                        }

                        if (reducedCost > enteringValue) {
                            enteringValue = reducedCost;
                            enteringColumn = c;
                            isReducedCostNegative = false;
                        }
                    }
                    optionalCostsColumns = optionalCostsColumns2;
                    o += 1;
                }
            }


            // If no entering column could be found we're done with phase 2.
            if (enteringColumn === 0) {
                this.setEvaluation();
                this.simplexIters += 1;
                return iterations;
            }

            // Selecting leaving variable
            var leavingRow = 0;
            var minQuotient = Infinity;

            this.varIndexByRow;

            for (var r = 1; r <= lastRow; r++) {
                var row = matrix[r];
                var rhsValue = row[rhsColumn];
                var colValue = row[enteringColumn];

                if (-precision < colValue && colValue < precision) {
                    continue;
                }

                if (colValue > 0 && precision > rhsValue && rhsValue > -precision) {
                    minQuotient = 0;
                    leavingRow = r;
                    break;
                }

                var quotient = isReducedCostNegative ? -rhsValue / colValue : rhsValue / colValue;
                if (quotient > precision && minQuotient > quotient) {
                    minQuotient = quotient;
                    leavingRow = r;
                }
            }

            if (minQuotient === Infinity) {
                // optimal value is -Infinity
                this.evaluation = -Infinity;
                this.bounded = false;
                this.unboundedVarIndex = this.varIndexByCol[enteringColumn];
                return iterations;
            }

            if(debugCheckForCycles){
                varIndexesCycle.push([this.varIndexByRow[leavingRow], this.varIndexByCol[enteringColumn]]);

                var cycleData = this.checkForCycles(varIndexesCycle);
                if(cycleData.length > 0){

                    this.model.messages.push("Cycle in phase 2");
                    this.model.messages.push("Start :"+ cycleData[0]);
                    this.model.messages.push("Length :"+ cycleData[1]);

                    this.feasible = false;
                    return iterations;
                }
            }

            this.pivot(leavingRow, enteringColumn, true);
            iterations += 1;
        }
    };

    // Array holding the column indexes for which the value is not null
    // on the pivot row
    // Shared by all tableaux for smaller overhead and lower memory usage
    var nonZeroColumns = [];


    //-------------------------------------------------------------------
    // Description: Execute pivot operations over a 2d array,
    //          on a given row, and column
    //
    //-------------------------------------------------------------------
    Tableau$a.prototype.pivot = function (pivotRowIndex, pivotColumnIndex) {
        var matrix = this.matrix;

        var quotient = matrix[pivotRowIndex][pivotColumnIndex];

        var lastRow = this.height - 1;
        var lastColumn = this.width - 1;

        var leavingBasicIndex = this.varIndexByRow[pivotRowIndex];
        var enteringBasicIndex = this.varIndexByCol[pivotColumnIndex];

        this.varIndexByRow[pivotRowIndex] = enteringBasicIndex;
        this.varIndexByCol[pivotColumnIndex] = leavingBasicIndex;

        this.rowByVarIndex[enteringBasicIndex] = pivotRowIndex;
        this.rowByVarIndex[leavingBasicIndex] = -1;

        this.colByVarIndex[enteringBasicIndex] = -1;
        this.colByVarIndex[leavingBasicIndex] = pivotColumnIndex;

        // Divide everything in the target row by the element @
        // the target column
        var pivotRow = matrix[pivotRowIndex];
        var nNonZeroColumns = 0;
        for (var c = 0; c <= lastColumn; c++) {
            if (!(pivotRow[c] >= -1e-16 && pivotRow[c] <= 1e-16)) {
                pivotRow[c] /= quotient;
                nonZeroColumns[nNonZeroColumns] = c;
                nNonZeroColumns += 1;
            } else {
                pivotRow[c] = 0;
            }
        }
        pivotRow[pivotColumnIndex] = 1 / quotient;

        // for every row EXCEPT the pivot row,
        // set the value in the pivot column = 0 by
        // multiplying the value of all elements in the objective
        // row by ... yuck... just look below; better explanation later
        var coefficient, i, v0;
        this.precision;
        
        // //////////////////////////////////////
        //
        // This is step 2 of the pivot function.
        // It is, by far, the most expensive piece of
        // this whole process where the code can be optimized (faster code)
        // without changing the whole algorithm (fewer cycles)
        //
        // 1.) For every row but the pivot row
        // 2.) Update each column to 
        //    a.) itself
        //        less
        //    b.) active-row's pivot column
        //        times
        //    c.) whatever-the-hell this is: nonZeroColumns[i]
        // 
        // //////////////////////////////////////
        // console.time("step-2");
        for (var r = 0; r <= lastRow; r++) {
            if (r !== pivotRowIndex) {
                //if(1 === 1){
                if(!(matrix[r][pivotColumnIndex] >= -1e-16 && matrix[r][pivotColumnIndex] <= 1e-16)){
                //if((matrix[r][pivotColumnIndex] !== 0)){
                    // Set reference to the row we're working on
                    //
                    var row = matrix[r];

                    // Catch the coefficient that we're going to end up dividing everything by
                    coefficient = row[pivotColumnIndex];
                    
                    // No point Burning Cycles if
                    // Zero to the thing
                    if (!(coefficient >= -1e-16 && coefficient <= 1e-16)) {
                        for (i = 0; i < nNonZeroColumns; i++) {
                            c = nonZeroColumns[i];
                            // No point in doing math if you're just adding
                            // Zero to the thing
                            v0 = pivotRow[c];
                            if (!(v0 >= -1e-16 && v0 <= 1e-16)) {
                                row[c] = row[c] - coefficient * v0;
                            } else {
                                if(v0 !== 0){
                                    pivotRow[c] = 0;
                                }
                            }
                        }

                        row[pivotColumnIndex] = -coefficient / quotient;
                    } else {
                        if(coefficient !== 0){
                            row[pivotColumnIndex] = 0;
                        }
                    }
                }
            }
        }
        // console.timeEnd("step-2");

        var nOptionalObjectives = this.optionalObjectives.length;
        if (nOptionalObjectives > 0) {
            for (var o = 0; o < nOptionalObjectives; o += 1) {
                var reducedCosts = this.optionalObjectives[o].reducedCosts;
                coefficient = reducedCosts[pivotColumnIndex];
                if (coefficient !== 0) {
                    for (i = 0; i < nNonZeroColumns; i++) {
                        c = nonZeroColumns[i];
                        v0 = pivotRow[c];
                        if (v0 !== 0) {
                            reducedCosts[c] = reducedCosts[c] - coefficient * v0;
                        }
                    }

                    reducedCosts[pivotColumnIndex] = -coefficient / quotient;
                }
            }
        }
    };



    Tableau$a.prototype.checkForCycles = function (varIndexes) {
        for (var e1 = 0; e1 < varIndexes.length - 1; e1++) {
            for (var e2 = e1 + 1; e2 < varIndexes.length; e2++) {
                var elt1 = varIndexes[e1];
                var elt2 = varIndexes[e2];
                if (elt1[0] === elt2[0] && elt1[1] === elt2[1]) {
                    if (e2 - e1 > varIndexes.length - e2) {
                        break;
                    }
                    var cycleFound = true;
                    for (var i = 1; i < e2 - e1; i++) {
                        var tmp1 = varIndexes[e1+i];
                        var tmp2 = varIndexes[e2+i];
                        if(tmp1[0] !== tmp2[0] || tmp1[1] !== tmp2[1]) {
                            cycleFound = false;
                            break;
                        }
                    }
                    if (cycleFound) {
                        return [e1, e2 - e1];
                    }
                }
            }
        }
        return [];
    };

    /*global describe*/

    /*global require*/
    /*global module*/
    /*global it*/
    /*global console*/
    /*global process*/

    //-------------------------------------------------------------------
    //-------------------------------------------------------------------
    function Variable$2(id, cost, index, priority) {
        this.id = id;
        this.cost = cost;
        this.index = index;
        this.value = 0;
        this.priority = priority;
    }

    function IntegerVariable$1(id, cost, index, priority) {
        Variable$2.call(this, id, cost, index, priority);
    }
    IntegerVariable$1.prototype.isInteger = true;

    function SlackVariable$1(id, index) {
        Variable$2.call(this, id, 0, index, 0);
    }
    SlackVariable$1.prototype.isSlack = true;

    //-------------------------------------------------------------------
    //-------------------------------------------------------------------
    function Term$1(variable, coefficient) {
        this.variable = variable;
        this.coefficient = coefficient;
    }

    function createRelaxationVariable(model, weight, priority) {
        if (priority === 0 || priority === "required") {
            return null;
        }

        weight = weight || 1;
        priority = priority || 1;

        if (model.isMinimization === false) {
            weight = -weight;
        }

        return model.addVariable(weight, "r" + (model.relaxationIndex++), false, false, priority);
    }

    //-------------------------------------------------------------------
    //-------------------------------------------------------------------
    function Constraint$2(rhs, isUpperBound, index, model) {
        this.slack = new SlackVariable$1("s" + index, index);
        this.index = index;
        this.model = model;
        this.rhs = rhs;
        this.isUpperBound = isUpperBound;

        this.terms = [];
        this.termsByVarIndex = {};

        // Error variable in case the constraint is relaxed
        this.relaxation = null;
    }

    Constraint$2.prototype.addTerm = function (coefficient, variable) {
        var varIndex = variable.index;
        var term = this.termsByVarIndex[varIndex];
        if (term === undefined) {
            // No term for given variable
            term = new Term$1(variable, coefficient);
            this.termsByVarIndex[varIndex] = term;
            this.terms.push(term);
            if (this.isUpperBound === true) {
                coefficient = -coefficient;
            }
            this.model.updateConstraintCoefficient(this, variable, coefficient);
        } else {
            // Term for given variable already exists
            // updating its coefficient
            var newCoefficient = term.coefficient + coefficient;
            this.setVariableCoefficient(newCoefficient, variable);
        }

        return this;
    };

    Constraint$2.prototype.removeTerm = function (term) {
        // TODO
        return this;
    };

    Constraint$2.prototype.setRightHandSide = function (newRhs) {
        if (newRhs !== this.rhs) {
            var difference = newRhs - this.rhs;
            if (this.isUpperBound === true) {
                difference = -difference;
            }

            this.rhs = newRhs;
            this.model.updateRightHandSide(this, difference);
        }

        return this;
    };

    Constraint$2.prototype.setVariableCoefficient = function (newCoefficient, variable) {
        var varIndex = variable.index;
        if (varIndex === -1) {
            console.warn("[Constraint.setVariableCoefficient] Trying to change coefficient of inexistant variable.");
            return;
        }

        var term = this.termsByVarIndex[varIndex];
        if (term === undefined) {
            // No term for given variable
            this.addTerm(newCoefficient, variable);
        } else {
            // Term for given variable already exists
            // updating its coefficient if changed
            if (newCoefficient !== term.coefficient) {
                var difference = newCoefficient - term.coefficient;
                if (this.isUpperBound === true) {
                    difference = -difference;
                }

                term.coefficient = newCoefficient;
                this.model.updateConstraintCoefficient(this, variable, difference);
            }
        }

        return this;
    };

    Constraint$2.prototype.relax = function (weight, priority) {
        this.relaxation = createRelaxationVariable(this.model, weight, priority);
        this._relax(this.relaxation);
    };

    Constraint$2.prototype._relax = function (relaxationVariable) {
        if (relaxationVariable === null) {
            // Relaxation variable not created, priority was probably "required"
            return;
        }

        if (this.isUpperBound) {
            this.setVariableCoefficient(-1, relaxationVariable);
        } else {
            this.setVariableCoefficient(1, relaxationVariable);
        }
    };

    //-------------------------------------------------------------------
    //-------------------------------------------------------------------
    function Equality$1(constraintUpper, constraintLower) {
        this.upperBound = constraintUpper;
        this.lowerBound = constraintLower;
        this.model = constraintUpper.model;
        this.rhs = constraintUpper.rhs;
        this.relaxation = null;
    }

    Equality$1.prototype.isEquality = true;

    Equality$1.prototype.addTerm = function (coefficient, variable) {
        this.upperBound.addTerm(coefficient, variable);
        this.lowerBound.addTerm(coefficient, variable);
        return this;
    };

    Equality$1.prototype.removeTerm = function (term) {
        this.upperBound.removeTerm(term);
        this.lowerBound.removeTerm(term);
        return this;
    };

    Equality$1.prototype.setRightHandSide = function (rhs) {
        this.upperBound.setRightHandSide(rhs);
        this.lowerBound.setRightHandSide(rhs);
        this.rhs = rhs;
    };

    Equality$1.prototype.relax = function (weight, priority) {
        this.relaxation = createRelaxationVariable(this.model, weight, priority);
        this.upperBound.relaxation = this.relaxation;
        this.upperBound._relax(this.relaxation);
        this.lowerBound.relaxation = this.relaxation;
        this.lowerBound._relax(this.relaxation);
    };


    var expressions$2 = {
        Constraint: Constraint$2,
        Variable: Variable$2,
        IntegerVariable: IntegerVariable$1,
        SlackVariable: SlackVariable$1,
        Equality: Equality$1,
        Term: Term$1
    };

    /*global require*/

    var Tableau$9 = Tableau_1;
    var SlackVariable = expressions$2.SlackVariable;

    Tableau$9.prototype.addCutConstraints = function (cutConstraints) {
        var nCutConstraints = cutConstraints.length;

        var height = this.height;
        var heightWithCuts = height + nCutConstraints;

        // Adding rows to hold cut constraints
        for (var h = height; h < heightWithCuts; h += 1) {
            if (this.matrix[h] === undefined) {
                this.matrix[h] = this.matrix[h - 1].slice();
            }
        }

        // Adding cut constraints
        this.height = heightWithCuts;
        this.nVars = this.width + this.height - 2;

        var c;
        var lastColumn = this.width - 1;
        for (var i = 0; i < nCutConstraints; i += 1) {
            var cut = cutConstraints[i];

            // Constraint row index
            var r = height + i;

            var sign = (cut.type === "min") ? -1 : 1;

            // Variable on which the cut is applied
            var varIndex = cut.varIndex;
            var varRowIndex = this.rowByVarIndex[varIndex];
            var constraintRow = this.matrix[r];
            if (varRowIndex === -1) {
                // Variable is non basic
                constraintRow[this.rhsColumn] = sign * cut.value;
                for (c = 1; c <= lastColumn; c += 1) {
                    constraintRow[c] = 0;
                }
                constraintRow[this.colByVarIndex[varIndex]] = sign;
            } else {
                // Variable is basic
                var varRow = this.matrix[varRowIndex];
                var varValue = varRow[this.rhsColumn];
                constraintRow[this.rhsColumn] = sign * (cut.value - varValue);
                for (c = 1; c <= lastColumn; c += 1) {
                    constraintRow[c] = -sign * varRow[c];
                }
            }

            // Creating slack variable
            var slackVarIndex = this.getNewElementIndex();
            this.varIndexByRow[r] = slackVarIndex;
            this.rowByVarIndex[slackVarIndex] = r;
            this.colByVarIndex[slackVarIndex] = -1;
            this.variablesPerIndex[slackVarIndex] = new SlackVariable("s"+slackVarIndex, slackVarIndex);
            this.nVars += 1;
        }
    };

    Tableau$9.prototype._addLowerBoundMIRCut = function(rowIndex) {

    	if(rowIndex === this.costRowIndex) {
    		//console.log("! IN MIR CUTS : The index of the row corresponds to the cost row. !");
    		return false;
    	}

    	this.model;
    	var matrix = this.matrix;

    	var intVar = this.variablesPerIndex[this.varIndexByRow[rowIndex]];
    	if (!intVar.isInteger) {
    		return false;
        }

    	var d = matrix[rowIndex][this.rhsColumn];
    	var frac_d = d - Math.floor(d);

    	if (frac_d < this.precision || 1 - this.precision < frac_d) {
    		return false;
        }

    	//Adding a row
    	var r = this.height;
    	matrix[r] = matrix[r - 1].slice();
    	this.height += 1;

    	// Creating slack variable
    	this.nVars += 1;
    	var slackVarIndex = this.getNewElementIndex();
    	this.varIndexByRow[r] = slackVarIndex;
    	this.rowByVarIndex[slackVarIndex] = r;
    	this.colByVarIndex[slackVarIndex] = -1;
    	this.variablesPerIndex[slackVarIndex] = new SlackVariable("s"+slackVarIndex, slackVarIndex);

    	matrix[r][this.rhsColumn] = Math.floor(d);

    	for (var colIndex = 1; colIndex < this.varIndexByCol.length; colIndex += 1) {
    		var variable = this.variablesPerIndex[this.varIndexByCol[colIndex]];

    		if (!variable.isInteger) {
    			matrix[r][colIndex] = Math.min(0, matrix[rowIndex][colIndex] / (1 - frac_d));
    		} else {
    			var coef = matrix[rowIndex][colIndex];
    			var termCoeff = Math.floor(coef)+Math.max(0, coef - Math.floor(coef) - frac_d) / (1 - frac_d);
    			matrix[r][colIndex] = termCoeff;
    		}
    	}

    	for(var c = 0; c < this.width; c += 1) {
    		matrix[r][c] -= matrix[rowIndex][c];
    	}

    	return true;
    };

    Tableau$9.prototype._addUpperBoundMIRCut = function(rowIndex) {

    	if (rowIndex === this.costRowIndex) {
    		//console.log("! IN MIR CUTS : The index of the row corresponds to the cost row. !");
    		return false;
    	}

    	this.model;
    	var matrix = this.matrix;

    	var intVar = this.variablesPerIndex[this.varIndexByRow[rowIndex]];
    	if (!intVar.isInteger) {
    		return false;
        }

    	var b = matrix[rowIndex][this.rhsColumn];
    	var f = b - Math.floor(b);

    	if (f < this.precision || 1 - this.precision < f) {
    		return false;
        }

    	//Adding a row
    	var r = this.height;
    	matrix[r] = matrix[r - 1].slice();
    	this.height += 1;

    	// Creating slack variable
        
    	this.nVars += 1;
    	var slackVarIndex = this.getNewElementIndex();
    	this.varIndexByRow[r] = slackVarIndex;
    	this.rowByVarIndex[slackVarIndex] = r;
    	this.colByVarIndex[slackVarIndex] = -1;
    	this.variablesPerIndex[slackVarIndex] = new SlackVariable("s"+slackVarIndex, slackVarIndex);

    	matrix[r][this.rhsColumn] = -f;


    	for(var colIndex = 1; colIndex < this.varIndexByCol.length; colIndex += 1) {
    		var variable = this.variablesPerIndex[this.varIndexByCol[colIndex]];

    		var aj = matrix[rowIndex][colIndex];
    		var fj = aj - Math.floor(aj);

    		if(variable.isInteger) {
    			if(fj <= f) {
    				matrix[r][colIndex] = -fj;
                } else {
    				matrix[r][colIndex] = -(1 - fj) * f / fj;
                }
    		} else {
    			if (aj >= 0) {
    				matrix[r][colIndex] = -aj;
                } else {
    				matrix[r][colIndex] = aj * f / (1 - f);
                }
    		}
    	}

    	return true;
    };


    //
    // THIS MAKES SOME MILP PROBLEMS PROVIDE INCORRECT
    // ANSWERS...
    //
    // QUICK FIX: MAKE THE FUNCTION EMPTY...
    //
    Tableau$9.prototype.applyMIRCuts = function () {
        
        // var nRows = this.height;
        // for (var cst = 0; cst < nRows; cst += 1) {
        //    this._addUpperBoundMIRCut(cst);
        // }


        // // nRows = tableau.height;
        // for (cst = 0; cst < nRows; cst += 1) {
        //    this._addLowerBoundMIRCut(cst);
        // }
        
    };

    /*global require*/

    /*global console*/
    var Tableau$8 = Tableau_1;

    //-------------------------------------------------------------------
    //-------------------------------------------------------------------
    Tableau$8.prototype._putInBase = function (varIndex) {
        // Is varIndex in the base?
        var r = this.rowByVarIndex[varIndex];
        if (r === -1) {
            // Outside the base
            // pivoting to take it out
            var c = this.colByVarIndex[varIndex];

            // Selecting pivot row
            // (Any row with coefficient different from 0)
            for (var r1 = 1; r1 < this.height; r1 += 1) {
                var coefficient = this.matrix[r1][c];
                if (coefficient < -this.precision || this.precision < coefficient) {
                    r = r1;
                    break;
                }
            }

            this.pivot(r, c);
        }

        return r;
    };

    Tableau$8.prototype._takeOutOfBase = function (varIndex) {
        // Is varIndex in the base?
        var c = this.colByVarIndex[varIndex];
        if (c === -1) {
            // Inside the base
            // pivoting to take it out
            var r = this.rowByVarIndex[varIndex];

            // Selecting pivot column
            // (Any column with coefficient different from 0)
            var pivotRow = this.matrix[r];
            for (var c1 = 1; c1 < this.height; c1 += 1) {
                var coefficient = pivotRow[c1];
                if (coefficient < -this.precision || this.precision < coefficient) {
                    c = c1;
                    break;
                }
            }

            this.pivot(r, c);
        }

        return c;
    };

    Tableau$8.prototype.updateVariableValues = function () {
        var nVars = this.variables.length;
        var roundingCoeff = Math.round(1 / this.precision);
        for (var v = 0; v < nVars; v += 1) {
            var variable = this.variables[v];
            var varIndex = variable.index;

            var r = this.rowByVarIndex[varIndex];
            if (r === -1) {
                // Variable is non basic
                variable.value = 0;
            } else {
                // Variable is basic
                var varValue = this.matrix[r][this.rhsColumn];
                variable.value = Math.round((varValue + Number.EPSILON) * roundingCoeff) / roundingCoeff;
            }
        }
    };

    Tableau$8.prototype.updateRightHandSide = function (constraint, difference) {
        // Updates RHS of given constraint
        var lastRow = this.height - 1;
        var constraintRow = this.rowByVarIndex[constraint.index];
        if (constraintRow === -1) {
            // Slack is not in base
            var slackColumn = this.colByVarIndex[constraint.index];

            // Upading all the RHS values
            for (var r = 0; r <= lastRow; r += 1) {
                var row = this.matrix[r];
                row[this.rhsColumn] -= difference * row[slackColumn];
            }

            var nOptionalObjectives = this.optionalObjectives.length;
            if (nOptionalObjectives > 0) {
                for (var o = 0; o < nOptionalObjectives; o += 1) {
                    var reducedCosts = this.optionalObjectives[o].reducedCosts;
                    reducedCosts[this.rhsColumn] -= difference * reducedCosts[slackColumn];
                }
            }
        } else {
            // Slack variable of constraint is in base
            // Updating RHS with the difference between the old and the new one
            this.matrix[constraintRow][this.rhsColumn] -= difference;
        }
    };

    Tableau$8.prototype.updateConstraintCoefficient = function (constraint, variable, difference) {
        // Updates variable coefficient within a constraint
        if (constraint.index === variable.index) {
            throw new Error("[Tableau.updateConstraintCoefficient] constraint index should not be equal to variable index !");
        }

        var r = this._putInBase(constraint.index);

        var colVar = this.colByVarIndex[variable.index];
        if (colVar === -1) {
            var rowVar = this.rowByVarIndex[variable.index];
            for (var c = 0; c < this.width; c += 1){
                this.matrix[r][c] += difference * this.matrix[rowVar][c];
            }
        } else {
            this.matrix[r][colVar] -= difference;
        }
    };

    Tableau$8.prototype.updateCost = function (variable, difference) {
        // Updates variable coefficient within the objective function
        var varIndex = variable.index;
        var lastColumn = this.width - 1;
        var varColumn = this.colByVarIndex[varIndex];
        if (varColumn === -1) {
            // Variable is in base
            var variableRow = this.matrix[this.rowByVarIndex[varIndex]];

            var c;
            if (variable.priority === 0) {
                var costRow = this.matrix[0];

                // Upading all the reduced costs
                for (c = 0; c <= lastColumn; c += 1) {
                    costRow[c] += difference * variableRow[c];
                }
            } else {
                var reducedCosts = this.objectivesByPriority[variable.priority].reducedCosts;
                for (c = 0; c <= lastColumn; c += 1) {
                    reducedCosts[c] += difference * variableRow[c];
                }
            }
        } else {
            // Variable is not in the base
            // Updating coefficient with difference
            this.matrix[0][varColumn] -= difference;
        }
    };

    Tableau$8.prototype.addConstraint = function (constraint) {
        // Adds a constraint to the tableau
        var sign = constraint.isUpperBound ? 1 : -1;
        var lastRow = this.height;

        var constraintRow = this.matrix[lastRow];
        if (constraintRow === undefined) {
            constraintRow = this.matrix[0].slice();
            this.matrix[lastRow] = constraintRow;
        }

        // Setting all row cells to 0
        var lastColumn = this.width - 1;
        for (var c = 0; c <= lastColumn; c += 1) {
            constraintRow[c] = 0;
        }

        // Initializing RHS
        constraintRow[this.rhsColumn] = sign * constraint.rhs;

        var terms = constraint.terms;
        var nTerms = terms.length;
        for (var t = 0; t < nTerms; t += 1) {
            var term = terms[t];
            var coefficient = term.coefficient;
            var varIndex = term.variable.index;

            var varRowIndex = this.rowByVarIndex[varIndex];
            if (varRowIndex === -1) {
                // Variable is non basic
                constraintRow[this.colByVarIndex[varIndex]] += sign * coefficient;
            } else {
                // Variable is basic
                var varRow = this.matrix[varRowIndex];
                varRow[this.rhsColumn];
                for (c = 0; c <= lastColumn; c += 1) {
                    constraintRow[c] -= sign * coefficient * varRow[c];
                }
            }
        }
        // Creating slack variable
        var slackIndex = constraint.index;
        this.varIndexByRow[lastRow] = slackIndex;
        this.rowByVarIndex[slackIndex] = lastRow;
        this.colByVarIndex[slackIndex] = -1;

        this.height += 1;
    };

    Tableau$8.prototype.removeConstraint = function (constraint) {
        var slackIndex = constraint.index;
        var lastRow = this.height - 1;

        // Putting the constraint's slack in the base
        var r = this._putInBase(slackIndex);

        // Removing constraint
        // by putting the corresponding row at the bottom of the matrix
        // and virtually reducing the height of the matrix by 1
        var tmpRow = this.matrix[lastRow];
        this.matrix[lastRow] = this.matrix[r];
        this.matrix[r] = tmpRow;

        // Removing associated slack variable from basic variables
        this.varIndexByRow[r] = this.varIndexByRow[lastRow];
        this.varIndexByRow[lastRow] = -1;
        this.rowByVarIndex[slackIndex] = -1;

        // Putting associated slack variable index in index manager
        this.availableIndexes[this.availableIndexes.length] = slackIndex;

        constraint.slack.index = -1;

        this.height -= 1;
    };

    Tableau$8.prototype.addVariable = function (variable) {
        // Adds a variable to the tableau
        // var sign = constraint.isUpperBound ? 1 : -1;

        var lastRow = this.height - 1;
        var lastColumn = this.width;
        var cost = this.model.isMinimization === true ? -variable.cost : variable.cost;
        var priority = variable.priority;

        // Setting reduced costs
        var nOptionalObjectives = this.optionalObjectives.length;
        if (nOptionalObjectives > 0) {
            for (var o = 0; o < nOptionalObjectives; o += 1) {
                this.optionalObjectives[o].reducedCosts[lastColumn] = 0;
            }
        }

        if (priority === 0) {
            this.matrix[0][lastColumn] = cost;
        } else {
            this.setOptionalObjective(priority, lastColumn, cost);
            this.matrix[0][lastColumn] = 0;
        }

        // Setting all other column cells to 0
        for (var r = 1; r <= lastRow; r += 1) {
            this.matrix[r][lastColumn] = 0;
        }

        // Adding variable to trackers
        var varIndex = variable.index;
        this.varIndexByCol[lastColumn] = varIndex;

        this.rowByVarIndex[varIndex] = -1;
        this.colByVarIndex[varIndex] = lastColumn;

        this.width += 1;
    };


    Tableau$8.prototype.removeVariable = function (variable) {
        var varIndex = variable.index;

        // Putting the variable out of the base
        var c = this._takeOutOfBase(varIndex);
        var lastColumn = this.width - 1;
        if (c !== lastColumn) {
            var lastRow = this.height - 1;
            for (var r = 0; r <= lastRow; r += 1) {
                var row = this.matrix[r];
                row[c] = row[lastColumn];
            }

            var nOptionalObjectives = this.optionalObjectives.length;
            if (nOptionalObjectives > 0) {
                for (var o = 0; o < nOptionalObjectives; o += 1) {
                    var reducedCosts = this.optionalObjectives[o].reducedCosts;
                    reducedCosts[c] = reducedCosts[lastColumn];
                }
            }

            var switchVarIndex = this.varIndexByCol[lastColumn];
            this.varIndexByCol[c] = switchVarIndex;
            this.colByVarIndex[switchVarIndex] = c;
        }

        // Removing variable from non basic variables
        this.varIndexByCol[lastColumn] = -1;
        this.colByVarIndex[varIndex] = -1;

        // Adding index into index manager
        this.availableIndexes[this.availableIndexes.length] = varIndex;

        variable.index = -1;

        this.width -= 1;
    };

    /*global require*/

    /*global console*/
    var Tableau$7 = Tableau_1;

    //-------------------------------------------------------------------
    // Description: Display a tableau matrix
    //              and additional tableau information
    //
    //-------------------------------------------------------------------
    Tableau$7.prototype.log = function (message, force) {

        console.log("****", message, "****");
        console.log("Nb Variables", this.width - 1);
        console.log("Nb Constraints", this.height - 1);
        // console.log("Variable Ids", this.variablesPerIndex);
        console.log("Basic Indexes", this.varIndexByRow);
        console.log("Non Basic Indexes", this.varIndexByCol);
        console.log("Rows", this.rowByVarIndex);
        console.log("Cols", this.colByVarIndex);

        var digitPrecision = 5;

        // Variable declaration
        var varNameRowString = "",
            spacePerColumn = [" "],
            j,
            c,
            r,
            variable,
            varIndex,
            varName,
            varNameLength,
            valueSpace,
            nameSpace;

        var row,
            rowString;

        for (c = 1; c < this.width; c += 1) {
            varIndex = this.varIndexByCol[c];
            variable = this.variablesPerIndex[varIndex];
            if (variable === undefined) {
                varName = "c" + varIndex;
            } else {
                varName = variable.id;
            }

            varNameLength = varName.length;
            valueSpace = " ";
            nameSpace = "\t";

            ///////////
            /*valueSpace = " ";
            nameSpace = " ";

            for (s = 0; s < nSpaces; s += 1) {
                if (varNameLength > 5) {
                    valueSpace += " ";
                } else {
                    nameSpace += " ";
                }
            }*/

            ///////////
            if (varNameLength > 5) {
                valueSpace += " ";
            } else {
                nameSpace += "\t";
            }

            spacePerColumn[c] = valueSpace;

            varNameRowString += nameSpace + varName;
        }
        console.log(varNameRowString);

        var signSpace;

        // Displaying reduced costs
        var firstRow = this.matrix[this.costRowIndex];
        var firstRowString = "\t";

        ///////////
        /*for (j = 1; j < this.width; j += 1) {
            signSpace = firstRow[j] < 0 ? "" : " ";
            firstRowString += signSpace;
            firstRowString += spacePerColumn[j];
            firstRowString += firstRow[j].toFixed(2);
        }
        signSpace = firstRow[0] < 0 ? "" : " ";
        firstRowString += signSpace + spacePerColumn[0] +
            firstRow[0].toFixed(2);
        console.log(firstRowString + " Z");*/

        ///////////
        for (j = 1; j < this.width; j += 1) {
            signSpace = "\t";
            firstRowString += signSpace;
            firstRowString += spacePerColumn[j];
            firstRowString += firstRow[j].toFixed(digitPrecision);
        }
        signSpace = "\t";
        firstRowString += signSpace + spacePerColumn[0] +
            firstRow[0].toFixed(digitPrecision);
        console.log(firstRowString + "\tZ");


        // Then the basic variable rowByVarIndex
        for (r = 1; r < this.height; r += 1) {
            row = this.matrix[r];
            rowString = "\t";

            ///////////
            /*for (c = 1; c < this.width; c += 1) {
                signSpace = row[c] < 0 ? "" : " ";
                rowString += signSpace + spacePerColumn[c] + row[c].toFixed(2);
            }
            signSpace = row[0] < 0 ? "" : " ";
            rowString += signSpace + spacePerColumn[0] + row[0].toFixed(2);*/

            ///////////
            for (c = 1; c < this.width; c += 1) {
                signSpace = "\t";
                rowString += signSpace + spacePerColumn[c] + row[c].toFixed(digitPrecision);
            }
            signSpace = "\t";
            rowString += signSpace + spacePerColumn[0] + row[0].toFixed(digitPrecision);


            varIndex = this.varIndexByRow[r];
            variable = this.variablesPerIndex[varIndex];
            if (variable === undefined) {
                varName = "c" + varIndex;
            } else {
                varName = variable.id;
            }
            console.log(rowString + "\t" + varName);
        }
        console.log("");

        // Then reduced costs for optional objectives
        var nOptionalObjectives = this.optionalObjectives.length;
        if (nOptionalObjectives > 0) {
            console.log("    Optional objectives:");
            for (var o = 0; o < nOptionalObjectives; o += 1) {
                var reducedCosts = this.optionalObjectives[o].reducedCosts;
                var reducedCostsString = "";
                for (j = 1; j < this.width; j += 1) {
                    signSpace = reducedCosts[j] < 0 ? "" : " ";
                    reducedCostsString += signSpace;
                    reducedCostsString += spacePerColumn[j];
                    reducedCostsString += reducedCosts[j].toFixed(digitPrecision);
                }
                signSpace = reducedCosts[0] < 0 ? "" : " ";
                reducedCostsString += signSpace + spacePerColumn[0] +
                    reducedCosts[0].toFixed(digitPrecision);
                console.log(reducedCostsString + " z" + o);
            }
        }
        console.log("Feasible?", this.feasible);
        console.log("evaluation", this.evaluation);

        return this;
    };

    /*global require*/

    var Tableau$6 = Tableau_1;

    Tableau$6.prototype.copy = function () {
        var copy = new Tableau$6(this.precision);

        copy.width = this.width;
        copy.height = this.height;

        copy.nVars = this.nVars;
        copy.model = this.model;

        // Making a shallow copy of integer variable indexes
        // and variable ids
        copy.variables = this.variables;
        copy.variablesPerIndex = this.variablesPerIndex;
        copy.unrestrictedVars = this.unrestrictedVars;
        copy.lastElementIndex = this.lastElementIndex;

        // All the other arrays are deep copied
        copy.varIndexByRow = this.varIndexByRow.slice();
        copy.varIndexByCol = this.varIndexByCol.slice();

        copy.rowByVarIndex = this.rowByVarIndex.slice();
        copy.colByVarIndex = this.colByVarIndex.slice();

        copy.availableIndexes = this.availableIndexes.slice();

        var optionalObjectivesCopy = [];
        for(var o = 0; o < this.optionalObjectives.length; o++){
            optionalObjectivesCopy[o] = this.optionalObjectives[o].copy();
        }
        copy.optionalObjectives = optionalObjectivesCopy;


        var matrix = this.matrix;
        var matrixCopy = new Array(this.height);
        for (var r = 0; r < this.height; r++) {
            matrixCopy[r] = matrix[r].slice();
        }

        copy.matrix = matrixCopy;

        return copy;
    };

    Tableau$6.prototype.save = function () {
        this.savedState = this.copy();
    };

    Tableau$6.prototype.restore = function () {
        if (this.savedState === null) {
            return;
        }

        var save = this.savedState;
        var savedMatrix = save.matrix;
        this.nVars = save.nVars;
        this.model = save.model;

        // Shallow restore
        this.variables = save.variables;
        this.variablesPerIndex = save.variablesPerIndex;
        this.unrestrictedVars = save.unrestrictedVars;
        this.lastElementIndex = save.lastElementIndex;

        this.width = save.width;
        this.height = save.height;

        // Restoring matrix
        var r, c;
        for (r = 0; r < this.height; r += 1) {
            var savedRow = savedMatrix[r];
            var row = this.matrix[r];
            for (c = 0; c < this.width; c += 1) {
                row[c] = savedRow[c];
            }
        }

        // Restoring all the other structures
        var savedBasicIndexes = save.varIndexByRow;
        for (c = 0; c < this.height; c += 1) {
            this.varIndexByRow[c] = savedBasicIndexes[c];
        }

        while (this.varIndexByRow.length > this.height) {
            this.varIndexByRow.pop();
        }

        var savedNonBasicIndexes = save.varIndexByCol;
        for (r = 0; r < this.width; r += 1) {
            this.varIndexByCol[r] = savedNonBasicIndexes[r];
        }

        while (this.varIndexByCol.length > this.width) {
            this.varIndexByCol.pop();
        }

        var savedRows = save.rowByVarIndex;
        var savedCols = save.colByVarIndex;
        for (var v = 0; v < this.nVars; v += 1) {
            this.rowByVarIndex[v] = savedRows[v];
            this.colByVarIndex[v] = savedCols[v];
        }


        if (save.optionalObjectives.length > 0 && this.optionalObjectives.length > 0) {
            this.optionalObjectives = [];
            this.optionalObjectivePerPriority = {};
            for(var o = 0; o < save.optionalObjectives.length; o++){
                var optionalObjectiveCopy = save.optionalObjectives[o].copy();
                this.optionalObjectives[o] = optionalObjectiveCopy;
                this.optionalObjectivePerPriority[optionalObjectiveCopy.priority] = optionalObjectiveCopy;
            }
        }
    };

    /*global require*/

    var Tableau$5 = Tableau_1;

    function VariableData(index, value) {
        this.index = index;
        this.value = value;
    }

    //-------------------------------------------------------------------
    //-------------------------------------------------------------------
    Tableau$5.prototype.getMostFractionalVar = function () {
        var biggestFraction = 0;
        var selectedVarIndex = null;
        var selectedVarValue = null;

        var integerVariables = this.model.integerVariables;
        var nIntegerVars = integerVariables.length;
        for (var v = 0; v < nIntegerVars; v++) {
            var varIndex = integerVariables[v].index;
            var varRow = this.rowByVarIndex[varIndex];
            if (varRow === -1) {
                continue;
            }

            var varValue = this.matrix[varRow][this.rhsColumn];
            var fraction = Math.abs(varValue - Math.round(varValue));
            if (biggestFraction < fraction) {
                biggestFraction = fraction;
                selectedVarIndex = varIndex;
                selectedVarValue = varValue;
            }
        }

        return new VariableData(selectedVarIndex, selectedVarValue);
    };

    //-------------------------------------------------------------------
    //-------------------------------------------------------------------
    Tableau$5.prototype.getFractionalVarWithLowestCost = function () {
        var highestCost = Infinity;
        var selectedVarIndex = null;
        var selectedVarValue = null;

        var integerVariables = this.model.integerVariables;
        var nIntegerVars = integerVariables.length;
        for (var v = 0; v < nIntegerVars; v++) {
            var variable = integerVariables[v];
            var varIndex = variable.index;
            var varRow = this.rowByVarIndex[varIndex];
            if (varRow === -1) {
                // Variable value is non basic
                // its value is 0
                continue;
            }

            var varValue = this.matrix[varRow][this.rhsColumn];
            if (Math.abs(varValue - Math.round(varValue)) > this.precision) {
                var cost = variable.cost;
                if (highestCost > cost) {
                    highestCost = cost;
                    selectedVarIndex = varIndex;
                    selectedVarValue = varValue;
                }
            }
        }

        return new VariableData(selectedVarIndex, selectedVarValue);
    };

    /*global require*/

    var Tableau$4 = Tableau_1;

    Tableau$4.prototype.countIntegerValues = function(){
        var count = 0;
        for (var r = 1; r < this.height; r += 1) {
            if (this.variablesPerIndex[this.varIndexByRow[r]].isInteger) {
                var decimalPart = this.matrix[r][this.rhsColumn];
                decimalPart = decimalPart - Math.floor(decimalPart);
                if (decimalPart < this.precision && -decimalPart < this.precision) {
                    count += 1;
                }
            }
        }

        return count;
    };

    //-------------------------------------------------------------------
    //-------------------------------------------------------------------
    Tableau$4.prototype.isIntegral = function () {
        var integerVariables = this.model.integerVariables;
        var nIntegerVars = integerVariables.length;
        for (var v = 0; v < nIntegerVars; v++) {
            var varRow = this.rowByVarIndex[integerVariables[v].index];
            if (varRow === -1) {
                continue;
            }

            var varValue = this.matrix[varRow][this.rhsColumn];
            if (Math.abs(varValue - Math.round(varValue)) > this.precision) {
                return false;
            }
        }
        return true;
    };

    // Multiply all the fractional parts of variables supposed to be integer
    Tableau$4.prototype.computeFractionalVolume = function(ignoreIntegerValues) {
        var volume = -1;
        // var integerVariables = this.model.integerVariables;
        // var nIntegerVars = integerVariables.length;
        // for (var v = 0; v < nIntegerVars; v++) {
        //     var r = this.rowByVarIndex[integerVariables[v].index];
        //     if (r === -1) {
        //         continue;
        //     }
        //     var rhs = this.matrix[r][this.rhsColumn];
        //     rhs = Math.abs(rhs);
        //     var decimalPart = Math.min(rhs - Math.floor(rhs), Math.floor(rhs + 1));
        //     if (decimalPart < this.precision) {
        //         if (!ignoreIntegerValues) {
        //             return 0;
        //         }
        //     } else {
        //         if (volume === -1) {
        //             volume = rhs;
        //         } else {
        //             volume *= rhs;
        //         }
        //     }
        // }

        for (var r = 1; r < this.height; r += 1) {
            if (this.variablesPerIndex[this.varIndexByRow[r]].isInteger) {
                var rhs = this.matrix[r][this.rhsColumn];
                rhs = Math.abs(rhs);
                var decimalPart = Math.min(rhs - Math.floor(rhs), Math.floor(rhs + 1));
                if (decimalPart < this.precision) {
                    if (!ignoreIntegerValues) {
                        return 0;
                    }
                } else {
                    if (volume === -1) {
                        volume = rhs;
                    } else {
                        volume *= rhs;
                    }
                }
            }
        }

        if (volume === -1){
            return 0;
        }
        return volume;
    };

    /*global require*/

    /*global module*/








    var Tableau$3 = Tableau_1;

    var branchAndCut$1 = {};

    /*global describe*/

    /*global require*/
    /*global module*/
    /*global it*/
    /*global console*/
    /*global process*/
    var Tableau$2 = Tableau_1;

    //-------------------------------------------------------------------
    //-------------------------------------------------------------------
    function Cut(type, varIndex, value) {
        this.type = type;
        this.varIndex = varIndex;
        this.value = value;
    }

    //-------------------------------------------------------------------
    //-------------------------------------------------------------------
    function Branch(relaxedEvaluation, cuts) {
        this.relaxedEvaluation = relaxedEvaluation;
        this.cuts = cuts;
    }

    //-------------------------------------------------------------------
    // Branch sorting strategies
    //-------------------------------------------------------------------
    function sortByEvaluation(a, b) {
        return b.relaxedEvaluation - a.relaxedEvaluation;
    }


    //-------------------------------------------------------------------
    // Applying cuts on a tableau and resolving
    //-------------------------------------------------------------------
    Tableau$2.prototype.applyCuts = function (branchingCuts){
        // Restoring initial solution
        this.restore();

        this.addCutConstraints(branchingCuts);
        this.simplex();
        // Adding MIR cuts
        if (this.model.useMIRCuts){
            var fractionalVolumeImproved = true;
            while(fractionalVolumeImproved){
                var fractionalVolumeBefore = this.computeFractionalVolume(true);
                this.applyMIRCuts();
                this.simplex();

                var fractionalVolumeAfter = this.computeFractionalVolume(true);

                // If the new fractional volume is bigger than 90% of the previous one
                // we assume there is no improvement from the MIR cuts
                if(fractionalVolumeAfter >= 0.9 * fractionalVolumeBefore){
                    fractionalVolumeImproved = false;
                }
            }
        }
    };

    //-------------------------------------------------------------------
    // Function: MILP
    // Detail: Main function, my attempt at a mixed integer linear programming
    //         solver
    //-------------------------------------------------------------------
    Tableau$2.prototype.branchAndCut = function () {
        var branches = [];
        var iterations = 0;
        var tolerance = this.model.tolerance;
        var toleranceFlag = true;
        var terminalTime = 1e99;
        
        //
        // Set Start Time on model...
        // Let's build out a way to *gracefully* quit
        // after {{time}} milliseconds
        //
        
        // 1.) Check to see if there's a timeout on the model
        //
        if(this.model.timeout){
            // 2.) Hooray! There is!
            //     Calculate the final date
            //
            terminalTime = Date.now() + this.model.timeout;
        }

        // This is the default result
        // If nothing is both *integral* and *feasible*
        var bestEvaluation = Infinity;
        var bestBranch = null;
        var bestOptionalObjectivesEvaluations = [];
        for (var oInit = 0; oInit < this.optionalObjectives.length; oInit += 1){
            bestOptionalObjectivesEvaluations.push(Infinity);
        }

        // And here...we...go!

        // 1.) Load a model into the queue
        var branch = new Branch(-Infinity, []);
        var acceptableThreshold;
        
        branches.push(branch);
        // If all branches have been exhausted terminate the loop
        while (branches.length > 0 && toleranceFlag === true && Date.now() < terminalTime) {
            
            if(this.model.isMinimization){
                acceptableThreshold = this.bestPossibleEval * (1 + tolerance);
            } else {
                acceptableThreshold = this.bestPossibleEval * (1 - tolerance);
            }
            
            // Abort while loop if termination tolerance is both specified and condition is met
            if (tolerance > 0) {
                if (bestEvaluation < acceptableThreshold) {
                    toleranceFlag = false;
                }
            }
            
            // Get a model from the queue
            branch = branches.pop();
            if (branch.relaxedEvaluation > bestEvaluation) {
                continue;
            }

            // Solving from initial relaxed solution
            // with additional cut constraints

            // Adding cut constraints
            var cuts = branch.cuts;
            this.applyCuts(cuts);

            iterations++;
            if (this.feasible === false) {
                continue;
            }

            var evaluation = this.evaluation;
            if (evaluation > bestEvaluation) {
                // This branch does not contain the optimal solution
                continue;
            }

            // To deal with the optional objectives
            if (evaluation === bestEvaluation){
                var isCurrentEvaluationWorse = true;
                for (var o = 0; o < this.optionalObjectives.length; o += 1){
                    if (this.optionalObjectives[o].reducedCosts[0] > bestOptionalObjectivesEvaluations[o]){
                        break;
                    } else if (this.optionalObjectives[o].reducedCosts[0] < bestOptionalObjectivesEvaluations[o]) {
                        isCurrentEvaluationWorse = false;
                        break;
                    }
                }

                if (isCurrentEvaluationWorse){
                    continue;
                }
            }

            // Is the model both integral and feasible?
            if (this.isIntegral() === true) {
                
                //
                // Store the fact that we are integral
                //
                this.__isIntegral = true;
                
                
                if (iterations === 1) {
                    this.branchAndCutIterations = iterations;
                    return;
                }
                // Store the solution as the bestSolution
                bestBranch = branch;
                bestEvaluation = evaluation;
                for (var oCopy = 0; oCopy < this.optionalObjectives.length; oCopy += 1){
                    bestOptionalObjectivesEvaluations[oCopy] = this.optionalObjectives[oCopy].reducedCosts[0];
                }
            } else {
                if (iterations === 1) {
                    // Saving the first iteration
                    // TODO: implement a better strategy for saving the tableau?
                    this.save();
                }

                // If the solution is
                //  a. Feasible
                //  b. Better than the current solution
                //  c. but *NOT* integral

                // So the solution isn't integral? How do we solve this.
                // We create 2 new models, that are mirror images of the prior
                // model, with 1 exception.

                // Say we're trying to solve some stupid problem requiring you get
                // animals for your daughter's kindergarten petting zoo party
                // and you have to choose how many ducks, goats, and lambs to get.

                // Say that the optimal solution to this problem if we didn't have
                // to make it integral was {duck: 8, lambs: 3.5}
                //
                // To keep from traumatizing your daughter and the other children
                // you're going to want to have whole animals

                // What we would do is find the most fractional variable (lambs)
                // and create new models from the old models, but with a new constraint
                // on apples. The constraints on the low model would look like:
                // constraints: {...
                //   lamb: {max: 3}
                //   ...
                // }
                //
                // while the constraints on the high model would look like:
                //
                // constraints: {...
                //   lamb: {min: 4}
                //   ...
                // }
                // If neither of these models is feasible because of this constraint,
                // the model is not integral at this point, and fails.

                // Find out where we want to split the solution
                var variable = this.getMostFractionalVar();

                var varIndex = variable.index;

                var cutsHigh = [];
                var cutsLow = [];

                var nCuts = cuts.length;
                for (var c = 0; c < nCuts; c += 1) {
                    var cut = cuts[c];
                    if (cut.varIndex === varIndex) {
                        if (cut.type === "min") {
                            cutsLow.push(cut);
                        } else {
                            cutsHigh.push(cut);
                        }
                    } else {
                        cutsHigh.push(cut);
                        cutsLow.push(cut);
                    }
                }

                var min = Math.ceil(variable.value);
                var max = Math.floor(variable.value);

                var cutHigh = new Cut("min", varIndex, min);
                cutsHigh.push(cutHigh);

                var cutLow = new Cut("max", varIndex, max);
                cutsLow.push(cutLow);

                branches.push(new Branch(evaluation, cutsHigh));
                branches.push(new Branch(evaluation, cutsLow));

                // Sorting branches
                // Branches with the most promising lower bounds
                // will be picked first
                branches.sort(sortByEvaluation);
            }
        }

        // Adding cut constraints for the optimal solution
        if (bestBranch !== null) {
            // The model is feasible
            this.applyCuts(bestBranch.cuts);
        }
        this.branchAndCutIterations = iterations;
    };

    /*global describe*/

    /*global require*/
    /*global module*/
    /*global it*/
    /*global console*/
    /*global process*/

    var Tableau$1 = Tableau_1;
    var expressions$1 = expressions$2;
    var Constraint$1 = expressions$1.Constraint;
    var Equality = expressions$1.Equality;
    var Variable$1 = expressions$1.Variable;
    var IntegerVariable = expressions$1.IntegerVariable;
    expressions$1.Term;

    /*************************************************************
     * Class: Model
     * Description: Holds the model of a linear optimisation problem
     **************************************************************/
    function Model$1(precision, name) {
        this.tableau = new Tableau$1(precision);

        this.name = name;

        this.variables = [];

        this.integerVariables = [];

        this.unrestrictedVariables = {};

        this.constraints = [];

        this.nConstraints = 0;

        this.nVariables = 0;

        this.isMinimization = true;

        this.tableauInitialized = false;
        
        this.relaxationIndex = 1;

        this.useMIRCuts = false;

        this.checkForCycles = true;
        
        //
        // Quick and dirty way to leave useful information
        // for the end user without hitting the console
        // or modifying the primary return object...
        //
        this.messages = [];
    }
    var Model_1 = Model$1;

    Model$1.prototype.minimize = function () {
        this.isMinimization = true;
        return this;
    };

    Model$1.prototype.maximize = function () {
        this.isMinimization = false;
        return this;
    };

    // Model.prototype.addConstraint = function (constraint) {
    //     // TODO: make sure that the constraint does not belong do another model
    //     // and make
    //     this.constraints.push(constraint);
    //     return this;
    // };

    Model$1.prototype._getNewElementIndex = function () {
        if (this.availableIndexes.length > 0) {
            return this.availableIndexes.pop();
        }

        var index = this.lastElementIndex;
        this.lastElementIndex += 1;
        return index;
    };

    Model$1.prototype._addConstraint = function (constraint) {
        var slackVariable = constraint.slack;
        this.tableau.variablesPerIndex[slackVariable.index] = slackVariable;
        this.constraints.push(constraint);
        this.nConstraints += 1;
        if (this.tableauInitialized === true) {
            this.tableau.addConstraint(constraint);
        }
    };

    Model$1.prototype.smallerThan = function (rhs) {
        var constraint = new Constraint$1(rhs, true, this.tableau.getNewElementIndex(), this);
        this._addConstraint(constraint);
        return constraint;
    };

    Model$1.prototype.greaterThan = function (rhs) {
        var constraint = new Constraint$1(rhs, false, this.tableau.getNewElementIndex(), this);
        this._addConstraint(constraint);
        return constraint;
    };

    Model$1.prototype.equal = function (rhs) {
        var constraintUpper = new Constraint$1(rhs, true, this.tableau.getNewElementIndex(), this);
        this._addConstraint(constraintUpper);

        var constraintLower = new Constraint$1(rhs, false, this.tableau.getNewElementIndex(), this);
        this._addConstraint(constraintLower);

        return new Equality(constraintUpper, constraintLower);
    };

    Model$1.prototype.addVariable = function (cost, id, isInteger, isUnrestricted, priority) {
        if (typeof priority === "string") {
            switch (priority) {
            case "required":
                priority = 0;
                break;
            case "strong":
                priority = 1;
                break;
            case "medium":
                priority = 2;
                break;
            case "weak":
                priority = 3;
                break;
            default:
                priority = 0;
                break;
            }
        }

        var varIndex = this.tableau.getNewElementIndex();
        if (id === null || id === undefined) {
            id = "v" + varIndex;
        }

        if (cost === null || cost === undefined) {
            cost = 0;
        }

        if (priority === null || priority === undefined) {
            priority = 0;
        }

        var variable;
        if (isInteger) {
            variable = new IntegerVariable(id, cost, varIndex, priority);
            this.integerVariables.push(variable);
        } else {
            variable = new Variable$1(id, cost, varIndex, priority);
        }

        this.variables.push(variable);
        this.tableau.variablesPerIndex[varIndex] = variable;

        if (isUnrestricted) {
            this.unrestrictedVariables[varIndex] = true;
        }

        this.nVariables += 1;

        if (this.tableauInitialized === true) {
            this.tableau.addVariable(variable);
        }

        return variable;
    };

    Model$1.prototype._removeConstraint = function (constraint) {
        var idx = this.constraints.indexOf(constraint);
        if (idx === -1) {
            console.warn("[Model.removeConstraint] Constraint not present in model");
            return;
        }

        this.constraints.splice(idx, 1);
        this.nConstraints -= 1;

        if (this.tableauInitialized === true) {
            this.tableau.removeConstraint(constraint);
        }

        if (constraint.relaxation) {
            this.removeVariable(constraint.relaxation);
        }
    };

    //-------------------------------------------------------------------
    // For dynamic model modification
    //-------------------------------------------------------------------
    Model$1.prototype.removeConstraint = function (constraint) {
        if (constraint.isEquality) {
            this._removeConstraint(constraint.upperBound);
            this._removeConstraint(constraint.lowerBound);
        } else {
            this._removeConstraint(constraint);
        }

        return this;
    };

    Model$1.prototype.removeVariable = function (variable) {
        var idx = this.variables.indexOf(variable);
        if (idx === -1) {
            console.warn("[Model.removeVariable] Variable not present in model");
            return;
        }
        this.variables.splice(idx, 1);

        if (this.tableauInitialized === true) {
            this.tableau.removeVariable(variable);
        }

        return this;
    };

    Model$1.prototype.updateRightHandSide = function (constraint, difference) {
        if (this.tableauInitialized === true) {
            this.tableau.updateRightHandSide(constraint, difference);
        }
        return this;
    };

    Model$1.prototype.updateConstraintCoefficient = function (constraint, variable, difference) {
        if (this.tableauInitialized === true) {
            this.tableau.updateConstraintCoefficient(constraint, variable, difference);
        }
        return this;
    };


    Model$1.prototype.setCost = function (cost, variable) {
        var difference = cost - variable.cost;
        if (this.isMinimization === false) {
            difference = -difference;
        }

        variable.cost = cost;
        this.tableau.updateCost(variable, difference);
        return this;
    };

    //-------------------------------------------------------------------
    //-------------------------------------------------------------------
    Model$1.prototype.loadJson = function (jsonModel) {
        this.isMinimization = (jsonModel.opType !== "max");

        var variables = jsonModel.variables;
        var constraints = jsonModel.constraints;

        var constraintsMin = {};
        var constraintsMax = {};

        // Instantiating constraints
        var constraintIds = Object.keys(constraints);
        var nConstraintIds = constraintIds.length;

        for (var c = 0; c < nConstraintIds; c += 1) {
            var constraintId = constraintIds[c];
            var constraint = constraints[constraintId];
            var equal = constraint.equal;

            var weight = constraint.weight;
            var priority = constraint.priority;
            var relaxed = weight !== undefined || priority !== undefined;

            var lowerBound, upperBound;
            if (equal === undefined) {
                var min = constraint.min;
                if (min !== undefined) {
                    lowerBound = this.greaterThan(min);
                    constraintsMin[constraintId] = lowerBound;
                    if (relaxed) { lowerBound.relax(weight, priority); }
                }

                var max = constraint.max;
                if (max !== undefined) {
                    upperBound = this.smallerThan(max);
                    constraintsMax[constraintId] = upperBound;
                    if (relaxed) { upperBound.relax(weight, priority); }
                }
            } else {
                lowerBound = this.greaterThan(equal);
                constraintsMin[constraintId] = lowerBound;

                upperBound = this.smallerThan(equal);
                constraintsMax[constraintId] = upperBound;

                var equality = new Equality(lowerBound, upperBound);
                if (relaxed) { equality.relax(weight, priority); }
            }
        }

        var variableIds = Object.keys(variables);
        var nVariables = variableIds.length;
        
        
        
    //
    //
    // *** OPTIONS ***
    //
    //

        this.tolerance = jsonModel.tolerance || 0;
        
        if(jsonModel.timeout){
            this.timeout = jsonModel.timeout;
        }
        
        //
        //
        // The model is getting too sloppy with options added to it...
        // mebe it needs an "options" option...?
        //
        // YES! IT DOES!
        // DO IT!
        // NOW!
        // HERE!!!
        //
        if(jsonModel.options){
            
            //
            // TIMEOUT
            //
            if(jsonModel.options.timeout){
                this.timeout = jsonModel.options.timeout;
            }
            
            //
            // TOLERANCE
            //
            if(this.tolerance === 0){
                this.tolerance = jsonModel.options.tolerance || 0;
            }
            
            //
            // MIR CUTS - (NOT WORKING)
            //
            if(jsonModel.options.useMIRCuts){
                this.useMIRCuts = jsonModel.options.useMIRCuts;
            }
            
            //
            // CYCLE CHECK...tricky because it defaults to false
            //
            //
            // This should maybe be on by default...
            //
            if(typeof jsonModel.options.exitOnCycles === "undefined"){
                this.checkForCycles = true;
            } else {
                this.checkForCycles = jsonModel.options.exitOnCycles;
            }

            
        }
        
        
    //
    //
    // /// OPTIONS \\\
    //
    //
        
        var integerVarIds = jsonModel.ints || {};
        var binaryVarIds = jsonModel.binaries || {};
        var unrestrictedVarIds = jsonModel.unrestricted || {};

        // Instantiating variables and constraint terms
        var objectiveName = jsonModel.optimize;
        for (var v = 0; v < nVariables; v += 1) {
            // Creation of the variables
            var variableId = variableIds[v];
            var variableConstraints = variables[variableId];
            var cost = variableConstraints[objectiveName] || 0;
            var isBinary = !!binaryVarIds[variableId];
            var isInteger = !!integerVarIds[variableId] || isBinary;
            var isUnrestricted = !!unrestrictedVarIds[variableId];
            var variable = this.addVariable(cost, variableId, isInteger, isUnrestricted);

            if (isBinary) {
                // Creating an upperbound constraint for this variable
                this.smallerThan(1).addTerm(1, variable);
            }

            var constraintNames = Object.keys(variableConstraints);
            for (c = 0; c < constraintNames.length; c += 1) {
                var constraintName = constraintNames[c];
                if (constraintName === objectiveName) {
                    continue;
                }

                var coefficient = variableConstraints[constraintName];

                var constraintMin = constraintsMin[constraintName];
                if (constraintMin !== undefined) {
                    constraintMin.addTerm(coefficient, variable);
                }

                var constraintMax = constraintsMax[constraintName];
                if (constraintMax !== undefined) {
                    constraintMax.addTerm(coefficient, variable);
                }
            }
        }

        return this;
    };

    //-------------------------------------------------------------------
    //-------------------------------------------------------------------
    Model$1.prototype.getNumberOfIntegerVariables = function () {
        return this.integerVariables.length;
    };

    Model$1.prototype.solve = function () {
        // Setting tableau if not done
        if (this.tableauInitialized === false) {
            this.tableau.setModel(this);
            this.tableauInitialized = true;
        }

        return this.tableau.solve();
    };

    Model$1.prototype.isFeasible = function () {
        return this.tableau.feasible;
    };

    Model$1.prototype.save = function () {
        return this.tableau.save();
    };

    Model$1.prototype.restore = function () {
        return this.tableau.restore();
    };

    Model$1.prototype.activateMIRCuts = function (useMIRCuts) {
        this.useMIRCuts = useMIRCuts;
    };

    Model$1.prototype.debug = function (debugCheckForCycles) {
        this.checkForCycles = debugCheckForCycles;
    };

    Model$1.prototype.log = function (message) {
        return this.tableau.log(message);
    };

    var Validation = {};

    /*global describe*/

    /*global require*/
    /*global module*/
    /*global it*/
    /*global console*/
    /*global process*/
    /*global exports*/


    // All functions in this module that
    // get exported to main ***MUST***
    // return a functional LPSolve JSON style
    // model or throw an error

    Validation.CleanObjectiveAttributes = function(model){
      // Test to see if the objective attribute
      // is also used by one of the constraints
      //
      // If so...create a new attribute on each
      // variable
        var fakeAttr,
            x, z;
      
        if(typeof model.optimize === "string"){
            if(model.constraints[model.optimize]){
                // Create the new attribute
                fakeAttr = Math.random();

                // Go over each variable and check
                for(x in model.variables){
                    // Is it there?
                    if(model.variables[x][model.optimize]){
                        model.variables[x][fakeAttr] = model.variables[x][model.optimize];
                    }
                }

            // Now that we've cleaned up the variables
            // we need to clean up the constraints
                model.constraints[fakeAttr] = model.constraints[model.optimize];
                delete model.constraints[model.optimize];
                return model;
            } else {    
                return model;
            }  
        } else {
            // We're assuming its an object?
            for(z in model.optimize){
                if(model.constraints[z]){
                // Make sure that the constraint
                // being optimized isn't constrained
                // by an equity collar
                    if(model.constraints[z] === "equal"){
                        // Its constrained by an equal sign;
                        // delete that objective and move on
                        delete model.optimize[z];
                    
                    } else {
                        // Create the new attribute
                        fakeAttr = Math.random();

                        // Go over each variable and check
                        for(x in model.variables){
                            // Is it there?
                            if(model.variables[x][z]){
                                model.variables[x][fakeAttr] = model.variables[x][z];
                            }
                        }
                    // Now that we've cleaned up the variables
                    // we need to clean up the constraints
                        model.constraints[fakeAttr] = model.constraints[z];
                        delete model.constraints[z];            
                    }
                }    
            }
            return model;
        }
    };

    var main$2 = {};

    /*global describe*/

    var Reformat;
    var hasRequiredReformat;

    function requireReformat () {
    	if (hasRequiredReformat) return Reformat;
    	hasRequiredReformat = 1;
    	/*global require*/
    	/*global module*/
    	/*global it*/
    	/*global console*/
    	/*global process*/
    	/*jshint -W083 */

    	 /*************************************************************
    	 * Method: to_JSON
    	 * Scope: Public:
    	 * Agruments: input: Whatever the user gives us
    	 * Purpose: Convert an unfriendly formatted LP
    	 *          into something that our library can
    	 *          work with
    	 **************************************************************/
    	function to_JSON(input){
    	    var rxo = {
    	        /* jshint ignore:start */
    	        "is_blank": /^\W{0,}$/,
    	        "is_objective": /(max|min)(imize){0,}\:/i,
    	        "is_int": /^(?!\/\*)\W{0,}int/i,
    	        "is_bin": /^(?!\/\*)\W{0,}bin/i,
    	        "is_constraint": /(\>|\<){0,}\=/i,
    	        "is_unrestricted": /^\S{0,}unrestricted/i,
    	        "parse_lhs":  /(\-|\+){0,1}\s{0,1}\d{0,}\.{0,}\d{0,}\s{0,}[A-Za-z]\S{0,}/gi,
    	        "parse_rhs": /(\-|\+){0,1}\d{1,}\.{0,}\d{0,}\W{0,}\;{0,1}$/i,
    	        "parse_dir": /(\>|\<){0,}\=/gi,
    	        "parse_int": /[^\s|^\,]+/gi,
    	        "parse_bin": /[^\s|^\,]+/gi,
    	        "get_num": /(\-|\+){0,1}(\W|^)\d+\.{0,1}\d{0,}/g,
    	        "get_word": /[A-Za-z].*/
    	        /* jshint ignore:end */
    	    },
    	    model = {
    	        "opType": "",
    	        "optimize": "_obj",
    	        "constraints": {},
    	        "variables": {}
    	    },
    	    constraints = {
    	        ">=": "min",
    	        "<=": "max",
    	        "=": "equal"
    	    },
    	    tmp = "", ary = null, hldr = "", hldr2 = "",
    	    constraint = "", rhs = 0;

    	    // Handle input if its coming
    	    // to us as a hard string
    	    // instead of as an array of
    	    // strings
    	    if(typeof input === "string"){
    	        input = input.split("\n");
    	    }

    	    // Start iterating over the rows
    	    // to see what all we have
    	    for(var i = 0; i < input.length; i++){

    	        constraint = "__" + i;

    	        // Get the string we're working with
    	        tmp = input[i];

    	        // Reset the array
    	        ary = null;

    	        // Test to see if we're the objective
    	        if(rxo.is_objective.test(tmp)){
    	            // Set up in model the opType
    	            model.opType = tmp.match(/(max|min)/gi)[0];

    	            // Pull apart lhs
    	            ary = tmp.match(rxo.parse_lhs).map(function(d){
    	                return d.replace(/\s+/,"");
    	            }).slice(1);



    	            // *** STEP 1 *** ///
    	            // Get the variables out
    	            ary.forEach(function(d){

    	                // Get the number if its there
    	                hldr = d.match(rxo.get_num);

    	                // If it isn't a number, it might
    	                // be a standalone variable
    	                if(hldr === null){
    	                    if(d.substr(0,1) === "-"){
    	                        hldr = -1;
    	                    } else {
    	                        hldr = 1;
    	                    }
    	                } else {
    	                    hldr = hldr[0];
    	                }

    	                hldr = parseFloat(hldr);

    	                // Get the variable type
    	                hldr2 = d.match(rxo.get_word)[0].replace(/\;$/,"");

    	                // Make sure the variable is in the model
    	                model.variables[hldr2] = model.variables[hldr2] || {};
    	                model.variables[hldr2]._obj = hldr;

    	            });
    	        ////////////////////////////////////
    	        }else if(rxo.is_int.test(tmp)){
    	            // Get the array of ints
    	            ary = tmp.match(rxo.parse_int).slice(1);

    	            // Since we have an int, our model should too
    	            model.ints = model.ints || {};

    	            ary.forEach(function(d){
    	                d = d.replace(";","");
    	                model.ints[d] = 1;
    	            });
    	        ////////////////////////////////////
    	        } else if(rxo.is_bin.test(tmp)){
    	            // Get the array of bins
    	            ary = tmp.match(rxo.parse_bin).slice(1);

    	            // Since we have an binary, our model should too
    	            model.binaries = model.binaries || {};

    	            ary.forEach(function(d){
    	                d = d.replace(";","");
    	                model.binaries[d] = 1;
    	            });
    	        ////////////////////////////////////
    	        } else if(rxo.is_constraint.test(tmp)){
    	            var separatorIndex = tmp.indexOf(":");
    	            var constraintExpression = (separatorIndex === -1) ? tmp : tmp.slice(separatorIndex + 1);

    	            // Pull apart lhs
    	            ary = constraintExpression.match(rxo.parse_lhs).map(function(d){
    	                return d.replace(/\s+/,"");
    	            });

    	            // *** STEP 1 *** ///
    	            // Get the variables out
    	            ary.forEach(function(d){
    	                // Get the number if its there
    	                hldr = d.match(rxo.get_num);

    	                if(hldr === null){
    	                    if(d.substr(0,1) === "-"){
    	                        hldr = -1;
    	                    } else {
    	                        hldr = 1;
    	                    }
    	                } else {
    	                    hldr = hldr[0];
    	                }

    	                hldr = parseFloat(hldr);


    	                // Get the variable name
    	                hldr2 = d.match(rxo.get_word)[0];

    	                // Make sure the variable is in the model
    	                model.variables[hldr2] = model.variables[hldr2] || {};
    	                model.variables[hldr2][constraint] = hldr;

    	            });

    	            // *** STEP 2 *** ///
    	            // Get the RHS out
    	            rhs = parseFloat(tmp.match(rxo.parse_rhs)[0]);

    	            // *** STEP 3 *** ///
    	            // Get the Constrainer out
    	            tmp = constraints[tmp.match(rxo.parse_dir)[0]];
    	            model.constraints[constraint] = model.constraints[constraint] || {};
    	            model.constraints[constraint][tmp] = rhs;
    	        ////////////////////////////////////
    	        } else if(rxo.is_unrestricted.test(tmp)){
    	            // Get the array of unrestricted
    	            ary = tmp.match(rxo.parse_int).slice(1);

    	            // Since we have an int, our model should too
    	            model.unrestricted = model.unrestricted || {};

    	            ary.forEach(function(d){
    	                d = d.replace(";","");
    	                model.unrestricted[d] = 1;
    	            });
    	        }
    	    }
    	    return model;
    	}


    	 /*************************************************************
    	 * Method: from_JSON
    	 * Scope: Public:
    	 * Agruments: model: The model we want solver to operate on
    	 * Purpose: Convert a friendly JSON model into a model for a
    	 *          real solving library...in this case
    	 *          lp_solver
    	 **************************************************************/
    	function from_JSON(model){
    	    // Make sure we at least have a model
    	    if (!model) {
    	        throw new Error("Solver requires a model to operate on");
    	    }

    	    var output = "",
    	        lookup = {
    	            "max": "<=",
    	            "min": ">=",
    	            "equal": "="
    	        },
    	        rxClean = new RegExp("[^A-Za-z0-9_\[\{\}\/\.\&\#\$\%\~\'\@\^]", "gi");

    	    // Build the objective statement
    	    
    	    if(model.opType){
    	        
    	        output += model.opType + ":";

    	        // Iterate over the variables
    	        for(var x in model.variables){
    	            // Give each variable a self of 1 unless
    	            // it exists already
    	            model.variables[x][x] = model.variables[x][x] ? model.variables[x][x] : 1;

    	            // Does our objective exist here?
    	            if(model.variables[x][model.optimize]){
    	                output += " " + model.variables[x][model.optimize] + " " + x.replace(rxClean,"_");
    	            }
    	        }
    	    } else {
    	        output += "max:";
    	    }
    	    


    	    // Add some closure to our line thing
    	    output += ";\n\n";

    	    // And now... to iterate over the constraints
    	    for(var xx in model.constraints){
    	        for(var y in model.constraints[xx]){
    	            if(typeof lookup[y] !== "undefined"){
    	                
    	                for(var z in model.variables){

    	                    // Does our Constraint exist here?
    	                    if(typeof model.variables[z][xx] !== "undefined"){
    	                        output += " " + model.variables[z][xx] + " " + z.replace(rxClean,"_");
    	                    }
    	                }
    	                // Add the constraint type and value...

    	                output += " " + lookup[y] + " " + model.constraints[xx][y];
    	                output += ";\n";
    	                
    	            }
    	        }
    	    }

    	    // Are there any ints?
    	    if(model.ints){
    	        output += "\n\n";
    	        for(var xxx in model.ints){
    	            output += "int " + xxx.replace(rxClean,"_") + ";\n";
    	        }
    	    }

    	    // Are there any unrestricted?
    	    if(model.unrestricted){
    	        output += "\n\n";
    	        for(var xxxx in model.unrestricted){
    	            output += "unrestricted " + xxxx.replace(rxClean,"_") + ";\n";
    	        }
    	    }

    	    // And kick the string back
    	    return output;

    	}


    	Reformat = function (model) {
    	    // If the user is giving us an array
    	    // or a string, convert it to a JSON Model
    	    // otherwise, spit it out as a string
    	    if(model.length){
    	        return to_JSON(model);
    	    } else {
    	        return from_JSON(model);
    	    }
    	};
    	return Reformat;
    }

    /*global describe*/

    /*global require*/
    /*global it*/
    /*global console*/
    /*global process*/
    /*global exports*/
    /*global Promise*/


    // LP SOLVE CLI REFERENCE:
    // http://lpsolve.sourceforge.net/5.5/lp_solve.htm
    //
    //

    // var reformat = require("./Reformat.js");

    main$2.reformat = requireReformat();

    function clean_data(data){

        //
        // Clean Up
        // And Reformatting...
        //
        data = data.replace("\\r\\n","\r\n");


        data = data.split("\r\n");
        data = data.filter(function(x){
            
            var rx;
            
            //
            // Test 1
            rx = new RegExp(" 0$","gi");
            if(rx.test(x) === true){
                return false;
            }

            //
            // Test 2
            rx = new RegExp("\\d$","gi");
            if(rx.test(x) === false){
                return false;
            }
            

            return true;
        })
        .map(function(x){
            return x.split(/\:{0,1} +(?=\d)/);
        })
        .reduce(function(o,k,i){
            o[k[0]] = k[1];
            return o;
        },{});
        
        return data;
    }





    main$2.solve = function(model){
        //
        return new Promise(function(res, rej){
            //
            // Exit if we're in the browser...
            //
            if(typeof window !== "undefined"){
                rej("Function Not Available in Browser");
            }
            //
            // Convert JSON model to lp_solve format
            //
            var data = requireReformat()(model);
            
            
            if(!model.external){
                rej("Data for this function must be contained in the 'external' attribute. Not seeing anything there.");
            }
            
            // 
            // In the args, they *SHALL* have provided an executable
            // path to the solver they're piping the data into
            //
            if(!model.external.binPath){
                rej("No Executable | Binary path provided in arguments as 'binPath'");
            }
            
            //
            // They also need to provide an arg_array
            //
            if(!model.external.args){
                rej("No arguments array for cli | bash provided on 'args' attribute");
            }
            
            //
            // They also need a tempName so we know where to store
            // the temp file we're creating...
            //
            if(!model.external.tempName){
                rej("No 'tempName' given. This is necessary to produce a staging file for the solver to operate on");
            }
            
            
            
            //
            // To my knowledge, in Windows, you cannot directly pipe text into
            // an exe...
            //
            // Thus, our process looks like this...
            //
            // 1.) Convert a model to something an external solver can use
            // 2.) Save the results from step 1 as a temp-text file
            // 3.) Pump the results into an exe | whatever-linux-uses
            // 4.) 
            // 
            //
            
            var fs = require$$1;
            
            fs.writeFile(model.external.tempName, data, function(fe, fd){
                if(fe){
                    rej(fe);
                } else {
                    //
                    // So it looks like we wrote to a file and closed it.
                    // Neat.
                    //
                    // Now we need to execute our CLI...
                    var exec = require$$2.execFile;
                    
                    //
                    // Put the temp file name in the args array...
                    //
                    model.external.args.push(model.external.tempName);
                    
                    exec(model.external.binPath, model.external.args, function(e,data){
                        if(e){
                            
                            if(e.code === 1){
                                res(clean_data(data));
                            } else {
                                
                                var codes = {
                                    "-2": "Out of Memory",
                                    "1": "SUBOPTIMAL",
                                    "2": "INFEASIBLE",
                                    "3": "UNBOUNDED",
                                    "4": "DEGENERATE",
                                    "5": "NUMFAILURE",
                                    "6": "USER-ABORT",
                                    "7": "TIMEOUT",
                                    "9": "PRESOLVED",
                                    "25": "ACCURACY ERROR",
                                    "255": "FILE-ERROR"
                                };
                                
                                var ret_obj = {
                                    "code": e.code,
                                    "meaning": codes[e.code],
                                    "data": data
                                };
                                
                                rej(ret_obj);
                            }

                        } else {
                            // And finally...return it.
                            res(clean_data(data));
                        }
                    });
                }
            });
        });
    };

    /*global describe*/

    /*global require*/
    /*global it*/
    /*global console*/
    /*global process*/
    /*global exports*/
    /*global Promise*/
    /*global module*/

    var main$1 = {
        "lpsolve": main$2
    };

    /*global describe*/

    var Polyopt;
    var hasRequiredPolyopt;

    function requirePolyopt () {
    	if (hasRequiredPolyopt) return Polyopt;
    	hasRequiredPolyopt = 1;
    	/*global require*/
    	/*global module*/
    	/*global it*/
    	/*global console*/
    	/*global process*/

    	    /***************************************************************
    	     * Method: polyopt
    	     * Scope: private
    	     * Agruments:
    	     *        model: The model we want solver to operate on.
    	                     Because we're in here, we're assuming that
    	                     we're solving a multi-objective optimization
    	                     problem. Poly-Optimization. polyopt.

    	                     This model has to be formed a little differently
    	                     because it has multiple objective functions.
    	                     Normally, a model has 2 attributes: opType (string,
    	                     "max" or "min"), and optimize (string, whatever
    	                     attribute we're optimizing.

    	                     Now, there is no opType attribute on the model,
    	                     and optimize is an object of attributes to be
    	                     optimized, and how they're to be optimized.
    	                     For example:

    	                     ...
    	                     "optimize": {
    	                        "pancakes": "max",
    	                        "cost": "minimize"
    	                     }
    	                     ...


    	     **************************************************************/

    	Polyopt = function(solver, model){

    	    // I have no idea if this is actually works, or what,
    	    // but here is my algorithm to solve linear programs
    	    // with multiple objective functions

    	    // 1. Optimize for each constraint
    	    // 2. The results for each solution is a vector
    	    //    representing a vertex on the polytope we're creating
    	    // 3. The results for all solutions describes the shape
    	    //    of the polytope (would be nice to have the equation
    	    //    representing this)
    	    // 4. Find the mid-point between all vertices by doing the
    	    //    following (a_1 + a_2 ... a_n) / n;
    	    var objectives = model.optimize,
    	        new_constraints = JSON.parse(JSON.stringify(model.optimize)),
    	        keys = Object.keys(model.optimize),
    	        tmp,
    	        counter = 0,
    	        vectors = {},
    	        vector_key = "",
    	        obj = {},
    	        pareto = [],
    	        i,j,x,y;

    	    // Delete the optimize object from the model
    	    delete model.optimize;

    	    // Iterate and Clear
    	    for(i = 0; i < keys.length; i++){
    	        // Clean up the new_constraints
    	        new_constraints[keys[i]] = 0;
    	    }

    	    // Solve and add
    	    for(i = 0; i < keys.length; i++){

    	        // Prep the model
    	        model.optimize = keys[i];
    	        model.opType = objectives[keys[i]];

    	        // solve the model
    	        tmp = solver.Solve(model, undefined, undefined, true);

    	        // Only the variables make it into the solution;
    	        // not the attributes.
    	        //
    	        // Because of this, we have to add the attributes
    	        // back onto the solution so we can do math with
    	        // them later...

    	        // Loop over the keys
    	        for(y in keys){
    	            // We're only worried about attributes, not variables
    	            if(!model.variables[keys[y]]){
    	                // Create space for the attribute in the tmp object
    	                tmp[keys[y]] = tmp[keys[y]] ? tmp[keys[y]] : 0;
    	                // Go over each of the variables
    	                for(x in model.variables){
    	                    // Does the variable exist in tmp *and* does attribute exist in this model?
    	                    if(model.variables[x][keys[y]] && tmp[x]){
    	                        // Add it to tmp
    	                        tmp[keys[y]] += tmp[x] * model.variables[x][keys[y]];
    	                    }
    	                }
    	            }
    	        }

    	        // clear our key
    	        vector_key = "base";
    	        // this makes sure that if we get
    	        // the same vector more than once,
    	        // we only count it once when finding
    	        // the midpoint
    	        for(j = 0; j < keys.length; j++){
    	            if(tmp[keys[j]]){
    	                vector_key += "-" + ((tmp[keys[j]] * 1000) | 0) / 1000;
    	            } else {
    	                vector_key += "-0";
    	            }
    	        }

    	        // Check here to ensure it doesn't exist
    	        if(!vectors[vector_key]){
    	            // Add the vector-key in
    	            vectors[vector_key] = 1;
    	            counter++;
    	            
    	            // Iterate over the keys
    	            // and update our new constraints
    	            for(j = 0; j < keys.length; j++){
    	                if(tmp[keys[j]]){
    	                    new_constraints[keys[j]] += tmp[keys[j]];
    	                }
    	            }
    	            
    	            // Push the solution into the paretos
    	            // array after cleaning it of some
    	            // excess data markers
    	            
    	            delete tmp.feasible;
    	            delete tmp.result;            
    	            pareto.push(tmp);
    	        }
    	    }

    	    // Trying to find the mid-point
    	    // divide each constraint by the
    	    // number of constraints
    	    // *midpoint formula*
    	    // (x1 + x2 + x3) / 3
    	    for(i = 0; i < keys.length; i++){
    	        model.constraints[keys[i]] = {"equal": new_constraints[keys[i]] / counter};
    	    }

    	    // Give the model a fake thing to optimize on
    	    model.optimize = "cheater-" + Math.random();
    	    model.opType = "max";

    	    // And add the fake attribute to the variables
    	    // in the model
    	    for(i in model.variables){
    	        model.variables[i].cheater = 1;
    	    }
    	    
    	    // Build out the object with all attributes
    	    for(i in pareto){
    	        for(x in pareto[i]){
    	            obj[x] = obj[x] || {min: 1e99, max: -1e99};
    	        }
    	    }
    	    
    	    // Give each pareto a full attribute list
    	    // while getting the max and min values
    	    // for each attribute
    	    for(i in obj){
    	        for(x in pareto){
    	            if(pareto[x][i]){
    	                if(pareto[x][i] > obj[i].max){
    	                    obj[i].max = pareto[x][i];
    	                } 
    	                if(pareto[x][i] < obj[i].min){
    	                    obj[i].min = pareto[x][i];
    	                }
    	            } else {
    	                pareto[x][i] = 0;
    	                obj[i].min = 0;
    	            }
    	        }
    	    }
    	    // Solve the model for the midpoints
    	    tmp =  solver.Solve(model, undefined, undefined, true);
    	    
    	    return {
    	        midpoint: tmp,
    	        vertices: pareto,
    	        ranges: obj
    	    };    

    	};
    	return Polyopt;
    }

    /*global describe*/

    /*global require*/
    /*global module*/
    /*global it*/
    /*global console*/
    /*global process*/
    /*global setTimeout*/
    /*global self*/


    //-------------------------------------------------------------------
    // SimplexJS
    // https://github.com/
    // An Object-Oriented Linear Programming Solver
    //
    // By Justin Wolcott (c)
    // Licensed under the MIT License.
    //-------------------------------------------------------------------

    var Tableau = Tableau$3;
    var Model = Model_1;
    var branchAndCut = branchAndCut$1;
    var expressions = expressions$2;
    var validation = Validation;
    var Constraint = expressions.Constraint;
    var Variable = expressions.Variable;
    var Numeral = expressions.Numeral;
    var Term = expressions.Term;
    var External = main$1;

    // Place everything under the Solver Name Space
    var Solver = function () {

        this.Model = Model;
        this.branchAndCut = branchAndCut;
        this.Constraint = Constraint;
        this.Variable = Variable;
        this.Numeral = Numeral;
        this.Term = Term;
        this.Tableau = Tableau;
        this.lastSolvedModel = null;

        this.External = External;

        /*************************************************************
         * Method: Solve
         * Scope: Public:
         * Agruments:
         *        model: The model we want solver to operate on
         *        precision: If we're solving a MILP, how tight
         *                   do we want to define an integer, given
         *                   that 20.000000000000001 is not an integer.
         *                   (defaults to 1e-9)
         *            full: *get better description*
         *        validate: if left blank, it will get ignored; otherwise
         *                  it will run the model through all validation
         *                  functions in the *Validate* module
         **************************************************************/
        this.Solve = function (model, precision, full, validate) {
            //
            // Run our validations on the model
            // if the model doesn't have a validate
            // attribute set to false
            //
            if(validate){
                for(var test in validation){
                    model = validation[test](model);
                }
            }

            // Make sure we at least have a model
            if (!model) {
                throw new Error("Solver requires a model to operate on");
            }

            //
            // If the objective function contains multiple objectives,
            // pass it to the multi-solver thing...
            //
            if(typeof model.optimize === "object"){
                if(Object.keys(model.optimize > 1)){
                    return requirePolyopt()(this, model);
                }
            }

    // /////////////////////////////////////////////////////////////////////
    // *********************************************************************
    // START
    // Try our hand at handling external solvers...
    // START
    // *********************************************************************
    // /////////////////////////////////////////////////////////////////////
            if(model.external){

                var solvers = Object.keys(External);
                solvers = JSON.stringify(solvers);
                
                //
                // The model needs to have a "solver" attribute if nothing else
                // for us to pass data into
                //
                if(!model.external.solver){
                    throw new Error("The model you provided has an 'external' object that doesn't have a solver attribute. Use one of the following:" + solvers);
                }
                
                //
                // If the solver they request doesn't exist; provide them
                // with a list of possible options:
                //
                if(!External[model.external.solver]){
                    throw new Error("No support (yet) for " + model.external.solver + ". Please use one of these instead:" + solvers);
                }
                
                return External[model.external.solver].solve(model);
                

    // /////////////////////////////////////////////////////////////////////
    // *********************************************************************
    //  END
    // Try our hand at handling external solvers...
    //  END
    // *********************************************************************
    // /////////////////////////////////////////////////////////////////////

            } else {

                if (model instanceof Model === false) {
                    model = new Model(precision).loadJson(model);
                }

                var solution = model.solve();
                this.lastSolvedModel = model;
                solution.solutionSet = solution.generateSolutionSet();

                // If the user asks for a full breakdown
                // of the tableau (e.g. full === true)
                // this will return it
                if (full) {
                    return solution;
                } else {
                    // Otherwise; give the user the bare
                    // minimum of info necessary to carry on

                    var store = {};

                    // 1.) Add in feasibility to store;
                    store.feasible = solution.feasible;

                    // 2.) Add in the objective value
                    store.result = solution.evaluation;

                    store.bounded = solution.bounded;
                    
                    if(solution._tableau.__isIntegral){
                        store.isIntegral = true;
                    }

                    // 3.) Load all of the variable values
                    Object.keys(solution.solutionSet)
                        .forEach(function (d) {
                            //
                            // When returning data in standard format,
                            // Remove all 0's
                            //
                            if(solution.solutionSet[d] !== 0){
                                store[d] = solution.solutionSet[d];
                            }
                            
                        });

                    return store;
                }

            }

        };

        /*************************************************************
         * Method: ReformatLP
         * Scope: Public:
         * Agruments: model: The model we want solver to operate on
         * Purpose: Convert a friendly JSON model into a model for a
         *          real solving library...in this case
         *          lp_solver
         **************************************************************/
        this.ReformatLP = requireReformat();


         /*************************************************************
         * Method: MultiObjective
         * Scope: Public:
         * Agruments:
         *        model: The model we want solver to operate on
         *        detail: if false, or undefined; it will return the
         *                result of using the mid-point formula; otherwise
         *                it will return an object containing:
         *
         *                1. The results from the mid point formula
         *                2. The solution for each objective solved
         *                   in isolation (pareto)
         *                3. The min and max of each variable along
         *                   the frontier of the polytope (ranges)
         * Purpose: Solve a model with multiple objective functions.
         *          Since a potential infinite number of solutions exist
         *          this naively returns the mid-point between
         *
         * Note: The model has to be changed a little to work with this.
         *       Before an *opType* was required. No more. The objective
         *       attribute of the model is now an object instead of a
         *       string.
         *
         *  *EXAMPLE MODEL*
         *
         *   model = {
         *       optimize: {scotch: "max", soda: "max"},
         *       constraints: {fluid: {equal: 100}},
         *       variables: {
         *           scotch: {fluid: 1, scotch: 1},
         *           soda: {fluid: 1, soda: 1}
         *       }
         *   }
         *
         **************************************************************/
        this.MultiObjective = function(model){
            return requirePolyopt()(this, model);
        };
    };

    // var define = define || undefined;
    // var window = window || undefined;

    // If the project is loading through require.js, use `define` and exit
    if (typeof window === "object"){
        window.solver = new Solver();
    } else if (typeof self === "object"){
        self.solver = new Solver();
    }
    // Ensure that its available in node.js env
    var main = new Solver();

    var solver = /*@__PURE__*/getDefaultExportFromCjs(main);

    /*****************************************************************************
     * Copyright (c) 2023 Stephan Spengler
     *
     * The Train Valley 2 Resource Flow Visualiser is licensed
     * under the GNU General Public License version 3.
     *****************************************************************************/
    function optimiseLayout(graph, layout) {
        var constraints = {};
        var variables = {};
        // X variables
        layout.forEach(function (nodes, level) {
            return nodes.forEach(function (_, i) {
                variables["vx_".concat(level, "_").concat(i)] = {
                    weight: 0.001, // keep order if possible
                };
                constraints["cx_".concat(level, "_").concat(i, "_1")] = {
                    min: 0,
                };
                variables["vx_".concat(level, "_").concat(i)]["cx_".concat(level, "_").concat(i, "_1")] = 1;
                constraints["cx_".concat(level, "_").concat(i, "_2")] = {
                    max: nodes.length - 1,
                };
                variables["vx_".concat(level, "_").concat(i)]["cx_".concat(level, "_").concat(i, "_2")] = 1;
            });
        });
        // Y variables, XY constraints
        layout.forEach(function (nodes, level) {
            for (var i = 0; i < nodes.length; i++)
                for (var j = 0; j < nodes.length; j++) {
                    if (i == j)
                        continue;
                    variables["vy_".concat(level, "_").concat(i, "_").concat(j)] = {};
                    var n = nodes.length;
                    constraints["cxy_".concat(level, "_").concat(i, "_").concat(j, "_1")] = {
                        max: -1,
                    };
                    variables["vx_".concat(level, "_").concat(i)]["cxy_".concat(level, "_").concat(i, "_").concat(j, "_1")] = 1;
                    variables["vx_".concat(level, "_").concat(j)]["cxy_".concat(level, "_").concat(i, "_").concat(j, "_1")] = -1;
                    variables["vy_".concat(level, "_").concat(i, "_").concat(j)]["cxy_".concat(level, "_").concat(i, "_").concat(j, "_1")] = -n;
                    constraints["cxy_".concat(level, "_").concat(i, "_").concat(j, "_2")] = {
                        min: 1 - n,
                    };
                    variables["vx_".concat(level, "_").concat(i)]["cxy_".concat(level, "_").concat(i, "_").concat(j, "_2")] = 1;
                    variables["vx_".concat(level, "_").concat(j)]["cxy_".concat(level, "_").concat(i, "_").concat(j, "_2")] = -1;
                    variables["vy_".concat(level, "_").concat(i, "_").concat(j)]["cxy_".concat(level, "_").concat(i, "_").concat(j, "_2")] = -n;
                }
        });
        // Z variables, YZ constraints
        for (var level = 0; level < layout.length - 1; level++)
            for (var a = 0; a < layout[level].length; a++)
                for (var c = a + 1; c < layout[level].length; c++)
                    for (var _i = 0, _a = graph.successors(layout[level][a]); _i < _a.length; _i++) {
                        var bn = _a[_i];
                        for (var _b = 0, _c = graph.successors(layout[level][c]); _b < _c.length; _b++) {
                            var dn = _c[_b];
                            if (bn === dn)
                                continue;
                            var b = layout[level + 1].indexOf(bn);
                            var d = layout[level + 1].indexOf(dn);
                            variables["vz_".concat(level, "_").concat(a, "_").concat(b, "_").concat(c, "_").concat(d)] = {
                                weight: 1,
                            };
                            constraints["cyz_".concat(level, "_").concat(a, "_").concat(b, "_").concat(c, "_").concat(d, "_1")] = {
                                max: 0,
                            };
                            variables["vy_".concat(level, "_").concat(a, "_").concat(c)]["cyz_".concat(level, "_").concat(a, "_").concat(b, "_").concat(c, "_").concat(d, "_1")] = 1;
                            variables["vy_".concat(level + 1, "_").concat(b, "_").concat(d)]["cyz_".concat(level, "_").concat(a, "_").concat(b, "_").concat(c, "_").concat(d, "_1")] = -1;
                            variables["vz_".concat(level, "_").concat(a, "_").concat(b, "_").concat(c, "_").concat(d)]["cyz_".concat(level, "_").concat(a, "_").concat(b, "_").concat(c, "_").concat(d, "_1")] = -1;
                            constraints["cyz_".concat(level, "_").concat(a, "_").concat(b, "_").concat(c, "_").concat(d, "_2")] = {
                                max: 0,
                            };
                            variables["vy_".concat(level, "_").concat(a, "_").concat(c)]["cyz_".concat(level, "_").concat(a, "_").concat(b, "_").concat(c, "_").concat(d, "_2")] = -1;
                            variables["vy_".concat(level + 1, "_").concat(b, "_").concat(d)]["cyz_".concat(level, "_").concat(a, "_").concat(b, "_").concat(c, "_").concat(d, "_2")] = 1;
                            variables["vz_".concat(level, "_").concat(a, "_").concat(b, "_").concat(c, "_").concat(d)]["cyz_".concat(level, "_").concat(a, "_").concat(b, "_").concat(c, "_").concat(d, "_2")] = -1;
                        }
                    }
        var ints = {};
        Object.keys(variables).forEach(function (key) { return ints[key] = true; });
        var result = solver.Solve({
            optimize: "weight",
            opType: "min",
            constraints: constraints,
            variables: variables,
            ints: ints,
            options: {
                timeout: 1000,
            },
        });
        return layout.map(function (nodes, level) { return nodes
            .map(function (node, i) { return ({ node: node, result: result["vx_".concat(level, "_").concat(i)] || 0, }); })
            .sort(function (a, b) { return a.result - b.result; })
            .map(function (a) { return a.node; }); });
    }

    /*****************************************************************************
     * Copyright (c) 2023 Stephan Spengler
     *
     * The Train Valley 2 Resource Flow Visualiser is licensed
     * under the GNU General Public License version 3.
     *****************************************************************************/
    var Graph = /** @class */ (function (_super) {
        __extends(Graph, _super);
        function Graph() {
            return _super !== null && _super.apply(this, arguments) || this;
        }
        return Graph;
    }(TypedGraph));
    var base = {
        level: 0,
        x: 0,
        y: 0,
        width: 40,
        height: 40,
        amount: 0,
    };
    function createGraph() {
        var graph = new Graph();
        var resources = new Map();
        var factories = [];
        $("#factories").children().get().forEach(function (el) {
            var obj = $(el);
            var resource = obj.data("resource");
            var destructed = obj.find(".arrow").hasClass("right");
            var people = !obj.find(".people").hasClass("off");
            var power = !obj.find(".electricity").hasClass("off");
            var requires = obj.find(".resources>*").map(function (_, req) { return $(req).data("resource"); }).get();
            var amount = Number(obj.find(".number").text()) || 0;
            resources.set(resource, 0);
            requires.forEach(function (resource) { return resources.set(resource, 0); });
            if (destructed)
                factories.push({
                    inputs: requires,
                    outputs: [resource],
                    needsPeople: people,
                    needsPower: power,
                });
            else {
                resources.set(resource, amount);
                factories.push({
                    inputs: [resource],
                    outputs: requires,
                    needsPeople: people,
                    needsPower: power,
                });
            }
        });
        resources.forEach(function (amount, r) {
            graph.setNode(r, __assign(__assign({}, base), { type: "resource", amount: amount }));
        });
        factories.forEach(function (factory, idx) {
            var id = "f_".concat(idx);
            graph.setNode(id, __assign(__assign({}, base), { type: "factory", factory: factory }));
            factory.inputs.forEach(function (resource) { return graph.setEdge(resource, id, {}); });
            factory.outputs.forEach(function (resource) { return graph.setEdge(id, resource, {}); });
        });
        return graph;
    }
    function createLayout(graph) {
        if (graph.nodes().length === 0)
            //empty graph
            return;
        // create subdivision of g such that no edge spans two levels
        var helperGraph = new Graph();
        var helperCnt = 0;
        graph.nodes().forEach(function (node) { return helperGraph.setNode(node, graph.node(node)); });
        graph.edges().forEach(function (edge) {
            var v = graph.node(edge.v);
            var w = graph.node(edge.w);
            var last = edge.v;
            for (var level = v.level + 1; level < w.level; level++) {
                var helper = "h" + helperCnt++;
                helperGraph.setNode(helper, __assign(__assign({}, base), { type: "helper", level: level, target: edge.w }));
                helperGraph.setEdge(last, helper, {});
                last = helper;
            }
            helperGraph.setEdge(last, edge.w, {});
        });
        // layout is string[level][idx]
        var maxLevel = Math.max.apply(Math, helperGraph.nodes().map(function (node) { return helperGraph.node(node).level; }));
        var layout = new Array(maxLevel + 1).fill(undefined).map(function (_) { return []; });
        helperGraph.nodes().forEach(function (node) { return layout[helperGraph.node(node).level].push(node); });
        // call LP solver
        layout = optimiseLayout(helperGraph.graph, layout);
        // calculate node positions, centered in each layer
        var width = Math.max.apply(Math, layout.map(function (layer) { return layer.length; }));
        layout.forEach(function (layer, level) {
            return layer.forEach(function (node, idx) {
                helperGraph.node(node).x = 50 + 100 * (width / 2 - layer.length / 2 + idx);
                helperGraph.node(node).y = -50 + (layout.length - level) * 100;
            });
        });
        // calculate edge shapes between nodes
        graph.edges().forEach(function (edge) {
            var v = graph.node(edge.v);
            var w = graph.node(edge.w);
            var points = [v];
            var last = edge.v;
            while (helperGraph.node(last).level + 1 < w.level) {
                var next = helperGraph.successors(last).find(function (node) {
                    var label = helperGraph.node(node);
                    return label.type === "helper" && label.target === edge.w;
                });
                points.push(helperGraph.node(next));
                last = next;
            }
            points.push(w);
            graph.edge(edge).points = points;
        });
    }

    /*****************************************************************************
     * Copyright (c) 2023 Stephan Spengler
     *
     * The Train Valley 2 Resource Flow Visualiser is licensed
     * under the GNU General Public License version 3.
     *****************************************************************************/
    function redrawGraph(graph) {
        var svg = document.getElementById("canvas");
        svg.innerHTML = "";
        // resize svg
        var value = function (fun) { return graph.edges().reduce(function (acc, edge) { return Math.max(acc, (graph.edge(edge).points || []).reduce(function (acc, point) { return Math.max(acc, fun(point)); }, 0)); }, 0); };
        var width = value(function (point) { return point.x; });
        var height = value(function (point) { return point.y; });
        $("#canvas").css("height", height + 50).css("width", width + 50);
        // draw edges
        graph.edges().forEach(function (edge) {
            var points = graph.edge(edge).points || [];
            var last = points.pop();
            while (points.length > 0) {
                var next = points.pop();
                svg.appendChild(line(last.x, last.y, next.x, next.y));
                last = next;
            }
        });
        // draw nodes
        graph.nodes().forEach(function (node) {
            var v = graph.node(node);
            switch (v.type) {
                case "resource":
                    svg.appendChild(circle(v.x, v.y, 20));
                    svg.appendChild(image(v.x - 20, v.y - 20, 40, node));
                    var txt = text(v.x + 20, v.y - 20, String(v.amount));
                    var rct = centeredRect(v.x + 20, v.y - 20, 20, 20, "amount", 10);
                    svg.appendChild(rct);
                    svg.appendChild(txt);
                    var width_1 = txt.getComputedTextLength() + 10;
                    rct.setAttribute("x", "".concat(v.x + 20 - width_1 / 2));
                    rct.setAttribute("width", "".concat(width_1));
                    break;
                case "factory":
                    svg.appendChild(centeredRect(v.x, v.y, 40, 40, "factory", 10));
                    if (!v.factory.needsPeople) {
                        svg.appendChild(circle(v.x - 20, v.y + 20, 10, "people"));
                        svg.appendChild(image(v.x - 30, v.y + 10, 20, "people"));
                        svg.appendChild(line(v.x - 25, v.y + 25, v.x - 15, v.y + 15, "people"));
                        svg.appendChild(line(v.x - 25, v.y + 15, v.x - 15, v.y + 25, "people"));
                    }
                    if (v.factory.needsPower) {
                        svg.appendChild(circle(v.x - 20, v.y - 20, 10, "power"));
                        svg.appendChild(image(v.x - 30, v.y - 30, 20, "electricity"));
                    }
                    break;
            }
        });
    }
    function line(x1, y1, x2, y2, clazz) {
        if (clazz === void 0) { clazz = ""; }
        var line = document.createElementNS("http://www.w3.org/2000/svg", "line");
        line.setAttribute("class", clazz);
        line.setAttribute("x1", "".concat(x1));
        line.setAttribute("y1", "".concat(y1));
        line.setAttribute("x2", "".concat(x2));
        line.setAttribute("y2", "".concat(y2));
        return line;
    }
    function circle(cx, cy, r, clazz) {
        if (clazz === void 0) { clazz = ""; }
        var circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        circle.setAttribute("class", clazz);
        circle.setAttribute("cx", "".concat(cx));
        circle.setAttribute("cy", "".concat(cy));
        circle.setAttribute("r", "".concat(r));
        return circle;
    }
    function rect(x, y, width, height, clazz, rx) {
        if (clazz === void 0) { clazz = ""; }
        if (rx === void 0) { rx = 0; }
        var rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
        rect.setAttribute("class", clazz);
        rect.setAttribute("x", "".concat(x));
        rect.setAttribute("y", "".concat(y));
        rect.setAttribute("width", "".concat(width));
        rect.setAttribute("height", "".concat(height));
        rect.setAttribute("rx", "".concat(rx));
        return rect;
    }
    function centeredRect(cx, cy, width, height, clazz, rx) {
        if (clazz === void 0) { clazz = ""; }
        return rect(cx - width / 2, cy - height / 2, width, height, clazz, rx);
    }
    function image(x, y, size, src) {
        var image = document.createElementNS("http://www.w3.org/2000/svg", "image");
        image.setAttributeNS(null, "x", "".concat(x));
        image.setAttributeNS(null, "y", "".concat(y));
        image.setAttributeNS(null, "width", "".concat(size));
        image.setAttributeNS(null, "height", "".concat(size));
        image.setAttributeNS("http://www.w3.org/1999/xlink", "href", "images/".concat(src, ".png"));
        return image;
    }
    function text(x, y, content, clazz) {
        if (clazz === void 0) { clazz = ""; }
        var text = document.createElementNS("http://www.w3.org/2000/svg", "text");
        text.setAttribute("class", clazz);
        text.setAttribute("x", "".concat(x));
        text.setAttribute("y", "".concat(y));
        text.textContent = content;
        return text;
    }

    /*****************************************************************************
     * Copyright (c) 2023 Stephan Spengler
     *
     * The Train Valley 2 Resource Flow Visualiser is licensed
     * under the GNU General Public License version 3.
     *****************************************************************************/
    function updateAmount(graph, order) {
        if (!graph || !order)
            return updateLayout();
        // calculate amount
        order.forEach(function (node) {
            var preds = graph.predecessors(node);
            var label = graph.node(node);
            var amounts = preds.map(function (pre) { return graph.node(pre).amount; });
            switch (graph.node(node).type) {
                case "factory":
                    label.amount = Math.max.apply(Math, amounts);
                case "resource":
                    label.amount += amounts.reduce(function (acc, curr) { return acc + curr; }, 0);
            }
        });
    }
    function updateIcons(_factoryIndex) {
        updateLayout();
    }
    function updateLayout() {
        var graph = createGraph();
        try {
            // throws exception if graph contains a cycle
            var order = graphlib$1.alg.topsort(graph.graph);
            // assign level to each node
            order.forEach(function (node) {
                var pre = graph.predecessors(node);
                graph.node(node).level = (pre && pre.length) ? Math.max.apply(Math, pre.map(function (node) { return graph.node(node).level; })) + 1 : 0;
            });
            createLayout(graph);
        }
        catch (err) {
            console.log(err, "falling back to dagre");
            dagre.layout(graph.graph);
        }
        redrawGraph(graph);
    }

    /*****************************************************************************
     * Copyright (c) 2023 Stephan Spengler
     *
     * The Train Valley 2 Resource Flow Visualiser is licensed
     * under the GNU General Public License version 3.
     *****************************************************************************/
    $(function () {
        $("#resource-select").append(groups.map(function (group) {
            return $("<div>", { class: "group" }).append(group.map(function (resource) {
                return $("<div>", { class: "resource" }).css("background-image", "url(\"images/".concat(resource, ".png\")")).data("resource", resource);
            }));
        })).on("mouseleave", function () { $(this).hide(); });
        $("#factory-add .button").on("click", function (event) { return selectResource(event, addFactory); });
    });
    function addFactory(resource) {
        var preset = presets[resource];
        var factory = $("<div>", {
            class: "factory box",
        }).appendTo($("#factories")).data("resource", resource);
        factory.append($("<div>", { class: "resource toggle" }).css("background-image", "url(\"images/".concat(resource, ".png\")")).on("click", function () {
            factory.remove();
            updateLayout();
        }), $("<div>").append($("<div>", { class: "arrow left" }).on("click", function () {
            $(this).toggleClass("left");
            $(this).toggleClass("right");
            updateLayout();
        })), $("<div>", { class: "requires box" }).append($("<div>", { class: "people resource toggle" }).css("background-image", "url(\"images/people.png\")").on("click", function () {
            $(this).toggleClass("off");
            updateIcons(factory.index());
        }), $("<div>", {
            class: "electricity resource toggle".concat(preset.needsPower ? "" : " off"),
        }).css("background-image", "url(\"images/electricity.png\")").on("click", function () {
            $(this).toggleClass("off");
            updateIcons(factory.index());
        }), $("<div>", { class: "separator" }), $("<div>", { class: "resources flex" }), $("<div>", { class: "button round plus" }).on("click", function (event) {
            return selectResource(event, function (resource) { return addInput(factory, resource, true); });
        })), $("<div>", { class: "stretch" }), $("<div>", { class: "separator" }), $("<div>", { class: "number", contenteditable: true }).text("0").on("input", function () { return updateAmount(); }), $("<div>", { class: "spinner", }).append($("<div>", { class: "button arrow up" }).on("click", function () {
            var el = $(this).parents(".factory").find(".number");
            el.text((Number(el.text()) || 0) + 1);
            updateAmount();
        }), $("<div>", { class: "button arrow down" }).on("click", function () {
            var el = $(this).parents(".factory").find(".number");
            el.text((Number(el.text()) || 0) - 1);
            updateAmount();
        })));
        preset.inputs.forEach(function (input) { return addInput(factory, input); });
        updateLayout();
    }
    function addInput(factory, input, update) {
        factory.find(".requires .resources").append($("<div>", { class: "resource toggle" }).css("background-image", "url(\"images/".concat(input, ".png\")")).data("resource", input).on("click", function () {
            $(this).remove();
            updateLayout();
        }));
        update && updateLayout();
    }
    function selectResource(event, callback) {
        var div = $("#resource-select");
        var w = div.outerWidth(true) || 0;
        var h = div.outerHeight(true) || 0;
        var x = Math.max(0, event.clientX - w / 2);
        var y = Math.max(0, event.clientY - h / 2);
        div.css("left", "".concat(x, "px"));
        div.css("top", "".concat(y, "px"));
        div.find(".resource").off("click").on("click", function (event) {
            if (!event.shiftKey && !event.ctrlKey)
                div.hide();
            callback($(this).data("resource"));
        });
        div.show();
    }

})(null, null);
