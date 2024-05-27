/*****************************************************************************
 * Copyright (c) 2023 Stephan Spengler
 *
 * The Train Valley 2 Resource Flow Visualiser is licensed
 * under the GNU General Public License version 3.
 *****************************************************************************/

import * as graphlib from "graphlib";

import { Graph, Path, Pos } from "./types";

import type solver from "javascript-lp-solver";

const solverUrl = (function() {
    const parts = document.location.href.split("/");
    parts[parts.length - 1] = "solver.js";
    return parts.join("/");
}());
const blobUrl = URL.createObjectURL(new Blob(
    [`importScripts("${solverUrl}"); onmessage = (m) => postMessage(solver.Solve(m.data));`],
    { type: "application/javascript" },
));

export function layoutGraph(graph: Graph<Pos, Path>, order: string[], onFinished: () => void): () => void {
    // assign level to each node
    order.reverse().forEach(node => {
        const suc = graph.successors(node) || [];
        graph.node(node).level = suc.length ? Math.max(
            ...suc.map(node => graph.node(node).level)
        ) + 1 : 0;
    });

    // create subdivision of g such that no edge spans two levels
    const helperGraph: Graph<Pos, void> = new graphlib.Graph();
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

    // create LP model
    const model = getModel(helperGraph, layout);

    // solve LP model
    const worker = new Worker(blobUrl);
    worker.onmessage = e => {
        const result = e.data as solver.Solution<string>;

        // calculate node positions, centered in each layer
        layout.forEach((layer, level) => layer
            .map((node, i) => ({ node: node, result: result[`vx_${level}_${i}`] || 0, }))
            .sort((a, b) => a.result - b.result)
            .map(a => a.node)
            .forEach((node, idx) => {
                helperGraph.node(node).x = 50 + 100 * (width / 2 - layer.length / 2 + idx);
                helperGraph.node(node).y = 50 + (height - level) * 75;
            })
        );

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

        console.log(`finished in ${Date.now() - start} ms (timeout: ${model.options.timeout} ms)`, result);

        // increase timeout
        if (!result.isIntegral) {
            model.options.timeout *= 10;
            start = Date.now();
            worker.postMessage(model);
        }
    }
    let start = Date.now();
    worker.postMessage(model);
    return () => worker.terminate();
}

function getModel(graph: Graph<Pos, any>, layout: string[][]) {
    // constraint and variable dictionaries
    const constraints: { [key: string]: any } = {};
    const variables: { [key: string]: any } = {};

    // X variables
    layout.forEach((nodes, level) =>
        nodes.forEach((_, i) => {
            // X^L_i: [integer] position of i-th node within level
            variables[`vx_${level}_${i}`] = {
                weight: 0.001, // keep order if possible
            };

            // 1 <= X^L_i <= |L|
            constraints[`cx_${level}_${i}`] = {
                min: 1,
                max: nodes.length,
            };
            variables[`vx_${level}_${i}`][`cx_${level}_${i}`] = 1;
        })
    );

    // Y variables, XY constraints
    layout.forEach((nodes, level) => {
        for (let i = 0; i < nodes.length; i++)
            for (let j = 0; j < nodes.length; j++) {
                if (i == j)
                    continue;

                // Y^level_ij: [boolean] are nodes i and j transposed
                variables[`vy_${level}_${i}_${j}`] = {};

                // 1 <= X^L_j - X^L_i + |L| * Y^L_ij <= |L| -1
                // uses big-M method: (X^L_j - X^L_i) is in the range [-|L|+1, |L|-1]
                constraints[`cxy_${level}_${i}_${j}`] = {
                    min: 1,
                    max: nodes.length - 1,
                };
                variables[`vx_${level}_${i}`][`cxy_${level}_${i}_${j}`] = -1;
                variables[`vx_${level}_${j}`][`cxy_${level}_${i}_${j}`] = 1;
                variables[`vy_${level}_${i}_${j}`][`cxy_${level}_${i}_${j}`] = nodes.length;
            }
    });

    // Z variables, YZ constraints
    for (let level = 0; level < layout.length - 1; level++)
        for (let a = 0; a < layout[level].length; a++)
            for (let c = a + 1; c < layout[level].length; c++)
                for (let bn of graph.predecessors(layout[level][a]) as string[])
                    for (let dn of graph.predecessors(layout[level][c]) as string[]) {
                        if (bn === dn)
                            continue;

                        const b = layout[level + 1].indexOf(bn);
                        const d = layout[level + 1].indexOf(dn);

                        // Z^L_abcd: [boolean] do edges ab and cd cross
                        // Z^L_abcd >= 1 <=> Y^L_ac != Y^(L+1)_bd
                        variables[`vz_${level}_${a}_${b}_${c}_${d}`] = {
                            weight: 1,
                        };

                        // 0 <= Y^L_ac - Y^(L+1)_bd + Z^L_abcd
                        constraints[`cyz_${level}_${a}_${b}_${c}_${d}_1`] = {
                            min: 0,
                        };
                        variables[`vy_${level}_${a}_${c}`][`cyz_${level}_${a}_${b}_${c}_${d}_1`] = 1;
                        variables[`vy_${level + 1}_${b}_${d}`][`cyz_${level}_${a}_${b}_${c}_${d}_1`] = -1;
                        variables[`vz_${level}_${a}_${b}_${c}_${d}`][`cyz_${level}_${a}_${b}_${c}_${d}_1`] = 1;

                        // 0 <= Y^(L+1)_bd - Y^L_ac + Z^L_abcd
                        constraints[`cyz_${level}_${a}_${b}_${c}_${d}_2`] = {
                            min: 0,
                        };
                        variables[`vy_${level}_${a}_${c}`][`cyz_${level}_${a}_${b}_${c}_${d}_2`] = -1;
                        variables[`vy_${level + 1}_${b}_${d}`][`cyz_${level}_${a}_${b}_${c}_${d}_2`] = 1;
                        variables[`vz_${level}_${a}_${b}_${c}_${d}`][`cyz_${level}_${a}_${b}_${c}_${d}_2`] = 1;
                    }

    const ints: { [key: string]: boolean } = {};
    Object.keys(variables).forEach(key => ints[key] = true);

    return {
        optimize: "weight",
        opType: "min",
        constraints: constraints,
        variables: variables,
        ints: ints,
        options: { timeout: 100 },
    };
}
