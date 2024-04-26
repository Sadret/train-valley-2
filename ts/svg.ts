/*****************************************************************************
 * Copyright (c) 2023 Stephan Spengler
 *
 * The Train Valley 2 Resource Flow Visualiser is licensed
 * under the GNU General Public License version 3.
 *****************************************************************************/

import { Graph, Point } from "./graph";

import $ from "jquery";

export function redrawGraph(graph: Graph) {
    const svg = document.getElementById("canvas") as HTMLElement;
    svg.innerHTML = "";

    // resize svg
    const value = (fun: ((p: Point) => number)) => graph.edges().reduce(
        (acc, edge) => Math.max(
            acc, (graph.edge(edge).points || []).reduce(
                (acc: number, point: any) => Math.max(acc, fun(point)), 0
            )
        ), 0
    );
    const width = value(point => point.x);
    const height = value(point => point.y);
    $("#canvas").css("height", height + 50).css("width", width + 50);

    // draw edges
    graph.edges().forEach(edge => {
        const points = graph.edge(edge).points || [];

        let last = points.pop() as Point;
        while (points.length > 0) {
            const next = points.pop() as Point;
            svg.appendChild(line(last.x, last.y, next.x, next.y));
            last = next;
        }
    });

    // draw nodes
    graph.nodes().forEach(node => {
        const v = graph.node(node);
        switch (v.type) {
            case "resource":
                svg.appendChild(circle(v.x, v.y, 20));
                svg.appendChild(image(v.x - 20, v.y - 20, 40, node));
                const txt = text(v.x + 20, v.y - 20, String(v.amount));
                const rct = centeredRect(v.x + 20, v.y - 20, 20, 20, "amount", 10);
                svg.appendChild(rct);
                svg.appendChild(txt);

                const width = txt.getComputedTextLength() + 10;
                rct.setAttribute("x", `${v.x + 20 - width / 2}`);
                rct.setAttribute("width", `${width}`);

                break;
            case "factory":
                svg.appendChild(centeredRect(v.x, v.y, 40, 40, "factory", 10));
                if (!v.factory.needsPeople) {
                    svg.appendChild(circle(v.x - 20, v.y + 20, 10, "people"));
                    svg.appendChild(image(v.x - 30, v.y + 10, 20, "people"));
                    svg.appendChild(line(v.x - 25, v.y + 25, v.x - 15, v.y + 15, "people"));
                    svg.appendChild(line(v.x - 25, v.y + 15, v.x - 15, v.y + 25, "people"));
                }
                if (v.factory.needsPower) {
                    svg.appendChild(circle(v.x - 20, v.y - 20, 10, "power"));
                    svg.appendChild(image(v.x - 30, v.y - 30, 20, "electricity"));
                }
                break;
        }
    });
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

function rect(x: number, y: number, width: number, height: number, clazz = "", rx: number = 0): SVGRectElement {
    const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    rect.setAttribute("class", clazz);
    rect.setAttribute("x", `${x}`);
    rect.setAttribute("y", `${y}`);
    rect.setAttribute("width", `${width}`);
    rect.setAttribute("height", `${height}`);
    rect.setAttribute("rx", `${rx}`);
    return rect;
}

function centeredRect(cx: number, cy: number, width: number, height: number, clazz = "", rx?: number): SVGRectElement {
    return rect(cx - width / 2, cy - height / 2, width, height, clazz, rx);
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

function text(x: number, y: number, content: string, clazz = ""): SVGTextElement {
    const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
    text.setAttribute("class", clazz);
    text.setAttribute("x", `${x}`);
    text.setAttribute("y", `${y}`);
    text.textContent = content;
    return text;
}

// function createEquilateralTriangle(svg, cx, cy, width, r, color, clazz) {
//     const height = Math.sqrt(3) / 2 * width;
//
//     const points = [
//         [cx - width / 2, cy + height / 3],
//         [cx, cy - height / 3 * 2],
//         [cx + width / 2, cy + height / 3],
//     ];
//
//     const triangle = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
//     triangle.setAttribute("class", clazz);
//     triangle.setAttribute('points', points.map(pt => pt.join(',')).join(' '));
//     triangle.setAttribute('fill', color);
//     triangle.setAttribute('stroke', color);
//     triangle.setAttribute('stroke-width', r);
//     triangle.setAttribute('stroke-linejoin', "round"); // css?
//
//     svg.appendChild(triangle);
// }
//
// // Create the SVG element
// const svg = document.getElementById('triangle');
//
// // Adjust the dimensions and styling as needed
// createEquilateralTriangle(svg, 100, 100, 100, 50, 'orange', 'outer');
// createEquilateralTriangle(svg, 100, 100, 100, 40, 'yellow', 'inner');
