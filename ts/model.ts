/*****************************************************************************
 * Copyright (c) 2023-2026 Stephan Spengler
 *
 * The Train Valley 2 Resource Flow Visualiser is licensed
 * under the GNU General Public License version 3.
 *****************************************************************************/

import * as dagre from "dagre";
import * as graphlib from "graphlib";
import * as layout from "./layout";
import * as svg from "./svg";

import { type FactoryDesc, type Resource as ResourceType } from "./data";
import { type DisplayMode, type Graph as GenericGraph, type Path, type Pos, type TrainLength } from "./types";

type Node = {
    amount: number;
    type: "resource" | "factory";
}
type Graph = GenericGraph<Pos & Node, Path>;

export type Role = "input" | "output";

type DisplaySettings = {
    mode: DisplayMode;
    primary: TrainLength | null;
    secondary: TrainLength | null;
};

class Resource {
    public readonly type: ResourceType;
    private readonly graph: Graph;

    private readonly svg: SVGSVGElement;
    private readonly text: SVGTextElement;
    private readonly rect: SVGRectElement;

    private baseAmount: number = 0;

    public constructor(type: ResourceType, graph: Graph, root: HTMLElement) {
        this.type = type;
        this.graph = graph;
        this.graph.setNode(type, {
            type: "resource",
            amount: 0,
            level: 0,
            x: 0,
            y: 0,
        });

        this.svg = svg.svg("resource");
        this.text = svg.text(20, -20, String(0));
        this.rect = svg.rect(20, -20, 20, 20, "amount", 10);

        root.append(this.svg);
        this.svg.appendChild(svg.circle(0, 0, 20));
        this.svg.appendChild(svg.image(-0, -0, 40, type));
        this.svg.appendChild(this.rect);
        this.svg.appendChild(this.text);
    }

    public destructor() {
        this.svg.remove();
        this.graph.removeNode(this.type);
    }

    public updateLayout(): void {
        const node = this.graph.node(this.type);
        this.svg.setAttribute("x", `${node.x}`);
        this.svg.setAttribute("y", `${node.y}`);
    }

    public getBaseAmount(): number {
        return this.baseAmount;
    }

    public setBaseAmount(amount: number): void {
        this.baseAmount = amount;
    }

    public updateAmount(settings: DisplaySettings): void {
        const amount = this.graph.node(this.type).amount;
        const text = this.getText(amount, settings);

        this.text.textContent = text;
        const width = this.text.getComputedTextLength() + 10;
        this.text.setAttribute("x", `${0}`);
        this.rect.setAttribute("x", `${0 - width / 2}`);
        this.rect.setAttribute("width", `${width}`);
    }

    private getText(amount: number, settings: DisplaySettings): string {
        if (amount === 0)
            return "0";

        if (!settings.primary || settings.mode === "total")
            return String(amount);

        const { n, m, r } = solveMaxN(settings.primary, settings.secondary, amount);

        let result = "";
        if (settings.mode === "both")
            result += `${amount}: `;
        result += n;
        if (settings.secondary)
            result += `|${m}`;
        if (r)
            result += ` +${r}`;
        return result;
    }
}

export class Factory {
    private static count: number = 0;

    private readonly id = `f${Factory.count++} `;
    private readonly graph: Graph;
    private readonly svg: SVGSVGElement;
    private readonly people: SVGSVGElement;
    private readonly power: SVGSVGElement;

    public constructor(graph: Graph, root: HTMLElement) {
        this.graph = graph;
        this.graph.setNode(this.id, {
            type: "factory",
            amount: 0,
            level: 0,
            x: 0,
            y: 0,
        });

        root.append(this.svg = svg.svg("factory"));

        this.svg.appendChild(svg.rect(0, 0, 40, 20, "factory", 10));

        this.svg.appendChild(this.people = svg.svg(undefined, -10, 0));
        this.people.appendChild(svg.image(0, 0, 20, "people"));
        this.people.appendChild(svg.line(-5, 5, 5, -5));
        this.people.appendChild(svg.line(-5, -5, 5, 5));

        this.svg.appendChild(this.power = svg.svg(undefined, 10, 0));
        this.power.appendChild(svg.image(0, 0, 20, "electricity"));
        this.power.appendChild(svg.line(-5, 5, 5, -5));
        this.power.appendChild(svg.line(-5, -5, 5, 5));
    }

