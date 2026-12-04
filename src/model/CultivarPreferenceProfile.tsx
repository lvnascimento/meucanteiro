import { Cultivar } from "./Cultivar";
import { CultivarPreferenceSignature } from "./CultivarPreferenceSignature";

// Modelo (model) que representa um perfil de preferências de cultivo,
// agrupando um conjunto de cultivares que compartilham as mesmas preferências
// (luminosidade, água, pH, temperatura, drenagem, etc.).
export class CultivarPreferenceProfile {
    // Conjunto de preferências (assinatura) compartilhadas pelos cultivares deste perfil.
    preferences: CultivarPreferenceSignature;

    // Lista de cultivares que se enquadram neste perfil de preferências.
    cultivars: Cultivar[];

    constructor(preferences: CultivarPreferenceSignature, cultivars: Cultivar[] = []) {
        this.preferences = preferences;
        this.cultivars = cultivars;
    }
}