import { UserLocation } from './UserLocation';

// Interface que define o contrato de um "listener" para o processo de obtenção
// da localização do usuário (ex: geocodificação reversa).
export interface ILocationListener {
    // Chamado quando a localização do usuário é obtida com sucesso.
    onLocationAvailable(location: UserLocation): void;

    // Chamado quando o usuário nega a permissão de acesso à localização,
    // impedindo que ela seja obtida.
    onLocationPermissionDenied(): void;

    // Chamado quando ocorrer um erro ao obter a localização do usuário via
    // API de geocodificação reversa.
    onLocationError(error: Error): void;
}