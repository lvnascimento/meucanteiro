import { ReactNode } from "react";
import { ImageSourcePropType, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Header } from "@/components/Header";
import { COLORS } from "@/constants/colors";

// Props aceitas pelo componente Screen.
// - headerVariant: variante visual do Header (afeta o tamanho do título); padrão 'default'.
// - title: texto exibido como título no Header.
// - headerImageSource: fonte da imagem decorativa exibida no Header.
// - children: conteúdo da tela, renderizado abaixo do Header.
interface ScreenProps {
    headerVariant?: 'home' | 'default';
    title: string;
    headerImageSource: ImageSourcePropType;
    children: ReactNode;
}

// Estilos do componente Screen.
const styles = StyleSheet.create({
  // Container principal: ocupa toda a tela e aplica a cor de fundo padrão.
  container: {
    flex: 1,
    backgroundColor: COLORS.screen_background
  }
});

// Componente Screen: estrutura base reutilizável para as telas do app,
// combinando uma SafeAreaView, o Header (com título e imagem) e o conteúdo específico da tela.
export function Screen({ headerVariant = 'default', title, headerImageSource, children }: ScreenProps) {
  return (
    // SafeAreaView aplica apenas a área segura inferior ('bottom'), já que o Header
    // provavelmente já lida com a área segura superior.
    <SafeAreaView style={styles.container} edges={['bottom']}>
      {/* Header da tela, com variante, imagem e título configuráveis */}
      <Header variant={headerVariant} imageSource={headerImageSource}>{title}</Header>

      {/* Conteúdo específico de cada tela que usa este componente */}
      {children}
    </SafeAreaView>
  );
}