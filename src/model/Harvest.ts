import { Condition } from "./Condition";
import { Quantity } from "./Quantity";

/**
 * Representa um conjunto de informações de colheita: uma descrição de como efetuar a colheita, quanto tempo para 
 * colher no verão e no inverno, uma lista de condições para colheita.
 */
export class Harvest {
    // Descrição textual de como efetuar a colheita.
    description: string;

    // Tempo para colher a partir do plantio, no verão.
    timeToHarvestSummer: Quantity;

    // Tempo para colher a partir do plantio, no inverno.
    timeToHarvestWinter: Quantity;

    // Lista de condições para colheita.
    conditions: Condition[];

    constructor(description: string, timeToHarvestSummer: Quantity, timeToHarvestWinter: Quantity, conditions: Condition[]) {
        this.description = description;
        this.timeToHarvestSummer = timeToHarvestSummer;
        this.timeToHarvestWinter = timeToHarvestWinter;
        this.conditions = conditions;
    }
}