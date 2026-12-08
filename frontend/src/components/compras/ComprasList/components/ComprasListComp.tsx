'use client';

import { useState } from 'react';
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
  StyledGrupoItensPreview,
  StyledGrupoItemRow,
  StyledGrupoCompraRow,
  StyledViewToggle,
  StyledViewToggleBtn,
  StyledMesToggle,
} from '../styles/ComprasListStyles';

export default function ComprasListComp({
  comprasFiltradas,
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
}: ComprasListProps) {
  const [expandido, setExpandido] = useState<string | null>(null);
  const temFiltros = filtros.pesquisa || filtros.statusPagamento || filtros.data;
  const agrupado = visualizacao === 'agrupado';
  const lista = agrupado ? gruposFiltrados : [];

  return (
    <StyledCard>
      <StyledCardHeader>
        <StyledCardTitle>
          Lista de Compras ({agrupado ? gruposFiltrados.length : comprasFiltradas.length})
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

      {agrupado ? (
        lista.length === 0 ? (
          <StyledEmptyState>
            <StyledEmptyIcon>{'\u{1F4ED}'}</StyledEmptyIcon>
            <StyledEmptyTitle>Nenhuma compra encontrada</StyledEmptyTitle>
            <StyledEmptyText>
              {temFiltros
                ? 'Tente ajustar os filtros para encontrar compras.'
                : 'Comece cadastrando sua primeira compra.'}
            </StyledEmptyText>
          </StyledEmptyState>
        ) : (
          <StyledDespesasList>
            {lista.map(grupo => {
              const locais = [...new Set(grupo.compras.map(c => c.local).filter(Boolean))];
              const estaAberto = expandido === grupo.chave;
              return (
                <StyledGrupoItem key={grupo.chave}>
                  <StyledGrupoHeader>
                    <StyledDespesaIcon $color="#8b5cf6">{'\u{1F6D2}'}</StyledDespesaIcon>
                    <StyledDespesaInfo>
                      <StyledDespesaName>{formatarData(grupo.data)}</StyledDespesaName>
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

                  <StyledGrupoItensPreview>
                    {grupo.compras.flatMap(c => (c.itens || []).map(i => ({ ...i, compraId: c.id }))).slice(0, 6).map((i: any, idx: number) => (
                      <StyledGrupoItemRow key={idx}>
                        <span>{i.nome} {'\u00D7'}{i.quantidade}</span>
                        <span>R$ {formatarValor((i.precoUnitario || 0) * (i.quantidade || 0))}</span>
                      </StyledGrupoItemRow>
                    ))}
                    {grupo.totalItens > 6 && (
                      <StyledGrupoItemRow>
                        <span style={{ color: '#8b5cf6' }}>+{grupo.totalItens - 6} itens...</span>
                        <span />
                      </StyledGrupoItemRow>
                    )}
                  </StyledGrupoItensPreview>

                  {estaAberto && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                      {grupo.compras.map(c => (
                        <StyledGrupoCompraRow key={c.id}>
                          <span style={{ flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {c.local || 'Sem local'} {'\u2022'} {(c.itens || []).map(i => i.nome).join(', ')}
                          </span>
                          <span style={{ fontWeight: 600, whiteSpace: 'nowrap' }}>R$ {formatarValor(c.totalAmount)}</span>
                          <StyledDespesaActions>
                            <StyledIconButton title="Ver detalhes" onClick={() => onAbrirDetalhe(c)}>{'\u{1F441}\u{FE0F}'}</StyledIconButton>
                            <StyledIconButton title="Editar" onClick={() => onAbrirModalEditar(c)}>{'\u270F\u{FE0F}'}</StyledIconButton>
                            <StyledIconButton title="Excluir" $color="#ef4444" onClick={() => onConfirmarExclusao(c)}>{'\u{1F5D1}\u{FE0F}'}</StyledIconButton>
                          </StyledDespesaActions>
                        </StyledGrupoCompraRow>
                      ))}
                    </div>
                  )}

                  <StyledDespesaItemBottom>
                    <StyledDespesaActions>
                      <StyledIconButton
                        title={estaAberto ? 'Recolher itens' : 'Ver itens separados'}
                        onClick={() => setExpandido(estaAberto ? null : grupo.chave)}
                      >
                        {estaAberto ? '\u25B2' : '\u25BC'}
                      </StyledIconButton>
                      <StyledIconButton title="Ver detalhes do dia" onClick={() => onAbrirDetalheGrupo(grupo)}>
                        {'\u{1F441}\u{FE0F}'}
                      </StyledIconButton>
                      <StyledIconButton title="Separar em cartões individuais" onClick={onSepararGrupo}>
                        {'\u{1F5C3}\u{FE0F}'}
                      </StyledIconButton>
                      <StyledIconButton title="Excluir todas do dia" $color="#ef4444" onClick={() => onConfirmarExclusaoGrupo(grupo)}>
                        {'\u{1F5D1}\u{FE0F}'}
                      </StyledIconButton>
                    </StyledDespesaActions>
                    <StyledGrupoSub>
                      {grupo.compras.length} compra{grupo.compras.length > 1 ? 's' : ''}
                    </StyledGrupoSub>
                  </StyledDespesaItemBottom>
                </StyledGrupoItem>
              );
            })}
          </StyledDespesasList>
        )
      ) : comprasFiltradas.length === 0 ? (
        <StyledEmptyState>
          <StyledEmptyIcon>{'\u{1F4ED}'}</StyledEmptyIcon>
          <StyledEmptyTitle>Nenhuma compra encontrada</StyledEmptyTitle>
          <StyledEmptyText>
            {temFiltros
              ? 'Tente ajustar os filtros para encontrar compras.'
              : 'Comece cadastrando sua primeira compra.'}
          </StyledEmptyText>
        </StyledEmptyState>
      ) : (
        <StyledDespesasList>
          {comprasFiltradas.map((compra: any) => (
            <StyledDespesaItem key={compra.id}>
              <StyledDespesaItemTop>
                <StyledDespesaIcon $color="#8b5cf6">
                  {'\u{1F6D2}'}
                </StyledDespesaIcon>
                <StyledDespesaInfo>
                  <StyledDespesaName>{compra.local || 'Sem local'}</StyledDespesaName>
                  <StyledDespesaMeta>
                    <StyledDespesaCategory>{(compra.itens || []).map((i: any) => i.nome).join(', ') || 'Sem itens'}</StyledDespesaCategory>
                  </StyledDespesaMeta>
                  <StyledDespesaMeta>
                    <StyledDespesaAccount>{'\u2022'} {formatarData(compra.dataCompra)}</StyledDespesaAccount>
                    <StyledStatusBadge $color={getStatusCor(compra.statusPagamento)}>
                      {getStatusLabel(compra.statusPagamento)}
                    </StyledStatusBadge>
                  </StyledDespesaMeta>
                </StyledDespesaInfo>
                <StyledDespesaValue>R$ {formatarValor(compra.totalAmount)}</StyledDespesaValue>
              </StyledDespesaItemTop>
              <StyledDespesaItemBottom>
                <StyledDespesaActions>
                  <StyledIconButton title="Ver detalhes" onClick={() => onAbrirDetalhe(compra)}>
                    {'\u{1F441}\u{FE0F}'}
                  </StyledIconButton>
                  <StyledIconButton title="Editar" onClick={() => onAbrirModalEditar(compra)}>
                    {'\u270F\u{FE0F}'}
                  </StyledIconButton>
                  <StyledIconButton title="Excluir" $color="#ef4444" onClick={() => onConfirmarExclusao(compra)}>
                    {'\u{1F5D1}\u{FE0F}'}
                  </StyledIconButton>
                </StyledDespesaActions>
              </StyledDespesaItemBottom>
            </StyledDespesaItem>
          ))}
        </StyledDespesasList>
      )}
    </StyledCard>
  );
}
