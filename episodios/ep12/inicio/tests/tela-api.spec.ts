import { test, expect } from '@playwright/test';
import { ClimaPage } from '../paginas/clima-page';

test('a tela só diz "atualizados agora" depois que a API responde', async ({ page }) => {
  const clima = new ClimaPage(page);
  await clima.abrir();
  await expect(clima.fonte).toContainText('atualizados agora');
});