import { type Locator, type Page } from '@playwright/test';

export class SalaPage {
  readonly cena: Locator;
  readonly caixaDoFlowBot: Locator;
  readonly ajustarCena: Locator;
  readonly ajustes: Locator;
  readonly cidade: Locator;
  readonly clima: Locator;
  readonly resumoDoFlowBot: Locator;
  readonly horaDoResumo: Locator;
  readonly idadeDoResumo: Locator;
  readonly avisoDoFlowBot: Locator;
  readonly voltar: Locator;
  readonly selo: Locator;
  readonly observacaoDoGerente: Locator;
  readonly verHoje: Locator;

  constructor(page: Page) {
    this.cena = page.getByTestId('sala');
    this.caixaDoFlowBot = page.getByTestId('flowbot');
    this.ajustarCena = page.getByTestId('ajustar-cena');
    this.ajustes = page.getByRole('group');
    this.cidade = page.getByTestId('sala-cidade');
    this.clima = page.getByTestId('sala-condicao');
    this.resumoDoFlowBot = page.getByTestId('flowbot-resumo');
    this.horaDoResumo = page.getByTestId('flowbot-hora');
    this.idadeDoResumo = page.getByTestId('flowbot-idade');
    this.avisoDoFlowBot = page.getByTestId('flowbot-aviso');
    this.voltar = page.getByTestId('voltar-mapa');
    this.selo = page.getByTestId('sala-selo');
    this.observacaoDoGerente = page.getByTestId('observacao-do-gerente');
    this.verHoje = page.getByRole('button', { name: 'Ver hoje' });
  }
}
