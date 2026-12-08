import { useEffect, useState } from 'react';

import { SelectModal, SelectModalLabel } from '@/components/SelectModal';
import DropDownPicker, { ItemType } from 'react-native-dropdown-picker';

// ---------------------------------------------------------------------------
// Constantes
// ---------------------------------------------------------------------------

// Meses do ano (rótulo = nome, valor = número do mês, de 1 a 12).
// Ficam fora do componente porque a lista é fixa: assim ela não é recriada a cada
// renderização nem precisa de um useState só para guardá-la.
const MONTH_ITEMS: ItemType<number>[] = [
  { label: 'Janeiro', value: 1 },
  { label: 'Fevereiro', value: 2 },
  { label: 'Março', value: 3 },
  { label: 'Abril', value: 4 },
  { label: 'Maio', value: 5 },
  { label: 'Junho', value: 6 },
  { label: 'Julho', value: 7 },
  { label: 'Agosto', value: 8 },
  { label: 'Setembro', value: 9 },
  { label: 'Outubro', value: 10 },
  { label: 'Novembro', value: 11 },
  { label: 'Dezembro', value: 12 }
];

// ---------------------------------------------------------------------------
// Tipos
// ---------------------------------------------------------------------------

// Props do modal de seleção de mês.
// - initialMonth: mês atual (1 a 12), usado como valor inicial do seletor.
// - visible: controla se o modal está aberto.
// - onClose: chamado ao cancelar ou ao usar o botão voltar do Android.
// - onConfirm: chamado com o mês escolhido (1 a 12) ao confirmar.
interface MonthSelectModalProps {
  initialMonth: number;
  visible: boolean;
  onClose: () => void;
  onConfirm: (month: number) => void;
}

// ---------------------------------------------------------------------------
// Componente
// ---------------------------------------------------------------------------

// Modal para o usuário escolher o mês desejado.
export default function MonthSelectModal({
  initialMonth,
  visible,
  onClose,
  onConfirm,
}: MonthSelectModalProps) {
  // Se a lista de meses está aberta e qual mês está selecionado (null = nenhum).
  const [open, setOpen] = useState<boolean>(false);
  const [month, setMonth] = useState<number | null>(initialMonth);

  // Sempre que o modal é aberto, volta para o mês atual e fecha a lista.
  // Sem isso, um mês escolhido e cancelado antes continuaria selecionado ao
  // reabrir, e uma mudança em initialMonth não apareceria no modal.
  useEffect(() => {
    if (visible) {
      setMonth(initialMonth);
      setOpen(false);
    }
  }, [visible, initialMonth]);

  // Devolve o mês escolhido ao componente pai (só é possível confirmar com um mês).
  const handleConfirm = () => {
    if (month === null) return;
    onConfirm(month);
  };

  return (
    <SelectModal
      visible={visible}
      onClose={onClose}
      onConfirm={handleConfirm}
      canConfirm={month !== null}
    >
      <SelectModalLabel>Selecione o mês desejado:</SelectModalLabel>

      <DropDownPicker
        open={open}
        value={month}
        items={MONTH_ITEMS}
        setOpen={setOpen}
        setValue={setMonth}
        placeholder="Selecione um mês"
      />
    </SelectModal>
  );
}