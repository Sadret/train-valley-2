/*****************************************************************************
 * Copyright (c) 2023 Stephan Spengler
 *
 * The Train Valley 2 Ressource Flow Visualiser is licensed
 * under the GNU General Public License version 3.
 *****************************************************************************/

import { groups } from "./data";

$(() =>
    groups.forEach(group =>
        $("#selection").append($("<div>", {
            id: `group-${group.id}`,
            class: "group",
        }).append($("<div>", {
            class: "group-header",
        }).text(group.name)).append(
            group.elements.map(ressource =>
                $("<img>", {
                    src: `images/${ressource.name}.png`,
                    height: "50px",
                }).on("click", () => showInfo(ressource))
            )
        ))
    )
);

function showInfo(ressource: Ressource) {
    $("#temp").children().empty();

    ressource.requires.forEach(res =>
        $("#temp-in").append($("<img>", {
            src: `images/${res.name}.png`,
            height: "50px",
        }).on("click", () => showInfo(res)))
    );
    $("#temp-res").append($("<img>", {
        src: `images/${ressource.name}.png`,
        height: "50px",
    }));
    groups.forEach(group =>
        group.elements.forEach(res => {
            if (res.requires.includes(ressource))
                $("#temp-out").append($("<img>", {
                    src: `images/${res.name}.png`,
                    height: "50px",
                }).on("click", () => showInfo(res)))
        })
    );
}
