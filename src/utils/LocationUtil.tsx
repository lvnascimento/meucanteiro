import * as Location from 'expo-location';
import { ILocationListener } from "./ILocationListener";
import { UserLocation } from './UserLocation';

// Mapeia o nome completo dos estados brasileiros (em minúsculas) para suas siglas (UF),
// usado para normalizar o campo "region" retornado pela geocodificação reversa.
const BRAZILIAN_STATES_MAP: Record<string, string> = {
  "acre": "AC", "alagoas": "AL", "amapá": "AP", "amazonas": "AM", 
  "bahia": "BA", "ceará": "CE", "distrito federal": "DF", "espírito santo": "ES", 
  "goiás": "GO", "maranhão": "MA", "mato grosso": "MT", "mato grosso do sul": "MS", 
  "minas gerais": "MG", "pará": "PA", "paraíba": "PB", "paraná": "PR", 
  "pernambuco": "PE", "piauí": "PI", "rio de janeiro": "RJ", "rio grande do norte": "RN", 
  "rio grande do sul": "RS", "rondônia": "RO", "roraima": "RR", "santa catarina": "SC", 
  "são paulo": "SP", "sergipe": "SE", "tocantins": "TO"
};

// Normaliza o campo "region" retornado pela geocodificação reversa para a sigla (UF) do estado.
// - Se já vier como sigla (2 caracteres), apenas garante que esteja em maiúsculas.
// - Se vier por extenso, busca a sigla correspondente no mapa acima (case-insensitive).
// - Se não houver valor ou não for possível mapear, retorna '-' (e avisa no console, quando aplicável).
function normalizeState(region: string | undefined | null): string {
    if (!region) return '-';
    if (region.length === 2) return region.toUpperCase();
    const mapped = BRAZILIAN_STATES_MAP[region.toLowerCase()];
    if (!mapped) {
        console.warn(`Estado não mapeado pelo LocationUtil: "${region}"`);
    }
    return mapped ?? '-';
}

// Função utilitária que aplica um tempo limite (timeout) a uma Promise qualquer.
// Caso a Promise original não seja resolvida/rejeitada dentro do tempo (ms) informado,
// a Promise retornada é rejeitada com um erro contendo a mensagem (message) especificada.
function withTimeout<T>(promise: Promise<T>, ms: number, message: string): Promise<T> {
    return Promise.race([
        promise,
        new Promise<T>((_, reject) => setTimeout(() => reject(new Error(message)), ms)),
    ]);
}

// Classe abstrata com funções utilitárias para obtenção da localização do usuário.
// Como é abstrata e usa métodos estáticos, não deve (e não pode) ser instanciada —
// funciona como um agrupador de funções utilitárias.
export abstract class LocationUtil {

    // Obtém a localização atual do usuário (cidade/estado) e notifica o listener informado.
    // Fluxo: solicita permissão -> obtém coordenadas (com timeout) -> converte coordenadas
    // em endereço (geocodificação reversa) -> normaliza e repassa os dados ao listener.
    static async getLocationInfo(listener: ILocationListener) {
        try {
            // Solicita permissão de acesso à localização em primeiro plano.
            const { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                // Permissão negada pelo usuário: notifica o listener e encerra o fluxo.
                listener.onLocationPermissionDenied();
                return;
            }

            // Obtém as coordenadas atuais do dispositivo, com um tempo limite de 15 segundos
            // para evitar que a chamada fique pendente indefinidamente.
            const location = await withTimeout(
                Location.getCurrentPositionAsync({}),
                30000,
                'Tempo esgotado ao obter a localização atual.'
            );
            const { latitude, longitude } = location.coords;

            // Converte as coordenadas (latitude/longitude) em informações de endereço.
            const response = await Location.reverseGeocodeAsync({ latitude, longitude });

            if (!response[0]) {
                // Nenhum endereço encontrado para as coordenadas obtidas: notifica erro.
                listener.onLocationError(new Error('Não foi possível determinar o endereço para as coordenadas obtidas.'));
                return;
            }

            // Monta o objeto de localização do usuário, com cidade (ou sub-região, como fallback)
            // e o estado normalizado para sigla (UF).
            const uLocation: UserLocation = {
                city: response[0].city || response[0].subregion || '-',
                state: normalizeState(response[0].region),
            };

            // Localização obtida com sucesso: notifica o listener com os dados finais.
            listener.onLocationAvailable(uLocation);
        } catch (error) {

            let errorMessage: Error;

            if (error instanceof Error) {
                // Se for um Error padrão, pega a mensagem
                errorMessage = error;
            } else if (typeof error === 'string') {
                // Se o throw foi uma string pura
                errorMessage = new Error(error);
            } else {
                // Fallback para qualquer outro tipo desconhecido
                errorMessage = new Error(String(error));
            }

            // Qualquer erro no processo (permissão, timeout, geocodificação, etc.) é repassado ao listener.
            listener.onLocationError(errorMessage);
        }
    }
}