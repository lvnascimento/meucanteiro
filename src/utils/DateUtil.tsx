// Classe abstrata com funções utilitárias relacionadas a datas/meses.
// Como é abstrata e usa métodos estáticos, não deve (e não pode) ser instanciada —
// funciona como um agrupador de funções utilitárias.
export abstract class DateUtil {

    // Retorna o número do mês atual (1 a 12).
    // getMonth() do JS retorna de 0 a 11, por isso soma-se 1.
    static getCurrentMonthNumber(): number {
        return new Date().getMonth() + 1;
    }

    // Converte um número de mês (1 a 12) para o nome do mês por extenso, em português,
    // com a primeira letra maiúscula (ex: 1 -> "Janeiro").
    static getMonthName(monthNumber: number): string {
        const MONTH_NAMES_PT_BR = [
            'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
            'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
        ];

        // Valida se o número informado está dentro do intervalo válido de meses.
        if (monthNumber < 1 || monthNumber > 12) {
            throw new Error('O número do mês deve estar entre 1 e 12.');
        }
  
        return MONTH_NAMES_PT_BR[monthNumber - 1];
    }

    // Retorna o nome do mês atual por extenso, combinando os dois métodos acima.
    static getCurrentMonthName(): string {
        return this.getMonthName(this.getCurrentMonthNumber());
    }
}