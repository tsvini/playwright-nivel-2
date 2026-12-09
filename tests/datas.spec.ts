import { test, expect } from '../fixtures';

test('o cabeçalho da tabela mostra os 6 dias certos', async ({ page, clima }) => {
  await page.clock.setFixedTime('2026-12-10T12:00:00-03:00'); // quinta-feira, meio-dia em Brasília
  await clima.abrir();
  await expect(page.locator('div.lin.cab span.dd')).toHaveText(['anteontem', 'ontem', 'Hoje', 'amanhã', 'sábado', 'domingo']);
});
