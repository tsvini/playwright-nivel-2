import { test, expect } from '../fixtures';
import { mudarOClimaDeAgora } from '../dados/mocks';

test('chove em Dubai: o pin e a sala mostram chuva', async ({ page, clima, sala }) => {
  await mudarOClimaDeAgora(page, { dubai: 63 }); // 63: chuva moderada, na tabela do EP13
  await clima.abrir();
  await expect(clima.pin('dubai')).toHaveAccessibleName(/, Chuva$/);
  await clima.pin('dubai').click();
  await expect(sala.clima).toContainText('Agora · Chuva ·');
});
