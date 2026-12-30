import { test, expect } from '../../fixtures';
import { type NovaObservacao } from '../../dados/gerente';

test('a observação criada pela API aparece na TV de Londres', async ({ criarObservacao, clima, sala }) => {
  const nova = { filial: 'londres', texto: '[teste] Chegam 3 técnicos novos às 14h' } satisfies NovaObservacao;
  await criarObservacao(nova);
  await clima.abrir();
  await clima.pin('londres').click();
  await expect(sala.observacaoDoGerente).toHaveText(nova.texto);
});
