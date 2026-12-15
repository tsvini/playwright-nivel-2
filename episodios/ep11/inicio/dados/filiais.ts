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

export type Clima = 'sol' | 'nublado' | 'chuva' | 'tempestade' | 'neve' | 'neblina';

export interface Filial {
  id: FilialId;
  nome: string;
  clima?: Clima;
}

export const FILIAIS: Filial[] = [
  { id: 'floripa', nome: 'Florianópolis' },
  { id: 'nova-york', nome: 'Nova York' },
  { id: 'londres', nome: 'Londres' },
  { id: 'reykjavik', nome: 'Reykjavik' },
  { id: 'dubai', nome: 'Dubai' },
  { id: 'cingapura', nome: 'Cingapura' },
  { id: 'toquio', nome: 'Tóquio' },
  { id: 'sydney', nome: 'Sydney' },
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