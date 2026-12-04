// Modelo (model) que representa um Produto no aplicativo.
// Reúne os dados retornados pela API relacionados a um produto específico.
export class Product {
    // Identificador/URI do recurso, usado por exemplo como chave única em listas (keyExtractor).
    resource: string;

    // Nome do produto, exibido nas telas (ex: ProductCard).
    name: string;

    // Lista de rótulos/nomes alternativos pelos quais o produto também pode ser conhecido em diferentes regiões do Brasil.
    altLabels: string[];

    // URL da foto do produto, usada como imagem de fundo do card (ProductCard).
    photo: string;

    constructor(resource: string, name: string, altLabels: string[], photo: string) {
        this.resource = resource;
        this.name = name;
        this.altLabels = altLabels;
        this.photo = photo;
    }
}