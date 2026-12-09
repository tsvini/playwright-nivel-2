import { type Clima } from './filiais';

// Regras do produto, confirmadas pelo Rafael: o empate arredonda pra longe do zero (−2,5 vira −3)
export function temperaturaNaTela(valor: number): string {
  return `${Math.sign(valor) * Math.round(Math.abs(valor))}°`;
}

// Tabela oficial de códigos de tempo (WMO 4677: a resposta da API marca o weather_code como "wmo code")
// com o que o produto decidiu pra cada código
export const CLIMA_POR_CODIGO: Record<number, Clima> = {
  0: 'sol', // céu limpo
  1: 'sol', // principalmente limpo: o site mostra Céu limpo, e o Rafael confirmou
  2: 'nublado', // parcialmente nublado
  3: 'nublado', // encoberto
  45: 'neblina',
  48: 'neblina',
  51: 'chuva', // garoa
  53: 'chuva',
  55: 'chuva',
  56: 'chuva', // garoa congelante
  57: 'chuva',
  61: 'chuva',
  63: 'chuva',
  65: 'chuva',
  66: 'chuva', // chuva congelante
  67: 'chuva',
  71: 'neve',
  73: 'neve',
  75: 'neve',
  77: 'neve', // grãos de neve
  80: 'chuva', // pancadas de chuva
  81: 'chuva',
  82: 'chuva',
  85: 'neve', // pancadas de neve
  86: 'neve',
  95: 'tempestade',
  96: 'tempestade', // com granizo
  99: 'tempestade',
};

export function climaDoCodigo(codigo: number): Clima {
  const clima = CLIMA_POR_CODIGO[codigo];
  if (!clima) {
    throw new Error(`O código ${codigo} não está na tabela oficial`);
  }
  return clima;
}

export const NOME_DO_CLIMA: Record<Clima, string> = {
  sol: 'Céu limpo',
  nublado: 'Nublado',
  chuva: 'Chuva',
  tempestade: 'Tempestade',
  neve: 'Neve',
  neblina: 'Neblina',
};
