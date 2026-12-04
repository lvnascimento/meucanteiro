
/**
 * Prática de manejo agrícola genérica.
 *
 * Serve como classe base para práticas mais específicas, como
 * `FertilizationPractice`, que estende esta classe e acrescenta
 * informações próprias (no caso, as alternativas de fertilizantes).
 * Também é o tipo usado na lista `practices` de `CultivarPlantingSignature`.
 */
export class ManagementPractice {
    // Nome curto da prática (ex.: "Adubação de base", "Irrigação por gotejamento")
    label: string;

    // Descrição detalhada de como a prática deve ser executada
    description: string;

    // Práticas alternativas a esta prática de manejo.
    alternatives: ManagementPractice[];

    /**
     * @param label - Nome curto da prática
     * @param description - Descrição de como realizá-la
     * @param alternatives - Práticas alternativas a esta prática de manejo
     */
    constructor(label: string, description: string, alternatives: ManagementPractice[]) {
        this.label = label;
        this.description = description;
        this.alternatives = alternatives;
    }

    /**
     * Retorna uma descrição curta desta prática de manejo.
     */
    getShortDescription(): string {
        return this.description;
    }
}