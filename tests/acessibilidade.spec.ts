import AxeBuilder from '@axe-core/playwright';
import { test, expect } from '../fixtures';
import { eGrave } from '../dados/acessibilidade';
import { RESUMO_DE_LONDRES, responderOFlowBot } from '../dados/flowbot';

// Decisão do EP34: o teste barra só o que é sério ou crítico. O resto vira card com prazo:
// "Falta a área principal da página" e "Conteúdo fora das regiões", no FlowDesk, pra sprint 22
test('acessibilidade do mapa: nada sério nem crítico', { tag: '@a11y' }, async ({ page, clima }, testInfo) => {
  await clima.abrir();
  const resultado = await new AxeBuilder({ page }).analyze();
  await testInfo.attach('problemas do axe', { body: JSON.stringify(resultado.violations, null, 2), contentType: 'application/json' });
  const graves = resultado.violations.filter(eGrave);
  expect(graves.map((problema) => `${problema.impact} ${problema.id}: ${problema.nodes.length}`)).toEqual([]);
});

test('o resumo novo do FlowBot é anunciado pelo leitor de tela', { tag: '@a11y' }, async ({ page, clima, sala }) => {
  test.fail(true, 'Bug aberto: card "O leitor de tela não anuncia o resumo do FlowBot", no FlowDesk');
  await responderOFlowBot(page, RESUMO_DE_LONDRES);
  await clima.abrir();
  await clima.pin('londres').click();
  await expect(sala.resumoDoFlowBot).toHaveText(RESUMO_DE_LONDRES.texto);
  await expect(sala.caixaDoFlowBot).toHaveRole('status');
});
