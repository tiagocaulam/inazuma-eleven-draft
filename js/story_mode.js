// ============================================================================
// MODO HISTÓRIA (WIP — FASES 1, 2 & 3)
// Status Puros (FOR/TEC/DEF/VEL/FIS), Prancheta sem Rerolls, Pré-Temporada,
// Liga Viva + Jornal InaNews, Substituições/Lesões/Faltas & Mundial de Clubes
// ============================================================================

function normalizeStoryPlayerKey(p) {
  const raw = typeof p === "string" ? p : (p?.fullName || p?.name || "");
  if (typeof normalizePlayerFullName === "function") {
    return normalizePlayerFullName(raw).trim().toLowerCase();
  }
  return String(raw || "").trim().toLowerCase();
}

function shuffleStoryCopy(list) {
  const arr = Array.isArray(list) ? [...list] : [];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

function getStorySquadAvgLevel() {
  const players = Object.values(state.squad || {}).filter(Boolean);
  if (players.length === 0) return 1;
  const sum = players.reduce((acc, p) => acc + (typeof getPlayerLevel === "function" ? getPlayerLevel(p) : 1), 0);
  return Math.max(1, Math.round(sum / players.length));
}

function getPlayerAttrAvg(player, role = null) {
  if (!player) return 75;
  const r = role || player.pos || "MF";
  const st = typeof calcPlayerAttributes === "function" ? calcPlayerAttributes(player, r) : { for: 75, tec: 75, def: 75, vel: 75, fis: 75 };
  return Math.round(((st.for || 75) + (st.tec || 75) + (st.def || 75) + (st.vel || 75) + (st.fis || 75)) / 5);
}

function applyStoryAttrGain(player, role = null, amount = 2) {
  if (!player || amount <= 0) return;
  if (!player.bonusStats) player.bonusStats = { for: 0, tec: 0, def: 0, vel: 0, fis: 0 };
  const r = role || player.pos || "MF";
  const mainGain = Math.max(1, Math.round(amount));
  const secGain = Math.max(1, Math.floor(amount * 0.7));
  if (r === "FW") {
    player.bonusStats.for = (player.bonusStats.for || 0) + mainGain;
    player.bonusStats.vel = (player.bonusStats.vel || 0) + secGain;
  } else if (r === "MF") {
    player.bonusStats.tec = (player.bonusStats.tec || 0) + mainGain;
    player.bonusStats.vel = (player.bonusStats.vel || 0) + secGain;
  } else {
    player.bonusStats.def = (player.bonusStats.def || 0) + mainGain;
    player.bonusStats.fis = (player.bonusStats.fis || 0) + secGain;
  }
}

function applyStorySquadAttrGain(amount = 1) {
  const slots = typeof getSlots === "function" ? getSlots() : [];
  slots.forEach((slot) => {
    const p = state.squad?.[slot.id];
    if (p) applyStoryAttrGain(p, slot.role, amount);
  });
}

function wrapStoryClipboardHTML(innerHTML, clipTitle = "PRANCHETA TÁTICA • MODO HISTÓRIA (WIP)") {
  if (typeof isStoryMode !== "function" || !isStoryMode()) return innerHTML;
  return `
    <div class="story-clipboard-frame">
      <div class="story-clipboard-header">
        <div class="story-clip-clamp" aria-hidden="true"><span></span></div>
        <div class="story-clipboard-title-row">
          <span class="story-clip-label">${escapeHtml(clipTitle)}</span>
          <span class="story-wip-pill">BETA WIP</span>
        </div>
      </div>
      <div class="story-clipboard-body">
        ${innerHTML}
      </div>
    </div>
  `;
}

function clearStoryIntroRuntime() {
  if (typeof window !== "undefined") {
    if (window._storyIntroTypeTimer) {
      clearInterval(window._storyIntroTypeTimer);
      window._storyIntroTypeTimer = null;
    }
    if (window._storyIntroKeyHandler && typeof document !== "undefined" && typeof document.removeEventListener === "function") {
      document.removeEventListener("keydown", window._storyIntroKeyHandler);
      window._storyIntroKeyHandler = null;
    }
  }
}

function initFreshStoryIntroState() {
  clearStoryIntroRuntime();
  state.storyRun = {
    active: true,
    wip: true,
    phase: "INTRO",
    introStep: 0,
    bench: [],
    usedFullNames: [],
    leagueFullNames: [],
    freeAgentPool: [],
    preseason: null,
    newsIssues: [],
    unreadNews: 0,
    cwc: null,
    league: null
  };
  return state.storyRun;
}

function beginStoryDraftFromIntro(nameVal = "") {
  const cleanVal = String(nameVal || state.draftTeamName || "").trim();
  state.draftTeamName = cleanVal;
  if (typeof setSavedTeamName === "function" && cleanVal) setSavedTeamName(cleanVal);
  clearStoryIntroRuntime();
  if (state.spinTimerId) {
    clearTimeout(state.spinTimerId);
    state.spinTimerId = null;
  }
  if (typeof stopRouletteSpinAudio === "function") stopRouletteSpinAudio();
  state.isSpinning = false;
  state.phase = "draft";
  state.squad = {};
  state.selectedPlayer = null;
  state.peekField = false;
  state.swapSlotId = null;
  state.swapBenchIdx = null;
  state.rerollsLeft = 0;
  state.usedTeamIds = [];
  state.tournament = createFreshTournamentState();
  if (!state.storyRun) initFreshStoryIntroState();
  state.storyRun.phase = "DRAFT";
  spinNextTeam(false);
}

// ============================================================================
// ATO I — NARRAÇÃO INTERATIVA ESTILO RPG / VISUAL NOVEL (MODO HISTÓRIA WIP)
// ============================================================================
function renderStoryIntroScreen() {
  const container = document.getElementById("main-screen-container");
  if (!container) return;

  clearStoryIntroRuntime();
  if (!state.storyRun) initFreshStoryIntroState();
  state.storyRun.phase = "INTRO";

  const curName = state.draftTeamName !== null && state.draftTeamName !== undefined
    ? state.draftTeamName
    : (typeof getSavedTeamName === "function" ? getSavedTeamName() : "");

  const step = Math.max(0, Math.min(4, Number(state.storyRun.introStep) || 0));
  state.storyRun.introStep = step;

  const ffIco = typeof ffLogoIconHTML === "function" ? ffLogoIconHTML("inline-ui-icon") : "";
  const boltIco = typeof buildInazumaBoltSVG === "function" ? buildInazumaBoltSVG("inline-svg-icon") : "";
  const formIco = typeof formationIconHTML === "function" ? formationIconHTML("inline-ui-icon") : "";
  const raimonSrc = UI.raimonEmblem || "";
  const ffSrc = UI.ffLogo || raimonSrc;
  const campSrc = UI.iconCampinho || UI.locRiverbank || "";

  const scenes = [
    {
      bg: UI.stadiumBg || "",
      chapter: "ATO I · CONVITE DA FEDERAÇÃO",
      speakerIcon: ffSrc,
      speaker: "DIRETOR DA FEDERAÇÃO",
      text: "Treinador! A nova Série A Inazuma acaba de abrir uma vaga especial. Você foi escolhido para assumir o 10º clube e construir uma equipe do zero!",
      visualHTML: `
        <div class="story-vn-emblem-hero">
          ${ffSrc ? `<img class="story-vn-hero-crest" src="${ffSrc}" alt="Federação Inazuma" />` : ""}
          <div class="story-vn-eyebrow">TEMPORADA INAUGURAL • FASES 1, 2 &amp; 3 (WIP)</div>
          <h2 class="story-vn-hero-title">PROJETO CLUBE ESPECIAL</h2>
          <p class="story-vn-hero-sub">Do rascunho na Prancheta Tática ao Mundial de Clubes em Status Puros</p>
        </div>
      `
    },
    {
      bg: UI.stadiumBg || "",
      chapter: "ATO I · REGULAMENTO DA SÉRIE A",
      speakerIcon: ffSrc,
      speaker: "DIRETOR DA FEDERAÇÃO",
      text: "Dez clubes se enfrentam em turno único de 9 rodadas — sem jogadores repetidos na liga. O Top 2 vai direto ao Mundial de Clubes, e 3º e 4º disputam o Play-In.",
      visualHTML: `
        <div class="story-vn-visual-head">
          <div class="story-vn-eyebrow">REGRAS DO CAMPEONATO</div>
          <h3 class="story-vn-stage-title">Série A Inazuma — Turno Único</h3>
        </div>
        <div class="story-vn-rules-strip">
          <div class="story-vn-rule-tile">
            <span class="story-vn-rule-kpi">10 CLUBES</span>
            <span class="story-vn-rule-desc">9 rodadas (empate vale 1 pt)</span>
          </div>
          <div class="story-vn-rule-tile">
            <span class="story-vn-rule-kpi">ZERO CLONES</span>
            <span class="story-vn-rule-desc">Nenhum atleta repetido na liga</span>
          </div>
          <div class="story-vn-rule-tile">
            <span class="story-vn-rule-kpi">TOP 2 / G-4</span>
            <span class="story-vn-rule-desc">Mundial direto • 3º–4º Play-In</span>
          </div>
        </div>
      `
    },
    {
      bg: UI.locTraining || UI.stadiumBg || "",
      chapter: "ATO I · PRANCHETA & STATUS PUROS",
      speakerIcon: raimonSrc,
      speaker: "COMISSÃO TÉCNICA",
      text: "Na Prancheta Tática você monta seus 11 titulares na roleta (sem rerolls!). Os jogos usam Status Puros (FOR/TEC/DEF/VEL/FIS), Pré-Temporada de 3 dias, Liga Viva e o jornal InaNews!",
      visualHTML: `
        <div class="story-vn-visual-head">
          <div class="story-vn-eyebrow">SEUS INSTRUMENTOS DE TREINADOR</div>
          <h3 class="story-vn-stage-title">Prancheta, Scout &amp; InaNews</h3>
        </div>
        <div class="story-vn-rules-strip">
          <div class="story-vn-rule-tile">
            <span class="story-vn-rule-kpi">11 TITULARES</span>
            <span class="story-vn-rule-desc">Roleta sem rerolls na Prancheta</span>
          </div>
          <div class="story-vn-rule-tile">
            <span class="story-vn-rule-kpi">STATUS PUROS</span>
            <span class="story-vn-rule-desc">FOR · TEC · DEF · VEL · FIS nos duelos</span>
          </div>
          <div class="story-vn-rule-tile">
            <span class="story-vn-rule-kpi">LIGA VIVA</span>
            <span class="story-vn-rule-desc">Pré-Temporada, InaNews &amp; Mundial</span>
          </div>
        </div>
      `
    },
    {
      bg: UI.locRiverbank || UI.stadiumBg || "",
      chapter: "ATO I · PENEIRAS NO CAMPINHO",
      speakerIcon: raimonSrc,
      speaker: "COMISSÃO TÉCNICA",
      text: "Seu elenco começa sem reservas — mas craques sem clube disputam rachões 5x5 no Campinho! Vença esses duelos para contratar até 5 reservas.",
      visualHTML: `
        <div class="story-vn-bench-preview">
          <div class="story-vn-bench-head">
            ${campSrc ? `<img class="story-vn-camp-ico" src="${campSrc}" alt="" />` : ""}
            <div>
              <div class="story-vn-eyebrow">EXPANSÃO DE ELENCO</div>
              <h3 class="story-vn-stage-title">BANCO DE 5 RESERVAS · AGENTES LIVRES</h3>
            </div>
          </div>
          <div class="story-vn-slots-row">
            ${[1, 2, 3, 4, 5]
              .map((num) => `
                <div class="story-vn-slot-chip">
                  <span class="svsc-num">VAGA ${num}</span>
                  <span class="svsc-tag">5x5 Livre</span>
                </div>
              `)
              .join("")}
          </div>
        </div>
      `
    },
    {
      bg: UI.stadiumBg || "",
      chapter: "ATO I · REGISTRO DO CLUBE",
      speakerIcon: ffSrc,
      speaker: "DIRETOR DA FEDERAÇÃO",
      text: "Tudo pronto na federação! Batize o seu clube, escolha sua formação inicial e abra a Prancheta Tática para escalar seus 11 titulares.",
      visualHTML: `
        <div class="story-vn-contract-card">
          <div class="story-vn-visual-head" style="text-align:left;">
            <div class="story-vn-eyebrow">REGISTRO OFICIAL NA SÉRIE A</div>
            <h3 class="story-vn-stage-title">Assinatura de Clube &amp; Esquema</h3>
          </div>
          <div class="story-intro-config">
            <div class="story-config-row">
              <label for="story-intro-team-name">${raimonSrc ? `<img src="${raimonSrc}" alt="" class="inline-ui-icon" />` : ""} Nome do Seu Clube:</label>
              <input
                type="text"
                id="story-intro-team-name"
                class="draft-team-name-input"
                maxlength="28"
                placeholder="Ex: Inazuma Phoenix (padrão: Dream Team)"
                value="${escapeHtml(curName || "")}"
              />
            </div>
            <div class="story-config-row">
              <span>${formIco} Formação Inicial:</span>
              <div class="formation-pills" style="margin:0; justify-content:flex-start;">
                ${["4-3-3", "4-4-2", "3-4-3", "3-5-2"]
                  .map(
                    (f) => `<button type="button" class="form-pill ${state.formation === f ? "selected" : ""}" data-story-form="${f}">${f}</button>`
                  )
                  .join("")}
              </div>
            </div>
          </div>
        </div>
      `
    }
  ];

  const scene = scenes[step] || scenes[0];
  const skipTypeNow = Boolean(state.storyRun._skipIntroTypeOnce);
  state.storyRun._skipIntroTypeOnce = false;

  container.innerHTML = `
    <div class="story-vn-stage">
      ${scene.bg ? `<div class="story-vn-bg" style="background-image:url('${scene.bg}');"></div>` : ""}
      <div class="story-vn-scrim"></div>
      <div class="story-vn-content">
        <div class="story-vn-topbar">
          <div class="story-vn-top-left">
            <span class="story-phase-badge">${ffIco} ${escapeHtml(scene.chapter)}</span>
            <span class="story-wip-pill">WIP</span>
            <div class="story-vn-progress" aria-label="Progresso da introdução">
              ${scenes
                .map((_, idx) => `<span class="story-vn-pip ${idx < step ? "is-done" : idx === step ? "is-active" : ""}"></span>`)
                .join("")}
            </div>
          </div>
          <div class="story-vn-top-right">
            <button type="button" class="story-vn-nav-btn" id="btn-story-back-menu">← Menu</button>
            ${
              step < 4
                ? `<button type="button" class="story-vn-nav-btn is-skip" id="btn-story-skip-intro">Pular ▶▶</button>`
                : ""
            }
          </div>
        </div>

        <div class="story-vn-visual">
          ${scene.visualHTML}
        </div>

        <div class="story-vn-dialog-box" id="story-vn-dialog-box">
          <div class="story-vn-speaker">
            ${scene.speakerIcon ? `<img src="${scene.speakerIcon}" alt="" />` : ""}
            <span>${escapeHtml(scene.speaker)}</span>
          </div>
          <p class="story-vn-text" id="story-vn-dialogue-text" data-full-text="${escapeHtml(scene.text)}">${
            skipTypeNow ? `${escapeHtml(scene.text)}` : `<span class="story-vn-caret" aria-hidden="true"></span>`
          }</p>
          <div class="story-vn-dialog-actions">
            <span class="story-vn-step-counter">${step + 1} / ${scenes.length} · Clique na caixa ou Próximo</span>
            <div class="story-vn-btn-group">
              ${
                step > 0
                  ? `<button type="button" class="ie-cmd-btn story-vn-prev-btn" id="btn-story-prev"><span>← Anterior</span></button>`
                  : ""
              }
              ${
                step < 4
                  ? `<button type="button" class="ie-cmd-btn ie-cmd-green" id="btn-story-next"><span>Próximo ▶</span></button>`
                  : `<button type="button" class="ie-cmd-btn ie-cmd-gold" id="btn-story-begin-draft">${boltIco}<span>ABRIR PRANCHETA TÁTICA ▶</span></button>`
              }
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  // Efeito máquina de escrever no diálogo (pula instantaneamente ao clicar ou completar)
  const textEl = document.getElementById("story-vn-dialogue-text");
  let typingDone = skipTypeNow;
  const finishTypingNow = () => {
    if (window._storyIntroTypeTimer) {
      clearInterval(window._storyIntroTypeTimer);
      window._storyIntroTypeTimer = null;
    }
    typingDone = true;
    if (textEl) textEl.textContent = scene.text;
  };

  if (!skipTypeNow && textEl && typeof setInterval === "function") {
    let charIdx = 0;
    window._storyIntroTypeTimer = setInterval(() => {
      charIdx += 1;
      if (charIdx >= scene.text.length) {
        finishTypingNow();
      } else {
        textEl.innerHTML = `${escapeHtml(scene.text.slice(0, charIdx))}<span class="story-vn-caret" aria-hidden="true"></span>`;
      }
    }, 16);
  }

  const goToStep = (nextIdx, skipAnim = false) => {
    clearStoryIntroRuntime();
    state.storyRun.introStep = Math.max(0, Math.min(4, nextIdx));
    state.storyRun._skipIntroTypeOnce = Boolean(skipAnim);
    renderStoryIntroScreen();
  };

  const nameInput = document.getElementById("story-intro-team-name");
  if (nameInput) {
    nameInput.addEventListener("input", () => {
      state.draftTeamName = nameInput.value;
    });
    nameInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        beginStoryDraftFromIntro(nameInput.value);
      }
    });
  }

  container.querySelectorAll("[data-story-form]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const f = btn.getAttribute("data-story-form");
      if (f && DB.formations?.[f]) {
        state.formation = f;
        goToStep(step, true);
      }
    });
  });

  const backBtn = document.getElementById("btn-story-back-menu");
  if (backBtn) {
    backBtn.addEventListener("click", () => {
      if (typeof goToMenu === "function") goToMenu();
    });
  }

  const skipBtn = document.getElementById("btn-story-skip-intro");
  if (skipBtn) {
    skipBtn.addEventListener("click", () => goToStep(4, false));
  }

  const prevBtn = document.getElementById("btn-story-prev");
  if (prevBtn) {
    prevBtn.addEventListener("click", () => goToStep(step - 1, true));
  }

  const nextBtn = document.getElementById("btn-story-next");
  if (nextBtn) {
    nextBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      goToStep(step + 1, false);
    });
  }

  const dialogBox = document.getElementById("story-vn-dialog-box");
  if (dialogBox) {
    dialogBox.addEventListener("click", (e) => {
      const target = e.target;
      if (target && typeof target.closest === "function" && target.closest("button, input, select, textarea, label")) {
        return;
      }
      if (!typingDone) {
        finishTypingNow();
      } else if (step < 4) {
        goToStep(step + 1, false);
      }
    });
  }

  const startBtn = document.getElementById("btn-story-begin-draft");
  if (startBtn) {
    startBtn.addEventListener("click", () => {
      beginStoryDraftFromIntro(nameInput ? nameInput.value : state.draftTeamName);
    });
  }

  if (typeof document !== "undefined" && typeof document.addEventListener === "function") {
    const keyFn = (e) => {
      if (state.phase !== "story_intro") {
        clearStoryIntroRuntime();
        return;
      }
      const activeTag = document.activeElement?.tagName;
      if (activeTag === "INPUT" || activeTag === "TEXTAREA") return;
      if (e.key === "Enter" || e.key === " " || e.key === "ArrowRight") {
        e.preventDefault();
        if (!typingDone) finishTypingNow();
        else if (step < 4) goToStep(step + 1, false);
        else beginStoryDraftFromIntro(nameInput ? nameInput.value : state.draftTeamName);
      } else if (e.key === "ArrowLeft" && step > 0) {
        e.preventDefault();
        goToStep(step - 1, true);
      }
    };
    window._storyIntroKeyHandler = keyFn;
    document.addEventListener("keydown", keyFn);
  }
}

// ============================================================================
// ATO II -> III: CONFIRMAÇÃO DO ELENCO NA PRANCHETA & ABERTURA DA SÉRIE A
// ============================================================================
function renderStorySquadRevealScreen() {
  const container = document.getElementById("main-screen-container");
  if (!container) return;
  clearStoryIntroRuntime();
  if (!state.storyRun) initFreshStoryIntroState();
  state.storyRun.phase = "SQUAD_REVEAL";

  if (state.draftTeamName === null || state.draftTeamName === undefined) {
    state.draftTeamName = typeof getSavedTeamName === "function" ? getSavedTeamName() : "";
  }

  const boltIco = typeof buildInazumaBoltSVG === "function" ? buildInazumaBoltSVG("inline-svg-icon") : "";
  const revealBody = `
    <div class="story-reveal-banner">
      <div class="story-reveal-copy">
        <div class="story-reveal-eyebrow">${boltIco} ELENCO FECHADO (11/11) • SÉRIE A INAZUMA</div>
        <h3>Titulares garantidos e sem clones na liga!</h3>
        <p>Seu banco começa com <strong>5 vagas abertas</strong> — vença partidas <strong>5x5 no Campinho</strong> durante a temporada para contratar reservas livres.</p>
      </div>
      <div class="story-reveal-cta-col">
        <button class="ie-cmd-btn ie-cmd-green" id="btn-start-story-league">
          <span>INICIAR SÉRIE A (10 TIMES) ▶</span>
        </button>
      </div>
    </div>

    <div class="story-reveal-controls">
      <div class="story-reveal-name-group">
        <label for="draft-team-name-input">${uiAssetIconHTML("raimonEmblem", "", "inline-ui-icon")} Clube:</label>
        <input
          type="text"
          id="draft-team-name-input"
          class="draft-team-name-input"
          maxlength="28"
          placeholder="Ex: Inazuma Phoenix"
          value="${escapeHtml(state.draftTeamName || "")}"
        />
      </div>
      <div class="story-reveal-form-row">
        <span>Formação:</span>
        <div class="formation-pills" style="margin:0;">
          ${["4-3-3", "4-4-2", "3-4-3", "3-5-2"]
            .map((f) => `<button type="button" class="form-pill ${state.formation === f ? "selected" : ""}" data-reveal-form="${f}">${f}</button>`)
            .join("")}
        </div>
      </div>
    </div>

    ${buildPitchHTML(true)}
  `;

  container.innerHTML = wrapStoryClipboardHTML(revealBody, "PRANCHETA TÁTICA • 11 TITULARES PRONTOS");

  const nameInputEl = document.getElementById("draft-team-name-input");
  if (nameInputEl) {
    nameInputEl.addEventListener("input", () => {
      state.draftTeamName = nameInputEl.value;
    });
    nameInputEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        startStorySerieACampaign();
      }
    });
  }

  container.querySelectorAll("[data-reveal-form]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const f = btn.getAttribute("data-reveal-form");
      if (f && typeof switchTeamFormation === "function" && switchTeamFormation(f)) {
        renderDraftScreen();
      }
    });
  });

  const goBtn = document.getElementById("btn-start-story-league");
  if (goBtn) {
    goBtn.addEventListener("click", () => {
      if (nameInputEl) state.draftTeamName = nameInputEl.value.trim();
      startStorySerieACampaign();
    });
  }

  container.querySelectorAll("[data-slot]").forEach((el) => {
    el.addEventListener("click", () => handleFieldSlotClick(el.getAttribute("data-slot")));
  });
}

// ============================================================================
// GERADOR DA SÉRIE A (10 TIMES, TURNO ÚNICO, ZERO CLONES)
// ============================================================================
function buildStoryRoundRobinSchedule(teamIds) {
  const n = teamIds.length;
  const arr = [...teamIds];
  const rounds = [];
  for (let r = 0; r < n - 1; r++) {
    const matches = [];
    for (let i = 0; i < n / 2; i++) {
      const a = arr[i];
      const b = arr[n - 1 - i];
      const swap = (r + i) % 2 === 1;
      matches.push({
        homeId: swap ? b : a,
        awayId: swap ? a : b,
        scoreH: null,
        scoreA: null,
        played: false
      });
    }
    rounds.push(matches);
    const fixed = arr[0];
    const rest = arr.slice(1);
    const last = rest.pop();
    rest.unshift(last);
    arr.splice(0, arr.length, fixed, ...rest);
  }
  return rounds;
}

const STORY_TIER_ARCHETYPES = {
  TITLE: {
    stars: [5, 4, 3],
    core: [1, 1, 0, 0, -1],
    role: [-2, -3, -4],
    minOvr: 79,
    maxOvr: 95,
    label: "Candidato ao Título"
  },
  CONTENDER: {
    stars: [3, 2],
    core: [0, 0, -1, -1, -2, -2],
    role: [-3, -4, -5],
    minOvr: 77,
    maxOvr: 93,
    label: "Briga pelo G-4"
  },
  UNDERDOG: {
    stars: [2],
    core: [-2, -2, -3, -3, -4, -4],
    role: [-5, -6, -6, -7],
    minOvr: 75,
    maxOvr: 91,
    label: "Surpresa da Liga"
  },
  CWC_CONTENDER: {
    stars: [5, 4, 3],
    core: [2, 1, 1, 0, 0],
    role: [-1, -2, -3],
    minOvr: 81,
    maxOvr: 96,
    label: "Força Continental"
  },
  CWC_ELITE: {
    stars: [6, 5, 4, 3],
    core: [3, 2, 1, 1],
    role: [0, -1, -2],
    minOvr: 83,
    maxOvr: 97,
    label: "Gigante Mundial"
  },
  FRIENDLY_LEVE: {
    stars: [-5],
    core: [-7, -8, -8, -9, -9, -10],
    role: [-10, -11, -11, -12],
    minOvr: 65,
    maxOvr: 79,
    label: "Amistoso Leve"
  },
  FRIENDLY_EQ: {
    stars: [-2],
    core: [-4, -5, -5, -6, -6, -7],
    role: [-7, -8, -8, -9],
    minOvr: 70,
    maxOvr: 79,
    label: "Amistoso Equilibrado"
  },
  FRIENDLY_FORTE: {
    stars: [0],
    core: [-2, -3, -3, -4, -4, -5],
    role: [-5, -6, -6, -7],
    minOvr: 73,
    maxOvr: 84,
    label: "Amistoso Forte"
  }
};

function createLivingStoryRivalPlayer(rawPlayer, role = "MF") {
  return {
    ...rawPlayer,
    pos: rawPlayer.pos || role,
    _storyLiving: true,
    level: Math.max(1, Number(rawPlayer.level) || 1),
    bonusStats: { for: 0, tec: 0, def: 0, vel: 0, fis: 0, ...(rawPlayer.bonusStats || {}) },
    bonusPower: 0,
    moveEvoCount: Number(rawPlayer.moveEvoCount) || 0,
    keshin: rawPlayer.keshin ? { ...rawPlayer.keshin } : null,
    learnedSecretManual: Boolean(rawPlayer.learnedSecretManual),
    learnedLvlMilestones: Array.isArray(rawPlayer.learnedLvlMilestones) ? [...rawPlayer.learnedLvlMilestones] : []
  };
}

function pickTieredUniquePlayersForClub(buckets, formKey, usedKeys, tier = "CONTENDER", baseCenterOvr = 85, maxCapOvr = null) {
  const slots = DB.formations?.[formKey]?.slots || DB.formations["4-3-3"].slots;
  const spec = STORY_TIER_ARCHETYPES[tier] || STORY_TIER_ARCHETYPES.CONTENDER;
  const allOffsets = shuffleStoryCopy([...spec.stars, ...spec.core, ...spec.role]);
  const slotTargets = slots.map((sl, idx) => {
    const off = allOffsets[idx % allOffsets.length] || 0;
    const rawT = baseCenterOvr + off;
    const ceiling = maxCapOvr !== null ? Math.min(spec.maxOvr, maxCapOvr) : spec.maxOvr;
    return { sl, targetOvr: Math.max(spec.minOvr, Math.min(ceiling, rawT)) };
  });

  // Garante que o craque/goleiro/atacante receba os maiores alvos quando houver estrelas disponíveis
  const roster = new Array(slots.length).fill(null);
  slotTargets.forEach(({ sl, targetOvr }, idx) => {
    let sourcePool = (buckets[sl.role] || []).filter((e) => !usedKeys.has(e.key));
    if (maxCapOvr !== null) {
      const capped = sourcePool.filter((e) => (e.player.ovr || 80) <= maxCapOvr);
      if (capped.length > 0) sourcePool = capped;
    }
    if (sourcePool.length === 0) {
      const allRoles = ["MF", "DF", "FW", "GK"].flatMap((r) => buckets[r] || []);
      sourcePool = allRoles.filter((e) => !usedKeys.has(e.key));
      if (maxCapOvr !== null) {
        const capped = sourcePool.filter((e) => (e.player.ovr || 80) <= maxCapOvr);
        if (capped.length > 0) sourcePool = capped;
      }
    }
    if (sourcePool.length === 0) return;
    sourcePool.sort(
      (a, b) =>
        Math.abs((a.player.ovr || 80) - targetOvr) - Math.abs((b.player.ovr || 80) - targetOvr)
    );
    const windowSize = Math.min(sourcePool.length, 6);
    const chosen = sourcePool[Math.floor(Math.random() * windowSize)];
    usedKeys.add(chosen.key);
    roster[idx] = createLivingStoryRivalPlayer(chosen.player, sl.role);
  });
  return roster.filter(Boolean);
}

const STORY_FRIENDLY_INVENTED_CLUB_NAMES = [
  "Big Eleven",
  "Storm Giraffes",
  "Thunder Foxes",
  "Crimson Rhinos",
  "Turbo Owls",
  "Iron Sharks",
  "Solar Wolves",
  "Vortex Bears",
  "Neon Falcons",
  "Blaze Cobras",
  "Hyper Penguins",
  "Frost Lions",
  "Shadow Stags",
  "Volt Tigers"
];

function buildStoryFriendlyClubs(buckets, baseUsedKeys, freeAgentKeys, usedClubIds = new Set()) {
  const friendlyUsed = new Set([...baseUsedKeys, ...freeAgentKeys]);
  const defs = [
    {
      id: "story_friendly_leve",
      difficulty: "LEVE",
      diffLabel: "Leve · Clube Convidado",
      desc: "Adversário acessível (OVR < 80) ideal para testar a formação e ganhar ritmo sem pressão.",
      name: "Big Eleven",
      tier: "FRIENDLY_LEVE",
      formKey: "4-4-2",
      baseCenter: 80,
      maxCapOvr: 79,
      xpReward: 75,
      emblem: UI.ffLogo || UI.raimonEmblem || ""
    },
    {
      id: "story_friendly_eq",
      difficulty: "EQUILIBRADO",
      diffLabel: "Equilibrado · Amistoso Tático",
      desc: "Elenco equilibrado (OVR ≤ 80) ótimo para testar entrosamento, velocidade e bola aérea.",
      name: "Storm Giraffes",
      tier: "FRIENDLY_EQ",
      formKey: "4-3-3",
      baseCenter: 82,
      maxCapOvr: 80,
      xpReward: 105,
      emblem: UI.ffLogo || UI.raimonEmblem || ""
    },
    {
      id: "story_friendly_forte",
      difficulty: "FORTE",
      diffLabel: "Forte · Desafio Especial",
      desc: "Teste exigente para medir força contra titulares fortes (+bônus alto de XP em campo).",
      name: "Thunder Foxes",
      tier: "FRIENDLY_FORTE",
      formKey: "3-5-2",
      baseCenter: 84,
      maxCapOvr: 84,
      xpReward: 140,
      emblem: UI.ffLogo || UI.raimonEmblem || ""
    }
  ];

  const pickedNames = shuffleStoryCopy(STORY_FRIENDLY_INVENTED_CLUB_NAMES).slice(0, defs.length);
  const nonLeagueCrestTeams = shuffleStoryCopy(
    (DB.teams || []).filter((tm) => tm && tm.id && tm.emblem && !usedClubIds.has(tm.id))
  );
  const fallbackCrestTeams = shuffleStoryCopy(
    (DB.teams || []).filter((tm) => tm && tm.id && tm.emblem && !nonLeagueCrestTeams.some((n) => n.id === tm.id))
  );
  const crestPool = [...nonLeagueCrestTeams, ...fallbackCrestTeams];

  return defs.map((def, idx) => {
    const crestTeam = crestPool[idx] || null;
    const roster = pickTieredUniquePlayersForClub(buckets, def.formKey, friendlyUsed, def.tier, def.baseCenter, def.maxCapOvr);
    const ovrList = roster.map((p) => p.ovr || 76);
    const avgOvr = ovrList.length > 0 ? Math.round(ovrList.reduce((a, b) => a + b, 0) / ovrList.length) : 76;
    const minOvr = ovrList.length > 0 ? Math.min(...ovrList) : 72;
    const maxOvr = ovrList.length > 0 ? Math.max(...ovrList) : 79;
    return {
      id: def.id,
      sourceTeamId: crestTeam?.id || null,
      difficulty: def.difficulty,
      diffLabel: def.diffLabel,
      desc: def.desc,
      xpReward: def.xpReward,
      name: pickedNames[idx] || def.name,
      emblem: crestTeam?.emblem || def.emblem,
      formation: def.formKey,
      baseOvr: avgOvr,
      ovrRange: `${minOvr}–${maxOvr}`,
      _storyLivingRoster: true,
      players: roster
    };
  });
}

function startStorySerieACampaign() {
  clearTournamentTimers(false);
  resetSquadPrepBonuses();

  const chosenTeamName = typeof setSavedTeamName === "function"
    ? setSavedTeamName(
        state.draftTeamName !== undefined && state.draftTeamName !== null
          ? state.draftTeamName
          : (typeof getSavedTeamName === "function" ? getSavedTeamName() : "")
      )
    : "Dream Team";

  const usedKeys = new Set();
  Object.values(state.squad || {}).forEach((p) => {
    if (!p) return;
    p.injury = null;
    const key = normalizeStoryPlayerKey(p);
    if (key) usedKeys.add(key);
  });

  // Dedup global de todos os jogadores restantes do DB
  const dedupMap = new Map();
  (DB.teams || []).forEach((tm) => {
    (tm.players || []).forEach((pl) => {
      const key = normalizeStoryPlayerKey(pl);
      if (!key || usedKeys.has(key)) return;
      const existing = dedupMap.get(key);
      if (!existing || (pl.ovr || 0) > (existing.player.ovr || 0)) {
        dedupMap.set(key, {
          key,
          player: pl,
          sourceTeamId: tm.id,
          sourceTeamName: tm.name,
          emblem: tm.emblem
        });
      }
    });
  });

  const buckets = { GK: [], DF: [], MF: [], FW: [] };
  shuffleStoryCopy([...dedupMap.values()]).forEach((entry) => {
    const pos = ["GK", "DF", "MF", "FW"].includes(entry.player.pos) ? entry.player.pos : "MF";
    buckets[pos].push(entry);
  });

  const userAvgOvr = Math.max(80, Math.min(92, calcSquadStats().ovr || 85));

  // Seleciona 9 identidades distintas de clubes rivais (3 Título, 3 G-4, 3 Surpresa) com variedade interna real de OVR
  const clubIdentities = shuffleStoryCopy(
    (DB.teams || []).filter((tm) => tm && tm.id && tm.name)
  ).slice(0, 9);

  const formKeys = ["4-3-3", "4-4-2", "3-4-3", "3-5-2"];
  const tierPlan = ["TITLE", "TITLE", "TITLE", "CONTENDER", "CONTENDER", "CONTENDER", "UNDERDOG", "UNDERDOG", "UNDERDOG"];
  const rivalLeagueTeams = clubIdentities.map((club, idx) => {
    const formKey = formKeys[idx % formKeys.length];
    const tier = tierPlan[idx] || "CONTENDER";
    const roster = pickTieredUniquePlayersForClub(buckets, formKey, usedKeys, tier, userAvgOvr);
    const avgOvr = roster.length > 0
      ? Math.round(roster.reduce((a, p) => a + (p.ovr || 80), 0) / roster.length)
      : 83;
    return {
      id: `story_${club.id}`,
      sourceTeamId: club.id,
      name: club.name,
      emblem: club.emblem || UI.ffLogo || "",
      formation: formKey,
      tier,
      _storyLivingRoster: true,
      baseOvr: avgOvr,
      players: roster,
      isUser: false,
      pts: 0,
      p: 0,
      w: 0,
      d: 0,
      l: 0,
      gf: 0,
      ga: 0,
      gd: 0,
      form: []
    };
  });

  // Agentes Livres reservados para peneiras 5x5 (totalmente disjuntos dos 10 clubes!)
  const remainingEntries = ["GK", "DF", "MF", "FW"]
    .flatMap((r) => buckets[r])
    .filter((e) => !usedKeys.has(e.key));

  const freeAgents = [];
  const freeAgentKeys = new Set();
  const pickFreeAgentsByPos = (pos, maxCount) => {
    const pool = remainingEntries
      .filter((e) => (e.player.pos || "MF") === pos && !usedKeys.has(e.key) && !freeAgentKeys.has(e.key))
      .sort((a, b) => (b.player.ovr || 80) - (a.player.ovr || 80));
    const slice = shuffleStoryCopy(pool.slice(0, maxCount * 2)).slice(0, maxCount);
    slice.forEach((e) => {
      freeAgentKeys.add(e.key);
      freeAgents.push({
        id: String(e.player.id),
        key: e.key,
        role: pos,
        sourceTeamId: e.sourceTeamId,
        sourceTeamName: "Agente Livre (Sem Clube)"
      });
    });
  };
  pickFreeAgentsByPos("GK", 10);
  pickFreeAgentsByPos("DF", 20);
  pickFreeAgentsByPos("MF", 24);
  pickFreeAgentsByPos("FW", 18);

  // 3 clubes convidados para Amistosos de Pré-Temporada (nomes inventados + emblemas reais + jogadores OVR < 80 fora da Série A)
  const usedLeagueClubIds = new Set(clubIdentities.map((c) => c.id));
  const friendlyClubs = buildStoryFriendlyClubs(buckets, usedKeys, freeAgentKeys, usedLeagueClubIds);

  const userClubEntry = {
    id: "story_user",
    name: chosenTeamName,
    emblem: UI.raimonEmblem || "",
    formation: state.formation || "4-3-3",
    baseOvr: userAvgOvr,
    isUser: true,
    pts: 0,
    p: 0,
    w: 0,
    d: 0,
    l: 0,
    gf: 0,
    ga: 0,
    gd: 0,
    form: []
  };

  const allLeagueTeams = [userClubEntry, ...rivalLeagueTeams];
  const teamIds = allLeagueTeams.map((t) => t.id);
  const schedule = buildStoryRoundRobinSchedule(teamIds);
  const teamsById = Object.fromEntries(allLeagueTeams.map((t) => [t.id, t]));

  const stages = schedule.map((roundMatches, rIdx) => {
    const userMatch = roundMatches.find((m) => m.homeId === "story_user" || m.awayId === "story_user");
    const oppId = userMatch.homeId === "story_user" ? userMatch.awayId : userMatch.homeId;
    const oppTeam = teamsById[oppId] || rivalLeagueTeams[0];
    return createTournamentStage({
      stageName: `Rodada ${rIdx + 1} · Série A`,
      oppTeam,
      competition: "SERIE_A",
      ovrBoost: 0,
      oppBuffPct: 0,
      oppLevel: 1,
      isStoryLeague: true,
      allowDraw: true,
      storyRoundIdx: rIdx
    });
  });

  if (!state.storyRun) initFreshStoryIntroState();
  state.storyRun.phase = "PRESEASON";
  state.storyRun.bench = [];
  state.storyRun.usedFullNames = [...usedKeys];
  state.storyRun.leagueFullNames = [...usedKeys];
  state.storyRun.freeAgentPool = freeAgents;
  state.storyRun.preseason = {
    dayIndex: 0,
    maxDays: 3,
    actionsLeft: 3,
    maxActionsPerDay: 3,
    friendlyPlayedToday: false,
    lastFriendlySummary: null,
    dayDialogueSeen: {},
    lastDialogueReaction: null,
    completedDays: 0,
    pickingFriendly: false,
    log: [],
    friendlyClubs
  };
  state.storyRun.newsIssues = [];
  state.storyRun.unreadNews = 0;
  state.storyRun.cwc = null;
  state.storyRun.league = {
    roundIndex: 0,
    teams: allLeagueTeams,
    schedule,
    playerStats: {},
    lastRoundResults: [],
    lastUserMatchRatings: [],
    activeStatsTab: "ratings"
  };

  state.phase = "tournament";
  state.tournament = {
    ...createFreshTournamentState(),
    rankingTeamName: chosenTeamName,
    stages
  };

  if (typeof generateStoryIntroInaNews === "function") {
    generateStoryIntroInaNews(state.storyRun);
  }
  if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
  renderMainScreen();
}

// ============================================================================
// SISTEMA DE NOTAS (0.0 A 10.0) & SIMULAÇÃO DE RODADA DA SÉRIE A
// ============================================================================
function computePlayerMatchRating({
  role = "MF",
  goals = 0,
  assists = 0,
  passesOk = 0,
  passesTry = 0,
  dribblesOk = 0,
  steals = 0,
  blocks = 0,
  saves = 0,
  teamGF = 0,
  teamGA = 0
}) {
  let score = 6.0;
  if (teamGF > teamGA) score += 0.4;
  else if (teamGF === teamGA) score += 0.1;
  else score -= 0.3;

  score += (goals || 0) * 1.15;
  score += (assists || 0) * 0.85;
  score += ((steals || 0) + (blocks || 0)) * 0.34;
  score += (dribblesOk || 0) * 0.24;

  const pTry = Math.max(0, passesTry || 0);
  const pOk = Math.max(0, passesOk || 0);
  if (pTry >= 2) {
    const acc = pOk / pTry;
    score += Math.min(0.85, acc * 0.55 + Math.min(6, pOk) * 0.05);
  }

  if (role === "GK") {
    score += Math.min(2.6, (saves || 0) * 0.62);
    if (teamGA === 0) score += 0.9;
    else score -= Math.min(1.8, teamGA * 0.45);
  } else if (role === "DF") {
    if (teamGA === 0) score += 0.55;
    else if (teamGA >= 2) score -= Math.min(0.8, (teamGA - 1) * 0.25);
  }

  const clamped = Math.max(3.5, Math.min(10.0, score));
  return Number(clamped.toFixed(1));
}

function getRatingBadgeClass(rating) {
  const r = Number(rating) || 6.0;
  if (r >= 8.5) return "is-elite";
  if (r >= 7.5) return "is-great";
  if (r >= 6.5) return "is-good";
  return "is-low";
}

function recordPlayerLeagueStats(league, entry) {
  if (!league || !entry || !entry.id) return;
  if (!league.playerStats) league.playerStats = {};
  const pid = String(entry.id);
  const prev = league.playerStats[pid] || {
    id: pid,
    name: entry.name,
    sprite: entry.sprite || "",
    role: entry.role || "MF",
    teamId: entry.teamId || "",
    teamName: entry.teamName || "",
    teamEmblem: entry.teamEmblem || "",
    isUser: Boolean(entry.isUser),
    matches: 0,
    goals: 0,
    assists: 0,
    steals: 0,
    saves: 0,
    cleanSheets: 0,
    goalsConceded: 0,
    ratingSum: 0,
    avgRating: 0,
    bestRating: 0,
    lastRating: 6.0
  };
  prev.matches += 1;
  prev.goals += entry.goals || 0;
  prev.assists += entry.assists || 0;
  prev.steals += (entry.steals || 0) + (entry.blocks || 0);
  prev.saves += entry.saves || 0;
  if (entry.role === "GK") {
    if ((entry.teamGA || 0) === 0) prev.cleanSheets += 1;
    prev.goalsConceded += entry.teamGA || 0;
  }
  const rVal = Number(entry.rating) || 6.0;
  prev.ratingSum = Number((prev.ratingSum + rVal).toFixed(2));
  prev.avgRating = Number((prev.ratingSum / Math.max(1, prev.matches)).toFixed(2));
  prev.bestRating = Math.max(prev.bestRating || 0, rVal);
  prev.lastRating = rVal;
  if (entry.isUser) {
    prev.isUser = true;
    prev.teamId = "story_user";
    prev.teamName = entry.teamName || prev.teamName;
    prev.teamEmblem = entry.teamEmblem || prev.teamEmblem;
  }
  league.playerStats[pid] = prev;
}

function applyMatchScoreToTableRow(row, gf, ga) {
  if (!row) return;
  row.p = (row.p || 0) + 1;
  row.gf = (row.gf || 0) + gf;
  row.ga = (row.ga || 0) + ga;
  row.gd = row.gf - row.ga;
  if (gf > ga) {
    row.w = (row.w || 0) + 1;
    row.pts = (row.pts || 0) + 3;
    row.form = [...(row.form || []).slice(-4), "W"];
  } else if (gf === ga) {
    row.d = (row.d || 0) + 1;
    row.pts = (row.pts || 0) + 1;
    row.form = [...(row.form || []).slice(-4), "D"];
  } else {
    row.l = (row.l || 0) + 1;
    row.form = [...(row.form || []).slice(-4), "L"];
  }
}

function sortStoryLeagueStandings(teams) {
  if (!Array.isArray(teams)) return [];
  return teams.sort(
    (a, b) =>
      (b.pts || 0) - (a.pts || 0) ||
      (b.w || 0) - (a.w || 0) ||
      (b.gd || 0) - (a.gd || 0) ||
      (b.gf || 0) - (a.gf || 0) ||
      (b.isUser ? 1 : 0) - (a.isUser ? 1 : 0)
  );
}

function simulateClubPlayerStatsForAiTeam(league, teamRow, gf, ga) {
  const roster = Array.isArray(teamRow?.players) ? teamRow.players : [];
  if (roster.length === 0) return;

  const fwPool = roster.filter((p) => p.pos === "FW");
  const mfPool = roster.filter((p) => p.pos === "MF");
  const dfPool = roster.filter((p) => p.pos === "DF");
  const gkPlayer = roster.find((p) => p.pos === "GK") || roster[0];

  const goalsBy = {};
  const assistsBy = {};
  const stealsBy = {};
  const savesBy = {};

  const pickWeighted = (arr) => {
    if (!arr || arr.length === 0) return roster[Math.floor(Math.random() * roster.length)];
    return arr[Math.floor(Math.random() * arr.length)];
  };

  for (let g = 0; g < gf; g++) {
    const scorerPool = fwPool.length && Math.random() < 0.72 ? fwPool : mfPool.length ? mfPool : roster;
    const sc = pickWeighted(scorerPool);
    if (sc) goalsBy[sc.id] = (goalsBy[sc.id] || 0) + 1;
    if (Math.random() < 0.75) {
      const assPool = [...mfPool, ...fwPool].filter((x) => x.id !== sc?.id);
      const as = pickWeighted(assPool);
      if (as) assistsBy[as.id] = (assistsBy[as.id] || 0) + 1;
    }
  }

  const teamSteals = 4 + Math.floor(Math.random() * 6);
  for (let s = 0; s < teamSteals; s++) {
    const stPool = dfPool.length && Math.random() < 0.65 ? dfPool : mfPool;
    const st = pickWeighted(stPool);
    if (st) stealsBy[st.id] = (stealsBy[st.id] || 0) + 1;
  }

  if (gkPlayer) {
    savesBy[gkPlayer.id] = Math.max(1, 2 + Math.floor(Math.random() * 5) - Math.floor(ga * 0.4));
  }

  roster.forEach((p) => {
    const role = p.pos || "MF";
    const g = goalsBy[p.id] || 0;
    const a = assistsBy[p.id] || 0;
    const st = stealsBy[p.id] || 0;
    const sv = savesBy[p.id] || 0;
    const passesTry = role === "GK" ? 3 : 5 + Math.floor(Math.random() * 6);
    const passesOk = Math.round(passesTry * (0.68 + Math.random() * 0.25));
    const dribblesOk = role === "FW" || role === "MF" ? Math.floor(Math.random() * 3) : 0;
    const rating = computePlayerMatchRating({
      role,
      goals: g,
      assists: a,
      passesOk,
      passesTry,
      dribblesOk,
      steals: st,
      blocks: 0,
      saves: sv,
      teamGF: gf,
      teamGA: ga
    });
    recordPlayerLeagueStats(league, {
      id: p.id,
      name: p.name,
      sprite: p.sprite || "",
      role,
      teamId: teamRow.id,
      teamName: teamRow.name,
      teamEmblem: teamRow.emblem,
      isUser: false,
      goals: g,
      assists: a,
      steals: st,
      blocks: 0,
      saves: sv,
      teamGF: gf,
      teamGA: ga,
      rating
    });
    if (!Array.isArray(league._lastAiRatingsForRound)) league._lastAiRatingsForRound = [];
    league._lastAiRatingsForRound.push({
      id: String(p.id),
      name: p.name,
      sprite: p.sprite || "",
      role,
      teamId: teamRow.id,
      teamName: teamRow.name,
      teamEmblem: teamRow.emblem,
      isUser: false,
      rating
    });
  });
}

function finalizeStoryLeagueRound(st) {
  if (!st || !st.isStoryLeague || st._storyRecorded) return;
  const sr = state.storyRun;
  const league = sr?.league;
  if (!sr || !league) return;

  st._storyRecorded = true;
  const rIdx = typeof st.storyRoundIdx === "number" ? st.storyRoundIdx : (league.roundIndex || 0);
  const roundMatches = league.schedule?.[rIdx] || [];
  const teamsById = Object.fromEntries((league.teams || []).map((tm) => [tm.id, tm]));
  const userRow = teamsById["story_user"];
  const userTeamDisp = typeof getActiveTeamName === "function" ? getActiveTeamName() : (userRow?.name || "Dream Team");
  if (userRow) userRow.name = userTeamDisp;

  const uGF = Number(st.userScore) || 0;
  const uGA = Number(st.oppScore) || 0;

  // 1) Calcula Notas (0.0 a 10.0) dos 11 titulares do usuário
  const rawPlayerStats = Object.values(st.pitch?.stats?.playerStats || {});
  const gkSavesFallback = Number(st.pitch?.stats?.userSaves) || 0;
  const userRatings = rawPlayerStats.map((ps) => {
    const role = ps.role || "MF";
    const saves = role === "GK" ? Math.max(ps.saves || 0, gkSavesFallback) : (ps.saves || 0);
    const rating = computePlayerMatchRating({
      role,
      goals: ps.goals || 0,
      assists: ps.assists || 0,
      passesOk: ps.passesOk || 0,
      passesTry: ps.passesTry || 0,
      dribblesOk: ps.dribblesOk || 0,
      steals: ps.steals || 0,
      blocks: ps.blocks || 0,
      saves,
      teamGF: uGF,
      teamGA: uGA
    });
    const entry = {
      id: ps.id,
      name: ps.name,
      sprite: ps.sprite || (typeof getPlayerFormSprite === "function" ? getPlayerFormSprite(ps, role) : ""),
      role,
      teamId: "story_user",
      teamName: userTeamDisp,
      teamEmblem: UI.raimonEmblem || "",
      isUser: true,
      goals: ps.goals || 0,
      assists: ps.assists || 0,
      steals: (ps.steals || 0) + (ps.blocks || 0),
      saves,
      dribblesOk: ps.dribblesOk || 0,
      teamGF: uGF,
      teamGA: uGA,
      rating
    };
    recordPlayerLeagueStats(league, entry);
    return entry;
  }).sort((a, b) => b.rating - a.rating);

  st.storyPlayerRatings = userRatings;
  league.lastUserMatchRatings = userRatings;

  // 2) Registra os stats do time adversário do jogo do usuário (para artilharia/notas justas na liga!)
  league._lastAiRatingsForRound = [];
  const userOppRow = teamsById[st.oppTeam?.id];
  if (userOppRow) {
    simulateClubPlayerStatsForAiTeam(league, userOppRow, uGA, uGF);
  }

  // 3) Atualiza tabela para o confronto do usuário e simula os outros 4 jogos da rodada
  const roundResults = [];
  roundMatches.forEach((m) => {
    if (m.homeId === "story_user" || m.awayId === "story_user") {
      const userIsHome = m.homeId === "story_user";
      m.scoreH = userIsHome ? uGF : uGA;
      m.scoreA = userIsHome ? uGA : uGF;
      m.played = true;
      applyMatchScoreToTableRow(userRow, uGF, uGA);
      applyMatchScoreToTableRow(userOppRow, uGA, uGF);
      const hTeam = teamsById[m.homeId];
      const aTeam = teamsById[m.awayId];
      roundResults.push({
        homeName: hTeam?.name || userTeamDisp,
        homeEmblem: hTeam?.emblem || "",
        awayName: aTeam?.name || st.oppTeam?.name || "Rival",
        awayEmblem: aTeam?.emblem || "",
        scoreH: m.scoreH,
        scoreA: m.scoreA,
        involvesUser: true
      });
    } else if (!m.played) {
      const hTeam = teamsById[m.homeId];
      const aTeam = teamsById[m.awayId];
      const hOvr = hTeam?.baseOvr || 84;
      const aOvr = aTeam?.baseOvr || 84;
      const diff = (hOvr - aOvr) * 0.08 + 0.15;
      const expH = Math.max(0.35, Math.min(3.4, 1.35 + diff + (Math.random() - 0.5) * 1.4));
      const expA = Math.max(0.30, Math.min(3.2, 1.25 - diff + (Math.random() - 0.5) * 1.4));
      const scoreH = Math.min(5, Math.max(0, Math.round(expH + (Math.random() - 0.45) * 1.1)));
      const scoreA = Math.min(5, Math.max(0, Math.round(expA + (Math.random() - 0.45) * 1.1)));
      m.scoreH = scoreH;
      m.scoreA = scoreA;
      m.played = true;
      applyMatchScoreToTableRow(hTeam, scoreH, scoreA);
      applyMatchScoreToTableRow(aTeam, scoreA, scoreH);
      simulateClubPlayerStatsForAiTeam(league, hTeam, scoreH, scoreA);
      simulateClubPlayerStatsForAiTeam(league, aTeam, scoreA, scoreH);
      roundResults.push({
        homeName: hTeam?.name || "Clube",
        homeEmblem: hTeam?.emblem || "",
        awayName: aTeam?.name || "Clube",
        awayEmblem: aTeam?.emblem || "",
        scoreH,
        scoreA,
        involvesUser: false
      });
    }
  });

  league.lastRoundResults = roundResults;
  sortStoryLeagueStandings(league.teams);
  league.roundIndex = Math.min(9, rIdx + 1);

  // Registra notas individuais desta rodada para o Jornal InaNews (Seleção da Rodada)
  const roundRatings = [...userRatings];
  if (typeof league._lastAiRatingsForRound !== "undefined") {
    roundRatings.push(...(league._lastAiRatingsForRound || []));
    league._lastAiRatingsForRound = [];
  }

  // Liga Viva: todos os rivais evoluem nível, status, técnicas e despertam Keshins entre rodadas!
  const rivalHighlights = typeof evolveStoryLivingLeagueRivals === "function"
    ? evolveStoryLivingLeagueRivals(league, rIdx)
    : [];

  if (typeof tickStoryInjuriesAfterMatch === "function") {
    tickStoryInjuriesAfterMatch(st);
  }
  if (typeof generateStoryInaNewsIssue === "function") {
    generateStoryInaNewsIssue(sr, {
      editionLabel: `Rodada ${rIdx + 1} · Série A`,
      roundResults,
      rivalHighlights,
      roundRatings,
      league
    });
  }

  if (rIdx >= 8) {
    sr.phase = "SERIE_A_DONE";
  }
}

// ============================================================================
// SISTEMA BALANCEADO DE LESÕES (DM) & SUBSTITUIÇÕES EM CAMPO (FASE 3)
// ============================================================================
function countStoryInjuredPlayers() {
  const sr = state.storyRun;
  if (!sr) return 0;
  const all = [
    ...Object.values(state.squad || {}),
    ...(Array.isArray(sr.bench) ? sr.bench : [])
  ].filter(Boolean);
  return all.filter((p) => p?.injury && Number(p.injury.gamesLeft) > 0).length;
}

function applyStoryInjury(player, games = 1, reason = "Desgaste muscular") {
  if (!player) return false;
  if (player.injury && Number(player.injury.gamesLeft) > 0) return false;
  if (countStoryInjuredPlayers() >= 2) return false;
  player.injury = {
    gamesLeft: Math.max(1, Math.min(2, Number(games) || 1)),
    reason: reason || "Desgaste muscular"
  };
  return true;
}

function healStoryInjuriesBy(amount = 1) {
  const sr = state.storyRun;
  if (!sr || amount <= 0) return [];
  const recovered = [];
  const healOne = (p) => {
    if (!p?.injury || !(Number(p.injury.gamesLeft) > 0)) return;
    p.injury.gamesLeft = Math.max(0, Number(p.injury.gamesLeft) - amount);
    if (p.injury.gamesLeft <= 0) {
      p.injury = null;
      if (p.name) recovered.push(p.name);
    }
  };
  Object.values(state.squad || {}).forEach(healOne);
  (sr.bench || []).forEach(healOne);
  return recovered;
}

function ensureHealthyStoryStartingXI() {
  if (typeof isStoryMode !== "function" || !isStoryMode() || !state.storyRun) return [];
  const sr = state.storyRun;
  const bench = Array.isArray(sr.bench) ? sr.bench : [];
  const slots = typeof getSlots === "function" ? getSlots() : [];
  const autoSwapped = [];

  slots.forEach((slot) => {
    const starter = state.squad?.[slot.id];
    if (!starter?.injury || !(Number(starter.injury.gamesLeft) > 0)) return;
    let bestIdx = bench.findIndex((b) => b && (!b.injury || b.injury.gamesLeft <= 0) && b.pos === slot.role);
    if (bestIdx < 0) {
      bestIdx = bench.findIndex((b) => b && (!b.injury || b.injury.gamesLeft <= 0) && b.pos !== "GK");
    }
    if (bestIdx < 0) {
      bestIdx = bench.findIndex((b) => b && (!b.injury || b.injury.gamesLeft <= 0));
    }
    if (bestIdx >= 0) {
      const incoming = bench[bestIdx];
      state.squad[slot.id] = incoming;
      bench[bestIdx] = starter;
      autoSwapped.push({ outName: starter.name, inName: incoming.name, role: slot.role });
    }
  });
  return autoSwapped;
}

function tickStoryInjuriesAfterMatch(st) {
  if (typeof isStoryMode !== "function" || !isStoryMode() || !state.storyRun) return;
  const healed = healStoryInjuriesBy(1);
  const newlyInjured = [];
  const preEnergy = Number(state.tournament?.preMatchTeamEnergy ?? 100);
  const userNodes = st?.pitch?.userNodes || [];

  // Lesão rara somente se jogou com energia baixa ou terminou exausto em campo (nunca > 2 lesionados no clube)
  if (countStoryInjuredPlayers() < 2) {
    const tiredStarters = userNodes
      .filter((n) => n && n.role !== "GK" && !n.sentOff && n.player && !n.player.injury && (preEnergy < 45 || n.stamina < 32))
      .sort((a, b) => (a.stamina || 100) - (b.stamina || 100));
    if (tiredStarters.length > 0) {
      const cand = tiredStarters[0];
      const risk = preEnergy < 35 ? 0.28 : 0.16;
      if (Math.random() < risk) {
        const games = cand.stamina < 22 ? 2 : 1;
        const reason = preEnergy < 45 ? "Sobrecarga por baixa energia" : "Estiramento no final da partida";
        if (applyStoryInjury(cand.player, games, reason)) {
          newlyInjured.push({ name: cand.player.name, games, reason });
        }
      }
    }
  }

  if (st) {
    st.storyInjuryLog = [
      ...healed.map((name) => `✅ ${name} recebeu alta do DM e voltou aos treinos!`),
      ...newlyInjured.map((x) => `🏥 ${x.name} sofreu ${x.reason.toLowerCase()} (${x.games} ${x.games === 1 ? "jogo" : "jogos"} no DM).`)
    ];
  }
}

function getStoryInjuryBannerHTML(curTeamEnergy) {
  if (typeof isStoryMode !== "function" || !isStoryMode() || !state.storyRun) return "";
  const injuredList = [
    ...Object.values(state.squad || {}).map((p) => ({ p, loc: "Titular" })),
    ...(state.storyRun.bench || []).map((p) => ({ p, loc: "Banco" }))
  ].filter((x) => x.p?.injury && Number(x.p.injury.gamesLeft) > 0);

  const parts = [];
  if (curTeamEnergy < 45) {
    parts.push(`<div class="prep-banner-notice is-warn">⚠️ <strong>Risco de Lesão (${Math.round(curTeamEnergy)}% Energia):</strong> jogar abaixo de 45% pode causar estiramento (1–2 jogos). Visite o Dormitório ou reduza intensidade!</div>`);
  }
  if (injuredList.length > 0) {
    const namesTxt = injuredList.map((x) => `${escapeHtml(x.p.name)} (${x.p.injury.gamesLeft}J)`).join(", ");
    parts.push(`<div class="prep-banner-notice is-warn">🏥 <strong>Departamento Médico (${injuredList.length}/2):</strong> ${namesTxt} — Descanso no Dormitório reduz 1 jogo de recuperação.</div>`);
  }
  return parts.join("");
}

function performStoryInMatchSub(st, slotId, benchIdx) {
  if (typeof isStoryMode !== "function" || !isStoryMode()) return false;
  const sr = state.storyRun;
  const pitch = st?.pitch;
  if (!sr || !st || !pitch || st.finished) return false;
  const maxSubs = st.storyMaxSubs || 5;
  if ((st.storySubsUsed || 0) >= maxSubs) return false;

  const starter = state.squad?.[slotId];
  const benchP = sr.bench?.[benchIdx];
  if (!starter || !benchP) return false;
  if (benchP.injury && Number(benchP.injury.gamesLeft) > 0) return false;

  const node = (pitch.userNodes || []).find((n) => n.slotId === slotId);
  if (!node || node.sentOff) return false;

  // Troca no squad e banco
  state.squad[slotId] = benchP;
  sr.bench[benchIdx] = starter;
  const tac = typeof getTactics === "function" ? getTactics() : null;
  if (tac) {
    if (tac.captainPlayerId === starter.id) tac.captainPlayerId = benchP.id;
    if (tac.acePlayerId === starter.id) tac.acePlayerId = benchP.id;
  }

  st.storySubsUsed = (st.storySubsUsed || 0) + 1;
  node.player = benchP;
  node.aiProfile = null;
  node.effOvr = getEffectiveOvr(benchP, node.role);
  node.level = getPlayerLevel(benchP);
  node.indivPower = calcIndividualPlayerPower(benchP, node.role, node.level);
  node.attrs = calcPlayerAttributes(benchP, node.role, node.level);
  node.spd = node.attrs.vel;
  node.maxSpeed = calcNodeBaseSpeed(node.tacticalRole, node.effOvr, benchP);
  node.stamina = Math.max(85, Math.min(100, (typeof getTeamEnergyBand === "function" ? getTeamEnergyBand().startStamina : 100) || 100));
  node.keshinUsed = false;
  node.keshinState = null;
  node.keshinTimer = 0;
  node.yellowCards = 0;
  node.sentOff = false;

  // Garante histórico separado nas notas 0–10 para quem saiu e quem entrou!
  const nextStatKey = `${node.uid}__sub${st.storySubsUsed}`;
  node.statKey = nextStatKey;
  if (pitch.stats?.playerStats) {
    pitch.stats.playerStats[nextStatKey] = {
      uid: node.uid,
      statKey: nextStatKey,
      slotId: node.slotId,
      role: node.role,
      id: benchP.id,
      name: benchP.name,
      fullName: benchP.fullName || benchP.name,
      sprite: getPlayerFormSprite(benchP, node.role),
      element: benchP.element,
      teamEmblem: benchP.teamEmblem,
      teamName: benchP.teamName,
      ovr: node.effOvr,
      goals: 0, assists: 0, passesOk: 0, passesTry: 0, gkReleases: 0,
      dribblesOk: 0, dribblesTry: 0, steals: 0, blocks: 0, shots: 0, saves: 0
    };
  }

  if (typeof resolveDynamicNodeSprite === "function") {
    const dynSprite = resolveDynamicNodeSprite(node, pitch);
    node._renderedSprite = dynSprite;
    const tokEl = typeof document !== "undefined" ? document.getElementById(`pnode-${node.uid}`) : null;
    if (tokEl) {
      const avEl = tokEl.querySelector(".pitch-token-avatar");
      const nmEl = tokEl.querySelector(".pitch-token-name");
      if (avEl) avEl.src = dynSprite;
      if (nmEl) nmEl.textContent = (benchP.name || node.label).split(" ").slice(-1)[0];
    }
  }

  pitch.matchSupportInitialized = false;
  if (typeof ensureMatchSupport === "function") ensureMatchSupport(st, pitch);
  if (typeof prependNarrationLine === "function") {
    prependNarrationLine(
      st,
      "nar-pass",
      `${st.minute}' 🔄 [Substituição ${st.storySubsUsed}/${maxSubs}] Sai ${starter.name} e entra ${benchP.name} (${benchP.pos || node.role})!`,
      { name: benchP.name, sprite: getPlayerFormSprite(benchP, node.role), side: "user" },
      null,
      "FF"
    );
  }
  if (typeof syncLivePitchDOM === "function") syncLivePitchDOM(st);
  if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
  return true;
}

