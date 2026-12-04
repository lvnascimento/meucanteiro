import { COLORS } from "@/constants/colors";
import { memo } from "react";
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { NormalText } from "./NormalText";

// Props aceitas pelo componente LoadingIndicator.
// - children: texto opcional exibido abaixo do indicador de carregamento
//   (também usado como accessibilityLabel, quando informado).
interface LoadingIndicatorProps {
    children?: string,
}

// Tamanho da fonte do texto exibido junto ao indicador de carregamento.
const LOADING_TEXT_SIZE = 20;

// Espaçamento superior entre o indicador e o texto.
const TEXT_MARGIN_TOP = 10;

// Estilos do componente LoadingIndicator.
const styles = StyleSheet.create({
  // Centraliza o conteúdo (indicador + texto) na tela e ocupa todo o espaço disponível,
  // aplicando a cor de fundo padrão da tela.
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.screen_background
  },
  // Estilo do texto, com espaçamento superior para não colar no indicador.
  text: {
    marginTop: TEXT_MARGIN_TOP
  }
});

// Componente LoadingIndicator: exibe um indicador de carregamento (spinner)
// centralizado na tela, acompanhado de um texto opcional.
// Envolvido em memo para evitar re-renderizações desnecessárias quando as props não mudam.
export const LoadingIndicator = memo(function LoadingIndicator({children} : LoadingIndicatorProps) {
    return (
        // View com role de "progressbar" e liveRegion "polite" para que leitores de tela
        // anunciem o carregamento sem interromper abruptamente o usuário.
        <View style={styles.center} accessibilityRole="progressbar" accessibilityLiveRegion="polite">
            {/* Spinner de carregamento; usa o texto (children) como label acessível, ou um texto padrão */}
            <ActivityIndicator size="large" color={COLORS.loading_indicator} accessibilityLabel={typeof children === 'string' ? children : 'Carregando'} />

            {/* Texto exibido abaixo do spinner, informando o que está sendo carregado */}
            <NormalText size={LOADING_TEXT_SIZE} style={styles.text}>{children}</NormalText>
        </View>
    );
});