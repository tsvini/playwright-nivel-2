import { test, expect } from '@playwright/test';
import { buscarJson, paramsDoClimaDeAgora, type ClimaAtual } from '../dados/api';
import { FILIAIS } from '../dados/filiais';

test('a API devolve o clima de agora das 8 filiais', async ({ request }) => {
  const dados = await buscarJson<ClimaAtual[]>(request, paramsDoClimaDeAgora());
  expect(dados).toHaveLength(FILIAIS.length);
});
