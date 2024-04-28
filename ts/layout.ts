/*****************************************************************************
 * Copyright (c) 2023 Stephan Spengler
 *
 * The Train Valley 2 Resource Flow Visualiser is licensed
 * under the GNU General Public License version 3.
 *****************************************************************************/

import * as dagre from "dagre";
import * as graphlib from "graphlib";

import { Graph, Path, Pos } from "./types";

import solver from "javascript-lp-solver";

export function layout(graph: Graph<Pos, Path>): void {
    if (graph.nodes().length === 0)
        //empty graph
        return;

    try {
        // throws exception if graph contains a cycle
        const order = graphlib.alg.topsort(graph as graphlib.Graph);
        console.log(order);

        // assign level to each node
        order.forEach(node => {
            const pre = graph.predecessors(node) || [];
            graph.node(node).level = pre.length ? Math.max(
                ...pre.map(node => graph.node(node).level)
            ) + 1 : 0;
        });

        // create subdivision of g such that no edge spans two levels
        const helperGraph: Graph<Pos, void> = new graphlib.Graph();
        graph.nodes().forEach(node => helperGraph.setNode(node, graph.node(node)));
        graph.edges().forEach(edge => {
            const v = graph.node(edge.v);
            const w = graph.node(edge.w);

            let last = edge.v;
            for (let level = v.level + 1; level < w.level; level++) {
                const helper = `${edge.v}_${edge.w}_${level}`;
                helperGraph.setNode(helper, { level: level, x: 0, y: 0 });
                helperGraph.setEdge(last, helper);
                last = helper;
            }
            helperGraph.setEdge(last, edge.w);
        });

        // call LP solver
        layoutLP(helperGraph);

        // calculate edge shapes between nodes
        graph.edges().forEach(edge => {
            const v = graph.node(edge.v);
            const w = graph.node(edge.w);

            const points: Pos[] = [v];
            for (let level = v.level + 1; level < w.level; level++)
                points.push(helperGraph.node(`${edge.v}_${edge.w}_${level}`));
            points.push(w);

            graph.edge(edge).points = points;
        });
    } catch (err) {
        console.log(err, "falling back to dagre");
        console.log(graph);
        graph.nodes().forEach(node => {
            const label = graph.node(node) as unknown as dagre.Node;
            label.width = 50;
            label.height = 50;
        });
        dagre.layout(graph as unknown as dagre.graphlib.Graph);
    }
}

function layoutLP(graph: Graph<Pos, any>): void {
    // layout is string[level][idx]
    const height = Math.max(...graph.nodes().map(node => graph.node(node).level));
    let layout = new Array(height + 1).fill(undefined).map<string[]>(_ => []);
    graph.nodes().forEach(node => layout[graph.node(node).level].push(node));
    const width = Math.max(...layout.map(layer => layer.length));

    // constraint and variable dictionaries
    const constraints: { [key: string]: any } = {};
    const variables: { [key: string]: any } = {};

    // X variables
    layout.forEach((nodes, level) =>
        nodes.forEach((_, i) => {
            variables[`vx_${level}_${i}`] = {
                weight: 0.001, // keep order if possible
            };

            constraints[`cx_${level}_${i}_1`] = {
                min: 0,
            };
            variables[`vx_${level}_${i}`][`cx_${level}_${i}_1`] = 1;

            constraints[`cx_${level}_${i}_2`] = {
                max: nodes.length - 1,
            };
            variables[`vx_${level}_${i}`][`cx_${level}_${i}_2`] = 1;
        })
    );

    // Y variables, XY constraints
    layout.forEach((nodes, level) => {
        for (let i = 0; i < nodes.length; i++)
            for (let j = 0; j < nodes.length; j++) {
                if (i == j)
                    continue;

                variables[`vy_${level}_${i}_${j}`] = {};
                const n = nodes.length;

                constraints[`cxy_${level}_${i}_${j}_1`] = {
                    max: -1,
                };
                variables[`vx_${level}_${i}`][`cxy_${level}_${i}_${j}_1`] = 1;
                variables[`vx_${level}_${j}`][`cxy_${level}_${i}_${j}_1`] = -1;
                variables[`vy_${level}_${i}_${j}`][`cxy_${level}_${i}_${j}_1`] = -n;

                constraints[`cxy_${level}_${i}_${j}_2`] = {
                    min: 1 - n,
                };
                variables[`vx_${level}_${i}`][`cxy_${level}_${i}_${j}_2`] = 1;
                variables[`vx_${level}_${j}`][`cxy_${level}_${i}_${j}_2`] = -1;
                variables[`vy_${level}_${i}_${j}`][`cxy_${level}_${i}_${j}_2`] = -n;
            }
    });

    // Z variables, YZ constraints
    for (let level = 0; level < layout.length - 1; level++)
        for (let a = 0; a < layout[level].length; a++)
            for (let c = a + 1; c < layout[level].length; c++)
                for (let bn of graph.successors(layout[level][a]) as string[])
                    for (let dn of graph.successors(layout[level][c]) as string[]) {
                        if (bn === dn)
                            continue;

                        const b = layout[level + 1].indexOf(bn);
                        const d = layout[level + 1].indexOf(dn);

                        variables[`vz_${level}_${a}_${b}_${c}_${d}`] = {
                            weight: 1,
                        };

                        constraints[`cyz_${level}_${a}_${b}_${c}_${d}_1`] = {
                            max: 0,
                        };
                        variables[`vy_${level}_${a}_${c}`][`cyz_${level}_${a}_${b}_${c}_${d}_1`] = 1;
                        variables[`vy_${level + 1}_${b}_${d}`][`cyz_${level}_${a}_${b}_${c}_${d}_1`] = -1;
                        variables[`vz_${level}_${a}_${b}_${c}_${d}`][`cyz_${level}_${a}_${b}_${c}_${d}_1`] = -1;

                        constraints[`cyz_${level}_${a}_${b}_${c}_${d}_2`] = {
                            max: 0,
                        };
                        variables[`vy_${level}_${a}_${c}`][`cyz_${level}_${a}_${b}_${c}_${d}_2`] = -1;
                        variables[`vy_${level + 1}_${b}_${d}`][`cyz_${level}_${a}_${b}_${c}_${d}_2`] = 1;
                        variables[`vz_${level}_${a}_${b}_${c}_${d}`][`cyz_${level}_${a}_${b}_${c}_${d}_2`] = -1;
                    }

    const ints: { [key: string]: boolean } = {};
    Object.keys(variables).forEach(key => ints[key] = true);

    const result = solver.Solve<string, string>({
        optimize: "weight",
        opType: "min",
        constraints: constraints,
        variables: variables,
        ints: ints,
        options: {
            timeout: 1000,
        },
    });

    // calculate node positions, centered in each layer
    layout.forEach((layer, level) => layer
        .map((node, i) => ({ node: node, result: result[`vx_${level}_${i}`] || 0, }))
        .sort((a, b) => a.result - b.result)
        .map(a => a.node)
        .forEach((node, idx) => {
            graph.node(node).x = 50 + 100 * (width / 2 - layer.length / 2 + idx);
            graph.node(node).y = 50 + level * 100;
        })
    );
}
