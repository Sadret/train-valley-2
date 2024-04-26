/*****************************************************************************
 * Copyright (c) 2023 Stephan Spengler
 *
 * The Train Valley 2 Resource Flow Visualiser is licensed
 * under the GNU General Public License version 3.
 *****************************************************************************/

import * as dagre from "dagre";
import * as graphlib from "graphlib";

import { Graph, createGraph, createLayout } from "./graph";

import { redrawGraph } from "./svg";

export function updateAmount(graph?: Graph, order?: string[]) {
    if (!graph || !order)
        return updateLayout();

    // calculate amount
    order.forEach(
        node => {
            const preds = graph.predecessors(node);
            const label = graph.node(node);
            const amounts = preds.map(pre => graph.node(pre).amount as number);
            switch (graph.node(node).type) {
                case "factory":
                    label.amount = Math.max(...amounts);
                case "resource":
                    label.amount += amounts.reduce((acc, curr) => acc + curr, 0);
            }
        }
    );
}

export function updateIcons(_factoryIndex: number): void {
    updateLayout();
}

export function updateLayout() {
    const graph = createGraph();

    try {
        // throws exception if graph contains a cycle
        const order = graphlib.alg.topsort(graph.graph);

        // assign level to each node
        order.forEach(node => {
            const pre = graph.predecessors(node) as string[];
            graph.node(node).level = (pre && pre.length) ? Math.max(
                ...pre.map(node => graph.node(node).level)
            ) + 1 : 0;
        });

        createLayout(graph);
    } catch (err) {
        console.log(err, "falling back to dagre");
        dagre.layout(graph.graph as unknown as dagre.graphlib.Graph);
    }

    redrawGraph(graph);
}
