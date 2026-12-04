import { ManagementPractice } from "./ManagementPractice";
import { PlantingMethod } from "./PlantingMethod";
import { Quantity } from "./Quantity";

/**
 * Assinatura de plantio de uma cultivar (ou grupo de cultivares).
 *
 * Reúne as informações que caracterizam como o plantio deve ser feito:
 * quando plantar, com qual espaçamento, por quais métodos e com quais
 * práticas de manejo. É usada em `CultivarPlantingProfile` para agrupar
 * cultivares que compartilham as mesmas recomendações.
 */
export class CultivarPlantingSignature {
    // Meses recomendados para o plantio (1 = janeiro, ..., 12 = dezembro).
    // É o mesmo formato que o componente PlantingCalendar recebe em `months`.
    monthsToPlant: number[];

    // Espaçamento entre linhas de plantio (ex.: 50 cm)
    rowSpacing: Quantity;

    // Espaçamento entre plantas dentro da mesma linha (ex.: 20 cm)
    plantSpacing: Quantity;

    // Métodos de plantio possíveis (ex.: semeadura direta, transplante de mudas)
    methods: PlantingMethod[];

    // Práticas de manejo associadas ao plantio (ex.: adubação, irrigação, cobertura do solo)
    practices: ManagementPractice[];

    /**
     * @param monthsToPlant - Meses indicados para plantar (valores de 1 a 12)
     * @param rowSpacing - Espaçamento entre linhas
     * @param plantSpacing - Espaçamento entre plantas
     * @param methods - Métodos de plantio aplicáveis
     * @param practices - Práticas de manejo recomendadas
     */
    constructor(
        monthsToPlant: number[],
        rowSpacing: Quantity,
        plantSpacing: Quantity,
        methods: PlantingMethod[],
        practices: ManagementPractice[]
    ) {
        this.monthsToPlant = monthsToPlant;
        this.rowSpacing = rowSpacing;
        this.plantSpacing = plantSpacing;
        this.methods = methods;
        this.practices = practices;
    }
}