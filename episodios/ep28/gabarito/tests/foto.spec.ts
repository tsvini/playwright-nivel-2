import { test, expect } from '../fixtures';
import { sorteioSempreIgual } from '../dados/foto';
import { MEIO_DIA_UTC } from '../dados/relogio';

test.use({ diaGravado: true });

test('a foto do mapa é a mesma todo dia', async ({ page, clima }) => {
  await page.clock.setFixedTime(MEIO_DIA_UTC);
  await page.addInitScript(sorteioSempreIgual);
  await clima.abrir();
  await expect(clima.mapa).toHaveScreenshot('mapa.png');
});
