import { test, expect } from '../fixtures';
import { API_DO_CLIMA } from '../dados/api';
import { RESUMO_DE_LONDRES, responderOFlowBot } from '../dados/flowbot';
import { SEIS_DA_MANHA_EM_BRASILIA } from '../dados/relogio';

test('15 minutos depois, a tela busca o clima de novo', async ({ page, clima }) => {
  await page.clock.install({ time: SEIS_DA_MANHA_EM_BRASILIA });
  await clima.abrir();
  await expect(clima.fonte).toContainText('atualizados agora (10/12, 06:00)');

  const novaBusca = page.waitForResponse(
    (resposta) => resposta.url().startsWith(API_DO_CLIMA) && resposta.url().includes('current='),
  );
  await page.clock.fastForward('15:00');
  await novaBusca;
  await expect(clima.fonte).toContainText('atualizados agora (10/12, 06:15)');
});

test('3 horas sem resumo novo: o FlowBot não pode dizer "agora"', async ({ page, clima, sala }) => {
  test.fail(true, 'Bug aberto: card "O resumo de três horas dizendo agora", no FlowDesk');
  await page.clock.install({ time: SEIS_DA_MANHA_EM_BRASILIA });
  await responderOFlowBot(page, { ...RESUMO_DE_LONDRES, gerado_em: SEIS_DA_MANHA_EM_BRASILIA });
  await clima.abrir();
  await clima.pin('londres').click();
  await expect(sala.idadeDoResumo).toHaveText('agora');

  await page.clock.fastForward('03:00:00');
  await expect(sala.idadeDoResumo).toHaveText('há 3 horas');
});
