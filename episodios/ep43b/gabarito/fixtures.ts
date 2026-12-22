import { existsSync } from 'node:fs';
import { test as base, expect } from '@playwright/test';
import { buscarJson, comoListaDeClimaAtual, paramsDoClimaDeAgora, type ClimaAtual } from './dados/api';
import { API_DO_GERENTE, tokenDaSessao, type NovaObservacao, type Observacao } from './dados/gerente';
import { ChatDoFlowBot } from './paginas/chat-do-flowbot';
import { ClimaPage } from './paginas/clima-page';
import { GerentePage } from './paginas/gerente-page';
import { SalaPage } from './paginas/sala-page';

export interface OpcoesDoTeste {
  diaGravado: boolean;
}

interface FixturesDoTeste extends OpcoesDoTeste {
  clima: ClimaPage;
  sala: SalaPage;
  chat: ChatDoFlowBot;
  gerente: GerentePage;
  criarObservacao: (nova: NovaObservacao) => Promise<Observacao>;
}

interface FixturesDoWorker {
  climaDaApi: ClimaAtual[];
}

// sem o arquivo, o teste grava o dia de hoje; com ele, repete o dia gravado
// pra gravar de novo, apaga o arquivo
const DIA_GRAVADO = 'dia-gravado/clima.har';

export const test = base.extend<FixturesDoTeste, FixturesDoWorker>({
  diaGravado: [false, { option: true }],
  clima: async ({ page, diaGravado }, use) => {
    if (diaGravado) {
      await page.routeFromHAR(DIA_GRAVADO, {
        url: /\/v1\/forecast/,
        update: !existsSync(DIA_GRAVADO),
        updateContent: 'embed',
      });
    }
    await use(new ClimaPage(page));
  },
  sala: async ({ page }, use) => {
    await use(new SalaPage(page));
  },
  chat: async ({ page }, use) => {
    await use(new ChatDoFlowBot(page));
  },
  gerente: async ({ page }, use) => {
    await use(new GerentePage(page));
  },
  // cria a observação pela API, com a sessão salva, e apaga no fim tudo o que criou, mesmo se o teste falhar
  criarObservacao: async ({ playwright }, use) => {
    const api = await playwright.request.newContext({
      extraHTTPHeaders: { Authorization: `Bearer ${tokenDaSessao()}` },
    });
    const criadas: string[] = [];
    await use(async (nova) => {
      const resposta = await api.post(`${API_DO_GERENTE}/observacoes`, { data: nova });
      if (resposta.status() !== 201) {
        throw new Error(`A API não criou a observação: ${resposta.status()} ${await resposta.text()}`);
      }
      const observacao: Observacao = await resposta.json();
      criadas.push(observacao.id);
      return observacao;
    });
    for (const id of criadas) {
      await api.delete(`${API_DO_GERENTE}/observacoes/${id}`);
    }
    await api.dispose();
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