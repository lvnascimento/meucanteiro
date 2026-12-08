import { APIListener } from "@/dao/APIListener";
import { DAO } from "@/dao/DAO";
import { useEffect, useState } from "react";
import { Alert } from "react-native";

// Hook customizado responsável por buscar a lista de cidades de um estado.
export function useCities(state: string) {
    // Lista de cidades retornadas pela API.
    const [cities, setCities] = useState<string[]>([]);

    // Indica se a busca de produtos ainda está em andamento.
    const [isLoading, setIsLoading] = useState(true);

    // Refaz a busca de produtos sempre que o mês ou a localização mudarem.
    useEffect(() => {
        // Flag usada para evitar atualizar o estado após o componente ter sido desmontado
        // (ou após os parâmetros terem mudado, invalidando essa requisição em andamento).
        let isMounted = true;
        setIsLoading(true);

        // Listener que trata o resultado (sucesso ou erro) da busca de cidades na API.
        const listener: APIListener<string[]> = {
            // Sucesso: atualiza a lista de produtos e encerra o carregamento,
            // mas apenas se o componente/efeito ainda estiver "ativo".
            onReceiveResults(results) {
                if (isMounted) {
                    setCities(results);
                    setIsLoading(false);
                }
            },
            // Erro: exibe um alerta ao usuário e encerra o carregamento,
            // também apenas se o componente/efeito ainda estiver "ativo".
            onError(error) {
                if (isMounted) {
                    Alert.alert('Erro ao carregar cidades', String(error));
                    setIsLoading(false);
                }
            }
        };

        // Dispara a busca dos produtos na API para o mês e estado informados.
        DAO.queryCitiesByState(state, listener);

        // Função de limpeza: executada quando o efeito é refeito ou o componente é desmontado,
        // marcando isMounted como false para ignorar respostas tardias (evita atualizações
        // de estado em componente desmontado / condições de corrida).
        return () => { isMounted = false; };
    }, [state]);

    // Expõe a lista de cidades e o estado de carregamento para quem usar o hook.
    return { cities, isLoading };
}