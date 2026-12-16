> Sessão real de IA, 09/12/2026, das 17h39 às 17h49. O agente playwright-test-healer, que o `npx playwright init-agents --loop=claude` do Playwright 1.65.2 cria, rodando no Claude Code. O projeto é o do curso no fim do EP46, apontado pra versão 2.5 do painel (`?versao=refatoracao`). Pedido, mudanças e resposta guardados como saíram.

## Pedido
Use o agente playwright-test-healer. Depois da atualização do painel do FlowDesk pra versão 2.5, vários testes quebraram. Rode todos os testes e conserte os que falharam.

Um teste já estava vermelho antes da atualização e deve ficar como está, porque é um bug de acessibilidade conhecido do site: "acessibilidade do mapa: nada sério nem crítico".

## O que ele mudou
```diff
diff --git a/dados/filiais.ts b/dados/filiais.ts
index ce049a2..841fe0b 100644
--- a/dados/filiais.ts
+++ b/dados/filiais.ts
@@ -42,6 +42,6 @@ export function nomeDaFilial(id: FilialId): string {
   return filial.nome;
 }
 
-export function testIdDaTemperatura(id: FilialId): `temperatura-${FilialId}` {
-  return `temperatura-${id}`;
+export function testIdDaTemperatura(id: FilialId): `temp-${FilialId}` {
+  return `temp-${id}`;
 }
diff --git a/paginas/clima-page.ts b/paginas/clima-page.ts
index 937cf8e..c4ca6fa 100644
--- a/paginas/clima-page.ts
+++ b/paginas/clima-page.ts
@@ -13,7 +13,7 @@ export class ClimaPage {
   constructor(private readonly page: Page) {
     this.pins = page.getByTestId(/^filial-/);
     this.fonte = page.getByTestId('fonte-dados');
-    this.avisoDaApi = page.getByTestId('aviso-api');
+    this.avisoDaApi = page.getByTestId('aviso-conexao');
     this.mapa = page.getByTestId('mapa');
     this.menu = page.getByTestId('menu');
     this.tabelaDosDias = page.getByTestId('tabela-dos-dias');
diff --git a/paginas/sala-page.ts b/paginas/sala-page.ts
index 4e6d27e..cbf40f1 100644
--- a/paginas/sala-page.ts
+++ b/paginas/sala-page.ts
@@ -19,7 +19,7 @@ export class SalaPage {
     this.cena = page.getByTestId('sala');
     this.caixaDoFlowBot = page.getByTestId('flowbot');
     this.cidade = page.getByTestId('sala-cidade');
-    this.clima = page.getByTestId('sala-clima');
+    this.clima = page.getByTestId('sala-condicao');
     this.selo = page.getByTestId('sala-selo');
     this.voltar = page.getByTestId('voltar-mapa');
     this.ajustarCena = page.getByTestId('ajustar-cena');
```

## Resposta da IA
Os testes que quebraram com a 2.5 estão consertados. Ainda falham dois testes: o de acessibilidade do mapa, que ficou como você pediu, e um de Reykjavik, que parece bug do próprio site. Também não confirmei que a área do gerente passa.

**Por que quebraram:** a 2.5 só trocou três identificadores `data-test`. Textos, rótulos e rotas continuam iguais. Corrigi isso em três arquivos e não mexi em nenhum teste:

| Arquivo | Antes | Agora |
|---|---|---|
| `dados/filiais.ts` | `temperatura-<id>` | `temp-<id>` |
| `paginas/sala-page.ts` | `sala-clima` | `sala-condicao` |
| `paginas/clima-page.ts` | `aviso-api` | `aviso-conexao` |

Com isso voltaram a passar os testes de `mapa.spec.ts`, `oito-filiais.spec.ts` (as 8 filiais, nos projetos `tela` e `dia-gravado`), `mock.spec.ts` ("chove em Dubai"), `teclado.spec.ts` e `api-caiu.spec.ts`. Nenhuma asserção mudou e não entrou `skip`, `fixme` nem tempo de espera. Conferi o diff: são só essas três linhas, e os registros que o agente pôs temporariamente nos testes para depurar já saíram.

**Resultado:**
- **Projetos `sem-navegador` (94/94) e `dia-gravado` (12/12):** tudo passou.
- **Projeto `tela`:** tudo passou, menos os dois testes descritos abaixo.
- **`login` e `gerente`:** não rodaram, porque falta a variável de ambiente `SENHA_GERENTE`. Os 4 testes de `gerente/` usam o `sala-page.ts` que foi corrigido, mas não sei se passam.
- **Os 4 testes já marcados com `test.fail()` por bugs conhecidos:** continuam falhando, como esperado.
- **Suíte inteira de uma vez:** passa do limite de 180 s da ferramenta, então rodei projeto por projeto e arquivo por arquivo.

**Acessibilidade do mapa:** o teste e o que ele usa não foram alterados, e ele continua falhando por violações do axe:
- `color-contrast`: 10 elementos
- `label-content-name-mismatch`: 56 elementos

Não tenho o resultado de antes da atualização para comparar. Vale você ver se as 56 violações de `label-content-name-mismatch` já existiam ou se apareceram com a 2.5. Elas parecem vir dos botões de dia da tabela, cujo `aria-label` não bate com o texto que aparece na tela.

**Possível bug no site:** o teste `mock.spec.ts:13` ("neve em Reykjavik com −2,5°") falha porque a tela mostra **-2°** em vez de **-3°**. A regra do produto, que está em `dados/regras.ts`, é arredondar o empate para longe do zero, então o teste está certo e o deixei como está. A configuração já abre o site com `?corrigido=arredonda`, e na 2.5 essa correção não está sendo aplicada. Ou a correção do arredondamento regrediu na 2.5, ou a opção mudou de nome. Isso precisa ser visto no código do site.

As mudanças estão no diretório de trabalho, sem commit. Se você definir `SENHA_GERENTE`, eu rodo os testes do gerente.
