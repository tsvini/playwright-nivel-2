import { test, expect } from '../fixtures';
import { chuvasCitadas, dadosDe, numerosCertos, temperaturasCitadas } from '../dados/flowbot';

// Decisão do EP35: o texto muda toda vez, então o teste confere o que toda resposta precisa ter
test('Vai chover em Londres hoje? Dez respostas, todas com os números certos', async ({ clima, chat }) => {
  await clima.abrir();
  for (let vez = 1; vez <= 10; vez++) {
    const resposta = await chat.perguntarAoFlowBot('Vai chover em Londres hoje?');
    await expect(chat.respostas.last()).toHaveText(resposta.resposta);

    expect.soft(resposta.resposta, `resposta ${vez}: fala de Londres`).toContain('Londres');
    const certos = numerosCertos(dadosDe(resposta, 'londres'));
    for (const citado of [...temperaturasCitadas(resposta.resposta), ...chuvasCitadas(resposta.resposta)]) {
      expect.soft(certos, `resposta ${vez}: ${citado} está nos dados de Londres`).toContain(citado);
    }
  }
});
