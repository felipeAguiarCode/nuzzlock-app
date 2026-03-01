# App Context
Vamos criar um app gerador de desafios de runs para jogos de pokemon, deve ter um botão de 'gerar nova run' e vai gerar um conjunto de regras para uma nova run de nuzlock

# Tech Stack
- utilize html, css e js vanilla

## HTML
- use tags semânticas
- use data-attributes sempre que for possível para facilitar recuperação de dados

## CSS
- faça o projeto pensando mobile first
- use o padrão BEM
- a aplicação deve ter uma paleta e estética 'dmg gameboy', use o '.inspo/sample.png' como exemplo
- use uma fonte ao estilo game 8 bits
- organize o css em:
  - layouts
  - screens
  - components
  - global
  - variables

## Javascript
- use sempre paradigma funcional
- use funções com prefixos claros como 'handle...', 'get...', 'set..', 'load...'
- separe um arquivo de 'state.js' para controle de estado

# APP

🌱 1️⃣ TEMPORADA: ROOKIE MODE
O que é:

É o nível de entrada do seu sistema.

Por que existe:

Ensinar disciplina sem punir demais

Criar identidade na run

Introduzir regras gradualmente

Ela não é “fácil”.
Ela é educacional.

🎭 2️⃣ IDENTIDADE DA RUN
Tema: “Treinador em Formação”
O que é:

É a camada narrativa da run.

Função no app:

Dá contexto e coesão às regras.

Sem tema, vira só uma lista de restrições.
Com tema, vira uma história.

Restrição: Não repetir tipos

Ensina:

Construção de time

Cobertura ofensiva

Diversidade estratégica

Starter obrigatório até o fim

Ensina:

Apego estratégico

Planejamento a longo prazo

Não descartar seu “projeto inicial”

📦 3️⃣ REGRAS DE CAPTURA

Essa sessão controla o caos.

2 Pokémon por rota

Permite erro.
Iniciante não deve ser punido por RNG.

Só pode usar 1 até próximo ginásio

Ensina:

Escolha consciente

Tomada de decisão

Sem limite de BST

Iniciante precisa aprender mecânicas antes de limitação técnica.

⚔️ 4️⃣ REGRAS DE BATALHA

Aqui você começa a moldar comportamento.

Pode usar itens (máx 3)

Iniciante ainda depende de suporte.
Mas limite impede spam.

Proibido Revive

Ensina:

Valor da vida do Pokémon

Consequência leve

Level cap do líder

Essa é a regra mais importante.

Ensina:

Planejamento

Controle de XP

Estratégia real

Sem isso, FireRed vira “overlevel e esmagar”.

📈 5️⃣ PROGRESSÃO LEVE

Essa sessão simula “modo carreira”.

Após cada ginásio → algo muda.

Isso:

Evita monotonia

Cria mini-arcos

Faz o jogador se adaptar

Exemplo:
“Usar só 5 Pokémon no próximo ginásio”

Isso força:

Seleção

Estratégia

Corte emocional

🛡 6️⃣ SISTEMA DE QUEDA (Soft Consequence)

Sem morte permanente.

Mas com consequência.

Se desmaiar 3 vezes → pausa de 1 ginásio.

Isso:

Ensina cuidado

Não frustra

Não destrói a run

É quase um “modo treino”.

🏆 7️⃣ OBJETIVO FINAL

Essa sessão define vitória real.

Sem isso, é só zerar o jogo.

Você adiciona critérios:

Sem repetir tipos

Starter vivo

Poucos itens

Isso cria padrão de excelência.

🎖 8️⃣ SISTEMA DE PONTUAÇÃO

Essa é a parte que transforma tudo em “modo app”.

Pontuação serve para:

Comparar runs

Criar ranking pessoal

Gamificar

Sem pontuação, não há progressão entre temporadas.

🧠 Estrutura Conceitual do Seu App

Cada temporada deveria ter:

1. Tema
2. Captura
3. Batalha
4. Progressão
5. Consequência
6. Objetivo
7. Pontuação

Isso vira o template fixo do seu gerador.

🎯 O Que Isso Ensina no Rookie?

Cobertura de tipos

Controle de nível

Gestão de recursos

Planejamento a longo prazo

Identidade de time

É literalmente uma escola de treinador.

## exemplo de uma run gerada
🌱 TEMPORADA: ROOKIE MODE

Jogo recomendado: Pokémon FireRed
Seed: RKN-104-KANTO
Dificuldade: 🟢 Iniciante Estratégico

🎭 IDENTIDADE DA RUN
🎒 Tema: “Treinador em Formação”

Você ainda não é especialista.
Está aprendendo a montar times equilibrados.

Restrição Principal:

Não pode repetir tipos no time final

Deve manter o starter até o fim

Não pode usar lendários

Simples, direto e educativo.

📦 REGRAS DE CAPTURA

1️⃣ Pode capturar até 2 Pokémon por rota
2️⃣ Se capturar dois, só pode usar um até o próximo ginásio
3️⃣ Pode substituir membros livremente
4️⃣ Sem limite de BST

Modo confortável.

⚔️ REGRAS DE BATALHA

✅ Pode usar itens em batalha (máximo 3 por batalha importante)

✅ Pode trocar livremente

❌ Não pode usar Revive

❌ Não pode ultrapassar o level do próximo líder de ginásio

Essa regra de level cap já ensina disciplina.

📈 PROGRESSÃO LEVE

Após cada ginásio:

Ginásio 1: Escolha 1 Pokémon para virar “parceiro fixo” (não pode remover)

Ginásio 3: Escolha um Pokémon para aprender um golpe diferente do padrão

Ginásio 5: Deve adicionar um Pokémon novo ao time

Ginásio 7: Só pode usar 5 Pokémon na próxima batalha

Pequenas mudanças para manter a run interessante.

🛡 SISTEMA DE QUEDA (Modo Soft)

Se Pokémon desmaiar → nada acontece

Se desmaiar 3 vezes → deve ficar 1 ginásio fora do time

Sem trauma, mas com consequência.

🏆 OBJETIVO FINAL

Vencer a Elite 4

Sem repetir tipos

Sem usar mais de 5 itens na Elite 4 inteira

Starter presente no time final

🧠 EXEMPLO DE TIME BALANCEADO
6

Exemplo:

Charizard (starter)

Jolteon (velocidade)

Vaporeon (bulk especial)

Nidoking (cobertura)

Snorlax (tanque)

Exeggutor (status e suporte)

Sem repetir tipo principal.

🎖 SISTEMA DE PONTUAÇÃO
Critério	Pontos
Respeitou todos level caps	+40
Sem repetir tipos	+50
Starter vivo no final	+30
≤5 itens na Elite 4	+40
🧘 Filosofia da Rookie Season

Aprender balanceamento

Aprender cobertura

Aprender gerenciamento de itens

Jogar sem pressão extrema

Essa run é para formar o treinador.

Se você quiser, posso agora criar:

🌿 Rookie Cozy Mode (mais relax)

🧠 Rookie Estratégico Hardcore

🐍 Rookie Monotype Veneno (especial pra você)

🎲 Ou gerar um desafio diário aleatório iniciante como se seu app tivesse sorteado agora

Qual você quer testar primeiro?

# Organização
- crie uma pasta chamada 'data' e dentro dela separe todas possibilidades de cada sessão do gerador em um arquivo chamado 'seed.json'