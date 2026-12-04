import { COLORS } from "@/constants/colors";
import { CultivarPlantingProfile } from "@/model/CultivarPlantingProfile";
import { DirectSeeding } from "@/model/DirectSeeding";
import { ManagementPractice } from "@/model/ManagementPractice";
import { PlantingMethod } from "@/model/PlantingMethod";
import { practiceFromJSON } from "@/model/practiceFactory";
import { Quantity } from "@/model/Quantity";
import { SeedlingTransplanting } from "@/model/SeedlingTransplanting";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { ComponentProps, useMemo } from "react";
import { StyleSheet, View } from "react-native";
import { InformationCard } from "./InformationCard";
import { NormalText } from "./NormalText";
import PlantingCalendar from "./PlantingCalendar";
import { PreferenceItem } from "./PreferenceItem";
import { StrongText } from "./StrongText";

// Tipo que representa os nomes válidos de ícones do MaterialCommunityIcons.
// Extraído das props do próprio componente, então o TypeScript avisa se
// algum nome de ícone informado não existir.
type IconName = ComponentProps<typeof MaterialCommunityIcons>["name"];

/**
 * Props do card de perfil de plantio.
 * - `name`: título exibido no card
 * - `profile`: perfil com as informações de plantio e as cultivares associadas
 */
interface CultivarPlantingProfileCardProps {
    name: string;
    profile: CultivarPlantingProfile;
}

// Tamanho padrão dos ícones do card
const ICON_SIZE = 30;

const styles = StyleSheet.create({
    // Linha de item com uma borda inferior separando do próximo bloco
    line: {
        flexDirection: "row",
        justifyContent: "flex-start",
        borderBottomWidth: 1,
        borderBottomColor: COLORS.profile_card_border,
    },
    // Linha divisória isolada, usada entre seções
    divider: {
        borderBottomWidth: 1,
        borderBottomColor: COLORS.profile_card_border,
    },
    // Linha de item sem borda, usada dentro das seções
    internalLine: {
        flexDirection: "row",
        justifyContent: "flex-start",
    },
    // Cabeçalho de seção: ícone + título lado a lado
    sectionTitle: {
        flexDirection: "row",
        alignItems: "center",
        padding: 7,
    },
    // Recuo do conteúdo de cada seção em relação ao título
    indented: {
        marginLeft: 30,
    },
    // Recuo de cada item da lista de alternativas de fertilizante
    alternativeItem: {
        paddingLeft: 20,
    },
});

/**
 * Ícone puramente decorativo: o significado já está no texto ao lado,
 * então ele é escondido dos leitores de tela para não gerar ruído.
 * - `accessibilityElementsHidden`: esconde no iOS
 * - `importantForAccessibility="no-hide-descendants"`: esconde no Android
 */
function DecorativeIcon({ name }: { name: IconName }) {
    return (
        <MaterialCommunityIcons
            name={name}
            size={ICON_SIZE}
            color={COLORS.normal_text}
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
        />
    );
}

/**
 * Título de seção do card: ícone seguido do texto em negrito.
 */
function SectionTitle({ icon, title }: { icon: IconName; title: string }) {
    return (
        <View style={styles.sectionTitle}>
            <DecorativeIcon name={icon} />
            <NormalText size={15}>
                {/* Os dois espaços iniciais afastam o texto do ícone */}
                <StrongText>  {title}</StrongText>
            </NormalText>
        </View>
    );
}

/**
 * Renderiza um método de plantio de acordo com o seu tipo.
 * Cada tipo tem seu ícone, rótulo e texto de descrição próprios,
 * gerado pelo `describe` da respectiva classe.
 */
function PlantingMethodItem({ method }: { method: PlantingMethod }) {
    // O campo `type` (definido no super() de cada subclasse) decide
    // qual variação renderizar.
    switch (method.type) {
        case "DIRECT_SEEDING":
            return (
                <View style={styles.internalLine}>
                    <PreferenceItem
                        icon={<DecorativeIcon name="seed" />}
                        label="Semeadura Direta"
                        ontoLabel="Semeadura Direta"
                        clickableValue={false}
                        // O cast é necessário porque `method` tem o tipo base;
                        // o `type` garante (por convenção) que é um DirectSeeding
                        value={DirectSeeding.describe(method as DirectSeeding)}
                    />
                </View>
            );
        case "SEEDLING_TRANSPLANTING":
            return (
                <View style={styles.internalLine}>
                    <PreferenceItem
                        icon={<DecorativeIcon name="sprout" />}
                        label="Transplante de Muda"
                        ontoLabel="Transplante de Muda"
                        clickableValue={false}
                        value={SeedlingTransplanting.describe(method as SeedlingTransplanting)}
                    />
                </View>
            );
        default:
            // Tipo desconhecido: não renderiza nada (falha silenciosa)
            return null;
    }
}

