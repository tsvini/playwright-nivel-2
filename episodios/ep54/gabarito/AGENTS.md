# Monitor das Filiais: as regras da casa

Projeto de testes em Playwright com TypeScript. A tela testada é o /lab do FlowDesk, com o clima de 8 filiais.

## Antes de escrever
- Usa o `test` e o `expect` do arquivo `fixtures.ts`, e não os do `@playwright/test`.
- Abre a tela com `clima.abrir()`. O endereço já está no `playwright.config.ts`.
- Locator novo entra na classe da tela, em `paginas/`. O teste não tem locator solto.

## Seletores, nesta ordem
1. `getByRole` com o nome que aparece na tela.
2. `getByTestId`. O atributo do projeto é `data-test`.
3. CSS ou XPath, nunca.

## Dados
- O clima muda toda hora. Teste que confere um valor troca a resposta da API com `mudarOAgora` ou `mudarAPrevisao`, de `dados/mocks.ts`.
- Nunca copia pro teste um valor que está na tela hoje.

## Esperas
- Só `await expect(...)`. Nada de `waitForTimeout`.

## Bug conhecido
- O teste continua conferindo o certo e recebe `test.fail(true, 'Bug aberto: nome do card')`.

## Agentes do Playwright
- O ponto de partida é o `tests/seed.spec.ts`, sempre no projeto `tela`.
- Os planos ficam em `specs/`.

## Fora do alcance
- Não abre a pasta `playwright/.auth`.
- Não roda o projeto `gerente`.
- Não pede senha nem token.

## Antes de entregar
- Roda `npm run check` e o teste novo com `npx playwright test <arquivo> --project=tela`.
- Só mexe nos arquivos que o pedido precisa.
