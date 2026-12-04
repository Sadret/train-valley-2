/*****************************************************************************
 * Copyright (c) 2023-2026 Stephan Spengler
 *
 * The Train Valley 2 Resource Flow Visualiser is licensed
 * under the GNU General Public License version 3.
 *****************************************************************************/

import { DEFAULT, FactoryDesc, Resource, presets } from "./data";
import { Factory, Model, Role } from "./model";

import $ from "jquery/slim";

$(() => {

    const model = new Model(document.getElementById("canvas") as HTMLElement);
    model.onResourceCreate = resource =>
        $("#resources").append(
            $("<div>").addClass(`${resource} flex`).append(
                $("<div>", { class: "icon" }).css(
                    "background-image", `url("images/${resource}.png")`
                ),
                $("<div>", { class: "separator" }),
                createSpinnerDiv(resource, -5),
                createSpinnerDiv(resource, -1),
                $("<div>", { class: "number" }).text("0"),
                createSpinnerDiv(resource, +1),
                createSpinnerDiv(resource, +5),
            ),
        );
    model.onResourceDelete = resource => $("#resources").find(`.${resource}`).remove();

    $("#resource-select").append(
        presets.map(group =>
            $("<div>", { class: "group" }).append(
                group.map(preset =>
                    $("<div>", { class: "icon" }).css(
                        "background-image", `url("images/${preset.outputs[0]}.png")`
                    ).data("preset", { ...DEFAULT, ...preset } satisfies FactoryDesc)
                )
            )
        )
    ).on("mouseleave", function () { $(this).hide() });

    // #train-select
    ([["both", "XX: X|X"], ["total", "XX"], ["trains", "X|X"]] as const).forEach(([mode, text]) =>
        $("#mode").append($("<div>").text(text).addClass(mode === "both" ? "active" : "").on("click", function () {
            model.setDisplay("mode", mode);
            $("#mode>div").removeClass("active");
            $(this).addClass("active");
        }))
    );
    (["primary", "secondary"] as const).forEach(id =>
        ([null, 2, 3, 4, 5, 6, 7] as const).forEach(length =>
            $(`#${id}`).append($("<div>").text(length ?? "-").addClass(length ? "" : "active").on("click", function () {
                model.setDisplay(id, length);
                $(`#${id}>div`).removeClass("active");
                $(this).addClass("active");
            }))
        )
    );

    $("#factory-add").addClass("add").on("click", event => selectResource(event, addFactory));

    // factories and amounts passed in the url, e.g. by read_memory.py
    const params = new URLSearchParams(location.search);
    const factories = JSON.parse(params.get("factories") || "[]") as FactoryDesc[];
    factories.forEach(addFactory);
    // only resources of the factories have a row to set the amount in
    const amounts = JSON.parse(params.get("amounts") || "{}") as Record<string, number>;
    Object.keys(amounts).forEach(resource => {
        const row = $("#resources").find(`.${resource}`);
        if (row.length) {
            row.find(".number").text(amounts[resource]);
            model.setAmount(resource as Resource, amounts[resource]);
        }
    });

    function createSpinnerDiv(resource: Resource, step: number): JQuery<HTMLElement> {
        return $("<div>", { class: "icon button spinner" }).on("click", function () {
            const el = $(this).parent().find(".number");
            const amount = Math.max((Number(el.text()) || 0) + step, 0);
            el.text(amount);
            model.setAmount(resource, amount);
        }).text(`${step > 0 ? "+" : ""}${step}`);
    }

    function createResourceDiv(factory: Factory, resource: Resource, role: Role, updateModel: boolean) {
        if (updateModel)
            model.addResource(factory, resource, role);
        return $("<div>", { class: "icon toggle" }).css(
            "background-image", `url("images/${resource}.png")`
        ).on(
            "click", function () {
                const resources = $(this).parent();
                $(this).remove();
                if (role === "output" && resources.children().length === 0) {
                    // a factory without outputs is removed completely
                    resources.closest(".factory").remove();
                    model.removeFactory(factory);
                } else
                    model.removeResource(factory, resource, role);
            }
        );
    }

    function addFactory(preset: FactoryDesc) {
        const factory = model.addFactory(preset);
        $("<div>", {
            class: "factory box",
        }).appendTo($("#factories")).append(
            $("<div>", { class: "input flex" }).append(
                $("<div>", { class: "icon button plus" }).on("click", function (event) {
                    selectResource(event, resource =>
                        $(this).parents(".input").find(".resources").append(
                            createResourceDiv(factory, resource.outputs[0], "input", true)
                        )
                    )
                }),
                $("<div>", { class: "resources flex" }).append(
                    preset.inputs.map(resource => createResourceDiv(factory, resource, "input", false))
                ),
            ),
            $("<div>", { class: "separator" }),
            $("<div>", { class: "flex" }).append(
                $("<div>", {
                    class: `people icon toggle${preset.needsPeople ? "" : " off"}`,
                }).css(
                    "background-image", `url("images/people.png")`
                ).on("click", function () {
                    $(this).toggleClass("off");
                    factory.setNeedsPeople(!$(this).hasClass("off"));
                }),
                $("<div>", {
                    class: `electricity icon toggle${preset.needsPower ? "" : " off"}`,
                }).css(
                    "background-image", `url("images/electricity.png")`
                ).on("click", function () {
                    $(this).toggleClass("off");
                    factory.setNeedsPower(!$(this).hasClass("off"));
                }),
            ),
            $("<div>", { class: "separator" }),
            $("<div>", { class: "output flex" }).append(
                $("<div>", { class: "resources flex" }).append(
                    preset.outputs.map(resource => createResourceDiv(factory, resource, "output", false))
                ),
                $("<div>", { class: "icon button plus" }).on("click", function (event) {
                    selectResource(event, resource =>
                        $(this).parents(".output").find(".resources").append(
                            createResourceDiv(factory, resource.outputs[0], "output", true)
                        )
                    )
                }),
            ),
        );
    }

    function selectResource(event: JQuery.ClickEvent, callback: (resource: FactoryDesc) => void) {
        const div = $("#resource-select");

        const w = div.outerWidth(true) || 0;
        const h = div.outerHeight(true) || 0;

        const x = Math.max(0, event.clientX - w / 2);
        const y = Math.max(0, event.clientY - h / 2);

        div.css("left", `${x}px`);
        div.css("top", `${y}px`);

        div.find(".icon").off("click").on("click", function () { callback($(this).data("preset") as FactoryDesc); });

        div.show();
    }
});
