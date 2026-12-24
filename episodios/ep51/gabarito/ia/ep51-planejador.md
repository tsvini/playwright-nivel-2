> Sessão real de IA, 24/12/2026. O agente playwright-test-planner, que o `npx playwright init-agents --loop=vscode` cria, no GitHub Copilot do VS Code, plano grátis. O projeto é o do curso no ponto deste episódio. Pedido, passos, resposta e código guardados como saíram.

## Pedido
Escreve o plano de testes deste card em specs/cartoes-do-topo.md.

Card: Cartões do topo do mapa
- Chuva agora: quantas filiais estão com chuva ou tempestade. Sem nenhuma, aparece "Nenhuma".
- Mais quente: a filial com a maior temperatura, com o nome e o valor.
- Mais frio: a filial com a menor temperatura, com o nome e o valor.
- No empate, vale a primeira filial da lista.

## O que ele fez
13 passos, em 55 segundos. Usou três ferramentas: a busca nos arquivos, a que abre a tela (`planner_setup_page`, no projeto `tela`) e a que salva o plano (`planner_save_plan`).

## Resposta da IA
Plano de testes criado em specs/cartoes-do-topo.md.

O plano, com os 9 cenários, sem nenhuma revisão, está em `ia/specs/cartoes-do-topo.md`. O revisado, com 5, está em `specs/cartoes-do-topo.md`.
