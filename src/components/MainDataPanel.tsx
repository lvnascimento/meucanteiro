import { StrongText } from "@/components/StrongText";
import { COLORS } from "@/constants/colors";
import { DateUtil } from "@/utils/DateUtil";
import { StyleSheet, View } from "react-native";
import { useApplicationContext } from "./ApplicationContext";
import { NormalText } from "./NormalText";

// Espaçamento entre os itens do painel (usado como gap no container).
const SPACE_SIZE = 20;

// Altura fixa do painel.
const PAINEL_HEIGHT = 50;

// Tamanho da fonte dos textos exibidos no painel.
const TEXT_SIZE = 13;

// Estilos do componente MainDataPanel.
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
   },

   // Estilo não utilizado atualmente no JSX, mas definido para uso futuro
   // (aplicaria uma margem à direita do elemento).
   spaceText: {
    marginRight: SPACE_SIZE
   }
});

// Componente MainDataPanel: exibe um resumo com o mês atual e a localização
// (cidade/estado) do usuário, obtidos a partir do ApplicationContext.
export function MainDataPanel() {
    // Obtém o mês selecionado e a localização do usuário a partir do contexto da aplicação.
    const { month, location } = useApplicationContext();
    
    return(
        // View com role "summary" para indicar a leitores de tela que se trata
        // de um resumo de informações.
        <View style={styles.container} accessible accessibilityRole="summary">
            {/* Exibe o nome do mês atual, obtido via DateUtil a partir do número do mês */}
            <NormalText size={TEXT_SIZE}>
                Mês atual: <StrongText>{DateUtil.getMonthName(month)}</StrongText> 
            </NormalText>

            {/* Exibe a cidade e o estado da localização atual do usuário */}
            <NormalText size={TEXT_SIZE}>
                Você está em: <StrongText>{location.city}, {location.state}</StrongText>
            </NormalText>
        </View>
    );
}