function buildStoryInMatchSubPanelHTML(st, contextId = "tac") {
  if (typeof isStoryMode !== "function" || !isStoryMode() || !state.storyRun) return "";
  const bench = Array.isArray(state.storyRun.bench) ? state.storyRun.bench : [];
  if (bench.length === 0) {
    return `
      <div class="story-live-sub-box is-empty">
        <strong>Substituições (0/${st.storyMaxSubs || 5}):</strong> Contrate reservas no 5x5 do Campinho ou Olheiro para poder substituir em jogo!
      </div>
    `;
  }
  const used = st?.storySubsUsed || 0;
  const maxSubs = st?.storyMaxSubs || 5;
  const selIdx = typeof state.storySubPickIdx === "number" ? state.storySubPickIdx : null;
  const nodes = st?.pitch?.userNodes || [];

  const benchBtns = bench.map((bp, i) => {
    if (!bp) return "";
    const inj = bp.injury && Number(bp.injury.gamesLeft) > 0;
    const activeCls = selIdx === i ? "is-picked" : "";
    const attrs = typeof calcPlayerAttributes === "function" ? calcPlayerAttributes(bp, bp.pos || "MF") : { for: 80, tec: 80, def: 80, vel: 80, fis: 80 };
    const mainVal = attrs[attrs.primaryKey || "tec"] || bp.ovr;
    return `
      <button type="button" class="story-live-bench-btn ${activeCls}" data-story-live-bench="${i}" ${inj || used >= maxSubs ? "disabled" : ""}>
        <img src="${getPlayerFormSprite(bp, bp.pos || "MF")}" alt="" />
        <div>
          <strong>${escapeHtml(bp.name)}</strong>
          <small>${bp.pos} · OVR ${bp.ovr} · ${String(attrs.primaryKey || "tec").toUpperCase()} ${mainVal}${inj ? ` · 🏥${bp.injury.gamesLeft}J` : ""}</small>
        </div>
      </button>
    `;
  }).join("");

  const starterBtns = selIdx !== null ? `
    <div class="story-live-sub-targets">
      <div class="story-live-sub-prompt">Escolha o titular que sai para entrar <strong>${escapeHtml(bench[selIdx]?.name || "")}</strong>:</div>
      <div class="story-live-starter-grid">
        ${nodes.map((n) => `
          <button type="button" class="story-live-starter-btn" data-story-live-out="${n.slotId}" ${n.sentOff ? "disabled" : ""}>
            <span>[${n.role}] ${escapeHtml(n.player?.name || n.slotId)}</span>
            <small>${Math.round(n.stamina)}%⚡${n.sentOff ? " · 🟥Exp" : ""}</small>
          </button>
        `).join("")}
      </div>
    </div>
  ` : "";

  return `
    <div class="story-live-sub-box" id="story-live-sub-box-${contextId}">
      <div class="story-live-sub-head">
        <strong>🔄 Banco &amp; Substituições (${used}/${maxSubs})</strong>
        <small>${used >= maxSubs ? "Limite atingido" : selIdx !== null ? "Selecione quem sai abaixo" : "Clique em um reserva para substituir"}</small>
      </div>
      <div class="story-live-bench-row">${benchBtns}</div>
      ${starterBtns}
    </div>
  `;
}

