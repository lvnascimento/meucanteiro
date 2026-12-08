import { ReactNode } from 'react';
import {
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

// ---------------------------------------------------------------------------
// Constantes
// ---------------------------------------------------------------------------

// Cor do fundo escurecido que cobre a tela atrás do modal.
const OVERLAY_COLOR = 'rgba(0,0,0,0.5)';

// Cor de fundo da caixa do modal.
const BOX_BACKGROUND = '#fff';

// ---------------------------------------------------------------------------
// Tipos
// ---------------------------------------------------------------------------

// Props do modal base de seleção.
// - visible: controla se o modal está aberto.
// - onClose: chamado ao cancelar ou ao usar o botão voltar do Android.
// - onConfirm: chamado ao tocar em OK (só se canConfirm for true).
// - canConfirm: habilita o botão OK; padrão true.
// - cancelLabel / confirmLabel: textos dos botões; padrão "Cancelar" e "OK".
// - children: conteúdo do modal (rótulos e seletores), exibido acima dos botões.
interface SelectModalProps {
  visible: boolean;
  onClose: () => void;
  onConfirm: () => void;
  canConfirm?: boolean;
  cancelLabel?: string;
  confirmLabel?: string;
  children: ReactNode;
}

// Props do rótulo exibido acima de cada seletor.
// - spaced: acrescenta um espaço acima, para separar do seletor anterior.
interface SelectModalLabelProps {
  spaced?: boolean;
  children: string;
}

// ---------------------------------------------------------------------------
// Componentes
// ---------------------------------------------------------------------------

// Modal base para escolhas confirmadas com OK/Cancelar: fundo escurecido, caixa
// branca centralizada, conteúdo e botões. Quem usa define o conteúdo (children) e
// o que acontece ao confirmar.
//
// IMPORTANTE: coloque os seletores (DropDownPicker) e os rótulos diretamente
// como children, sem envolvê-los em Views extras. Os zIndex dos seletores só
// funcionam entre irmãos do mesmo pai; uma View no meio faria a lista de um
// seletor ficar atrás do seguinte.
export function SelectModal({
  visible,
  onClose,
  onConfirm,
  canConfirm = true,
  cancelLabel = 'Cancelar',
  confirmLabel = 'OK',
  children,
}: SelectModalProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose} // botão voltar no Android
    >
      <View style={styles.overlay}>
        <View style={styles.box}>
          {children}

          <View style={styles.row}>
            <TouchableOpacity
              style={styles.btn}
              onPress={onClose}
              accessibilityRole="button"
            >
              <Text>{cancelLabel}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.btn, !canConfirm && styles.btnDisabled]}
              onPress={onConfirm}
              disabled={!canConfirm}
              accessibilityRole="button"
              accessibilityState={{ disabled: !canConfirm }}
            >
              <Text style={styles.btnBold}>{confirmLabel}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

// Rótulo exibido acima de cada seletor do modal.
export function SelectModalLabel({ spaced = false, children }: SelectModalLabelProps) {
  return <Text style={[styles.title, spaced && styles.titleSpaced]}>{children}</Text>;
}

// ---------------------------------------------------------------------------
// Estilos
// ---------------------------------------------------------------------------

const styles = StyleSheet.create({
  // Fundo escurecido que cobre a tela e centraliza o modal.
  overlay: {
    flex: 1,
    backgroundColor: OVERLAY_COLOR,
    justifyContent: 'center',
    alignItems: 'center',
  },
  // Caixa branca do modal.
  box: {
    width: '80%',
    backgroundColor: BOX_BACKGROUND,
    borderRadius: 12,
    padding: 20,
  },
  // Rótulo que antecede cada seletor.
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  // Espaço extra acima do rótulo, para separá-lo do seletor anterior.
  titleSpaced: {
    marginTop: 10,
  },
  // Linha dos botões, alinhados à direita.
  row: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 16,
  },
  btn: {
    padding: 8,
  },
  // Botão de confirmar enquanto não for possível confirmar.
  btnDisabled: {
    opacity: 0.4,
  },
  btnBold: {
    fontWeight: 'bold',
  },
});
