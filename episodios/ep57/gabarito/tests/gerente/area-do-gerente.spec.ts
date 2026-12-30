import { test, expect } from '../../fixtures';
import { EMAIL_DO_GERENTE } from '../../dados/gerente';

test('o gerente já abre logado na área dele', async ({ gerente }) => {
  await gerente.abrir();
  await expect(gerente.gerenteLogado).toHaveText(EMAIL_DO_GERENTE);
  await expect(gerente.entrar).toBeHidden();
});
