import { Cultivar } from "./Cultivar";
import { CultivarPlantingSignature } from "./CultivarPlantingSignature";
import { CultivarPreferenceSignature } from "./CultivarPreferenceSignature";
import { Harvest } from "./Harvest";
import { Management } from "./Management";

export class CultivarInfo {
    description: Cultivar;
    preferences: CultivarPreferenceSignature;
    plantingInfo: CultivarPlantingSignature;
    management: Management[]; 
    harvest: Harvest[];

    constructor(description: Cultivar, preferences: CultivarPreferenceSignature, plantingInfo: CultivarPlantingSignature, management: Management[], harvest: Harvest[]) {
        this.description = description;
        this.preferences = preferences;
        this.plantingInfo = plantingInfo;
        this.management = management;
        this.harvest = harvest;
    }
}