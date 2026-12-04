import { useApplicationContext } from '@/components/ApplicationContext';
import { CultivarHarvestProfileCard } from '@/components/CultivarHarvestProfileCard';
import { CultivarManagementProfileCard } from '@/components/CultivarManagementProfileCard';
import { CultivarPlantingProfileCard } from '@/components/CultivarPlantingProfileCard';
import { CultivarPrefProfileCard } from '@/components/CultivarPrefProfileCard';
import { NormalText } from '@/components/NormalText';
import { Screen } from '@/components/Screen';
import { StrongText } from '@/components/StrongText';
import { Tab, TabsLayout } from '@/components/TabsLayout';
import { useProductProfile } from '@/hooks/useProductProfile';
import { ReactElement, useMemo } from 'react';
import { FlatList, Image, StyleSheet, View } from 'react-native';

// ---------------------------------------------------------------------------
// Constantes
// ---------------------------------------------------------------------------

// Imagem decorativa do header, compartilhada pelas duas variações da tela
// (com e sem produto selecionado).
const HEADER_IMAGE = require('@/assets/images/leaf2.png');

// Tamanho da fonte das mensagens de lista vazia.
const EMPTY_TEXT_SIZE = 16;

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

// Tipo que acrescenta o campo "id" a um perfil.
type WithId<T> = T & { id: string };

// Adiciona a cada item um "id" em forma de letra (A, B, C...), usado tanto como
// nome exibido no card ("PERFIL A") quanto como chave única na lista.
// Fica fora do componente para não ser recriado a cada renderização.
// Observação: só funciona até 26 itens (A-Z); acima disso geraria caracteres
// fora do alfabeto.
function addIds<T extends object>(items: T[]): WithId<T>[] {
  return items.map((item, index) => ({
    ...item,
    id: String.fromCharCode(65 + index),
  }));
}

// ---------------------------------------------------------------------------
// Componente auxiliar: lista de perfis de uma aba
// ---------------------------------------------------------------------------

// Props do ProfileList.
// - data: perfis (já com "id") a serem exibidos.
// - renderCard: função que transforma um perfil no card correspondente à aba.
// - emptyMessage: texto exibido quando não há perfis para o produto selecionado.
interface ProfileListProps<T extends { id: string }> {
  data: T[];
  renderCard: (item: T) => ReactElement;
  emptyMessage: string;
}

// Lista genérica usada pelas quatro abas (preferências, plantio, manejo e colheita).
// Centraliza a configuração do FlatList que antes era repetida quatro vezes.
function ProfileList<T extends { id: string }>({ data, renderCard, emptyMessage }: ProfileListProps<T>) {
  return (
    <FlatList
      data={data}
      // O "id" (A, B, C...) gerado por addIds é único dentro de cada lista.
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.listContent}
      renderItem={({ item }) => renderCard(item)}
      ListEmptyComponent={<NormalText size={EMPTY_TEXT_SIZE}>{emptyMessage}</NormalText>}
    />
  );
}

// ---------------------------------------------------------------------------
// Tela
// ---------------------------------------------------------------------------

