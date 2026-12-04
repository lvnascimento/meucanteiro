// Representa a localização do usuário de forma simplificada,
// contendo apenas a cidade e o estado (UF), usados para buscar produtos
// relevantes para a região do usuário.
export interface UserLocation {
    // Nome da cidade do usuário (ou '-' quando não disponível).
    city: string;

    // Sigla do estado (UF) do usuário (ou '-' quando não disponível/mapeável).
    state: string;
}