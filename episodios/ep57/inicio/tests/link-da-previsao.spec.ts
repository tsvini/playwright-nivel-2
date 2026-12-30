import { test, expect } from '../fixtures';
import { ClimaPage } from '../paginas/clima-page';
import { SalaPage } from '../paginas/sala-page';

test('o link da previsão de Londres para amanhã abre a previsão, não o clima de agora', async ({ context, page, clima }) => {
  test.fail(true, 'Bug aberto: card "O link da previsão abre no dia de hoje", no FlowDesk');

  await clima.abrir();
  await clima.dia('londres', 3).click();

  await expect(page).toHaveURL(/#londres/);

  const paginaDoChefe = await context.newPage();
  const climaDoChefe = new ClimaPage(paginaDoChefe);
  const salaDoChefe = new SalaPage(paginaDoChefe);

  await climaDoChefe.abrir(page.url());
  await expect(salaDoChefe.selo).toContainText('PREVISÃO');
});
