import { test, expect } from '@playwright/test';

test('o lab abre pelo endereço do config', async ({ page }) => {
  await page.goto('');
  await expect(page).toHaveTitle(/FlowDesk/);
});
