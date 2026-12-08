'use client';

import { useState, useMemo, useCallback, useEffect } from 'react';
import { list } from '@/services/crudService';
import { comprasService, calcularResumo } from '../services/ComprasServices';
import { useTheme } from '@/context/theme/ThemeContext';
import type { Compra, CompraFilters, CreateCompraPayload, ContaOpcao, GrupoCompra, CompraItemCard } from '../types/ComprasTypes';

// ============================================
// 1 VARI�VEIS
// ============================================
const FILTROS_INICIAIS: CompraFilters = { pesquisa: '', statusPagamento: '', data: '', verMesInteiro: false };

const FORM_INICIAL: CreateCompraPayload = { local: '', statusPagamento: 'pendente', accountId: '', itens: [] };

const STATUS_LABELS: Record<string, string> = {
  pago: 'Pago',
  pendente: 'Pendente',
};

const STATUS_CORES: Record<string, string> = {
  pago: '#10b981',
  pendente: '#f59e0b',
};

// ============================================
// 2 ESTADOS
// ============================================
export function useComprasUtils() {
  const [filtros, setFiltros] = useState<CompraFilters>(FILTROS_INICIAIS);
  const [modalAberto, setModalAberto] = useState(false);
  const [editandoId, setEditandoId] = useState<string | null>(null);
  const [formData, setFormData] = useState<CreateCompraPayload>(FORM_INICIAL);
  const [exclusaoPendente, setExclusaoPendente] = useState<Compra | null>(null);
  const [exclusaoGrupoPendente, setExclusaoGrupoPendente] = useState<GrupoCompra | null>(null);
  const [detalheCompra, setDetalheCompra] = useState<Compra | null>(null);
  const [detalheGrupo, setDetalheGrupo] = useState<GrupoCompra | null>(null);
  const [visualizacao, setVisualizacao] = useState<'agrupado' | 'individual'>('agrupado');
  const [agruparEmId, setAgruparEmId] = useState<string>('');
  const [modalInfoAberto, setModalInfoAberto] = useState(false);
  const [itemNome, setItemNome] = useState('');
  const [itemQtd, setItemQtd] = useState(1);
  const [itemPreco, setItemPreco] = useState(0);
  const [showProductSelector, setShowProductSelector] = useState(false);
  const [showLocalSelector, setShowLocalSelector] = useState(false);
  const [produtoBusca, setProdutoBusca] = useState('');

  // ============================================
  // 3 OBJETOS
  // ============================================
  const service = comprasService();
  const theme = useTheme();

  const [produtos, setProdutos] = useState<any[]>([]);
  const [locais, setLocais] = useState<any[]>([]);
  const [contas, setContas] = useState<ContaOpcao[]>([]);

  useEffect(() => {
    list('products')
      .then((data) => {
        const arr = Array.isArray(data) ? data : (data?.data || []);
        const mapped = arr.map((p: any) => ({
          id: p.id,
          nome: p.name,
          categoria: p.category,
          localCompra: p.local || '',
          preco: Number(p.price) || 0,
        }));
        setProdutos(mapped);
        setLocais([...new Set(mapped.map((p: any) => p.localCompra).filter(Boolean))]);
      })
      .catch(() => {});

    list('accounts')
      .then((data) => {
        const arr = Array.isArray(data) ? data : (data?.data || []);
        setContas(
          arr.map((a: any) => ({
            id: a.id,
            name: a.name,
            balance: Number(a.balance) || 0,
          }))
        );
      })
      .catch(() => {});
  }, []);

  const comprasFiltradas = useMemo(() => {
    if (!service.data) return [];
    return service.data.compras.filter((compra: Compra) => {
      if (filtros.pesquisa && !(compra.local || '').toLowerCase().includes(filtros.pesquisa.toLowerCase())) {
        return false;
      }
      if (filtros.statusPagamento && compra.statusPagamento !== filtros.statusPagamento) {
        return false;
      }
      const dataCompra = (compra.dataCompra || '').slice(0, 10);
      if (filtros.data) {
        if (filtros.verMesInteiro) {
          if (dataCompra.slice(0, 7) !== filtros.data.slice(0, 7)) return false;
        } else if (dataCompra !== filtros.data) {
          return false;
        }
      } else if (compra.statusPagamento === 'pago') {
        // Sem filtro de data: compras já pagas/quitadas não aparecem na lista.
        // Para vê-las, o usuário seleciona a data ou o mês inteiro.
        return false;
      }
      return true;
    });
  }, [service.data, filtros]);

  /** 📅 Agrupa as compras filtradas por dia — um card por data,
   *  com todas as compras/itens daquele dia dentro. */
  const gruposFiltrados = useMemo<GrupoCompra[]>(() => {
    const mapa = new Map<string, Compra[]>();
    comprasFiltradas.forEach((c: Compra) => {
      const chave = (c.dataCompra || '').slice(0, 10) || 'sem-data';
      if (!mapa.has(chave)) mapa.set(chave, []);
      mapa.get(chave)!.push(c);
    });
    return Array.from(mapa.entries())
      .map(([chave, compras]) => ({
        chave,
        data: chave,
        compras,
        total: compras.reduce((a, c) => a + (c.totalAmount || 0), 0),
        totalItens: compras.reduce((a, c) => a + (c.itens?.length || 0), 0),
      }))
      .sort((a, b) => b.chave.localeCompare(a.chave));
  }, [comprasFiltradas]);

  /** 🧾 Modo individual: achata as compras em um card por PRODUTO/ITEM */
  const itensFiltrados = useMemo<CompraItemCard[]>(() => {
    return comprasFiltradas.flatMap((compra: Compra) =>
      (compra.itens || []).map((item, index) => ({
        key: `${compra.id}-${item.id || index}`,
        compra,
        item,
        index,
      }))
    );
  }, [comprasFiltradas]);

  /** 💰 Resumo recalculado sobre os itens FILTRADOS — com filtro de data
   *  ativo (ex.: "Hoje"), os cards de total mostram só o período;
   *  sem filtro, comprasFiltradas = todas → mesmo total geral. */
  const resumoFiltrado = useMemo(() => calcularResumo(comprasFiltradas), [comprasFiltradas]);

  /** 🔎 Produtos do catálogo filtrados pelo texto da busca do modal */
  const produtosFiltrados = useMemo(() => {
    const termo = produtoBusca.trim().toLowerCase();
    if (!termo) return produtos.slice(0, 8);
    return produtos
      .filter((p: any) => (p.nome || '').toLowerCase().includes(termo))
      .slice(0, 8);
  }, [produtos, produtoBusca]);

  // ============================================
  // 4 FUN��ES
  // ============================================
  const abrirModalNovo = useCallback(() => {
    setFormData(FORM_INICIAL);
    setEditandoId(null);
    setModalAberto(true);
    setShowProductSelector(false);
    setShowLocalSelector(false);
    setProdutoBusca('');
    setItemNome('');
    setItemQtd(1);
    setItemPreco(0);
    setAgruparEmId('');
  }, []);

  const abrirModalEditar = useCallback((compra: Compra) => {
    setFormData({
      local: compra.local || '',
      dataCompra: (compra.dataCompra || '').slice(0, 10),
      statusPagamento: compra.statusPagamento || 'pendente',
      accountId: compra.accountId || '',
      itens: (compra.itens || []).map(i => ({ productId: i.productId || undefined, nome: i.nome, quantidade: i.quantidade, unidade: i.unidade, precoUnitario: i.precoUnitario })),
    });
    setEditandoId(compra.id);
    setModalAberto(true);
  }, []);

  const fecharModal = useCallback(() => {
    setModalAberto(false);
    setEditandoId(null);
    setFormData(FORM_INICIAL);
    setShowProductSelector(false);
    setShowLocalSelector(false);
    setProdutoBusca('');
    setItemNome('');
    setItemQtd(1);
    setItemPreco(0);
    setAgruparEmId('');
  }, []);

  const atualizarFiltro = useCallback((campo: keyof CompraFilters, valor: any) => {
    setFiltros(prev => ({ ...prev, [campo]: valor }));
  }, []);

  const limparFiltros = useCallback(() => {
    setFiltros(FILTROS_INICIAIS);
  }, []);

  const filtrarHoje = useCallback(() => {
    const agora = new Date();
    const hoje = `${agora.getFullYear()}-${String(agora.getMonth() + 1).padStart(2, '0')}-${String(agora.getDate()).padStart(2, '0')}`;
    setFiltros(prev => ({ ...prev, data: hoje, verMesInteiro: false }));
  }, []);

  const alternarVisualizacao = useCallback(() => {
    setVisualizacao(prev => (prev === 'agrupado' ? 'individual' : 'agrupado'));
  }, []);

  const separarGrupo = useCallback(() => {
    setVisualizacao('individual');
  }, []);

  const atualizarForm = useCallback((campo: keyof CreateCompraPayload, valor: any) => {
    setFormData(prev => ({ ...prev, [campo]: valor }));
  }, []);

  const addItem = useCallback((nomeArg?: string, qtdArg?: number, precoArg?: number) => {
    // Ignora chamadas acidentais com evento do DOM (ex.: onClick sem wrapper)
    const nomeInput = typeof nomeArg === 'string' ? nomeArg : undefined;
    const qtdInput = typeof qtdArg === 'number' ? qtdArg : undefined;
    const precoInput = typeof precoArg === 'number' ? precoArg : undefined;

    const nome = nomeInput !== undefined ? nomeInput : itemNome;
    const qtd = qtdInput !== undefined ? qtdInput : itemQtd;

    if (!nome) return;

    // Buscar produto no catalogo pelo nome para obter preco correto
    const produtoCatalogo = produtos.find((p: any) => p.nome === nome);

    // Preco: prioridade para precoArg, depois preco do catalogo, depois itemPreco
    const preco = precoInput !== undefined
      ? precoInput
      : (produtoCatalogo?.preco !== undefined ? Number(produtoCatalogo.preco) : itemPreco);

    setFormData(prev => ({ ...prev, itens: [...prev.itens, {
      nome,
      quantidade: qtd,
      precoUnitario: preco,
      unidade: 'un',
      productId: undefined, // produtos do catalogo local não são produtos do banco
    }] }));

    // Resetar nome e qtd, preservar preco para proximo item
    setItemNome('');
    setItemQtd(1);
  }, [itemNome, itemQtd, itemPreco, produtos]);

  const removeItem = useCallback((idx: number) => {
    setFormData(prev => ({ ...prev, itens: prev.itens.filter((_, i) => i !== idx) }));
  }, []);

  const salvarCompra = useCallback(() => {
    // Se houver um item pendente (produto selecionado mas nao adicionado), inclui automaticamente
    let payload = formData;
    if (itemNome.trim() || itemPreco > 0) {
      const nome = itemNome.trim() || 'Item';
      const produtoCatalogo = produtos.find((p: any) => p.nome === nome);
      const preco = produtoCatalogo?.preco !== undefined ? Number(produtoCatalogo.preco) : itemPreco;
      const item = {
        nome,
        quantidade: itemQtd > 0 ? itemQtd : 1,
        precoUnitario: preco,
        unidade: 'un',
      };
      payload = { ...formData, itens: [...(formData.itens || []), item] };
    }

    if (editandoId) {
      service.atualizar({ id: editandoId, payload });
    } else {
      service.criar(payload);
    }
    fecharModal();
  }, [editandoId, formData, itemNome, itemQtd, itemPreco, produtos, service, fecharModal]);

  const confirmarExclusao = useCallback((compra: Compra) => {
    setExclusaoPendente(compra);
  }, []);

  const cancelarExclusao = useCallback(() => {
    setExclusaoPendente(null);
  }, []);

  const confirmarEExcluir = useCallback(() => {
    if (exclusaoPendente) {
      service.excluir(exclusaoPendente.id);
      setExclusaoPendente(null);
    }
  }, [exclusaoPendente, service]);

  const excluirCompra = useCallback((id: string) => {
    service.excluir(id);
  }, [service]);

  /** 🗑️ Exclui UM item da compra; se ficar sem itens, exclui a compra inteira */
  const excluirItem = useCallback((compra: Compra, index: number) => {
    const restantes = (compra.itens || []).filter((_, i) => i !== index);
    if (restantes.length === 0) {
      service.excluir(compra.id);
      return;
    }
    service.atualizar({
      id: compra.id,
      payload: {
        itens: restantes.map(i => ({
          productId: i.productId || undefined,
          nome: i.nome,
          quantidade: i.quantidade,
          unidade: i.unidade,
          precoUnitario: i.precoUnitario,
        })),
      },
    });
  }, [service]);

  const abrirDetalhe = useCallback((compra: Compra) => {
    setDetalheCompra(compra);
    setDetalheGrupo(null);
  }, []);

  const abrirDetalheGrupo = useCallback((grupo: GrupoCompra) => {
    setDetalheGrupo(grupo);
    setDetalheCompra(null);
  }, []);

  const fecharDetalhe = useCallback(() => {
    setDetalheCompra(null);
    setDetalheGrupo(null);
  }, []);

  const confirmarExclusaoGrupo = useCallback((grupo: GrupoCompra) => {
    setExclusaoGrupoPendente(grupo);
  }, []);

  const cancelarExclusaoGrupo = useCallback(() => {
    setExclusaoGrupoPendente(null);
  }, []);

  const confirmarEExcluirGrupo = useCallback(() => {
    if (exclusaoGrupoPendente) {
      exclusaoGrupoPendente.compras.forEach(c => service.excluir(c.id));
      setExclusaoGrupoPendente(null);
      setDetalheGrupo(null);
    }
  }, [exclusaoGrupoPendente, service]);

  /** 💡 Compras candidatas a receber itens de uma nova compra
   *  (mesma data do form ou todas, para o usuário escolher o grupo). */
  const comprasParaAgrupar = useMemo(() => {
    const dataForm = (formData.dataCompra || '').slice(0, 10);
    return (service.data?.compras || []).filter((c: Compra) => {
      const d = (c.dataCompra || '').slice(0, 10);
      return !dataForm || d === dataForm;
    });
  }, [service.data, formData.dataCompra]);

  const selecionarGrupo = useCallback((id: string) => {
    setAgruparEmId(id);
    if (!id) return;
    const alvo = (service.data?.compras || []).find((c: Compra) => c.id === id);
    if (alvo) {
      const d = (alvo.dataCompra || '').slice(0, 10);
      if (d) setFormData(prev => ({ ...prev, dataCompra: d }));
    }
  }, [service.data]);

  const abrirInfo = useCallback(() => {
    setModalInfoAberto(true);
  }, []);

  const fecharInfo = useCallback(() => {
    setModalInfoAberto(false);
  }, []);

  function formatarValor(valor: number): string {
    return (valor || 0).toLocaleString('pt-BR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }

  function formatarData(data: string): string {
    if (!data) return '';
    const iso = data.includes('T') || data.includes(' ') ? data : `${data}T00:00:00`;
    const d = new Date(iso);
    if (isNaN(d.getTime())) return data;
    const dd = String(d.getDate()).padStart(2, '0');
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const yyyy = d.getFullYear();
    const temHora = data.includes('T') || /\d{2}:\d{2}/.test(data);
    if (!temHora) return `${dd}/${mm}/${yyyy}`;
    const hh = String(d.getHours()).padStart(2, '0');
    const mi = String(d.getMinutes()).padStart(2, '0');
    return `${dd}/${mm}/${yyyy} ${hh}:${mi}`;
  }

  function getStatusLabel(status: string): string {
    return STATUS_LABELS[status] || status;
  }

  function getStatusCor(status: string): string {
    return STATUS_CORES[status] || '#a0a0b0';
  }

  return {
    state: {
      data: service.data,
      isLoading: service.isLoading,
      filtros,
      modalAberto,
      editandoId,
      formData,
      comprasFiltradas,
      itensFiltrados,
      gruposFiltrados,
      visualizacao,
      isSaving: service.isSaving,
      exclusaoPendente,
      exclusaoGrupoPendente,
      detalheCompra,
      detalheGrupo,
      agruparEmId,
      comprasParaAgrupar,
      modalInfoAberto,
      itemNome,
      itemQtd,
      itemPreco,
      produtoBusca,
      produtosFiltrados,
      resumoFiltrado,
      showProductSelector,
      showLocalSelector,
      produtos,
      locais,
      contas,
    },
    actions: {
      abrirModalNovo,
      abrirModalEditar,
      fecharModal,
      atualizarFiltro,
      limparFiltros,
      filtrarHoje,
      salvarCompra,
      excluirCompra,
      excluirItem,
      atualizarForm,
      addItem,
      removeItem,
      confirmarExclusao,
      cancelarExclusao,
      confirmarEExcluir,
      confirmarExclusaoGrupo,
      cancelarExclusaoGrupo,
      confirmarEExcluirGrupo,
      abrirDetalhe,
      abrirDetalheGrupo,
      fecharDetalhe,
      alternarVisualizacao,
      separarGrupo,
      selecionarGrupo,
      abrirInfo,
      fecharInfo,
      setItemNome,
      setItemQtd,
      setItemPreco,
      setProdutoBusca,
      setShowProductSelector,
      setShowLocalSelector,
    },
    helpers: {
      formatarValor,
      formatarData,
      getStatusLabel,
      getStatusCor,
    },
    theme,
  };
}
