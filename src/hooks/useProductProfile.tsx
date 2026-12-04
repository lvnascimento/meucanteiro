import { APIListener } from "@/dao/APIListener";
import { DAO } from "@/dao/DAO";
import { Product } from "@/model/Product";
import { ProductProfile } from "@/model/ProductProfile";
import { UserLocation } from "@/utils/UserLocation";
import { useEffect, useState } from "react";
import { Alert } from "react-native";

// Hook customizado responsável por buscar a lista de perfis de cultivares de acordo com
// produto, o mês e a localização informados, expondo os dados e o estado de carregamento. Um perfil
// contém uma lista de preferências (temperatura, drenagem de solo, etc.) e os cultivares que
// tem essas preferências, assim como uma lista de informações de plantio e os cultivares que tem essas
// práticas associadas.
export function useProductProfile(product: Product | null, month: number, location: UserLocation) {
    // Lista de perfis retornados pela API.
    const [profiles, setProfiles] = useState<ProductProfile>(new ProductProfile([],[],[],[]));

    // Indica se a busca de perfis ainda está em andamento.
    const [isLoading, setIsLoading] = useState(true);

    // Refaz a busca de perfis sempre que o produto, o mês ou a localização mudarem.
    useEffect(() => {
        // Flag usada para evitar atualizar o estado após o componente ter sido desmontado
        // (ou após os parâmetros terem mudado, invalidando essa requisição em andamento).
        let isMounted = true;
        setIsLoading(true);

        // Listener que trata o resultado (sucesso ou erro) da busca de perfis na API.
        const listener: APIListener<ProductProfile> = {
            // Sucesso: atualiza a lista de perfis e encerra o carregamento,
            // mas apenas se o componente/efeito ainda estiver "ativo".
            onReceiveResults(results) {
                if (isMounted) {
                    setProfiles(results);
                    setIsLoading(false);
                }
            },
            // Erro: exibe um alerta ao usuário e encerra o carregamento,
            // também apenas se o componente/efeito ainda estiver "ativo".
            onError(error) {
                if (isMounted) {
                    Alert.alert('Erro ao carregar perfis de cultivares', String(error));
                    setIsLoading(false);
                }
            }
        };

        // Dispara a busca dos perfis na API para o produto, mês e estado informados.
        DAO.queryCultivarsByProductMonthAndState(product, month, location, listener);

        // Função de limpeza: executada quando o efeito é refeito ou o componente é desmontado,
        // marcando isMounted como false para ignorar respostas tardias (evita atualizações
        // de estado em componente desmontado / condições de corrida).
        return () => { isMounted = false; };
    }, [month, location]);

    // Expõe a lista de perfis e o estado de carregamento para quem usar o hook.
    return { profiles, isLoading };
}