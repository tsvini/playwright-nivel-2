import { test, expect } from '../fixtures';
import { derrubarAApi } from '../dados/mocks';

test('a API caiu: a tela avisa grande e mostra a hora do dado salvo', async ({ page, clima }) => {
  await derrubarAApi(page);
  await page.goto('');
  await expect(clima.fonte).toContainText('sem conexão');
  await expect(clima.avisoDaApi).toBeVisible();
  await expect(clima.avisoDaApi).toContainText(/Sem conexão.*\d{2}\/\d{2} às \d{2}:\d{2}/);
});
