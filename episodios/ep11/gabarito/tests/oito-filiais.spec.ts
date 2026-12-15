import { test, expect } from '@playwright/test';
import { climaDaFilial } from '../dados/api';
import { FILIAIS } from '../dados/filiais';
import { temperaturaNaTela } from '../dados/regras';
import { ClimaPage } from '../paginas/clima-page';

for (const filial of FILIAIS) {
  test(`${filial.nome}: tela igual à API`, async ({ page }) => {
    const clima = new ClimaPage(page);
    const dados = await clima.abrir();
    const esperado = temperaturaNaTela(climaDaFilial(dados, filial.id).current.temperature_2m);

    await test.step('no pin do mapa', async () => {
      await expect.soft(clima.temperatura(filial.id)).toHaveText(esperado);
    });

    await test.step('na sala da filial', async () => {
      await clima.pin(filial.id).click();
      await expect.soft(clima.salaCidade).toHaveText(`${filial.nome} · ${esperado}`);
    });
  });
}
