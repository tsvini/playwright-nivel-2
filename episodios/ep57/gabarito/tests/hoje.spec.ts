import { test, expect } from '../fixtures';
import { derrubarAApi } from '../dados/mocks';

test('com a API fora do ar, a coluna do dado salvo não diz "Hoje"', async ({ page, clima }) => {
  test.fail(true, 'Bug aberto: card "O Hoje que era 27 de novembro", no FlowDesk');
  await page.clock.setFixedTime('2026-12-10T12:00:00-03:00');
  await derrubarAApi(page);
  await page.goto('');
  await expect(clima.avisoDaApi).toBeVisible();
  await expect(clima.dia('londres', 2)).not.toHaveAccessibleName(/Hoje/);
  await expect(clima.dia('londres', 2)).toHaveAccessibleName(/último dado/);
});