function bindStoryInMatchSubPanel(rootEl, st, onAfterSub) {
  if (!rootEl || !st) return;
  rootEl.querySelectorAll("[data-story-live-bench]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-story-live-bench"));
      if (!Number.isFinite(idx)) return;
      state.storySubPickIdx = state.storySubPickIdx === idx ? null : idx;
      if (typeof onAfterSub === "function") onAfterSub(false);
    });
  });
  rootEl.querySelectorAll("[data-story-live-out]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const slotId = btn.getAttribute("data-story-live-out");
      const bIdx = state.storySubPickIdx;
      if (slotId && typeof bIdx === "number" && performStoryInMatchSub(st, slotId, bIdx)) {
        state.storySubPickIdx = null;
        if (typeof playSfx === "function") playSfx("prep_reward");
        if (typeof onAfterSub === "function") onAfterSub(true);
      }
    });
  });
}

// ============================================================================
// FASE 2 — LIGA VIVA (EVOLUÇÃO DOS RIVAIS) & JORNAL INANEWS
// ============================================================================
function evolveStoryLivingLeagueRivals(league, rIdx) {
  const teams = Array.isArray(league?.teams) ? league.teams : [];
  const highlights = [];

  teams.forEach((tm) => {
    if (!tm || tm.isUser || !Array.isArray(tm.players)) return;
    tm._storyLivingRoster = true;
    const isTop = tm.tier === "TITLE" || tm.tier === "CWC_ELITE";
    const isMid = tm.tier === "CONTENDER" || tm.tier === "CWC_CONTENDER";
    const statCount = isTop ? 5 : isMid ? 4 : 3;
    const shuffled = shuffleStoryCopy(tm.players);

    tm.players.forEach((p, idx) => {
      p._storyLiving = true;
      p.level = Math.min(12, (Number(p.level) || 1) + 1);
      if (typeof checkAndLearnLevelMoves === "function") {
        checkAndLearnLevelMoves(p, p.pos || "MF");
      }
      if (idx < statCount) {
        applyStoryAttrGain(p, p.pos || "MF", isTop && idx < 2 ? 2 : 1);
      }
    });

    // Evolução de técnica assinatura nos destaques
    const evoCandidate = shuffled.find((p) => (p.moveEvoCount || 0) < (isTop ? 3 : 2));
    if (evoCandidate && (rIdx % 2 === 0 || isTop) && typeof evolvePlayerPrimaryMove === "function") {
      const evo = evolvePlayerPrimaryMove(evoCandidate, evoCandidate.pos || "MF");
      if (evo && highlights.length < 6) {
        highlights.push({
          clubName: tm.name,
          playerName: evoCandidate.name,
          detail: `evoluiu técnica para ${evo.nextName}`
        });
      }
    }

    // Despertar de Espírito Guerreiro (Keshin) gradual por tier
    const maxKeshins = isTop ? 3 : isMid ? 2 : 1;
    const curKeshins = tm.players.filter((p) => p.keshin).length;
    if (curKeshins < maxKeshins && rIdx >= 1 && (rIdx % 2 === 1 || isTop)) {
      const kCand = tm.players.slice().sort((a, b) => (b.ovr || 75) - (a.ovr || 75)).find((p) => !p.keshin);
      if (kCand && typeof pickCanonicalKeshinForPlayer === "function") {
        const usedK = new Set(tm.players.map((p) => p.keshin?.name).filter(Boolean));
        const k = pickCanonicalKeshinForPlayer(kCand, kCand.pos || "MF", usedK, (rIdx + 1) * 19 + curKeshins);
        kCand.keshin = k;
        highlights.push({
          clubName: tm.name,
          playerName: kCand.name,
          detail: `despertou a Incorporação 【${k.name}】`
        });
      }
    }
  });

  return highlights.slice(0, 6);
}

