import { test, expect } from '../fixtures';
import { climaDaFilial } from '../dados/api';
import { FILIAIS } from '../dados/filiais';
import { climaDoCodigo, NOME_DO_CLIMA, temperaturaNaTela } from '../dados/regras';

for (const filial of FILIAIS) {
  test(`${filial.nome}: tela igual à API`, async ({ clima }) => {
    const dados = await clima.abrir();
    const agora = climaDaFilial(dados, filial.id).current;
    const esperado = temperaturaNaTela(agora.temperature_2m);

    await test.step('no pin do mapa', async () => {
      await expect.soft(clima.temperatura(filial.id)).toHaveText(esperado);
    });

    await test.step('na sala da filial', async () => {
      await clima.pin(filial.id).click();
      await expect.soft(clima.salaCidade).toHaveText(`${filial.nome} · ${esperado}`);
    });

    await test.step('o clima na sala', async () => {
      const nome = NOME_DO_CLIMA[climaDoCodigo(agora.weather_code)];
      await expect.soft(clima.salaClima).toContainText(`Agora · ${nome} ·`);
    });
  });
}
