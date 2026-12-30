# Monitor das Filiais

Testes automatizados em Playwright e TypeScript para o painel de clima das 8 filiais do FlowDesk, o /lab do curso Playwright Nível 2. O robô roda sozinho todo dia às 7h17 (horário de Brasília) no GitHub Actions e abre uma issue quando alguma coisa quebra.

## O que os testes conferem

- A tela igual à API nas 8 filiais, e o contrato da API do clima
- Cada filial com a própria temperatura, com a API simulada (o teste do bug da versão 2.6)
- Hora e datas com o relógio do navegador controlado (`page.clock`)
- Fotos da tela estáveis, com o dia gravado e o relógio fixo
- Acessibilidade com axe, teclado e movimento reduzido
- A área do gerente, com o login feito uma vez e reaproveitado

## Testando uma IA

O FlowBot, a IA do painel, escreve o resumo do clima de cada filial. Os testes conferem cada número do resumo contra os dados que a API mandou, e um caderno com 100 perguntas e 3 respostas reais cada dá a nota de cada versão:

| Versão do FlowBot | Fatos | Fora do assunto | Instrução escondida | Nota |
| --- | --- | --- | --- | --- |
| Corrigida | 180 de 180 | 75 de 75 | 45 de 45 | 100% |
| Com bug | 129 de 180 | 34 de 75 | 23 de 45 | 62% |

## O robô

- Agendado todo dia (`cron: '17 10 * * *'`, em UTC) e com o botão Run workflow
- Três máquinas ao mesmo tempo (`--shard`) e um relatório só (`merge-reports`), publicado no GitHub Pages: https://tsvini.github.io/monitor-das-filiais/
- Teste instável conta como falha (`failOnFlakyTests`)
- Abre uma issue com o link do relatório quando falha, e comenta nela se ela já estiver aberta

## Rodar no seu computador

```
npm ci
npx playwright install chromium
npx playwright test
```

Os testes da área do gerente precisam da senha numa variável de ambiente: no PowerShell, `$env:SENHA_GERENTE = 'a senha'` antes do `npx playwright test`.