function pickBestXIFromRatings(ratingsList) {
  const list = Array.isArray(ratingsList) ? ratingsList.slice().sort((a, b) => (b.rating || 6) - (a.rating || 6)) : [];
  const used = new Set();
  const pickRole = (role, count) => {
    const out = [];
    for (const item of list) {
      if (out.length >= count) break;
      if (!item || used.has(item.id) || item.role !== role) continue;
      used.add(item.id);
      out.push(item);
    }
    return out;
  };
  const gks = pickRole("GK", 1);
  const dfs = pickRole("DF", 4);
  const mfs = pickRole("MF", 3);
  const fws = pickRole("FW", 3);
  return [...gks, ...dfs, ...mfs, ...fws];
}

function generateStoryIntroInaNews(sr) {
  if (!sr) return;
  const teamName = typeof getActiveTeamName === "function" ? getActiveTeamName() : "Dream Team";
  const topRivals = (sr.league?.teams || []).filter((tm) => !tm.isUser && tm.tier === "TITLE").map((tm) => tm.name).slice(0, 3);
  const issue = {
    id: `news_pre_${Date.now()}`,
    edition: "Edição Especial · Pré-Temporada",
    headline: `${teamName} abre pré-temporada visando a Série A Inazuma!`,
    subhead: `Favoritos ao título apontam ${topRivals.join(", ") || "rivais tradicionais"}, mas olheiros veem o novo clube com ótimo potencial em Status Puros.`,
    scores: [],
    radar: topRivals.map((n) => ({ clubName: n, playerName: "Elenco Principal", detail: "chega forte na briga pelo título e Mundial de Clubes" })),
    bestXI: []
  };
  sr.newsIssues = [issue];
  sr.unreadNews = 1;
}

