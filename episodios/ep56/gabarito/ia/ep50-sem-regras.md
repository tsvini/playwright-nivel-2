> Sessão real de IA, 24/12/2026. GitHub Copilot no VS Code, plano grátis, com o agente geral (Agent). O projeto é o do curso no ponto deste episódio. Sem o AGENTS.md. Pedido, passos, resposta e código guardados como saíram.

## Pedido
Escreve um teste pro botão "Ver hoje", da sala: quem abriu Londres num dia da previsão clica nele e volta pro clima de agora.

## O que ele fez
21 passos, em 2min53s. Leu os arquivos do projeto, escreveu o teste dentro do `tests/hoje.spec.ts` e rodou `npx playwright test tests/hoje.spec.ts --project=tela --reporter=line`, com licença. Ficou vermelho duas vezes: na primeira, procurou o botão dentro da cena, e ele fica fora dela; na segunda, esperou um selo "AGORA" que a tela não mostra. Consertou sozinho e levou o locator pra `SalaPage`.

## Resposta da IA
Adicionei o teste em tests/hoje.spec.ts e o locator `verHoje` em paginas/sala-page.ts.

Validações:
- Teste específico passou.
- `npm run check` passou.

## O teste, em tests/hoje.spec.ts
```ts
test('um dia da previsão volta para o clima de agora ao clicar em Ver hoje', async ({ page, clima, sala }) => {
  await mudarOAgora(page, { londres: { weather_code: 95 } }); // 95: tempestade
  await mudarAPrevisao(page, 'londres', 3, 71); // 71: neve
  await clima.abrir();

  await clima.pin('londres').click();
  await sala.voltar.click();
  await clima.dia('londres', 3).click();
  await expect(sala.selo).toHaveText('PREVISÃO');
  await expect(sala.clima).toContainText('Neve');

  await sala.verHoje.click();

  await expect(sala.verHoje).toBeHidden();
  await expect(sala.clima).toContainText('Agora · Tempestade ·');
});
```
