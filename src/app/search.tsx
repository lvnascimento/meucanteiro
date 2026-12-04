import { useApplicationContext } from "@/components/ApplicationContext";
import { ProductGrid } from "@/components/ProductGrid";
import { Screen } from "@/components/Screen";
import { useProductsByName } from "@/hooks/useProductsByName";
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import { Pressable, StyleSheet, TextInput, View } from "react-native";

// ---------------------------------------------------------------------------
// Constantes
// ---------------------------------------------------------------------------

// Imagem decorativa do header, compartilhada pelas duas variações da tela
// (com e sem produto selecionado).
const HEADER_IMAGE = require('@/assets/images/leaf2.png');

function useDebounced<T>(value: T, delay = 300): T {
    const [debounced, setDebounced] = useState(value);
    useEffect(() => {
        const t = setTimeout(() => setDebounced(value), delay);
        return () => clearTimeout(t);
    }, [value, delay]);
    return debounced;
}

/**
 * Tela onde o usuário do aplicativo pode efetuar buscas por produtos a partir do 
 * nome regional e nomes alternativos.
 */
export default function SearchScreen() {
    const { month, location } = useApplicationContext();
    const [query, setQuery] = useState('');

    const debouncedQuery = useDebounced(query.trim());
    const { products, isLoading } = useProductsByName(debouncedQuery, location);

    return (
    <Screen headerVariant="default" title="Busca de Cultivos" headerImageSource={HEADER_IMAGE}>
        
        {/* Campo de busca */}
        <View style={styles.searchBox}>
            <Ionicons name="search" size={22} color="#666" />
            <TextInput
                style={styles.input}
                value={query}
                onChangeText={setQuery}
                placeholder="Buscar cultivo (ex.: tomate, alface)"
                placeholderTextColor="#888"
                autoFocus
                autoCorrect={false}
                autoCapitalize="none"
                returnKeyType="search"
                accessibilityLabel="Campo de busca de cultivos"
            />
            {query.length > 0 && (
                <Pressable
                    onPress={() => setQuery('')}
                    hitSlop={12}
                    accessibilityRole="button"
                    accessibilityLabel="Limpar busca"
                >
                    <Ionicons name="close-circle" size={22} color="#888" />
                </Pressable>
            )}
        </View>

        {/* Resultados: mesma grade da tela de recomendações */}
        <ProductGrid
            products={products}
            isLoading={isLoading && products.length === 0}
            emptyMessage={`Não encontramos "${query.trim()}". Confira a digitação ou tente outro nome.`}
        />
    </Screen>
  );
}

const styles = StyleSheet.create({
    searchBox: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        height: 48,
        marginHorizontal: 16,
        marginTop: 12,
        marginBottom: 12,
        paddingHorizontal: 14,
        borderRadius: 24,
        borderWidth: 1,
        borderColor: '#CCCCCC',
        backgroundColor: '#FFFFFF',
    },

    input: { 
        flex: 1, 
        fontSize: 16, 
        color: '#222', 
        paddingVertical: 0 
    },
});