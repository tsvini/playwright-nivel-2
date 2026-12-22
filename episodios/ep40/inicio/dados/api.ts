import { type APIRequestContext } from '@playwright/test';
import { FILIAIS, IDS_DAS_FILIAIS, type FilialId } from './filiais';

export const API_DO_CLIMA = 'https://flowdesk-clima.tsvini111.workers.dev/v1/forecast';

export interface ClimaAtual {
  latitude: number;
  longitude: number;
  timezone: string;
  current: {
    time: string;
    temperature_2m: number;
    weather_code: number;
    is_day: number;
    relative_humidity_2m: number;
    wind_speed_10m: number;
  };
}

export function climaDaFilial(dados: ClimaAtual[], id: FilialId): ClimaAtual {
  return dados[IDS_DAS_FILIAIS.indexOf(id)];
}

export function paramsDoClimaDeAgora(): Record<string, string> {
  return {
    latitude: FILIAIS.map((filial) => filial.lat).join(','),
    longitude: FILIAIS.map((filial) => filial.lon).join(','),
    current: 'temperature_2m,weather_code,is_day,relative_humidity_2m,wind_speed_10m',
    timezone: 'auto',
  };
}

export async function buscarJson<T>(request: APIRequestContext, params: Record<string, string>): Promise<T> {
  const resposta = await request.get(API_DO_CLIMA, { params });
  if (!resposta.ok()) {
    throw new Error(`A API do clima respondeu ${resposta.status()}`);
  }
  return resposta.json();
}

const CAMPOS_DE_AGORA = ['temperature_2m', 'weather_code', 'is_day', 'relative_humidity_2m', 'wind_speed_10m'];

export function ehClimaAtual(x: unknown): x is ClimaAtual {
  if (typeof x !== 'object' || x === null || !('current' in x) || !('timezone' in x)) {
    return false;
  }
  const agora = x.current;
  if (typeof x.timezone !== 'string' || typeof agora !== 'object' || agora === null) {
    return false;
  }
  return CAMPOS_DE_AGORA.every((campo) => typeof Reflect.get(agora, campo) === 'number');
}

export function comoListaDeClimaAtual(dados: unknown): ClimaAtual[] {
  if (!Array.isArray(dados) || !dados.every(ehClimaAtual)) {
    throw new Error('A resposta da API do clima não tem o formato que a tela usa');
  }
  return dados;
}

export function paramsDosDias(): Record<string, string> {
  return {
    latitude: FILIAIS.map((filial) => filial.lat).join(','),
    longitude: FILIAIS.map((filial) => filial.lon).join(','),
    daily: 'weather_code,temperature_2m_max,temperature_2m_min',
    past_days: '2',
    forecast_days: '4',
    timezone: 'auto',
  };
}
