import { CultivarPlantingProfile } from "./CultivarPlantingProfile";
import { CultivarPreferenceProfile } from "./CultivarPreferenceProfile";
import { HarvestProfile } from "./HarvestProfile";
import { ManagementProfile } from "./ManagementProfile";

/**
 * Perfil de um produto: agrupa todos os perfis relacionados a um determinado produto (perfis de preferências, 
 * perfis de plantio, perfis de manejo, perfis de colheita).
 */
export class ProductProfile {
    // Lista de perfis de preferências.
    preferencesProfile: CultivarPreferenceProfile[];

    // Lista de perfis de plantio.
    plantingProfile: CultivarPlantingProfile[];

    // Lista de perfis de manejo.
    managementProfile: ManagementProfile[];

    // Lista de perfis de colheita.
    harvestProfile: HarvestProfile[];

    constructor(preferencesProfile: CultivarPreferenceProfile[], plantingProfile: CultivarPlantingProfile[], managementProfile: ManagementProfile[], harvestProfile: HarvestProfile[]) {
        this.preferencesProfile = preferencesProfile;
        this.plantingProfile = plantingProfile;
        this.managementProfile = managementProfile;
        this.harvestProfile = harvestProfile;
    }
}