import { test, expect } from '../fixtures';
import { mudarAPrevisao, mudarOAgora } from '../dados/mocks';

test('quem abre Londres num dia da previsão volta para o clima de agora com Ver hoje', async ({ page, clima, sala }) => {
  await mudarOAgora(page, { londres: { weather_code: 95 } }); // 95: tempestade
  await mudarAPrevisao(page, 'londres', 3, 71); // 71: neve
  await clima.abrir();

  await clima.dia('londres', 3).click();

  await expect(sala.selo).toHaveText('PREVISÃO');
  await expect(sala.clima).toContainText('Neve');
  await expect(sala.verHoje).toBeVisible();

  await sala.verHoje.click();

  await expect(sala.selo).not.toHaveText('PREVISÃO');
  await expect(sala.clima).toContainText('Agora · Tempestade ·');
});
