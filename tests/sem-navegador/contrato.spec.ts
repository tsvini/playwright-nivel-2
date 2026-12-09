import { test, expect } from '../../fixtures';
import { buscarJson, comoListaDeClimaAtual, ehClimaAtual, paramsDoClimaDeAgora, paramsDosDias } from '../../dados/api';
import { FILIAIS } from '../../dados/filiais';
import { CLIMA_POR_CODIGO } from '../../dados/regras';

const CODIGOS_OFICIAIS = Object.keys(CLIMA_POR_CODIGO).map(Number);

test('a verificação recusa uma resposta sem o vento', () => {
  const semVento = {
    timezone: 'Europe/London',
    current: { temperature_2m: 8.2, weather_code: 61, is_day: 0, relative_humidity_2m: 70 },
  };
  expect(ehClimaAtual(semVento)).toBe(false);
});

test('contrato do clima de agora: os campos e os valores que a tela usa', { tag: '@monitor' }, async ({ request }) => {
  const dados = await buscarJson<unknown>(request, paramsDoClimaDeAgora());
  expect(dados).toMatchObject(
    Array(FILIAIS.length).fill({
      timezone: expect.any(String),
      current: {
        temperature_2m: expect.any(Number),
        weather_code: expect.any(Number),
        is_day: expect.any(Number),
        relative_humidity_2m: expect.any(Number),
        wind_speed_10m: expect.any(Number),
      },
    }),
  );
  for (const filial of comoListaDeClimaAtual(dados)) {
    expect(filial.current.temperature_2m).toBeGreaterThanOrEqual(-90);
    expect(filial.current.temperature_2m).toBeLessThanOrEqual(60);
    expect(CODIGOS_OFICIAIS).toContain(filial.current.weather_code);
  }
});

test('contrato dos dias: 6 dias em cada lista, todos preenchidos', { tag: '@monitor' }, async ({ request }) => {
  const dados = await buscarJson<unknown>(request, paramsDosDias());
  const seisNumeros = Array(6).fill(expect.any(Number));
  expect(dados).toMatchObject(
    Array(FILIAIS.length).fill({
      daily: {
        time: Array(6).fill(expect.any(String)),
        weather_code: seisNumeros,
        temperature_2m_max: seisNumeros,
        temperature_2m_min: seisNumeros,
      },
    }),
  );
});
