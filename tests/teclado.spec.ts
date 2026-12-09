import { test, expect } from '../fixtures';
import { IDS_DAS_FILIAIS } from '../dados/filiais';
import { mudarOAgora } from '../dados/mocks';
import { MEIO_DIA_UTC } from '../dados/relogio';

test('o controle remoto: Tab passa pelo menu e pelas 8 filiais, e o Enter abre a sala', { tag: '@a11y' }, async ({ page, clima, sala }) => {
  await clima.abrir();
  for (let item = 0; item < 8; item++) {
    await page.keyboard.press('Tab');
    await expect(clima.menu.locator(':focus')).toHaveCount(1);
  }
  for (const id of IDS_DAS_FILIAIS) {
    await page.keyboard.press('Tab');
    await expect(clima.pin(id)).toBeFocused();
    await expect(clima.pin(id).locator('.ponto')).toHaveCSS('outline-style', 'solid');
  }
  await page.keyboard.press('Enter');
  await expect(sala.cidade).toContainText('Sydney');
});

test('movimento reduzido: a chuva da sala para de se mexer', { tag: '@a11y' }, async ({ page, clima, sala }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.clock.setFixedTime(MEIO_DIA_UTC);
  await mudarOAgora(page, { londres: { weather_code: 63 } });
  await clima.abrir();
  await clima.pin('londres').click();
  await expect(sala.clima).toContainText('Agora · Chuva ·');

  const janela = sala.cena.locator('canvas');
  let quadroAnterior = '';
  await expect
    .poll(
      async () => {
        const quadro = await janela.evaluate((tela: HTMLCanvasElement) => tela.toDataURL());
        const parado = quadro === quadroAnterior;
        quadroAnterior = quadro;
        return parado;
      },
      { intervals: [500], timeout: 5_000 },
    )
    .toBe(true);
});
