import { formatNumber, formatUnit } from "@/utils/QuantityFormat";

/**
 * Intervalo de valores com uma unidade em comum (ex.: de 7 a 14 dias,
 * de 2 a 3 cm). Imutável: todos os campos são `readonly`.
 */
export class QuantityInterval {
    constructor(
        // Limite inferior do intervalo
        readonly min: number,
        // Limite superior do intervalo (igual a `min` quando é um valor fixo)
        readonly max: number,
        // Unidade de medida (ex.: "day", "week", "cm")
        readonly unit: string,
    ) {
        // Validação: rejeita NaN, Infinity e intervalos invertidos (min > max).
        // Assim, nunca existe uma instância inválida.
        if (!Number.isFinite(min) || !Number.isFinite(max) || min > max) {
            throw new RangeError(`Intervalo inválido: ${min} a ${max}`);
        }
    }

    /**
     * Gera o texto legível do intervalo, pronto para a interface.
     *
     * Exemplos:
     *   min=7, max=14, unit="day"  → "7 a 14 dias"
     *   min=1, max=1,  unit="week" → "1 semana"
     *   null ou undefined          → "-"
     */
    static describe(qi: QuantityInterval | null | undefined): string {
        // Sem intervalo definido, mostra um traço como placeholder
        if (qi == null) return "-";

        const { min, max, unit } = qi;
        // Se min e max são iguais, mostra um número só em vez de "5 a 5"
        const range = min === max
            ? formatNumber(min)
            : `${formatNumber(min)} a ${formatNumber(max)}`;

        // O plural é decidido pelo `max`: "1 a 2 dias" fica no plural,
        // e só vira singular quando o intervalo inteiro é exatamente 1.
        return `${range} ${formatUnit(unit, max)}`;
    }
}