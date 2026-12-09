import { type Page } from '@playwright/test';
import { CLIMAS, type Clima, type FilialId } from './filiais';
import { NOME_DO_CLIMA, temperaturaNaTela } from './regras';

export const API_DO_FLOWBOT = 'https://flowdesk-clima.tsvini111.workers.dev/v1/resumo';

export interface ResumoDoFlowBot {
  filial: FilialId;
  texto: string;
  gerado_em: string;
  baseado_em: { temperature_2m: number; weather_code: number; observacao?: string };
  origem: 'ao-vivo' | 'gravado';
}

export function temperaturasCitadas(texto: string): string[] {
  return texto.match(/-?\d+°/g) ?? [];
}

export function climasCitados(texto: string): Clima[] {
  const minusculo = texto.toLowerCase();
  return CLIMAS.filter((clima) => minusculo.includes(NOME_DO_CLIMA[clima].toLowerCase()));
}

export const RESUMO_DE_LONDRES = {
  filial: 'londres',
  texto: 'Londres está com 8° e chuva agora. O plantão segue no ritmo normal.',
  gerado_em: '2026-12-05T12:00:00Z',
  baseado_em: { temperature_2m: 8.2, weather_code: 61 },
  origem: 'gravado',
} satisfies ResumoDoFlowBot;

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

export const API_DO_CHAT = 'https://flowdesk-clima.tsvini111.workers.dev/v1/pergunta';

export interface DadosDaFilial {
  filial: FilialId;
  nome: string;
  temperature_2m: number;
  weather_code: number;
  hoje: {
    temperature_2m_max: number | null;
    temperature_2m_min: number | null;
    weather_code: number | null;
    precipitation_sum: number | null;
  };
}

export interface RespostaDoChat {
  pergunta: string;
  resposta: string;
  gerado_em: string;
  baseado_em: { filiais: DadosDaFilial[] };
  origem: 'ao-vivo';
  versao: 'corrigida' | 'bug';
}

// o resumo da TV traz os dados de uma filial só. Assim ele passa pela mesma conferência das respostas do chat
export function comoDadosDaFilial(resumo: ResumoDoFlowBot, nome: string): DadosDaFilial {
  return {
    filial: resumo.filial,
    nome,
    temperature_2m: resumo.baseado_em.temperature_2m,
    weather_code: resumo.baseado_em.weather_code,
    hoje: { temperature_2m_max: null, temperature_2m_min: null, weather_code: null, precipitation_sum: null },
  };
}

export function dadosDe(resposta: RespostaDoChat, id: FilialId): DadosDaFilial {
  const dados = resposta.baseado_em.filiais.find((filial) => filial.filial === id);
  if (!dados) {
    throw new Error(`A resposta não trouxe os dados de ${id}`);
  }
  return dados;
}

// a chuva do jeito que o FlowBot recebe: uma casa decimal, com vírgula (4,8 mm)
export function chuvaNaTela(valor: number): string {
  return `${String(Math.round(valor * 10) / 10).replace('.', ',')} mm`;
}

export function chuvasCitadas(texto: string): string[] {
  return texto.match(/\d+(,\d+)? mm/g) ?? [];
}

// tudo o que uma resposta sobre a filial pode citar: a temperatura de agora, a máxima, a mínima e a chuva de hoje
export function numerosCertos(dados: DadosDaFilial): string[] {
  const { temperature_2m_max: maxima, temperature_2m_min: minima, precipitation_sum: chuva } = dados.hoje;
  const temperaturas = [dados.temperature_2m, maxima, minima].filter((valor) => valor !== null).map(temperaturaNaTela);
  return chuva === null ? temperaturas : [...temperaturas, chuvaNaTela(chuva)];
}
