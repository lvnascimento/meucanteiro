import { COLORS } from "@/constants/colors";
import { FONTS } from "@/constants/fonts";
import { ReactNode } from "react";
import { StyleProp, StyleSheet, Text, TextStyle } from "react-native";

// Props aceitas pelo componente TitleText.
// - size: tamanho da fonte do título (opcional, com valor padrão definido abaixo).
// - children: conteúdo do título a ser exibido.
// - style: estilo(s) adicional(is) opcional(is), aplicados por cima do estilo padrão.
interface TitleTextProps {
    size?: number;
    children: ReactNode;
    style?: StyleProp<TextStyle>;
}

// Tamanho de fonte padrão usado quando a prop `size` não é informada.
const DEFAULT_TITLE_SIZE = 25;

// Cor da sombra aplicada ao texto do título.
const TITLE_SHADOW_COLOR = '#010101';

// Raio de desfoque da sombra do texto.
const TITLE_SHADOW_RADIUS = 4;

// Deslocamento (horizontal/vertical) da sombra do texto.
const TITLE_SHADOW_OFFSET = { width: 2, height: 2 };

// Estilos do componente TitleText.
const styles = StyleSheet.create({
    // Estilo base do título: define cor, fonte em negrito e uma sombra
    // para dar destaque/contraste ao texto (útil sobre fundos com imagem/gradiente).
    commonText: {
        color: COLORS.title_text,
        fontFamily: FONTS.bold,
        textShadowColor: TITLE_SHADOW_COLOR,
        textShadowRadius: TITLE_SHADOW_RADIUS,
        textShadowOffset: TITLE_SHADOW_OFFSET,
    }
});

// Componente TitleText: exibe um texto estilizado como título (fonte em negrito e sombra),
// permitindo customizar o tamanho da fonte e aplicar estilos adicionais via prop `style`.
// Envolvido em memo para evitar re-renderizações desnecessárias quando as props não mudam.
export function TitleText({size = DEFAULT_TITLE_SIZE, children, style }: TitleTextProps) {
    return (
        // A ordem do array de estilos garante que `style` (prop externa) possa
        // sobrescrever o estilo padrão e o fontSize, se necessário.
        <Text style={[styles.commonText, { fontSize: size }, style]}>
            {children}
        </Text>
    );
}