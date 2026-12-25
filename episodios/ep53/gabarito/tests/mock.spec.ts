import { test, expect } from '../fixtures';
import { mudarOAgora, type MudancaNoAgora } from '../dados/mocks';
import { temperaturaNaTela } from '../dados/regras';

test('chove em Dubai: o pin e a sala mostram chuva', async ({ page, clima, sala }) => {
  await mudarOAgora(page, { dubai: { weather_code: 63 } }); // 63: chuva moderada, na tabela do EP13
  await clima.abrir();
  await expect(clima.pin('dubai')).toHaveAccessibleName(/, Chuva$/);
  await clima.pin('dubai').click();
  await expect(sala.clima).toContainText('Agora · Chuva ·');
});

test('neve em Reykjavik com −2,5°: a tela mostra −3°', async ({ page, clima, sala }) => {
  test.fail(true, 'Bug aberto: card "Reykjavik com −2,5° mostra −2°, e não −3°, na 2.5", no FlowDesk');
  const reykjavik = { temperature_2m: -2.5, weather_code: 71 } satisfies MudancaNoAgora; // 71: neve fraca
  await mudarOAgora(page, { reykjavik });
  await clima.abrir();
  const esperado = temperaturaNaTela(reykjavik.temperature_2m);
  await expect.soft(clima.temperatura('reykjavik')).toHaveText(esperado);
  await clima.pin('reykjavik').click();
  await expect.soft(sala.cidade).toHaveText(`Reykjavik · ${esperado}`);
  await expect.soft(sala.clima).toContainText('Agora · Neve ·');
});
