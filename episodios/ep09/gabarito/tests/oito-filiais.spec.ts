import { test, expect } from '@playwright/test';
import { API_DO_CLIMA, type ClimaAtual } from '../dados/api';
import { FILIAIS, IDS_DAS_FILIAIS, testIdDaTemperatura } from '../dados/filiais';
import { temperaturaNaTela } from '../dados/regras';

for (const filial of FILIAIS) {
  test(`${filial.nome}: tela igual à API`, async ({ page }) => {
    const climaDeAgora = page.waitForResponse(
      (resposta) => resposta.url().startsWith(API_DO_CLIMA) && resposta.url().includes('current='),
    );
    await page.goto('');
    const dados: ClimaAtual[] = await (await climaDeAgora).json();
    const esperado = temperaturaNaTela(dados[IDS_DAS_FILIAIS.indexOf(filial.id)].current.temperature_2m);

    await test.step('no pin do mapa', async () => {
      await expect.soft(page.getByTestId(testIdDaTemperatura(filial.id))).toHaveText(esperado);
    });

    await test.step('na sala da filial', async () => {
      await page.getByTestId('mapa').getByRole('button', { name: filial.nome }).click();
      await expect.soft(page.getByTestId('sala-cidade')).toHaveText(`${filial.nome} · ${esperado}`);
    });
  });
}
