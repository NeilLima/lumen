import type { Divida, DividasFiltros, DividaGrupo } from '../../main/types/DividasTypes';
export interface DividasListProps {
  dividasFiltradas: Divida[];
  dividasGrupos: DividaGrupo[];
  agrupamento: 'individual' | 'dia' | 'mes';
  filtros: DividasFiltros;
  formatarValor: (v: number) => string;
  formatarData: (d: string) => string;
  getSituacaoLabel: (s: string) => string;
  getSituacaoCor: (s: string) => string;
  getTipoLabel: (t: string) => string;
  calcularProgresso: (pg: number, pt: number) => number;
  onAtualizarFiltro: (c: keyof DividasFiltros, v: any) => void;
  onLimparFiltros: () => void;
  onSetAgrupamento: (a: 'individual' | 'dia' | 'mes') => void;
  onQuitarDivida: (id: string) => void;
  onQuitarGrupo: (dividas: Divida[]) => void;
  onAbrirDetalhe: (d: Divida) => void;
  onAbrirModalEditar: (d: Divida) => void;
  onConfirmarExclusao: (d: Divida) => void;
}
