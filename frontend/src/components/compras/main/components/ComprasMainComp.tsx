'use client';

import SidebarComp from '@/shared/sidebar/components/SidebarComp';
import HeaderComp from '@/shared/header/components/HeaderComp';
import ComprasHeaderComp from '../../ComprasHeader/components/ComprasHeaderComp';
import ComprasResumoComp from '../../ComprasResumo/components/ComprasResumoComp';
import ComprasListComp from '../../ComprasList/components/ComprasListComp';
import ComprasModalComp from '../../ComprasModal/components/ComprasModalComp';
import ComprasDetalheComp from '../../ComprasDetalhe/components/ComprasDetalheComp';
import ComprasConfirmComp from '../../ComprasConfirm/components/ComprasConfirmComp';
import ComprasInfoComp from '../../ComprasInfo/components/ComprasInfoComp';
import { useComprasMain } from '../utils/ComprasMainUtils';
import {
  StyledComprasLayout,
  StyledComprasMainContent,
  StyledHamburgerButton,
  StyledOverlay,
  StyledComprasContainer,
  StyledLoading,
} from '../styles/ComprasMainStyles';

export default function ComprasMainComp() {
  const { state, actions, helpers } = useComprasMain();

  if (state.isLoading) {
    return (
      <StyledComprasLayout>
        <StyledComprasMainContent>
          <StyledComprasContainer>
            <StyledLoading>Carregando compras...</StyledLoading>
          </StyledComprasContainer>
        </StyledComprasMainContent>
      </StyledComprasLayout>
    );
  }

  if (!state.data) return null;

  return (
    <StyledComprasLayout>
      <StyledHamburgerButton onClick={actions.toggleSidebar}>
        {'\u2630'}
      </StyledHamburgerButton>
      <StyledOverlay $visible={state.sidebarOpen} onClick={actions.closeSidebar} />
      <SidebarComp $isOpen={state.sidebarOpen} />
      <StyledComprasMainContent>
        <HeaderComp />
        <StyledComprasContainer>
          <ComprasHeaderComp
            onAbrirInfo={actions.abrirInfo}
            onAbrirModalNovo={actions.abrirModalNovo}
          />

          <ComprasResumoComp
            resumo={state.resumoFiltrado}
            formatarValor={helpers.formatarValor}
          />

          <ComprasListComp
            comprasFiltradas={state.comprasFiltradas}
            itensFiltrados={state.itensFiltrados}
            gruposFiltrados={state.gruposFiltrados}
            visualizacao={state.visualizacao}
            filtros={state.filtros}
            data={state.data}
            formatarValor={helpers.formatarValor}
            formatarData={helpers.formatarData}
            getStatusCor={helpers.getStatusCor}
            getStatusLabel={helpers.getStatusLabel}
            onAtualizarFiltro={actions.atualizarFiltro}
            onLimparFiltros={actions.limparFiltros}
            onFiltrarHoje={actions.filtrarHoje}
            onAlternarVisualizacao={actions.alternarVisualizacao}
            onAbrirDetalhe={actions.abrirDetalhe}
            onAbrirDetalheGrupo={actions.abrirDetalheGrupo}
            onAbrirModalEditar={actions.abrirModalEditar}
            onConfirmarExclusao={actions.confirmarExclusao}
            onConfirmarExclusaoGrupo={actions.confirmarExclusaoGrupo}
            onSepararGrupo={actions.separarGrupo}
            onExcluirItem={actions.excluirItem}
          />

          <ComprasModalComp
            modalAberto={state.modalAberto}
            editandoId={state.editandoId}
            formData={state.formData}
            data={state.data}
            itemNome={state.itemNome}
            itemQtd={state.itemQtd}
            itemPreco={state.itemPreco}
            showProductSelector={state.showProductSelector}
            showLocalSelector={state.showLocalSelector}
            onFecharModal={actions.fecharModal}
            onAtualizarForm={actions.atualizarForm}
            onSalvarCompra={actions.salvarCompra}
            onAddItem={actions.addItem}
            onRemoveItem={actions.removeItem}
            onSetItemNome={actions.setItemNome}
            onSetItemQtd={actions.setItemQtd}
            onSetItemPreco={actions.setItemPreco}
            onSetShowProductSelector={actions.setShowProductSelector}
            onSetShowLocalSelector={actions.setShowLocalSelector}
            produtoBusca={state.produtoBusca}
            produtosFiltrados={state.produtosFiltrados}
            onSetProdutoBusca={actions.setProdutoBusca}
            onSelectProduct={(p: any) => { 
  actions.setItemNome(p.nome || ''); 
  actions.setItemPreco(Number(p.preco || 0)); 
  actions.setProdutoBusca('');
}}
            onSelectLocal={(local: string) => { actions.atualizarForm('local', local); actions.setShowLocalSelector(false); }}
            produtos={state.produtos}
            locais={state.locais}
            contas={state.contas}
            total={state.formData.itens.reduce((a: number, i: any) => a + i.quantidade * i.precoUnitario, 0)}
            comprasParaAgrupar={state.comprasParaAgrupar}
            agruparEmId={state.agruparEmId}
            onSelecionarGrupo={actions.selecionarGrupo}
          />

          <ComprasDetalheComp
            detalheCompra={state.detalheCompra}
            detalheGrupo={state.detalheGrupo}
            formatarValor={helpers.formatarValor}
            formatarData={helpers.formatarData}
            getStatusCor={helpers.getStatusCor}
            getStatusLabel={helpers.getStatusLabel}
            onFecharDetalhe={actions.fecharDetalhe}
            onEditar={actions.handleEditarFromDetalhe}
          />

          <ComprasConfirmComp
            exclusaoPendente={state.exclusaoPendente}
            exclusaoGrupo={state.exclusaoGrupoPendente}
            formatarValor={helpers.formatarValor}
            formatarData={helpers.formatarData}
            onCancelarExclusao={actions.cancelarExclusao}
            onConfirmarEExcluir={actions.confirmarEExcluir}
            onCancelarExclusaoGrupo={actions.cancelarExclusaoGrupo}
            onConfirmarEExcluirGrupo={actions.confirmarEExcluirGrupo}
          />

          <ComprasInfoComp
            modalInfoAberto={state.modalInfoAberto}
            onFecharInfo={actions.fecharInfo}
          />
        </StyledComprasContainer>
      </StyledComprasMainContent>
    </StyledComprasLayout>
  );
}

