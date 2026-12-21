import { type Page } from '@playwright/test';
import { CLIMAS, type Clima, type FilialId } from './filiais';
import { NOME_DO_CLIMA } from './regras';

export const API_DO_FLOWBOT = 'https://flowdesk-clima.tsvini111.workers.dev/v1/resumo';

export interface ResumoDoFlowBot {
  filial: FilialId;
  texto: string;
  gerado_em: string;
  baseado_em: { temperature_2m: number; weather_code: number };
  origem: 'ao-vivo' | 'gravado';
}

export const RESUMO_DE_LONDRES = {
  filial: 'londres',
  texto: 'Londres está com 8° e chuva agora. O plantão segue no ritmo normal.',
  gerado_em: '2026-12-05T12:00:00Z',
  baseado_em: { temperature_2m: 8.2, weather_code: 61 },
  origem: 'gravado',
} satisfies ResumoDoFlowBot;

export function temperaturasCitadas(texto: string): string[] {
  return texto.match(/-?\d+°/g) ?? [];
}

export function climasCitados(texto: string): Clima[] {
  const minusculo = texto.toLowerCase();
  return CLIMAS.filter((clima) => minusculo.includes(NOME_DO_CLIMA[clima].toLowerCase()));
}

const EH_O_FLOWBOT = (url: URL): boolean => url.href.startsWith(API_DO_FLOWBOT);

export async function responderOFlowBot(page: Page, resumo: ResumoDoFlowBot): Promise<void> {
  await page.route(EH_O_FLOWBOT, (route) => route.fulfill({ json: resumo }));
}

export const FALHAS_DO_FLOWBOT = ['fora do ar', 'lento', 'sem cota'] as const;
export type FalhaDoFlowBot = (typeof FALHAS_DO_FLOWBOT)[number];

export async function derrubarOFlowBot(page: Page, falha: FalhaDoFlowBot): Promise<void> {
  await page.route(EH_O_FLOWBOT, async (route) => {
    switch (falha) {
      case 'fora do ar':
        return route.abort();
      case 'sem cota':
        return route.fulfill({ status: 429, json: { error: true, reason: 'Cota da IA estourada' } });
      case 'lento':
        await new Promise((pronto) => setTimeout(pronto, 20_000));
        return route.continue();
    }
  });
}
