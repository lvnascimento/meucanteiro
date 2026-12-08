import { Cultivar } from "@/model/Cultivar";
import { CultivarInfo } from "@/model/CultivarInfo";
import { Product } from "@/model/Product";
import { ProductProfile } from "@/model/ProductProfile";
import { Term } from "@/model/Term";
import { UserLocation } from "@/utils/UserLocation";
import { APIListener } from "./APIListener";

// URL base da API, obtida a partir de variável de ambiente pública do Expo.
const BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL;

// Tempo máximo (em milissegundos) que uma requisição pode levar antes de ser abortada.
const REQUEST_TIMEOUT_MS = 100000;

export interface Regiao {
  id: number;
  sigla: string;
  nome: string;
}

export interface UF {
  id: number;
  sigla: string;
  nome: string;
  regiao: Regiao;
}

export interface Mesorregiao {
  id: number;
  nome: string;
  UF: UF;
}

export interface Microrregiao {
  id: number;
  nome: string;
  mesorregiao: Mesorregiao;
}

export interface RegiaoIntermediaria {
  id: number;
  nome: string;
  UF: UF;
}

export interface RegiaoImediata {
  id: number;
  nome: string;
  'regiao-intermediaria': RegiaoIntermediaria;
}

export interface Municipio {
  id: number;
  nome: string;
  microrregiao: Microrregiao;
  'regiao-imediata': RegiaoImediata;
}

// Classe abstrata responsável por centralizar o acesso a dados (Data Access Object)
// da API REST do aplicativo. Como é abstrata e usa métodos estáticos, não deve
// (e não pode) ser instanciada — funciona como um agrupador de funções utilitárias.
export abstract class DAO {

    // Busca a lista de produtos disponíveis para um determinado mês e estado (localização).
    // O resultado (ou erro) é entregue de forma assíncrona através do `listener`.
    static queryProductsByMonthAndState(month: number, location: UserLocation, listener: APIListener<Product[]>): void {
        // Monta a URL da requisição, codificando o nome do estado para uso seguro na URL.
        const url = `${BASE_URL}/meucanteiroapi/recommendations/${month}/${encodeURIComponent(location.state)}`;

        // AbortController permite cancelar a requisição caso ela demore demais (timeout).
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

        fetch(url, { signal: controller.signal })
            .then((response) => {
                // Requisição respondeu a tempo, então o timeout de abort não é mais necessário.
                clearTimeout(timeoutId);

                // Se o status HTTP não for de sucesso (2xx), lança um erro com detalhes da resposta,
                // que será capturado pelo .catch() abaixo.
                if (!response.ok) {
                    throw new Error(`Erro na API: ${response.status} ${response.statusText}`);
                }

                // Converte o corpo da resposta para JSON.
                return response.json();
            })
            // Dados recebidos e convertidos com sucesso: notifica o listener com a lista de produtos.
            .then((data: Product[]) => listener.onReceiveResults(data))
            // Qualquer erro no processo (rede, timeout, status inválido, parsing) é repassado ao listener.
            .catch((error) => listener.onError(error));
    }

    // Busca a lista de produtos disponíveis para um determinado estado (localização) a partir do nome 
    // desse produto ou parte dele. O resultado (ou erro) é entregue de forma assíncrona através do `listener`.
    static queryProductsByNameAndState(name: string, location: UserLocation, listener: APIListener<Product[]>): void {
        // Monta a URL da requisição, codificando o nome do estado para uso seguro na URL.
        const url = `${BASE_URL}/meucanteiroapi/products/${location.state}?prodName=${encodeURIComponent(name)}`;

        // AbortController permite cancelar a requisição caso ela demore demais (timeout).
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

        fetch(url, { signal: controller.signal })
            .then((response) => {
                // Requisição respondeu a tempo, então o timeout de abort não é mais necessário.
                clearTimeout(timeoutId);

                // Se o status HTTP não for de sucesso (2xx), lança um erro com detalhes da resposta,
                // que será capturado pelo .catch() abaixo.
                if (!response.ok) {
                    throw new Error(`Erro na API: ${response.status} ${response.statusText}`);
                }

                // Converte o corpo da resposta para JSON.
                return response.json();
            })
            // Dados recebidos e convertidos com sucesso: notifica o listener com a lista de produtos.
            .then((data: Product[]) => listener.onReceiveResults(data))
            // Qualquer erro no processo (rede, timeout, status inválido, parsing) é repassado ao listener.
            .catch((error) => listener.onError(error));
    }    

