import { ManagementPractice } from "@/model/ManagementPractice";
import { ManagementProfile } from "@/model/ManagementProfile";
import { practiceFromJSON } from "@/model/practiceFactory";
import { StyleSheet, View } from "react-native";
import { InformationCard } from "./InformationCard";
import { NormalText } from "./NormalText";
import { StrongText } from "./StrongText";

// Cor das linhas divisórias (troque por uma cor do seu COLORS, se houver)
const DIVIDER_COLOR = "#E0E0E0";

/**
 * Props do card de perfil de manejo.
 * - name: título exibido no topo do card
 * - profile: dados do perfil (cultivares + lista de manejos)
 */
interface CultivarManagementProfileCardProps {
    name: string;
    profile: ManagementProfile;
}

// Tipo de um único item da lista de manejos, extraído do próprio ManagementProfile
// (evita duplicar a definição e mantém os tipos sempre sincronizados com o modelo)
type Management = ManagementProfile["managements"][number];

/** Monta o texto de período: "10 dias" ou "10 a 20 dias". */
function formatPeriod(management: Management): string {
    const { startDays, endDays } = management;
    // Se início e fim são iguais, mostra um valor único; senão, mostra o intervalo
    return startDays === endDays
        ? `${startDays} dias`
        : `${startDays} a ${endDays} dias`;
}

/** Cabeçalho único no topo, alinhado com as duas colunas das linhas. */
function ColumnsHeader() {
    return (
        // Reutiliza o estilo "row" para que as colunas tenham a mesma estrutura das linhas de dados
        <View style={[styles.row, styles.headerRow]}>
            {/* Coluna da esquerda: época/condições */}
            <View style={styles.col}>
                <NormalText size={13}>QUANDO</NormalText>
            </View>
            {/* Coluna da direita: práticas (com divisor vertical à esquerda) */}
            <View style={[styles.col, styles.colDivider]}>
                <NormalText size={13}>O QUE FAZER</NormalText>
            </View>
        </View>
    );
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

export function CultivarManagementProfileCard({ name, profile }: CultivarManagementProfileCardProps) {
    
    // Índice do último manejo, usado para não desenhar a linha divisória após ele
    const lastIndex = profile.managements.length - 1;

    return (
        <InformationCard name={name} cultivars={profile.cultivars}>
            <ColumnsHeader />

            {/* Uma linha (duas colunas) para cada manejo */}
            {profile.managements.map((management, index) => (
                <View
                    key={index}
                    // linha divisória entre os manejos (menos no último)
                    style={[styles.row, index !== lastIndex && styles.rowDivider]}
                >
                    {/* Esquerda: época de aplicação + condições */}
                    <View style={styles.col}>
                        {management.wholeCycle ? (
                            // Manejo válido em todo o ciclo: não há período específico
                            <StrongText>Durante o ciclo</StrongText>
                        ) : (
                            // Manejo com período definido: "X dias" + "após <estágio>"
                            <View>
                                <StrongText>{formatPeriod(management)}</StrongText>
                                <NormalText size={15}>após {management.stageLabel}</NormalText>
                            </View>
                        )}

                        {/* Condições são opcionais: só renderiza o bloco se houver alguma */}
                        {management.conditions.length > 0 && (
                            <View style={styles.conditions}>
                                {management.conditions.map((c, i) => (
                                    <NormalText key={i} size={15}>
                                        • {c.label}
                                    </NormalText>
                                ))}
                            </View>
                        )}
                    </View>

                    {/* Direita: práticas de manejo, separadas por espaço */}
                    <View style={[styles.col, styles.colDivider]}>
                        {management.practices.map((p, i) => (
                            <View
                                key={i}
                                // margem inferior em todas as práticas, exceto na última
                                style={i !== management.practices.length - 1 && styles.practice}
                            >
                                {/* Nome da prática em destaque e descrição logo abaixo */}
                                <StrongText>{p.label}</StrongText>
                                <NormalText size={15}>{p.description}</NormalText>
                                <PracticeAlternatives
                                    alternatives={p.alternatives}
                                />
                            </View>
                        ))}
                    </View>
                </View>
            ))}
        </InformationCard>
    );
}

const styles = StyleSheet.create({
    // Linha base: duas colunas lado a lado
    row: {
        flexDirection: "row",
        alignItems: "stretch", // as duas colunas têm a mesma altura (divisor vertical vai até o fim)
    },
    // Linha inferior que separa o cabeçalho do primeiro manejo
    headerRow: {
        borderBottomWidth: 1,
        borderBottomColor: DIVIDER_COLOR,
    },
    // Linha inferior que separa um manejo do próximo
    rowDivider: {
        borderBottomWidth: 1,
        borderBottomColor: DIVIDER_COLOR,
    },
    // Coluna genérica (usada tanto no cabeçalho quanto nas linhas de dados)
    col: {
        flex: 1, // mesma largura nas duas colunas, em todas as linhas
        minWidth: 0, // textos longos quebram linha em vez de empurrar a coluna
        paddingVertical: 12,
        paddingHorizontal: 12,
    },
    // Divisor vertical entre a coluna da esquerda e a da direita
    colDivider: {
        borderLeftWidth: 1,
        borderLeftColor: DIVIDER_COLOR,
    },
    // Espaçamento entre o período e a lista de condições
    conditions: {
        marginTop: 8,
    },
    // Espaçamento entre uma prática e a seguinte
    practice: {
        marginBottom: 10,
    },
});
