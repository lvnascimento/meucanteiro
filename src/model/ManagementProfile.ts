import { Cultivar } from "./Cultivar";
import { Management } from "./Management";

/**
 * Perfil de manejo: agrupa os manejos recomendados e as cultivares
 * às quais esse conjunto de manejos se aplica.
 */
export class ManagementProfile {
    // Lista de manejos do perfil, cada um com seu período, condições e práticas
    managements: Management[];

    // Cultivares que seguem este perfil de manejo
    cultivars: Cultivar[];

    constructor(managements: Management[], cultivars: Cultivar[]) {
        this.managements = managements;
        this.cultivars = cultivars;
    }
}