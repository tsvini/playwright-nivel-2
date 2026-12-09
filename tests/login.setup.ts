import { test as setup, expect } from '@playwright/test';
import { ARQUIVO_DA_SESSAO, EMAIL_DO_GERENTE, senhaDoGerente } from '../dados/gerente';
import { GerentePage } from '../paginas/gerente-page';

// roda uma vez antes dos testes do gerente: entra pela tela e guarda a sessão num arquivo
setup('entra como gerente e guarda a sessão', async ({ page }) => {
  const gerente = new GerentePage(page);
  await gerente.abrir();
  await gerente.fazerLogin(EMAIL_DO_GERENTE, senhaDoGerente());
  await expect(gerente.gerenteLogado).toHaveText(EMAIL_DO_GERENTE);
  await page.context().storageState({ path: ARQUIVO_DA_SESSAO });
});
