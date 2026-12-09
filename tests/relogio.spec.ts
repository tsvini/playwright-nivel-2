import { test, expect } from '../fixtures';
import { nomeDaFilial } from '../dados/filiais';
import { MEIO_DIA_UTC, PERIODO_AO_MEIO_DIA_UTC, SYDNEY_17H59 } from '../dados/relogio';

for (const [id, periodo] of PERIODO_AO_MEIO_DIA_UTC) {
  test(`${nomeDaFilial(id)}: ${periodo} ao meio-dia em UTC`, async ({ page, clima }) => {
    await page.clock.setFixedTime(MEIO_DIA_UTC);
    await clima.abrir();
    await expect(clima.pin(id)).toContainText(`· ${periodo}`);
  });
}

test('Sydney: às 18h o pin vira noite, sem esperar', async ({ page, clima }) => {
  await page.clock.install({ time: SYDNEY_17H59 });
  await clima.abrir();
  await expect(clima.pin('sydney')).toContainText('17:59 · dia');
  await page.clock.fastForward('01:00');
  await expect(clima.pin('sydney')).toContainText('18:00 · noite');
});
