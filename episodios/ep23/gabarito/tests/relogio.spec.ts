import { test, expect } from '../fixtures';
import { nomeDaFilial } from '../dados/filiais';
import { MEIO_DIA_UTC, PERIODO_AO_MEIO_DIA_UTC } from '../dados/relogio';

for (const [id, periodo] of PERIODO_AO_MEIO_DIA_UTC) {
  test(`${nomeDaFilial(id)}: ${periodo} ao meio-dia em UTC`, async ({ page, clima }) => {
    await page.clock.setFixedTime(MEIO_DIA_UTC);
    await clima.abrir();
    await expect(clima.pin(id)).toContainText(`· ${periodo}`);
  });
}
