// Modelo (model) que representa a "assinatura" de preferências de cultivo
// de um cultivar (ou de um grupo de cultivares com preferências semelhantes),
// reunindo as condições ideais de solo, temperatura, água e luminosidade.
export class CultivarPreferenceSignature {
    // Valor mínimo de pH do solo considerado ideal.
    phMin: number;

    // Valor máximo de pH do solo considerado ideal.
    phMax: number;

    // Temperatura mínima (em ºC) considerada ideal.
    tempMin: number;

    // Temperatura máxima (em ºC) considerada ideal.
    tempMax: number;

    // Necessidade de água (ex: "pouca", "moderada", "muita").
    water: string;

    // Tipo de drenagem do solo recomendada (ex: "boa", "moderada").
    soilDrenage: string;

    // Necessidade de luminosidade (ex: "pleno sol", "meia sombra").
    luminosity: string;

    constructor(
        phMin: number,
        phMax: number,
        tempMin: number,
        tempMax: number,
        water: string,
        soilDrenage: string,
        luminosity: string
    ) {
        this.phMin = phMin;
        this.phMax = phMax;
        this.tempMin = tempMin;
        this.tempMax = tempMax;
        this.water = water;
        this.soilDrenage = soilDrenage;
        this.luminosity = luminosity;
    }
}