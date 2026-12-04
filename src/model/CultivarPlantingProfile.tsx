import { Cultivar } from "./Cultivar";
import { CultivarPlantingSignature } from "./CultivarPlantingSignature";

/**
 * Perfil de plantio de um grupo de cultivares.
 *
 * Agrupa uma "assinatura" de plantio (as informações de plantio em comum,
 * como épocas e condições) com a lista de cultivares que compartilham
 * essas mesmas características.
 */
export class CultivarPlantingProfile {
    // Informações de plantio compartilhadas por todas as cultivares deste perfil
    plantingInfo: CultivarPlantingSignature;

    // Cultivares associadas a este perfil de plantio
    cultivars: Cultivar[];

    /**
     * @param plantingInfo - Assinatura de plantio que define o perfil (obrigatória)
     * @param cultivars - Lista de cultivares do perfil (opcional; por padrão, começa vazia)
     */
    constructor(plantingInfo: CultivarPlantingSignature, cultivars: Cultivar[] = []) {
        this.plantingInfo = plantingInfo;
        this.cultivars = cultivars;
    }
}