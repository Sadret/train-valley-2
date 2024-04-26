/*****************************************************************************
 * Copyright (c) 2023 Stephan Spengler
 *
 * The Train Valley 2 Resource Flow Visualiser is licensed
 * under the GNU General Public License version 3.
 *****************************************************************************/

import { Edge, Graph } from "graphlib";

export default class TypedGraph<N, E>{
    public readonly graph: Graph;

    public constructor() {
        this.graph = new Graph();
        this.graph.setGraph({});
    }

    public node(name: string): N {
        return this.graph.node(name);
    }

    public nodes(): string[] {
        return this.graph.nodes();
    }

    public setNode(name: string, label: N): void {
        this.graph.setNode(name, label);
    }

    public edge(e: Edge): E;
    public edge(v: string, w: string): E;
    public edge(v: string | Edge, w?: string): E {
        if (w)
            return this.graph.edge(v as string, w);
        else
            return this.graph.edge(v as Edge);

    }

    public edges(): Edge[] {
        return this.graph.edges();
    }

    public setEdge(v: string, w: string, label: E): void {
        this.graph.setEdge(v, w, label);
    }

    public predecessors(v: string): string[] {
        return this.graph.predecessors(v) || [];
    }

    public successors(v: string): string[] {
        return this.graph.successors(v) || [];
    }
}
