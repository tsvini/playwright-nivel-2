export const IDS_DAS_FILIAIS = [
  'floripa',
  'nova-york',
  'londres',
  'reykjavik',
  'dubai',
  'cingapura',
  'toquio',
  'sydney',
] as const;

export type FilialId = (typeof IDS_DAS_FILIAIS)[number];

export const CLIMAS = ['sol', 'nublado', 'chuva', 'tempestade', 'neve', 'neblina'] as const;

export type Clima = (typeof CLIMAS)[number];

export interface Filial {
  id: FilialId;
  nome: string;
  lat: number;
  lon: number;
  clima?: Clima;
}

export const FILIAIS: Filial[] = [
  { id: 'floripa', nome: 'Florianópolis', lat: -27.6, lon: -48.55 },
  { id: 'nova-york', nome: 'Nova York', lat: 40.71, lon: -74 },
  { id: 'londres', nome: 'Londres', lat: 51.5, lon: -0.12 },
  { id: 'reykjavik', nome: 'Reykjavik', lat: 64.15, lon: -21.9 },
  { id: 'dubai', nome: 'Dubai', lat: 25.2, lon: 55.27 },
  { id: 'cingapura', nome: 'Cingapura', lat: 1.35, lon: 103.8 },
  { id: 'toquio', nome: 'Tóquio', lat: 35.68, lon: 139.69 },
  { id: 'sydney', nome: 'Sydney', lat: -33.87, lon: 151.2 },
];

export function nomeDaFilial(id: FilialId): string {
  const filial = FILIAIS.find((f) => f.id === id);
  if (!filial) {
    throw new Error(`A filial ${id} não está na lista`);
  }
  return filial.nome;
}

export function testIdDaTemperatura(id: FilialId): `temperatura-${FilialId}` {
  return `temperatura-${id}`;
}
