import { PlantingMethod } from "./PlantingMethod";
import { Quantity } from "./Quantity";
import { QuantityInterval } from "./QuantityInterval";

/**
 * Método de plantio por semeadura direta: a semente é colocada
 * diretamente no local definitivo, sem passar por muda.
 *
 * Estende `PlantingMethod` e acrescenta as características da cova
 * (profundidade e diâmetro) e o tempo esperado de germinação.
 * Todos os campos são opcionais (aceitam `null`), pois nem toda
 * cultura tem essas informações definidas.
 */
export class DirectSeeding extends PlantingMethod {
    constructor(
        // Descrição de como plantar
        readonly description: string | null,
        // Profundidade da cova, como intervalo (ex.: de 2 a 3 cm)
        readonly depth: QuantityInterval | null,
        // Diâmetro da cova, como valor único (ex.: 10 cm)
        readonly diameter: Quantity | null,
        // Tempo esperado até a semente germinar, como intervalo (ex.: de 7 a 14 dias)
        readonly timeToGerminate: QuantityInterval | null,
    ) {
        // Fixa o identificador do tipo para todas as instâncias de DirectSeeding.
        // Assim, quem cria o objeto não precisa (nem pode) informar o `type`.
        super("DIRECT_SEEDING");
    }

    /**
     * Gera um texto legível descrevendo a semeadura direta,
     * pronto para ser exibido na interface.
     *
     * Exemplo de resultado:
     *   "Cova com profundidade de 2 a 3 cm e diâmetro de 10 cm.
     *    7 a 14 dias para germinar."
     *
     * Se nenhuma informação estiver preenchida, retorna string vazia.
     */
    static describe(ds: DirectSeeding): string {
        // Coleta os trechos da descrição da cova que realmente existem
        const holeParts: string[] = [];
        if (ds.depth != null) {
            holeParts.push(`profundidade de ${QuantityInterval.describe(ds.depth)}`);
        }
        if (ds.diameter != null) {
            holeParts.push(`diâmetro de ${Quantity.describe(ds.diameter)}`);
        }

        // Cada item de `lines` vira uma linha do texto final
        const lines: string[] = [];
        // Só monta a frase da cova se houver ao menos um dado (profundidade ou diâmetro).
        // O join com " e " funciona para 1 ou 2 partes: "profundidade de X" ou "profundidade de X e diâmetro de Y".
        if (holeParts.length > 0) {
            lines.push(`Cova com ${holeParts.join(" e ")}.`);
        }
        if (ds.description != null) {
            lines.push(ds.description);
        }
        if (ds.timeToGerminate != null) {
            lines.push(`${QuantityInterval.describe(ds.timeToGerminate)} para germinar.`);
        }

        // Une as linhas com quebra de linha
        return lines.join("\n");
    }
}