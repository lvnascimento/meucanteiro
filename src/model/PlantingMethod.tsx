/**
 * Método de plantio genérico (classe base abstrata).
 *
 * Define o que todo método de plantio tem em comum: um identificador de tipo.
 * Por ser `abstract`, não pode ser instanciada diretamente (`new PlantingMethod(...)`
 * gera erro de compilação); só serve para ser estendida por classes concretas,
 * como semeadura direta ou transplante de mudas.
 * É o tipo usado na lista `methods` de `CultivarPlantingSignature`.
 */
export abstract class PlantingMethod {
    // Identificador do tipo de método (ex.: "direct_seeding", "transplant").
    // Pode servir para distinguir as subclasses em tempo de execução,
    // por exemplo em um `switch`.
    type: string;

    /**
     * @param type - Identificador do tipo de método de plantio
     */
    constructor(type: string) {
        this.type = type;
    }
}