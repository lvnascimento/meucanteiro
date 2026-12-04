import { APIListener } from "@/dao/APIListener";
import { DAO } from "@/dao/DAO";
import { Product } from "@/model/Product";
import { UserLocation } from "@/utils/UserLocation";
import { useEffect, useState } from "react";
import { Alert } from "react-native";

// Hook customizado responsável por buscar a lista de produtos de acordo com
// o nome e a localização informados, expondo os dados e o estado de carregamento.
export function useProductsByName(name: string, location: UserLocation) {
    // Lista de produtos retornados pela API.
    const [products, setProducts] = useState<Product[]>([]);

    // Indica se a busca de produtos ainda está em andamento.
    const [isLoading, setIsLoading] = useState(true);

    // Refaz a busca de produtos sempre que o nome ou a localização mudarem.
    useEffect(() => {
        // Flag usada para evitar atualizar o estado após o componente ter sido desmontado
        // (ou após os parâmetros terem mudado, invalidando essa requisição em andamento).
        let isMounted = true;
        setIsLoading(true);

        // Listener que trata o resultado (sucesso ou erro) da busca de produtos na API.
        const listener: APIListener<Product[]> = {
            // Sucesso: atualiza a lista de produtos e encerra o carregamento,
            // mas apenas se o componente/efeito ainda estiver "ativo".
            onReceiveResults(results) {
                if (isMounted) {
                    setProducts(results);
                    setIsLoading(false);
                }
            },
            // Erro: exibe um alerta ao usuário e encerra o carregamento,
            // também apenas se o componente/efeito ainda estiver "ativo".
            onError(error) {
                if (isMounted) {
                    Alert.alert('Erro ao carregar produtos', String(error));
                    setIsLoading(false);
                }
            }
        };

        // Dispara a busca dos produtos na API para o mês e estado informados.
        DAO.queryProductsByNameAndState(name, location, listener);

        // Função de limpeza: executada quando o efeito é refeito ou o componente é desmontado,
        // marcando isMounted como false para ignorar respostas tardias (evita atualizações
        // de estado em componente desmontado / condições de corrida).
        return () => { isMounted = false; };
    }, [name, location]);

    // Expõe a lista de produtos e o estado de carregamento para quem usar o hook.
    return { products, isLoading };
}