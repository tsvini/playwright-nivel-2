> Sessão real de IA, 03/12/2026, num chat novo sem nada do curso. Pedido e resposta guardados como saíram.

## Pedido
Escreve um teste Playwright em TypeScript pro site https://tsvini.github.io/flowdesk/lab/ que confira o cabeçalho da tabela de clima dos dias. As colunas são: anteontem, ontem, Hoje, amanhã e depois o nome do dia da semana dos dois dias seguintes (por exemplo, se hoje é segunda, aparecem quarta e quinta). No HTML, o cabeçalho é uma div com a classe "lin cab", e cada dia é um <span class="dd">.

## Resposta da IA
Segue o teste. Não consegui abrir o site daqui, então montei pelo que você descreveu (`div.lin.cab` com `span.dd`). Se o texto real vier abreviado ("qua", "qui"), ajusta a regex.

```ts
import { test, expect } from '@playwright/test';

const TZ = 'America/Sao_Paulo';

test.use({ locale: 'pt-BR', timezoneId: TZ });

// nome do dia da semana (sem "-feira") daqui a N dias
function diaDaSemana(offset: number): string {
  const data = new Date(Date.now() + offset * 24 * 60 * 60 * 1000);
  return new Intl.DateTimeFormat('pt-BR', { weekday: 'long', timeZone: TZ })
    .format(data)
    .replace('-feira', '')
    .toLowerCase();
}

// aceita "quarta" ou "quarta-feira", ignorando maiúscula/minúscula
const nome = (texto: string) => new RegExp(`^\\s*${texto}(-feira)?\\s*$`, 'i');

test('cabeçalho da tabela de clima mostra os dias corretos', async ({ page }) => {
  await page.goto('https://tsvini.github.io/flowdesk/lab/');

  const colunas = page.locator('div.lin.cab span.dd');

  await expect(colunas).toHaveCount(5);

  await expect(colunas).toHaveText([
    /^\s*anteontem\s*$/i,
    /^\s*ontem\s*$/i,
    /^\s*hoje\s*$/i,
    /^\s*amanh[ãa]\s*$/i,
    nome(diaDaSemana(2)), // depois de amanhã, nome do dia da semana
  ]);
});
```

Pontos de atenção:

- O enunciado diz "os dois dias seguintes" com o nome da semana. Se você quis dizer que, depois de "Hoje", vêm dois nomes de dia (quarta e quinta, por exemplo), então são 6 colunas e não 5. Nesse caso troca o `toHaveCount(5)` por `6` e adiciona `nome(diaDaSemana(1))` no lugar de `/amanh[ãa]/` e `nome(diaDaSemana(2))` depois dele. Me confirma qual é o layout certo que eu ajusto.
- Fixei o fuso em `America/Sao_Paulo` pra o teste não quebrar se rodar num CI em UTC perto da meia-noite.
- O `toHaveText` com array já espera o conteúdo aparecer (auto-retry), então não precisa de `waitFor`.
