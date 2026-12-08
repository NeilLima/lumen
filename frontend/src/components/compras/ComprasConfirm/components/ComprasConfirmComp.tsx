'use client';

import type { ComprasConfirmProps } from '../types/ComprasConfirmTypes';
import {
  StyledConfirmOverlay,
  StyledConfirmModal,
  StyledConfirmTitle,
  StyledConfirmText,
  StyledConfirmActions,
  StyledButton,
} from '../styles/ComprasConfirmStyles';

export default function ComprasConfirmComp({ exclusaoPendente, exclusaoGrupo, formatarData, onCancelarExclusao, onConfirmarEExcluir, onCancelarExclusaoGrupo, onConfirmarEExcluirGrupo }: ComprasConfirmProps) {
  const grupoVisivel = !!exclusaoGrupo;
  const visivel = !!exclusaoPendente || grupoVisivel;

  return (
    <StyledConfirmOverlay $visible={visivel} onClick={grupoVisivel ? onCancelarExclusaoGrupo : onCancelarExclusao}>
      <StyledConfirmModal onClick={e => e.stopPropagation()}>
        {grupoVisivel && exclusaoGrupo ? (
          <>
            <StyledConfirmTitle>Excluir compras do dia?</StyledConfirmTitle>
            <StyledConfirmText>
              Deseja excluir todas as {exclusaoGrupo.compras.length} compras de{' '}
              {formatarData ? formatarData(exclusaoGrupo.data) : exclusaoGrupo.data}?
            </StyledConfirmText>
            <StyledConfirmActions>
              <StyledButton $variant="secondary" onClick={onCancelarExclusaoGrupo}>Cancelar</StyledButton>
              <StyledButton $variant="danger" onClick={onConfirmarEExcluirGrupo}>Excluir todas</StyledButton>
            </StyledConfirmActions>
          </>
        ) : (
          <>
            <StyledConfirmTitle>Excluir compra?</StyledConfirmTitle>
            <StyledConfirmText>
              {exclusaoPendente ? 'Deseja excluir "' + (exclusaoPendente.local || 'compra') + '"?' : ''}
            </StyledConfirmText>
            <StyledConfirmActions>
              <StyledButton $variant="secondary" onClick={onCancelarExclusao}>Cancelar</StyledButton>
              <StyledButton $variant="danger" onClick={onConfirmarEExcluir}>Excluir</StyledButton>
            </StyledConfirmActions>
          </>
        )}
      </StyledConfirmModal>
    </StyledConfirmOverlay>
  );
}
