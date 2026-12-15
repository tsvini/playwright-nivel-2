import { IDS_DAS_FILIAIS, type FilialId } from './filiais';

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