> Sessão real de IA, 03/12/2026, num chat novo sem nada do curso. Pedido e resposta guardados como saíram.

## Pedido
Tenho um teste Playwright em TypeScript pro site https://tsvini.github.io/flowdesk/lab/ , que mostra o clima de 8 filiais. O site busca o clima na Open-Meteo (https://api.open-meteo.com/v1/forecast), numa chamada só com as latitudes de todas as filiais, e Londres é a terceira da lista. Quero fazer chover em Londres no teste: interceptar a resposta real da API e trocar só o clima de Londres pra chuva, deixando o resto igual. Como faço?

## Resposta da IA
Resposta pronta pra usar:

```ts
import { test, expect } from '@playwright/test';

const CHUVA = 63; // WMO: chuva moderada (61 fraca, 65 forte)

test('Londres com chuva, resto igual', async ({ page }) => {
  await page.route('**/api.open-meteo.com/v1/forecast**', async (route) => {
    const response = await route.fetch(); // chama a API de verdade
    const json = await response.json();

    // com várias coordenadas a Open-Meteo devolve um ARRAY, uma posição por filial
    const locais = Array.isArray(json) ? json : [json];
    const londres = locais[2]; // terceira da lista

    // sanity check pra garantir que é Londres mesmo (lat ~51.5)
    expect(Math.abs(londres.latitude - 51.5)).toBeLessThan(1);

    // mexe só nos campos que o site realmente usa
    if (londres.current) {
      londres.current.weather_code = CHUVA;
      londres.current.precipitation = 2.5;
    }
    if (londres.current_weather) {
      londres.current_weather.weathercode = CHUVA; // formato antigo da API
    }
    if (londres.hourly?.weather_code) {
      londres.hourly.weather_code = londres.hourly.weather_code.map(() => CHUVA);
    }
    if (londres.daily?.weather_code) {
      londres.daily.weather_code = londres.daily.weather_code.map(() => CHUVA);
    }

    await route.fulfill({ response, json }); // devolve o resto intacto
  });

  // a rota tem que ser registrada ANTES do goto
  await page.goto('https://tsvini.github.io/flowdesk/lab/');

  // aqui vai a sua asserção, ex:
  // await expect(page.getByTestId('weather-london')).toContainText(/chuva|rain/i);
});
```

Pontos importantes:

- **`route.fetch()` + `route.fulfill({ response, json })`**: pega a resposta real e só substitui o body. Status e headers continuam os originais. O `json` na fulfill precisa do Playwright 1.29 ou mais novo.
- **Array vs objeto**: com 8 latitudes numa chamada só, a resposta é um array. O `locais[2]` pega Londres pela posição. Se a ordem das filiais mudar, o teste quebra, e é por isso que deixei a checagem de latitude.
- **Nomes dos campos**: depende de como o site pede. Se a URL tem `current=weather_code,...`, o campo é `current.weather_code`. Se tem `current_weather=true`, é `current_weather.weathercode`. Abre o DevTools na aba Network, olha a resposta real e deixa só o bloco que o site usa.
- **Código de chuva**: o site provavelmente mapeia o código WMO pra um ícone ou texto. Confere na resposta qual código ele trata como chuva (51 a 67 e 80 a 82 são chuva/garoa).
- **Filtro de URL**: se o site mandar a chamada de outro jeito, tipo `customer-api.open-meteo.com`, ajusta o glob. Dá pra conferir com `page.on('request', r => console.log(r.url()))`.
