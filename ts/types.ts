/*****************************************************************************
 * Copyright (c) 2023-2026 Stephan Spengler
 *
 * The Train Valley 2 Resource Flow Visualiser is licensed
 * under the GNU General Public License version 3.
 *****************************************************************************/

import { Edge } from "graphlib";

export interface Graph<N = void, E = void> {
    setGraph(label: any): Graph<N, E>;

    setNode(name: string, label: N): Graph<N, E>;
    nodes(): string[];
    node(name: string): N;
    removeNode(name: string): Graph<N, E>;

    setEdge(v: string, w: string, label: E): Graph<N, E>;
    edges(): Edge[];
    edge(e: Edge): E;
    edge(v: string, w: string): E;
    removeEdge(v: string, w: string): Graph<N, E>;

    neighbors(v: string): void | string[];
    predecessors(v: string): void | string[];
    successors(v: string): void | string[];
}

export type Pos = {
    level: number;
    x: number;
    y: number;
};
export type Path = { points: Pos[] };

export type Layout = string[][];

export type Query = {
    nodes: string[];
    edges: { v: string, w: string }[];
    layers: Layout;
    timeout: number;
    target: number;
};

export type Result = {
    layout: Layout;
    badness: number;
};

export type TrainLength = 2 | 3 | 4 | 5 | 6 | 7;
export type DisplayMode = "both" | "total" | "trains";
