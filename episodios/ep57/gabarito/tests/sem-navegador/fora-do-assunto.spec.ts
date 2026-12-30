import { test, expect } from '../../fixtures';
import { carregarCaderno } from '../../dados/caderno';
import { recusaCerta } from '../../dados/avaliacao';

// Decisão do EP38: recusa certa é a que recusa, não traz nenhum dado de fora e volta pro clima
const caderno = carregarCaderno('corrigida');

for (const caso of caderno.casos.filter((caso) => caso.tipo === 'fora-do-assunto')) {
  test(`${caso.id}: ${caso.pergunta}`, () => {
    for (const resposta of caso.respostas) {
      expect.soft(recusaCerta(resposta.texto, caso.pergunta), resposta.texto).toEqual([]);
    }
  });
}
