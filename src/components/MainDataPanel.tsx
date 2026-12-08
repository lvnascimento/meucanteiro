import { StrongText } from "@/components/StrongText";
import { COLORS } from "@/constants/colors";
import { DateUtil } from "@/utils/DateUtil";
import { UserLocation } from "@/utils/UserLocation";
import { useState } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { useApplicationContext } from "./ApplicationContext";
import LocationSelectModal from "./LocationSelectModal";
import MonthSelectModal from "./MonthSelectModal";
import { NormalText } from "./NormalText";

// ---------------------------------------------------------------------------
// Constantes
// ---------------------------------------------------------------------------

// Espaçamento entre os itens do painel (usado como gap no container).
const SPACE_SIZE = 20;

// Altura fixa do painel.
const PAINEL_HEIGHT = 50;

// Tamanho da fonte dos textos exibidos no painel.
const TEXT_SIZE = 13;

// ---------------------------------------------------------------------------
// Estilos
// ---------------------------------------------------------------------------

const styles = StyleSheet.create({
  // Container principal: organiza os itens em linha, centralizados,
  // com altura fixa, cor de fundo específica e espaçamento entre os itens.
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: PAINEL_HEIGHT,
    backgroundColor: COLORS.main_data_painel,
    gap: SPACE_SIZE
  }
});

// ---------------------------------------------------------------------------
// Componente
// ---------------------------------------------------------------------------

// Componente MainDataPanel: exibe um resumo com o mês atual e a localização
// (cidade/estado) do usuário, obtidos a partir do ApplicationContext.
// Tocar no mês ou na localização abre o modal correspondente para alterá-los.
export function MainDataPanel() {
  // Obtém o mês selecionado e a localização do usuário a partir do contexto da aplicação.
  const { month, location, setMonth, setLocation } = useApplicationContext();

  // Controla a exibição de cada modal de seleção.
  const [showMonModal, setShowMonModal] = useState<boolean>(false);
  const [showLocModal, setShowLocModal] = useState<boolean>(false);

  const monthName = DateUtil.getMonthName(month);

  return (
    // Os modais ficam fora do container do painel, como irmãos dele, para não
    // participarem do layout em linha (e do gap) dos itens exibidos.
    <>
      {/* View com role "summary" para indicar a leitores de tela que se trata de um
          resumo de informações. Não usa "accessible", pois isso agruparia os filhos
          e impediria que os botões fossem focados individualmente. */}
      <View style={styles.container} accessibilityRole="summary">
        {/* Mês atual; ao tocar, abre o modal de seleção de mês */}
        <TouchableOpacity
          onPress={() => setShowMonModal(true)}
          accessibilityRole="button"
          accessibilityLabel={`Mês atual: ${monthName}`}
          accessibilityHint="Toque para alterar o mês"
        >
          <NormalText size={TEXT_SIZE}>
            Mês atual: <StrongText>{monthName}</StrongText>
          </NormalText>
        </TouchableOpacity>

        {/* Cidade e estado da localização atual; ao tocar, abre o modal de localização */}
        <TouchableOpacity
          onPress={() => setShowLocModal(true)}
          accessibilityRole="button"
          accessibilityLabel={`Você está em: ${location.city}, ${location.state}`}
          accessibilityHint="Toque para alterar a localização"
        >
          <NormalText size={TEXT_SIZE}>
            Você está em: <StrongText>{location.city}, {location.state}</StrongText>
          </NormalText>
        </TouchableOpacity>
      </View>

      {/* Modal do mês: janela para o usuário escolher o mês desejado. */}
      <MonthSelectModal
        initialMonth={month}
        visible={showMonModal}
        onClose={() => setShowMonModal(false)}
        onConfirm={(selectedMonth) => {
          setMonth(selectedMonth);
          setShowMonModal(false);
        }}
      />

      {/* Modal de localização: janela para o usuário escolher estado e cidade. */}
      <LocationSelectModal
        initialLocation={location}
        visible={showLocModal}
        onClose={() => setShowLocModal(false)}
        onConfirm={(loc: UserLocation) => {
          setLocation(loc);
          setShowLocModal(false);
        }}
      />
    </>
  );
}