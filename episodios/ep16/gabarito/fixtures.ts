import { test as base, expect } from '@playwright/test';
import { buscarJson, comoListaDeClimaAtual, paramsDoClimaDeAgora, type ClimaAtual } from './dados/api';
import { ClimaPage } from './paginas/clima-page';
import { SalaPage } from './paginas/sala-page';

interface FixturesDoTeste {
  clima: ClimaPage;
  sala: SalaPage;
}

interface FixturesDoWorker {
  climaDaApi: ClimaAtual[];
}

export const test = base.extend<FixturesDoTeste, FixturesDoWorker>({
  clima: async ({ page }, use) => {
    await use(new ClimaPage(page));
  },
  sala: async ({ page }, use) => {
    await use(new SalaPage(page));
  },
  climaDaApi: [
    async ({ playwright }, use) => {
      const request = await playwright.request.newContext();
      const dados = await buscarJson<unknown>(request, paramsDoClimaDeAgora());
      await request.dispose();
      await use(comoListaDeClimaAtual(dados));
    },
    { scope: 'worker' },
  ],
});

export { expect };