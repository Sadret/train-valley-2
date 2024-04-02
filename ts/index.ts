/*****************************************************************************
 * Copyright (c) 2023 Stephan Spengler
 *
 * The Train Valley 2 Ressource Flow Visualiser is licensed
 * under the GNU General Public License version 3.
 *****************************************************************************/

import * as graph from "./graph";

import $ from "jquery";
import { groups } from "./data";

$(() => {
    $("#ressource-select").append(
        groups.map(group =>
            $("<div>", { class: "group" }).append(
                group.elements.map(ressource =>
                    $("<div>", { class: "ressource" }).css(
                        "background-image", `url("images/${ressource.id}.png")`
                    ).data("ressource", ressource)
                )
            )
        )
    ).on("mouseleave", function() { $(this).hide() });

    $("#factory-add .button").on("click", event => selectRessource(event, addFactory));
});

function addFactory(ressource: Ressource) {
    const factory = $("<div>", {
        class: "factory box",
    }).appendTo($("#factories")).data("ressource", ressource);

    factory.append(
        $("<div>", { class: "ressource toggle" }).css(
            "background-image", `url("images/${ressource.id}.png")`
        ).on("click", () => {
            factory.remove();
            graph.update();
        }),
        $("<div>").append(
            $("<div>", { class: "arrow left" }).on("click", function() {
                $(this).toggleClass("left");
                $(this).toggleClass("right");
                graph.update();
            }),
        ),
        $("<div>", { class: "requires box" }).append(
            $("<div>", { class: "people ressource toggle" }).css(
                "background-image", `url("images/people.png")`
            ).on("click", function() {
                $(this).toggleClass("off");
                graph.update();
            }),
            $("<div>", {
                class: `electricity ressource toggle${ressource.needsPower ? "" : " off"}`,
            }).css(
                "background-image", `url("images/electricity.png")`
            ).on("click", function() {
                $(this).toggleClass("off");
                graph.update();
            }),
            $("<div>", { class: "separator" }),
            $("<div>", { class: "ressources flex" }),
            $("<div>", { class: "button round plus" }).on("click", event =>
                selectRessource(event, res => addRequire(factory, res))
            ),
        ),
        $("<div>", { class: "stretch" }),
        $("<div>", { class: "separator" }),
        $("<div>", { class: "number", contenteditable: true }).text("0").on(
            "input", () => graph.update(),
        ),
        $("<div>", { class: "spinner", }).append(
            $("<div>", { class: "button arrow up" }).on(
                "click", function() {
                    const el = $(this).parents(".factory").find(".number");
                    el.text((Number(el.text()) || 0) + 1);
                    graph.update();
                }
            ),
            $("<div>", { class: "button arrow down" }).on(
                "click", function() {
                    const el = $(this).parents(".factory").find(".number");
                    el.text((Number(el.text()) || 0) - 1);
                    graph.update();
                }
            ),
        ),
    );

    ressource.requires.forEach(res => addRequire(factory, res));

    graph.update();
}

function addRequire(factory: JQuery<HTMLElement>, require: Ressource) {
    factory.find(".requires .ressources").append(
        $("<div>", { class: "ressource toggle" }).css(
            "background-image", `url("images/${require.id}.png")`
        ).data(
            "ressource", require
        ).on(
            "click", function() {
                $(this).remove();
                graph.update();
            }
        )
    );
    graph.update();
}

function selectRessource(event: JQuery.ClickEvent, callback: (ressource: Ressource) => void) {
    const div = $("#ressource-select");

    const w = div.outerWidth(true) || 0;
    const h = div.outerHeight(true) || 0;

    const x = Math.max(0, event.clientX - w / 2);
    const y = Math.max(0, event.clientY - h / 2);

    div.css("left", `${x}px`);
    div.css("top", `${y}px`);

    div.find(".ressource").off("click").on("click", function(event) {
        if (!event.shiftKey && !event.ctrlKey)
            div.hide();
        callback($(this).data("ressource"));
    });

    div.show();
}
