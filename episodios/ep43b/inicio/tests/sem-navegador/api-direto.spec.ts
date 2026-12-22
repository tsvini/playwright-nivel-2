import { test, expect } from '../../fixtures';
import { FILIAIS } from '../../dados/filiais';

test('a API devolve o clima de agora das 8 filiais', ({ climaDaApi }) => {
  expect(climaDaApi).toHaveLength(FILIAIS.length);
});
