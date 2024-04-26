/*****************************************************************************
 * Copyright (c) 2023 Stephan Spengler
 *
 * The Train Valley 2 Resource Flow Visualiser is licensed
 * under the GNU General Public License version 3.
 *****************************************************************************/

import { Graph } from "graphlib";
import solver from "javascript-lp-solver";

export default function optimiseLayout(graph: Graph, layout: string[][]): string[][] {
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

    return layout.map((nodes, level) => nodes
        .map((node, i) => ({ node: node, result: result[`vx_${level}_${i}`] || 0, }))
        .sort((a, b) => a.result - b.result)
        .map(a => a.node)
    );
}
