import { APIListener } from "@/dao/APIListener";
import { DAO } from "@/dao/DAO";
import { Term } from "@/model/Term";
import { memo, ReactNode } from "react";
import { Alert, StyleProp, TextStyle, TouchableOpacity } from "react-native";
import { NormalText } from "./NormalText";

// Props aceitas pelo componente ClickableTermText.
// - label: termo a ser buscado na API e usado como título do alerta exibido.
// - size: tamanho da fonte do texto.
// - children: conteúdo do texto exibido (geralmente o próprio termo ou uma versão formatada dele).
// - style: estilo(s) adicional(is) opcional(is) aplicado(s) ao texto.
interface ClickableTermTextProps {
    label: string,
    size: number,
    children: ReactNode,
    style?: StyleProp<TextStyle>;
}

// Componente ClickableTermText: exibe um texto clicável que, ao ser pressionado,
// busca na API a descrição do termo (label) e a exibe em um Alert nativo.
// Útil para destacar termos técnicos/específicos com explicação sob demanda.
// Envolvido em memo para evitar re-renderizações desnecessárias quando as props não mudam.
export const ClickableTermText = memo(function ClickableTermText({ label, size, children, style }: ClickableTermTextProps) {
    // Busca a descrição do termo na API e exibe o resultado (ou erro) em um Alert.
    const buscarDescricao = async () => {
        // Listener que trata o resultado (sucesso ou erro) da busca do termo na API.
        const listener: APIListener<Term> = {
            // Sucesso: exibe um Alert com o label como título e a descrição retornada como mensagem.
            onReceiveResults(results) {
                Alert.alert(label, results.description);
            },
            // Erro: exibe um Alert genérico informando o problema ocorrido.
            onError(error) {
                Alert.alert('Erro', String(error));
            }
        };

        // Dispara a busca do termo na API pelo seu label.
        DAO.queryTermByLabel(label, listener);
    };

    return (
        // Área clicável que engloba o texto; ao ser tocada, dispara a busca da descrição.
        <TouchableOpacity onPress={buscarDescricao}>
            <NormalText size={size} style={style}>{children}</NormalText>
        </TouchableOpacity>
    );
});