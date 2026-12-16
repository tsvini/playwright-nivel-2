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

export function temperaturasCitadas(texto: string): string[] {
  return texto.match(/-?\d+°/g) ?? [];
}

export function climasCitados(texto: string): Clima[] {
  const minusculo = texto.toLowerCase();
  return CLIMAS.filter((clima) => minusculo.includes(NOME_DO_CLIMA[clima].toLowerCase()));
}
