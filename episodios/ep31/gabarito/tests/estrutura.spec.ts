import { test, expect } from '../fixtures';

test.use({ diaGravado: true });

test('a tabela dos dias, pelo que o leitor de tela ouve', async ({ page, clima }) => {
  await page.clock.setFixedTime('2026-12-10T12:00:00-03:00'); // quinta-feira, meio-dia em Brasília
  await clima.abrir();
  await expect(clima.tabelaDosDias).toMatchAriaSnapshot(`
    - heading "Clima · 2 dias atrás e 3 dias à frente" [level=2]
    - text: Céu limpo Nublado Chuva Tempestade Neve Neblina Previsão Filial anteontem ontem Hoje amanhã sábado domingo
    - button /Londres \\d+°/
    - 'button /Londres, anteontem: Chuva, máxima \\d+ graus/': /\\d+° 5°/
    - 'button /Londres, ontem: Nublado, máxima \\d+ graus/': /\\d+° 8°/
    - 'button /Londres, Hoje: Chuva, máxima \\d+ graus/': /\\d+° \\d+°/
    - 'button /Londres, amanhã: Chuva, máxima \\d+ graus/': /\\d+° 7°/
    - 'button /Londres, sábado: Nublado, máxima \\d+ graus/': /\\d+° 5°/
    - 'button /Londres, domingo: Chuva, máxima \\d+ graus/': /\\d+° 8°/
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
      - button "Céu limpo"
      - button "Nublado" [pressed]
      - button "Chuva"
      - button "Tempestade"
      - button "Neve"
      - button "Neblina"
      - heading "Período" [level=2]
      - heading "Intensidade" [level=2]
      - slider "Intensidade do efeito": "1"
      - text: Leve Normal Forte
  `);
});