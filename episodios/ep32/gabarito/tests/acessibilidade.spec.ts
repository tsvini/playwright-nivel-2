import AxeBuilder from '@axe-core/playwright';
import { test, expect } from '../fixtures';
import { eGrave } from '../dados/acessibilidade';
import { RESUMO_DE_LONDRES, responderOFlowBot } from '../dados/flowbot';

test('acessibilidade do mapa: a varredura do axe', async ({ page, clima }, testInfo) => {
  await clima.abrir();
  const resultado = await new AxeBuilder({ page }).analyze();
  await testInfo.attach('problemas do axe', { body: JSON.stringify(resultado.violations, null, 2), contentType: 'application/json' });
  const graves = resultado.violations.filter(eGrave);
  expect.soft(graves.map((problema) => `${problema.impact} ${problema.id}: ${problema.nodes.length}`)).toEqual([]);
  expect(resultado.violations.map((problema) => `${problema.impact} ${problema.id}: ${problema.nodes.length}`)).toEqual([]);
});

test('o resumo novo do FlowBot é anunciado pelo leitor de tela', async ({ page, clima, sala }) => {
  test.fail(true, 'Bug aberto: card "O leitor de tela não anuncia o resumo do FlowBot", no FlowDesk');
  await responderOFlowBot(page, RESUMO_DE_LONDRES);
  await clima.abrir();
  await clima.pin('londres').click();
  await expect(sala.resumoDoFlowBot).toHaveText(RESUMO_DE_LONDRES.texto);
  await expect(sala.caixaDoFlowBot).toHaveRole('status');
});
