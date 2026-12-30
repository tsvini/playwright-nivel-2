> Sessão real de IA, 24/12/2026. O agente playwright-test-generator, no GitHub Copilot do VS Code, plano grátis. O projeto é o do curso no ponto deste episódio. Ele partiu do plano revisado, com 5 cenários. Pedido, passos, resposta e código guardados como saíram.

## Pedido
Escreve os testes do plano specs/cartoes-do-topo.md.

## O que ele fez
35 passos, em 3min01s. Abriu a tela, rodou um JavaScript que procura os três cartões e lê os atributos deles, e escreveu o arquivo. Esse agente não tem ferramenta de terminal nem de editar arquivo que já existe.

## Resposta da IA
Como a edição estrutural não está disponível neste conjunto de ferramentas, vou finalizar o arquivo usando os `data-test` já confirmados e manter o cenário completo.

Criei tests/cartoes-do-topo.spec.ts com os cinco cenários do plano. Não executei `npm run check` nem o teste específico porque não há ferramenta de terminal disponível nesta sessão.

## tests/cartoes-do-topo.spec.ts
```ts
// spec: specs/cartoes-do-topo.md
// seed: tests/seed.spec.ts

import { test, expect } from '../fixtures';
import { mudarOAgora } from '../dados/mocks';

test.describe('Cartões do topo', () => {
  test('Chuva agora conta chuva e tempestade', async ({ page, clima }) => {
    await mudarOAgora(page, {
      londres: { weather_code: 61 },
      toquio: { weather_code: 95 },
      reykjavik: { weather_code: 71 },
      floripa: { weather_code: 0 },
      'nova-york': { weather_code: 0 },
      dubai: { weather_code: 0 },
      cingapura: { weather_code: 0 },
      sydney: { weather_code: 0 },
    });
    await clima.abrir();
    await expect(page.getByTestId('resumo-chuva')).toHaveText('2 filiais');
  });

  test('Uma filial só, no singular', async ({ page, clima }) => {
    await mudarOAgora(page, {
      londres: { weather_code: 61 },
      floripa: { weather_code: 0 },
      'nova-york': { weather_code: 0 },
      reykjavik: { weather_code: 0 },
      dubai: { weather_code: 0 },
      cingapura: { weather_code: 0 },
      toquio: { weather_code: 0 },
      sydney: { weather_code: 0 },
    });
    await clima.abrir();
    await expect(page.getByTestId('resumo-chuva')).toHaveText('1 filial');
  });

  test('Nenhuma filial com chuva', async ({ page, clima }) => {
    await mudarOAgora(page, {
      floripa: { weather_code: 0 },
      'nova-york': { weather_code: 0 },
      londres: { weather_code: 0 },
      reykjavik: { weather_code: 0 },
      dubai: { weather_code: 0 },
      cingapura: { weather_code: 0 },
      toquio: { weather_code: 0 },
      sydney: { weather_code: 0 },
    });
    await clima.abrir();
    await expect(page.getByTestId('resumo-chuva')).toHaveText('Nenhuma');
  });

  test('Mais quente e mais frio', async ({ page, clima }) => {
    await mudarOAgora(page, {
      dubai: { temperature_2m: 31.4 },
      londres: { temperature_2m: 9.2 },
      reykjavik: { temperature_2m: -3.4 },
      floripa: { temperature_2m: 15 },
      'nova-york': { temperature_2m: 15 },
      cingapura: { temperature_2m: 15 },
      toquio: { temperature_2m: 15 },
      sydney: { temperature_2m: 15 },
    });
    await clima.abrir();
    await expect(page.getByTestId('resumo-quente')).toHaveText('Dubai 31°');
    await expect(page.getByTestId('resumo-frio')).toHaveText('Reykjavik -3°');
  });

  test('No empate, vale a primeira da lista', async ({ page, clima }) => {
    await mudarOAgora(page, {
      'nova-york': { temperature_2m: 28 },
      sydney: { temperature_2m: 28 },
      londres: { temperature_2m: 2 },
      reykjavik: { temperature_2m: 2 },
      floripa: { temperature_2m: 15 },
      dubai: { temperature_2m: 15 },
      cingapura: { temperature_2m: 15 },
      toquio: { temperature_2m: 15 },
    });
    await clima.abrir();
    await expect(page.getByTestId('resumo-quente')).toHaveText('Nova York 28°');
    await expect(page.getByTestId('resumo-frio')).toHaveText('Londres 2°');
  });
});
```
