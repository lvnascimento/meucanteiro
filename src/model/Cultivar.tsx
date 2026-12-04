// Modelo (model) que representa um Cultivar no aplicativo.
// Reúne os dados retornados pela API relacionados a um Cultivar específico.
export class Cultivar {
    // Identificador/URI do recurso, usado por exemplo como chave única em listas (keyExtractor).
    resource: string;

    // Nome do cultivar.
    name: string;

    constructor(resource: string, name: string) {
        this.resource = resource;
        this.name = name;
    }
}