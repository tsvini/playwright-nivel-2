import { test, expect } from '../fixtures';

test.use({ diaGravado: true });

test('a tabela dos dias, pelo que o leitor de tela ouve', { tag: '@a11y' }, async ({ page, clima }) => {
  await page.clock.setFixedTime('2026-12-10T12:00:00-03:00'); // quinta-feira, meio-dia em Brasília
  await clima.abrir();
  await expect(clima.tabelaDosDias).toMatchAriaSnapshot(`
    - heading "Clima · 2 dias atrás e 3 dias à frente" [level=2]
    - text: /Filial anteontem ontem Hoje amanhã sábado domingo/
    - button "Londres 8°"
    - 'button "Londres, anteontem: Nublado, máxima 10 graus"'
    - 'button "Londres, ontem: Nublado, máxima 10 graus"'
    - 'button "Londres, Hoje: Chuva, máxima 10 graus"'
    - 'button "Londres, amanhã: Chuva, máxima 10 graus"'
    - 'button "Londres, sábado: Chuva, máxima 11 graus"'
    - 'button "Londres, domingo: Nublado, máxima 11 graus"'
  `);
});

test('o Ajustar cena só entra no snapshot depois de aberto', { tag: '@a11y' }, async ({ clima, sala }) => {
  await clima.abrir();
  await clima.pin('londres').click();
  await sala.ajustarCena.click();
  await expect(sala.ajustes).toMatchAriaSnapshot(`
    - group:
      - text: Ajustar cena clima, período e intensidade
      - heading "Clima" [level=2]
      - button "Neve"
      - heading "Período" [level=2]
      - button "Noite"
      - slider "Intensidade do efeito"
  `);
});
