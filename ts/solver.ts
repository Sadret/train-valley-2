/*****************************************************************************
 * Copyright (c) 2023-2026 Stephan Spengler
 *
 * The Train Valley 2 Resource Flow Visualiser is licensed
 * under the GNU General Public License version 3.
 *****************************************************************************/

import * as graphlib from "@dagrejs/graphlib";

import { Layout, Query, Result } from "./types";

export function optimise({ nodes, edges, layers, timeout }: Query): Result {
    const graph = new graphlib.Graph();
    nodes.forEach(node => graph.setNode(node));
    edges.forEach(edge => graph.setEdge(edge.v, edge.w));

    const start = Date.now();
    const original = copyLayout(layers);
    const target = getBadness(graph, layers);

    // do random runs until improvement is found or time runs out
    while (target > 0 && Date.now() - start < timeout) {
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
        // return if better badness than previous best
        if (badness < target)
            return {
                layout: layers,
                badness: badness,
            };
    }

    return {
        layout: original,
        badness: target,
    };
}

function doIteration(graph: graphlib.Graph, layers: Layout, upper: number, lower: number, working: number): void {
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

function copyLayout(layout: Layout): Layout {
    return layout.map(copy);
}

function shuffle<T>(a: T[]): T[] {
    const n = a.length;
    for (let i = 0; i < n - 1; i++) {
        const j = Math.floor(Math.random() * (n - i));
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

function getBadness(g: graphlib.Graph, layout: Layout, max = Number.POSITIVE_INFINITY, level = 0): number {
    if (level + 1 === layout.length) return 0;
    const badness = getTwoLayerBadness(g, layout[level], layout[level + 1], max);
    return badness + getBadness(g, layout, max - badness, level + 1);
}

function getTwoLayerBadness(g: graphlib.Graph, upper: string[], lower: string[], max: number): number {
    let badness = 0;
    for (let i = 0; i < upper.length; i++)
        for (let j = i + 1; j < upper.length; j++)
            for (let iPre of g.predecessors(upper[i]) || [])
                for (let jPre of g.predecessors(upper[j]) || [])
                    if (lower.indexOf(iPre) > lower.indexOf(jPre)) {
                        badness++;
                        if (badness > max)
                            return Number.POSITIVE_INFINITY;
                    }
    return badness;
}
