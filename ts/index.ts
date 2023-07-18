/*****************************************************************************
 * Copyright (c) 2023 Stephan Spengler
 *
 * The Train Valley 2 Ressource Flow Visualiser is licensed
 * under the GNU General Public License version 3.
 *****************************************************************************/

import { groups } from "./data";

$(() => {
    $("#ressource-select").append(
        groups.map(group =>
            $("<div>", { class: "group" }).append(
                group.elements.map(ressource =>
                    $("<div>", { class: "ressource" }).css(
                        "background-image", `url("images/${ressource.name}.png")`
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
    }).appendTo($("#factories"));

    factory.append(
        $("<div>", { class: "ressource toggle" }).css(
            "background-image", `url("images/${ressource.name}.png")`
        ).on("click", () => factory.remove()),
        $("<div>").append($("<div>", { class: "arrLeft" })),
        $("<div>", { class: "required box" }).append(
            $("<div>", { class: "ressource toggle" }).css(
                "background-image", `url("images/people.png")`
            ).on("click", function() {
                $(this).toggleClass("off");
            }),
            $("<div>", {
                class: `ressource toggle${ressource.electricity ? "" : " off"}`,
            }).css(
                "background-image", `url("images/electricity.png")`
            ).on("click", function() {
                $(this).toggleClass("off");
            }),
            $("<div>", { class: "separator" }),
            $("<div>", { class: "ressources flex" }),
            $("<div>", { class: "button plus" }).on("click", event =>
                selectRessource(event, res => addRequire(factory, res))
            ),
        ),
    );

    ressource.requires.forEach(res => addRequire(factory, res));
}

function addRequire(factory: JQuery<HTMLElement>, require: Ressource) {
    factory.find(".required .ressources").append(
        $("<div>", { class: "ressource toggle" }).css(
            "background-image", `url("images/${require.name}.png")`
        ).data(
            "ressource", require
        ).on(
            "click", function() { $(this).remove(); }
        )
    );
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

function showInfo(ressource: Ressource) {
    $("#temp").children().empty();

    ressource.requires.forEach(res =>
        $("#temp-in").append($("<img>", {
            src: `images/${res.name}.png`,
        }).on("click", () => showInfo(res)))
    );
    $("#temp-res").append($("<img>", {
        src: `images/${ressource.name}.png`,
    }));
    groups.forEach(group =>
        group.elements.forEach(res => {
            if (res.requires.includes(ressource))
                $("#temp-out").append($("<img>", {
                    src: `images/${res.name}.png`,
                }).on("click", () => showInfo(res)))
        })
    );
}
