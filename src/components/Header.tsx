import { TitleText } from '@/components/TitleText';
import { COLORS } from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { memo } from "react";
import { Image, ImageSourcePropType, StyleSheet, TouchableOpacity } from "react-native";

// Props aceitas pelo componente Header.
// - variant: define o "estilo" do header (afeta o tamanho do título); padrão 'default'.
// - imageSource: fonte da imagem decorativa exibida no canto do header.
// - children: texto que será exibido como título do header.
interface HeaderProps {
    variant?: 'home' | 'default',
    imageSource: ImageSourcePropType,
    children: string;
}

// Altura fixa do container do header.
const CONTAINER_HEIGHT = 80;

// Espaçamento superior aplicado ao título.
const TITLE_TOP_SPACING = 20;

// Distância do ícone de voltar em relação à borda esquerda do header.
const BACK_ICON_LEFT_DISTANCE = 10;

// Distância da imagem decorativa em relação à borda direita do header.
const IMAGE_RIGHT_BORDER_DISTANCE = 10;

// Distância da imagem decorativa em relação à borda inferior do header
// (valor negativo faz a imagem "vazar" para fora do container).
const IMAGE_BOTTOM_BORDER_DISTANCE = -10;

// Largura e altura da imagem decorativa.
const IMAGE_WIDTH = 60;
const IMAGE_HEIGHT = 60;

// Mapeia cada variante do Header para o tamanho de fonte do título correspondente.
const TITLE_SIZES: Record<NonNullable<HeaderProps['variant']>, number> = {
  home: 35,
  default: 25,
};

// Cores usadas no gradiente de fundo do header, da inicial para a final,
// definidas como tupla constante para satisfazer a tipagem do LinearGradient.
const HEADER_GRADIENT_COLORS = [COLORS.header_gradient_initial, COLORS.header_gradient_final] as const;

// Estilos do componente Header.
const styles = StyleSheet.create({
  // Container principal: centraliza o conteúdo, organiza em linha
  // e permite posicionamento absoluto da imagem decorativa (position: 'relative').
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    flexDirection: 'row',
    height: CONTAINER_HEIGHT
   },

   // Estilo do título, com um espaçamento superior para não colar no topo do container.
   title: {
    marginTop: TITLE_TOP_SPACING
   },

   // Estilo do ícone para volta, presente em todas as telas exceto a tela principal de
   // entrada. O ícone é posicionado de forma absoluta do lado esquerdo do cabeçalho.
   backIcon: {
    position: 'absolute',
    left: BACK_ICON_LEFT_DISTANCE
   },

   // Estilo da imagem decorativa, posicionada de forma absoluta
   // no canto inferior direito do header, podendo ultrapassar a borda.
   decorativeImage: {
    position: 'absolute',
    right: IMAGE_RIGHT_BORDER_DISTANCE,
    bottom: IMAGE_BOTTOM_BORDER_DISTANCE,
    width: IMAGE_WIDTH,
    height: IMAGE_HEIGHT
  },
});

// Componente Header: exibe um cabeçalho com fundo em gradiente,
// um título com tamanho variável (conforme a variant) e uma imagem decorativa.
// Envolvido em memo para evitar re-renderizações desnecessárias quando as props não mudam.
export const Header = memo(function Header({variant='default', imageSource, children}: HeaderProps) {
    const router = useRouter();

    return(
        <LinearGradient colors={HEADER_GRADIENT_COLORS} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.container}>
            {/* Ícone para voltar, com tamanho de fonte definido de acordo com a variant e só é exibido */}
            { variant !== 'home' && (
              <TouchableOpacity onPress={() => router.back()} hitSlop={10} style={styles.backIcon} accessibilityLabel="Voltar" accessibilityRole="button">
                <Ionicons name="arrow-back" size={TITLE_SIZES.default} color={COLORS.title_text} style={styles.title} />
              </TouchableOpacity>
            )} 

            {/* Título do header, com tamanho de fonte definido de acordo com a variant */}
            <TitleText size={TITLE_SIZES[variant]} style={styles.title}>{children}</TitleText>

            {/* Imagem puramente decorativa: escondida de leitores de tela via accessibility props */}
            <Image source={imageSource} style={styles.decorativeImage} accessibilityElementsHidden importantForAccessibility="no-hide-descendants"/>
        </LinearGradient>
    );
});