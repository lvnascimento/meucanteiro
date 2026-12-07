import { Cultivar } from '@/model/Cultivar';
import { Product } from '@/model/Product';
import { DateUtil } from '@/utils/DateUtil';
import { ILocationListener } from "@/utils/ILocationListener";
import { LocationUtil } from "@/utils/LocationUtil";
import { UserLocation } from '@/utils/UserLocation';
import { ReactNode, createContext, useContext, useEffect, useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { LoadingIndicator } from './LoadingIndicator';

// Define o formato dos dados que o contexto vai disponibilizar para os componentes filhos:
// o mês selecionado, a localização do usuário, o produto atualmente selecionado e as funções 
// para atualizar cada um deles.
interface AppContextType {
    month: number;
    setMonth: React.Dispatch<React.SetStateAction<number>>;
    location: UserLocation;
    setLocation: React.Dispatch<React.SetStateAction<UserLocation>>;
    selectedProduct: Product | null;
    setSelectedProduct: React.Dispatch<React.SetStateAction<Product | null>>;
    selectedCultivar: Cultivar | null;
    setSelectedCultivar: React.Dispatch<React.SetStateAction<Cultivar | null>>;
}

// Cria o Contexto do React, inicialmente sem valor (undefined),
// pois ele só terá valor quando estiver dentro do Provider abaixo.
const ApplicationContext = createContext<AppContextType | undefined>(undefined);

// Tipagem das props do Provider: ele apenas recebe os componentes filhos (children)
// que terão acesso ao contexto.
interface AppContextProps {
    children: ReactNode;
}

// Componente Provider que envolve a aplicação (ou parte dela)
// e disponibiliza os dados do contexto para todos os componentes filhos.
export const ApplicationContextProvider = ({ children }: AppContextProps) => {
  // Estado do mês atual, inicializado com o mês corrente obtido via DateUtil.
  const [month, setMonth] = useState(DateUtil.getCurrentMonthNumber()); 

  // Estado da localização do usuário, com valor inicial "vazio" (placeholder '-').
  const [location, setLocation] = useState<UserLocation>({city: '-', state: '-'}); // Valor inicial

  // Produto atualmente selecionado na tela principal do aplicativo.
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Cultivar atualmente selecionado na tela de detalhes de um produto.
  const [selectedCultivar, setSelectedCultivar] = useState<Cultivar | null>(null);

  // Estado que controla se a aplicação ainda está carregando a localização,
  // usado para exibir o indicador de carregamento (LoadingIndicator).
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Objeto listener que implementa a interface ILocationListener,
  // definindo o que acontece quando a localização é obtida com sucesso
  // ou quando a permissão de localização é negada pelo usuário.
  const listener : ILocationListener = {
      // Chamado quando a localização é obtida com sucesso:
      // atualiza o estado da localização e encerra o carregamento.
      onLocationAvailable(location: UserLocation): void {
          setLocation(location);
          setIsLoading(false);
      },

      // Chamado quando o usuário nega a permissão de acesso à localização:
      // reseta a localização para o valor padrão e encerra o carregamento.
      onLocationPermissionDenied(): void {
          setLocation({city: '-', state: '-'});
          setIsLoading(false);
      },

      // Chamado quando um erro ocorrer ao tentar obter a localização do usuário. 
      // Reseta a localização para o valor padrão e encerra o carregamento.
      onLocationError(error) {
          Alert.alert("Erro", error.message);
          setLocation({city: '-', state: '-'});
          setIsLoading(false);
      },
  };

  // Efeito colateral executado apenas uma vez (array de dependências vazio),
  // logo após a montagem do componente, para solicitar a localização do usuário.
  useEffect(() => {
      LocationUtil.getLocationInfo(listener);
  }, []);
  
  // Enquanto a localização ainda está sendo obtida, exibe um indicador de carregamento
  // no lugar do conteúdo da aplicação (children).
  if (isLoading) {
    return (
      <LoadingIndicator>Obtendo sua localização...</LoadingIndicator>
    );
  }

  // Após o carregamento, renderiza o Provider disponibilizando os valores do contexto
  // (mês, localização, produto selecionado e seus respectivos setters) para todos os componentes filhos.
  return (
    <ApplicationContext.Provider value={{ month, setMonth, location, setLocation, selectedProduct, setSelectedProduct, selectedCultivar, setSelectedCultivar }}>
      {children}
      {isLoading && (
        <View style={StyleSheet.absoluteFill}>
          <LoadingIndicator>Obtendo sua localização...</LoadingIndicator>
        </View>
      )}
    </ApplicationContext.Provider>
  );
};

// Hook customizado que facilita o consumo do ApplicationContext pelos componentes.
// Ele encapsula a chamada ao useContext e garante que o contexto exista.
export const useApplicationContext = ():AppContextType => {
  const context = useContext(ApplicationContext);

  // Se o hook for usado fora de um ApplicationContextProvider, o contexto será undefined,
  // então lançamos um erro para alertar o desenvolvedor sobre o uso incorreto.
  if (!context) {
    throw new Error('useApplicationContext deve ser usado dentro de um ApplicationContextProvider');
  }
  return context;
};