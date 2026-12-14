import { QuantityInterval } from "./QuantityInterval";

/**
 * Item de fertilizante: um fertilizante específico acompanhado
 * da quantidade recomendada (ex.: "Esterco bovino", 2 kg).
 *
 * É a unidade que compõe as alternativas de uma prática de adubação.
 * No back-end, parece corresponder ao `FertilizerAlternativeItem`
 * usado pela `FertilizationPractice` em Java.
 */
export class FertilizerItem {
    // Nome do fertilizante (ex.: "Esterco bovino")
    fertilizerName: string;

    // Quantidade recomendada, com valor e unidade (ex.: 2 kg)
    quantity: QuantityInterval;

    /**
     * @param fertilizerName - Nome do fertilizante
     * @param quantity - Quantidade recomendada
     */
    constructor(fertilizerName: string, quantity: QuantityInterval) {
        this.fertilizerName = fertilizerName;
        this.quantity = quantity;
    }
}