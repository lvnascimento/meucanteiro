import { FertilizationPractice } from "./FertilizationPractice";
import { ManagementPractice } from "./ManagementPractice";

/**
 * Converte um objeto JSON (vindo da API) em uma instância da classe
 * correta de prática de manejo.
 *
 * Funciona como uma "fábrica": decide entre `FertilizationPractice` e
 * `ManagementPractice` conforme o formato do JSON. Isso é necessário porque
 * o JSON puro não carrega a classe, e o `JSON.parse` só entrega objetos
 * simples, sem herança nem métodos.
 *
 * @param json - Objeto da prática, como recebido do back-end
 * @returns Uma `FertilizationPractice` se o JSON tiver a lista `items`;
 *          caso contrário, uma `ManagementPractice` genérica
 */
export function practiceFromJSON(json: any): ManagementPractice {
    // A presença de `items` (como array) é o que identifica uma prática de
    // adubação. Corresponde ao campo `items` da FertilizationPractice em Java.
    if (Array.isArray(json.items)) {
        return new FertilizationPractice(
            json.label, json.description, json.alternatives, json.items ?? []
        );
    }
    // Sem `items`: prática genérica, só com label, description e alternatives
    return new ManagementPractice(json.label, json.description, json.alternatives);
}