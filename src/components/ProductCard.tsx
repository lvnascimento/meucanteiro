import { Product } from '@/model/Product';
import { memo } from 'react';
import { ImageBackground, Pressable, StyleSheet, View } from 'react-native';
import { TitleText } from './TitleText';

// Props aceitas pelo componente ProductCard.
// - product: dados do produto a ser exibido (nome, foto, etc.).
// - width: largura do card, definida externamente (permite reaproveitar o componente em layouts diferentes).
// - onPress: callback opcional acionado ao pressionar o card.
interface ProductCardProps {
  product: Product;
  width: number;
  onPress?: () => void;
}

// Altura fixa do card.
const CARD_HEIGHT = 150;

// Raio de borda usado tanto no container quanto na imagem, para manter o arredondamento consistente.
const CARD_BORDER_RADIUS = 16;

// Tamanho da fonte do título (nome do produto).
const TITLE_SIZE = 25;

// Estilos do componente ProductCard.
const styles = StyleSheet.create({
  // Container do card: define altura, cantos arredondados, corte de conteúdo excedente
  // e uma sombra (elevation para Android, shadow* para iOS).
  cardContainer: {
    height: CARD_HEIGHT,
    borderRadius: CARD_BORDER_RADIUS,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41
  },
  // Imagem de fundo ocupa todo o card e alinha seu conteúdo (overlay) na parte inferior.
  backgroundImage: {
    width: '100%',
    height: '100%',
    justifyContent: 'flex-end',
  },
  // Aplica o mesmo arredondamento do container diretamente na imagem de fundo.
  imageRounded: {
    borderRadius: CARD_BORDER_RADIUS,
  },
  // Camada sobreposta à imagem, onde o título do produto é exibido, centralizado horizontalmente.
  overlay: {
    width: '100%',
    padding: 16,
    justifyContent: 'center',
    alignItems: 'center'
  },
});

// Componente ProductCard: exibe um card clicável com a foto do produto como fundo
// e o nome do produto sobreposto à imagem.
// Envolvido em memo para evitar re-renderizações desnecessárias quando as props não mudam.
export const ProductCard = memo(function ProductCard({ product, width, onPress }: ProductCardProps) {
  return (
    // Pressable torna o card inteiro clicável; width é aplicada dinamicamente via prop.
    <Pressable
      onPress={onPress}
      style={[styles.cardContainer, { width }]}
      accessibilityRole="button"
      accessibilityLabel={`Produto: ${product.name}`}
    >
      {/* Imagem de fundo do produto, com cantos arredondados */}
      <ImageBackground
        source={{ uri: product.photo }}
        resizeMode="cover"
        style={styles.backgroundImage}
        imageStyle={styles.imageRounded}
      >
        {/* Overlay com o nome do produto, posicionado sobre a parte inferior da imagem */}
        <View style={styles.overlay}>
          <TitleText size={TITLE_SIZE}>{product.name}</TitleText>
        </View>
      </ImageBackground>
    </Pressable>
  );
});