// Tela de detalhes do produto: mostra foto, nomes alternativos e, em abas, os
// perfis de preferências, plantio, manejo e colheita dos cultivares do produto.
export default function ProductDetailsScreen() {
  const { month, location, selectedProduct } = useApplicationContext();

  // Busca os perfis de cultivares correspondentes ao produto/mês/localização.
  // (O estado "isLoading" também é retornado pelo hook, mas ainda não é usado aqui.)
  const { profiles } = useProductProfile(selectedProduct, month, location);

  // --- Perfis com "id" ---------------------------------------------------
  // Memoizados pelos dados de origem para não gerar arrays novos a cada render.
  // IMPORTANTE: todos os hooks ficam ANTES do early return abaixo, para manter
  // a mesma ordem de hooks em todas as renderizações.
  const prefProfilesWithID = useMemo(() => addIds(profiles.preferencesProfile), [profiles.preferencesProfile]);
  const plantingProfilesWithID = useMemo(() => addIds(profiles.plantingProfile), [profiles.plantingProfile]);
  const managementProfilesWithID = useMemo(() => addIds(profiles.managementProfile), [profiles.managementProfile]);
  const harvestProfilesWithID = useMemo(() => addIds(profiles.harvestProfile), [profiles.harvestProfile]);

  // --- Abas ----------------------------------------------------------------
  // Cada aba usa o mesmo ProfileList, mudando apenas os dados, o card e a mensagem
  // de lista vazia. O TabsLayout só renderiza o conteúdo da aba ativa.
  const tabs = useMemo<Tab[]>(() => [
    {
      key: 'prefs',
      label: 'Preferências',
      icon: 'seed',
      content: (
        <ProfileList
          data={prefProfilesWithID}
          renderCard={(item) => <CultivarPrefProfileCard name={item.id} profile={item} />}
          emptyMessage="Nenhum perfil de preferências encontrado para este produto."
        />
      ),
    },
    {
      key: 'seedling',
      label: 'Plantio',
      icon: 'sprout',
      content: (
        <ProfileList
          data={plantingProfilesWithID}
          renderCard={(item) => <CultivarPlantingProfileCard name={item.id} profile={item} />}
          emptyMessage="Nenhum perfil de plantio encontrado para este produto."
        />
      ),
    },
    {
      key: 'management',
      label: 'Manejo',
      icon: 'watering-can',
      content: (
        <ProfileList
          data={managementProfilesWithID}
          renderCard={(item) => <CultivarManagementProfileCard name={item.id} profile={item} />}
          emptyMessage="Nenhum perfil de manejo encontrado para este produto."
        />
      ),
    },
    {
      key: 'harvest',
      label: 'Colheita',
      icon: 'basket',
      content: (
        <ProfileList
          data={harvestProfilesWithID}
          renderCard={(item) => <CultivarHarvestProfileCard name={item.id} profile={item} />}
          emptyMessage="Nenhum perfil de colheita encontrado para este produto."
        />
      ),
    },
  ], [prefProfilesWithID, plantingProfilesWithID, managementProfilesWithID, harvestProfilesWithID]);

  // --- Proteção: rota acessada diretamente, sem produto selecionado -------
  // Fica depois de todos os hooks (regra dos hooks).
  if (!selectedProduct) {
    return (
      <Screen title="Detalhes do Produto" headerImageSource={HEADER_IMAGE}>
        <View style={styles.container}>
          <NormalText size={EMPTY_TEXT_SIZE}>Nenhum produto selecionado.</NormalText>
        </View>
      </Screen>
    );
  }

  // Nomes alternativos separados por vírgula; "-" quando não há nenhum
  // (cobre null, undefined e lista vazia).
  const altLabelsText = selectedProduct.altLabels?.length
    ? selectedProduct.altLabels.join(', ')
    : '-';

  return (
    <Screen headerVariant="default" title={selectedProduct.name} headerImageSource={HEADER_IMAGE}>
      <View style={styles.container}>
        {/* Dados do produto: foto à esquerda e nomes alternativos à direita */}
        <View style={styles.productData}>
          <Image source={{ uri: selectedProduct.photo }} style={styles.image} />

          <View style={styles.content}>
            <NormalText size={20}>NOMES ALTERNATIVOS</NormalText>
            <NormalText size={20}>
              <StrongText>{altLabelsText}</StrongText>
            </NormalText>
          </View>
        </View>

        {/* Abas com os perfis de cultivares */}
        <TabsLayout tabs={tabs} />
      </View>
    </Screen>
  );
}

// ---------------------------------------------------------------------------
// Estilos
// ---------------------------------------------------------------------------

const styles = StyleSheet.create({
  // Container principal: ocupa todo o espaço disponível abaixo do header.
  container: {
    flex: 1,
  },

  // Linha com foto e nomes alternativos do produto.
  productData: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: 120,
    padding: 12,
  },

  // Foto do produto.
  image: {
    width: 100,
    height: 100,
    borderRadius: 12,
  },

  // Bloco de texto ao lado da foto.
  content: {
    marginLeft: 12, // espaço entre imagem e texto
    flex: 1,        // ocupa o espaço restante (permite o texto quebrar linha)
  },

  // Conteúdo das listas de perfis. Os cards têm largura própria (calculada no
  // InformationCard), então 'center' os mantém centralizados na tela.
  listContent: {
    alignItems: 'center',
    paddingBottom: 20, // respiro abaixo do último card
  },
});
