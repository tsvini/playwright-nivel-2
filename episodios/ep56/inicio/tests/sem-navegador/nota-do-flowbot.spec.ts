import { test, expect } from '../../fixtures';
import { carregarCaderno, VERSOES_DO_FLOWBOT } from '../../dados/caderno';
import { aprovadoNoTotal, avaliarCaderno, podeLiberar } from '../../dados/avaliacao';

// Missão do módulo 5: a nota de cada versão do FlowBot e a regra que decide se ela vai pra TV
for (const versao of VERSOES_DO_FLOWBOT) {
  test(`nota do FlowBot ${versao}`, async ({}, testInfo) => {
    const avaliacao = avaliarCaderno(carregarCaderno(versao));
    await testInfo.attach(`placar da versão ${versao}`, {
      body: JSON.stringify({ aprovado: aprovadoNoTotal(avaliacao), ...avaliacao }, null, 2),
      contentType: 'application/json',
    });
    expect(podeLiberar(avaliacao), `a regra pra liberar a versão ${versao}`).toBe(versao === 'corrigida');
  });
}
