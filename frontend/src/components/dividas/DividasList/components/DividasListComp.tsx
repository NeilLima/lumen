'use client';

import type { DividasListProps } from '../types/DividasListTypes';
import {
  StyledCard,
  StyledCardHeader,
  StyledCardTitle,
  StyledFilterBar,
  StyledSearchInput,
  StyledSelect,
  StyledDateInput,
  StyledMesToggle,
  StyledDividasGrid,
  StyledDividaItem,
  StyledDividaItemHeader,
  StyledDividaIcon,
  StyledDividaInfo,
  StyledDividaName,
  StyledDividaTipo,
  StyledStatusBadge,
  StyledProgressBar,
  StyledProgressTrack,
  StyledProgressFill,
  StyledProgressPct,
  StyledDividaValues,
  StyledDividaAmount,
  StyledDividaLabel,
  StyledDividaActions,
  StyledButton,
  StyledIconButton,
  StyledEmptyState,
  StyledEmptyIcon,
  StyledEmptyTitle,
  StyledEmptyText,
  StyledGrupoCard,
  StyledGrupoHeader,
  StyledGrupoTitle,
  StyledGrupoSub,
  StyledGrupoRows,
  StyledGrupoRow,
  StyledGrupoRowNome,
} from '../styles/DividasListStyles';

