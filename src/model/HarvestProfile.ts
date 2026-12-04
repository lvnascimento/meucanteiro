import { Cultivar } from "./Cultivar";
import { Harvest } from "./Harvest";

/**
 * Perfil de colheita: agrupa as informações de colheita recomendadas e as cultivares
 * às quais esse conjunto se aplica.
 */
export class HarvestProfile {
    // Lista de objetos com informações de colheita do perfil
    harvests: Harvest[];

    // Cultivares que seguem este perfil de colheita
    cultivars: Cultivar[];

    constructor(harvests: Harvest[], cultivars: Cultivar[]) {
        this.harvests = harvests;
        this.cultivars = cultivars;
    }
}