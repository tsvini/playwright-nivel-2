import { test, expect } from '@playwright/test';

test('o mapa mostra as 8 filiais e a temperatura de Londres', async ({ page }) => {
  await page.goto('');
  await expect(page.getByTestId(/^filial-/)).toHaveCount(8);
  await expect(page.getByTestId('temperatura-londres')).toHaveText(/\d+°/);
});