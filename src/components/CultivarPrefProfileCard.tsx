import { COLORS } from "@/constants/colors";
import { CultivarPreferenceProfile } from "@/model/CultivarPreferenceProfile";
import { IntervalUtil } from "@/utils/IntervalUtil";
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { memo } from "react";
import { StyleSheet, View } from "react-native";
import { InformationCard } from "./InformationCard";
import { PreferenceItem } from "./PreferenceItem";

// Props aceitas pelo componente CultivarPrefProfileCard.
// - name: nome/identificação do perfil de preferências (exibido no cabeçalho do card).
// - profile: dados do perfil, incluindo os cultivares associados e as preferências de cultivo.
interface CultivarPrefProfileCardProps {
    name: string,
    profile: CultivarPreferenceProfile;
}

// Tamanho dos ícones exibidos em cada item de preferência.
const ICON_SIZE = 30;

// Estilos do componente CultivarPrefProfileCard.
const styles = StyleSheet.create({
   // Cada "linha" de itens de preferência, organizada horizontalmente e centralizada.
    line: {
        flexDirection: 'row',
        justifyContent: 'center'
    }
});

// Componente CultivarPrefProfileCard: exibe um card com o perfil de preferências
// de cultivo de um grupo de cultivares (luminosidade, água, pH, temperatura e drenagem do solo).
// Envolvido em memo para evitar re-renderizações desnecessárias quando as props não mudam.
export const CultivarPrefProfileCard = memo(function CultivarPrefProfileCard({name, profile }: CultivarPrefProfileCardProps) {
     
    // Monta uma string com os nomes de todos os cultivares associados a este perfil,
    // separados por vírgula.
    const cultivarNames = profile.cultivars.map((c) => c.name).join(', ');

    return (
        <InformationCard name={name} cultivarNames={cultivarNames}>
            {/* Linha 1: preferências de luminosidade e água */}
            <View style={styles.line}>
                <PreferenceItem 
                        icon={<Ionicons name="sunny-outline" size={ICON_SIZE} color={COLORS.normal_text} accessibilityElementsHidden importantForAccessibility="no-hide-descendants" />} 
                        label='Luminosidade'
                        ontoLabel="Preferência de Luminosidade"
                        value={profile.preferences.luminosity}
                />
                <PreferenceItem 
                        icon={<MaterialCommunityIcons name="watering-can-outline" size={ICON_SIZE} color={COLORS.normal_text} accessibilityElementsHidden importantForAccessibility="no-hide-descendants" />} 
                        label='Água'
                        ontoLabel="Preferência de Água"
                        value={profile.preferences.water}
                />
            </View>

            {/* Linha 2: preferências de pH do solo e temperatura ideal (faixas formatadas via IntervalUtil) */}
            <View style={styles.line}>
                <PreferenceItem 
                        icon={<MaterialCommunityIcons name="ph" size={ICON_SIZE} color={COLORS.normal_text} accessibilityElementsHidden importantForAccessibility="no-hide-descendants" />} 
                        label='pH do solo'
                        ontoLabel="Preferência de pH do Solo"
                        clickableValue={false}
                        value={IntervalUtil.formatRange(profile.preferences.phMin, profile.preferences.phMax)}
                />
                <PreferenceItem 
                        icon={<MaterialCommunityIcons name="thermometer" size={ICON_SIZE} color={COLORS.normal_text} accessibilityElementsHidden importantForAccessibility="no-hide-descendants" />} 
                        label='Temperatura Ideal'
                        ontoLabel="Preferência de Temperatura"
                        clickableValue={false}
                        value={IntervalUtil.formatRange(profile.preferences.tempMin, profile.preferences.tempMax, 'ºC')}
                />
            </View>

            {/* Linha 3: preferência de drenagem do solo */}
            <View style={styles.line}>
                <PreferenceItem 
                        icon={<MaterialCommunityIcons name="water-percent" size={ICON_SIZE} color={COLORS.normal_text} accessibilityElementsHidden importantForAccessibility="no-hide-descendants" />} 
                        label='Drenagem do Solo'
                        ontoLabel="Preferência de Drenagem de Solo"
                        value={profile.preferences.soilDrenage}
                />
            </View>
        </InformationCard>
    );
});