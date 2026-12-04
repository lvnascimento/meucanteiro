import { PlantingMethod } from "./PlantingMethod";

/**
 * Método de plantio por transplante de mudas: a planta é primeiro
 * produzida em outro local (sementeira, bandeja, viveiro) e só depois
 * levada para o local definitivo.
 *
 * Estende `PlantingMethod` e acrescenta orientações em texto livre e
 * a lista de formas de propagação da muda.
 */
export class SeedlingTransplanting extends PlantingMethod {
    constructor(
        // Instruções de como fazer o transplante, em texto livre.
        // Aceita `null` quando não há orientações cadastradas.
        readonly instructions: string | null,
        // Formas de obter a muda (ex.: "semente", "estaca", "divisão de touceira").
        // O tipo `readonly string[]` impede alterar o array depois de criado
        // (não dá para usar push, pop etc.).
        readonly propagationMethods: readonly string[],
    ) {
        // Fixa o identificador do tipo para todas as instâncias desta classe,
        // seguindo o mesmo padrão de `DirectSeeding`.
        super("SEEDLING_TRANSPLANTING");
    }

    /**
     * Gera o texto de descrição do transplante para exibição na interface.
     *
     * Retorna as instruções sem espaços nas pontas. Se não houver instruções
     * (`null`) ou se elas forem só espaços em branco, retorna string vazia.
     */
    static describe(st: SeedlingTransplanting): string {
        return st.instructions?.trim() ?? '';
    }
}