export default function DividasListComp({
  dividasFiltradas,
  dividasGrupos,
  agrupamento,
  filtros,
  formatarValor,
  formatarData,
  getSituacaoLabel,
  getSituacaoCor,
  getTipoLabel,
  calcularProgresso,
  onAtualizarFiltro,
  onLimparFiltros,
  onSetAgrupamento,
  onQuitarDivida,
  onQuitarGrupo,
  onAbrirDetalhe,
  onAbrirModalEditar,
  onConfirmarExclusao,
}: DividasListProps) {
  const temFiltros = filtros.pesquisa || filtros.situacao || filtros.tipo || filtros.data;
  const agrupado = agrupamento !== 'individual';
  const listaVazia = agrupado ? dividasGrupos.length === 0 : dividasFiltradas.length === 0;

  const acoesDivida = (d: any) => (
    <StyledDividaActions>
      {d.situacao !== 'quitada' && (
        <StyledIconButton title="Quitar dívida" $color="#10b981" onClick={() => onQuitarDivida(d.id)}>
          {'\u2714\u{FE0F}'}
        </StyledIconButton>
      )}
      <StyledIconButton title="Ver detalhes" onClick={() => onAbrirDetalhe(d)}>
        {'\u{1F441}\u{FE0F}'}
      </StyledIconButton>
      <StyledIconButton title="Editar" onClick={() => onAbrirModalEditar(d)}>
        {'\u270F\u{FE0F}'}
      </StyledIconButton>
      <StyledIconButton title="Excluir" $color="#ef4444" onClick={() => onConfirmarExclusao(d)}>
        {'\u{1F5D1}\u{FE0F}'}
      </StyledIconButton>
    </StyledDividaActions>
  );

  return (
    <StyledCard>
      <StyledCardHeader>
        <StyledCardTitle>
          Lista de Dívidas ({agrupado ? dividasGrupos.length : dividasFiltradas.length})
        </StyledCardTitle>
        <StyledSelect
          value={agrupamento}
          onChange={e => onSetAgrupamento(e.target.value as any)}
          title="Agrupar dívidas"
          data-testid="dividas-agrupamento"
          style={{ minWidth: 150 }}
        >
          <option value="individual">Individual</option>
          <option value="dia">Agrupar por dia</option>
          <option value="mes">Agrupar por mês</option>
        </StyledSelect>
        {temFiltros && (
          <StyledButton $variant="ghost" onClick={onLimparFiltros}>
            Limpar filtros
          </StyledButton>
        )}
      </StyledCardHeader>

      <StyledFilterBar>
        <StyledSearchInput
          type="text"
          placeholder="🔍 Pesquisar dívidas..."
          value={filtros.pesquisa}
          onChange={e => onAtualizarFiltro('pesquisa', e.target.value)}
        />
        <StyledSelect
          value={filtros.situacao}
          onChange={e => onAtualizarFiltro('situacao', e.target.value)}
        >
          <option value="">Todas situações</option>
          <option value="em_dia">Em Dia</option>
          <option value="atrasada">Atrasada</option>
          <option value="quitada">Quitada</option>
        </StyledSelect>
        <StyledSelect
          value={filtros.tipo}
          onChange={e => onAtualizarFiltro('tipo', e.target.value)}
        >
          <option value="">Todos tipos</option>
          <option value="pessoa">Pessoa</option>
          <option value="empresa">Empresa</option>
          <option value="banco">Banco</option>
        </StyledSelect>
        <StyledDateInput
          type="date"
          value={filtros.data}
          onChange={e => onAtualizarFiltro('data', e.target.value)}
          title="Data de vencimento"
          data-testid="dividas-filtro-data"
        />
        <StyledMesToggle
          $active={filtros.verMesInteiro}
          onClick={() => onAtualizarFiltro('verMesInteiro', !filtros.verMesInteiro)}
          title="Mostrar todas as dívidas do mês da data selecionada"
          data-testid="dividas-filtro-mes"
        >
          {'\u{1F4C5}'} Mês inteiro
        </StyledMesToggle>
      </StyledFilterBar>

      {listaVazia ? (
        <StyledEmptyState>
          <StyledEmptyIcon>📭</StyledEmptyIcon>
          <StyledEmptyTitle>Nenhuma dívida encontrada</StyledEmptyTitle>
          <StyledEmptyText>
            {temFiltros
              ? 'Tente ajustar os filtros para encontrar dívidas.'
              : 'Comece cadastrando sua primeira dívida.'}
          </StyledEmptyText>
        </StyledEmptyState>
      ) : agrupado ? (
        <StyledDividasGrid>
          {dividasGrupos.map(g => {
            const pendentes = g.dividas.filter(d => d.situacao !== 'quitada');
            return (
              <StyledGrupoCard key={g.chave}>
                <StyledGrupoHeader>
                  <div>
                    <StyledGrupoTitle>{g.rotulo}</StyledGrupoTitle>
                    <StyledGrupoSub>
                      {g.dividas.length} dívida{g.dividas.length > 1 ? 's' : ''}
                      {g.totalAtrasado > 0 ? ` {'\u2022'} atrasado: R$ ${formatarValor(g.totalAtrasado)}` : ''}
                    </StyledGrupoSub>
                  </div>
                  <StyledDividaAmount style={{ fontSize: 16 }}>R$ {formatarValor(g.totalValor)}</StyledDividaAmount>
                </StyledGrupoHeader>

                <StyledGrupoRows>
                  {g.dividas.map(d => (
                    <StyledGrupoRow key={d.id}>
                      <StyledGrupoRowNome>{d.nome}</StyledGrupoRowNome>
                      <StyledStatusBadge $color={getSituacaoCor(d.situacao)}>
                        {getSituacaoLabel(d.situacao)}
                      </StyledStatusBadge>
                      <span style={{ fontWeight: 600, whiteSpace: 'nowrap' }}>R$ {formatarValor(d.valor)}</span>
                      <StyledIconButton title="Ver detalhes" onClick={() => onAbrirDetalhe(d)}>
                        {'\u{1F441}\u{FE0F}'}
                      </StyledIconButton>
                      <StyledIconButton title="Excluir" $color="#ef4444" onClick={() => onConfirmarExclusao(d)}>
                        {'\u{1F5D1}\u{FE0F}'}
                      </StyledIconButton>
                    </StyledGrupoRow>
                  ))}
                </StyledGrupoRows>

                {pendentes.length > 0 && (
                  <StyledDividaActions style={{ marginTop: 10, justifyContent: 'flex-end' }}>
                    <StyledButton $variant="secondary" onClick={() => onQuitarGrupo(pendentes)}>
                      {'\u2714\u{FE0F}'} Quitar tudo ({pendentes.length})
                    </StyledButton>
                  </StyledDividaActions>
                )}
              </StyledGrupoCard>
            );
          })}
        </StyledDividasGrid>
      ) : (
        <StyledDividasGrid>
          {dividasFiltradas.map(d => {
            const pct = calcularProgresso(d.parcelasPagas, d.parcelas);
            const cor = d.situacao === 'quitada' ? '#10b981' : d.situacao === 'atrasada' ? '#ef4444' : '#3b82f6';
            return (
              <StyledDividaItem key={d.id}>
                <StyledDividaItemHeader>
                  <StyledDividaIcon $color={d.categoriaCor}>
                    {d.categoriaIcone}
                  </StyledDividaIcon>
                  <StyledDividaInfo>
                    <StyledDividaName>{d.nome}</StyledDividaName>
                    <StyledDividaTipo>{getTipoLabel(d.tipo)}</StyledDividaTipo>
                  </StyledDividaInfo>
                  <StyledStatusBadge $color={getSituacaoCor(d.situacao)}>
                    {getSituacaoLabel(d.situacao)}
                  </StyledStatusBadge>
                </StyledDividaItemHeader>

                <StyledProgressBar>
                  <StyledProgressTrack>
                    <StyledProgressFill $pct={pct} $color={cor} />
                  </StyledProgressTrack>
                  <StyledProgressPct>{pct}%</StyledProgressPct>
                </StyledProgressBar>

                <StyledDividaValues>
                  <div>
                    <StyledDividaLabel>Valor</StyledDividaLabel>
                    <StyledDividaAmount>R$ {formatarValor(d.valor)}</StyledDividaAmount>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <StyledDividaLabel>Vencimento</StyledDividaLabel>
                    <StyledDividaAmount>{formatarData(d.dataVencimento)}</StyledDividaAmount>
                  </div>
                </StyledDividaValues>

                {acoesDivida(d)}
              </StyledDividaItem>
            );
          })}
        </StyledDividasGrid>
      )}
    </StyledCard>
  );
}
