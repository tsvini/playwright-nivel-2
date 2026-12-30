import { test, expect } from '../fixtures';
import { IDS_DAS_FILIAIS, nomeDaFilial } from '../dados/filiais';

test('o mapa mostra as 8 filiais e a temperatura de Londres', async ({ clima }) => {
  await clima.abrir();
  await expect(clima.pins).toHaveCount(IDS_DAS_FILIAIS.length);
  await expect(clima.pin('londres')).toContainText(nomeDaFilial('londres'));
  await expect(clima.temperatura('londres')).toHaveText(/\d+°/);
});

test('o pin de Londres abre a sala de Londres', async ({ clima, sala }) => {
  await clima.abrir();
  await clima.pin('londres').click();
  await expect(sala.cidade).toContainText(nomeDaFilial('londres'));
});

test('o leitor de tela fala a temperatura e o clima do pin de Londres', async ({ clima }) => {
  await clima.abrir();
  await expect(clima.pin('londres')).toHaveAccessibleName(/^Londres, -?\d+ graus, .+/);
});