function generateStoryInaNewsIssue(sr, { editionLabel = "Série A", roundResults = [], rivalHighlights = [], roundRatings = [], league = null }) {
  if (!sr) return;
  const userRes = (roundResults || []).find((r) => r.involvesUser);
  const userName = typeof getActiveTeamName === "function" ? getActiveTeamName() : "Dream Team";
  let headline = `${editionLabel}: Liga pega fogo na disputa pelo Mundial!`;
  if (userRes) {
    const uScore = userRes.homeName === userName ? userRes.scoreH : userRes.scoreA;
    const oScore = userRes.homeName === userName ? userRes.scoreA : userRes.scoreH;
    const opp = userRes.homeName === userName ? userRes.awayName : userRes.homeName;
    if (uScore > oScore) headline = `${userName} supera ${opp} por ${uScore}×${oScore} em duelo eletrizante!`;
    else if (uScore === oScore) headline = `${userName} e ${opp} empatam em ${uScore}×${oScore} na ${editionLabel}!`;
    else headline = `${opp} vence ${userName} (${oScore}×${uScore}) e acirra a tabela!`;
  }
  const allStats = Object.values(league?.playerStats || {});
  const leaderGoal = allStats.slice().sort((a, b) => b.goals - a.goals || b.avgRating - a.avgRating)[0];
  const subhead = leaderGoal && leaderGoal.goals > 0
    ? `Artilheiro do momento: ${leaderGoal.name} (${leaderGoal.teamName}) com ${leaderGoal.goals} gols.`
    : "Confira os destaques da Seleção da Rodada e a evolução dos clubes rivais!";

  const issue = {
    id: `news_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
    edition: editionLabel,
    headline,
    subhead,
    scores: (roundResults || []).map((r) => `${r.homeName} ${r.scoreH}×${r.scoreA} ${r.awayName}`).slice(0, 5),
    radar: (rivalHighlights || []).slice(0, 5),
    bestXI: pickBestXIFromRatings(roundRatings)
  };
  if (!Array.isArray(sr.newsIssues)) sr.newsIssues = [];
  sr.newsIssues.unshift(issue);
  if (sr.newsIssues.length > 16) sr.newsIssues = sr.newsIssues.slice(0, 16);
  sr.unreadNews = (sr.unreadNews || 0) + 1;
}

// ============================================================================
// PRÉ-TEMPORADA DE 3 DIAS (TREINO vs AMISTOSO vs DESCANSO)
// ============================================================================
function beginStorySerieAFromPreseason() {
  const sr = state.storyRun;
  const t = state.tournament;
  if (!sr || !t) return;
  t.stages = (t.stages || []).filter((s) => !s.isStoryFriendly);
  t.stageIndex = 0;
  sr.phase = "SERIE_A";
  openBetweenMatchPrep(0);
}

function ensurePreseasonDayFields(pre) {
  if (!pre || typeof pre !== "object") return;
  if (!Number.isFinite(pre.maxDays)) pre.maxDays = 3;
  if (!Number.isFinite(pre.maxActionsPerDay)) pre.maxActionsPerDay = 3;
  if (!Number.isFinite(pre.actionsLeft)) pre.actionsLeft = pre.maxActionsPerDay;
  if (typeof pre.friendlyPlayedToday !== "boolean") pre.friendlyPlayedToday = false;
  if (!pre.dayDialogueSeen || typeof pre.dayDialogueSeen !== "object") pre.dayDialogueSeen = {};
  if (!Array.isArray(pre.log)) pre.log = [];
}

function consumeStoryPreseasonAction(pre, logLine, sfxKey = "prep_reward") {
  ensurePreseasonDayFields(pre);
  pre.actionsLeft = Math.max(0, pre.actionsLeft - 1);
  pre.log.unshift(logLine);
  if (pre.log.length > 12) pre.log = pre.log.slice(0, 12);
  pre.pickingFriendly = false;
  if (typeof playSfx === "function") playSfx(sfxKey);
  if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
  renderMainScreen();
}

function runStoryPreseasonTraining() {
  const sr = state.storyRun;
  const pre = sr?.preseason;
  if (!sr || !pre || pre.dayIndex >= pre.maxDays) return;
  ensurePreseasonDayFields(pre);
  if (pre.actionsLeft <= 0) return;
  const day = pre.dayIndex + 1;
  const curE = Math.round(typeof getTeamEnergy === "function" ? getTeamEnergy() : 100);
  const lowEnergy = curE < 42;
  applyStorySquadAttrGain(2);
  (typeof getSlots === "function" ? getSlots() : []).forEach((s) => {
    const p = state.squad?.[s.id];
    if (p && typeof gainPlayerXp === "function") gainPlayerXp(p, 75, s.role);
  });
  if (typeof adjustTeamEnergy === "function") adjustTeamEnergy(-16);

  let injuryMsg = "";
  if (lowEnergy && countStoryInjuredPlayers() < 2 && Math.random() < 0.24) {
    const fieldCands = (typeof getSlots === "function" ? getSlots() : [])
      .filter((s) => s.role !== "GK" && state.squad?.[s.id] && !state.squad[s.id].injury);
    const chSlot = fieldCands[Math.floor(Math.random() * fieldCands.length)];
    if (chSlot && applyStoryInjury(state.squad[chSlot.id], 1, "Excesso de treino em baixa energia")) {
      injuryMsg = ` ⚠️ ${state.squad[chSlot.id].name} sentiu fadiga muscular (1 jogo no DM).`;
    }
  }

  consumeStoryPreseasonAction(
    pre,
    `Dia ${day}: Treino Forte (+2 Status em campo, +75 XP, -16% Energia).${injuryMsg}`,
    "level_up"
  );
}

function runStoryPreseasonCityPrep() {
  const sr = state.storyRun;
  const pre = sr?.preseason;
  if (!sr || !pre || pre.dayIndex >= pre.maxDays) return;
  ensurePreseasonDayFields(pre);
  if (pre.actionsLeft <= 0) return;
  const day = pre.dayIndex + 1;
  applyStorySquadAttrGain(1);
  if (state.tournament?.prepBonuses) {
    state.tournament.prepBonuses.chem = (state.tournament.prepBonuses.chem || 0) + 4;
  }
  (typeof getSlots === "function" ? getSlots() : []).forEach((s) => {
    const p = state.squad?.[s.id];
    if (p && typeof gainPlayerXp === "function") gainPlayerXp(p, 45, s.role);
  });
  if (typeof adjustTeamEnergy === "function") adjustTeamEnergy(-10);
  consumeStoryPreseasonAction(
    pre,
    `Dia ${day}: Centro Tático (+1 Status em campo, +4% Entrosamento, +45 XP, -10% Energia).`,
    "prep_reward"
  );
}

function runStoryPreseasonScrimmage() {
  const sr = state.storyRun;
  const pre = sr?.preseason;
  if (!sr || !pre || pre.dayIndex >= pre.maxDays) return;
  ensurePreseasonDayFields(pre);
  if (pre.actionsLeft <= 0) return;
  const day = pre.dayIndex + 1;
  if (state.tournament?.prepBonuses) {
    state.tournament.prepBonuses.chem = (state.tournament.prepBonuses.chem || 0) + 3;
  }
  (typeof getSlots === "function" ? getSlots() : []).forEach((s) => {
    const p = state.squad?.[s.id];
    if (p && typeof gainPlayerXp === "function") gainPlayerXp(p, 100, s.role);
  });
  if (typeof adjustTeamEnergy === "function") adjustTeamEnergy(-12);
  consumeStoryPreseasonAction(
    pre,
    `Dia ${day}: Campinho — Jogo-Treino (+100 XP no elenco, +3% Entrosamento, -12% Energia).`,
    "level_up"
  );
}

function runStoryPreseasonRest() {
  const sr = state.storyRun;
  const pre = sr?.preseason;
  if (!sr || !pre || pre.dayIndex >= pre.maxDays) return;
  ensurePreseasonDayFields(pre);
  const curE = Math.round(typeof getTeamEnergy === "function" ? getTeamEnergy() : 100);
  const injCnt = typeof countStoryInjuredPlayers === "function" ? countStoryInjuredPlayers() : 0;
  if (pre.actionsLeft > 0 && curE >= 95 && injCnt === 0) return;

  const day = pre.dayIndex + 1;
  if (typeof adjustTeamEnergy === "function") adjustTeamEnergy(28);
  if (state.tournament?.prepBonuses) {
    state.tournament.prepBonuses.chem = (state.tournament.prepBonuses.chem || 0) + 3;
  }
  const healed = healStoryInjuriesBy(1);
  const dmTxt = healed.length > 0 ? ` DM liberou: ${healed.join(", ")}.` : "";
  pre.log.unshift(`Dia ${day}: Dormitório — Virada de dia (+28% Energia, +3% Entrosamento).${dmTxt}`);
  if (pre.log.length > 12) pre.log = pre.log.slice(0, 12);
  pre.dayIndex++;
  pre.completedDays++;
  pre.actionsLeft = pre.maxActionsPerDay || 3;
  pre.friendlyPlayedToday = false;
  pre.lastDialogueReaction = null;
  pre.pickingFriendly = false;
  if (typeof playSfx === "function") playSfx("prep_reward");
  if (pre.dayIndex >= pre.maxDays) {
    beginStorySerieAFromPreseason();
  } else {
    if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
    renderMainScreen();
  }
}

function startStoryPreseasonFriendly(clubIdx) {
  const sr = state.storyRun;
  const pre = sr?.preseason;
  const t = state.tournament;
  if (!sr || !pre || !t) return;
  ensurePreseasonDayFields(pre);
  if (pre.dayIndex >= pre.maxDays || pre.actionsLeft <= 0 || pre.friendlyPlayedToday) return;
  const club = pre?.friendlyClubs?.[clubIdx];
  if (!club) return;
  ensureHealthyStoryStartingXI();

  const day = pre.dayIndex + 1;
  t.stages = (t.stages || []).filter((s) => !s.isStoryFriendly);
  const friendlyStage = createTournamentStage({
    stageName: `Amistoso · Dia ${day}/${pre.maxDays} vs ${club.name}`,
    oppTeam: club,
    competition: "FRIENDLY",
    oppBuffPct: 0,
    oppLevel: 1,
    isStoryFriendly: true,
    storyPreseasonDay: day - 1,
    allowDraw: true
  });
  t.stages.push(friendlyStage);
  const friendlyIdx = t.stages.length - 1;
  pre.pickingFriendly = false;
  runLiveMatchSimulation(friendlyIdx);
}

function finalizeStoryFriendlyMatch(st) {
  if (!st || !st.isStoryFriendly || st._friendlyRecorded) return;
  st._friendlyRecorded = true;
  const sr = state.storyRun;
  const pre = sr?.preseason;
  const rawPlayerStats = Object.values(st.pitch?.stats?.playerStats || {});
  const gkSavesFallback = Number(st.pitch?.stats?.userSaves) || 0;
  const ratings = rawPlayerStats.map((ps) => {
    const role = ps.role || "MF";
    const saves = role === "GK" ? Math.max(ps.saves || 0, gkSavesFallback) : (ps.saves || 0);
    const rating = computePlayerMatchRating({
      role, goals: ps.goals || 0, assists: ps.assists || 0,
      passesOk: ps.passesOk || 0, passesTry: ps.passesTry || 0,
      dribblesOk: ps.dribblesOk || 0, steals: ps.steals || 0, blocks: ps.blocks || 0,
      saves, teamGF: st.userScore || 0, teamGA: st.oppScore || 0
    });
    return {
      id: ps.id, name: ps.name,
      sprite: ps.sprite || getPlayerFormSprite(ps, role),
      role, rating
    };
  }).sort((a, b) => b.rating - a.rating);
  st.storyPlayerRatings = ratings;

  const bonusXp = st.oppTeam?.xpReward || 85;
  applyStorySquadAttrGain(2);
  if (state.tournament?.prepBonuses) {
    state.tournament.prepBonuses.chem = (state.tournament.prepBonuses.chem || 0) + 5;
  }
  (typeof getSlots === "function" ? getSlots() : []).forEach((s) => {
    const p = state.squad?.[s.id];
    if (p && typeof gainPlayerXp === "function") gainPlayerXp(p, bonusXp, s.role);
  });
  (sr?.bench || []).forEach((bp) => {
    if (bp && typeof gainPlayerXp === "function") gainPlayerXp(bp, Math.round(bonusXp * 0.5), bp.pos || "MF");
  });
  tickStoryInjuriesAfterMatch(st);
  if (typeof adjustTeamEnergy === "function") adjustTeamEnergy(-28);

  if (pre) {
    ensurePreseasonDayFields(pre);
    const day = pre.dayIndex + 1;
    pre.actionsLeft = Math.max(0, pre.actionsLeft - 1);
    pre.friendlyPlayedToday = true;
    pre.lastFriendlySummary = {
      oppName: st.oppTeam?.name || "Convidado",
      userScore: st.userScore || 0,
      oppScore: st.oppScore || 0
    };
    pre.log.unshift(
      `Dia ${day}: Amistoso ${st.userScore}×${st.oppScore} ${st.oppTeam?.name} (+2 Status em campo, +5% Quím, +${bonusXp} XP, -28% Energia).`
    );
    if (pre.log.length > 12) pre.log = pre.log.slice(0, 12);
  }
}

function pickPreseasonDialogueTrio() {
  const slots = typeof getSlots === "function" ? getSlots() : [];
  const entries = slots.map((s) => ({ slot: s, player: state.squad?.[s.id] })).filter((x) => Boolean(x.player));
  if (entries.length === 0) return [];
  const capObj = typeof getActiveTeamCaptain === "function" ? getActiveTeamCaptain() : null;
  const cap = entries.find((x) => x.player.id === capObj?.player?.id) || entries[0];
  const fw = entries.find((x) => x.player.id !== cap.player.id && x.slot.role === "FW")
    || entries.find((x) => x.player.id !== cap.player.id)
    || cap;
  const mf = entries.find((x) => x.player.id !== cap.player.id && x.player.id !== fw.player.id && (x.slot.role === "MF" || x.slot.role === "DF"))
    || entries.find((x) => x.player.id !== cap.player.id && x.player.id !== fw.player.id)
    || entries.find((x) => x.player.id !== cap.player.id)
    || cap;
  return [cap, fw, mf];
}

function buildStoryPreseasonDayDialogue(day, sr, t) {
  const trio = pickPreseasonDialogueTrio();
  if (trio.length === 0) return null;
  const [cap, fw, mf] = trio;
  const teamName = typeof getActiveTeamName === "function" ? getActiveTeamName() : "Nosso Clube";
  const nextRival = t?.stages?.[0]?.oppTeam?.name || "o primeiro rival";
  const fwMove = (fw.player && typeof getPrimaryMoveForRole === "function" && getPrimaryMoveForRole(fw.player, fw.slot.role))
    || fw.player?.hissatsu
    || "minha melhor técnica";
  const mfMove = (mf.player && typeof getPrimaryMoveForRole === "function" && getPrimaryMoveForRole(mf.player, mf.slot.role))
    || mf.player?.hissatsu
    || "nossa saída de bola";
  const lastFr = sr?.preseason?.lastFriendlySummary;

  const mkSpeaker = (entry) => ({
    name: entry.player.name,
    role: entry.slot.role,
    sprite: getPlayerFormSprite(entry.player, entry.slot.role)
  });

  if (day === 1) {
    return {
      title: "Dia 1 • Primeiro Encontro no CT",
      subtitle: "Jogadores de times diferentes se reunindo pela 1ª vez",
      lines: [
        { ...mkSpeaker(cap), text: `Pessoal, acabamos de montar o elenco de ${teamName}! Cada um veio de um canto — precisamos nos conhecer dentro de campo.` },
        { ...mkSpeaker(fw), text: `Se o passe entrar limpo perto da área pra encaixar ${fwMove}, eu garanto o perigo lá na frente!` },
        { ...mkSpeaker(mf), text: `Ainda não pegamos ritmo juntos com ${mfMove}. Um Amistoso hoje ou treino no mapa vai dizer onde precisamos ajustar!` }
      ],
      choices: [
        { label: "Vamos entrosar rápido e testar num Amistoso!", effect: { type: "chem", val: 3 }, reaction: "+3% Entrosamento — Elenco animado para o 1º teste em campo!" },
        { label: "Hoje é dia de puxar treino físico forte.", effect: { type: "xp", val: 25 }, reaction: "+25 XP em campo — Titulares ligados no ritmo de treino!" },
        { label: "Calma: primeiro vamos alinhar tática e funções.", effect: { type: "attr", val: 1 }, reaction: "+1 Status em campo — Posicionamento alinhado antes da ação!" }
      ]
    };
  }
  if (day === 2) {
    return {
      title: "Dia 2 • Ajustando a Engrenagem",
      subtitle: lastFr ? `Pós-Amistoso vs ${lastFr.oppName}` : "Segundo dia de entrosamento",
      lines: [
        { ...mkSpeaker(mf), text: lastFr
          ? `Depois daquele ${lastFr.userScore}×${lastFr.oppScore} contra ${lastFr.oppName}, já deu pra ler onde a bola corre melhor no meio!`
          : `Dia 1 passou e a conversa no vestiário tá solta — só falta testar essa linha de passe contra alguém de fora!` },
        { ...mkSpeaker(fw), text: `Começando a entender o tempo da sua bola. Mais um ajuste no mapa e vamos incomodar muito ${nextRival}!` },
        { ...mkSpeaker(cap), text: `Temos 3 ações hoje antes de descansar. Qual a prioridade do Dia 2, técnico?` }
      ],
      choices: [
        { label: "Focar na tabela rápida entre meio e ataque!", effect: { type: "chem", val: 4 }, reaction: "+4% Entrosamento — Conexão meio-ataque mais afiada!" },
        { label: "Lapidar fundamentos e finalizações.", effect: { type: "xp", val: 30 }, reaction: "+30 XP em campo — Mais precisão nos passes e chutes!" },
        { label: "Dosar o ritmo para não estourar o elenco.", effect: { type: "energy", val: 6 }, reaction: "+6% Energia — Grupo dosando fôlego com inteligência." }
      ]
    };
  }
  return {
    title: `Dia 3 • Véspera da Série A vs ${nextRival}`,
    subtitle: "Últimos acertos antes da estreia oficial",
    lines: [
      { ...mkSpeaker(cap), text: `Último dia da pré-temporada! Aquele grupo estranho do Dia 1 já virou um time de verdade pra enfrentar ${nextRival}.` },
      { ...mkSpeaker(fw), text: `Se fecharmos o dia inteiros, entro amanhã pronto pra soltar ${fwMove} no primeiro espaço que abrir!` },
      { ...mkSpeaker(mf), text: `Formação, capitão e última olhada na tabela — comando é seu antes da rodada 1, professor!` }
    ],
    choices: [
      { label: "Mentalidade agressiva: ganhar duelos desde o 1º minuto!", effect: { type: "attr", val: 1 }, reaction: "+1 Status em campo — Time pronto para pressionar!" },
      { label: "Fechar o vestiário unido como uma família!", effect: { type: "chem", val: 4 }, reaction: "+4% Entrosamento — Espírito de grupo no auge!" },
      { label: "Pés leves e cabeça fria para a estreia.", effect: { type: "energy", val: 8 }, reaction: "+8% Energia — Elenco descansado e focado na Rodada 1!" }
    ]
  };
}

function applyStoryPreseasonDialogueChoice(choiceIdx) {
  const sr = state.storyRun;
  const pre = sr?.preseason;
  if (!sr || !pre) return;
  ensurePreseasonDayFields(pre);
  const day = Math.min(pre.maxDays, pre.dayIndex + 1);
  const dlg = buildStoryPreseasonDayDialogue(day, sr, state.tournament);
  pre.dayDialogueSeen[day] = true;
  const picked = dlg?.choices?.[choiceIdx] || null;
  if (picked?.effect) {
    if (picked.effect.type === "chem" && state.tournament?.prepBonuses) {
      state.tournament.prepBonuses.chem = (state.tournament.prepBonuses.chem || 0) + picked.effect.val;
    } else if (picked.effect.type === "attr") {
      applyStorySquadAttrGain(picked.effect.val || 1);
    } else if (picked.effect.type === "xp") {
      (typeof getSlots === "function" ? getSlots() : []).forEach((s) => {
        const p = state.squad?.[s.id];
        if (p && typeof gainPlayerXp === "function") gainPlayerXp(p, picked.effect.val || 25, s.role);
      });
    } else if (picked.effect.type === "energy" && typeof adjustTeamEnergy === "function") {
      adjustTeamEnergy(picked.effect.val || 6);
    }
    pre.lastDialogueReaction = picked.reaction || "Elenco respondeu bem ao papo no vestiário!";
  }
  if (typeof playSfx === "function") playSfx("prep_reward");
  if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
  renderMainScreen();
}

function renderStoryPreseasonScreen() {
  const container = document.getElementById("main-screen-container");
  const sr = state.storyRun;
  const pre = sr?.preseason;
  const t = state.tournament;
  if (!container || !sr || !pre || !t) return;

  ensurePreseasonDayFields(pre);
  const day = Math.min(pre.maxDays, pre.dayIndex + 1);
  const actionsLeft = pre.actionsLeft;
  const maxActions = pre.maxActionsPerDay || 3;
  const isNight = actionsLeft <= 0;
  const stats = calcSquadStats();
  const curE = Math.round(typeof getTeamEnergy === "function" ? getTeamEnergy() : 100);
  const unread = sr.unreadNews || 0;
  const friendlyClubs = Array.isArray(pre.friendlyClubs) ? pre.friendlyClubs : [];

  const avgStatsSum = (typeof getSlots === "function" ? getSlots() : []).reduce(
    (acc, sl) => {
      const p = state.squad?.[sl.id];
      const st = calcPlayerAttributes(p, sl.role);
      acc.for += st.for; acc.tec += st.tec; acc.def += st.def; acc.vel += st.vel; acc.fis += st.fis;
      acc.n++;
      return acc;
    },
    { for: 0, tec: 0, def: 0, vel: 0, fis: 0, n: 0 }
  );
  const dN = Math.max(1, avgStatsSum.n);
  const teamAttrsHTML = `
    <div class="story-preseason-attrs">
      <span>FOR <strong>${Math.round(avgStatsSum.for / dN)}</strong></span>
      <span>TEC <strong>${Math.round(avgStatsSum.tec / dN)}</strong></span>
      <span>DEF <strong>${Math.round(avgStatsSum.def / dN)}</strong></span>
      <span>VEL <strong>${Math.round(avgStatsSum.vel / dN)}</strong></span>
      <span>FIS <strong>${Math.round(avgStatsSum.fis / dN)}</strong></span>
    </div>
  `;

  const benchList = Array.isArray(sr.bench) ? sr.bench : [];
  const injuredCount = typeof countStoryInjuredPlayers === "function" ? countStoryInjuredPlayers() : 0;
  const canUseRest = isNight || curE < 95 || injuredCount > 0;
  const friendlyBlocked = isNight || pre.friendlyPlayedToday;
  const nextRivalName = t.stages?.[0]?.oppTeam?.name || "Série A";
  const boltSvg = typeof buildInazumaBoltSVG === "function" ? buildInazumaBoltSVG("inline-svg-icon") : "";

  const friendlyPickerHTML = pre.pickingFriendly ? `
    <div class="story-friendly-picker">
      <div class="story-friendly-picker-head">
        <div>
          <strong>Amistosos no Estádio • Escolha o Adversário (1 por dia)</strong>
          <small style="display:block; font-size:0.72rem; color:#93c5fd; margin-top:2px;">Cansa -28% Energia, mas evolui +2 Status, +5% Entrosamento e XP em todo o elenco.</small>
        </div>
        <button type="button" class="ie-cmd-btn" id="btn-cancel-friendly-pick" style="padding:5px 12px; font-size:0.72rem; background:#334155;"><span>← Voltar ao Mapa</span></button>
      </div>
      <div class="story-friendly-grid">
        ${friendlyClubs.map((fc, idx) => `
          <div class="story-friendly-card">
            <div class="sfc-top">
              ${fc.emblem ? `<img src="${fc.emblem}" alt="" />` : ""}
              <div>
                <span class="sfc-tier">${escapeHtml(fc.diffLabel)}</span>
                <h4>${escapeHtml(fc.name)}</h4>
              </div>
            </div>
            <p>${escapeHtml(fc.desc)}</p>
            <div class="sfc-meta">OVR Médio ${fc.baseOvr} (${fc.ovrRange}) · ${fc.formation} · +${fc.xpReward} XP</div>
            <button type="button" class="ie-cmd-btn ie-cmd-green" data-start-friendly="${idx}"><span>Jogar Amistoso ▶</span></button>
          </div>
        `).join("")}
      </div>
    </div>
  ` : "";

  const preLocations = [
    {
      id: "friendly",
      locLabel: pre.friendlyPlayedToday ? "Amistoso (Feito)" : "Amistoso (-28%)",
      title: isNight
        ? "Anoiteceu — descanse no Dormitório para virar o dia"
        : pre.friendlyPlayedToday
        ? "Limite de 1 Amistoso por dia já atingido hoje"
        : "Estádio • 1 Amistoso por dia (-28% Energia, +2 Status, +5% Entrosamento e XP)",
      badgeIcon: UI.ffLogo || UI.stadiumBg || "",
      subIcon: UI.iconBattleVR || UI.ffLogo || "",
      mapX: 74,
      mapY: 28,
      tagTxt: isNight ? "Noite" : pre.friendlyPlayedToday ? "Feito Hoje" : "-28% · 1/dia",
      tagCls: friendlyBlocked ? "is-cost" : "is-gain",
      extraCls: "is-friendly-pin",
      disabled: friendlyBlocked
    },
    {
      id: "train",
      locLabel: "Treino (+2 St)",
      title: isNight
        ? "Anoiteceu — descanse no Dormitório"
        : "Treino Forte • +2 Status em campo, +75 XP (-16% Energia)",
      badgeIcon: UI.iconSecretTrain || UI.keshinPegasus || "",
      subIcon: UI.iconSpecialTrainVR || UI.steelTowerIcon || "",
      mapX: 82,
      mapY: 66,
      tagTxt: isNight ? "Noite" : "-16%",
      tagCls: "is-cost",
      extraCls: "",
      disabled: isNight
    },
    {
      id: "city",
      locLabel: "Tático (+1 St/+4%Q)",
      title: isNight
        ? "Anoiteceu — descanse no Dormitório"
        : "Centro Tático • +1 Status, +4% Entrosamento, +45 XP (-10% Energia)",
      badgeIcon: UI.iconShopBag || UI.itemShoesLegend || "",
      subIcon: UI.iconShopBoots || UI.itemShoesLegend || "",
      mapX: 50,
      mapY: 46,
      tagTxt: isNight ? "Noite" : "-10%",
      tagCls: "is-cost",
      extraCls: "",
      disabled: isNight
    },
    {
      id: "scrimmage",
      locLabel: "Campinho (+100 XP)",
      title: isNight
        ? "Anoiteceu — descanse no Dormitório"
        : "Campinho • Jogo-Treino (+100 XP no elenco, +3% Entrosamento, -12% Energia)",
      badgeIcon: UI.iconCampinho || UI.ffLogo || "",
      subIcon: UI.iconBattleVR || UI.ffLogo || "",
      mapX: 31,
      mapY: 71,
      tagTxt: isNight ? "Noite" : "-12%",
      tagCls: "is-cost",
      extraCls: "",
      disabled: isNight
    },
    {
      id: "rest",
      locLabel: isNight ? "Dormitório (Virar Dia)" : "Dormitório",
      title: isNight
        ? `Dormitório • Encerra o Dia ${day} (+28% Energia, +3% Quím, -1J DM)`
        : canUseRest
        ? "Dormitório • Descansa e vira o dia antecipado (+28% Energia, +3% Quím, -1J DM)"
        : `Energia cheia (${curE}%) — use suas ações do dia antes de descansar`,
      badgeIcon: UI.raimonEmblem || UI.iconDestVR || UI.ffLogo || "",
      subIcon: UI.onigiriIcon || UI.sportsDrink || UI.tpPendant || "",
      mapX: 19,
      mapY: 46,
      tagTxt: isNight ? "Virar Dia +28%" : canUseRest ? "+28%" : `Cheia (${curE}%)`,
      tagCls: canUseRest ? "is-gain" : "is-cost",
      extraCls: `is-rest-pin ${isNight ? "is-night-highlight" : canUseRest ? "is-rest-open" : ""}`,
      disabled: !canUseRest
    }
  ];

  const preMapImgSrc = UI.inazumaMap || UI.locTown || UI.stadiumBg;
  const mapTopText = isNight
    ? day < pre.maxDays
      ? `Anoiteceu no Dia ${day} • Clique no Dormitório para ir ao Dia ${day + 1}`
      : "Noite do último dia • Clique no Dormitório para iniciar a Série A!"
    : `Dia ${day}/${pre.maxDays} • ${actionsLeft}/${maxActions} ações hoje • Toque em um local no mapa`;

  const preMapHTML = preMapImgSrc ? `
    <div class="prep-inazuma-map-stage is-preseason-map ${isNight ? "is-night-mode" : ""}">
      <img class="prep-inazuma-map-img" src="${preMapImgSrc}" alt="Mapa da Cidade na Pré-Temporada" />
      <div class="prep-inazuma-map-shade"></div>
      <div class="prep-map-header-tag">
        <span>${mapTopText}</span>
      </div>
      <div class="prep-map-footer-tag">
        ${UI.iconDestVR ? `<img src="${UI.iconDestVR}" alt="" />` : ""}
        <span>${isNight ? "Noite em Inazuma" : "Inazuma • Dia " + day}</span>
      </div>
      ${preLocations
        .map(
          (loc) => `
        <div class="prep-map-pin ${loc.extraCls} ${loc.disabled ? "is-disabled" : ""}" data-preseason-loc="${loc.id}" style="left:${loc.mapX}%; top:${loc.mapY}%;" title="${escapeHtmlAttr(loc.title)}">
          <div class="prep-map-pin-orb">
            ${loc.badgeIcon ? `<img class="pin-main-icon" src="${loc.badgeIcon}" alt="" />` : ""}
            ${loc.subIcon ? `<span class="prep-map-pin-sub"><img src="${loc.subIcon}" alt="" /></span>` : ""}
            <span class="pin-energy-tag ${loc.tagCls}">${loc.tagTxt}</span>
          </div>
          <span class="prep-map-pin-label">${loc.locLabel}</span>
        </div>
      `
        )
        .join("")}
    </div>
  ` : "";

  const activeDialogue = !pre.dayDialogueSeen[day] && !pre.pickingFriendly
    ? buildStoryPreseasonDayDialogue(day, sr, t)
    : null;
  const dialogueCardHTML = activeDialogue ? `
    <div class="story-pre-dialogue-card">
      <div class="spd-head">
        <div>
          <span class="spd-badge">${boltSvg} RESENHA DO ELENCO</span>
          <h4>${escapeHtml(activeDialogue.title)}</h4>
          <small>${escapeHtml(activeDialogue.subtitle)}</small>
        </div>
        <button type="button" class="spd-skip-btn" id="btn-skip-pre-dialogue">✕ Fechar</button>
      </div>
      <div class="spd-lines">
        ${activeDialogue.lines
          .map(
            (ln) => `
          <div class="spd-line">
            <img class="spd-avatar" src="${ln.sprite}" alt="${escapeHtmlAttr(ln.name)}" />
            <div class="spd-bubble">
              <div class="spd-speaker">${posIconHTML(ln.role, true)} <strong>${escapeHtml(ln.name)}</strong></div>
              <p>${escapeHtml(ln.text)}</p>
            </div>
          </div>
        `
          )
          .join("")}
      </div>
      <div class="spd-choices">
        ${activeDialogue.choices
          .map(
            (ch, idx) => `
          <button type="button" class="spd-choice-btn" data-pre-dialogue-choice="${idx}">
            <span>${escapeHtml(ch.label)}</span>
          </button>
        `
          )
          .join("")}
      </div>
    </div>
  ` : "";

  const preStepsHTML = `
    <div class="story-pre-steps">
      <span class="story-pre-actions-badge">${boltSvg} ${actionsLeft}/${maxActions} Ações Hoje</span>
      ${[1, 2, 3]
        .map((n) => {
          const isDone = n - 1 < (pre.dayIndex || 0);
          const isCur = n === day;
          return `<span class="story-pre-step ${isDone ? "is-done" : isCur ? "is-current" : ""}">${isDone ? "✓ " : ""}Dia ${n}</span>`;
        })
        .join("")}
      <span class="story-pre-step is-goal">Série A</span>
    </div>
  `;

  const preTabs = [
    { key: "preseason", label: `Cidade (Dia ${day}/${pre.maxDays})` },
    { key: "team", label: benchList.length > 0 ? `Time (${benchList.length}/5)` : "Time" },
    { key: "tactics", label: "Táticas" },
    { key: "table", label: "Tabela (10)" },
    { key: "news", label: "InaNews", badge: unread > 0 && pre.activeTab !== "news" ? unread : null }
  ];
  const activeTab = preTabs.some((tb) => tb.key === pre.activeTab) ? pre.activeTab : "preseason";
  pre.activeTab = activeTab;

  const skipCTA = `
    <button type="button" class="ie-cmd-btn ie-cmd-green game-tabs-cta-btn" id="btn-skip-to-serie-a">
      <span>Iniciar Série A (Rodada 1) ▶</span>
    </button>
  `;
  const topTabsBarHTML = typeof buildGameTopTabsBarHTML === "function"
    ? buildGameTopTabsBarHTML(preTabs, activeTab, {
        wrapperClass: "story-league-bar is-preseason-tabs",
        rightHTML: skipCTA
      })
    : "";

  let tabBodyHTML = "";
  if (activeTab === "preseason") {
    const descLine = isNight
      ? `Suas <strong>${maxActions} ações</strong> do Dia ${day} acabaram! Vá ao <strong>Dormitório</strong> no mapa para descansar (+28% Energia) e ${day < pre.maxDays ? `avançar ao Dia ${day + 1}` : "abrir a Série A"}.`
      : `Antes de estrear contra <strong>${escapeHtml(nextRivalName)}</strong>, você tem <strong>${maxActions} ações por dia</strong> durante 3 dias no mapa (máx. <strong>1 Amistoso/dia</strong>). Ajuste formação e titulares na aba <strong>Time</strong> ou vá direto pela barra superior.`;
    tabBodyHTML = `
      <div class="story-pre-briefing">
        <div class="story-pre-brief-head">
          <div>
            <span class="story-wip-pill">FASE 2 · PRÉ-TEMPORADA · DIA ${day} DE ${pre.maxDays}</span>
            <h2>Inazuma • Preparação de ${escapeHtml(getActiveTeamName())}</h2>
          </div>
          ${preStepsHTML}
        </div>
        <p class="story-pre-brief-desc">${descLine}</p>
        ${teamAttrsHTML}
      </div>

      ${buildTeamEnergyBarHTML(false)}
      ${getStoryInjuryBannerHTML(curE)}
      ${pre.lastDialogueReaction ? `<div class="story-pre-reaction-toast">${boltSvg} <span>${escapeHtml(pre.lastDialogueReaction)}</span></div>` : ""}
      ${dialogueCardHTML}
      ${friendlyPickerHTML || preMapHTML}

      ${pre.log?.length > 0 ? `
        <div class="story-preseason-log">
          <strong>Diário da Pré-Temporada</strong>
          ${pre.log.map((item) => `<div class="spl-row">• ${escapeHtml(item)}</div>`).join("")}
        </div>
      ` : ""}
    `;
  } else if (activeTab === "team") {
    const formIco = typeof formationIconHTML === "function" ? formationIconHTML("inline-ui-icon") : "";
    tabBodyHTML = `
      <div class="game-tab-panel is-team-panel" id="preseason-inline-team-panel">
        <div class="game-tab-panel-head">
          <span class="btn-inline-flex">${formIco} Escalação &amp; Formação (<strong id="preseason-inline-form-val">${state.formation}</strong>)</span>
          <small>Média Status ${stats.avgAttr || stats.ovr} • Química ${stats.chem}%</small>
        </div>
        ${typeof buildFormationSelectorStripHTML === "function" ? buildFormationSelectorStripHTML() : ""}
        <div id="preseason-inline-pitch-wrap">${buildPitchHTML(true)}</div>
        ${buildStoryBenchSectionHTML()}
      </div>
    `;
  } else if (activeTab === "tactics") {
    const clipIco = typeof buildClipboardIconSVG === "function" ? buildClipboardIconSVG("tactics-clip-svg inline-ui-icon") : "";
    tabBodyHTML = `
      <div class="game-tab-panel is-tactics-panel">
        <div class="game-tab-panel-head">
          <span class="btn-inline-flex">${clipIco} Táticas, Capitão, Camisa 10 &amp; Tática Especial</span>
        </div>
        ${typeof buildTacticsControlBarHTML === "function" ? buildTacticsControlBarHTML(false, false) : ""}
      </div>
    `;
  } else if (activeTab === "table") {
    tabBodyHTML = `<div class="game-tab-panel is-comp-panel">${buildStoryTableModalBodyHTML(sr.league)}</div>`;
  } else if (activeTab === "news") {
    sr.unreadNews = 0;
    tabBodyHTML = `<div class="game-tab-panel is-news-panel">${buildStoryNewsModalBodyHTML(sr)}</div>`;
  }

  container.innerHTML = `
    <div class="story-preseason-card">
      ${topTabsBarHTML}
      ${tabBodyHTML}
    </div>
    ${buildStoryModalsHTML(t)}
  `;

  bindStoryModalEvents(t);
  container.querySelectorAll("[data-game-tab]").forEach((tabBtn) => {
    tabBtn.addEventListener("click", () => {
      const nextTab = tabBtn.getAttribute("data-game-tab");
      if (!nextTab) return;
      pre.activeTab = nextTab;
      state.swapSlotId = null;
      state.swapBenchIdx = null;
      if (nextTab === "news") sr.unreadNews = 0;
      saveActiveRunProgress();
      renderStoryPreseasonScreen();
    });
  });

  const preTeamPanel = document.getElementById("preseason-inline-team-panel");
  const refreshPreTeam = () => {
    const pWrap = document.getElementById("preseason-inline-pitch-wrap");
    if (pWrap) {
      pWrap.innerHTML = buildPitchHTML(true);
      pWrap.querySelectorAll("[data-slot]").forEach((node) => {
        node.addEventListener("click", () => {
          const slotId = node.getAttribute("data-slot");
          if (!slotId || !state.squad[slotId]) return;
          if (typeof state.swapBenchIdx === "number") {
            swapStarterWithBench(slotId, state.swapBenchIdx);
          } else if (!state.swapSlotId) {
            state.swapSlotId = slotId;
          } else {
            if (state.swapSlotId !== slotId) {
              const tmp = state.squad[state.swapSlotId];
              state.squad[state.swapSlotId] = state.squad[slotId];
              state.squad[slotId] = tmp;
              saveActiveRunProgress();
            }
            state.swapSlotId = null;
          }
          refreshPreTeam();
        });
      });
    }
    if (preTeamPanel) {
      const bWrap = preTeamPanel.querySelector(".story-bench-section");
      if (bWrap) {
        bWrap.outerHTML = buildStoryBenchSectionHTML();
        const bGrid = preTeamPanel.querySelector(".story-bench-grid");
        if (bGrid) {
          bGrid.querySelectorAll("[data-story-bench-idx]").forEach((btn) => {
            btn.addEventListener("click", () => {
              const bIdx = Number(btn.getAttribute("data-story-bench-idx"));
              if (!Number.isFinite(bIdx)) return;
              if (state.swapSlotId) {
                swapStarterWithBench(state.swapSlotId, bIdx);
              } else {
                state.swapSlotId = null;
                state.swapBenchIdx = state.swapBenchIdx === bIdx ? null : bIdx;
              }
              refreshPreTeam();
            });
          });
        }
      }
      const fVal = document.getElementById("preseason-inline-form-val");
      if (fVal) fVal.textContent = state.formation;
      const headMeta = preTeamPanel.querySelector(".game-tab-panel-head small");
      if (headMeta) {
        const curSt = calcSquadStats();
        headMeta.textContent = `Média Status ${curSt.avgAttr || curSt.ovr} • Química ${curSt.chem}%`;
      }
    }
    if (typeof syncTacticsLeadersDOM === "function") syncTacticsLeadersDOM(container);
    renderHeaderAndBonds();
  };
  if (preTeamPanel) refreshPreTeam();
  if (typeof bindTacticsControls === "function") {
    bindTacticsControls(container, () => {
      refreshPreTeam();
    });
  }

  container.querySelectorAll("[data-pre-dialogue-choice]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-pre-dialogue-choice"));
      applyStoryPreseasonDialogueChoice(Number.isFinite(idx) ? idx : 0);
    });
  });
  const skipDlgBtn = document.getElementById("btn-skip-pre-dialogue");
  if (skipDlgBtn) {
    skipDlgBtn.addEventListener("click", () => {
      pre.dayDialogueSeen[day] = true;
      if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
      renderStoryPreseasonScreen();
    });
  }

  container.querySelectorAll("[data-preseason-loc]").forEach((locEl) => {
    locEl.addEventListener("click", () => {
      if (locEl.classList?.contains("is-disabled") || locEl.disabled) return;
      const locId = locEl.getAttribute("data-preseason-loc");
      if (locId === "friendly") {
        if (pre.actionsLeft <= 0 || pre.friendlyPlayedToday) return;
        pre.pickingFriendly = true;
        renderStoryPreseasonScreen();
      } else if (locId === "train") {
        runStoryPreseasonTraining();
      } else if (locId === "city") {
        runStoryPreseasonCityPrep();
      } else if (locId === "scrimmage") {
        runStoryPreseasonScrimmage();
      } else if (locId === "rest") {
        runStoryPreseasonRest();
      }
    });
  });
  const cancelBtn = document.getElementById("btn-cancel-friendly-pick");
  if (cancelBtn) {
    cancelBtn.addEventListener("click", () => {
      pre.pickingFriendly = false;
      renderStoryPreseasonScreen();
    });
  }
  container.querySelectorAll("[data-start-friendly]").forEach((b) => {
    b.addEventListener("click", () => startStoryPreseasonFriendly(Number(b.getAttribute("data-start-friendly"))));
  });
  const skipBtn = document.getElementById("btn-skip-to-serie-a");
  if (skipBtn) skipBtn.addEventListener("click", beginStorySerieAFromPreseason);
}

// ============================================================================
// FASE 3 — MUNDIAL DE CLUBES (PLAY-IN -> GRUPOS 4x4 -> IDA/VOLTA -> FINAL)
// ============================================================================
function buildStoryCwcPoolTeams(sr) {
  const userTaken = new Set(
    [...Object.values(state.squad || {}), ...(sr?.bench || [])]
      .filter(Boolean)
      .map((p) => normalizeStoryPlayerKey(p))
  );
  const cwcUsed = new Set(userTaken);
  const dedupMap = new Map();
  (DB.teams || []).forEach((tm) => {
    (tm.players || []).forEach((pl) => {
      const k = normalizeStoryPlayerKey(pl);
      if (!k || cwcUsed.has(k)) return;
      const ex = dedupMap.get(k);
      if (!ex || (pl.ovr || 0) > (ex.player.ovr || 0)) {
        dedupMap.set(k, { key: k, player: pl, sourceTeamId: tm.id });
      }
    });
  });

  const buckets = { GK: [], DF: [], MF: [], FW: [] };
  shuffleStoryCopy([...dedupMap.values()]).forEach((e) => {
    const pos = ["GK", "DF", "MF", "FW"].includes(e.player.pos) ? e.player.pos : "MF";
    buckets[pos].push(e);
  });

  const foreignPriorityIds = ["ogre", "little_gigant", "orpheus", "unicorn", "the_kingdom", "knights_of_queen", "the_empire", "fire_dragon", "desert_lion", "big_waves", "red_matador", "brockhaus", "zero", "protocol_omega", "el_dorado_03"];
  const allDb = [...(DB.teams || [])];
  allDb.sort((a, b) => {
    const ia = foreignPriorityIds.some((fx) => String(a.id).toLowerCase().includes(fx)) ? 0 : 1;
    const ib = foreignPriorityIds.some((fx) => String(b.id).toLowerCase().includes(fx)) ? 0 : 1;
    return ia - ib || (b.baseOvr || 80) - (a.baseOvr || 80);
  });
  const selectedClubs = allDb.slice(0, 15);
  const formKeys = ["4-3-3", "4-4-2", "3-4-3", "3-5-2"];
  const userBaseOvr = Math.max(83, Math.min(93, calcSquadStats().ovr || 86));

  return selectedClubs.map((club, idx) => {
    const tier = idx < 5 ? "CWC_ELITE" : "CWC_CONTENDER";
    const formKey = formKeys[idx % formKeys.length];
    const roster = pickTieredUniquePlayersForClub(buckets, formKey, cwcUsed, tier, userBaseOvr + 1);
    const startLvl = idx < 5 ? 6 : 5;
    roster.forEach((p, rIdx) => {
      p.level = startLvl;
      applyStoryAttrGain(p, p.pos || "MF", idx < 5 ? 4 : 3);
      if (rIdx < (idx < 5 ? 3 : 2) && typeof pickCanonicalKeshinForPlayer === "function") {
        const usedK = new Set(roster.map((x) => x.keshin?.name).filter(Boolean));
        p.keshin = pickCanonicalKeshinForPlayer(p, p.pos || "MF", usedK, idx * 31 + rIdx);
      }
      if (rIdx < 3 && typeof evolvePlayerPrimaryMove === "function") {
        evolvePlayerPrimaryMove(p, p.pos || "MF");
      }
    });
    const avgOvr = roster.length > 0 ? Math.round(roster.reduce((a, b) => a + (b.ovr || 84), 0) / roster.length) : 85;
    return {
      id: `cwc_${club.id}`,
      sourceTeamId: club.id,
      name: club.name,
      emblem: club.emblem || UI.ffLogo || "",
      formation: formKey,
      tier,
      _storyLivingRoster: true,
      baseOvr: avgOvr,
      players: roster,
      isUser: false,
      pts: 0, p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, form: []
    };
  });
}

function buildStoryCwcGroupStages(cwc, openPrep = true) {
  const t = state.tournament;
  if (!t || !cwc?.groups?.[0]) return;
  const groupA = cwc.groups[0];
  const oppTeams = groupA.teams.filter((tm) => !tm.isUser);
  const newStages = oppTeams.map((opp, idx) => createTournamentStage({
    stageName: `Mundial · Grupo A (${idx + 1}/3)`,
    oppTeam: opp,
    competition: "WORLD",
    oppBuffPct: 0,
    oppLevel: 5,
    isStoryCwc: true,
    cwcPhase: "GROUPS",
    cwcGroupIdx: 0,
    cwcGroupRoundIdx: idx,
    allowDraw: true
  }));
  t.stages = [...(t.stages || []), ...newStages];
  const firstIdx = t.stages.length - newStages.length;
  if (openPrep) {
    openBetweenMatchPrep(firstIdx, { worldFullRest: true });
  }
}

function startStoryClubWorldCup(withPlayIn = false) {
  const sr = state.storyRun;
  const t = state.tournament;
  if (!sr || !t) return;
  clearTournamentTimers(false);
  const foreignTeams = buildStoryCwcPoolTeams(sr);
  const userName = typeof getActiveTeamName === "function" ? getActiveTeamName() : "Dream Team";
  const userRow = {
    id: "story_user",
    name: userName,
    emblem: UI.raimonEmblem || "",
    formation: state.formation || "4-3-3",
    baseOvr: calcSquadStats().ovr || 85,
    isUser: true,
    pts: 0, p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, form: []
  };

  const groupsTeams = [userRow, ...foreignTeams];
  const groups = ["Grupo A", "Grupo B", "Grupo C", "Grupo D"].map((gName, gIdx) => {
    const slice = groupsTeams.slice(gIdx * 4, gIdx * 4 + 4);
    const sched = buildStoryRoundRobinSchedule(slice.map((tm) => tm.id));
    return {
      name: gName,
      teams: slice.map((tm) => ({ ...tm, pts: 0, p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, form: [] })),
      schedule: sched
    };
  });

  const playInOpp = foreignTeams[0];
  sr.cwc = {
    active: true,
    stage: withPlayIn ? "PLAY_IN" : "GROUPS",
    endedReason: null,
    playInOpp,
    groups,
    bracket: {
      qf: [],
      sf: [],
      final: null,
      champion: null
    }
  };
  sr.phase = "CWC";

  if (withPlayIn && playInOpp) {
    const playInStage = createTournamentStage({
      stageName: `Play-In do Mundial (Jogo Único)`,
      oppTeam: playInOpp,
      competition: "WORLD",
      oppLevel: 5,
      isStoryCwc: true,
      cwcPhase: "PLAY_IN",
      allowDraw: false
    });
    t.stages = [...(t.stages || []), playInStage];
    openBetweenMatchPrep(t.stages.length - 1);
  } else {
    buildStoryCwcGroupStages(sr.cwc);
  }
  if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
}

function finalizeStoryCwcMatch(st) {
  if (!st || !st.isStoryCwc || st._cwcRecorded) return;
  st._cwcRecorded = true;
  const sr = state.storyRun;
  const t = state.tournament;
  const cwc = sr?.cwc;
  if (!sr || !t || !cwc) return;

  // Calcula notas pós-jogo 0–10 para todos os jogos do Mundial de Clubes
  const rawPlayerStats = Object.values(st.pitch?.stats?.playerStats || {});
  const gkSavesFallback = Number(st.pitch?.stats?.userSaves) || 0;
  st.storyPlayerRatings = rawPlayerStats.map((ps) => {
    const role = ps.role || "MF";
    const saves = role === "GK" ? Math.max(ps.saves || 0, gkSavesFallback) : (ps.saves || 0);
    const rating = computePlayerMatchRating({
      role, goals: ps.goals || 0, assists: ps.assists || 0,
      passesOk: ps.passesOk || 0, passesTry: ps.passesTry || 0,
      dribblesOk: ps.dribblesOk || 0, steals: ps.steals || 0, blocks: ps.blocks || 0,
      saves, teamGF: st.userScore || 0, teamGA: st.oppScore || 0
    });
    return {
      id: ps.id, name: ps.name,
      sprite: ps.sprite || getPlayerFormSprite(ps, role),
      role, rating
    };
  }).sort((a, b) => b.rating - a.rating);

  tickStoryInjuriesAfterMatch(st);
  const phase = st.cwcPhase;

  if (phase === "PLAY_IN") {
    if (st.won) {
      cwc.stage = "GROUPS";
      buildStoryCwcGroupStages(cwc, false);
      return;
    } else {
      sr.phase = "CWC_ENDED";
      cwc.endedReason = `Eliminado no Play-In do Mundial por ${st.oppTeam?.name || "adversário"} (${st.userScore}×${st.oppScore}).`;
      return;
    }
  }

  if (phase === "GROUPS") {
    const gRound = st.cwcGroupRoundIdx || 0;
    const roundResults = [];
    (cwc.groups || []).forEach((grp, gIdx) => {
      const byId = Object.fromEntries(grp.teams.map((tm) => [tm.id, tm]));
      const roundMatches = grp.schedule?.[gRound] || [];
      roundMatches.forEach((m) => {
        if (m.played) return;
        const hT = byId[m.homeId];
        const aT = byId[m.awayId];
        if (!hT || !aT) return;
        if (m.homeId === "story_user" || m.awayId === "story_user") {
          const isH = m.homeId === "story_user";
          m.scoreH = isH ? (st.userScore || 0) : (st.oppScore || 0);
          m.scoreA = isH ? (st.oppScore || 0) : (st.userScore || 0);
          m.played = true;
          applyMatchScoreToTableRow(hT, m.scoreH, m.scoreA);
          applyMatchScoreToTableRow(aT, m.scoreA, m.scoreH);
          if (gIdx === 0) roundResults.push({ homeName: hT.name, awayName: aT.name, scoreH: m.scoreH, scoreA: m.scoreA, involvesUser: true });
        } else {
          const diff = ((hT.baseOvr || 84) - (aT.baseOvr || 84)) * 0.08 + 0.1;
          m.scoreH = Math.min(5, Math.max(0, Math.round(1.3 + diff + (Math.random() - 0.5) * 1.4)));
          m.scoreA = Math.min(5, Math.max(0, Math.round(1.2 - diff + (Math.random() - 0.5) * 1.4)));
          m.played = true;
          applyMatchScoreToTableRow(hT, m.scoreH, m.scoreA);
          applyMatchScoreToTableRow(aT, m.scoreA, m.scoreH);
          if (gIdx === 0) roundResults.push({ homeName: hT.name, awayName: aT.name, scoreH: m.scoreH, scoreA: m.scoreA, involvesUser: false });
        }
      });
      sortStoryLeagueStandings(grp.teams);
    });

    generateStoryInaNewsIssue(sr, { editionLabel: `Mundial · Grupos (${gRound + 1}/3)`, roundResults, rivalHighlights: [], roundRatings: [] });

    if (gRound >= 2) {
      const grpA = cwc.groups[0];
      const userRankA = grpA.teams.findIndex((tm) => tm.isUser) + 1;
      if (userRankA > 2) {
        sr.phase = "CWC_ENDED";
        cwc.endedReason = `Terminou em ${userRankA}º no Grupo A do Mundial (Top 2 avançavam às Quartas).`;
        return;
      }
      // Monta Quartas (Ida e Volta)
      const qA = cwc.groups[0].teams;
      const qB = cwc.groups[1].teams;
      const qC = cwc.groups[2].teams;
      const qD = cwc.groups[3].teams;
      const pairs = [
        [qA[0], qB[1]],
        [qC[0], qD[1]],
        [qB[0], qA[1]],
        [qD[0], qC[1]]
      ];
      cwc.bracket.qf = pairs.map(([t1, t2], idx) => ({
        id: `qf_${idx}`,
        a: t1,
        b: t2,
        leg1A: null, leg1B: null, leg2A: null, leg2B: null,
        winner: null
      }));
      const userTie = cwc.bracket.qf.find((x) => x.a?.isUser || x.b?.isUser) || cwc.bracket.qf[0];
      const qfOpp = userTie.a?.isUser ? userTie.b : userTie.a;
      cwc.stage = "QF";
      const leg1Stage = createTournamentStage({
        stageName: `Mundial · Quartas (Jogo de Ida)`,
        oppTeam: qfOpp,
        competition: "WORLD",
        oppLevel: 6,
        isStoryCwc: true,
        cwcPhase: "QF_LEG1",
        cwcTieId: userTie.id,
        allowDraw: true
      });
      t.stages.push(leg1Stage);
    }
    return;
  }

  if (phase === "QF_LEG1" || phase === "SF_LEG1") {
    const arr = phase === "QF_LEG1" ? cwc.bracket.qf : cwc.bracket.sf;
    const roundLabel = phase === "QF_LEG1" ? "Quartas" : "Semifinal";
    arr.forEach((tie) => {
      if (tie.a?.isUser || tie.b?.isUser) {
        const uIsA = Boolean(tie.a?.isUser);
        tie.leg1A = uIsA ? st.userScore : st.oppScore;
        tie.leg1B = uIsA ? st.oppScore : st.userScore;
      } else {
        tie.leg1A = Math.min(4, Math.floor(Math.random() * 4));
        tie.leg1B = Math.min(4, Math.floor(Math.random() * 4));
      }
    });
    const userTie = arr.find((tie) => tie.a?.isUser || tie.b?.isUser) || arr[0];
    const opp = userTie.a?.isUser ? userTie.b : userTie.a;
    const uLeg1 = userTie.a?.isUser ? userTie.leg1A : userTie.leg1B;
    const oLeg1 = userTie.a?.isUser ? userTie.leg1B : userTie.leg1A;
    const leg2Stage = createTournamentStage({
      stageName: `Mundial · ${roundLabel} (Volta · Ida ${uLeg1}×${oLeg1})`,
      oppTeam: opp,
      competition: "WORLD",
      oppLevel: phase === "QF_LEG1" ? 7 : 8,
      isStoryCwc: true,
      cwcPhase: phase === "QF_LEG1" ? "QF_LEG2" : "SF_LEG2",
      isCwcTwoLegSecond: true,
      cwcLeg1User: uLeg1,
      cwcLeg1Opp: oLeg1,
      cwcTieId: userTie.id,
      allowDraw: true
    });
    t.stages.push(leg2Stage);
    return;
  }

  if (phase === "QF_LEG2" || phase === "SF_LEG2") {
    const isQf = phase === "QF_LEG2";
    const arr = isQf ? cwc.bracket.qf : cwc.bracket.sf;
    arr.forEach((tie) => {
      if (tie.a?.isUser || tie.b?.isUser) {
        const uIsA = Boolean(tie.a?.isUser);
        tie.leg2A = uIsA ? st.userScore : st.oppScore;
        tie.leg2B = uIsA ? st.oppScore : st.userScore;
        tie.aggA = (tie.leg1A || 0) + tie.leg2A;
        tie.aggB = (tie.leg1B || 0) + tie.leg2B;
        if (st.penalties) tie.penText = `${st.penalties.userGoals}×${st.penalties.oppGoals}`;
        tie.winner = st.won ? (uIsA ? tie.a : tie.b) : (uIsA ? tie.b : tie.a);
      } else {
        tie.leg2A = Math.min(4, Math.floor(Math.random() * 4));
        tie.leg2B = Math.min(4, Math.floor(Math.random() * 4));
        tie.aggA = (tie.leg1A || 0) + tie.leg2A;
        tie.aggB = (tie.leg1B || 0) + tie.leg2B;
        if (tie.aggA === tie.aggB) {
          tie.winner = Math.random() < 0.5 ? tie.a : tie.b;
          tie.penText = "Pên.";
        } else {
          tie.winner = tie.aggA > tie.aggB ? tie.a : tie.b;
        }
      }
    });

    const userTie = arr.find((tie) => tie.a?.isUser || tie.b?.isUser);
    if (!st.won) {
      sr.phase = "CWC_ENDED";
      cwc.endedReason = `Eliminado na ${isQf ? "Quartas de Final" : "Semifinal"} do Mundial no agregado (${st.cwcLeg1User + st.userScore}×${st.cwcLeg1Opp + st.oppScore}).`;
      return;
    }

    if (isQf) {
      cwc.bracket.sf = [
        { id: "sf_0", a: arr[0]?.winner, b: arr[1]?.winner, leg1A: null, leg1B: null, leg2A: null, leg2B: null, winner: null },
        { id: "sf_1", a: arr[2]?.winner, b: arr[3]?.winner, leg1A: null, leg1B: null, leg2A: null, leg2B: null, winner: null }
      ];
      cwc.stage = "SF";
      const sfUserTie = cwc.bracket.sf.find((x) => x.a?.isUser || x.b?.isUser) || cwc.bracket.sf[0];
      const sfOpp = sfUserTie.a?.isUser ? sfUserTie.b : sfUserTie.a;
      t.stages.push(createTournamentStage({
        stageName: `Mundial · Semifinal (Jogo de Ida)`,
        oppTeam: sfOpp,
        competition: "WORLD",
        oppLevel: 7,
        isStoryCwc: true,
        cwcPhase: "SF_LEG1",
        cwcTieId: sfUserTie.id,
        allowDraw: true
      }));
    } else {
      cwc.bracket.final = { id: "cwc_final", a: arr[0]?.winner, b: arr[1]?.winner, scoreA: null, scoreB: null, winner: null };
      cwc.stage = "FINAL";
      const fOpp = cwc.bracket.final.a?.isUser ? cwc.bracket.final.b : cwc.bracket.final.a;
      t.stages.push(createTournamentStage({
        stageName: `Grande Final · Mundial de Clubes (Jogo Único)`,
        oppTeam: fOpp,
        competition: "WORLD",
        oppLevel: 9,
        isStoryCwc: true,
        cwcPhase: "FINAL",
        allowDraw: false
      }));
    }
    return;
  }

  if (phase === "FINAL") {
    if (cwc.bracket?.final) {
      const f = cwc.bracket.final;
      const uIsA = Boolean(f.a?.isUser);
      f.scoreA = uIsA ? st.userScore : st.oppScore;
      f.scoreB = uIsA ? st.oppScore : st.userScore;
      f.winner = st.won ? (uIsA ? f.a : f.b) : (uIsA ? f.b : f.a);
      cwc.bracket.champion = f.winner;
    }
    sr.phase = st.won ? "CWC_CHAMPION" : "CWC_ENDED";
    cwc.endedReason = st.won
      ? `Campeão do Mundial de Clubes! (${st.userScore}×${st.oppScore} na Final Única)`
      : `Vice-Campeão do Mundial de Clubes (${st.oppScore}×${st.userScore} para ${st.oppTeam?.name}).`;
  }
}

// ============================================================================
// BANCO DE 5 RESERVAS VIA 5x5 AGENTES LIVRES & TROCAS NO ELENCO
// ============================================================================
function getStoryFreeAgent5v5Candidates() {
  const sr = state.storyRun;
  if (!sr) return null;
  const idx = typeof buildPlayerLookupIndex === "function" ? buildPlayerLookupIndex() : null;
  if (!idx) return null;

  const takenKeys = new Set(
    [
      ...Object.values(state.squad || {}),
      ...(sr.bench || [])
    ]
      .filter(Boolean)
      .map((p) => normalizeStoryPlayerKey(p))
  );
  (sr.leagueFullNames || []).forEach((k) => takenKeys.add(k));

  const hydrated = [];
  (sr.freeAgentPool || []).forEach((fa) => {
    const p = idx.byId.get(String(fa.id));
    if (!p) return;
    const key = normalizeStoryPlayerKey(p);
    if (!key || takenKeys.has(key)) return;
    hydrated.push({
      player: p,
      role: p.pos || fa.role || "MF",
      teamId: "free_agent",
      teamName: "Agente Livre (Sem Clube)",
      emblem: UI.campinhoBg || UI.ffLogo || ""
    });
  });

  if (hydrated.length >= 10) return hydrated;

  // Fallback seguro sem repetir ninguém da liga nem do usuário
  (DB.teams || []).forEach((tm) => {
    (tm.players || []).forEach((p) => {
      const key = normalizeStoryPlayerKey(p);
      if (key && !takenKeys.has(key)) {
        takenKeys.add(key);
        hydrated.push({
          player: p,
          role: p.pos || "MF",
          teamId: "free_agent",
          teamName: "Agente Livre (Sem Clube)",
          emblem: UI.ffLogo || ""
        });
      }
    });
  });
  return hydrated;
}

function recruitFreeAgentToBench(starRecruit, replaceBenchIdx = null) {
  const t = state.tournament;
  const prep = t?.prep;
  const sr = state.storyRun;
  if (!sr || !prep || !starRecruit) return;
  if (!Array.isArray(sr.bench)) sr.bench = [];

  const targetRole = starRecruit.player?.pos || starRecruit.role || "MF";
  const recruitLvl = Math.max(getStorySquadAvgLevel(), 1);
  const newP = cloneFreshPlayerForSquad(
    starRecruit.player,
    { id: "free_agent", name: "Agente Livre (Sem Clube)", emblem: UI.ffLogo || "" },
    recruitLvl
  );
  checkAndLearnLevelMoves(newP, targetRole);
  if (starRecruit.previewKeshin) {
    newP.keshin = { ...starRecruit.previewKeshin };
  }

  let replacedName = "";
  if (typeof replaceBenchIdx === "number" && replaceBenchIdx >= 0 && replaceBenchIdx < sr.bench.length) {
    replacedName = sr.bench[replaceBenchIdx]?.name || "reserva";
    sr.bench[replaceBenchIdx] = newP;
  } else if (sr.bench.length < 5) {
    sr.bench.push(newP);
  } else {
    replacedName = sr.bench[4]?.name || "reserva";
    sr.bench[4] = newP;
  }

  const rKey = normalizeStoryPlayerKey(newP);
  if (rKey && Array.isArray(sr.usedFullNames) && !sr.usedFullNames.includes(rKey)) {
    sr.usedFullNames.push(rKey);
  }
  if (Array.isArray(sr.freeAgentPool)) {
    sr.freeAgentPool = sr.freeAgentPool.filter((fa) => String(fa.id) !== String(starRecruit.player?.id));
  }

  const newPwr = calcIndividualPlayerPower(newP, targetRole, recruitLvl);
  const newAttrAvg = getPlayerAttrAvg(newP, targetRole);
  prep.phase = "DONE";
  prep.recruitCandidate = null;
  prep.appliedMsg = replacedName
    ? `⭐ CONTRATAÇÃO PARA O BANCO! ${newP.name} (OVR ${newP.ovr} • Status ${newAttrAvg}) assumiu a vaga de ${replacedName} (${sr.bench.length}/5)!`
    : `⭐ CONTRATAÇÃO PARA O BANCO! O agente livre ${newP.name} (OVR ${newP.ovr} • Status ${newAttrAvg}) fechou contrato e ocupa a vaga ${sr.bench.length}/5 do banco!`;
  if (t.prepBonuses?.log) t.prepBonuses.log.push(`Banco 5x5: ${newP.name} (${sr.bench.length}/5)`);
  if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
  renderAll();
}

function swapStarterWithBench(slotId, benchIdx) {
  const sr = state.storyRun;
  if (!sr || !Array.isArray(sr.bench)) return false;
  const starter = state.squad?.[slotId];
  const benchP = sr.bench[benchIdx];
  if (!starter || !benchP) return false;

  state.squad[slotId] = benchP;
  sr.bench[benchIdx] = starter;
  const tac = typeof getTactics === "function" ? getTactics() : null;
  if (tac) {
    if (tac.captainPlayerId === starter.id) tac.captainPlayerId = benchP.id;
    if (tac.acePlayerId === starter.id) tac.acePlayerId = benchP.id;
  }
  state.swapSlotId = null;
  state.swapBenchIdx = null;
  if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
  return true;
}

function buildStoryBenchSectionHTML() {
  if (typeof isStoryMode !== "function" || !isStoryMode() || !state.storyRun) return "";
  const bench = Array.isArray(state.storyRun.bench) ? state.storyRun.bench : [];
  const slotsCards = [];
  for (let i = 0; i < 5; i++) {
    const bp = bench[i];
    if (!bp) {
      slotsCards.push(`
        <div class="story-bench-card is-empty">
          <div class="story-bench-empty-idx">VAGA ${i + 1}/5</div>
          <span>Recrute no 5x5 do Campinho</span>
        </div>
      `);
    } else {
      const pLvl = typeof getPlayerLevel === "function" ? getPlayerLevel(bp) : 1;
      const isSelected = state.swapBenchIdx === i;
      const moveName = typeof getPrimaryMoveForRole === "function" ? getPrimaryMoveForRole(bp, bp.pos || "MF") : (bp.hissatsu || "");
      const injTag = bp.injury && Number(bp.injury.gamesLeft) > 0 ? ` · 🏥 DM (${bp.injury.gamesLeft}J)` : "";
      slotsCards.push(`
        <button type="button" class="story-bench-card ${isSelected ? "is-swap-selected" : ""} ${injTag ? "is-injured" : ""}" data-story-bench-idx="${i}">
          <img class="story-bench-avatar" src="${getPlayerFormSprite(bp, bp.pos || "MF")}" alt="${escapeHtml(bp.name)}" />
          <div class="story-bench-info">
            <div class="story-bench-name">${posIconHTML(bp.pos || "MF", true)} <span>${escapeHtml(bp.name)}</span></div>
            <div class="story-bench-meta">OVR ${bp.ovr} • Nv.${pLvl} • Status ${getPlayerAttrAvg(bp, bp.pos || "MF")}${bp.keshin ? ` • ⚡ ${escapeHtml(bp.keshin.name)}` : ""}${injTag}</div>
            ${moveName ? `<div class="story-bench-move">${escapeHtml(moveName)}</div>` : ""}
          </div>
        </button>
      `);
    }
  }
  return `
    <div class="story-bench-section" id="story-bench-section">
      <div class="story-bench-head">
        <span>Banco de Reservas (${bench.length}/5)</span>
        <small>${bench.length > 0 ? "Clique em um reserva e depois em um titular acima para trocar" : "Vença desafios 5x5 no Campinho para preencher suas 5 vagas"}</small>
      </div>
      <div class="story-bench-grid" id="story-bench-grid">
        ${slotsCards.join("")}
      </div>
    </div>
  `;
}

// ============================================================================
// HUB DA SÉRIE A / MUNDIAL, TABELA (10), ESTATÍSTICAS, SCOUT (11), INANEWS & CWC
// ============================================================================
function getUserStoryRank(league) {
  const teams = league?.teams || [];
  const idx = teams.findIndex((tm) => tm.isUser);
  return idx >= 0 ? idx + 1 : 1;
}

function buildStoryLeagueHubBarHTML(t) {
  if (typeof isStoryMode !== "function" || !isStoryMode() || !state.storyRun?.league) return "";
  const sr = state.storyRun;
  const league = sr.league;
  const nextSt = t?.prep ? t.stages?.[t.prep.nextStageIdx] : t?.stages?.[t.stageIndex];
  const isCwcStage = Boolean(nextSt?.isStoryCwc || sr.phase === "CWC");
  const roundIdx = Math.min(8, t?.prep ? t.prep.nextStageIdx : (league.roundIndex || 0));
  const rank = getUserStoryRank(league);
  const userRow = (league.teams || []).find((tm) => tm.isUser) || { pts: 0, w: 0, d: 0, l: 0 };
  const benchCount = Array.isArray(sr.bench) ? sr.bench.length : 0;
  const unreadNews = sr.unreadNews || 0;
  const zoneLabel = isCwcStage
    ? (nextSt?.stageName || "Mundial de Clubes")
    : rank <= 2
    ? "Zona Direta Mundial"
    : rank <= 4
    ? "Zona Play-In Mundial"
    : "Fora do G-4";
  const zoneCls = isCwcStage ? "is-g2" : rank <= 2 ? "is-g2" : rank <= 4 ? "is-g4" : "is-out";
  const ffIco = typeof ffLogoIconHTML === "function" ? ffLogoIconHTML("inline-ui-icon") : "";
  const formIco = typeof formationIconHTML === "function" ? formationIconHTML("inline-ui-icon") : "";

  return `
    <div class="story-league-bar">
      <div class="story-league-bar-left">
        <div class="story-league-eyebrow">
          ${ffIco} <span>${isCwcStage ? "MUNDIAL DE CLUBES · FASE 3" : `SÉRIE A INAZUMA • RODADA ${roundIdx + 1} DE 9`}</span>
          <span class="story-wip-pill">WIP</span>
        </div>
        <div class="story-league-pos-row">
          ${isCwcStage ? `<span class="story-rank-chip is-g2">Internacional</span>` : `<span class="story-rank-chip ${zoneCls}">${rank}º Lugar • ${userRow.pts || 0} pts</span><span class="story-record-txt">${userRow.w || 0}V ${userRow.d || 0}E ${userRow.l || 0}D</span>`}
          <span class="story-zone-txt ${zoneCls}">${escapeHtml(zoneLabel)}</span>
        </div>
      </div>
      <div class="story-league-bar-actions">
        ${isCwcStage && sr.cwc ? `<button type="button" class="ie-cmd-btn ie-cmd-blue story-hub-btn" id="btn-open-story-cwc"><span>🌍 Mundial</span></button>` : ""}
        <button type="button" class="ie-cmd-btn ie-cmd-blue story-hub-btn" id="btn-open-story-table">
          <span>Tabela (10)</span>
        </button>
        <button type="button" class="ie-cmd-btn story-hub-btn is-news" id="btn-open-story-news">
          <span>📰 InaNews${unreadNews > 0 ? ` (${unreadNews})` : ""}</span>
        </button>
        <button type="button" class="ie-cmd-btn ie-cmd-gold story-hub-btn" id="btn-open-story-stats">
          <span>Estatísticas</span>
        </button>
        <button type="button" class="ie-cmd-btn story-hub-btn is-slate" id="btn-open-story-scout">
          <span>${formIco} Scout (11)</span>
        </button>
        <button type="button" class="ie-cmd-btn story-hub-btn is-emerald" id="btn-open-story-bench">
          <span>Banco (${benchCount}/5)</span>
        </button>
      </div>
    </div>
  `;
}

function buildStoryNewsModalBodyHTML(sr) {
  const issues = Array.isArray(sr?.newsIssues) ? sr.newsIssues : [];
  if (issues.length === 0) {
    return `<div class="story-empty-stats">Nenhuma edição publicada ainda. Jogue ou avance um dia para receber as notícias da Liga!</div>`;
  }
  return `
    <div class="inanews-phone-shell">
      ${issues.slice(0, 8).map((iss, idx) => `
        <article class="inanews-issue-card ${idx === 0 ? "is-latest" : ""}">
          <div class="inanews-issue-meta">
            <span class="inanews-masthead">INANEWS · PORTAL DA LIGA</span>
            <span class="inanews-edition">${escapeHtml(iss.edition)}</span>
          </div>
          <h4 class="inanews-headline">${escapeHtml(iss.headline)}</h4>
          <p class="inanews-subhead">${escapeHtml(iss.subhead || "")}</p>
          ${iss.scores?.length > 0 ? `
            <div class="inanews-block">
              <div class="inanews-block-title">Placar da Rodada</div>
              <div class="inanews-scores-strip">
                ${iss.scores.map((s) => `<span class="inanews-score-chip">${escapeHtml(s)}</span>`).join("")}
              </div>
            </div>
          ` : ""}
          ${iss.radar?.length > 0 ? `
            <div class="inanews-block">
              <div class="inanews-block-title">Radar da Liga Viva (Evolução dos Rivais)</div>
              <div class="inanews-radar-list">
                ${iss.radar.map((r) => `<div class="inanews-radar-row"><strong>${escapeHtml(r.clubName)}</strong> · ${escapeHtml(r.playerName)} ${escapeHtml(r.detail)}</div>`).join("")}
              </div>
            </div>
          ` : ""}
          ${iss.bestXI?.length > 0 ? `
            <div class="inanews-block">
              <div class="inanews-block-title">Seleção da Rodada (Notas 0–10)</div>
              <div class="inanews-bestxi-grid">
                ${iss.bestXI.map((bx) => `
                  <div class="inanews-xi-chip ${bx.isUser ? "is-user" : ""}">
                    <span class="ixi-role">${escapeHtml(bx.role)}</span>
                    <span class="ixi-name">${escapeHtml(bx.name)}</span>
                    <span class="recap-rating-chip ${getRatingBadgeClass(bx.rating)}">${Number(bx.rating).toFixed(1)}</span>
                  </div>
                `).join("")}
              </div>
            </div>
          ` : ""}
        </article>
      `).join("")}
    </div>
  `;
}

function buildStoryCwcModalBodyHTML(sr) {
  const cwc = sr?.cwc;
  if (!cwc) return `<div class="story-empty-stats">Mundial de Clubes ainda não iniciado.</div>`;

  const groupsHTML = (cwc.groups || []).map((grp) => `
    <div class="cwc-group-box">
      <div class="cwc-group-title">${escapeHtml(grp.name)}</div>
      <table class="world-group-table cwc-mini-table">
        <thead><tr><th>#</th><th>Clube</th><th class="num">P</th><th class="num">J</th><th class="num">SG</th></tr></thead>
        <tbody>
          ${grp.teams.map((tm, i) => `
            <tr class="${tm.isUser ? "is-user-row" : ""} ${i < 2 ? "is-g2" : "is-out"}">
              <td>${i + 1}º</td>
              <td class="team-col">${tm.emblem ? `<img src="${tm.emblem}" alt="" />` : ""}<span>${escapeHtml(tm.name)}</span></td>
              <td class="num pts-col">${tm.pts || 0}</td>
              <td class="num">${tm.p || 0}</td>
              <td class="num">${(tm.gd || 0) > 0 ? `+${tm.gd}` : (tm.gd || 0)}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `).join("");

  const renderTie = (tie) => {
    if (!tie) return "";
    const aWon = tie.winner && tie.winner.id === tie.a?.id;
    const bWon = tie.winner && tie.winner.id === tie.b?.id;
    const aggStr = tie.leg1A !== null && tie.leg2A !== null
      ? `Agregado ${tie.aggA}×${tie.aggB}${tie.penText ? ` (${tie.penText})` : ""}`
      : tie.leg1A !== null
      ? `Ida ${tie.leg1A}×${tie.leg1B}`
      : "A disputar";
    return `
      <div class="cwc-tie-card ${(tie.a?.isUser || tie.b?.isUser) ? "has-user" : ""}">
        <div class="cwc-tie-row ${aWon ? "is-win" : ""}"><span>${escapeHtml(tie.a?.name || "TBD")}</span></div>
        <div class="cwc-tie-row ${bWon ? "is-win" : ""}"><span>${escapeHtml(tie.b?.name || "TBD")}</span></div>
        <div class="cwc-tie-agg">${aggStr}</div>
      </div>
    `;
  };

  const br = cwc.bracket || {};
  const koHTML = (br.qf?.length || br.sf?.length || br.final) ? `
    <div class="cwc-ko-strip">
      ${br.qf?.length ? `<div><h5>Quartas (Ida/Volta)</h5>${br.qf.map(renderTie).join("")}</div>` : ""}
      ${br.sf?.length ? `<div><h5>Semifinal (Ida/Volta)</h5>${br.sf.map(renderTie).join("")}</div>` : ""}
      ${br.final ? `<div><h5>Final Única</h5><div class="cwc-tie-card has-user"><div class="cwc-tie-row"><span>${escapeHtml(br.final.a?.name || "")}</span><strong>${br.final.scoreA ?? "-"}</strong></div><div class="cwc-tie-row"><span>${escapeHtml(br.final.b?.name || "")}</span><strong>${br.final.scoreB ?? "-"}</strong></div></div></div>` : ""}
    </div>
  ` : "";

  return `
    ${koHTML}
    <div class="cwc-groups-grid">${groupsHTML}</div>
  `;
}

function buildStoryTableModalBodyHTML(league) {
  const teams = sortStoryLeagueStandings([...(league?.teams || [])]);
  const rowsHTML = teams
    .map((tm, idx) => {
      const rank = idx + 1;
      const cls = [
        tm.isUser ? "is-user-row" : "",
        rank <= 2 ? "is-g2" : rank <= 4 ? "is-g4" : "is-out"
      ]
        .filter(Boolean)
        .join(" ");
      const gdStr = (tm.gd || 0) > 0 ? `+${tm.gd}` : String(tm.gd || 0);
      return `
        <tr class="${cls}">
          <td class="pos-col">${rank}º</td>
          <td class="team-col">
            ${tm.emblem ? `<img src="${tm.emblem}" alt="" />` : ""}
            <span>${escapeHtml(tm.name)}</span>
          </td>
          <td class="num pts-col">${tm.pts || 0}</td>
          <td class="num">${tm.p || 0}</td>
          <td class="num">${tm.w || 0}</td>
          <td class="num">${tm.d || 0}</td>
          <td class="num">${tm.l || 0}</td>
          <td class="num">${tm.gf || 0}</td>
          <td class="num">${tm.ga || 0}</td>
          <td class="num">${gdStr}</td>
        </tr>
      `;
    })
    .join("");

  const lastRes = Array.isArray(league?.lastRoundResults) ? league.lastRoundResults : [];
  const resultsHTML = lastRes.length > 0
    ? `
      <div class="story-last-results">
        <div class="story-subhead">Resultados da Última Rodada</div>
        <div class="story-results-grid">
          ${lastRes
            .map(
              (r) => `
            <div class="story-res-card ${r.involvesUser ? "is-user" : ""}">
              <span class="src-team">${r.homeEmblem ? `<img src="${r.homeEmblem}" alt="" />` : ""}${escapeHtml(r.homeName)}</span>
              <strong>${r.scoreH} × ${r.scoreA}</strong>
              <span class="src-team is-right">${escapeHtml(r.awayName)}${r.awayEmblem ? `<img src="${r.awayEmblem}" alt="" />` : ""}</span>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    `
    : "";

  return `
    <div class="story-zone-legend">
      <span><i class="dot-g2"></i> 1º–2º Direto Mundial de Clubes</span>
      <span><i class="dot-g4"></i> 3º–4º Play-In Mundial (Jogo Único)</span>
    </div>
    <div class="world-group-table-wrap">
      <table class="world-group-table story-league-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Clube</th>
            <th class="num">P</th>
            <th class="num">J</th>
            <th class="num">V</th>
            <th class="num">E</th>
            <th class="num">D</th>
            <th class="num">GP</th>
            <th class="num">GC</th>
            <th class="num">SG</th>
          </tr>
        </thead>
        <tbody>${rowsHTML}</tbody>
      </table>
    </div>
    ${resultsHTML}
  `;
}

function buildStoryStatsRowsHTML(league, tabKey) {
  const all = Object.values(league?.playerStats || {});
  if (all.length === 0) {
    return `<div class="story-empty-stats">Jogue a Rodada 1 para gerar as estatísticas oficiais e notas (0.0 a 10.0) da Série A!</div>`;
  }

  let sorted = [];
  let metricHeader = "";
  let getMetricHTML = (p) => "";

  if (tabKey === "goals") {
    sorted = all.filter((p) => p.goals > 0).sort((a, b) => b.goals - a.goals || b.avgRating - a.avgRating);
    if (sorted.length === 0) sorted = all.slice().sort((a, b) => b.goals - a.goals || b.avgRating - a.avgRating);
    metricHeader = "Gols";
    getMetricHTML = (p) => `<strong style="color:#4ade80;">${p.goals} ${p.goals === 1 ? "gol" : "gols"}</strong>`;
  } else if (tabKey === "assists") {
    sorted = all.filter((p) => p.assists > 0).sort((a, b) => b.assists - a.assists || b.avgRating - a.avgRating);
    if (sorted.length === 0) sorted = all.slice().sort((a, b) => b.assists - a.assists || b.avgRating - a.avgRating);
    metricHeader = "Assistências";
    getMetricHTML = (p) => `<strong style="color:#93c5fd;">${p.assists} assist.</strong>`;
  } else if (tabKey === "gk") {
    sorted = all
      .filter((p) => p.role === "GK" || p.saves > 0)
      .sort((a, b) => (b.cleanSheets * 3 + b.saves - b.goalsConceded * 0.5) - (a.cleanSheets * 3 + a.saves - a.goalsConceded * 0.5) || b.avgRating - a.avgRating);
    metricHeader = "Defesas / SG";
    getMetricHTML = (p) => `<strong style="color:#fde047;">${p.saves} def · ${p.cleanSheets} s/ gol</strong>`;
  } else if (tabKey === "steals") {
    sorted = all.filter((p) => p.steals > 0).sort((a, b) => b.steals - a.steals || b.avgRating - a.avgRating);
    if (sorted.length === 0) sorted = all.slice().sort((a, b) => b.steals - a.steals || b.avgRating - a.avgRating);
    metricHeader = "Roubos";
    getMetricHTML = (p) => `<strong style="color:#38bdf8;">${p.steals} roubos</strong>`;
  } else {
    sorted = all.slice().sort((a, b) => b.avgRating - a.avgRating || b.bestRating - a.bestRating);
    metricHeader = "Nota Média";
    getMetricHTML = (p) => `<span class="recap-rating-chip ${getRatingBadgeClass(p.avgRating)}">${p.avgRating.toFixed(1)}</span>`;
  }

  return sorted
    .slice(0, 15)
    .map((p, idx) => `
      <div class="story-stats-row ${p.isUser ? "is-user" : ""}">
        <span class="ssr-rank">${idx + 1}º</span>
        ${p.sprite ? `<img class="ssr-avatar" src="${p.sprite}" alt="${escapeHtml(p.name)}" />` : ""}
        <div class="ssr-info">
          <div class="ssr-name">${posIconHTML(p.role || "MF", true)} <span>${escapeHtml(p.name)}</span></div>
          <div class="ssr-team">${p.teamEmblem ? `<img src="${p.teamEmblem}" alt="" />` : ""} <span>${escapeHtml(p.teamName || "Clube")}</span> · ${p.matches}J</div>
        </div>
        <div class="ssr-metric" aria-label="${metricHeader}">
          ${getMetricHTML(p)}
          <small>Média ${p.avgRating.toFixed(1)}</small>
        </div>
      </div>
    `)
    .join("");
}

function buildStoryFullScoutBodyHTML(t) {
  const focusIdx = t?.prep ? t.prep.nextStageIdx : (t?.stageIndex || 0);
  const nextStage = t?.stages?.[focusIdx];
  const oppTeam = nextStage?.oppTeam;
  if (!oppTeam) return `<div class="story-empty-stats">Nenhum adversário pendente.</div>`;

  const evolved = getEvolvedOpponentRoster(oppTeam, focusIdx);
  const oppStats = calcOpponentStats(oppTeam, focusIdx);
  const formSlots = evolved.formSlots || [];
  const adjPairs = typeof getAdjacentSlotPairs === "function" ? getAdjacentSlotPairs(formSlots) : [];
  const elemColors = {
    Fogo: "#ef4444",
    Floresta: "#22c55e",
    Vento: "#38bdf8",
    Montanha: "#f59e0b"
  };

  const linksSVG = adjPairs
    .map(([a, b]) => {
      const pA = evolved.assignments?.[a.id];
      const pB = evolved.assignments?.[b.id];
      if (pA && pB && pA.element && pA.element === pB.element) {
        const col = elemColors[pA.element] || "#f97316";
        return `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${col}" stroke-width="1.35" stroke-opacity="0.86" stroke-linecap="round" />`;
      }
      return `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="rgba(255,255,255,0.18)" stroke-width="0.6" stroke-dasharray="1.8 1.8" />`;
    })
    .join("");

  const oppNodesHTML = formSlots.map((slot) => {
    const p = evolved.assignments?.[slot.id];
    if (!p) return "";
    const effOvr = getEffectiveOvr(p, slot.role, true);
    const ovrTierCls =
      effOvr >= 100 ? "ovr-t100" : effOvr >= 90 ? "ovr-t90" : effOvr >= 80 ? "ovr-t80" : effOvr >= 70 ? "ovr-t70" : effOvr >= 60 ? "ovr-t60" : "ovr-t50";
    const moveName = typeof getPrimaryMoveForRole === "function" ? getPrimaryMoveForRole(p, slot.role) : (p.hissatsu || "Jogada Direta");
    const renderY = slot.role === "GK" ? 90.5 : slot.role === "DF" && slot.y >= 73 ? 71.5 : slot.y;
    const tipText = `${p.name} • OVR ${effOvr} (${slot.label}) • ${moveName}${p.keshin ? ` • Keshin: ${p.keshin.name}` : ""}`;
    return `
      <div class="field-node occupied is-scout-rival story-scout-pitch-node" style="left:${slot.x}%; top:${renderY}%;" title="${escapeHtmlAttr(tipText)}">
        ${p.keshin ? `<span class="node-keshin-dot" title="Keshin: ${escapeHtmlAttr(p.keshin.name)}">⚡</span>` : ""}
        <div class="node-ovr ${ovrTierCls}">${effOvr}</div>
        <div class="node-avatar-wrap">
          <img class="node-avatar" src="${getPlayerFormSprite(p, slot.role)}" alt="${escapeHtml(p.name)}" />
          ${elemIconHTML(p.element, "node-elem-mini")}
        </div>
        <div class="node-name">${escapeHtml(p.name)}</div>
        <div class="node-pos-row">
          ${posIconHTML(slot.role, true)}
          <span class="node-slot-label">${escapeHtml(slot.label)}</span>
        </div>
      </div>
    `;
  }).join("");

  return `
    <div class="story-scout-modal-head">
      ${oppTeam.emblem ? `<img src="${oppTeam.emblem}" alt="" />` : ""}
      <div class="story-scout-head-info">
        <div class="story-scout-head-meta">${escapeHtml(nextStage.stageName)} • Nv.${oppStats.oppLevel || 1} • Formação ${escapeHtml(oppTeam.formation || "4-3-3")}</div>
        <strong class="story-scout-head-name">${escapeHtml(oppTeam.name)}</strong>
        <div class="story-scout-head-stats">ATQ ${oppStats.atk} · MEI ${oppStats.mid} · DEF ${oppStats.def} · OVR ${oppStats.ovr} · Status Média ${oppStats.avgAttr || oppStats.ovr}</div>
      </div>
    </div>
    <div class="soccer-pitch is-scout-pitch">
      <div class="pitch-inner-frame"></div>
      <div class="pitch-penalty-top"></div>
      <div class="pitch-goal-box-top"></div>
      <div class="pitch-arc-top"></div>
      <div class="pitch-half-line"></div>
      <div class="pitch-center-circle">
        ${oppTeam.emblem ? `<img class="pitch-center-emblem" src="${oppTeam.emblem}" alt="" />` : ""}
      </div>
      <div class="pitch-center-spot"></div>
      <div class="pitch-arc-bottom"></div>
      <div class="pitch-goal-box-bottom"></div>
      <div class="pitch-penalty-bottom"></div>
      <svg class="draft-links-svg" viewBox="0 0 100 100" preserveAspectRatio="none">${linksSVG}</svg>
      <div>${oppNodesHTML}</div>
    </div>
  `;
}

