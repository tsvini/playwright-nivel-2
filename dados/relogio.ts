import { type FilialId } from './filiais';

// Instantes sempre com o fuso escrito (Z é UTC). Sem ele, o horário vale no fuso de quem roda o teste
export const MEIO_DIA_UTC = '2026-12-10T12:00:00Z';

export type Periodo = 'dia' | 'noite';

// 12h em UTC: 9h em Florianópolis, 21h em Tóquio, 23h em Sydney (horário de verão)
export const PERIODO_AO_MEIO_DIA_UTC: readonly [FilialId, Periodo][] = [
  ['floripa', 'dia'],
  ['nova-york', 'dia'],
  ['londres', 'dia'],
  ['reykjavik', 'dia'],
  ['dubai', 'dia'],
  ['cingapura', 'noite'],
  ['toquio', 'noite'],
  ['sydney', 'noite'],
];

// 17h59 em Sydney. Em dezembro Sydney está no horário de verão (UTC+11), então são 6h59 em UTC
export const SYDNEY_17H59 = '2026-12-10T06:59:00Z';

// 6h em Brasília (UTC−3)
export const SEIS_DA_MANHA_EM_BRASILIA = '2026-12-10T09:00:00Z';
export const CINCO_E_CINQUENTA_E_NOVE_EM_BRASILIA = '2026-12-10T08:59:00Z';

// 21h30 em Brasília é 0h30 do dia seguinte em UTC
export const NOVE_E_MEIA_DA_NOITE_EM_BRASILIA = '2026-12-10T21:30:00-03:00';

export const PERIODO_AS_21H30_EM_BRASILIA: readonly [FilialId, Periodo][] = [
  ['floripa', 'noite'],
  ['nova-york', 'noite'],
  ['londres', 'noite'],
  ['reykjavik', 'noite'],
  ['dubai', 'noite'],
  ['cingapura', 'dia'],
  ['toquio', 'dia'],
  ['sydney', 'dia'],
];
