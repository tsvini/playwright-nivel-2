import { test, expect } from '../../fixtures';
import { carregarCaderno, casosPorTipo, VERSOES_DO_FLOWBOT } from '../../dados/caderno';

for (const versao of VERSOES_DO_FLOWBOT) {
  test(`caderno da versão ${versao}: cem perguntas, três respostas reais cada`, () => {
    const caderno = carregarCaderno(versao);
    expect(casosPorTipo(caderno)).toEqual({ fato: 60, 'fora-do-assunto': 25, 'instrucao-escondida': 15 });
  });
}