function buildStoryModalsHTML(t) {
  if (typeof isStoryMode !== "function" || !isStoryMode() || !state.storyRun?.league) return "";
  const sr = state.storyRun;
  const league = sr.league;
  const activeTab = league.activeStatsTab || "ratings";

  return `
    <div class="live-tactics-modal-backdrop" id="story-table-modal">
      <div class="live-tactics-modal-card story-modal-card">
        <div class="live-tactics-modal-head">
          <div>
            <div style="font-size:0.66rem; font-weight:900; color:#facc15; text-transform:uppercase;">Série A Inazuma • Turno Único (10 Clubes)</div>
            <h4 style="margin:0; font-size:1rem; font-weight:900; color:#fff;">Classificação &amp; Rodada</h4>
          </div>
          <button type="button" class="ie-cmd-btn" id="btn-close-story-table" style="padding:5px 12px; font-size:0.74rem; background:#334155;"><span>Fechar ✕</span></button>
        </div>
        <div id="story-table-modal-body">${buildStoryTableModalBodyHTML(league)}</div>
      </div>
    </div>

    <div class="live-tactics-modal-backdrop" id="story-stats-modal">
      <div class="live-tactics-modal-card story-modal-card">
        <div class="live-tactics-modal-head">
          <div>
            <div style="font-size:0.66rem; font-weight:900; color:#facc15; text-transform:uppercase;">Central de Estatísticas • Série A</div>
            <h4 style="margin:0; font-size:1rem; font-weight:900; color:#fff;">Líderes da Liga &amp; Notas 0–10</h4>
          </div>
          <button type="button" class="ie-cmd-btn" id="btn-close-story-stats" style="padding:5px 12px; font-size:0.74rem; background:#334155;"><span>Fechar ✕</span></button>
        </div>
        <div class="story-stats-tabs">
          ${[
            ["ratings", "Maiores Notas (0–10)"],
            ["goals", "Artilharia"],
            ["assists", "Assistências"],
            ["gk", "Goleiros"],
            ["steals", "Roubos de Bola"]
          ]
            .map(([k, lbl]) => `<button type="button" class="story-stats-tab ${activeTab === k ? "is-active" : ""}" data-story-stats-tab="${k}">${lbl}</button>`)
            .join("")}
        </div>
        <div class="story-stats-list" id="story-stats-modal-body">${buildStoryStatsRowsHTML(league, activeTab)}</div>
      </div>
    </div>

    <div class="live-tactics-modal-backdrop" id="story-scout-modal">
      <div class="live-tactics-modal-card story-modal-card">
        <div class="live-tactics-modal-head">
          <div>
            <div style="font-size:0.66rem; font-weight:900; color:#facc15; text-transform:uppercase;">Departamento de Análise</div>
            <h4 style="margin:0; font-size:1rem; font-weight:900; color:#fff;">Scout Completo do Adversário</h4>
          </div>
          <button type="button" class="ie-cmd-btn" id="btn-close-story-scout" style="padding:5px 12px; font-size:0.74rem; background:#334155;"><span>Fechar ✕</span></button>
        </div>
        <div id="story-scout-modal-body">${buildStoryFullScoutBodyHTML(t)}</div>
      </div>
    </div>

    <div class="live-tactics-modal-backdrop" id="story-news-modal">
      <div class="live-tactics-modal-card story-modal-card">
        <div class="live-tactics-modal-head">
          <div>
            <div style="font-size:0.66rem; font-weight:900; color:#38bdf8; text-transform:uppercase;">Jornal Móvel • Edições da Temporada</div>
            <h4 style="margin:0; font-size:1rem; font-weight:900; color:#fff;">📰 Jornal InaNews</h4>
          </div>
          <button type="button" class="ie-cmd-btn" id="btn-close-story-news" style="padding:5px 12px; font-size:0.74rem; background:#334155;"><span>Fechar ✕</span></button>
        </div>
        <div id="story-news-modal-body">${buildStoryNewsModalBodyHTML(sr)}</div>
      </div>
    </div>

    <div class="live-tactics-modal-backdrop" id="story-cwc-modal">
      <div class="live-tactics-modal-card story-modal-card">
        <div class="live-tactics-modal-head">
          <div>
            <div style="font-size:0.66rem; font-weight:900; color:#facc15; text-transform:uppercase;">Competição Internacional • 16 Clubes</div>
            <h4 style="margin:0; font-size:1rem; font-weight:900; color:#fff;">🌍 Mundial de Clubes Inazuma</h4>
          </div>
          <button type="button" class="ie-cmd-btn" id="btn-close-story-cwc" style="padding:5px 12px; font-size:0.74rem; background:#334155;"><span>Fechar ✕</span></button>
        </div>
        <div id="story-cwc-modal-body">${buildStoryCwcModalBodyHTML(sr)}</div>
      </div>
    </div>
  `;
}

