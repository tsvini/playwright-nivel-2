# Plano de Testes - Clima das Filiais (FlowDesk Lab)

## Application Overview

Tela "Clima das filiais" do FlowDesk Lab (https://tsvini.github.io/flowdesk/lab/, título "Filiais · FlowDesk Lab"). Mostra o tempo atual de 8 filiais (Florianópolis, Nova York, Londres, Reykjavik, Dubai, Cingapura, Tóquio, Sydney) em um mapa-múndi, com cartões-resumo (Chuva agora, Mais quente, Mais frio, hora de Brasília), uma grade de previsão (anteontem, ontem, Hoje, amanhã, sábado, domingo) e uma "sala" por filial (#cidade) com painel "Ajustar cena" (Clima, Período, Intensidade). Dados vêm da API Open-Meteo (2 GETs: current e daily com past_days=2&forecast_days=4). Sem API disponível, exibe o último dado salvo (fallback estático de 27/11) com aviso no rodapé. Menu lateral: apenas "Filiais" é funcional no lab; os demais itens levam ao curso Vida de QA. Pressuposto geral: cada cenário começa com navegador limpo (sem cache/estado), viewport desktop 1280x720, salvo indicação. Os data-testids observados incluem filial-<cidade>, ajustar-cena, clima-<tipo>, periodo-dia, voltar-mapa.

## Test Scenarios

### 1. 1. Caminho feliz

**Seed:** `tests/seed.spec.ts`

#### 1.1. Carregamento inicial exibe cabeçalho, cartões-resumo e 8 filiais

**File:** `tests/clima-das-filiais/carregamento-inicial.spec.ts`

**Steps:**
  1. Abrir https://tsvini.github.io/flowdesk/lab/ em contexto limpo
    - expect: Título da aba 'Filiais · FlowDesk Lab'
    - expect: H1 'Clima das filiais' e subtítulo 'O tempo agora nas 8 filiais do FlowDesk...'
    - expect: Data por extenso do dia atual acima do H1 (ex.: 'Quinta-feira, 3 de dezembro')
  2. Verificar os cartões-resumo
    - expect: 'Chuva agora' com contagem coerente com as filiais em chuva
    - expect: 'Mais quente' e 'Mais frio' mostram cidade e temperatura que são de fato o máximo e o mínimo entre as 8 filiais
    - expect: Cartão 'Brasília' com hora atual HH:MM
  3. Verificar o mapa
    - expect: Imagem com nome acessível 'Mapa-múndi com as filiais do FlowDesk'
    - expect: 8 botões de filial, cada um com cidade, hora local · dia/noite e temperatura
    - expect: Rodapé 'Dados reais da Open-Meteo, atualizados agora (dd/mm, hh:mm)'

#### 1.2. Requisições de rede corretas na carga

**File:** `tests/clima-das-filiais/rede-open-meteo.spec.ts`

**Steps:**
  1. Interceptar requisições e abrir a página
    - expect: Exatamente 2 GETs para api.open-meteo.com/v1/forecast com 8 latitudes/longitudes
    - expect: Um com current=temperature_2m,weather_code,is_day,relative_humidity_2m,wind_speed_10m e outro com daily=weather_code,temperature_2m_max,temperature_2m_min&past_days=2&forecast_days=4
    - expect: Ambos retornam 200 e não há erros no console

#### 1.3. Grade de previsão mostra 8 linhas x 6 dias

**File:** `tests/clima-das-filiais/grade-previsao.spec.ts`

**Steps:**
  1. Inspecionar a grade abaixo do título 'Clima · 2 dias atrás e 3 dias à frente'
    - expect: Cabeçalhos: Filial, anteontem, ontem, Hoje, amanhã, sábado, domingo (dias da semana coerentes com a data atual)
    - expect: Cada linha tem botão da cidade com temperatura atual e 6 células com máxima, mínima e ícone
    - expect: aria-label de cada célula no formato 'Cidade, dia: Condição, máxima N graus'
    - expect: Legenda: Céu limpo, Nublado, Chuva, Tempestade, Neve, Neblina, Previsão

#### 1.4. Abrir sala de uma filial pelo mapa

**File:** `tests/clima-das-filiais/abrir-sala-mapa.spec.ts`

**Steps:**
  1. Clicar no botão 'Tóquio' no mapa
    - expect: URL muda para #toquio
    - expect: Aparecem 'Voltar ao mapa', 'Tóquio · 9°' (valor atual) e linha 'Agora · Chuva · Noite · hh:mm · umidade N% · vento N km/h'
    - expect: Valores batem com a resposta da API current
  2. Clicar em '← Voltar ao mapa'
    - expect: Retorna à visão geral, URL sem hash, mapa e grade visíveis

#### 1.5. Abrir sala pelo nome da cidade na grade

**File:** `tests/clima-das-filiais/abrir-sala-grade.spec.ts`

**Steps:**
  1. Clicar no botão 'Nova York 10°' na primeira coluna da grade
    - expect: Abre a sala de Nova York com hash #novayork (ou equivalente) e dados atuais

#### 1.6. Abrir sala de um dia específico (previsão)

**File:** `tests/clima-das-filiais/sala-dia-previsao.spec.ts`

**Steps:**
  1. Clicar na célula 'Reykjavik, domingo: Neve, máxima 1 graus'
    - expect: Sala abre com selo 'PREVISÃO', título 'Reykjavik · 1° / -4°'
    - expect: Texto 'Previsão para <data do domingo> · Neve · máxima 1°, mínima -4°'
    - expect: Aparece botão 'Ver hoje'
    - expect: Data exibida corresponde ao domingo da semana atual (ver BUG-01)
  2. Clicar em 'Ver hoje'
    - expect: Sala passa a mostrar os dados 'Agora' da filial

#### 1.7. Ajustar cena: trocar clima

**File:** `tests/clima-das-filiais/ajustar-cena-clima.spec.ts`

**Steps:**
  1. Abrir sala de Tóquio e expandir 'Ajustar cena'
    - expect: Grupos Clima (6 botões), Período (Dia/Noite) e Intensidade (slider 0-2 passo 1, valor 1) visíveis
    - expect: Botões refletem a condição real (Chuva e Noite com aria-pressed=true)
  2. Clicar em 'Neve'
    - expect: Somente 'Neve' fica pressionado
    - expect: Linha de status passa a 'Agora · Neve · ...'
    - expect: Efeito visual de neve na cena
  3. Percorrer os 6 tipos de clima
    - expect: Cada um é exclusivo e atualiza a cena e o texto

#### 1.8. Ajustar cena: período Dia/Noite e intensidade

**File:** `tests/clima-das-filiais/ajustar-cena-periodo-intensidade.spec.ts`

**Steps:**
  1. Clicar em 'Dia' e depois 'Noite'
    - expect: Apenas um botão pressionado por vez; texto de status alterna Dia/Noite e o visual da cena muda
  2. Mover o slider para 0 (Leve), 1 (Normal), 2 (Forte) usando mouse e teclado (setas, Home, End)
    - expect: Valor muda entre 0 e 2; intensidade do efeito (ex.: quantidade de gotas) varia visivelmente
    - expect: Rótulos Leve/Normal/Forte exibidos sob o slider

### 2. 2. Casos de borda

**Seed:** `tests/seed.spec.ts`

#### 2.1. Temperatura negativa exibida corretamente

**File:** `tests/clima-das-filiais/borda-temperatura-negativa.spec.ts`

**Steps:**
  1. Localizar a mínima negativa (ex.: Reykjavik domingo, -4°)
    - expect: Sinal '-' exibido, sem truncamento ou quebra de layout
    - expect: Coerência máxima >= mínima em todas as 48 células

#### 2.2. Cartões Mais quente/Mais frio com empate

**File:** `tests/clima-das-filiais/borda-empate-temperaturas.spec.ts`

**Steps:**
  1. Mockar a API com duas filiais com a mesma temperatura máxima (e mínima)
    - expect: Cartão exibe uma única cidade de forma determinística, sem erro
    - expect: 'Chuva agora' reflete 0 filiais ('Nenhuma filial'?) ou plural correto ('2 filiais') quando mockado com 0 e 2+ chuvas

#### 2.3. Hash direto para sala e hash inválido

**File:** `tests/clima-das-filiais/borda-hash-url.spec.ts`

**Steps:**
  1. Abrir diretamente https://tsvini.github.io/flowdesk/lab/#toquio em aba nova
    - expect: Sala de Tóquio abre após carregamento dos dados
  2. Alterar o hash para #atlantis (cidade inexistente)
    - expect: Não deve quebrar; esperado: voltar ao mapa ou mensagem de filial não encontrada. Observado: permanece na sala anterior (ver OBS-03)
  3. Usar botão Voltar/Avançar do navegador entre mapa e sala
    - expect: Navegação do histórico alterna corretamente mapa e sala

#### 2.4. Cliques repetidos e rápidos

**File:** `tests/clima-das-filiais/borda-cliques-rapidos.spec.ts`

**Steps:**
  1. Clicar rapidamente em várias filiais e em 'Voltar ao mapa' em sequência; duplo clique em um dia
    - expect: Sem erros de console, estado final consistente com o último clique

#### 2.5. Ajustes de cena não persistem nem alteram dados reais

**File:** `tests/clima-das-filiais/borda-persistencia-cena.spec.ts`

**Steps:**
  1. Em Tóquio, mudar para Neve/Dia/Forte, voltar ao mapa e conferir temperatura e clima no mapa e na grade
    - expect: Dados reais do mapa e da grade permanecem (Tóquio 9°, Chuva)
  2. Reabrir a sala de Tóquio e recarregar a página
    - expect: Cena volta à condição real (ou persiste de forma documentada)

#### 2.6. Responsividade em viewport móvel (375x700) e tablet

**File:** `tests/clima-das-filiais/borda-responsivo.spec.ts`

**Steps:**
  1. Abrir a página com viewport 375x700
    - expect: Sem rolagem horizontal da página (scrollWidth = 375)
    - expect: Observado: menu lateral ocupa ~222px dos 375px sem colapsar (ver OBS-05)
    - expect: Mapa, grade e botões continuam clicáveis e legíveis
  2. Repetir em 768x1024 e 1920x1080
    - expect: Layout se adapta sem sobreposição de rótulos de cidades no mapa

#### 2.7. Navegação por teclado e acessibilidade

**File:** `tests/clima-das-filiais/borda-teclado-a11y.spec.ts`

**Steps:**
  1. Usar Tab/Shift+Tab, Enter e Espaço pelos botões do mapa, grade e painel 'Ajustar cena'
    - expect: Ordem de foco lógica, foco visível, Enter/Espaço ativam botões
    - expect: 'Ajustar cena' (summary) abre/fecha por teclado
    - expect: Todos os botões têm nome acessível; o botão 'Reykjavik, Hoje' etc. têm rótulo correto

#### 2.8. Fuso horário e hora local das filiais

**File:** `tests/clima-das-filiais/borda-fuso-horario.spec.ts`

**Steps:**
  1. Comparar hora local de cada filial e 'Brasília' com UTC offsets (Florianópolis -3, Nova York -5, Londres 0, Reykjavik 0, Dubai +4, Cingapura +8, Tóquio +9, Sydney +11) com relógio do navegador em outro fuso
    - expect: Horas e indicador dia/noite corretos independente do fuso do navegador
    - expect: Virada de dia coerente (ex.: Dubai 00:22 noite)

### 3. 3. Tratamento de erros

**Seed:** `tests/seed.spec.ts`

#### 3.1. API indisponível: usa último dado salvo com aviso

**File:** `tests/clima-das-filiais/erro-api-offline.spec.ts`

**Steps:**
  1. Abortar (route.abort) todas as chamadas a api.open-meteo.com e abrir a página
    - expect: Página não quebra; mapa e grade continuam renderizados
    - expect: Rodapé: 'Dados reais da Open-Meteo de 27/11, 17:00 (sem conexão com a API agora, mostrando o último dado salvo)'
    - expect: Console registra 2 erros net::ERR_FAILED (esperado)
    - expect: Observado: cabeçalho ainda mostra data de hoje, mas dados são de 27/11 (ver OBS-02)

#### 3.2. API retorna 500/429/timeout

**File:** `tests/clima-das-filiais/erro-api-http.spec.ts`

**Steps:**
  1. Mockar respostas 500, 429 e atraso > 30s
    - expect: Mesmo fallback de dado salvo com aviso, sem tela em branco, sem spinner infinito

#### 3.3. Resposta malformada ou incompleta

**File:** `tests/clima-das-filiais/erro-resposta-invalida.spec.ts`

**Steps:**
  1. Mockar JSON inválido, array com 7 filiais, weather_code desconhecido (ex.: 99 ou null), temperatura null
    - expect: Sem exceção não tratada; ícone/estado padrão para código desconhecido; valor ausente exibido como '--' ou fallback, nunca 'NaN°' ou 'undefined'

#### 3.4. Só uma das duas chamadas falha

**File:** `tests/clima-das-filiais/erro-falha-parcial.spec.ts`

**Steps:**
  1. Falhar apenas a chamada daily e depois apenas a current
    - expect: Parte com dado exibe-se normalmente; parte sem dado indica indisponibilidade; comportamento consistente do aviso do rodapé

#### 3.5. Recuperação após voltar a conexão

**File:** `tests/clima-das-filiais/erro-recuperacao.spec.ts`

**Steps:**
  1. Carregar offline, remover o bloqueio e recarregar
    - expect: Dados reais voltam e o rodapé volta a 'atualizados agora'

#### 3.6. Sala aberta enquanto API cai

**File:** `tests/clima-das-filiais/erro-sala-offline.spec.ts`

**Steps:**
  1. Offline, abrir sala de uma filial e um dia da grade
    - expect: Sala abre com dados do fallback, sem erro de script

### 4. 4. Validações

**Seed:** `tests/seed.spec.ts`

#### 4.1. Consistência entre mapa, cartões, grade e sala

**File:** `tests/clima-das-filiais/validacao-consistencia.spec.ts`

**Steps:**
  1. Comparar temperatura e condição atual de cada filial no mapa, na primeira coluna da grade, na sala e na resposta da API
    - expect: Todos os valores iguais (arredondamento consistente)
    - expect: Contagem em 'Chuva agora' = filiais com condição Chuva/Tempestade conforme regra documentada

#### 4.2. Célula do dia abre a sala do dia e data corretos

**File:** `tests/clima-das-filiais/validacao-dia-correto.spec.ts`

**Steps:**
  1. Para cada um dos 6 dias de uma filial (ex.: Londres), clicar na célula e ler o texto da sala
    - expect: Máxima/mínima/condição na sala = os da célula clicada
    - expect: Data 'Previsão para dd/mm' = data real do dia (anteontem=hoje-2, ... domingo=hoje+3)
    - expect: Observado: Londres sábado (10°) abriu com 12°/9° e 'Previsão para 30/11'; Reykjavik domingo mostrou 30/11 em vez de 06/12 (ver BUG-01)

#### 4.3. Textos em português e formato de dados

**File:** `tests/clima-das-filiais/validacao-textos-formato.spec.ts`

**Steps:**
  1. Revisar textos, singular/plural e formatos
    - expect: '1 filial' vs 'N filiais'; 'máxima 1 graus' deveria ser 'grau' no singular (ver OBS-04)
    - expect: Hora HH:MM 24h, datas dd/mm, temperatura inteira com '°'
    - expect: Cabeçalhos de dia ('Hoje' com inicial maiúscula vs demais minúsculas) consistentes

#### 4.4. Slider de intensidade respeita limites

**File:** `tests/clima-das-filiais/validacao-slider.spec.ts`

**Steps:**
  1. Via teclado e via script tentar definir valor -1, 3 e 1.5
    - expect: Valor limitado a 0-2 em passos inteiros (min=0, max=2, step=1)

#### 4.5. Menu lateral: itens fora do escopo do lab

**File:** `tests/clima-das-filiais/validacao-menu.spec.ts`

**Steps:**
  1. Clicar em Início, Missões, Quadro, Chamados, FlowChat, Caça aos bugs, Carreira e depois em 'Filiais'
    - expect: Itens externos não quebram a tela nem alteram a URL de forma inesperada; aviso 'Essas áreas são do curso Vida de QA' permanece
    - expect: 'Filiais' mantém a tela de clima ativa (marcada com selo 'novo')

#### 4.6. Sem erros de console no fluxo completo

**File:** `tests/clima-das-filiais/validacao-console.spec.ts`

**Steps:**
  1. Executar carga, abrir 3 salas, ajustar cena e voltar monitorando o console
    - expect: 0 erros e 0 avisos com a API disponível
