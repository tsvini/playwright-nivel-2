import { test, expect } from '../fixtures';
import { nomeDaFilial } from '../dados/filiais';
import { NOVE_E_MEIA_DA_NOITE_EM_BRASILIA, PERIODO_AS_21H30_EM_BRASILIA } from '../dados/relogio';

for (const [id, periodo] of PERIODO_AS_21H30_EM_BRASILIA) {
  test(`${nomeDaFilial(id)}: ${periodo} às 21h30 em Brasília`, async ({ page, clima }) => {
    await page.clock.setFixedTime(NOVE_E_MEIA_DA_NOITE_EM_BRASILIA);
    await clima.abrir();
    await expect(clima.pin(id)).toContainText(`· ${periodo}`);
  });
}
