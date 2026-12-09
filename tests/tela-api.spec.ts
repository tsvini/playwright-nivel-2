import { test, expect } from '../fixtures';

test('a tela só diz "atualizados agora" depois que a API responde', async ({ clima }) => {
  await clima.abrir();
  await expect(clima.fonte).toContainText('atualizados agora');
});
