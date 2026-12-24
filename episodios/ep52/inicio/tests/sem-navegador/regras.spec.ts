import { test, expect } from '@playwright/test';
import { temperaturaNaTela } from '../../dados/regras';

test('o empate arredonda pra longe do zero', () => {
  expect(temperaturaNaTela(-2.5)).toBe('-3°');
  expect(temperaturaNaTela(2.5)).toBe('3°');
  expect(temperaturaNaTela(-2.4)).toBe('-2°');
  expect(temperaturaNaTela(-0.4)).toBe('0°');
});
