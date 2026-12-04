/*****************************************************************************
 * Copyright (c) 2023-2026 Stephan Spengler
 *
 * The Train Valley 2 Resource Flow Visualiser is licensed
 * under the GNU General Public License version 3.
 *****************************************************************************/

import { Layout, Query, Result } from "./types";

// the predecessors of each node
type Preds = Map<string, string[]>;

// runs as a Web Worker: optimises the query it receives and posts every improvement,
// until there are no crossings left or the worker is terminated
self.onmessage = (event: MessageEvent<Query>) => optimise(event.data, result => self.postMessage(result));

// reports the initial layout and then every improvement
function optimise({ nodes, edges, layers }: Query, report: (result: Result) => void): void {
    const graph: Preds = new Map(nodes.map(node => [node, []]));
    edges.forEach(edge => graph.get(edge.w)?.push(edge.v));

    let best = getBadness(graph, layers);
    report({ layout: layers, badness: best });

    // do random runs until there are no crossings left
    while (best > 0) {
        // pick a random layer and shuffle it
        const pivot = Math.floor(Math.random() * layers.length);
        shuffle(layers[pivot]);

        // iterate down
        for (let upper = pivot, lower = upper + 1; upper < layers.length - 1; upper++, lower++)
            doIteration(graph, layers, upper, lower, lower);

        // iterate up
        for (let lower = pivot, upper = lower - 1; lower > 0; lower--, upper--)
            doIteration(graph, layers, upper, lower, upper);

        // calculate badness
        const badness = getBadness(graph, layers);
        // report if better badness than previous best
        if (badness < best) {
            best = badness;
            report({ layout: layers, badness });
        }
    }
}

function doIteration(graph: Preds, layers: Layout, upper: number, lower: number, working: number): void {
    const best = {
        perm: layers[working],
        badness: Number.POSITIVE_INFINITY,
    };
    // shuffle the working level (to randomise equally good permutations)
    shuffle(layers[working]);
    // try out all permutations of the working level
    for (let _ of permutations(layers[working])) {
        // calculate badness of perm
        const badness = getTwoLayerBadness(graph, layers[upper], layers[lower], best.badness);
        // save if better badness than previous best
        if (badness < best.badness) {
            best.perm = copy(layers[working]);
            best.badness = badness;
        }
    }
    // restore the best permutation found
    layers[working] = best.perm;
}

function copy<T>(a: T[]): T[] {
    return a.map(x => x);
}

function shuffle<T>(a: T[]): T[] {
    const n = a.length;
    for (let i = 0; i < n - 1; i++) {
        const j = i + Math.floor(Math.random() * (n - i));
        if (i === j) continue;
        const temp = a[i];
        a[i] = a[j];
        a[j] = temp;
    }
    return a;
}

function* permutations<T>(arr: T[], start = 0): Generator<T[]> {
    if (start === arr.length - 1)
        yield arr;
    else {
        for (let i = start; i < arr.length; i++) {
            // Swap elements at indices start and i
            [arr[start], arr[i]] = [arr[i], arr[start]];
            yield* permutations<T>(arr, start + 1);
            // Swap elements back to restore original order
            [arr[start], arr[i]] = [arr[i], arr[start]];
        }
    }
}

function getBadness(g: Preds, layout: Layout, max = Number.POSITIVE_INFINITY, level = 0): number {
    if (level + 1 === layout.length) return 0;
    const badness = getTwoLayerBadness(g, layout[level], layout[level + 1], max);
    return badness + getBadness(g, layout, max - badness, level + 1);
}

function getTwoLayerBadness(g: Preds, upper: string[], lower: string[], max: number): number {
    // for each node in the upper layer, the positions of its predecessors in the lower layer
    const pos = new Map(lower.map((node, idx) => [node, idx]));
    const prePos = upper.map(node => (g.get(node) || []).map(pre => pos.get(pre) as number));

    let badness = 0;
    for (let i = 0; i < prePos.length; i++)
        for (let j = i + 1; j < prePos.length; j++)
            for (const iPre of prePos[i])
                for (const jPre of prePos[j])
                    if (iPre > jPre) {
                        badness++;
                        if (badness >= max)
                            return Number.POSITIVE_INFINITY;
                    }
    return badness;
}
