// spec: specs/cartoes-do-topo.md
// seed: tests/seed.spec.ts

import { test, expect } from '../fixtures';
import { IDS_DAS_FILIAIS, type FilialId } from '../dados/filiais';
import { mudarOAgora, type MudancaNoAgora } from '../dados/mocks';

type Mudancas = Partial<Record<FilialId, MudancaNoAgora>>;

// as 8 filiais com o mesmo tempo, menos as que o teste mudar
function todasCom(padrao: MudancaNoAgora, diferentes: Mudancas = {}): Mudancas {
  const mudancas: Mudancas = {};
  for (const id of IDS_DAS_FILIAIS) {
    mudancas[id] = { ...padrao, ...diferentes[id] };
  }
  return mudancas;
}

test.describe('Cartões do topo', () => {
  test('Chuva agora conta chuva e tempestade', async ({ page, clima }) => {
    await mudarOAgora(page, todasCom({ weather_code: 0 }, {
      londres: { weather_code: 61 }, // 61: chuva
      toquio: { weather_code: 95 }, // 95: tempestade
      reykjavik: { weather_code: 71 }, // 71: neve, não conta
    }));
    await clima.abrir();
    await expect(clima.chuvaAgora).toHaveText('2 filiais');
  });

  test('Uma filial só, no singular', async ({ page, clima }) => {
    await mudarOAgora(page, todasCom({ weather_code: 0 }, { londres: { weather_code: 61 } }));
    await clima.abrir();
    await expect(clima.chuvaAgora).toHaveText('1 filial');
  });

  test('Nenhuma filial com chuva', async ({ page, clima }) => {
    await mudarOAgora(page, todasCom({ weather_code: 0 }));
    await clima.abrir();
    await expect(clima.chuvaAgora).toHaveText('Nenhuma');
  });

  test('Mais quente e mais frio', async ({ page, clima }) => {
    await mudarOAgora(page, todasCom({ temperature_2m: 15 }, {
      dubai: { temperature_2m: 31.4 },
      londres: { temperature_2m: 9.2 },
      reykjavik: { temperature_2m: -3.4 },
    }));
    await clima.abrir();
    await expect(clima.maisQuente).toHaveText('Dubai 31°');
    await expect(clima.maisFrio).toHaveText('Reykjavik -3°');
  });

  test('No empate, vale a primeira da lista', async ({ page, clima }) => {
    await mudarOAgora(page, todasCom({ temperature_2m: 15 }, {
      'nova-york': { temperature_2m: 28 },
      sydney: { temperature_2m: 28 },
      londres: { temperature_2m: 2 },
      reykjavik: { temperature_2m: 2 },
    }));
    await clima.abrir();
    await expect(clima.maisQuente).toHaveText('Nova York 28°');
    await expect(clima.maisFrio).toHaveText('Londres 2°');
  });
});
