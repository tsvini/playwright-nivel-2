import { test, expect } from '@playwright/test';
import { API_DO_CLIMA } from '../dados/api';

test('a tela só diz "atualizados agora" depois que a API responde', async ({ page }) => {
  const climaDeAgora = page.waitForResponse(
    (resposta) => resposta.url().startsWith(API_DO_CLIMA) && resposta.url().includes('current='),
  );
  await page.goto('');
  const resposta = await climaDeAgora;
  expect(resposta.ok()).toBe(true);
  await expect(page.getByTestId('fonte-dados')).toContainText('atualizados agora');
});
