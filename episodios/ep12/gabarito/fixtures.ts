import { test as base, expect } from '@playwright/test';
import { buscarJson, paramsDoClimaDeAgora, type ClimaAtual } from './dados/api';
import { ClimaPage } from './paginas/clima-page';

interface FixturesDoTeste {
  clima: ClimaPage;
}

interface FixturesDoWorker {
  climaDaApi: ClimaAtual[];
}

export const test = base.extend<FixturesDoTeste, FixturesDoWorker>({
  clima: async ({ page }, use) => {
    await use(new ClimaPage(page));
  },
  climaDaApi: [
    async ({ playwright }, use) => {
      const request = await playwright.request.newContext();
      await use(await buscarJson<ClimaAtual[]>(request, paramsDoClimaDeAgora()));
      await request.dispose();
    },
    { scope: 'worker' },
  ],
});

export { expect };