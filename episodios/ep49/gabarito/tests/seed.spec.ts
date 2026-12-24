import { test, expect } from '../fixtures';

// o ponto de partida dos agentes: a tela aberta do jeito que os testes do projeto abrem
test('o mapa das filiais aberto', async ({ clima }) => {
  await clima.abrir();
  await expect(clima.pins).toHaveCount(8);
});
