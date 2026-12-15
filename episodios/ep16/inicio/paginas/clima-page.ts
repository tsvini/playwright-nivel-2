import { type Locator, type Page } from '@playwright/test';
import { API_DO_CLIMA, type ClimaAtual } from '../dados/api';
import { type FilialId, nomeDaFilial, testIdDaTemperatura } from '../dados/filiais';

export class ClimaPage {
  readonly pins: Locator;
  readonly salaCidade: Locator;
  readonly salaClima: Locator;
  readonly resumoDoFlowBot: Locator;
  readonly fonte: Locator;
  private readonly mapa: Locator;

  constructor(private readonly page: Page) {
    this.pins = page.getByTestId(/^filial-/);
    this.salaCidade = page.getByTestId('sala-cidade');
    this.salaClima = page.getByTestId('sala-clima');
    this.resumoDoFlowBot = page.getByTestId('flowbot-resumo');
    this.fonte = page.getByTestId('fonte-dados');
    this.mapa = page.getByTestId('mapa');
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
}