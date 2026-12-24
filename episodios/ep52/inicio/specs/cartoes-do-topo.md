# Cartões do topo do mapa

## Test Scenarios

### 1. Cartões do topo

**Seed:** `tests/seed.spec.ts`

#### 1.1. Chuva agora conta chuva e tempestade

**File:** `tests/cartoes-do-topo.spec.ts`

**Steps:**
  1. Antes de abrir a tela, trocar o clima das 8 filiais com mudarOAgora: Londres com chuva (61), Tóquio com tempestade (95), Reykjavik com neve (71) e as outras com sol (0).
  2. Abrir a tela com clima.abrir().
    - expect: Chuva agora mostra "2 filiais".

#### 1.2. Uma filial só, no singular

**File:** `tests/cartoes-do-topo.spec.ts`

**Steps:**
  1. Antes de abrir a tela, deixar só Londres com chuva (61) e as outras 7 com sol (0).
  2. Abrir a tela com clima.abrir().
    - expect: Chuva agora mostra "1 filial".

#### 1.3. Nenhuma filial com chuva

**File:** `tests/cartoes-do-topo.spec.ts`

**Steps:**
  1. Antes de abrir a tela, deixar as 8 filiais com sol (0).
  2. Abrir a tela com clima.abrir().
    - expect: Chuva agora mostra "Nenhuma".

#### 1.4. Mais quente e mais frio

**File:** `tests/cartoes-do-topo.spec.ts`

**Steps:**
  1. Antes de abrir a tela, deixar Dubai com 31.4, Londres com 9.2, Reykjavik com -3.4 e as outras com 15.
  2. Abrir a tela com clima.abrir().
    - expect: Mais quente mostra "Dubai 31°".
    - expect: Mais frio mostra "Reykjavik -3°".

#### 1.5. No empate, vale a primeira da lista

**File:** `tests/cartoes-do-topo.spec.ts`

**Steps:**
  1. Antes de abrir a tela, deixar Nova York e Sydney com 28, Londres e Reykjavik com 2 e as outras com 15.
  2. Abrir a tela com clima.abrir().
    - expect: Mais quente mostra "Nova York 28°".
    - expect: Mais frio mostra "Londres 2°".
