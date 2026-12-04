# Train Valley 2 Resource Flow Visualiser

Plan the production chains of a Train Valley 2 level: enter the factories and how much of each resource you need, and the visualiser shows how much every factory has to produce and how to split it into trains.

**[Open the visualiser](https://sadret.github.io/train-valley-2/)**

## Usage

- **Factories:** add one with the **+** below the factory list and pick it by its product (Esc closes the list). Where a preset is available, the factory starts with the inputs and requirements of the matching factory in the game. Use the **+** next to a factory's inputs or outputs to add resources, and click a resource to remove it; a factory without outputs is removed. Add an input several times if the factory needs several of it per unit it produces, for example glass twice for 2 glass per diamond. The people and electricity icons toggle whether the factory needs workers and power.
- **Demand:** the resource list has a row for every resource in use. Set how much of it you need with the −5, −1, +1 and +5 buttons, or double-click the number to reset it to 0. The graph then shows the amount for every resource and factory: a factory produces as much as its most demanded output needs, and a resource is needed for its own demand plus what the factories using it consume.
- **Trains:** the buttons in the corner of the graph choose what each number shows (amount and trains `XX: X|X`, amount only `XX`, or trains only `X|X`) and the length of your primary and secondary trains in wagons. An amount is split into primary and secondary trains that add up exactly, with as many secondary trains as possible. If that is not possible, it shows as many secondary trains as fit and the remaining wagons as `+r`. If you set only one length, it shows as many trains of that length as fit and the remaining wagons as `+r`.
- **Links and history:** the page's URL always holds the current factories, demand and train settings, so you can bookmark it, share it or duplicate the tab. Every change also adds a history entry, so the browser's back and forward buttons undo and redo changes.

### Load a level from the game

On Windows, `read_memory.py` reads the level loaded in the running game and opens it in the visualiser with the factories and the stations' demand filled in. It needs Python 3 (standard library only) and only reads the game's memory, it never changes anything.

```
python read_memory.py                  # serve this repository locally and open the level in it
python read_memory.py --app-url URL    # open the level in a deployed copy instead (run.bat uses the live site)
python read_memory.py --print          # only print the level
python read_memory.py --json FILE      # also save everything read from the game
```

The script finds the game's data by name, but depends on the game's Unity version (2021.3, 64 bit). Its docstring explains what it reads and which objects it skips.

The level is passed to the page as JSON in the URL, in the same format as the page's own URL, which also works for your own links:

```
index.html?factories=[{"inputs":["coal","iron_ore"],"outputs":["steel_slabs"],"needsPeople":true,"needsPower":false}]&amounts={"steel_slabs":10}
```

The train settings can be added as `mode` (`total` or `trains`), `primary` and `secondary` (lengths from 2 to 7), for example `&mode=trains&primary=3`. Without them, the numbers show amount and trains, with no train lengths set.

## Licence

The visualiser is licensed under the GNU General Public License v3.0, see [licence.txt](licence.txt).

It bundles dagre, which includes graphlib. Both are under the MIT licence with the same copyright notice. The licence text is in [script.js.LICENCE.txt](script.js.LICENCE.txt), which the build generates.

The images in [images/](images/) are taken from the game and are used with the permission of Flazm Interactive Entertainment. They are not covered by the GNU General Public License:

Copyright © Flazm Interactive Entertainment UAB. All Rights Reserved. [www.flazm.com](https://flazm.com/)

## Development

Requires Node.js.

```
npm install
npm run build
```

The build type-checks the code with TypeScript 7, then bundles `ts/index.ts` into `script.js` and `ts/solver.ts` into `solver.js` with Rollup, esbuild and terser. The built files are committed because GitHub Pages serves the repository as it is, so rebuild before committing changes to the sources.

To try it locally, serve the folder over HTTP, for example with `python -m http.server`, and open http://localhost:8000. Browsers may block the solver's Web Worker on `file://` pages.

- `ts/index.ts` builds the page, `ts/model.ts` holds the graph and computes the amounts, and `ts/data.ts` lists the factories that can be added. The icons in `images/` are named after the resources.
- `ts/layout.ts` arranges the graph in layers, and `ts/solver.ts` searches for an order within each layer with few crossing edges. The solver runs in a Web Worker, which is why it is a separate bundle.
- The JavaScript target (ES2022) is set in both `tsconfig.json` and `rollup.config.js`; keep them in sync.
- The build fails if a bundled package has a licence other than MIT, ISC, 0BSD, BSD-2-Clause, BSD-3-Clause or Apache-2.0. It also fails if the solver bundles any package, because `solver.js` has no licence file.
