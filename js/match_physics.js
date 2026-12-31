function getStorySafePrepBonus(key, fallback = 0) {
  if (typeof isStoryMode === "function" && isStoryMode()) return fallback;
  const val = state.tournament?.prepBonuses?.[key];
  return val == null ? fallback : val;
}

function buildLivePitchBoxHTML(st, oppTeam, stats = calcSquadStats(), oppStats = calcOpponentStats(oppTeam, state.tournament.stageIndex)) {
  if (!st.finished && st.penalties) {
    return buildPenaltyShootoutHTML(st);
  }
  if (st.finished) {
    return buildMatchRecapBoxHTML(st, oppTeam, stats, oppStats);
  }
  const pitch = st.pitch;
  if (!pitch) return "";
  const allNodes = [...pitch.userNodes, ...pitch.oppNodes];
  const stamThLive = typeof getStaminaBandThresholds === "function" ? getStaminaBandThresholds() : { green: 70, red: 45 };

  const tokensHTML = allNodes
    .map((node) => {
      const sideCls = node.side === "user" ? "side-user" : "side-opp";
      const ballCls = node.uid === pitch.carrierUid ? "has-ball" : "";
      const chalCls = node.uid === pitch.challengerUid ? "is-challenger" : "";
      const tiredCls = node.stamina < stamThLive.red ? "is-tired" : "";
      const shortName = (node.player?.name || node.label).split(" ").slice(-1)[0];
      const stamColor =
        node.stamina >= stamThLive.green ? "#4ade80" : node.stamina >= stamThLive.red ? "#facc15" : "#ef4444";

      const initSprite = resolveDynamicNodeSprite(node, pitch);
      node._renderedSprite = initSprite;
      const keshinCls = node.keshinState === "ACTIVE" ? "is-keshin-active" : node.keshinState === "EXHAUSTED" ? "is-keshin-exhausted" : "";
      const sentOffCls = node.sentOff ? "is-sent-off" : "";
      const visX = typeof mapPitchX === "function" ? mapPitchX(pitch, node.x) : node.x;
      const visY = typeof mapPitchY === "function" ? mapPitchY(pitch, node.y) : node.y;
      const chibi = typeof resolvePlayerChibiProfile === "function" ? resolvePlayerChibiProfile(node.player, node.role, node.side, oppTeam) : null;
      const chibiCls = chibi
        ? `has-chibi-body build-${chibi.build} ${chibi.isGk ? "is-gk" : ""} ${chibi.hasCape ? "has-cape" : ""} ${chibi.elemSlug ? `elem-${chibi.elemSlug}` : ""}`
        : "";
      return `
        <div id="pnode-${node.uid}" class="pitch-player-token ${sideCls} ${ballCls} ${chalCls} ${tiredCls} ${keshinCls} ${sentOffCls} ${chibiCls}" style="left:${visX}%; top:${visY}%;">
          <div class="pitch-ground-ring" aria-hidden="true"></div>
          <div class="pitch-carrier-cursor" aria-hidden="true"></div>
          <div class="keshin-flame-aura" aria-hidden="true"></div>
          <div id="pbadge-${node.uid}" class="pitch-token-action-badge"></div>
          <div class="pitch-chibi-rig">
            <svg class="chibi-kick-crescent" viewBox="0 0 80 80" fill="none" aria-hidden="true">
              <path class="crescent-outer" d="M 18 68 C 46 66, 68 44, 62 12 C 74 38, 60 66, 22 72 Z" />
              <path class="crescent-core" d="M 24 66 C 48 62, 65 42, 61 16 C 69 38, 56 62, 26 69 Z" />
              <path class="crescent-wind" d="M 32 74 C 58 68, 76 46, 70 18" stroke-linecap="round" />
            </svg>
            <div class="pitch-chibi-body-group">
              <div class="pitch-chibi-head-anchor">
                <img class="pitch-token-avatar" src="${initSprite}" alt="${shortName}" />
              </div>
              ${chibi && typeof buildChibiBodySVG === "function" ? buildChibiBodySVG(chibi) : ""}
            </div>
          </div>
          <div class="pitch-token-stamina">
            <div class="pitch-token-stamina-fill" style="width:${Math.round(node.stamina)}%; background:${stamColor};"></div>
          </div>
          <div class="pitch-token-name">${shortName}</div>
        </div>
      `;
    })
    .join("");

  const s = pitch.stats;
  const totTicks = Math.max(1, s.userTicks + s.oppTicks);
  const userPoss = Math.round((s.userTicks / totTicks) * 100);
  const isUserPoss = pitch.ballSide === "user";
  const possCls = isUserPoss ? "poss-user" : "poss-opp";
  const userTeamDisp = typeof getActiveTeamName === "function" ? getActiveTeamName() : "Dream Team";
  const possTeamLabel = isUserPoss ? userTeamDisp.toUpperCase() : oppTeam.name.toUpperCase();

  const activeUserEmb = typeof getActiveUserEmblem === "function" ? getActiveUserEmblem() : (UI?.raimonEmblem || "");
  const userTag = (userTeamDisp || "DRM").replace(/[^A-Za-zÀ-ÿ0-9]/g, "").slice(0, 3).toUpperCase() || "DRM";
  const oppTag = (oppTeam.name || "RIV").replace(/[^A-Za-zÀ-ÿ0-9]/g, "").slice(0, 3).toUpperCase() || "RIV";
  const swappedDir = Boolean(pitch.sidesSwapped);
  const leftDirEmb = swappedDir ? (oppTeam.emblem ? `<img src="${oppTeam.emblem}" alt="" />` : "⚔") : (activeUserEmb ? `<img src="${activeUserEmb}" alt="" />` : "⚡");
  const rightDirEmb = swappedDir ? (activeUserEmb ? `<img src="${activeUserEmb}" alt="" />` : "⚡") : (oppTeam.emblem ? `<img src="${oppTeam.emblem}" alt="" />` : "⚔");
  const initBallX = typeof mapPitchX === "function" ? mapPitchX(pitch, pitch.ballX) : pitch.ballX;
  const initBallY = typeof mapPitchY === "function" ? mapPitchY(pitch, pitch.ballY) : pitch.ballY;

  return `
    <div id="live-pitch-box" class="live-pitch-card ${possCls}">
      <div class="pitch-header-strip">
        <span class="pitch-side-dir" id="pitch-dir-left" style="color:${swappedDir ? "#f87171" : "#4ade80"};">
          ${leftDirEmb} Gol →
        </span>
        <div class="pitch-action-ticker" id="pitch-action-ticker">${pitch.ticker}</div>
        <span class="pitch-side-dir" id="pitch-dir-right" style="color:${swappedDir ? "#4ade80" : "#f87171"};">
          ← Gol ${rightDirEmb}
        </span>
      </div>

      <div class="live-tactical-pitch ${st.isGoldenGoal5v5 ? "is-5v5-pitch" : ""}" id="live-tactical-pitch-viewport">
        ${
          !st.isGoldenGoal5v5
            ? `
          <div class="pitch-tv-scoreboard-bug">
            <span class="tv-team is-user">
              ${activeUserEmb ? `<img src="${activeUserEmb}" alt="" />` : ""}
              <span>${userTag}</span>
            </span>
            <span class="tv-score-box">
              <span id="live-score-user">${st.userScore}</span>
              <span class="tv-sep">⚡</span>
              <span id="live-score-opp">${st.oppScore}</span>
            </span>
            <span class="tv-team is-opp">
              <span>${oppTag}</span>
              ${oppTeam.emblem ? `<img src="${oppTeam.emblem}" alt="" />` : ""}
            </span>
            <span class="tv-clock-pill" id="live-clock-text">${st.minute}'</span>
          </div>
          <div class="pitch-tv-controls-bug">
            <button type="button" class="ie-cmd-btn pitch-hud-btn" id="btn-toggle-speed">
              <span>Vel: ${state.simSpeed}x</span>
            </button>
            <button type="button" class="ie-cmd-btn ie-cmd-gold pitch-hud-btn" id="btn-open-live-tactics" title="Prancheta Tática (Pausar)">
              <span class="btn-inline-flex">${typeof buildClipboardIconSVG === "function" ? buildClipboardIconSVG("live-clip-svg") : ""}</span>
            </button>
          </div>
        `
            : ""
        }
        <div class="pitch-3d-stage">
          <div class="pitch-3d-camera">
          <div class="pitch-world" id="live-pitch-world">
            <div class="pitch-stadium-apron" aria-hidden="true"></div>
            <div class="pitch-stadium-rail" aria-hidden="true"><span>FOOTBALL FRONTIER</span><span>⚡</span><span>INAZUMA STADIUM</span><span>⚡</span><span>DREAM LEAGUE</span></div>
            <div id="pitch-vfx-layer" class="pitch-vfx-layer" aria-hidden="true"></div>
            <div class="pitch-corner-flag is-tl" aria-hidden="true"></div>
            <div class="pitch-corner-flag is-tr" aria-hidden="true"></div>
            <div class="pitch-corner-flag is-bl" aria-hidden="true"></div>
            <div class="pitch-corner-flag is-br" aria-hidden="true"></div>
            <div class="pitch-field-outline"></div>
          <div class="pitch-line-mid"></div>
          <div class="pitch-center-circle"></div>
          <div class="pitch-center-dot"></div>
          <div class="pitch-box-left"></div>
          <div class="pitch-box-right"></div>
          <div class="pitch-small-box-left"></div>
          <div class="pitch-small-box-right"></div>
          <div class="pitch-arc-left"></div>
          <div class="pitch-arc-right"></div>
          <div class="pitch-pen-dot-left"></div>
          <div class="pitch-pen-dot-right"></div>
          <div class="pitch-goal-left" id="pitch-goal-left">${buildGoalTopDownSVG("left")}</div>
          <div class="pitch-goal-right" id="pitch-goal-right">${buildGoalTopDownSVG("right")}</div>

          <svg class="pitch-pass-shadow-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path id="pitch-pass-shadow-line" d="M50 50" fill="none" stroke="rgba(2,6,23,0.46)" stroke-width="1.5" stroke-dasharray="2.2 1.8" stroke-linecap="round" style="opacity:0;" />
          </svg>
          <svg class="pitch-pass-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path id="pitch-pass-glow" d="M50 50" fill="none" stroke="#facc15" stroke-width="2.2" stroke-linecap="round" style="opacity:0;" />
            <path id="pitch-pass-line" d="M50 50" fill="none" stroke="#facc15" stroke-width="0.9" stroke-dasharray="2.5 1.8" stroke-linecap="round" style="opacity:0;" />
            <line id="pitch-synergy-line" x1="0" y1="0" x2="0" y2="0" stroke="#facc15" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="7 4" vector-effect="non-scaling-stroke" style="opacity:0;" />
            <polygon id="pitch-coop-tri-poly" points="0,0 0,0 0,0" fill="rgba(168,85,247,0.12)" stroke="#c084fc" stroke-width="2.4" stroke-linejoin="round" stroke-dasharray="8 4" vector-effect="non-scaling-stroke" style="opacity:0;" />
          </svg>

          <div id="pitch-shockwave" class="pitch-shockwave"></div>
          <div id="pitch-save-ring" class="pitch-save-ring"></div>
          <div id="pitch-gk-tech-fx" class="pitch-gk-tech-fx" aria-hidden="true"></div>
          <div id="pitch-goal-burst" class="pitch-goal-burst">
            <svg viewBox="0 0 160 140" fill="none" class="pitch-lightning-svg">
              <defs>
                <radialGradient id="plasmaGlow" cx="20%" cy="50%" r="65%">
                  <stop offset="0%" stop-color="#ffffff" stop-opacity="1"/>
                  <stop offset="25%" stop-color="#fef08a" stop-opacity="0.95"/>
                  <stop offset="55%" stop-color="#38bdf8" stop-opacity="0.8"/>
                  <stop offset="100%" stop-color="#0284c7" stop-opacity="0"/>
                </radialGradient>
                <linearGradient id="boltGradGold" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stop-color="#ffffff"/>
                  <stop offset="40%" stop-color="#fde047"/>
                  <stop offset="100%" stop-color="#f59e0b"/>
                </linearGradient>
                <linearGradient id="boltGradCyan" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stop-color="#ffffff"/>
                  <stop offset="45%" stop-color="#7dd3fc"/>
                  <stop offset="100%" stop-color="#0284c7"/>
                </linearGradient>
                <filter id="lightningGlow" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur in="SourceGraphic" stdDeviation="2" result="blur1"/>
                  <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur2"/>
                  <feMerge>
                    <feMergeNode in="blur2"/>
                    <feMergeNode in="blur1"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>
              <ellipse class="lightning-ring outer-ring" cx="24" cy="70" rx="34" ry="48" stroke="rgba(56,189,248,0.7)" stroke-width="2.5" stroke-dasharray="10 8" fill="none"/>
              <ellipse class="lightning-ring inner-ring" cx="24" cy="70" rx="20" ry="28" stroke="rgba(254,240,138,0.9)" stroke-width="3" fill="none"/>
              <circle class="lightning-core" cx="24" cy="70" r="16" fill="url(#plasmaGlow)"/>
              <path class="lightning-wave-crest wave-1" d="M 45,18 C 72,38 78,102 45,122" stroke="rgba(254,240,138,0.95)" stroke-width="3.6" stroke-linecap="round" fill="none"/>
              <path class="lightning-wave-crest wave-2" d="M 68,10 C 102,32 108,108 68,130" stroke="rgba(56,189,248,0.85)" stroke-width="2.8" stroke-linecap="round" fill="none"/>
              <path class="lightning-wave-crest wave-3" d="M 94,6 C 132,28 138,112 94,134" stroke="rgba(186,230,253,0.65)" stroke-width="2" stroke-linecap="round" stroke-dasharray="6 4" fill="none"/>
              <path class="lightning-bolt bolt-main" d="M 24,70 L 42,60 L 52,66 L 76,52 L 90,60 L 118,44 L 140,50 L 158,40" stroke="url(#boltGradGold)" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" filter="url(#lightningGlow)"/>
              <path class="lightning-bolt bolt-top" d="M 24,66 L 40,46 L 54,54 L 78,32 L 96,40 L 122,22 L 138,28 L 156,14" stroke="url(#boltGradCyan)" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" filter="url(#lightningGlow)"/>
              <path class="lightning-bolt bolt-bot" d="M 24,74 L 40,92 L 56,86 L 80,108 L 98,100 L 124,118 L 142,112 L 158,126" stroke="url(#boltGradCyan)" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" filter="url(#lightningGlow)"/>
              <path class="lightning-bolt bolt-fork-1" d="M 52,66 L 68,82 L 88,78 L 112,94" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
              <path class="lightning-bolt bolt-fork-2" d="M 76,52 L 92,36 L 114,40 L 134,26" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
              <circle class="lightning-spark s1" cx="82" cy="44" r="2.8" fill="#ffffff"/>
              <circle class="lightning-spark s2" cx="106" cy="74" r="3.2" fill="#fde047"/>
              <circle class="lightning-spark s3" cx="128" cy="36" r="2.5" fill="#38bdf8"/>
              <circle class="lightning-spark s4" cx="138" cy="98" r="2.8" fill="#ffffff"/>
              <circle class="lightning-spark s5" cx="64" cy="98" r="2.2" fill="#fde047"/>
            </svg>
          </div>
          ${tokensHTML}
          <div id="live-pitch-ball-shadow" class="pitch-ball-shadow" style="left:${initBallX}%; top:${initBallY}%;"></div>
          <div id="live-pitch-ball" class="pitch-ball-dot" style="left:${initBallX}%; top:${initBallY}%;">
            <span class="pitch-ball-flame" aria-hidden="true"></span>
            <svg class="pitch-ball-spin-svg" viewBox="0 0 36 36" aria-hidden="true">
              <circle cx="18" cy="18" r="8.2" fill="none" stroke="rgba(224,242,254,0.45)" stroke-width="1.2" stroke-dasharray="6 5"/>
              <circle cx="18" cy="18" r="5.4" fill="none" stroke="rgba(56,189,248,0.38)" stroke-width="1.0" stroke-dasharray="4 6"/>
              <path d="M21 10.2 C27 9.6, 32.5 13.5, 33 20.2 C31.5 17.5, 29.2 15.8, 26.5 15.4" fill="none" stroke="rgba(224,242,254,0.92)" stroke-width="1.5" stroke-linecap="round"/>
              <path d="M21 10.2 C27 9.6, 32.5 13.5, 33 20.2 C31.5 17.5, 29.2 15.8, 26.5 15.4" fill="none" stroke="rgba(56,189,248,0.92)" stroke-width="1.5" stroke-linecap="round" transform="rotate(120 18 18)"/>
              <path d="M21 10.2 C27 9.6, 32.5 13.5, 33 20.2 C31.5 17.5, 29.2 15.8, 26.5 15.4" fill="none" stroke="rgba(250,204,21,0.88)" stroke-width="1.4" stroke-linecap="round" transform="rotate(240 18 18)"/>
            </svg>
            ${buildMiniBallSVG("pitch-ball-svg")}
            <span class="pitch-ball-3d-shade" aria-hidden="true"></span>
          </div>
          <div id="pitch-float-badge" class="pitch-float-badge"></div>
          </div>
          </div>
        </div>
        <div id="pitch-coop-banner" class="pitch-coop-banner" style="display:none;"></div>
        <div id="pitch-pending-subs-pill" class="pitch-pending-subs-pill" style="display:none;"></div>
        <div id="pitch-sub-board" class="pitch-sub-board" style="display:none;"></div>
        <div id="pitch-center-callout" class="pitch-center-callout" style="display:none;"></div>
        <div id="shot-clash-slot" class="pitch-clash-modal" style="display:none;"></div>
      </div>

      ${
        !st.isGoldenGoal5v5
          ? (() => {
              const tacNow = getTactics();
              const resolvedTacticId = pitch.activeHissatsuTacticId || pitch.usedHissatsuTacticId || tacNow.hissatsuTactic;
              const hObj = HISSATSU_TACTICS_CATALOG?.[resolvedTacticId] || HISSATSU_TACTICS_CATALOG?.route_of_sky;
              const isUsed = Boolean(pitch.hissatsuTacticUsed);
              const isActive = (pitch.hissatsuTacticTimer || 0) > 0;
              const label = isActive
                ? `⚡ ${hObj?.name || "Tática"} (${Math.max(1, Math.ceil((pitch.hissatsuTacticTimer || 0) * 1.45))}')`
                : isUsed
                ? `✓ ${hObj?.name || "Tática"} Usada`
                : `⚡ Ativar Tática: ${hObj?.name || "Rota do Céu"}`;
              const hintTxt = isActive
                ? `Ativa: ${hObj?.shortEffect || "efeito em campo!"}`
                : isUsed
                ? "Já utilizada nesta partida"
                : (hObj?.shortEffect || "");
              return `
                <div class="pitch-coach-bar">
                  <button type="button" class="ie-cmd-btn pitch-tactic-btn ${isActive ? "is-tactic-active" : ""} ${isUsed && !isActive ? "is-tactic-used" : ""}" id="btn-activate-hissatsu-tactic" ${isUsed || isActive ? "disabled" : ""}>
                    <span>${label}</span>
                  </button>
                  <span class="pitch-coach-hint" id="pitch-coach-hint">${hintTxt}</span>
                </div>
              `;
            })()
          : ""
      }

      <div class="pitch-live-stats" id="pitch-live-stats">
        <div class="pitch-stat-pill"><small>Posse</small><strong>${userPoss}% - ${100 - userPoss}%</strong></div>
        <div class="pitch-stat-pill"><small>Passes</small><strong>${s.userPassesOk}/${s.userPassesTry}</strong></div>
        <div class="pitch-stat-pill"><small>Dribles</small><strong>${s.userDribblesOk}/${s.userDribblesTry}</strong></div>
        <div class="pitch-stat-pill"><small>Roubos</small><strong>${s.userSteals}</strong></div>
        <div class="pitch-stat-pill"><small>Chutes</small><strong>${s.userShots} - ${s.oppShots}</strong></div>
      </div>
    </div>
  `;
}

function pauseForPitchBeat(st, calloutHTML, calloutCls, durationMs, ovrDiff, onBeatDone = null) {
  if (state.simSpeed !== 1) {
    if (onBeatDone) onBeatDone(true);
    syncLivePitchDOM(st);
    handleMinuteEndBoundaries(st, ovrDiff);
    return;
  }

  if (state.tournament.timerId) {
    clearInterval(state.tournament.timerId);
    state.tournament.timerId = null;
  }

  const calloutEl = document.getElementById("pitch-center-callout");
  if (calloutEl && calloutHTML) {
    calloutEl.className = `pitch-center-callout ${calloutCls || ""}`.trim();
    calloutEl.innerHTML = calloutHTML;
    calloutEl.style.display = "flex";
  }

  let beatResolved = false;
  const finishBeat = (skipRestart = false) => {
    if (beatResolved) return;
    beatResolved = true;
    state.tournament.pendingBeatFinish = null;
    if (state.tournament.actionBeatTimer) {
      clearTimeout(state.tournament.actionBeatTimer);
      state.tournament.actionBeatTimer = null;
    }

    const cEl = document.getElementById("pitch-center-callout");
    if (cEl) {
      cEl.innerHTML = "";
      cEl.style.display = "none";
      cEl.className = "pitch-center-callout";
    }

    if (onBeatDone) onBeatDone(skipRestart);
    syncLivePitchDOM(st);
    const matchEnded = handleMinuteEndBoundaries(st, ovrDiff);
    if (!matchEnded && !skipRestart && st.running && !st.finished && !state.tournament.pendingClashFinish) {
      startMatchInterval();
    }
  };

  state.tournament.pendingBeatFinish = finishBeat;
  state.tournament.actionBeatTimer = setTimeout(() => {
    finishBeat(false);
  }, durationMs);
}

const TRIO_SHOT_MOVES = new Set([
  "a fenix", "a terra", "a terra (the earth)", "big bang", "corrente de jato (jet stream)",
  "espada crisantemo", "explosao do caos (chaos break)", "fenix negra",
  "furacao de fogo tc", "grande fenrir", "grande fogo", "impulso triplo",
  "nevasca tripla", "onda dos onze mais fortes", "pinguins espaciais",
  "pinguins imperiais no 2", "pinguins imperiais no 2 (tubarao)",
  "pinguins imperiais no 3", "pinguins imperiais x", "ruptura mortal (death break)",
  "supernova", "tempestade relampago (inazuma break)", "tempestade relampago cg",
  "the earth infinity (the earth ∞)", "tri-pegaso", "triangulo z", "triangulo zz",
  "urso polar no 2", "zona esmagadora mortal", "zona mortal", "zona mortal 2",
  "ultima zona mortal", "evolucao"
]);

const DUO_SHOT_MOVES = new Set([
  "a origem (the birth)", "alvorecer negro", "blitz do amanhecer",
  "dragao celestial", "explosao universo", "fogo cruzado (crossfire)",
  "furacao dragao", "furacao duplo", "furacao de fogo dd", "golpe duplo",
  "granada dupla", "impacto duplo branco", "impacto wyvern", "impulso cruzado",
  "impulso duplo", "impulso duplo f", "impulso torre eiffel", "impulso unicornio",
  "lanca dupla", "lenda suprema (prime legend)", "prime legend", "mandibula dupla",
  "pinguins deus e demonio", "relampago no 1", "revolucao v", "super relampago",
  "super relampago no 1", "tempestade do tigre", "tempestade tornado furacao",
  "ultimo recurso σ", "vendaval wyvern", "zero magnum", "aguia de duas cabecas"
]);

const TRIO_OF_MOVES = new Set([
  "disparada tripla"
]);

const DUO_OF_MOVES = new Set([
  "campo assassino", "corrida em dupla", "cruz britanica", "passe duplo",
  "passe do julgamento", "passe do julgamento 2", "passe do julgamento 3",
  "harmonia olimpica", "zero-quatro"
]);

const TRIO_DF_MOVES = new Set([
  "selva profunda", "zona sigma", "zona do pentagrama"
]);

const DUO_DF_MOVES = new Set([
  "ciclone duplo", "tempestade dupla", "mistura dupla", "jogada ensaiada",
  "ponte relampago", "muralha de ferro", "barragem de pedra", "defesa propulsora",
  "sem saida", "guarda da baleia", "equacao defensiva", "zona de perfil",
  "prisao fractal", "armadilha maravilha", "cinturao de asteroides"
]);

function normalizeCoopMoveKey(moveName) {
  const tail = String(moveName || "").split("➔").pop();
  return tail
    .replace(/\s*\(enfraquecido\)\s*/gi, "")
    .replace(/(?:\s*(?:g[2-5]|shin|kai|v[2-4]|\+|★))+$/gi, "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/º/g, "o")
    .trim()
    .toLowerCase();
}

function getCoopMovePartnerCount(moveName, cat = "SH") {
  if (typeof getTechniqueSpec === "function") {
    const spec = getTechniqueSpec(moveName, cat);
    if (spec && typeof spec.coop === "number" && spec.coop >= 2) {
      return spec.coop - 1;
    }
  }
  const key = normalizeCoopMoveKey(moveName);
  if (!key) return 0;
  if (cat === "OF") {
    if (TRIO_OF_MOVES.has(key)) return 2;
    if (DUO_OF_MOVES.has(key)) return 1;
    return 0;
  }
  if (cat === "DF") {
    if (TRIO_DF_MOVES.has(key)) return 2;
    if (DUO_DF_MOVES.has(key)) return 1;
    return 0;
  }
  if (TRIO_SHOT_MOVES.has(key)) return 2;
  if (DUO_SHOT_MOVES.has(key)) return 1;
  return 0;
}

function getCoopShotPartnerCount(moveName) {
  return getCoopMovePartnerCount(moveName, "SH");
}

function hasFriendshipLinkBetween(pA, pB) {
  if (!pA || !pB || typeof FRIENDSHIP_BONDS === "undefined" || !Array.isArray(FRIENDSHIP_BONDS)) return false;
  const normFn = typeof normalizePlayerFullName === "function" ? normalizePlayerFullName : (s) => String(s || "").trim();
  const fA = normFn(pA.fullName || pA.name || "").toLowerCase();
  const fB = normFn(pB.fullName || pB.name || "").toLowerCase();
  const sA = String(pA.name || "").toLowerCase();
  const sB = String(pB.name || "").toLowerCase();
  if ((!fA && !sA) || (!fB && !sB) || (fA && fA === fB)) return false;
  return FRIENDSHIP_BONDS.some((b) => {
    const req = b?.members || b?.players || b?.names || [];
    if (!Array.isArray(req) || req.length < 2) return false;
    const low = req.map((x) => normFn(x).toLowerCase());
    const hasA = low.some((x) => x === fA || (sA && x.includes(sA)));
    const hasB = low.some((x) => x === fB || (sB && x.includes(sB)));
    return hasA && hasB;
  });
}

function getCoopShotPartners(moveName, shooterNode, teamNodes, pitch, cat = "SH") {
  const count = getCoopMovePartnerCount(moveName, cat);
  if (count <= 0 || !shooterNode || !Array.isArray(teamNodes)) return [];
  const isUserSide = shooterNode.side === "user" && !pitch?.is5v5;
  const getAffLv = (mate) => {
    if (!isUserSide || typeof getPairAffinityEntry !== "function") return 0;
    return getPairAffinityEntry(shooterNode.player, mate?.player)?.level || 0;
  };
  const roleRank = (r) => {
    if (cat === "DF" || cat === "GK") return r === "DF" ? 0 : r === "MF" ? 1 : 2;
    if (cat === "OF") return r === "MF" ? 0 : r === "FW" ? 1 : 2;
    return r === "FW" ? 0 : r === "MF" ? 1 : 2;
  };

  // Se a técnica combinada foi aprendida com parceiros fixos, exige exatamente esses parceiros em campo
  const learnedList = Array.isArray(shooterNode.player?.learnedCoopMoves) ? shooterNode.player.learnedCoopMoves : [];
  if (learnedList.length > 0) {
    const mvKey = normalizeCoopMoveKey(moveName);
    const fixedRec = learnedList.find((x) => normalizeCoopMoveKey(x?.move) === mvKey);
    if (fixedRec && Array.isArray(fixedRec.partnerIds) && fixedRec.partnerIds.length > 0) {
      const reqIds = fixedRec.partnerIds.map((id) => String(id));
      const fixedNodes = teamNodes.filter(
        (n) => n && !n.sentOff && n.uid !== shooterNode.uid && n.player?.id != null && reqIds.includes(String(n.player.id))
      );
      if (fixedNodes.length < reqIds.length) return [];
      return fixedNodes.slice(0, count).map((n) => {
        const affLevel = getAffLv(n);
        const hasBond = hasFriendshipLinkBetween(shooterNode.player, n.player);
        const sameTeam = Boolean(shooterNode.player?.teamId && n.player?.teamId === shooterNode.player.teamId);
        const sameElem = Boolean(shooterNode.player?.element && n.player?.element === shooterNode.player.element);
        const dist = Math.hypot(n.x - shooterNode.x, n.y - shooterNode.y);
        return {
          uid: n.uid,
          node: n,
          name: n.player.name,
          sprite: typeof resolveDynamicNodeSprite === "function" ? resolveDynamicNodeSprite(n, pitch) : n.player.sprite,
          affinityLevel: affLevel,
          hasBond,
          sameTeam,
          sameElem,
          dist
        };
      });
    }
  }

  const eligible = teamNodes.filter((n) => n && n.uid !== shooterNode.uid && n.role !== "GK" && (n.staggerTimer || 0) <= 0);
  const fallbackPool = eligible.length >= count ? eligible : teamNodes.filter((n) => n && n.uid !== shooterNode.uid && n.role !== "GK");
  const pool = [...fallbackPool].sort((a, b) => {
    const aBond = hasFriendshipLinkBetween(shooterNode.player, a.player) ? 1 : 0;
    const bBond = hasFriendshipLinkBetween(shooterNode.player, b.player) ? 1 : 0;
    if (aBond !== bBond) return bBond - aBond;
    const aAff = getAffLv(a);
    const bAff = getAffLv(b);
    if (aAff !== bAff) return bAff - aAff;
    const aSameTeam = shooterNode.player?.teamId && a.player?.teamId === shooterNode.player.teamId ? 1 : 0;
    const bSameTeam = shooterNode.player?.teamId && b.player?.teamId === shooterNode.player.teamId ? 1 : 0;
    if (aSameTeam !== bSameTeam) return bSameTeam - aSameTeam;
    const ra = roleRank(a.role);
    const rb = roleRank(b.role);
    if (ra !== rb) return ra - rb;
    const da = Math.hypot(a.x - shooterNode.x, a.y - shooterNode.y);
    const db = Math.hypot(b.x - shooterNode.x, b.y - shooterNode.y);
    return da - db;
  });

  return pool.slice(0, count).map((n) => {
    const affLevel = getAffLv(n);
    const hasBond = hasFriendshipLinkBetween(shooterNode.player, n.player);
    const sameTeam = Boolean(shooterNode.player?.teamId && n.player?.teamId === shooterNode.player.teamId);
    const sameElem = Boolean(shooterNode.player?.element && n.player?.element === shooterNode.player.element);
    const dist = Math.hypot(n.x - shooterNode.x, n.y - shooterNode.y);
    return {
      uid: n.uid,
      node: n,
      name: n.player.name,
      sprite: typeof resolveDynamicNodeSprite === "function" ? resolveDynamicNodeSprite(n, pitch) : n.player.sprite,
      affinityLevel: affLevel,
      hasBond,
      sameTeam,
      sameElem,
      dist
    };
  });
}

function evaluateCoopMoveSupport(moveName, cat, actorNode, teamNodes, pitch, awardAffinity = true) {
  const partners = getCoopShotPartners(moveName, actorNode, teamNodes, pitch, cat);
  if (!partners || partners.length === 0) {
    return { partners: [], bonusScore: 0, summaryTag: "" };
  }
  const isShot = cat === "SH";
  const affWeights = isShot ? [0, 0.45, 0.95, 1.50] : [0, 0.35, 0.75, 1.15];
  const basePerPartner = isShot ? 0.50 : 0.40;
  let total = 0;
  let maxAffLv = 0;
  let anyBond = false;

  partners.forEach((pt) => {
    const affLv = pt.affinityLevel || 0;
    if (affLv > maxAffLv) maxAffLv = affLv;
    if (pt.hasBond) anyBond = true;
    const proxMul = pt.dist <= 22 ? 1.0 : pt.dist <= 28 ? 0.85 : 0.65;
    const partnerRaw =
      basePerPartner +
      (affWeights[affLv] || 0) +
      (pt.hasBond ? 0.40 : 0) +
      (pt.sameTeam ? 0.25 : 0) +
      (pt.sameElem ? 0.20 : 0);
    total += partnerRaw * proxMul;
  });

  let cap = isShot ? (partners.length >= 2 ? 3.8 : 2.6) : (partners.length >= 2 ? 2.8 : 2.0);
  if (actorNode?.side === "user" && !pitch?.is5v5) {
    const ccLvl = getStorySafePrepBonus("chainCoopLvl", 0);
    if (ccLvl > 0) {
      total *= [1, 1.15, 1.30, 1.45][ccLvl] || 1;
      cap += ccLvl * 0.35;
    }
    if (typeof isBetaMode === "function" && isBetaMode()) {
      if (
        Array.isArray(state.tournament?.nextMatchChatBuffs) &&
        state.tournament.nextMatchChatBuffs.some((b) => b.type === "COOP_SYNC" && (!Array.isArray(b.playerIds) || b.playerIds.length === 0 || (actorNode?.player?.id && b.playerIds.includes(actorNode.player.id))))
      ) {
        total += 0.95;
      }
      if (typeof getBetaPairArc === "function") {
        partners.forEach((pt) => {
          const arc = getBetaPairArc(actorNode.player, pt.node?.player);
          if (!arc) return;
          if (arc.state === "MELHORES_AMIGOS") total += 0.65;
          else if (arc.state === "PARCERIA_EM_ALTA" || arc.state === "RECONCILIADOS") total += 0.45;
          else if (arc.state === "TRETA_ABERTA") total -= 0.55;
        });
      }
      if (typeof getCoachRespectInfo === "function") {
        const rTier = getCoachRespectInfo().tier;
        if (rTier === "HIGH") total += 0.25;
        else if (rTier === "LOW") total -= 0.35;
      }
    }
  }
  const bonusScore = Number(Math.max(0, Math.min(cap, total)).toFixed(2));
  const kindWord = partners.length >= 2 ? "Trio" : "Dupla";
  const synSuffix = maxAffLv > 0 ? ` Nv.${maxAffLv}` : anyBond ? " Laço" : "";
  const summaryTag = `${kindWord}${synSuffix} +${bonusScore.toFixed(1)}`;

  if (awardAffinity && actorNode?.side === "user" && !pitch?.is5v5 && typeof addPairAffinityPoints === "function") {
    partners.forEach((pt) => {
      if (pt.node?.player) {
        addPairAffinityPoints(actorNode.player, pt.node.player, 10, "coopMoves");
      }
    });
    if (pitch) {
      pitch.synergyLinkFx = {
        fromUid: actorNode.uid,
        toUids: partners.map((p) => p.uid),
        color: cat === "DF" ? "#38bdf8" : cat === "OF" ? "#a855f7" : "#facc15",
        start: performance.now(),
        duration: 780
      };
    }
  }
  return { partners, bonusScore, summaryTag };
}

// === COOP SKILL CHOREO (REVERSIBLE TEST FEATURE FLAG) ===
// Defina false para desativar instantaneamente a coreografia de Drible/Bloqueio/GK em dupla/trio.
const ENABLE_COOP_SKILL_CHOREO = true;
const ENABLE_COOP_DRIBBLE_CHOREO = false;
if (typeof window !== "undefined") {
  window.ENABLE_COOP_SKILL_CHOREO = ENABLE_COOP_SKILL_CHOREO;
  window.ENABLE_COOP_DRIBBLE_CHOREO = ENABLE_COOP_DRIBBLE_CHOREO;
}

function clearCoopChoreoTimers(pitch) {
  if (!pitch) return;
  if (Array.isArray(pitch._coopChoreoTimers)) {
    pitch._coopChoreoTimers.forEach((tid) => clearTimeout(tid));
  }
  pitch._coopChoreoTimers = [];
}

function scheduleCoopChoreoStep(pitch, fn, ms) {
  if (!pitch) return null;
  if (!Array.isArray(pitch._coopChoreoTimers)) pitch._coopChoreoTimers = [];
  const tid = setTimeout(() => {
    if (Array.isArray(pitch._coopChoreoTimers)) {
      pitch._coopChoreoTimers = pitch._coopChoreoTimers.filter((x) => x !== tid);
    }
    fn();
  }, Math.max(0, ms));
  pitch._coopChoreoTimers.push(tid);
  return tid;
}

function computeCoopSkillTargets(cat, actorNode, partners, dir, yBias = 1) {
  const list = Array.isArray(partners) ? partners.filter((pt) => pt?.node).slice(0, 2) : [];
  if (list.length === 0 || !actorNode) return [];
  const ax = actorNode.x;
  const ay = actorNode.y;
  const safeSign = ay > 72 ? -1 : ay < 28 ? 1 : (yBias >= 0 ? 1 : -1);
  let offsets;
  if (cat === "OF") {
    if (list.length === 1) {
      offsets = [{ dx: dir * 5.6, dy: safeSign * 5.8 }];
    } else if (ay < 18) {
      offsets = [
        { dx: dir * 4.6, dy: 4.8 },
        { dx: dir * 7.8, dy: 10.6 }
      ];
    } else if (ay > 82) {
      offsets = [
        { dx: dir * 4.6, dy: -4.8 },
        { dx: dir * 7.8, dy: -10.6 }
      ];
    } else {
      offsets = [
        { dx: dir * 4.8, dy: -5.6 },
        { dx: dir * 7.6, dy: 5.4 }
      ];
    }
  } else if (cat === "GK") {
    if (list.length === 1) {
      offsets = [{ dx: -dir * 1.4, dy: safeSign * 5.6 }];
    } else {
      offsets = [
        { dx: -dir * 1.4, dy: -5.8 },
        { dx: -dir * 1.4, dy: 5.8 }
      ];
    }
  } else {
    // Bloqueio / Desarme (DF): forma uma parede bem espaçada ao lado do zagueiro principal
    if (list.length === 1) {
      offsets = [{ dx: -dir * 0.8, dy: safeSign * 5.4 }];
    } else if (ay < 18) {
      offsets = [
        { dx: -dir * 0.8, dy: 5.0 },
        { dx: -dir * 0.8, dy: 10.8 }
      ];
    } else if (ay > 82) {
      offsets = [
        { dx: -dir * 0.8, dy: -5.0 },
        { dx: -dir * 0.8, dy: -10.8 }
      ];
    } else {
      offsets = [
        { dx: -dir * 0.8, dy: -5.6 },
        { dx: -dir * 0.8, dy: 5.6 }
      ];
    }
  }
  return list.map((pt, idx) => {
    const off = offsets[idx] || { dx: 0, dy: 5.4 };
    return {
      node: pt.node,
      name: pt.name || pt.node?.player?.name || "Parceiro",
      tx: Math.max(6, Math.min(94, ax + off.dx)),
      ty: Math.max(8, Math.min(92, ay + off.dy))
    };
  });
}

function runCoopDribbleChoreo(st, pitch, opts) {
  const { carrier, marker, partners, ofMove, dashToX, dashToY, dir, dodgeSign, ovrDiff, spdAdvTag, ofCoopNames } = opts;
  const targets = computeCoopSkillTargets("OF", carrier, partners, dir, dodgeSign);
  if (targets.length === 0) return false;
  clearCoopChoreoTimers(pitch);
  if (state.tournament.timerId) {
    clearInterval(state.tournament.timerId);
    state.tournament.timerId = null;
  }

  const isTrio = targets.length >= 2;
  const totalMs = isTrio ? 1120 : 1060;
  const startX = carrier.x;
  const startY = carrier.y;
  const faceLeftDir = carrier.side === "user" ? Boolean(pitch.sidesSwapped) : !Boolean(pitch.sidesSwapped);
  const partnerNames = targets.map((t) => t.name).filter(Boolean);
  const casterLabel = [carrier.player.name, ...partnerNames].join(" & ");
  const elem = carrier.player?.element || "Vento";
  const linkColor = isTrio ? "#a855f7" : "#c084fc";

  pitch.ballMode = "HOLD";
  pitch.carrierUid = carrier.uid;
  pitch.challengerUid = null;
  pitch.dashFx = null;
  pitch.ballFlight = null;
  pitch.passTrail = null;
  const startFoot = typeof getNodeFootPos === "function" ? getNodeFootPos(pitch, carrier, { neutral: true }) : { x: startX, y: startY };
  pitch.holdBallPos = { x: startFoot.x, y: startFoot.y };
  pitch.ballX = startFoot.x;
  pitch.ballY = startFoot.y;
  pitch.ballZ = 0;
  pitch.ballVz = 0;
  pitch.lastClashMinute = st.minute;

  carrier._facingLeft = faceLeftDir;
  let sumX = startX + marker.x * 0.45;
  let sumY = startY + marker.y * 0.45;
  let sumW = 1.45;
  targets.forEach((pt) => {
    pt.node._facingLeft = faceLeftDir;
    startNodeInterceptTween(pitch, pt.node, pt.tx, pt.ty, 190, false);
    sumX += pt.tx;
    sumY += pt.ty;
    sumW += 1;
  });
  const focusX = Math.max(10, Math.min(90, (sumX / sumW) * 0.72 + dashToX * 0.28));
  const focusY = Math.max(12, Math.min(88, sumY / sumW));

  pitch.coopFreeze = {
    start: performance.now(),
    duration: totalMs,
    shooterUid: carrier.uid,
    partnerUids: targets.map((t) => t.node.uid),
    extraStarUids: marker?.uid ? [marker.uid] : [],
    targetX: focusX,
    targetY: focusY,
    moveName: ofMove,
    casterLabel,
    side: carrier.side,
    cat: "OF",
    tier: isTrio ? "TRIO" : "DUPLA",
    elem,
    noBanner: true,
    noZoom: true
  };
  pitch.synergyLinkFx = {
    fromUid: carrier.uid,
    toUids: targets.map((t) => t.node.uid),
    triangle: isTrio,
    color: linkColor,
    start: performance.now(),
    duration: totalMs + 160
  };

  pitch.ticker = `${st.minute}' ⚡ ${casterLabel} executam 【${ofMove}】!`;
  if (typeof triggerNodeAnim === "function") triggerNodeAnim(carrier, "kick", 220);
  if (typeof playSfx === "function") playSfx("ui_click");
  syncLivePitchDOM(st);
  if (!state.tournament.pitchRafId) startPitchRafLoop(st);

  let done = false;
  const finishChoreo = (skipNow = false) => {
    if (done) return;
    done = true;
    clearCoopChoreoTimers(pitch);
    state.tournament.pendingShotFlightFinish = null;
    if (state.tournament.shotFlightTimer) {
      clearTimeout(state.tournament.shotFlightTimer);
      state.tournament.shotFlightTimer = null;
    }
    pitch.coopFreeze = null;
    pitch.ballFlight = null;
    pitch.holdBallPos = null;
    if (skipNow) {
      pitch.dashFx = null;
      pitch.interceptTweens = [];
      targets.forEach((pt) => {
        pt.node.x = pt.tx;
        pt.node.y = pt.ty;
      });
    }
    carrier.x = dashToX;
    carrier.y = dashToY;
    pitch.ballMode = "CARRIED";
    pitch.carrierUid = carrier.uid;
    const endFoot = typeof getNodeFootPos === "function" ? getNodeFootPos(pitch, carrier, { neutral: true }) : { x: dashToX, y: dashToY };
    pitch.ballX = endFoot.x;
    pitch.ballY = endFoot.y;
    pitch.ballZ = 0;
    pitch.ballVz = 0;
    carrier.vx = dir * carrier.maxSpeed * 1.15;
    carrier.vy = dodgeSign * 6.5;
    carrier.carryTime = 0.35;
    carrier.decisionTimer = 0.32;
    marker.staggerTimer = 1.15;
    marker.vx *= 0.15;
    marker.vy *= 0.15;
    showNodeBadge(pitch, carrier.uid, `Avançou • ${ofMove}`, "badge-dribble", 1500, "OF");
    pitch.ticker = `${st.minute}' ${carrier.player.name} avançou com ${ofMove}${ofCoopNames} sobre ${marker.player.name}!`;
    prependNarrationLine(
      st,
      "nar-dribble",
      `${st.minute}' [Drible] ${carrier.player.name} ativou 【${ofMove}】${ofCoopNames} e avançou por ${marker.player.name}!${spdAdvTag}`,
      { name: carrier.player.name, sprite: carrier.player.sprite, side: carrier.side },
      { name: marker.player.name, sprite: marker.player.sprite, side: marker.side },
      "OF"
    );
    syncLivePitchDOM(st);
    if (!skipNow && !st.finished) {
      pauseForPitchBeat(st, "", "", 420, ovrDiff);
    }
  };

  if (!isTrio) {
    // DUPLA sincronizada: passe alto (170→440ms) → parceiro pula e cabeceia (440→880ms) → jogador dispara em paralelo (480→880ms) e encontra a bola no pé!
    const p1 = targets[0];
    scheduleCoopChoreoStep(pitch, () => {
      if (done || st.finished) return;
      pitch.ballMode = "HOLD";
      pitch.holdBallPos = null;
      startBallFlight(pitch, startFoot.x, startFoot.y, p1.tx, p1.ty, 270, 0, "PASS", "#c084fc", {
        fromZ: 0.10,
        peakZ: 0.56,
        toZ: 0.92,
        horzEasePow: 1.25
      });
      if (typeof playSfx === "function") playSfx("pass_aerial");
    }, 170);
    scheduleCoopChoreoStep(pitch, () => {
      if (done || st.finished) return;
      if (typeof triggerNodeJump === "function") triggerNodeJump(p1.node, 0.96, 0.40);
    }, 260);
    scheduleCoopChoreoStep(pitch, () => {
      if (done || st.finished) return;
      if (typeof triggerNodeAnim === "function") {
        triggerNodeAnim(p1.node, "header", 260);
        triggerNodeAnim(marker, "stagger", 660);
      }
      if (typeof spawnPitchVfx === "function") {
        spawnPitchVfx(pitch, "dust", p1.tx, p1.ty, { color: "#c084fc", big: false });
      }
      if (typeof playSfx === "function") playSfx("pass");
      startBallFlight(pitch, p1.tx, p1.ty, dashToX, dashToY, 440, 0, "PASS", "#38bdf8", {
        fromZ: 0.92,
        peakZ: 0.22,
        toZ: 0.04,
        horzEasePow: 1.15
      });
    }, 440);
    scheduleCoopChoreoStep(pitch, () => {
      if (done || st.finished) return;
      const dashMs = 400;
      const ctrlX = Math.max(8, Math.min(92, (startX + dashToX) * 0.5 + dir * 1.1));
      const ctrlY = Math.max(10, Math.min(90, (startY + dashToY) * 0.5 - dodgeSign * 4.4));
      pitch.dashFx = {
        uid: carrier.uid,
        style: "SPIN",
        freeBall: true,
        fromX: startX,
        fromY: startY,
        toX: dashToX,
        toY: dashToY,
        ctrlX,
        ctrlY,
        start: performance.now(),
        duration: dashMs
      };
      if (typeof playSfx === "function") playSfx("dribble");
    }, 480);
  } else {
    // TRIO sincronizado: tic-tac rápido em triângulo (170→360→550→940ms) + jogador arranca em paralelo (580→940ms) para receber na frente!
    const [p1, p2] = targets;
    scheduleCoopChoreoStep(pitch, () => {
      if (done || st.finished) return;
      pitch.ballMode = "HOLD";
      pitch.holdBallPos = null;
      startBallFlight(pitch, startFoot.x, startFoot.y, p1.tx, p1.ty, 190, 0, "PASS", "#a855f7", {
        fromZ: 0.08,
        peakZ: 0.22,
        toZ: 0.14,
        horzEasePow: 1.2
      });
      if (typeof playSfx === "function") playSfx("pass");
    }, 170);
    scheduleCoopChoreoStep(pitch, () => {
      if (done || st.finished) return;
      if (typeof triggerNodeAnim === "function") triggerNodeAnim(p1.node, "kick", 190);
      if (typeof spawnPitchVfx === "function") spawnPitchVfx(pitch, "steal_poke", p1.tx, p1.ty, { color: "#a855f7" });
      startBallFlight(pitch, p1.tx, p1.ty, p2.tx, p2.ty, 190, 0, "PASS", "#38bdf8", {
        fromZ: 0.14,
        peakZ: 0.24,
        toZ: 0.14,
        horzEasePow: 1.2
      });
      if (typeof playSfx === "function") playSfx("pass");
    }, 360);
    scheduleCoopChoreoStep(pitch, () => {
      if (done || st.finished) return;
      if (typeof triggerNodeAnim === "function") {
        triggerNodeAnim(p2.node, "kick", 210);
        triggerNodeAnim(marker, "stagger", 680);
      }
      if (typeof spawnPitchVfx === "function") spawnPitchVfx(pitch, "steal_poke", p2.tx, p2.ty, { color: "#facc15" });
      startBallFlight(pitch, p2.tx, p2.ty, dashToX, dashToY, 390, 0, "PASS", "#facc15", {
        fromZ: 0.14,
        peakZ: 0.30,
        toZ: 0.04,
        horzEasePow: 1.15
      });
      if (typeof playSfx === "function") playSfx("pass");
    }, 550);
    scheduleCoopChoreoStep(pitch, () => {
      if (done || st.finished) return;
      const dashMs = 360;
      const ctrlX = (startX + dashToX) * 0.5;
      const ctrlY = Math.max(10, Math.min(90, (startY + dashToY) * 0.5 + dodgeSign * 2.8));
      pitch.dashFx = {
        uid: carrier.uid,
        style: "PHANTOM_SPLIT",
        freeBall: true,
        fromX: startX,
        fromY: startY,
        toX: dashToX,
        toY: dashToY,
        ctrlX,
        ctrlY,
        decoyToX: Math.max(8, Math.min(92, startX + (dashToX - startX) * 0.88)),
        decoyToY: Math.max(10, Math.min(90, startY - dodgeSign * 5.2)),
        start: performance.now(),
        duration: dashMs
      };
      if (typeof playSfx === "function") playSfx("dribble");
    }, 580);
  }

  state.tournament.pendingShotFlightFinish = finishChoreo;
  state.tournament.shotFlightTimer = setTimeout(() => {
    finishChoreo(false);
  }, totalMs);
  return true;
}

function runCoopBlockChoreo(st, pitch, opts) {
  const { marker, carrier, partners, dfMove, contactX, contactY, dir, ovrDiff, spdDefTag, dfCoopNames, afterDone } = opts;
  const defDir = -dir;
  const targets = computeCoopSkillTargets("DF", marker, partners, defDir, marker.y >= carrier.y ? 1 : -1);
  if (targets.length === 0) return false;
  clearCoopChoreoTimers(pitch);
  if (state.tournament.timerId) {
    clearInterval(state.tournament.timerId);
    state.tournament.timerId = null;
  }

  const isTrio = targets.length >= 2;
  const totalMs = 640;
  const faceLeftDir = marker.side === "user" ? Boolean(pitch.sidesSwapped) : !Boolean(pitch.sidesSwapped);
  const partnerNames = targets.map((t) => t.name).filter(Boolean);
  const casterLabel = [marker.player.name, ...partnerNames].join(" & ");

  pitch.ballMode = "HOLD";
  pitch.ballFlight = null;
  pitch.holdBallPos = { x: contactX, y: contactY };
  pitch.ballX = contactX;
  pitch.ballY = contactY;
  marker._facingLeft = faceLeftDir;
  targets.forEach((pt) => {
    pt.node._facingLeft = faceLeftDir;
    startNodeInterceptTween(pitch, pt.node, pt.tx, pt.ty, 250, false);
  });

  pitch.coopFreeze = {
    start: performance.now(),
    duration: totalMs,
    shooterUid: marker.uid,
    partnerUids: targets.map((t) => t.node.uid),
    extraStarUids: carrier?.uid ? [carrier.uid] : [],
    targetX: Math.max(10, Math.min(90, (marker.x + carrier.x) * 0.5)),
    targetY: Math.max(12, Math.min(88, (marker.y + carrier.y) * 0.5)),
    moveName: dfMove,
    casterLabel,
    side: marker.side,
    cat: "DF",
    tier: isTrio ? "TRIO" : "DUPLA",
    elem: marker.player?.element || "Montanha",
    noBanner: true,
    noZoom: true
  };
  pitch.synergyLinkFx = {
    fromUid: marker.uid,
    toUids: targets.map((t) => t.node.uid),
    triangle: isTrio,
    color: "#38bdf8",
    start: performance.now(),
    duration: totalMs + 260
  };
  pitch.ticker = `${st.minute}' ⚡ ${casterLabel} fecham a parede com 【${dfMove}】!`;
  if (typeof triggerNodeAnim === "function") {
    triggerNodeAnim(marker, "clash", totalMs);
    targets.forEach((pt) => triggerNodeAnim(pt.node, "clash", totalMs));
  }
  if (typeof playSfx === "function") playSfx("block_stop");
  syncLivePitchDOM(st);
  if (!state.tournament.pitchRafId) startPitchRafLoop(st);

  let done = false;
  const finishChoreo = (skipNow = false) => {
    if (done) return;
    done = true;
    clearCoopChoreoTimers(pitch);
    state.tournament.pendingShotFlightFinish = null;
    if (state.tournament.shotFlightTimer) {
      clearTimeout(state.tournament.shotFlightTimer);
      state.tournament.shotFlightTimer = null;
    }
    pitch.coopFreeze = null;
    pitch.holdBallPos = null;
    if (skipNow) {
      pitch.interceptTweens = [];
      targets.forEach((pt) => {
        pt.node.x = pt.tx;
        pt.node.y = pt.ty;
      });
    }
    if (typeof afterDone === "function") afterDone(skipNow);
    showNodeBadge(pitch, marker.uid, `Roubou • ${dfMove}`, "badge-steal", 1500, "DF");
    pitch.ticker = `${st.minute}' ${carrier.player.name} perdeu a bola — ${dfMove} de ${marker.player.name}${dfCoopNames}!`;
    prependNarrationLine(
      st,
      "nar-steal",
      `${st.minute}' [Desarme] ${marker.player.name} usou 【${dfMove}】${dfCoopNames} e roubou a bola de ${carrier.player.name}!${spdDefTag}`,
      { name: marker.player.name, sprite: marker.player.sprite, side: marker.side },
      { name: carrier.player.name, sprite: carrier.player.sprite, side: carrier.side },
      "DF"
    );
    syncLivePitchDOM(st);
    if (!skipNow && !st.finished) {
      pauseForPitchBeat(st, "", "", 650, ovrDiff);
    }
  };

  state.tournament.pendingShotFlightFinish = finishChoreo;
  state.tournament.shotFlightTimer = setTimeout(() => {
    finishChoreo(false);
  }, totalMs);
  return true;
}

function attachCoopWallFreeze(pitch, cat, primaryNode, partners, anchorX, anchorY, dir, moveName, durationMs, faceLeftDir, extraStarUids = []) {
  if (!pitch || !primaryNode || !Array.isArray(partners) || partners.length === 0) return [];
  const targets = computeCoopSkillTargets(cat, { x: anchorX, y: anchorY, uid: primaryNode.uid }, partners, dir, anchorY >= 50 ? -1 : 1);
  if (targets.length === 0) return [];
  const isTrio = targets.length >= 2;
  targets.forEach((pt) => {
    pt.node._facingLeft = faceLeftDir;
    startNodeInterceptTween(pitch, pt.node, pt.tx, pt.ty, Math.min(280, Math.round(durationMs * 0.45)), false);
  });
  const partnerNames = targets.map((t) => t.name).filter(Boolean);
  pitch.coopFreeze = {
    start: performance.now(),
    duration: durationMs,
    shooterUid: primaryNode.uid,
    partnerUids: targets.map((t) => t.node.uid),
    extraStarUids,
    targetX: anchorX,
    targetY: anchorY,
    moveName,
    casterLabel: [primaryNode.player.name, ...partnerNames].join(" & "),
    side: primaryNode.side,
    cat,
    tier: isTrio ? "TRIO" : "DUPLA",
    elem: primaryNode.player?.element || (cat === "GK" ? "Vento" : "Montanha"),
    noBanner: cat === "DF",
    noZoom: cat === "DF"
  };
  pitch.synergyLinkFx = {
    fromUid: primaryNode.uid,
    toUids: targets.map((t) => t.node.uid),
    triangle: isTrio,
    color: cat === "GK" ? "#38bdf8" : "#60a5fa",
    start: performance.now(),
    duration: durationMs + 180
  };
  return targets;
}
// === END COOP SKILL CHOREO ===

function applyCoopStaminaCost(actorNode, baseCost, partners) {
  if (!actorNode) return;
  const cost = Number(baseCost) || 0;
  if (cost <= 0) return;
  const stamRedCoop = typeof getStaminaBandThresholds === "function" ? getStaminaBandThresholds().red : 45;
  const fitPartners = (partners || []).filter((pt) => pt.node && (pt.node.stamina || 0) >= stamRedCoop);
  if (fitPartners.length === 0) {
    spendStamina(actorNode, cost);
    return;
  }
  const shareRatio = (partners || []).length >= 2 ? 0.30 : 0.20;
  spendStamina(actorNode, cost * (1 - shareRatio));
  const eachCost = (cost * shareRatio) / fitPartners.length;
  fitPartners.forEach((pt) => spendStamina(pt.node, eachCost));
}

function renderClashFighterColumnHTML(fighter, sideCls) {
  const partners = Array.isArray(fighter.partners) ? fighter.partners.slice(0, 2) : [];
  return `
    <div class="clash-fighter ${partners.length > 0 ? "has-coop-partners" : ""} ${partners.length >= 2 ? "is-trio-coop" : partners.length === 1 ? "is-duo-coop" : ""}">
      <div class="clash-avatar-stack">
        ${partners.length > 0 ? `
          <div class="clash-coop-partners-row">
            ${partners
              .map(
                (pt) => `
                  <div class="clash-coop-partner" title="${pt.name}">
                    <img class="clash-coop-avatar ${sideCls}" src="${pt.sprite}" alt="${pt.name}" />
                  </div>
                `
              )
              .join("")}
          </div>
        ` : ""}
        <img class="clash-avatar ${sideCls}" src="${fighter.sprite}" alt="${fighter.name}" />
      </div>
      <div class="clash-fighter-name">${fighter.name}</div>
      <span class="clash-role-badge">${fighter.roleText}</span>
      ${fighter.coopTag ? `<div class="clash-coop-syn-badge">${fighter.coopTag}</div>` : ""}
    </div>
  `;
}

function playShotClashAndContinue(st, clash, onImpactOutcome, ovrDiff, onModalClosed = null) {
  // Em 2x/4x resolve instantaneamente sem abrir o modal
  if (state.simSpeed !== 1) {
    if (onImpactOutcome) onImpactOutcome();
    if (onModalClosed) onModalClosed(true);
    syncLivePitchDOM(st);
    handleMinuteEndBoundaries(st, ovrDiff);
    return;
  }

  // Pausa o relógio lógico para a cena de duelo (o campo rAF 60fps continua rodando!)
  if (state.tournament.timerId) {
    clearInterval(state.tournament.timerId);
    state.tournament.timerId = null;
  }

  const slotEl = document.getElementById("shot-clash-slot");
  if (!slotEl) {
    if (onImpactOutcome) onImpactOutcome();
    if (onModalClosed) onModalClosed(true);
    syncLivePitchDOM(st);
    if (!handleMinuteEndBoundaries(st, ovrDiff)) startMatchInterval();
    return;
  }

  const swapped = Boolean(st?.pitch?.sidesSwapped);
  const baseDir = clash.dir === "rtl" ? "rtl" : "ltr";
  const dir = swapped ? (baseDir === "rtl" ? "ltr" : "rtl") : baseDir;
  const dirCls = `dir-${dir}`;
  const topPillCls = "clash-move-shoot";
  const topIconCat = "SH";
  const botPillCls = "clash-move-def";
  const botIconCat = clash.bottomIcon || "GK";
  const runnerHTML = `
    <div class="fireball-runner ${dirCls}">
      <div class="fireball-trail"></div>
      <div class="fireball-orb">${buildFireballSVG()}</div>
    </div>
  `;
  const actionMs = 1950;
  const bannerMs = 850;

  slotEl.style.display = "flex";

  // Modal de Chute / Bloqueio sobre o campo (acompanha sidesSwapped no 2º tempo / 2º tempo extra)
  const leftFighterHTML = swapped
    ? renderClashFighterColumnHTML(clash.oppPlayer, "side-opp")
    : renderClashFighterColumnHTML(clash.userPlayer, "side-user");
  const rightFighterHTML = swapped
    ? renderClashFighterColumnHTML(clash.userPlayer, "side-user")
    : renderClashFighterColumnHTML(clash.oppPlayer, "side-opp");
  slotEl.innerHTML = `
    <div class="shot-clash-stage pitch-modal-stage">
      <div class="clash-arena-grid">
        ${leftFighterHTML}

        <div class="clash-center-lane">
          <div class="clash-move-pill ${topPillCls}">
            ${moveIconHTML(topIconCat)} <span>${clash.topMoveName}</span>
          </div>

          <div class="clash-track">
            ${runnerHTML}
          </div>

          <div class="clash-move-pill ${botPillCls}">
            ${moveIconHTML(botIconCat)} <span>${clash.bottomMoveName}</span>
          </div>
        </div>

        ${rightFighterHTML}
      </div>
      <div id="clash-result-mount"></div>
    </div>
  `;

  let impactApplied = false;
  let afterApplied = false;

  const finishClash = (skipRestart = false) => {
    state.tournament.pendingClashFinish = null;
    const mountSlot = document.getElementById("shot-clash-slot");
    if (mountSlot) {
      mountSlot.innerHTML = "";
      mountSlot.style.display = "none";
    }

    if (!impactApplied && onImpactOutcome) {
      impactApplied = true;
      onImpactOutcome();
    }
    syncLivePitchDOM(st);

    let beatOwned = false;
    if (!afterApplied && onModalClosed) {
      afterApplied = true;
      beatOwned = Boolean(onModalClosed(skipRestart));
    }
    if (!beatOwned) {
      const matchEnded = handleMinuteEndBoundaries(st, ovrDiff);
      if (!matchEnded && !skipRestart && st.running && !st.finished) {
        startMatchInterval();
      }
    }
  };

  state.tournament.pendingClashFinish = finishClash;

  state.tournament.clashTimer1 = setTimeout(() => {
    if (!impactApplied && onImpactOutcome) {
      impactApplied = true;
      onImpactOutcome();
      syncLivePitchDOM(st);
    }

    const resMount = document.getElementById("clash-result-mount");
    if (resMount) {
      const resCls = clash.outcomePositive ? "res-goal" : "res-saved";
      resMount.innerHTML = `
        <div class="clash-result-overlay ${resCls}">
          <div class="clash-result-banner">${clash.resultBannerText}</div>
        </div>
      `;
    }

    state.tournament.clashTimer2 = setTimeout(() => {
      finishClash(false);
    }, bannerMs);
  }, actionMs);
}

function ensureMatchSupport(st, pitch) {
  if (!pitch || pitch.matchSupportInitialized) return;
  if (st.isGoldenGoal5v5) {
    const uPwrAvg = pitch.userNodes.reduce((s, n) => s + (n.indivPower || 120), 0) / Math.max(1, pitch.userNodes.length);
    const oPwrAvg = pitch.oppNodes.reduce((s, n) => s + (n.indivPower || 120), 0) / Math.max(1, pitch.oppNodes.length);
    const avgPwr5 = Math.max(80, (uPwrAvg + oPwrAvg) * 0.5);
    const relPwrDiff5 = (uPwrAvg - oPwrAvg) / avgPwr5;
    const pwrEdge = relPwrDiff5 * 8.0;
    pitch.matchSupport = {
      userTeamSupport: 2.0 + Math.max(-3.0, Math.min(4.0, pwrEdge)),
      oppTeamSupport: 2.0 + Math.max(-3.0, Math.min(4.0, -pwrEdge)),
      powerDiff: Math.round((uPwrAvg - oPwrAvg) * 5),
      relPwrDiff: relPwrDiff5,
      ovrDiff: Math.round((uPwrAvg - oPwrAvg) / 10)
    };
    pitch.matchSupportInitialized = true;
    return;
  }
  const betaPlanKick = typeof getBetaWeeklyPlanPhysicsMods === "function" ? getBetaWeeklyPlanPhysicsMods(pitch) : null;
  if (betaPlanKick && !st._betaPlanLogged && !st.isGoldenGoal5v5) {
    st._betaPlanLogged = true;
    if (Array.isArray(st.narration)) {
      st.narration.unshift({
        cls: "is-tactic",
        iconCat: "FF",
        text: `0' 🎯 Plano da Semana ativo: ${betaPlanKick.label}!`
      });
    }
  }
  const stageIdx = state.tournament.stageIndex || 0;
  const userStats = calcSquadStats();
  const oppStats = calcOpponentStats(st.oppTeam, stageIdx);
  pitch.userTeamChem = userStats?.chem ?? 50;
  if (typeof isStoryMode === "function" && isStoryMode()) {
    const attrDiff = (userStats.avgAttr || userStats.ovr || 80) - (oppStats.avgAttr || oppStats.ovr || 80);
    const ovrGap = (userStats.ovr || 80) - (oppStats.ovr || 80);
    const userOvrEdge = ovrGap > 0 ? Math.min(3.2, ovrGap * 0.22) : 0;
    const oppOvrEdge = ovrGap < 0 ? Math.min(3.2, Math.abs(ovrGap) * 0.22) : 0;
    pitch.matchSupport = {
      userTeamSupport: (userStats.chem / 100) * 3.4 + userOvrEdge,
      oppTeamSupport: (oppStats.chem / 100) * 3.4 + oppOvrEdge,
      powerDiff: attrDiff,
      relPwrDiff: ovrGap / 40,
      ovrDiff: ovrGap
    };
    pitch.matchSupportInitialized = true;
    return;
  }
  const powerDiff = userStats.power - oppStats.power;
  // Vantagem proporcional (relativa ao nível da fase) gera suporte equilibrado nos duelos!
  const avgPwr = Math.max(1000, (userStats.power + oppStats.power) * 0.5);
  const relPwrDiff = powerDiff / avgPwr;
  const userPwrBonus = relPwrDiff > 0 ? Math.min(2.2, relPwrDiff * 7.5) : 0;
  const oppPwrBonus = relPwrDiff < 0 ? Math.min(2.2, Math.abs(relPwrDiff) * 7.5) : 0;

  pitch.matchSupport = {
    userTeamSupport:
      (userStats.chem / 100) * 3.4 +
      userPwrBonus,
    oppTeamSupport:
      (oppStats.chem / 100) * 3.4 +
      oppPwrBonus,
    powerDiff,
    relPwrDiff,
    ovrDiff: userStats.ovr - oppStats.ovr
  };
  pitch.matchSupportInitialized = true;
}

function triggerStealShockwave(pitch, centerX, centerY, stealerUid, tackledUid = null, variant = "STEAL") {
  if (!pitch) return;
  const now = performance.now();
  const dur = state.simSpeed === 4 ? 95 : state.simSpeed === 2 ? 220 : 420;
  pitch.shockFx = { x: centerX, y: centerY, start: now, duration: dur + 120, variant };
  pitch.pushTweens = [];
  pitch.interceptTweens = (pitch.interceptTweens || []).filter((tw) => tw?.node?.uid === stealerUid);
  pitch.slideTweens = (pitch.slideTweens || []).filter((tw) => tw?.node?.uid === stealerUid);

  [...pitch.userNodes, ...pitch.oppNodes].forEach((n) => {
    if (n.uid === stealerUid || n.role === "GK" || n.sentOff) return;
    const dx = n.x - centerX;
    const dy = n.y - centerY;
    const dist = Math.hypot(dx, dy);
    if (dist > 20) return;

    const angle = dist > 0.25 ? Math.atan2(dy, dx) : n.side === "user" ? Math.PI : 0;
    const pushDist = n.uid === tackledUid ? 6.6 : Math.max(2.6, (1 - dist / 20) * 5.8);
    const toX = Math.max(8, Math.min(92, n.x + Math.cos(angle) * pushDist));
    const toY = Math.max(10, Math.min(90, n.y + Math.sin(angle) * pushDist));

    n.vx = Math.cos(angle) * 7.5;
    n.vy = Math.sin(angle) * 7.5;
    n.duelCooldown = Math.max(n.duelCooldown || 0, 0.75);
    pitch.pushTweens.push({
      node: n,
      fromX: n.x,
      fromY: n.y,
      toX,
      toY,
      start: now,
      duration: dur
    });
  });
}

function triggerSaveImplosion(pitch, centerX, centerY) {
  if (!pitch) return;
  const dur = state.simSpeed === 4 ? 130 : state.simSpeed === 2 ? 270 : 620;
  pitch.saveRingFx = {
    x: Math.max(4, Math.min(96, centerX)),
    y: Math.max(10, Math.min(90, centerY)),
    start: performance.now(),
    duration: dur
  };
}

function triggerGoalLightningBurst(pitch, goalSide, targetX = null, targetY = 50) {
  if (!pitch) return;
  const dur = state.simSpeed === 4 ? 260 : state.simSpeed === 2 ? 550 : 1200;
  const isRight = goalSide !== "left";
  const burstX = targetX !== null ? targetX : (isRight ? 95.8 : 4.2);
  const burstY = targetY !== null ? targetY : 50;
  pitch.goalBurstFx = {
    side: isRight ? "right" : "left",
    x: burstX,
    y: burstY,
    start: performance.now(),
    duration: dur
  };
}

function processStoppageSubstitutions(st, pitch, reasonLabel = "Parada") {
  if (!st || !pitch || st.finished || pitch.is5v5) return;
  if (typeof flushPendingStorySubs === "function" && Array.isArray(st.pendingSubs) && st.pendingSubs.length > 0) {
    flushPendingStorySubs(st, reasonLabel);
  }
  if (
    Array.isArray(pitch.oppBench) &&
    pitch.oppBench.length > 0 &&
    (pitch.oppSubsUsed || 0) < (pitch.oppMaxSubs || 3) &&
    (st.minute || 0) >= 55 &&
    (st.minute || 0) - (pitch.oppLastSubMin || 0) >= 7
  ) {
    const oppOutfield = (pitch.oppNodes || []).filter((n) => n && n.role !== "GK" && !n.sentOff);
    const tiredThreshold = (st.minute || 0) >= 68 ? 60 : 52;
    const tiredNode = oppOutfield
      .slice()
      .sort((a, b) => (a.stamina ?? 100) - (b.stamina ?? 100))[0];
    if (tiredNode && (tiredNode.stamina ?? 100) < tiredThreshold) {
      let bestIdx = pitch.oppBench.findIndex((bp) => bp && (bp.pos === tiredNode.role || bp.role === tiredNode.role));
      if (bestIdx < 0) {
        bestIdx = pitch.oppBench
          .map((bp, idx) => ({ bp, idx }))
          .filter((x) => x.bp && (x.bp.pos !== "GK" && x.bp.role !== "GK"))
          .sort((a, b) => (b.bp.ovr || 0) - (a.bp.ovr || 0))[0]?.idx ?? -1;
      }
      if (bestIdx >= 0) {
        const subP = pitch.oppBench.splice(bestIdx, 1)[0];
        const oldP = tiredNode.player;
        if (subP && oldP) {
          pitch.oppSubsUsed = (pitch.oppSubsUsed || 0) + 1;
          pitch.oppLastSubMin = st.minute || 0;
          tiredNode.player = subP;
          tiredNode.aiProfile = null;
          tiredNode.effOvr = typeof getEffectiveOvr === "function" ? getEffectiveOvr(subP, tiredNode.role, true) : (subP.ovr || tiredNode.effOvr);
          tiredNode.level = subP._storyLiving ? Math.max(1, Number(subP.level) || 1) : (tiredNode.level || 1);
          tiredNode.indivPower = typeof calcIndividualPlayerPower === "function" ? calcIndividualPlayerPower(subP, tiredNode.role, tiredNode.level) : tiredNode.indivPower;
          tiredNode.attrs = typeof calcPlayerAttributes === "function" ? calcPlayerAttributes(subP, tiredNode.role, tiredNode.level) : tiredNode.attrs;
          tiredNode.spd = tiredNode.attrs?.vel || tiredNode.spd;
          tiredNode.maxSpeed = typeof calcNodeBaseSpeed === "function" ? calcNodeBaseSpeed(tiredNode.tacticalRole, tiredNode.effOvr, subP) : tiredNode.maxSpeed;
          tiredNode.stamina = 96;
          tiredNode.keshinUsed = false;
          tiredNode.keshinState = null;
          tiredNode.keshinTimer = 0;
          tiredNode.yellowCards = 0;
          if (typeof refreshPitchTokenChibiDOM === "function") {
            refreshPitchTokenChibiDOM(tiredNode, pitch, st.oppTeam);
          }
          if (typeof prependNarrationLine === "function") {
            prependNarrationLine(
              st,
              "nar-pass",
              `${st.minute}' 🔄 [Substituição Rival] ${st.oppTeam?.name || "Adversário"}: sai ${oldP.name} e entra ${subP.name}!`,
              { name: subP.name, sprite: typeof getPlayerFormSprite === "function" ? getPlayerFormSprite(subP, tiredNode.role) : subP.sprite, side: "opp" },
              null,
              "FF"
            );
          }
          if (typeof showMatchSubBoard === "function") {
            showMatchSubBoard(pitch, "opp", subP, oldP, st.minute || 0, st.oppTeam?.name || "Rival");
          }
        }
      }
    }
  }
}

function triggerCornerKickRestart(st, pitch, attIsUser, shotGoalY, gkNode, ovrDiff, gkMoveName = null, skipInstant = false, isSpecialShot = false) {
  if (!st || !pitch || pitch.is5v5) return false;
  const attNodes = attIsUser ? (pitch.userNodes || []) : (pitch.oppNodes || []);
  const defNodes = attIsUser ? (pitch.oppNodes || []) : (pitch.userNodes || []);
  const activeAtt = attNodes.filter((n) => n && n.role !== "GK" && !n.sentOff);
  if (activeAtt.length < 2) return false;

  if (attIsUser) pitch.stats.userCorners = (pitch.stats.userCorners || 0) + 1;
  else pitch.stats.oppCorners = (pitch.stats.oppCorners || 0) + 1;

  const cornerSideTop = (shotGoalY ?? 50) < 50;
  const rDeflect = Math.random();
  let deflectProfile = "HIGH_LOOPER";
  let outX;
  let outY;
  let deflectMs;
  let peakZ;
  let bounceAt;
  let bounceHeight;
  let horzEasePow;
  let trailColor;
  let deflectNarrText;
  if (isSpecialShot ? rDeflect < 0.38 : rDeflect < 0.62) {
    deflectProfile = "HIGH_LOOPER";
    outX = attIsUser ? (97.2 + Math.random() * 1.4) : (1.4 + Math.random() * 1.4);
    outY = cornerSideTop ? (22 + Math.random() * 12) : (66 + Math.random() * 12);
    deflectMs = Math.round(1080 + Math.random() * 200);
    peakZ = Number((1.65 + Math.random() * 0.40).toFixed(2));
    bounceAt = 0.76;
    bounceHeight = Number((peakZ * 0.25).toFixed(2));
    horzEasePow = 2.65;
    trailColor = "#cbd5e1";
    deflectNarrText = "espalmou pra cima — a bola subiu, perdeu força e caiu fora pela linha de fundo!";
  } else if (isSpecialShot ? rDeflect < 0.64 : rDeflect < 0.90) {
    deflectProfile = "MEDIUM_ARC_PARRY";
    outX = attIsUser ? 98.2 : 1.8;
    outY = cornerSideTop ? (18 + Math.random() * 10) : (72 + Math.random() * 10);
    deflectMs = Math.round(740 + Math.random() * 140);
    peakZ = Number((1.05 + Math.random() * 0.28).toFixed(2));
    bounceAt = 0.78;
    bounceHeight = Number((peakZ * 0.22).toFixed(2));
    horzEasePow = 2.25;
    trailColor = "#38bdf8";
    deflectNarrText = "espalmou em arco pela linha de fundo!";
  } else {
    deflectProfile = "FIERCE_PARRY";
    outX = attIsUser ? 98.6 : 1.4;
    outY = cornerSideTop ? (14 + Math.random() * 8) : (78 + Math.random() * 8);
    deflectMs = Math.round(470 + Math.random() * 90);
    peakZ = Number((0.62 + Math.random() * 0.24).toFixed(2));
    bounceAt = 0.84;
    bounceHeight = 0.16;
    horzEasePow = 1.8;
    trailColor = isSpecialShot ? "#facc15" : "#38bdf8";
    deflectNarrText = "desviou forte pela linha de fundo!";
  }
  const cornerX = attIsUser ? 95 : 5;
  const cornerY = cornerSideTop ? 8 : 92;

  const taker = activeAtt
    .slice()
    .sort((a, b) => (b.attrs?.tec || b.effOvr || 70) - (a.attrs?.tec || a.effOvr || 70))[0];
  const receiverCandidates = activeAtt.filter((n) => n.uid !== taker.uid);
  const targetBox = receiverCandidates
    .slice()
    .sort((a, b) => (b.attrs?.fis || b.effOvr || 70) - (a.attrs?.fis || a.effOvr || 70))[0] || receiverCandidates[0];
  const defBoxCandidates = defNodes
    .filter((n) => n && n.role !== "GK" && !n.sentOff && n.uid !== taker.uid)
    .slice()
    .sort((a, b) => (attIsUser ? b.x - a.x : a.x - b.x));

  if (gkNode) {
    if (typeof triggerNodeAnim === "function") triggerNodeAnim(gkNode, "dive", 520);
    if (typeof spawnPitchVfx === "function") spawnPitchVfx(pitch, "save", gkNode.x, gkNode.y);
    if (gkMoveName && typeof triggerGkTechniqueFx === "function") {
      triggerGkTechniqueFx(pitch, gkNode, gkMoveName);
    }
  }

  const executeFastCorner = () => {
    processStoppageSubstitutions(st, pitch, "Escanteio");
    pitch.slideTweens = [];
    [...(pitch.userNodes || []), ...(pitch.oppNodes || [])].forEach((n) => {
      if (n) n._slidingActive = false;
    });
    taker.x = cornerX;
    taker.y = cornerY;
    taker.vx = 0;
    taker.vy = 0;
    taker.duelCooldown = 0.8;
    const boxX = attIsUser ? 84.5 : 15.5;
    receiverCandidates.slice(0, 3).forEach((n, idx) => {
      n.x = boxX - (attIsUser ? idx * 3.5 : -idx * 3.5);
      n.y = 40 + idx * 9;
      n.vx = 0;
      n.vy = 0;
    });
    pitch.ballX = cornerX;
    pitch.ballY = cornerY;
    pitch.ballZ = 0;
    pitch.ballSide = attIsUser ? "user" : "opp";
    pitch.ballMode = "CARRIED";
    pitch.carrierUid = taker.uid;
    pitch.challengerUid = null;
    pitch.holdBallPos = null;
    pitch.ballFlight = null;
    pitch.passState = null;
    pitch.looseState = null;
    pitch.lastPasserUid = null;
    pitch.justKickedOff = false;
    if (targetBox) {
      launchContinuousPass(st, pitch, taker, attNodes, defNodes, false, true, false, {
        targetReceiver: targetBox,
        isCross: true
      });
    }
    if (typeof syncLivePitchDOM === "function") syncLivePitchDOM(st);
  };

  if (typeof showPitchBadge === "function") {
    showPitchBadge(pitch, outX, outY, "ESCANTEIO!", "badge-pass", deflectMs + 420, "BALL");
  }
  pitch.ticker = `${st.minute}' 🚩 Escanteio! ${gkNode?.player?.name || "Goleiro"} ${deflectNarrText}`;
  if (typeof prependNarrationLine === "function") {
    prependNarrationLine(
      st,
      "nar-pass",
      `${st.minute}' 🚩 [Escanteio] ${gkNode?.player?.name || "O goleiro"} ${deflectNarrText} ${taker.player.name} vai bater o escanteio!`,
      { name: taker.player.name, sprite: taker.player.sprite, side: taker.side },
      null,
      "BALL"
    );
  }

  if (state.simSpeed !== 1 || skipInstant) {
    executeFastCorner();
    return true;
  }

  // Fase 1: bola voa visivelmente em arco variado até cair e quicar fora pela linha de fundo
  const fromX = gkNode ? gkNode.x : (attIsUser ? 92 : 8);
  const fromY = gkNode ? gkNode.y : (shotGoalY ?? 50);
  const setupMs = 760;
  pitch.ballMode = "HOLD";
  pitch.carrierUid = null;
  pitch.challengerUid = null;
  pitch.passState = null;
  pitch.looseState = null;
  pitch.airAction = null;
  pitch.holdBallPos = { x: outX, y: outY };
  startBallFlight(pitch, fromX, fromY, outX, outY, deflectMs, 0, "CORNER_DEFLECT", trailColor, {
    peakZ,
    bounceAt,
    bounceHeight,
    horzEasePow,
    profile: deflectProfile
  });
  if (state.tournament.timerId) {
    clearInterval(state.tournament.timerId);
    state.tournament.timerId = null;
  }
  if (typeof syncLivePitchDOM === "function") syncLivePitchDOM(st);

  let cornerResolved = false;
  let phase = 1;
  let calloutTimer = null;

  const showCornerCallout = () => {
    if (cornerResolved || st.finished) return;
    const cornerCalloutEl = typeof document !== "undefined" ? document.getElementById("pitch-center-callout") : null;
    if (cornerCalloutEl) {
      cornerCalloutEl.className = "pitch-center-callout callout-corner";
      cornerCalloutEl.innerHTML = `<span class="callout-tag">🚩 ESCANTEIO!</span><strong>${taker.player.name}</strong><span>Cobrança pela linha de fundo</span>`;
      cornerCalloutEl.style.display = "flex";
    }
  };
  calloutTimer = setTimeout(showCornerCallout, Math.min(340, Math.round(deflectMs * 0.35)));

  const clearCornerCallout = () => {
    const cEl = typeof document !== "undefined" ? document.getElementById("pitch-center-callout") : null;
    if (cEl && cEl.classList.contains("callout-corner")) {
      cEl.innerHTML = "";
      cEl.style.display = "none";
      cEl.className = "pitch-center-callout";
    }
  };

  const finishCornerKick = (skipDelay = false) => {
    if (cornerResolved) return;
    cornerResolved = true;
    if (calloutTimer) {
      clearTimeout(calloutTimer);
      calloutTimer = null;
    }
    clearCornerCallout();
    state.tournament.pendingNetFlightFinish = null;
    if (state.tournament.netFlightTimer) {
      clearTimeout(state.tournament.netFlightTimer);
      state.tournament.netFlightTimer = null;
    }
    if (st.finished) return;
    if (skipDelay || phase === 1) {
      executeFastCorner();
    } else {
      pitch.pushTweens = [];
      pitch.slideTweens = [];
      [...(pitch.userNodes || []), ...(pitch.oppNodes || [])].forEach((n) => {
        if (n) n._slidingActive = false;
      });
      const boxX = attIsUser ? 84.5 : 15.5;
      receiverCandidates.slice(0, 3).forEach((n, idx) => {
        n.x = boxX - (attIsUser ? idx * 3.5 : -idx * 3.5);
        n.y = 40 + idx * 9;
        n.vx = 0;
        n.vy = 0;
      });
      defBoxCandidates.slice(0, 3).forEach((n, idx) => {
        n.x = boxX + (attIsUser ? 2.6 : -2.6);
        n.y = 38 + idx * 11;
        n.vx = 0;
        n.vy = 0;
      });
      taker.x = cornerX;
      taker.y = cornerY;
      taker.vx = 0;
      taker.vy = 0;
      pitch.ballX = cornerX;
      pitch.ballY = cornerY;
      pitch.ballZ = 0;
      pitch.ballSide = attIsUser ? "user" : "opp";
      pitch.ballMode = "CARRIED";
      pitch.carrierUid = taker.uid;
      pitch.holdBallPos = null;
      if (typeof triggerNodeAnim === "function") triggerNodeAnim(taker, "kick", 320);
      if (typeof spawnPitchVfx === "function") spawnPitchVfx(pitch, "kick", cornerX, cornerY, { color: "#f8fafc" });
      if (targetBox) {
        launchContinuousPass(st, pitch, taker, attNodes, defNodes, false, true, false, {
          targetReceiver: targetBox,
          isCross: true
        });
      }
      if (typeof syncLivePitchDOM === "function") syncLivePitchDOM(st);
    }
    if (!skipDelay && !handleMinuteEndBoundaries(st, ovrDiff) && st.running && !st.finished) {
      startMatchInterval();
    }
  };

  state.tournament.pendingNetFlightFinish = finishCornerKick;
  state.tournament.netFlightTimer = setTimeout(() => {
    if (cornerResolved || st.finished) {
      if (calloutTimer) {
        clearTimeout(calloutTimer);
        calloutTimer = null;
      }
      clearCornerCallout();
      if (state.tournament.pendingNetFlightFinish === finishCornerKick) {
        state.tournament.pendingNetFlightFinish = null;
      }
      return;
    }
    phase = 2;
    showCornerCallout();
    // Fase 2 (760ms): substituições de parada + corrida suave do cobrador e jogadores até a área (ZERO teleporte)
    processStoppageSubstitutions(st, pitch, "Escanteio");
    const tNow = performance.now();
    pitch.pushTweens = [];
    pitch.pushTweens.push({
      node: taker,
      fromX: taker.x,
      fromY: taker.y,
      toX: cornerX,
      toY: cornerY,
      start: tNow,
      duration: setupMs - 80
    });
    const boxX = attIsUser ? 84.5 : 15.5;
    receiverCandidates.slice(0, 3).forEach((n, idx) => {
      pitch.pushTweens.push({
        node: n,
        fromX: n.x,
        fromY: n.y,
        toX: boxX - (attIsUser ? idx * 3.5 : -idx * 3.5),
        toY: 40 + idx * 9,
        start: tNow,
        duration: setupMs - 80
      });
    });
    defBoxCandidates.slice(0, 3).forEach((n, idx) => {
      pitch.pushTweens.push({
        node: n,
        fromX: n.x,
        fromY: n.y,
        toX: boxX + (attIsUser ? 2.6 : -2.6),
        toY: 38 + idx * 11,
        start: tNow,
        duration: setupMs - 80
      });
    });
    pitch.ballFlight = null;
    pitch.ballX = cornerX;
    pitch.ballY = cornerY;
    pitch.ballZ = 0;
    pitch.holdBallPos = { x: cornerX, y: cornerY };
    if (typeof syncLivePitchDOM === "function") syncLivePitchDOM(st);

    // Fase 3: cobra o escanteio quando o cobrador chega à bandeirinha
    state.tournament.netFlightTimer = setTimeout(() => {
      finishCornerKick(false);
    }, setupMs);
  }, deflectMs);

  return true;
}

function pickDefenseTackleStyle(carrier, marker, dfPick) {
  const moveStr = String(dfPick?.move || "");
  const isSlideMove = /(carrinho|desliz|rasteir|escorreg|slide|ceifa)/i.test(moveStr);
  const attIsUser = carrier?.side === "user";
  const chasingBehind = Boolean(carrier && marker && (attIsUser ? marker.x < carrier.x - 0.8 : marker.x > carrier.x + 0.8));
  const dist = carrier && marker ? visualPitchDist(marker.x, marker.y, carrier.x, carrier.y) : 2.0;
  const fis = marker?.attrs?.fis || 75;
  const vel = marker?.attrs?.vel || 75;

  let slideW = 0.32 + (isSlideMove ? 0.26 : 0) + (chasingBehind || dist >= 2.8 ? 0.12 : 0) + (vel >= 84 ? 0.04 : 0);
  let bodyW = 0.26 + (fis >= 82 ? 0.12 : 0);
  let pokeW = Math.max(0.18, 0.42 - (isSlideMove ? 0.14 : 0));

  const sum = slideW + bodyW + pokeW;
  const r = Math.random() * sum;
  if (r < slideW) return "SLIDE_TACKLE";
  if (r < slideW + bodyW) return "BODY_BLOCK";
  return "STAND_POKE";
}

function maybeTriggerStoryFoulOrPenalty(st, pitch, carrier, marker, attIsUser, wonDribble, ovrDiff, tackleStyle = "STAND_POKE") {
  if (!st || !pitch || pitch.is5v5 || st.finished || st.inMatchPenalty) return false;
  if (typeof isStoryMode !== "function" || !isStoryMode()) return false;
  if ((pitch.foulCooldown || 0) > 0 || (pitch.stats?.fouls || 0) >= 4) return false;
  if (!marker || marker.role === "GK" || marker.sentOff || !carrier || carrier.role === "GK") return false;
  if (tackleStyle === "STAND_POKE") return false;

  const baseChance =
    tackleStyle === "SLIDE_TACKLE"
      ? (wonDribble ? 0.14 : 0.30)
      : tackleStyle === "BODY_BLOCK"
      ? (wonDribble ? 0.02 : 0.05)
      : 0;
  if (baseChance <= 0 || Math.random() >= baseChance) return false;

  pitch.foulCooldown = 14;
  pitch.stats.fouls = (pitch.stats.fouls || 0) + 1;
  if (typeof recordUserPlayerStat === "function") recordUserPlayerStat(pitch, marker, "fouls", 1);

  const inOppBox = ((attIsUser && carrier.x >= 82) || (!attIsUser && carrier.x <= 18)) && Math.abs(carrier.y - 50) <= 23;
  const isPenaltyInBox = Boolean(inOppBox && (pitch.stats.penaltiesAwarded || 0) < 1 && Math.random() < 0.36 && typeof triggerInMatchPenalty === "function");

  const foulX = Math.max(10, Math.min(90, carrier.x));
  const foulY = Math.max(10, Math.min(90, carrier.y));
  const goalX = attIsUser ? 94 : 6;
  const distToGoal = Math.hypot(goalX - foulX, 50 - foulY);
  const attSideList = attIsUser ? (pitch.userNodes || []) : (pitch.oppNodes || []);
  const defSideList = attIsUser ? (pitch.oppNodes || []) : (pitch.userNodes || []);

  const ballOriginX = Number.isFinite(pitch.ballX) ? pitch.ballX : foulX;
  const ballOriginY = Number.isFinite(pitch.ballY) ? pitch.ballY : foulY;
  const tDx = foulX - marker.x;
  const tDy = foulY - marker.y;
  const tLen = Math.hypot(tDx, tDy);
  const dirFallback = attIsUser ? -1 : 1;
  const uxTackle = tLen > 0.25 ? tDx / tLen : dirFallback;
  const uyTackle = tLen > 0.25 ? tDy / tLen : 0;

  let cardTag = "";
  let cardKind = null;
  const applyCardDecision = () => {
    const cardProb = isPenaltyInBox ? 0.45 : (tackleStyle === "SLIDE_TACKLE" ? 0.42 : 0.20);
    if (Math.random() < cardProb) {
      marker.yellowCards = (marker.yellowCards || 0) + 1;
      pitch.stats.yellowCards = (pitch.stats.yellowCards || 0) + 1;
      if (marker.yellowCards >= 2) {
        cardKind = "red";
        marker.sentOff = true;
        marker._slidingActive = false;
        marker.x = 50;
        marker.y = -12;
        pitch.stats.redCards = (pitch.stats.redCards || 0) + 1;
        if (typeof recordUserPlayerStat === "function") recordUserPlayerStat(pitch, marker, "redCards", 1);
        cardTag = " — 🟥 2º Amarelo (EXPULSO!)";
        showNodeBadge(pitch, marker.uid, "🟥 EXPULSO!", "badge-lost", 2200);
      } else {
        cardKind = "yellow";
        if (typeof recordUserPlayerStat === "function") recordUserPlayerStat(pitch, marker, "yellowCards", 1);
        cardTag = " — 🟨 Cartão Amarelo!";
        showNodeBadge(pitch, marker.uid, "🟨 Cartão Amarelo", "badge-lost", 1700);
      }
    } else if (!isPenaltyInBox) {
      showNodeBadge(pitch, carrier.uid, "Falta marcada!", "badge-dribble", 1400);
    }
  };

  let impactPlayed = false;
  const playFoulImpact = () => {
    if (impactPlayed || st.finished) return;
    impactPlayed = true;
    triggerNodeAnim(carrier, "knockdown", 880);
    if (typeof spawnPitchVfx === "function") {
      spawnPitchVfx(pitch, "tackle", foulX, foulY);
      spawnPitchVfx(pitch, "dust", foulX, foulY);
    }
    if (typeof triggerPitchCameraFx === "function") triggerPitchCameraFx(pitch, "shake-light");
    const kbX = Math.max(7, Math.min(93, ballOriginX + uxTackle * 2.0));
    const kbY = Math.max(9, Math.min(91, ballOriginY + uyTackle * 1.6));
    if (typeof startBallFlight === "function" && state.simSpeed === 1) {
      startBallFlight(pitch, ballOriginX, ballOriginY, kbX, kbY, 220, 0, "PASS", null, { peakZ: 0.22, horzEasePow: 2.2 });
    } else {
      pitch.ballX = kbX;
      pitch.ballY = kbY;
    }
  };

  const commitFoulWhistleAndRestart = (skipDelay = false) => {
    if (isPenaltyInBox) {
      pitch.stats.penaltiesAwarded = (pitch.stats.penaltiesAwarded || 0) + 1;
      applyCardDecision();
      if (typeof playSfx === "function") playSfx("foul_whistle", { card: cardKind });
      triggerInMatchPenalty(st, attIsUser ? "user" : "opp", carrier, marker);
      return;
    }

    applyCardDecision();
    const taker = (!carrier.sentOff ? carrier : attSideList.find((n) => n && n.role !== "GK" && !n.sentOff)) || carrier;
    taker.duelCooldown = 1.2;
    if (marker && !marker.sentOff) {
      marker.duelCooldown = 1.8;
      marker.staggerTimer = 1.8;
    }

    // Vetor da bola em direção ao gol adversário para posicionar a barreira
    const gx = goalX - foulX;
    const gy = 50 - foulY;
    const gLen = Math.max(0.01, Math.hypot(gx, gy));
    const ux = gx / gLen;
    const uy = gy / gLen;
    const px = -uy;
    const py = ux;

    const eligibleDefs = defSideList
      .filter((d) => d && d.role !== "GK" && !d.sentOff)
      .sort((a, b) => Math.hypot(a.x - foulX, a.y - foulY) - Math.hypot(b.x - foulX, b.y - foulY));
    const wallCount = distToGoal < 38 ? Math.min(3, eligibleDefs.length) : Math.min(2, eligibleDefs.length);
    const wallNodes = eligibleDefs.slice(0, wallCount);

    const reorganizeMoves = [];
    const fDir = attIsUser ? 1 : -1;
    reorganizeMoves.push({
      node: taker,
      toX: Math.max(8, Math.min(92, foulX - fDir * 0.95)),
      toY: foulY
    });

    // Barreira alinhada a 9.2 unidades da bola entre a falta e o gol
    wallNodes.forEach((wNode, idx) => {
      const spread = (idx - (wallCount - 1) / 2) * 2.4;
      const toX = Math.max(8, Math.min(92, foulX + ux * 9.2 + px * spread));
      const toY = Math.max(10, Math.min(90, foulY + uy * 9.2 + py * spread));
      reorganizeMoves.push({ node: wNode, toX, toY });
    });

    // Restante da defesa recua para proteger a área / intermediária
    eligibleDefs.slice(wallCount).forEach((d, idx) => {
      const defBaseX = attIsUser ? Math.max(foulX + 12, 74) : Math.min(foulX - 12, 26);
      const clampedX = Math.max(12, Math.min(88, defBaseX + (idx % 2 === 0 ? 0 : (attIsUser ? 4 : -4))));
      const laneY = Math.max(16, Math.min(84, 24 + (idx * 14) % 54));
      reorganizeMoves.push({ node: d, toX: clampedX, toY: laneY });
    });

    // Companheiros do ataque avançam para linhas de passe / entrada da área
    const attTeammates = attSideList.filter((a) => a && a.uid !== taker.uid && a.role !== "GK" && !a.sentOff);
    attTeammates.forEach((a, idx) => {
      const advanceX = distToGoal < 42
        ? (attIsUser ? Math.min(84, foulX + 10 + (idx % 3) * 4) : Math.max(16, foulX - 10 - (idx % 3) * 4))
        : (attIsUser ? Math.min(82, a.x + 6) : Math.max(18, a.x - 6));
      const laneY = distToGoal < 42
        ? Math.max(16, Math.min(84, 26 + ((idx * 13) % 50)))
        : Math.max(12, Math.min(88, a.y));
      reorganizeMoves.push({ node: a, toX: Math.max(8, Math.min(92, advanceX)), toY: laneY });
    });

    const fNow = performance.now();
    pitch.ballMode = "HOLD";
    pitch.carrierUid = null;
    pitch.challengerUid = null;
    pitch.ballFlight = null;
    pitch.airAction = null;
    pitch.holdBallPos = { x: foulX, y: foulY };
    pitch.ballX = foulX;
    pitch.ballY = foulY;
    pitch.ballZ = 0;
    pitch.slideTweens = [];
    [...(pitch.userNodes || []), ...(pitch.oppNodes || [])].forEach((n) => {
      if (n) n._slidingActive = false;
    });

    if (state.simSpeed === 1 && !skipDelay) {
      pitch.pushTweens = [];
      reorganizeMoves.forEach(({ node, toX, toY }) => {
        pitch.pushTweens.push({ node, fromX: node.x, fromY: node.y, toX, toY, start: fNow, duration: 860 });
      });
    } else {
      reorganizeMoves.forEach(({ node, toX, toY }) => {
        node.x = toX;
        node.y = toY;
        node.targetX = toX;
        node.targetY = toY;
      });
    }
    processStoppageSubstitutions(st, pitch, "Falta");

    const executeFreeKickRestart = () => {
      if (st.finished) return;
      pitch.pushTweens = [];
      reorganizeMoves.forEach(({ node, toX, toY }) => {
        node.x = toX;
        node.y = toY;
        node.targetX = toX;
        node.targetY = toY;
        node.vx = 0;
        node.vy = 0;
      });
      pitch.ballX = foulX;
      pitch.ballY = foulY;
      pitch.ballZ = 0;
      pitch.ballSide = attIsUser ? "user" : "opp";
      pitch.ballMode = "CARRIED";
      pitch.carrierUid = taker.uid;
      pitch.holdBallPos = null;
      taker.carryTime = 0.25;
      taker.decisionTimer = 0.35;
      if (typeof triggerNodeAnim === "function") triggerNodeAnim(taker, "kick", 320);
      if (typeof playSfx === "function") playSfx("pass_aerial");
      if (typeof launchContinuousPass === "function") {
        launchContinuousPass(st, pitch, taker, attSideList, defSideList, false, true, false, {
          isCross: distToGoal < 42
        });
      }
    };

    if (typeof showPitchBadge === "function") {
      showPitchBadge(
        pitch,
        foulX,
        foulY,
        cardKind === "red" ? "🟥 EXPULSO!" : cardKind === "yellow" ? "🟨 CARTÃO AMARELO!" : "⚠️ FALTA!",
        "badge-lost",
        1300
      );
    }

    const foulActionWord = tackleStyle === "SLIDE_TACKLE" ? "deu carrinho em" : "derrubou";
    if (typeof prependNarrationLine === "function") {
      prependNarrationLine(
        st,
        "nar-save",
        `${st.minute}' ⚠️ [Falta] ${marker.player.name} ${foulActionWord} ${carrier.player.name}${cardTag}! Barreira formada!`,
        { name: carrier.player.name, sprite: carrier.player.sprite, side: carrier.side },
        { name: marker.player.name, sprite: marker.player.sprite, side: marker.side },
        "DF"
      );
    }
    pitch.ticker = `${st.minute}' Falta de ${marker.player.name} sobre ${carrier.player.name}${cardTag} · Barreira formada`;
    syncLivePitchDOM(st);
    if (typeof playSfx === "function") playSfx("foul_whistle", { card: cardKind });
    if (skipDelay || state.simSpeed !== 1) {
      executeFreeKickRestart();
      syncLivePitchDOM(st);
      handleMinuteEndBoundaries(st, ovrDiff);
      return;
    }
    const foulCalloutCls =
      cardKind === "red" ? "callout-card-red" : cardKind === "yellow" ? "callout-card-yellow" : "callout-foul";
    const foulTag =
      cardKind === "red" ? "🟥 EXPULSO!" : cardKind === "yellow" ? "🟨 CARTÃO AMARELO!" : "⚠️ FALTA MARCADA!";
    const foulCalloutHTML = `<span class="callout-tag">${foulTag}</span><strong>${marker.player.name}</strong><span>sobre ${carrier.player.name}${cardKind === "red" ? " · 2º Amarelo" : " · Barreira formada"}</span>`;
    pauseForPitchBeat(st, foulCalloutHTML, foulCalloutCls, 1300, ovrDiff, executeFreeKickRestart);
  };

  if (state.simSpeed !== 1) {
    playFoulImpact();
    commitFoulWhistleAndRestart(true);
    return true;
  }

  // Fase 1 (visível): marcador desliza/chega no corpo antes do apito do árbitro
  if (state.tournament.timerId) {
    clearInterval(state.tournament.timerId);
    state.tournament.timerId = null;
  }
  pitch.ballMode = "HOLD";
  pitch.carrierUid = null;
  pitch.challengerUid = marker.uid;
  pitch.passState = null;
  pitch.looseState = null;
  pitch.airAction = null;
  pitch.holdBallPos = { x: ballOriginX, y: ballOriginY };

  const isSlideFoul = tackleStyle === "SLIDE_TACKLE";
  const phaseMs = isSlideFoul ? 390 : 240;
  const impactDelayMs = isSlideFoul ? 165 : 120;

  if (isSlideFoul) {
    const slideDist = Math.max(3.8, Math.min(5.6, (tLen || 1.8) + 2.4));
    const slideEndX = Math.max(8, Math.min(92, marker.x + uxTackle * slideDist));
    const slideEndY = Math.max(9, Math.min(91, marker.y + uyTackle * slideDist));
    if (typeof startNodeSlideTween === "function") {
      startNodeSlideTween(pitch, marker, slideEndX, slideEndY, 390, false);
    }
    if (typeof playSfx === "function") playSfx("slide_tackle");
  } else {
    if (typeof startNodeInterceptTween === "function") {
      startNodeInterceptTween(pitch, marker, foulX, foulY, 180, false);
    }
    if (typeof triggerNodeAnim === "function") triggerNodeAnim(marker, "body_check", 340);
    if (typeof playSfx === "function") playSfx("steal");
  }
  syncLivePitchDOM(st);

  let foulResolved = false;
  const impactTimer = setTimeout(() => {
    if (!foulResolved && !st.finished) playFoulImpact();
  }, impactDelayMs);

  const finishFoulContact = (skipDelay = false) => {
    if (foulResolved) return;
    foulResolved = true;
    clearTimeout(impactTimer);
    state.tournament.pendingNetFlightFinish = null;
    if (state.tournament.netFlightTimer) {
      clearTimeout(state.tournament.netFlightTimer);
      state.tournament.netFlightTimer = null;
    }
    if (st.finished) return;
    playFoulImpact();
    commitFoulWhistleAndRestart(skipDelay);
  };

  state.tournament.pendingNetFlightFinish = finishFoulContact;
  state.tournament.netFlightTimer = setTimeout(() => {
    finishFoulContact(false);
  }, phaseMs);

  return true;
}

function resolvePhysicalDribbleClash(st, pitch, carrier, marker, attSupport, defSupport, ovrDiff) {
  const attIsUser = carrier.side === "user";
  const ofPick = pickStaminaGatedMove(carrier, "OF");
  const dfPick = pickStaminaGatedMove(marker, "DF");
  const tackleStyle = pickDefenseTackleStyle(carrier, marker, dfPick);
  const carrierSpd = carrier.spd || calcPlayerSpeedStat(carrier.player, carrier.effOvr);
  const markerSpd = marker.spd || calcPlayerSpeedStat(marker.player, marker.effOvr);
  const spdDiff = carrierSpd - markerSpd;
  const spdBonus = Math.max(-4.5, Math.min(4.5, spdDiff * 0.28));
  let dribTacBonus = 0;
  if (attIsUser) {
    const dLvl = getStorySafePrepBonus("dribbleEdgeLvl", 0);
    if (dLvl > 0) {
      dribTacBonus += [0, 0.9, 1.8, 2.7][dLvl] || 2.7;
      const lane = getTactics().lane;
      const inChosenLane =
        (lane === "wings" && (carrier.y < 34 || carrier.y > 66)) ||
        (lane === "center" && carrier.y >= 34 && carrier.y <= 66);
      if (inChosenLane) dribTacBonus += 0.8;
    }
  }
  const attTeamNodes = attIsUser ? (pitch.userNodes || []) : (pitch.oppNodes || []);
  const defTeamNodes = attIsUser ? (pitch.oppNodes || []) : (pitch.userNodes || []);
  const coopOf = ofPick.move ? evaluateCoopMoveSupport(ofPick.move, "OF", carrier, attTeamNodes, pitch, true) : { partners: [], bonusScore: 0, summaryTag: "" };
  const coopDf = dfPick.move ? evaluateCoopMoveSupport(dfPick.move, "DF", marker, defTeamNodes, pitch, true) : { partners: [], bonusScore: 0, summaryTag: "" };

  const betaPlan = typeof getBetaWeeklyPlanPhysicsMods === "function" ? getBetaWeeklyPlanPhysicsMods(pitch) : null;
  let betaOppStarPenalty = 0;
  if (betaPlan?.oppStarPenalty && !attIsUser && Array.isArray(pitch?.oppNodes) && pitch.oppNodes.length > 0) {
    if (!pitch._betaOppStarId) {
      const topOpp = pitch.oppNodes.slice().sort((a, b) => (b.effOvr || b.player?.ovr || 0) - (a.effOvr || a.player?.ovr || 0))[0];
      pitch._betaOppStarId = topOpp?.player?.id || topOpp?.uid || null;
    }
    if (pitch._betaOppStarId && (carrier.player?.id === pitch._betaOppStarId || carrier.uid === pitch._betaOppStarId)) {
      betaOppStarPenalty = betaPlan.oppStarPenalty;
    }
  }
  const betaDribAdd = attIsUser ? (betaPlan?.userDribBonus || 0) : -betaOppStarPenalty;
  const betaDefAdd = !attIsUser ? (betaPlan?.userDefBonus || 0) : 0;

  const userTacDef = !attIsUser && !pitch.is5v5 ? getTactics() : null;
  const userMarkingDefBonus = userTacDef?.marking === "high" ? 1.15 : userTacDef?.marking === "low" ? -0.65 : 0;
  const dribScore = calcNodeDuelScore(carrier, attSupport, marker?.player?.element, "OF") + ofPick.duelBonus + spdBonus + dribTacBonus + coopOf.bonusScore + betaDribAdd;
  const defScore = calcNodeDuelScore(marker, defSupport, carrier?.player?.element, "DF") + dfPick.duelBonus + coopDf.bonusScore + userMarkingDefBonus + betaDefAdd;
  const wonDribble = Math.random() < logisticWinProb(dribScore, defScore, 4.4, 0.38, 0.86);

  const extraMarkCost = userTacDef?.marking === "high" ? (typeof isStoryBrasfootEnergyActive === "function" && isStoryBrasfootEnergyActive() ? 1 : 2) : 0;
  applyCoopStaminaCost(carrier, ofPick.cost, coopOf.partners);
  applyCoopStaminaCost(marker, dfPick.cost + extraMarkCost, coopDf.partners);

  if (maybeTriggerStoryFoulOrPenalty(st, pitch, carrier, marker, attIsUser, wonDribble, ovrDiff, tackleStyle)) {
    return;
  }

  carrier.duelCooldown = 1.45;
  marker.duelCooldown = 1.45;

  if (attIsUser) {
    pitch.stats.userDribblesTry++;
    recordUserPlayerStat(pitch, carrier, "dribblesTry", 1);
  }

  const ofMove = ofPick.move || (ofPick.exhausted ? "Drible sem técnica (sem energia)" : "Avanço Direto");
  const dfMove = dfPick.move || (dfPick.exhausted ? "Corte sem técnica (sem energia)" : "Marcação Cerrada");
  const dir = attIsUser ? 1 : -1;

  if (wonDribble) {
    if (attIsUser) {
      pitch.stats.userDribblesOk++;
      recordUserPlayerStat(pitch, carrier, "dribblesOk", 1);
    }
    if (
      !(
        pitch.lastAssistCandidate &&
        pitch.lastAssistCandidate.side === carrier.side &&
        pitch.lastAssistCandidate.receiverUid === carrier.uid
      )
    ) {
      pitch.lastAssistCandidate = null;
    }
    pitch.lastPasserUid = null;
    pitch.lastAction = "DRIBBLE";
    const startX = carrier.x;
    const startY = carrier.y;
    const dodgeSign = startY >= marker.y ? 1 : -1;
    const defList = attIsUser ? (pitch.oppNodes || []) : (pitch.userNodes || []);
    const oppGk = defList.find((d) => d.role === "GK");
    const gkMargin = 6.8;
    const maxSafeX = attIsUser ? (oppGk ? Math.min(84.5, oppGk.x - gkMargin) : 84.5) : 90;
    const minSafeX = !attIsUser ? (oppGk ? Math.max(15.5, oppGk.x + gkMargin) : 15.5) : 10;
    const dashToX = attIsUser
      ? Math.max(10, Math.min(Math.max(startX - 1.5, maxSafeX), startX + dir * 10.5))
      : Math.min(90, Math.max(Math.min(startX + 1.5, minSafeX), startX + dir * 10.5));
    const dashToY = Math.max(12, Math.min(88, startY + dodgeSign * 5.2));
    const cProf = typeof getNodePersonality === "function" ? getNodePersonality(carrier) : { archetype: "EQUILIBRADO" };
    const moveNameLower = String(ofMove || "").toLowerCase();
    let dashStyle = null;
    if (/(giro|tornado|roleta|espiral|dança|danca|rodopio|vórtice|vortice|spin|heel|calcanhar)/i.test(moveNameLower)) {
      dashStyle = "SPIN";
    } else if (/(ilusão|ilusao|fantasma|sombra|clone|espelho|miragem|afterimage|bunshin|duplo)/i.test(moveNameLower)) {
      dashStyle = "PHANTOM_SPLIT";
    } else if (/(raio|relâmpago|relampago|zig|faísca|faisca|vento|spark|shippuu|trovão|trovao|flash|dash)/i.test(moveNameLower)) {
      dashStyle = "Z_DASH";
    } else {
      const stylePool = cProf.archetype === "ESTRATEGISTA"
        ? ["SPIN", "PHANTOM_SPLIT", "Z_DASH", "BURST"]
        : (cProf.archetype === "VELOZ" || cProf.archetype === "INDIVIDUALISTA")
        ? ["Z_DASH", "PHANTOM_SPLIT", "SPIN", "BURST"]
        : ["Z_DASH", "SPIN", "PHANTOM_SPLIT", "BURST"];
      const filteredPool = stylePool.filter((s) => s !== pitch.lastDribbleStyle);
      const pickList = filteredPool.length > 0 ? filteredPool : stylePool;
      dashStyle = pickList[Math.floor(Math.random() * pickList.length)];
    }
    pitch.lastDribbleStyle = dashStyle;

    let waypoints = null;
    let ctrlX = null;
    let ctrlY = null;
    let decoyToX = null;
    let decoyToY = null;
    let trailColor = "#c084fc";
    let baseDashMs = 380;

    if (dashStyle === "Z_DASH") {
      const spanX = dashToX - startX;
      waypoints = [
        { x: startX, y: startY },
        { x: Math.max(8, Math.min(92, startX + spanX * 0.34)), y: Math.max(10, Math.min(90, startY - dodgeSign * 5.6)) },
        { x: Math.max(8, Math.min(92, startX + spanX * 0.68)), y: Math.max(10, Math.min(90, startY + dodgeSign * 6.5)) },
        { x: dashToX, y: dashToY }
      ];
      trailColor = "#38bdf8";
      baseDashMs = 440;
    } else if (dashStyle === "SPIN") {
      ctrlX = Math.max(8, Math.min(92, (startX + dashToX) * 0.5 - dir * 1.4));
      ctrlY = Math.max(10, Math.min(90, (startY + dashToY) * 0.5 + dodgeSign * 7.8));
      trailColor = "#facc15";
      baseDashMs = 430;
    } else if (dashStyle === "PHANTOM_SPLIT") {
      ctrlX = Math.max(8, Math.min(92, (startX + dashToX) * 0.5 + dir * 1.2));
      ctrlY = Math.max(10, Math.min(90, (startY + dashToY) * 0.5 + dodgeSign * 4.5));
      decoyToX = Math.max(8, Math.min(92, startX + (dashToX - startX) * 0.92));
      decoyToY = Math.max(10, Math.min(90, startY - dodgeSign * 6.4));
      trailColor = "#a855f7";
      baseDashMs = 420;
    }

    const spdAdvTag = spdDiff >= 5 ? ` <span style="color:#7dd3fc; font-size:0.75rem;">(⚡ +${spdDiff} VEL)</span>` : "";
    const ofCoopNames = coopOf.partners.length > 0 ? ` c/ ${coopOf.partners.map((p) => p.name).join(" & ")}` : "";
    const useCoopDribbleChoreo = Boolean(
      ENABLE_COOP_SKILL_CHOREO &&
      ENABLE_COOP_DRIBBLE_CHOREO &&
      ofPick.move &&
      coopOf.partners.length >= 1 &&
      state.simSpeed === 1
    );
    if (useCoopDribbleChoreo && runCoopDribbleChoreo(st, pitch, {
      carrier,
      marker,
      partners: coopOf.partners,
      ofMove,
      dashToX,
      dashToY,
      dir,
      dodgeSign,
      ovrDiff,
      spdAdvTag,
      ofCoopNames
    })) {
      return;
    }

    const dashMs = state.simSpeed === 4 ? 95 : state.simSpeed === 2 ? Math.round(baseDashMs * 0.5) : baseDashMs;

    pitch.dashFx = {
      uid: carrier.uid,
      style: dashStyle,
      fromX: startX,
      fromY: startY,
      toX: dashToX,
      toY: dashToY,
      waypoints,
      ctrlX,
      ctrlY,
      decoyToX,
      decoyToY,
      start: performance.now(),
      duration: dashMs
    };
    if (typeof playSfx === "function") playSfx("dribble");
    pitch.passTrail = {
      isDash: true,
      style: dashStyle,
      fromX: startX,
      fromY: startY,
      toX: dashToX,
      toY: dashToY,
      waypoints,
      ctrlX,
      ctrlY,
      curX: startX,
      curY: startY,
      progress: 0,
      u: 0,
      color: trailColor,
      start: performance.now(),
      flightDuration: dashMs,
      fadeUntil: performance.now() + dashMs + 520
    };
    if (tackleStyle === "SLIDE_TACKLE" && state.simSpeed === 1 && Math.random() < 0.45 && typeof startNodeSlideTween === "function") {
      const mDx = startX - marker.x;
      const mDy = startY - marker.y;
      const mLen = Math.hypot(mDx, mDy) || 1;
      const mUx = mLen > 0.25 ? mDx / mLen : -dir;
      const mUy = mLen > 0.25 ? mDy / mLen : 0;
      const missEndX = Math.max(8, Math.min(92, marker.x + mUx * 4.2));
      const missEndY = Math.max(9, Math.min(91, marker.y + mUy * 3.8));
      startNodeSlideTween(pitch, marker, missEndX, missEndY, 340, false);
      if (typeof playSfx === "function") playSfx("slide_tackle");
    }
    if (state.simSpeed !== 1) {
      carrier.x = dashToX;
      carrier.y = dashToY;
      const dFoot = typeof getNodeFootPos === "function" ? getNodeFootPos(pitch, carrier, { neutral: true }) : { x: dashToX, y: dashToY };
      pitch.ballX = dFoot.x;
      pitch.ballY = dFoot.y;
    }
    carrier.vx = dir * carrier.maxSpeed * 1.15;
    carrier.vy = dodgeSign * 6.5;
    carrier.carryTime = 0.35;
    carrier.decisionTimer = 0.32;
    marker.staggerTimer = 1.15;
    marker.vx *= 0.15;
    marker.vy *= 0.15;
    const ofBadgeText = ofPick.move ? `Avançou • ${ofMove}` : ofPick.exhausted ? "Avançou (Sem técnica)" : "Avançou";
    showNodeBadge(pitch, carrier.uid, ofBadgeText, "badge-dribble", 1500, ofPick.move ? "OF" : null);
    pitch.ticker = `${st.minute}' ${carrier.player.name} avançou com ${ofMove}${ofCoopNames} sobre ${marker.player.name}!`;
    prependNarrationLine(
      st,
      "nar-dribble",
      ofPick.move
        ? `${st.minute}' [Drible] ${carrier.player.name} ativou 【${ofMove}】${ofCoopNames} e avançou por ${marker.player.name}!${spdAdvTag}`
        : `${st.minute}' [Drible] ${carrier.player.name} avançou sem técnica${ofPick.exhausted ? " (energia vermelha)" : ""} por ${marker.player.name}!${spdAdvTag}`,
      { name: carrier.player.name, sprite: carrier.player.sprite, side: carrier.side },
      { name: marker.player.name, sprite: marker.player.sprite, side: marker.side },
      "OF"
    );
    syncLivePitchDOM(st);
    pauseForPitchBeat(st, "", "", 1050, ovrDiff);
  } else {
    const contactX = Number.isFinite(pitch.ballX) ? pitch.ballX : carrier.x;
    const contactY = Number.isFinite(pitch.ballY) ? pitch.ballY : carrier.y;
    const sDx = contactX - marker.x;
    const sDy = contactY - marker.y;
    const sLen = Math.hypot(sDx, sDy);
    const ux = sLen > 0.25 ? sDx / sLen : -dir;
    const uy = sLen > 0.25 ? sDy / sLen : 0;

    pitch.ballSide = attIsUser ? "opp" : "user";
    pitch.ballMode = "CARRIED";
    pitch.carrierUid = marker.uid;
    pitch.challengerUid = null;
    pitch.holdBallPos = null;
    pitch.passState = null;
    pitch.looseState = null;
    pitch.ballX = contactX;
    pitch.ballY = contactY;
    pitch.ballZ = 0;
    pitch.ballVz = 0;
    pitch.lastAssistCandidate = null;
    pitch.lastPasserUid = null;
    pitch.lastAction = "STEAL";
    pitch.teamConsecutivePasses = 0;
    marker.carryTime = 0;
    marker.pendingOneTwoReturn = null;
    marker._proxCheckTimer = 0;
    marker.vx = -dir * marker.maxSpeed * 0.85;
    carrier.staggerTimer = 1.05;
    carrier.vx *= 0.15;
    carrier.vy *= 0.15;

    const spdDefTag = spdDiff <= -5 ? ` <span style="color:#7dd3fc; font-size:0.75rem;">(⚡ +${Math.abs(spdDiff)} VEL marcador)</span>` : "";
    const dfCoopNames = coopDf.partners.length > 0 ? ` c/ ${coopDf.partners.map((p) => p.name).join(" & ")}` : "";
    if (!attIsUser) {
      pitch.stats.userSteals++;
      triggerCatenaccioCounterIfActive(pitch);
      recordUserPlayerStat(pitch, marker, "steals", 1);
    } else {
      pitch.catenaccioCounterTimer = 0;
    }
    const useCoopBlockChoreo = Boolean(
      ENABLE_COOP_SKILL_CHOREO &&
      dfPick.move &&
      coopDf.partners.length >= 1 &&
      state.simSpeed === 1
    );
    if (useCoopBlockChoreo && runCoopBlockChoreo(st, pitch, {
      marker,
      carrier,
      partners: coopDf.partners,
      dfMove,
      contactX,
      contactY,
      dir,
      ovrDiff,
      spdDefTag,
      dfCoopNames,
      afterDone: () => {
        triggerStealShockwave(pitch, contactX, contactY, marker.uid, carrier.uid);
        if (typeof triggerNodeAnim === "function") triggerNodeAnim(carrier, "stagger", 520);
        if (typeof triggerPitchCameraFx === "function") triggerPitchCameraFx(pitch, "shake-light");
        showNodeBadge(pitch, carrier.uid, "Perdeu a bola", "badge-lost", 1500);
        if (typeof playSfx === "function") playSfx("steal");
        pitch.ballMode = "CARRIED";
        pitch.carrierUid = marker.uid;
        const mFoot = typeof getNodeFootPos === "function" ? getNodeFootPos(pitch, marker, { neutral: true }) : { x: contactX, y: contactY };
        pitch.ballX = mFoot.x;
        pitch.ballY = mFoot.y;
      }
    })) {
      return;
    }

    let styleBadgeWord = "Bote Limpo!";
    if (tackleStyle === "SLIDE_TACKLE") {
      styleBadgeWord = "Carrinho Limpo!";
      marker.decisionTimer = 0.42;
      const slideDist = Math.max(3.4, Math.min(5.2, (sLen || 1.5) + 1.9));
      const slideEndX = Math.max(8, Math.min(92, marker.x + ux * slideDist));
      const slideEndY = Math.max(9, Math.min(91, marker.y + uy * slideDist));
      if (typeof startNodeSlideTween === "function") {
        startNodeSlideTween(pitch, marker, slideEndX, slideEndY, 380, state.simSpeed !== 1);
      }
      if (typeof startBallControlRoll === "function") {
        startBallControlRoll(pitch, marker, 320);
      }
      if (typeof playSfx === "function") playSfx("slide_tackle");
      if (typeof spawnPitchVfx === "function") spawnPitchVfx(pitch, "tackle", contactX, contactY);
    } else if (tackleStyle === "BODY_BLOCK") {
      styleBadgeWord = "Corte de Corpo!";
      marker.decisionTimer = 0.32;
      const stepX = Math.max(8, Math.min(92, contactX - ux * 0.6));
      const stepY = Math.max(9, Math.min(91, contactY - uy * 0.4));
      if (typeof startNodeInterceptTween === "function") {
        startNodeInterceptTween(pitch, marker, stepX, stepY, 155, state.simSpeed !== 1);
      }
      if (typeof triggerNodeAnim === "function") triggerNodeAnim(marker, "body_check", 360);
      if (typeof startBallControlRoll === "function") {
        startBallControlRoll(pitch, marker, 195);
      }
      if (typeof playSfx === "function") playSfx("steal");
      if (typeof spawnPitchVfx === "function") spawnPitchVfx(pitch, "dust", contactX, contactY);
    } else {
      styleBadgeWord = "Bote Limpo!";
      marker.decisionTimer = 0.30;
      const stepX = Math.max(8, Math.min(92, contactX - ux * 0.65));
      const stepY = Math.max(9, Math.min(91, contactY - uy * 0.45));
      if (typeof startNodeInterceptTween === "function") {
        startNodeInterceptTween(pitch, marker, stepX, stepY, 145, state.simSpeed !== 1);
      }
      if (typeof triggerNodeAnim === "function") triggerNodeAnim(marker, "steal_stand", 340);
      if (typeof startBallControlRoll === "function") {
        startBallControlRoll(pitch, marker, 185);
      }
      if (typeof playSfx === "function") playSfx("steal");
      if (typeof spawnPitchVfx === "function") spawnPitchVfx(pitch, "steal_poke", contactX, contactY);
    }
    triggerStealShockwave(pitch, contactX, contactY, marker.uid, carrier.uid);
    if (typeof triggerNodeAnim === "function") {
      triggerNodeAnim(carrier, "stagger", 520);
    }
    if (typeof triggerPitchCameraFx === "function") triggerPitchCameraFx(pitch, "shake-light");
    showNodeBadge(pitch, carrier.uid, "Perdeu a bola", "badge-lost", 1500);
    showNodeBadge(pitch, marker.uid, dfPick.move ? `Roubou • ${dfMove}` : styleBadgeWord, "badge-steal", 1500, dfPick.move ? "DF" : null);
    const stealLabel = dfPick.move ? dfMove : styleBadgeWord;
    pitch.ticker = `${st.minute}' ${carrier.player.name} perdeu a bola — ${stealLabel} de ${marker.player.name}${dfCoopNames}!`;
    prependNarrationLine(
      st,
      "nar-steal",
      dfPick.move
        ? `${st.minute}' [Desarme] ${marker.player.name} usou 【${dfMove}】${dfCoopNames} e roubou a bola de ${carrier.player.name}!${spdDefTag}`
        : `${st.minute}' [Desarme] ${marker.player.name} aplicou ${styleBadgeWord.toLowerCase()}${dfPick.exhausted ? " (energia vermelha)" : ""} e tirou a bola de ${carrier.player.name}!${spdDefTag}`,
      { name: marker.player.name, sprite: marker.player.sprite, side: marker.side },
      { name: carrier.player.name, sprite: carrier.player.sprite, side: carrier.side },
      "DF"
    );
    syncLivePitchDOM(st);
    pauseForPitchBeat(st, "", "", 1050, ovrDiff);
  }
}

function getSideCaptainAuraType(pitch, side = "user") {
  if (!pitch || pitch.is5v5) return null;
  if (typeof getSideCaptainBundle === "function") {
    return getSideCaptainBundle(pitch, side === "opp" ? "opp" : "user")?.aura?.type || null;
  }
  if (side === "opp") return null;
  if (typeof getActiveTeamCaptain !== "function" || typeof getCaptainAuraInfo !== "function") return null;
  const capObj = getActiveTeamCaptain();
  if (!capObj) return null;
  const tacRole = capObj.player?.id && capObj.player.id === getTactics().acePlayerId ? "CAMISA_10" : "NONE";
  return getCaptainAuraInfo(capObj.player, capObj.role, tacRole).type;
}

function getUserCaptainAuraType(pitch) {
  return getSideCaptainAuraType(pitch, "user");
}

function isPlayThreateningBoundary(st) {
  const pitch = st?.pitch;
  if (!pitch || st.isGoldenGoal5v5) return false;
  if (pitch.ballMode === "SHOT_FLIGHT" || pitch.ballMode === "GOAL_NET") return true;
  const ballX = pitch.ballX ?? 50;
  if (pitch.ballMode === "PASS_FLIGHT" && pitch.passState) {
    const toX = pitch.passState.toX ?? ballX;
    return pitch.ballSide === "user" ? toX >= 68 : toX <= 32;
  }
  if (pitch.ballMode === "CARRIED") {
    return pitch.ballSide === "user" ? ballX >= 68 : ballX <= 32;
  }
  if (pitch.ballMode === "LOOSE_BALL") {
    return ballX >= 76 || ballX <= 24;
  }
  return false;
}

function triggerCatenaccioCounterIfActive(pitch) {
  if (!pitch || pitch.is5v5) return;
  if ((pitch.hissatsuTacticTimer || 0) > 0 && pitch.activeHissatsuTacticId === "catenaccio") {
    pitch.catenaccioCounterTimer = 7.0;
    showPitchBadge(pitch, 50, 44, "⚡ CONTRA-ATAQUE!", "badge-keshin", 1200);
  }
}

function formatPtShotArticle(label) {
  const low = String(label || "chute").toLowerCase();
  const isFem = /^(bomba|finaliza|cabe[çc]ada|batida|chapa|cavadinha|pancada|fogueteira)/i.test(low);
  return `${isFem ? "uma" : "um"} ${low}`;
}

function resolveGkRushClash(st, pitch, carrier, oppGk, attSupport, defSupport, ovrDiff) {
  const gkPick = pickStaminaGatedMove(oppGk, "GK");
  const gkDist = visualPitchDist(oppGk.x, oppGk.y, carrier.x, carrier.y);
  const handGrabSure = gkDist <= 4.1;

  const isStoryRush = typeof isStoryBrasfootEnergyActive === "function" && isStoryBrasfootEnergyActive();
  let gkWon = handGrabSure;
  let ofPick = null;
  if (!handGrabSure) {
    ofPick = pickStaminaGatedMove(carrier, "OF");
    const gkRefLvl = oppGk.side === "user" && !pitch?.is5v5 ? getStorySafePrepBonus("gkReflexLvl", 0) : 0;
    const gkRefBonus = [0, 0.6, 1.2, 1.8][gkRefLvl] || 0;
    const gkScore = calcNodeDuelScore(oppGk, defSupport, carrier?.player?.element, "GK") + gkPick.duelBonus + 2.4 + gkRefBonus;
    const attScore = calcNodeDuelScore(carrier, attSupport, oppGk?.player?.element, "OF") + ofPick.duelBonus;
    gkWon = Math.random() < logisticWinProb(gkScore, attScore, 1.4, 0.52, 0.94);
    spendStamina(carrier, isStoryRush ? Math.max(0.8, ofPick.cost * 0.35) : Math.max(1.5, ofPick.cost * 0.4));
  }

  spendStamina(oppGk, isStoryRush ? Math.max(0.8, gkPick.cost * 0.30) : Math.max(1.5, gkPick.cost * 0.35));
  oppGk.duelCooldown = 1.35;
  carrier.duelCooldown = 1.1;
  oppGk.isGkRushing = false;

  if (!gkWon) {
    const dodgeSign = carrier.y >= oppGk.y ? 1 : -1;
    const dir = carrier.side === "user" ? 1 : -1;
    const safeMinX = carrier.side === "user" ? 10 : Math.max(14.5, oppGk.x + 5.0);
    const safeMaxX = carrier.side === "user" ? Math.min(85.5, oppGk.x - 5.0) : 90;
    carrier.x = Math.max(safeMinX, Math.min(safeMaxX, carrier.x + dir * 1.0));
    carrier.y = Math.max(14, Math.min(86, carrier.y + dodgeSign * 4.6));
    carrier.decisionTimer = 0.04;
    oppGk.staggerTimer = 0.72;
    showNodeBadge(pitch, carrier.uid, ofPick?.move || "Passou pelo Goleiro!", "badge-dribble", ofPick?.move ? 1550 : 1300, "OF");
    pitch.ticker = `${st.minute}' ${carrier.player.name} tirou do alcance de ${oppGk.player.name} na área!`;
    syncLivePitchDOM(st);
    pauseForPitchBeat(st, "", "", 650, ovrDiff);
    return;
  }

  carrier.staggerTimer = 0.72;
  pitch.ballSide = oppGk.side;
  pitch.ballMode = "CARRIED";
  pitch.carrierUid = oppGk.uid;
  pitch.challengerUid = null;
  pitch.holdBallPos = null;
  pitch.passState = null;
  pitch.looseState = null;
  pitch.ballZ = 0;
  pitch.ballVz = 0;
  pitch.lastAssistCandidate = null;
  pitch.lastPasserUid = null;
  pitch.lastAction = "SAVE";
  pitch.teamConsecutivePasses = 0;
  oppGk.carryTime = 0.08;
  oppGk.decisionTimer = 0.55;

  if (typeof startBallControlRoll === "function") {
    startBallControlRoll(pitch, oppGk, 155);
  } else {
    const gkFoot = typeof getNodeFootPos === "function" ? getNodeFootPos(pitch, oppGk, { neutral: true }) : { x: oppGk.x, y: oppGk.y };
    pitch.ballX = gkFoot.x;
    pitch.ballY = gkFoot.y;
  }

  triggerStealShockwave(pitch, oppGk.x, oppGk.y, oppGk.uid, carrier.uid);
  if (typeof triggerNodeAnim === "function") triggerNodeAnim(oppGk, "dive", 480);
  if (typeof spawnPitchVfx === "function") spawnPitchVfx(pitch, "save", oppGk.x, oppGk.y);
  if (typeof triggerPitchCameraFx === "function") triggerPitchCameraFx(pitch, "shake-light");
  showNodeBadge(pitch, oppGk.uid, handGrabSure ? "Pegou com as mãos!" : "Saída Corajosa!", "badge-save", 1600, "GK");
  showNodeBadge(pitch, carrier.uid, "Abafado!", "badge-lost", 1500);
  if (oppGk.side === "user") {
    pitch.stats.userSaves++;
    triggerCatenaccioCounterIfActive(pitch);
    recordUserPlayerStat(pitch, oppGk, "saves", 1);
  } else {
    pitch.stats.oppSaves = (pitch.stats.oppSaves || 0) + 1;
    pitch.catenaccioCounterTimer = 0;
  }
  pitch.ticker = `${st.minute}' ${oppGk.player.name} saiu na área e agarrou a bola com as mãos dos pés de ${carrier.player.name}!`;
  prependNarrationLine(
    st,
    "nar-save",
    `${st.minute}' [Saída do Goleiro] ${oppGk.player.name} fechou o espaço na área e agarrou a bola com as mãos antes de ${carrier.player.name} finalizar!`,
    { name: oppGk.player.name, sprite: oppGk.player.sprite, side: oppGk.side },
    { name: carrier.player.name, sprite: carrier.player.sprite, side: carrier.side },
    "GK"
  );
  syncLivePitchDOM(st);
  pauseForPitchBeat(st, "", "", 850, ovrDiff);
}

function isNodeOffside(receiver, passer, attIsUser, defNodes) {
  const oppOutfieldDefs = (defNodes || []).filter((d) => d.role !== "GK");
  const oppDefLineX = oppOutfieldDefs.length > 0
    ? (attIsUser ? Math.max(...oppOutfieldDefs.map((d) => d.x)) : Math.min(...oppOutfieldDefs.map((d) => d.x)))
    : (attIsUser ? 84 : 16);
  const isOnside = attIsUser
    ? (receiver.x <= 50 || receiver.x <= passer.x + 0.8 || receiver.x <= oppDefLineX + 0.8)
    : (receiver.x >= 50 || receiver.x >= passer.x - 0.8 || receiver.x >= oppDefLineX - 0.8);
  return !isOnside && (attIsUser ? receiver.x > 50 : receiver.x < 50);
}

function launchContinuousPass(st, pitch, carrier, attNodes, defNodes, strictForward, safeRestart, isOneTwoPass = false, passOptions = {}) {
  const attIsUser = carrier.side === "user";
  const isGkOutlet = carrier.role === "GK";
  const isKickoffPass = Boolean(passOptions.isKickoffPass);
  const isCutback = Boolean(passOptions.isCutback);
  const isSafeProtectedPass = Boolean(safeRestart || isGkOutlet || isKickoffPass);
  const profPasser = typeof getNodePersonality === "function"
    ? getNodePersonality(carrier)
    : { archetype: "EQUILIBRADO", passPrecision: 0.55, composure: 0.55 };

  let plan = passOptions.passPlan || null;
  if (!plan) {
    const planOpts = {
      ...passOptions,
      strictForward,
      safeRestart,
      isGkOutlet,
      isOneTwoPass,
      isKickoffPass,
      isCutback,
      allowSafeFallback: true
    };
    if (passOptions.targetReceiver && typeof evaluatePassPlan === "function") {
      plan = evaluatePassPlan(carrier, passOptions.targetReceiver, defNodes, pitch, planOpts);
    } else if (typeof findBestPassPlan === "function") {
      plan = findBestPassPlan(carrier, attNodes, defNodes, pitch, planOpts);
    }
  }
  if (!plan && !passOptions.targetReceiver && !isSafeProtectedPass && !passOptions.forceClearance) return false;
  const receiver = plan?.receiver || passOptions.targetReceiver || pickPassReceiver(attNodes, defNodes, carrier, strictForward, pitch);
  if (!receiver) return false;

  const fwdDir = attIsUser ? 1 : -1;
  const oppGk = (defNodes || []).find((d) => d.role === "GK" && !d.sentOff);
  const effRole = getEffectiveCarrierRole(carrier);
  let fromX = pitch.ballX;
  let fromY = pitch.ballY;
  if (!Number.isFinite(fromX) || !Number.isFinite(fromY) || Math.hypot(fromX - carrier.x, fromY - carrier.y) > 3.5) {
    const footPos = typeof getNodeFootPos === "function" ? getNodeFootPos(pitch, carrier, { neutral: true }) : null;
    fromX = footPos ? footPos.x : carrier.x;
    fromY = footPos ? footPos.y : carrier.y;
    pitch.ballX = fromX;
    pitch.ballY = fromY;
  }

  const wasOffsideAtPassTime = plan
    ? Boolean(plan.wasOffsideAtPassTime)
    : (!pitch.is5v5 && !isKickoffPass && isNodeOffside(receiver, carrier, attIsUser, defNodes));

  let leadX = plan && Number.isFinite(plan.leadX) ? plan.leadX : (Number.isFinite(receiver.x) ? receiver.x : 50);
  let leadY = plan && Number.isFinite(plan.leadY) ? plan.leadY : (Number.isFinite(receiver.y) ? receiver.y : 50);
  let ctrlX = plan && Number.isFinite(plan.ctrlX) ? plan.ctrlX : (fromX + leadX) * 0.5;
  let ctrlY = plan && Number.isFinite(plan.ctrlY) ? plan.ctrlY : (fromY + leadY) * 0.5;
  let isCurvedPass = Boolean(plan?.isCurvedPass);
  let curveSpinSign = Number(plan?.curveSpinSign) || 0;
  let isThroughBall = Boolean(
    !isOneTwoPass && !isKickoffPass && !isCutback && !passOptions.isCross && !wasOffsideAtPassTime &&
      (plan ? plan.isThroughBall : passOptions.forceSpacePass)
  );
  let passType = plan?.passType || (passOptions.forceClearance ? "GK_CLEAR" : passOptions.isCross ? "CROSS" : "GROUND");
  let peakZ = Number.isFinite(plan?.peakZ) ? plan.peakZ : (passOptions.forceClearance ? 1.25 : passOptions.isCross ? 0.92 : 0);
  let isWingSwitch = Boolean(
    plan ? plan.isWingSwitch : (!isGkOutlet && !isOneTwoPass && !passOptions.isReturnOneTwo && !passOptions.isCross && !isCutback && !safeRestart && Math.abs(leadY - fromY) >= 28 && Math.hypot(leadX - fromX, leadY - fromY) >= 24)
  );

  // Pressão imediata no passador e variância natural de execução baseada em status/personalidade
  let carrierPressDist = 99;
  for (let i = 0; i < (defNodes || []).length; i++) {
    const d = defNodes[i];
    if (!d || d.role === "GK" || d.sentOff || (d.staggerTimer || 0) > 0) continue;
    const dd = visualPitchDist(d.x, d.y, carrier.x, carrier.y);
    if (dd < carrierPressDist) carrierPressDist = dd;
  }
  const underPressure = carrierPressDist < 4.8;
  const rawPassDist = Math.hypot(leadX - fromX, leadY - fromY) || 0.1;

  if (!isKickoffPass) {
    const pPrec = Number.isFinite(profPasser.passPrecision) ? profPasser.passPrecision : 0.55;
    const pComp = Number.isFinite(profPasser.composure) ? profPasser.composure : 0.55;
    let errorRadius =
      (1 - pPrec) * 1.35 +
      (underPressure ? (1 - pComp) * 1.15 : 0) +
      ((carrier.stamina ?? 100) < 40 ? 0.55 : 0) +
      (rawPassDist > 30 ? 0.35 : 0);
    if (rawPassDist < 14) errorRadius *= Math.max(0.42, rawPassDist / 14);
    errorRadius = Math.max(0.15, Math.min(2.15, errorRadius));
    if (isSafeProtectedPass || isOneTwoPass) errorRadius *= 0.35;

    const jitX = (Math.random() - Math.random()) * errorRadius;
    const jitY = (Math.random() - Math.random()) * errorRadius;
    const origLeadX = leadX;
    const origLeadY = leadY;
    const minPassX = receiver.role === "GK" ? 5 : (attIsUser ? 8 : (oppGk ? Math.max(15, oppGk.x + 6.0) : 15));
    const maxPassX = receiver.role === "GK" ? 95 : (attIsUser ? (oppGk ? Math.min(85, oppGk.x - 6.0) : 85) : 92);
    leadX = Math.max(minPassX, Math.min(maxPassX, leadX + jitX));
    leadY = Math.max(10, Math.min(90, leadY + jitY));
    ctrlX = Math.max(5, Math.min(95, ctrlX + (leadX - origLeadX) * 0.5));
    ctrlY = Math.max(7, Math.min(93, ctrlY + (leadY - origLeadY) * 0.5));
  }

  const dx = leadX - fromX;
  const dy = leadY - fromY;
  const dist = Math.hypot(dx, dy) || 0.1;
  const betaAerial = true;

  const forwardGainPass = attIsUser ? dx : -dx;
  const isOneTouch = Boolean(
    !isGkOutlet &&
    !isOneTwoPass &&
    !passOptions.isReturnOneTwo &&
    !passOptions.isCross &&
    !isCutback &&
    !safeRestart &&
    !isWingSwitch &&
    (pitch.teamConsecutivePasses || 0) >= 2 &&
    (carrier.carryTime || 0) <= 0.46 &&
    forwardGainPass >= 4
  );

  const tecSpdBonus = Math.max(0, Math.min(3.5, ((carrier.attrs?.tec || 75) - 70) * 0.11));
  const tiredPressPen = ((carrier.stamina ?? 100) < 40 || underPressure) ? Math.min(2.5, ((carrier.stamina ?? 100) < 40 ? 1.4 : 0) + (underPressure ? 1.1 : 0)) : 0;
  const isFastOneTwo = Boolean(isOneTwoPass || passOptions.isReturnOneTwo);
  const crossWhipBonus = (betaAerial && passOptions.isCross && peakZ < 0.9 ? 2 : 0) + (isOneTouch ? 4 : 0) + (isFastOneTwo ? 5 : 0);
  const passSpeed = Math.max(
    24,
    (plan?.passSpeed || (isCutback ? 40 : (peakZ >= 0.9 ? 37 : peakZ > 0 ? 38 : dist > 30 ? 35 : isThroughBall ? 34 : 32))) +
      crossWhipBonus +
      tecSpdBonus * 0.5 -
      tiredPressPen * 0.5
  );
  const duration = isKickoffPass
    ? Math.max(0.28, Math.min(0.45, dist / 26))
    : isFastOneTwo && !passOptions.isAerialLayoff
    ? Math.max(0.24, Math.min(0.54, dist / passSpeed))
    : isCutback
    ? Math.max(0.25, Math.min(0.62, dist / passSpeed))
    : peakZ >= 0.9
    ? Math.max(0.46, Math.min(0.94, dist / passSpeed))
    : peakZ > 0
    ? Math.max(0.44, Math.min(0.84, dist / passSpeed))
    : Math.max(0.32, Math.min(1.18, dist / passSpeed));
  const fromZ = Math.max(0, Number(passOptions.fromZ) || 0);
  pitch.ballZ = fromZ;
  pitch.ballVz = 0;

  // Recebedor reage imediatamente ao passe: avança em ritmo compatível (sem esperar parado em passe alto!)
  const chaseDist = Math.hypot(leadX - receiver.x, leadY - receiver.y);
  receiver.targetX = leadX;
  receiver.targetY = leadY;
  if (betaAerial && peakZ >= 0.45 && !passOptions.isAerialLayoff) {
    const pacedSpd = chaseDist / Math.max(0.28, duration * (receiver.maxSpeed || 14));
    receiver.targetSprint = Math.max(0.62, Math.min(1.18, pacedSpd));
  } else if (isThroughBall || isOneTwoPass || isWingSwitch || isCutback || passOptions.isAerialLayoff || chaseDist >= 4.0) {
    receiver.targetSprint = chaseDist >= 6.0 ? 1.62 : 1.46;
    receiver.receiveDashUntil = Math.max(receiver.receiveDashUntil || 0, (pitch.simTime || 0) + Math.min(1.05, Math.max(0.38, duration * 0.9)));
    const rxDx = leadX - receiver.x;
    const rxDy = leadY - receiver.y;
    const rxD = Math.hypot(rxDx, rxDy) || 1;
    const kickSpeed = receiver.maxSpeed * receiver.targetSprint * 0.88;
    receiver.vx = (rxDx / rxD) * kickSpeed;
    receiver.vy = (rxDy / rxD) * kickSpeed;
  } else {
    receiver.targetSprint = 1.28;
  }

  // Passe normal consome 0.6 (História) / 2.2 (Draft); reposição 0.3/1.2; bola enfiada 1.2/3.5; tabela 2.2/6.5
  const isStoryPass = typeof isStoryBrasfootEnergyActive === "function" && isStoryBrasfootEnergyActive();
  const passStaminaCost = isStoryPass
    ? (isOneTwoPass ? 2.2 : isThroughBall ? 1.2 : isGkOutlet ? 0.3 : safeRestart ? 0.4 : 0.6)
    : (isOneTwoPass ? 6.5 : isThroughBall ? 3.5 : isGkOutlet ? 1.2 : safeRestart ? 1.5 : 2.2);
  spendStamina(carrier, passStaminaCost);
  if (attIsUser) {
    if (isGkOutlet) {
      pitch.stats.userGkReleases = (pitch.stats.userGkReleases || 0) + 1;
      recordUserPlayerStat(pitch, carrier, "gkReleases", 1);
    } else {
      pitch.stats.userPassesTry++;
      recordUserPlayerStat(pitch, carrier, "passesTry", 1);
    }
  }

  // Se for jogada combinada / tabela (1-2), o passador persiste no DASH nas costas do marcador entre os ticks!
  if (isOneTwoPass) {
    pitch.stats.oneTwoCount = (pitch.stats.oneTwoCount || 0) + 1;
    const cutSign = carrier.y < 50 ? 6 : -6;
    carrier.oneTwoRunUntil = (pitch.simTime || 0) + 1.85;
    carrier.oneTwoTargetX = Math.max(10, Math.min(90, carrier.x + fwdDir * 17));
    carrier.oneTwoTargetY = Math.max(13, Math.min(87, carrier.y + cutSign));
    carrier.targetX = carrier.oneTwoTargetX;
    carrier.targetY = carrier.oneTwoTargetY;
    carrier.vx += fwdDir * 30;
    carrier.targetSprint = 1.54;
    carrier.receiveDashUntil = Math.max(carrier.receiveDashUntil || 0, (pitch.simTime || 0) + 0.72);
    showNodeBadge(pitch, carrier.uid, "⚡ Tabela (Dash)!", "badge-dribble", 1500);
    prependNarrationLine(
      st,
      "nar-pass",
      `${st.minute}' [Tabela Rápida] ${carrier.player.name} tabelou de primeira com ${receiver.player.name} e arrancou em velocidade nas costas da marcação!`,
      { name: carrier.player.name, sprite: carrier.player.sprite, side: carrier.side },
      { name: receiver.player.name, sprite: receiver.player.sprite, side: receiver.side },
      "BALL"
    );
  } else if (passOptions.isAerialLayoff) {
    pitch.stats.aerialLayoffs = (pitch.stats.aerialLayoffs || 0) + 1;
    const hasAirPose = carrier && (carrier._animState === "bicycle" || carrier._animState === "header" || carrier._animState === "air_trap");
    if (!hasAirPose && typeof triggerNodeAnim === "function") triggerNodeAnim(carrier, "kick", 280);
    if (typeof spawnPitchVfx === "function") spawnPitchVfx(pitch, "dust", carrier.x, carrier.y);
    showNodeBadge(pitch, carrier.uid, passOptions.isReturnOneTwo ? "⚡ Tabela no Ar!" : "⚡ Toque no Ar!", "badge-dribble", 1300);
    prependNarrationLine(
      st,
      "nar-pass",
      `${st.minute}' [Jogada Aérea] ${carrier.player.name} saltou alto no ar e devolveu de primeira no chão para ${receiver.player.name}!`,
      { name: carrier.player.name, sprite: carrier.player.sprite, side: carrier.side },
      { name: receiver.player.name, sprite: receiver.player.sprite, side: receiver.side },
      "BALL"
    );
  } else if (isCutback) {
    showNodeBadge(pitch, receiver.uid, "Passe p/ Chutar!", "badge-pass", 1200);
    prependNarrationLine(
      st,
      "nar-pass",
      `${st.minute}' [Passe na Área] ${carrier.player.name} rolou rasteiro na entrada da área para ${receiver.player.name} finalizar!`,
      { name: carrier.player.name, sprite: carrier.player.sprite, side: carrier.side },
      { name: receiver.player.name, sprite: receiver.player.sprite, side: receiver.side },
      "BALL"
    );
  } else if (isWingSwitch) {
    showNodeBadge(pitch, carrier.uid, "💨 Virada de Jogo!", "badge-dribble", 1300);
    prependNarrationLine(
      st,
      "nar-pass",
      `${st.minute}' [Virada de Jogo] ${carrier.player.name} inverteu o jogo buscando ${receiver.player.name} livre no outro lado!`,
      { name: carrier.player.name, sprite: carrier.player.sprite, side: carrier.side },
      { name: receiver.player.name, sprite: receiver.player.sprite, side: receiver.side },
      "BALL"
    );
  } else if (isOneTouch) {
    showNodeBadge(pitch, carrier.uid, "✨ De Primeira!", "badge-pass", 1050);
  } else if (isThroughBall && !passOptions.isReturnOneTwo) {
    showNodeBadge(pitch, receiver.uid, "⚡ Dash no Espaço!", "badge-dribble", 1400);
    prependNarrationLine(
      st,
      "nar-pass",
      `${st.minute}' [Passe em Profundidade] ${carrier.player.name} enfiou a bola no espaço vazio! ${receiver.player.name} disparou em posição legal para buscar!`,
      { name: carrier.player.name, sprite: carrier.player.sprite, side: carrier.side },
      { name: receiver.player.name, sprite: receiver.player.sprite, side: receiver.side },
      "BALL"
    );
  } else if (passOptions.isCross) {
    showNodeBadge(pitch, receiver.uid, "Cruzamento na Área!", "badge-pass", 1300);
    prependNarrationLine(
      st,
      "nar-pass",
      `${st.minute}' [Cruzamento] ${carrier.player.name} ergueu da ponta na medida para ${receiver.player.name} na área!`,
      { name: carrier.player.name, sprite: carrier.player.sprite, side: carrier.side },
      { name: receiver.player.name, sprite: receiver.player.sprite, side: receiver.side },
      "BALL"
    );
  } else if (passOptions.isReturnOneTwo) {
    pitch.stats.oneTwoReturns = (pitch.stats.oneTwoReturns || 0) + 1;
    showNodeBadge(pitch, receiver.uid, "⚡ Dash p/ Receber!", "badge-dribble", 1400);
    prependNarrationLine(
      st,
      "nar-pass",
      `${st.minute}' [Tabela no Espaço] ${carrier.player.name} colocou a bola mais à frente no espaço vazio e ${receiver.player.name} correu para pegar!`,
      { name: carrier.player.name, sprite: carrier.player.sprite, side: carrier.side },
      { name: receiver.player.name, sprite: receiver.player.sprite, side: receiver.side },
      "BALL"
    );
  } else if (chaseDist >= 7.5 && !isGkOutlet) {
    showNodeBadge(pitch, receiver.uid, "⚡ Avançou!", "badge-pass", 900);
  }

  const hasAnimeSpin = false;
  const passSpinVel = 0;
  const endpointMargin = plan ? Number(plan.endpointMargin) || 0 : 0.1;
  const releaseToLooseAt =
    betaAerial && isThroughBall && !isOneTwoPass && !passOptions.isReturnOneTwo && !passOptions.isCross && !isCutback && !passOptions.isAerialLayoff && dist >= 16 && endpointMargin >= 0.05
      ? Math.min(0.92, Math.max(0.84, 0.85 + ((carrier.attrs?.tec || 75) - 70) * 0.0025))
      : null;
  pitch.ballSpinVel = 0;

  const passerInOwnHalf = attIsUser ? fromX < 50 : fromX > 50;
  const receiverInOwnHalf = attIsUser ? leadX < 50 : leadX > 50;
  if (!isKickoffPass && passerInOwnHalf && receiverInOwnHalf && forwardGainPass < 10) {
    pitch.ownHalfPassStreak = (pitch.ownHalfPassStreak || 0) + 1;
  } else if (forwardGainPass >= 10 || !receiverInOwnHalf) {
    pitch.ownHalfPassStreak = 0;
  }

  pitch.ballMode = "PASS_FLIGHT";
  pitch.carrierUid = null;
  pitch.challengerUid = null;
  pitch.holdBallPos = null;
  pitch.looseState = null;
  pitch.lastAction = passOptions.isAerialLayoff ? "AERIAL_LAYOFF" : passOptions.isCross ? "CROSS" : isCutback ? "CUTBACK" : (isOneTwoPass || passOptions.isReturnOneTwo) ? "ONE_TWO" : isWingSwitch ? "WING_SWITCH" : isThroughBall ? "THROUGH_BALL" : "PASS";
  pitch.teamConsecutivePasses = (pitch.teamConsecutivePasses || 0) + 1;

  pitch.passState = {
    passerUid: carrier.uid,
    passerNode: carrier,
    receiverUid: receiver.uid,
    effRole,
    isGkOutlet,
    isSafeProtectedPass,
    isOneTwoPass,
    isReturnOneTwo: Boolean(passOptions.isReturnOneTwo),
    isAerialLayoff: Boolean(passOptions.isAerialLayoff),
    isWingSwitch,
    isOneTouch,
    isThroughBall,
    isCross: Boolean(passOptions.isCross),
    isCutback,
    isCurvedPass,
    curveSpinSign,
    underPressure,
    passPrecision: Number.isFinite(profPasser.passPrecision) ? profPasser.passPrecision : 0.55,
    planSafety: plan ? Number(plan.safetyScore) : 0.65,
    passType,
    fromZ,
    peakZ,
    hasAnimeSpin,
    spinVel: passSpinVel,
    releaseToLooseAt,
    wasOffsideAtPassTime,
    fromX,
    fromY,
    ctrlX,
    ctrlY,
    toX: leadX,
    toY: leadY,
    elapsed: 0,
    duration,
    progress: 0
  };

  const trailColor = passOptions.isCross
    ? "#fb923c"
    : isCutback
    ? "#22d3ee"
    : (isOneTwoPass || passOptions.isReturnOneTwo)
    ? "#facc15"
    : isWingSwitch
    ? "#38bdf8"
    : isOneTouch
    ? "#a7f3d0"
    : isThroughBall
    ? (attIsUser ? "#38bdf8" : "#f472b6")
    : peakZ > 0
    ? (attIsUser ? "#60a5fa" : "#fb7185")
    : (attIsUser ? "#4ade80" : "#f87171");

  pitch.passTrail = {
    fromX,
    fromY,
    ctrlX: isCurvedPass ? ctrlX : null,
    ctrlY: isCurvedPass ? ctrlY : null,
    toX: leadX,
    toY: leadY,
    curX: fromX,
    curY: fromY,
    peakZ,
    progress: 0,
    frozenPathD: null,
    u: 0,
    isAerial: peakZ > 0,
    isWingSwitch,
    isOneTouch,
    hasAnimeSpin,
    color: trailColor,
    start: performance.now(),
    flightDuration: Math.round(duration * 1000),
    fadeUntil: performance.now() + 750
  };

  const badgeTxt = isKickoffPass
    ? "SAÍDA DE BOLA"
    : isGkOutlet
    ? (passType === "GK_CLEAR" ? "TIRO LONGO" : "REPOSIÇÃO")
    : passOptions.isCross
    ? "CRUZAMENTO"
    : isCutback
    ? "ROLOU NA ÁREA!"
    : (isOneTwoPass || passOptions.isReturnOneTwo)
    ? "TABELA"
    : isWingSwitch
    ? "VIRADA DE JOGO"
    : isOneTouch
    ? "DE PRIMEIRA"
    : isThroughBall
    ? (peakZ > 0 ? "ENFIADA ALTA" : "NO ESPAÇO")
    : passType === "LOB"
    ? "LANÇAMENTO"
    : passType === "CHIP"
    ? "POR CIMA"
    : "PASSE";

  const keepAirPose = Boolean(
    passOptions.isAerialLayoff &&
    carrier &&
    (carrier._animState === "bicycle" || carrier._animState === "header" || carrier._animState === "air_trap")
  );
  if (carrier && !keepAirPose && typeof triggerNodeAnim === "function") triggerNodeAnim(carrier, "kick", 300);
  if (carrier && typeof spawnPitchVfx === "function") spawnPitchVfx(pitch, "kick", carrier.x, carrier.y, { color: "#f8fafc" });
  showPitchBadge(pitch, leadX, leadY, badgeTxt, "badge-pass", 750, isGkOutlet ? "GK" : "BALL");
  pitch.ticker = isKickoffPass
    ? `${st.minute}' Saída de Bola: ${carrier.player.name} ➔ ${receiver.player.name}`
    : isGkOutlet
    ? `${st.minute}' Reposição: ${carrier.player.name} ➔ ${receiver.player.name}`
    : passOptions.isCross
    ? `${st.minute}' Cruzamento na área: ${carrier.player.name} ➔ ${receiver.player.name}!`
    : isCutback
    ? `${st.minute}' Passe rasteiro: ${carrier.player.name} ➔ ${receiver.player.name} na área!`
    : (isOneTwoPass || passOptions.isReturnOneTwo)
    ? `${st.minute}' Tabela no Espaço: ${carrier.player.name} ➔ ${receiver.player.name}!`
    : isWingSwitch
    ? `${st.minute}' Virada de Jogo: ${carrier.player.name} ➔ ${receiver.player.name}!`
    : isThroughBall
    ? `${st.minute}' Bola Enfiada: ${carrier.player.name} ➔ espaço vazio para ${receiver.player.name}!`
    : `${st.minute}' Passe: ${carrier.player.name} ➔ ${receiver.player.name}`;
  if (typeof playSfx === "function") playSfx(peakZ > 0 ? "pass_aerial" : "pass");
  return true;
}

function projectPointOnSegment(px, py, ax, ay, bx, by) {
  const dx = bx - ax;
  const dy = by - ay;
  const lenSq = dx * dx + dy * dy;
  if (lenSq <= 0.0001) {
    return { x: ax, y: ay, t: 0, dist: Math.hypot(px - ax, py - ay) };
  }
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / lenSq));
  const x = ax + t * dx;
  const y = ay + t * dy;
  return { x, y, t, dist: Math.hypot(px - x, py - y) };
}

function pointToSegmentDist(px, py, ax, ay, bx, by) {
  return projectPointOnSegment(px, py, ax, ay, bx, by).dist;
}

function pickShotGoalTarget(fromX, fromY, attIsUser) {
  const goalLineX = attIsUser ? 95.5 : 4.5;
  const goalX = attIsUser ? 97.2 : 2.8;
  const aimBias = (fromY - 50) * 0.14;
  const cornerSpread = (Math.random() - 0.5) * 9.0;
  let goalY = Math.max(41.5, Math.min(58.5, 50 + aimBias + cornerSpread));
  const dxTotal = goalX - fromX;
  if (Math.abs(dxTotal) > 0.5) {
    const tLine = (goalLineX - fromX) / dxTotal;
    if (tLine > 0 && tLine < 1) {
      const yAtLine = fromY + (goalY - fromY) * tLine;
      if (yAtLine < 40.0 || yAtLine > 60.0) {
        const clampedLineY = Math.max(40.5, Math.min(59.5, yAtLine));
        goalY = Math.max(39.0, Math.min(61.0, fromY + (clampedLineY - fromY) / tLine));
      }
    }
  }
  return { goalX, goalY };
}

function computeGkInterceptOnRay(fromX, fromY, goalX, goalY, attIsUser) {
  const dx = goalX - fromX;
  const dy = goalY - fromY;
  if (Math.abs(dx) < 0.01 && Math.abs(dy) < 0.01) {
    return { x: goalX, y: goalY, t: 0.5 };
  }
  const defaultGkX = attIsUser ? 92.0 : 8.0;
  const insideBox = attIsUser ? fromX >= defaultGkX - 1.2 : fromX <= defaultGkX + 1.2;
  let t = insideBox ? 0.42 : (defaultGkX - fromX) / dx;
  t = Math.max(0.18, Math.min(0.92, t));
  let ix = fromX + dx * t;
  let iy = fromY + dy * t;
  if (!insideBox && (iy < 36.5 || iy > 63.5)) {
    const nearGkX = attIsUser ? 94.2 : 5.8;
    if (attIsUser ? fromX < nearGkX - 0.6 : fromX > nearGkX + 0.6) {
      const nearT = Math.max(0.18, Math.min(0.92, (nearGkX - fromX) / dx));
      ix = fromX + dx * nearT;
      iy = fromY + dy * nearT;
      t = nearT;
    }
  }
  return { x: ix, y: iy, t };
}

function startNodeInterceptTween(pitch, node, toX, toY, durationMs, instant = false) {
  if (!pitch || !node) return;
  const minX = node.role === "GK" ? 4.5 : 8;
  const maxX = node.role === "GK" ? 95.5 : 92;
  const clampedX = Math.max(minX, Math.min(maxX, toX));
  const clampedY = Math.max(9, Math.min(91, toY));
  if (!Array.isArray(pitch.interceptTweens)) pitch.interceptTweens = [];
  pitch.interceptTweens = pitch.interceptTweens.filter((tw) => tw.node !== node);
  if (instant || durationMs <= 60) {
    node.x = clampedX;
    node.y = clampedY;
    node.vx = 0;
    node.vy = 0;
    return;
  }
  pitch.interceptTweens.push({
    node,
    fromX: node.x,
    fromY: node.y,
    toX: clampedX,
    toY: clampedY,
    start: performance.now(),
    duration: Math.max(80, durationMs)
  });
}

function startNodeSlideTween(pitch, node, toX, toY, durationMs = 400, instant = false) {
  if (!pitch || !node) return;
  const minX = node.role === "GK" ? 4.5 : 8;
  const maxX = node.role === "GK" ? 95.5 : 92;
  const clampedX = Math.max(minX, Math.min(maxX, toX));
  const clampedY = Math.max(9, Math.min(91, toY));
  if (Array.isArray(pitch.interceptTweens)) {
    pitch.interceptTweens = pitch.interceptTweens.filter((tw) => tw.node !== node);
  }
  if (Array.isArray(pitch.pushTweens)) {
    pitch.pushTweens = pitch.pushTweens.filter((pt) => pt.node !== node);
  }
  if (!Array.isArray(pitch.slideTweens)) pitch.slideTweens = [];
  pitch.slideTweens = pitch.slideTweens.filter((tw) => tw.node !== node);
  if (instant || durationMs <= 70) {
    node.x = clampedX;
    node.y = clampedY;
    node.vx = 0;
    node.vy = 0;
    node._slidingActive = false;
    return;
  }
  const dur = Math.max(140, durationMs);
  node._slidingActive = true;
  if (typeof triggerNodeAnim === "function") triggerNodeAnim(node, "slide", dur + 60);
  if (typeof spawnPitchVfx === "function") spawnPitchVfx(pitch, "slide_turf", node.x, node.y + 0.55);
  pitch.slideTweens.push({
    node,
    fromX: node.x,
    fromY: node.y,
    toX: clampedX,
    toY: clampedY,
    start: performance.now(),
    duration: dur,
    lastTurfAt: 0
  });
}

function pushNodeOffShotRay(pitch, node, rayDx, rayDy, pushDist = 3.0, durationMs = 260) {
  if (!pitch || !node) return;
  if (Array.isArray(pitch.interceptTweens)) {
    pitch.interceptTweens = pitch.interceptTweens.filter((tw) => tw.node !== node);
  }
  const len = Math.hypot(rayDx, rayDy) || 1;
  const dirX = rayDx / len;
  const dirY = rayDy / len;
  let perpX = -dirY;
  let perpY = dirX;
  const centerOutY = node.y >= 50 ? 1 : -1;
  if (perpY * centerOutY < 0 || (Math.abs(perpY) < 0.15 && node.y >= 50 && perpX < 0)) {
    perpX = -perpX;
    perpY = -perpY;
  }
  const pushDirX = perpX * 0.75 + dirX * 0.25;
  const pushDirY = perpY * 0.75 + dirY * 0.25;
  const norm = Math.hypot(pushDirX, pushDirY) || 1;
  const isGk = node.role === "GK";
  const minX = isGk ? 4.8 : 8;
  const maxX = isGk ? 95.2 : 92;
  const minY = isGk ? 35 : 10;
  const maxY = isGk ? 65 : 90;
  const toX = Math.max(minX, Math.min(maxX, node.x + (pushDirX / norm) * pushDist));
  const toY = Math.max(minY, Math.min(maxY, node.y + (pushDirY / norm) * pushDist));
  if (!Array.isArray(pitch.pushTweens)) pitch.pushTweens = [];
  pitch.pushTweens = pitch.pushTweens.filter((pt) => pt.node !== node);
  pitch.pushTweens.push({
    node,
    fromX: node.x,
    fromY: node.y,
    toX,
    toY,
    start: performance.now(),
    duration: durationMs
  });
}

function computeShotFlightMs(dist, isContinuation = false, instant = false) {
  if (instant) return isContinuation ? 50 : 65;
  if (isContinuation) {
    return Math.round(Math.max(200, Math.min(720, 80 + dist * 13.5)));
  }
  return Math.round(Math.max(250, Math.min(1050, 175 + dist * 13.5)));
}

function visualPitchDist(ax, ay, bx, by) {
  // Compensa proporção do campo expandido (largura vs altura visual) para colisões fiéis ao tamanho dos ícones
  return Math.hypot(ax - bx, (ay - by) * 0.52);
}

function calcGoalPitchDist(x, y, attIsUser) {
  const gx = attIsUser ? 96 : 4;
  return Math.hypot(gx - x, (y - 50) * 0.62);
}

function selectShotBlockerEntry(pathEnemies) {
  if (!Array.isArray(pathEnemies) || pathEnemies.length === 0) return null;
  const laneBlockers = pathEnemies.filter((b) => {
    const role = b.node?.role;
    if (role === "DF") return b.distShooter <= 34 && b.distLine <= 8.5;
    if (role === "MF") return b.distShooter <= 30 && b.distLine <= 6.8;
    if (role === "FW") return b.distShooter <= 24 && b.distLine <= 4.5;
    return false;
  });
  if (laneBlockers.length === 0) return null;

  const scored = laneBlockers.map((entry) => {
    const blockPick = typeof getNodeShotBlockMove === "function"
      ? (getNodeShotBlockMove(entry.node) || { move: null, isHeavy: false, exhausted: false, cost: 2, duelBonus: 0 })
      : pickStaminaGatedMove(entry.node, "DF");
    return {
      entry,
      blockPick,
      hasDfTech: Boolean(blockPick.move),
      priorityScore:
        (entry.node.role === "DF" ? 0 : entry.node.role === "MF" ? 1.5 : 3.0) +
        entry.distLine +
        entry.proj.t * 4.0
    };
  });
  scored.sort((a, b) => a.priorityScore - b.priorityScore);

  const techBlockers = scored.filter((c) => c.hasDfTech);
  const bodyBlockers = scored.filter((c) => !c.hasDfTech);
  let primary = null;
  let triggerProb = 0;

  if (techBlockers.length > 0) {
    primary = techBlockers[0];
    const base = primary.entry.distLine <= 4.5 ? 0.74 : 0.56;
    const extra = techBlockers.length >= 2 ? 0.18 : laneBlockers.length >= 2 ? 0.10 : 0;
    triggerProb = Math.min(0.94, base + extra);
  } else if (bodyBlockers.length > 0) {
    primary = bodyBlockers[0];
    triggerProb =
      laneBlockers.length >= 2
        ? (primary.entry.distLine <= 3.5 ? 0.34 : 0.22)
        : (primary.entry.distLine <= 3.5 ? 0.20 : 0.11);
  }

  if (!primary || Math.random() >= triggerProb) return null;
  return {
    entry: primary.entry,
    blockPick: primary.blockPick,
    laneCount: laneBlockers.length,
    hasDfTech: primary.hasDfTech
  };
}

function triggerNodeJump(node, peak = 0.88, duration = 0.62) {
  if (!node) return;
  const nowMs = performance.now();
  const newPeak = Math.max(0.32, Math.min(1.0, Number(peak) || 0.88));
  const isOpts = Boolean(duration && typeof duration === "object");
  const forceJump = isOpts && Boolean(duration.force);
  if (
    !forceJump &&
    (node.jumpZ || 0) > 0.45 &&
    (node.jumpStartMs || 0) > 0 &&
    (node.jumpDurationMs || 0) > 0 &&
    nowMs - node.jumpStartMs < node.jumpDurationMs * 0.85 &&
    newPeak <= (node.jumpPeak || 0)
  ) {
    return;
  }
  const simSpd = typeof state !== "undefined" && state ? Number(state.simSpeed) || 1 : 1;
  let riseMs = 0;
  let hangMs = 0;
  let fallMs = 0;
  let totalMs = 0;
  if (isOpts) {
    const optScale = simSpd >= 4 ? 2.0 : simSpd >= 2 ? 1.35 : 1;
    const rawRise = Number.isFinite(duration.riseMs) ? duration.riseMs : 220;
    const rawHang = Number.isFinite(duration.hangMs) ? duration.hangMs : 140;
    const rawFall = Number.isFinite(duration.fallMs) ? duration.fallMs : 240;
    riseMs = Math.max(110, Math.min(340, Math.round(rawRise / optScale)));
    hangMs = Math.max(0, Math.min(380, Math.round(rawHang / optScale)));
    fallMs = Math.max(160, Math.min(340, Math.round(rawFall / optScale)));
    totalMs = riseMs + hangMs + fallMs;
  } else {
    const speedScale = simSpd >= 4 ? 1.75 : simSpd >= 2 ? 1.25 : 1;
    const rawMs = Math.round(((Number(duration) || 0.62) * 1000) / speedScale);
    totalMs = Math.max(340, Math.min(780, rawMs));
    riseMs = Math.round(totalMs * 0.44);
    hangMs = Math.round(totalMs * 0.12);
    fallMs = totalMs - riseMs - hangMs;
  }
  node.jumpPeak = newPeak;
  node.jumpRiseMs = riseMs;
  node.jumpHangMs = hangMs;
  node.jumpFallMs = fallMs;
  node.jumpDurationMs = totalMs;
  const curJumpZ = Math.max(0, Number(node.jumpZ) || 0);
  if (curJumpZ > 0.02) {
    const ratio = Math.max(0, Math.min(1, curJumpZ / Math.max(0.1, newPeak)));
    const elapsedRise = Math.round((Math.asin(ratio) / (Math.PI / 2)) * riseMs);
    node.jumpStartMs = nowMs - elapsedRise;
  } else {
    node.jumpStartMs = nowMs;
  }
  node.jumpZ = curJumpZ;
}

function extendNodeAirHang(node, hangMs = 200, minPeak = 0.88) {
  if (!node) return;
  const nowMs = performance.now();
  const simSpd = typeof state !== "undefined" && state ? Number(state.simSpeed) || 1 : 1;
  const optScale = simSpd >= 4 ? 2.0 : simSpd >= 2 ? 1.35 : 1;
  const scaledHangMs = Math.max(40, Math.min(420, Math.round((Number(hangMs) || 200) / optScale)));
  node.jumpPeak = Math.max(node.jumpPeak || 0.88, Number(minPeak) || 0.88);
  node.jumpRiseMs = Math.max(90, node.jumpRiseMs || 190);
  node.jumpHangMs = Math.max(node.jumpHangMs || 0, scaledHangMs);
  node.jumpFallMs = Math.max(140, node.jumpFallMs || 240);
  node.jumpDurationMs = node.jumpRiseMs + node.jumpHangMs + node.jumpFallMs;
  const curZ = Math.max(0, Number(node.jumpZ) || 0);
  if (curZ >= node.jumpPeak * 0.85) {
    node.jumpStartMs = nowMs - node.jumpRiseMs;
    node.jumpZ = node.jumpPeak;
  } else {
    const ratio = Math.max(0, Math.min(1, curZ / Math.max(0.1, node.jumpPeak)));
    const alreadyElapsed = Math.round((Math.asin(ratio) / (Math.PI / 2)) * node.jumpRiseMs);
    node.jumpStartMs = nowMs - alreadyElapsed;
    node.jumpZ = curZ;
  }
}

function startMidAirAction(st, pitch, opts = {}) {
  const actor = opts.actor;
  if (!pitch || !actor) return false;
  const simSpd = typeof state !== "undefined" && state ? Number(state.simSpeed) || 1 : 1;
  const baseHang = Math.max(0.10, Number(opts.hangSec) || 0.20);
  const effHang = simSpd >= 4 ? 0.035 : simSpd >= 2 ? baseHang * 0.65 : baseHang;
  extendNodeAirHang(actor, Math.round(effHang * 1000) + 60, Math.max(0.88, actor.jumpPeak || 0.90));
  const holdBallZ = Math.max(0.54, Math.min(0.88, Number(opts.ballZ) || 0.64));
  const fromBallX = Number.isFinite(pitch.ballX) ? pitch.ballX : actor.x;
  const fromBallY = Number.isFinite(pitch.ballY) ? pitch.ballY : actor.y;
  const fromBallZ = Math.max(0, Number(pitch.ballZ) || 0);
  pitch.ballMode = "AIR_HOLD";
  pitch.passState = null;
  pitch.looseState = null;
  pitch.carrierUid = actor.uid;
  pitch.challengerUid = null;
  pitch.ballVz = 0;
  actor.vx = 0;
  actor.vy = 0;
  const animPose = opts.animPose || "jump";
  if (typeof triggerNodeAnim === "function") {
    triggerNodeAnim(actor, animPose, Math.round(effHang * 1000) + 240);
  }
  if (typeof spawnPitchVfx === "function") {
    const isTrap = opts.kind === "AIR_TRAP" || animPose === "air_trap";
    spawnPitchVfx(pitch, isTrap ? "dust" : "kick", actor.x, actor.y, {
      color: animPose === "bicycle" ? "#facc15" : "#38bdf8",
      big: animPose === "bicycle"
    });
  }
  if (opts.badgeText && typeof showNodeBadge === "function") {
    showNodeBadge(pitch, actor.uid, opts.badgeText, opts.badgeCls || "badge-dribble", 1350, opts.badgeIcon);
  }
  if (
    (animPose === "bicycle" || animPose === "header" || opts.kind === "AIR_STEAL" || opts.kind === "AIR_STEAL_PASS") &&
    typeof triggerPitchCameraFx === "function"
  ) {
    triggerPitchCameraFx(pitch, "zoom-punch", 300);
  }
  pitch.airAction = {
    actorUid: actor.uid,
    kind: opts.kind || "AIR_HOLD",
    timer: effHang,
    total: effHang,
    ballZ: holdBallZ,
    fromBallX,
    fromBallY,
    fromBallZ,
    onRelease: opts.onRelease
  };
  return true;
}

function launchContinuousShot(st, pitch, shooterNode, defNodes, attSupport, defSupport, ovrDiff, attNodesArg = null, opts = {}) {
  const origAttIsUser = shooterNode.side === "user";
  const origAttNodes = attNodesArg || (origAttIsUser ? pitch.userNodes : pitch.oppNodes);
  const origDefNodes = defNodes || (origAttIsUser ? pitch.oppNodes : pitch.userNodes);
  const effRole = getEffectiveCarrierRole(shooterNode);
  const shotOriginX =
    Number.isFinite(pitch.ballX) && Math.hypot(pitch.ballX - shooterNode.x, pitch.ballY - shooterNode.y) <= 4.5
      ? pitch.ballX
      : shooterNode.x;
  const shotOriginY =
    Number.isFinite(pitch.ballY) && Math.hypot(pitch.ballX - shooterNode.x, pitch.ballY - shooterNode.y) <= 4.5
      ? pitch.ballY
      : shooterNode.y;
  const origGoal = pickShotGoalTarget(shotOriginX, shotOriginY, origAttIsUser);
  const origGoalX = origGoal.goalX;
  const origGoalY = origGoal.goalY;
  const origTrailOrigin = { x: shotOriginX, y: shotOriginY };
  const origGkNode = origDefNodes.find((n) => n.role === "GK") || origDefNodes[0];

  const effShotDist = calcGoalPitchDist(shotOriginX, shotOriginY, origAttIsUser);
  const inPenaltyBox = (origAttIsUser ? shotOriginX >= 76 : shotOriginX <= 24) && Math.abs(shotOriginY - 50) <= 27;
  const isLongDist =
    Boolean(opts.forceLongShot) ||
    (!inPenaltyBox && effShotDist > 26.5) ||
    (effRole === "MF" && !inPenaltyBox && effShotDist > 21.5);
  const shotInfo = buildShotInfoForNode(shooterNode, Boolean(opts.forceLongShot));
  const isLongShotPlay = Boolean(shotInfo.isLongShotMove && (isLongDist || opts.forceLongShot));
  const isCrossVolley = (shooterNode.crossVolleyTimer || 0) > 0;
  const isAirCrossVolley = Boolean(isCrossVolley && shooterNode.crossVolleyIsAir);
  if (isCrossVolley) {
    shooterNode.crossVolleyTimer = 0;
    shooterNode.crossVolleyIsAir = false;
  }
  const volleyBonus = isCrossVolley ? 1.1 : 0;
  const longMod = isLongShotPlay ? 0.3 : isLongDist ? -3.5 : 0;
  const closeFinishMod = !isLongDist && effShotDist <= 15.5 && Math.abs(shotOriginY - 50) <= 16 ? 0.55 : 0;
  const acuteAnglePenalty = Math.abs(shotOriginY - 50) > 26.5 ? -1.0 : 0;

  const coopShot = shotInfo.isHissatsu
    ? evaluateCoopMoveSupport(shotInfo.label, "SH", shooterNode, origAttNodes, pitch, true)
    : { partners: [], bonusScore: 0, summaryTag: "" };

  let strikeFxPlayed = false;
  const triggerShotTeamAnim = (primaryNode, isHissatsu, partnersList = null) => {
    const faceLeftDir = primaryNode?.side === "user" ? Boolean(pitch.sidesSwapped) : !Boolean(pitch.sidesSwapped);
    const list = Array.isArray(partnersList) ? partnersList : (coopShot.partners || []);
    const alreadyStruck = strikeFxPlayed && primaryNode?.uid === shooterNode.uid;
    if (primaryNode) {
      primaryNode._facingLeft = faceLeftDir;
      if (!alreadyStruck && typeof triggerNodeAnim === "function") {
        triggerNodeAnim(primaryNode, isHissatsu ? "flip" : "kick", isHissatsu ? 560 : 420);
      }
      if (!alreadyStruck && typeof spawnPitchVfx === "function") {
        spawnPitchVfx(pitch, "kick", primaryNode.x, primaryNode.y, { color: isHissatsu ? "#facc15" : "#e2e8f0", big: Boolean(isHissatsu) });
      }
    }
    if (list.length > 0 && primaryNode) {
      list.forEach((pt) => {
        const pn = pt?.node || pt;
        if (!pn || pn.uid === primaryNode.uid || !pn.uid) return;
        pn._facingLeft = faceLeftDir;
        if (!alreadyStruck && typeof triggerNodeAnim === "function") {
          triggerNodeAnim(pn, isHissatsu ? "flip" : "kick", isHissatsu ? 560 : 420);
        }
        if (!alreadyStruck && typeof spawnPitchVfx === "function") {
          spawnPitchVfx(pitch, "kick", pn.x, pn.y, { color: "#facc15", big: false });
        }
      });
      if (isHissatsu && !alreadyStruck) {
        pitch.synergyLinkFx = {
          fromUid: primaryNode.uid,
          toUids: list.map((pt) => (pt?.node || pt)?.uid).filter(Boolean),
          color: "#facc15",
          start: performance.now(),
          duration: 850
        };
      }
    }
  };

  // Vantagem elemental contra o goleiro (calculada diretamente para o chute contra o GK)
  const baseShotScore =
    calcNodeDuelScore(shooterNode, attSupport, origGkNode?.player?.element, "SH") +
    longMod +
    closeFinishMod +
    acuteAnglePenalty +
    volleyBonus +
    (shotInfo.duelBonus || 0) +
    (coopShot.bonusScore || 0);

  applyCoopStaminaCost(shooterNode, shotInfo.cost, coopShot.partners);
  pitch.ownHalfPassStreak = 0;

  const betaShotFx = true;
  const isAerialMove =
    isAirCrossVolley ||
    (shotInfo.isHissatsu &&
      /Furacão|Fênix|Dragão|Pássaro|Estrela|Meteoro|Trovão|Aéreo|Celestial|Tempestade/i.test(shotInfo.label || ""));
  const fromAirZVal = Math.max(0, Number(opts.fromAirZ) || 0);
  const isAirLaunch = fromAirZVal > 0 || isAirCrossVolley || (shooterNode.jumpZ || 0) > 0.08 || isAerialMove;
  pitch.ballZ = isAirLaunch ? Math.max(0.32, Math.min(0.95, fromAirZVal || shooterNode.jumpZ || 0.56)) : 0;
  pitch.ballVz = 0;

  const hasCoopGather = Boolean(betaShotFx && shotInfo.isHissatsu && coopShot.partners.length >= 1);
  const partnerTargets = [];
  if (hasCoopGather) {
    const flipDuo = shotOriginY > 72 ? -1 : 1;
    let partnerOffsets;
    if (coopShot.partners.length === 1) {
      partnerOffsets = [{ dx: -2.0, dy: 5.8 * flipDuo }];
    } else if (shotOriginY < 15) {
      partnerOffsets = [
        { dx: -2.8, dy: 5.4 },
        { dx: -1.4, dy: 11.6 }
      ];
    } else if (shotOriginY > 85) {
      partnerOffsets = [
        { dx: -2.8, dy: -5.4 },
        { dx: -1.4, dy: -11.6 }
      ];
    } else {
      partnerOffsets = [
        { dx: -2.2, dy: -6.2 },
        { dx: -2.2, dy: 6.2 }
      ];
    }
    coopShot.partners.forEach((pt, idx) => {
      if (!pt?.node) return;
      const off = partnerOffsets[idx] || { dx: -2.2, dy: 0 };
      const tx = Math.max(6, Math.min(94, shotOriginX + (origAttIsUser ? off.dx : -off.dx)));
      const ty = Math.max(8, Math.min(92, shotOriginY + off.dy));
      partnerTargets.push({ node: pt.node, tx, ty });
    });
  } else if (betaShotFx && isAirLaunch && state.simSpeed !== 1) {
    triggerNodeJump(shooterNode, 0.94, 0.64);
  }

  const shotAssistCandidate =
    pitch.lastAssistCandidate &&
    pitch.lastAssistCandidate.side === shooterNode.side &&
    pitch.lastAssistCandidate.receiverUid === shooterNode.uid &&
    pitch.lastAssistCandidate.passerUid !== shooterNode.uid
      ? pitch.lastAssistCandidate
      : null;
  if (
    typeof isBetaMode === "function" &&
    isBetaMode() &&
    shotAssistCandidate &&
    origAttIsUser &&
    !pitch.is5v5 &&
    typeof addPairAffinityPoints === "function"
  ) {
    const prePasser = findPitchNode(pitch, shotAssistCandidate.passerUid);
    if (prePasser?.player) {
      addPairAffinityPoints(prePasser.player, shooterNode.player, 5);
    }
  }
  pitch.lastAssistCandidate = null;
  pitch.lastPasserUid = null;
  pitch.lastAction = "SHOT";
  pitch.teamConsecutivePasses = 0;

  if (origAttIsUser) {
    pitch.stats.userShots++;
    recordUserPlayerStat(pitch, shooterNode, "shots", 1);
  } else {
    pitch.stats.oppShots++;
  }

  if (isLongShotPlay) {
    showNodeBadge(pitch, shooterNode.uid, `⚡ Chute Longo! • ${shotInfo.label}`, "badge-shot", 1300, "SH");
    prependNarrationLine(
      st,
      "nar-shot",
      `${st.minute}' [Chute Longo] ${shooterNode.player.name} arriscou de longe com 【${shotInfo.label}】!`,
      { name: shooterNode.player.name, sprite: shooterNode.player.sprite, side: shooterNode.side },
      null,
      "SH"
    );
  }

  const resolveAgainstGk = (
    activeShooter,
    activeShotLabel,
    activeIsHissatsu,
    effectiveShotScore,
    fromX,
    fromY,
    curAttIsUser,
    curGkNode,
    curDefSupport,
    curGoalX,
    curGoalY,
    weakenedByBlocker,
    specialContext = null,
    forceInstant = false,
    trailOrigin = null,
    isContinuation = false
  ) => {
    const gkPick = pickStaminaGatedMove(curGkNode, "GK");
    const gkMoveName =
      gkPick.move || (gkPick.exhausted ? "Defesa sem técnica (sem energia)" : "Defesa Direta");
    spendStamina(curGkNode, gkPick.cost);

    const betaPlanShot = typeof getBetaWeeklyPlanPhysicsMods === "function" ? getBetaWeeklyPlanPhysicsMods(pitch) : null;
    let betaShotMod = curAttIsUser ? (betaPlanShot?.userShotBonus || 0) : 0;
    let betaGkMod = !curAttIsUser ? (betaPlanShot?.userGkBonus || 0) : 0;
    if (betaPlanShot?.oppStarPenalty && !curAttIsUser && pitch?._betaOppStarId) {
      if (activeShooter?.player?.id === pitch._betaOppStarId || activeShooter?.uid === pitch._betaOppStarId) {
        betaShotMod -= betaPlanShot.oppStarPenalty;
      }
    }
    const gkStopScore = calcNodeDuelScore(curGkNode, curDefSupport, activeShooter?.player?.element, "GK") + gkPick.duelBonus + betaGkMod;
    const goldenBias = st.isGoldenGoal5v5
      ? st.minute >= 30
        ? Math.min(14, 7.5 + (st.minute - 30) * 0.25)
        : st.minute >= 8
        ? Math.min(7.5, 1.5 + (st.minute - 7) * 0.7)
        : 1.5
      : 0;
    // Domínio proporcional na finalização: vantagem ajuda sem anular o goleiro rival
    const rawRelDiff = pitch.matchSupport?.relPwrDiff || 0;
    const attRelDiff = curAttIsUser ? rawRelDiff : -rawRelDiff;
    const dominanceShift = Math.max(-1.2, Math.min(1.2, attRelDiff * 4.5));
    const goalProb = st.isGoldenGoal5v5
      ? logisticWinProb(effectiveShotScore + goldenBias + dominanceShift * 0.6, gkStopScore, -3.2, 0.12, 0.78)
      : logisticWinProb(effectiveShotScore + dominanceShift + betaShotMod, gkStopScore, -5.3, 0.08, 0.46);
    const isGoal = Math.random() < goalProb;

    const gkHit = computeGkInterceptOnRay(fromX, fromY, curGoalX, curGoalY, curAttIsUser);
    const duelX = gkHit.x;
    const duelY = gkHit.y;
    const shotGoalY = curGoalY;
    const tOriginX = trailOrigin ? trailOrigin.x : fromX;
    const tOriginY = trailOrigin ? trailOrigin.y : fromY;
    const instantMode = forceInstant || state.simSpeed !== 1;

    pitch.ballMode = "SHOT_FLIGHT";
    pitch.carrierUid = null;
    pitch.challengerUid = curGkNode.uid;
    pitch.holdBallPos = { x: duelX, y: duelY };
    pitch.lastClashMinute = st.minute;

    const flightDist = Math.hypot(duelX - fromX, duelY - fromY);
    const flightMs = computeShotFlightMs(flightDist, isContinuation, instantMode);
    const trailCol = specialContext?.isChain ? "#facc15" : specialContext?.isCounter ? "#38bdf8" : "#f97316";
    startBallFlight(pitch, fromX, fromY, duelX, duelY, flightMs, 0, "SHOT", trailCol, {
      trailOriginX: tOriginX,
      trailOriginY: tOriginY,
      linear: isContinuation,
      isSpecial: Boolean(activeIsHissatsu),
      elem: activeShooter?.player?.element || "Fogo",
      fromZ: Math.max(0.08, Math.min(0.46, Number(pitch.ballZ) || 0.12)),
      toZ: activeIsHissatsu ? 0.40 : 0.34
    });
    triggerShotTeamAnim(activeShooter, activeIsHissatsu, activeShooter.uid === shooterNode.uid ? coopShot.partners : []);
    if (activeIsHissatsu && typeof triggerPitchCameraFx === "function") {
      triggerPitchCameraFx(pitch, "zoom-punch");
    }
    startNodeInterceptTween(pitch, curGkNode, duelX, duelY, Math.round(flightMs * 0.88), instantMode);
    if (!weakenedByBlocker && activeIsHissatsu) {
      showNodeBadge(pitch, activeShooter.uid, activeShotLabel, specialContext?.isChain ? "badge-goal" : "badge-shot", 1650, "SH");
    }
    pitch.ticker = `${st.minute}' CHUTE! ${activeShooter.player.name} (${activeShotLabel}) vs ${curGkNode.player.name}!`;
    syncLivePitchDOM(st);
    if (typeof playSfx === "function" && !(strikeFxPlayed && activeShooter?.uid === shooterNode.uid)) {
      playSfx(activeIsHissatsu ? "hissatsu" : "shot", { elem: activeShooter?.player?.element });
    }

    const gSide = curAttIsUser ? "right" : "left";
    const concedingSide = curAttIsUser ? "opp" : "user";
    let impactApplied = false;

    const initGoalNetPhysics = (entryX, entryY, entryZ) => {
      const dxSpan = Math.max(10, Math.abs(curGoalX - fromX));
      pitch.goalNetBall = {
        side: gSide,
        x: entryX,
        y: entryY,
        z: entryZ,
        vx: (curAttIsUser ? 1 : -1) * (activeIsHissatsu ? 18.5 : 13.0),
        vy: Math.max(-7.5, Math.min(7.5, ((shotGoalY - fromY) / dxSpan) * 14 + (Math.random() - 0.5) * 3.2)),
        vz: activeIsHissatsu ? 0.85 : 0.45
      };
    };

    const commitGoalOutcome = () => {
      if (impactApplied) return;
      impactApplied = true;
      if (typeof playSfx === "function") playSfx(curAttIsUser ? "goal" : "goal_concede");
      const userTeamUpper = (typeof getActiveTeamName === "function" ? getActiveTeamName() : "Dream Team").toUpperCase();

      const weakNote = weakenedByBlocker ? " (mesmo após desvio da zaga)" : "";
      const styleTag = specialContext?.isChain
        ? " [CHUTE EM CADEIA]"
        : specialContext?.isCounter
        ? " [CONTRA-CHUTE]"
        : isLongShotPlay && !specialContext?.isCounter
        ? " [CHUTE LONGO]"
        : "";
      const gkMoveDisplay = gkPick.move ? `【${gkMoveName}】` : gkMoveName.toLowerCase();
      let leiDoExSuffix = "";
      let leiDoExTicker = "";

      if (curAttIsUser) {
        st.userScore++;
        recordUserPlayerStat(pitch, activeShooter, "goals", 1);
        const assistNode = specialContext?.chainInitiator
          ? specialContext.chainInitiator
          : !specialContext?.isCounter && shotAssistCandidate
          ? findPitchNode(pitch, shotAssistCandidate.passerUid)
          : null;
        if (assistNode && assistNode.uid !== activeShooter.uid && assistNode.side === "user") {
          recordUserPlayerStat(pitch, assistNode, "assists", 1);
          if (typeof isBetaMode === "function" && isBetaMode() && !pitch.is5v5 && typeof addPairAffinityPoints === "function") {
            addPairAffinityPoints(assistNode.player, activeShooter.player, 14, "assists");
          }
        }
        const assistTag =
          assistNode && assistNode.uid !== activeShooter.uid ? ` (assist. de ${assistNode.player.name})` : "";
        const goalObj = {
          minute: st.minute,
          name: activeShooter.player.name,
          sprite: activeShooter.player.sprite,
          shotLabel: `${activeShotLabel}${styleTag}`,
          isHissatsu: activeIsHissatsu,
          assistName: assistNode && assistNode.uid !== activeShooter.uid ? assistNode.player.name : null
        };
        st.goalsUser.push(goalObj);
        const scoreUserEl = document.getElementById("live-score-user");
        if (scoreUserEl) scoreUserEl.textContent = st.userScore;
        appendGoalItemDOM("user", goalObj);
        prependNarrationLine(
          st,
          "nar-goal-user",
          activeIsHissatsu
            ? `${st.minute}' GOOOL DO ${userTeamUpper}!${styleTag} ${activeShooter.player.name} disparou 【${activeShotLabel}】${assistTag}${weakNote} e furou ${gkMoveDisplay} de ${curGkNode.player.name}! (${st.userScore} x ${st.oppScore})`
            : `${st.minute}' GOOOL DO ${userTeamUpper}!${styleTag} ${activeShooter.player.name} superou ${curGkNode.player.name} com ${formatPtShotArticle(activeShotLabel)}${assistTag}${weakNote}! (${st.userScore} x ${st.oppScore})`,
          { name: activeShooter.player.name, sprite: activeShooter.player.sprite, side: "user" },
          { name: curGkNode.player.name, sprite: curGkNode.player.sprite, side: "opp" },
          "SH"
        );
      } else {
        st.oppScore++;
        if (activeShooter?.player?._isFormerUserPlayer) {
          const exMood = activeShooter.player._formerMood || "COMPETITIVE";
          const exReaction = (exMood === "BITTER" || exMood === "VENGEFUL")
            ? " (sem comemorar? Que nada — desabafou contra o ex-clube!)"
            : (exMood === "NOSTALGIC" || exMood === "RESPECTFUL")
            ? " (ergueu as mãos em respeito ao ex-clube!)"
            : " (olhou pro banco antigo com sorriso desafiador!)";
          leiDoExSuffix = ` ⚡ LEI DO EX!${exReaction}`;
          leiDoExTicker = " ⚡ LEI DO EX!";
        }
        const goalObj = {
          minute: st.minute,
          name: activeShooter.player.name,
          sprite: activeShooter.player.sprite,
          shotLabel: `${activeShotLabel}${styleTag}${leiDoExTicker}`,
          isHissatsu: activeIsHissatsu
        };
        st.goalsOpp.push(goalObj);
        const scoreOppEl = document.getElementById("live-score-opp");
        if (scoreOppEl) scoreOppEl.textContent = st.oppScore;
        appendGoalItemDOM("opp", goalObj);
        prependNarrationLine(
          st,
          "nar-goal-opp",
          activeIsHissatsu
            ? `${st.minute}' GOL DE ${st.oppTeam.name.toUpperCase()}!${styleTag} ${activeShooter.player.name} usou 【${activeShotLabel}】${weakNote} e venceu ${gkMoveDisplay} de ${curGkNode.player.name}!${leiDoExSuffix} (${st.userScore} x ${st.oppScore})`
            : `${st.minute}' GOL DE ${st.oppTeam.name.toUpperCase()}!${styleTag} ${activeShooter.player.name} venceu ${curGkNode.player.name} com ${formatPtShotArticle(activeShotLabel)}${weakNote}!${leiDoExSuffix} (${st.userScore} x ${st.oppScore})`,
          { name: activeShooter.player.name, sprite: activeShooter.player.sprite, side: "opp" },
          { name: curGkNode.player.name, sprite: curGkNode.player.sprite, side: "user" },
          "SH"
        );
      }
      pitch.ticker = `${st.minute}' GOOOL de ${activeShooter.player.name}!${leiDoExTicker} (${st.userScore} x ${st.oppScore})`;
    };

    const commitSaveOutcome = () => {
      if (impactApplied) return;
      impactApplied = true;
      if (typeof playSfx === "function") {
        playSfx(gkPick.move ? "special_save" : "save", { elem: curGkNode?.player?.element });
      }

      if (!curAttIsUser) {
        pitch.stats.userSaves++;
        recordUserPlayerStat(pitch, curGkNode, "saves", 1);
      } else {
        pitch.stats.oppSaves = (pitch.stats.oppSaves || 0) + 1;
      }
      pitch.ticker = `${st.minute}' ${curGkNode.player.name} defendeu o chute de ${activeShooter.player.name}!`;
      const gkAdvantageNote =
        curGkNode.player?.element &&
        activeShooter.player?.element &&
        ELEMENT_ADVANTAGE[curGkNode.player.element] === activeShooter.player.element
          ? " (Vantagem Elemental de Defesa)"
          : "";
      const shotDisplay = activeIsHissatsu ? `【${activeShotLabel}】` : activeShotLabel.toLowerCase();
      prependNarrationLine(
        st,
        "nar-save",
        gkPick.move
          ? `${st.minute}' [Defesa de Goleiro] ${curGkNode.player.name} acionou 【${gkMoveName}】${gkAdvantageNote} e espalmou ${weakenedByBlocker ? "o chute enfraquecido " : ""}${shotDisplay} de ${activeShooter.player.name}!`
          : `${st.minute}' [Defesa de Goleiro] ${curGkNode.player.name} defendeu sem técnica${gkAdvantageNote}${gkPick.exhausted ? " (energia vermelha)" : ""} e segurou ${weakenedByBlocker ? "o chute enfraquecido " : ""}${shotDisplay} de ${activeShooter.player.name}!`,
        { name: curGkNode.player.name, sprite: curGkNode.player.sprite, side: curGkNode.side },
        { name: activeShooter.player.name, sprite: activeShooter.player.sprite, side: activeShooter.side },
        "GK"
      );
    };

    const applyShotImpact = () => {
      const nowInstant = forceInstant || state.simSpeed !== 1;
      if (nowInstant) {
        pitch.interceptTweens = [];
        curGkNode.x = Math.max(4.5, Math.min(95.5, duelX));
        curGkNode.y = Math.max(9, Math.min(91, duelY));
        if (isGoal) {
          commitGoalOutcome();
          pitch.ballMode = "GOAL_NET";
          pitch.carrierUid = null;
          pitch.challengerUid = null;
          const mouthX2x = curAttIsUser ? 96.2 : 3.8;
          pitch.holdBallPos = { x: mouthX2x, y: shotGoalY };
          initGoalNetPhysics(mouthX2x, shotGoalY, activeIsHissatsu ? 0.34 : 0.24);
          startBallFlight(pitch, duelX, duelY, mouthX2x, shotGoalY, 45, 0, "GOAL", "#facc15", {
            trailOriginX: tOriginX,
            trailOriginY: tOriginY,
            linear: true,
            fromZ: activeIsHissatsu ? 0.40 : 0.26,
            toZ: activeIsHissatsu ? 0.34 : 0.24
          });
          pitch.goalFlashSide = gSide;
          pitch.goalFlashUntil = performance.now() + 2200;
          triggerStealShockwave(pitch, curGoalX, shotGoalY, null, null);
          triggerGoalLightningBurst(pitch, gSide, curGoalX, shotGoalY);
          if (typeof triggerPitchCameraFx === "function") triggerPitchCameraFx(pitch, "shake-goal");
          if (typeof triggerNodeAnim === "function" && activeShooter) {
            triggerNodeAnim(activeShooter, "celebrate", 1450);
            const celebTeam = activeShooter.side === "user" ? (pitch.userNodes || []) : (pitch.oppNodes || []);
            celebTeam
              .filter((m) => m && m.uid !== activeShooter.uid && m.role !== "GK" && !m.sentOff)
              .sort((a, b) => Math.hypot(a.x - activeShooter.x, a.y - activeShooter.y) - Math.hypot(b.x - activeShooter.x, b.y - activeShooter.y))
              .slice(0, 2)
              .forEach((mate) => triggerNodeAnim(mate, "celebrate", 1250));
          }
          showPitchBadge(pitch, curGoalX, shotGoalY, "GOOOL!!", "badge-goal", 1400, "SH");
          showNodeBadge(pitch, activeShooter.uid, `GOOOL! • ${activeShotLabel}`, "badge-goal", 1400, "SH");
        } else {
          commitSaveOutcome();
          pitch.ballSide = curAttIsUser ? "opp" : "user";
          pitch.ballMode = "CARRIED";
          pitch.carrierUid = curGkNode.uid;
          pitch.chaserUid = null;
          pitch.challengerUid = null;
          pitch.holdBallPos = null;
          curGkNode.carryTime = 0;
          curGkNode.decisionTimer = 0.35;
          curGkNode.duelCooldown = 1.8;
          if (activeShooter) {
            activeShooter.vx = (activeShooter.vx || 0) * 0.2;
            activeShooter.vy = (activeShooter.vy || 0) * 0.2;
          }
          pitch.ballFlight = null;
          pitch.ballX = curGkNode.x + (curGkNode.side === "user" ? 1.9 : -1.9);
          pitch.ballY = curGkNode.y + 1.0;
          pitch.ballZ = 0;
          pitch.ballVz = 0;
          pitch.passTrail = null;
          recomputePitchTargets(pitch);
          triggerSaveImplosion(pitch, duelX, duelY);
          if (typeof triggerNodeAnim === "function") triggerNodeAnim(curGkNode, "dive", 540);
          if (typeof spawnPitchVfx === "function") spawnPitchVfx(pitch, "save", curGkNode.x, curGkNode.y);
          if (typeof triggerPitchCameraFx === "function") triggerPitchCameraFx(pitch, "shake-light");
          if (gkPick.move && typeof triggerGkTechniqueFx === "function") triggerGkTechniqueFx(pitch, curGkNode, gkMoveName);
          if (gkPick.move) showNodeBadge(pitch, curGkNode.uid, gkMoveName, "badge-save", 1550, "GK");
        }
      }
    };

    const onShotModalClosed = (skipRestart = false) => {
      const nowInstant = forceInstant || state.simSpeed !== 1;
      if (isGoal) {
        const doKickoffReset = () => {
          processStoppageSubstitutions(st, pitch, "Gol");
          resetPitchForKickoff(pitch, concedingSide, true, true);
          const kickName = typeof getActiveTeamName === "function" ? getActiveTeamName() : "Dream Team";
          const gkGoalRecNote = (typeof isStoryBrasfootEnergyActive === "function" && isStoryBrasfootEnergyActive()) ? "" : " Goleiros recuperam fôlego.";
          pitch.ticker = `${st.minute}' Saída no centro com ${concedingSide === "user" ? kickName : st.oppTeam.name}!${gkGoalRecNote}`;
        };

        if (skipRestart || nowInstant) {
          pitch.interceptTweens = [];
          curGkNode.x = Math.max(4.5, Math.min(95.5, duelX));
          curGkNode.y = Math.max(9, Math.min(91, duelY));
          commitGoalOutcome();
          pitch.goalFlashSide = gSide;
          pitch.goalFlashUntil = performance.now() + (state.simSpeed === 4 ? 700 : 1400);
          triggerStealShockwave(pitch, curGoalX, shotGoalY, null, null);
          triggerGoalLightningBurst(pitch, gSide, curGoalX, shotGoalY);
          if (typeof triggerPitchCameraFx === "function") triggerPitchCameraFx(pitch, "shake-goal");
          if (typeof triggerNodeAnim === "function" && activeShooter) {
            triggerNodeAnim(activeShooter, "celebrate", 1450);
          }
          showPitchBadge(pitch, curGoalX, shotGoalY, "GOOOL!!", "badge-goal", 1100, "SH");
          showNodeBadge(pitch, activeShooter.uid, `GOOOL! • ${activeShotLabel}`, "badge-goal", 1100, "SH");
          if (st.isGoldenGoal5v5) return false;
          doKickoffReset();
          return false;
        }

        pitch.interceptTweens = [];
        curGkNode.x = Math.max(4.5, Math.min(95.5, duelX));
        curGkNode.y = Math.max(9, Math.min(91, duelY));
        // Animação de GOL após o duelo de poder:
        // 1) Defesa quebra em estilhaços + goleiro cai para trás na grama!
        if (typeof triggerGkBreakFx === "function") {
          triggerGkBreakFx(pitch, curGkNode, gkPick.move ? gkMoveName : "Defesa");
        }
        if ((gkPick.move || activeIsHissatsu) && typeof playSfx === "function") {
          playSfx("guard_break", { elem: curGkNode?.player?.element });
        }
        if (typeof triggerNodeAnim === "function") {
          triggerNodeAnim(curGkNode, "knockdown", 950);
        }
        triggerStealShockwave(pitch, duelX, duelY, null, curGkNode.uid);
        curGkNode.staggerTimer = 1.45;
        pushNodeOffShotRay(pitch, curGkNode, curGoalX - fromX, shotGoalY - fromY, 3.2, 340);
        showPitchBadge(pitch, duelX, duelY, "QUEBROU!", "badge-shot", 850, "SH");

        // 2) Bola atravessa de (duelX, duelY) em linha reta contínua até a boca do gol e segue com física viva na rede
        const mouthX = curAttIsUser ? 96.2 : 3.8;
        const netDist = Math.hypot(mouthX - duelX, shotGoalY - duelY);
        const netFlightMs = Math.round(Math.max(115, Math.min(200, netDist * 22)));
        const netEntryZ = activeIsHissatsu ? 0.34 : 0.22;
        pitch.ballMode = "GOAL_NET";
        pitch.carrierUid = null;
        pitch.challengerUid = null;
        pitch.holdBallPos = { x: mouthX, y: shotGoalY };
        initGoalNetPhysics(mouthX, shotGoalY, netEntryZ);
        startBallFlight(pitch, duelX, duelY, mouthX, shotGoalY, netFlightMs, 0, "GOAL", "#fde047", {
          trailOriginX: tOriginX,
          trailOriginY: tOriginY,
          linear: true,
          isSpecial: Boolean(activeIsHissatsu),
          elem: activeShooter?.player?.element || "Fogo",
          fromZ: activeIsHissatsu ? 0.40 : 0.26,
          toZ: netEntryZ
        });
        syncLivePitchDOM(st);

        // 3) Entrada nas redes com onda de choque e raio fluído exatamente onde a bola entrou na rede (curGoalX, shotGoalY)
        let netResolved = false;
        const finishGoalNetEntry = (skipBeat = false) => {
          if (netResolved) return;
          netResolved = true;
          state.tournament.pendingNetFlightFinish = null;
          if (state.tournament.netFlightTimer) {
            clearTimeout(state.tournament.netFlightTimer);
            state.tournament.netFlightTimer = null;
          }
          commitGoalOutcome();
          pitch.goalFlashSide = gSide;
          pitch.goalFlashUntil = performance.now() + 2200;
          triggerStealShockwave(pitch, curGoalX, shotGoalY, null, null);
          triggerGoalLightningBurst(pitch, gSide, curGoalX, shotGoalY);
          if (typeof triggerPitchCameraFx === "function") triggerPitchCameraFx(pitch, "shake-goal");
          if (typeof triggerNodeAnim === "function" && activeShooter) {
            triggerNodeAnim(activeShooter, "celebrate", 1550);
            const celebTeam = activeShooter.side === "user" ? (pitch.userNodes || []) : (pitch.oppNodes || []);
            celebTeam
              .filter((m) => m && m.uid !== activeShooter.uid && m.role !== "GK" && !m.sentOff)
              .sort((a, b) => Math.hypot(a.x - activeShooter.x, a.y - activeShooter.y) - Math.hypot(b.x - activeShooter.x, b.y - activeShooter.y))
              .slice(0, 2)
              .forEach((mate) => triggerNodeAnim(mate, "celebrate", 1320));
          }
          showPitchBadge(pitch, curGoalX, shotGoalY, "GOOOL!!", "badge-goal", 1600, "SH");
          showNodeBadge(pitch, activeShooter.uid, `GOOOL! • ${activeShotLabel}`, "badge-goal", 1650, "SH");
          syncLivePitchDOM(st);

          if (skipBeat || state.simSpeed !== 1) {
            if (!st.isGoldenGoal5v5) doKickoffReset();
            syncLivePitchDOM(st);
            handleMinuteEndBoundaries(st, ovrDiff);
            return;
          }

          if (st.isGoldenGoal5v5) {
            const ggTag = pitch.challengeMeta ? "Desafio Encerrado" : "5x5 Encerrado";
            pauseForPitchBeat(
              st,
              `<span class="callout-tag">GOL DE OURO!</span><strong>${activeShooter.player.name}</strong><span>${ggTag} · ${activeShotLabel}</span>`,
              "callout-goal",
              1200,
              ovrDiff,
              null
            );
          } else {
            pauseForPitchBeat(
              st,
              `<span class="callout-tag">GOOOL!</span><strong>${activeShooter.player.name}</strong><span>${st.userScore} x ${st.oppScore} · ${activeShotLabel}</span>`,
              "callout-goal",
              1500,
              ovrDiff,
              doKickoffReset
            );
          }
        };

        state.tournament.pendingNetFlightFinish = finishGoalNetEntry;
        state.tournament.netFlightTimer = setTimeout(() => {
          finishGoalNetEntry(false);
        }, netFlightMs);

        return true;
      }

      // Cenário de DEFESA: efeito limpo de defesa dissipando o chute + goleiro arrastado levemente para trás!
      pitch.interceptTweens = [];
      curGkNode.x = Math.max(4.5, Math.min(95.5, duelX));
      curGkNode.y = Math.max(9, Math.min(91, duelY));
      commitSaveOutcome();
      const canCorner = !pitch.is5v5 && (activeIsHissatsu || Math.random() < 0.16);
      if (canCorner && Math.random() < 0.24 && triggerCornerKickRestart(st, pitch, curAttIsUser, shotGoalY, curGkNode, ovrDiff, gkPick.move ? gkMoveName : null, Boolean(skipRestart || nowInstant), Boolean(activeIsHissatsu))) {
        return true;
      }
      const dragDir = curAttIsUser ? 1 : -1;
      const dragToX = Math.max(4.8, Math.min(95.2, curGkNode.x + dragDir * 2.6));
      if (!nowInstant && !skipRestart && Math.abs(dragToX - curGkNode.x) > 0.2) {
        pitch.pushTweens = pitch.pushTweens || [];
        pitch.pushTweens.push({
          node: curGkNode,
          fromX: curGkNode.x,
          fromY: curGkNode.y,
          toX: dragToX,
          toY: curGkNode.y,
          start: performance.now(),
          duration: 360
        });
        if (typeof spawnPitchVfx === "function") spawnPitchVfx(pitch, "dust", curGkNode.x, curGkNode.y + 1.2);
      } else {
        curGkNode.x = dragToX;
      }
      pitch.ballSide = curAttIsUser ? "opp" : "user";
      pitch.ballMode = "CARRIED";
      pitch.carrierUid = curGkNode.uid;
      pitch.chaserUid = null;
      pitch.challengerUid = null;
      pitch.holdBallPos = null;
      curGkNode.carryTime = 0;
      curGkNode.decisionTimer = 0.4;
      curGkNode.duelCooldown = 1.8;
      if (activeShooter) {
        activeShooter.vx = (activeShooter.vx || 0) * 0.2;
        activeShooter.vy = (activeShooter.vy || 0) * 0.2;
      }
      pitch.ballX = duelX;
      pitch.ballY = duelY;
      pitch.ballZ = 0;
      pitch.ballVz = 0;
      if (typeof startBallControlRoll === "function" && !nowInstant && !skipRestart) {
        startBallControlRoll(pitch, curGkNode, 150);
      } else {
        const gkFoot = typeof getNodeFootPos === "function" ? getNodeFootPos(pitch, curGkNode, { neutral: true }) : { x: dragToX, y: curGkNode.y };
        pitch.ballFlight = null;
        pitch.ballX = gkFoot.x;
        pitch.ballY = gkFoot.y;
      }
      pitch.passTrail = null;
      recomputePitchTargets(pitch);

      triggerSaveImplosion(pitch, curGkNode.x, curGkNode.y);
      if (typeof triggerGkSaveWinFx === "function") {
        triggerGkSaveWinFx(pitch, curGkNode, gkPick.move ? gkMoveName : "Defesa");
      }
      if (typeof triggerNodeAnim === "function") triggerNodeAnim(curGkNode, "dive", 460);
      if (typeof spawnPitchVfx === "function") spawnPitchVfx(pitch, "save", curGkNode.x, curGkNode.y);
      if (typeof triggerPitchCameraFx === "function") triggerPitchCameraFx(pitch, "shake-light");
      if (gkPick.move) showNodeBadge(pitch, curGkNode.uid, gkMoveName, "badge-save", 1650, "GK");
      syncLivePitchDOM(st);

      if (skipRestart || nowInstant) {
        return false;
      }

      pauseForPitchBeat(st, "", "", 620, ovrDiff, null);
      return true;
    };

    const launchClashModal = (skipModal = false) => {
      state.tournament.shotFlightTimer = null;
      state.tournament.pendingShotFlightFinish = null;

      if (skipModal || forceInstant || state.simSpeed !== 1) {
        pitch.gkClashActive = null;
        applyShotImpact();
        onShotModalClosed(true);
        syncLivePitchDOM(st);
        handleMinuteEndBoundaries(st, ovrDiff);
        return true;
      }

      // Duelo dramático no campo: bola girando nas luvas do goleiro com raios e aura dos dois!
      pitch.interceptTweens = [];
      curGkNode.x = Math.max(4.5, Math.min(95.5, duelX));
      curGkNode.y = Math.max(9, Math.min(91, duelY));
      curGkNode._facingLeft = curAttIsUser ? !Boolean(pitch.sidesSwapped) : Boolean(pitch.sidesSwapped);
      const clashMs = activeIsHissatsu || gkPick.move ? 1350 : 680;
      pitch.ballMode = "GK_CLASH";
      pitch.ballFlight = null;
      pitch.gkClashActive = {
        gkUid: curGkNode.uid,
        x: curGkNode.x,
        y: curGkNode.y,
        attIsUser: curAttIsUser,
        elem: activeShooter?.player?.element || "Fogo",
        isSpecialShot: Boolean(activeIsHissatsu),
        isGkHands: true
      };
      if (gkPick.move) {
        showNodeBadge(pitch, curGkNode.uid, gkMoveName, "badge-save", clashMs + 700, "GK");
      }
      if (typeof triggerGkClashFx === "function") {
        triggerGkClashFx(pitch, curGkNode, gkPick.move ? gkMoveName : "Defesa", activeShooter?.player?.element || "Fogo", clashMs, {
          shotSpecial: Boolean(activeIsHissatsu),
          defSpecial: Boolean(gkPick.move)
        });
      }
      const curDefTeamNodes = curAttIsUser ? (pitch.oppNodes || []) : (pitch.userNodes || []);
      const coopGk = ENABLE_COOP_SKILL_CHOREO && gkPick.move
        ? evaluateCoopMoveSupport(gkPick.move, "GK", curGkNode, curDefTeamNodes, pitch, false)
        : { partners: [] };
      const coopGkTargets = ENABLE_COOP_SKILL_CHOREO && coopGk.partners.length >= 1
        ? attachCoopWallFreeze(
            pitch,
            "GK",
            curGkNode,
            coopGk.partners,
            curGkNode.x,
            curGkNode.y,
            curAttIsUser ? -1 : 1,
            gkMoveName,
            clashMs,
            curGkNode._facingLeft
          )
        : [];
      if (typeof triggerNodeAnim === "function") {
        triggerNodeAnim(curGkNode, "clash", clashMs);
        coopGkTargets.forEach((pt) => triggerNodeAnim(pt.node, "clash", clashMs));
      }
      if (typeof triggerPitchCameraFx === "function") {
        triggerPitchCameraFx(pitch, "clash-rumble", clashMs);
      }
      if (typeof playSfx === "function") {
        if (activeIsHissatsu || gkPick.move) {
          playSfx("clash_power", { elem: gkPick.move ? curGkNode?.player?.element : activeShooter?.player?.element });
        } else {
          playSfx("block_stop");
        }
      }
      pitch.ticker = `${st.minute}' ⚡ ${curGkNode.player.name} (${gkMoveName}) tenta segurar 【${activeShotLabel}】!`;
      syncLivePitchDOM(st);
      if (!state.tournament.pitchRafId) startPitchRafLoop(st);

      let clashDone = false;
      const finishGkClash = (skipDelay = false) => {
        if (clashDone) return;
        clashDone = true;
        state.tournament.pendingShotFlightFinish = null;
        if (state.tournament.shotFlightTimer) {
          clearTimeout(state.tournament.shotFlightTimer);
          state.tournament.shotFlightTimer = null;
        }
        pitch.gkClashActive = null;
        if (pitch.coopFreeze?.cat === "GK") pitch.coopFreeze = null;
        if (st.finished) return;
        const beatOwned = onShotModalClosed(Boolean(skipDelay || state.simSpeed !== 1));
        syncLivePitchDOM(st);
        if (!beatOwned && !handleMinuteEndBoundaries(st, ovrDiff) && st.running && !st.finished) {
          startMatchInterval();
        }
      };

      state.tournament.pendingShotFlightFinish = finishGkClash;
      state.tournament.shotFlightTimer = setTimeout(() => {
        finishGkClash(false);
      }, clashMs);
      return true;
    };

    if (instantMode) {
      return launchClashModal();
    }

    // Em velocidade normal (1x): o chute viaja visivelmente pelo campo até o goleiro!
    // Apenas quando chega perto dele abre-se a cena/modal das técnicas e o resultado.
    if (state.tournament.timerId) {
      clearInterval(state.tournament.timerId);
      state.tournament.timerId = null;
    }
    state.tournament.pendingShotFlightFinish = launchClashModal;
    state.tournament.shotFlightTimer = setTimeout(() => {
      launchClashModal();
    }, Math.max(50, flightMs - 40));
    return true;
  };

  // Verifica possibilidade de CHAIN SHOT por um companheiro posicionado na linha do chute!
  const maybeChainAndResolveGk = (
    activeShooter,
    activeShotLabel,
    activeIsHissatsu,
    effectiveShotScore,
    fromX,
    fromY,
    curAttIsUser,
    curAttNodes,
    curGkNode,
    curDefSupport,
    curGoalX,
    curGoalY,
    weakenedByBlocker,
    specialContext = null,
    forceInstant = false,
    trailOrigin = null,
    isContinuation = false
  ) => {
    const gkElem = curGkNode?.player?.element;
    const shooterDisadv =
      activeShooter.player?.element && gkElem && ELEMENT_ADVANTAGE[gkElem] === activeShooter.player.element;

    const stamThChain = typeof getStaminaBandThresholds === "function" ? getStaminaBandThresholds() : { green: 70, chainMin: 48 };
    const chainCandidates = (curAttNodes || [])
      .filter((n) => n.uid !== activeShooter.uid && n.role !== "GK" && !n.sentOff && (n.staggerTimer || 0) <= 0 && n.stamina >= stamThChain.chainMin)
      .map((n) => {
        const proj = projectPointOnSegment(n.x, n.y, fromX, fromY, curGoalX, curGoalY);
        const chainPick = getNodeChainShotMove(n);
        return { node: n, proj, chainPick };
      })
      .filter(
        (x) =>
          Boolean(x.chainPick) &&
          x.proj.dist <= 9.5 &&
          x.proj.t >= 0.12 &&
          x.proj.t <= 0.82 &&
          Math.hypot(x.proj.x - fromX, x.proj.y - fromY) >= 4.0 &&
          (curAttIsUser ? x.proj.x <= 87.5 : x.proj.x >= 12.5)
      )
      .sort((a, b) => a.proj.t - b.proj.t);

    if (chainCandidates.length > 0 && !specialContext?.isChain) {
      const chosen = chainCandidates[0];
      const chainNode = chosen.node;
      const cPick = chosen.chainPick;
      const chainX = chosen.proj.x;
      const chainY = chosen.proj.y;
      const cElem = chainNode.player?.element;
      const chainBetterVsGk =
        cElem &&
        gkElem &&
        (ELEMENT_ADVANTAGE[cElem] === gkElem || ELEMENT_ADVANTAGE[gkElem] !== cElem);

      const chainPairAff =
        curAttIsUser && !pitch.is5v5 && typeof getPairAffinityEntry === "function"
          ? getPairAffinityEntry(activeShooter.player, chainNode.player)
          : null;
      const chainAffLv = chainPairAff?.level || 0;

      const ccLvl = curAttIsUser && !pitch.is5v5 ? getStorySafePrepBonus("chainCoopLvl", 0) : 0;
      let willProb = 0.40 + ([0, 0.08, 0.16, 0.24][chainAffLv] || 0) + ([0, 0.10, 0.20, 0.30][ccLvl] || 0);
      if (cPick.isCanonicalChain) willProb += 0.22;
      if (shooterDisadv && chainBetterVsGk) willProb += 0.22;
      if (isLongShotPlay) willProb += 0.16;
      if (chainNode.stamina < stamThChain.green - 8) willProb -= 0.16;
      if (curAttIsUser) {
        const intMode = getTactics().intensity;
        if (intMode === "low") willProb -= 0.35;
        else if (intMode === "high") willProb += 0.25;
      }

      if (Math.random() < Math.max(0.08, Math.min(0.92, willProb))) {
        // Chain Shot aceito! Cansa bastante o 2º jogador (+14 extra já incluído em cPick.cost) e aumenta muito a força
        spendStamina(chainNode, cPick.cost);
        const ovrBoost = Math.max(0, (chainNode.effOvr - 75) * 0.15);
        const affChainBoost = [0, 0.5, 1.1, 1.8][chainAffLv] || 0;
        const chainBuffBoost = [0, 0.6, 1.2, 1.8][ccLvl] || 0;
        const chainPowerBoost = 4.8 + ovrBoost + cPick.bonus + affChainBoost + chainBuffBoost;
        if (typeof isBetaMode === "function" && isBetaMode() && curAttIsUser && !pitch.is5v5 && typeof addPairAffinityPoints === "function") {
          addPairAffinityPoints(activeShooter.player, chainNode.player, 12, "chains");
        }
        pitch.synergyLinkFx = {
          fromUid: activeShooter.uid,
          toUids: [chainNode.uid],
          color: "#facc15",
          start: performance.now(),
          duration: 1800
        };
        const elemUpgrade = Math.max(
          0,
          getElementEdge(cElem, gkElem) - getElementEdge(activeShooter.player?.element, gkElem)
        ) * 0.8;
        const chainedScore = effectiveShotScore + chainPowerBoost + elemUpgrade;
        const combinedMove = `${activeShotLabel} ➔ ${cPick.move}`;
        const nextCtx = {
          ...(specialContext || {}),
          isChain: true,
          chainInitiator: activeShooter
        };

        const chainInstant = forceInstant || state.simSpeed !== 1;
        const tOriginX = trailOrigin ? trailOrigin.x : fromX;
        const tOriginY = trailOrigin ? trailOrigin.y : fromY;
        const chainOrigin = { x: tOriginX, y: tOriginY };

        pitch.ballMode = "SHOT_FLIGHT";
        pitch.carrierUid = null;
        pitch.challengerUid = chainNode.uid;
        pitch.holdBallPos = { x: chainX, y: chainY };

        const leg1Dist = Math.hypot(chainX - fromX, chainY - fromY);
        const leg1Ms = computeShotFlightMs(leg1Dist, isContinuation, chainInstant);
        startBallFlight(pitch, fromX, fromY, chainX, chainY, leg1Ms, 0, "SHOT", "#facc15", {
          trailOriginX: tOriginX,
          trailOriginY: tOriginY,
          linear: isContinuation,
          fromZ: Math.max(0.14, Number(pitch.ballZ) || 0.20),
          toZ: 0.30
        });
        startNodeInterceptTween(pitch, chainNode, chainX, chainY, Math.round(leg1Ms * 0.86), chainInstant);
        showNodeBadge(pitch, chainNode.uid, `⚡ Chute em Cadeia! • ${cPick.move}`, "badge-chain", 1600, "SH");
        pitch.ticker = `${st.minute}' CHUTE EM CADEIA! ${activeShooter.player.name} encadeou com ${chainNode.player.name} (${cPick.move})!`;
        prependNarrationLine(
          st,
          "nar-shot",
          `${st.minute}' [Chute em Cadeia] ${activeShooter.player.name} (【${activeShotLabel}】) encadeou com ${chainNode.player.name} (【${cPick.move}】) — chute com força amplificada!`,
          { name: activeShooter.player.name, sprite: activeShooter.player.sprite, side: activeShooter.side },
          { name: chainNode.player.name, sprite: chainNode.player.sprite, side: chainNode.side },
          "SH"
        );
        syncLivePitchDOM(st);

        if (chainInstant) {
          return resolveAgainstGk(
            chainNode,
            combinedMove,
            true,
            chainedScore,
            chainX,
            chainY,
            curAttIsUser,
            curGkNode,
            curDefSupport,
            curGoalX,
            curGoalY,
            weakenedByBlocker,
            nextCtx,
            true,
            chainOrigin,
            true
          );
        }

        pauseForPitchBeat(st, "", "", leg1Ms, ovrDiff, (skipRestart) => {
          pitch.interceptTweens = [];
          chainNode.x = Math.max(8, Math.min(92, chainX));
          chainNode.y = Math.max(9, Math.min(91, chainY));
          if (skipRestart || state.simSpeed !== 1 || st.finished) {
            resolveAgainstGk(
              chainNode,
              combinedMove,
              true,
              chainedScore,
              chainX,
              chainY,
              curAttIsUser,
              curGkNode,
              curDefSupport,
              curGoalX,
              curGoalY,
              weakenedByBlocker,
              nextCtx,
              true,
              chainOrigin,
              true
            );
            return;
          }

          // Freeze-frame de Chute em Cadeia com banner anime e destaque nos 2 jogadores
          const chainFreezeMs = 920;
          const chainFaceLeft = curAttIsUser ? Boolean(pitch.sidesSwapped) : !Boolean(pitch.sidesSwapped);
          chainNode._facingLeft = chainFaceLeft;
          activeShooter._facingLeft = chainFaceLeft;
          pitch.ballMode = "HOLD";
          pitch.carrierUid = null;
          pitch.ballFlight = null;
          pitch.holdBallPos = { x: chainX, y: chainY };
          pitch.ballX = chainX;
          pitch.ballY = chainY;
          pitch.ballZ = 0.30;
          pitch.coopFreeze = {
            start: performance.now(),
            duration: chainFreezeMs,
            shooterUid: chainNode.uid,
            partnerUids: [activeShooter.uid],
            targetX: chainX,
            targetY: chainY,
            moveName: combinedMove,
            casterLabel: `${activeShooter.player.name} ➔ ${chainNode.player.name}`,
            side: chainNode.side,
            cat: "SH",
            tier: "CHAIN",
            elem: cElem
          };
          pitch.synergyLinkFx = {
            fromUid: activeShooter.uid,
            toUids: [chainNode.uid],
            color: "#facc15",
            start: performance.now(),
            duration: chainFreezeMs + 280
          };
          if (typeof triggerNodeAnim === "function") triggerNodeAnim(chainNode, "kick_windup", chainFreezeMs);
          if (typeof playSfx === "function") playSfx("ui_click");
          if (state.tournament.timerId) {
            clearInterval(state.tournament.timerId);
            state.tournament.timerId = null;
          }
          syncLivePitchDOM(st);
          if (!state.tournament.pitchRafId) startPitchRafLoop(st);

          let chainFreezeDone = false;
          const finishChainFreeze = (skipNow = false) => {
            if (chainFreezeDone) return;
            chainFreezeDone = true;
            state.tournament.pendingShotFlightFinish = null;
            if (state.tournament.shotFlightTimer) {
              clearTimeout(state.tournament.shotFlightTimer);
              state.tournament.shotFlightTimer = null;
            }
            pitch.coopFreeze = null;
            pitch.holdBallPos = null;
            if (st.finished) return;
            if (!skipNow && state.simSpeed === 1) {
              if (typeof triggerNodeJump === "function") triggerNodeJump(chainNode, 0.90, 0.56);
              if (typeof triggerNodeAnim === "function") triggerNodeAnim(chainNode, "flip", 420);
              if (typeof spawnPitchVfx === "function") spawnPitchVfx(pitch, "kick", chainX, chainY, { color: "#facc15", big: true });
            }
            resolveAgainstGk(
              chainNode,
              combinedMove,
              true,
              chainedScore,
              chainX,
              chainY,
              curAttIsUser,
              curGkNode,
              curDefSupport,
              curGoalX,
              curGoalY,
              weakenedByBlocker,
              nextCtx,
              Boolean(skipNow || state.simSpeed !== 1),
              chainOrigin,
              true
            );
          };

          state.tournament.pendingShotFlightFinish = finishChainFreeze;
          state.tournament.shotFlightTimer = setTimeout(() => {
            finishChainFreeze(false);
          }, chainFreezeMs);
        });
        return true;
      }
    }

    return resolveAgainstGk(
      activeShooter,
      activeShotLabel,
      activeIsHissatsu,
      effectiveShotScore,
      fromX,
      fromY,
      curAttIsUser,
      curGkNode,
      curDefSupport,
      curGoalX,
      curGoalY,
      weakenedByBlocker,
      specialContext,
      forceInstant,
      trailOrigin,
      isContinuation
    );
  };

  const executeShotPhase = (forceGatherInstant = false) => {
  // Verifica interceptadores na linha do chute: 1) Counter Shot, 2) Bloqueio de zaga
  const pathEnemies = origDefNodes
    .filter((n) => n.role !== "GK" && !n.sentOff && (n.staggerTimer || 0) <= 0)
    .map((n) => {
      const proj = projectPointOnSegment(n.x, n.y, shotOriginX, shotOriginY, origGoalX, origGoalY);
      return {
        node: n,
        proj,
        distLine: proj.dist,
        distShooter: Math.hypot(proj.x - shotOriginX, proj.y - shotOriginY),
        distGoal: Math.hypot(proj.x - origGoalX, proj.y - origGoalY)
      };
    })
    .filter(
      (b) =>
        b.distLine <= 8.5 &&
        b.proj.t >= 0.04 &&
        b.proj.t <= 0.88 &&
        b.distShooter >= 1.8 &&
        (origAttIsUser ? b.proj.x <= 88.0 : b.proj.x >= 12.0)
    )
    .sort((a, b) => a.proj.t - b.proj.t);

  // 1) COUNTER SHOT (se algum jogador na trajetória tiver técnica de contra-chute)
  const counterCandEntry = pathEnemies
    .map((e) => ({ entry: e, cPick: getNodeCounterShotMove(e.node) }))
    .find((x) => x.cPick);

  const counterBaseProb = counterCandEntry ? (counterCandEntry.cPick.isShCounter ? 0.44 : 0.25) : 0;
  const userCounterLvl = !origAttIsUser ? getStorySafePrepBonus("counterShotLvl", 0) : 0;
  const counterTriggerProb = counterBaseProb + ([0, 0.12, 0.24, 0.35][userCounterLvl] || 0);

  if (!pitch.challengeMeta && counterCandEntry && Math.random() < Math.min(0.85, counterTriggerProb)) {
    const counterNode = counterCandEntry.entry.node;
    const cPick = counterCandEntry.cPick;
    spendStamina(counterNode, cPick.cost);

    const counterLvlBonus = [0, 1.0, 2.0, 3.2][userCounterLvl] || 0;
    const counterDuelScore =
      calcNodeDuelScore(counterNode, defSupport, shooterNode?.player?.element, cPick.isShCounter ? "SH" : "DF") + cPick.bonus + counterLvlBonus;
    const counterWinProb = logisticWinProb(counterDuelScore, baseShotScore, -0.3, 0.22, 0.78);
    const counterSuccess = Math.random() < counterWinProb;

    const duelX = counterCandEntry.entry.proj.x;
    const duelY = counterCandEntry.entry.proj.y;
    pitch.ballMode = "SHOT_FLIGHT";
    pitch.carrierUid = null;
    pitch.challengerUid = counterNode.uid;
    pitch.holdBallPos = { x: duelX, y: duelY };
    pitch.lastClashMinute = st.minute;

    const cFlightMs = computeShotFlightMs(Math.hypot(duelX - shotOriginX, duelY - shotOriginY), false, state.simSpeed !== 1);
    startBallFlight(pitch, shotOriginX, shotOriginY, duelX, duelY, cFlightMs, 0, "SHOT", "#38bdf8", {
      trailOriginX: shotOriginX,
      trailOriginY: shotOriginY,
      linear: false,
      isSpecial: Boolean(shotInfo.isHissatsu),
      elem: shooterNode.player?.element || "Fogo",
      fromZ: Math.max(0.14, Number(pitch.ballZ) || 0.20),
      toZ: 0.30
    });
    triggerShotTeamAnim(shooterNode, shotInfo.isHissatsu, coopShot.partners);
    if (shotInfo.isHissatsu) showNodeBadge(pitch, shooterNode.uid, shotInfo.label, "badge-shot", 1500, "SH");
    startNodeInterceptTween(pitch, counterNode, duelX, duelY, Math.round(cFlightMs * 0.88), state.simSpeed !== 1);
    showNodeBadge(pitch, counterNode.uid, `🔄 Contra-Chute!`, "badge-counter", 1400, cPick.isShCounter ? "SH" : "DF");
    pitch.ticker = `${st.minute}' CONTRA-CHUTE! ${counterNode.player.name} tenta rebater ${shotInfo.label} com ${cPick.move}!`;
    syncLivePitchDOM(st);

    const applyCounterImpact = () => {
      pitch.interceptTweens = [];
      counterNode.x = Math.max(8, Math.min(92, duelX));
      counterNode.y = Math.max(9, Math.min(91, duelY));
      if (counterSuccess) {
        counterNode.duelCooldown = 1.2;
        pitch.ballSide = origAttIsUser ? "opp" : "user";
        if (!origAttIsUser) {
          pitch.stats.userShots++;
          recordUserPlayerStat(pitch, counterNode, "shots", 1);
        } else {
          pitch.stats.oppShots++;
        }
        showNodeBadge(pitch, counterNode.uid, `CONTRA-CHUTE! • ${cPick.move}`, "badge-counter", 1600, "SH");
        pitch.ticker = `${st.minute}' CONTRA-CHUTE! ${counterNode.player.name} devolveu com 【${cPick.move}】!`;
        prependNarrationLine(
          st,
          "nar-shot",
          `${st.minute}' [Contra-Chute!] ${counterNode.player.name} rebateu 【${shotInfo.label}】 de ${shooterNode.player.name} de volta com 【${cPick.move}】!`,
          { name: counterNode.player.name, sprite: counterNode.player.sprite, side: counterNode.side },
          { name: shooterNode.player.name, sprite: shooterNode.player.sprite, side: shooterNode.side },
          "SH"
        );
      } else {
        counterNode.staggerTimer = 0.95;
        counterNode.duelCooldown = 1.35;
        pushNodeOffShotRay(pitch, counterNode, origGoalX - shotOriginX, origGoalY - shotOriginY, 3.0, 260);
        showPitchBadge(pitch, duelX, duelY, "Contra-chute falhou!", "badge-shot", 850, "SH");
        prependNarrationLine(
          st,
          "nar-shot",
          `${st.minute}' [Contra-Chute Superado] ${counterNode.player.name} tentou rebater com 【${cPick.move}】, mas 【${shotInfo.label}】 de ${shooterNode.player.name} furou!`,
          { name: shooterNode.player.name, sprite: shooterNode.player.sprite, side: shooterNode.side },
          { name: counterNode.player.name, sprite: counterNode.player.sprite, side: counterNode.side },
          "SH"
        );
      }
    };

    const onCounterModalClosed = (skipRestart = false) => {
      if (counterSuccess) {
        const retAttIsUser = !origAttIsUser;
        const retAttNodes = retAttIsUser ? pitch.userNodes : pitch.oppNodes;
        const retDefNodes = retAttIsUser ? pitch.oppNodes : pitch.userNodes;
        const retGkNode = retDefNodes.find((n) => n.role === "GK") || retDefNodes[0];
        const retGoal = pickShotGoalTarget(duelX, duelY, retAttIsUser);
        const returnScore = Math.max(baseShotScore, counterDuelScore) + 3.2;

        return maybeChainAndResolveGk(
          counterNode,
          cPick.move,
          true,
          returnScore,
          duelX,
          duelY,
          retAttIsUser,
          retAttNodes,
          retGkNode,
          attSupport,
          retGoal.goalX,
          retGoal.goalY,
          false,
          { isCounter: true },
          skipRestart,
          { x: duelX, y: duelY },
          false
        );
      }

      const weakenedScore = baseShotScore - 3.2;
      return maybeChainAndResolveGk(
        shooterNode,
        shotInfo.label,
        shotInfo.isHissatsu,
        weakenedScore,
        duelX,
        duelY,
        origAttIsUser,
        origAttNodes,
        origGkNode,
        defSupport,
        origGoalX,
        origGoalY,
        true,
        null,
        skipRestart,
        origTrailOrigin,
        true
      );
    };

    const launchCounterModal = (skipModal = false) => {
      state.tournament.shotFlightTimer = null;
      state.tournament.pendingShotFlightFinish = null;
      if (skipModal || state.simSpeed !== 1) {
        pitch.gkClashActive = null;
        applyCounterImpact();
        const beatOwned = onCounterModalClosed(true);
        syncLivePitchDOM(st);
        if (!beatOwned) handleMinuteEndBoundaries(st, ovrDiff);
        return;
      }
      // Duelo dramático de poder no contra-chute antes de devolver ou quebrar!
      const clashMs = 820;
      counterNode.x = duelX;
      counterNode.y = duelY;
      counterNode._facingLeft = origAttIsUser ? !Boolean(pitch.sidesSwapped) : Boolean(pitch.sidesSwapped);
      pitch.ballMode = "GK_CLASH";
      pitch.ballFlight = null;
      pitch.gkClashActive = {
        gkUid: counterNode.uid,
        x: counterNode.x,
        y: counterNode.y,
        attIsUser: origAttIsUser,
        elem: shooterNode.player?.element || "Fogo",
        isSpecialShot: Boolean(shotInfo.isHissatsu),
        isGkHands: false
      };
      showNodeBadge(pitch, counterNode.uid, cPick.move, "badge-counter", clashMs + 650, "SH");
      if (typeof triggerGkClashFx === "function") {
        triggerGkClashFx(pitch, counterNode, cPick.move, shooterNode.player?.element || "Fogo", clashMs, {
          shotSpecial: Boolean(shotInfo.isHissatsu),
          defSpecial: true
        });
      }
      if (typeof triggerNodeAnim === "function") triggerNodeAnim(counterNode, "clash", clashMs);
      if (typeof triggerPitchCameraFx === "function") triggerPitchCameraFx(pitch, "clash-rumble", clashMs);
      if (typeof playSfx === "function") playSfx("clash_power", { elem: counterNode?.player?.element });
      syncLivePitchDOM(st);
      if (!state.tournament.pitchRafId) startPitchRafLoop(st);

      let clashDone = false;
      const finishCounterClash = (instantFinish = false) => {
        if (clashDone) return;
        clashDone = true;
        if (state.tournament.shotFlightTimer) {
          clearTimeout(state.tournament.shotFlightTimer);
          state.tournament.shotFlightTimer = null;
        }
        state.tournament.pendingShotFlightFinish = null;
        pitch.gkClashActive = null;
        if (st.finished) return;
        if (!instantFinish && state.simSpeed === 1) {
          if (counterSuccess) {
            if (typeof triggerGkSaveWinFx === "function") triggerGkSaveWinFx(pitch, counterNode, cPick.move);
            if (typeof triggerNodeAnim === "function") triggerNodeAnim(counterNode, "flip", 520);
            if (typeof spawnPitchVfx === "function") spawnPitchVfx(pitch, "kick", duelX, duelY, { color: "#38bdf8", big: true });
            if (typeof playSfx === "function") playSfx("special_save", { elem: counterNode?.player?.element });
          } else {
            if (typeof triggerGkBreakFx === "function") triggerGkBreakFx(pitch, counterNode, cPick.move);
            if (typeof triggerNodeAnim === "function") triggerNodeAnim(counterNode, "knockdown", 850);
            if (typeof playSfx === "function") playSfx("guard_break", { elem: counterNode?.player?.element });
          }
        }
        applyCounterImpact();
        const beatOwned = onCounterModalClosed(instantFinish);
        syncLivePitchDOM(st);
        if (!beatOwned && !handleMinuteEndBoundaries(st, ovrDiff) && st.running && !st.finished) {
          startMatchInterval();
        }
      };

      state.tournament.pendingShotFlightFinish = () => finishCounterClash(true);
      state.tournament.shotFlightTimer = setTimeout(() => {
        finishCounterClash(false);
      }, clashMs);
    };

    if (forceGatherInstant || state.simSpeed !== 1) {
      launchCounterModal(true);
      return;
    }
    if (state.tournament.timerId) {
      clearInterval(state.tournament.timerId);
      state.tournament.timerId = null;
    }
    state.tournament.pendingShotFlightFinish = launchCounterModal;
    state.tournament.shotFlightTimer = setTimeout(() => {
      launchCounterModal(false);
    }, Math.max(50, cFlightMs - 30));
    return;
  }

  // 2) BLOQUEIO DE CHUTE (prioriza jogadores com técnica de DF na linha do chute)
  const blockerChoice = selectShotBlockerEntry(pathEnemies);

  if (!blockerChoice) {
    maybeChainAndResolveGk(
      shooterNode,
      shotInfo.label,
      shotInfo.isHissatsu,
      baseShotScore,
      shotOriginX,
      shotOriginY,
      origAttIsUser,
      origAttNodes,
      origGkNode,
      defSupport,
      origGoalX,
      origGoalY,
      false,
      null,
      Boolean(forceGatherInstant),
      origTrailOrigin,
      false
    );
    return;
  }

  // Etapa 1: Jogador na linha do chute entra na frente e tenta bloquear!
  const blockerEntry = blockerChoice.entry;
  const blockerNode = blockerEntry.node;
  const blockPick = blockerChoice.blockPick;
  const blockMoveName =
    blockPick.move || (blockPick.exhausted ? "Bloqueio sem técnica (sem energia)" : "Bloqueio de Corpo");
  const blockRoleLabel = blockerNode.role === "DF" ? "ZAGA • BLOQUEIO" : "BLOQUEIO";
  const blockNarTag = blockerNode.role === "DF" ? "[Bloqueio da Zaga]" : "[Bloqueio]";
  const coopBlock = blockPick.move
    ? evaluateCoopMoveSupport(blockPick.move, "DF", blockerNode, origDefNodes, pitch, true)
    : { partners: [], bonusScore: 0, summaryTag: "" };
  applyCoopStaminaCost(blockerNode, blockPick.cost, coopBlock.partners);

  const wallSupportBonus = blockerChoice.laneCount >= 2 && blockerChoice.hasDfTech ? 1.2 : 0;
  const blockerStopScore =
    calcNodeDuelScore(blockerNode, defSupport, shooterNode?.player?.element, "DF") +
    blockPick.duelBonus +
    wallSupportBonus +
    (coopBlock.bonusScore || 0);
  const passBlockerProb = logisticWinProb(baseShotScore, blockerStopScore, -1.6, 0.38, 0.80);
  const passedBlocker = Math.random() < passBlockerProb;

  const duelX = blockerEntry.proj.x;
  const duelY = blockerEntry.proj.y;
  pitch.ballMode = "SHOT_FLIGHT";
  pitch.carrierUid = null;
  pitch.challengerUid = blockerNode.uid;
  pitch.holdBallPos = { x: duelX, y: duelY };
  pitch.lastClashMinute = st.minute;

  const blockFlightMs = computeShotFlightMs(Math.hypot(duelX - shotOriginX, duelY - shotOriginY), false, state.simSpeed !== 1);
  startBallFlight(pitch, shotOriginX, shotOriginY, duelX, duelY, blockFlightMs, 0, "SHOT", "#f97316", {
    trailOriginX: shotOriginX,
    trailOriginY: shotOriginY,
    linear: false,
    isSpecial: Boolean(shotInfo.isHissatsu),
    elem: shooterNode.player?.element || "Fogo",
    fromZ: Math.max(0.14, Number(pitch.ballZ) || 0.20),
    toZ: 0.30
  });
  triggerShotTeamAnim(shooterNode, shotInfo.isHissatsu, coopShot.partners);
  if (shotInfo.isHissatsu && typeof triggerPitchCameraFx === "function") {
    triggerPitchCameraFx(pitch, "zoom-punch");
  }
  startNodeInterceptTween(pitch, blockerNode, duelX, duelY, Math.round(blockFlightMs * 0.88), state.simSpeed !== 1);
  if (shotInfo.isHissatsu) showNodeBadge(pitch, shooterNode.uid, shotInfo.label, "badge-shot", 1500, "SH");
  pitch.ticker = `${st.minute}' CHUTE! ${shooterNode.player.name} (${shotInfo.label}) enfrenta bloqueio de ${blockerNode.player.name}!`;
  syncLivePitchDOM(st);

  const applyBlockerImpact = () => {
    pitch.interceptTweens = [];
    blockerNode.x = Math.max(8, Math.min(92, duelX));
    blockerNode.y = Math.max(9, Math.min(91, duelY));
    if (!passedBlocker) {
      pitch.ballSide = origAttIsUser ? "opp" : "user";
      pitch.ballMode = "CARRIED";
      pitch.carrierUid = blockerNode.uid;
      pitch.challengerUid = null;
      pitch.holdBallPos = null;
      blockerNode.carryTime = 0;
      blockerNode.decisionTimer = 0.35;
      blockerNode.duelCooldown = 1.25;
      pitch.ballX = duelX;
      pitch.ballY = duelY;
      pitch.ballZ = 0;
      pitch.ballVz = 0;
      if (typeof startBallControlRoll === "function") {
        startBallControlRoll(pitch, blockerNode, 185);
      } else {
        const blkFoot = typeof getNodeFootPos === "function" ? getNodeFootPos(pitch, blockerNode, { neutral: true }) : { x: blockerNode.x, y: blockerNode.y };
        pitch.ballFlight = null;
        pitch.ballX = blkFoot.x;
        pitch.ballY = blkFoot.y;
      }
      pitch.passTrail = null;
      if (state.simSpeed !== 1) {
        triggerSaveImplosion(pitch, duelX, duelY);
        triggerStealShockwave(pitch, blockerNode.x, blockerNode.y, blockerNode.uid, shooterNode?.uid || null, "INTERCEPT");
      }
      if (typeof triggerNodeAnim === "function") {
        triggerNodeAnim(blockerNode, Math.random() < 0.55 ? "body_check" : "steal_stand", 420);
      }
      if (typeof spawnPitchVfx === "function") spawnPitchVfx(pitch, "steal_poke", blockerNode.x, blockerNode.y);
      if (typeof triggerPitchCameraFx === "function") triggerPitchCameraFx(pitch, "shake-light");
      showPitchBadge(pitch, blockerNode.x, blockerNode.y, blockMoveName, "badge-steal", 1000, "DF");

      if (!origAttIsUser) {
        pitch.stats.userSteals++;
        pitch.stats.userBlocks = (pitch.stats.userBlocks || 0) + 1;
        triggerCatenaccioCounterIfActive(pitch);
        recordUserPlayerStat(pitch, blockerNode, "blocks", 1);
      } else {
        pitch.catenaccioCounterTimer = 0;
      }
      const blkDisplay = blockPick.move ? `【${blockMoveName}】` : blockMoveName.toLowerCase();
      const shotDisplayBlk = shotInfo.isHissatsu ? `【${shotInfo.label}】` : shotInfo.label.toLowerCase();
      pitch.ticker = `${st.minute}' ${blockerNode.player.name} bloqueou o chute de ${shooterNode.player.name}!`;
      prependNarrationLine(
        st,
        "nar-steal",
        `${st.minute}' ${blockNarTag} ${blockerNode.player.name} entrou na frente com ${blkDisplay} e bloqueou ${shotDisplayBlk} de ${shooterNode.player.name}!`,
        { name: blockerNode.player.name, sprite: blockerNode.player.sprite, side: blockerNode.side },
        { name: shooterNode.player.name, sprite: shooterNode.player.sprite, side: shooterNode.side },
        "DF"
      );
    } else {
      blockerNode.staggerTimer = 0.95;
      blockerNode.duelCooldown = 1.35;
      pushNodeOffShotRay(pitch, blockerNode, origGoalX - shotOriginX, origGoalY - shotOriginY, 3.0, 260);
      showPitchBadge(pitch, duelX, duelY, "Desviou (-Força)", "badge-shot", 850, "DF");
      const blkDisplay = blockPick.move ? `【${blockMoveName}】` : blockMoveName.toLowerCase();
      const shotDisplayBlk = shotInfo.isHissatsu ? `【${shotInfo.label}】` : shotInfo.label.toLowerCase();
      pitch.ticker = `${st.minute}' ${shooterNode.player.name} furou o bloqueio de ${blockerNode.player.name} — bola vai para o gol!`;
      prependNarrationLine(
        st,
        "nar-shot",
        `${st.minute}' [Bloqueio Parcial] ${blockerNode.player.name} tentou travar ${shotDisplayBlk} com ${blkDisplay} — o chute perdeu força, mas passou para ${origGkNode.player.name}!`,
        { name: shooterNode.player.name, sprite: shooterNode.player.sprite, side: shooterNode.side },
        { name: blockerNode.player.name, sprite: blockerNode.player.sprite, side: blockerNode.side },
        "DF"
      );
    }
  };

  const onBlockerModalClosed = (skipRestart = false) => {
    if (!passedBlocker) {
      if (typeof playSfx === "function") playSfx("near_miss");
      if (state.simSpeed === 1) {
        triggerSaveImplosion(pitch, pitch.ballX, pitch.ballY);
        triggerStealShockwave(pitch, blockerNode.x, blockerNode.y, blockerNode.uid, shooterNode?.uid || null, "INTERCEPT");
      }
      showNodeBadge(pitch, blockerNode.uid, `Bloqueou • ${blockMoveName}`, "badge-steal", 1100, "DF");
      if (skipRestart || state.simSpeed !== 1) return false;
      pauseForPitchBeat(st, "", "", 780, ovrDiff, null);
      return true;
    }

    // Chute passou pelo defensor mantendo a mesma linha para o gol -> pode virar Chute em Cadeia ou ir direto ao goleiro!
    const weakenedScore = baseShotScore - 5.2;
    return maybeChainAndResolveGk(
      shooterNode,
      shotInfo.label,
      shotInfo.isHissatsu,
      weakenedScore,
      duelX,
      duelY,
      origAttIsUser,
      origAttNodes,
      origGkNode,
      defSupport,
      origGoalX,
      origGoalY,
      true,
      null,
      skipRestart,
      origTrailOrigin,
      true
    );
  };

  const launchBlockerModal = (skipModal = false) => {
    state.tournament.shotFlightTimer = null;
    state.tournament.pendingShotFlightFinish = null;
    if (skipModal || state.simSpeed !== 1) {
      pitch.gkClashActive = null;
      applyBlockerImpact();
      const beatOwned = onBlockerModalClosed(true);
      syncLivePitchDOM(st);
      if (!beatOwned) handleMinuteEndBoundaries(st, ovrDiff);
      return;
    }
    // Duelo dramático de poder no bloqueio com variação elemental!
    const clashMs = (blockPick.move || shotInfo.isHissatsu) ? 1050 : 560;
    blockerNode.x = duelX;
    blockerNode.y = duelY;
    blockerNode._facingLeft = origAttIsUser ? !Boolean(pitch.sidesSwapped) : Boolean(pitch.sidesSwapped);
    pitch.ballMode = "GK_CLASH";
    pitch.ballFlight = null;
    pitch.gkClashActive = {
      gkUid: blockerNode.uid,
      x: blockerNode.x,
      y: blockerNode.y,
      attIsUser: origAttIsUser,
      elem: shooterNode.player?.element || "Fogo",
      isSpecialShot: Boolean(shotInfo.isHissatsu),
      isGkHands: false
    };
    if (blockPick.move) {
      showNodeBadge(pitch, blockerNode.uid, blockMoveName, "badge-steal", clashMs + 650, "DF");
    }
    if (typeof triggerGkClashFx === "function") {
      triggerGkClashFx(pitch, blockerNode, blockPick.move ? blockMoveName : "Bloqueio", shooterNode.player?.element || "Fogo", clashMs, {
        shotSpecial: Boolean(shotInfo.isHissatsu),
        defSpecial: Boolean(blockPick.move)
      });
    }
    const coopBlkTargets = ENABLE_COOP_SKILL_CHOREO && blockPick.move && coopBlock?.partners?.length >= 1
      ? attachCoopWallFreeze(
          pitch,
          "DF",
          blockerNode,
          coopBlock.partners,
          blockerNode.x,
          blockerNode.y,
          origAttIsUser ? -1 : 1,
          blockMoveName,
          clashMs,
          blockerNode._facingLeft
        )
      : [];
    if (typeof triggerNodeAnim === "function") {
      triggerNodeAnim(blockerNode, "clash", clashMs);
      if (coopBlkTargets.length > 0) {
        coopBlkTargets.forEach((pt) => triggerNodeAnim(pt.node, "clash", clashMs));
      } else if (coopBlock && Array.isArray(coopBlock.partners)) {
        coopBlock.partners.forEach((p) => {
          const pn = p?.node || p;
          if (pn && pn.uid) triggerNodeAnim(pn, "clash", clashMs);
        });
      }
    }
    if (typeof triggerPitchCameraFx === "function") triggerPitchCameraFx(pitch, "clash-rumble", clashMs);
    if (typeof playSfx === "function") {
      if (blockPick.move || shotInfo.isHissatsu) {
        playSfx("clash_power", { elem: blockPick.move ? blockerNode?.player?.element : shooterNode?.player?.element });
      } else {
        playSfx("block_stop");
      }
    }
    syncLivePitchDOM(st);
    if (!state.tournament.pitchRafId) startPitchRafLoop(st);

    let clashDone = false;
    const finishBlockerClash = (instantFinish = false) => {
      if (clashDone) return;
      clashDone = true;
      if (state.tournament.shotFlightTimer) {
        clearTimeout(state.tournament.shotFlightTimer);
        state.tournament.shotFlightTimer = null;
      }
      state.tournament.pendingShotFlightFinish = null;
      pitch.gkClashActive = null;
      if (pitch.coopFreeze?.cat === "DF") pitch.coopFreeze = null;
      if (st.finished) return;
      let shouldDragBlocker = false;
      if (!instantFinish && state.simSpeed === 1) {
        if (passedBlocker) {
          if (typeof triggerGkBreakFx === "function") {
            triggerGkBreakFx(pitch, blockerNode, blockPick.move ? blockMoveName : "Bloqueio");
          }
          if (typeof triggerNodeAnim === "function") triggerNodeAnim(blockerNode, "knockdown", 850);
          if ((blockPick.move || shotInfo.isHissatsu) && typeof playSfx === "function") {
            playSfx("guard_break", { elem: blockerNode?.player?.element });
          }
        } else {
          if (typeof triggerGkSaveWinFx === "function") {
            triggerGkSaveWinFx(pitch, blockerNode, blockPick.move ? blockMoveName : "Bloqueio");
          }
          if (typeof playSfx === "function") {
            playSfx(blockPick.move ? "special_save" : "block_stop", { elem: blockerNode?.player?.element });
          }
          shouldDragBlocker = true;
          if (typeof spawnPitchVfx === "function") {
            spawnPitchVfx(pitch, "dust", blockerNode.x, blockerNode.y, { color: "rgba(255,255,255,0.75)", big: false });
          }
        }
      }
      applyBlockerImpact();
      const beatOwned = onBlockerModalClosed(instantFinish);
      if (shouldDragBlocker) {
        const pushDirX = origAttIsUser ? 1 : -1;
        const dragX = Math.max(4, Math.min(96, blockerNode.x + pushDirX * 2.2));
        if (!pitch.pushTweens) pitch.pushTweens = [];
        pitch.pushTweens.push({
          node: blockerNode,
          fromX: blockerNode.x,
          fromY: blockerNode.y,
          toX: dragX,
          toY: blockerNode.y,
          start: performance.now(),
          duration: 320
        });
      }
      syncLivePitchDOM(st);
      if (!beatOwned && !handleMinuteEndBoundaries(st, ovrDiff) && st.running && !st.finished) {
        startMatchInterval();
      }
    };

    state.tournament.pendingShotFlightFinish = () => finishBlockerClash(true);
    state.tournament.shotFlightTimer = setTimeout(() => {
      finishBlockerClash(false);
    }, clashMs);
  };

  if (forceGatherInstant || state.simSpeed !== 1) {
    launchBlockerModal(true);
    return;
  }
  if (state.tournament.timerId) {
    clearInterval(state.tournament.timerId);
    state.tournament.timerId = null;
  }
  state.tournament.pendingShotFlightFinish = launchBlockerModal;
  state.tournament.shotFlightTimer = setTimeout(() => {
    launchBlockerModal(false);
  }, Math.max(50, blockFlightMs - 30));
  };

  const hasAnimeShotCutIn = Boolean(betaShotFx && shotInfo.isHissatsu && state.simSpeed === 1);
  if (hasAnimeShotCutIn) {
    const isCoopShot = partnerTargets.length >= 1;
    const gatherMs = isCoopShot ? 840 : 720;
    const faceLeftDir = origAttIsUser ? Boolean(pitch.sidesSwapped) : !Boolean(pitch.sidesSwapped);
    pitch.ballMode = "HOLD";
    pitch.carrierUid = shooterNode.uid;
    pitch.challengerUid = null;
    pitch.ballX = shotOriginX;
    pitch.ballY = shotOriginY;
    pitch.holdBallPos = { x: shotOriginX, y: shotOriginY };
    pitch.ballFlight = null;
    pitch.passTrail = null;
    pitch.lastClashMinute = st.minute;

    shooterNode._facingLeft = faceLeftDir;
    let sumX = shooterNode.x;
    let sumY = shooterNode.y;
    let cnt = 1;
    partnerTargets.forEach((pt) => {
      pt.node._facingLeft = faceLeftDir;
      startNodeInterceptTween(pitch, pt.node, pt.tx, pt.ty, 320, false);
      sumX += pt.tx;
      sumY += pt.ty;
      cnt++;
    });
    const focusX = Math.max(8, Math.min(92, sumX / cnt));
    const focusY = Math.max(10, Math.min(90, sumY / cnt));

    if (typeof triggerNodeAnim === "function") {
      triggerNodeAnim(shooterNode, "kick_windup", gatherMs + 140);
      partnerTargets.forEach((pt) => triggerNodeAnim(pt.node, "kick_windup", gatherMs + 140));
    }

    const partnerNamesArr = coopShot.partners.map((p) => p.node?.player?.name).filter(Boolean);
    const casterLabel = [shooterNode.player.name, ...partnerNamesArr].join(" & ");
    const shotTier = coopShot.partners.length >= 2 ? "TRIO" : coopShot.partners.length === 1 ? "DUPLA" : "SOLO";
    pitch.coopFreeze = {
      start: performance.now(),
      duration: gatherMs,
      shooterUid: shooterNode.uid,
      partnerUids: coopShot.partners.map((p) => p.node?.uid).filter(Boolean),
      targetX: focusX,
      targetY: focusY,
      moveName: shotInfo.label,
      casterLabel,
      side: shooterNode.side,
      tier: shotTier,
      elem: shooterNode.player?.element || "Fogo"
    };
    pitch.ticker = isCoopShot
      ? `${st.minute}' ⚡ ${casterLabel} se juntam para 【${shotInfo.label}】!`
      : `${st.minute}' ⚡ ${shooterNode.player.name} prepara 【${shotInfo.label}】!`;
    if (state.tournament.timerId) {
      clearInterval(state.tournament.timerId);
      state.tournament.timerId = null;
    }
    syncLivePitchDOM(st);
    if (!state.tournament.pitchRafId) startPitchRafLoop(st);

    let gatherFired = false;
    const finishCoopGather = (skipDelay = false) => {
      if (gatherFired) return;
      gatherFired = true;
      state.tournament.pendingShotFlightFinish = null;
      if (state.tournament.shotFlightTimer) {
        clearTimeout(state.tournament.shotFlightTimer);
        state.tournament.shotFlightTimer = null;
      }
      pitch.coopFreeze = null;
      if (st.finished) return;
      if (skipDelay) {
        pitch.interceptTweens = [];
        partnerTargets.forEach((pt) => {
          pt.node.x = pt.tx;
          pt.node.y = pt.ty;
        });
      }
      if (shooterNode._animState === "kick_windup") {
        shooterNode._animState = "";
        shooterNode._animUntil = 0;
      }
      partnerTargets.forEach((pt) => {
        if (pt.node._animState === "kick_windup") {
          pt.node._animState = "";
          pt.node._animUntil = 0;
        }
      });
      let releaseFired = false;
      const releaseShotToGk = (skipNow = false) => {
        if (releaseFired) return;
        releaseFired = true;
        state.tournament.pendingShotFlightFinish = null;
        if (state.tournament.shotFlightTimer) {
          clearTimeout(state.tournament.shotFlightTimer);
          state.tournament.shotFlightTimer = null;
        }
        pitch.kickStrikeFx = null;
        if (st.finished) return;
        if (!strikeFxPlayed && (isAirLaunch || hasCoopGather)) {
          triggerNodeJump(shooterNode, 0.92, 0.56);
          partnerTargets.forEach((pt) => triggerNodeJump(pt.node, 0.92, 0.58));
        }
        executeShotPhase(Boolean(skipNow));
      };

      if (skipDelay || state.simSpeed !== 1) {
        releaseShotToGk(true);
        return;
      }

      // Beat 2 (in one motion): salto girando para cima + chute com rastro em meia-lua + som único de chute
      const strikeBeatMs = 155;
      const strikeElem = shooterNode.player?.element || "Fogo";
      const strikeColor =
        strikeElem === "Vento" ? "#38bdf8" :
        strikeElem === "Floresta" ? "#4ade80" :
        strikeElem === "Montanha" ? "#facc15" : "#fb923c";
      strikeFxPlayed = true;
      shooterNode._facingLeft = faceLeftDir;
      pitch.ballMode = "HOLD";
      pitch.carrierUid = shooterNode.uid;
      pitch.ballX = shotOriginX;
      pitch.ballY = shotOriginY;
      pitch.holdBallPos = { x: shotOriginX, y: shotOriginY };
      pitch.kickStrikeFx = {
        start: performance.now(),
        duration: strikeBeatMs + 80,
        targetX: focusX,
        targetY: focusY
      };
      if (typeof triggerNodeJump === "function") {
        triggerNodeJump(shooterNode, 0.88, 0.60);
        partnerTargets.forEach((pt) => triggerNodeJump(pt.node, 0.86, 0.62));
      }
      if (typeof triggerNodeAnim === "function") {
        triggerNodeAnim(shooterNode, "flip", 600);
        partnerTargets.forEach((pt) => {
          pt.node._facingLeft = faceLeftDir;
          triggerNodeAnim(pt.node, "flip", 600);
        });
      }
      if (typeof spawnPitchVfx === "function") {
        spawnPitchVfx(pitch, "kick", shotOriginX, shotOriginY, { color: strikeColor, big: true });
        partnerTargets.forEach((pt) => {
          spawnPitchVfx(pitch, "kick", pt.node.x, pt.node.y, { color: strikeColor, big: false });
        });
      }
      if (partnerTargets.length >= 1) {
        pitch.synergyLinkFx = {
          fromUid: shooterNode.uid,
          toUids: partnerTargets.map((pt) => pt.node?.uid).filter(Boolean),
          color: strikeColor,
          start: performance.now(),
          duration: 620
        };
      }
      if (typeof triggerPitchCameraFx === "function") {
        triggerPitchCameraFx(pitch, "zoom-punch", 300);
      }
      if (typeof playSfx === "function") {
        playSfx("hissatsu", { elem: strikeElem });
      }
      syncLivePitchDOM(st);
      if (!state.tournament.pitchRafId) startPitchRafLoop(st);

      state.tournament.pendingShotFlightFinish = releaseShotToGk;
      state.tournament.shotFlightTimer = setTimeout(() => {
        releaseShotToGk(false);
      }, strikeBeatMs);
    };
    state.tournament.pendingShotFlightFinish = finishCoopGather;
    state.tournament.shotFlightTimer = setTimeout(() => {
      finishCoopGather(false);
    }, gatherMs);
    return;
  }

  if (hasCoopGather) {
    partnerTargets.forEach((pt) => {
      pt.node.x = pt.tx;
      pt.node.y = pt.ty;
    });
    triggerNodeJump(shooterNode, 0.92, 0.56);
    partnerTargets.forEach((pt) => triggerNodeJump(pt.node, 0.92, 0.58));
  }
  executeShotPhase(false);
}

function stepContinuousPhysics(st, pitch, dt) {
  if (!st || !pitch || st.finished || !st.running || st.inMatchPenalty) return;
  ensureMatchSupport(st, pitch);
  const { userTeamSupport, oppTeamSupport, ovrDiff } = pitch.matchSupport;

  pitch.simTime += dt;
  pitch.minuteFloat += dt * 1.45;
  pitch.matchMinute = st.minute || 0;
  pitch.userScore = st.userScore || 0;
  pitch.oppScore = st.oppScore || 0;
  if (pitch._prevBallSide !== pitch.ballSide) {
    pitch.ownHalfPassStreak = 0;
    pitch._prevBallSide = pitch.ballSide;
  }
  if ((pitch.foulCooldown || 0) > 0) pitch.foulCooldown = Math.max(0, pitch.foulCooldown - dt);

  const allNodes = [...pitch.userNodes, ...pitch.oppNodes];
  const sideHasActiveKeshin = {
    user: (pitch.userNodes || []).some((x) => x.keshinState === "ACTIVE"),
    opp: (pitch.oppNodes || []).some((x) => x.keshinState === "ACTIVE")
  };
  allNodes.forEach((n) => {
    if (n.duelCooldown > 0) n.duelCooldown = Math.max(0, n.duelCooldown - dt);
    if (n.staggerTimer > 0) n.staggerTimer = Math.max(0, n.staggerTimer - dt);
    if ((n._proxCheckTimer || 0) > 0) n._proxCheckTimer = Math.max(0, n._proxCheckTimer - dt);

    const kSurgeLvl = n.side === "user" && !pitch.is5v5 ? getStorySafePrepBonus("keshinSurgeLvl", 0) : 0;
    const hasKCharm = typeof hasPlayerEquippedItem === "function" && hasPlayerEquippedItem(n.player, "keshin_charm");

    // KESHIN DINÂMICA: 1x por jogo, jogador decide quando invocar (nunca em esforço Baixo!), fica forte e depois cansa!
    if (n.keshinState === "ACTIVE") {
      n.keshinTimer = Math.max(0, (n.keshinTimer || 0) - dt);
      const isStoryKeshin = typeof isStoryBrasfootEnergyActive === "function" && isStoryBrasfootEnergyActive();
      if (n.keshinTimer <= 0) {
        n.keshinState = "EXHAUSTED";
        const baseExhaust = isStoryKeshin ? 10 : ([18, 15, 12, 9][kSurgeLvl] || 9);
        const exhaustCost = Math.max(4, baseExhaust - (hasKCharm ? 3 : 0));
        n.stamina = Math.max(isStoryKeshin ? 15 : 25, n.stamina - exhaustCost);
        showNodeBadge(pitch, n.uid, "Exausto (Pós-Keshin)", "badge-lost", 1500);
        prependNarrationLine(
          st,
          "nar-steal",
          `${st.minute}' [Fim da Incorporação] A aura de ${n.player.name} (${n.player.keshin?.name || "Keshin"}) se dissipou — o desgaste bateu forte!`,
          { name: n.player.name, sprite: n.player.sprite, side: n.side },
          null,
          "BALL"
        );
      }
    } else if (n.player?.keshin && !n.keshinUsed && n.stamina >= (typeof getStaminaBandThresholds === "function" ? getStaminaBandThresholds().keshinWakeMin : 38) && !pitch.justKickedOff && !sideHasActiveKeshin[n.side]) {
      const blockedByLowEffort = n.side === "user" && !pitch.is5v5 && getTactics().intensity === "low";
      if (!blockedByLowEffort) {
        const isCarrying = pitch.ballMode === "CARRIED" && pitch.carrierUid === n.uid;
        const nTr = n.tacticalRole || n.role;
        const inAttackHalf = n.side === "user" ? n.x >= 50 : n.x <= 50;
        const inStrikeZone = n.side === "user" ? n.x >= 56 : n.x <= 44;
        const oppThreatening =
          pitch.ballSide !== n.side &&
          ((n.side === "user" && (pitch.ballX || 50) <= 36) || (n.side === "opp" && (pitch.ballX || 50) >= 64));
        const isTrailing = n.side === "user" ? (st.userScore || 0) < (st.oppScore || 0) : (st.oppScore || 0) < (st.userScore || 0);
        const isCloseMatch = Math.abs((st.userScore || 0) - (st.oppScore || 0)) <= 1;
        const prof = typeof getNodePersonality === "function" ? getNodePersonality(n) : { ego: 0.5, combativeness: 0.5, archetype: "" };
        const isAttackerRole = n.role === "FW" || nTr === "AM" || nTr === "WING" || nTr === "ST";
        const isStopperRole = n.role === "GK" || nTr === "CB" || nTr === "LIB" || nTr === "DM" || n.role === "DF";
        const isPlaymakerRole = n.role === "MF" || prof.archetype === "ESTRATEGISTA";
        const allowEarly = (isCarrying && inAttackHalf) || isTrailing;
        const isBigMoment =
          (st.minute >= 10 || allowEarly) &&
          ((isCarrying && ((isAttackerRole && inStrikeZone) || inAttackHalf)) ||
            (isStopperRole && oppThreatening && st.minute >= 10) ||
            (isPlaymakerRole && st.minute >= 32 && isCloseMatch) ||
            (st.minute >= 52 && isCloseMatch));

        if (isBigMoment) {
          const intBoost = n.side === "user" && !pitch.is5v5 && getTactics().intensity === "high" ? 1.45 : 1.0;
          const keshinItemMul =
            (n.side === "user" && !pitch.is5v5 ? ([1, 1.25, 1.50, 1.75][kSurgeLvl] || 1) : 1) *
            (hasKCharm ? 1.45 : 1.0);
          const baseRate =
            isCarrying && isAttackerRole && inStrikeZone
              ? 0.48
              : isCarrying && inAttackHalf
              ? 0.40
              : isStopperRole && oppThreatening
              ? 0.28
              : isPlaymakerRole && st.minute >= 32 && isCloseMatch
              ? 0.14
              : 0.06;
          const triggerChance = baseRate * (0.75 + (prof.ego + prof.combativeness) * 0.35) * intBoost * keshinItemMul * dt;
          if (Math.random() < triggerChance) {
            n.keshinUsed = true;
            n.keshinState = "ACTIVE";
            n.keshinTimer = 13.0; // ~18–20 minutos de jogo em aura flamejante!
            sideHasActiveKeshin[n.side] = true;
            const kName = n.player.keshin.name || "Incorporação";
            showNodeBadge(pitch, n.uid, `🔥 ${kName}!`, "badge-keshin", 2000);
            pitch.ticker = `${st.minute}' 🔥 ${n.player.name} invocou 【${kName}】! Aura azul-violeta em chamas!`;
            prependNarrationLine(
              st,
              "nar-dribble",
              `${st.minute}' 🔥 [Incorporação!] ${n.player.name} despertou 【${kName}】! Envolto em chamas azul-violeta, seus atributos dispararam!`,
              { name: n.player.name, sprite: n.player.sprite, side: n.side },
              null,
              n.role === "GK" ? "GK" : n.role === "DF" ? "DF" : "SH"
            );
            syncLivePitchDOM(st);
          }
        }
      }
    }
  });

  // TESTE BETA: Despertares em Campo (Nova Técnica ou Espírito Guerreiro via InaZap)
  if (!pitch.is5v5 && typeof isBetaMode === "function" && isBetaMode()) {
    if (!st.betaMatchStats) {
      st.betaMatchStats = {
        disobediences: 0,
        feudSnubs: 0,
        honoredPromises: 0,
        brokenPromises: 0,
        ballHogIncident: null,
        breakthroughs: []
      };
    }
    if (!Array.isArray(st.betaMatchStats.breakthroughs)) st.betaMatchStats.breakthroughs = [];
    const quests = state.tournament?.pendingMatchQuests;
    if (Array.isArray(quests) && quests.length > 0 && !pitch.justKickedOff) {
      quests.forEach((q) => {
        if (!q || q.completed) return;
        const n = (pitch.userNodes || []).find((un) => un.player?.id === q.playerId);
        if (!n || !n.player) return;
        const isCarrying = pitch.ballMode === "CARRIED" && pitch.carrierUid === n.uid;
        if (q.kind === "LEARN_MOVE" && q.moveName && st.minute >= 16 && (isCarrying || st.minute >= 38)) {
          q.completed = true;
          const cat = ["SH", "OF", "DF", "GK"].includes(q.cat)
            ? q.cat
            : n.role === "GK" ? "GK" : n.role === "DF" ? "DF" : n.role === "MF" ? "OF" : "SH";
          if (typeof learnPlayerMove === "function") {
            learnPlayerMove(n.player, q.moveName, cat, { source: "chat", role: n.role, front: true });
          } else {
            if (!n.player.moves) n.player.moves = {};
            if (!Array.isArray(n.player.moves[cat])) n.player.moves[cat] = [];
            if (!n.player.moves[cat].includes(q.moveName)) {
              n.player.moves[cat].unshift(q.moveName);
            }
          }
          n.player.bonusPower = (n.player.bonusPower || 0) + (q.boostPower || 8);
          if (typeof calcIndividualPlayerPower === "function") {
            n.indivPower = calcIndividualPlayerPower(n.player, n.role, n.level || getPlayerLevel(n.player));
          }
          const squadPlayer = Object.values(state.squad || {}).find((sp) => sp && sp.id === q.playerId);
          if (squadPlayer && squadPlayer !== n.player) {
            if (typeof learnPlayerMove === "function") {
              learnPlayerMove(squadPlayer, q.moveName, cat, { source: "chat", role: squadPlayer.pos, front: true });
            } else {
              if (!squadPlayer.moves) squadPlayer.moves = {};
              if (!Array.isArray(squadPlayer.moves[cat])) squadPlayer.moves[cat] = [];
              if (!squadPlayer.moves[cat].includes(q.moveName)) {
                squadPlayer.moves[cat].unshift(q.moveName);
              }
            }
            squadPlayer.bonusPower = (squadPlayer.bonusPower || 0) + (q.boostPower || 8);
          }
          st.betaMatchStats.breakthroughs.push({
            kind: "LEARN_MOVE",
            playerId: n.player.id,
            playerName: n.player.name,
            name: q.moveName,
            cat,
            minute: st.minute
          });
          showNodeBadge(pitch, n.uid, `⚡ Despertou ${q.moveName}!`, "badge-keshin", 2200);
          pitch.ticker = `${st.minute}' ⚡ [Despertar!] ${n.player.name} dominou e lançou 【${q.moveName}】 em campo!`;
          prependNarrationLine(
            st,
            "nar-dribble",
            `${st.minute}' ⚡ [Superação!] Depois de treinar no limite, ${n.player.name} finalmente despertou 【${q.moveName}】 no meio da partida!`,
            { name: n.player.name, sprite: n.player.sprite, side: n.side },
            null,
            cat
          );
          syncLivePitchDOM(st);
          if (typeof playSfx === "function") playSfx("level_up");
        } else if (
          q.kind === "AWAKEN_KESHIN" &&
          q.keshin &&
          st.minute >= 18 &&
          !n.player.keshin &&
          !sideHasActiveKeshin.user &&
          (isCarrying || st.minute >= 40)
        ) {
          q.completed = true;
          const kObj = { ...q.keshin };
          if (!kObj.icon && typeof UI === "object" && UI) {
            kObj.icon = UI[kObj.iconKey] || UI.keshinIcon || "";
          }
          n.player.keshin = kObj;
          const squadPlayer = Object.values(state.squad || {}).find((sp) => sp && sp.id === q.playerId);
          if (squadPlayer) squadPlayer.keshin = { ...kObj };
          if (typeof purgeCompletedKeshinProgress === "function") {
            purgeCompletedKeshinProgress(state.storyRun);
          }
          n.keshinUsed = true;
          n.keshinState = "ACTIVE";
          n.keshinTimer = 14.0;
          sideHasActiveKeshin.user = true;
          st.betaMatchStats.breakthroughs.push({
            kind: "AWAKEN_KESHIN",
            playerId: n.player.id,
            playerName: n.player.name,
            name: kObj.name,
            cat: kObj.moveCat || n.role,
            minute: st.minute
          });
          showNodeBadge(pitch, n.uid, `🔥 ${kObj.name}!`, "badge-keshin", 2400);
          pitch.ticker = `${st.minute}' 🔥 [DESPERTAR KESHIN!] ${n.player.name} invocou 【${kObj.name}】!`;
          prependNarrationLine(
            st,
            "nar-dribble",
            `${st.minute}' 🔥 [Incorporação!] Sob pressão total, ${n.player.name} rompeu seus limites e despertou 【${kObj.name}】!`,
            { name: n.player.name, sprite: n.player.sprite, side: n.side },
            null,
            kObj.moveCat || (n.role === "GK" ? "GK" : n.role === "DF" ? "DF" : "SH")
          );
          syncLivePitchDOM(st);
          if (typeof playSfx === "function") playSfx("level_up");
        }
      });
    }

    // Despertar Orgânico de Espírito Guerreiro (Força de Vontade em campo, sem depender de treino especial!)
    if (!sideHasActiveKeshin.user && !pitch._organicKeshinAwakened && !pitch.justKickedOff && getTactics().intensity !== "low") {
      const isTrailing = (st.userScore || 0) < (st.oppScore || 0);
      const isTight = Math.abs((st.userScore || 0) - (st.oppScore || 0)) <= 1;
      const oppDanger = pitch.ballSide !== "user" && (pitch.ballX || 50) <= 35;
      for (const n of (pitch.userNodes || [])) {
        if (!n?.player || n.player.keshin || n.keshinUsed || n.stamina < 30) continue;
        const baseOvr = Number(n.player.ovr) || 75;
        const fullNm = String(n.player.fullName || n.player.name || "").toLowerCase();
        const isCanonicalOwner =
          typeof CHARACTER_CANONICAL_KESHINS !== "undefined" &&
          CHARACTER_CANONICAL_KESHINS.some((c) => fullNm.includes(c.match));
        const pid = String(n.player.id || n.player.name);
        const trainProg = Number(state.storyRun?.trainingProgress?.keshin?.[pid]) || 0;
        if (baseOvr < 86 && !isCanonicalOwner && trainProg < 60) continue;

        const isCarrying = pitch.ballMode === "CARRIED" && pitch.carrierUid === n.uid;
        const inAttack = n.x >= 50;
        const isWillpowerMoment =
          (st.minute >= 20 || (isTrailing && st.minute >= 12)) &&
          (
            (isCarrying && inAttack) ||
            ((n.role === "GK" || n.role === "DF") && oppDanger) ||
            (isTrailing && st.minute >= 50) ||
            (isTight && st.minute >= 62)
          );
        if (!isWillpowerMoment) continue;

        const ovrMul = Math.max(0.55, 0.75 + Math.max(0, baseOvr - 85) * 0.14);
        const canonMul = isCanonicalOwner ? 1.55 : 1.0;
        const trainMul = trainProg >= 75 ? 2.4 : trainProg >= 60 ? 1.65 : 1.0;
        const clutchMul = isTrailing ? 1.7 : (st.minute >= 65 && isTight ? 1.35 : 1.0);
        const charmMul =
          typeof hasPlayerEquippedItem === "function" && hasPlayerEquippedItem(n.player, "keshin_charm")
            ? 1.45
            : 1.0;
        const intMul = getTactics().intensity === "high" ? 1.3 : 1.0;
        const friendlyMul = st.isStoryFriendly ? 0.85 : 1.0;
        const wakeChance = 0.0085 * ovrMul * canonMul * trainMul * clutchMul * charmMul * intMul * friendlyMul * dt;
        if (Math.random() < wakeChance) {
          const usedKeshins = new Set([
            ...Object.values(state.squad || {}).map((sp) => sp?.keshin?.name).filter(Boolean),
            ...(state.storyRun?.bench || []).map((bp) => bp?.keshin?.name).filter(Boolean),
            ...(pitch.userNodes || []).map((un) => un?.player?.keshin?.name).filter(Boolean)
          ]);
          const kObj =
            typeof pickCanonicalKeshinForPlayer === "function"
              ? pickCanonicalKeshinForPlayer(n.player, n.role || n.player.pos || "MF", usedKeshins, null)
              : null;
          if (!kObj) continue;

          n.player.keshin = { ...kObj };
          const squadPlayer = Object.values(state.squad || {}).find((sp) => sp && sp.id === n.player.id);
          if (squadPlayer) squadPlayer.keshin = { ...kObj };
          if (typeof purgeCompletedKeshinProgress === "function") {
            purgeCompletedKeshinProgress(state.storyRun);
          }
          n.keshinUsed = true;
          n.keshinState = "ACTIVE";
          n.keshinTimer = 14.0;
          sideHasActiveKeshin.user = true;
          pitch._organicKeshinAwakened = true;

          if (Array.isArray(quests)) {
            quests.forEach((pq) => {
              if (pq && !pq.completed && pq.kind === "AWAKEN_KESHIN" && pq.playerId === n.player.id) {
                pq.completed = true;
              }
            });
          }
          st.betaMatchStats.breakthroughs.push({
            kind: "AWAKEN_KESHIN",
            organic: true,
            inFriendly: Boolean(st.isStoryFriendly),
            playerId: n.player.id,
            playerName: n.player.name,
            name: kObj.name,
            cat: kObj.moveCat || n.role,
            minute: st.minute
          });
          showNodeBadge(pitch, n.uid, `🔥 ${kObj.name}!`, "badge-keshin", 2400);
          pitch.ticker = `${st.minute}' 🔥 [FORÇA DE VONTADE!] ${n.player.name} despertou 【${kObj.name}】!`;
          const organicLine = st.isStoryFriendly
            ? `${st.minute}' 🔥 [FORÇA DE VONTADE!] Mesmo no amistoso, a vontade de vencer de ${n.player.name} falou mais alto e despertou 【${kObj.name}】 em campo!`
            : isTrailing
            ? `${st.minute}' 🔥 [FORÇA DE VONTADE!] Recusando aceitar a derrota, ${n.player.name} levou o espírito ao limite e despertou 【${kObj.name}】!`
            : `${st.minute}' 🔥 [FORÇA DE VONTADE!] No momento decisivo, ${n.player.name} rompeu seus limites sozinho e despertou 【${kObj.name}】!`;
          prependNarrationLine(
            st,
            "nar-dribble",
            organicLine,
            { name: n.player.name, sprite: n.player.sprite, side: n.side },
            null,
            kObj.moveCat || (n.role === "GK" ? "GK" : n.role === "DF" ? "DF" : "SH")
          );
          syncLivePitchDOM(st);
          if (typeof playSfx === "function") playSfx("level_up");
          break;
        }
      }
    }
  }

  // Timers da Tática Especial (Hissatsu Tactic)
  if ((pitch.hissatsuTacticTimer || 0) > 0) {
    pitch.hissatsuTacticTimer = Math.max(0, pitch.hissatsuTacticTimer - dt);
    if (pitch.hissatsuTacticTimer <= 0) {
      const endedTactic = HISSATSU_TACTICS_CATALOG?.[pitch.activeHissatsuTacticId];
      pitch.activeHissatsuTacticId = null;
      if (endedTactic) {
        pitch.ticker = `${st.minute}' Tática Especial 【${endedTactic.name}】 encerrada.`;
      }
      syncLivePitchDOM(st);
    }
  }
  if ((pitch.catenaccioCounterTimer || 0) > 0) {
    pitch.catenaccioCounterTimer = Math.max(0, pitch.catenaccioCounterTimer - dt);
  }

  // Decaimento de timers de aura, voleio e passe de sintonia
  allNodes.forEach((n) => {
    if ((n.captainPassBuffTimer || 0) > 0) n.captainPassBuffTimer = Math.max(0, n.captainPassBuffTimer - dt);
    if ((n.crossVolleyTimer || 0) > 0) n.crossVolleyTimer = Math.max(0, n.crossVolleyTimer - dt);
    if ((n.synergyPassBuffTimer || 0) > 0) n.synergyPassBuffTimer = Math.max(0, n.synergyPassBuffTimer - dt);
  });

  if (pitch.coopFreeze) {
    const nowCf = performance.now();
    if (nowCf < pitch.coopFreeze.start + pitch.coopFreeze.duration) {
      // Freeze-frame cinematográfico: o resto do campo congela enquanto a Dupla/Trio converge!
      return;
    }
    pitch.coopFreeze = null;
  }
  if (pitch.airAction) {
    const actor = findPitchNode(pitch, pitch.airAction.actorUid);
    pitch.airAction.timer -= dt;
    if (actor) {
      actor.vx = 0;
      actor.vy = 0;
      const targetX = actor.x + (actor._facingLeft ? -0.9 : 0.9);
      const targetY = actor.y;
      const targetZ = pitch.airAction.ballZ;
      const prog = Math.max(0, Math.min(1, 1 - pitch.airAction.timer / Math.max(0.01, pitch.airAction.total)));
      const blend = Math.min(1, prog / 0.42);
      const ease = 1 - Math.pow(1 - blend, 2);
      const fBX = Number.isFinite(pitch.airAction.fromBallX) ? pitch.airAction.fromBallX : targetX;
      const fBY = Number.isFinite(pitch.airAction.fromBallY) ? pitch.airAction.fromBallY : targetY;
      const fBZ = Number.isFinite(pitch.airAction.fromBallZ) ? pitch.airAction.fromBallZ : targetZ;
      pitch.ballX = fBX + (targetX - fBX) * ease;
      pitch.ballY = fBY + (targetY - fBY) * ease;
      pitch.ballZ = fBZ + (targetZ - fBZ) * ease;
    }
    if (pitch.airAction.timer > 0) {
      return;
    }
    const releaseFn = pitch.airAction.onRelease;
    pitch.airAction = null;
    if (typeof releaseFn === "function") releaseFn();
    return;
  }
  pitch.ballSpinDeg = ((pitch.ballSpinDeg || 0) + (pitch.ballSpinVel || 0) * dt) % 360;
  if (pitch.ballMode === "CARRIED" && !pitch.ballFlight) {
    if ((pitch.ballZ || 0) > 0) {
      pitch.ballZ = Math.max(0, pitch.ballZ - dt * 2.15);
      pitch.ballVz = 0;
    }
    const cCarrier = findPitchNode(pitch, pitch.carrierUid);
    const cSpd = cCarrier ? Math.hypot(cCarrier.vx || 0, cCarrier.vy || 0) : 0;
    const dirSign = (cCarrier?.side || pitch.ballSide) === "user" ? 1 : -1;
    pitch.ballSpinVel = cSpd > 0.5 ? dirSign * Math.min(340, 110 + cSpd * 11) : (pitch.ballSpinVel || 0) * Math.exp(-5 * dt);
  }

  // Avança minutos do relógio (com mini-acréscimo +1'..+3' se lance perigoso acontecer no limite!) e recupera energia fora da posse
  if ((pitch.stoppageTicks || 0) > 0 && pitch.stoppageBoundaryMin && !isPlayThreateningBoundary(st)) {
    // Ataque perigoso nos acréscimos encerrou: apita imediatamente sem resetar o contador!
    pitch.minuteFloat = Math.max(pitch.minuteFloat, pitch.stoppageBoundaryMin);
    pitch.stoppageTicks = 3;
  }
  const targetMin = Math.floor(pitch.minuteFloat);
  if (targetMin > st.minute) {
    while (st.minute < targetMin && !st.finished) {
      const nextMin = st.minute + 1;
      const isHoldBoundary =
        (nextMin === 45 && !st.halftimeHandled) ||
        (nextMin === 90 && st.maxMinute === 90) ||
        (nextMin === 105 && !st.etHalftimeHandled && st.maxMinute === 120) ||
        nextMin >= st.maxMinute;
      if (isHoldBoundary && isPlayThreateningBoundary(st) && (pitch.stoppageTicks || 0) < 3) {
        pitch.stoppageBoundaryMin = nextMin;
        pitch.stoppageTicks = (pitch.stoppageTicks || 0) + 1;
        pitch.minuteFloat = nextMin - 0.55;
        const clockEl = document.getElementById("live-clock-text");
        if (clockEl) {
          clockEl.textContent = `${nextMin}+${pitch.stoppageTicks}'`;
          clockEl.classList.add("is-stoppage");
        }
        if (pitch.stoppageTicks === 1) {
          pitch.ticker = `${nextMin}+1' Acréscimo! O árbitro aguarda o desfecho do ataque!`;
          syncLivePitchDOM(st);
        }
        break;
      }
      pitch.stoppageTicks = 0;
      pitch.stoppageBoundaryMin = null;
      st.minute = nextMin;
      const clockEl = document.getElementById("live-clock-text");
      const barEl = document.getElementById("live-bar-fill");
      if (clockEl) {
        clockEl.textContent = `${st.minute}'`;
        clockEl.classList.remove("is-stoppage");
      }
      if (barEl) {
        const pct = Math.min(100, Math.round((st.minute / st.maxMinute) * 100));
        barEl.style.width = `${pct}%`;
      }
      const activeTac = getTactics();
      const activeInt = activeTac.intensity;
      const activeMarking = !pitch.is5v5 ? (activeTac.marking || "medium") : "medium";
      const activeStyle = !pitch.is5v5 ? (activeTac.style || "free") : "free";
      const userCapAuraType = getSideCaptainAuraType(pitch, "user");
      const oppCapAuraType = getSideCaptainAuraType(pitch, "opp");
      const isStoryEnergy = typeof isStoryBrasfootEnergyActive === "function" && isStoryBrasfootEnergyActive();
      if (isStoryEnergy) {
        const pressActive = (pitch.hissatsuTacticTimer || 0) > 0 && pitch.activeHissatsuTacticId === "lightning_press";
        const etMul = st.minute > 90 ? 1.15 : 1.0;
        allNodes.forEach((n) => {
          if (n.sentOff) return;
          const isUserNode = n.side === "user" && !pitch.is5v5;
          const sideInt = isUserNode ? activeInt : "medium";
          const sideMark = isUserNode ? activeMarking : "medium";
          const sideCapType = n.side === "opp" ? oppCapAuraType : userCapAuraType;
          const roleBase = n.role === "GK" ? 0.12 : n.role === "DF" ? 0.28 : n.role === "FW" ? 0.30 : 0.34;
          const intMul = sideInt === "low" ? 0.78 : sideInt === "high" ? 1.28 : 1.0;
          const markMul = n.role === "GK" ? 1.0 : (sideMark === "high" ? 1.24 : sideMark === "low" ? 0.88 : 1.0);
          const styleMul = isUserNode && activeStyle === "possession" ? 0.92 : 1.0;
          const fisStat = n.attrs?.fis || 80;
          const fisMul = Math.max(0.78, Math.min(1.16, 1 - (fisStat - 80) * 0.005));
          const capMul = sideCapType === "COLLECTIVE" ? 0.90 : 1.0;
          const postKeshinMul = n.keshinState === "EXHAUSTED" ? 1.25 : 1.0;
          const pressTacMul = isUserNode && pressActive ? 1.20 : 1.0;
          const snackMul = isUserNode ? (state.tournament?.nextMatchEnergyMul || 1) : 1;
          let towerGloveMul = 1.0;
          if (n.role === "GK" && typeof hasPlayerEquippedItem === "function") {
            if (hasPlayerEquippedItem(n.player, "raimon_keeper_gloves")) towerGloveMul *= 0.85;
            if (hasPlayerEquippedItem(n.player, "glove_iron_wall")) towerGloveMul *= 0.82;
            if (hasPlayerEquippedItem(n.player, "glove_flame_guard")) towerGloveMul *= 0.92;
          }
          const drain = Math.max(0.05, roleBase * intMul * markMul * styleMul * fisMul * capMul * postKeshinMul * pressTacMul * etMul * snackMul * towerGloveMul);
          n.stamina = Math.max(5, Math.min(100, n.stamina - drain));
        });
      } else {
        allNodes.forEach((n) => {
          if (n.uid !== pitch.carrierUid) {
            const sideInt = n.side === "user" && !pitch.is5v5 ? activeInt : "medium";
            const sideMark = n.side === "user" && !pitch.is5v5 ? activeMarking : "medium";
            const sideCapType = n.side === "opp" ? oppCapAuraType : userCapAuraType;
            const capRegen = sideCapType === "COLLECTIVE" ? 0.14 : 0;
            const postKeshinPenalty = n.keshinState === "EXHAUSTED" ? 0.72 : 1.0;
            const markDrain = n.role === "GK"
              ? 0
              : sideMark === "high" ? 0.34 : sideMark === "low" ? -0.14 : 0.08;
            const betaStamPlan = n.side === "user" && typeof getBetaWeeklyPlanPhysicsMods === "function"
              ? getBetaWeeklyPlanPhysicsMods(pitch)
              : null;
            const betaExtraDrain = betaStamPlan?.userStaminaDrainExtra || 0;
            const regen =
              ((n.role === "GK"
                ? sideInt === "low" ? 0.95 : sideInt === "high" ? 0.55 : 0.75
                : sideInt === "low" ? 0.68 : sideInt === "high" ? 0.30 : 0.48) + capRegen - markDrain - betaExtraDrain) * postKeshinPenalty;
            n.stamina = Math.max(8, Math.min(100, n.stamina + regen));
          }
        });
      }
      if (!pitch.is5v5 && !(typeof isStoryMode === "function" && isStoryMode())) {
        const tac = getTactics();
        const hasLateRes = Boolean(getStorySafePrepBonus("lateMatchNoStaminaLoss", false) && st.minute >= 75);
        const lateDrainMul = hasLateRes ? 0.5 : 1;
        const etDrainMul = st.minute > 90 ? 0.60 : 1;
        const perMinDrain = tac.intensity === "high" ? 0.62 : tac.intensity === "low" ? 0.22 : 0.38;
        const stamMul = getStorySafePrepBonus("staminaMul", 1);
        const snackMul = state.tournament?.nextMatchEnergyMul || 1;
        adjustTeamEnergy(-(perMinDrain * stamMul * lateDrainMul * etDrainMul * snackMul));
        syncTeamEnergyBarDOM("live", st.minute);
      }
      if (pitch.ballSide === "user") pitch.stats.userTicks++;
      else pitch.stats.oppTicks++;

      syncLivePitchDOM(st);
      if (handleMinuteEndBoundaries(st, ovrDiff)) return;
    }
  }

  // Saída de bola organizada no centro de campo: aguarda breve alinhamento e toca no círculo central!
  if (pitch.kickoffState && pitch.kickoffState.active) {
    pitch.kickoffState.timer -= dt;
    pitch.ballMode = "CARRIED";
    pitch.ballSide = pitch.kickoffState.side;
    pitch.carrierUid = pitch.kickoffState.takerUid;
    pitch.ballX = 50;
    pitch.ballY = 50;
    pitch.ballZ = 0;
    allNodes.forEach((n) => {
      n.vx = 0;
      n.vy = 0;
    });
    if (pitch.kickoffState.timer <= 0) {
      const ko = pitch.kickoffState;
      pitch.kickoffState = null;
      pitch.justKickedOff = false;
      const koAtt = ko.side === "user" ? pitch.userNodes : pitch.oppNodes;
      const koDef = ko.side === "user" ? pitch.oppNodes : pitch.userNodes;
      const koTaker = findPitchNode(pitch, ko.takerUid) || koAtt.find((n) => n.uid === pitch.carrierUid);
      const koPartner = findPitchNode(pitch, ko.partnerUid) || koAtt.find((n) => n.uid !== koTaker?.uid && n.role !== "GK");
      if (koTaker && koPartner) {
        launchContinuousPass(st, pitch, koTaker, koAtt, koDef, false, true, false, {
          targetReceiver: koPartner,
          isKickoffPass: true
        });
        showNodeBadge(pitch, koTaker.uid, "Saída de Bola", "badge-pass", 950, "BALL");
        pitch.ticker = `${st.minute}' Saída de bola! ${koTaker.player.name} toca no meio para ${koPartner.player.name}!`;
        syncLivePitchDOM(st);
      }
    }
    return;
  }

  // Steering + integração suave de velocidade e separação entre colegas (ZERO teleporte!)
  recomputePitchTargets(pitch);
  const stamThSpd = typeof getStaminaBandThresholds === "function" ? getStaminaBandThresholds() : { green: 70, red: 45, keshinActiveMin: 35 };
  const getEffectiveMatchSpeed = (n) => {
    const raw = n.spd || calcPlayerSpeedStat(n.player, n.effOvr);
    const stam = typeof n.stamina === "number" ? n.stamina : 100;
    const keshinBonusSpd = n.keshinState === "ACTIVE" ? 6 : 0;
    if (stam >= stamThSpd.green) return Math.min(125, raw + keshinBonusSpd);
    if (stam >= stamThSpd.red) return Math.min(125, Math.round(raw + keshinBonusSpd - 3 - ((stamThSpd.green - stam) / Math.max(1, stamThSpd.green - stamThSpd.red)) * 3));
    return Math.max(45, Math.round(raw + keshinBonusSpd - 8 - ((stamThSpd.red - stam) / Math.max(1, stamThSpd.red - 5)) * 7));
  };
  const steerNodes = (list) => {
    const activeHt = (pitch.hissatsuTacticTimer || 0) > 0 ? pitch.activeHissatsuTacticId : null;
    const sideKey = list === pitch.oppNodes ? "opp" : "user";
    const capBundle = typeof getSideCaptainBundle === "function" ? getSideCaptainBundle(pitch, sideKey) : null;
    const capAuraType = capBundle?.aura?.type || getSideCaptainAuraType(pitch, sideKey);
    const capNode = capAuraType === "PACE_LEADER" && !pitch.is5v5 ? (capBundle?.node || null) : null;
    list.forEach((node) => {
      if (node.sentOff) {
        node.vx = 0;
        node.vy = 0;
        node.x = 50;
        node.y = -12;
        return;
      }
      if (node._slidingActive) return;
      const dx = node.targetX - node.x;
      const dy = node.targetY - node.y;
      const dist = Math.hypot(dx, dy);
      const staminaFactor =
        node.stamina >= stamThSpd.green
          ? 1.0
          : node.stamina >= stamThSpd.red
          ? 0.87 + ((node.stamina - stamThSpd.red) / Math.max(1, stamThSpd.green - stamThSpd.red)) * 0.10
          : Math.max(0.56, 0.82 - ((stamThSpd.red - node.stamina) / Math.max(1, stamThSpd.red - 5)) * 0.26);
      if (node.keshinState === "ACTIVE" && node.stamina < stamThSpd.keshinActiveMin) {
        node.keshinState = "EXHAUSTED";
        node.keshinTimer = 0;
      }
      const staggerFactor = node.staggerTimer > 0 ? 0.42 : 1.0;
      const keshinSpdFactor = node.keshinState === "ACTIVE" ? 1.12 : 1.0;
      let tacticSpdFactor = 1.0;
      if (node.side === "user" && activeHt) {
        if (activeHt === "route_of_sky" && pitch.ballSide === "user" && (node.role === "FW" || node.role === "MF")) {
          tacticSpdFactor = 1.12;
        } else if (activeHt === "lightning_press" && pitch.ballSide !== "user" && node.role !== "GK") {
          tacticSpdFactor = 1.16;
        }
      }
      if (capAuraType === "PACE_LEADER" && !pitch.is5v5) {
        const nearPaceCap = capNode && (capNode.uid === node.uid || visualPitchDist(capNode.x, capNode.y, node.x, node.y) <= 24);
        const hasPacePass = (node.captainPassBuffTimer || 0) > 0 && node.captainPassAuraType === "PACE_LEADER";
        if (nearPaceCap || hasPacePass) tacticSpdFactor *= 1.08;
      }
      const speedLimit = node.maxSpeed * (node.targetSprint || 0.9) * staminaFactor * staggerFactor * keshinSpdFactor * tacticSpdFactor;
      const isActiveCarrier = node.uid === pitch.carrierUid && pitch.ballMode === "CARRIED" && node.role !== "GK" && (node.staggerTimer || 0) <= 0;
      const isActiveChaser = node.uid === pitch.chaserUid && pitch.ballMode === "CARRIED" && (node.staggerTimer || 0) <= 0 && (node.duelCooldown || 0) <= 0;
      const arriveScale = isActiveChaser ? 1.0 : isActiveCarrier ? (dist < 3.0 ? Math.max(0.55, dist / 3.0) : 1.0) : (dist < 3.0 ? dist / 3.0 : 1.0);

      let desVx = dist > 0.05 ? (dx / dist) * speedLimit * arriveScale : 0;
      let desVy = dist > 0.05 ? (dy / dist) * speedLimit * arriveScale : 0;

      // Separação suave entre companheiros para aproveitar o campo amplo sem desviar o portador da jogada
      if (node.role !== "GK") {
        const carrierSepMul = node.uid === pitch.carrierUid && pitch.ballMode === "CARRIED" ? 0.22 : 1.0;
        list.forEach((other) => {
          if (other.uid === node.uid || other.role === "GK" || other.sentOff) return;
          const rx = node.x - other.x;
          const ry = node.y - other.y;
          const rDist = Math.hypot(rx, ry);
          if (rDist > 0.05 && rDist < 9.2) {
            const push = ((9.2 - rDist) / 9.2) * 13.5 * carrierSepMul;
            desVx += (rx / rDist) * push;
            desVy += (ry / rDist) * push;
          }
        });
      }

      const accel = Math.min(1, dt * 8.2);
      node.vx += (desVx - node.vx) * accel;
      node.vy += (desVy - node.vy) * accel;
      node.x += node.vx * dt;
      node.y += node.vy * dt;

      const minX = node.role === "GK" ? 4 : 8;
      const maxX = node.role === "GK" ? 96 : 92;
      node.x = Math.max(minX, Math.min(maxX, node.x));
      node.y = Math.max(9, Math.min(91, node.y));
    });
  };
  steerNodes(pitch.userNodes);
  steerNodes(pitch.oppNodes);

  // Colisão posicional suave entre jogadores para evitar sobreposição visual no campo
  const activeColNodes = [...pitch.userNodes, ...pitch.oppNodes].filter(
    (n) => !n.sentOff && n.uid !== pitch.dashFx?.uid && !n._slidingActive
  );
  for (let i = 0; i < activeColNodes.length; i++) {
    const a = activeColNodes[i];
    for (let j = i + 1; j < activeColNodes.length; j++) {
      const b = activeColNodes[j];
      const isCarrierPair = pitch.ballMode === "CARRIED" && (a.uid === pitch.carrierUid || b.uid === pitch.carrierUid);
      let rxMin = 4.6;
      let ryMin = 7.2;
      let isCoolingCarrierDef = false;
      if (isCarrierPair && a.side !== b.side) {
        const def = a.uid === pitch.carrierUid ? b : a;
        const defCanDuel = def.role !== "GK" && !def.sentOff && (def.staggerTimer || 0) <= 0 && (def.duelCooldown || 0) <= 0;
        if (defCanDuel) {
          rxMin = 2.65;
          ryMin = 4.4;
        } else {
          rxMin = 3.4;
          ryMin = 5.4;
          isCoolingCarrierDef = true;
        }
      }
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const nx = dx / rxMin;
      const ny = dy / ryMin;
      const d = Math.hypot(nx, ny);
      if (d > 0.001 && d < 1) {
        const ov = (1 - d) * 0.55;
        let wa = 0.5;
        let wb = 0.5;
        if (isCoolingCarrierDef) {
          wa = a.uid === pitch.carrierUid ? 0.12 : 0.88;
          wb = 1 - wa;
        } else if (a.role === "GK" || a.uid === pitch.carrierUid) {
          wa = 0.2;
          wb = 0.8;
        } else if (b.role === "GK" || b.uid === pitch.carrierUid) {
          wa = 0.8;
          wb = 0.2;
        }
        const pushX = (nx / d) * ov * rxMin;
        const pushY = (ny / d) * ov * ryMin;
        a.x = Math.max(a.role === "GK" ? 4 : 8, Math.min(a.role === "GK" ? 96 : 92, a.x - pushX * wa));
        a.y = Math.max(9, Math.min(91, a.y - pushY * wa));
        b.x = Math.max(b.role === "GK" ? 4 : 8, Math.min(b.role === "GK" ? 96 : 92, b.x + pushX * wb));
        b.y = Math.max(9, Math.min(91, b.y + pushY * wb));
      }
    }
  }

  const attIsUser = pitch.ballSide === "user";
  const attNodes = attIsUser ? pitch.userNodes : pitch.oppNodes;
  const defNodes = attIsUser ? pitch.oppNodes : pitch.userNodes;
  const attSupport = attIsUser ? userTeamSupport : oppTeamSupport;
  const defSupport = attIsUser ? oppTeamSupport : userTeamSupport;

  // Watchdog anti-travamento: se a física rodar sem modal ativo e a bola ficar presa fora dos modos ativos (ou LOOSE_BALL expirada), devolve posse ao goleiro defensor
  const isStuckLoose = pitch.ballMode === "LOOSE_BALL" && (pitch.looseState?.age || 0) > 4.2;
  if ((pitch.ballMode !== "CARRIED" && pitch.ballMode !== "PASS_FLIGHT" && pitch.ballMode !== "LOOSE_BALL") || isStuckLoose) {
    pitch._stuckBallTime = (pitch._stuckBallTime || 0) + dt;
    if (pitch._stuckBallTime > 0.85 || isStuckLoose) {
      pitch._stuckBallTime = 0;
      if (pitch.challengeMeta && !st._goldenHandled) {
        st.challengeOutcome = { won: pitch.challengeMeta.attackSide === "opp", reason: "STOP", heroName: "" };
        pitch.ticker = `${st.minute}' Defesa travou a jogada! Desafio encerrado.`;
        handleMinuteEndBoundaries(st, ovrDiff);
        return;
      }
      const recoveryGk = defNodes.find((n) => n.role === "GK") || defNodes[0];
      if (recoveryGk) {
        pitch.ballSide = recoveryGk.side;
        pitch.ballMode = "CARRIED";
        pitch.carrierUid = recoveryGk.uid;
        pitch.challengerUid = null;
        pitch.holdBallPos = null;
        pitch.ballFlight = null;
        pitch.passState = null;
        pitch.looseState = null;
        recoveryGk.carryTime = 0;
        recoveryGk.decisionTimer = 0.35;
        pitch.ballX = recoveryGk.x + (recoveryGk.side === "user" ? 1.8 : -1.8);
        pitch.ballY = recoveryGk.y;
      }
    }
    return;
  }
  pitch._stuckBallTime = 0;

  // FASE A: BOLA NO PÉ DE UM PORTADOR EM MOVIMENTO CONTÍNUO
  if (pitch.ballMode === "CARRIED") {
    const carrier = findPitchNode(pitch, pitch.carrierUid) || attNodes[0];
    if (!carrier) return;

    if (pitch.challengeMeta && !st._goldenHandled) {
      if (pitch.ballSide !== pitch.challengeMeta.attackSide) {
        const wonStop = pitch.challengeMeta.attackSide === "opp";
        st.challengeOutcome = { won: wonStop, reason: "STOP", heroName: carrier?.player?.name || "" };
        pitch.ticker = wonStop
          ? `${st.minute}' ${carrier?.player?.name || "Defesa"} neutralizou a jogada! Vitória!`
          : `${st.minute}' ${carrier?.player?.name || "Alvo"} segurou o ataque! Desafio encerrado.`;
        handleMinuteEndBoundaries(st, ovrDiff);
        return;
      }
      if (st.minute >= (pitch.challengeMeta.maxMinute || 35) || pitch.simTime >= 18) {
        const wonTime = pitch.challengeMeta.attackSide === "opp";
        st.challengeOutcome = { won: wonTime, reason: "TIMEOUT", heroName: "" };
        pitch.ticker = wonTime
          ? `${st.minute}' Tempo esgotado! Defesa segurou o craque!`
          : `${st.minute}' Tempo esgotado! Não saiu o gol no desafio.`;
        handleMinuteEndBoundaries(st, ovrDiff);
        return;
      }
    }

    carrier.carryTime += dt;
    carrier.decisionTimer -= dt;

    const foot = typeof getNodeFootPos === "function"
      ? getNodeFootPos(pitch, carrier)
      : { x: carrier.x + (attIsUser ? 0.68 : -0.68), y: carrier.y + 0.16 };
    // Domínio suave sem teleporte: puxa a bola naturalmente do ponto de contato até o pé de condução
    if (!pitch.ballFlight) {
      const settleRate = carrier.carryTime < 0.25 ? 16 : 30;
      const alpha = Math.min(1, dt * settleRate);
      pitch.ballX += (foot.x - pitch.ballX) * alpha;
      pitch.ballY += (foot.y - pitch.ballY) * alpha;
    }
    const ballAtFoot = typeof isBallAtCarrierFoot === "function"
      ? isBallAtCarrierFoot(pitch, carrier, 1.85)
      : (!pitch.ballFlight && visualPitchDist(foot.x, foot.y, pitch.ballX, pitch.ballY) <= 1.85);

    if (carrier.pendingOneTwoReturn) {
      if ((pitch.simTime || 0) > carrier.pendingOneTwoReturn.expiresAt) {
        carrier.pendingOneTwoReturn = null;
      } else if (ballAtFoot) {
        const retInfo = carrier.pendingOneTwoReturn;
        carrier.pendingOneTwoReturn = null;
        const runner = findPitchNode(pitch, retInfo.runnerUid);
        if (runner && !runner.sentOff) {
          const runnerFwd = attIsUser ? runner.x >= carrier.x - 10 : runner.x <= carrier.x + 10;
          const runnerOnside = pitch.is5v5 || !isNodeOffside(runner, carrier, attIsUser, defNodes);
          if (runnerFwd && runnerOnside && Math.hypot(runner.x - carrier.x, runner.y - carrier.y) <= 36) {
            let retPlan = typeof evaluatePassPlan === "function"
              ? evaluatePassPlan(carrier, runner, defNodes, pitch, { forceSpacePass: true, isReturnOneTwo: true })
              : null;
            if ((!retPlan || retPlan.safetyScore < 0.34) && typeof evaluatePassPlan === "function") {
              const chipRet = evaluatePassPlan(carrier, runner, defNodes, pitch, { forceSpacePass: true, isReturnOneTwo: true, preferChip: true });
              if (chipRet && (!retPlan || chipRet.safetyScore >= retPlan.safetyScore)) retPlan = chipRet;
            }
            if (typeof evaluatePassPlan !== "function" || (retPlan && retPlan.safetyScore >= 0.26)) {
              carrier.duelCooldown = 0.65;
              launchContinuousPass(st, pitch, carrier, attNodes, defNodes, true, false, false, {
                targetReceiver: runner,
                forceSpacePass: true,
                isReturnOneTwo: true,
                passPlan: retPlan || undefined
              });
              return;
            }
          }
        }
      }
    }

    const oppGk = defNodes.find((d) => d.role === "GK");

    // Executa substituições agendadas em reposição de goleiro ou após espera máxima de 4 minutos
    if (!pitch.is5v5 && Array.isArray(st.pendingSubs) && st.pendingSubs.length > 0) {
      const oldestWait = (st.minute || 0) - (st.pendingSubs[0].queuedAtMin || 0);
      const inOwnSafe = attIsUser ? carrier.x < 70 : carrier.x > 30;
      if ((carrier.role === "GK" && carrier.carryTime >= 0.14) || (oldestWait >= 4 && inOwnSafe)) {
        processStoppageSubstitutions(st, pitch, carrier.role === "GK" ? "Reposição" : "Parada");
      }
    }

    // 1) Checa saída/abafa do Goleiro na área ANTES do cooldown de drible: se o atacante colar na bola, o GK rouba com a mão!
    if (carrier.role !== "GK" && !pitch.justKickedOff) {
      if (oppGk && oppGk.staggerTimer <= 0 && oppGk.duelCooldown <= 0 && carrier.carryTime >= 0.05) {
        const gkBallDist = visualPitchDist(oppGk.x, oppGk.y, pitch.ballX, pitch.ballY);
        const carrierInOppBox = attIsUser
          ? carrier.x >= 75 && Math.abs(carrier.y - 50) <= 28
          : carrier.x <= 25 && Math.abs(carrier.y - 50) <= 28;
        const gkOffLine = attIsUser ? oppGk.x < 91.5 : oppGk.x > 8.5;
        const gkRushRange = gkOffLine ? 5.6 : 4.6;
        if (carrierInOppBox && gkBallDist <= gkRushRange) {
          resolveGkRushClash(st, pitch, carrier, oppGk, attSupport, defSupport, ovrDiff);
          return;
        }
      }
    }

    // 2) Depois checa contato físico com marcadores de linha: Drible (OF) vs Desarme (DF) ou Tabela!
    if (carrier.role !== "GK" && !pitch.justKickedOff && carrier.duelCooldown <= 0) {
      let closestDef = null;
      let closestDist = 999;
      defNodes.forEach((d) => {
        if (d.role === "GK" || d.staggerTimer > 0 || d.duelCooldown > 0 || d.sentOff) return;
        const dist = visualPitchDist(d.x, d.y, carrier.x, carrier.y);
        if (dist < closestDist) {
          closestDist = dist;
          closestDef = d;
        }
      });

      // Quando o marcador se aproxima, prioriza o duelo físico real e cadencia rolagens de média distância (Arranque / Recuperação / Tabela)
      if (closestDef && carrier.carryTime >= 0.14) {
        const defBallDist = visualPitchDist(closestDef.x, closestDef.y, pitch.ballX, pitch.ballY);

        if (closestDist <= 3.60 && defBallDist <= 4.55) {
          resolvePhysicalDribbleClash(st, pitch, carrier, closestDef, attSupport, defSupport, ovrDiff);
          return;
        }

        if (carrier.carryTime >= 0.16 && (carrier._proxCheckTimer || 0) <= 0 && closestDist <= 7.2) {
          const carrierSpd = getEffectiveMatchSpeed(carrier);
          const defSpd = getEffectiveMatchSpeed(closestDef);
          const spdDiff = carrierSpd - defSpd;
          const oppGkDistNow = oppGk ? visualPitchDist(oppGk.x, oppGk.y, carrier.x, carrier.y) : 99;

          // 1. ⚡ Arranque Veloz com range variável por velocidade/fôlego/espaço (somente com a bola no pé!)
          const stamThBurst = typeof getStaminaBandThresholds === "function" ? getStaminaBandThresholds() : { green: 70, red: 45 };
          if (ballAtFoot && carrier.stamina >= stamThBurst.red && spdDiff >= 6 && closestDist <= 6.2 && closestDist > 3.65 && oppGkDistNow > 9.5) {
            carrier._proxCheckTimer = 0.14;
            const burstChance = Math.min(0.68, 0.35 + (spdDiff - 6) * 0.04);
            if (Math.random() < burstChance) {
              spendStamina(carrier, typeof isStoryBrasfootEnergyActive === "function" && isStoryBrasfootEnergyActive() ? 1.2 : 2.5);
              carrier.duelCooldown = 0.95;
              closestDef.duelCooldown = 1.35;
              closestDef.staggerTimer = 0.55;
              const dir = attIsUser ? 1 : -1;
              const startX = carrier.x;
              const startY = carrier.y;
              const dodgeSign = startY >= closestDef.y ? 1 : -1;
              const stamMod = carrier.stamina >= stamThBurst.green + 5 ? 2.1 : carrier.stamina >= stamThBurst.red + 10 ? 0.8 : -0.6;
              const rawDashDist = Math.max(6.5, Math.min(14.5, 7.0 + Math.max(0, spdDiff - 4) * 0.42 + stamMod));
              const maxSafeDist = oppGk
                ? Math.max(0, (attIsUser ? oppGk.x - startX : startX - oppGk.x) - 6.8)
                : rawDashDist;
              const dashDist = Math.max(2.5, Math.min(rawDashDist, maxSafeDist));
              const safeMaxBurstX = attIsUser ? (oppGk ? Math.min(84.5, oppGk.x - 6.8) : 84.5) : 90;
              const safeMinBurstX = !attIsUser ? (oppGk ? Math.max(15.5, oppGk.x + 6.8) : 15.5) : 10;
              const dashToX = attIsUser
                ? Math.max(10, Math.min(Math.max(startX - 1.0, safeMaxBurstX), startX + dir * dashDist))
                : Math.min(90, Math.max(Math.min(startX + 1.0, safeMinBurstX), startX + dir * dashDist));
              const dashToY = Math.max(12, Math.min(88, startY + dodgeSign * 4.4));
              const baseMs = state.simSpeed === 4 ? 90 : state.simSpeed === 2 ? 180 : 360;
              const dashMs = Math.round(baseMs * Math.max(0.65, Math.min(1.25, dashDist / 11.0)));
              pitch.dashFx = {
                uid: carrier.uid,
                fromX: startX,
                fromY: startY,
                toX: dashToX,
                toY: dashToY,
                start: performance.now(),
                duration: dashMs
              };
              if (typeof playSfx === "function") playSfx("dribble");
              pitch.passTrail = {
                isDash: true,
                fromX: startX,
                fromY: startY,
                toX: dashToX,
                toY: dashToY,
                curX: startX,
                curY: startY,
                color: "#38bdf8",
                start: performance.now(),
                flightDuration: dashMs,
                fadeUntil: performance.now() + dashMs + 450
              };
              if (state.simSpeed !== 1) {
                carrier.x = dashToX;
                carrier.y = dashToY;
                const dFoot = typeof getNodeFootPos === "function" ? getNodeFootPos(pitch, carrier, { neutral: true }) : { x: dashToX, y: dashToY };
                pitch.ballX = dFoot.x;
                pitch.ballY = dFoot.y;
              }
              carrier.vx = dir * carrier.maxSpeed * 1.15;
              carrier.vy = dodgeSign * 5.0;
              carrier.carryTime = 0.1;
              carrier.decisionTimer = 0.3;
              showNodeBadge(pitch, carrier.uid, `⚡ Arranque (+${spdDiff} VEL)`, "badge-dribble", 1500, "OF");
              pitch.ticker = `${st.minute}' Arranque Veloz: ${carrier.player.name} (VEL ${carrierSpd}) deixou ${closestDef.player.name} (VEL ${defSpd}) para trás!`;
              prependNarrationLine(
                st,
                "nar-dribble",
                `${st.minute}' ⚡ [Arranque Veloz] ${carrier.player.name} (VEL ${carrierSpd}) acelerou fundo e deixou ${closestDef.player.name} (VEL ${defSpd}) para trás na velocidade pura! (+${spdDiff} VEL)`,
                { name: carrier.player.name, sprite: carrier.player.sprite, side: carrier.side },
                { name: closestDef.player.name, sprite: closestDef.player.sprite, side: closestDef.side },
                "OF"
              );
              if (attIsUser) {
                pitch.stats.userDribblesOk++;
                pitch.stats.userDribblesTry++;
                recordUserPlayerStat(pitch, carrier, "dribblesOk", 1);
                recordUserPlayerStat(pitch, carrier, "dribblesTry", 1);
              }
              syncLivePitchDOM(st);
              pauseForPitchBeat(st, "", "", 750, ovrDiff);
              return;
            }
          }

          // 2. ⚡ Recuperação Veloz: Marcador descansado com vantagem de velocidade (spdDiff <= -6) alcança a bola na corrida
          const stamThSprintRec = typeof getStaminaBandThresholds === "function" ? getStaminaBandThresholds() : { red: 45 };
          if (closestDef.stamina >= stamThSprintRec.red && spdDiff <= -6 && closestDist <= 3.95 && closestDist > 2.6 && defBallDist <= 4.1) {
            carrier._proxCheckTimer = 0.14;
            const recoveryChance = Math.min(0.65, 0.32 + (Math.abs(spdDiff) - 6) * 0.04);
            if (Math.random() < recoveryChance) {
              const recContactX = Number.isFinite(pitch.ballX) ? pitch.ballX : carrier.x;
              const recContactY = Number.isFinite(pitch.ballY) ? pitch.ballY : carrier.y;
              const rDx = recContactX - closestDef.x;
              const rDy = recContactY - closestDef.y;
              const rLen = Math.hypot(rDx, rDy);
              const rUx = rLen > 0.25 ? rDx / rLen : (attIsUser ? -1 : 1);
              const rUy = rLen > 0.25 ? rDy / rLen : 0;
              const useSlide = Math.random() < 0.45;

              spendStamina(closestDef, typeof isStoryBrasfootEnergyActive === "function" && isStoryBrasfootEnergyActive() ? 1.2 : 2.5);
              closestDef.duelCooldown = 0.95;
              carrier.duelCooldown = 1.35;
              carrier.staggerTimer = 0.55;
              pitch.ballSide = closestDef.side;
              pitch.ballMode = "CARRIED";
              pitch.carrierUid = closestDef.uid;
              pitch.challengerUid = null;
              pitch.holdBallPos = null;
              pitch.passState = null;
              pitch.looseState = null;
              pitch.ballX = recContactX;
              pitch.ballY = recContactY;
              pitch.ballZ = 0;
              pitch.ballVz = 0;
              pitch.lastAssistCandidate = null;
              pitch.lastPasserUid = null;
              pitch.lastAction = "STEAL";
              pitch.teamConsecutivePasses = 0;
              closestDef.carryTime = 0;
              closestDef.pendingOneTwoReturn = null;
              closestDef._proxCheckTimer = 0;
              closestDef.decisionTimer = useSlide ? 0.40 : 0.32;

              if (useSlide && typeof startNodeSlideTween === "function") {
                const sDist = Math.max(3.2, Math.min(4.8, (rLen || 1.6) + 1.8));
                startNodeSlideTween(
                  pitch,
                  closestDef,
                  Math.max(8, Math.min(92, closestDef.x + rUx * sDist)),
                  Math.max(9, Math.min(91, closestDef.y + rUy * sDist)),
                  350,
                  state.simSpeed !== 1
                );
                if (typeof playSfx === "function") playSfx("slide_tackle");
              } else {
                if (typeof startNodeInterceptTween === "function") {
                  startNodeInterceptTween(
                    pitch,
                    closestDef,
                    Math.max(8, Math.min(92, recContactX - rUx * 0.55)),
                    Math.max(9, Math.min(91, recContactY - rUy * 0.35)),
                    155,
                    state.simSpeed !== 1
                  );
                }
                if (typeof triggerNodeAnim === "function") triggerNodeAnim(closestDef, "body_check", 340);
                if (typeof playSfx === "function") playSfx("steal");
              }
              if (typeof startBallControlRoll === "function") {
                startBallControlRoll(pitch, closestDef, useSlide ? 300 : 185);
              }
              triggerStealShockwave(pitch, recContactX, recContactY, closestDef.uid, carrier.uid);
              showNodeBadge(pitch, closestDef.uid, `⚡ Recuperação (+${Math.abs(spdDiff)} VEL)`, "badge-steal", 1500, "DF");
              showNodeBadge(pitch, carrier.uid, "Alcançado!", "badge-lost", 1500);
              pitch.ticker = `${st.minute}' Recuperação Veloz: ${closestDef.player.name} (VEL ${defSpd}) desarmou ${carrier.player.name} (VEL ${carrierSpd}) na corrida!`;
              prependNarrationLine(
                st,
                "nar-steal",
                `${st.minute}' ⚡ [Recuperação Veloz] ${closestDef.player.name} (VEL ${defSpd}) engoliu a distância na corrida e desarmou ${carrier.player.name} (VEL ${carrierSpd}) com velocidade pura! (+${Math.abs(spdDiff)} VEL)`,
                { name: closestDef.player.name, sprite: closestDef.player.sprite, side: closestDef.side },
                { name: carrier.player.name, sprite: carrier.player.sprite, side: carrier.side },
                "DF"
              );
              if (closestDef.side === "user") {
                pitch.stats.userSteals++;
                triggerCatenaccioCounterIfActive(pitch);
                recordUserPlayerStat(pitch, closestDef, "steals", 1);
              } else {
                pitch.catenaccioCounterTimer = 0;
              }
              syncLivePitchDOM(st);
              pauseForPitchBeat(st, "", "", 750, ovrDiff);
              return;
            }
          }

          // 3) Quando o marcador se aproxima (entre 3.65 e 7.2 unidades visuais),
          // habilidade (OF vs DF), posição (CB/DM vs AM/ST/WING), personalidade e Estilo decidem entre TABELAR / ESCAPAR ou ir pro 1x1!
          if (ballAtFoot && closestDist <= 7.2 && closestDist > 3.65 && carrier.carryTime >= 0.22) {
            carrier._proxCheckTimer = 0.14;
            const cProf = typeof getNodePersonality === "function" ? getNodePersonality(carrier) : { archetype: "COLETIVISTA", ego: 0.5, vision: 0.5, hasOfMove: false };
            const dProf = typeof getNodePersonality === "function" ? getNodePersonality(closestDef) : { archetype: "COMBATIVO", hasDfMove: false };
            const cTr = carrier.tacticalRole || carrier.role;
            const oppGoalXCheck = attIsUser ? 96 : 4;
            const distGoalCheck = Math.hypot(carrier.x - oppGoalXCheck, carrier.y - 50);
            const defIsBehind = attIsUser ? closestDef.x < carrier.x - 1.5 : closestDef.x > carrier.x + 1.5;
            const stamThDuel = typeof getStaminaBandThresholds === "function" ? getStaminaBandThresholds() : { red: 45 };
            const duelMin = typeof isStoryBrasfootEnergyActive === "function" && isStoryBrasfootEnergyActive() ? stamThDuel.red : 40;
            const carrierHasOf = Boolean(cProf.hasOfMove && carrier.stamina >= duelMin);
            const markerHasDf = Boolean(dProf.hasDfMove && closestDef.stamina >= duelMin);
            const techEdge = ((carrier.attrs?.tec || 75) + (carrier.attrs?.vel || 75)) - ((closestDef.attrs?.def || 75) + (closestDef.attrs?.vel || 75));
            const isStPivotWall = cTr === "ST" && !defIsBehind && (cProf.archetype === "COLETIVISTA" || (carrier.attrs?.fis || 75) >= 84);

            if (!(distGoalCheck <= 22 && defIsBehind) || isStPivotWall) {
              const isKeshinWall = carrier.keshinState === "ACTIVE";
              const sideUrgencyProx = typeof getMatchSideUrgency === "function" ? getMatchSideUrgency(pitch, attIsUser ? "user" : "opp") : 0;
              const ownHalfStreakProx = pitch.ownHalfPassStreak || 0;
              const allowBackwardLayoff = !isKeshinWall && (
                isStPivotWall ||
                ((cTr === "CB" || cTr === "DM") && sideUrgencyProx < 0.35 && ownHalfStreakProx < 2)
              );
              const maxWallDist = isStPivotWall ? 22 : 32;
              const doOneTwo = !(cTr === "CB" || (cTr === "DM" && !carrierHasOf));
              const wallPlan = typeof findBestPassPlan === "function"
                ? findBestPassPlan(carrier, attNodes, defNodes, pitch, {
                    strictForward: !allowBackwardLayoff,
                    maxDist: maxWallDist,
                    isOneTwoPass: doOneTwo,
                    allowSafeFallback: isKeshinWall ? false : allowBackwardLayoff,
                    minForwardGain: isKeshinWall ? 2 : undefined,
                    minSafety: doOneTwo ? 0.32 : 0.42
                  })
                : null;
              const baseTabela = carrier.effOvr >= 80 ? 0.56 : 0.44;
              const persMod =
                cProf.archetype === "COLETIVISTA"
                  ? 0.16
                  : cProf.archetype === "ESTRATEGISTA"
                  ? 0.14
                  : cProf.archetype === "INDIVIDUALISTA"
                  ? -0.14
                  : cProf.archetype === "VELOZ"
                  ? -0.06
                  : 0;
              const skillMod =
                (!carrierHasOf
                  ? (cTr === "CB" ? 0.30 : (cTr === "DM" || cTr === "FB") ? 0.22 : 0.14)
                  : (cProf.archetype === "VELOZ" || cProf.archetype === "INDIVIDUALISTA" || isKeshinWall || techEdge >= 8) ? -0.12 : 0) +
                (markerHasDf && !carrierHasOf ? 0.14 : 0) +
                (carrier.stamina < duelMin ? 0.14 : 0);
              const roleTabelaMod =
                cTr === "AM" ? 0.18 :
                (cTr === "CM" || cTr === "WM" || cTr === "WB" || cTr === "WING" || cTr === "ST") ? 0.10 :
                isStPivotWall ? 0.16 : 0;
              const userStyleNow = attIsUser && !pitch.is5v5 ? getTactics().style : "free";
              const styleTabelaMod = userStyleNow === "possession" ? 0.10 : userStyleNow === "vertical" ? -0.05 : 0;
              const capAuraTabela = getSideCaptainAuraType(pitch, attIsUser ? "user" : "opp") === "COLLECTIVE" ? 0.12 : 0;
              const harmonyTabela =
                attIsUser && !pitch.is5v5 && (pitch.hissatsuTacticTimer || 0) > 0 && pitch.activeHissatsuTacticId === "raimon_harmony"
                  ? 0.20
                  : 0;
              let tabelaChance = Math.max(0.06, Math.min(0.84, baseTabela + persMod + skillMod + roleTabelaMod + styleTabelaMod + capAuraTabela + harmonyTabela));
              if (isKeshinWall) {
                const hasSecondCloseDef = defNodes.some((d) => d.uid !== closestDef.uid && d.role !== "GK" && !d.sentOff && visualPitchDist(d.x, d.y, carrier.x, carrier.y) <= 7.5);
                if (!hasSecondCloseDef) tabelaChance *= 0.28;
              }
              if (wallPlan && Math.random() < tabelaChance) {
                const launchAsOneTwo = doOneTwo && wallPlan.forwardGain >= -2;
                carrier.duelCooldown = 0.9;
                closestDef.duelCooldown = 0.9;
                launchContinuousPass(st, pitch, carrier, attNodes, defNodes, !allowBackwardLayoff, false, launchAsOneTwo, {
                  targetReceiver: wallPlan.receiver,
                  passPlan: wallPlan
                });
                return;
              }
            }
          }
        }
      }
    }

    // 2) Decisão tática contínua guiada por personalidade, Estilo, Postura, Camisa 10 e leitura do goleiro
    if (!ballAtFoot && !pitch.justKickedOff) {
      return;
    }
    const oppGkNow = defNodes.find((d) => d.role === "GK" && !d.sentOff);
    const gkVisDistNow = oppGkNow ? visualPitchDist(oppGkNow.x, oppGkNow.y, carrier.x, carrier.y) : 99;
    const gkUrgentPressure =
      carrier.role !== "GK" &&
      !pitch.justKickedOff &&
      carrier.carryTime >= 0.16 &&
      oppGkNow &&
      ((oppGkNow.isGkRushing && gkVisDistNow <= 12.5) || gkVisDistNow <= 8.5);

    if (carrier.decisionTimer <= 0 || gkUrgentPressure) {
      const cProf = typeof getNodePersonality === "function"
        ? getNodePersonality(carrier)
        : { archetype: "COLETIVISTA", ego: 0.5, vision: 0.55, combativeness: 0.5, roaming: 0.5, shotInstinct: 0.6, hasShMove: false, hasOfMove: false, hasCoopSh: false, quickOutletBias: 0.72 };
      const cTr = carrier.tacticalRole || carrier.role;
      const tacNow = getTactics();
      const userStyle = attIsUser && !pitch.is5v5 ? tacNow.style : "free";
      const userPosture = attIsUser && !pitch.is5v5 ? tacNow.posture : "balanced";
      const aceId = attIsUser && !pitch.is5v5 ? tacNow.acePlayerId : null;
      const isCarrierAce = Boolean(aceId && carrier.player?.id === aceId);
      const capAura = getSideCaptainAuraType(pitch, attIsUser ? "user" : "opp");
      const rawRelDiff = pitch.matchSupport?.relPwrDiff || 0;
      const sideRelDiff = attIsUser ? rawRelDiff : -rawRelDiff;
      const tempoFactor = sideRelDiff >= 0.14 ? 0.82 : sideRelDiff <= -0.14 ? 1.12 : 1.0;
      const sideUrgency = typeof getMatchSideUrgency === "function" ? getMatchSideUrgency(pitch, attIsUser ? "user" : "opp") : 0;
      const ownHalfStreak = pitch.ownHalfPassStreak || 0;
      // Estrategistas, instintivos e estilo Vertical decidem mais rápido
      const mindSpeed = (cProf.archetype === "ESTRATEGISTA" ? 0.88 : cProf.archetype === "INDIVIDUALISTA" ? 0.92 : 1.0) * (userStyle === "vertical" ? 0.90 : 1.0);
      carrier.decisionTimer = (0.21 + Math.random() * 0.12) * tempoFactor * mindSpeed * (1 - sideUrgency * 0.24);

      if (pitch.justKickedOff) {
        pitch.justKickedOff = false;
        launchContinuousPass(st, pitch, carrier, attNodes, defNodes, false, true);
        return;
      }

      if (carrier.role === "GK") {
        const gkReleaseSec = cProf.quickOutletBias || (cProf.archetype === "GOLEIRO_LIBERO" ? 0.44 : 0.72);
        if (carrier.carryTime >= gkReleaseSec) {
          const gkPlan = typeof findBestPassPlan === "function"
            ? findBestPassPlan(carrier, attNodes, defNodes, pitch, {
                strictForward: true,
                isGkOutlet: true,
                safeRestart: true,
                allowSafeFallback: true
              })
            : null;
          launchContinuousPass(st, pitch, carrier, attNodes, defNodes, true, true, false, gkPlan ? {
            targetReceiver: gkPlan.receiver,
            passPlan: gkPlan
          } : {});
        }
        return;
      }

      const dir = attIsUser ? 1 : -1;
      const oppGoalX = attIsUser ? 96 : 4;
      const effGoalDist = calcGoalPitchDist(carrier.x, carrier.y, attIsUser);
      const inPenaltyX = attIsUser ? carrier.x >= 75 : carrier.x <= 25;
      const deepBox = attIsUser ? carrier.x >= 79 : carrier.x <= 21;
      const centralLane = carrier.y >= 24 && carrier.y <= 76;
      const shootableAngle = Math.abs(carrier.y - 50) <= (deepBox ? 33 : 31);
      const inFinalThird = attIsUser ? carrier.x >= 58 : carrier.x <= 42;

      const oppGk = oppGkNow;
      const oppGkElem = oppGk?.player?.element;
      const carrierElem = carrier.player?.element;
      const isCarrierDisadvVsGk = Boolean(carrierElem && oppGkElem && ELEMENT_ADVANTAGE[oppGkElem] === carrierElem);

      const oppOutfieldDefs = defNodes.filter((d) => d.role !== "GK" && !d.sentOff);
      const cutTargetX = oppGoalX - dir * 10;
      const cutTargetY = carrier.y < 50 ? 40 : 60;
      let nearestDefDist = 99;
      let nearestAheadDefDist = 99;
      let blockingDefs = 0;
      let laneBlockers = 0;
      let interiorBlockers = 0;
      oppOutfieldDefs.forEach((d) => {
        const dd = visualPitchDist(d.x, d.y, carrier.x, carrier.y);
        if (dd < nearestDefDist) nearestDefDist = dd;
        const isAhead = attIsUser ? d.x >= carrier.x - 1 : d.x <= carrier.x + 1;
        if (isAhead && dd < nearestAheadDefDist) nearestAheadDefDist = dd;
        if (isAhead && Math.abs(d.y - carrier.y) <= 13 && Math.abs(d.x - carrier.x) <= 16) blockingDefs++;
        if (isAhead && pointToSegmentDist(d.x, d.y, carrier.x, carrier.y, oppGoalX, 50) <= 4.4) {
          laneBlockers++;
        }
        if (isAhead) {
          const projCut = projectPointOnSegment(d.x, d.y, carrier.x, carrier.y, cutTargetX, cutTargetY);
          if (projCut.t >= 0.05 && visualPitchDist(d.x, d.y, projCut.x, projCut.y) <= 4.4) {
            interiorBlockers++;
          }
        }
      });

      const oppDefLineX = oppOutfieldDefs.length > 0
        ? (attIsUser ? Math.max(...oppOutfieldDefs.map((d) => d.x)) : Math.min(...oppOutfieldDefs.map((d) => d.x)))
        : (attIsUser ? 84 : 16);

      const isLegalPassTarget = (n) => {
        if (pitch.is5v5) return true;
        return attIsUser
          ? (n.x <= 50 || n.x <= carrier.x + 0.6 || n.x <= oppDefLineX + 0.6)
          : (n.x >= 50 || n.x >= carrier.x - 0.6 || n.x >= oppDefLineX - 0.6);
      };

      const isPassLaneClearTo = (n, minDefSeg = 3.1, minGkSeg = 5.4) => {
        if (!n) return false;
        for (let i = 0; i < oppOutfieldDefs.length; i++) {
          const d = oppOutfieldDefs[i];
          if ((d.staggerTimer || 0) > 0) continue;
          const proj = projectPointOnSegment(d.x, d.y, carrier.x, carrier.y, n.x, n.y);
          if (proj.t >= 0.12 && proj.t <= 0.88 && visualPitchDist(d.x, d.y, proj.x, proj.y) < minDefSeg) {
            return false;
          }
        }
        if (oppGkNow) {
          const gkAtRec = visualPitchDist(oppGkNow.x, oppGkNow.y, n.x, n.y);
          const gkProj = projectPointOnSegment(oppGkNow.x, oppGkNow.y, carrier.x, carrier.y, n.x, n.y);
          const gkAtSeg = visualPitchDist(oppGkNow.x, oppGkNow.y, gkProj.x, gkProj.y);
          if (gkAtRec < minGkSeg || gkAtSeg < minGkSeg) return false;
        }
        return true;
      };

      const prioritizedAttNodes = aceId
        ? [...attNodes].sort((a, b) => (b.player?.id === aceId ? 1 : 0) - (a.player?.id === aceId ? 1 : 0))
        : attNodes;

      const betterShotEntry = prioritizedAttNodes
        .filter((n) => {
          if (n.uid === carrier.uid || n.role === "GK" || n.sentOff || !isLegalPassTarget(n)) return false;
          const nGoalDist = calcGoalPitchDist(n.x, n.y, attIsUser);
          const nOpen = !oppOutfieldDefs.some((d) => visualPitchDist(d.x, d.y, n.x, n.y) < 6.0);
          const betterAngle = nGoalDist + 2.5 < effGoalDist && Math.abs(n.y - 50) <= 22;
          const sameOrAhead = attIsUser ? n.x >= carrier.x - 3 : n.x <= carrier.x + 3;
          return nOpen && betterAngle && sameOrAhead;
        })
        .map((n) => ({
          node: n,
          plan: typeof evaluatePassPlan === "function" ? evaluatePassPlan(carrier, n, defNodes, pitch, { strictForward: true }) : null
        }))
        .find((e) => (typeof evaluatePassPlan !== "function" || (e.plan && e.plan.safetyScore >= 0.46 && e.plan.endpointMargin >= 0.04))) || null;
      const betterShotTeammate = betterShotEntry?.node || null;
      const betterShotPlan = betterShotEntry?.plan || null;

      const betterElemEntry = prioritizedAttNodes
        .filter((n) => {
          if (n.uid === carrier.uid || n.role === "GK" || n.sentOff || !isLegalPassTarget(n)) return false;
          const fwd = attIsUser ? n.x >= Math.max(58, carrier.x - 4) : n.x <= Math.min(42, carrier.x + 4);
          const el = n.player?.element;
          const open = !oppOutfieldDefs.some((d) => visualPitchDist(d.x, d.y, n.x, n.y) < 5.5);
          return fwd && open && el && oppGkElem && ELEMENT_ADVANTAGE[oppGkElem] !== el;
        })
        .map((n) => ({
          node: n,
          plan: typeof evaluatePassPlan === "function" ? evaluatePassPlan(carrier, n, defNodes, pitch, { strictForward: true }) : null
        }))
        .find((e) => (typeof evaluatePassPlan !== "function" || (e.plan && e.plan.safetyScore >= 0.46 && e.plan.endpointMargin >= 0.04))) || null;
      const betterElemTeammate = betterElemEntry?.node || null;
      const betterElemPlan = betterElemEntry?.plan || null;

      const roll = Math.random();
      const effShotInstinct = Math.min(0.98, cProf.shotInstinct + (isCarrierAce ? 0.08 : 0));
      const longMove = getNodeLongShotMove(carrier);
      const canShootOrLong = effGoalDist <= 26.5 || Boolean(longMove);

      // TESTE BETA: Desobediência tática por Respeito baixo ao técnico / Insatisfação individual ou Treta Aberta!
      if (attIsUser && !pitch.is5v5 && typeof isBetaMode === "function" && isBetaMode()) {
        if (!st.betaMatchStats) {
          st.betaMatchStats = {
            disobediences: 0,
            feudSnubs: 0,
            honoredPromises: 0,
            brokenPromises: 0,
            ballHogIncident: null,
            breakthroughs: []
          };
        }
        if (!Array.isArray(st.betaMatchStats.breakthroughs)) st.betaMatchStats.breakthroughs = [];
        const respectInfo = typeof getCoachRespectInfo === "function" ? getCoachRespectInfo() : { value: 66, tier: "MID" };
        const pMood = typeof getPlayerRespectStatus === "function" ? getPlayerRespectStatus(carrier.player?.id) : { mood: "NEUTRAL" };
        if (
          betterShotTeammate &&
          typeof getBetaPairArc === "function" &&
          st.betaMatchStats.feudSnubs < 2
        ) {
          const pairArc = getBetaPairArc(carrier.player, betterShotTeammate.player);
          if (pairArc && pairArc.state === "TRETA_ABERTA" && Math.random() < 0.34 && canShootOrLong && effGoalDist <= 38) {
            st.betaMatchStats.feudSnubs += 1;
            if (!st.betaMatchStats.ballHogIncident) {
              st.betaMatchStats.ballHogIncident = {
                hogId: carrier.player.id,
                hogName: carrier.player.name,
                victimId: betterShotTeammate.player.id,
                victimName: betterShotTeammate.player.name,
                minute: st.minute,
                reason: "feud"
              };
            }
            showNodeBadge(pitch, carrier.uid, "💢 Ignorou passe!", "badge-lost", 1300);
            if (typeof prependNarrationLine === "function") {
              prependNarrationLine(
                st,
                "nar-save",
                `${st.minute}' 💢 ${carrier.player.name} evitou tocar para ${betterShotTeammate.player.name} (treta no vestiário) e arriscou por conta própria!`,
                null,
                null,
                null
              );
            }
            launchContinuousShot(st, pitch, carrier, defNodes, attSupport, defSupport, ovrDiff, attNodes, { forceLongShot: Boolean(longMove && effGoalDist > 26) });
            return;
          }
        }
        if (
          !st.betaMatchStats.ballHogIncident &&
          betterShotTeammate &&
          canShootOrLong &&
          effGoalDist <= 34 &&
          carrier.carryTime >= 0.35 &&
          (cProf.ego >= 0.65 || isCarrierAce) &&
          Math.random() < 0.08
        ) {
          st.betaMatchStats.ballHogIncident = {
            hogId: carrier.player.id,
            hogName: carrier.player.name,
            victimId: betterShotTeammate.player.id,
            victimName: betterShotTeammate.player.name,
            minute: st.minute,
            reason: "ego"
          };
          showNodeBadge(pitch, carrier.uid, "😤 Segurou a bola!", "badge-lost", 1300);
          if (typeof prependNarrationLine === "function") {
            prependNarrationLine(
              st,
              "nar-save",
              `${st.minute}' 😤 ${carrier.player.name} fominha! Segurou a bola e bateu sozinho com ${betterShotTeammate.player.name} livre na área!`,
              null,
              null,
              null
            );
          }
          launchContinuousShot(st, pitch, carrier, defNodes, attSupport, defSupport, ovrDiff, attNodes, { forceLongShot: Boolean(longMove && effGoalDist > 26) });
          return;
        }
        const isUnhappyOrLowRespect = respectInfo.tier === "LOW" || pMood.mood === "UNHAPPY";
        if (
          isUnhappyOrLowRespect &&
          st.betaMatchStats.disobediences < 3 &&
          carrier.carryTime >= 0.35 &&
          canShootOrLong &&
          effGoalDist <= 38 &&
          (userStyle === "possession" || userPosture === "defensive" || betterShotTeammate)
        ) {
          const disobeyProb = respectInfo.value < 30 ? 0.24 : respectInfo.tier === "LOW" ? 0.16 : 0.14;
          if (Math.random() < disobeyProb) {
            st.betaMatchStats.disobediences += 1;
            const orderTxt = userStyle === "possession" ? "de posse" : userPosture === "defensive" ? "recuada" : "tática";
            if (typeof prependNarrationLine === "function") {
              prependNarrationLine(
                st,
                "nar-save",
                `${st.minute}' ⚠️ ${carrier.player.name} ignorou a ordem ${orderTxt} do técnico e tentou resolver sozinho!`,
                null,
                null,
                null
              );
            }
            launchContinuousShot(st, pitch, carrier, defNodes, attSupport, defSupport, ovrDiff, attNodes, { forceLongShot: Boolean(longMove && effGoalDist > 25) });
            return;
          }
        }
      }

      const hasActiveAheadDefForChallenge = Boolean(
        pitch.challengeMeta?.mustBeatDefender &&
        oppOutfieldDefs.some((d) => (d.staggerTimer || 0) <= 0 && (attIsUser ? d.x >= carrier.x - 1.5 : d.x <= carrier.x + 1.5))
      );

      // LONG SHOT: técnica de Chute Longo (mais frequente para especialistas, Camisa 10 e estilo Vertical)
      const inLongZone = attIsUser ? (carrier.x >= 32 && carrier.x < 68) : (carrier.x <= 68 && carrier.x > 32);
      const isTrailing2H = st.minute >= 46 && (attIsUser ? (st.userScore || 0) < (st.oppScore || 0) : (st.oppScore || 0) < (st.userScore || 0));
      const longShotChance =
        (carrier.role === "FW" || carrier.role === "MF" ? 0.25 : cTr === "LIB" ? 0.18 : 0.12) +
        (effShotInstinct - 0.5) * 0.14 +
        (userStyle === "vertical" ? 0.06 : 0) +
        (laneBlockers === 0 ? 0.08 : 0) +
        (isTrailing2H ? 0.08 : 0);
      const stamThLong = typeof getStaminaBandThresholds === "function" ? getStaminaBandThresholds() : { chainMin: 48 };
      if (
        !hasActiveAheadDefForChallenge &&
        longMove &&
        inLongZone &&
        carrier.stamina >= stamThLong.chainMin &&
        carrier.carryTime >= 0.38 &&
        nearestDefDist >= 4.0 &&
        !isCarrierDisadvVsGk &&
        roll < longShotChance
      ) {
        launchContinuousShot(st, pitch, carrier, defNodes, attSupport, defSupport, ovrDiff, attNodes, { forceLongShot: true });
        return;
      }

      // REAÇÃO À SAÍDA DO GOLEIRO: se o GK está saindo para abafar, decide AGORA (chuta antes do abafa ou rola pro tap-in!)
      if (gkUrgentPressure && shootableAngle && (canShootOrLong || effGoalDist <= 24.0)) {
        if (
          betterShotTeammate &&
          (cProf.archetype === "COLETIVISTA" || cProf.archetype === "ESTRATEGISTA") &&
          Math.random() < (0.45 + cProf.vision * 0.35)
        ) {
          launchContinuousPass(st, pitch, carrier, attNodes, defNodes, true, false, false, {
            targetReceiver: betterShotTeammate,
            passPlan: betterShotPlan || undefined
          });
          return;
        }
        launchContinuousShot(st, pitch, carrier, defNodes, attSupport, defSupport, ovrDiff, attNodes);
        return;
      }

      // INSTINTO DE FINALIZAÇÃO: livre pro gol CHUTA! Só quem tem técnica SH ou FW arrisca de fora da área
      const isKeshinNow = carrier.keshinState === "ACTIVE";
      const hasShAbility = Boolean(cProf.hasShMove || effRoleOrPos(carrier) === "FW" || isKeshinNow);
      const postureShotMod = userPosture === "offensive" ? 0.10 : userPosture === "defensive" ? -0.10 : 0;
      const clearShotRange = !hasShAbility
        ? 17.0
        : Math.min(
            29.5,
            (cProf.archetype === "INDIVIDUALISTA" ? 25.5 : effRoleOrPos(carrier) === "FW" ? 25.0 : 23.5) +
              (userStyle === "vertical" ? 1.0 : 0) +
              (isKeshinNow ? 4.0 : 0)
          );
      const isClearOnGoal = laneBlockers === 0 && shootableAngle && effGoalDist <= clearShotRange;
      const clearBoxShot =
        inPenaltyX &&
        centralLane &&
        effGoalDist <= (isKeshinNow ? 26.5 : 23.5) &&
        (laneBlockers === 0 || (laneBlockers <= (isKeshinNow ? 2 : 1) && effGoalDist <= (isKeshinNow ? 22.0 : 18.5))) &&
        (hasShAbility || effGoalDist <= 16.5);
      const pointBlankShot = effGoalDist <= 17.5 && Math.abs(carrier.y - 50) <= 27;
      const openShotTrigger =
        isClearOnGoal &&
        (effGoalDist <= (isKeshinNow ? 25.0 : 20.5) ||
          roll <
            Math.min(
              0.98,
              0.56 +
                effShotInstinct * 0.34 +
                (sideRelDiff >= 0.14 ? 0.10 : 0) +
                (userStyle === "vertical" ? 0.12 : 0) +
                (isKeshinNow ? 0.26 : 0) +
                postureShotMod
            ));
      const contestedOpportunityShot =
        !hasActiveAheadDefForChallenge &&
        hasShAbility &&
        effGoalDist <= (isKeshinNow ? 27.5 : 23.5) &&
        laneBlockers <= (isKeshinNow ? 2 : 1) &&
        shootableAngle &&
        roll <
          Math.max(
            0.05,
            0.16 +
              cProf.ego * 0.24 +
              (effRoleOrPos(carrier) === "FW" ? 0.06 : -0.04) +
              (isKeshinNow ? 0.28 : 0) +
              (cProf.hasCoopSh ? 0.10 : 0) +
              (userStyle === "vertical" ? 0.08 : userStyle === "possession" ? -0.08 : 0) +
              postureShotMod
          );

      const wantsToShootRaw = pointBlankShot || clearBoxShot || openShotTrigger || contestedOpportunityShot;
      const canCutCloserFirst =
        !isKeshinNow &&
        Math.abs(carrier.y - 50) >= 22 &&
        interiorBlockers === 0 &&
        nearestAheadDefDist >= 5.5 &&
        effGoalDist > 16.5 &&
        !gkUrgentPressure &&
        !pointBlankShot;
      let wantsToShoot = wantsToShootRaw && (!canCutCloserFirst || roll < 0.36);
      if (wantsToShoot && !isKeshinNow && !pointBlankShot && Math.abs(carrier.y - 50) >= 22 && effGoalDist > 17.5) {
        const hasBoxRunner = prioritizedAttNodes.some((n) => (
          n.uid !== carrier.uid && n.role !== "GK" && !n.sentOff && isLegalPassTarget(n) &&
          (attIsUser ? n.x >= 66 : n.x <= 34) && Math.abs(n.y - 50) <= 22
        ));
        if (hasBoxRunner && roll < 0.65) {
          wantsToShoot = false;
        }
      }

      if (wantsToShoot) {
        if (
          !isKeshinNow &&
          betterShotTeammate &&
          effGoalDist > 12.5 &&
          cProf.archetype !== "INDIVIDUALISTA" &&
          Math.random() < (cProf.vision * 0.52 - cProf.ego * 0.22)
        ) {
          launchContinuousPass(st, pitch, carrier, attNodes, defNodes, true, false, false, {
            targetReceiver: betterShotTeammate,
            passPlan: betterShotPlan || undefined
          });
          return;
        }
        if (!isKeshinNow && isCarrierDisadvVsGk && betterElemTeammate && effGoalDist > 14 && cProf.ego < 0.72 && roll < 0.42) {
          launchContinuousPass(st, pitch, carrier, attNodes, defNodes, true, false, false, {
            targetReceiver: betterElemTeammate,
            passPlan: betterElemPlan || undefined
          });
          return;
        }
        if (effGoalDist > 16.5 && laneBlockers >= 1 && blockingDefs >= 2 && betterShotTeammate && Math.random() < (isKeshinNow ? 0.18 : (0.30 + cProf.vision * 0.35))) {
          launchContinuousPass(st, pitch, carrier, attNodes, defNodes, true, false, false, {
            targetReceiver: betterShotTeammate,
            passPlan: betterShotPlan || undefined
          });
          return;
        }
        launchContinuousShot(st, pitch, carrier, defNodes, attSupport, defSupport, ovrDiff, attNodes);
        return;
      }

      // VOLEIO / PASSE RASTEIRO NA ÁREA: se recebeu cruzamento ou passe rasteiro fresco na área, bate de primeira!
      if ((carrier.crossVolleyTimer || 0) > 0 && Math.abs(carrier.y - 50) <= 25 && effGoalDist <= 24.5) {
        launchContinuousShot(st, pitch, carrier, defNodes, attSupport, defSupport, ovrDiff, attNodes);
        return;
      }

      // JOGADA DE PONTA INTELIGENTE: prioriza corte p/ dentro quando livre; senão alterna passe rasteiro (cutback) e cruzamento limpo!
      const isWideFinalThird = (attIsUser ? carrier.x >= 65 : carrier.x <= 35) && Math.abs(carrier.y - 50) >= 16;
      const deepWide = attIsUser ? carrier.x >= 75 : carrier.x <= 25;
      const isFreeWideToCutIn = isWideFinalThird && interiorBlockers === 0 && !deepWide && nearestAheadDefDist >= 5.5 && cTr !== "FB" && cTr !== "WB";
      if (isWideFinalThird && carrier.carryTime >= 0.22 && (deepWide || interiorBlockers >= 1 || cTr === "FB" || cTr === "WB" || nearestAheadDefDist < 5.5)) {
        // A) Cutback rasteiro para quem chega na marca do pênalti / entrada da área
        const cutbackPlans = prioritizedAttNodes
          .filter((n) => {
            if (n.uid === carrier.uid || n.role === "GK" || n.sentOff || !isLegalPassTarget(n)) return false;
            const inCutZone = (attIsUser ? (n.x >= 66 && n.x <= 84) : (n.x <= 34 && n.x >= 16)) && Math.abs(n.y - 50) <= 22;
            if (!inCutZone) return false;
            const recDefDist = oppOutfieldDefs.reduce((mn, d) => Math.min(mn, visualPitchDist(d.x, d.y, n.x, n.y)), 99);
            const gkDistToRec = oppGk ? visualPitchDist(oppGk.x, oppGk.y, n.x, n.y) : 99;
            return recDefDist >= 3.8 && gkDistToRec >= 5.8;
          })
          .map((n) => {
            const pl = typeof evaluatePassPlan === "function"
              ? evaluatePassPlan(carrier, n, defNodes, pitch, { isCutback: true })
              : null;
            const score =
              (n.role === "FW" ? 3 : n.tacticalRole === "AM" ? 2.5 : n.role === "MF" ? 1.5 : 0) +
              (n.player?.id === aceId ? 2 : 0) -
              Math.abs(n.y - 50) * 0.05 +
              (pl ? pl.safetyScore * 2.5 : 0);
            return { node: n, plan: pl, score };
          })
          .filter((e) => (typeof evaluatePassPlan !== "function" || (e.plan && e.plan.safetyScore >= 0.36)))
          .sort((a, b) => b.score - a.score);
        const cutbackPick = cutbackPlans[0] || null;
        if (cutbackPick && !isKeshinNow && (deepWide || interiorBlockers >= 1 || nearestAheadDefDist < 6.0 || roll < 0.72)) {
          launchContinuousPass(st, pitch, carrier, attNodes, defNodes, true, false, false, {
            targetReceiver: cutbackPick.node,
            isCutback: true,
            passPlan: cutbackPick.plan || undefined
          });
          return;
        }

        // B) Cruzamento aéreo seletivo somente quando o alvo está em condição real (longe do GK e livre ou pivô forte)
        const crossPlans = prioritizedAttNodes
          .filter((n) => {
            if (n.uid === carrier.uid || n.role === "GK" || n.sentOff || !isLegalPassTarget(n)) return false;
            const inBox = (attIsUser ? n.x >= 66 : n.x <= 34) && Math.abs(n.y - 50) <= 23;
            if (!inBox) return false;
            const gkDistToRec = oppGk ? visualPitchDist(oppGk.x, oppGk.y, n.x, n.y) : 99;
            if (gkDistToRec < 5.8) return false;
            const recDefDist = oppOutfieldDefs.reduce((mn, d) => Math.min(mn, visualPitchDist(d.x, d.y, n.x, n.y)), 99);
            const tightMarkers = oppOutfieldDefs.filter((d) => visualPitchDist(d.x, d.y, n.x, n.y) < 4.8).length;
            return recDefDist >= 3.4 || ((n.attrs?.fis || 75) >= 80 && tightMarkers <= 1 && recDefDist >= 2.6);
          })
          .map((n) => {
            const pl = typeof evaluatePassPlan === "function"
              ? evaluatePassPlan(carrier, n, defNodes, pitch, { isCross: true })
              : null;
            const recD = oppOutfieldDefs.reduce((mn, d) => Math.min(mn, visualPitchDist(d.x, d.y, n.x, n.y)), 99);
            const score =
              (recD >= 5.2 ? 4.0 : 0) +
              (n.role === "FW" ? 3 : n.role === "MF" ? 1 : 0) +
              ((n.attrs?.fis || 75) >= 84 ? 1.5 : 0) +
              (n.player?.id === aceId ? 2 : 0) +
              (pl ? pl.safetyScore * 2.5 : 0);
            return { node: n, plan: pl, score };
          })
          .filter((e) => (typeof evaluatePassPlan !== "function" || (e.plan && e.plan.safetyScore >= 0.28)))
          .sort((a, b) => b.score - a.score);
        const boxPick = crossPlans[0] || null;
        let crossProb =
          (cTr === "FB" || cTr === "WB" || cTr === "WM")
            ? Math.min(0.90, 0.74 + cProf.vision * 0.14)
            : cTr === "WING"
            ? (cProf.archetype === "INDIVIDUALISTA" ? 0.30 : Math.min(0.84, 0.64 + cProf.vision * 0.14))
            : Math.min(0.76, 0.46 + cProf.vision * 0.20 - cProf.ego * 0.14);
        if (interiorBlockers === 0 && !deepWide) {
          crossProb *= 0.42;
        }
        if (boxPick && !isKeshinNow && Math.random() < crossProb) {
          launchContinuousPass(st, pitch, carrier, attNodes, defNodes, true, false, false, {
            targetReceiver: boxPick.node,
            isCross: true,
            passPlan: boxPick.plan || undefined
          });
          return;
        }
      }

      // Procura enfiada de bola / passe em profundidade nas costas da zaga (AM/CM/LIB/Estrategistas!)
      const spaceBehindDef = attIsUser ? (oppGoalX - oppDefLineX) : (oppDefLineX - oppGoalX);
      const throughPlans = prioritizedAttNodes
        .filter((n) => {
          if (n.uid === carrier.uid || n.role === "GK" || n.sentOff || !isLegalPassTarget(n)) return false;
          const fwdGain = attIsUser ? (n.x - carrier.x) : (carrier.x - n.x);
          if (fwdGain < 4) return false;
          const tightMarkers = oppOutfieldDefs.filter((d) => visualPitchDist(d.x, d.y, n.x, n.y) < 5.4).length;
          if (tightMarkers > 1) return false;
          const openGrass = attIsUser ? (oppDefLineX - n.x) : (n.x - oppDefLineX);
          const nearDefLine = attIsUser
            ? (oppDefLineX - n.x >= -0.4 && oppDefLineX - n.x <= 9.0)
            : (n.x - oppDefLineX >= -0.4 && n.x - oppDefLineX <= 9.0);
          const attackerRole = n.role === "FW" || n.tacticalRole === "WING" || n.tacticalRole === "AM" || n.tacticalRole === "WM" || n.tacticalRole === "WB";
          return ((nearDefLine && spaceBehindDef >= 11 && attackerRole) || (openGrass >= 5 && tightMarkers === 0));
        })
        .map((x) => {
          const pl = typeof evaluatePassPlan === "function"
            ? evaluatePassPlan(carrier, x, defNodes, pitch, { forceSpacePass: true })
            : null;
          const xp = typeof getNodePersonality === "function" ? getNodePersonality(x) : {};
          const score =
            (x.player?.id === aceId ? 3 : 0) +
            (xp.archetype === "VELOZ" ? 2.5 : 0) +
            (x.role === "FW" ? 1.5 : 0) +
            (x.keshinState === "ACTIVE" ? 4.0 : 0) +
            ((x.attrs?.vel || 75) - 75) * 0.08 +
            (pl ? pl.safetyScore * 3.0 + (pl.endpointMargin || 0) * 2.0 : 0);
          return { node: x, plan: pl, score };
        })
        .filter((e) => (typeof evaluatePassPlan !== "function" || (e.plan && e.plan.isThroughBall && e.plan.safetyScore >= 0.44 && e.plan.endpointMargin >= 0.06)))
        .sort((a, b) => b.score - a.score);
      const throughPick = throughPlans[0] || null;

      const roleThroughBias =
        cTr === "AM" ? 0.24 :
        (cTr === "CM" || cTr === "LIB") ? 0.14 :
        cTr === "DM" ? 0.06 :
        cTr === "CB" ? -0.26 : 0;
      const throughProb = Math.max(
        0.05,
        Math.min(
          0.88,
          0.20 +
            cProf.vision * 0.30 -
            cProf.ego * 0.12 +
            roleThroughBias +
            ((carrier.attrs?.tec || 75) >= 84 ? 0.08 : 0) +
            (userStyle === "vertical" ? 0.16 : userStyle === "possession" ? -0.06 : 0) +
            (capAura === "STRATEGIST" ? 0.14 : 0)
        )
      );
      const isPlaymakerForThrough = cTr === "AM" || cTr === "CM" || cTr === "LIB" || cProf.archetype === "ESTRATEGISTA";
      if (throughPick && !isFreeWideToCutIn && !isKeshinNow && carrier.carryTime >= 0.30 && nearestDefDist >= 3.8 && (!isClearOnGoal || (isPlaymakerForThrough && effGoalDist > 18.5)) && roll < throughProb) {
        launchContinuousPass(st, pitch, carrier, attNodes, defNodes, true, false, false, {
          targetReceiver: throughPick.node,
          forceSpacePass: true,
          passPlan: throughPick.plan || undefined
        });
        return;
      }

      // Aciona o atacante com Incorporação ativa à frente no campo ofensivo!
      if (!isKeshinNow && !isClearOnGoal && carrier.carryTime >= 0.22 && typeof evaluatePassPlan === "function") {
        const keshinTargets = prioritizedAttNodes
          .filter((n) => {
            if (n.uid === carrier.uid || n.role === "GK" || n.sentOff || n.keshinState !== "ACTIVE" || !isLegalPassTarget(n)) return false;
            const fwdGain = attIsUser ? (n.x - carrier.x) : (carrier.x - n.x);
            const inAttHalf = attIsUser ? n.x >= 44 : n.x <= 56;
            return fwdGain >= 2 && inAttHalf;
          })
          .map((n) => ({
            node: n,
            plan: evaluatePassPlan(carrier, n, defNodes, pitch, { strictForward: true })
          }))
          .filter((e) => e.plan && e.plan.safetyScore >= 0.38)
          .sort((a, b) => (b.plan.safetyScore - a.plan.safetyScore));
        if (keshinTargets[0] && roll < 0.72) {
          launchContinuousPass(st, pitch, carrier, attNodes, defNodes, true, false, false, {
            targetReceiver: keshinTargets[0].node,
            passPlan: keshinTargets[0].plan
          });
          return;
        }
      }

      // Livre rumo ao gol ou livre na ponta com caminho aberto para cortar para dentro -> segue conduzindo até finalizar!
      if (
        isClearOnGoal ||
        (inFinalThird && Math.abs(carrier.y - 50) >= 18 && interiorBlockers === 0 && nearestAheadDefDist >= 5.5 && (hasShAbility || cTr === "WING" || cTr === "ST" || cTr === "AM" || cTr === "WM"))
      ) {
        return;
      }

      const inAttHalfNow = attIsUser ? carrier.x >= 50 : carrier.x <= 50;
      const hasOpenRunAhead = blockingDefs === 0 && nearestAheadDefDist >= 8.2 && (carrier.role !== "DF" || isKeshinNow || inAttHalfNow || sideUrgency >= 0.45);
      const dfUrgentForward = carrier.role === "DF" && !inAttHalfNow && (sideUrgency >= 0.35 || ownHalfStreak >= 2);

      // Se está com Incorporação ativa, JAMAIS recua a bola! Busca combate, chute ou passe estritamente pra frente.
      if (isKeshinNow) {
        if (blockingDefs >= 2) {
          if (effGoalDist <= 28.5 && shootableAngle && typeof launchContinuousShot === "function") {
            launchContinuousShot(st, pitch, carrier, defNodes, attSupport, defSupport, ovrDiff, attNodes);
            return;
          }
          const keshinCombo = typeof findBestPassPlan === "function"
            ? findBestPassPlan(carrier, attNodes, defNodes, pitch, {
                strictForward: false,
                minForwardGain: -2,
                allowKeshinRecycle: true,
                allowSafeFallback: false,
                isOneTwoPass: true,
                minSafety: 0.34,
                maxDist: 28
              })
            : null;
          if (keshinCombo) {
            launchContinuousPass(st, pitch, carrier, attNodes, defNodes, false, false, !keshinCombo.isThroughBall, {
              targetReceiver: keshinCombo.receiver,
              passPlan: keshinCombo
            });
            return;
          }
        } else if (carrier.carryTime >= 0.48 && roll < 0.30 && typeof findBestPassPlan === "function") {
          const keshinFwd = findBestPassPlan(carrier, attNodes, defNodes, pitch, {
            strictForward: true,
            minForwardGain: 3,
            allowSafeFallback: false,
            isOneTwoPass: true,
            minSafety: 0.38,
            maxDist: 30
          });
          if (keshinFwd) {
            launchContinuousPass(st, pitch, carrier, attNodes, defNodes, true, false, !keshinFwd.isThroughBall, {
              targetReceiver: keshinFwd.receiver,
              passPlan: keshinFwd
            });
            return;
          }
        }
        carrier.vx = (carrier.vx || 0) + dir * 5.0;
        return;
      }

      // INVERSÃO DE JOGO: quando está cercado em um lado e há colega livre avançado ou na mesma linha do flanco oposto!
      if (!hasOpenRunAhead && blockingDefs >= 2 && carrier.carryTime >= 0.45 && cProf.ego < 0.72) {
        const oppFlankPlans = prioritizedAttNodes
          .filter((n) => {
            if (n.uid === carrier.uid || n.role === "GK" || n.sentOff || !isLegalPassTarget(n)) return false;
            const fwdGainSwitch = attIsUser ? (n.x - carrier.x) : (carrier.x - n.x);
            if (fwdGainSwitch < (inFinalThird ? -3 : -9)) return false;
            const isOppSide = carrier.y < 50 ? n.y > 54 : n.y < 46;
            const nOpen = !oppOutfieldDefs.some((d) => visualPitchDist(d.x, d.y, n.x, n.y) < 7.5);
            return isOppSide && nOpen;
          })
          .map((n) => ({
            node: n,
            plan: typeof evaluatePassPlan === "function" ? evaluatePassPlan(carrier, n, defNodes, pitch, {}) : null
          }))
          .filter((e) => (typeof evaluatePassPlan !== "function" || (e.plan && e.plan.safetyScore >= 0.46)))
          .sort((a, b) => (b.plan?.totalScore || 0) - (a.plan?.totalScore || 0));
        const oppositeFlankPick = oppFlankPlans[0] || null;
        if (oppositeFlankPick && roll < 0.48 + cProf.vision * 0.24) {
          launchContinuousPass(st, pitch, carrier, attNodes, defNodes, false, false, false, {
            targetReceiver: oppositeFlankPick.node,
            passPlan: oppositeFlankPick.plan || undefined
          });
          return;
        }
      }

      // Passes de construção / overlap de lateral / reciclagem pensada
      const stamThAi = typeof getStaminaBandThresholds === "function" ? getStaminaBandThresholds() : { green: 70, red: 45, chainMin: 48, softTired: 42 };
      const fbOverlapLane =
        (cTr === "FB" || cTr === "WB") &&
        Math.abs(carrier.y - 50) >= 18 &&
        !isWideFinalThird &&
        nearestAheadDefDist >= 6.0 &&
        carrier.stamina >= stamThAi.chainMin;
      const fastCarrierSpace = ((cProf.archetype === "VELOZ" || cProf.archetype === "INDIVIDUALISTA") && nearestAheadDefDist >= 6.4) || fbOverlapLane || hasOpenRunAhead;
      const tiredPass = carrier.stamina < stamThAi.softTired && roll < 0.58;
      const pressPass = (nearestAheadDefDist < 6.8 || nearestDefDist < 4.5) && roll < (0.36 + cProf.vision * 0.24 - cProf.ego * 0.18);
      const boxedInFinalThird = inFinalThird && laneBlockers >= 1 && blockingDefs >= 2 && carrier.carryTime >= 0.72;
      const crowdedRecycle = boxedInFinalThird && roll < (0.30 + cProf.vision * 0.32 - cProf.ego * 0.14);
      const baseHoldLimit = cProf.archetype === "INDIVIDUALISTA" ? 3.2 : cProf.archetype === "COLETIVISTA" ? 1.85 : 2.5;
      const holdLimit = userStyle === "possession" ? baseHoldLimit * 0.85 : baseHoldLimit;
      const flowPass =
        (dfUrgentForward && carrier.carryTime >= 0.35) ||
        (!inFinalThird &&
          !fastCarrierSpace &&
          carrier.carryTime >= (cProf.archetype === "COLETIVISTA" || userStyle === "possession" ? 0.68 : 1.05) &&
          roll <
            ((carrier.role === "DF" ? 0.64 : 0.34 + cProf.vision * 0.22 - cProf.ego * 0.18) +
              (userStyle === "possession" ? 0.14 : 0)));
      const isFreeWideAdvance = inFinalThird && Math.abs(carrier.y - 50) >= 18 && interiorBlockers === 0;
      const forceRecycle =
        !hasOpenRunAhead &&
        carrier.carryTime >= holdLimit &&
        (!inFinalThird || (blockingDefs >= 2 && nearestAheadDefDist <= 5.5 && !isFreeWideAdvance));

      if (
        carrier.role === "DF" &&
        nearestDefDist < 4.8 &&
        (attIsUser ? carrier.x < 35 : carrier.x > 65) &&
        roll < 0.72
      ) {
        const clearPlan = typeof findBestPassPlan === "function"
          ? findBestPassPlan(carrier, attNodes, defNodes, pitch, { strictForward: true, forceClearance: true, allowSafeFallback: true })
          : null;
        if (clearPlan) {
          launchContinuousPass(st, pitch, carrier, attNodes, defNodes, true, false, false, {
            targetReceiver: clearPlan.receiver,
            forceClearance: true,
            passPlan: clearPlan
          });
          return;
        }
      }

      if (tiredPass || pressPass || crowdedRecycle || flowPass || forceRecycle || (dfUrgentForward && carrier.carryTime >= 0.35)) {
        const strictFwd = dfUrgentForward || hasOpenRunAhead || carrier.role === "DF" || userStyle === "vertical" || (inFinalThird && !boxedInFinalThird);
        const inOwnThirdCarrier = attIsUser ? carrier.x < 38 : carrier.x > 62;
        const inOneTwoZone = attIsUser ? (carrier.x >= 36 && carrier.x <= 83) : (carrier.x <= 64 && carrier.x >= 17);
        const oneTwoRoleOk = ["AM", "CM", "WM", "WING", "ST", "WB", "FB"].includes(cTr);
        const canPressOneTwo =
          !tiredPass &&
          inOneTwoZone &&
          (oneTwoRoleOk || cProf.archetype === "COLETIVISTA" || cProf.archetype === "ESTRATEGISTA") &&
          Math.random() < (
            (cTr === "AM" || cProf.archetype === "COLETIVISTA" ? 0.68 : cProf.archetype === "ESTRATEGISTA" ? 0.58 : 0.50) +
            ((attIsUser && (pitch.userTeamChem || 50) >= 65) ? 0.08 : 0) -
            (cProf.archetype === "INDIVIDUALISTA" ? 0.14 : 0)
          );
        const flowMinSafety = (forceRecycle || tiredPass || pressPass) ? 0.34 : 0.40;
        const flowMaxDist = inFinalThird && forceRecycle ? 18 : undefined;
        const flowPlan = typeof findBestPassPlan === "function"
          ? findBestPassPlan(carrier, attNodes, defNodes, pitch, {
              strictForward: strictFwd,
              isOneTwoPass: canPressOneTwo,
              allowSafeFallback: (hasOpenRunAhead || dfUrgentForward) ? false : true,
              minForwardGain: dfUrgentForward ? 5 : (hasOpenRunAhead ? 2 : undefined),
              minSafety: flowMinSafety,
              maxDist: flowMaxDist
            })
          : null;
        if (flowPlan) {
          launchContinuousPass(st, pitch, carrier, attNodes, defNodes, strictFwd, false, canPressOneTwo && !flowPlan.isThroughBall && flowPlan.forwardGain >= -2, {
            targetReceiver: flowPlan.receiver,
            passPlan: flowPlan
          });
          return;
        }
        if (dfUrgentForward && typeof findBestPassPlan === "function") {
          const urgentChipPlan = findBestPassPlan(carrier, attNodes, defNodes, pitch, {
            preferChip: true,
            strictForward: true,
            minForwardGain: 8,
            maxDist: 44,
            minSafety: 0.24,
            allowSafeFallback: false
          });
          if (urgentChipPlan) {
            launchContinuousPass(st, pitch, carrier, attNodes, defNodes, true, false, false, {
              targetReceiver: urgentChipPlan.receiver,
              passPlan: urgentChipPlan
            });
            return;
          }
          carrier.vx = (carrier.vx || 0) + dir * 6.0;
          carrier.decisionTimer = 0.24;
          return;
        }
        // Sem passe seguro quando livre à frente: segue avançando com a bola!
        if (hasOpenRunAhead) {
          carrier.vx = (carrier.vx || 0) + dir * 4.5;
          carrier.decisionTimer = 0.28;
          return;
        }
        // Sem passe rasteiro no último terço: finaliza, cava bola aérea na área ou parte pra cima sem travar!
        if (inFinalThird) {
          if (effGoalDist <= 28 && shootableAngle && typeof launchContinuousShot === "function") {
            launchContinuousShot(st, pitch, carrier, defNodes, attSupport, defSupport, ovrDiff, attNodes);
            return;
          }
          const chipBoxPlan = typeof findBestPassPlan === "function"
            ? findBestPassPlan(carrier, attNodes, defNodes, pitch, {
                preferChip: true,
                strictForward: false,
                maxDist: 26,
                minSafety: 0.30,
                allowSafeFallback: true
              })
            : null;
          if (chipBoxPlan && (attIsUser ? chipBoxPlan.leadX >= carrier.x - 6 : chipBoxPlan.leadX <= carrier.x + 6)) {
            launchContinuousPass(st, pitch, carrier, attNodes, defNodes, false, false, false, {
              targetReceiver: chipBoxPlan.receiver,
              passPlan: chipBoxPlan
            });
            return;
          }
        }
        // Sem passe seguro: zagueiro sob pressão dá chutão alto; demais atacam o espaço sem hesitar!
        if (carrier.role === "DF" && inOwnThirdCarrier && nearestDefDist < 5.5) {
          const panicClear = typeof findBestPassPlan === "function"
            ? findBestPassPlan(carrier, attNodes, defNodes, pitch, { strictForward: true, forceClearance: true, allowSafeFallback: true })
            : null;
          if (panicClear) {
            launchContinuousPass(st, pitch, carrier, attNodes, defNodes, true, false, false, {
              targetReceiver: panicClear.receiver,
              forceClearance: true,
              passPlan: panicClear
            });
            return;
          }
        }
        carrier.vx = (carrier.vx || 0) + dir * 4.5;
        carrier.decisionTimer = 0.36;
        return;
      }
    }
    return;
  }

  const triggerOffsideRestart = (catcher) => {
    const foulX = Math.max(14, Math.min(86, catcher.x));
    const foulY = Math.max(16, Math.min(84, catcher.y));
    const nonGkDefs = defNodes.filter((d) => d && d.role !== "GK" && !d.sentOff);
    const restartDef =
      nonGkDefs.length > 0
        ? nonGkDefs.slice().sort((a, b) => Math.hypot(a.x - foulX, a.y - foulY) - Math.hypot(b.x - foulX, b.y - foulY))[0]
        : defNodes.find((d) => d && !d.sentOff) || defNodes[0];

    pitch.ballSide = attIsUser ? "opp" : "user";
    pitch.ballMode = "HOLD";
    pitch.carrierUid = null;
    pitch.challengerUid = null;
    pitch.holdBallPos = { x: foulX, y: foulY };
    pitch.ballFlight = null;
    pitch.passTrail = null;
    pitch.passState = null;
    pitch.looseState = null;
    pitch.airAction = null;
    pitch.lastAssistCandidate = null;
    pitch.lastPasserUid = null;
    pitch.teamConsecutivePasses = 0;
    pitch.justKickedOff = true;
    restartDef.carryTime = 0;
    restartDef.decisionTimer = 0.35;

    pitch.ballX = foulX;
    pitch.ballY = foulY;

    // Reestruturação tática animada: ambos os times se reorganizam em campo antes de bater o tiro livre indireto!
    const now = performance.now();
    const tweenDur = state.simSpeed === 1 ? 950 : 180;
    const defSideIsUser = restartDef.side === "user";
    const reorganizeMoves = [];
    pitch.pushTweens = [];

    [...pitch.userNodes, ...pitch.oppNodes].forEach((n) => {
      if (n.sentOff) return;
      n.vx = 0;
      n.vy = 0;
      n.duelCooldown = 0.9;
      n.staggerTimer = 0;
      n.receiveDashUntil = 0;
      let toX = n.x;
      let toY = n.y;

      if (n.uid === restartDef.uid) {
        toX = foulX;
        toY = foulY;
      } else if (n.role === "GK") {
        toX = n.baseX;
        toY = 50;
      } else if (n.side === restartDef.side) {
        toX = defSideIsUser
          ? Math.min(80, Math.max(14, n.baseX + 5))
          : Math.max(20, Math.min(86, n.baseX - 5));
        toY = n.baseY;
      } else {
        // Time infrator recompõe inteiro para o seu campo / atrás da linha da bola
        toX = defSideIsUser
          ? Math.max(Math.min(88, foulX + 8), Math.min(88, n.baseX + 4))
          : Math.min(Math.max(12, foulX - 8), Math.max(12, n.baseX - 4));
        toY = n.baseY;
      }

      reorganizeMoves.push({ node: n, toX, toY });
      if (state.simSpeed === 1) {
        pitch.pushTweens.push({
          node: n,
          fromX: n.x,
          fromY: n.y,
          toX,
          toY,
          start: now,
          duration: tweenDur
        });
      } else {
        n.x = toX;
        n.y = toY;
        n.targetX = toX;
        n.targetY = toY;
      }
    });

    const applyReorganizedCoords = () => {
      reorganizeMoves.forEach(({ node, toX, toY }) => {
        node.x = toX;
        node.y = toY;
        node.targetX = toX;
        node.targetY = toY;
        node.vx = 0;
        node.vy = 0;
      });
      pitch.ballX = foulX + (defSideIsUser ? 0.85 : -0.85);
      pitch.ballY = foulY;
      pitch.ballMode = "CARRIED";
      pitch.carrierUid = restartDef.uid;
      pitch.holdBallPos = null;
    };

    showNodeBadge(pitch, catcher.uid, "🚩 Impedimento!", "badge-lost", 1700);
    showPitchBadge(pitch, foulX, foulY, "IMPEDIMENTO", "badge-lost", 1350);
    if (typeof triggerNodeAnim === "function") triggerNodeAnim(catcher, "stagger", 700);
    if (typeof playSfx === "function") playSfx("offside_whistle");
    prependNarrationLine(
      st,
      "nar-steal",
      `${st.minute}' [Impedimento] O árbitro paralisa o lance! ${catcher.player.name} estava adiantado. Os times se reestruturam antes da cobrança.`,
      { name: catcher.player.name, sprite: catcher.player.sprite, side: catcher.side },
      { name: restartDef.player.name, sprite: restartDef.player.sprite, side: restartDef.side },
      "BALL"
    );
    pitch.ticker = `${st.minute}' 🚩 Impedimento contra ${catcher.player.name}! Times se reestruturando para a cobrança...`;
    processStoppageSubstitutions(st, pitch, "Impedimento");
    syncLivePitchDOM(st);
    pauseForPitchBeat(
      st,
      `<span class="callout-tag">🚩 IMPEDIMENTO!</span><strong>${catcher.player.name}</strong><span>Posição irregular · Posse revertida</span>`,
      "callout-offside",
      1250,
      ovrDiff,
      applyReorganizedCoords
    );
  };

  const completeAttackingPassCatch = (playMeta, catcher) => {
    if (playMeta.wasOffsideAtPassTime && !pitch.is5v5 && catcher.uid === playMeta.receiverUid) {
      triggerOffsideRestart(catcher);
      return;
    }

    if (attIsUser && !playMeta.isGkOutlet) {
      pitch.stats.userPassesOk++;
      if (playMeta.passerNode) recordUserPlayerStat(pitch, playMeta.passerNode, "passesOk", 1);
    }
    if (!playMeta.isGkOutlet && !(typeof isStoryBrasfootEnergyActive === "function" && isStoryBrasfootEnergyActive())) {
      const teamList = attIsUser ? pitch.userNodes : pitch.oppNodes;
      (teamList || []).forEach((n) => {
        if (n.uid === catcher.uid) {
          n.stamina = Math.min(100, n.stamina + 1.0);
        } else {
          n.stamina = Math.min(100, n.stamina + 0.25);
        }
      });
    }
    const caughtHeightZ = Number(pitch.ballZ) || 0;
    const isBetaCatch = true;
    pitch.lastAssistCandidate = playMeta.isGkOutlet
      ? null
      : { passerUid: playMeta.passerUid, receiverUid: catcher.uid, side: catcher.side };
    pitch.lastPasserUid = playMeta.passerUid;
    pitch.ballMode = "CARRIED";
    pitch.carrierUid = catcher.uid;
    pitch.passState = null;
    pitch.looseState = null;
    pitch.ballZ = isBetaCatch ? Math.min(0.28, caughtHeightZ * 0.55) : 0;
    pitch.ballVz = 0;
    if (isBetaCatch) {
      pitch.ballSpinVel = (pitch.ballSpinVel || 0) * 0.45;
    }
    if (pitch.passTrail && !pitch.passTrail.isDash) {
      const doneP = Math.max(0.05, Math.min(1, Number(playMeta.progress) || 1));
      pitch.passTrail.progress = doneP;
      pitch.passTrail.u = easePassProgress(doneP);
      pitch.passTrail.curX = pitch.ballX;
      pitch.passTrail.curY = pitch.ballY;
      pitch.passTrail.fadeUntil = Math.min(pitch.passTrail.fadeUntil || (performance.now() + 280), performance.now() + 280);
      pitch.passTrail.frozenPathD = null;
    }
    if (attIsUser && !pitch.is5v5 && playMeta.passerNode) {
      if (
        typeof isBetaMode === "function" &&
        isBetaMode() &&
        catcher.uid !== playMeta.passerUid &&
        typeof addPairAffinityPoints === "function"
      ) {
        const isOneTwo = Boolean(playMeta.isReturnOneTwo || playMeta.isOneTwoPass);
        const pts = playMeta.isReturnOneTwo ? 8 : playMeta.isOneTwoPass ? 5 : !playMeta.isGkOutlet ? 2 : 0;
        const tblRes = pts > 0 ? addPairAffinityPoints(playMeta.passerNode.player, catcher.player, pts, playMeta.isReturnOneTwo ? "tables" : null) : null;
        const pairLv = tblRes?.entry?.level ?? (typeof getPairAffinityEntry === "function" ? getPairAffinityEntry(playMeta.passerNode.player, catcher.player)?.level || 0 : 0);
        if (pairLv >= 1) {
          catcher.synergyPassBuffTimer = 2.4;
          catcher.synergyPassBuffBonus = [0, 0.65, 1.15, 1.70][pairLv] || 0.65;
        }
        if (tblRes && ((pairLv >= 2 && !playMeta.isGkOutlet) || isOneTwo)) {
          pitch.synergyLinkFx = {
            fromUid: playMeta.passerNode.uid,
            toUids: [catcher.uid],
            color: "#38bdf8",
            start: performance.now(),
            duration: 680
          };
        }
      }
    }
    if (!pitch.is5v5 && playMeta.passerNode && catcher.uid !== playMeta.passerUid) {
      const capSide = attIsUser ? "user" : "opp";
      const capBundle = typeof getSideCaptainBundle === "function" ? getSideCaptainBundle(pitch, capSide) : null;
      const capPid = capBundle?.player?.id;
      if (capPid && playMeta.passerNode.player?.id === capPid) {
        const capAuraInfo = capBundle.aura;
        catcher.captainPassBuffTimer = 2.8;
        catcher.captainPassAuraType = capAuraInfo?.type || "COLLECTIVE";
        showNodeBadge(pitch, catcher.uid, `★ Passe do Cap (${capAuraInfo?.archetypeLabel || "Aura"})!`, "badge-pass", 1200);
      }
    }
    const wasAerialPass =
      (playMeta.peakZ || 0) >= 0.40 ||
      Boolean(playMeta.isCross) ||
      playMeta.passType === "LOB" ||
      playMeta.passType === "CHIP" ||
      playMeta.passType === "AERIAL_LAYOFF";
    const effCaughtZ = wasAerialPass ? Math.max(caughtHeightZ, 0.50) : caughtHeightZ;
    catcher.crossVolleyTimer = (playMeta.isCross || playMeta.isCutback) ? 1.6 : 0;
    catcher.crossVolleyIsAir = Boolean(playMeta.isCross || effCaughtZ >= 0.36);
    const alreadyMidJump = (catcher.jumpZ || 0) > 0.14 && (catcher.jumpDurationMs || 0) > 0;
    const ballInAirNow = effCaughtZ >= 0.32;
    const isCrossAir = Boolean(playMeta.isCross && effCaughtZ >= 0.24);
    const nearAirMarker = (defNodes || []).some(
      (d) => d.role !== "GK" && !d.sentOff && d.staggerTimer <= 0 && visualPitchDist(d.x, d.y, catcher.x, catcher.y) <= 4.2
    );
    const needsAirJump = wasAerialPass || effCaughtZ >= 0.46 || isCrossAir || (ballInAirNow && nearAirMarker);
    const wantsAirJump = !needsAirJump && ballInAirNow && Math.random() < 0.45;
    const isHighAirCatch = isBetaCatch && (alreadyMidJump || needsAirJump || wantsAirJump);
    let jumpPeakAir = 0;
    if (isHighAirCatch) {
      jumpPeakAir = Math.max(0.82, Math.min(0.96, effCaughtZ + 0.22));
      if (!alreadyMidJump) {
        triggerNodeJump(catcher, jumpPeakAir, 0.58);
        if (typeof triggerNodeAnim === "function") triggerNodeAnim(catcher, playMeta.isCross ? "header" : "jump", 580);
        if (typeof spawnPitchVfx === "function") spawnPitchVfx(pitch, "dust", catcher.x, catcher.y + 1.0);
      }
    }
    catcher.receiveDashUntil = 0;
    catcher.oneTwoRunUntil = 0;
    catcher.carryTime = 0;
    catcher._proxCheckTimer = 0;
    catcher.duelCooldown = playMeta.isGkOutlet ? 0.65 : 0.25;
    catcher.decisionTimer = playMeta.isGkOutlet ? 0.14 : (playMeta.isOneTwoPass || playMeta.isCross || playMeta.isCutback) ? 0.06 : 0.30;

    // Finalização direta no ar (bicicleta / cabeçada / voleio) com leve suspensão anime
    const contactAirZ = isHighAirCatch ? Math.max(0.56, Math.min(0.88, Math.max(effCaughtZ, catcher.jumpZ || 0.62))) : 0;
    if (
      isHighAirCatch &&
      catcher.role !== "GK" &&
      !playMeta.isSafeProtectedPass &&
      typeof launchContinuousShot === "function" &&
      typeof calcGoalPitchDist === "function"
    ) {
      const airGoalDist = calcGoalPitchDist(catcher.x, catcher.y, attIsUser);
      if (airGoalDist <= 24.5 && Math.abs(catcher.y - 50) <= 26 && Math.random() < (playMeta.isCross ? 0.72 : 0.48)) {
        const useBicycle =
          (!playMeta.isCross && Math.random() < 0.48) ||
          (playMeta.isCross && (catcher.attrs?.tec || 75) >= (catcher.attrs?.fis || 75) && Math.random() < 0.42);
        const shotStyle = useBicycle ? "bicycle" : playMeta.isCross ? "header" : "flip";
        const shotBadge = shotStyle === "bicycle" ? "⚡ Bicicleta!" : shotStyle === "header" ? "⚡ Cabeçada!" : "⚡ Voleio no Ar!";
        startMidAirAction(st, pitch, {
          actor: catcher,
          kind: "AIR_SHOT",
          hangSec: 0.22,
          ballZ: contactAirZ,
          animPose: shotStyle,
          badgeText: shotBadge,
          badgeCls: "badge-shot",
          badgeIcon: "SH",
          onRelease: () => {
            if (!pitch.userNodes || !pitch.oppNodes) return;
            launchContinuousShot(st, pitch, catcher, defNodes, attSupport, defSupport, ovrDiff, attNodes, {
              fromAirZ: contactAirZ
            });
          }
        });
        return;
      }
    }

    // Jogada 3D de anime: suspende no ar para dominar, cabecear ou devolver logo de bicicleta para um colega livre
    if (
      isHighAirCatch &&
      !playMeta.isAerialLayoff &&
      !playMeta.isSafeProtectedPass &&
      catcher.role !== "GK" &&
      (attIsUser ? catcher.x >= 24 : catcher.x <= 76) &&
      typeof findBestPassPlan === "function"
    ) {
      const nearAirPress = (defNodes || []).some(
        (d) => d.role !== "GK" && !d.sentOff && d.staggerTimer <= 0 && visualPitchDist(d.x, d.y, catcher.x, catcher.y) <= 5.5
      );
      const layoffChance = (nearAirPress || playMeta.isOneTwoPass) ? 0.80 : 0.54;
      if (Math.random() < layoffChance) {
        const layoffPlan = findBestPassPlan(catcher, attNodes, defNodes, pitch, {
          strictForward: true,
          allowSafeFallback: true,
          maxDist: 24,
          minSafety: 0.32,
          preferGround: true
        });
        if (layoffPlan && layoffPlan.receiver && layoffPlan.receiver.uid !== catcher.uid) {
          catcher.duelCooldown = 0.55;
          const isRetOneTwo = Boolean(playMeta.isOneTwoPass && layoffPlan.receiver.uid === playMeta.passerUid);
          const useBicyclePass = Math.random() < 0.36;
          const useHeaderPass = !useBicyclePass && (playMeta.isCross || Math.random() < 0.52);
          const passPose = useBicyclePass ? "bicycle" : useHeaderPass ? "header" : "air_trap";
          const passBadge = useBicyclePass
            ? "⚡ Passe de Bicicleta!"
            : useHeaderPass
            ? "⚡ Passe de Cabeça!"
            : isRetOneTwo
            ? "⚡ Tabela no Ar!"
            : "⚡ Toque no Ar!";
          startMidAirAction(st, pitch, {
            actor: catcher,
            kind: "AIR_PASS",
            hangSec: 0.19,
            ballZ: contactAirZ,
            animPose: passPose,
            badgeText: passBadge,
            badgeCls: "badge-dribble",
            onRelease: () => {
              launchContinuousPass(st, pitch, catcher, attNodes, defNodes, true, false, false, {
                targetReceiver: layoffPlan.receiver,
                passPlan: { ...layoffPlan, peakZ: 0.14, passType: "AERIAL_LAYOFF" },
                fromZ: contactAirZ,
                isAerialLayoff: true,
                isReturnOneTwo: isRetOneTwo
              });
            }
          });
          return;
        }
      }
      const trapPose = playMeta.isCross ? "header" : "air_trap";
      startMidAirAction(st, pitch, {
        actor: catcher,
        kind: "AIR_TRAP",
        hangSec: 0.15,
        ballZ: contactAirZ,
        animPose: trapPose,
        badgeText: playMeta.isCross ? "⚡ Domínio de Cabeça!" : "⚡ Domínio no Ar!",
        badgeCls: "badge-pass",
        badgeIcon: "BALL",
        onRelease: () => {
          pitch.ballMode = "CARRIED";
          pitch.carrierUid = catcher.uid;
          pitch.ballZ = 0.36;
          pitch.ballVz = 0;
          catcher.decisionTimer = Math.min(catcher.decisionTimer || 0.24, 0.18);
          syncLivePitchDOM(st);
        }
      });
      return;
    }

    if (
      isBetaCatch &&
      !playMeta.isSafeProtectedPass &&
      !playMeta.isGkOutlet &&
      !playMeta.isOneTwoPass &&
      !playMeta.isReturnOneTwo &&
      !playMeta.isAerialLayoff
    ) {
      const fwdDirTouch = catcher.side === "user" ? 1 : -1;
      const nearPressDefs = (defNodes || []).filter(
        (d) => d.role !== "GK" && !d.sentOff && d.staggerTimer <= 0 && visualPitchDist(d.x, d.y, catcher.x, catcher.y) <= 4.4
      ).length;
      const inOppDangerBox = attIsUser ? catcher.x >= 76 : catcher.x <= 24;
      const catchSkill = (catcher.attrs?.tec || 75) * 0.6 + (catcher.stamina || 80) * 0.25;
      const touchDiff = nearPressDefs * 15 + ((Number(playMeta.peakZ) || 0) >= 0.85 ? 16 : playMeta.isThroughBall ? 10 : 4);
      const heavyMargin = touchDiff - catchSkill * 0.62;
      if (!inOppDangerBox && nearPressDefs >= 1 && heavyMargin > 4) {
        const heavyProb = Math.min(0.26, 0.08 + heavyMargin * 0.012);
        if (Math.random() < heavyProb) {
          const knockVx = fwdDirTouch * 14.5;
          const knockVy = (Math.random() - 0.5) * 7.0;
          pitch.ballMode = "LOOSE_BALL";
          pitch.carrierUid = null;
          pitch.ballZ = 0.08;
          pitch.ballVz = 0.75;
          pitch.ballSpinVel = (pitch.ballSpinVel || 240) * 1.15;
          pitch.looseState = {
            vx: knockVx,
            vy: knockVy,
            passerUid: playMeta.passerUid,
            passerNode: playMeta.passerNode,
            receiverUid: catcher.uid,
            isGkOutlet: false,
            isOneTwoPass: false,
            isThroughBall: false,
            wasOffsideAtPassTime: false,
            age: 0
          };
          catcher.decisionTimer = 0.08;
          showNodeBadge(pitch, catcher.uid, "Adiantou!", "badge-lost", 950);
          syncLivePitchDOM(st);
          return;
        }
      } else if ((catcher.attrs?.tec || 75) >= 82 || (catcher.attrs?.vel || 75) >= 84) {
        catcher.vx = (catcher.vx || 0) + fwdDirTouch * 6.5;
        catcher.decisionTimer = Math.min(catcher.decisionTimer, 0.16);
      }
    }
    // NUNCA teletransporta a bola ao recebedor: mantém pitch.ballX/Y onde houve o contato real e rola suavemente ao pé!
    const catchFoot = typeof getNodeFootPos === "function" ? getNodeFootPos(pitch, catcher, { neutral: true }) : { x: catcher.x, y: catcher.y };
    if (state.simSpeed === 1 && typeof startBallControlRoll === "function" && visualPitchDist(catchFoot.x, catchFoot.y, pitch.ballX, pitch.ballY) > 0.65) {
      startBallControlRoll(pitch, catcher, 130);
    }
    catcher.pendingOneTwoReturn = null;

    const isHarmonyActive =
      attIsUser && !pitch.is5v5 && (pitch.hissatsuTacticTimer || 0) > 0 && pitch.activeHissatsuTacticId === "raimon_harmony";
    const returnOneTwoProb = isHarmonyActive ? 0.96 : 0.86;
    if (playMeta.isOneTwoPass && playMeta.passerNode && Math.random() < returnOneTwoProb) {
      const runner = playMeta.passerNode;
      const runnerFwd = attIsUser ? runner.x >= catcher.x - 10 : runner.x <= catcher.x + 10;
      const runnerOnside =
        pitch.is5v5 || !isNodeOffside(runner, catcher, attIsUser, defNodes);
      const distToRunner = Math.hypot(runner.x - catcher.x, runner.y - catcher.y);
      let didReturnOneTwo = false;
      if (runnerFwd && runnerOnside && distToRunner <= 36) {
        const tryChipEarly = distToRunner >= 10 && Math.random() < 0.15;
        let retPlan = typeof evaluatePassPlan === "function"
          ? evaluatePassPlan(catcher, runner, defNodes, pitch, { forceSpacePass: true, isReturnOneTwo: true, preferChip: tryChipEarly })
          : null;
        if ((!retPlan || retPlan.safetyScore < 0.34) && typeof evaluatePassPlan === "function") {
          const chipRet = evaluatePassPlan(catcher, runner, defNodes, pitch, { forceSpacePass: true, isReturnOneTwo: true, preferChip: true });
          if (chipRet && (!retPlan || chipRet.safetyScore >= retPlan.safetyScore)) retPlan = chipRet;
        }
        if (typeof evaluatePassPlan !== "function" || (retPlan && retPlan.safetyScore >= 0.26)) {
          const readyNow = typeof isBallAtCarrierFoot === "function" ? isBallAtCarrierFoot(pitch, catcher, 1.65) : true;
          if (readyNow) {
            catcher.duelCooldown = 0.65;
            launchContinuousPass(st, pitch, catcher, attNodes, defNodes, true, false, false, {
              targetReceiver: runner,
              forceSpacePass: true,
              isReturnOneTwo: true,
              passPlan: retPlan || undefined
            });
            return;
          }
          catcher.pendingOneTwoReturn = {
            runnerUid: runner.uid,
            expiresAt: (pitch.simTime || 0) + 0.70
          };
          didReturnOneTwo = true;
        }
      }
      // Fallback de terceiro homem (Tabela Tripla) se o passador original estiver marcado ou impedido
      if (!didReturnOneTwo && typeof findBestPassPlan === "function") {
        const thirdCandidates = attNodes.filter((n) => n && n.uid !== playMeta.passerUid);
        const thirdPlan = findBestPassPlan(catcher, thirdCandidates, defNodes, pitch, {
          strictForward: true,
          minForwardGain: 3,
          maxDist: 28,
          minSafety: 0.30,
          allowSafeFallback: false
        });
        if (thirdPlan && thirdPlan.receiver && thirdPlan.receiver.uid !== catcher.uid && thirdPlan.receiver.uid !== playMeta.passerUid) {
          catcher.duelCooldown = 0.65;
          showNodeBadge(pitch, catcher.uid, "⚡ Tabela Tripla!", "badge-dribble", 1300);
          launchContinuousPass(st, pitch, catcher, attNodes, defNodes, true, false, false, {
            targetReceiver: thirdPlan.receiver,
            forceSpacePass: true,
            isReturnOneTwo: true,
            passPlan: thirdPlan
          });
          return;
        }
      }
    }
    syncLivePitchDOM(st);
  };

  // FASE B: BOLA VIAJANDO NO PASSE EM CURVA FIXA DE BÉZIER (SEM TELEPORTE)
  if (pitch.ballMode === "PASS_FLIGHT" && pitch.passState) {
    const ps = pitch.passState;
    const receiver = findPitchNode(pitch, ps.receiverUid);

    ps.elapsed += dt;
    ps.progress = Math.min(1, ps.elapsed / ps.duration);
    const u = easePassProgress(ps.progress);
    const cpx = Number.isFinite(ps.ctrlX) ? ps.ctrlX : (ps.fromX + ps.toX) * 0.5;
    const cpy = Number.isFinite(ps.ctrlY) ? ps.ctrlY : (ps.fromY + ps.toY) * 0.5;
    const pos = evalQuadraticBezier(ps.fromX, ps.fromY, cpx, cpy, ps.toX, ps.toY, u);
    pitch.ballX = pos.x;
    pitch.ballY = pos.y;
    const fromZ = Number(ps.fromZ) || 0;
    const peakZ = Number(ps.peakZ) || 0;
    const pClamped = Math.max(0, Math.min(1, ps.progress));
    const rawArc = 4 * pClamped * (1 - pClamped);
    const arcShape = peakZ >= 0.56 ? Math.pow(Math.max(0, rawArc), 0.78) : rawArc;
    pitch.ballZ = fromZ * (1 - pClamped) + (peakZ > 0 ? arcShape * peakZ : 0);
    if (pitch.passTrail && !pitch.passTrail.isDash) {
      pitch.passTrail.progress = pClamped;
      pitch.passTrail.u = u;
    }

    // 1) Goleiro sai para abafar cruzamento/lançamento alto dentro da pequena área
    if (!ps.isSafeProtectedPass && peakZ >= 0.62 && ps.progress >= 0.58 && pitch.ballZ >= 0.38 && pitch.ballZ <= 0.88) {
      const oppGk = defNodes.find((d) => d.role === "GK" && !d.sentOff && d.staggerTimer <= 0 && d.duelCooldown <= 0);
      const gkClaimDepth = oppGk?.aiProfile?.archetype === "GOLEIRO_LIBERO" ? 20.5 : 18.5;
      const gkClaimHalfW = oppGk?.aiProfile?.archetype === "GOLEIRO_LIBERO" ? 21 : 19;
      const ballInDefBox = oppGk && (attIsUser ? pitch.ballX >= (100 - gkClaimDepth) : pitch.ballX <= gkClaimDepth) && Math.abs(pitch.ballY - 50) <= gkClaimHalfW;
      if (oppGk && ballInDefBox && visualPitchDist(oppGk.x, oppGk.y, pitch.ballX, pitch.ballY) <= 3.4) {
        oppGk.duelCooldown = 1.25;
        const gkRefCrossLvl = oppGk.side === "user" && !pitch?.is5v5 ? getStorySafePrepBonus("gkReflexLvl", 0) : 0;
        const gkCatchProb = Math.max(
          0.42,
          Math.min(0.92, 0.58 + ((oppGk.effOvr || 80) - (ps.passerNode?.effOvr || 75)) * 0.015 + ([0, 0.05, 0.10, 0.15][gkRefCrossLvl] || 0))
        );
        if (Math.random() < gkCatchProb) {
          spendStamina(oppGk, typeof isStoryBrasfootEnergyActive === "function" && isStoryBrasfootEnergyActive() ? 0.8 : 2.0);
          pitch.ballSide = oppGk.side;
          pitch.ballMode = "CARRIED";
          pitch.carrierUid = oppGk.uid;
          pitch.challengerUid = null;
          pitch.passState = null;
          pitch.looseState = null;
          pitch.lastAssistCandidate = null;
          pitch.lastPasserUid = null;
          pitch.lastAction = "SAVE";
          pitch.teamConsecutivePasses = 0;
          pitch.ballZ = 0;
          pitch.ballVz = 0;
          oppGk.carryTime = 0.08;
          oppGk.decisionTimer = 0.45;
          if (typeof startBallControlRoll === "function") {
            startBallControlRoll(pitch, oppGk, 140);
          }
          triggerNodeJump(oppGk, 0.88, 0.60);
          if (typeof triggerNodeAnim === "function") triggerNodeAnim(oppGk, "jump", 600);
          if (typeof spawnPitchVfx === "function") spawnPitchVfx(pitch, "save", oppGk.x, oppGk.y);
          if (typeof triggerPitchCameraFx === "function") triggerPitchCameraFx(pitch, "shake-light");
          showNodeBadge(pitch, oppGk.uid, "Saída pelo Alto!", "badge-save", 1450, "GK");
          if (!attIsUser) {
            pitch.stats.userSaves++;
            recordUserPlayerStat(pitch, oppGk, "saves", 1);
          } else {
            pitch.stats.oppSaves = (pitch.stats.oppSaves || 0) + 1;
          }
          pitch.ticker = `${st.minute}' ${oppGk.player.name} saiu pelo alto na área e segurou a bola!`;
          syncLivePitchDOM(st);
          if (typeof playSfx === "function") playSfx("save");
          pauseForPitchBeat(st, "", "", 780, ovrDiff);
          return;
        }
      }
    }

    // 2) Interceptação física no chão: passes por cima (ballZ > 0.42) voam sobre os marcadores do meio do caminho!
    if (!ps.isSafeProtectedPass && ps.progress >= 0.16 && ps.progress <= 0.90 && pitch.ballZ <= 0.42) {
      let interceptor = null;
      let intDist = 99;
      let intProf = null;
      for (let i = 0; i < defNodes.length; i++) {
        const d = defNodes[i];
        if (!d || d.role === "GK" || d.sentOff || d.staggerTimer > 0 || d.duelCooldown > 0) continue;
        const dProf = typeof getNodePersonality === "function" ? getNodePersonality(d) : { anticipation: 0.52 };
        const dAnt = Number.isFinite(dProf.anticipation) ? dProf.anticipation : 0.52;
        const reach = Math.max(
          2.00,
          Math.min(
            2.85,
            2.38 + (dAnt - 0.5) * 0.70 + ((d.attrs?.vel || 75) - 75) * 0.008 - (ps.isOneTouch ? 0.18 : 0)
          )
        );
        const dd = visualPitchDist(d.x, d.y, pitch.ballX, pitch.ballY);
        if (dd <= reach && dd < intDist) {
          intDist = dd;
          interceptor = d;
          intProf = dProf;
        }
      }
      if (interceptor) {
        interceptor.duelCooldown = 1.25;
        const passScore = calcNodeDuelScore(ps.passerNode, attSupport, interceptor?.player?.element, "OF");
        const defScore = calcNodeDuelScore(interceptor, defSupport, ps.passerNode?.player?.element, "DF");
        const passerProf = typeof getNodePersonality === "function" ? getNodePersonality(ps.passerNode) : { passPrecision: 0.55 };
        const dAnt = Number.isFinite(intProf?.anticipation) ? intProf.anticipation : 0.52;
        const pPrec = Number.isFinite(ps.passPrecision) ? ps.passPrecision : (Number.isFinite(passerProf.passPrecision) ? passerProf.passPrecision : 0.55);

        const passerOvr = ps.passerNode?.effOvr || 75;
        const defOvr = interceptor.effOvr || 75;
        const ovrAdvantage = passerOvr - defOvr;
        const powerWhiffChance = ovrAdvantage >= 8 ? Math.min(0.20, 0.06 + (ovrAdvantage - 8) * 0.02) : 0.03;
        const distAdj = intDist < 1.35 ? 0.08 : intDist > 1.85 ? -0.06 : 0;
        const diffAdj = (ps.underPressure ? 0.09 : 0) + (ps.isOneTouch ? -0.06 : 0) + (ps.isCurvedPass ? -0.05 : 0);
        const rawSuccessProb = Math.max(
          0.18,
          Math.min(0.72, 0.44 + (defScore - passScore) * 0.022 + (dAnt - pPrec) * 0.24 + distAdj + diffAdj)
        );
        let finalInterceptProb = Math.random() < powerWhiffChance ? 0 : rawSuccessProb;
        if (attIsUser && finalInterceptProb > 0) {
          const pbLvl = getStorySafePrepBonus("passBypassLvl", 0);
          if (pbLvl > 0) {
            const mult = [1, 0.85, 0.72, 0.60][pbLvl] || 0.60;
            finalInterceptProb *= mult;
          }
          if (typeof hasPlayerEquippedItem === "function" && ps.passerNode?.player) {
            if (hasPlayerEquippedItem(ps.passerNode.player, "tactical_visor")) finalInterceptProb *= 0.84;
            if (hasPlayerEquippedItem(ps.passerNode.player, "cape_imperial")) finalInterceptProb *= 0.86;
            if (hasPlayerEquippedItem(ps.passerNode.player, "shoes_royal_maestro")) finalInterceptProb *= 0.90;
          }
          if (!pitch.is5v5) {
            const tac = getTactics();
            if ((pitch.hissatsuTacticTimer || 0) > 0 && pitch.activeHissatsuTacticId === "route_of_sky") {
              finalInterceptProb *= 0.45;
            }
            if (tac.style === "possession") {
              finalInterceptProb *= 0.86;
            }
            if (getSideCaptainAuraType(pitch, "user") === "STRATEGIST") {
              finalInterceptProb *= 0.85;
            }
            if (typeof isBetaMode === "function" && isBetaMode() && ps.passerNode && receiver && typeof getPairAffinityEntry === "function") {
              const pairAffLv = getPairAffinityEntry(ps.passerNode.player, receiver.player)?.level || 0;
              if (pairAffLv > 0) {
                finalInterceptProb *= [1, 0.92, 0.84, 0.75][pairAffLv] || 1;
              }
            }
            if (typeof isBetaMode === "function" && isBetaMode() && Array.isArray(state.tournament?.nextMatchChatBuffs)) {
              const cBuffs = state.tournament.nextMatchChatBuffs;
              if (cBuffs.some((b) => b.type === "RIVAL_READ")) {
                finalInterceptProb *= 0.86;
              }
              if (cBuffs.some((b) => b.type === "COOP_SYNC" && (!Array.isArray(b.playerIds) || b.playerIds.length === 0 || (ps.passerNode?.player?.id && b.playerIds.includes(ps.passerNode.player.id))))) {
                finalInterceptProb *= 0.88;
              }
              if (cBuffs.some((b) => b.type === "LOCKER_TENSION" && (!Array.isArray(b.playerIds) || b.playerIds.length === 0 || (ps.passerNode?.player?.id && b.playerIds.includes(ps.passerNode.player.id))))) {
                finalInterceptProb = Math.min(0.85, finalInterceptProb * 1.12);
              }
            }
            if (typeof isBetaMode === "function" && isBetaMode() && ps.passerNode?.player && receiver?.player && typeof getBetaPairArc === "function") {
              if (getBetaPairArc(ps.passerNode.player, receiver.player)?.state === "MELHORES_AMIGOS") {
                finalInterceptProb *= 0.86;
              }
            }
          }
        } else if (!attIsUser && !pitch.is5v5 && finalInterceptProb > 0) {
          if (getSideCaptainAuraType(pitch, "opp") === "STRATEGIST") {
            finalInterceptProb *= 0.85;
          }
          const psLvl = getStorySafePrepBonus("pressStealLvl", 0);
          if (psLvl > 0) {
            finalInterceptProb = Math.min(0.68, finalInterceptProb * ([1, 1.12, 1.24, 1.35][psLvl] || 1.35));
          }
          const betaIntPlan = typeof getBetaWeeklyPlanPhysicsMods === "function" ? getBetaWeeklyPlanPhysicsMods(pitch) : null;
          if (betaIntPlan?.userInterceptBonus) {
            finalInterceptProb = Math.min(0.75, finalInterceptProb + betaIntPlan.userInterceptBonus);
          }
          if ((pitch.hissatsuTacticTimer || 0) > 0 && (pitch.activeHissatsuTacticId === "catenaccio" || pitch.activeHissatsuTacticId === "lightning_press")) {
            finalInterceptProb = Math.min(0.75, finalInterceptProb * 1.28);
          }
          // Marcação Especial fecha linha de passe destinada ao craque rival marcado!
          const markedOppId = getTactics().markedOppId;
          if (markedOppId && receiver && receiver.role !== "GK" && receiver.player?.id === markedOppId) {
            finalInterceptProb = Math.min(0.78, finalInterceptProb * 1.15);
          }
        }

        finalInterceptProb = Math.min(0.78, finalInterceptProb);
        const intRoll = Math.random();
        if (intRoll < finalInterceptProb) {
          if (!attIsUser) {
            triggerCatenaccioCounterIfActive(pitch);
          } else {
            pitch.catenaccioCounterTimer = 0;
          }
          spendStamina(interceptor, typeof isStoryBrasfootEnergyActive === "function" && isStoryBrasfootEnergyActive() ? 1.0 : 2.2);

          pitch.ballSide = attIsUser ? "opp" : "user";
          pitch.ballMode = "CARRIED";
          pitch.carrierUid = interceptor.uid;
          pitch.challengerUid = null;
          pitch.passState = null;
          pitch.looseState = null;
          pitch.lastAssistCandidate = null;
          pitch.lastPasserUid = null;
          pitch.lastAction = "STEAL";
          pitch.teamConsecutivePasses = 0;
          pitch.ballZ = 0;
          pitch.ballVz = 0;
          interceptor.carryTime = 0;
          interceptor.pendingOneTwoReturn = null;
          interceptor._proxCheckTimer = 0;
          // Interceptador dá o bote em pé (~65%) ou carrinho deslizando (~35%) até onde a bola realmente está
          const intContactX = Number.isFinite(pitch.ballX) ? pitch.ballX : interceptor.x;
          const intContactY = Number.isFinite(pitch.ballY) ? pitch.ballY : interceptor.y;
          const iDx = intContactX - interceptor.x;
          const iDy = intContactY - interceptor.y;
          const iLen = Math.hypot(iDx, iDy);
          const iUx = iLen > 0.2 ? iDx / iLen : (attIsUser ? -1 : 1);
          const iUy = iLen > 0.2 ? iDy / iLen : 0;
          const isSlideInt = Math.random() < 0.35;
          interceptor.decisionTimer = isSlideInt ? 0.38 : 0.28;
          pitch.ballX = intContactX;
          pitch.ballY = intContactY;

          if (isSlideInt && typeof startNodeSlideTween === "function") {
            const slideDist = Math.max(2.4, Math.min(4.2, (iLen || 1.1) + 1.6));
            startNodeSlideTween(
              pitch,
              interceptor,
              Math.max(8, Math.min(92, interceptor.x + iUx * slideDist)),
              Math.max(9, Math.min(91, interceptor.y + iUy * slideDist)),
              320,
              state.simSpeed !== 1
            );
            if (typeof spawnPitchVfx === "function") spawnPitchVfx(pitch, "tackle", intContactX, intContactY);
          } else {
            const stepX = Math.max(8, Math.min(92, intContactX - iUx * 0.45));
            const stepY = Math.max(9, Math.min(91, intContactY - iUy * 0.30));
            if (typeof startNodeInterceptTween === "function") {
              startNodeInterceptTween(pitch, interceptor, stepX, stepY, 155, state.simSpeed !== 1);
            } else {
              interceptor.x = stepX;
              interceptor.y = stepY;
            }
            if (typeof triggerNodeAnim === "function") triggerNodeAnim(interceptor, "steal_stand", 360);
            if (typeof spawnPitchVfx === "function") spawnPitchVfx(pitch, "steal_poke", intContactX, intContactY);
          }
          if (typeof startBallControlRoll === "function") {
            startBallControlRoll(pitch, interceptor, isSlideInt ? 260 : 175);
          }

          triggerStealShockwave(pitch, intContactX, intContactY, interceptor.uid, ps.passerNode?.uid || null, "INTERCEPT");
          if (typeof triggerPitchCameraFx === "function") triggerPitchCameraFx(pitch, "shake-light");
          if (ps.passerNode) showNodeBadge(pitch, ps.passerNode.uid, "Interceptado", "badge-lost", 1450);
          showNodeBadge(pitch, interceptor.uid, "Interceptou", "badge-steal", 1450, "BALL");
          if (!attIsUser) {
            pitch.stats.userSteals++;
            recordUserPlayerStat(pitch, interceptor, "steals", 1);
          }
          pitch.ticker = `${st.minute}' ${interceptor.player.name} interceptou o passe de ${ps.passerNode?.player?.name || ""}!`;
          prependNarrationLine(
            st,
            "nar-steal",
            `${st.minute}' [Interceptação] ${interceptor.player.name} interceptou o passe de ${ps.passerNode?.player?.name || ""}!`,
            { name: interceptor.player.name, sprite: interceptor.player.sprite, side: interceptor.side },
            ps.passerNode ? { name: ps.passerNode.player.name, sprite: ps.passerNode.player.sprite, side: ps.passerNode.side } : null,
            "BALL"
          );
          syncLivePitchDOM(st);
          if (typeof playSfx === "function") playSfx(isSlideInt ? "slide_tackle" : "steal");
          pauseForPitchBeat(st, "", "", 950, ovrDiff);
          return;
        } else if (
          intRoll < finalInterceptProb + 0.18 &&
          !ps.isSafeProtectedPass &&
          peakZ < 0.45 &&
          ps.progress < 0.80 &&
          Math.random() < 0.32
        ) {
          const deriv = evalQuadraticBezierDeriv(ps.fromX, ps.fromY, cpx, cpy, ps.toX, ps.toY, Math.min(1, u));
          const baseAng = Math.atan2(deriv.dy || 0, deriv.dx || (attIsUser ? 1 : -1));
          const deflectDeg = (25 + Math.random() * 30) * (Math.random() < 0.5 ? 1 : -1);
          const deflectAng = baseAng + (deflectDeg * Math.PI) / 180;
          const deflectSpd = 9 + Math.random() * 5;
          pitch.ballMode = "LOOSE_BALL";
          pitch.carrierUid = null;
          pitch.ballZ = 0.10;
          pitch.ballVz = 0.9;
          pitch.looseState = {
            vx: Math.cos(deflectAng) * deflectSpd,
            vy: Math.sin(deflectAng) * deflectSpd,
            passerUid: ps.passerUid,
            passerNode: ps.passerNode,
            receiverUid: null,
            isGkOutlet: false,
            isOneTwoPass: false,
            isThroughBall: false,
            wasOffsideAtPassTime: false,
            age: 0
          };
          pitch.passState = null;
          if (pitch.passTrail && !pitch.passTrail.isDash) {
            pitch.passTrail.curX = pitch.ballX;
            pitch.passTrail.curY = pitch.ballY;
            pitch.passTrail.fadeUntil = performance.now() + 260;
          }
          if (typeof triggerNodeAnim === "function") triggerNodeAnim(interceptor, "steal_stand", 280);
          if (typeof spawnPitchVfx === "function") spawnPitchVfx(pitch, "steal_poke", pitch.ballX, pitch.ballY);
          showNodeBadge(pitch, interceptor.uid, "Desviou!", "badge-steal", 1000);
          if (typeof playSfx === "function") playSfx("pass");
          syncLivePitchDOM(st);
          return;
        } else {
          showNodeBadge(pitch, interceptor.uid, "Passe Forte!", "badge-lost", 1000);
        }
      }
    }

    // 2b) Plano sincronizado de salto antecipado: lança o pulo cedo para encontrar a bola ainda no ar!
    if (peakZ >= 0.56 && !ps._airPlanEvaluated && ps.progress >= 0.34) {
      ps._airPlanEvaluated = true;
      const recNearLanding = Boolean(
        receiver && !receiver.sentOff && visualPitchDist(receiver.x, receiver.y, ps.toX, ps.toY) <= 14
      );
      let contestDef = null;
      if (!ps.isSafeProtectedPass) {
        const u72 = easePassProgress(0.72);
        const pt72 = evalQuadraticBezier(ps.fromX, ps.fromY, cpx, cpy, ps.toX, ps.toY, u72);
        let bestDefDist = 99;
        for (let i = 0; i < defNodes.length; i++) {
          const d = defNodes[i];
          if (!d || d.role === "GK" || d.sentOff || d.staggerTimer > 0 || d.duelCooldown > 0) continue;
          const dLand = visualPitchDist(d.x, d.y, ps.toX, ps.toY);
          const d72 = visualPitchDist(d.x, d.y, pt72.x, pt72.y);
          if ((dLand <= 7.5 || d72 <= 5.0) && Math.min(dLand, d72) < bestDefDist) {
            bestDefDist = Math.min(dLand, d72);
            contestDef = d;
          }
        }
      }
      const wantRecJump = Boolean(
        recNearLanding && (ps.isCross || peakZ >= 0.78 || Boolean(contestDef) || Math.random() < 0.38)
      );
      const riseSimSec = 0.24;
      const pMeet = ps.isCross ? 0.78 : 0.80;
      const launchAt = Math.max(0.36, Math.min(0.68, pMeet - riseSimSec / Math.max(0.32, ps.duration || 0.7)));
      ps._airPlan = {
        wantRecJump,
        launchAt,
        pMeet,
        contestDefUid: contestDef?.uid || null,
        recLaunched: false,
        defLaunched: false
      };
    }
    if (ps._airPlan && ps.progress >= ps._airPlan.launchAt && ps.progress <= 0.88) {
      const planRiseMs = Math.max(140, Math.min(280, Math.round((ps._airPlan.pMeet - ps.progress) * (ps.duration || 0.7) * 1000)));
      if (
        ps._airPlan.wantRecJump &&
        !ps._airPlan.recLaunched &&
        receiver &&
        !receiver.sentOff &&
        (receiver.jumpDurationMs || 0) <= 0 &&
        visualPitchDist(receiver.x, receiver.y, ps.toX, ps.toY) <= 8.5
      ) {
        ps._airPlan.recLaunched = true;
        triggerNodeJump(receiver, Math.max(0.84, Math.min(0.96, peakZ * 0.98)), {
          riseMs: planRiseMs,
          hangMs: 220,
          fallMs: 250
        });
        if (typeof triggerNodeAnim === "function") triggerNodeAnim(receiver, "jump", planRiseMs + 260);
      }
      if (!ps.isSafeProtectedPass && ps._airPlan.contestDefUid && !ps._airPlan.defLaunched) {
        const cDef = findPitchNode(pitch, ps._airPlan.contestDefUid);
        if (
          cDef &&
          !cDef.sentOff &&
          (cDef.staggerTimer || 0) <= 0 &&
          (cDef.jumpDurationMs || 0) <= 0 &&
          (visualPitchDist(cDef.x, cDef.y, ps.toX, ps.toY) <= 4.8 || visualPitchDist(cDef.x, cDef.y, pitch.ballX, pitch.ballY) <= 4.8)
        ) {
          ps._airPlan.defLaunched = true;
          triggerNodeJump(cDef, Math.max(0.80, Math.min(0.94, peakZ * 0.92)), {
            riseMs: planRiseMs + 15,
            hangMs: 180,
            fallMs: 240
          });
          if (typeof triggerNodeAnim === "function") triggerNodeAnim(cDef, "jump", planRiseMs + 220);
        }
      }
    }

    // 3) Disputa aérea no ar (cobre chips, lançamentos e cruzamentos realmente altos na descida)
    if (!ps.aerialContestResolved && !ps.isSafeProtectedPass && peakZ >= 0.60 && ps.progress >= 0.42 && ps.progress <= 0.92 && pitch.ballZ >= 0.38 && pitch.ballZ <= 0.88) {
      const recDist = receiver ? visualPitchDist(receiver.x, receiver.y, pitch.ballX, pitch.ballY) : 99;
      let airDef = null;
      let airDefDist = 99;
      let airDefReach = 2.78;
      let airDefAnt = 0.52;
      for (let i = 0; i < defNodes.length; i++) {
        const d = defNodes[i];
        if (!d || d.role === "GK" || d.sentOff || d.staggerTimer > 0 || d.duelCooldown > 0) continue;
        const dProf = typeof getNodePersonality === "function" ? getNodePersonality(d) : { anticipation: 0.52 };
        const dAnt = Number.isFinite(dProf.anticipation) ? dProf.anticipation : 0.52;
        const airReach = Math.max(2.35, Math.min(3.20, 2.78 + (dAnt - 0.5) * 0.80));
        const dd = visualPitchDist(d.x, d.y, pitch.ballX, pitch.ballY);
        if (dd <= airReach && dd < airDefDist) {
          airDefDist = dd;
          airDef = d;
          airDefReach = airReach;
          airDefAnt = dAnt;
        }
      }
      const uncontestedCut = Boolean(airDef && recDist > 3.4 && airDefDist <= Math.min(2.45, airDefReach - 0.32));
      if (airDef && (uncontestedCut || (receiver && recDist <= 3.5))) {
        ps.aerialContestResolved = true;
        airDef.duelCooldown = 1.25;
        let attWinsAir = false;
        if (!uncontestedCut) {
          const routeAirBoost =
            attIsUser && !pitch.is5v5 && (pitch.hissatsuTacticTimer || 0) > 0 && pitch.activeHissatsuTacticId === "route_of_sky"
              ? 6.0
              : 0;
          const attAirScore =
            (receiver.attrs?.fis || 80) * 0.50 +
            (receiver.effOvr || 80) * 0.42 +
            (receiver.attrs?.tec || 75) * 0.08 +
            ((receiver.stamina || 80) - 70) * 0.12 +
            routeAirBoost;
          const defAirScore =
            (airDef.attrs?.fis || 80) * 0.42 +
            (airDef.attrs?.def || 75) * 0.24 +
            (airDef.effOvr || 80) * 0.34 +
            (airDefAnt - 0.5) * 14 +
            ((airDef.stamina || 80) - 70) * 0.12;
          attWinsAir = Math.random() < logisticWinProb(attAirScore, defAirScore, 1.8, 0.25, 0.85);
        }
        if (attWinsAir) {
          const airWinZ = Math.max(0.84, (pitch.ballZ || 0.5) + 0.22);
          triggerNodeJump(receiver, airWinZ, 0.56);
          triggerNodeJump(airDef, Math.max(0.68, airWinZ - 0.14), 0.48);
          if (typeof triggerNodeAnim === "function") {
            triggerNodeAnim(receiver, "jump", 560);
            triggerNodeAnim(airDef, "jump", 480);
          }
          if (typeof spawnPitchVfx === "function") spawnPitchVfx(pitch, "dust", receiver.x, receiver.y + 1.0);
          showNodeBadge(pitch, receiver.uid, "Ganhou no Alto!", "badge-pass", 1100, "BALL");
          completeAttackingPassCatch(ps, receiver);
          return;
        } else {
          const defJumpsForSteal = !uncontestedCut || (pitch.ballZ || 0) >= 0.46 || Math.random() < 0.40;
          const contactZ = Math.max(0.56, Math.min(0.86, pitch.ballZ || 0.62));
          if (receiver && !uncontestedCut) {
            triggerNodeJump(receiver, Math.max(0.66, contactZ + 0.08), 0.44);
            if (typeof triggerNodeAnim === "function") triggerNodeAnim(receiver, "jump", 440);
          }
          spendStamina(airDef, typeof isStoryBrasfootEnergyActive === "function" && isStoryBrasfootEnergyActive() ? 1.0 : 2.2);
          pitch.ballSide = attIsUser ? "opp" : "user";
          pitch.challengerUid = null;
          pitch.passState = null;
          pitch.looseState = null;
          pitch.lastAssistCandidate = null;
          pitch.lastPasserUid = null;
          pitch.lastAction = "STEAL";
          pitch.teamConsecutivePasses = 0;
          airDef.carryTime = 0;
          airDef.pendingOneTwoReturn = null;
          airDef._proxCheckTimer = 0;
          airDef.decisionTimer = 0.28;
          if (!attIsUser) {
            pitch.stats.userSteals++;
            recordUserPlayerStat(pitch, airDef, "steals", 1);
          }
          triggerStealShockwave(pitch, airDef.x, airDef.y, airDef.uid, receiver?.uid || null, "INTERCEPT");
          if (defJumpsForSteal) {
            pitch.stats.aerialSteals = (pitch.stats.aerialSteals || 0) + 1;
            const airPassPlan = typeof findBestPassPlan === "function"
              ? findBestPassPlan(airDef, defNodes, attNodes, pitch, {
                  strictForward: true,
                  minForwardGain: 4,
                  maxDist: 34,
                  minSafety: 0.34,
                  allowSafeFallback: false
                })
              : null;
            if (airPassPlan && airPassPlan.receiver && Math.random() < 0.65) {
              pitch.ticker = `${st.minute}' ⚡ ${airDef.player.name} cortou no alto e emendou um passe de bicicleta!`;
              prependNarrationLine(
                st,
                "nar-steal",
                `${st.minute}' [Corte + Bicicleta!] ${airDef.player.name} saltou no ar, roubou o passe de ${ps.passerNode?.player?.name || ""} e já mandou uma bicicleta para ${airPassPlan.receiver.player?.name || ""}!`,
                { name: airDef.player.name, sprite: airDef.player.sprite, side: airDef.side },
                ps.passerNode ? { name: ps.passerNode.player.name, sprite: ps.passerNode.player.sprite, side: ps.passerNode.side } : null,
                "DF"
              );
              if (typeof playSfx === "function") playSfx("steal");
              startMidAirAction(st, pitch, {
                actor: airDef,
                kind: "AIR_STEAL_PASS",
                hangSec: 0.23,
                ballZ: contactZ,
                animPose: "bicycle",
                badgeText: "⚡ Corte + Bicicleta!",
                badgeCls: "badge-steal",
                badgeIcon: "DF",
                onRelease: () => {
                  pitch.ballSide = airDef.side;
                  launchContinuousPass(st, pitch, airDef, defNodes, attNodes, true, false, false, {
                    targetReceiver: airPassPlan.receiver,
                    passPlan: airPassPlan,
                    fromZ: contactZ,
                    isAerialLayoff: true
                  });
                }
              });
              syncLivePitchDOM(st);
              return;
            }
            pitch.ticker = `${st.minute}' ${airDef.player.name} saltou alto e cortou o passe no ar!`;
            prependNarrationLine(
              st,
              "nar-steal",
              `${st.minute}' [Corte Aéreo] ${airDef.player.name} saltou alto, amorteceu no peito e roubou o passe de ${ps.passerNode?.player?.name || ""} no ar!`,
              { name: airDef.player.name, sprite: airDef.player.sprite, side: airDef.side },
              ps.passerNode ? { name: ps.passerNode.player.name, sprite: ps.passerNode.player.sprite, side: ps.passerNode.side } : null,
              "DF"
            );
            if (typeof playSfx === "function") playSfx("steal");
            startMidAirAction(st, pitch, {
              actor: airDef,
              kind: "AIR_STEAL",
              hangSec: 0.19,
              ballZ: contactZ,
              animPose: "air_trap",
              badgeText: "⚡ Corte no Ar!",
              badgeCls: "badge-steal",
              badgeIcon: "DF",
              onRelease: () => {
                pitch.ballSide = airDef.side;
                pitch.ballMode = "CARRIED";
                pitch.carrierUid = airDef.uid;
                pitch.ballZ = 0.40;
                pitch.ballVz = 0;
                airDef.decisionTimer = 0.24;
                syncLivePitchDOM(st);
              }
            });
            syncLivePitchDOM(st);
            return;
          }
          pitch.ballMode = "CARRIED";
          pitch.carrierUid = airDef.uid;
          pitch.ballZ = 0;
          pitch.ballVz = 0;
          if (typeof startBallControlRoll === "function") {
            startBallControlRoll(pitch, airDef, 170);
          }
          if (typeof triggerNodeAnim === "function") triggerNodeAnim(airDef, "steal_stand", 340);
          if (typeof spawnPitchVfx === "function") spawnPitchVfx(pitch, "steal_poke", airDef.x, airDef.y);
          if (typeof triggerPitchCameraFx === "function") triggerPitchCameraFx(pitch, "shake-light");
          showNodeBadge(pitch, airDef.uid, "Interceptou!", "badge-steal", 1300, "DF");
          pitch.ticker = `${st.minute}' ${airDef.player.name} se antecipou e interceptou o passe!`;
          prependNarrationLine(
            st,
            "nar-steal",
            `${st.minute}' [Interceptação] ${airDef.player.name} se antecipou e interceptou o passe de ${ps.passerNode?.player?.name || ""}!`,
            { name: airDef.player.name, sprite: airDef.player.sprite, side: airDef.side },
            ps.passerNode ? { name: ps.passerNode.player.name, sprite: ps.passerNode.player.sprite, side: ps.passerNode.side } : null,
            "DF"
          );
          syncLivePitchDOM(st);
          if (typeof playSfx === "function") playSfx("steal");
          pauseForPitchBeat(st, "", "", 780, ovrDiff);
          return;
        }
      }
    }

    // Recepção física real — inclui salto no eixo Z para interceptar/dominar bolas ainda no ar!
    const isBetaFlight = true;
    const recAirborne = Boolean(receiver && (receiver.jumpZ || 0) >= 0.30);
    const canJumpCatchAir = peakZ >= 0.45 && ps.progress >= 0.64 && pitch.ballZ >= 0.24 && pitch.ballZ <= (recAirborne ? 0.90 : 0.76);
    const canCatchByHeight = isBetaFlight
      ? (peakZ < 0.45 || canJumpCatchAir || (ps.progress >= 0.82 && pitch.ballZ <= 0.36) || pitch.ballZ <= 0.24)
      : (peakZ < 0.60 || pitch.ballZ <= 0.62 || ps.progress >= 0.72);
    const catchRadius = (ps.isThroughBall || ps.isOneTwoPass) ? 2.15 : 1.75;
    const receiverCatchR = recAirborne ? catchRadius + 0.95 : canJumpCatchAir ? catchRadius + 0.35 : catchRadius;
    let physicalCatcher = null;
    if (canCatchByHeight && receiver && !receiver.sentOff && ps.progress >= 0.32 && visualPitchDist(receiver.x, receiver.y, pitch.ballX, pitch.ballY) <= receiverCatchR) {
      physicalCatcher = receiver;
    } else if (canCatchByHeight && ps.progress >= 0.55) {
      physicalCatcher = attNodes.find(
        (n) =>
          n.uid !== ps.passerUid &&
          !n.sentOff &&
          n.staggerTimer <= 0 &&
          visualPitchDist(n.x, n.y, pitch.ballX, pitch.ballY) <= 1.65
      ) || null;
    }

    if (physicalCatcher) {
      completeAttackingPassCatch(ps, physicalCatcher);
      return;
    }

    // Passe no espaço (ou chegada sem toque): vira BOLA SOLTA viva rolando/quicando com spin para disputarem na corrida!
    const shouldReleaseToLoose = (isBetaFlight && ps.releaseToLooseAt && ps.progress >= ps.releaseToLooseAt) || ps.progress >= 1;
    if (shouldReleaseToLoose) {
      const deriv = evalQuadraticBezierDeriv(ps.fromX, ps.fromY, cpx, cpy, ps.toX, ps.toY, Math.min(1, u));
      const rawVx = (deriv.dx * 0.76) / Math.max(0.2, ps.duration);
      const rawVy = (deriv.dy * 0.76) / Math.max(0.2, ps.duration);
      const mag = Math.hypot(rawVx, rawVy) || 1;
      const cappedSpeed = Math.min(24, Math.max(9, mag * (isBetaFlight && ps.releaseToLooseAt ? 0.52 : 0.42)));
      const endVx = (rawVx / mag) * cappedSpeed;
      const endVy = (rawVy / mag) * cappedSpeed;

      if (pitch.passTrail && !pitch.passTrail.isDash) {
        pitch.passTrail.progress = Math.max(0.05, Math.min(1, Number(ps.progress) || 1));
        pitch.passTrail.u = Math.min(1, u);
        pitch.passTrail.curX = pitch.ballX;
        pitch.passTrail.curY = pitch.ballY;
        pitch.passTrail.frozenPathD = null;
        pitch.passTrail.fadeUntil = performance.now() + 340;
      }
      pitch.ballMode = "LOOSE_BALL";
      if (isBetaFlight) {
        pitch.ballZ = Math.max(0, Number(pitch.ballZ) || 0);
        pitch.ballVz = pitch.ballZ > 0.08 ? -0.9 : peakZ > 0 ? Math.min(2.6, peakZ * 2.1) : 0;
        if (Number.isFinite(ps.spinVel)) pitch.ballSpinVel = ps.spinVel * 0.85;
      } else {
        pitch.ballZ = 0;
        pitch.ballVz = 0;
      }
      pitch.looseState = {
        vx: endVx,
        vy: endVy,
        passerUid: ps.passerUid,
        passerNode: ps.passerNode,
        receiverUid: ps.receiverUid,
        isGkOutlet: ps.isGkOutlet,
        isOneTwoPass: ps.isOneTwoPass,
        isThroughBall: ps.isThroughBall,
        wasOffsideAtPassTime: ps.wasOffsideAtPassTime,
        age: 0
      };
      pitch.passState = null;
      return;
    }
    return;
  }

  // FASE C: BOLA SOLTA ROLANDO/QUICANDO NO GRAMADO (ATÉ ALGUÉM CHEGAR FISICAMENTE E DOMINAR)
  if (pitch.ballMode === "LOOSE_BALL" && pitch.looseState) {
    const ls = pitch.looseState;
    ls.age += dt;
    const damp = Math.exp(-2.85 * dt);
    ls.vx *= damp;
    ls.vy *= damp;
    pitch.ballX += ls.vx * dt;
    pitch.ballY += ls.vy * dt;

    const GRAVITY = 6.2;
    pitch.ballVz = (pitch.ballVz || 0) - GRAVITY * dt;
    pitch.ballZ = (pitch.ballZ || 0) + pitch.ballVz * dt;
    if (pitch.ballZ <= 0) {
      pitch.ballZ = 0;
      const bounceVz = Math.abs(pitch.ballVz || 0);
      if (bounceVz > 0.65 && typeof spawnPitchVfx === "function") {
        spawnPitchVfx(pitch, "dust", pitch.ballX, pitch.ballY);
      }
      pitch.ballVz = bounceVz > 0.45 ? bounceVz * 0.52 : 0;
    }
    // Desaceleração natural do spin na grama e leve curva magnus em bolas com efeito
    pitch.ballSpinVel = (pitch.ballSpinVel || 0) * Math.exp(-1.9 * dt);
    const spdNow = Math.hypot(ls.vx, ls.vy);
    if (spdNow > 2.5 && Math.abs(pitch.ballSpinVel || 0) > 80) {
      const swerve = (pitch.ballSpinVel / 600) * 1.45 * dt;
      ls.vx += (-ls.vy / spdNow) * swerve;
      ls.vy += (ls.vx / spdNow) * swerve;
    }

    if (pitch.ballX < 7.0) {
      pitch.ballX = 7.0;
      ls.vx = Math.abs(ls.vx) * 0.45;
    } else if (pitch.ballX > 93.0) {
      pitch.ballX = 93.0;
      ls.vx = -Math.abs(ls.vx) * 0.45;
    }
    if (pitch.ballY < 9.0) {
      pitch.ballY = 9.0;
      ls.vy = Math.abs(ls.vy) * 0.45;
    } else if (pitch.ballY > 91.0) {
      pitch.ballY = 91.0;
      ls.vy = -Math.abs(ls.vy) * 0.45;
    }

    let bestCollector = null;
    let bestScore = 999;
    [...attNodes, ...defNodes].forEach((n) => {
      if (n.staggerTimer > 0 || n.sentOff) return;
      if (n.uid === ls.passerUid && ls.age < 0.35) return;
      const maxCatchZ = n.role === "GK" ? 0.92 : 0.78;
      if ((pitch.ballZ || 0) > maxCatchZ) return;
      const d = visualPitchDist(n.x, n.y, pitch.ballX, pitch.ballY);
      const reach = n.uid === ls.receiverUid || n.role === "GK" ? 2.15 : 1.85;
      if (d <= reach) {
        const priorityScore = n.uid === ls.receiverUid ? d - 0.35 : n.side === (attIsUser ? "user" : "opp") ? d - 0.1 : d;
        if (priorityScore < bestScore) {
          bestScore = priorityScore;
          bestCollector = n;
        }
      }
    });

    if (bestCollector) {
      const wonByAttack = bestCollector.side === (attIsUser ? "user" : "opp");
      const looseAirZ = Number(pitch.ballZ) || 0;
      const mustLooseAirJump = looseAirZ >= 0.56;
      const nearLooseOpp = [...attNodes, ...defNodes].some(
        (o) => o && o.side !== bestCollector.side && o.role !== "GK" && !o.sentOff && visualPitchDist(o.x, o.y, bestCollector.x, bestCollector.y) <= 4.0
      );
      const isLooseAirGrab = looseAirZ >= 0.46 && (mustLooseAirJump || nearLooseOpp || Math.random() < 0.40);
      if (wonByAttack) {
        if (isLooseAirGrab) {
          triggerNodeJump(bestCollector, Math.max(0.84, looseAirZ + 0.22), 0.54);
          if (typeof triggerNodeAnim === "function") triggerNodeAnim(bestCollector, "jump", 540);
          if (typeof spawnPitchVfx === "function") spawnPitchVfx(pitch, "dust", bestCollector.x, bestCollector.y + 1.0);
          showNodeBadge(pitch, bestCollector.uid, "Domínio no Ar!", "badge-pass", 1050, "BALL");
        }
        completeAttackingPassCatch(ls, bestCollector);
      } else {
        if (isLooseAirGrab) {
          triggerNodeJump(bestCollector, Math.max(0.84, looseAirZ + 0.22), 0.56);
          if (typeof triggerNodeAnim === "function") triggerNodeAnim(bestCollector, "jump", 560);
          if (typeof spawnPitchVfx === "function") spawnPitchVfx(pitch, "dust", bestCollector.x, bestCollector.y + 1.0);
          pitch.stats.aerialSteals = (pitch.stats.aerialSteals || 0) + 1;
        }
        spendStamina(bestCollector, typeof isStoryBrasfootEnergyActive === "function" && isStoryBrasfootEnergyActive() ? 0.8 : 1.8);
        pitch.ballSide = bestCollector.side;
        pitch.ballMode = "CARRIED";
        pitch.carrierUid = bestCollector.uid;
        pitch.challengerUid = null;
        pitch.passState = null;
        pitch.looseState = null;
        pitch.ballZ = 0;
        pitch.ballVz = 0;
        pitch.lastAssistCandidate = null;
        pitch.lastPasserUid = null;
        pitch.lastAction = "STEAL";
        pitch.teamConsecutivePasses = 0;
        bestCollector.receiveDashUntil = 0;
        bestCollector.carryTime = 0;
        bestCollector.pendingOneTwoReturn = null;
        bestCollector._proxCheckTimer = 0;
        bestCollector.decisionTimer = 0.25;
        if (typeof startBallControlRoll === "function") {
          startBallControlRoll(pitch, bestCollector, 150);
        }
        showNodeBadge(pitch, bestCollector.uid, isLooseAirGrab ? "⚡ Roubo no Ar!" : "Recuperou!", "badge-steal", 1150, "BALL");
        if (bestCollector.side === "user") {
          pitch.stats.userSteals++;
          triggerCatenaccioCounterIfActive(pitch);
          recordUserPlayerStat(pitch, bestCollector, "steals", 1);
        } else {
          pitch.catenaccioCounterTimer = 0;
        }
        pitch.ticker = `${st.minute}' ${bestCollector.player.name} ganhou a disputa na corrida e ficou com a bola!`;
        syncLivePitchDOM(st);
        if (typeof playSfx === "function") playSfx("steal");
      }
    }
    return;
  }
}

function effRoleOrPos(node) {
  return getEffectiveCarrierRole(node);
}

function activateUserHissatsuTactic(st) {
  const pitch = st?.pitch;
  if (!st || !pitch || pitch.is5v5 || st.finished || st.penalties) return false;
  if (
    !st.running ||
    state.tournament?.pendingWhistleFinish ||
    state.tournament?.pendingClashFinish ||
    state.tournament?.pendingShotFlightFinish ||
    state.tournament?.pendingNetFlightFinish
  ) {
    return false;
  }
  if (pitch.hissatsuTacticUsed || (pitch.hissatsuTacticTimer || 0) > 0) return false;

  const tac = getTactics();
  const hObj = HISSATSU_TACTICS_CATALOG?.[tac.hissatsuTactic] || HISSATSU_TACTICS_CATALOG?.route_of_sky;
  if (!hObj) return false;

  pitch.hissatsuTacticUsed = true;
  pitch.usedHissatsuTacticId = hObj.id;
  pitch.activeHissatsuTacticId = hObj.id;
  pitch.hissatsuTacticTimer = hObj.durationSec || 10.5;

  if (hObj.id === "raimon_harmony") {
    (pitch.userNodes || []).forEach((n) => {
      n.stamina = Math.min(100, (n.stamina || 60) + 10);
    });
  }

  const capObj = typeof getActiveTeamCaptain === "function" ? getActiveTeamCaptain() : null;
  const caller = capObj?.player || pitch.userNodes?.[0]?.player || null;
  showPitchBadge(pitch, 50, 48, `⚡ ${hObj.name.toUpperCase()}!`, "badge-keshin", 1700);
  pitch.ticker = `${st.minute}' ⚡ TÁTICA ESPECIAL: 【${hObj.name}】 ativada!`;
  prependNarrationLine(
    st,
    "nar-dribble",
    `${st.minute}' ⚡ [Tática Especial!] ${caller ? `${caller.name} comandou ` : "O técnico acionou "}【${hObj.name}】! ${hObj.desc}`,
    caller ? { name: caller.name, sprite: caller.sprite, side: "user" } : null,
    null,
    "FF"
  );
  syncLivePitchDOM(st);
  const ovrDiff = pitch.matchSupport?.ovrDiff || 0;
  pauseForPitchBeat(st, "", "", 780, ovrDiff);
  return true;
}

function startMatchInterval() {
  if (state.tournament.timerId) {
    clearInterval(state.tournament.timerId);
    state.tournament.timerId = null;
  }
  const active5v5 = state.tournament.prep?.clash5v5?.miniSt;
  if (active5v5 && active5v5.running && !active5v5.finished) {
    ensureMatchSupport(active5v5, active5v5.pitch);
    if (!state.tournament.pitchRafId) startPitchRafLoop(active5v5);
    return;
  }
  const stageIdx = state.tournament.stageIndex;
  const st = state.tournament.stages[stageIdx];
  if (!st || st.finished) return;
  if (!st.pitch) st.pitch = initMatchPitchState(st, stageIdx);
  ensureMatchSupport(st, st.pitch);
  if (!state.tournament.pitchRafId) startPitchRafLoop(st);
}

function runLiveMatchSimulation(stageIdx) {
  clearTournamentTimers(false);
  const resolvedIdx = typeof stageIdx === "number"
    ? stageIdx
    : state.tournament?.stages?.indexOf(stageIdx);
  if (!Number.isInteger(resolvedIdx) || resolvedIdx < 0 || !state.tournament?.stages?.[resolvedIdx]) {
    return;
  }
  stageIdx = resolvedIdx;
  state.tournament.stageIndex = stageIdx;
  state.tournament.showRunSummary = false;
  state.tournament.preMatchTeamEnergy = getTeamEnergy();
  if (typeof capturePreMatchConfigSnapshot === "function") {
    capturePreMatchConfigSnapshot(state.tournament);
  }
  saveActiveRunProgress();

  const st = state.tournament.stages[stageIdx];
  if (st.isGroupStage && state.tournament.worldGroup) {
    if (st._groupSnapshotBefore) {
      state.tournament.worldGroup = JSON.parse(JSON.stringify(st._groupSnapshotBefore));
    } else {
      st._groupSnapshotBefore = JSON.parse(JSON.stringify(state.tournament.worldGroup));
    }
    st._groupRecorded = false;
  }
  const isStoryNow = typeof isStoryMode === "function" && isStoryMode();
  const userTeamLabel = isStoryNow && typeof getActiveTeamName === "function" ? getActiveTeamName() : "Sua Seleção";
  const compLabel = st.isStoryFriendly
    ? "Amistoso"
    : st.isStoryCup
    ? "Copa Inazuma"
    : st.isStoryPlayoff
    ? "Playoff de Acesso"
    : st.isStoryLeague
    ? (typeof getStoryActiveDivisionLabel === "function" ? getStoryActiveDivisionLabel(state.storyRun) : "Liga Inazuma")
    : st.competition === "WORLD"
    ? "Mundial (FFI)"
    : "Futebol Fronteira";
  const stNameLower = String(st.stageName || "").toLowerCase();
  const stagePrep = /^(oitavas|quartas)/.test(stNameLower)
    ? "pelas"
    : /^(playoff|amistoso|jogo|duelo|mundial|torneio|campeonato)/.test(stNameLower)
    ? "pelo"
    : "pela";
  const kickoffText = !isStoryNow
    ? `0' Apito inicial ${stagePrep} ${st.stageName} do ${compLabel}: Sua Seleção enfrenta ${st.oppTeam.name}!`
    : st.isStoryFriendly
    ? `0' Apito inicial no ${st.stageName}: ${userTeamLabel} enfrenta ${st.oppTeam.name}!`
    : `0' Apito inicial ${stagePrep} ${st.stageName} (${compLabel}): ${userTeamLabel} enfrenta ${st.oppTeam.name}!`;
  st.minute = 0;
  st.maxMinute = 90;
  st.userScore = 0;
  st.oppScore = 0;
  st.goalsUser = [];
  st.goalsOpp = [];
  st.narration = [
    {
      cls: "",
      iconCat: "FF",
      text: kickoffText
    }
  ];
  st._betaMemoryRecorded = false;
  if (typeof isBetaMode === "function" && isBetaMode() && !st.isStoryFriendly && !st.isGoldenGoal5v5) {
    const promRes = typeof checkAndConsumeChatPromisesBeforeMatch === "function"
      ? checkAndConsumeChatPromisesBeforeMatch(state.tournament)
      : { honored: [], broken: [] };
    st.betaMatchStats = {
      disobediences: 0,
      feudSnubs: 0,
      honoredPromises: promRes.honored.length,
      brokenPromises: promRes.broken.length
    };
    if (promRes.broken.length > 0) {
      st.narration.unshift({
        cls: "nar-save",
        iconCat: "FF",
        text: `0' ⚠️ O elenco notou que o combinado no vestiário (${promRes.broken[0].label}) foi alterado antes do apito inicial...`
      });
    } else if (typeof getCoachRespectInfo === "function") {
      const rInfo = getCoachRespectInfo();
      if (rInfo.tier === "HIGH") {
        st.narration.unshift({
          cls: "nar-goal-user",
          iconCat: "FF",
          text: `0' 🫡 Elenco fechado com o técnico (Respeito ${rInfo.value}%): foco total na estratégia!`
        });
      } else if (rInfo.tier === "LOW") {
        st.narration.unshift({
          cls: "nar-save",
          iconCat: "FF",
          text: `0' ⚠️ Clima tenso com a comissão técnica (Respeito ${rInfo.value}%): jogadores podem desobedecer ordens em campo!`
        });
      }
    }
  }
  st.running = true;
  st.finished = false;
  st.halftimeHandled = false;
  st.etHalftimeHandled = false;
  st.won = null;
  st.isDraw = false;
  st.penalties = null;
  st.penaltiesText = null;
  st.inMatchPenalty = null;
  if (typeof isStoryMode === "function" && isStoryMode() && typeof ensureHealthyStoryStartingXI === "function") {
    ensureHealthyStoryStartingXI();
  }
  st.pitch = initMatchPitchState(st, stageIdx);

  renderTournamentScreen();
  startPitchRafLoop(st);
  startMatchInterval();
  if (typeof playSfx === "function") playSfx("whistle");
}
