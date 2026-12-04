import { COLORS } from '@/constants/colors';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { ReactNode, useRef, useState } from 'react';
import { Animated, LayoutChangeEvent, Pressable, StyleSheet, View } from 'react-native';
import { NormalText } from './NormalText';

// Tamanho dos ícones exibidos em cada aba.
const TAB_ICON_SIZE = 14;

// Tamanho da fonte dos rótulos de cada aba.
const TAB_TEXT_SIZE = 14;

// Tipo auxiliar que restringe os nomes de ícone aos válidos do MaterialCommunityIcons.
type MaterialIconName = keyof typeof MaterialCommunityIcons.glyphMap;

// Representa uma aba (tab) individual: chave única, rótulo, ícone e o conteúdo
// exibido quando a aba está ativa.
export interface Tab {
  key: string;
  label: string;
  icon: MaterialIconName;
  content: ReactNode;
}

// Props aceitas pelo componente TabsLayout.
// - tabs: lista de abas a serem exibidas.
interface TabsLayoutProps {
    tabs: Tab[]
}

// Guarda a posição horizontal (x) e a largura de uma aba, medidas após a renderização,
// usadas para posicionar o indicador animado embaixo da aba ativa.
interface TabLayout {
  x: number;
  width: number;
}

// Estilos do componente TabsLayout.
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  // Linha que contém todas as abas, com uma borda inferior servindo de "trilho"
  // para o indicador animado (posicionado de forma absoluta).
  tabsRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.tab_border,
    position: 'relative',
  },
  // Cada aba individual: ocupa espaço igual (flex: 1), com ícone e texto lado a lado, centralizados.
  tab: {
    flex: 1,
    flexDirection: 'row',
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center'
  },
  // Estilo do texto da aba quando inativa.
  tabText: {
    color: COLORS.tab_inactive,
    paddingLeft: 5
  },
  // Estilo aplicado (além do tabText) ao texto da aba ativa, destacando-a.
  tabTextActive: {
    color: COLORS.normal_text,
    fontWeight: '600',
  },
  // Indicador animado (barrinha) que se move e redimensiona para ficar embaixo da aba ativa.
  indicator: {
    position: 'absolute',
    bottom: 0,
    height: 2,
    backgroundColor: COLORS.normal_text,
  },
  // Usado para "esconder" (sem desmontar) o conteúdo das abas que não estão ativas.
  hidden: {
      display: 'none',
  },
  tabContentContainer: {
    flex: 1, // permite que o ScrollView calcule corretamente a altura disponível
  }
});

// Componente TabsLayout: exibe um conjunto de abas navegáveis, com um indicador animado
// que se move suavemente até a aba selecionada. 
export function TabsLayout({tabs}: TabsLayoutProps) {
  // Chave da aba atualmente ativa; inicia com a primeira aba da lista (se houver).
  const [activeTab, setActiveTab] = useState<string | null>(tabs[0]?.key ?? null);

  // Armazena a posição (x) e largura de cada aba, medidas via onLayout,
  // necessárias para posicionar/redimensionar o indicador animado.
  const [tabLayouts, setTabLayouts] = useState<Record<string, TabLayout>>({});

  // Valores animados que controlam a posição horizontal (left) e a largura do indicador.
  const indicatorX = useRef(new Animated.Value(0)).current;
  const indicatorWidth = useRef(new Animated.Value(0)).current;

  // Caso não existam abas, não há o que renderizar.
  if (tabs.length === 0) {
    return null;
  }

  // Chamado quando uma aba é renderizada/redimensionada, capturando sua posição e largura reais.
  // Se a aba medida for a aba ativa, atualiza o indicador imediatamente (sem animação),
  // garantindo que ele já apareça na posição correta.
  const handleTabLayout = (key: string, event: LayoutChangeEvent) => {
    const { x, width } = event.nativeEvent.layout;
    setTabLayouts((prev) => ({ ...prev, [key]: { x, width } }));

    if (key === activeTab) {
      indicatorX.setValue(x);
      indicatorWidth.setValue(width);
    }
  };

  // Configuração da animação do indicador (efeito de "mola").
  const SPRING_CONFIG = {
    // useNativeDriver precisa ser false: estamos animando "left" e "width" (propriedades
    // de layout), que não são suportadas pelo native driver do Animated.
    useNativeDriver: false,
    friction: 8,
    tension: 60,
  } as const;

  // Chamado ao pressionar uma aba: atualiza a aba ativa e anima o indicador
  // (posição e largura, em paralelo) até a posição/tamanho da aba pressionada.
  const handleTabPress = (key: string) => {
    setActiveTab(key);
    const layout = tabLayouts[key];
    if (layout) {
      Animated.parallel([
        Animated.spring(indicatorX, { toValue: layout.x, ...SPRING_CONFIG }),
        Animated.spring(indicatorWidth, { toValue: layout.width, ...SPRING_CONFIG }),
      ]).start();
    }
  };

  return (
    <View style={styles.container}>
      {/* Linha de abas (cabeçalho de navegação) */}
      <View style={styles.tabsRow}>
        {tabs.map((tab) => (
          <Pressable
            key={tab.key}
            style={styles.tab}
            onLayout={(e) => handleTabLayout(tab.key, e)}
            onPress={() => handleTabPress(tab.key)}
            accessibilityRole="tab"
            accessibilityState={{ selected: activeTab === tab.key }}
            accessibilityLabel={tab.label}
          >
            {/* Ícone da aba: cor muda conforme a aba estar ativa ou não */}
            <MaterialCommunityIcons name={tab.icon} size={TAB_ICON_SIZE} color={activeTab === tab.key ? COLORS.normal_text : COLORS.tab_inactive} />
            <NormalText
              size={TAB_TEXT_SIZE}
              style={[
                styles.tabText,
                activeTab === tab.key && styles.tabTextActive,
              ]}
            >
              {tab.label}
            </NormalText>
          </Pressable>
        ))}

        {/* Indicador animado, posicionado de forma absoluta sobre a linha de abas,
            cuja posição (left) e largura (width) são controladas pelos valores animados */}
        <Animated.View
          style={[
            styles.indicator,
            {
              left: indicatorX,
              width: indicatorWidth,
            },
          ]}
        />
      </View>

      {/* Conteúdo de todas as abas: apenas a aba ativa fica visível (as demais recebem style={styles.hidden}) */}
      {tabs.map((tab) => {
        const isActive = tab.key === activeTab;
        return (
          <View key={tab.key} style={isActive ? styles.tabContentContainer : styles.hidden}>
            {isActive ? tab.content : null}
          </View>
        );
      })}
    </View>
  );
};