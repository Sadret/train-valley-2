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
                    $("<div>", { class: "icon" }).css(
                        "background-image", `url("images/${resource}.png")`
                    ).data("resource", resource)
                )
            )
        )
    ).on("mouseleave", function() { $(this).hide() });

    $("#factory-add").addClass("add").on("click", event => selectResource(event, addFactory));
});

function addFactory(resource: Resource) {
    const preset = presets[resource];
    const factory = $("<div>", {
        class: "factory box",
    }).appendTo($("#factories"));

    factory.append(
        $("<div>", { class: "input flex" }).append(
            $("<div>", { class: "icon button plus" }).on("click", event =>
                selectResource(event, resource => addResource(factory, resource, "input"))
            ),
            $("<div>", { class: "resources flex" }),
        ),
        $("<div>", { class: "separator" }),
        $("<div>", { class: "flex" }).append(
            $("<div>", { class: "people icon toggle" }).css(
                "background-image", `url("images/people.png")`
            ).on("click", function() {
                $(this).toggleClass("off");
                updateIcons(factory.index());
            }),
            $("<div>", {
                class: `electricity icon toggle${preset.needsPower ? "" : " off"}`,
            }).css(
                "background-image", `url("images/electricity.png")`
            ).on("click", function() {
                $(this).toggleClass("off");
                updateIcons(factory.index());
            }),
        ),
        $("<div>", { class: "separator" }),
        $("<div>", { class: "output flex" }).append(
            $("<div>", { class: "resources flex" }),
            $("<div>", { class: "icon button plus" }).on("click", event =>
                selectResource(event, resource => addResource(factory, resource, "output"))
            ),
        ),
    );

    preset.inputs.forEach(resource => addResource(factory, resource, "input", false));
    preset.outputs.forEach(resource => addResource(factory, resource, "output", false));

    updateLayout();
}

function addResource(factory: JQuery<HTMLElement>, resource: Resource, role: "input" | "output", update = true) {
    factory.find(`.${role} .resources`).append(
        $("<div>", { class: "icon toggle" }).css(
            "background-image", `url("images/${resource}.png")`
        ).data(
            "resource", resource
        ).on(
            "click", function() {
                $(this).remove();
                updateLayout();
            }
        )
    );
    if (update)
        updateLayout();
}

function selectResource(event: JQuery.ClickEvent, callback: (resource: Resource) => void) {
    const div = $("#resource-select");

    const w = div.outerWidth(true) || 0;
    const h = div.outerHeight(true) || 0;

    const x = Math.max(0, event.clientX - w / 2);
    const y = Math.max(0, event.clientY - h / 2);

    div.css("left", `${x}px`);
    div.css("top", `${y}px`);

    div.find(".icon").off("click").on("click", function(event) {
        if (!event.shiftKey && !event.ctrlKey)
            div.hide();
        callback($(this).data("resource"));
    });

    div.show();
}
