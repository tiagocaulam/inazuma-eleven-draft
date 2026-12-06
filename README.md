# ⚡ Inazuma Eleven Dream Team

Simulador tático e RPG de futebol inspirado no universo de **Inazuma Eleven**, construído inteiramente em HTML, CSS e JavaScript puro (sem frameworks ou build steps).

Jogue online: **https://tiagocaulam.github.io/inazuma-eleven-draft/**

---

## 🎮 Modos de Jogo

- **⚡ Modo Relâmpago (Draft & Torneio)**
  - Monte seu elenco escolhendo jogadores por posição com sistema de **Overall**, **Química**, **Laços de Amizade / Afinidade** e **Poder Final**.
  - Dispute torneios eliminatórios com simulação de partidas em tempo real, técnicas especiais (*Hissatsu*) e disputa de pênaltis.
- **📖 Modo História**
  - Gerencie o time ao longo da campanha: treinos, recuperação física, **Restaurante do Hibiki** (Lámen especial para recuperar energia), fisioterapia, departamento médico e eventos narrativos.
  - Acompanhe o **InaZap**, o feed interativo com reações e resenhas dos jogadores antes e depois dos jogos.
- **🏆 Ranking Global**
  - Integração opcional com **Supabase** (`supabase_ranking.sql` / `ranking_config.js`) para registrar e consultar pontuações.

---

## 🗂️ Estrutura do Projeto

```text
├── index.html              # Estrutura principal da aplicação e HUD
├── style.css               # Estilização completa (tema escuro, cards, campo, responsivo)
├── data.js                 # Base de dados de jogadores, times, técnicas e afinidades
├── ui_assets.js            # Assets de interface embutidos
├── ranking_config.js       # Configuração do ranking (Supabase)
├── supabase_ranking.sql    # Schema SQL para tabela de ranking
├── assets/ & images/       # Sprites, escudos e elementos visuais
└── js/
    ├── core.js             # Estado global, utilitários e cálculos de time/química
    ├── draft_tournament.js # Lógica de draft e chaveamento de torneios
    ├── prep.js             # Preparação pré-jogo, eventos e consumíveis
    ├── story_mode.js       # Campanha, gestão de elenco, Hibiki e fisio
    ├── inazap_engine.js    # Feed de mensagens e interações do InaZap
    ├── match_physics.js    # Motor de simulação e física das partidas
    ├── match_render.js     # Renderização visual do campo e lances
    ├── penalties.js        # Sistema de disputa de pênaltis
    ├── menu_ranking_save.js# Menu inicial, saves locais e ranking
    ├── sfx.js              # Efeitos sonoros via Web Audio API
    └── ui_main.js          # Orquestração da interface e navegação
```

---

## 🚀 Como Rodar Localmente

Como o projeto é 100% estático, basta servir os arquivos com qualquer servidor HTTP local:

```bash
# Usando Python
python3 -m http.server 8080

# Ou usando Node.js
npx serve .
```

Depois, abra `http://localhost:8080` no navegador.
