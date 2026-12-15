import { type Page } from '@playwright/test';
import { API_DO_CLIMA, type ClimaAtual } from './api';
import { IDS_DAS_FILIAIS, type FilialId } from './filiais';

export function comClima(
  dados: ClimaAtual[],
  mudancas: Partial<Record<FilialId, number>>,
): ClimaAtual[] {
  return dados.map((filial, i) => {
    const codigo = mudancas[IDS_DAS_FILIAIS[i]];
    return codigo === undefined
      ? filial
      : { ...filial, current: { ...filial.current, weather_code: codigo } };
  });
}

export async function mudarOClimaDeAgora(
  page: Page,
  mudancas: Partial<Record<FilialId, number>>,
): Promise<void> {
  await page.route(
    (url) => url.href.startsWith(API_DO_CLIMA) && url.searchParams.has('current'),
    async (route) => {
      const resposta = await route.fetch();
      const dados: ClimaAtual[] = await resposta.json();
      await route.fulfill({ response: resposta, json: comClima(dados, mudancas) });
    },
  );
}