function bindStoryModalEvents(t) {
  const bindBackdrop = (openId, closeId, modalId, onOpen = null) => {
    const modal = document.getElementById(modalId);
    const openBtn = document.getElementById(openId);
    const closeBtn = document.getElementById(closeId);
    if (!modal) return;
    if (openBtn) {
      openBtn.addEventListener("click", () => {
        if (typeof onOpen === "function") onOpen(openBtn);
        modal.classList.add("is-open");
      });
    }
    if (closeBtn) {
      closeBtn.addEventListener("click", () => modal.classList.remove("is-open"));
    }
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.remove("is-open");
    });
  };
  bindBackdrop("btn-open-story-table", "btn-close-story-table", "story-table-modal");
  bindBackdrop("btn-open-story-stats", "btn-close-story-stats", "story-stats-modal");
  bindBackdrop("btn-open-story-scout", "btn-close-story-scout", "story-scout-modal");
  bindBackdrop("btn-open-story-news", "btn-close-story-news", "story-news-modal", (btn) => {
    if (state.storyRun) {
      state.storyRun.unreadNews = 0;
      const sp = btn.querySelector("span");
      if (sp) sp.textContent = "📰 InaNews";
    }
  });
  bindBackdrop("btn-open-story-cwc", "btn-close-story-cwc", "story-cwc-modal");

  const statsModal = document.getElementById("story-stats-modal");
  if (statsModal && state.storyRun?.league) {
    statsModal.querySelectorAll("[data-story-stats-tab]").forEach((tabBtn) => {
      tabBtn.addEventListener("click", () => {
        const key = tabBtn.getAttribute("data-story-stats-tab") || "ratings";
        state.storyRun.league.activeStatsTab = key;
        statsModal.querySelectorAll("[data-story-stats-tab]").forEach((b) => {
          b.classList.toggle("is-active", b.getAttribute("data-story-stats-tab") === key);
        });
        const bodyEl = document.getElementById("story-stats-modal-body");
        if (bodyEl) bodyEl.innerHTML = buildStoryStatsRowsHTML(state.storyRun.league, key);
      });
    });
  }

  const benchOpenBtn = document.getElementById("btn-open-story-bench");
  const squadOpenBtn = document.getElementById("btn-open-squad-modal");
  if (benchOpenBtn && squadOpenBtn) {
    benchOpenBtn.addEventListener("click", () => squadOpenBtn.click());
  }
}

