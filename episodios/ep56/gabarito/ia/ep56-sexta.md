> Sessão real de IA, 24/12/2026. GitHub Copilot no VS Code, plano grátis, com o agente geral (Agent). O projeto é o do curso no ponto deste episódio. Ele não recebeu a issue, o relatório nem o trace. Pedido, passos, resposta e código guardados como saíram.

## Pedido
Sexta, 23h, o robô ficou vermelho. Na versão de sexta, https://tsvini.github.io/flowdesk/lab/?versao=sexta , Dubai aparece sem temperatura, e as outras filiais estão certas.

Descobre a causa e me mostra onde você viu. Não muda nenhum arquivo.

## O que ele fez
22 passos, em 1min36s. Leu o código da página, chamou a API do clima e abriu a versão de sexta no Chromium. Não mudou nenhum arquivo.

## Resposta da IA
### Causa encontrada
Na versão normal `sexta`, o JavaScript usa o campo errado para Dubai:

```js
dubai: corr('sexta') ? 'temperature_2m' : 'temperature_2M'
```

Isso está no código servido pela página, em lab/?versao=sexta.
- Campo correto da API: `temperature_2m`
- Campo procurado por Dubai: `temperature_2M`
- Resultado: `undefined` vira `NaN`, renderizado como `NaN°`

Na API ao vivo, Dubai contém temperatura válida:

```json
"temperature_2m": 21.4
```

O Chromium confirmou o card: **Dubai aparece como `NaN°`**, enquanto os outros cards têm temperaturas.

Nenhum arquivo foi alterado; o Git continua limpo.
