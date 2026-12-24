// spec: specs/clima-das-filiais.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

type Current = { temperature_2m: number; weather_code: number };

const FILIAIS = [
  'Florianópolis',
  'Nova York',
  'Londres',
  'Reykjavik',
  'Dubai',
  'Cingapura',
  'Tóquio',
  'Sydney',
];

// Regra assumida (WMO weather_code -> rótulo usado pela UI)
function condicao(code: number): string {
  if (code === 0) return 'Céu limpo';
  if (code <= 3) return 'Nublado';
  if (code === 45 || code === 48) return 'Neblina';
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return 'Chuva';
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'Neve';
  if (code >= 95) return 'Tempestade';
  return 'Nublado';
}

test.describe('Validações', () => {
  test('Consistência entre mapa, cartões, grade e sala', async ({ page }) => {
    // 1. Comparar temperatura e condição atual de cada filial no mapa, na primeira coluna da grade, na sala e na resposta da API
    const respostaCurrent = page.waitForResponse(
      (r) => r.url().includes('api.open-meteo.com/v1/forecast') && r.url().includes('current='),
    );
    await page.goto('https://tsvini.github.io/flowdesk/lab/');
    const resposta = await respostaCurrent;
    expect(resposta.status()).toBe(200);
    const api: { current: Current }[] = await resposta.json();
    expect(api).toHaveLength(8);

    await expect(page.getByRole('heading', { name: 'Clima das filiais' })).toBeVisible();
    await expect(page.getByText(/Dados reais da Open-Meteo, atualizados agora/)).toBeVisible();

    let chuvas = 0;
    const temps: { nome: string; t: number }[] = [];

    for (let i = 0; i < FILIAIS.length; i++) {
      const nome = FILIAIS[i];
      const t = Math.round(api[i].current.temperature_2m);
      const cond = condicao(api[i].current.weather_code);
      if (cond === 'Chuva' || cond === 'Tempestade') chuvas++;
      temps.push({ nome, t });

      // Mapa: aria-label "Cidade, N graus, Condição"
      const botaoMapa = page.getByRole('button', { name: `${nome}, ${t} graus, ${cond}`, exact: true });
      await expect(botaoMapa).toBeVisible();

      // Grade (primeira coluna): "Cidade N°"
      await expect(page.getByRole('button', { name: `${nome} ${t}°`, exact: true })).toBeVisible();

      // Sala: abrir pelo mapa
      await botaoMapa.click();
      await expect(page.getByText(`${nome} · ${t}°`, { exact: true })).toBeVisible();
      await expect(page.getByText(new RegExp(`^Agora · ${cond} · `))).toBeVisible();
      await page.getByRole('button', { name: /Voltar ao mapa/ }).click();
      await expect(page.getByRole('img', { name: 'Mapa-múndi com as filiais do FlowDesk' })).toBeVisible();
    }

    // Cartões: Chuva agora = filiais com Chuva/Tempestade
    const cartaoChuva = page.getByText('Chuva agora', { exact: true }).locator('xpath=..');
    const esperadoChuva = chuvas === 1 ? '1 filial' : `${chuvas} filiais`;
    await expect(cartaoChuva).toContainText(esperadoChuva);

    // Cartões: Mais quente / Mais frio
    const quente = temps.reduce((a, b) => (b.t > a.t ? b : a));
    const frio = temps.reduce((a, b) => (b.t < a.t ? b : a));
    await expect(page.getByText('Mais quente', { exact: true }).locator('xpath=..')).toContainText(
      `${quente.nome} ${quente.t}°`,
    );
    await expect(page.getByText('Mais frio', { exact: true }).locator('xpath=..')).toContainText(
      `${frio.nome} ${frio.t}°`,
    );
  });
});
