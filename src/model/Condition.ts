/**
 * Representa uma condição em que um manejo se aplica
 * (ex.: uma situação de clima, solo ou estado da lavoura).
 */
export class Condition {
    // Texto curto da condição, exibido como item de lista no card
    label: string;

    // Explicação mais detalhada da condição
    description: string;

    constructor(label: string, description: string) {
        this.label = label;
        this.description = description;
    }
}