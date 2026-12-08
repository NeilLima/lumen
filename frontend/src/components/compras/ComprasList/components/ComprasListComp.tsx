'use client';

import type { ComprasListProps } from '../types/ComprasListTypes';
import {
  StyledCard,
  StyledCardHeader,
  StyledCardTitle,
  StyledFilterBar,
  StyledSearchInput,
  StyledSelect,
  StyledDateInput,
  StyledDespesasList,
  StyledDespesaItem,
  StyledDespesaIcon,
  StyledDespesaInfo,
  StyledDespesaName,
  StyledDespesaMeta,
  StyledDespesaCategory,
  StyledDespesaAccount,
  StyledDespesaValue,
  StyledDespesaItemTop,
  StyledDespesaItemBottom,
  StyledDespesaActions,
  StyledButton,
  StyledIconButton,
  StyledStatusBadge,
  StyledEmptyState,
  StyledEmptyIcon,
  StyledEmptyTitle,
  StyledEmptyText,
  StyledGrupoItem,
  StyledGrupoHeader,
  StyledGrupoTitle,
  StyledGrupoSub,
  StyledViewToggle,
  StyledViewToggleBtn,
  StyledMesToggle,
} from '../styles/ComprasListStyles';

export default function ComprasListComp({
  comprasFiltradas,
  itensFiltrados,
  gruposFiltrados,
  visualizacao,
  filtros,
  formatarValor,
  formatarData,
  getStatusCor,
  getStatusLabel,
  onAtualizarFiltro,
  onLimparFiltros,
  onFiltrarHoje,
  onAlternarVisualizacao,
  onAbrirDetalhe,
  onAbrirDetalheGrupo,
  onAbrirModalEditar,
  onConfirmarExclusao,
  onConfirmarExclusaoGrupo,
  onSepararGrupo,
  onExcluirItem,
}: ComprasListProps) {
  const temFiltros = filtros.pesquisa || filtros.statusPagamento || filtros.data;
  const agrupado = visualizacao === 'agrupado';
  const vazio = agrupado ? gruposFiltrados.length === 0 : itensFiltrados.length === 0;

  return (
    <StyledCard>
      <StyledCardHeader>
        <StyledCardTitle>
          Lista de Compras ({agrupado ? gruposFiltrados.length : itensFiltrados.length})
        </StyledCardTitle>
        <StyledViewToggle>
          <StyledViewToggleBtn $active={agrupado} onClick={agrupado ? undefined : onAlternarVisualizacao}>
            {'\u{1F5C3}\u{FE0F}'} Agrupado
          </StyledViewToggleBtn>
          <StyledViewToggleBtn $active={!agrupado} onClick={agrupado ? onAlternarVisualizacao : undefined}>
            {'\u{1F4CB}'} Individual
          </StyledViewToggleBtn>
        </StyledViewToggle>
        {temFiltros && (
          <StyledButton $variant="ghost" onClick={onLimparFiltros}>
            Limpar filtros
          </StyledButton>
        )}
      </StyledCardHeader>

      <StyledFilterBar>
        <StyledSearchInput
          type="text"
          placeholder={'\u{1F50D} Pesquisar compras...'}
          value={filtros.pesquisa}
          onChange={e => onAtualizarFiltro('pesquisa', e.target.value)}
        />
        <StyledSelect
          value={filtros.statusPagamento}
          onChange={e => onAtualizarFiltro('statusPagamento', e.target.value)}
        >
          <option value="">Todos status</option>
          <option value="pago">Pago</option>
          <option value="pendente">Pendente</option>
        </StyledSelect>
        <StyledDateInput
          type="date"
          value={filtros.data}
          onChange={e => onAtualizarFiltro('data', e.target.value)}
          title="Data da compra"
          data-testid="filtro-data"
        />
        <StyledMesToggle
          $active={filtros.verMesInteiro}
          onClick={() => onAtualizarFiltro('verMesInteiro', !filtros.verMesInteiro)}
          title="Mostrar todas as compras do mês da data selecionada"
          data-testid="filtro-mes-inteiro"
        >
          {'\u{1F4C5}'} Mês inteiro
        </StyledMesToggle>
        <StyledButton $variant="ghost" onClick={onFiltrarHoje} data-testid="filtro-hoje">
          {'\u{1F4C5}'} Hoje
        </StyledButton>
      </StyledFilterBar>

      {vazio ? (
        <StyledEmptyState>
          <StyledEmptyIcon>{'\u{1F4ED}'}</StyledEmptyIcon>
          <StyledEmptyTitle>Nenhuma compra encontrada</StyledEmptyTitle>
          <StyledEmptyText>
            {temFiltros
              ? 'Tente ajustar os filtros para encontrar compras.'
              : 'Comece cadastrando sua primeira compra.'}
          </StyledEmptyText>
        </StyledEmptyState>
      ) : agrupado ? (
        <StyledDespesasList>
          {gruposFiltrados.map(grupo => {
            const locais = [...new Set(grupo.compras.map(c => c.local).filter(Boolean))];
            return (
              <StyledGrupoItem key={grupo.chave}>
                <StyledGrupoHeader>
                  <StyledDespesaIcon $color="#8b5cf6">{'\u{1F6D2}'}</StyledDespesaIcon>
                  <StyledDespesaInfo>
                    <StyledGrupoTitle>{formatarData(grupo.data)}</StyledGrupoTitle>
                    <StyledDespesaMeta>
                      <StyledDespesaCategory>
                        {grupo.compras.length} compra{grupo.compras.length > 1 ? 's' : ''} {'\u2022'} {grupo.totalItens} item{grupo.totalItens !== 1 ? 'ns' : ''}
                      </StyledDespesaCategory>
                    </StyledDespesaMeta>
                    <StyledDespesaMeta>
                      <StyledDespesaAccount>{'\u2022'} {locais.join(', ') || 'Sem local'}</StyledDespesaAccount>
                    </StyledDespesaMeta>
                  </StyledDespesaInfo>
                  <StyledDespesaValue>R$ {formatarValor(grupo.total)}</StyledDespesaValue>
                </StyledGrupoHeader>

                <StyledDespesaItemBottom>
                  <StyledDespesaActions>
                    <StyledIconButton title="Ver detalhes do dia" onClick={() => onAbrirDetalheGrupo(grupo)}>
                      {'\u{1F441}\u{FE0F}'}
                    </StyledIconButton>
                    <StyledIconButton title="Separar em itens individuais" onClick={onSepararGrupo}>
                      {'\u{1F4CB}'}
                    </StyledIconButton>
                    <StyledIconButton title="Excluir todas do dia" $color="#ef4444" onClick={() => onConfirmarExclusaoGrupo(grupo)}>
                      {'\u{1F5D1}\u{FE0F}'}
                    </StyledIconButton>
                  </StyledDespesaActions>
                  <StyledGrupoSub>Toque no olho para ver os itens</StyledGrupoSub>
                </StyledDespesaItemBottom>
              </StyledGrupoItem>
            );
          })}
        </StyledDespesasList>
      ) : (
        <StyledDespesasList>
          {itensFiltrados.map(({ key, compra, item, index }) => {
            const subtotal = (item.precoUnitario || 0) * (item.quantidade || 0);
            return (
              <StyledDespesaItem key={key}>
                <StyledDespesaItemTop>
                  <StyledDespesaIcon $color="#8b5cf6">
                    {'\u{1F6D2}'}
                  </StyledDespesaIcon>
                  <StyledDespesaInfo>
                    <StyledDespesaName>{item.nome || 'Item'}</StyledDespesaName>
                    <StyledDespesaMeta>
                      <StyledDespesaCategory>
                        {item.quantidade}{item.unidade ? ` ${item.unidade}` : ''} {'\u00D7'} R$ {formatarValor(item.precoUnitario)}
                      </StyledDespesaCategory>
                    </StyledDespesaMeta>
                    <StyledDespesaMeta>
                      <StyledDespesaAccount>
                        {'\u2022'} {compra.local || 'Sem local'} {'\u2022'} {formatarData(compra.dataCompra)}
                      </StyledDespesaAccount>
                      <StyledStatusBadge $color={getStatusCor(compra.statusPagamento)}>
                        {getStatusLabel(compra.statusPagamento)}
                      </StyledStatusBadge>
                    </StyledDespesaMeta>
                  </StyledDespesaInfo>
                  <StyledDespesaValue>R$ {formatarValor(subtotal)}</StyledDespesaValue>
                </StyledDespesaItemTop>
                <StyledDespesaItemBottom>
                  <StyledDespesaActions>
                    <StyledIconButton title="Ver detalhes da compra" onClick={() => onAbrirDetalhe(compra)}>
                      {'\u{1F441}\u{FE0F}'}
                    </StyledIconButton>
                    <StyledIconButton title="Editar compra" onClick={() => onAbrirModalEditar(compra)}>
                      {'\u270F\u{FE0F}'}
                    </StyledIconButton>
                    <StyledIconButton title="Excluir item" $color="#ef4444" onClick={() => onExcluirItem(compra, index)}>
                      {'\u{1F5D1}\u{FE0F}'}
                    </StyledIconButton>
                  </StyledDespesaActions>
                </StyledDespesaItemBottom>
              </StyledDespesaItem>
            );
          })}
        </StyledDespesasList>
      )}
    </StyledCard>
  );
}
