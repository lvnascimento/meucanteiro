import { FertilizerItem } from "./FertilizerItem";
import { ManagementPractice } from "./ManagementPractice";
import { QuantityInterval } from "./QuantityInterval";

/**
 * Prática de manejo específica para adubação.
 *
 * Estende `ManagementPractice` (que fornece `label` e `description`, a
 * julgar pelo construtor) e acrescenta a lista de alternativas de
 * fertilizantes que podem ser usadas para cumprir essa prática.
 */
export class FertilizationPractice extends ManagementPractice {
    // Opções de fertilizantes que podem ser usadas nesta adubação
    // (ex.: composto, esterco de galinhas, etc.)
    items: FertilizerItem[];

    /**
     * @param label - Nome curto da prática (ex.: "Adubação de base")
     * @param description - Descrição detalhada de como a prática deve ser feita
     * @param alternatives - Práticas alternativas que atendem a essa prática
     * @param items - Opções de fertilizantes que podem ser usadas nesta adubação
     */
    constructor(label: string, description: string, alternatives: ManagementPractice[], items: FertilizerItem[]) {
        // Repassa label e description para o construtor da classe base
        super(label, description, alternatives);
        this.items = items;
    }

    /**
     * Retorna uma descrição curta desta prática de manejo.
     */
    getShortDescription(): string {
        return this.items.map((item, index) => (item.fertilizerName + "(" + QuantityInterval.describe(item.quantity) + ")")).join(" + ");
    }
}