    public destructor() {
        this.svg.remove();
        this.graph.removeNode(this.id);
    }

    public getId(): string {
        return this.id;
    }

    public updateLayout(): void {
        const node = this.graph.node(this.id);
        this.svg.setAttribute("x", `${node.x} `);
        this.svg.setAttribute("y", `${node.y} `);
    }

    public addInput(resource: ResourceType): void {
        this.graph.setEdge(resource, this.id, { points: [] });
    }

    public removeInput(resource: ResourceType): void {
        this.graph.removeEdge(resource, this.id);
    }

    public addOutput(resource: ResourceType): void {
        this.graph.setEdge(this.id, resource, { points: [] });
    }

    public removeOutput(resource: ResourceType): void {
        this.graph.removeEdge(this.id, resource);
    }

    public setNeedsPeople(needsPeople: boolean): void {
        this.people.setAttribute("class", needsPeople ? "" : "off");
    }

    public setNeedsPower(needsPower: boolean): void {
        this.power.setAttribute("class", needsPower ? "" : "off");
    }
}

export class Model {
    private readonly graph: Graph;
    private readonly root: HTMLElement;
    private readonly edges: SVGSVGElement;
    private readonly factories: Map<string, Factory> = new Map();
    private readonly resources: Map<ResourceType, Resource> = new Map();

    private order: string[] | undefined = undefined;
    private terminateWorker = () => { };

    private display: DisplaySettings = {
        mode: "both",
        primary: null,
        secondary: null,
    };

    public constructor(root: HTMLElement) {
        this.graph = new graphlib.Graph();
        this.graph.setGraph({});
        this.root = root;
        root.appendChild(this.edges = svg.svg());
    }

    public onResourceCreate(_resource: ResourceType) { };

    public onResourceDelete(_resource: ResourceType) { };

    public setDisplay<K extends keyof DisplaySettings>(key: K, value: DisplaySettings[K]): void {
        this.display[key] = value;
        this.resources.forEach(resource => resource.updateAmount(this.display));
    }

    public addFactory(desc: FactoryDesc): Factory {
        const factory = new Factory(this.graph, this.root);
        this.factories.set(factory.getId(), factory);
        factory.setNeedsPeople(desc.needsPeople);
        factory.setNeedsPower(desc.needsPower);
        desc.inputs.forEach(resource => this.addResource(factory, resource, "input", false));
        desc.outputs.forEach(resource => this.addResource(factory, resource, "output", false));
        this.update();
        return factory;
    }

    public removeFactory(factory: Factory): void {
        factory.destructor();
        this.factories.delete(factory.getId());
        this.cleanup();
        this.update();
    }

    public addResource(factory: Factory, type: ResourceType, role: Role, update = true): void {
        if (!this.resources.has(type)) {
            this.resources.set(type, new Resource(type, this.graph, this.root));
            this.onResourceCreate(type);
        }
        switch (role) {
            case "input": factory.addInput(type); break;
            case "output": factory.addOutput(type); break;
        }
        if (update)
            this.update();
    }

    public removeResource(factory: Factory, type: ResourceType, role: Role, update = true): void {
        const resource = this.resources.get(type);
        if (!resource)
            return;
        switch (role) {
            case "input": factory.removeInput(type); break;
            case "output": factory.removeOutput(type); break;
        }
        this.cleanup(resource);
        if (update)
            this.update();
    }

    public setAmount(resource: ResourceType, amount: number): void {
        this.resources.get(resource)?.setBaseAmount(amount);
        this.updateAmounts();
    }

