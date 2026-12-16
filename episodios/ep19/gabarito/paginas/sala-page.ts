import { type Locator, type Page } from '@playwright/test';

export class SalaPage {
  readonly cidade: Locator;
  readonly clima: Locator;
  readonly resumoDoFlowBot: Locator;

  constructor(page: Page) {
    this.cidade = page.getByTestId('sala-cidade');
    this.clima = page.getByTestId('sala-clima');
    this.resumoDoFlowBot = page.getByTestId('flowbot-resumo');
  }
}
