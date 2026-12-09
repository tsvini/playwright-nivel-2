> Sessão real de IA, 03/12/2026, num chat novo sem nada do curso. Pedido e resposta guardados como saíram.

## Pedido
Escreve um teste Playwright em TypeScript pro site https://tsvini.github.io/flowdesk/lab/ . É um mapa com o clima de 8 filiais (Florianópolis, Nova York, Londres, Reykjavik, Dubai, Cingapura, Tóquio e Sydney), e a temperatura de cada uma vem de uma API de clima. Quero um teste que confira que as 8 filiais aparecem no mapa e que Londres está mostrando a temperatura.

## Resposta da IA
Segue o teste. Não abri o site, então usei locators por texto em vez de inventar data-testid. Se o mapa tiver data-testid ou alguma classe estável, vale trocar.

```ts
import { test, expect } from '@playwright/test';

const FILIAIS = [
  'Florianópolis',
  'Nova York',
  'Londres',
  'Reykjavik',
  'Dubai',
  'Cingapura',
  'Tóquio',
  'Sydney',
];

test.describe('FlowDesk Lab - mapa de clima', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://tsvini.github.io/flowdesk/lab/');
  });

  test('mostra as 8 filiais no mapa', async ({ page }) => {
    for (const filial of FILIAIS) {
      await expect(
        page.getByText(filial, { exact: true }).first(),
        `Filial ${filial} deveria aparecer no mapa`
      ).toBeVisible({ timeout: 15_000 });
    }
  });

  test('Londres mostra a temperatura', async ({ page }) => {
    // sobe do texto "Londres" até o card/marcador mais próximo que também tenha o grau
    const londres = page
      .locator('*')
      .filter({ has: page.getByText('Londres', { exact: true }) })
      .filter({ hasText: /-?\d+([.,]\d+)?\s*°/ })
      .last();

    // a temperatura vem da API, então espera ela carregar
    await expect(londres).toHaveText(/-?\d+([.,]\d+)?\s*°\s*[CF]?/, {
      timeout: 20_000,
    });

    // garante que não ficou placeholder de loading/erro
    await expect(londres).not.toHaveText(/--|carregando|loading|erro|error|undefined|NaN/i);
  });
});
```

Pontos importantes:
- O `.filter({ has: ... })` com `.last()` pega o elemento mais interno que contém "Londres" e o grau. Se o mapa renderizar o nome e a temperatura em elementos separados e distantes, esse locator pode falhar. Nesse caso me manda o HTML do marcador de Londres (inspeciona no DevTools) que eu ajusto pro seletor certo.
- Como a temperatura vem de API, o `toHaveText` com timeout já faz o retry sozinho, sem precisar de `waitForTimeout`.
- Se quiser um teste mais estável, dá pra interceptar a API com `page.route` e devolver uma temperatura fixa, mas pra isso preciso da URL da API (aba Network do DevTools). Sem ela eu não vou chutar.
- Se o mapa for canvas (Leaflet com tiles, por exemplo) e os nomes não forem texto no DOM, os `getByText` não vão achar nada. Aí o caminho é outro.
