/*****************************************************************************
 * Copyright (c) 2023 Stephan Spengler
 *
 * The Train Valley 2 Resource Flow Visualiser is licensed
 * under the GNU General Public License version 3.
 *****************************************************************************/

import * as graphlib from "graphlib";

import { Graph, Layout, Query, Result } from "./types";

export function foo({ nodes, edges, layers, timeout, target }: Query): Result {
    const graph: Graph = new graphlib.Graph();

    nodes.forEach(node => graph.setNode(node));
    edges.forEach(edge => graph.setEdge(edge.v, edge.w));

    const start = Date.now();
    let result = {
        layout: layers,
        badness: Number.POSITIVE_INFINITY,
    }

    while (Date.now() - start < timeout && result.badness >= target) {
        layers.forEach(shuffle);
        const badness = getBadness(graph, layers, result.badness);
        if (badness < result.badness) {
            result.layout = layers.map(layer => layer.map(node => node));
            result.badness = badness;
        }
    }

    return result;
}

function shuffle<T>(a: T[]): void {
    const n = a.length;
    for (let i = 0; i < n - 1; i++) {
        const j = Math.floor(Math.random() * (n - i));
        if (i === j) continue;
        const temp = a[i];
        a[i] = a[j];
        a[j] = temp;
    }
}

function getBadness(g: Graph, layout: Layout, max: number, level = 0): number {
    if (level + 1 === layout.length)
        return 0;

    let badness = 0;
    for (let i = 0; i < layout[level].length; i++)
        for (let j = i + 1; j < layout[level].length; j++)
            for (let iPre of g.predecessors(layout[level][i]) || [])
                for (let jPre of g.predecessors(layout[level][j]) || [])
                    if (layout[level + 1].indexOf(iPre) > layout[level + 1].indexOf(jPre)) {
                        badness++;
                        if (badness > max)
                            return Number.POSITIVE_INFINITY;
                    }

    return badness + getBadness(g, layout, max - badness, level + 1);
}
