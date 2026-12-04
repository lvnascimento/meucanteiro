import { formatNumber, formatUnit } from "@/utils/QuantityFormat";

/**
 * Quantidade com um valor único e uma unidade (ex.: 10 cm, 5 dias).
 * Imutável: os campos são `readonly`.
 */
export class Quantity {
    constructor(
        // Valor numérico da quantidade
        readonly value: number,
        // Unidade de medida (ex.: "cm", "day")
        readonly unit: string,
    ) {
        // Validação: rejeita NaN e Infinity, para que nunca exista
        // uma instância com valor inválido.
        if (!Number.isFinite(value)) {
            throw new RangeError(`Valor inválido: ${value}`);
        }
    }

    /**
     * Gera o texto legível da quantidade, pronto para a interface.
     *
     * Exemplos:
     *   { value: 10, unit: "cm" }  → "10 cm"
     *   { value: 1, unit: "week" } → "1 semana"
     *   null ou undefined          → "-"
     */
    static describe(q: Quantity | null | undefined): string {
        // Sem quantidade definida, mostra um traço como placeholder
        if (q == null) return "-";
        // Número formatado + unidade (flexionada conforme o valor)
        return `${formatNumber(q.value)} ${formatUnit(q.unit, q.value)}`;
    }
}