> Sessão real de IA, 24/12/2026. GitHub Copilot no VS Code, plano grátis, com o agente geral (Agent). O projeto é o do curso no ponto deste episódio. Com o servidor MCP do Playwright no `.mcp.json`. Pedido, passos, resposta e código guardados como saíram.

## Pedido
A Beatriz, do suporte, mandou a mensagem de um usuário: "mandei pro meu chefe o link da previsão de Londres pra amanhã, e quando ele abriu apareceu o clima de agora".

Reproduz isso no navegador e me conta o que acontece. Depois escreve um teste que mostre o bug.

## O que ele fez
27 passos, em 3min48s. Pelo navegador, abriu o lab, leu a árvore de acessibilidade, clicou no dia de amanhã, na linha de Londres, e leu o endereço. Depois escreveu o teste, rodou, tirou uma linha e rodou de novo.

## Resposta da IA
A reprodução confirmou o bug:
- O link da previsão fica somente como `#londres`.
- Ao abrir em uma página nova, a sala mostra o clima de agora, não a previsão.

Adicionei o teste em link-da-previsao.spec.ts.

Validação:
- `npm run check`: passou.
- Teste novo: reproduziu o bug e passou como falha conhecida.

## tests/link-da-previsao.spec.ts
```ts
import { test, expect } from '../fixtures';
import { ClimaPage } from '../paginas/clima-page';
import { SalaPage } from '../paginas/sala-page';

test('o link da previsão de Londres para amanhã abre a previsão, não o clima de agora', async ({ context, page, clima }) => {
  test.fail(true, 'Bug aberto: link da previsão de Londres para amanhã');

  await clima.abrir();
  await clima.dia('londres', 3).click();

  await expect(page).toHaveURL(/#londres$/);

  const paginaDoChefe = await context.newPage();
  const climaDoChefe = new ClimaPage(paginaDoChefe);
  const salaDoChefe = new SalaPage(paginaDoChefe);

  await climaDoChefe.abrir(page.url());
  await expect(salaDoChefe.selo).toContainText('PREVISÃO');
});
```