    private updateAmounts(): void {
        this.order?.forEach(node => {
            const label = this.graph.node(node);
            const preds = this.graph.successors(node) || [];
            const amounts = preds.map(pre => this.graph.node(pre).amount);
            switch (label.type) {
                case "factory":
                    label.amount = Math.max(...amounts);
                    break;
                case "resource":
                    const resource = this.resources.get(node as ResourceType) as Resource;
                    label.amount = resource.getBaseAmount() + amounts.reduce((acc, curr) => acc + curr, 0);
                    resource.updateAmount(this.display);
                    break;
            }
        });
    }

    private update(): void {
        this.terminateWorker();

        this.updateOrder();
        this.updateAmounts();

        if (this.order && this.order.length > 1) {
            this.terminateWorker = layout.layoutGraph(this.graph, this.order, () => this.applyLayout());
        } else {
            this.graph.nodes().forEach(node => {
                const label = this.graph.node(node) as unknown as dagre.Node;
                label.width = 50;
                label.height = 50;
            });
            dagre.layout(this.graph as unknown as dagre.graphlib.Graph);
            this.applyLayout();
        }
    }

    private applyLayout(): void {
        // resize svg
        const max = (fun: ((p: Pos) => number)) => this.graph.edges().reduce(
            (acc, edge) => Math.max(
                acc, (this.graph.edge(edge).points || []).reduce(
                    (acc: number, point: any) => Math.max(acc, fun(point)), 0
                )
            ), 0
        );
        this.root.style.width = String(max(pos => pos.x) + 50);
        this.root.style.height = String(max(pos => pos.y) + 50);

        // draw edges
        this.edges.innerHTML = "";
        this.graph.edges().forEach(edge => {
            const points = this.graph.edge(edge).points || [];

            let last = points.pop() as Pos;
            while (points.length > 0) {
                const next = points.pop() as Pos;
                this.edges.appendChild(svg.line(last.x, last.y, next.x, next.y));
                last = next;
            }
        });

        // draw nodes
        this.resources.forEach(resource => resource.updateLayout());
        this.factories.forEach(factory => factory.updateLayout());
    }

    private cleanup(resource?: Resource): void {
        (resource ? [resource] : this.resources).forEach(resource => {
            if ((this.graph.neighbors(resource.type) || []).length === 0) {
                resource.destructor();
                this.resources.delete(resource.type);
                this.onResourceDelete(resource.type);
            }
        });
    }

    private updateOrder(): void {
        if (this.graph.nodes().length === 0)
            this.order = [];
        else try {
            this.order = graphlib.alg.topsort(this.graph as graphlib.Graph);
        } catch (e) {
            console.log("no topological order found", e);
            this.order = undefined;
        }
    }
}

function gcd(a: number, b: number): number {
    while (b !== 0)
        [a, b] = [b, a % b];
    return a;
}

function egcd(a: number, b: number): [number, number, number] {
    if (b === 0) return [a, 1, 0];
    const [g, x1, y1] = egcd(b, a % b);
    return [g, y1, x1 - Math.floor(a / b) * y1];
}

// modular inverse of a mod m (assumes gcd(a,m)=1)
function modInv(a: number, m: number): number {
    const [g, x] = egcd(a, m);
    if (g !== 1)
        throw new Error(`gcd of ${a} and ${m} must be 1`);
    return ((x % m) + m) % m;
}

// finds naturals n and m such that na + mb = c
// or na + r = c if no such n and m exist
// maximises n in both cases
function solveMaxN(a: number | null, b: number | null, c: number): { n: number, m: number, r: number } {
    if (a === null)
        return { n: 0, m: 0, r: c };

    if (b !== null && b !== a) {
        const d = gcd(a, b);

        // exact solution
        if (c % d === 0) {
            const a1 = a / d;
            const b1 = b / d;
            const c1 = c / d;

            const inv = modInv(a1, b1);

            const nMin = (inv * c1) % b1;
            const nMax = Math.floor(c / a);

            // shift to largest valid solution
            const k = Math.floor((nMax - nMin) / b1);
            const n = nMin + k * b1;
            const m = (c - a * n) / b;

            if (m >= 0 && n >= 0)
                return { n, m, r: 0 };
        }
    }

    // no exact solution
    const n = Math.floor(c / a);
    const r = c - a * n;

    return { n, m: 0, r };
}