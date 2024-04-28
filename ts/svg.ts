/*****************************************************************************
 * Copyright (c) 2023 Stephan Spengler
 *
 * The Train Valley 2 Resource Flow Visualiser is licensed
 * under the GNU General Public License version 3.
 *****************************************************************************/

export function svg(clazz = ""): SVGSVGElement {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", clazz);
    return svg;
}

export function line(x1: number, y1: number, x2: number, y2: number, clazz = ""): SVGLineElement {
    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    line.setAttribute("class", clazz);
    line.setAttribute("x1", `${x1}`);
    line.setAttribute("y1", `${y1}`);
    line.setAttribute("x2", `${x2}`);
    line.setAttribute("y2", `${y2}`);
    return line;
}

export function circle(cx: number, cy: number, r: number, clazz = ""): SVGCircleElement {
    const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    circle.setAttribute("class", clazz);
    circle.setAttribute("cx", `${cx}`);
    circle.setAttribute("cy", `${cy}`);
    circle.setAttribute("r", `${r}`);
    return circle;
}

export function rect(x: number, y: number, width: number, height: number, clazz = "", rx: number = 0): SVGRectElement {
    const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    rect.setAttribute("class", clazz);
    rect.setAttribute("x", `${x}`);
    rect.setAttribute("y", `${y}`);
    rect.setAttribute("width", `${width}`);
    rect.setAttribute("height", `${height}`);
    rect.setAttribute("rx", `${rx}`);
    return rect;
}

export function centeredRect(cx: number, cy: number, width: number, height: number, clazz = "", rx?: number): SVGRectElement {
    return rect(cx - width / 2, cy - height / 2, width, height, clazz, rx);
}

export function image(x: number, y: number, size: number, src: string): SVGImageElement {
    const image = document.createElementNS("http://www.w3.org/2000/svg", "image");
    image.setAttributeNS(null, "x", `${x}`);
    image.setAttributeNS(null, "y", `${y}`);
    image.setAttributeNS(null, "width", `${size}`);
    image.setAttributeNS(null, "height", `${size}`);
    image.setAttributeNS("http://www.w3.org/1999/xlink", "href", `images/${src}.png`);
    return image;
}

export function text(x: number, y: number, content: string, clazz = ""): SVGTextElement {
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
