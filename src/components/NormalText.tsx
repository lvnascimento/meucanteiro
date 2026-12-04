import { COLORS } from "@/constants/colors";
import { FONTS } from "@/constants/fonts";
import { memo, ReactNode } from "react";
import { StyleProp, StyleSheet, Text, TextStyle } from "react-native";

// Props aceitas pelo componente NormalText.
// - size: tamanho da fonte do texto.
// - children: conteúdo do texto a ser exibido.
// - style: estilo(s) adicional(is) opcional(is), aplicados por cima do estilo padrão.
interface NormalTextProps {
    size: number,
    children: ReactNode,
    style?: StyleProp<TextStyle>;
}

// Estilos do componente NormalText.
const styles = StyleSheet.create({
    // Estilo base comum a todo texto "normal": define cor e fonte padrão.
    commonText: {
        color: COLORS.normal_text, 
        fontFamily: FONTS.regular
    }
});

// Componente NormalText: exibe um texto com estilo padrão (cor e fonte definidos globalmente),
// permitindo customizar o tamanho da fonte e aplicar estilos adicionais via prop `style`.
// Envolvido em memo para evitar re-renderizações desnecessárias quando as props não mudam.
export const NormalText = memo(function NormalText({ size, children, style }: NormalTextProps) {
    return (
        // A ordem do array de estilos garante que `style` (prop externa) possa
        // sobrescrever o estilo padrão e o fontSize, se necessário.
        <Text style={[styles.commonText, { fontSize: size }, style]}>
            {children}
        </Text>
    );
});