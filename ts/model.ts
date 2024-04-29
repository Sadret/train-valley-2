/*****************************************************************************
 * Copyright (c) 2023 Stephan Spengler
 *
 * The Train Valley 2 Resource Flow Visualiser is licensed
 * under the GNU General Public License version 3.
 *****************************************************************************/

import * as graphlib from "graphlib";
import * as svg from "./svg";

import { FactoryDesc, Resource as ResourceType } from "./data";
import { Graph as GenericGraph, Path, Pos } from "./types";

import { layout } from "./layout";

type Node = {
    amount: number;
    type: "resource" | "factory";
}
type Graph = GenericGraph<Pos & Node, Path>;

export type Role = "input" | "output";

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
        this.rect = svg.centeredRect(20, -20, 20, 20, "amount", 10);

        root.append(this.svg);
        this.svg.appendChild(svg.circle(0, 0, 20));
        this.svg.appendChild(svg.image(-20, -20, 40, type));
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

    public updateAmount(): void {
        const amount = this.graph.node(this.type).amount;
        this.text.textContent = String(amount);
        const width = this.text.getComputedTextLength() + 10;
        this.rect.setAttribute("x", `${20 - width / 2}`);
        this.rect.setAttribute("width", `${width}`);
    }
}

export class Factory {
    private static count: number = 0;

    private readonly id = `f${Factory.count++}`;
    private readonly graph: Graph;
    private readonly svg: SVGSVGElement;

    private needsPeople: boolean = true;
    private needsPower: boolean = false;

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

        this.svg.appendChild(svg.centeredRect(0, 0, 40, 40, "factory", 10));

        this.svg.appendChild(svg.circle(-20, 20, 10, "people"));
        this.svg.appendChild(svg.image(-30, 10, 20, "people"));
        this.svg.appendChild(svg.line(-25, 25, -15, 15, "people"));
        this.svg.appendChild(svg.line(-25, 15, -15, 25, "people"));

        this.svg.appendChild(svg.circle(-20, -20, 10, "power"));
        this.svg.appendChild(svg.image(-30, -30, 20, "electricity"));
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
        this.svg.setAttribute("x", `${node.x}`);
        this.svg.setAttribute("y", `${node.y}`);
    }

    public updateClasses(): void {
        let clazz = "factory"
        if (this.needsPeople) clazz += " needsPeople";
        if (this.needsPower) clazz += " needsPower";
        this.svg.setAttribute("class", clazz);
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
        this.needsPeople = needsPeople;
        this.updateClasses();
    }

    public setNeedsPower(needsPower: boolean): void {
        this.needsPower = needsPower;
        this.updateClasses();
    }
}

export class Model {
    private readonly graph: Graph;
    private readonly root: HTMLElement;
    private readonly edges: SVGSVGElement;
    private readonly factories: Map<string, Factory> = new Map();
    private readonly resources: Map<ResourceType, Resource> = new Map();

    private order: string[] | undefined = undefined;

    public constructor(root: HTMLElement) {
        this.graph = new graphlib.Graph();
        this.graph.setGraph({});
        this.root = root;
        root.appendChild(this.edges = svg.svg());
    }

    public onResourceCreate(_resource: ResourceType) { };

    public onResourceDelete(_resource: ResourceType) { };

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
        this.resources.get(resource) ?.setBaseAmount(amount);
        this.updateAmounts();
    }

    private updateAmounts(): void {
        this.order ?.forEach(node => {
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
                    resource.updateAmount();
                    break;
            }
        });
    }

    private update(): void {
        this.order = layout(this.graph);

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

        this.updateAmounts();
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
}
