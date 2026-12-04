// Modelo (model) que representa um termo no aplicativo que tem explicação na ontologia.
// Reúne o rótulo do termo e sua descrição.
export class Term {
    // Nome do termo.
    label: string;

    // Descrição do termo.
    description: string;

    constructor(label: string, description: string) {
        this.label = label;
        this.description = description;
    }
}