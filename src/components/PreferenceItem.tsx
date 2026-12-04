import { ReactNode } from "react";
import { StyleSheet, View } from "react-native";
import { ClickableTermText } from "./ClickableTermText";
import { NormalText } from "./NormalText";

// Props aceitas pelo componente PreferenceItem.
// - icon: ícone exibido ao lado do texto, representando visualmente a preferência (ex: sol, água, etc.).
// - label: rótulo/nome da preferência (ex: "Luminosidade").
// - ontoLabel: rótulo/nome da preferência na API (usada para buscar a descrição do termo quando se clica nele)
// - clickableValue: se o valor da preferência pode ser clicável ou não para mostrar explicação.
// - value: valor da preferência; pode ser string, número ou null (quando não definido/qualquer valor serve).
interface PreferenceItemProps {
    icon: ReactNode;
    label: string;
    ontoLabel: string;
    clickableValue?: boolean;
    value: string | number | null;
    children?: ReactNode;
}

// Tamanho da fonte dos textos de rótulo e valor.
const ITEM_TEXT_SIZE = 15;

// Estilos do componente PreferenceItem.
const styles = StyleSheet.create({
    // Container principal: organiza ícone e textos em linha, com espaçamento interno e externo.
    container: {
        flex: 1,
        flexDirection: 'row',
        padding: 7,
        margin: 0
    },
    // Bloco de textos (rótulo + valor), afastado do ícone à esquerda.
    data: {
        flex:1,
        marginLeft: 5
    }
});

// Componente PreferenceItem: exibe um item de preferência de cultivo,
// combinando um ícone, um rótulo e o respectivo valor (ou "qualquer" quando não definido).
export function PreferenceItem({ icon, label, ontoLabel, clickableValue = true, value, children }: PreferenceItemProps) {
    return (
        <View style={styles.container}>
            {/* Ícone representando visualmente a preferência */}
            {icon}

            <View style={styles.data}>
                {/* Rótulo da preferência (ex: "Luminosidade") */}
                <ClickableTermText label={ontoLabel} size={ITEM_TEXT_SIZE}>{label}</ClickableTermText>

                {/* Valor da preferência; caso seja null/undefined, exibe "qualquer" como padrão */}
                {clickableValue && (<ClickableTermText label={String(value)} size={ITEM_TEXT_SIZE}>{value ?? 'qualquer'}</ClickableTermText>)}
                {!clickableValue && (<NormalText size={ITEM_TEXT_SIZE} style={{flex:1}}>{value ?? 'qualquer'}</NormalText>)}

                {children}
            </View>
        </View>
    );
}