import { ReactNode } from "react";
import { StyleSheet, Text } from "react-native";

// Props aceitas pelo componente StrongText.
// - children: texto a ser exibido em negrito.
interface StrongTextProps {
    children: ReactNode;
}

// Estilos do componente StrongText.
const styles = StyleSheet.create({
    // Estilo que aplica negrito ao texto.
    boldText: {
        fontWeight: 'bold'
    }
});

// Componente StrongText: exibe um texto simples em negrito,
// útil para destacar trechos dentro de outros textos.
export function StrongText({children}: StrongTextProps) {
    return(
        <Text style={styles.boldText}>{children}</Text>
    );
}