    // Busca a lista de perfis de cultivares disponíveis para um determinado mês e estado (localização) 
    // relacionados a um determinado produto. O resultado (ou erro) é entregue de forma assíncrona 
    // através do `listener`.
    static queryCultivarsByProductMonthAndState(product: Product | null, month: number, location: UserLocation, listener: APIListener<ProductProfile>): void {
        const resource = product?.resource.split('#').pop();

        // Monta a URL da requisição, codificando o nome do estado para uso seguro na URL.
        const url = `${BASE_URL}/meucanteiroapi/products/${resource}/${month}/${encodeURIComponent(location.state)}`;

        // AbortController permite cancelar a requisição caso ela demore demais (timeout).
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

        fetch(url, { signal: controller.signal })
            .then((response) => {
                // Requisição respondeu a tempo, então o timeout de abort não é mais necessário.
                clearTimeout(timeoutId);

                // Se o status HTTP não for de sucesso (2xx), lança um erro com detalhes da resposta,
                // que será capturado pelo .catch() abaixo.
                if (!response.ok) {
                    throw new Error(`Erro na API: ${response.status} ${response.statusText}`);
                }

                // Converte o corpo da resposta para JSON.
                return response.json();
            })
            // Dados recebidos e convertidos com sucesso: notifica o listener com a lista de perfis.
            .then((data: ProductProfile) => listener.onReceiveResults(data))
            // Qualquer erro no processo (rede, timeout, status inválido, parsing) é repassado ao listener.
            .catch((error) => listener.onError(error));
    }

    // Busca informações sobre um cultivar regionalizadas para um estado (localização). 
    // O resultado (ou erro) é entregue de forma assíncrona através do `listener`.
    static queryCultivarsByResourceAndState(cultivar: Cultivar | null, location: UserLocation, listener: APIListener<CultivarInfo>): void {
        const resource = cultivar?.resource.split('#').pop();

        // Monta a URL da requisição, codificando o nome do estado para uso seguro na URL.
        const url = `${BASE_URL}/meucanteiroapi/cultivars/${resource}/${encodeURIComponent(location.state)}`;

        // AbortController permite cancelar a requisição caso ela demore demais (timeout).
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

        fetch(url, { signal: controller.signal })
            .then((response) => {
                // Requisição respondeu a tempo, então o timeout de abort não é mais necessário.
                clearTimeout(timeoutId);

                // Se o status HTTP não for de sucesso (2xx), lança um erro com detalhes da resposta,
                // que será capturado pelo .catch() abaixo.
                if (!response.ok) {
                    throw new Error(`Erro na API: ${response.status} ${response.statusText}`);
                }

                // Converte o corpo da resposta para JSON.
                return response.json();
            })
            // Dados recebidos e convertidos com sucesso: notifica o listener com a lista de perfis.
            .then((data: CultivarInfo) => listener.onReceiveResults(data))
            // Qualquer erro no processo (rede, timeout, status inválido, parsing) é repassado ao listener.
            .catch((error) => listener.onError(error));
    }

    // Busca informações sobre um termo da aplicação na ontologia. O resultado (ou erro) é entregue de forma 
    // assíncrona através do `listener`.
    static queryTermByLabel(label: string, listener: APIListener<Term>): void {
        // Monta a URL da requisição, codificando o nome do estado para uso seguro na URL.
        const url = `${BASE_URL}/meucanteiroapi/terms/${encodeURIComponent(label)}`;

        // AbortController permite cancelar a requisição caso ela demore demais (timeout).
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

        fetch(url, { signal: controller.signal })
            .then((response) => {
                // Requisição respondeu a tempo, então o timeout de abort não é mais necessário.
                clearTimeout(timeoutId);

                // Se o status HTTP não for de sucesso (2xx), lança um erro com detalhes da resposta,
                // que será capturado pelo .catch() abaixo.
                if (!response.ok) {
                    throw new Error(`Erro na API: ${response.status} ${response.statusText}`);
                }

                // Converte o corpo da resposta para JSON.
                return response.json();
            })
            // Dados recebidos e convertidos com sucesso: notifica o listener com a lista de perfis.
            .then((data: Term) => listener.onReceiveResults(data))
            // Qualquer erro no processo (rede, timeout, status inválido, parsing) é repassado ao listener.
            .catch((error) => listener.onError(error));
    }

    // Busca uma lista de cidades de um estado usando a API do IBGE. O resultado (ou erro) é entregue de forma 
    // assíncrona através do `listener`.
    static queryCitiesByState(state: string, listener: APIListener<string[]>) {
        // Monta a URL da requisição, codificando o nome do estado para uso seguro na URL.
        const url = `https://servicodados.ibge.gov.br/api/v1/localidades/estados/${encodeURIComponent(state)}/municipios`;

        // AbortController permite cancelar a requisição caso ela demore demais (timeout).
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

        fetch(url, { signal: controller.signal })
            .then((response) => {
                // Requisição respondeu a tempo, então o timeout de abort não é mais necessário.
                clearTimeout(timeoutId);

                // Se o status HTTP não for de sucesso (2xx), lança um erro com detalhes da resposta,
                // que será capturado pelo .catch() abaixo.
                if (!response.ok) {
                    throw new Error(`Erro na API: ${response.status} ${response.statusText}`);
                }

                // Converte o corpo da resposta para JSON.
                return response.json();
            })
            // Dados recebidos e convertidos com sucesso: notifica o listener com a lista de perfis.
            .then((data: Municipio[]) => listener.onReceiveResults(data.map((city) => city.nome)))
            // Qualquer erro no processo (rede, timeout, status inválido, parsing) é repassado ao listener.
            .catch((error) => listener.onError(error));
    }
}