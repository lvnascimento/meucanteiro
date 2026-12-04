import { MainDataPanel } from '@/components/MainDataPanel';
import { NormalText } from '@/components/NormalText';
import { ProductList } from '@/components/ProductList';
import { Screen } from '@/components/Screen';
import { SearchBarButton } from '@/components/SearchBarButton';
import { StrongText } from '@/components/StrongText';
import { StyleSheet, View } from "react-native";

export default function Index() {

   return (
    <Screen headerVariant={'home'} title="Meu Canteiro" headerImageSource={require('@/assets/images/leaf1.png') }>
      <MainDataPanel/>
      <SearchBarButton />
      <View style={styles.container}>
        <NormalText size={20}><StrongText>Olá!</StrongText> Veja o que você pode plantar agora:</NormalText>
      </View>
      <ProductList/> 
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: 50
   }
});
