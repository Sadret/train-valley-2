/*****************************************************************************
 * Copyright (c) 2023 Stephan Spengler
 *
 * The Train Valley 2 Ressource Flow Visualiser is licensed
 * under the GNU General Public License version 3.
 *****************************************************************************/

type Ressource = {
    id: string;
    name: string;
    requires: Ressource[];
    destructed?: boolean;
    needsPeople?: boolean;
    needsPower?: boolean;
    amount?: number;
};

type RessourceGroup = {
    id: string;
    name: string;
    elements: Ressource[];
}
