import { COLORS } from "@/constants/colors";
import { Harvest } from "@/model/Harvest";
import { HarvestProfile } from "@/model/HarvestProfile";
import { Quantity } from "@/model/Quantity";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { ComponentProps, memo, useMemo } from "react";
import { StyleSheet, View } from "react-native";
import { InformationCard } from "./InformationCard";
import { NormalText } from "./NormalText";
import { PreferenceItem } from "./PreferenceItem";

// ---------------------------------------------------------------------------
// Tipos
// ---------------------------------------------------------------------------

// Tipo que representa os nomes válidos de ícones do MaterialCommunityIcons.
// Extraído das props do próprio componente, então o TypeScript avisa se
// algum nome de ícone informado não existir.
type IconName = ComponentProps<typeof MaterialCommunityIcons>["name"];

/**
 * Props do card de perfil de colheita.
 * - name: título exibido no topo do card
 * - profile: dados do perfil (cultivares + lista de colheitas)
 */
interface CultivarHarvestProfileCardProps {
    name: string;
    profile: HarvestProfile;
}

// ---------------------------------------------------------------------------
// Constantes
// ---------------------------------------------------------------------------

// Tamanho padrão dos ícones do card.
const ICON_SIZE = 30;

// Tamanho da fonte dos textos de cada item (condições e descrição da colheita).
// Mesmo valor usado pelo InformationCard, para manter a aparência consistente.
const ITEM_TEXT_SIZE = 15;

// Texto exibido quando não há tempo de colheita informado.
const EMPTY_VALUE = "-";

// ---------------------------------------------------------------------------
// Estilos
// ---------------------------------------------------------------------------

const styles = StyleSheet.create({
    // Linha de item com uma borda inferior separando do próximo bloco.
    line: {
        flexDirection: "row",
        justifyContent: "flex-start",
        borderBottomWidth: 1,
        borderBottomColor: COLORS.profile_card_border,
    },
    // Última linha do card: sem borda inferior.
    lastLine: {
        borderBottomWidth: 0,
    },
});

// ---------------------------------------------------------------------------
// Componentes e funções auxiliares
// ---------------------------------------------------------------------------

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
 * Descreve o tempo até a colheita de uma única colheita (Harvest).
 * - Só verão ou só inverno informado: mostra apenas o que existe.
 * - Os dois informados: "X (no verão) / Y (no inverno)".
 * - Nenhum informado: devolve "-" (evita passar null para Quantity.describe).
 */
function describeTimeToHarvest(h: Harvest): string {
    const summer = h.timeToHarvestSummer;
    const winter = h.timeToHarvestWinter;

    if (summer == null && winter == null) return EMPTY_VALUE;
    if (summer == null) return Quantity.describe(winter);
    if (winter == null) return Quantity.describe(summer);

    return `${Quantity.describe(summer)} (no verão) / ${Quantity.describe(winter)} (no inverno)`;
}

/**
 * Junta as descrições de tempo de colheita de todas as colheitas, separadas por vírgula.
 * Devolve "-" se não houver nenhuma colheita.
 */
function joinTimesToHarvest(harvests: Harvest[]): string {
    if (harvests.length === 0) return EMPTY_VALUE;
    return harvests.map(describeTimeToHarvest).join(", ");
}

// ---------------------------------------------------------------------------
// Componente
// ---------------------------------------------------------------------------

/**
 * Card com o perfil de colheita de um grupo de cultivares: tempo médio para colheita,
 * condições ideais e como colher.
 * Envolvido em memo para evitar re-renderizações quando as props não mudam.
 */
export const CultivarHarvestProfileCard = memo(function CultivarHarvestProfileCard({ name, profile }: CultivarHarvestProfileCardProps) {
    // Junta os nomes dos cultivares em uma string ("A, B, C").
    // useMemo evita recalcular a cada render; só recalcula se a lista de cultivares mudar.
    const cultivarNames = useMemo(
        () => profile.cultivars.map((c) => c.name).join(", "),
        [profile.cultivars],
    );

    // Texto com os tempos de colheita; só recalcula se a lista de colheitas mudar.
    const timesToHarvest = useMemo(
        () => joinTimesToHarvest(profile.harvests),
        [profile.harvests],
    );

    return (
        <InformationCard name={name} cultivarNames={cultivarNames}>
            {/* Linha 1: tempo médio para colheita */}
            <View style={styles.line}>
                <PreferenceItem
                    icon={<DecorativeIcon name="clock" />}
                    label="Tempo médio para colheita"
                    ontoLabel=""
                    clickableValue={false}
                    value={timesToHarvest}
                />
            </View>

            {/* Linha 2: condições para colher, de todas as colheitas, uma por linha.
                flatMap gera uma lista única (em vez de listas aninhadas), e a chave
                combina o índice da colheita e o da condição para ser única. */}
            <View style={styles.line}>
                <PreferenceItem
                    icon={<DecorativeIcon name="leaf" />}
                    label="Condições para Colheita"
                    ontoLabel=""
                    clickableValue={false}
                    value=""
                >
                    {profile.harvests.flatMap((h, harvestIndex) =>
                        h.conditions.map((c, conditionIndex) => (
                            <NormalText key={`${harvestIndex}-${conditionIndex}`} size={ITEM_TEXT_SIZE}>
                                {c.label}
                            </NormalText>
                        )),
                    )}
                </PreferenceItem>
            </View>

            {/* Linha 3: descrição de como colher, uma por colheita */}
            <View style={[styles.line, styles.lastLine]}>
                <PreferenceItem
                    icon={<DecorativeIcon name="basket" />}
                    label="Como Colher"
                    ontoLabel=""
                    clickableValue={false}
                    value=""
                >
                    {profile.harvests.map((h, index) => (
                        <NormalText key={index} size={ITEM_TEXT_SIZE}>{h.description}</NormalText>
                    ))}
                </PreferenceItem>
            </View>
        </InformationCard>
    );
});
