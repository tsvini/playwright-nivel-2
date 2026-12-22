import { test, expect } from '../fixtures';
import { derrubarOFlowBot } from '../dados/flowbot';
import { mudarAPrevisao, mudarOAgora } from '../dados/mocks';

test('dia de tempestade: Londres, Tóquio, a previsão e o FlowBot sem cota', async ({ page, clima, sala }) => {
  await mudarOAgora(page, { londres: { weather_code: 95 }, toquio: { weather_code: 71 } }); // 95: tempestade, 71: neve
  await mudarAPrevisao(page, 'londres', 3, 95);
  await derrubarOFlowBot(page, 'sem cota');
  await clima.abrir();

  await expect(clima.pin('toquio')).toHaveAccessibleName(/, Neve$/);
  await clima.pin('londres').click();
  await expect(sala.clima).toContainText('Agora · Tempestade ·');
  await expect(sala.avisoDoFlowBot).toContainText('sem resposta');
  await expect(sala.resumoDoFlowBot).toBeHidden();

  await sala.voltar.click();
  await clima.dia('londres', 3).click();
  await expect(sala.selo).toHaveText('PREVISÃO');
  await expect(sala.clima).toContainText('Tempestade');
});
