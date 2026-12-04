import { COLORS } from '@/constants/colors';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';
import { NormalText } from './NormalText';

/**
 * Componente que monta uma caixa de pesquisa de produtos na tela principal do aplicativo.
 */
export function SearchBarButton() {
  return (
    <Pressable
      style={styles.container}
      onPress={() => router.push('/search')}
      accessibilityRole="search"
      accessibilityLabel="Buscar cultivo"
      accessibilityHint="Abre a tela de pesquisa de cultivos"
    >
      <Ionicons name="search" size={22} color={COLORS.main_data_painel} />
      <NormalText size={16}>Buscar cultivo (ex.: tomate, alface)</NormalText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    height: 48,
    marginHorizontal: 16,
    marginTop: 12,
    paddingHorizontal: 14,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#CCCCCC',
    backgroundColor: '#FFFFFF',
  },
});