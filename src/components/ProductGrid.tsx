import { LoadingIndicator } from "@/components/LoadingIndicator";
import { NormalText } from "@/components/NormalText";
import { COLORS } from "@/constants/colors";
import { Product } from "@/model/Product";
import { useRouter } from "expo-router";
import { ReactElement, ReactNode } from "react";
import { FlatList, StyleSheet, useWindowDimensions, View } from "react-native";
import { useApplicationContext } from "./ApplicationContext";
import { ProductCard } from "./ProductCard";

// Espaçamento base usado entre colunas/linhas e nas bordas horizontais da lista.
const SPACING = 20;

// Número de colunas exibidas na grade de produtos.
const NUM_COLUMNS = 2;

// Espaçamento horizontal total ocupado pelos "gaps" entre colunas e as bordas.
const TOTAL_SPACING = SPACING * (NUM_COLUMNS + 1);

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.screen_background
    },
    row: {
        justifyContent: 'space-between',
        paddingHorizontal: SPACING,
        marginBottom: SPACING,
    },
    empty: {
        padding: SPACING,
        alignItems: 'center'
    }
});

type ProductGridProps = {
    // Produtos a exibir (vindos de fora: recomendação do mês, resultado de busca etc.).
    products: Product[];

    // Quando true, mostra o indicador de carregamento no lugar da grade.
    isLoading?: boolean;

    // Mensagem do estado vazio. Cada tela informa a sua.
    emptyMessage?: string;

    // Cabeçalho opcional acima dos cards (título, contador de resultados etc.).
    // Passe um elemento (<View/>), não uma função de componente, para não remontar a cada render.
    header?: ReactElement | null;

    // Conteúdo opcional abaixo de cada card (ex.: aviso de época de plantio).
    renderItemFooter?: (product: Product) => ReactNode;

    // Ação ao tocar no card. Se omitida, abre a tela de detalhes do produto.
    onProductPress?: (product: Product) => void;
};

// Grade de produtos puramente de apresentação: não busca dados por conta própria.
export function ProductGrid({
    products,
    isLoading = false,
    emptyMessage = "Nenhum produto encontrado.",
    header,
    renderItemFooter,
    onProductPress,
}: ProductGridProps) {
    const { setSelectedProduct } = useApplicationContext();
    const router = useRouter();
    const { width: screenWidth } = useWindowDimensions();
    const cardWidth = (screenWidth - TOTAL_SPACING) / NUM_COLUMNS;

    // Comportamento padrão: guarda o produto selecionado e abre os detalhes.
    function defaultPress(product: Product) {
        setSelectedProduct(product);
        router.push('/productDetails');
    }

    if (isLoading) {
        return <LoadingIndicator>Carregando produtos...</LoadingIndicator>;
    }

    return (
        <FlatList
            style={styles.container}
            data={products}
            renderItem={({ item }) => (
                <View style={{ width: cardWidth }}>
                    <ProductCard
                        product={item}
                        width={cardWidth}
                        onPress={() => (onProductPress ?? defaultPress)(item)}
                    />
                    {renderItemFooter?.(item)}
                </View>
            )}
            keyExtractor={(item) => item.resource}
            numColumns={NUM_COLUMNS}
            columnWrapperStyle={styles.row}
            ListHeaderComponent={header}
            ListEmptyComponent={
                <View style={styles.empty}>
                    <NormalText size={16}>{emptyMessage}</NormalText>
                </View>
            }
            // Úteis na tela de busca: toque nos cards com teclado aberto e fechar ao rolar.
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="on-drag"
        />
    );
}
