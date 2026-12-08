import type { Compra, GrupoCompra } from '../../main/types/ComprasTypes';

export interface ComprasConfirmProps {
  exclusaoPendente: Compra | null;
  exclusaoGrupo?: GrupoCompra | null;
  formatarValor: (valor: number) => string;
  formatarData?: (data: string) => string;
  onCancelarExclusao: () => void;
  onConfirmarEExcluir: () => void;
  onCancelarExclusaoGrupo?: () => void;
  onConfirmarEExcluirGrupo?: () => void;
}
