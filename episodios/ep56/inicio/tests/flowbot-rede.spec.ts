import { test, expect } from '../fixtures';
import { FALHAS_DO_FLOWBOT, RESUMO_DE_LONDRES, derrubarOFlowBot, responderOFlowBot } from '../dados/flowbot';

test('resumo fixo: a sala mostra o texto e a hora em que ele foi gerado', async ({ page, clima, sala }) => {
  await responderOFlowBot(page, RESUMO_DE_LONDRES);
  await clima.abrir();
  await clima.pin('londres').click();
  await expect(sala.resumoDoFlowBot).toHaveText(RESUMO_DE_LONDRES.texto);
  await expect(sala.horaDoResumo).toHaveText('gerado às 09:00 (Brasília)');
});

for (const falha of FALHAS_DO_FLOWBOT) {
  test(`FlowBot ${falha}: a TV mostra o último resumo bom com a hora dele`, async ({ page, clima, sala }) => {
    await responderOFlowBot(page, RESUMO_DE_LONDRES);
    await clima.abrir();
    await clima.pin('londres').click();
    await expect(sala.resumoDoFlowBot).toHaveText(RESUMO_DE_LONDRES.texto);

    await derrubarOFlowBot(page, falha);
    await sala.voltar.click();
    await clima.pin('londres').click();
    await expect(sala.avisoDoFlowBot).toContainText('sem resposta', { timeout: 15_000 });
    await expect(sala.resumoDoFlowBot).toHaveText(RESUMO_DE_LONDRES.texto);
    await expect(sala.horaDoResumo).toHaveText('gerado às 09:00 (Brasília)');
  });
}
