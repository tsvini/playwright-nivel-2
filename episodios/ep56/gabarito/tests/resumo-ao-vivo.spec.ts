import { test, expect } from '../fixtures';
import { fatosConferem } from '../dados/avaliacao';
import { FILIAIS } from '../dados/filiais';
import { API_DO_FLOWBOT, comoDadosDaFilial, type ResumoDoFlowBot } from '../dados/flowbot';

// o FlowBot escreve um resumo novo por hora. Mais de 2 horas com o mesmo resumo é a IA fora do ar
const IDADE_MAXIMA_DO_RESUMO = 2 * 60 * 60 * 1000;

for (const filial of FILIAIS) {
  test(`${filial.nome}: o resumo ao vivo do FlowBot é recente e bate com os dados`, { tag: '@monitor' }, async ({ clima, sala, page }) => {
    const respostaDoFlowBot = page.waitForResponse((resposta) => resposta.url().startsWith(API_DO_FLOWBOT));
    await clima.abrir();
    await clima.pin(filial.id).click();
    const resumo: ResumoDoFlowBot = await (await respostaDoFlowBot).json();
    await expect(sala.resumoDoFlowBot).toHaveText(resumo.texto);

    const idade = Date.now() - Date.parse(resumo.gerado_em);
    expect(idade, `o resumo é de ${resumo.gerado_em}`).toBeLessThan(IDADE_MAXIMA_DO_RESUMO);
    expect(fatosConferem(resumo.texto, [comoDadosDaFilial(resumo, filial.nome)])).toEqual([]);
  });
}
