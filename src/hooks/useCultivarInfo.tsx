import { APIListener } from "@/dao/APIListener";
import { DAO } from "@/dao/DAO";
import { Cultivar } from "@/model/Cultivar";
import { CultivarInfo } from "@/model/CultivarInfo";
import { CultivarPlantingSignature } from "@/model/CultivarPlantingSignature";
import { CultivarPreferenceSignature } from "@/model/CultivarPreferenceSignature";
import { Quantity } from "@/model/Quantity";
import { UserLocation } from "@/utils/UserLocation";
import { useEffect, useState } from "react";
import { Alert } from "react-native";

// Hook customizado responsável por buscar o conjunto de informações detalhadas sobre um cultivar com
// a identificação o cultivar e a localização informados, expondo os dados e o estado de carregamento. 
// Os detalhes do cultivar incluem uma lista de preferências (temperatura, drenagem de solo, etc.), 
// informações de plantio, manejo e colheita.
export function useCultivarInfo(cultivar: Cultivar | null, location: UserLocation) {
    // Lista de perfis retornados pela API.
    const [cultivarInfo, setCultivarInfo] = useState<CultivarInfo>(new CultivarInfo(
        cultivar === null ? new Cultivar("", "") : cultivar, 
        new CultivarPreferenceSignature(0, 0, 0, 0, "", "", ""), 
        new CultivarPlantingSignature([], new Quantity(0, ""), new Quantity(0, ""), [], []), 
        [], 
        []));

    // Indica se a busca de informações do cultivar ainda está em andamento.
    const [isLoading, setIsLoading] = useState(true);

    // Refaz a busca pelo cultivar sempre que o cultivar ou a localização mudarem.
    useEffect(() => {
        // Flag usada para evitar atualizar o estado após o componente ter sido desmontado
        // (ou após os parâmetros terem mudado, invalidando essa requisição em andamento).
        let isMounted = true;
        setIsLoading(true);

        // Listener que trata o resultado (sucesso ou erro) da busca de cultivar na API.
        const listener: APIListener<CultivarInfo> = {
            // Sucesso: atualiza as informações do cultivar e encerra o carregamento,
            // mas apenas se o componente/efeito ainda estiver "ativo".
            onReceiveResults(results) {
                if (isMounted) {
                    setCultivarInfo(results);
                    setIsLoading(false);
                }
            },
            // Erro: exibe um alerta ao usuário e encerra o carregamento,
            // também apenas se o componente/efeito ainda estiver "ativo".
            onError(error) {
                if (isMounted) {
                    Alert.alert('Erro ao carregar informações do cultivar', String(error));
                    setIsLoading(false);
                }
            }
        };

        // Dispara a busca das informações do cultivar na API para o cultivar e estado informados.
        DAO.queryCultivarsByResourceAndState(cultivar, location, listener);

        // Função de limpeza: executada quando o efeito é refeito ou o componente é desmontado,
        // marcando isMounted como false para ignorar respostas tardias (evita atualizações
        // de estado em componente desmontado / condições de corrida).
        return () => { isMounted = false; };
    }, [cultivar, location]);

    // Expõe as informações do cultivar e o estado de carregamento para quem usar o hook.
    return { cultivarInfo, isLoading };
}