/**
 * Lista de alternativas de uma prática de adubação.
 * Não renderiza nada se a lista for `undefined`, `null` ou vazia.
 */
function PracticeAlternatives({ alternatives }: { alternatives?: ManagementPractice[] | null }) {
    // `?.length` cobre null/undefined; `!0` é true, então lista vazia também sai aqui
    if (!alternatives?.length) return null;

    return (
        <View>
            <NormalText size={15}>Alternativas:</NormalText>
            {alternatives.map((alt, index) => (
                <NormalText key={index} size={15}>
                    {/* \u2022 é o caractere de marcador (•). Ex.: "• Esterco (2 kg)" */}
                    {"\u2022"}  {practiceFromJSON(alt).getShortDescription()}
                </NormalText>
            ))}
        </View>
    );
}

/**
 * Card com o perfil de plantio de um grupo de cultivares. Mostra:
 * 1. A época de plantio (calendário de 12 meses)
 * 2. Os espaçamentos entre plantas e entre linhas
 * 3. Os métodos de plantio
 * 4. As práticas de manejo (se houver), com alternativas de fertilizantes
 */
export function CultivarPlantingProfileCard({ name, profile }: CultivarPlantingProfileCardProps) {
    // Junta os nomes das cultivares em um texto ("A, B, C").
    // O useMemo evita refazer o map/join a cada render, a menos que a lista mude.
    const cultivarNames = useMemo(
        () => profile.cultivars.map((c) => c.name).join(", "),
        [profile.cultivars],
    );
    // Desestrutura só o que será usado da assinatura de plantio
    const { methods, practices, monthsToPlant, plantSpacing, rowSpacing } = profile.plantingInfo;

    return (
        <InformationCard name={name} cultivarNames={cultivarNames}>
            {/* Época de plantio: o calendário entra como filho do PreferenceItem,
                por isso o `value` fica vazio */}
            <View style={styles.line}>
                <PreferenceItem
                    icon={<DecorativeIcon name="calendar-month-outline" />}
                    label="Quando plantar?"
                    ontoLabel="Época de Plantio"
                    clickableValue={false}
                    value=""
                >
                    <PlantingCalendar months={monthsToPlant} />
                </PreferenceItem>
            </View>

            {/* Espaçamento entre plantas e entre linhas, lado a lado na mesma linha */}
            <View style={styles.line}>
                <PreferenceItem
                    icon={<DecorativeIcon name="arrow-left-right-bold" />}
                    label="Espaç. plantas"
                    ontoLabel="Espaçamento entre plantas"
                    clickableValue={false}
                    value={Quantity.describe(plantSpacing)}
                />
                <PreferenceItem
                    icon={<DecorativeIcon name="format-line-spacing" />}
                    label="Espaç. linhas"
                    ontoLabel="Espaçamento entre linhas"
                    clickableValue={false}
                    value={Quantity.describe(rowSpacing)}
                />
            </View>

            {/* Métodos de plantio: um item para cada método cadastrado */}
            <SectionTitle icon="seed-plus-outline" title="Métodos de Plantio" />
            <View style={styles.indented}>
                {methods.map((method, index) => (
                    <PlantingMethodItem key={`${method.type}-${index}`} method={method} />
                ))}
            </View>

            {/* Práticas de manejo: a seção inteira só aparece se houver práticas */}
            {practices.length > 0 && (
                <>
                    <View style={styles.divider} />
                    <SectionTitle icon="sprout-outline" title="Manejo de Plantio" />
                    <View style={styles.indented}>
                        {practices.map((practice, index) => (
                            <View key={`${practice.label}-${index}`} style={styles.internalLine}>
                                <PreferenceItem
                                    icon={<DecorativeIcon name="shovel" />}
                                    label={practice.label}
                                    ontoLabel={practice.label}
                                    clickableValue={false}
                                    value={practice.description}
                                >
                                    <PracticeAlternatives
                                        alternatives={practice.alternatives}
                                    />
                                </PreferenceItem>
                            </View>
                        ))}
                    </View>
                </>
            )}
        </InformationCard>
    );
}