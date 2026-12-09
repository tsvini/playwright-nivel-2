> Sessão real de IA, 03/12/2026, num chat novo sem nada do curso. Pedido e resposta guardados como saíram. O erro do pedido é real: 760 pixels de diferença só nos nomes das cidades, com o mesmo teste rodado em duas renderizações de fonte.

## Pedido
Meu teste de foto do mapa passa no meu PC (Windows) e falha no GitHub Actions. Já fixei o relógio, os dados da API e escondi as temperaturas com mask, e rodando várias vezes no meu PC passa sempre. O teste:

```ts
test('mapa das filiais', async ({ page }) => {
  await page.addInitScript(() => { let s = 7; Math.random = () => (s = (s * 16807) % 2147483647) / 2147483647; });
  await page.clock.install({ time: new Date('2026-12-03T10:00:00-03:00') });
  await page.goto('');
  await expect(page.getByTestId('filial-londres')).toHaveAttribute('aria-label', /graus/);
  await expect(page.locator('#mapa')).toHaveScreenshot('mapa.png', {
    mask: [page.locator('[data-test^="temperatura-"]')],
  });
});
```

O erro no GitHub Actions:

```
Error: expect(locator).toHaveScreenshot(expected) failed
Locator: locator('#mapa')
  760 pixels (ratio 0.01 of all image pixels) are different.
  Snapshot: mapa.png
```

Como resolvo?

## Resposta da IA
Provavelmente o problema é o snapshot ter sido gerado no Windows e o CI rodar em Linux. Fonte, antialiasing e subpixel rendering mudam entre os dois. Isso dá uma diferença pequena e espalhada (760 px, 1%), que bate com a diferença de texto e bordas, e nenhum clock, mask ou seed resolve isso. O Playwright já inclui a plataforma no nome do arquivo (`mapa-chromium-win32.png` vs `mapa-chromium-linux.png`), então no CI ele nem encontra o seu snapshot do Windows e acaba comparando com outro ou falhando.

**Solução recomendada: gerar o snapshot no mesmo ambiente do CI**

1. Rode os testes no CI e nos dois lugares com a mesma imagem Docker do Playwright. Exemplo no workflow:

```yaml
jobs:
  e2e:
    runs-on: ubuntu-latest
    container:
      image: mcr.microsoft.com/playwright:v1.49.0-jammy   # use a mesma versão do seu @playwright/test
```

2. Gere/atualize os snapshots dentro dessa mesma imagem. Localmente (Docker Desktop no Windows):

```bash
docker run --rm -v ${PWD}:/work -w /work mcr.microsoft.com/playwright:v1.49.0-jammy \
  npx playwright test --update-snapshots
```

3. Commite os `*-linux.png` gerados.

Alternativa sem Docker: criar um workflow manual (`workflow_dispatch`) que roda `--update-snapshots` no GitHub Actions e sobe os PNGs como artifact, aí você baixa e commita.

**Pra não depender do nome da plataforma**, em `playwright.config.ts`:

```ts
snapshotPathTemplate: '{testDir}/__screenshots__/{testFilePath}/{arg}{ext}',
```

Assim só existe um snapshot, e ele tem que ser o gerado no ambiente do CI.

**Se ainda sobrar diferença depois disso** (o que seria outra causa), dá pra investigar assim:

- Baixe o artifact do `test-results` do CI. Ele traz `mapa-actual.png`, `mapa-expected.png` e `mapa-diff.png`, e o diff mostra exatamente onde está a diferença.
- Fontes: se a página usa fonte web, espere carregar com `await page.evaluate(() => document.fonts.ready)` antes do screenshot. Se usa fonte do sistema, vai mudar entre ambientes, então embuta a fonte (`@font-face`) ou rode no Docker.
- Tiles/imagens do mapa carregando de fora: espere as imagens terminarem (`networkidle` ou checar `img.complete`) ou mocke as requisições dos tiles.
- Animações do mapa (zoom, fade dos marcadores): `animations: 'disabled'` já é o padrão no `toHaveScreenshot`, mas animação de lib de mapa em JS/canvas não é coberta. Desligue na lib ou espere ela estabilizar.
- WebGL/aceleração de GPU: se o mapa usa WebGL (Mapbox, MapLibre), o render por software no CI difere do da sua máquina. Aí ou usa o Docker, ou aumenta a tolerância.

**Tolerância como último recurso** (só pra absorver ruído de antialiasing, não pra esconder bug):

```ts
await expect(page.locator('#mapa')).toHaveScreenshot('mapa.png', {
  mask: [page.locator('[data-test^="temperatura-"]')],
  maxDiffPixelRatio: 0.02,
});
```

Resumindo: o teste em si está bem estabilizado. Gere o baseline no Linux do CI (de preferência com a imagem oficial do Playwright) e deve passar.
