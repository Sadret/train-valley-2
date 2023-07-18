/*****************************************************************************
 * Copyright (c) 2023 Stephan Spengler
 *
 * The Train Valley 2 Ressource Flow Visualiser is licensed
 * under the GNU General Public License version 3.
 *****************************************************************************/

import * as dagre from "dagre";
import * as graphlib from "graphlib";

import $ from "jquery";
import solver from "javascript-lp-solver";

export function update() {
    const g = createGraph();

    const ressources = $("#factories").children().map(
        (_, el) => {
            const obj = $(el);
            const ressource = obj.data("ressource") as Ressource;
            const people = !obj.find(".people").hasClass("off");
            const power = !obj.find(".electricity").hasClass("off");
            const requires = obj.find(".ressources>*").map(
                (_, req) => $(req).data("ressource") as Ressource
            ).get();

            return {
                ...ressource,
                requires: requires,
                needsPeople: people,
                needsPower: power,
            } as Ressource;
        }
    ).get();

    ressources.forEach(r => g.setNode(r.id));
    ressources.forEach(r => r.requires.forEach(r2 => g.setEdge(r2.id, r.id)));

    console.log(g.nodes(), g.edges());

    try {
        const order = assignLevels(g);
        order.forEach(node => g.node(node).amount +=
            g.successors(node)
                .map(suc => g.node(suc).amount)
                .reduce((acc, curr) => acc + curr, 0)
        );
        layout(g);
    } catch (err) {
        g.nodes().forEach(node => {
            const label = g.node(node);
            label.height = 40;
            label.width = 40;
        });
        dagre.layout(g);
        return;
    }

    updateSVG(g);
}

function isPosNat(s) {
    const regex = /^[1-9]\d*$/;
    return regex.test(s);
}

function addLine(line, g) {
    const stages =
        line
            .split("=")
            .map(stage =>
                stage
                    .split("+")
                    .map(s => s.trim().toUpperCase())
                    .filter(s => s.length > 0)
            );

    stages.forEach(
        stage => stage.forEach(
            node => isPosNat(node) || g.setNode(node)
        )
    )

    for (let i = 1; i < stages.length; i++)
        stages[i - 1].forEach(
            nodeSrc => isPosNat(nodeSrc) || stages[i].forEach(nodeDst => {
                if (isPosNat(nodeDst))
                    return g.node(nodeSrc).amount += Number(nodeDst);
                if (nodeSrc === "ELECTRICITY")
                    return g.node(nodeDst).electricity = true;
                g.setEdge(nodeSrc, nodeDst);
            })
        );
}

function createGraph() {
    const g = new graphlib.Graph();
    g.setGraph({});
    g.setDefaultNodeLabel(() => ({
        amount: 0,
    }));
    g.setDefaultEdgeLabel(() => ({}));
    return g;
}

function updateSVG(g) {
    const svg = document.getElementById("canvas");
    const radius = 20;

    svg.innerHTML = "";

    g.edges().forEach(edge => {
        const points = g.edge(edge).points;

        let last = points.pop();
        while (points.length > 0) {
            const next = points.pop();

            const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
            line.setAttribute("x1", last.x);
            line.setAttribute("y1", last.y);
            line.setAttribute("x2", next.x);
            line.setAttribute("y2", next.y);
            svg.appendChild(line);

            last = next;
        }
    });

    g.nodes().forEach(node => {
        const v = g.node(node);

        {
            const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
            circle.setAttribute("cx", v.x);
            circle.setAttribute("cy", v.y);
            circle.setAttribute("r", radius);
            svg.appendChild(circle);

            const image = document.createElementNS("http://www.w3.org/2000/svg", "image");
            image.setAttributeNS(null, "x", v.x - 20);
            image.setAttributeNS(null, "y", v.y - 20);
            image.setAttributeNS(null, "width", 40);
            image.setAttributeNS(null, "height", 40);
            image.setAttributeNS("http://www.w3.org/1999/xlink", "href", `images/${node}.png`);
            svg.appendChild(image);
        } {
            const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
            rect.setAttribute("class", "amount");
            rect.setAttribute("x", v.x + 20);
            rect.setAttribute("y", v.y - 20 - 10);
            rect.setAttribute("width", 20);
            rect.setAttribute("height", 20);
            rect.setAttribute("rx", 10);
            svg.appendChild(rect);

            const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
            text.setAttribute("x", v.x + 20);
            text.setAttribute("y", v.y - 20);
            text.textContent = v.amount;
            svg.appendChild(text);

            const width = text.getComputedTextLength() + 10;
            rect.setAttribute("x", v.x + 20 - width / 2);
            rect.setAttribute("width", width);
        }
        if (v.electricity) {
            const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
            circle.setAttribute("class", "electricity");
            circle.setAttribute("cx", v.x - 20);
            circle.setAttribute("cy", v.y - 20);
            circle.setAttribute("r", 10);
            svg.appendChild(circle);

            const image = document.createElementNS("http://www.w3.org/2000/svg", "image");
            image.setAttributeNS(null, "x", v.x - 30);
            image.setAttributeNS(null, "y", v.y - 30);
            image.setAttributeNS(null, "width", 20);
            image.setAttributeNS(null, "height", 20);
            image.setAttributeNS("http://www.w3.org/1999/xlink", "href", "images/electricity.png");
            svg.appendChild(image);
        }
    });
}

