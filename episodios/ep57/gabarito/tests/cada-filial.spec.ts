import { test, expect } from '../fixtures';
import { FILIAIS, type FilialId } from '../dados/filiais';
import { type MudancaNoAgora, mudarOAgora } from '../dados/mocks';
import { temperaturaNaTela } from '../dados/regras';

// Uma temperatura diferente pra cada filial: se alguma ler o campo errado, o número dela na tela não bate
const TEMPERATURA_DE_CADA_FILIAL: Record<FilialId, number> = {
  floripa: 21.4,
  'nova-york': 12.4,
  londres: 8.4,
  reykjavik: -3.4,
  dubai: 31.4,
  cingapura: 27.4,
  toquio: 14.4,
  sydney: 24.4,
};

test('cada filial mostra a própria temperatura', { tag: '@monitor' }, async ({ page, clima }) => {
  const mudancas: Partial<Record<FilialId, MudancaNoAgora>> = {};
  for (const filial of FILIAIS) {
    mudancas[filial.id] = { temperature_2m: TEMPERATURA_DE_CADA_FILIAL[filial.id] };
  }
  await mudarOAgora(page, mudancas);
  await clima.abrir();

  for (const filial of FILIAIS) {
    const esperado = temperaturaNaTela(TEMPERATURA_DE_CADA_FILIAL[filial.id]);
    await expect.soft(clima.temperatura(filial.id), filial.nome).toHaveText(esperado);
  }
});