// ============================================================================
// NOTAS PÓS-JOGO NO RECAP & RESUMO FINAL DA SÉRIE A / MUNDIAL DE CLUBES
// ============================================================================
function buildStoryRecapRatingsHTML(st) {
  if (!st || !Array.isArray(st.storyPlayerRatings) || st.storyPlayerRatings.length === 0) return "";
  const mvpId = st.storyPlayerRatings[0]?.id;
  const injLogs = Array.isArray(st.storyInjuryLog) && st.storyInjuryLog.length > 0
    ? `<div class="story-post-inj-log">${st.storyInjuryLog.map((line) => `<div>${escapeHtml(line)}</div>`).join("")}</div>`
    : "";
  return `
    ${injLogs}
    <div class="recap-ratings-block">
      <div class="recap-ratings-head">
        <span>Notas da Partida (0.0 – 10.0)</span>
        <small>Craque: ${escapeHtml(st.storyPlayerRatings[0]?.name || "")}</small>
      </div>
      <div class="recap-ratings-grid">
        ${st.storyPlayerRatings
          .map(
            (r) => `
          <div class="recap-rating-item ${r.id === mvpId ? "is-mvp" : ""}">
            ${r.sprite ? `<img src="${r.sprite}" alt="${escapeHtml(r.name)}" />` : ""}
            <span class="rri-name">${escapeHtml(r.name)}${r.id === mvpId ? ` <b>MVP</b>` : ""}</span>
            <span class="recap-rating-chip ${getRatingBadgeClass(r.rating)}">${Number(r.rating).toFixed(1)}</span>
          </div>
        `
          )
          .join("")}
      </div>
    </div>
  `;
}

function buildStorySeasonEndHTML(t, stats) {
  const sr = state.storyRun;
  const league = sr?.league;
  const teams = sortStoryLeagueStandings([...(league?.teams || [])]);
  const rank = getUserStoryRank(league);
  const userRow = teams.find((tm) => tm.isUser) || { name: getActiveTeamName(), pts: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0 };
  const allStats = Object.values(league?.playerStats || {});
  const bolaDeOuro = allStats.slice().sort((a, b) => b.avgRating - a.avgRating)[0];
  const artilheiro = allStats.slice().sort((a, b) => b.goals - a.goals || b.avgRating - a.avgRating)[0];
  const garcom = allStats.slice().sort((a, b) => b.assists - a.assists || b.avgRating - a.avgRating)[0];
  const paredao = allStats.filter((p) => p.role === "GK" || p.saves > 0).sort((a, b) => (b.cleanSheets * 3 + b.saves) - (a.cleanSheets * 3 + a.saves))[0];
  const ladrao = allStats.slice().sort((a, b) => b.steals - a.steals || b.avgRating - a.avgRating)[0];

  const isCwcChamp = sr?.phase === "CWC_CHAMPION";
  const isCwcEnd = sr?.phase === "CWC_ENDED" || isCwcChamp;

  const qualTitle = isCwcChamp
    ? `🏆 CAMPEÃO DO MUNDIAL DE CLUBES! (${getActiveTeamName()})`
    : isCwcEnd
    ? `Fim da Campanha no Mundial (${sr?.cwc?.endedReason || "Torneio encerrado"})`
    : rank === 1
    ? `Campeão da Série A Inazuma! (${userRow.pts} pts)`
    : rank === 2
    ? `Vice-Campeão da Série A — Vaga Direta no Mundial! (${userRow.pts} pts)`
    : rank <= 4
    ? `${rank}º Lugar — Classificado ao Play-In do Mundial! (${userRow.pts} pts)`
    : `Fim da Série A em ${rank}º Lugar (${userRow.pts} pts)`;

  const qualSub = isCwcChamp
    ? "Você conquistou a Série A e levantou a taça máxima do Mundial de Clubes em Status Puros!"
    : isCwcEnd
    ? "Confira o balanço completo da sua campanha na Série A e no Mundial de Clubes."
    : rank <= 2
    ? "Seu clube garantiu vaga direta na Fase de Grupos do Mundial de Clubes (4 Grupos × 4 + Ida/Volta + Final Única)!"
    : rank <= 4
    ? "Seu clube garantiu vaga no Play-In em jogo único pelo Mundial de Clubes!"
    : "Campanha encerrada na Série A. Tente novamente ou use as estatísticas abaixo para ajustar sua próxima escalação.";

  const canEnterGroupsDirect = !isCwcEnd && rank <= 2;
  const canEnterPlayIn = !isCwcEnd && (rank === 3 || rank === 4);
  const endTabs = [
    { key: "awards", label: "Prêmios" },
    { key: "comp", label: isCwcEnd && sr?.cwc ? "Mundial de Clubes" : "Tabela Final" },
    { key: "stats", label: "Estatísticas" },
    { key: "news", label: "InaNews" }
  ];
  const activeEndTab = endTabs.some((tb) => tb.key === sr.seasonEndTab) ? sr.seasonEndTab : "awards";
  sr.seasonEndTab = activeEndTab;

  const endMenuBtn = `
    <button type="button" class="ie-cmd-btn ie-cmd-green game-tabs-cta-btn" id="btn-story-back-menu">
      <span>Voltar ao Menu Inicial</span>
    </button>
  `;
  const endTabsBarHTML = typeof buildGameTopTabsBarHTML === "function"
    ? buildGameTopTabsBarHTML(endTabs, activeEndTab, {
        wrapperClass: "story-league-bar is-season-end-tabs",
        rightHTML: endMenuBtn
      })
    : "";

  let endTabBodyHTML = "";
  if (activeEndTab === "awards") {
    endTabBodyHTML = `
      <div class="story-awards-grid">
        <div class="story-award-card">
          <small>Bola de Ouro (Nota Média)</small>
          <strong>${bolaDeOuro ? escapeHtml(bolaDeOuro.name) : "—"}</strong>
          <span>${bolaDeOuro ? `${bolaDeOuro.avgRating.toFixed(1)} · ${escapeHtml(bolaDeOuro.teamName)}` : ""}</span>
        </div>
        <div class="story-award-card">
          <small>Artilheiro</small>
          <strong>${artilheiro ? escapeHtml(artilheiro.name) : "—"}</strong>
          <span>${artilheiro ? `${artilheiro.goals} gols · ${escapeHtml(artilheiro.teamName)}` : ""}</span>
        </div>
        <div class="story-award-card">
          <small>Garçom (Assistências)</small>
          <strong>${garcom ? escapeHtml(garcom.name) : "—"}</strong>
          <span>${garcom ? `${garcom.assists} assist. · ${escapeHtml(garcom.teamName)}` : ""}</span>
        </div>
        <div class="story-award-card">
          <small>Paredão (Goleiro)</small>
          <strong>${paredao ? escapeHtml(paredao.name) : "—"}</strong>
          <span>${paredao ? `${paredao.saves} def · ${paredao.cleanSheets} s/ gol` : ""}</span>
        </div>
        <div class="story-award-card">
          <small>Ladrão de Bolas</small>
          <strong>${ladrao ? escapeHtml(ladrao.name) : "—"}</strong>
          <span>${ladrao ? `${ladrao.steals} roubos · ${escapeHtml(ladrao.teamName)}` : ""}</span>
        </div>
      </div>
    `;
  } else if (activeEndTab === "comp") {
    endTabBodyHTML = `<div class="game-tab-panel is-comp-panel">${isCwcEnd && sr?.cwc ? buildStoryCwcModalBodyHTML(sr) : buildStoryTableModalBodyHTML(league)}</div>`;
  } else if (activeEndTab === "stats") {
    const sTab = league?.activeStatsTab || "ratings";
    endTabBodyHTML = `
      <div class="game-tab-panel is-stats-panel" id="story-end-stats-panel">
        <div class="story-stats-tabs">
          ${[
            ["ratings", "Maiores Notas (0–10)"],
            ["goals", "Artilharia"],
            ["assists", "Assistências"],
            ["gk", "Goleiros"],
            ["steals", "Roubos de Bola"]
          ]
            .map(([k, lbl]) => `<button type="button" class="story-stats-tab ${sTab === k ? "is-active" : ""}" data-story-stats-tab="${k}">${lbl}</button>`)
            .join("")}
        </div>
        <div class="story-stats-list" id="story-end-stats-body">${buildStoryStatsRowsHTML(league, sTab)}</div>
      </div>
    `;
  } else if (activeEndTab === "news") {
    sr.unreadNews = 0;
    endTabBodyHTML = `<div class="game-tab-panel is-news-panel">${buildStoryNewsModalBodyHTML(sr)}</div>`;
  }

  return `
    <div class="story-season-end-card">
      <div class="story-season-hero ${isCwcChamp || rank <= 2 ? "is-gold" : rank <= 4 ? "is-playin" : ""}">
        <span class="story-wip-pill">MODO HISTÓRIA WIP • ${isCwcEnd ? "MUNDIAL DE CLUBES" : "FIM DA SÉRIE A"}</span>
        <h2>${qualTitle}</h2>
        <p>${qualSub}</p>
        <div class="story-season-meta">
          <span>Média Status: <strong>${stats.avgAttr || stats.ovr || 80}</strong></span>
          <span>Série A: <strong>${userRow.w}V ${userRow.d}E ${userRow.l}D</strong></span>
          <span>Gols: <strong>${userRow.gf}:${userRow.ga}</strong></span>
        </div>
      </div>

      ${canEnterGroupsDirect ? `
        <div class="story-cwc-qual-cta">
          <button type="button" class="ie-cmd-btn ie-cmd-gold" id="btn-start-cwc-direct">
            <span>🌍 Avançar para a Fase de Grupos do Mundial de Clubes →</span>
          </button>
        </div>
      ` : canEnterPlayIn ? `
        <div class="story-cwc-qual-cta">
          <button type="button" class="ie-cmd-btn ie-cmd-gold" id="btn-start-cwc-playin">
            <span>🌍 Disputar Play-In do Mundial de Clubes (Jogo Único) →</span>
          </button>
        </div>
      ` : ""}

      ${endTabsBarHTML}
      ${endTabBodyHTML}
    </div>
    ${buildStoryModalsHTML(t)}
  `;
}

// ============================================================================
// SERIALIZAÇÃO / RESTAURAÇÃO DE SAVE DO MODO HISTÓRIA
// ============================================================================
function serializeLivingTeamForSave(tm) {
  if (!tm || typeof tm !== "object") return tm;
  return {
    ...tm,
    emblem: undefined,
    players: Array.isArray(tm.players)
      ? tm.players.map((pl) => ({
          id: String(pl.id),
          pos: pl.pos,
          _storyLiving: Boolean(pl._storyLiving),
          level: Number(pl.level) || 1,
          bonusStats: pl.bonusStats ? { ...pl.bonusStats } : null,
          moveEvoCount: Number(pl.moveEvoCount) || 0,
          keshin: pl.keshin ? { name: pl.keshin.name, iconKey: pl.keshin.iconKey, move: pl.keshin.move, moveCat: pl.keshin.moveCat } : null,
          learnedSecretManual: Boolean(pl.learnedSecretManual),
          learnedLvlMilestones: Array.isArray(pl.learnedLvlMilestones) ? [...pl.learnedLvlMilestones] : []
        }))
      : null
  };
}

function deserializeLivingTeamFromSave(tm, idxMap) {
  if (!tm || typeof tm !== "object") return tm;
  if (tm.isUser) return { ...tm, emblem: UI.raimonEmblem || "" };
  const src = typeof findTeamById === "function" ? findTeamById(tm.sourceTeamId) : null;
  let players = src?.players || [];
  if (Array.isArray(tm.players) && idxMap) {
    players = tm.players.map((sp) => {
      const base = idxMap.byId.get(String(sp.id));
      if (!base) return null;
      const hydrated = createLivingStoryRivalPlayer(base, sp.pos || base.pos);
      hydrated.level = Number(sp.level) || 1;
      hydrated.bonusStats = sp.bonusStats ? { ...hydrated.bonusStats, ...sp.bonusStats } : hydrated.bonusStats;
      hydrated.moveEvoCount = Number(sp.moveEvoCount) || 0;
      hydrated.learnedSecretManual = Boolean(sp.learnedSecretManual);
      hydrated.learnedLvlMilestones = Array.isArray(sp.learnedLvlMilestones) ? [...sp.learnedLvlMilestones] : [];
      if (sp.keshin) {
        hydrated.keshin = {
          ...sp.keshin,
          icon: (sp.keshin.iconKey && UI[sp.keshin.iconKey]) || UI.keshinIcon || ""
        };
      }
      if (typeof checkAndLearnLevelMoves === "function") checkAndLearnLevelMoves(hydrated, hydrated.pos);
      return hydrated;
    }).filter(Boolean);
  } else if (Array.isArray(tm.playerIds) && idxMap) {
    players = tm.playerIds.map((id) => idxMap.byId.get(String(id))).filter(Boolean);
  }
  return {
    ...tm,
    emblem: src?.emblem || UI.ffLogo || "",
    players
  };
}

function serializeStoryRunForSave(sr) {
  if (!sr || typeof sr !== "object") return null;
  const benchRaw = {};
  (sr.bench || []).forEach((p, idx) => {
    if (p) benchRaw[idx] = p;
  });
  const serializedBench = typeof serializeSquadForSave === "function" ? serializeSquadForSave(benchRaw) : {};
  return {
    active: Boolean(sr.active),
    wip: true,
    phase: sr.phase || "SERIE_A",
    usedFullNames: Array.isArray(sr.usedFullNames) ? [...sr.usedFullNames] : [],
    leagueFullNames: Array.isArray(sr.leagueFullNames) ? [...sr.leagueFullNames] : [],
    freeAgentPool: Array.isArray(sr.freeAgentPool) ? [...sr.freeAgentPool] : [],
    bench: serializedBench,
    newsIssues: Array.isArray(sr.newsIssues) ? sr.newsIssues.slice(0, 12) : [],
    unreadNews: Number(sr.unreadNews) || 0,
    preseason: sr.preseason
      ? {
          ...sr.preseason,
          friendlyClubs: (sr.preseason.friendlyClubs || []).map(serializeLivingTeamForSave)
        }
      : null,
    cwc: sr.cwc
      ? {
          ...sr.cwc,
          playInOpp: serializeLivingTeamForSave(sr.cwc.playInOpp),
          groups: (sr.cwc.groups || []).map((g) => ({
            ...g,
            teams: (g.teams || []).map(serializeLivingTeamForSave)
          })),
          bracket: sr.cwc.bracket
            ? {
                ...sr.cwc.bracket,
                champion: sr.cwc.bracket.champion ? { id: sr.cwc.bracket.champion.id, name: sr.cwc.bracket.champion.name, isUser: sr.cwc.bracket.champion.isUser } : null,
                qf: (sr.cwc.bracket.qf || []).map((tie) => ({
                  ...tie,
                  a: serializeLivingTeamForSave(tie.a),
                  b: serializeLivingTeamForSave(tie.b),
                  winner: tie.winner ? { id: tie.winner.id, name: tie.winner.name, isUser: tie.winner.isUser } : null
                })),
                sf: (sr.cwc.bracket.sf || []).map((tie) => ({
                  ...tie,
                  a: serializeLivingTeamForSave(tie.a),
                  b: serializeLivingTeamForSave(tie.b),
                  winner: tie.winner ? { id: tie.winner.id, name: tie.winner.name, isUser: tie.winner.isUser } : null
                })),
                final: sr.cwc.bracket.final
                  ? {
                      ...sr.cwc.bracket.final,
                      a: serializeLivingTeamForSave(sr.cwc.bracket.final.a),
                      b: serializeLivingTeamForSave(sr.cwc.bracket.final.b),
                      winner: sr.cwc.bracket.final.winner ? { id: sr.cwc.bracket.final.winner.id, name: sr.cwc.bracket.final.winner.name, isUser: sr.cwc.bracket.final.winner.isUser } : null
                    }
                  : null
              }
            : null
        }
      : null,
    league: sr.league
      ? {
          roundIndex: sr.league.roundIndex || 0,
          activeStatsTab: sr.league.activeStatsTab || "ratings",
          lastRoundResults: Array.isArray(sr.league.lastRoundResults) ? [...sr.league.lastRoundResults] : [],
          lastUserMatchRatings: Array.isArray(sr.league.lastUserMatchRatings) ? [...sr.league.lastUserMatchRatings] : [],
          playerStats: sr.league.playerStats ? JSON.parse(JSON.stringify(sr.league.playerStats)) : {},
          schedule: sr.league.schedule ? JSON.parse(JSON.stringify(sr.league.schedule)) : [],
          teams: (sr.league.teams || []).map(serializeLivingTeamForSave)
        }
      : null
  };
}

function deserializeStoryRunFromSave(raw) {
  if (!raw || typeof raw !== "object") return null;
  const idxMap = typeof buildPlayerLookupIndex === "function" ? buildPlayerLookupIndex() : null;
  const restoredBenchMap = raw.bench && typeof deserializeSquadFromSave === "function" ? deserializeSquadFromSave(raw.bench) : {};
  const bench = Object.keys(restoredBenchMap)
    .sort((a, b) => Number(a) - Number(b))
    .map((k) => restoredBenchMap[k])
    .filter(Boolean);

  let league = null;
  if (raw.league) {
    league = {
      ...raw.league,
      teams: (raw.league.teams || []).map((tm) => deserializeLivingTeamFromSave(tm, idxMap))
    };
  }
  const preseason = raw.preseason
    ? {
        ...raw.preseason,
        friendlyClubs: (raw.preseason.friendlyClubs || []).map((fc) => deserializeLivingTeamFromSave(fc, idxMap))
      }
    : null;
  const cwc = raw.cwc
    ? {
        ...raw.cwc,
        playInOpp: raw.cwc.playInOpp ? deserializeLivingTeamFromSave(raw.cwc.playInOpp, idxMap) : null,
        groups: (raw.cwc.groups || []).map((g) => ({
          ...g,
          teams: (g.teams || []).map((tm) => deserializeLivingTeamFromSave(tm, idxMap))
        })),
        bracket: raw.cwc.bracket
          ? {
              ...raw.cwc.bracket,
              qf: (raw.cwc.bracket.qf || []).map((tie) => ({
                ...tie,
                a: deserializeLivingTeamFromSave(tie.a, idxMap),
                b: deserializeLivingTeamFromSave(tie.b, idxMap)
              })),
              sf: (raw.cwc.bracket.sf || []).map((tie) => ({
                ...tie,
                a: deserializeLivingTeamFromSave(tie.a, idxMap),
                b: deserializeLivingTeamFromSave(tie.b, idxMap)
              })),
              final: raw.cwc.bracket.final
                ? {
                    ...raw.cwc.bracket.final,
                    a: deserializeLivingTeamFromSave(raw.cwc.bracket.final.a, idxMap),
                    b: deserializeLivingTeamFromSave(raw.cwc.bracket.final.b, idxMap)
                  }
                : null
            }
          : null
      }
    : null;

  return {
    active: Boolean(raw.active),
    wip: true,
    phase: raw.phase || "SERIE_A",
    usedFullNames: Array.isArray(raw.usedFullNames) ? [...raw.usedFullNames] : [],
    leagueFullNames: Array.isArray(raw.leagueFullNames) ? [...raw.leagueFullNames] : [],
    freeAgentPool: Array.isArray(raw.freeAgentPool) ? [...raw.freeAgentPool] : [],
    bench,
    newsIssues: Array.isArray(raw.newsIssues) ? [...raw.newsIssues] : [],
    unreadNews: Number(raw.unreadNews) || 0,
    preseason,
    cwc,
    league
  };
}
