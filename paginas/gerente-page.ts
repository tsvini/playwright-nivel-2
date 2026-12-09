import { type Locator, type Page } from '@playwright/test';

export class GerentePage {
  readonly email: Locator;
  readonly senha: Locator;
  readonly entrar: Locator;
  readonly erroDoLogin: Locator;
  readonly gerenteLogado: Locator;

  constructor(private readonly page: Page) {
    this.email = page.getByLabel('E-mail');
    this.senha = page.getByLabel('Senha');
    this.entrar = page.getByRole('button', { name: 'Entrar' });
    this.erroDoLogin = page.getByTestId('erro-login');
    this.gerenteLogado = page.getByTestId('gerente-logado');
  }

  async abrir(): Promise<void> {
    await this.page.goto('gerente.html');
  }

  async fazerLogin(email: string, senha: string): Promise<void> {
    await this.email.fill(email);
    await this.senha.fill(senha);
    await this.entrar.click();
  }
}
