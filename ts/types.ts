/*****************************************************************************
 * Copyright (c) 2023-2026 Stephan Spengler
 *
 * The Train Valley 2 Resource Flow Visualiser is licensed
 * under the GNU General Public License version 3.
 *****************************************************************************/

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
