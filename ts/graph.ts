/*****************************************************************************
 * Copyright (c) 2023 Stephan Spengler
 *
 * The Train Valley 2 Ressource Flow Visualiser is licensed
 * under the GNU General Public License version 3.
 *****************************************************************************/

import * as dagre from "dagre";
import * as graphlib from "graphlib";

import $ from "jquery";
import { Graph } from "graphlib";
import solver from "javascript-lp-solver";

export function update() {
    const g = createGraph();

    const ressources: Ressource[] = [];

    $("#factories").children().get().forEach(
        el => {
            const obj = $(el);
            const ressource = obj.data("ressource") as Ressource;
            const destructed = obj.find(".arrow").hasClass("right");
            const people = !obj.find(".people").hasClass("off");
            const power = !obj.find(".electricity").hasClass("off");
            const requires = obj.find(".ressources>*").map(
                (_, req) => $(req).data("ressource") as Ressource
            ).get();
            const amount = Number(obj.find(".number").text()) || 0;

            if (destructed) {
                ressources.push({
                    ...ressource,
                    requires: [],
                    needsPeople: false,
                    needsPower: false,
                    amount: amount,
                });
                requires.forEach(r =>
                    ressources.push({
                        ...r,
                        requires: [ressource],
                        destructed: true,
                        needsPeople: people,
                        needsPower: power,
                        amount: 0,
                    })
                );
            }
            else
                ressources.push({
                    ...ressource,
                    requires: requires,
                    needsPeople: people,
                    needsPower: power,
                    amount: amount,
                });
        }
    );

    ressources.forEach(r => {
        const node = g.node(r.id) || {
            amount: 0,
            destructed: false,
            needsPeople: false,
            needsPower: false,
        };
        node.amount += r.amount;
        node.destructed ||= r.destructed;
        node.needsPeople ||=r.needsPeople;
        node.needsPower ||=r.needsPower;
        g.setNode(r.id, node);
    });
    ressources.forEach(r => r.requires.forEach(r2 => g.setEdge(r.id, r2.id)));

    try {
        // throws exception if graph contains a cycle
        const order = graphlib.alg.topsort(g);

        // assign level to each node
        order.forEach(node => {
            const pre = g.predecessors(node) as string[];
            g.node(node).level = (pre && pre.length) ? Math.max(
                ...pre.map(node => g.node(node).level)
            ) + 1 : 0;
        });

        // calculate amount
        order.forEach(
            node => g.node(node).amount += ((preds) => {
                const destructed = preds.some(pre => g.node(pre).destructed); // assumes all or none
                const amounts = preds.map(pre => g.node(pre).amount as number);
                if (destructed)
                    return Math.max(...amounts);
                else
                    return amounts.reduce((acc, curr) => acc + curr, 0);
            })(g.predecessors(node) as string[])
        );

        layout(g);
    } catch (err) {
        console.log(err, "falling back to dagre");
        g.nodes().forEach(node => g.node(node).height = g.node(node).width = 40);
        dagre.layout(g as unknown as dagre.graphlib.Graph);
        g.isMultigraph();
    }

    updateSVG(g);
}

function createGraph(): Graph {
    const g = new Graph();
    g.setGraph({});
    g.setDefaultNodeLabel(() => ({
        needsPeople: true,
        needsPower: false,
        amount: 0,
    }));
    g.setDefaultEdgeLabel(() => ({}));
    return g;
}

function line(x1: number, y1: number, x2: number, y2: number, clazz = ""): SVGLineElement {
    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    line.setAttribute("class", clazz);
    line.setAttribute("x1", `${x1}`);
    line.setAttribute("y1", `${y1}`);
    line.setAttribute("x2", `${x2}`);
    line.setAttribute("y2", `${y2}`);
    return line;
}

function circle(cx: number, cy: number, r: number, clazz = ""): SVGCircleElement {
    const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    circle.setAttribute("class", clazz);
    circle.setAttribute("cx", `${cx}`);
    circle.setAttribute("cy", `${cy}`);
    circle.setAttribute("r", `${r}`);
    return circle;
}

function image(x: number, y: number, size: number, src: string): SVGImageElement {
    const image = document.createElementNS("http://www.w3.org/2000/svg", "image");
    image.setAttributeNS(null, "x", `${x}`);
    image.setAttributeNS(null, "y", `${y}`);
    image.setAttributeNS(null, "width", `${size}`);
    image.setAttributeNS(null, "height", `${size}`);
    image.setAttributeNS("http://www.w3.org/1999/xlink", "href", `images/${src}.png`);
    return image;
}

