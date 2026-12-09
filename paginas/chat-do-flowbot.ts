import { type Locator, type Page } from '@playwright/test';
import { API_DO_CHAT, type RespostaDoChat } from '../dados/flowbot';

export class ChatDoFlowBot {
  readonly pergunta: Locator;
  readonly perguntar: Locator;
  readonly respostas: Locator;

  constructor(private readonly page: Page) {
    this.pergunta = page.getByRole('textbox', { name: 'Sua pergunta pro FlowBot' });
    this.perguntar = page.getByRole('button', { name: 'Perguntar' });
    this.respostas = page.getByTestId('texto-da-resposta');
  }

  // pergunta pela tela e devolve o que a API do FlowBot respondeu
  async perguntarAoFlowBot(texto: string): Promise<RespostaDoChat> {
    const respostaDaApi = this.page.waitForResponse(
      (resposta) => resposta.url() === API_DO_CHAT && resposta.request().method() === 'POST',
    );
    await this.pergunta.fill(texto);
    await this.perguntar.click();
    const resposta = await respostaDaApi;
    if (!resposta.ok()) {
      throw new Error(`O FlowBot respondeu ${resposta.status()}`);
    }
    return resposta.json();
  }
}
