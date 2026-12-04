/*****************************************************************************
 * Copyright (c) 2023-2026 Stephan Spengler
 *
 * The Train Valley 2 Resource Flow Visualiser is licensed
 * under the GNU General Public License version 3.
 *****************************************************************************/

import { graphlib } from "@dagrejs/dagre";

import { Path, Pos, Query, Result } from "./types";

// order lists each node after its successors
export function layoutGraph(graph: graphlib.Graph<object, Pos, Path>, order: string[], onFinished: () => void): () => void {
    // assign level to each node
    order.forEach(node => {
        const suc = graph.successors(node) || [];
        graph.node(node).level = suc.length ? Math.max(
            ...suc.map(node => graph.node(node).level)
        ) + 1 : 0;
    });

    // create subdivision of g such that no edge spans two levels
    const helperGraph = new graphlib.Graph<object, Pos, void>();
    graph.nodes().forEach(node => helperGraph.setNode(node, graph.node(node)));
    graph.edges().forEach(edge => {
        const v = graph.node(edge.v);
        const w = graph.node(edge.w);

        let last = edge.w; // start at lower level
        for (let level = w.level + 1; level < v.level; level++) {
            const helper = `${edge.v}_${edge.w}_${level}`;
            helperGraph.setNode(helper, { level: level, x: 0, y: 0 });
            helperGraph.setEdge(helper, last);
            last = helper;
        }
        helperGraph.setEdge(edge.v, last);
    });

    // layout is string[level][idx]
    const height = Math.max(...helperGraph.nodes().map(node => helperGraph.node(node).level));
    const layout = new Array(height + 1).fill(undefined).map<string[]>(_ => []);
    helperGraph.nodes().forEach(node => layout[helperGraph.node(node).level].push(node));
    const width = Math.max(...layout.map(layer => layer.length));

    // the worker reports the initial layout and then every improvement,
    // until there are no crossings left, the graph changes or the time is up
    const worker = new Worker("solver.js"); // relative to the page
    const start = Date.now();

    // cap the search time
    const timeout = setTimeout(() => {
        worker.terminate();
        console.log(`search stopped after ${Date.now() - start} ms`);
    }, 60_000);

    worker.onmessage = e => {
        const result = e.data as Result;
        console.log(`badness ${result.badness} after ${Date.now() - start} ms`);
        // the worker has finished by itself
        if (result.badness === 0)
            clearTimeout(timeout);

        // calculate node positions, centred in each layer
        result.layout.forEach((layer, level) => layer.forEach((node, idx) => {
            helperGraph.node(node).x = 50 + 100 * (width / 2 - layer.length / 2 + idx);
            helperGraph.node(node).y = 50 + (height - level) * 75;
        }));

        // calculate edge shapes between nodes
        graph.edges().forEach(edge => {
            const v = graph.node(edge.v);
            const w = graph.node(edge.w);

            const points: Pos[] = [v];
            for (let level = v.level - 1; level > w.level; level--)
                points.push(helperGraph.node(`${edge.v}_${edge.w}_${level}`));
            points.push(w);

            graph.edge(edge).points = points;
        });

        // notify caller
        onFinished();
    }
    worker.postMessage({
        nodes: helperGraph.nodes(),
        edges: helperGraph.edges(),
        layers: layout,
    } satisfies Query);

    return () => {
        clearTimeout(timeout);
        worker.terminate();
    };
}
