import { useEffect, useMemo, useState } from 'react';

import { SelectModal, SelectModalLabel } from '@/components/SelectModal';
import { useCities } from '@/hooks/useCities';
import { UserLocation } from '@/utils/UserLocation';
import DropDownPicker, { ItemType } from 'react-native-dropdown-picker';

// ---------------------------------------------------------------------------
// Constantes
// ---------------------------------------------------------------------------

// Estados brasileiros exibidos no seletor (rótulo = nome, valor = sigla da UF).
// Ficam fora do componente porque a lista é fixa: assim ela não é recriada a cada
// renderização nem precisa de um useState só para guardá-la.
const STATE_ITEMS: ItemType<string>[] = [
  { label: 'Acre', value: 'AC' },
  { label: 'Alagoas', value: 'AL' },
  { label: 'Amapá', value: 'AP' },
  { label: 'Amazonas', value: 'AM' },
  { label: 'Bahia', value: 'BA' },
  { label: 'Ceará', value: 'CE' },
  { label: 'Distrito Federal', value: 'DF' },
  { label: 'Espírito Santo', value: 'ES' },
  { label: 'Goiás', value: 'GO' },
  { label: 'Maranhão', value: 'MA' },
  { label: 'Mato Grosso', value: 'MT' },
  { label: 'Mato Grosso do Sul', value: 'MS' },
  { label: 'Minas Gerais', value: 'MG' },
  { label: 'Pará', value: 'PA' },
  { label: 'Paraíba', value: 'PB' },
  { label: 'Paraná', value: 'PR' },
  { label: 'Pernambuco', value: 'PE' },
  { label: 'Piauí', value: 'PI' },
  { label: 'Rio de Janeiro', value: 'RJ' },
  { label: 'Rio Grande do Norte', value: 'RN' },
  { label: 'Rio Grande do Sul', value: 'RS' },
  { label: 'Rondônia', value: 'RO' },
  { label: 'Roraima', value: 'RR' },
  { label: 'Santa Catarina', value: 'SC' },
  { label: 'São Paulo', value: 'SP' },
  { label: 'Sergipe', value: 'SE' },
  { label: 'Tocantins', value: 'TO' }
];

// ---------------------------------------------------------------------------
// Tipos
// ---------------------------------------------------------------------------

// Props do modal de seleção de localização.
// - initialLocation: localização atual do usuário (valores iniciais dos seletores).
// - visible: controla se o modal está aberto.
// - onClose: chamado ao cancelar ou ao usar o botão voltar do Android.
// - onConfirm: chamado com a localização escolhida ao confirmar.
interface LocationSelectModalProps {
  initialLocation: UserLocation;
  visible: boolean;
  onClose: () => void;
  onConfirm: (loc: UserLocation) => void;
}

// ---------------------------------------------------------------------------
// Componente
// ---------------------------------------------------------------------------

// Modal para o usuário escolher o estado e a cidade onde está.
// A lista de cidades depende do estado escolhido.
export default function LocationSelectModal({
  initialLocation,
  visible,
  onClose,
  onConfirm,
}: LocationSelectModalProps) {
  // Estado do seletor de estados: se a lista está aberta e qual UF está selecionada.
  const [open, setOpen] = useState<boolean>(false);
  const [state, setState] = useState<string | null>(initialLocation.state);

  // Estado do seletor de cidades: se a lista está aberta e qual cidade está selecionada.
  const [openCity, setOpenCity] = useState<boolean>(false);
  const [city, setCity] = useState<string | null>(initialLocation.city);

  // Cidades do estado selecionado (o hook busca/atualiza quando o estado muda).
  const { cities } = useCities(state ?? '');

  // Converte as cidades no formato esperado pelo DropDownPicker.
  // useMemo evita criar um array novo a cada render, que reiniciaria a lista.
  const itemsCities = useMemo(
    () => cities.map((c) => ({ label: c, value: c })),
    [cities]
  );

  // Sempre que o modal é aberto, volta para a localização atual e fecha as listas.
  // Sem isso, o que foi escolhido e cancelado antes continuaria selecionado ao
  // reabrir, e uma mudança em initialLocation não apareceria no modal.
  useEffect(() => {
    if (visible) {
      setState(initialLocation.state);
      setCity(initialLocation.city);
      setOpen(false);
      setOpenCity(false);
    }
  }, [visible, initialLocation.state, initialLocation.city]);

  // Só é possível confirmar com estado e cidade escolhidos.
  const canConfirm = state !== null && city !== null;

  // Devolve a localização escolhida ao componente pai.
  const handleConfirm = () => {
    if (state === null || city === null) return;
    onConfirm({ city, state });
  };

  return (
    <SelectModal
      visible={visible}
      onClose={onClose}
      onConfirm={handleConfirm}
      canConfirm={canConfirm}
    >
      <SelectModalLabel>Selecione o estado onde você está:</SelectModalLabel>

      {/* Seletor de estado. Ao abrir, fecha o de cidade (só um fica aberto por vez). */}
      <DropDownPicker
        open={open}
        value={state}
        items={STATE_ITEMS}
        setOpen={setOpen}
        setValue={setState}
        onOpen={() => setOpenCity(false)}
        // Trocar o estado invalida a cidade escolhida, que pertencia ao estado anterior.
        // Aqui "state" ainda é o valor anterior, por isso a comparação detecta a troca.
        onSelectItem={(item) => {
          if (item.value !== state) {
            setCity(null);
          }
        }}
        zIndex={3000}
        zIndexInverse={1000}
        placeholder="Selecione um estado"
      />

      <SelectModalLabel spaced>Selecione a cidade onde você está:</SelectModalLabel>

      {/* Seletor de cidade: desabilitado até haver um estado, e com busca
          porque alguns estados têm centenas de cidades. */}
      <DropDownPicker
        open={openCity}
        value={city}
        items={itemsCities}
        setOpen={setOpenCity}
        setValue={setCity}
        onOpen={() => setOpen(false)}
        disabled={state === null}
        searchable
        searchPlaceholder="Buscar cidade"
        zIndex={2000}
        zIndexInverse={2000}
        placeholder="Selecione uma cidade"
      />
    </SelectModal>
  );
}