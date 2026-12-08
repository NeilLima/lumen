import type { Compra, CompraFilters, ComprasData, GrupoCompra, CompraItemCard } from '../../main/types/ComprasTypes';

export interface ComprasListProps {
  comprasFiltradas: Compra[];
  itensFiltrados: CompraItemCard[];
  gruposFiltrados: GrupoCompra[];
  visualizacao: 'agrupado' | 'individual';
  filtros: CompraFilters;
  data: ComprasData;
  formatarValor: (valor: number) => string;
  formatarData: (data: string) => string;
  getStatusCor: (status: string) => string;
  getStatusLabel: (status: string) => string;
  onAtualizarFiltro: (campo: keyof CompraFilters, valor: any) => void;
  onLimparFiltros: () => void;
  onFiltrarHoje: () => void;
  onAlternarVisualizacao: () => void;
  onAbrirDetalhe: (compra: Compra) => void;
  onAbrirDetalheGrupo: (grupo: GrupoCompra) => void;
  onAbrirModalEditar: (compra: Compra) => void;
  onConfirmarExclusao: (compra: Compra) => void;
  onConfirmarExclusaoGrupo: (grupo: GrupoCompra) => void;
  onSepararGrupo: () => void;
  onExcluirItem: (compra: Compra, index: number) => void;
}
