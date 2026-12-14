// Traduções das unidades de tempo, com singular (`one`) e plural (`other`).
// As chaves (day, week, month, year) são os valores esperados em `unit`.
// Os nomes `one`/`other` seguem a convenção de categorias de plural do Intl.
const TIME_UNIT_LABELS: Record<string, { one: string; other: string }> = {
    day: { one: "dia", other: "dias" },
    week: { one: "semana", other: "semanas" },
    month: { one: "mês", other: "meses" },
    year: { one: "ano", other: "anos" },
    cs: {one: "colher de sopa", other: "colheres de sopa"},
};

// Formatador de números no padrão brasileiro (ex.: 1500,5 → "1.500,5").
// Criado uma única vez fora da classe, pois instanciar Intl.NumberFormat
// é relativamente custoso e o objeto pode ser reutilizado.
const numberFormat = new Intl.NumberFormat("pt-BR");

export function formatNumber(value: number): string {
    return numberFormat.format(value);
}

/**
 * Devolve o nome da unidade no singular ou plural, conforme o valor.
 * Ex.: formatUnit("day", 1) → "dia"; formatUnit("day", 7) → "dias".
 */
export function formatUnit(unit: string, value: number): string {
    const label = TIME_UNIT_LABELS[unit];
    if (!label) return unit; // unidade sem plural: exibe como veio (ex.: "cm")
    return value === 1 ? label.one : label.other;
}