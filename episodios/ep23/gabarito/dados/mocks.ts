import { type Page } from '@playwright/test';
import { API_DO_CLIMA, type ClimaAtual } from './api';
import { IDS_DAS_FILIAIS, type FilialId } from './filiais';

export type MudancaNoAgora = Partial<Pick<ClimaAtual['current'], 'temperature_2m' | 'weather_code'>>;

export function comAgora(
  dados: ClimaAtual[],
  mudancas: Partial<Record<FilialId, MudancaNoAgora>>,
): ClimaAtual[] {
  return dados.map((filial, i) => ({
    ...filial,
    current: { ...filial.current, ...mudancas[IDS_DAS_FILIAIS[i]] },
  }));
}

export async function mudarOAgora(
  page: Page,
  mudancas: Partial<Record<FilialId, MudancaNoAgora>>,
): Promise<void> {
  await page.route(
    (url) => url.href.startsWith(API_DO_CLIMA) && url.searchParams.has('current'),
    async (route) => {
      const resposta = await route.fetch();
      const dados: ClimaAtual[] = await resposta.json();
      await route.fulfill({ response: resposta, json: comAgora(dados, mudancas) });
    },
  );
}

export async function derrubarAApi(page: Page): Promise<void> {
  await page.route((url) => url.href.startsWith(API_DO_CLIMA), (route) => route.abort());
}

export async function atrasarAApi(page: Page, milissegundos: number): Promise<void> {
  await page.route(
    (url) => url.href.startsWith(API_DO_CLIMA),
    async (route) => {
      await new Promise((pronto) => setTimeout(pronto, milissegundos));
      await route.continue();
    },
  );
}

export interface DiasDaApi {
  daily: { time: string[]; weather_code: number[]; temperature_2m_max: number[]; temperature_2m_min: number[] };
}

// dia: 0 e 1 já passaram, 2 é hoje, 3 é amanhã
export async function mudarAPrevisao(page: Page, id: FilialId, dia: number, codigo: number): Promise<void> {
  await page.route(
    (url) => url.href.startsWith(API_DO_CLIMA) && url.searchParams.has('daily'),
    async (route) => {
      const resposta = await route.fetch();
      const dados: DiasDaApi[] = await resposta.json();
      const filial = dados[IDS_DAS_FILIAIS.indexOf(id)];
      filial.daily.weather_code[dia] = codigo;
      await route.fulfill({ response: resposta, json: dados });
    },
  );
}
