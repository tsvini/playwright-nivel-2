import { test, expect } from '../fixtures';
import { FILIAIS } from '../dados/filiais';
import { API_DO_FLOWBOT, climasCitados, temperaturasCitadas, type ResumoDoFlowBot } from '../dados/flowbot';
import { climaDoCodigo, temperaturaNaTela } from '../dados/regras';

for (const filial of FILIAIS) {
  test(`${filial.nome}: os fatos do resumo do FlowBot batem com os dados que ele recebeu`, async ({ clima, sala, page }) => {
    const respostaDoFlowBot = page.waitForResponse((resposta) => resposta.url().startsWith(API_DO_FLOWBOT));
    await clima.abrir('?flowbot=gravado');
    await clima.pin(filial.id).click();
    const resumo: ResumoDoFlowBot = await (await respostaDoFlowBot).json();
    await expect(sala.resumoDoFlowBot).toHaveText(resumo.texto);

    const temperatura = temperaturaNaTela(resumo.baseado_em.temperature_2m);
    for (const citada of temperaturasCitadas(resumo.texto)) {
      expect.soft(citada, 'temperatura citada no resumo').toBe(temperatura);
    }
    const climaCerto = climaDoCodigo(resumo.baseado_em.weather_code);
    for (const citado of climasCitados(resumo.texto)) {
      expect.soft(citado, 'clima citado no resumo').toBe(climaCerto);
    }
  });
}
