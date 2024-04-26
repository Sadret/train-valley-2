/*****************************************************************************
 * Copyright (c) 2023 Stephan Spengler
 *
 * The Train Valley 2 Resource Flow Visualiser is licensed
 * under the GNU General Public License version 3.
 *****************************************************************************/

import { Resource, groups, presets } from "./data";
import { updateAmount, updateIcons, updateLayout } from "./script";

import $ from "jquery";

$(() => {
    $("#resource-select").append(
        groups.map(group =>
            $("<div>", { class: "group" }).append(
                group.map(resource =>
                    $("<div>", { class: "resource" }).css(
                        "background-image", `url("images/${resource}.png")`
                    ).data("resource", resource)
                )
            )
        )
    ).on("mouseleave", function() { $(this).hide() });

    $("#factory-add .button").on("click", event => selectResource(event, addFactory));
});

function addFactory(resource: Resource) {
    const preset = presets[resource];
    const factory = $("<div>", {
        class: "factory box",
    }).appendTo($("#factories")).data("resource", resource);

    factory.append(
        $("<div>", { class: "resource toggle" }).css(
            "background-image", `url("images/${resource}.png")`
        ).on("click", () => {
            factory.remove();
            updateLayout();
        }),
        $("<div>").append(
            $("<div>", { class: "arrow left" }).on("click", function() {
                $(this).toggleClass("left");
                $(this).toggleClass("right");
                updateLayout();
            }),
        ),
        $("<div>", { class: "requires box" }).append(
            $("<div>", { class: "people resource toggle" }).css(
                "background-image", `url("images/people.png")`
            ).on("click", function() {
                $(this).toggleClass("off");
                updateIcons(factory.index());
            }),
            $("<div>", {
                class: `electricity resource toggle${preset.needsPower ? "" : " off"}`,
            }).css(
                "background-image", `url("images/electricity.png")`
            ).on("click", function() {
                $(this).toggleClass("off");
                updateIcons(factory.index());
            }),
            $("<div>", { class: "separator" }),
            $("<div>", { class: "resources flex" }),
            $("<div>", { class: "button round plus" }).on("click", event =>
                selectResource(event, resource => addInput(factory, resource, true))
            ),
        ),
        $("<div>", { class: "stretch" }),
        $("<div>", { class: "separator" }),
        $("<div>", { class: "number", contenteditable: true }).text("0").on(
            "input", () => updateAmount(),
        ),
        $("<div>", { class: "spinner", }).append(
            $("<div>", { class: "button arrow up" }).on(
                "click", function() {
                    const el = $(this).parents(".factory").find(".number");
                    el.text((Number(el.text()) || 0) + 1);
                    updateAmount();
                }
            ),
            $("<div>", { class: "button arrow down" }).on(
                "click", function() {
                    const el = $(this).parents(".factory").find(".number");
                    el.text((Number(el.text()) || 0) - 1);
                    updateAmount();
                }
            ),
        ),
    );

    preset.inputs.forEach(input => addInput(factory, input));

    updateLayout();
}

function addInput(factory: JQuery<HTMLElement>, input: Resource, update?: boolean) {
    factory.find(".requires .resources").append(
        $("<div>", { class: "resource toggle" }).css(
            "background-image", `url("images/${input}.png")`
        ).data(
            "resource", input
        ).on(
            "click", function() {
                $(this).remove();
                updateLayout();
            }
        )
    );
    update && updateLayout();
}

function selectResource(event: JQuery.ClickEvent, callback: (resource: Resource) => void) {
    const div = $("#resource-select");

    const w = div.outerWidth(true) || 0;
    const h = div.outerHeight(true) || 0;

    const x = Math.max(0, event.clientX - w / 2);
    const y = Math.max(0, event.clientY - h / 2);

    div.css("left", `${x}px`);
    div.css("top", `${y}px`);

    div.find(".resource").off("click").on("click", function(event) {
        if (!event.shiftKey && !event.ctrlKey)
            div.hide();
        callback($(this).data("resource"));
    });

    div.show();
}
