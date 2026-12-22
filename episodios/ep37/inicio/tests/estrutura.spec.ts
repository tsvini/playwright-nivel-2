import { test, expect } from '../fixtures';

test.use({ diaGravado: true });

test('a tabela dos dias, pelo que o leitor de tela ouve', async ({ page, clima }) => {
  await page.clock.setFixedTime('2026-12-10T12:00:00-03:00'); // quinta-feira, meio-dia em Brasília
  await clima.abrir();
  await expect(clima.tabelaDosDias).toMatchAriaSnapshot(`
    - heading "Clima · 2 dias atrás e 3 dias à frente" [level=2]
    - text: /Filial anteontem ontem Hoje amanhã sábado domingo/
    - button /Londres \\d+°/
    - 'button /Londres, anteontem: Chuva, máxima \\d+ graus/'
    - 'button /Londres, ontem: Nublado, máxima \\d+ graus/'
    - 'button /Londres, Hoje: Chuva, máxima \\d+ graus/'
    - 'button /Londres, amanhã: Chuva, máxima \\d+ graus/'
    - 'button /Londres, sábado: Nublado, máxima \\d+ graus/'
    - 'button /Londres, domingo: Chuva, máxima \\d+ graus/'
  `);
});

test('o Ajustar cena só entra no snapshot depois de aberto', async ({ clima, sala }) => {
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
