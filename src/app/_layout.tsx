import { ApplicationContextProvider } from '@/components/ApplicationContext';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';

// Impede que a Splash Screen seja escondida automaticamente assim que o app inicia,
// mantendo-a visível até que as fontes tenham sido carregadas (ver useEffect abaixo).
SplashScreen.preventAutoHideAsync();

// Componente raiz do layout da aplicação (usado pelo expo-router).
// Responsável por: carregar as fontes customizadas, controlar a Splash Screen,
// prover o contexto global da aplicação e definir a navegação em pilha (Stack) das telas.
export default function RootLayout() {
  // Carrega as fontes customizadas do app; `fontsLoaded` indica se já estão prontas para uso.
  const [fontsLoaded] = useFonts({
    'WinkySans-Regular': require('@/assets/fonts/winkysans_regular.ttf'),
    'WinkySans-Bold': require('@/assets/fonts/winkysans_bold.ttf'),
  });

  // Assim que as fontes terminarem de carregar, esconde a Splash Screen,
  // revelando a interface do app já com as fontes corretas.
  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  // Enquanto as fontes não estiverem carregadas, não renderiza nada
  // (a Splash Screen continua visível nesse meio tempo).
  if (!fontsLoaded) {
    return null;
  }

  return (
    // Disponibiliza o contexto global da aplicação (mês selecionado, localização, etc.)
    // para toda a árvore de telas.
    <ApplicationContextProvider>
        {/* Define a navegação em pilha do app, sem exibir o header padrão do expo-router,
            já que cada tela usa seu próprio componente Header/Screen customizado. */}
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="productDetails" />
          <Stack.Screen name="search" />
          <Stack.Screen name="cultivarDetails" />
        </Stack>
    </ApplicationContextProvider>
  );
}