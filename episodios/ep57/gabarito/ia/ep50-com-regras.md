> Sessão real de IA, 24/12/2026. GitHub Copilot no VS Code, plano grátis, com o agente geral (Agent). O projeto é o do curso no ponto deste episódio. Com o AGENTS.md na raiz e o mesmo pedido da outra sessão. Pedido, passos, resposta e código guardados como saíram.

## Pedido
Escreve um teste pro botão "Ver hoje", da sala: quem abriu Londres num dia da previsão clica nele e volta pro clima de agora.

## O que ele fez
15 passos, em 1min05s. Leu as regras, criou um arquivo só pro teste, pôs o locator na `SalaPage` e rodou o teste e o check, com licença. Verde de primeira.

## Resposta da IA
Adicionado o teste em tests/ver-hoje.spec.ts e o locator em paginas/sala-page.ts.

Validações concluídas:
- `npm run check` passou.
- Teste novo passou no projeto `tela`.

## tests/ver-hoje.spec.ts
```ts
import { test, expect } from '../fixtures';
import { mudarAPrevisao, mudarOAgora } from '../dados/mocks';

test('quem abre Londres num dia da previsão volta para o clima de agora com Ver hoje', async ({ page, clima, sala }) => {
  await mudarOAgora(page, { londres: { weather_code: 95 } }); // 95: tempestade
  await mudarAPrevisao(page, 'londres', 3, 71); // 71: neve
  await clima.abrir();

  await clima.pin('londres').click();
  await sala.voltar.click();
  await clima.dia('londres', 3).click();

  await expect(sala.selo).toHaveText('PREVISÃO');
  await expect(sala.clima).toContainText('Neve');
  await expect(sala.verHoje).toBeVisible();

  await sala.verHoje.click();

  await expect(sala.selo).not.toHaveText('PREVISÃO');
  await expect(sala.clima).toContainText('Agora · Tempestade ·');
});
```

## A linha nova em paginas/sala-page.ts
```ts
this.verHoje = page.getByRole('button', { name: 'Ver hoje' });
```
