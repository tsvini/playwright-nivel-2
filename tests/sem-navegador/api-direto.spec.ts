import { test, expect } from '../../fixtures';
import { FILIAIS } from '../../dados/filiais';

test('a API devolve o clima de agora das 8 filiais', { tag: '@monitor' }, ({ climaDaApi }) => {
  expect(climaDaApi).toHaveLength(9); // vermelho de propósito do EP46
});