function layout(g) {
    const g2 = createGraph();
    let helperCnt = 0;
    g.nodes().forEach(node => g2.setNode(node, g.node(node)));
    g.edges().forEach(edge => {
        const v = g.node(edge.v);
        const w = g.node(edge.w);

        let last = edge.v;
        for (let level = v.level + 1; level < w.level; level++) {
            const helper = "h" + helperCnt++;
            g2.setNode(helper, {
                helper: true,
                level: level,
                target: edge.w,
            });
            g2.setEdge(last, helper);
            last = helper;
        }
        g2.setEdge(last, edge.w);
    });

    const layout = layoutSegmented(g2);

    g.edges().forEach(edge => {
        const v = g.node(edge.v);
        const w = g.node(edge.w);

        const points = [v];

        let last = edge.v;
        while (g2.node(last).level + 1 < w.level) {
            const next = g2.successors(last).find(node => g2.node(node).target === edge.w);
            points.push(g2.node(next));
            last = next;
        }
        points.push(w);

        const label = g.edge(edge);
        label.points = points;
    });
}

function layoutSegmented(g) {
    if (g.nodes().length === 0)
        return;
    const maxLevel = Math.max(...g.nodes().map(node => g.node(node).level));
    let layout = new Array(maxLevel + 1).fill(undefined).map(_ => []);
    g.nodes().forEach(node => layout[g.node(node).level].push(node));

    layout = layoutLP(g, layout);

    layout.forEach((nodes, level) => nodes.forEach((node, idx) => {
        const label = g.node(node);
        label.x = 50 + idx * 100;
        label.y = 50 + label.level * 100;
    }));

    center(g, layout);

    return layout;
}

function findCrossFreeOuter(g, layout, maxCrossings) {
    for (_ of permutations(layout[0]))
        if (findCrossFree(g, layout, 1, maxCrossings))
            return true;
    return false;
}

function findCrossFree(g, layout, level, maxCrossings) {
    if (layout.length === level)
        return true;
    outer: for (_ of permutations(layout[level])) {
        let m = maxCrossings;
        for (let i = 0; i < layout[level - 1].length; i++)
            for (let j = i + 1; j < layout[level - 1].length; j++)
                for (let iSuc of g.successors(layout[level - 1][i]))
                    for (let jSuc of g.successors(layout[level - 1][j]))
                        if (layout[level].indexOf(iSuc) > layout[level].indexOf(jSuc))
                            if (m == 0)
                                continue outer;
                            else
                                m--;
        if (findCrossFree(g, layout, level + 1, m))
            return true;
    }
}

function center(g, layout) {
    const width = Math.max(...layout.map(layer => layer.length));
    layout.forEach(layer =>
        layer.forEach((node, idx) =>
            g.node(node).x = 25 + 100 * (width / 2 - layer.length / 2 + idx)
        )
    );
}

function align(g, layout) {
    layout.forEach(layer => {
        layer.forEach(node => {
            const neighbors = g.neighbors(node);
            g.node(node).x = neighbors.reduce((acc, next) => acc + g.node(next).x, 0) / neighbors.length;
        });
        for (let idx = 1; idx < layer.length; idx++)
            if (g.node(layer[idx]).x - g.node(layer[idx - 1]).x < 100) {
                g.node(layer[idx - 1]).x -= 50;
                g.node(layer[idx]).x += 50;
            }
    });
}

function assignLevels(g) {
    g.nodes().forEach(node => g.node(node).inDegree = 0);
    g.edges().forEach(edge => g.node(edge.w).inDegree++);

    const stack = g.nodes().filter(node => g.node(node).inDegree === 0);
    const order = [];

    while (stack.length > 0) {
        const node = stack.pop();
        order.push(node);
        g.edges()
            .filter(edge => edge.v === node)
            .forEach(edge => {
                const target = g.node(edge.w);
                target.inDegree--;
                if (target.inDegree === 0)
                    stack.push(edge.w);
            });
    }

    g.nodes().forEach(node => delete g.node(node).inDegree);

    if (order.length !== g.nodes().length)
        throw new Error("Graph contains a cycle and cannot be topologically sorted");

    order.forEach(node => {
        const pre = g.predecessors(node);
        g.node(node).level = pre.length === 0 ? 0 : Math.max(
            ...pre.map(node => g.node(node).level)
        ) + 1;
    });
    order.reverse().forEach(node => {
        const suc = g.successors(node);
        if (suc.length > 0)
            g.node(node).level = Math.min(
                ...suc.map(node => g.node(node).level)
            ) - 1;
    });

    return order;
}

function* permutations(arr, start = 0) {
    if (start === arr.length - 1)
        yield arr;
    else {
        for (let i = start; i < arr.length; i++) {
            // Swap elements at indices start and i
            [arr[start], arr[i]] = [arr[i], arr[start]];
            yield* permutations(arr, start + 1);
            // Swap elements back to restore original order
            [arr[start], arr[i]] = [arr[i], arr[start]];
        }
    }
}

function layoutLP(g, layout) {
    const constraints = {};
    const variables = {};

    // X variables
    layout.forEach((nodes, level) =>
        nodes.forEach((node, i) => {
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
                for (let bn of g.successors(layout[level][a]))
                    for (let dn of g.successors(layout[level][c])) {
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

    const ints = {};
    Object.keys(variables).forEach(key => ints[key] = 1);

    const result = solver.Solve({
        optimize: "weight",
        opType: "min",
        constraints: constraints,
        variables: variables,
        ints: ints,
        options: {
            timeout: 1000,
        },
    });

    return layout.map((nodes, level) => {
        const out = [];
        nodes.forEach((node, i) => out[result[`vx_${level}_${i}`] || 0] = node);
        return out;
    });
}