function updateSVG(g: Graph) {
    const svg = document.getElementById("canvas") as HTMLElement;
    const radius = 20;

    svg.innerHTML = "";

    // resize svg
    const width = g.edges().reduce(
        (acc, edge) => Math.max(
            acc, g.edge(edge).points.reduce(
                (acc: number, point: any) => Math.max(acc, point.x), 0
            )
        ), 0
    );
    const height = g.edges().reduce(
        (acc, edge) => Math.max(
            acc, g.edge(edge).points.reduce(
                (acc: number, point: any) => Math.max(acc, point.y), 0
            )
        ), 0
    );
    $("#canvas").css("height", height + 50).css("width", width + 50);

    // draw edges
    g.edges().forEach(edge => {
        const points = g.edge(edge).points;

        let last = points.pop();
        while (points.length > 0) {
            const next = points.pop();
            svg.appendChild(line(last.x, last.y, next.x, next.y));
            last = next;
        }
    });

    // draw nodes
    g.nodes().forEach(node => {
        const v: {
            x: number,
            y: number,
            amount: number,
            needsPeople: boolean,
            needsPower: boolean,
        } = g.node(node);

        svg.appendChild(circle(v.x, v.y, radius));
        svg.appendChild(image(v.x - 20, v.y - 20, 40, node));
        {
            // amount
            const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
            rect.setAttribute("class", "amount");
            rect.setAttribute("x", `${v.x + 20}`);
            rect.setAttribute("y", `${v.y - 20 - 10}`);
            rect.setAttribute("width", `${20}`);
            rect.setAttribute("height", `${20}`);
            rect.setAttribute("rx", `${10}`);
            svg.appendChild(rect);

            const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
            text.setAttribute("x", `${v.x + 20}`);
            text.setAttribute("y", `${v.y - 20}`);
            text.textContent = `${v.amount}`;
            svg.appendChild(text);

            const width = text.getComputedTextLength() + 10;
            rect.setAttribute("x", `${v.x + 20 - width / 2}`);
            rect.setAttribute("width", `${width}`);
        }
        if (!v.needsPeople) {
            svg.appendChild(circle(v.x - 20, v.y + 20, 10, "people"));
            svg.appendChild(image(v.x - 30, v.y + 10, 20, "people"));
            svg.appendChild(line(v.x - 25, v.y + 25, v.x - 15, v.y + 15, "people"));
            svg.appendChild(line(v.x - 25, v.y + 15, v.x - 15, v.y + 25, "people"));
        }
        if (v.needsPower) {
            svg.appendChild(circle(v.x - 20, v.y - 20, 10, "power"));
            svg.appendChild(image(v.x - 30, v.y - 30, 20, "electricity"));
        }
    });
}

function layout(g: Graph) {
    if (g.nodes().length === 0)
        //empty graph
        return;

    // create subdivision of g such that no edge spans two levels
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

    // layout is string[level][idx]
    const maxLevel = Math.max(...g2.nodes().map(node => g2.node(node).level));
    let layout = new Array(maxLevel + 1).fill(undefined).map<string[]>(_ => []);
    g2.nodes().forEach(node => layout[g2.node(node).level].push(node));

    // call LP solver
    layout = layoutLP(g2, layout);

    // calculate node positions, centered in each layer
    const width = Math.max(...layout.map(layer => layer.length));
    layout.forEach((layer, level) =>
        layer.forEach((node, idx) => {
            g2.node(node).x = 50 + 100 * (width / 2 - layer.length / 2 + idx);
            g2.node(node).y = -50 + (layout.length - level) * 100;
        })
    );

    // calculate edge shapes between nodes
    g.edges().forEach(edge => {
        const v = g.node(edge.v);
        const w = g.node(edge.w);

        const points = [v];

        let last = edge.v;
        while (g2.node(last).level + 1 < w.level) {
            const next = (g2.successors(last) as string[]).find(node => g2.node(node).target === edge.w) as string;
            points.push(g2.node(next));
            last = next;
        }
        points.push(w);

        g.edge(edge).points = points;
    });
}

function layoutLP(g: Graph, layout: string[][]): string[][] {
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
                for (let bn of g.successors(layout[level][a]) as string[])
                    for (let dn of g.successors(layout[level][c]) as string[]) {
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

    return layout.map((nodes, level) => {
        const out: string[] = [];
        nodes.forEach((node, i) => out[result[`vx_${level}_${i}`] || 0] = node);
        return out;
    });
}
