import { type Locator, type Page } from '@playwright/test';
import { API_DO_CLIMA, type ClimaAtual } from '../dados/api';
import { type FilialId, nomeDaFilial, testIdDaTemperatura } from '../dados/filiais';

export class ClimaPage {
  readonly pins: Locator;
  readonly fonte: Locator;
  readonly avisoDaApi: Locator;
  readonly mapa: Locator;
  readonly menu: Locator;
  readonly tabelaDosDias: Locator;
  readonly chuvaAgora: Locator;
  readonly maisQuente: Locator;
  readonly maisFrio: Locator;

  constructor(private readonly page: Page) {
    this.pins = page.getByTestId(/^filial-/);
    this.fonte = page.getByTestId('fonte-dados');
    this.avisoDaApi = page.getByTestId('aviso-conexao');
    this.mapa = page.getByTestId('mapa');
    this.menu = page.getByTestId('menu');
    this.tabelaDosDias = page.getByTestId('tabela-dos-dias');
    this.chuvaAgora = page.getByTestId('resumo-chuva');
    this.maisQuente = page.getByTestId('resumo-quente');
    this.maisFrio = page.getByTestId('resumo-frio');
  }

  async abrir(endereco = ''): Promise<ClimaAtual[]> {
    const climaDeAgora = this.page.waitForResponse(
      (resposta) => resposta.url().startsWith(API_DO_CLIMA) && resposta.url().includes('current='),
    );
    await this.page.goto(endereco);
    const resposta = await climaDeAgora;
    if (!resposta.ok()) {
      throw new Error(`A API do clima respondeu ${resposta.status()}`);
    }
    return resposta.json();
  }

  pin(id: FilialId): Locator {
    return this.mapa.getByRole('button', { name: nomeDaFilial(id) });
  }

  temperatura(id: FilialId): Locator {
    return this.page.getByTestId(testIdDaTemperatura(id));
  }

  // dia: 0 e 1 já passaram, 2 é hoje, 3 é amanhã
  dia(id: FilialId, dia: number): Locator {
    return this.page.getByTestId(`dia-${id}-${dia}`);
  }
}