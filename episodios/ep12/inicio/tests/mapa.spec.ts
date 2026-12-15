import { test, expect } from '@playwright/test';
import { IDS_DAS_FILIAIS, nomeDaFilial } from '../dados/filiais';
import { ClimaPage } from '../paginas/clima-page';

test('o mapa mostra as 8 filiais e a temperatura de Londres', async ({ page }) => {
  const clima = new ClimaPage(page);
  await clima.abrir();
  await expect(clima.pins).toHaveCount(IDS_DAS_FILIAIS.length);
  await expect(clima.pin('londres')).toContainText(nomeDaFilial('londres'));
  await expect(clima.temperatura('londres')).toHaveText(/\d+°/);
});

test('o pin de Londres abre a sala de Londres', async ({ page }) => {
  const clima = new ClimaPage(page);
  await clima.abrir();
  await clima.pin('londres').click();
  await expect(clima.salaCidade).toContainText(nomeDaFilial('londres'));
});

test('o leitor de tela fala a temperatura e o clima do pin de Londres', async ({ page }) => {
  const clima = new ClimaPage(page);
  await clima.abrir();
  await expect(clima.pin('londres')).toHaveAccessibleName(/^Londres, -?\d+ graus, .+/);
});