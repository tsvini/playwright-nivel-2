import { test, expect, type Page } from '@playwright/test';
import { IDS_DAS_FILIAIS, nomeDaFilial, testIdDaTemperatura } from '../dados/filiais';

async function abrirOMapa(page: Page): Promise<void> {
  await page.goto('');
  await expect(page.getByTestId(/^filial-/)).toHaveCount(IDS_DAS_FILIAIS.length);
}

test('o mapa mostra as 8 filiais e a temperatura de Londres', async ({ page }) => {
  await abrirOMapa(page);
  await expect(page.getByTestId('filial-londres')).toContainText(nomeDaFilial('londres'));
  await expect(page.getByTestId(testIdDaTemperatura('londres'))).toHaveText(/\d+°/);
});

test('o pin de Londres abre a sala de Londres', async ({ page }) => {
  await abrirOMapa(page);
  await page.getByTestId('mapa').getByRole('button', { name: 'Londres' }).click();
  await expect(page.getByTestId('sala-cidade')).toContainText(nomeDaFilial('londres'));
});

test('o leitor de tela fala a temperatura e o clima do pin de Londres', async ({ page }) => {
  await abrirOMapa(page);
  const pinDeLondres = page.getByTestId('mapa').getByRole('button', { name: 'Londres' });
  await expect(pinDeLondres).toHaveAccessibleName(/^Londres, -?\d+ graus, .+/);
});