import { test, expect } from '../fixtures';
import { FALHAS_DO_FLOWBOT, derrubarOFlowBot, responderOFlowBot, type ResumoDoFlowBot } from '../dados/flowbot';

const RESUMO_DE_LONDRES = {
  filial: 'londres',
  texto: 'Londres está com 8° e chuva agora. O plantão segue no ritmo normal.',
  gerado_em: '2026-12-05T12:00:00Z',
  baseado_em: { temperature_2m: 8.2, weather_code: 61 },
  origem: 'gravado',
} satisfies ResumoDoFlowBot;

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
