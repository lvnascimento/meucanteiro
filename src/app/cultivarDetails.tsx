import { useApplicationContext } from '@/components/ApplicationContext';
import { CultivarHarvestProfileCard } from '@/components/CultivarHarvestProfileCard';
import { CultivarManagementProfileCard } from '@/components/CultivarManagementProfileCard';
import { CultivarPlantingProfileCard } from '@/components/CultivarPlantingProfileCard';
import { CultivarPrefProfileCard } from '@/components/CultivarPrefProfileCard';
import { NormalText } from '@/components/NormalText';
import { Screen } from '@/components/Screen';
import { StrongText } from '@/components/StrongText';
import { useCultivarInfo } from '@/hooks/useCultivarInfo';
import { CultivarPlantingProfile } from '@/model/CultivarPlantingProfile';
import { CultivarPreferenceProfile } from '@/model/CultivarPreferenceProfile';
import { HarvestProfile } from '@/model/HarvestProfile';
import { ManagementProfile } from '@/model/ManagementProfile';
import { Image, ScrollView, StyleSheet, View } from 'react-native';

// ---------------------------------------------------------------------------
// Constantes
// ---------------------------------------------------------------------------

// Imagem decorativa do header, compartilhada pelas duas variações da tela
// (com e sem produto selecionado).
const HEADER_IMAGE = require('@/assets/images/leaf2.png');

// Tamanho da fonte das mensagens de lista vazia.
const EMPTY_TEXT_SIZE = 16;

// ---------------------------------------------------------------------------
// Tela
// ---------------------------------------------------------------------------

// Tela de detalhes do cultivar: mostra nome, preferências, informações de 
// plantio, manejo e colheita.
export default function CultivarDetailsScreen() {
  const { month, location, selectedProduct, selectedCultivar } = useApplicationContext();

  // Busca informações mais detalhadas sobre o cultivar)
  const { cultivarInfo } = useCultivarInfo(selectedCultivar, location);

  // --- Proteção: rota acessada diretamente, sem cultivar selecionado -------
  // Fica depois de todos os hooks (regra dos hooks).
  if (!selectedCultivar) {
    return (
      <Screen title="Detalhes do Cultivar" headerImageSource={HEADER_IMAGE}>
        <View style={styles.container}>
          <NormalText size={EMPTY_TEXT_SIZE}>Nenhum cultivar selecionado.</NormalText>
        </View>
      </Screen>
    );
  }

  return (
    <Screen headerVariant="default" title={selectedCultivar.name} headerImageSource={HEADER_IMAGE}>
      <View style={styles.container}>
        {/* Dados do cultivar e do produto associado: foto à esquerda e nomes alternativos à direita */}
        <View style={styles.productData}>
          <Image source={{ uri: selectedProduct?.photo }} style={styles.image} />

          <View style={styles.content}>
            <NormalText size={20}>CULTIVAR DE:</NormalText>
            <NormalText size={20}>
              <StrongText>{selectedProduct?.name}</StrongText>
            </NormalText>
          </View>
        </View>

        {/* Dados do cultivar */}
        <ScrollView contentContainerStyle={styles.cultivarData}>
          <CultivarPrefProfileCard name="PREFERÊNCIAS" profile={new CultivarPreferenceProfile(cultivarInfo.preferences, [])} />
          <CultivarPlantingProfileCard name="INFORMAÇÕES DE PLANTIO" profile={new CultivarPlantingProfile(cultivarInfo.plantingInfo, [])} />
          {cultivarInfo.management.length > 0 && <CultivarManagementProfileCard name="INFORMAÇÕES DE MANEJO" profile={new ManagementProfile(cultivarInfo.management, [])} />}
          {cultivarInfo.harvest.length > 0 && <CultivarHarvestProfileCard name="INFORMAÇÕES DE COLHEITA" profile={new HarvestProfile(cultivarInfo.harvest, [])} /> }
        </ScrollView>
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

  cultivarData: {
    alignItems: 'center',
    paddingBottom: 20,
  },
});
