# Cartões do topo do mapa

## Application Overview

Plano focado nos três cartões de resumo acima do mapa: contagem de chuva/tempestade, filial mais quente e filial mais fria, incluindo estados sem chuva e empates.

## Test Scenarios

### 1. Cartões do topo

**Seed:** `tests/seed.spec.ts`

#### 1.1. Chuva agora conta apenas chuvas e tempestades

**File:** `tests/cartoes-do-topo.spec.ts`

**Steps:**
  1. Abrir o laboratório pelo ponto de partida tests/seed.spec.ts e aguardar a resposta da API de clima atual.
    - expect: Os cartões aparecem acima do mapa com os rótulos Chuva agora, Mais quente e Mais frio.
  2. Mockar com mudarOAgora o weather_code de algumas filiais com chuva ou tempestade e deixar as demais em sol, nublado, neve ou neblina.
    - expect: O cartão Chuva agora mostra a quantidade exata das filiais mockadas com weather_code correspondente a chuva ou tempestade.
  3. Usar expect em cima do texto esperado gerado pela regra de classificação, sem copiar valores da tela.
    - expect: A contagem não inclui neve, neblina, sol ou nublado.

#### 1.2. Chuva agora mostra Nenhuma sem filiais chuvosas

**File:** `tests/cartoes-do-topo.spec.ts`

**Steps:**
  1. Mockar com mudarOAgora todas as 8 filiais com weather_code que não sejam chuva nem tempestade.
    - expect: O cartão Chuva agora mostra exatamente o texto Nenhuma.
  2. Com uma filial em chuva e uma em tempestade, repetir a carga.
    - expect: O texto Nenhuma deixa de aparecer e passa a existir a contagem correta das duas filiais.

#### 1.3. Mais quente exibe a filial de maior temperatura atual

**File:** `tests/cartoes-do-topo.spec.ts`

**Steps:**
  1. Mockar temperatures_2m diferentes para todas as filiais, usando o fixture clima e mudarOAgora.
    - expect: Mais quente mostra o nome da filial com o maior valor e a temperatura desse mesmo valor formatada com °.
  2. Repetir com temperaturas incluindo um valor negativo e um valor positivo.
    - expect: A escolha continua baseada no maior número, inclusive quando todas as temperaturas são negativas.

#### 1.4. Mais frio exibe a filial de menor temperatura atual

**File:** `tests/cartoes-do-topo.spec.ts`

**Steps:**
  1. Mockar temperatures_2m diferentes para todas as filiais.
    - expect: Mais frio mostra o nome da filial com o menor valor e a temperatura desse mesmo valor formatada com °.
  2. Repetir com temperaturas incluindo valores negativos.
    - expect: A menor temperatura é correta sem confundir sinal ou arredondamento.
    - expect: O nome exibido corresponde à mesma filial do menor valor bruto.

#### 1.5. Empate de mais quente usa a primeira filial da lista

**File:** `tests/cartoes-do-topo.spec.ts`

**Steps:**
  1. Mockar a maior temperatura igual em pelo menos duas filiais, com outras filiais menores.
    - expect: Mais quente mostra uma única filial.
    - expect: A filial exibida é a primeira que aparece na lista das 8 filiais em caso de empate.

#### 1.6. Empate de mais frio usa a primeira filial da lista

**File:** `tests/cartoes-do-topo.spec.ts`

**Steps:**
  1. Mockar a menor temperatura igual em pelo menos duas filiais, com outras filiais maiores.
    - expect: Mais frio mostra uma única filial.
    - expect: A filial exibida é a primeira que aparece na lista das 8 filiais em caso de empate.

#### 1.7. Empates simultâneos são determinísticos

**File:** `tests/cartoes-do-topo.spec.ts`

**Steps:**
  1. Mockar uma temperatura igual para todas as filiais.
    - expect: Mais quente usa a primeira filial da lista.
    - expect: Mais frio usa a primeira filial da lista.
    - expect: Nenhum cartão mostra mais de um nome.
  2. Mockar também chuva em pelo menos uma filial.
    - expect: Chuva agora continua refletindo o estado atual independente dos empates de temperatura.

#### 1.8. Arredondamento não altera a escolha da temperatura

**File:** `tests/cartoes-do-topo.spec.ts`

**Steps:**
  1. Mockar temperaturas distintas cuja diferença exista apenas após a primeira casa decimal.
    - expect: A filial exibida em Mais quente usa o maior valor antes do arredondamento.
    - expect: A filial exibida em Mais frio usa o menor valor antes do arredondamento.
    - expect: Os valores exibidos são a representação inteira formada pela regra temperaturaNaTela.

#### 1.9. Cartões permanecem coerentes após atualização dos dados

**File:** `tests/cartoes-do-topo.spec.ts`

**Steps:**
  1. Abrir a tela com um conjunto inicial mockado e conferir os três cartões.
    - expect: Os cartões representam o conjunto inicial.
  2. Aplicar uma nova mudança com mudarOAgora para alterar quantidade de chuva e temperaturas máximas e mínimas.
    - expect: Os três cartões são atualizados sem recarregar a página.
    - expect: Os novos nomes, valores e contagem correspondem à nova resposta da API.
