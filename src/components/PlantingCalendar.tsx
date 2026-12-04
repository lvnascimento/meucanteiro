import { COLORS } from "@/constants/colors";
import { DateUtil } from "@/utils/DateUtil";
import { memo, useMemo } from "react";
import { StyleSheet, View } from "react-native";
import { NormalText } from "./NormalText";

/**
 * Props do calendário de plantio.
 * `months` é a lista de meses (1 a 12) em que o plantio é recomendado.
 */
interface PlantingCalendarProps {
    months: number[];
}

/**
 * Props de cada célula individual do calendário.
 * - `month`: número do mês (1 = janeiro, ..., 12 = dezembro)
 * - `isSelected`: indica se o mês está na época de plantio
 */
interface MonthCellProps {
    month: number;
    isSelected: boolean;
}

// Lista fixa [1, 2, ..., 12]. Definida fora do componente para ser criada
// apenas uma vez, e não a cada renderização.
const ALL_MONTHS = Array.from({ length: 12 }, (_, i) => i + 1);

// Estilos definidos fora do componente: o StyleSheet.create os registra uma
// única vez, o que é melhor para performance do que criar objetos inline.
const styles = StyleSheet.create({
    // Linha que contém as 12 células dos meses
    row: {
        flexDirection: "row",
        alignSelf: "stretch", // ocupa toda a largura do pai
        gap: 2,               // espaço entre as células (RN 0.71+)
        marginBottom: 10,
    },
    // Cada célula (nome do mês + barrinha colorida)
    cell: {
        flex: 1,              // cada mês recebe 1/12 da largura
        alignItems: "center",
    },
    // A barrinha colorida abaixo do nome do mês
    box: {
        alignSelf: "stretch", // preenche a largura da célula
        height: 10,
    },
    // Cor da barra quando o mês É época de plantio
    boxSelected: {
        backgroundColor: COLORS.select_month,
    },
    // Cor da barra quando o mês NÃO é época de plantio
    boxUnselected: {
        backgroundColor: COLORS.unselected_month,
    },
});

/**
 * Célula de um único mês: mostra a abreviação do nome (ex.: "Jan")
 * e uma barra colorida indicando se é época de plantio.
 *
 * Envolvido em `memo` para evitar re-renderizações desnecessárias:
 * a célula só é renderizada de novo se `month` ou `isSelected` mudarem.
 */
const MonthCell = memo(function MonthCell({ month, isSelected }: MonthCellProps) {
    // Nome completo do mês (ex.: "Janeiro"), obtido de um utilitário de datas
    const fullName = DateUtil.getMonthName(month);

    return (
        <View
            style={styles.cell}
            // Acessibilidade: agrupa a célula como um único elemento para
            // leitores de tela e descreve o estado de forma clara, já que
            // a cor da barra sozinha não é suficiente para quem não enxerga
            accessible
            accessibilityLabel={`${fullName}: ${isSelected ? "época de plantio" : "fora da época"}`}
        >
            {/* Abreviação de 3 letras do mês (ex.: "Jan", "Fev", "Mar") */}
            <NormalText size={10}>
                {fullName.substring(0, 3)}
            </NormalText>

            {/* Barra colorida: o estilo muda conforme o mês esteja selecionado */}
            <View style={[styles.box, isSelected ? styles.boxSelected : styles.boxUnselected]} />
        </View>
    );
});

/**
 * Calendário de plantio: exibe os 12 meses do ano em uma linha,
 * destacando aqueles em que o plantio é recomendado.
 */
export default function PlantingCalendar({ months }: PlantingCalendarProps) {
    // Converte o array em um Set para que a checagem `selected.has(month)`
    // seja O(1) em vez de O(n) (como seria com `months.includes(month)`).
    // O useMemo evita recriar o Set a cada render, a menos que `months` mude.
    const selected = useMemo(() => new Set(months), [months]);

    return (
        <View style={styles.row}>
            {/* Percorre os 12 meses e renderiza uma célula para cada um,
                marcando como selecionado se o mês estiver no Set */}
            {ALL_MONTHS.map(month => (
                <MonthCell key={month} month={month} isSelected={selected.has(month)} />
            ))}
        </View>
    );
}