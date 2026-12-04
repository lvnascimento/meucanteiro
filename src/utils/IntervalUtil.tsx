// Classe abstrata com funções utilitárias para formatação de intervalos numéricos
// (ex: faixas de pH, temperatura, etc.). Como é abstrata e usa métodos estáticos,
// não deve (e não pode) ser instanciada — funciona como um agrupador de funções utilitárias.
export abstract class IntervalUtil {

    // Formata um intervalo numérico (min/max) em uma string legível, com uma unidade opcional.
    // - Se ambos os limites forem informados: "{min}{unit} a {max}{unit}".
    // - Se apenas o mínimo for informado: "até {min}{unit}".
    // - Se apenas o máximo for informado: "a partir de {max}{unit}".
    // - Se nenhum dos dois for informado: "qualquer".
    static formatRange(min: number | null, max: number | null, unit: string = ''): string {
        if (min !== null && max !== null) return `${min}${unit} a ${max}${unit}`;
        if (min !== null) return `até ${min}${unit}`;
        if (max !== null) return `a partir de ${max}${unit}`;
        return 'qualquer';
    }
}