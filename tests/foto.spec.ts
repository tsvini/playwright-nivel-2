import { test, expect } from '../fixtures';
import { sorteioSempreIgual } from '../dados/foto';
import { RESUMO_DE_LONDRES, responderOFlowBot } from '../dados/flowbot';
import { mudarOAgora } from '../dados/mocks';
import { CINCO_E_CINQUENTA_E_NOVE_EM_BRASILIA, MEIO_DIA_UTC, SEIS_DA_MANHA_EM_BRASILIA } from '../dados/relogio';

test.use({ diaGravado: true });

test('a foto do mapa é a mesma todo dia', { tag: '@visual' }, async ({ page, clima }) => {
  await page.clock.setFixedTime(MEIO_DIA_UTC);
  await page.addInitScript(sorteioSempreIgual);
  await clima.abrir();
  await expect(clima.mapa).toHaveScreenshot('mapa.png');
});

test('a foto da sala de Londres com a chuva parada no ar', { tag: '@visual' }, async ({ page, clima, sala }) => {
  await page.clock.install({ time: CINCO_E_CINQUENTA_E_NOVE_EM_BRASILIA });
  await page.clock.pauseAt(SEIS_DA_MANHA_EM_BRASILIA);
  await page.addInitScript(sorteioSempreIgual);
  await mudarOAgora(page, {
    londres: { temperature_2m: 8, weather_code: 63, is_day: 0, relative_humidity_2m: 81, wind_speed_10m: 19 },
  });
  await responderOFlowBot(page, { ...RESUMO_DE_LONDRES, gerado_em: SEIS_DA_MANHA_EM_BRASILIA });
  await clima.abrir();
  await clima.pin('londres').click();
  await page.clock.runFor(2_000);
  await expect(sala.clima).toContainText('Agora · Chuva ·');
  await expect(sala.cena).toHaveScreenshot('sala-londres.png');
  await expect(sala.caixaDoFlowBot).toHaveScreenshot('flowbot-londres.png');
});
