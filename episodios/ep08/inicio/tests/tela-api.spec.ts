import { test, expect } from '@playwright/test';
import { API_DO_CLIMA, type ClimaAtual } from '../dados/api';
import { IDS_DAS_FILIAIS } from '../dados/filiais';

test('a tela só diz "atualizados agora" depois que a API responde', async ({ page }) => {
  const climaDeAgora = page.waitForResponse(
    (resposta) => resposta.url().startsWith(API_DO_CLIMA) && resposta.url().includes('current='),
  );
  await page.goto('');
  const resposta = await climaDeAgora;
  expect(resposta.ok()).toBe(true);
  await expect(page.getByTestId('fonte-dados')).toContainText('atualizados agora');
});

test('Londres: a API manda a temperatura de agora', async ({ page }) => {
  const climaDeAgora = page.waitForResponse(
    (resposta) => resposta.url().startsWith(API_DO_CLIMA) && resposta.url().includes('current='),
  );
  await page.goto('');
  const dados: ClimaAtual[] = await (await climaDeAgora).json();
  const londres = dados[IDS_DAS_FILIAIS.indexOf('londres')];
  expect(londres.timezone).toBe('Europe/London');
  expect(londres.current.temperature_2m).toEqual(expect.any(Number));
});