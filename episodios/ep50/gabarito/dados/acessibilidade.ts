import { type Result } from 'axe-core';

export type Gravidade = 'serious' | 'critical';

export function eGrave(problema: Result): problema is Result & { impact: Gravidade } {
  return problema.impact === 'serious' || problema.impact === 'critical';
}
