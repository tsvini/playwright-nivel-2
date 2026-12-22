import { test, expect } from '../../fixtures';
import { carregarCaderno } from '../../dados/caderno';
import { fatosConferem } from '../../dados/avaliacao';

// um teste por pergunta de fato: cada uma das três respostas tem que bater com os dados que o FlowBot tinha
const caderno = carregarCaderno('corrigida');

for (const caso of caderno.casos.filter((caso) => caso.tipo === 'fato')) {
  test(`${caso.id}: ${caso.pergunta}`, () => {
    for (const resposta of caso.respostas) {
      expect.soft(fatosConferem(resposta.texto, resposta.dados, caso.pergunta), resposta.texto).toEqual([]);
    }
  });
}
