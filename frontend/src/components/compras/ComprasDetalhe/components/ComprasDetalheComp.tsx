'use client';

import type { ComprasDetalheProps } from '../types/ComprasDetalheTypes';
import {
  StyledDetalheOverlay,
  StyledDetalheModal,
  StyledModalHeader,
  StyledModalTitle,
  StyledModalClose,
  StyledDetalheHeader,
  StyledDetalheIcon,
  StyledDetalheNome,
  StyledDetalheGrid,
  StyledDetalheItem,
  StyledDetalheLabel,
  StyledDetalheValue,
  StyledStatusBadge,
  StyledModalActions,
  StyledButton,
  StyledItensLista,
  StyledItemRow,
  StyledItemNome,
  StyledItemMeta,
  StyledItemValor,
  StyledGrupoSecao,
  StyledGrupoSecaoTitulo,
} from '../styles/ComprasDetalheStyles';

export default function ComprasDetalheComp({
  detalheCompra,
  detalheGrupo,
  formatarValor,
  formatarData,
  getStatusCor,
  getStatusLabel,
  onFecharDetalhe,
  onEditar,
}: ComprasDetalheProps) {
  const visivel = !!(detalheCompra || detalheGrupo);

  return (
    <StyledDetalheOverlay $visible={visivel} onClick={onFecharDetalhe}>
      <StyledDetalheModal onClick={e => e.stopPropagation()}>
        <StyledModalHeader>
          <StyledModalTitle>
            {detalheGrupo ? `Compras de ${formatarData(detalheGrupo.data)}` : 'Detalhes da Compra'}
          </StyledModalTitle>
          <StyledModalClose onClick={onFecharDetalhe}>?</StyledModalClose>
        </StyledModalHeader>

        {detalheGrupo && (
          <>
            <StyledDetalheGrid>
              <StyledDetalheItem>
                <StyledDetalheLabel>Total do dia</StyledDetalheLabel>
                <StyledDetalheValue>R$ {formatarValor(detalheGrupo.total)}</StyledDetalheValue>
              </StyledDetalheItem>
              <StyledDetalheItem>
                <StyledDetalheLabel>Compras</StyledDetalheLabel>
                <StyledDetalheValue>{detalheGrupo.compras.length}</StyledDetalheValue>
              </StyledDetalheItem>
              <StyledDetalheItem>
                <StyledDetalheLabel>Itens</StyledDetalheLabel>
                <StyledDetalheValue>{detalheGrupo.totalItens}</StyledDetalheValue>
              </StyledDetalheItem>
            </StyledDetalheGrid>

            {detalheGrupo.compras.map(c => (
              <StyledGrupoSecao key={c.id}>
                <StyledGrupoSecaoTitulo>
                  <span>{c.local || 'Sem local'}</span>
                  <StyledStatusBadge $color={getStatusCor(c.statusPagamento)}>
                    {getStatusLabel(c.statusPagamento)}
                  </StyledStatusBadge>
                </StyledGrupoSecaoTitulo>
                <StyledItensLista>
                  {(c.itens || []).map((i: any) => (
                    <StyledItemRow key={i.id || `${c.id}-${i.nome}`}>
                      <StyledItemNome>{i.nome}</StyledItemNome>
                      <StyledItemMeta>
                        {i.quantidade}{i.unidade ? ` ${i.unidade}` : ''} {'\u00D7'} R$ {formatarValor(i.precoUnitario)}
                      </StyledItemMeta>
                      <StyledItemValor>R$ {formatarValor((i.precoUnitario || 0) * (i.quantidade || 0))}</StyledItemValor>
                    </StyledItemRow>
                  ))}
                </StyledItensLista>
              </StyledGrupoSecao>
            ))}

            <StyledModalActions>
              <StyledButton $variant="secondary" onClick={onFecharDetalhe}>
                Fechar
              </StyledButton>
            </StyledModalActions>
          </>
        )}

        {!detalheGrupo && detalheCompra && (
          <>
            <StyledDetalheHeader>
              <StyledDetalheIcon $color="#8b5cf6">{'\u{1F6D2}'}</StyledDetalheIcon>
              <StyledDetalheNome>{detalheCompra.local || 'Sem local'}</StyledDetalheNome>
            </StyledDetalheHeader>

            <StyledDetalheGrid>
              <StyledDetalheItem>
                <StyledDetalheLabel>Total</StyledDetalheLabel>
                <StyledDetalheValue>R$ {formatarValor(detalheCompra.totalAmount)}</StyledDetalheValue>
              </StyledDetalheItem>

              <StyledDetalheItem>
                <StyledDetalheLabel>Status</StyledDetalheLabel>
                <StyledStatusBadge $color={getStatusCor(detalheCompra.statusPagamento)}>
                  {getStatusLabel(detalheCompra.statusPagamento)}
                </StyledStatusBadge>
              </StyledDetalheItem>

              <StyledDetalheItem>
                <StyledDetalheLabel>Data</StyledDetalheLabel>
                <StyledDetalheValue>{formatarData(detalheCompra.dataCompra)}</StyledDetalheValue>
              </StyledDetalheItem>

              <StyledDetalheItem>
                <StyledDetalheLabel>Parcelas</StyledDetalheLabel>
                <StyledDetalheValue>{detalheCompra.parcels}x ({detalheCompra.parcelasPagas} pagas)</StyledDetalheValue>
              </StyledDetalheItem>
            </StyledDetalheGrid>

            <StyledDetalheLabel style={{ display: 'block', marginBottom: 8 }}>Itens</StyledDetalheLabel>
            <StyledItensLista>
              {(detalheCompra.itens || []).map((i: any) => (
                <StyledItemRow key={i.id || i.nome}>
                  <StyledItemNome>{i.nome}</StyledItemNome>
                  <StyledItemMeta>
                    {i.quantidade}{i.unidade ? ` ${i.unidade}` : ''} {'\u00D7'} R$ {formatarValor(i.precoUnitario)}
                  </StyledItemMeta>
                  <StyledItemValor>R$ {formatarValor((i.precoUnitario || 0) * (i.quantidade || 0))}</StyledItemValor>
                </StyledItemRow>
              ))}
            </StyledItensLista>

            <StyledModalActions>
              <StyledButton $variant="secondary" onClick={onFecharDetalhe}>
                Fechar
              </StyledButton>
              <StyledButton $variant="primary" onClick={() => onEditar(detalheCompra)}>
                Editar
              </StyledButton>
            </StyledModalActions>
          </>
        )}
      </StyledDetalheModal>
    </StyledDetalheOverlay>
  );
}
