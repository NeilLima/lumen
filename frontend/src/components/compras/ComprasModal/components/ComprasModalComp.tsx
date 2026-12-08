'use client';

import type { ComprasModalProps } from '../types/ComprasModalTypes';
import type { ContaOpcao } from '../../main/types/ComprasTypes';
import {
  StyledModalOverlay,
  StyledModal,
  StyledModalHeader,
  StyledModalTitle,
  StyledModalClose,
  StyledForm,
  StyledFormGroup,
  StyledFormRow,
  StyledLabel,
  StyledInput,
  StyledFormSelect,
  StyledModalActions,
  StyledButton,
  StyledProductSearchBox,
  StyledProductResults,
  StyledProductOption,
  StyledProductOptionPrice,
  StyledProductEmpty,
} from '../styles/ComprasModalStyles';

export default function ComprasModalComp({
  modalAberto,
  editandoId,
  formData,
  itemNome,
  itemQtd,
  itemPreco,
  produtos,
  locais,
  contas,
  produtoBusca,
  produtosFiltrados,
  onSetProdutoBusca,
  onFecharModal,
  onAtualizarForm,
  onSalvarCompra,
  onAddItem,
  onRemoveItem,
  onSetItemNome,
  onSetItemQtd,
  onSetItemPreco,
  onSelectProduct,
  onSelectLocal,
  total,
  comprasParaAgrupar,
  agruparEmId,
  onSelecionarGrupo,
}: ComprasModalProps) {
  return (
    <StyledModalOverlay $visible={modalAberto} onClick={onFecharModal}>
      <StyledModal onClick={e => e.stopPropagation()}>
        <StyledModalHeader>
          <StyledModalTitle>{editandoId ? 'Editar Compra' : 'Nova Compra'}</StyledModalTitle>
          <StyledModalClose onClick={onFecharModal}>{'\u2715'}</StyledModalClose>
        </StyledModalHeader>

        <StyledForm>
          <StyledFormGroup>
            <StyledLabel>Local *</StyledLabel>
            <StyledFormRow>
              <StyledInput
                type="text"
                placeholder="Digite o local..."
                value={formData.local || ''}
                onChange={e => onAtualizarForm('local', e.target.value)}
              />
              <StyledFormSelect
                value=""
                onChange={e => {
                  const local = e.target.value;
                  if (local) onSelectLocal(local);
                  e.target.value = '';
                }}
              >
                <option value="">Selecionar local...</option>
                {locais.map((l: any) => (
                  <option key={l} value={l}>{l}</option>
                ))}
              </StyledFormSelect>
            </StyledFormRow>
          </StyledFormGroup>

          <StyledFormGroup>
            <StyledLabel>Data da Compra</StyledLabel>
            <StyledInput
              type="date"
              value={formData.dataCompra || ''}
              onChange={e => onAtualizarForm('dataCompra', e.target.value)}
              data-testid="compra-data-input"
            />
          </StyledFormGroup>

          {!editandoId && comprasParaAgrupar && comprasParaAgrupar.length > 0 && onSelecionarGrupo && (
            <StyledFormGroup>
              <StyledLabel>Adicionar a um grupo do dia</StyledLabel>
              <StyledFormSelect
                value={agruparEmId || ''}
                onChange={e => onSelecionarGrupo(e.target.value)}
                data-testid="compra-selecionar-grupo"
              >
                <option value="">Nova compra separada</option>
                {comprasParaAgrupar.map((c: any) => (
                  <option key={c.id} value={c.id}>
                    {(c.local || 'Sem local')} {'\u2022'} {c.dataCompra ? String(c.dataCompra).slice(0, 10).split('-').reverse().join('/') : ''} {'\u2022'} R$ {Number(c.totalAmount || 0).toFixed(2)}
                  </option>
                ))}
              </StyledFormSelect>
              <small style={{ color: '#6b6b7b', fontSize: 11 }}>
                Ao escolher um grupo, os itens entram no mesmo cartão do dia.
              </small>
            </StyledFormGroup>
          )}

          <StyledFormGroup>
            <StyledLabel>Status</StyledLabel>
            <StyledFormSelect
              value={formData.statusPagamento || 'pendente'}
              onChange={e => onAtualizarForm('statusPagamento', e.target.value)}
            >
              <option value="pendente">Pendente</option>
              <option value="pago">Pago</option>
            </StyledFormSelect>
          </StyledFormGroup>

          <StyledFormGroup>
            <StyledLabel>Conta (desconta o saldo se paga)</StyledLabel>
            <StyledFormSelect
              value={formData.accountId || ''}
              onChange={e => onAtualizarForm('accountId', e.target.value)}
              data-testid="compra-conta-select"
            >
              <option value="">Nenhuma</option>
              {contas.map((c: ContaOpcao) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </StyledFormSelect>
          </StyledFormGroup>

          <StyledFormGroup>
            <StyledLabel>Buscar Produto no Catálogo</StyledLabel>
            <StyledProductSearchBox>
              <StyledInput
                type="text"
                placeholder="Digite o nome do produto para buscar..."
                value={produtoBusca}
                onChange={e => onSetProdutoBusca(e.target.value)}
                data-testid="compra-busca-produto"
              />
              {produtoBusca.trim() !== '' && (
                <StyledProductResults>
                  {produtosFiltrados.length === 0 ? (
                    <StyledProductEmpty>Nenhum produto encontrado</StyledProductEmpty>
                  ) : (
                    produtosFiltrados.map((p: any) => (
                      <StyledProductOption
                        key={p.id}
                        type="button"
                        onClick={() => onSelectProduct(p)}
                        data-testid={`compra-produto-${p.id}`}
                      >
                        <span>{p.nome}</span>
                        <StyledProductOptionPrice>R$ {Number(p.preco || 0).toFixed(2)}</StyledProductOptionPrice>
                      </StyledProductOption>
                    ))
                  )}
                </StyledProductResults>
              )}
            </StyledProductSearchBox>
          </StyledFormGroup>

          <StyledFormGroup>
            <StyledLabel>Adicionar Item</StyledLabel>
            <StyledFormGroup>
              <StyledLabel>Puxar do catálogo (opcional)</StyledLabel>
              <StyledFormSelect
                value=""
                onChange={e => {
                  const p = produtos.find((x: any) => String(x.id) === e.target.value);
                  if (p) onSelectProduct(p);
                  e.target.value = '';
                }}
                data-testid="compra-select-produto"
              >
                <option value="">Selecionar produto cadastrado...</option>
                {produtos.map((p: any) => (
                  <option key={p.id} value={p.id}>
                    {p.nome} — R$ {Number(p.preco || 0).toFixed(2)}
                  </option>
                ))}
              </StyledFormSelect>
            </StyledFormGroup>
            <StyledFormRow>
              <StyledInput
                type="text"
                placeholder="Nome do produto..."
                value={itemNome}
                onChange={e => onSetItemNome(e.target.value)}
              />
            </StyledFormRow>
            <StyledFormRow>
              <StyledFormGroup>
                <StyledLabel>Qtd</StyledLabel>
                <StyledInput
                  type="number"
                  step="1"
                  min="1"
                  value={itemQtd}
                  onChange={e => onSetItemQtd(Number(e.target.value))}
                />
              </StyledFormGroup>
              <StyledFormGroup>
                <StyledLabel>Preco</StyledLabel>
                <StyledInput
                  type="number"
                  step="0.01"
                  min="0"
                  value={itemPreco}
                  onChange={e => onSetItemPreco(Number(e.target.value))}
                />
              </StyledFormGroup>
            </StyledFormRow>
            <StyledButton $variant="primary" onClick={() => onAddItem()}>Adicionar Item</StyledButton>
          </StyledFormGroup>

          <StyledFormGroup>
            <StyledLabel>Itens</StyledLabel>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {(formData.itens || []).map((i: any, idx: number) => (
                <li key={idx} style={{ padding: '4px 0' }}>
                  {i.nome} x{i.quantidade} - R$ {Number(i.precoUnitario || 0).toFixed(2)}{' '}
                  <StyledButton $variant="danger" onClick={() => onRemoveItem(idx)}>x</StyledButton>
                </li>
              ))}
            </ul>
            <div style={{ fontWeight: 700, marginTop: 8 }}>Total: R$ {total.toFixed(2)}</div>
          </StyledFormGroup>

          <StyledModalActions>
            <StyledButton $variant="secondary" onClick={onFecharModal}>
              Cancelar
            </StyledButton>
            <StyledButton $variant="primary" onClick={onSalvarCompra}>
              {editandoId ? 'Salvar Alteracoes' : 'Cadastrar Compra'}
            </StyledButton>
          </StyledModalActions>
        </StyledForm>
      </StyledModal>
    </StyledModalOverlay>
  );
}

