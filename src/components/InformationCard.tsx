import { COLORS } from "@/constants/colors";
import { Cultivar } from "@/model/Cultivar";
import { useRouter } from "expo-router";
import { ReactNode } from "react";
import { StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { useApplicationContext } from "./ApplicationContext";
import { ClickableTermText } from "./ClickableTermText";
import { NormalText } from "./NormalText";

// Props aceitas pelo componente InformationCard.
// - name: nome/identificação do perfil (exibido no cabeçalho do card).
// - cultivars: lista de cultivares.
// - children: conteúdo do card.
interface InformationCardProps {
    name: string,
    cultivars: Cultivar[];
    children: ReactNode;
}

// Margem horizontal total considerada no cálculo da largura do card.
const CARD_HORIZONTAL_MARGIN = 50;

// Tamanho da fonte dos textos de cada item de preferência (label/valor).
const ITEM_TEXT_SIZE = 15;

// Tamanho da fonte do rótulo "PERFIL {name}" no cabeçalho do card.
const LABEL_TEXT_SIZE = 18;


// Estilos do componente InformationCard.
const styles = StyleSheet.create({
    // Container principal do card: borda arredondada, com contorno e espaçamento interno.
    cardContainer: {
        borderRadius: 10,  
        borderColor: COLORS.profile_card_border,
        borderStyle: 'solid',
        borderWidth: 1,
        padding: 10,
        marginTop: 20
    },
    // "Balão" de fundo colorido que envolve o rótulo "PERFIL {name}".
    labelContainer: {
        backgroundColor: COLORS.profile_label_background,
        borderRadius: 5,
        padding: 5,
        marginRight: 10,
        alignSelf: 'flex-start'
    },
    // Cor do texto do rótulo, para contrastar com o fundo colorido do labelContainer.
    label: {
        color: 'white',
    },
    // Cabeçalho do card: organiza o rótulo e o texto de cultivares em linha,
    // com uma borda inferior separando do restante do conteúdo.
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderStyle: 'solid',
        borderColor: COLORS.profile_card_border,
        paddingBottom: 5
    },

    cultivarsContainer: {
        flex: 1,        // ocupa só o espaço restante da linha
        flexShrink: 1,  // permite encolher e o texto quebrar linha
    },

    cultivarItem: {
        fontWeight: 'bold',
        fontSize: ITEM_TEXT_SIZE,
        textDecorationLine: 'underline',
    },
});

export function InformationCard({name, cultivars, children }: InformationCardProps) {
    // Obtém a largura da tela para calcular dinamicamente a largura do card.
    const { width: screenWidth } = useWindowDimensions();
    
    // Calcula a largura do card descontando a margem horizontal definida.
    const cardWidth = (screenWidth - CARD_HORIZONTAL_MARGIN);

    const { setSelectedCultivar } = useApplicationContext();

    const router = useRouter();

    // Guarda o cultivar (nome e recurso) no contexto e abre a nova tela.
    const handleCultivarPress = (cultivar: Cultivar) => {
        setSelectedCultivar(cultivar);
        router.push("/cultivarDetails"); // rota da nova tela
    };

    return (
        <View style={[styles.cardContainer, {width:cardWidth}]}>
            {/* Cabeçalho: nome do perfil (em destaque) e lista de cultivares associados */}
            <View style={styles.cardHeader}>
                <View style={styles.labelContainer}>
                    <NormalText size={LABEL_TEXT_SIZE} style={styles.label}>PERFIL {name}</NormalText>
                </View>
                <View style={styles.cultivarsContainer}>
                    {cultivars.length > 0 &&
                    <ClickableTermText label="Cultivar" size={ITEM_TEXT_SIZE}>
                        Cultivares: <Text style={{paddingLeft: 20}}></Text> 
                        {cultivars.map((cultivar, index) => (
                            <Text key={`${cultivar.name}-${index}`}>
                                <Text
                                    style={styles.cultivarItem}
                                    onPress={() => handleCultivarPress(cultivar)}
                                    accessibilityRole="link"
                                >
                                    {cultivar.name}
                                </Text>
                                {index < cultivars.length - 1 ? ", " : ""}
                            </Text>
                        ))}
                    </ClickableTermText> }
                </View>
            </View>

            {children}
        </View>
    );
}