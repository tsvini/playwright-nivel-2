import { test, expect } from '../fixtures';
import { atrasarAApi } from '../dados/mocks';

test('a API lenta: enquanto carrega, a tela não diz que está sem conexão', async ({ page, clima }) => {
  test.fail(true, 'Bug aberto: card "Sem conexão enquanto carrega", no FlowDesk');
  await atrasarAApi(page, 8_000);
  await page.goto('');
  await expect(clima.fonte).not.toContainText('sem conexão');
  await expect(clima.fonte).toContainText('atualizados agora', { timeout: 10_000 });
});
