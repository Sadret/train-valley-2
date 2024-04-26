/*****************************************************************************
 * Copyright (c) 2023 Stephan Spengler
 *
 * The Train Valley 2 Resource Flow Visualiser is licensed
 * under the GNU General Public License version 3.
 *****************************************************************************/

import { Factory, Resource } from "./data";

import $ from "jquery";
import TypedGraph from "./TypedGraph";
import optimiseLayout from "./optimisation";

interface BaseNode {
    level: number;
    x: number;
    y: number;
    width: number;
    height: number;
    amount: number;
};

interface ResourceNode extends BaseNode {
    type: "resource";
};

interface FactoryNode extends BaseNode {
    type: "factory";
    factory: Factory;
};

interface HelperNode extends BaseNode {
    type: "helper";
    target: string;
};

type Node = ResourceNode | FactoryNode | HelperNode;

export type Point = { x: number, y: number };
type Edge = {
    points?: Point[];
};

export class Graph extends TypedGraph<Node, Edge>{ };

const base = {
    level: 0,
    x: 0,
    y: 0,
    width: 40,
    height: 40,
    amount: 0,
};

export function createGraph(): Graph {
    const graph = new Graph();

    const resources = new Map<Resource, number>();
    const factories: Factory[] = [];

    $("#factories").children().get().forEach(
        el => {
            const obj = $(el);
            const resource = obj.data("resource") as Resource;
            const destructed = obj.find(".arrow").hasClass("right");
            const people = !obj.find(".people").hasClass("off");
            const power = !obj.find(".electricity").hasClass("off");
            const requires = obj.find(".resources>*").map(
                (_, req) => $(req).data("resource") as Resource
            ).get();
            const amount = Number(obj.find(".number").text()) || 0;

            resources.set(resource, 0);
            requires.forEach(resource => resources.set(resource, 0));

            if (destructed)
                factories.push({
                    inputs: requires,
                    outputs: [resource],
                    needsPeople: people,
                    needsPower: power,
                });
            else {
                resources.set(resource, amount);
                factories.push({
                    inputs: [resource],
                    outputs: requires,
                    needsPeople: people,
                    needsPower: power,
                });
            }
        }
    );

    resources.forEach((amount, r) => {
        graph.setNode(r, {
            ...base,
            type: "resource",
            amount: amount,
        });
    });

    factories.forEach((factory, idx) => {
        const id = `f_${idx}`;
        graph.setNode(id, {
            ...base,
            type: "factory",
            factory: factory,
        });
        factory.inputs.forEach(resource => graph.setEdge(resource, id, {}));
        factory.outputs.forEach(resource => graph.setEdge(id, resource, {}));
    });

    return graph;
}

export function createLayout(graph: Graph): void {
    if (graph.nodes().length === 0)
        //empty graph
        return;

    // create subdivision of g such that no edge spans two levels
    const helperGraph = new Graph();
    let helperCnt = 0;
    graph.nodes().forEach(node => helperGraph.setNode(node, graph.node(node)));
    graph.edges().forEach(edge => {
        const v = graph.node(edge.v);
        const w = graph.node(edge.w);

        let last = edge.v;
        for (let level = v.level + 1; level < w.level; level++) {
            const helper = "h" + helperCnt++;
            helperGraph.setNode(helper, {
                ...base,
                type: "helper",
                level: level,
                target: edge.w,
            });
            helperGraph.setEdge(last, helper, {});
            last = helper;
        }
        helperGraph.setEdge(last, edge.w, {});
    });

    // layout is string[level][idx]
    const maxLevel = Math.max(...helperGraph.nodes().map(node => helperGraph.node(node).level));
    let layout = new Array(maxLevel + 1).fill(undefined).map<string[]>(_ => []);
    helperGraph.nodes().forEach(node => layout[helperGraph.node(node).level].push(node));

    // call LP solver
    layout = optimiseLayout(helperGraph.graph, layout);

    // calculate node positions, centered in each layer
    const width = Math.max(...layout.map(layer => layer.length));
    layout.forEach((layer, level) =>
        layer.forEach((node, idx) => {
            helperGraph.node(node).x = 50 + 100 * (width / 2 - layer.length / 2 + idx);
            helperGraph.node(node).y = -50 + (layout.length - level) * 100;
        })
    );

    // calculate edge shapes between nodes
    graph.edges().forEach(edge => {
        const v = graph.node(edge.v);
        const w = graph.node(edge.w);

        const points = [v];

        let last = edge.v;
        while (helperGraph.node(last).level + 1 < w.level) {
            const next = (helperGraph.successors(last) as string[]).find(node => {
                const label = helperGraph.node(node);
                return label.type === "helper" && label.target === edge.w;
            }) as string;
            points.push(helperGraph.node(next));
            last = next;
        }
        points.push(w);

        graph.edge(edge).points = points;
    });
}
