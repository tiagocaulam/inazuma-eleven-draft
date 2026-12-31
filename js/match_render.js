function buildFireballSVG() {
  return `
    <svg viewBox="0 0 36 36" width="32" height="32" aria-hidden="true">
      <circle cx="18" cy="18" r="14" fill="#ffffff" stroke="#1e293b" stroke-width="2" />
      <polygon points="18,10 23,14 21,21 15,21 13,14" fill="#0f172a" />
      <line x1="18" y1="10" x2="18" y2="4" stroke="#0f172a" stroke-width="1.8" />
      <line x1="23" y1="14" x2="30" y2="11" stroke="#0f172a" stroke-width="1.8" />
      <line x1="13" y1="14" x2="6" y2="11" stroke="#0f172a" stroke-width="1.8" />
      <line x1="21" y1="21" x2="27" y2="27" stroke="#0f172a" stroke-width="1.8" />
      <line x1="15" y1="21" x2="9" y2="27" stroke="#0f172a" stroke-width="1.8" />
    </svg>
  `;
}

function buildDribbleBootSVG() {
  // Pernas e chuteiras correndo em passadas alternadas conduzindo a bola
  return `
    <svg viewBox="0 0 64 40" width="60" height="38" aria-hidden="true">
      <line x1="2" y1="12" x2="11" y2="12" stroke="#e9d5ff" stroke-width="2" stroke-linecap="round" opacity="0.8" />
      <line x1="0" y1="20" x2="9" y2="20" stroke="#c084fc" stroke-width="2" stroke-linecap="round" opacity="0.65" />
      <!-- Perna traseira -->
      <g class="dribble-leg-b">
        <path d="M22 4 L27 4 L23 19 L17 18 Z" fill="#eab308" stroke="#1e1b4b" stroke-width="1.4" />
        <path d="M18 17 L25 18 L29 24 L16 23 Z" fill="#7e22ce" stroke="#e9d5ff" stroke-width="1.3" />
        <rect x="18" y="23" width="2.5" height="2.2" fill="#fde047" />
        <rect x="24" y="24" width="2.5" height="2.2" fill="#fde047" />
      </g>
      <!-- Perna dianteira chutando/conduzindo -->
      <g class="dribble-leg-a">
        <path d="M26 4 L32 5 L34 20 L27 20 Z" fill="#facc15" stroke="#1e1b4b" stroke-width="1.4" />
        <path d="M28 8 L33 9" stroke="#2563eb" stroke-width="2.4" />
        <path d="M27 19 L36 19 L43 24 C44 26.5, 42 28, 39 28 L26 27 C24.5 26, 25 21, 27 19 Z" fill="#a855f7" stroke="#ffffff" stroke-width="1.5" />
        <rect x="28" y="27.5" width="2.8" height="2.5" rx="0.6" fill="#fef08a" />
        <rect x="34" y="27.5" width="2.8" height="2.5" rx="0.6" fill="#fef08a" />
        <rect x="39" y="27.5" width="2.5" height="2.5" rx="0.6" fill="#fef08a" />
      </g>
      <!-- Bola girando na condução -->
      <g class="dribble-ball-spin">
        <circle cx="52" cy="25" r="9" fill="#ffffff" stroke="#1e293b" stroke-width="1.8" />
        <polygon points="52,20.5 55.2,23 54,27 50,27 48.8,23" fill="#1e1b4b" />
        <line x1="52" y1="20.5" x2="52" y2="16" stroke="#1e1b4b" stroke-width="1.2" />
        <line x1="55.2" y1="23" x2="59.5" y2="21.5" stroke="#1e1b4b" stroke-width="1.2" />
        <line x1="48.8" y1="23" x2="44.5" y2="21.5" stroke="#1e1b4b" stroke-width="1.2" />
      </g>
    </svg>
  `;
}

function buildSlideTackleSVG() {
  // Carrinho clássico rente ao gramado apontando para a esquerda (flipado via CSS se LTR)
  return `
    <svg viewBox="0 0 68 40" width="64" height="38" aria-hidden="true">
      <!-- Rastro de grama e poeira atrás -->
      <path d="M40 34 L66 34" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round" opacity="0.85" />
      <path d="M48 29 Q56 26 64 31" stroke="#bae6fd" stroke-width="1.8" fill="none" stroke-linecap="round" />
      <!-- Perna de apoio dobrada no chão (atrás) -->
      <path d="M53 16 L44 26 L56 30 L59 25 L50 22 L57 18 Z" fill="#1e3a8a" stroke="#93c5fd" stroke-width="1.3" />
      <!-- Perna estendida dando o carrinho para frente -->
      <path d="M50 18 L31 24 L33 30 L53 24 Z" fill="#0284c7" stroke="#e0f2fe" stroke-width="1.4" />
      <!-- Listras do meião -->
      <path d="M36 22 L38 29" stroke="#facc15" stroke-width="2.6" />
      <!-- Chuteira bem nítida apontada pro corte (bico + cadarço + travas) -->
      <path d="M32 22 L34 30 L21 31 C17.5 30, 17 25.5, 20.5 23.5 L32 22 Z" fill="#0ea5e9" stroke="#ffffff" stroke-width="1.6" />
      <line x1="23" y1="24" x2="27" y2="23.5" stroke="#fde047" stroke-width="1.5" stroke-linecap="round" />
      <!-- Travas na sola da chuteira voltadas para frente/baixo -->
      <rect x="19" y="30.5" width="3" height="3" rx="0.6" fill="#fde047" />
      <rect x="24.5" y="30.5" width="3" height="3" rx="0.6" fill="#fde047" />
      <rect x="30" y="30" width="3" height="3" rx="0.6" fill="#fde047" />
      <!-- Bola interceptada + faísca -->
      <circle cx="10.5" cy="24" r="8.5" fill="#ffffff" stroke="#0f172a" stroke-width="1.8" />
      <polygon points="10.5,19.5 13.5,22 12.2,26 8.8,26 7.5,22" fill="#0f172a" />
      <path d="M18 11 L15 16.5 L20 16.5 L16 21.5" stroke="#fde047" stroke-width="2.1" fill="none" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  `;
}

function getTacticalRole(slotLabel) {
  if (slotLabel === "GOL") return "GK";
  if (slotLabel === "LIB") return "LIB";
  if (slotLabel === "ZAG") return "CB";
  if (slotLabel === "LE" || slotLabel === "LD") return "FB";
  if (slotLabel === "AE" || slotLabel === "AD") return "WB";
  if (slotLabel === "VOL") return "DM";
  if (slotLabel === "ME" || slotLabel === "MD") return "WM";
  if (slotLabel === "MC") return "CM";
  if (slotLabel === "MEI") return "AM";
  if (slotLabel === "PE" || slotLabel === "PD") return "WING";
  if (slotLabel === "CA" || slotLabel === "ATA") return "ST";
  return "CM";
}

function calcNodeBaseSpeed(tacticalRole, effOvr, player = null) {
  const roleMult =
    tacticalRole === "WING" || tacticalRole === "ST"
      ? 14.6
      : tacticalRole === "WB" || tacticalRole === "FB" || tacticalRole === "AM"
      ? 13.8
      : tacticalRole === "WM" || tacticalRole === "CM"
      ? 13.0
      : tacticalRole === "DM" || tacticalRole === "LIB"
      ? 12.2
      : tacticalRole === "CB"
      ? 11.4
      : 9.2;
  const spdStat = calcPlayerSpeedStat(player, effOvr);
  const spdFactor = 0.72 + (spdStat / 100) * 0.50;
  return roleMult * spdFactor;
}

function mapPitchX(pitch, x) {
  const v = Number(x);
  const safe = Number.isFinite(v) ? v : 50;
  return pitch && pitch.sidesSwapped ? 100 - safe : safe;
}

function mapPitchY(pitch, y) {
  const v = Number(y);
  const safe = Number.isFinite(v) ? v : 50;
  return pitch && pitch.sidesSwapped ? 100 - safe : safe;
}

function mapPitchSide(pitch, side) {
  if (!pitch || !pitch.sidesSwapped) return side;
  return side === "left" ? "right" : side === "right" ? "left" : side;
}

function resetPitchForKickoff(pitch, kickoffSide, snapNodes = false, isGoalReset = false) {
  if (!pitch) return;
  const koNodes = kickoffSide === "user" ? pitch.userNodes : pitch.oppNodes;
  const koPool = (koNodes || [])
    .filter((n) => n.role !== "GK" && !n.sentOff)
    .slice()
    .sort((a, b) => {
      const rank = (r) => (r === "FW" ? 2 : r === "MF" ? 1 : 0);
      return rank(b.role) - rank(a.role) || Math.abs((a.baseY ?? 50) - 50) - Math.abs((b.baseY ?? 50) - 50);
    });
  const koTaker = koPool[0] || (koNodes || []).find((n) => !n.sentOff) || (koNodes || [])[0] || null;
  const koPartner = koPool.find((n) => n.uid !== koTaker?.uid && (n.role === "MF" || n.role === "FW"))
    || koPool.find((n) => n.uid !== koTaker?.uid)
    || null;

  // Após um gol, apenas os goleiros recuperam energia no modo Draft; no Modo História não há recuperação por gol!
  if (isGoalReset && !(typeof isStoryBrasfootEnergyActive === "function" && isStoryBrasfootEnergyActive())) {
    [...pitch.userNodes, ...pitch.oppNodes].forEach((n) => {
      if (n.role !== "GK") return;
      const lost = Math.max(0, 100 - n.stamina);
      if (lost > 0) {
        n.stamina = Math.min(100, Math.round(n.stamina + lost * 0.55));
      }
    });
  }

  [...pitch.userNodes, ...pitch.oppNodes].forEach((n) => {
    n.vx = 0;
    n.vy = 0;
    n.duelCooldown = 0.6;
    n.staggerTimer = 0;
    n.receiveDashUntil = 0;
    n.oneTwoRunUntil = 0;
    n.carryTime = 0;
    n.decisionTimer = 0.25;
    if (n.sentOff) {
      n.x = 50;
      n.y = -12;
      n.targetX = 50;
      n.targetY = -12;
      return;
    }
    if (snapNodes) {
      const isUser = n.side === "user";
      let halfClampX = isUser ? Math.min(46, n.baseX) : Math.max(54, n.baseX);
      if (n.role !== "GK" && Math.hypot(halfClampX - 50, (n.baseY ?? 50) - 50) < 11.5) {
        halfClampX = isUser ? Math.min(39.5, halfClampX) : Math.max(60.5, halfClampX);
      }
      n.x = halfClampX;
      n.y = n.baseY;
      n.targetX = halfClampX;
      n.targetY = n.baseY;
    }
  });

  const koDir = kickoffSide === "user" ? 1 : -1;
  pitch.ballSide = kickoffSide;
  pitch.ballMode = "CARRIED";
  pitch.carrierUid = koTaker ? koTaker.uid : "u_MF1";
  pitch.challengerUid = null;
  pitch.chaserUid = null;
  pitch.looseAttChaserUid = null;
  pitch.looseDefChaserUid = null;
  pitch.ballFlight = null;
  pitch.passState = null;
  pitch.looseState = null;
  pitch.goalNetBall = null;
  pitch.holdBallPos = null;
  pitch.lastAssistCandidate = null;
  pitch.lastPasserUid = null;
  pitch.lastAction = null;
  pitch.sameActionStreak = 0;
  pitch.teamConsecutivePasses = 0;
  pitch.ballX = 50;
  pitch.ballY = 50;
  pitch.ballZ = 0;
  pitch.ballVx = 0;
  pitch.ballVy = 0;
  pitch.ballVz = 0;
  pitch.ballSpinDeg = 0;
  pitch.ballSpinVel = 0;
  pitch.synergyLinkFx = null;
  pitch.coopFreeze = null;
  pitch.airAction = null;
  [...(pitch.userNodes || []), ...(pitch.oppNodes || [])].forEach((n) => {
    n.jumpZ = 0;
    n.jumpStartMs = 0;
    n.jumpDurationMs = 0;
    n.jumpRiseMs = 0;
    n.jumpHangMs = 0;
    n.jumpFallMs = 0;
    n.jumpPeak = 0;
    n._slidingActive = false;
    n.pendingOneTwoReturn = null;
  });
  pitch.camX = 50;
  pitch.camY = 50;
  pitch.camSnap = true;
  pitch.passTrail = null;
  pitch.dashFx = null;
  pitch.pushTweens = [];
  pitch.interceptTweens = [];
  pitch.slideTweens = [];
  pitch.shockFx = null;
  pitch.saveRingFx = null;
  pitch.justKickedOff = true;

  if (koTaker) {
    koTaker.x = Number((50 - koDir * 0.6).toFixed(1));
    koTaker.y = 50;
    koTaker.targetX = koTaker.x;
    koTaker.targetY = 50;
  }
  if (koPartner) {
    koPartner.x = Number((50 - koDir * 5.4).toFixed(1));
    koPartner.y = 44.2;
    koPartner.targetX = koPartner.x;
    koPartner.targetY = koPartner.y;
  }
  pitch.kickoffState = koTaker && koPartner
    ? {
        active: true,
        side: kickoffSide,
        takerUid: koTaker.uid,
        partnerUid: koPartner.uid,
        timer: 0.42
      }
    : null;
}

function showRefereeWhistleModal(st, type, onProceed) {
  hideBondPlayersTooltip();
  clearTournamentTimers(false);
  const slotEl = document.getElementById("shot-clash-slot");
  if (!slotEl || !st) {
    if (typeof onProceed === "function") onProceed();
    return;
  }

  const isHalftime = type === "HALFTIME";
  const isEtHalftime = type === "ET_HALFTIME";
  const isExtraTime = type === "EXTRA_TIME";
  const isPenalties = type === "PENALTIES";
  const isFulltime = type === "FULLTIME";

  if (typeof playSfx === "function") {
    playSfx("whistle", { long: isFulltime || isPenalties });
    if (isFulltime && !st.won && !st.isDraw) {
      setTimeout(() => {
        if (typeof playSfx === "function") playSfx("defeat", { force: true });
      }, 240);
    }
  }
  const activeTeamName = typeof getActiveTeamName === "function" ? getActiveTeamName() : "Dream Team";
  const activeTeamUpper = activeTeamName.toUpperCase();

  const t = state.tournament;
  const isAdvancingToNextStage = Boolean(
    t &&
    t.stages &&
    t.stageIndex + 1 < t.stages.length &&
    (st.isStoryLeague
      ? true
      : st.isGroupStage
      ? st.groupRoundIdx < 2 || getUserGroupRank(t.worldGroup) <= 2
      : st.won)
  );
  const nextStageName = isAdvancingToNextStage ? t.stages[t.stageIndex + 1].stageName : "";

  const mainTitle = isHalftime
    ? "FIM DO PRIMEIRO TEMPO!"
    : isEtHalftime
    ? "VIRADA DA PRORROGAÇÃO!"
    : isExtraTime
    ? "EMPATE NO TEMPO NORMAL!"
    : isPenalties
    ? "DECISÃO POR PÊNALTIS!"
    : st.won
    ? (activeTeamName === "Dream Team" ? "VITÓRIA DO DREAM TEAM!" : `VITÓRIA DE ${activeTeamUpper}!`)
    : st.isDraw
    ? "FIM DE JOGO • EMPATE!"
    : `VITÓRIA DE ${st.oppTeam?.name || "ADVERSÁRIO"}!`;

  const isStoryModal = typeof isStoryBrasfootEnergyActive === "function" && isStoryBrasfootEnergyActive();
  const restBonus = isStoryModal ? 0 : (t?.prepBonuses?.restLvl || 0) * 4;
  const htCfg = typeof getIntervalRechargeConfig === "function" ? getIntervalRechargeConfig("HALFTIME") : (isStoryModal ? { field: 6, gk: 4 } : { field: 35, gk: 45 });
  const etHtCfg = typeof getIntervalRechargeConfig === "function" ? getIntervalRechargeConfig("ET_HALFTIME") : (isStoryModal ? { field: 4, gk: 3 } : { field: 18, gk: 25 });
  const etCfg = typeof getIntervalRechargeConfig === "function" ? getIntervalRechargeConfig("EXTRA_TIME") : (isStoryModal ? { field: 6, gk: 5 } : { field: 30, gk: 40 });
  const subtitleText = isHalftime
    ? `O árbitro apita o intervalo! Ambos os times recuperam fôlego (+${htCfg.field + restBonus}% linha / +${htCfg.gk + restBonus}% goleiro).`
    : isEtHalftime
    ? `Fim do 1º tempo extra! Ambos os times recuperam fôlego (+${etHtCfg.field + restBonus}% linha / +${etHtCfg.gk + restBonus}% goleiro) para os 15' finais.`
    : isExtraTime
    ? `O empate persiste aos 90'! Ambos os times recuperam +${etCfg.field + restBonus}% de fôlego para a Prorrogação!`
    : isPenalties
    ? "O árbitro encerra a prorrogação! A vaga será decidida nos pênaltis!"
    : isAdvancingToNextStage
    ? `Partida encerrada com avanço para ${nextStageName}!`
    : "O árbitro apita o fim da partida! Confira os números e os destaques.";

  const btnBoltIco = typeof buildInazumaBoltSVG === "function" ? buildInazumaBoltSVG("inline-svg-icon") : "";
  const btnTrophyIco = typeof uiAssetIconHTML === "function" ? uiAssetIconHTML("ffLogo", "", "inline-ui-icon") : "";
  const buttonHTML = isHalftime
    ? `${btnBoltIco} Iniciar 2º Tempo ▶`
    : isEtHalftime
    ? `${btnBoltIco} Iniciar 2º Tempo Extra ▶`
    : isExtraTime
    ? `${btnBoltIco} Iniciar Prorrogação ▶`
    : isPenalties
    ? `${btnBoltIco} Bater Pênaltis ▶`
    : isAdvancingToNextStage
    ? `${btnBoltIco} Preparar para ${nextStageName} ▶`
    : `${btnTrophyIco} Ver Resultado da Campanha ▶`;

  const halftimeData =
    isHalftime &&
    typeof buildHalftimeLockerTalk === "function"
      ? buildHalftimeLockerTalk(st)
      : null;
  if (isHalftime && st && typeof isBetaMode === "function" && isBetaMode()) {
    st.betaMatchStats = st.betaMatchStats || {};
    if ((Number(st.userScore) || 0) < (Number(st.oppScore) || 0)) {
      st.betaMatchStats.trailedAtHalftime = true;
    }
  }
  const htStatusIconHTML = halftimeData
    ? halftimeData.statusKind === "LOSE"
      ? (typeof uiAssetIconHTML === "function" ? uiAssetIconHTML("elemFire", "", "inline-ui-icon") : "")
      : halftimeData.statusKind === "WIN"
      ? (typeof uiAssetIconHTML === "function" ? uiAssetIconHTML("itemSpikeBlock", "", "inline-ui-icon") : "")
      : btnBoltIco
    : "";
  const halftimeLockerHTML = halftimeData
    ? `
      <div class="halftime-locker-box" id="halftime-locker-box">
        <div class="halftime-locker-head">
          <span class="btn-inline-flex">${btnBoltIco} VESTIÁRIO • INTERVALO 45'</span>
          <span class="ht-status-pill">${htStatusIconHTML}<span>${escapeHtml(halftimeData.statusTag || "2º TEMPO")}</span></span>
        </div>
        <div class="ht-speeches-list">
          ${(halftimeData.bubbles || [])
            .map(
              (b) => `
            <div class="ht-speech-card tone-${b.tone || "normal"}">
              <div class="ht-speech-avatar-wrap">
                ${b.sprite ? `<img src="${b.sprite}" alt="" />` : ""}
                <span class="ht-role-badge">${escapeHtml(b.role || "TIT")}</span>
              </div>
              <div class="ht-speech-content">
                <div class="ht-speech-meta">
                  <strong>${escapeHtml(b.name)}</strong>
                  <span class="ht-voice-tag">${escapeHtml(b.voiceLabel || b.roleLabel || "")}</span>
                </div>
                <div class="ht-speech-text">${escapeHtml(b.text)}</div>
              </div>
            </div>
          `
            )
            .join("")}
        </div>
        ${halftimeData.rivalTaunt ? `
          <div class="ht-rival-taunt ${halftimeData.rivalTaunt.isHotRivalry ? "is-hot" : ""}">
            <div class="ht-speech-avatar-wrap">
              ${halftimeData.rivalTaunt.speakerSprite ? `<img src="${halftimeData.rivalTaunt.speakerSprite}" alt="" />` : ""}
              <span class="ht-role-badge">${escapeHtml(halftimeData.rivalTaunt.speakerRole || "RIV")}</span>
            </div>
            <div class="ht-speech-content">
              <div class="ht-speech-meta">
                <strong>⚔️ ${escapeHtml(halftimeData.rivalTaunt.speakerName)}</strong>
                <span class="ht-voice-tag is-rival">${escapeHtml(halftimeData.rivalTaunt.clubName)} · ${escapeHtml(halftimeData.rivalTaunt.voiceLabel || "Rival")}${halftimeData.rivalTaunt.heat >= 25 ? ` · Calor ${halftimeData.rivalTaunt.heat}` : ""}</span>
              </div>
              <div class="ht-speech-text">"${escapeHtml(halftimeData.rivalTaunt.text)}"</div>
            </div>
          </div>
        ` : ""}
      </div>
    `
    : "";

  // Modal do árbitro/apito limpo e direto (e Vestiário no Intervalo sem auto-pular!)
  slotEl.classList.add("is-referee-overlay");
  slotEl.style.display = "flex";
  slotEl.innerHTML = `
    <div class="referee-whistle-stage${halftimeData ? " is-halftime-locker" : ""}">
      ${
        halftimeData
          ? `
        <div class="ht-top-strip">
          <div class="ht-whistle-mini">
            <img src="images/whistle.png" alt="Intervalo" onerror="this.style.display='none';" />
            <div>
              <div class="ht-eyebrow">INTERVALO OFICIAL • 45'</div>
              <div class="ht-main-title">${mainTitle}</div>
            </div>
          </div>
          <div class="ht-score-pill">
            ${(typeof getActiveUserEmblem === "function" ? getActiveUserEmblem() : UI?.raimonEmblem) ? `<img class="ht-score-emblem" src="${typeof getActiveUserEmblem === "function" ? getActiveUserEmblem() : UI.raimonEmblem}" alt="" />` : ""}
            <span>${escapeHtml(st.userTeamName || activeTeamName)}</span>
            <strong>${st.userScore} × ${st.oppScore}</strong>
            ${st.oppTeam?.emblem ? `<img class="ht-score-emblem" src="${st.oppTeam.emblem}" alt="" />` : ""}
            <span>${escapeHtml(st.oppTeam?.name || "Adversário")}</span>
          </div>
        </div>
      `
          : `
        <div class="referee-hero-frame">
          <img class="referee-sprite-img whistle-png-img" src="images/whistle.png" alt="Apito do Árbitro" onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='flex';" />
          <div class="referee-whistle-emoji-fallback" style="display:none; width:100%; height:100%; align-items:center; justify-content:center; font-size:3.2rem; filter:drop-shadow(0 4px 10px rgba(250,204,21,0.5));">
            📢
          </div>
        </div>

        <div class="referee-title">${mainTitle}</div>
        ${subtitleText ? `<div class="referee-subtitle">${subtitleText}</div>` : ""}

        <div class="referee-scoreboard">
          <span class="ref-team-name">${st.userTeamName || activeTeamName}</span>
          <span class="ref-score-badge">${st.userScore} - ${st.oppScore}</span>
          <span class="ref-team-name">${st.oppTeam?.name || "Adversário"}</span>
        </div>
      `
      }

      ${halftimeLockerHTML}
      ${isHalftime && typeof isStoryMode === "function" && isStoryMode() && typeof buildStoryHalftimeSquadAndBenchHTML === "function"
        ? `<div id="halftime-story-sub-slot">${buildStoryHalftimeSquadAndBenchHTML(st)}</div>`
        : isHalftime && typeof isStoryMode === "function" && isStoryMode() && typeof buildStoryInMatchSubPanelHTML === "function"
        ? `<div id="halftime-story-sub-slot">${buildStoryInMatchSubPanelHTML(st, "ht")}</div>`
        : ""}

      <button class="ie-cmd-btn ie-cmd-gold referee-proceed-btn" id="btn-referee-proceed">
        <span class="btn-inline-flex">${buttonHTML}</span>
      </button>
    </div>
  `;

  let closed = false;

  const closeAndProceed = (targetMode = null) => {
    if (closed) return;
    closed = true;
    if (state.tournament.whistleTimerId) {
      clearTimeout(state.tournament.whistleTimerId);
      state.tournament.whistleTimerId = null;
    }
    state.tournament.pendingWhistleFinish = null;
    if (state.tournament.whistleKeyHandler) {
      document.removeEventListener("keydown", state.tournament.whistleKeyHandler);
      state.tournament.whistleKeyHandler = null;
    }
    slotEl.classList.remove("is-fixed-overlay");
    slotEl.classList.remove("is-referee-overlay");
    slotEl.innerHTML = "";
    slotEl.style.display = "none";

    if (isHalftime) {
      st.running = true;
      if (st.pitch) {
        st.pitch.minuteFloat = 45;
        st.minute = 45;
        st.pitch.stoppageTicks = 0;
        st.pitch.stoppageBoundaryMin = null;
      }
    } else if (isExtraTime) {
      st.running = true;
      if (st.pitch) {
        st.pitch.minuteFloat = 90;
        st.minute = 90;
        st.pitch.stoppageTicks = 0;
        st.pitch.stoppageBoundaryMin = null;
      }
    } else if (isEtHalftime) {
      st.running = true;
      if (st.pitch) {
        st.pitch.minuteFloat = 105;
        st.minute = 105;
        st.pitch.stoppageTicks = 0;
        st.pitch.stoppageBoundaryMin = null;
      }
    }

    if (isFulltime && targetMode === "DIRECT_ACTION") {
      if (isAdvancingToNextStage) {
        openBetweenMatchPrep(t.stageIndex + 1);
        return;
      } else {
        state.tournament.showRunSummary = true;
        renderTournamentScreen();
        return;
      }
    }

    if (typeof onProceed === "function") {
      onProceed();
    }
  };

  state.tournament.pendingWhistleFinish = closeAndProceed;

  const keyHandler = (e) => {
    if (e.code === "Space" || e.code === "Enter") {
      e.preventDefault();
      closeAndProceed("DIRECT_ACTION");
    }
  };
  state.tournament.whistleKeyHandler = keyHandler;
  document.addEventListener("keydown", keyHandler);

  const btn = document.getElementById("btn-referee-proceed");
  if (btn) {
    btn.addEventListener("click", () => closeAndProceed("DIRECT_ACTION"));
  }

  if (!halftimeData) {
    // Auto-avanço apenas fora do vestiário do intervalo
    const autoAdvanceMs = state.simSpeed === 4 ? 4500 : 7500;
    state.tournament.whistleTimerId = setTimeout(() => {
      closeAndProceed(isFulltime ? "DIRECT_ACTION" : null);
    }, autoAdvanceMs);
  }

  const htSubSlot = document.getElementById("halftime-story-sub-slot");
  if (htSubSlot && typeof bindStoryHalftimeSquadAndBench === "function" && typeof buildStoryHalftimeSquadAndBenchHTML === "function") {
    const bindHtSub = () => {
      htSubSlot.innerHTML = buildStoryHalftimeSquadAndBenchHTML(st);
      bindStoryHalftimeSquadAndBench(htSubSlot, st, () => bindHtSub());
    };
    bindHtSub();
  } else if (htSubSlot && typeof bindStoryInMatchSubPanel === "function") {
    const bindHtSub = () => {
      htSubSlot.innerHTML = buildStoryInMatchSubPanelHTML(st, "ht");
      bindStoryInMatchSubPanel(htSubSlot, st, () => bindHtSub());
    };
    bindHtSub();
  }
}

function applyIntervalStaminaRecharge(st, fieldGain, gkGain) {
  const isStoryInterval = typeof isStoryBrasfootEnergyActive === "function" && isStoryBrasfootEnergyActive();
  const restLvl = isStoryInterval ? 0 : (state.tournament?.prepBonuses?.restLvl || 0);
  const restBonus = restLvl * 4;
  const result = {
    userField: fieldGain + restBonus,
    userGk: gkGain + restBonus,
    restBonus
  };
  if (!st?.pitch) return result;
  const lightLockerBuff =
    typeof isBetaMode === "function" &&
    isBetaMode() &&
    Array.isArray(state.tournament?.nextMatchChatBuffs)
      ? state.tournament.nextMatchChatBuffs.find((b) => b.type === "LIGHT_LOCKER")
      : null;
  [...(st.pitch.userNodes || []), ...(st.pitch.oppNodes || [])].forEach((n) => {
    const base = n.role === "GK" ? gkGain : fieldGain;
    const pid = n.player?.id;
    const llBonus =
      n.side === "user" &&
      lightLockerBuff &&
      (!Array.isArray(lightLockerBuff.playerIds) || lightLockerBuff.playerIds.length === 0 || (pid && lightLockerBuff.playerIds.includes(pid)))
        ? 8
        : 0;
    const bonus = n.side === "user" ? restBonus + llBonus : 0;
    n.stamina = Math.min(100, Math.round((n.stamina + base + bonus) * 10) / 10);
    // Intervalo / prorrogação limpa a exaustão pós-Keshin (mantendo keshinUsed = true)
    if (n.keshinState === "EXHAUSTED") {
      n.keshinState = null;
    }
  });
  return result;
}

function handleMinuteEndBoundaries(st, ovrDiff) {
  if (st.isGoldenGoal5v5) {
    if (st.userScore > 0 || st.oppScore > 0 || st.challengeOutcome) {
      if (st._goldenHandled) return true;
      st._goldenHandled = true;
      clearTournamentTimers(false);
      st.running = false;
      st.finished = true;
      const won = st.challengeOutcome ? Boolean(st.challengeOutcome.won) : (st.userScore > st.oppScore);
      st.won = won;
      if (typeof st.onGoldenGoalDone === "function") {
        const heroName = st.userScore > 0
          ? st.goalsUser[0]?.name
          : st.oppScore > 0
          ? st.goalsOpp[0]?.name
          : (st.challengeOutcome?.heroName || "");
        if (state.simSpeed === 1) {
          st.onGoldenGoalDone(st, heroName, won);
        } else {
          state.tournament.prepMatchTimerId = setTimeout(() => {
            state.tournament.prepMatchTimerId = null;
            st.onGoldenGoalDone(st, heroName, won);
          }, 220);
        }
      }
      return true;
    }
    return false;
  }

  if (st.minute === 45 && !st.halftimeHandled) {
    st.halftimeHandled = true;
    st.running = false;
    clearTournamentTimers(false);
    if (typeof flushPendingStorySubs === "function" && Array.isArray(st.pendingSubs) && st.pendingSubs.length > 0) {
      flushPendingStorySubs(st, "Intervalo");
    }
    const isStoryHt = typeof isStoryBrasfootEnergyActive === "function" && isStoryBrasfootEnergyActive();
    const htCfg = typeof getIntervalRechargeConfig === "function"
      ? getIntervalRechargeConfig("HALFTIME")
      : (isStoryHt ? { field: 6, gk: 4 } : { field: 35, gk: 45 });
    const rec = applyIntervalStaminaRecharge(st, htCfg.field, htCfg.gk);
    const restNote = rec.restBonus > 0 ? ` (+${rec.restBonus}% Descanso)` : "";
    if (st.pitch) {
      st.pitch.minuteFloat = 45;
      st.pitch.stoppageTicks = 0;
      st.pitch.stoppageBoundaryMin = null;
      st.pitch.sidesSwapped = true;
      st.pitch.ticker = `45' Fim do 1º tempo! Placar: ${st.userScore} x ${st.oppScore} (+${rec.userField}% Fôlego${restNote}) — Times trocam de lado!`;
      const secondHalfSide = st.pitch.initialSide === "user" ? "opp" : "user";
      resetPitchForKickoff(st.pitch, secondHalfSide, true);
      syncLivePitchDOM(st);
      if (typeof renderPitchDOMFrame === "function" && typeof document !== "undefined") {
        renderPitchDOMFrame(st.pitch, st, performance.now());
      }
    }
    const teamDisp = typeof getActiveTeamName === "function" ? getActiveTeamName() : "Dream Team";
    prependNarrationLine(
      st,
      "nar-pass",
      `45' [Intervalo] Árbitro apitou o fim do 1º tempo (${st.userScore} x ${st.oppScore}) — ${teamDisp} recupera +${rec.userField}% de fôlego (+${rec.userGk}% GOL)${restNote}! Equipes trocam de lado!`,
      null,
      null,
      "FF"
    );
    showRefereeWhistleModal(st, "HALFTIME", () => {
      st.running = true;
      if (st.pitch) {
        st.pitch.minuteFloat = 45;
        st.minute = 45;
        st.pitch.stoppageTicks = 0;
        st.pitch.stoppageBoundaryMin = null;
      }
      if (!st.finished && st.running) {
        startMatchInterval();
      }
    });
    return true;
  }

  const isCwcAggTieAt90 = Boolean(st.isCwcTwoLegSecond && (st.cwcLeg1User + st.userScore) === (st.cwcLeg1Opp + st.oppScore));
  if (st.minute === 90 && ((st.userScore === st.oppScore && !st.isGroupStage && !st.allowDraw) || isCwcAggTieAt90) && st.maxMinute === 90) {
    st.maxMinute = 120;
    st.running = false;
    clearTournamentTimers(false);
    if (typeof flushPendingStorySubs === "function" && Array.isArray(st.pendingSubs) && st.pendingSubs.length > 0) {
      flushPendingStorySubs(st, "Fim do Tempo Normal");
    }
    const isStoryEt = typeof isStoryBrasfootEnergyActive === "function" && isStoryBrasfootEnergyActive();
    const etCfg = typeof getIntervalRechargeConfig === "function"
      ? getIntervalRechargeConfig("EXTRA_TIME")
      : (isStoryEt ? { field: 6, gk: 5 } : { field: 30, gk: 40 });
    const rec = applyIntervalStaminaRecharge(st, etCfg.field, etCfg.gk);
    const restNote = rec.restBonus > 0 ? ` (+${rec.restBonus}% Descanso)` : "";
    const teamDisp = typeof getActiveTeamName === "function" ? getActiveTeamName() : "Dream Team";
    if (st.pitch) {
      st.pitch.minuteFloat = 90;
      st.pitch.stoppageTicks = 0;
      st.pitch.stoppageBoundaryMin = null;
      st.pitch.sidesSwapped = false;
      resetPitchForKickoff(st.pitch, "user", true);
      st.pitch.ticker = `90' Prorrogação iniciada! ${teamDisp} recupera +${rec.userField}% de fôlego${restNote}!`;
      syncLivePitchDOM(st);
    }
    prependNarrationLine(
      st,
      "nar-save",
      `90' Empate no tempo normal! ${teamDisp} recupera +${rec.userField}% de fôlego (+${rec.userGk}% GOL)${restNote} para a Prorrogação (até os 120')!`,
      null,
      null,
      "FF"
    );
    showRefereeWhistleModal(st, "EXTRA_TIME", () => {
      st.running = true;
      if (st.pitch) {
        st.pitch.minuteFloat = 90;
        st.minute = 90;
        st.pitch.stoppageTicks = 0;
        st.pitch.stoppageBoundaryMin = null;
      }
      if (!st.finished && st.running) {
        startMatchInterval();
      }
    });
    return true;
  }

  if (st.minute === 105 && !st.etHalftimeHandled && st.maxMinute === 120) {
    st.etHalftimeHandled = true;
    clearTournamentTimers(false);
    st.running = false;
    if (typeof flushPendingStorySubs === "function" && Array.isArray(st.pendingSubs) && st.pendingSubs.length > 0) {
      flushPendingStorySubs(st, "Virada da Prorrogação");
    }
    const isStoryEtHt = typeof isStoryBrasfootEnergyActive === "function" && isStoryBrasfootEnergyActive();
    const etHtCfg = typeof getIntervalRechargeConfig === "function"
      ? getIntervalRechargeConfig("ET_HALFTIME")
      : (isStoryEtHt ? { field: 4, gk: 3 } : { field: 18, gk: 25 });
    const rec = applyIntervalStaminaRecharge(st, etHtCfg.field, etHtCfg.gk);
    const restNote = rec.restBonus > 0 ? ` (+${rec.restBonus}% Descanso)` : "";
    if (st.pitch) {
      st.pitch.minuteFloat = 105;
      st.pitch.stoppageTicks = 0;
      st.pitch.stoppageBoundaryMin = null;
      st.pitch.sidesSwapped = true;
      resetPitchForKickoff(st.pitch, "opp", true);
      st.pitch.ticker = `105' Virada da Prorrogação! Fôlego recarregado (+${rec.userField}%${restNote}) e troca de lado!`;
      syncLivePitchDOM(st);
    }
    const teamDisp = typeof getActiveTeamName === "function" ? getActiveTeamName() : "Dream Team";
    prependNarrationLine(
      st,
      "nar-pass",
      `105' [Virada da Prorrogação] ${teamDisp} recupera +${rec.userField}% de fôlego (+${rec.userGk}% GOL)${restNote} para o 2º tempo extra!`,
      null,
      null,
      "FF"
    );
    showRefereeWhistleModal(st, "ET_HALFTIME", () => {
      st.running = true;
      if (st.pitch) {
        st.pitch.minuteFloat = 105;
        st.minute = 105;
        st.pitch.stoppageTicks = 0;
        st.pitch.stoppageBoundaryMin = null;
      }
      if (!st.finished && st.running) {
        startMatchInterval();
      }
    });
    return true;
  }

  if (st.minute >= st.maxMinute) {
    clearTournamentTimers(false);
    st.running = false;

    const isCwcAggTieEnd = Boolean(st.isCwcTwoLegSecond && (st.cwcLeg1User + st.userScore) === (st.cwcLeg1Opp + st.oppScore));
    if (((!st.isGroupStage && !st.allowDraw && st.userScore === st.oppScore) || isCwcAggTieEnd) && !st.penalties) {
      st.finished = false;
      st.penalties = createPenaltyShootoutState(st);
      if (st.pitch) {
        st.pitch.stoppageTicks = 0;
        st.pitch.stoppageBoundaryMin = null;
        st.pitch.ticker = `120' Empate ${isCwcAggTieEnd ? "no agregado " : ""}em ${st.userScore} x ${st.oppScore}! Decisão por Pênaltis — defina os batedores!`;
      }
      prependNarrationLine(
        st,
        "nar-save",
        `120' FIM DA PRORROGAÇÃO! Empate ${isCwcAggTieEnd ? "no agregado " : ""}— Decisão por Pênaltis!`,
        null,
        null,
        null
      );
      showRefereeWhistleModal(st, "PENALTIES", () => {
        renderTournamentScreen();
      });
      return true;
    }

    st.finished = true;
    if (st.isCwcTwoLegSecond) {
      const aggU = (st.cwcLeg1User || 0) + (st.userScore || 0);
      const aggO = (st.cwcLeg1Opp || 0) + (st.oppScore || 0);
      st.isDraw = aggU === aggO;
      st.won = aggU > aggO;
    } else {
      st.isDraw = st.userScore === st.oppScore;
      st.won = st.userScore > st.oppScore;
    }
    if (typeof recordBetaPostMatchMemory === "function") {
      recordBetaPostMatchMemory(st);
    }
    if (st.pitch) {
      st.pitch.ballFlight = null;
      st.pitch.goalNetBall = null;
      st.pitch.goalBurstFx = null;
      st.pitch.passState = null;
      st.pitch.looseState = null;
      st.pitch.slideTweens = [];
      st.pitch.interceptTweens = [];
      [...(st.pitch.userNodes || []), ...(st.pitch.oppNodes || [])].forEach((n) => {
        if (n) n._slidingActive = false;
      });
      st.pitch.stoppageTicks = 0;
      st.pitch.stoppageBoundaryMin = null;
    }
    const teamDisp = typeof getActiveTeamName === "function" ? getActiveTeamName() : "Dream Team";
    prependNarrationLine(
      st,
      st.won ? "nar-goal-user" : st.isDraw ? "nar-save" : "nar-goal-opp",
      `${st.minute}' APITO FINAL! ${teamDisp} ${st.userScore} x ${st.oppScore} ${st.oppTeam.name}${st.isCwcTwoLegSecond ? ` (Agg ${st.cwcLeg1User + st.userScore}×${st.cwcLeg1Opp + st.oppScore})` : st.isDraw ? " (Empate)" : ""}!`,
      null,
      null,
      "FF"
    );
    if (st.isStoryFriendly) {
      if (typeof finalizeStoryFriendlyMatch === "function") finalizeStoryFriendlyMatch(st);
    } else if (st.isStoryCwc) {
      if (typeof finalizeStoryCwcMatch === "function") finalizeStoryCwcMatch(st);
    } else if (st.isStoryCup) {
      if (typeof finalizeStoryCupMatch === "function") finalizeStoryCupMatch(st);
    } else if (st.isStoryPlayoff) {
      if (typeof finalizeStoryPlayoffMatch === "function") finalizeStoryPlayoffMatch(st);
    } else if (st.isStoryLeague) {
      if (typeof finalizeStoryLeagueRound === "function") finalizeStoryLeagueRound(st);
    } else if (st.isGroupStage) {
      finalizeWorldGroupRound(st);
    } else if (typeof advanceTournamentBracketAfterStage === "function") {
      advanceTournamentBracketAfterStage(st);
    }
    if (!st.isGoldenGoal5v5 && !st.isStoryFriendly) {
      awardPostMatchExperience(st);
    }
    if (typeof restorePreMatchConfigSnapshot === "function") {
      restorePreMatchConfigSnapshot(state.tournament);
    }
    if (!st.isStoryLeague && !st.isStoryFriendly && !st.isStoryCwc && !st.isStoryCup && !st.isStoryPlayoff && isTournamentRunTerminal(state.tournament)) {
      maybeAutoSaveRunToRanking(state.tournament);
    }

    clearTournamentTimers(false);
    st.running = false;
    renderTournamentScreen();
    return true;
  }
  return false;
}

// ============================================================================
// CAMPO TÁTICO AO VIVO & SIMULAÇÃO POR POSSE / DUELOS INDIVIDUAIS
// ============================================================================
const ELEMENT_ADVANTAGE = {
  Fogo: "Floresta",
  Floresta: "Vento",
  Vento: "Montanha",
  Montanha: "Fogo"
};

function compressOvr(effOvr) {
  // Sem compressão artificial: craques 88..97 mantêm 100% do seu peso e ainda escalam mais Poder por Nível!
  return effOvr;
}

function getOpponentTeamCaptain(pitch) {
  if (!pitch || pitch.is5v5 || !Array.isArray(pitch.oppNodes) || pitch.oppNodes.length === 0) return null;
  const cache = pitch._oppCaptainCache;
  if (cache && pitch._oppCaptainCacheNodes === pitch.oppNodes && cache.node && !cache.node.sentOff) {
    return cache;
  }
  let bestNode = null;
  let bestScore = -1;
  for (let i = 0; i < pitch.oppNodes.length; i++) {
    const n = pitch.oppNodes[i];
    if (!n || n.sentOff) continue;
    const sc = (n.player?.ovr || n.effOvr || 70) + (n.player?.isCaptain ? 12 : 0) + (n.role === "GK" || n.role === "MF" ? 3 : 0);
    if (sc > bestScore) {
      bestScore = sc;
      bestNode = n;
    }
  }
  if (!bestNode) return null;
  const aura = typeof getCaptainAuraInfo === "function" ? getCaptainAuraInfo(bestNode.player, bestNode.role, "NONE") : null;
  const bundle = { node: bestNode, player: bestNode.player, role: bestNode.role, aura };
  pitch._oppCaptainCache = bundle;
  pitch._oppCaptainCacheNodes = pitch.oppNodes;
  return bundle;
}

function getSideCaptainBundle(pitch, side = "user") {
  if (pitch?.is5v5) return null;
  if (side === "opp") return getOpponentTeamCaptain(pitch);
  if (typeof getActiveTeamCaptain !== "function") return null;
  const capObj = getActiveTeamCaptain();
  if (!capObj?.player) return null;
  const tac = typeof getTactics === "function" ? getTactics() : null;
  const capTacRole = capObj.player.id && capObj.player.id === tac?.acePlayerId ? "CAMISA_10" : "NONE";
  const aura = typeof getCaptainAuraInfo === "function" ? getCaptainAuraInfo(capObj.player, capObj.role, capTacRole) : null;
  const capNode = pitch?.userNodes?.find((un) => !un.sentOff && un.player?.id === capObj.player.id) || null;
  return { node: capNode, player: capObj.player, role: capObj.role, aura };
}

function calcCaptainAuraDuelBonus(node, roleOrAction, livePitch, activeStage) {
  if (!node) return 0;
  const bundle = getSideCaptainBundle(livePitch, node.side === "opp" ? "opp" : "user");
  const aura = bundle?.aura;
  if (!aura) return 0;
  const curMin = activeStage?.minute || 0;
  const isTrailing = node.side === "opp"
    ? (activeStage?.oppScore || 0) < (activeStage?.userScore || 0)
    : (activeStage?.userScore || 0) < (activeStage?.oppScore || 0);
  const capNode = bundle.node;
  const capDist = capNode
    ? (typeof visualPitchDist === "function"
      ? visualPitchDist(capNode.x, capNode.y, node.x, node.y)
      : Math.hypot(capNode.x - node.x, capNode.y - node.y))
    : 999;
  const nearCap = Boolean(capNode && (capNode.uid === node.uid || capDist <= 24));
  const hasCapPass = Boolean((node.captainPassBuffTimer || 0) > 0 && node.captainPassAuraType === aura.type);

  if (aura.type === "EGO_STRIKER") {
    if (hasCapPass && roleOrAction === "SH") return 1.65;
    if (nearCap && (roleOrAction === "SH" || roleOrAction === "OF")) return 1.25;
    if (roleOrAction === "SH") return 0.45;
    return 0;
  }
  if (aura.type === "STRATEGIST") {
    if (hasCapPass && (roleOrAction === "SH" || roleOrAction === "OF")) return 1.35;
    if (nearCap && (roleOrAction === "OF" || roleOrAction === "SH")) return 0.85;
    return 0;
  }
  if (aura.type === "PACE_LEADER") {
    if (hasCapPass && (roleOrAction === "OF" || roleOrAction === "SH")) return 1.30;
    if (nearCap && (roleOrAction === "OF" || roleOrAction === "DF")) return 0.90;
    return 0;
  }
  if (aura.type === "WARRIOR") {
    if (nearCap && (roleOrAction === "DF" || roleOrAction === "GK")) {
      return (isTrailing || curMin >= 70) ? 1.50 : 1.05;
    }
    if (hasCapPass) return 0.95;
    return 0;
  }
  if (aura.type === "KEEPER_WALL") {
    if (nearCap && (roleOrAction === "GK" || roleOrAction === "DF")) return 1.25;
    if (hasCapPass && roleOrAction === "DF") return 0.95;
    return 0;
  }
  if (aura.type === "COLLECTIVE") {
    if (hasCapPass) return 1.20;
    if (nearCap) return 0.75;
  }
  return 0;
}

function getElementEdge(atkElem, defElem) {
  if (!atkElem || !defElem) return 0;
  // Sistema Elemental canônico de Inazuma Eleven:
  // Fogo > Floresta > Vento > Montanha > Fogo
  // Vantagem elemental: +5.2 pontos de duelo (impacto decisivo)
  // Desvantagem elemental: -5.2 pontos de duelo
  if (ELEMENT_ADVANTAGE[atkElem] === defElem) return 5.2;
  if (ELEMENT_ADVANTAGE[defElem] === atkElem) return -5.2;
  return 0;
}

function getMatchSideUrgency(pitch, side) {
  if (!pitch) return 0;
  const userScore = Number(pitch.userScore) || 0;
  const oppScore = Number(pitch.oppScore) || 0;
  const scoreDiff = side === "opp" ? (oppScore - userScore) : (userScore - oppScore);
  const min = Number(pitch.matchMinute) || 0;
  if (scoreDiff < 0) {
    let u = min >= 75 ? 1.0 : min >= 65 ? 0.78 : min >= 45 ? 0.56 : 0.35;
    if (scoreDiff === -1 && min >= 65) u = Math.min(1.0, u + 0.10);
    return u;
  }
  if (scoreDiff === 0 && min >= 76) {
    return 0.32;
  }
  return 0;
}

function calcNodeDuelScore(node, teamSupportBonus, opponentElem = null, actionKind = null) {
  if (!node) return 75;
  // Penalidade progressiva de cansaço (Draft: <70% / <45%; História: <60% / <30%)
  const stamTh = typeof getStaminaBandThresholds === "function" ? getStaminaBandThresholds() : { green: 70, red: 45 };
  const curStam = typeof node.stamina === "number" ? node.stamina : 100;
  const fatiguePenalty =
    curStam >= stamTh.green
      ? 0
      : curStam >= stamTh.red
      ? Number((((stamTh.green - curStam) / Math.max(1, stamTh.green - stamTh.red)) * 1.2).toFixed(2))
      : Math.min(6.2, 1.8 + (stamTh.red - curStam) * (stamTh.red <= 30 ? 0.16 : 0.11));
  // Keshin agora é ativada dinamicamente 1x por partida: grande surto de poder (~+10% chance) durante a aura!
  const keshinBonus = node.keshinState === "ACTIVE" ? 3.4 : 0;
  const evoBonus = node.player?.moveEvoCount ? Math.min(1.4, node.player.moveEvoCount * 0.7) : 0;

  // Poder individual e Status Base crescentes com o Nível (FOR, TEC, DEF, VEL, FIS)
  const pLvl = node.level || getPlayerLevel(node.player);
  const indivPwr =
    node.indivPower ||
    calcIndividualPlayerPower(node.player, node.role, pLvl);
  const attrs =
    node.attrs ||
    calcPlayerAttributes(node.player, node.role, pLvl);

  // Bônus específico dos Status Base do jogador conforme a ação em campo
  const roleOrAction = actionKind || node.role || "MF";
  let powerScore;
  if (typeof isStoryMode === "function" && isStoryMode()) {
    let actAttr = 80;
    if (roleOrAction === "SH" || roleOrAction === "FW") {
      actAttr = (attrs.for || 75) * 0.62 + (attrs.tec || 75) * 0.28 + (attrs.vel || 75) * 0.10;
    } else if (roleOrAction === "OF" || roleOrAction === "MF") {
      actAttr = (attrs.tec || 75) * 0.55 + (attrs.vel || 75) * 0.35 + (attrs.fis || 75) * 0.10;
    } else if (roleOrAction === "DF") {
      actAttr = (attrs.def || 75) * 0.62 + (attrs.fis || 75) * 0.28 + (attrs.vel || 75) * 0.10;
    } else if (roleOrAction === "GK") {
      actAttr = (attrs.def || 75) * 0.68 + (attrs.fis || 75) * 0.22 + (attrs.tec || 75) * 0.10;
    } else {
      actAttr = ((attrs.for || 75) + (attrs.tec || 75) + (attrs.def || 75) + (attrs.vel || 75) + (attrs.fis || 75)) / 5;
    }
    // Escala limpa 40–99 estilo FIFA/Brasfoot: diferença de OVR/Status é sentida de verdade em campo!
    powerScore = 54 + (actAttr - 80) * 0.78;
  } else {
    let statSpecBonus = 0;
    if (roleOrAction === "SH" || roleOrAction === "FW") {
      statSpecBonus = (attrs.for - 82) * 0.036 + (attrs.tec - 82) * 0.016;
    } else if (roleOrAction === "OF" || roleOrAction === "MF") {
      statSpecBonus = (attrs.tec - 82) * 0.036 + (attrs.vel - 82) * 0.020;
    } else if (roleOrAction === "DF") {
      statSpecBonus = (attrs.def - 82) * 0.036 + (attrs.fis - 82) * 0.016;
    } else if (roleOrAction === "GK") {
      statSpecBonus = (attrs.def - 82) * 0.042 + (attrs.fis - 82) * 0.018;
    }

    const logPwrScore = Math.log(Math.max(40, indivPwr) / 100) * 16.5;
    powerScore = 54 + logPwrScore + (node.effOvr - 80) * 0.15 + statSpecBonus;
  }

  const activeStage = state.tournament?.stages?.[state.tournament.stageIndex];
  const livePitch = activeStage?.pitch || null;
  const curMin = activeStage?.minute || 0;
  const active5v5 = state.tournament?.prep?.clash5v5?.miniSt;
  const isIn5v5 = Boolean(active5v5 && active5v5.running && !active5v5.finished);

  let tacticalAndEnergyAdj = 0;
  if (node.side === "user") {
    if (!isIn5v5) {
      const band = getTeamEnergyBand();
      tacticalAndEnergyAdj += band.duelPenalty || 0;

      const tac = getTactics();
      // Postura Tática
      if (tac.posture === "defensive") {
        if (roleOrAction === "DF" || roleOrAction === "GK") tacticalAndEnergyAdj += 2.0;
        else if (roleOrAction === "SH") tacticalAndEnergyAdj -= 1.0;
      } else if (tac.posture === "offensive") {
        if (roleOrAction === "SH" || roleOrAction === "OF" || roleOrAction === "FW") tacticalAndEnergyAdj += 1.8;
        else if (roleOrAction === "DF") tacticalAndEnergyAdj -= 1.5;
      }

      // Canal de Ataque (escalado pelos atributos do jogador apenas em ações ofensivas, sem buffar GK/zaga!)
      if (roleOrAction === "SH" || roleOrAction === "OF") {
        if (tac.lane === "wings" && (node.y < 34 || node.y > 66)) {
          tacticalAndEnergyAdj += 1.1 + Math.max(-0.4, Math.min(1.1, (attrs.vel - 80) * 0.045));
        } else if (tac.lane === "center" && node.y >= 34 && node.y <= 66) {
          tacticalAndEnergyAdj += 1.1 + Math.max(-0.4, Math.min(1.1, (attrs.tec - 80) * 0.045));
        }
      }

      // Intensidade
      if (tac.intensity === "high") tacticalAndEnergyAdj += 1.1;
      else if (tac.intensity === "low") tacticalAndEnergyAdj -= 2.1;

      // Referência Ofensiva ("Camisa 10")
      if (tac.acePlayerId && node.player?.id === tac.acePlayerId && (roleOrAction === "SH" || roleOrAction === "OF")) {
        tacticalAndEnergyAdj += 0.6;
      }

      // Aura do Capitão do Time (proximidade <= 24u + buff após passe do Capitão)
      tacticalAndEnergyAdj += calcCaptainAuraDuelBonus(node, roleOrAction, livePitch, activeStage);

      // Tática Especial Ativa (Hissatsu Tactic!)
      if (livePitch && (livePitch.hissatsuTacticTimer || 0) > 0) {
        const htId = livePitch.activeHissatsuTacticId;
        if (htId === "catenaccio" && (roleOrAction === "DF" || roleOrAction === "GK")) {
          tacticalAndEnergyAdj += 1.8;
        } else if (htId === "lightning_press" && roleOrAction === "DF") {
          tacticalAndEnergyAdj += 1.4;
        } else if (htId === "raimon_harmony") {
          tacticalAndEnergyAdj += 1.3;
        }
      }
      if (livePitch && (livePitch.catenaccioCounterTimer || 0) > 0 && roleOrAction === "SH") {
        tacticalAndEnergyAdj += 1.8;
      }
      if (typeof isBetaMode === "function" && isBetaMode() && node && (node.synergyPassBuffTimer || 0) > 0) {
        tacticalAndEnergyAdj += Number(node.synergyPassBuffBonus || 0.85);
      }
      if (typeof isBetaMode === "function" && isBetaMode() && !isIn5v5 && Array.isArray(state.tournament?.nextMatchChatBuffs)) {
        const pid = node?.player?.id;
        const curMin = activeStage?.minute || 0;
        const isTrailingNow = (activeStage?.userScore || 0) < (activeStage?.oppScore || 0);
        const matchesBuff = (cb) =>
          !Array.isArray(cb.playerIds) || cb.playerIds.length === 0 || (pid && cb.playerIds.includes(pid));
        for (const cb of state.tournament.nextMatchChatBuffs) {
          if (cb.type === "BLOOD_FOCUS" && matchesBuff(cb)) {
            tacticalAndEnergyAdj += 1.05;
          } else if (cb.type === "MORALE_BOOST" && (node?.stamina || 0) >= 55) {
            tacticalAndEnergyAdj += 0.75;
          } else if (cb.type === "RIVAL_READ" && (roleOrAction === "DF" || roleOrAction === "GK")) {
            tacticalAndEnergyAdj += 0.55;
          } else if (cb.type === "FIRST_HALF_BLITZ" && curMin <= 35 && (roleOrAction === "SH" || roleOrAction === "OF")) {
            tacticalAndEnergyAdj += 1.15;
          } else if (cb.type === "SECOND_HALF_SURGE" && (curMin >= 46 || isTrailingNow)) {
            tacticalAndEnergyAdj += 1.25;
          } else if (cb.type === "KEEPER_WALL_AURA" && (roleOrAction === "GK" || roleOrAction === "DF")) {
            tacticalAndEnergyAdj += 1.15;
          } else if (cb.type === "RIVALRY_SPARK" && matchesBuff(cb)) {
            tacticalAndEnergyAdj += 1.35;
          } else if (cb.type === "ELEMENTAL_EDGE" && (roleOrAction === "SH" || roleOrAction === "OF")) {
            tacticalAndEnergyAdj += 1.00;
          } else if (cb.type === "LOCKER_TENSION" && matchesBuff(cb)) {
            tacticalAndEnergyAdj -= 0.65;
          }
        }
      }
      if (!isIn5v5 && typeof isBetaMode === "function" && isBetaMode() && typeof getBetaPairArc === "function" && node?.player && Array.isArray(livePitch?.userNodes)) {
        let gotBestFriend = false;
        let gotColdRival = false;
        for (const mate of livePitch.userNodes) {
          if (!mate?.player || mate.player.id === node.player.id) continue;
          const arc = getBetaPairArc(node.player, mate.player);
          if (!arc?.state) continue;
          if (!gotBestFriend && arc.state === "MELHORES_AMIGOS") {
            tacticalAndEnergyAdj += 0.35;
            gotBestFriend = true;
          } else if (!gotColdRival && arc.state === "RIVALIDADE_FRIA") {
            tacticalAndEnergyAdj += 0.45;
            gotColdRival = true;
          }
          if (gotBestFriend && gotColdRival) break;
        }
      }
      const isStoryNow = typeof isStoryMode === "function" && isStoryMode();
      if (isStoryNow && !isIn5v5 && typeof getStoryRivalryInfo === "function" && activeStage?.oppTeam?.id) {
        const riv = getStoryRivalryInfo(activeStage.oppTeam.id);
        if (riv && riv.heat >= 45 && (activeStage?.minute || 0) >= 60 && (activeStage?.userScore || 0) <= (activeStage?.oppScore || 0)) {
          tacticalAndEnergyAdj += 0.50;
        }
      }
      const gkReflexLvl = !isStoryNow ? (state.tournament?.prepBonuses?.gkReflexLvl || 0) : 0;
      if (gkReflexLvl > 0 && roleOrAction === "GK") {
        tacticalAndEnergyAdj += [0, 0.8, 1.6, 2.4][gkReflexLvl] || 0;
      }
      const pressStealLvl = !isStoryNow ? (state.tournament?.prepBonuses?.pressStealLvl || 0) : 0;
      if (pressStealLvl > 0 && roleOrAction === "DF") {
        tacticalAndEnergyAdj += [0, 0.7, 1.4, 2.1][pressStealLvl] || 0;
      }
    }
  } else if (node.side === "opp") {
    const isStoryOppStage = typeof isStoryMode === "function" && isStoryMode();
    const sIdx = !isIn5v5 && !activeStage?.isStoryFriendly && !isStoryOppStage ? (state.tournament?.stageIndex || 0) : 0;
    tacticalAndEnergyAdj += Math.min(1.5, Math.max(0, sIdx - 1) * 0.18);

    if (!isIn5v5) {
      tacticalAndEnergyAdj += calcCaptainAuraDuelBonus(node, roleOrAction, livePitch, activeStage);
    }

    const oppPost = getOpponentDynamicPosture();
    if (oppPost === "offensive") {
      if (roleOrAction === "SH" || roleOrAction === "OF" || roleOrAction === "FW") tacticalAndEnergyAdj += 1.4;
      else if (roleOrAction === "DF") tacticalAndEnergyAdj -= 1.0;
    } else if (oppPost === "defensive") {
      if (roleOrAction === "DF" || roleOrAction === "GK") tacticalAndEnergyAdj += 1.6;
      else if (roleOrAction === "SH") tacticalAndEnergyAdj -= 0.8;
    }

    // Marcação Especial escolhida no Scout do Adversário (apenas jogadores de linha)
    if (!isIn5v5 && node.role !== "GK" && getTactics().markedOppId && node.player?.id === getTactics().markedOppId && (roleOrAction === "SH" || roleOrAction === "OF")) {
      tacticalAndEnergyAdj -= 1.4;
    }
  }

  if (typeof hasPlayerEquippedItem === "function" && node.player) {
    if (roleOrAction === "SH") {
      if (hasPlayerEquippedItem(node.player, "shoes_legend")) tacticalAndEnergyAdj += 0.5;
      if (hasPlayerEquippedItem(node.player, "shoes_fire_striker")) tacticalAndEnergyAdj += 0.6;
      if (hasPlayerEquippedItem(node.player, "cape_zeus")) tacticalAndEnergyAdj += 0.5;
    }
    if (roleOrAction === "OF") {
      if (hasPlayerEquippedItem(node.player, "shoes_thunder")) tacticalAndEnergyAdj += 0.5;
      if (hasPlayerEquippedItem(node.player, "shoes_wind_phantom")) tacticalAndEnergyAdj += 0.4;
      if (hasPlayerEquippedItem(node.player, "cape_imperial")) tacticalAndEnergyAdj += 0.4;
      if (hasPlayerEquippedItem(node.player, "cape_zeus")) tacticalAndEnergyAdj += 0.4;
      if (hasPlayerEquippedItem(node.player, "wristband_gale")) tacticalAndEnergyAdj += 0.5;
    }
    if (roleOrAction === "GK") {
      if (hasPlayerEquippedItem(node.player, "glove_legend")) tacticalAndEnergyAdj += 0.6;
      if (hasPlayerEquippedItem(node.player, "glove_god_hand")) tacticalAndEnergyAdj += 0.7;
      if (hasPlayerEquippedItem(node.player, "glove_flame_guard")) tacticalAndEnergyAdj += 0.5;
      if (hasPlayerEquippedItem(node.player, "cape_shadow_guardian")) tacticalAndEnergyAdj += 0.5;
    }
    if (roleOrAction === "DF") {
      if (hasPlayerEquippedItem(node.player, "spike_block")) tacticalAndEnergyAdj += 0.5;
      if (hasPlayerEquippedItem(node.player, "cape_shadow_guardian")) tacticalAndEnergyAdj += 0.5;
    }
    if (hasPlayerEquippedItem(node.player, "keshin_charm")) {
      if (node.keshinState === "ACTIVE") tacticalAndEnergyAdj += 0.8;
      else if (!node.player.keshin) tacticalAndEnergyAdj += 0.5;
    }
  }

  return (
    powerScore +
    teamSupportBonus +
    keshinBonus +
    evoBonus -
    fatiguePenalty +
    tacticalAndEnergyAdj +
    getElementEdge(node.player?.element, opponentElem)
  );
}

function logisticWinProb(atkScore, defScore, baseShift = 0, minP = 0.06, maxP = 0.90) {
  // Curva logística calibrada (0.12) e faixa -24..+24:
  // Mantém vantagem clara de Poder/Combos sem travar duelos nos extremos!
  const diff = Math.max(-24, Math.min(24, atkScore - defScore)) + baseShift;
  const p = 1 / (1 + Math.exp(-diff * 0.12));
  return Math.max(minP, Math.min(maxP, p));
}

function spendStamina(node, cost) {
  if (!node) return;
  const active5v5 = state.tournament?.prep?.clash5v5?.miniSt;
  const isIn5v5 = Boolean(active5v5 && active5v5.running && !active5v5.finished);
  const activeStage = isIn5v5 ? null : state.tournament?.stages?.[state.tournament.stageIndex];
  const curMinute = activeStage?.minute || 0;
  const isStorySpend = typeof isStoryBrasfootEnergyActive === "function" && isStoryBrasfootEnergyActive();
  const hasFinalResistance = !isIn5v5 && !isStorySpend && node.side === "user" && state.tournament?.prepBonuses?.lateMatchNoStaminaLoss;
  const lateMul = hasFinalResistance && curMinute >= 75 ? 0.5 : 1;
  const fisStat = node.attrs?.fis || 80;
  const fisMul = Math.max(0.76, Math.min(1.12, 1 - (fisStat - 82) * 0.004));
  const tac = getTactics();
  const userInt = !isIn5v5 && node.side === "user" ? tac.intensity : "medium";
  const tacIntMul = userInt === "high" ? 1.28 : userInt === "low" ? 0.86 : 1.0;

  let extraMul = 1.0;
  if (!isIn5v5 && node.side === "user") {
    if (tac.style === "possession") extraMul *= 0.90;
    if (typeof isBetaMode === "function" && isBetaMode() && Array.isArray(state.tournament?.nextMatchChatBuffs)) {
      const pid = node?.player?.id;
      const matchesCb = (b) => !Array.isArray(b.playerIds) || b.playerIds.length === 0 || (pid && b.playerIds.includes(pid));
      if (state.tournament.nextMatchChatBuffs.some((b) => b.type === "LIGHT_LOCKER" && matchesCb(b))) {
        extraMul *= 0.88;
      }
      if (state.tournament.nextMatchChatBuffs.some((b) => b.type === "MORALE_BOOST" && matchesCb(b))) {
        extraMul *= 0.94;
      }
      if (state.tournament.nextMatchChatBuffs.some((b) => b.type === "RIVALRY_SPARK" && matchesCb(b))) {
        extraMul *= 1.14;
      }
    }
    if (typeof isStoryMode === "function" && isStoryMode() && typeof getStoryRivalryInfo === "function" && activeStage?.oppTeam?.id) {
      const riv = getStoryRivalryInfo(activeStage.oppTeam.id);
      if (riv && riv.heat >= 70) {
        extraMul *= 1.06;
      }
    }
    const lp = activeStage?.pitch;
    if (lp && (lp.hissatsuTacticTimer || 0) > 0 && lp.activeHissatsuTacticId === "lightning_press") {
      extraMul *= 1.20;
    }
  }
  if (!isIn5v5) {
    const lpSide = activeStage?.pitch;
    const capBundle = getSideCaptainBundle(lpSide, node.side === "opp" ? "opp" : "user");
    const aura = capBundle?.aura || null;
    if (aura) {
      const isTrailing = node.side === "opp"
        ? (activeStage?.oppScore || 0) < (activeStage?.userScore || 0)
        : (activeStage?.userScore || 0) < (activeStage?.oppScore || 0);
      const capNode = capBundle.node || null;
      const capDist = capNode
        ? (typeof visualPitchDist === "function"
          ? visualPitchDist(capNode.x, capNode.y, node.x, node.y)
          : Math.hypot(capNode.x - node.x, capNode.y - node.y))
        : 999;
      const nearCap = Boolean(capNode && (capNode.uid === node.uid || capDist <= 24));
      const hasCapPass = Boolean((node.captainPassBuffTimer || 0) > 0 && node.captainPassAuraType === aura.type);
      if (aura.type === "WARRIOR" && (hasCapPass || (nearCap && (isTrailing || curMinute >= 70)))) {
        extraMul *= hasCapPass ? 0.85 : 0.88;
      } else if (aura.type === "KEEPER_WALL" && (nearCap || hasCapPass)) {
        extraMul *= 0.88;
      }
    }
  }

  const snackMul = !isIn5v5 && node.side === "user" ? (state.tournament?.nextMatchEnergyMul || 1) : 1;
  const prepStamMul = !isStorySpend && node.side === "user" ? (state.tournament?.prepBonuses?.staminaMul || 1) : 1;
  let itemStamMul = 1;
  if (typeof hasPlayerEquippedItem === "function" && node?.player) {
    if (node.role === "GK") {
      if (hasPlayerEquippedItem(node.player, "raimon_keeper_gloves")) itemStamMul *= 0.85;
      if (hasPlayerEquippedItem(node.player, "glove_iron_wall")) itemStamMul *= 0.82;
      if (hasPlayerEquippedItem(node.player, "glove_flame_guard")) itemStamMul *= 0.92;
    }
    if (hasPlayerEquippedItem(node.player, "shoes_wind_phantom")) itemStamMul *= 0.92;
    if (hasPlayerEquippedItem(node.player, "cape_shadow_guardian")) itemStamMul *= 0.92;
    if (hasPlayerEquippedItem(node.player, "headband_fire_spirit")) itemStamMul *= 0.90;
    if (hasPlayerEquippedItem(node.player, "pendant_stamina_core")) itemStamMul *= 0.88;
    itemStamMul = Math.max(0.70, itemStamMul);
  }
  const mul = prepStamMul * snackMul * fisMul * tacIntMul * lateMul * extraMul * itemStamMul;
  node.stamina = Math.max(5, node.stamina - cost * mul);
}

function buildOpponentLineup(oppTeam, stageIdx) {
  const { formSlots, assignments, oppLevel } = getEvolvedOpponentRoster(oppTeam, stageIdx);
  return formSlots.map((slot, idx) => {
    const player = assignments[slot.id];
    const pLvl = player?._storyLiving ? Math.max(1, Number(player.level) || 1) : oppLevel;
    const effOvr = getEffectiveOvr(player, slot.role, true);
    const indivPower = calcIndividualPlayerPower(player, slot.role, pLvl);
    const attrs = calcPlayerAttributes(player, slot.role, pLvl);
    const baseX = Math.max(7, Math.min(93, 100 - ((96 - slot.y) * 0.78 + 4)));
    const baseY = Math.max(12, Math.min(88, 100 - slot.x + (slot.role === "DF" ? 3 : -3)));
    const tacticalRole = getTacticalRole(slot.label);
    const spd = attrs.vel;
    return {
      uid: `o_${slot.id}`,
      side: "opp",
      slotId: slot.id,
      role: slot.role,
      tacticalRole,
      label: slot.label,
      player,
      effOvr,
      level: pLvl,
      indivPower,
      attrs,
      spd,
      stamina: 100,
      baseX,
      baseY,
      x: baseX,
      y: baseY,
      vx: 0,
      vy: 0,
      maxSpeed: calcNodeBaseSpeed(tacticalRole, effOvr, player),
      targetX: baseX,
      targetY: baseY,
      targetSprint: 0.9,
      duelCooldown: 0,
      staggerTimer: 0,
      receiveDashUntil: 0,
      carryTime: 0,
      decisionTimer: 0.25 + (idx % 3) * 0.08,
      wanderPhase: idx * 1.37
    };
  });
}

function initMatchPitchState(st, stageIdx) {
  const slots = getSlots();
  const userNodes = slots.map((slot, idx) => {
    const player = state.squad[slot.id];
    const effOvr = getEffectiveOvr(player, slot.role);
    const pLvl = getPlayerLevel(player);
    const indivPower = calcIndividualPlayerPower(player, slot.role, pLvl);
    const attrs = calcPlayerAttributes(player, slot.role, pLvl);
    const baseX = Math.max(7, Math.min(76, (96 - slot.y) * 0.78 + 4));
    const baseY = Math.max(12, Math.min(88, slot.x));
    const tacticalRole = getTacticalRole(slot.label);
    const spd = attrs.vel;
    const isStoryStart = typeof isStoryMode === "function" && isStoryMode();
    const startStam = isStoryStart && typeof getPlayerCondition === "function"
      ? getPlayerCondition(player)
      : (getTeamEnergyBand().startStamina || 100);
    return {
      uid: `u_${slot.id}`,
      side: "user",
      slotId: slot.id,
      role: slot.role,
      tacticalRole,
      label: slot.label,
      player,
      effOvr,
      level: pLvl,
      indivPower,
      attrs,
      spd,
      stamina: startStam,
      baseX,
      baseY,
      x: baseX,
      y: baseY,
      vx: 0,
      vy: 0,
      maxSpeed: calcNodeBaseSpeed(tacticalRole, effOvr, player),
      targetX: baseX,
      targetY: baseY,
      targetSprint: 0.9,
      duelCooldown: 0,
      staggerTimer: 0,
      receiveDashUntil: 0,
      carryTime: 0,
      decisionTimer: 0.25 + (idx % 3) * 0.08,
      wanderPhase: idx * 1.19
    };
  });

  const oppNodes = buildOpponentLineup(st.oppTeam, stageIdx);
  const oppStarterIds = new Set(oppNodes.map((n) => String(n.player?.id || n.player?.name || "")));
  const oppBaseLvl = oppNodes[0]?.level || 1;
  const oppBench = (Array.isArray(st.oppTeam?.players) ? st.oppTeam.players : [])
    .filter((p) => p && !oppStarterIds.has(String(p.id || p.name || "")))
    .slice(0, 5)
    .map((p) => ({ ...p, level: p._storyLiving ? Math.max(1, Number(p.level) || 1) : oppBaseLvl }));
  const startSide = Math.random() < 0.55 ? "user" : "opp";
  const startPool = (startSide === "user" ? userNodes : oppNodes).filter((n) => n.role === "MF");
  const startNode = startPool[0] || (startSide === "user" ? userNodes[5] : oppNodes[5]);
  if (startNode) {
    startNode.x = 50;
    startNode.y = 50;
    startNode.targetX = 50;
    startNode.targetY = 50;
  }

  const userStats = typeof calcSquadStats === "function" ? calcSquadStats() : null;
  const pitch = {
    is5v5: false,
    userNodes,
    oppNodes,
    oppBench,
    oppSubsUsed: 0,
    oppMaxSubs: 3,
    oppLastSubMin: 0,
    oppTeamName: st.oppTeam.name,
    oppTeamEmblem: st.oppTeam.emblem || "",
    userTeamChem: userStats?.chem ?? 50,
    sidesSwapped: false,
    initialSide: startSide,
    ballSide: startSide,
    ballMode: "CARRIED",
    carrierUid: startNode ? startNode.uid : "u_MF1",
    challengerUid: null,
    chaserUid: null,
    ballX: 50,
    ballY: 50,
    ballZ: 0,
    ballVx: 0,
    ballVy: 0,
    ballVz: 0,
    ballSpinDeg: 0,
    ballSpinVel: 0,
    synergyLinkFx: null,
    camX: 50,
    camY: 50,
    camSnap: true,
    camLastNow: 0,
    ballFlight: null,
    passState: null,
    looseState: null,
    holdBallPos: null,
    lastAssistCandidate: null,
    lastPasserUid: null,
    lastAction: null,
    sameActionStreak: 0,
    teamConsecutivePasses: 0,
    justKickedOff: true,
    kickoffState: null,
    passTrail: null,
    interceptTweens: [],
    slideTweens: [],
    floatBadge: null,
    nodeBadges: {},
    goalFlashSide: null,
    goalFlashUntil: 0,
    simTime: 0,
    minuteFloat: 0,
    matchSupport: { userTeamSupport: 0, oppTeamSupport: 0, ovrDiff: 0 },
    ticker: `0' Bola rolando — ${startNode?.player?.name || "Meio-campo"} inicia a jogada!`,
    lastClashMinute: -10,
    foulCooldown: 0,
    stats: {
      userTicks: 1,
      oppTicks: 1,
      userPassesOk: 0,
      userPassesTry: 0,
      userGkReleases: 0,
      userDribblesOk: 0,
      userDribblesTry: 0,
      userSteals: 0,
      userBlocks: 0,
      userSaves: 0,
      oppSaves: 0,
      userShots: 0,
      oppShots: 0,
      fouls: 0,
      yellowCards: 0,
      redCards: 0,
      penaltiesAwarded: 0,
      userCorners: 0,
      oppCorners: 0,
      playerStats: (() => {
        const map = {};
        userNodes.forEach((n) => {
          map[n.uid] = {
            uid: n.uid,
            slotId: n.slotId,
            role: n.role,
            id: n.player.id,
            name: n.player.name,
            fullName: n.player.fullName || n.player.name,
            sprite: getPlayerFormSprite(n.player, n.role),
            element: n.player.element,
            teamEmblem: n.player.teamEmblem,
            teamName: n.player.teamName,
            ovr: n.effOvr,
            goals: 0,
            assists: 0,
            passesOk: 0,
            passesTry: 0,
            gkReleases: 0,
            dribblesOk: 0,
            dribblesTry: 0,
            steals: 0,
            blocks: 0,
            shots: 0,
            saves: 0,
            fouls: 0,
            yellowCards: 0,
            redCards: 0
          };
        });
        return map;
      })()
    }
  };
  resetPitchForKickoff(pitch, startSide, true, false);
  const koTakerNode = findPitchNode(pitch, pitch.carrierUid) || startNode;
  pitch.ticker = `0' Saída de bola no centro — ${koTakerNode?.player?.name || "Meio-campo"} inicia a partida!`;
  recomputePitchTargets(pitch);
  return pitch;
}

function recordUserPlayerStat(pitch, node, field, amount = 1) {
  if (!pitch?.stats?.playerStats || !node || node.side !== "user") return;
  const key = node.statKey || node.uid;
  const entry = pitch.stats.playerStats[key];
  if (!entry) return;
  entry[field] = (entry[field] || 0) + amount;
}

function findPitchNode(pitch, uid) {
  if (!pitch || !uid) return null;
  return (
    pitch.userNodes.find((n) => n.uid === uid) ||
    pitch.oppNodes.find((n) => n.uid === uid) ||
    null
  );
}

function getNodeFootPos(pitch, node, opts = {}) {
  if (!pitch || !node) return { x: 50, y: 50 };
  const cVx = node.vx || 0;
  const cVy = node.vy || 0;
  const cSpd = Math.hypot(cVx, cVy);
  const faceDir = typeof node._facingLeft === "boolean"
    ? (pitch.sidesSwapped ? (node._facingLeft ? 1 : -1) : (node._facingLeft ? -1 : 1))
    : (node.side === "user" ? 1 : -1);
  const moving = !opts.neutral && cSpd > 0.65;
  const dirX = moving ? cVx / cSpd : faceDir;
  const dirY = moving ? cVy / cSpd : 0;

  let reach = 0.68;
  let latWeave = 0;
  if (moving && node.role !== "GK") {
    const strideFreq = 3.2 + Math.min(2.4, cSpd * 0.16);
    const phase = ((pitch.simTime || 0) * strideFreq) % 1;
    const tapArc = Math.sin(Math.pow(phase, 0.58) * Math.PI);
    const tapForward = Math.min(0.60, 0.24 + cSpd * 0.026);
    reach = 0.56 + tapArc * tapForward;
    latWeave = Math.sin((pitch.simTime || 0) * 5.6) * 0.11;
  }
  return {
    x: Math.max(5, Math.min(95, node.x + dirX * reach)),
    y: Math.max(8, Math.min(92, node.y + 0.16 + dirY * (reach * 0.55) + latWeave))
  };
}

function isBallAtCarrierFoot(pitch, carrier, maxDist = 1.85) {
  if (!pitch || !carrier) return false;
  if (pitch.ballFlight) return false;
  const maxZ = (carrier.crossVolleyTimer || 0) > 0 ? 0.65 : 0.34;
  if ((pitch.ballZ || 0) > maxZ) return false;
  const foot = getNodeFootPos(pitch, carrier, { neutral: true });
  return (
    visualPitchDist(foot.x, foot.y, pitch.ballX, pitch.ballY) <= maxDist &&
    visualPitchDist(carrier.x, carrier.y, pitch.ballX, pitch.ballY) <= (maxDist + 0.9)
  );
}

function startBallControlRoll(pitch, targetNode, durationMs = 200) {
  if (!pitch || !targetNode) return;
  const foot = getNodeFootPos(pitch, targetNode, { neutral: true });
  const fromX = Number.isFinite(pitch.ballX) ? pitch.ballX : foot.x;
  const fromY = Number.isFinite(pitch.ballY) ? pitch.ballY : foot.y;
  const dist = Math.hypot(foot.x - fromX, foot.y - fromY);
  if ((typeof state !== "undefined" && state.simSpeed !== 1) || dist <= 0.55) {
    pitch.ballFlight = null;
    pitch.ballX = foot.x;
    pitch.ballY = foot.y;
    pitch.ballZ = 0;
    pitch.ballVz = 0;
    return;
  }
  const dur = Math.round(Math.max(115, Math.min(340, durationMs * Math.max(0.7, Math.min(1.45, dist / 2.2)))));
  startBallFlight(pitch, fromX, fromY, foot.x, foot.y, dur, 0, "CONTROL", null, { followUid: targetNode.uid });
}

function pinNodeToCoord(pitch, node, wx, wy, snapImmediate = false) {
  if (!pitch || !node) return;
  const clampedX = Math.max(8, Math.min(92, wx));
  const clampedY = Math.max(9, Math.min(91, wy));
  node.targetX = Number(clampedX.toFixed(1));
  node.targetY = Number(clampedY.toFixed(1));
  if (snapImmediate) {
    node.x = node.targetX;
    node.y = node.targetY;
    node.vx = 0;
    node.vy = 0;
  }
}

function evalQuadraticBezier(p0x, p0y, cpx, cpy, p2x, p2y, u) {
  const inv = 1 - u;
  return {
    x: inv * inv * p0x + 2 * inv * u * cpx + u * u * p2x,
    y: inv * inv * p0y + 2 * inv * u * cpy + u * u * p2y
  };
}

function evalQuadraticBezierDeriv(p0x, p0y, cpx, cpy, p2x, p2y, u) {
  const inv = 1 - u;
  return {
    dx: 2 * inv * (cpx - p0x) + 2 * u * (p2x - cpx),
    dy: 2 * inv * (cpy - p0y) + 2 * u * (p2y - cpy)
  };
}

function easePassProgress(p) {
  const clamped = Math.max(0, Math.min(1, p));
  // Sai rápido do pé e desacelera suavemente no gramado até o alvo
  return 1.24 * clamped - 0.24 * clamped * clamped;
}

function getNodePersonality(node) {
  if (!node) {
    return {
      archetype: "COLETIVISTA",
      voice: null,
      ego: 0.45,
      vision: 0.55,
      combativeness: 0.5,
      roaming: 0.5,
      shotInstinct: 0.5,
      passPrecision: 0.55,
      composure: 0.55,
      passRiskAppetite: 0.48,
      anticipation: 0.52,
      offBallIQ: 0.55,
      seed: 0.5,
      hasShMove: false,
      hasOfMove: false,
      hasDfMove: false,
      hasGkMove: false,
      hasLongShot: false,
      hasCoopSh: false,
      quickOutletBias: 0.72
    };
  }
  if (node.aiProfile) return node.aiProfile;

  const p = node.player || {};
  const attrs = node.attrs || { for: 75, tec: 75, def: 75, vel: 75, fis: 75 };
  const role = node.role || p.pos || "MF";
  const tr = node.tacticalRole || role;
  const moves = p.moves || {};
  const shList = Array.isArray(moves.SH) ? moves.SH.filter(Boolean) : [];
  const ofList = Array.isArray(moves.OF) ? moves.OF.filter(Boolean) : [];
  const dfList = Array.isArray(moves.DF) ? moves.DF.filter(Boolean) : [];
  const gkList = Array.isArray(moves.GK) ? moves.GK.filter(Boolean) : [];
  const shCnt = shList.length;
  const ofCnt = ofList.length;
  const dfCnt = dfList.length;
  const hasShMove = shCnt > 0;
  const hasOfMove = ofCnt > 0;
  const hasDfMove = dfCnt > 0;
  const hasGkMove = gkList.length > 0;
  const hasLongShot = typeof getNodeLongShotMove === "function" ? Boolean(getNodeLongShotMove(node)) : false;
  const hasCoopSh = Boolean(
    typeof getCoopShotPartnerCount === "function" &&
    shList.some((m) => getCoopShotPartnerCount(m) >= 2)
  );

  // Seed determinística por jogador para dar individualidade única mesmo entre stats parecidos
  const keyStr = String(p.id || p.name || node.uid || "p");
  let hash = 0;
  for (let i = 0; i < keyStr.length; i++) {
    hash = ((hash << 5) - hash + keyStr.charCodeAt(i)) | 0;
  }
  const seed = (Math.abs(hash) % 1000) / 1000; // 0..1
  const jitter = (seed - 0.5) * 0.22;

  const canonPersona = typeof resolveInazumaPersona === "function"
    ? resolveInazumaPersona({ id: p.id, name: p.name, fullName: p.fullName, role, element: p.element })
    : null;
  const voice = canonPersona && canonPersona.isCanonical ? canonPersona.voice : null;
  const elem = String(p.element || "");

  const avg = (attrs.for + attrs.tec + attrs.def + attrs.vel + attrs.fis) / 5 || 75;
  const roleBase =
    role === "FW"
      ? { for: 6, tec: 1, def: -8, vel: 2, fis: -1 }
      : role === "MF"
      ? { for: 0, tec: 5, def: -2, vel: 2, fis: -5 }
      : role === "DF"
      ? { for: -5, tec: -2, def: 6, vel: -1, fis: 2 }
      : { for: -4, tec: -2, def: 7, vel: -4, fis: 3 };

  const relFor = (attrs.for - (avg + roleBase.for)) / 10;
  const relTec = (attrs.tec - (avg + roleBase.tec)) / 10;
  const relDef = (attrs.def - (avg + roleBase.def)) / 10;
  const relVel = (attrs.vel - (avg + roleBase.vel)) / 10;
  const relFis = (attrs.fis - (avg + roleBase.fis)) / 10;
  const maxStatDev = Math.max(Math.abs(relFor), Math.abs(relTec), Math.abs(relDef), Math.abs(relVel));

  let archetype = "COLETIVISTA";
  if (role === "GK") {
    const gkVoiceBoost =
      voice === "CAPTAIN_FIRE" || voice === "SPEED_SPARK" || voice === "REBEL_TROLL"
        ? 0.42
        : voice === "HOTHEAD"
        ? 0.24
        : voice === "DIVINE_PRIDE"
        ? -0.35
        : voice === "STOIC_WALL"
        ? -0.10
        : 0;
    const gkElemBoost = elem === "Vento" ? 0.16 : elem === "Fogo" ? 0.08 : elem === "Montanha" ? -0.14 : 0;
    const gkAgility = (attrs.vel - (attrs.def - 11)) / 9 + (attrs.tec - (attrs.def - 9)) / 14;
    const gkLiberoScore = gkAgility + gkVoiceBoost + gkElemBoost + jitter * 0.55;
    archetype = gkLiberoScore >= 0.22 ? "GOLEIRO_LIBERO" : "GOLEIRO_CLASSICO";
  } else {
    const vb = (vList) => (voice && vList[voice] ? vList[voice] : 0);
    const scoreIndiv =
      (role === "FW" ? 0.18 : tr === "WING" ? 0.14 : tr === "AM" ? 0.10 : -0.10) +
      relFor * 0.58 +
      relVel * 0.20 +
      (shCnt >= 2 ? 0.18 : hasShMove ? 0.06 : -0.16) +
      (hasLongShot ? 0.10 : 0) +
      vb({ COLD_ACE: 0.44, DIVINE_PRIDE: 0.34, REBEL_TROLL: 0.22, HOTHEAD: 0.20 }) +
      jitter;
    const scoreEstrat =
      (tr === "AM" || tr === "CM" || tr === "LIB" ? 0.28 : role === "MF" || tr === "DM" ? 0.20 : 0.0) +
      relTec * 0.72 +
      (ofCnt >= 1 ? 0.12 : 0) +
      vb({ TACTICIAN: 0.48, REBEL_TROLL: 0.24, DIVINE_PRIDE: 0.18 }) -
      jitter * 0.45;
    const scoreComb =
      (tr === "CB" || tr === "DM" ? 0.24 : role === "DF" ? 0.18 : tr === "CM" ? 0.08 : -0.08) +
      relDef * 0.56 +
      relFis * 0.48 +
      (dfCnt >= 2 ? 0.22 : hasDfMove ? 0.12 : -0.12) +
      vb({ STOIC_WALL: 0.42, HOTHEAD: 0.30, CAPTAIN_FIRE: 0.18 }) +
      jitter * 0.4;
    const scoreVeloz =
      (tr === "WING" || tr === "WB" ? 0.24 : tr === "FB" || tr === "WM" ? 0.18 : role === "FW" ? 0.10 : -0.05) +
      relVel * 0.74 +
      (elem === "Vento" ? 0.14 : 0) +
      (hasOfMove ? 0.12 : 0) +
      vb({ SPEED_SPARK: 0.46, REBEL_TROLL: 0.12 }) -
      jitter * 0.25;
    const scoreColet =
      (tr === "CM" || tr === "WM" || tr === "FB" ? 0.15 : 0.06) +
      relTec * 0.24 +
      relFis * 0.18 +
      (maxStatDev <= 0.26 ? 0.12 : 0) +
      (hasCoopSh ? 0.22 : 0) -
      Math.max(0, relFor) * 0.18 +
      vb({ HEART_TEAM: 0.44, CHILL_JOKER: 0.40, CAPTAIN_FIRE: 0.34, TACTICIAN: 0.10 }) +
      (0.5 - Math.abs(seed - 0.5)) * 0.16;

    const ranked = [
      ["INDIVIDUALISTA", scoreIndiv],
      ["ESTRATEGISTA", scoreEstrat],
      ["COMBATIVO", scoreComb],
      ["VELOZ", scoreVeloz],
      ["COLETIVISTA", scoreColet]
    ].sort((a, b) => b[1] - a[1]);
    archetype = ranked[0][0];
  }

  const clamp01 = (v) => Math.max(0.08, Math.min(0.96, v));
  const ego = clamp01(
    (archetype === "INDIVIDUALISTA" ? 0.78 : archetype === "VELOZ" ? 0.60 : archetype === "ESTRATEGISTA" ? 0.40 : archetype === "COLETIVISTA" ? 0.24 : 0.44) +
      relFor * 0.16 +
      (hasCoopSh ? -0.06 : 0) +
      jitter * 0.6
  );
  const vision = clamp01(
    (archetype === "ESTRATEGISTA" ? 0.85 : archetype === "COLETIVISTA" ? 0.78 : archetype === "INDIVIDUALISTA" ? 0.38 : 0.54) +
      relTec * 0.20 -
      jitter * 0.4
  );
  const combativeness = clamp01(
    (archetype === "COMBATIVO" ? 0.86 : archetype === "GOLEIRO_LIBERO" ? 0.84 : archetype === "INDIVIDUALISTA" ? 0.56 : archetype === "VELOZ" ? 0.62 : 0.56) +
      relDef * 0.16 +
      relFis * 0.18 +
      (tr === "DM" ? 0.08 : 0) +
      jitter * 0.5
  );
  const roaming = clamp01(
    (archetype === "ESTRATEGISTA" ? 0.78 : archetype === "INDIVIDUALISTA" ? 0.74 : archetype === "VELOZ" ? 0.78 : archetype === "COLETIVISTA" ? 0.66 : 0.50) +
      relVel * 0.14 +
      jitter * 0.4
  );
  const shotInstinct = clamp01(
    (archetype === "INDIVIDUALISTA" ? 0.86 : archetype === "VELOZ" ? 0.70 : archetype === "ESTRATEGISTA" ? 0.62 : archetype === "COLETIVISTA" ? 0.52 : 0.52) +
      (role === "FW" ? 0.14 : role === "MF" ? 0.04 : -0.14) +
      (hasShMove ? 0.06 : -0.16) +
      relFor * 0.15 +
      (shCnt >= 2 ? 0.08 : 0) +
      jitter * 0.4
  );

  const absTec = clamp01((attrs.tec - 52) / 48);
  const absDef = clamp01((attrs.def - 52) / 48);
  const absVel = clamp01((attrs.vel - 52) / 48);
  const absFis = clamp01((attrs.fis - 52) / 48);
  const absOvr = clamp01(((node.effOvr || avg) - 58) / 40);
  const vbTrait = (vMap) => (voice && vMap[voice] ? vMap[voice] : 0);

  const passPrecision = clamp01(
    absTec * 0.46 +
      vision * 0.30 +
      absOvr * 0.14 +
      (archetype === "ESTRATEGISTA" ? 0.12 : archetype === "COLETIVISTA" ? 0.08 : archetype === "GOLEIRO_LIBERO" ? 0.06 : archetype === "INDIVIDUALISTA" ? -0.04 : 0) +
      vbTrait({ TACTICIAN: 0.07, COLD_ACE: 0.03, HOTHEAD: -0.06 }) +
      (tr === "AM" || tr === "CM" || tr === "LIB" ? 0.05 : tr === "CB" ? -0.04 : 0) +
      jitter * 0.25
  );
  const composure = clamp01(
    absTec * 0.28 +
      absFis * 0.22 +
      absOvr * 0.26 +
      0.18 +
      (archetype === "ESTRATEGISTA" || archetype === "COLETIVISTA" || archetype === "GOLEIRO_LIBERO" ? 0.08 : 0) +
      vbTrait({ COLD_ACE: 0.14, STOIC_WALL: 0.12, TACTICIAN: 0.10, CHILL_JOKER: 0.07, HOTHEAD: -0.14, REBEL_TROLL: -0.05 }) +
      jitter * 0.25
  );
  const passRiskAppetite = clamp01(
    (archetype === "ESTRATEGISTA"
      ? 0.74
      : archetype === "INDIVIDUALISTA"
      ? 0.64
      : archetype === "VELOZ"
      ? 0.60
      : archetype === "COMBATIVO"
      ? 0.42
      : archetype === "COLETIVISTA"
      ? 0.36
      : archetype === "GOLEIRO_LIBERO"
      ? 0.58
      : 0.28) +
      vbTrait({ REBEL_TROLL: 0.12, TACTICIAN: 0.08, DIVINE_PRIDE: 0.08, HEART_TEAM: -0.08, STOIC_WALL: -0.10 }) +
      (tr === "AM" ? 0.10 : tr === "CB" || tr === "DM" ? -0.14 : 0) +
      jitter * 0.25
  );
  const anticipation = clamp01(
    absDef * 0.36 +
      absTec * 0.22 +
      vision * 0.22 +
      absVel * 0.12 +
      (archetype === "ESTRATEGISTA" ? 0.11 : archetype === "COMBATIVO" ? 0.12 : archetype === "GOLEIRO_LIBERO" ? 0.10 : archetype === "INDIVIDUALISTA" ? -0.10 : 0) +
      vbTrait({ TACTICIAN: 0.10, STOIC_WALL: 0.10, CAPTAIN_FIRE: 0.05, COLD_ACE: 0.04 }) +
      (tr === "DM" || tr === "LIB" || tr === "CB" ? 0.09 : tr === "FB" || tr === "WB" || tr === "CM" ? 0.04 : tr === "ST" ? -0.08 : 0) +
      jitter * 0.25
  );
  const offBallIQ = clamp01(
    vision * 0.36 +
      absTec * 0.24 +
      absVel * 0.22 +
      roaming * 0.16 +
      (archetype === "ESTRATEGISTA" || archetype === "COLETIVISTA" || archetype === "VELOZ" ? 0.08 : 0) +
      vbTrait({ TACTICIAN: 0.06, HEART_TEAM: 0.06, SPEED_SPARK: 0.06 }) +
      jitter * 0.25
  );

  node.aiProfile = {
    archetype,
    voice,
    ego,
    vision,
    combativeness,
    roaming,
    shotInstinct,
    passPrecision,
    composure,
    passRiskAppetite,
    anticipation,
    offBallIQ,
    seed,
    hasShMove,
    hasOfMove,
    hasDfMove,
    hasGkMove,
    hasLongShot,
    hasCoopSh,
    quickOutletBias: archetype === "GOLEIRO_LIBERO" ? 0.44 : 0.72
  };
  return node.aiProfile;
}

function computeNodeRoleTarget(node, pitch, carrier, chaserUid, coverUid, deepestOppDefX, deepestOwnDefX, isGkHolding = false, gkMarkMap = null, pressSupportUid = null, shadowMarkUid = null, markedNode = null) {
  const isUser = node.side === "user";
  const dir = isUser ? 1 : -1;
  const ownGoalX = isUser ? 4 : 96;
  const oppGoalX = isUser ? 96 : 4;
  const inPossession = pitch.ballSide === node.side;
  const ballX = pitch.ballFlight ? pitch.ballFlight.toX : pitch.passState ? pitch.passState.toX : pitch.ballX;
  const ballY = pitch.ballFlight ? pitch.ballFlight.toY : pitch.passState ? pitch.passState.toY : pitch.ballY;
  const t = pitch.simTime || 0;
  const tr = node.tacticalRole || node.role;
  const prof = getNodePersonality(node);
  const oppNodes = isUser ? pitch.oppNodes : pitch.userNodes;
  const ownNodes = isUser ? pitch.userNodes : pitch.oppNodes;

  // 1) Se está recebendo um passe em voo, avança sincronizado com a chegada da bola!
  if (pitch.ballMode === "PASS_FLIGHT" && pitch.passState && pitch.passState.receiverUid === node.uid) {
    const ps = pitch.passState;
    const curBallX = pitch.ballX ?? ps.toX;
    const curBallY = pitch.ballY ?? ps.toY;
    const isBetaAir = (Number(ps.peakZ) || 0) >= 0.45;
    const isSpaceOrWide = Boolean(ps.isThroughBall || ps.isWingSwitch || ps.isCross);
    let meetBlend = 0;
    if (isSpaceOrWide) {
      if (ps.progress >= 0.85) meetBlend = Math.min(1, (ps.progress - 0.85) / 0.15) * 0.5;
    } else if (ps.progress >= 0.72) {
      const dBall = Math.hypot(curBallX - node.x, curBallY - node.y);
      const dEnd = Math.hypot(ps.toX - node.x, ps.toY - node.y);
      if (dBall < dEnd) meetBlend = Math.min(1, (ps.progress - 0.72) / 0.28);
    }
    const aimX = ps.toX * (1 - meetBlend) + curBallX * meetBlend;
    const aimY = ps.toY * (1 - meetBlend) + curBallY * meetBlend;
    const distToMeet = Math.hypot(aimX - node.x, aimY - node.y);
    let sprintMult;
    if (isBetaAir) {
      const remFlight = Math.max(0.16, (ps.duration || 0.8) - (ps.elapsed || 0));
      const reqSpd = distToMeet / Math.max(0.16, remFlight * (node.maxSpeed || 14));
      sprintMult = Math.max(0.56, Math.min(1.18, reqSpd));
      if (ps.progress >= 0.52 && distToMeet >= 4.0) {
        node.receiveDashUntil = Math.max(node.receiveDashUntil || 0, t + 0.22);
      }
    } else {
      const isUrgent = Boolean(ps.isThroughBall || ps.isOneTwoPass || ps.isWingSwitch || distToMeet >= 3.2);
      sprintMult = distToMeet >= 6.0 ? 1.62 : isUrgent ? 1.46 : 1.28;
      if (isUrgent && distToMeet >= 4.0) {
        node.receiveDashUntil = Math.max(node.receiveDashUntil || 0, t + 0.24);
      }
    }
    return {
      tx: Math.max(8, Math.min(92, aimX)),
      ty: Math.max(10, Math.min(90, aimY)),
      sprint: sprintMult
    };
  }

  // 1B) Bola solta rolando no gramado: recebedor e perseguidor mais próximo disparam (dash) para disputar a posse!
  if (pitch.ballMode === "LOOSE_BALL" && pitch.looseState) {
    const ls = pitch.looseState;
    const isBetaBall = true;
    const rawDist = Math.hypot((pitch.ballX ?? 50) - node.x, (pitch.ballY ?? 50) - node.y);
    const lookT = isBetaBall ? Math.min(0.40, 0.14 + rawDist * 0.014) : 0.16;
    const predX = Math.max(6, Math.min(94, (pitch.ballX ?? 50) + (ls.vx || 0) * lookT));
    const predY = Math.max(9, Math.min(91, (pitch.ballY ?? 50) + (ls.vy || 0) * lookT));
    const gkSweepDepth = prof.archetype === "GOLEIRO_LIBERO" ? 21 : 17.5;
    const inOwnPenaltyBox = isUser ? predX <= gkSweepDepth && Math.abs(predY - 50) <= 25 : predX >= (100 - gkSweepDepth) && Math.abs(predY - 50) <= 25;

    if (tr === "GK" && inOwnPenaltyBox) {
      node.isGkRushing = true;
      return { tx: predX, ty: predY, sprint: 1.42 };
    }
    const isAttRunner = ls.receiverUid === node.uid || pitch.looseAttChaserUid === node.uid;
    const isDefRunner = pitch.looseDefChaserUid === node.uid;
    if ((isAttRunner || isDefRunner) && node.staggerTimer <= 0) {
      const distLoose = Math.hypot(predX - node.x, predY - node.y);
      if (distLoose >= 4.0) {
        node.receiveDashUntil = Math.max(node.receiveDashUntil || 0, t + 0.24);
      }
      const combBoost = 0.94 + prof.combativeness * 0.18;
      const urgentBoost = ((ls.age || 0) > 1.8 ? 1.72 : distLoose > 5.0 ? 1.62 : 1.45) * combBoost;
      return {
        tx: Math.max(8, Math.min(92, predX)),
        ty: Math.max(10, Math.min(90, predY)),
        sprint: Math.min(1.85, urgentBoost)
      };
    } else if (isBetaBall && tr === "DF" && !isAttRunner && !isDefRunner && prof.vision >= 0.62) {
      // Defensores com leitura tática seguram a linha de cobertura enquanto o cão de caça fecha a bola solta
      const coverX = isUser ? Math.min(44, Math.max(12, predX - 10)) : Math.max(56, Math.min(88, predX + 10));
      const coverY = Math.max(14, Math.min(86, node.baseY * 0.65 + predY * 0.35));
      return { tx: coverX, ty: coverY, sprint: 1.04 };
    }
  }

  // 1C) Corrida em velocidade pós-tabela (1-2): persiste entre ticks até o passe de retorno ou perda da posse!
  if (!inPossession && (node.oneTwoRunUntil || 0) > 0) {
    node.oneTwoRunUntil = 0;
  }
  if (
    inPossession &&
    (!carrier || carrier.uid !== node.uid) &&
    (node.oneTwoRunUntil || 0) > t &&
    node.role !== "GK" &&
    node.staggerTimer <= 0
  ) {
    let runTx = Number.isFinite(node.oneTwoTargetX) ? node.oneTwoTargetX : node.x + dir * 14;
    const runTy = Number.isFinite(node.oneTwoTargetY) ? node.oneTwoTargetY : node.y;
    if (!pitch.is5v5) {
      const legalRunX = isUser
        ? Math.min(89, Math.max(52, deepestOppDefX - 0.8))
        : Math.max(11, Math.min(48, deepestOppDefX + 0.8));
      runTx = isUser ? Math.min(legalRunX, runTx) : Math.max(legalRunX, runTx);
    }
    return {
      tx: Math.max(10, Math.min(90, runTx)),
      ty: Math.max(11, Math.min(89, runTy)),
      sprint: 1.50
    };
  }

  // 1D) Desafios curtos de recrutamento (1x2 / 2x1): portador ataca direto ao gol e companheiro faz ultrapassagem!
  if (
    pitch.challengeMeta &&
    pitch.ballMode === "CARRIED" &&
    pitch.ballSide === pitch.challengeMeta.attackSide &&
    node.side === pitch.challengeMeta.attackSide &&
    tr !== "GK"
  ) {
    if (carrier && carrier.uid === node.uid) {
      const targetX = oppGoalX - dir * 13;
      const targetY = Math.max(24, Math.min(76, 50 + Math.sin(t * 2.4 + node.wanderPhase) * 9));
      return { tx: targetX, ty: targetY, sprint: 1.25 };
    }
    if (carrier) {
      const supX = Math.max(18, Math.min(84, carrier.x + dir * 10));
      const supY = carrier.y < 50 ? 64 : 36;
      return { tx: supX, ty: supY, sprint: 1.25 };
    }
  }

  // 2) Portador da bola: conduz livremente com base em instinto, personalidade, espaço, diagonal para a área e leitura do goleiro!
  if (carrier && carrier.uid === node.uid && pitch.ballMode === "CARRIED") {
    if (tr === "GK") {
      node.isGkRushing = false;
      return {
        tx: isUser ? 11.5 : 88.5,
        ty: Math.max(42, Math.min(58, node.baseY + (ballY - 50) * 0.25)),
        sprint: 0.72
      };
    }
    const defNodes = oppNodes;
    const oppGk = defNodes.find((d) => d.role === "GK" && !d.sentOff);
    const laneAim = isUser && !pitch.is5v5 ? getTactics().lane : "balanced";

    const distToGoalX = Math.abs(oppGoalX - node.x);
    const yOff = Math.abs(node.y - 50);
    const inAttThird = distToGoalX <= 36;
    const isWideCarrier = yOff >= 16;
    const isKeshinCarrier = node.keshinState === "ACTIVE";
    const sideUrgency = typeof getMatchSideUrgency === "function" ? getMatchSideUrgency(pitch, node.side) : 0;
    const cbInAttHalf = isUser ? node.x >= 50 : node.x <= 50;

    // Verifica se a diagonal para dentro da área está limpa (zero marcadores na linha de corte)
    const cutX = oppGoalX - dir * 13;
    const cutY = node.y < 50 ? 35 : 65;
    const segCutDx = cutX - node.x;
    const segCutDy = cutY - node.y;
    const segCutLenSq = segCutDx * segCutDx + segCutDy * segCutDy;
    let interiorClear = true;
    for (let i = 0; i < defNodes.length; i++) {
      const d = defNodes[i];
      if (d.role === "GK" || d.sentOff || (d.staggerTimer || 0) > 0) continue;
      const isAhead = isUser ? d.x >= node.x - 1.5 : d.x <= node.x + 1.5;
      if (!isAhead) continue;
      const tProj = segCutLenSq > 0.2
        ? Math.max(0.05, Math.min(1, ((d.x - node.x) * segCutDx + (d.y - node.y) * segCutDy) / segCutLenSq))
        : 0;
      const px = node.x + segCutDx * tProj;
      const py = node.y + segCutDy * tProj;
      if (Math.hypot(d.x - px, (d.y - py) * 0.52) < 4.8) {
        interiorClear = false;
        break;
      }
    }

    // Personalidade define o corredor base de condução
    let carrierLaneY = 50 + Math.sin(t * (1.0 + prof.roaming * 0.55) + node.wanderPhase) * (13 + prof.roaming * 8);
    if (prof.archetype === "INDIVIDUALISTA") {
      carrierLaneY = Math.abs(oppGoalX - node.x) < 34 ? (50 + (node.y < 50 ? -7 : 7)) : (node.y * 0.65 + 50 * 0.35);
    } else if (prof.archetype === "VELOZ") {
      carrierLaneY = Math.abs(oppGoalX - node.x) > 30 ? (node.y < 50 ? 21 : 79) : (node.y < 50 ? 36 : 64);
    } else if (prof.archetype === "ESTRATEGISTA") {
      carrierLaneY = 50 + Math.sin(t * 0.9 + node.wanderPhase) * 14;
    }

    const isWideFbCarry = (tr === "FB" || tr === "WB") && Math.abs(node.y - 50) >= 18;
    if (isWideFbCarry) {
      carrierLaneY = node.y < 50 ? 19 : 81;
    } else if (tr === "WING") {
      if (prof.archetype === "INDIVIDUALISTA") {
        carrierLaneY = Math.abs(oppGoalX - node.x) < 38 ? (node.y < 50 ? 33 : 67) : (node.y < 50 ? 22 : 78);
      } else if (prof.archetype === "VELOZ" || prof.archetype === "COLETIVISTA") {
        carrierLaneY = node.y < 50 ? 20 : 80;
      }
    }

    if (laneAim === "wings") {
      const wingCorridorY = node.y < 50 ? 21 : 79;
      carrierLaneY = Math.abs(oppGoalX - node.x) > 26 ? wingCorridorY : (node.y < 50 ? 34 : 66);
    } else if (laneAim === "center") {
      carrierLaneY = 50 + Math.sin(t * 1.1 + node.wanderPhase) * 7;
    }

    // Correção de ponta no último terço: livre na ponta corta em diagonal para dentro da área buscando o chute!
    if (inAttThird && isWideCarrier && (tr !== "CB" || isKeshinCarrier || cbInAttHalf)) {
      if (interiorClear || distToGoalX <= 25) {
        const cutProgress = Math.max(0, Math.min(1, (34 - distToGoalX) / 18));
        const targetBoxY = node.y < 50 ? (39 - (1 - cutProgress) * 11) : (61 + (1 - cutProgress) * 11);
        if (tr === "FB" || tr === "WB") {
          if (interiorClear && distToGoalX <= 30) {
            carrierLaneY = targetBoxY;
          } else if (distToGoalX <= 26) {
            carrierLaneY = node.y < 50 ? 24 : 76;
          }
        } else {
          carrierLaneY = targetBoxY;
        }
      } else {
        carrierLaneY = node.y < 50 ? 21 : 79;
      }
      if (laneAim === "wings" && distToGoalX <= 26) {
        const wCut = node.y < 50 ? 34 : 66;
        carrierLaneY = interiorClear ? wCut : (node.y < 50 ? 26 : 74);
      }
    }

    const gkVisDist = oppGk ? Math.hypot(oppGk.x - node.x, (oppGk.y - node.y) * 0.52) : 99;
    const stopBeforeGoal = prof.archetype === "INDIVIDUALISTA"
      ? 10.5
      : (tr === "ST" || tr === "WING" || tr === "AM" || isKeshinCarrier)
      ? 11.5
      : isWideFbCarry
      ? (interiorClear ? 13.5 : 16.0)
      : 13.0;
    let pocketX = oppGoalX - dir * stopBeforeGoal;
    if (tr === "CB" && !isKeshinCarrier) {
      const cbMaxPocket = isUser
        ? Math.max(58 + sideUrgency * 12, Math.min(82, node.x + 12))
        : Math.min(42 - sideUrgency * 12, Math.max(18, node.x - 12));
      pocketX = isUser ? Math.min(cbMaxPocket, pocketX) : Math.max(cbMaxPocket, pocketX);
      const cbNearPocket = isUser ? node.x >= pocketX - 3.5 : node.x <= pocketX + 3.5;
      if (cbNearPocket) {
        carrierLaneY = carrierLaneY * 0.5 + 50 * 0.5;
      }
    }

    // Se já passou da linha do bolso de chute, continua diagonalizando em direção ao eixo do gol (nunca recua!)
    const pastPocketX = isUser ? node.x >= pocketX : node.x <= pocketX;
    let aimX = pocketX;
    let aimY = carrierLaneY;
    if (pastPocketX && (tr !== "CB" || isKeshinCarrier || cbInAttHalf)) {
      aimX = oppGoalX - dir * 9.5;
      aimY = node.y < 50 ? 43 : 57;
    }

    let steerX = aimX - node.x;
    let steerY = aimY - node.y;
    const distGoal = Math.hypot(steerX, steerY) || 1;
    steerX /= distGoal;
    steerY /= distGoal;

    // Evasão do goleiro com distância visual real: abre lateralmente sem recuar cegamente
    const gkAvoidThresh = oppGk && oppGk.isGkRushing ? 12.0 : 8.5;
    if (oppGk && gkVisDist < gkAvoidThresh) {
      const avoidGkY = node.y >= oppGk.y ? 1 : -1;
      const gkPressure = (gkAvoidThresh - gkVisDist) / gkAvoidThresh;
      steerX -= dir * (0.25 + gkPressure * 0.55);
      steerY += avoidGkY * (1.1 + gkPressure * 0.9);
    }

    // Steering avoidance ao redor de marcadores próximos sem empurrar o portador para a lateral
    const inShootingPocket = isUser ? node.x >= pocketX - 1.5 : node.x <= pocketX + 1.5;
    const nearTopLine = node.y < 22;
    const nearBotLine = node.y > 78;
    const dodgeSharpness = prof.archetype === "INDIVIDUALISTA" || prof.archetype === "VELOZ" ? 1.32 : 1.05;
    defNodes.forEach((d) => {
      if (d.role === "GK" || d.sentOff) return;
      const predDx = d.x + (d.vx || 0) * 0.22;
      const predDy = d.y + (d.vy || 0) * 0.22;
      const dx = node.x - predDx;
      const dy = node.y - predDy;
      const dist = Math.hypot(dx, dy);
      if (dist > 0.1 && dist < 14.5) {
        const repulse = Math.pow((14.5 - dist) / 14.5, 1.35) * 1.75 * dodgeSharpness;
        let repX = (dx / dist) * repulse * 0.36;
        let repY = (dy / dist) * repulse * 1.15;
        if (isKeshinCarrier && repX * dir < 0) repX *= 0.10;
        else if (inAttThird && repX * dir < 0) repX *= (interiorClear ? 0.18 : 0.28);
        if (inShootingPocket && repX * dir > 0) repX *= 0.25;
        if (inAttThird && isWideCarrier && interiorClear && (50 - node.y) * repY < 0) {
          repY *= 0.35;
        }
        if ((nearTopLine && repY < 0) || (nearBotLine && repY > 0)) {
          repY = (nearTopLine ? 1 : -1) * Math.abs(repY) * 0.45;
        }
        steerX += repX;
        steerY += repY;
      }
    });

    if (!oppGk || gkVisDist >= gkAvoidThresh) {
      if (isKeshinCarrier) {
        if (steerX * dir < 0.28) steerX = dir * 0.28;
      } else if (tr !== "CB" || cbInAttHalf) {
        if (steerX * dir < 0.18) steerX = dir * 0.18;
        if (yOff >= 29) steerY += (node.y < 50 ? 0.36 : -0.36);
      } else if (!pastPocketX && steerX * dir < 0.12) {
        steerX = dir * 0.12;
      }
    }

    if (node.y < 18) steerY += ((18 - node.y) / 6.5) * 1.35;
    if (node.y > 82) steerY -= ((node.y - 82) / 6.5) * 1.35;

    const steerMag = Math.hypot(steerX, steerY) || 1;
    if (steerMag > 1.25) {
      steerX = (steerX / steerMag) * 1.25;
      steerY = (steerY / steerMag) * 1.25;
    } else if (steerMag < 0.65) {
      steerX = (steerX / steerMag) * 0.65;
      steerY = (steerY / steerMag) * 0.65;
    }

    const carrierSprint = node.staggerTimer > 0
      ? 0.55
      : isKeshinCarrier
      ? 1.16
      : prof.archetype === "VELOZ"
      ? 1.12
      : prof.archetype === "INDIVIDUALISTA"
      ? 1.08
      : 1.03 + sideUrgency * 0.06;

    const stepDist = Math.max(7.0, Math.min(14, distGoal));
    const cbDynamicCap = isKeshinCarrier
      ? (isUser ? 86.5 : 13.5)
      : (isUser
          ? Math.max(58 + sideUrgency * 12, Math.min(84, node.x + 14))
          : Math.min(42 - sideUrgency * 12, Math.max(16, node.x - 14)));
    const attCapX = tr === "CB" ? cbDynamicCap : (isUser ? 86.5 : 13.5);
    const nearGkY = oppGk ? Math.abs(node.y - oppGk.y) <= 15 : false;
    const maxUserTx = oppGk && nearGkY ? Math.max(Math.min(node.x, attCapX), Math.min(attCapX, oppGk.x - 6.5)) : attCapX;
    const minOppTx = oppGk && nearGkY ? Math.min(Math.max(node.x, attCapX), Math.max(attCapX, oppGk.x + 6.5)) : attCapX;
    const rawTx = node.x + steerX * stepDist;
    const rawTy = node.y + steerY * stepDist;

    let clampedTx = isUser ? Math.max(8, Math.min(maxUserTx, rawTx)) : Math.min(92, Math.max(minOppTx, rawTx));
    if (isKeshinCarrier || (tr === "CB" && cbInAttHalf)) {
      clampedTx = isUser ? Math.max(node.x + 1.5, Math.min(attCapX, clampedTx)) : Math.min(node.x - 1.5, Math.max(attCapX, clampedTx));
    }
    let clampedTy = Math.max(11, Math.min(89, rawTy));
    if (Math.hypot(clampedTx - node.x, clampedTy - node.y) < 3.5) {
      if (tr === "CB" && !isKeshinCarrier && !cbInAttHalf) {
        clampedTy = Math.max(14, Math.min(86, node.y < 50 ? node.y + 7.5 : node.y - 7.5));
      } else {
        clampedTy = node.y < 50 ? Math.min(44, node.y + 8.5) : Math.max(56, node.y - 8.5);
      }
    }

    return {
      tx: clampedTx,
      ty: clampedTy,
      sprint: carrierSprint
    };
  }

  // 3) Goleiro sem bola: comando de área real — sai em cruzamentos na pequena área e abafa invasões centrais!
  if (tr === "GK") {
    node.isGkRushing = false;
    const isBetaCross =
      pitch.ballMode === "PASS_FLIGHT" &&
      pitch.passState &&
      pitch.ballSide !== node.side &&
      !pitch.passState.isSafeProtectedPass &&
      (Number(pitch.passState.peakZ) || 0) >= 0.65;
    if (isBetaCross && node.staggerTimer <= 0 && node.duelCooldown <= 0) {
      const ps = pitch.passState;
      const claimDepth = prof.archetype === "GOLEIRO_LIBERO" ? 20.5 : 18.5;
      const claimHalfW = prof.archetype === "GOLEIRO_LIBERO" ? 21 : 19;
      const targetInOwnBox = (isUser ? ps.toX <= claimDepth : ps.toX >= (100 - claimDepth)) && Math.abs(ps.toY - 50) <= claimHalfW;
      if (targetInOwnBox) {
        const claimX = isUser ? Math.max(6, Math.min(claimDepth, ps.toX)) : Math.min(94, Math.max(100 - claimDepth, ps.toX));
        const claimY = Math.max(31, Math.min(69, ps.toY));
        return {
          tx: claimX,
          ty: claimY,
          sprint: prof.archetype === "GOLEIRO_LIBERO" ? 1.32 : 1.12
        };
      }
    }

    const isOppCarrier = Boolean(carrier && carrier.side !== node.side && pitch.ballMode === "CARRIED");
    if (isOppCarrier && node.staggerTimer <= 0 && node.duelCooldown <= 0) {
      const boxLimitX = prof.archetype === "GOLEIRO_LIBERO" ? 24.0 : 19.5;
      const boxHalfY = prof.archetype === "GOLEIRO_LIBERO" ? 21 : 19;
      const carrierInOwnBox = isUser
        ? carrier.x <= boxLimitX && Math.abs(carrier.y - 50) <= boxHalfY
        : carrier.x >= (100 - boxLimitX) && Math.abs(carrier.y - 50) <= boxHalfY;

      if (carrierInOwnBox) {
        const distCarrierToGk = Math.hypot(carrier.x - node.x, (carrier.y - node.y) * 0.56);
        const hasCloseShieldDef = ownNodes.some((d) => {
          if (d.role === "GK" || d.staggerTimer > 0 || d.sentOff) return false;
          const betweenGoal = isUser ? d.x < carrier.x + 1.5 : d.x > carrier.x - 1.5;
          return betweenGoal && Math.hypot(d.x - carrier.x, (d.y - carrier.y) * 0.56) <= 4.8;
        });

        const veryCloseToGoal = (isUser ? carrier.x <= 16.5 : carrier.x >= 83.5) && Math.abs(carrier.y - 50) <= 16;
        if (!hasCloseShieldDef || veryCloseToGoal || distCarrierToGk <= 11.5) {
          node.isGkRushing = true;
          const leadX = carrier.x + (carrier.vx || 0) * 0.12;
          const leadY = carrier.y + (carrier.vy || 0) * 0.12;
          const clampRushX = isUser ? Math.max(5.5, Math.min(22, leadX)) : Math.min(94.5, Math.max(78, leadX));
          const clampRushY = Math.max(30, Math.min(70, leadY));
          return {
            tx: clampRushX,
            ty: clampRushY,
            sprint: prof.archetype === "GOLEIRO_LIBERO" ? 1.44 : 1.24
          };
        }
      }
    }

    if (inPossession && prof.archetype === "GOLEIRO_LIBERO") {
      const advanceFactor = Math.max(0, Math.min(1, isUser ? (ballX - 30) / 50 : (70 - ballX) / 50));
      const liberoX = 11.5 + advanceFactor * 3.0;
      return {
        tx: isUser ? liberoX : 100 - liberoX,
        ty: Math.max(40, Math.min(60, 50 + (ballY - 50) * 0.22)),
        sprint: 0.94
      };
    }

    // Posicionamento dinâmico fechando o ângulo conforme a bola se aproxima
    const ballNearOwnGoal = isUser ? Math.max(0, (42 - ballX) / 42) : Math.max(0, (ballX - 58) / 42);
    const stepUp = (prof.archetype === "GOLEIRO_LIBERO" ? 4.8 : 3.2) * (0.4 + ballNearOwnGoal * 0.6);
    const gx = isUser ? 6.0 + stepUp : 94.0 - stepUp;
    const gy = Math.max(37, Math.min(63, 50 + (ballY - 50) * (0.28 + ballNearOwnGoal * 0.16)));
    return { tx: gx, ty: gy, sprint: 0.96 };
  }

  // 4) Defendendo: marcação combativa, fechamento de chutes e proteção central na área!
  if (!inPossession) {
    if (isGkHolding) {
      const mark = gkMarkMap && gkMarkMap[node.uid];
      if (mark && node.staggerTimer <= 0) {
        return {
          tx: mark.tx,
          ty: mark.ty,
          sprint: 1.02
        };
      }
    }
    // Antecipação em voo de passe: defensor com melhor leitura corta a trajetória de Bézier, cobertura protege atrás!
    if (
      pitch.ballMode === "PASS_FLIGHT" &&
      pitch.passState &&
      !pitch.passState.isSafeProtectedPass &&
      (chaserUid === node.uid || coverUid === node.uid) &&
      node.staggerTimer <= 0
    ) {
      const ps = pitch.passState;
      const isBetaAir = (Number(ps.peakZ) || 0) >= 0.45;
      if (isBetaAir && coverUid === node.uid && chaserUid !== node.uid) {
        const covX = (ps.toX ?? ballX) * 0.66 + ownGoalX * 0.34;
        const covY = (ps.toY ?? ballY) * 0.74 + 50 * 0.26;
        return {
          tx: Math.max(10, Math.min(90, covX)),
          ty: Math.max(12, Math.min(88, covY)),
          sprint: 0.94
        };
      }
      const aim = (chaserUid === node.uid || (coverUid === node.uid && node._interceptAim?.canCut)) ? node._interceptAim : null;
      const cutX = aim ? aim.tx : (chaserUid === node.uid ? (ps.toX ?? ballX) : ((ps.fromX ?? ballX) * 0.15 + (ps.toX ?? ballX) * 0.85));
      const cutY = aim ? aim.ty : (chaserUid === node.uid ? (ps.toY ?? ballY) : ((ps.fromY ?? ballY) * 0.15 + (ps.toY ?? ballY) * 0.85));
      const ant = Number.isFinite(prof.anticipation) ? prof.anticipation : 0.52;
      const iqBoost = (prof.vision >= 0.72) ? 0.06 : 0;
      const isChaser = chaserUid === node.uid;
      return {
        tx: Math.max(8, Math.min(92, cutX)),
        ty: Math.max(10, Math.min(90, cutY)),
        sprint: isBetaAir
          ? Math.min(1.12, 0.72 + (ps.progress || 0) * 0.38)
          : isChaser
            ? Math.min(1.56, 1.16 + prof.combativeness * 0.16 + ant * 0.22 + iqBoost)
            : aim
              ? Math.min(1.46, 1.12 + prof.combativeness * 0.14 + ant * 0.18 + iqBoost)
              : Math.min(1.36, 1.06 + prof.combativeness * 0.14 + ant * 0.14)
      };
    }

    const targetAnchorX = carrier ? carrier.x + (carrier.vx || 0) * 0.22 : ballX;
    const targetAnchorY = carrier ? carrier.y + (carrier.vy || 0) * 0.22 : ballY;
    const defMarking = isUser && !pitch.is5v5
      ? (getTactics().marking || "medium")
      : (!isUser && !pitch.is5v5
        ? (getOpponentDynamicPosture() === "offensive" ? "high" : getOpponentDynamicPosture() === "defensive" ? "low" : "medium")
        : "medium");
    const dangerousZone = defMarking === "high"
      ? (isUser ? ballX <= 50 : ballX >= 50)
      : (isUser ? ballX <= 42 : ballX >= 58);
    const isPressingMarked = Boolean(isUser && markedNode && carrier && carrier.uid === markedNode.uid);
    const markSprintMod = defMarking === "high" ? 0.06 : defMarking === "low" ? -0.05 : 0;
    const pressSprint = 1.04 + prof.combativeness * 0.16 + markSprintMod + (isPressingMarked ? 0.08 : 0);

    // Previsão de alvo de passe: ranqueia atacantes rivais por ameaça real (espaço, distância de passe e proximidade do gol)
    const dangerOpp = oppNodes
      .filter((o) => {
        if (o.role === "GK" || o.sentOff || (carrier && o.uid === carrier.uid)) return false;
        if (!carrier) return true;
        const dc = Math.hypot(o.x - carrier.x, o.y - carrier.y);
        return dc >= 7 && dc <= 44;
      })
      .sort((a, b) => {
        const threat = (o) => {
          const gDist = Math.hypot(o.x - ownGoalX, (o.y - 50) * 0.62);
          const fwdBias = carrier ? ((isUser ? carrier.x - o.x : o.x - carrier.x) * 0.35) : 0;
          const nearDef = ownNodes.reduce((mn, d) => (d.role === "GK" || d.uid === node.uid ? mn : Math.min(mn, pitchVisDist(d.x, d.y, o.x, o.y))), 30);
          return gDist - Math.min(12, nearDef) * 0.9 - Math.max(-6, Math.min(10, fwdBias));
        };
        return threat(a) - threat(b);
      })[0] || oppNodes
      .filter((o) => o.role !== "GK" && !o.sentOff && (!carrier || o.uid !== carrier.uid))
      .sort((a, b) => Math.hypot(a.x - ownGoalX, a.y - 50) - Math.hypot(b.x - ownGoalX, b.y - 50))[0] || null;

    if (!isGkHolding && chaserUid === node.uid && node.staggerTimer <= 0) {
      if ((node.duelCooldown || 0) > 0 && carrier) {
        const containX = carrier.x + (isUser ? -4.2 : 4.2);
        const containY = carrier.y * 0.85 + 50 * 0.15;
        return {
          tx: Math.max(8, Math.min(92, containX)),
          ty: Math.max(10, Math.min(90, containY)),
          sprint: Math.max(0.92, pressSprint * 0.90)
        };
      }
      const distToCarrier = carrier ? Math.hypot(node.x - carrier.x, node.y - carrier.y) : 99;
      const inDefHalf = isUser ? targetAnchorX <= 52 : targetAnchorX >= 48;
      const shadeDist = defMarking === "low" ? 5.0 : 6.5;
      if (carrier && inDefHalf && distToCarrier > shadeDist) {
        const shadeX = targetAnchorX * 0.86 + ownGoalX * 0.14;
        const shadeY = targetAnchorY * 0.88 + 50 * 0.12;
        return {
          tx: Math.max(8, Math.min(92, shadeX)),
          ty: Math.max(10, Math.min(90, shadeY)),
          sprint: pressSprint
        };
      }
      return {
        tx: Math.max(8, Math.min(92, targetAnchorX)),
        ty: Math.max(10, Math.min(90, targetAnchorY)),
        sprint: pressSprint
      };
    }
    if (!isGkHolding && coverUid === node.uid && node.staggerTimer <= 0) {
      if (
        dangerousZone &&
        !isPressingMarked &&
        carrier &&
        Math.abs(carrier.y - 50) >= 22 &&
        dangerOpp &&
        Math.abs(dangerOpp.y - 50) <= 22 &&
        (isUser ? dangerOpp.x <= 32 : dangerOpp.x >= 68)
      ) {
        const markX = dangerOpp.x * 0.72 + ownGoalX * 0.16 + carrier.x * 0.12;
        const markY = dangerOpp.y * 0.72 + 50 * 0.16 + carrier.y * 0.12;
        return {
          tx: Math.max(8, Math.min(92, markX)),
          ty: Math.max(14, Math.min(86, markY)),
          sprint: Math.max(1.04, pressSprint * 0.98)
        };
      }
      if (dangerousZone || isPressingMarked) {
        const baseFlank = defMarking === "high" ? 2.8 : 3.5;
        const flankOffset = carrier && carrier.y < 50 ? (isPressingMarked ? 2.6 : baseFlank) : (isPressingMarked ? -2.6 : -baseFlank);
        return {
          tx: Math.max(8, Math.min(92, targetAnchorX + (isUser ? -1.8 : 1.8))),
          ty: Math.max(12, Math.min(88, targetAnchorY + flankOffset)),
          sprint: Math.max(1.04, pressSprint * 0.97)
        };
      }
      if (dangerOpp && carrier) {
        const ant = Number.isFinite(prof.anticipation) ? prof.anticipation : 0.52;
        const laneBlend = Math.min(0.55, Math.max(0.25, 0.25 + ant * 0.30));
        const laneX = carrier.x * (0.45 - laneBlend * 0.12) + dangerOpp.x * (0.43 + laneBlend * 0.12) + ownGoalX * 0.12;
        const laneY = carrier.y * (0.45 - laneBlend * 0.12) + dangerOpp.y * (0.43 + laneBlend * 0.12) + 50 * 0.12;
        return {
          tx: Math.max(8, Math.min(92, laneX)),
          ty: Math.max(12, Math.min(88, laneY)),
          sprint: 0.98 + prof.combativeness * 0.10 + ant * 0.08
        };
      }
      return {
        tx: Math.max(8, Math.min(92, targetAnchorX * 0.78 + ownGoalX * 0.22)),
        ty: Math.max(12, Math.min(88, targetAnchorY * 0.76 + 50 * 0.24)),
        sprint: 0.95 + prof.combativeness * 0.08
      };
    }
    // Marcação Especial (sombra próxima entre o craque rival marcado e o gol do usuário)
    if (!isGkHolding && isUser && shadowMarkUid === node.uid && markedNode && node.staggerTimer <= 0) {
      const shTx = Math.max(10, Math.min(88, markedNode.x - 3.2));
      const shTy = Math.max(11, Math.min(89, markedNode.y + (50 - markedNode.y) * 0.12));
      return {
        tx: shTx,
        ty: shTy,
        sprint: 1.05 + prof.combativeness * 0.1
      };
    }
    // 3º marcador combativo fecha linha de passe do atacante mais perigoso ou ajuda na dobra!
    if (!isGkHolding && pressSupportUid === node.uid && (dangerousZone || dangerOpp) && node.staggerTimer <= 0) {
      const ant = Number.isFinite(prof.anticipation) ? prof.anticipation : 0.52;
      const laneShade = Math.min(0.55, Math.max(0.25, 0.24 + ant * 0.31));
      const refX = dangerOpp && carrier ? (carrier.x * (0.42 - laneShade * 0.10) + dangerOpp.x * (0.43 + laneShade * 0.10) + ownGoalX * 0.15) : (targetAnchorX * 0.62 + ownGoalX * 0.38);
      const refY = dangerOpp && carrier ? (carrier.y * (0.42 - laneShade * 0.10) + dangerOpp.y * (0.43 + laneShade * 0.10) + 50 * 0.15) : (targetAnchorY * 0.65 + (node.baseY < 50 ? 32 : 68) * 0.35);
      return {
        tx: Math.max(10, Math.min(90, refX)),
        ty: Math.max(12, Math.min(88, refY)),
        sprint: 0.99 + prof.combativeness * 0.12 + ant * 0.04
      };
    }
    // Defensores/volantes/meias em campo próprio fecham linha de passe para receptor próximo em seu corredor
    if (!isGkHolding && carrier && node.staggerTimer <= 0 && (tr === "FB" || tr === "CM" || tr === "DM")) {
      const nodeInOwnHalf = isUser ? node.x <= 54 : node.x >= 46;
      if (nodeInOwnHalf) {
        let flankRec = null;
        let flankRecDist = 14;
        for (let i = 0; i < oppNodes.length; i++) {
          const o = oppNodes[i];
          if (o.role === "GK" || o.sentOff || o.uid === carrier.uid) continue;
          const sameSide = (node.baseY < 50 && o.y < 54) || (node.baseY >= 50 && o.y >= 46);
          if (!sameSide) continue;
          const d = Math.hypot(o.x - node.x, o.y - node.y);
          if (d < flankRecDist) {
            flankRecDist = d;
            flankRec = o;
          }
        }
        if (flankRec) {
          const laneMidX = carrier.x * 0.35 + flankRec.x * 0.65;
          const laneMidY = carrier.y * 0.35 + flankRec.y * 0.65;
          const anchorX = isUser ? Math.max(12, Math.min(node.baseX + 6, ballX - 4)) : Math.min(88, Math.max(node.baseX - 6, ballX + 4));
          const anchorY = node.baseY * 0.78 + ballY * 0.22;
          return {
            tx: Math.max(10, Math.min(90, anchorX * 0.78 + laneMidX * 0.22)),
            ty: Math.max(12, Math.min(88, anchorY * 0.78 + laneMidY * 0.22)),
            sprint: 0.92 + prof.combativeness * 0.10 + markSprintMod
          };
        }
      }
    }
  }

  // Helper de movimentação livre & desmarcação ativa no ataque baseada na personalidade do jogador!
  const applyPersonalityAttackFreedom = (rawTx, rawTy, baseSprint, allowDeepRun = true) => {
    let tx = rawTx;
    let ty = rawTy;
    let sp = baseSprint;

    // 1. Movimento orgânico por personalidade
    const roamAmp = 4 + prof.roaming * 10;
    const waveA = Math.sin(t * (0.9 + prof.seed * 0.7) + node.wanderPhase);
    const waveB = Math.cos(t * (0.65 + prof.seed * 0.5) + node.wanderPhase * 1.4);
    const urgOffBall = typeof getMatchSideUrgency === "function" ? getMatchSideUrgency(pitch, node.side) : 0;

    if (inPossession && pitch.triangleSupportUid === node.uid && carrier && carrier.uid !== node.uid && node.role !== "GK") {
      const triBaseX = carrier.x + dir * (11.5 + urgOffBall * 3.0);
      const triSign = Math.abs(node.y - carrier.y) < 3 ? (node.baseY < 50 ? -1 : 1) : (node.y < carrier.y ? -1 : 1);
      const triCandA = Math.max(16, Math.min(84, carrier.y + triSign * 11));
      const triCandB = Math.max(16, Math.min(84, carrier.y - triSign * 11));
      const minOppNear = (py) => oppNodes.reduce((mn, d) => (d.role === "GK" || d.sentOff || (d.staggerTimer || 0) > 0) ? mn : Math.min(mn, pitchVisDist(d.x, d.y, triBaseX, py)), 99);
      const triY = minOppNear(triCandA) >= minOppNear(triCandB) ? triCandA : triCandB;
      tx = tx * 0.35 + triBaseX * 0.65;
      ty = ty * 0.35 + triY * 0.65;
      sp += 0.10;
    }

    if (prof.archetype === "ESTRATEGISTA") {
      // Flutua nos meios-espaços buscando linha de passe limpa
      tx += dir * waveB * 6.5;
      ty += waveA * (roamAmp * 0.95);
      sp += 0.04;
    } else if (prof.archetype === "COLETIVISTA" && carrier && carrier.uid !== node.uid) {
      // Aproxima em triângulo de apoio (12-18m) para tabela rápida
      const distC = Math.hypot(carrier.x - node.x, carrier.y - node.y);
      if (distC > 19 && distC < 44) {
        const supportX = carrier.x + dir * (6 + prof.seed * 6);
        const supportY = carrier.y + (node.baseY < carrier.y ? -12 : 12);
        tx = tx * 0.52 + supportX * 0.48;
        ty = ty * 0.52 + supportY * 0.48;
        sp += 0.06;
      }
    } else if (prof.archetype === "INDIVIDUALISTA" && allowDeepRun) {
      // Corta em diagonal para atacar a entrada da área e pedir bola em condição de chute
      tx += dir * (4.5 + prof.ego * 5);
      ty = ty * 0.78 + (50 + (node.baseY < 50 ? -11 : 11)) * 0.22 + waveA * 5;
      sp += 0.07;
    } else if (prof.archetype === "VELOZ" && allowDeepRun) {
      // Espeta em velocidade buscando espaço nas costas da defesa
      tx += dir * (6 + prof.roaming * 5);
      ty += waveA * 8;
      sp += 0.1;
    } else if (prof.archetype === "COMBATIVO") {
      // Chega de trás como elemento surpresa / garante rebote na entrada da área
      tx += dir * (waveB > 0 ? 5.5 : -2.5);
      ty += waveA * 5;
      sp += 0.05;
    }

    // 1b. Acompanhamento de Técnica Combinada (Trio/Dupla): aproximação tática no último terço
    if (carrier && carrier.uid !== node.uid && carrier.side === node.side && pitch.ballMode === "CARRIED") {
      const carrierProf = getNodePersonality(carrier);
      const inAttackZone = isUser ? carrier.x >= 54 : carrier.x <= 46;
      const isCoopCandidate = node.role === "FW" || tr === "AM" || tr === "WING" || tr === "ST";
      if (carrierProf.hasCoopSh && inAttackZone && isCoopCandidate) {
        const distToCarrier = Math.hypot(carrier.x - node.x, carrier.y - node.y);
        if (distToCarrier <= 32) {
          const splitDir = Math.abs(carrier.y - node.y) < 3 ? (node.baseY < 50 ? -1 : 1) : (node.y <= carrier.y ? -1 : 1);
          const coopTx = carrier.x - dir * 2;
          const coopTy = carrier.y + splitDir * 8;
          tx = tx * 0.78 + coopTx * 0.22;
          ty = ty * 0.78 + coopTy * 0.22;
          sp += 0.04;
        }
      }
    }

    // 2. Desmarcação ativa: se há marcador colado (< 9.5m), descola para espaço livre!
    let closestMark = null;
    let closestMarkDist = 99;
    let carrierNearestDef = 99;
    oppNodes.forEach((d) => {
      if (d.role === "GK" || d.sentOff) return;
      const dd = Math.hypot(node.x - d.x, node.y - d.y);
      if (dd < closestMarkDist) {
        closestMarkDist = dd;
        closestMark = d;
      }
      if (carrier && d.staggerTimer <= 0) {
        const dc = pitchVisDist(carrier.x, carrier.y, d.x, d.y);
        if (dc < carrierNearestDef) carrierNearestDef = dc;
      }
    });
    if (closestMark && closestMarkDist < 9.5 && closestMarkDist > 0.1) {
      const peelStrength = ((9.5 - closestMarkDist) / 9.5) * (4.5 + prof.roaming * 5.5);
      const peelX = ((node.x - closestMark.x) / closestMarkDist) * peelStrength * 0.65;
      let peelY = ((node.y - closestMark.y) / closestMarkDist) * peelStrength * 1.15;
      if ((node.y < 18 && peelY < 0) || (node.y > 82 && peelY > 0)) {
        peelY = (node.y < 50 ? 1 : -1) * Math.abs(peelY) * 0.65;
      }
      tx += peelX;
      ty += peelY;
    }

    // 2b. Saída da sombra de cobertura (cover-shadow escape) e apoio diagonal quando o portador está pressionado!
    if (inPossession && carrier && carrier.uid !== node.uid && node.role !== "GK" && pitch.ballMode === "CARRIED") {
      const cDx = tx - carrier.x;
      const cDy = ty - carrier.y;
      const cDist = Math.hypot(cDx, cDy);
      if (cDist >= 8 && cDist <= 38) {
        const segLenSq = cDx * cDx + cDy * cDy;
        const uxC = cDx / cDist;
        const uyC = cDy / cDist;
        const nxC = -uyC;
        const nyC = uxC;
        let worstBlocker = null;
        let worstPerp = 4.5;
        let worstSignedPerp = 0;
        for (let i = 0; i < oppNodes.length; i++) {
          const d = oppNodes[i];
          if (d.role === "GK" || d.sentOff || (d.staggerTimer || 0) > 0) continue;
          const tProj = ((d.x - carrier.x) * cDx + (d.y - carrier.y) * cDy) / segLenSq;
          if (tProj < 0.14 || tProj > 0.88) continue;
          const px = carrier.x + cDx * tProj;
          const py = carrier.y + cDy * tProj;
          const pDist = pitchVisDist(d.x, d.y, px, py);
          if (pDist < worstPerp) {
            worstPerp = pDist;
            worstBlocker = d;
            worstSignedPerp = (d.x - px) * nxC + (d.y - py) * nyC;
          }
        }
        if (worstBlocker) {
          const iqEscape = 3.2 + (prof.offBallIQ || 0.55) * 6.0;
          const candScore = (sign) => {
            const cx = Math.max(10, Math.min(90, tx + nxC * sign * iqEscape * 0.72));
            const cy = ty + nyC * sign * iqEscape * 1.12;
            const inSafeBand = cy >= 15 && cy <= 85;
            const clampedCy = Math.max(15, Math.min(85, cy));
            let minOppD = 99;
            for (let i = 0; i < oppNodes.length; i++) {
              const d = oppNodes[i];
              if (d.role === "GK" || d.sentOff || (d.staggerTimer || 0) > 0) continue;
              const dd = pitchVisDist(d.x, d.y, cx, clampedCy);
              if (dd < minOppD) minOppD = dd;
            }
            const prefSign = worstSignedPerp >= 0 ? -1 : 1;
            return (inSafeBand ? 2.5 : -2.0) + minOppD + (sign === prefSign ? 0.4 : 0);
          };
          const escapeSign = candScore(1) >= candScore(-1) ? 1 : -1;
          tx += nxC * escapeSign * iqEscape * 0.72;
          ty += nyC * escapeSign * iqEscape * 1.12;
          sp += 0.05;
        }
      }
      const distFromCarrierNow = Math.hypot(node.x - carrier.x, node.y - carrier.y);
      const isSupportRole =
        prof.archetype === "COLETIVISTA" ||
        prof.archetype === "ESTRATEGISTA" ||
        tr === "CM" ||
        tr === "DM" ||
        tr === "AM" ||
        tr === "FB" ||
        tr === "WB" ||
        tr === "WM" ||
        tr === "WING";
      if (carrierNearestDef < 8.0 && isSupportRole && distFromCarrierNow >= 8 && distFromCarrierNow <= 28) {
        const supX = carrier.x + dir * (node.role === "DF" ? -6 : 7);
        let supY = carrier.y < 24
          ? carrier.y + 14
          : carrier.y > 76
          ? carrier.y - 14
          : carrier.y + (node.y >= carrier.y ? 10 : -10);
        if (node.role === "DF") {
          let nearSupDef = null;
          let nearSupDist = 99;
          for (let i = 0; i < oppNodes.length; i++) {
            const d = oppNodes[i];
            if (d.role === "GK" || d.sentOff || (d.staggerTimer || 0) > 0) continue;
            const dd = pitchVisDist(d.x, d.y, supX, supY);
            if (dd < nearSupDist) {
              nearSupDist = dd;
              nearSupDef = d;
            }
          }
          if (nearSupDef && nearSupDist < 7.5) {
            const altA = Math.max(16, Math.min(84, supY + 9));
            const altB = Math.max(16, Math.min(84, supY - 9));
            supY = pitchVisDist(nearSupDef.x, nearSupDef.y, supX, altA) >= pitchVisDist(nearSupDef.x, nearSupDef.y, supX, altB) ? altA : altB;
          }
        }
        supY = Math.max(14, Math.min(86, supY));
        tx = tx * 0.55 + supX * 0.45;
        ty = ty * 0.55 + supY * 0.45;
        sp += 0.08;
      }
    }

    // 2c. Urgência ofensiva coletiva (perdendo ou empate final): bloco inteiro empurra para frente!
    if (inPossession && urgOffBall > 0 && allowDeepRun) {
      tx += dir * urgOffBall * 8.0;
      sp += urgOffBall * 0.08;
    }

    // 3. No 11x11 respeita a linha de impedimento para não ficar na banheira
    if (!pitch.is5v5) {
      const legalMaxX = isUser ? Math.min(88, Math.max(52, deepestOppDefX - 0.7)) : Math.max(12, Math.min(48, deepestOppDefX + 0.7));
      if (isUser) tx = Math.min(legalMaxX, tx);
      else tx = Math.max(legalMaxX, tx);
    }

    return {
      tx: Math.max(10, Math.min(90, tx)),
      ty: Math.max(11, Math.min(89, ty)),
      sprint: Math.min(1.22, sp)
    };
  };

  // 5) Posicionamento tático fluido por função (com bola vs sem bola)
  const ballShift = (ballX - 50) * 0.36;
  const latPull = (ballY - 50) * (inPossession ? 0.26 : 0.38);
  const sideUrgencyOff = typeof getMatchSideUrgency === "function" ? getMatchSideUrgency(pitch, node.side) : 0;

  if (tr === "CB" || tr === "LIB") {
    if (inPossession) {
      const pushDepth = (tr === "LIB" ? 18 : prof.archetype === "ESTRATEGISTA" ? 11 : 7) + sideUrgencyOff * 12;
      const maxHoldX = tr === "LIB"
        ? (isUser ? 60 + sideUrgencyOff * 12 : 40 - sideUrgencyOff * 12)
        : (isUser ? 50 + sideUrgencyOff * 14 : 50 - sideUrgencyOff * 14);
      const rawX = node.baseX + dir * pushDepth + ballShift * 0.65;
      const clampedX = isUser ? Math.min(maxHoldX, Math.max(16, rawX)) : Math.max(maxHoldX, Math.min(84, rawX));
      return applyPersonalityAttackFreedom(clampedX, Math.max(16, Math.min(84, node.baseY + latPull * 0.55)), 0.8 + sideUrgencyOff * 0.12, false);
    } else {
      const combStep = tr === "LIB" ? -dir * 3 : prof.combativeness > 0.72 ? dir * 3.5 : 0;
      const holdX = isUser
        ? Math.max(11, Math.min(node.baseX + 5 + combStep, ballX - 7))
        : Math.min(89, Math.max(node.baseX - 5 + combStep, ballX + 7));
      const tuckY = tr === "LIB" ? (node.baseY * 0.62 + ballY * 0.38) : (node.baseY * 0.72 + ballY * 0.28);
      return { tx: holdX, ty: Math.max(14, Math.min(86, tuckY)), sprint: (tr === "LIB" ? 0.94 : 0.9) + prof.combativeness * 0.08 };
    }
  }

  if (tr === "FB" || tr === "WB") {
    const sameFlankAsBall = (node.baseY < 50 && ballY < 54) || (node.baseY >= 50 && ballY >= 46);
    if (inPossession) {
      const carrierWideSameFlank = Boolean(
        carrier &&
        carrier.uid !== node.uid &&
        ((node.baseY < 50 && carrier.y < 50) || (node.baseY >= 50 && carrier.y >= 50)) &&
        Math.abs(carrier.y - 50) >= 22
      );
      const overlapBoost = carrierWideSameFlank
        ? (tr === "WB" ? 16 : 10)
        : sameFlankAsBall ? (tr === "WB" || prof.archetype === "VELOZ" ? 32 : 28) : tr === "WB" ? 20 : 14;
      const rawX = node.baseX + dir * (overlapBoost + sideUrgencyOff * 7) + ballShift * 0.48;
      const fbCapX = isUser ? Math.min(82, rawX) : Math.max(18, rawX);
      const wideY = carrierWideSameFlank
        ? (node.baseY < 50 ? 28 : 72)
        : (node.baseY < 50 ? 15 : 85);
      return applyPersonalityAttackFreedom(Math.max(14, Math.min(86, fbCapX)), wideY, sameFlankAsBall ? 1.03 : 0.88, !carrierWideSameFlank);
    } else {
      const holdX = isUser
        ? Math.max(13, Math.min(node.baseX + 4, ballX - 5))
        : Math.min(87, Math.max(node.baseX - 4, ballX + 5));
      const trackY = node.baseY * 0.8 + ballY * 0.2;
      return { tx: holdX, ty: Math.max(10, Math.min(90, trackY)), sprint: 0.92 + prof.combativeness * 0.08 };
    }
  }

  if (tr === "DM") {
    if (inPossession) {
      const inOwnHalfBall = isUser ? ballX < 50 : ballX > 50;
      const pushPivotAhead = inOwnHalfBall && (sideUrgencyOff >= 0.35 || carrier?.role === "DF");
      const pivotX = pushPivotAhead
        ? Math.max(18, Math.min(82, ballX + dir * (6 + sideUrgencyOff * 6)))
        : Math.max(18, Math.min(82, ballX - dir * (inOwnHalfBall ? 5.5 : 9.5) + dir * sideUrgencyOff * 6));
      const optA = Math.max(18, Math.min(82, ballY + 13));
      const optB = Math.max(18, Math.min(82, ballY - 13));
      const minOppToY = (py) => {
        let mn = 99;
        for (let i = 0; i < oppNodes.length; i++) {
          const d = oppNodes[i];
          if (d.role === "GK" || d.sentOff || (d.staggerTimer || 0) > 0) continue;
          const dd = pitchVisDist(d.x, d.y, pivotX, py);
          if (dd < mn) mn = dd;
        }
        return mn;
      };
      const distA = minOppToY(optA);
      const distB = minOppToY(optB);
      let pivotY = distA >= distB ? optA : optB;
      if (Math.abs(distA - distB) < 1.2) {
        const oppSideY = ballY < 50 ? 58 : 42;
        pivotY = Math.max(18, Math.min(82, node.baseY * 0.48 + oppSideY * 0.52));
      }
      return applyPersonalityAttackFreedom(pivotX, Math.max(18, Math.min(82, pivotY)), 0.92, false);
    } else {
      const shieldX = isUser ? deepestOwnDefX + 10 : deepestOwnDefX - 10;
      let defTx = Math.max(18, Math.min(82, shieldX * 0.56 + ballX * 0.44));
      let defTy = Math.max(22, Math.min(78, 50 + (ballY - 50) * 0.48));
      if (carrier && carrier.side !== node.side) {
        let bestLaneTarget = null;
        let bestLaneDist = 999;
        oppNodes.forEach((o) => {
          if (o.role === "GK" || o.uid === carrier.uid) return;
          const oTr = o.tacticalRole || o.role;
          if (oTr !== "AM" && oTr !== "ST" && Math.abs(o.y - 50) > 22) return;
          const dd = Math.hypot(o.x - node.x, o.y - node.y);
          if (dd < bestLaneDist) {
            bestLaneDist = dd;
            bestLaneTarget = o;
          }
        });
        if (bestLaneTarget) {
          const laneX = carrier.x * 0.44 + bestLaneTarget.x * 0.56;
          const laneY = carrier.y * 0.44 + bestLaneTarget.y * 0.56;
          defTx = Math.max(16, Math.min(84, laneX * 0.68 + defTx * 0.32));
          defTy = Math.max(20, Math.min(80, laneY * 0.72 + defTy * 0.28));
        }
      }
      return {
        tx: defTx,
        ty: defTy,
        sprint: 0.98 + prof.combativeness * 0.14
      };
    }
  }

  if (tr === "CM" || tr === "WM") {
    if (inPossession) {
      const adv = tr === "WM" ? 17 : 12;
      const wobble = Math.sin(t * 1.15 + node.wanderPhase) * 7;
      const carrierWideSameFlank = Boolean(
        tr === "WM" &&
        carrier &&
        carrier.uid !== node.uid &&
        ((node.baseY < 50 && carrier.y < 50) || (node.baseY >= 50 && carrier.y >= 50)) &&
        Math.abs(carrier.y - 50) >= 22
      );
      const wideY =
        tr === "WM"
          ? carrierWideSameFlank
            ? (node.baseY < 50 ? 30 : 70)
            : (node.baseY < 50 ? 18 : 82)
          : Math.max(18, Math.min(82, node.baseY + latPull * 0.5 + wobble));
      return applyPersonalityAttackFreedom(Math.max(18, Math.min(84, node.baseX + dir * adv + ballShift * 0.55)), wideY, 0.9, true);
    } else {
      return {
        tx: Math.max(16, Math.min(84, node.baseX - dir * 4 + ballShift * 0.58)),
        ty: Math.max(14, Math.min(86, node.baseY + latPull * 0.62)),
        sprint: 0.88 + prof.combativeness * 0.1
      };
    }
  }

  const ballWideFinalThird = (isUser ? ballX >= 64 : ballX <= 36) && Math.abs(ballY - 50) >= 18;

  if (tr === "AM") {
    if (inPossession) {
      let holeX = isUser ? Math.min(82, Math.max(52, deepestOppDefX - 9.5)) : Math.max(18, Math.min(48, deepestOppDefX + 9.5));
      let probeY = 50 + Math.sin(t * 1.35 + node.wanderPhase) * 16 + (ballY < 50 ? 6 : -6);
      if (ballWideFinalThird) {
        holeX = isUser ? Math.min(82, Math.max(70, oppGoalX - dir * 20)) : Math.max(18, Math.min(30, oppGoalX - dir * 20));
        probeY = (ballY < 50 ? 41 : 59) + Math.sin(t * 1.1 + node.wanderPhase) * 4.5;
      }
      let nearMarker = null;
      let nearMarkerDist = 15;
      oppNodes.forEach((d) => {
        if (d.role === "GK" || d.sentOff) return;
        const dTr = d.tacticalRole || d.role;
        if (dTr !== "DM" && dTr !== "CB" && dTr !== "LIB" && d.role !== "DF") return;
        const dd = Math.hypot(node.x - d.x, (node.y - d.y) * 0.56);
        if (dd < nearMarkerDist) {
          nearMarkerDist = dd;
          nearMarker = d;
        }
      });
      if (nearMarker) {
        probeY += (node.y >= nearMarker.y ? 1 : -1) * Math.min(13, (15 - nearMarkerDist) * 1.15);
      }
      return applyPersonalityAttackFreedom(holeX, Math.max(18, Math.min(82, probeY)), ballWideFinalThird ? 1.02 : 0.97, true);
    } else {
      return {
        tx: Math.max(22, Math.min(78, ballX * 0.48 + node.baseX * 0.52)),
        ty: Math.max(22, Math.min(78, ballY * 0.48 + 50 * 0.52)),
        sprint: 0.86 + prof.combativeness * 0.08
      };
    }
  }

  if (tr === "WING") {
    const ballOnOppositeFlank = (node.baseY < 50 && ballY > 56) || (node.baseY >= 50 && ballY < 44);
    const ballInOppHalfWide = isUser ? ballX >= 56 : ballX <= 44;
    if (inPossession) {
      const carrierWideSameFlank = Boolean(
        carrier &&
        carrier.uid !== node.uid &&
        ((node.baseY < 50 && carrier.y < 50) || (node.baseY >= 50 && carrier.y >= 50)) &&
        Math.abs(carrier.y - 50) >= 22
      );
      const maxLegalPushX = pitch.is5v5
        ? (isUser ? 89 : 11)
        : (isUser ? Math.min(88, Math.max(52, deepestOppDefX - 0.5)) : Math.max(12, Math.min(48, deepestOppDefX + 0.5)));
      const backPostDepth = oppGoalX - dir * 13;
      const pushX = (ballOnOppositeFlank && ballInOppHalfWide)
        ? (isUser ? Math.min(maxLegalPushX, Math.max(70, backPostDepth)) : Math.max(maxLegalPushX, Math.min(30, backPostDepth)))
        : (isUser ? Math.min(maxLegalPushX, Math.max(66, deepestOppDefX - 0.5)) : Math.max(maxLegalPushX, Math.min(34, deepestOppDefX + 0.5)));
      const targetY = (ballOnOppositeFlank && ballInOppHalfWide)
        ? (node.baseY < 50 ? 32 : 68)
        : carrierWideSameFlank
        ? (node.baseY < 50 ? 29 : 71)
        : prof.archetype === "INDIVIDUALISTA"
        ? (node.baseY < 50 ? 29 : 71)
        : (prof.archetype === "VELOZ" || prof.archetype === "COLETIVISTA")
        ? (node.baseY < 50 ? 17 : 83)
        : node.baseY < 50
        ? 18
        : 82;
      return applyPersonalityAttackFreedom(pushX, targetY, (ballOnOppositeFlank && ballInOppHalfWide) ? 1.04 : 0.99, true);
    } else {
      return {
        tx: Math.max(20, Math.min(80, ballX - dir * 5)),
        ty: Math.max(14, Math.min(86, node.baseY * 0.7 + ballY * 0.3)),
        sprint: 0.85 + prof.combativeness * 0.09
      };
    }
  }

  // ST (CA / ATA): espeta na última linha defensiva, ataca ponto do pênalti/2º pau em jogada lateral ou faz pivô curto!
  if (inPossession) {
    if (ballWideFinalThird) {
      const backPostSide = ballY < 50 ? 1 : -1;
      const idealSpotX = isUser ? Math.max(76, Math.min(86, oppGoalX - dir * 13.5)) : Math.min(24, Math.max(14, oppGoalX - dir * 13.5));
      const legalHoldSt = pitch.is5v5
        ? idealSpotX
        : (isUser ? Math.min(87, Math.max(52, deepestOppDefX - 0.9)) : Math.max(13, Math.min(48, deepestOppDefX + 0.9)));
      const spotX = pitch.is5v5 ? idealSpotX : (isUser ? Math.min(legalHoldSt, idealSpotX) : Math.max(legalHoldSt, idealSpotX));
      const boxRunY = 50 + backPostSide * 8.5 + Math.sin(t * 1.2 + node.wanderPhase) * 4.5;
      return applyPersonalityAttackFreedom(spotX, Math.max(30, Math.min(70, boxRunY)), 1.04, true);
    }
    let lineX;
    const isMiddleThirdBuildup = isUser ? (ballX >= 30 && ballX < 62) : (ballX <= 70 && ballX > 38);
    const isPivotSt = prof.archetype === "COLETIVISTA" || (node.attrs?.fis || 75) >= 84;
    if (pitch.is5v5) {
      lineX = isUser
        ? Math.min(90, Math.max(66, deepestOppDefX + 1.2))
        : Math.max(10, Math.min(34, deepestOppDefX - 1.2));
    } else if (isMiddleThirdBuildup && isPivotSt) {
      lineX = isUser
        ? Math.min(82, Math.max(44, deepestOppDefX - 4.2))
        : Math.max(18, Math.min(56, deepestOppDefX + 4.2));
    } else {
      const isPastDefLine = isUser ? node.x >= deepestOppDefX - 0.2 : node.x <= deepestOppDefX + 0.2;
      const legalHoldX = isUser
        ? Math.min(87, Math.max(52, deepestOppDefX - 0.9))
        : Math.max(13, Math.min(48, deepestOppDefX + 0.9));

      lineX = isPastDefLine ? legalHoldX : (isUser ? Math.min(legalHoldX, node.baseX + 17) : Math.max(legalHoldX, node.baseX - 17));
    }
    const runY = node.baseY + Math.sin(t * 1.55 + node.wanderPhase) * 14;
    return applyPersonalityAttackFreedom(lineX, Math.max(22, Math.min(78, runY)), 1.0, true);
  } else {
    if (isGkHolding) {
      const holdX = isUser ? Math.min(72, Math.max(46, ballX - 20)) : Math.max(28, Math.min(54, ballX + 20));
      return {
        tx: holdX,
        ty: Math.max(20, Math.min(80, node.baseY * 0.7 + ballY * 0.3)),
        sprint: 0.9
      };
    }
    return {
      tx: Math.max(18, Math.min(82, ballX + dir * 4)),
      ty: Math.max(24, Math.min(76, ballY * 0.55 + node.baseY * 0.45)),
      sprint: 0.84 + prof.combativeness * 0.09
    };
  }
}

function recomputePitchTargets(pitch) {
  if (!pitch) return;
  const carrier = findPitchNode(pitch, pitch.carrierUid);
  const attIsUser = pitch.ballSide === "user";
  const attNodes = attIsUser ? pitch.userNodes : pitch.oppNodes;
  const defNodes = attIsUser ? pitch.oppNodes : pitch.userNodes;
  const isGkHolding = Boolean(carrier && carrier.role === "GK" && pitch.ballMode === "CARRIED");

  const aliveUserField = pitch.userNodes.filter((n) => n.role !== "GK" && !n.sentOff);
  const aliveOppField = pitch.oppNodes.filter((n) => n.role !== "GK" && !n.sentOff);
  const userBackLine = aliveUserField.length > 0 ? Math.min(...aliveUserField.map((n) => n.x)) : 14;
  const oppBackLine = aliveOppField.length > 0 ? Math.max(...aliveOppField.map((n) => n.x)) : 86;

  const ballRefX = pitch.ballMode === "LOOSE_BALL" && pitch.looseState
    ? Math.max(6, Math.min(94, (pitch.ballX ?? 50) + (pitch.looseState.vx || 0) * 0.14))
    : pitch.passState
    ? pitch.passState.toX
    : pitch.ballX;
  const ballRefY = pitch.ballMode === "LOOSE_BALL" && pitch.looseState
    ? Math.max(9, Math.min(91, (pitch.ballY ?? 50) + (pitch.looseState.vy || 0) * 0.14))
    : pitch.passState
    ? pitch.passState.toY
    : pitch.ballY;

  const gkSafeMinX = attIsUser ? 22 : 10;
  const gkSafeMaxX = attIsUser ? 90 : 78;
  const enforceGkSafeTarget = (rawX, rawY) => {
    let sx = Math.max(gkSafeMinX, Math.min(gkSafeMaxX, rawX));
    let sy = Math.max(10, Math.min(90, rawY));
    if (carrier) {
      const dx = sx - carrier.x;
      const dy = sy - carrier.y;
      const d = Math.hypot(dx, dy);
      if (d < 13 && Math.abs(dy) < 13) {
        const awayX = attIsUser ? 1 : -1;
        const reqDx = Math.sqrt(Math.max(0, 13.2 * 13.2 - dy * dy));
        sx = carrier.x + awayX * reqDx;
        sx = Math.max(10, Math.min(90, Math.max(gkSafeMinX, Math.min(gkSafeMaxX, sx))));
      }
    }
    return { tx: Number(sx.toFixed(1)), ty: Number(sy.toFixed(1)) };
  };

  let chaserUid = null;
  let coverUid = null;
  let pressSupportUid = null;
  let gkMarkMap = null;

  if (isGkHolding) {
    pitch.chaserUid = null;
    pitch.challengerUid = null;

    const rolePri = (r) => (r === "DF" ? 0 : r === "MF" ? 1 : 2);
    const gkOutlets = attNodes
      .filter((n) => n.role !== "GK")
      .map((n) => ({
        node: n,
        pri: rolePri(n.role),
        dGk: Math.hypot(n.x - carrier.x, n.y - carrier.y)
      }))
      .sort((a, b) => a.pri - b.pri || a.dGk - b.dGk)
      .map((e) => e.node);

    const pressCandidates = defNodes
      .filter((d) => d.role !== "GK")
      .map((d) => ({
        node: d,
        dGk: Math.hypot(d.x - carrier.x, d.y - carrier.y)
      }))
      .sort((a, b) => a.dGk - b.dGk)
      .map((e) => e.node);

    const maxMarkers = pitch.is5v5 ? 2 : 4;
    const outletPool = gkOutlets.slice(0, Math.min(gkOutlets.length, maxMarkers + 2));
    const usedOutlets = new Set();
    gkMarkMap = {};

    pressCandidates.slice(0, maxMarkers).forEach((marker) => {
      let bestOutlet = null;
      let bestDist = Infinity;
      outletPool.forEach((out) => {
        if (usedOutlets.has(out.uid)) return;
        const dist = Math.hypot(out.x - marker.x, out.y - marker.y);
        if (dist < bestDist) {
          bestDist = dist;
          bestOutlet = out;
        }
      });
      if (!bestOutlet) return;
      usedOutlets.add(bestOutlet.uid);
      const rawTx = bestOutlet.x * 0.84 + carrier.x * 0.16;
      const rawTy = bestOutlet.y * 0.84 + carrier.y * 0.16;
      gkMarkMap[marker.uid] = enforceGkSafeTarget(rawTx, rawTy);
    });
  } else {
    // Limpa mira de interceptação de ticks anteriores
    defNodes.forEach((d) => {
      if (d) d._interceptAim = null;
    });
    const isInterceptableFlight = Boolean(
      pitch.ballMode === "PASS_FLIGHT" && pitch.passState && !pitch.passState.isSafeProtectedPass
    );
    if (isInterceptableFlight) {
      const ps = pitch.passState;
      const flightRanked = defNodes
        .filter((d) => d.role !== "GK" && !d.sentOff && (d.staggerTimer || 0) <= 0)
        .map((d) => {
          const prof = getNodePersonality(d);
          const aim = computeBestInterceptPointOnPass(d, ps, pitch);
          d._interceptAim = aim;
          const endDist = Math.hypot(d.x - (ps.toX ?? ballRefX), (d.y - (ps.toY ?? ballRefY)) * 1.05);
          const cutScore =
            (aim?.canCut ? 10 : 0) +
            (aim?.margin ?? -2) * 3.0 +
            (prof.anticipation || 0.5) * 0.55 +
            (prof.combativeness || 0.5) * 0.25 -
            endDist * 0.04;
          return { uid: d.uid, dist: endDist, cutScore };
        })
        .sort((a, b) => b.cutScore - a.cutScore);
      chaserUid = flightRanked[0]?.uid || null;
      const coverRanked = [...flightRanked]
        .filter((r) => r.uid !== chaserUid)
        .sort((a, b) => a.dist - b.dist);
      coverUid = coverRanked[0]?.uid || null;
      pressSupportUid = coverRanked[1]?.uid || null;
      pitch.chaserUid = chaserUid;
      pitch.challengerUid = chaserUid && flightRanked[0] && flightRanked[0].dist < 10.5 ? chaserUid : null;
    } else {
      // Combatividade e função tática influenciam quem pressiona primeiro o portador!
      const refX = carrier ? carrier.x : ballRefX;
      const refY = carrier ? carrier.y : ballRefY;
      const rankedDefs = defNodes
        .filter((d) => d.role !== "GK" && !d.sentOff && (d.staggerTimer || 0) <= 0)
        .map((d) => {
          const prof = getNodePersonality(d);
          const dTr = d.tacticalRole || d.role;
          const rawDist = pitchVisDist(d.x, d.y, refX, refY);
          const cdPenalty = (d.duelCooldown || 0) > 0 ? 9.5 : 0;
          const combBias = prof.combativeness * 1.8;
          const dmHuntBias =
            dTr === "DM" && refX >= 18 && refX <= 82
              ? 2.0
              : dTr === "CB" && (attIsUser ? refX >= 60 : refX <= 40)
              ? 1.1
              : 0;
          const closeBonus = rawDist <= 6.5 ? 2.4 : 0;
          return {
            uid: d.uid,
            dist: rawDist,
            effDist: rawDist + cdPenalty - combBias - dmHuntBias - closeBonus
          };
        })
        .sort((a, b) => a.effDist - b.effDist);

      chaserUid = rankedDefs[0]?.uid || null;
      coverUid = rankedDefs[1]?.uid || null;
      pressSupportUid = rankedDefs[2]?.uid || null;
      pitch.chaserUid = chaserUid;
      pitch.challengerUid = carrier && chaserUid && rankedDefs[0].dist < 10.5 ? chaserUid : null;
    }
  }

  // Marcação Especial (Scout): seleciona marcador sombra quando o craque rival marcado está sem bola no campo defensivo
  let markedNode = null;
  let shadowMarkUid = null;
  if (!isGkHolding && !pitch.is5v5 && pitch.ballSide === "opp") {
    const markedId = getTactics().markedOppId;
    if (markedId) {
      markedNode = (pitch.oppNodes || []).find((n) => n.role !== "GK" && !n.sentOff && n.player?.id === markedId) || null;
      if (markedNode && carrier?.uid !== markedNode.uid && markedNode.x <= 58) {
        const shadowCand = (pitch.userNodes || [])
          .filter((d) => d.role !== "GK" && !d.sentOff && d.uid !== chaserUid && (d.staggerTimer || 0) <= 0)
          .sort((a, b) => {
            const rolePriA = a.role === "DF" || a.tacticalRole === "DM" ? 0 : 1;
            const rolePriB = b.role === "DF" || b.tacticalRole === "DM" ? 0 : 1;
            const da = Math.hypot(a.x - markedNode.x, a.y - markedNode.y) + rolePriA * 4;
            const db = Math.hypot(b.x - markedNode.x, b.y - markedNode.y) + rolePriB * 4;
            return da - db;
          })[0];
        if (shadowCand) shadowMarkUid = shadowCand.uid;
      }
    }
  }

  // Triângulo de apoio (tabelinha rápida): escolhe o colega MF/FW/WB/AM/WING mais próximo entre 7u e 24u do portador
  if (pitch.ballMode === "CARRIED" && carrier && carrier.role !== "GK") {
    const triCand = (attNodes || [])
      .filter((n) => {
        if (!n || n.uid === carrier.uid || n.role === "GK" || n.sentOff || (n.staggerTimer || 0) > 0) return false;
        const tr = n.tacticalRole || n.role;
        const roleOk = n.role === "MF" || n.role === "FW" || ["WB", "AM", "WING", "CM", "WM", "ST"].includes(tr);
        if (!roleOk) return false;
        const d = pitchVisDist(n.x, n.y, carrier.x, carrier.y);
        return d >= 7 && d <= 24;
      })
      .sort((a, b) => pitchVisDist(a.x, a.y, carrier.x, carrier.y) - pitchVisDist(b.x, b.y, carrier.x, carrier.y))[0];
    pitch.triangleSupportUid = triCand?.uid || null;
  } else {
    pitch.triangleSupportUid = null;
  }

  if (pitch.ballMode === "LOOSE_BALL" && pitch.looseState) {
    const attTeamNodes = attIsUser ? pitch.userNodes : pitch.oppNodes;
    const defTeamNodes = attIsUser ? pitch.oppNodes : pitch.userNodes;
    const recNode = findPitchNode(pitch, pitch.looseState.receiverUid);
    const rankLoose = (list) =>
      list
        .filter((n) => n.role !== "GK" && !n.sentOff && (n.staggerTimer || 0) <= 0)
        .sort((a, b) => {
          const da = Math.hypot(a.x - ballRefX, a.y - ballRefY) - getNodePersonality(a).combativeness * 2.4;
          const db = Math.hypot(b.x - ballRefX, b.y - ballRefY) - getNodePersonality(b).combativeness * 2.4;
          return da - db;
        })[0];
    const bestAtt = (recNode && recNode.role !== "GK" && !recNode.sentOff && (recNode.staggerTimer || 0) <= 0)
      ? recNode
      : rankLoose(attTeamNodes);
    const bestDef = rankLoose(defTeamNodes);
    pitch.looseAttChaserUid = bestAtt?.uid || null;
    pitch.looseDefChaserUid = bestDef?.uid || null;
  } else {
    pitch.looseAttChaserUid = null;
    pitch.looseDefChaserUid = null;
  }

  const assignTeamTargets = (teamNodes, deepestOwnDef, deepestOppDef) => {
    teamNodes.forEach((node) => {
      const aim = computeNodeRoleTarget(
        node,
        pitch,
        carrier,
        chaserUid,
        coverUid,
        deepestOppDef,
        deepestOwnDef,
        isGkHolding,
        gkMarkMap,
        pressSupportUid,
        shadowMarkUid,
        markedNode
      );
      node.targetX = aim.tx;
      node.targetY = aim.ty;
      node.targetSprint = aim.sprint || 0.9;
      const isBallChaser =
        (pitch.ballMode === "PASS_FLIGHT" && pitch.passState?.receiverUid === node.uid) ||
        (pitch.ballMode === "LOOSE_BALL" && (
          pitch.looseState?.receiverUid === node.uid ||
          pitch.looseAttChaserUid === node.uid ||
          pitch.looseDefChaserUid === node.uid
        ));
      if (node.side === "user" && node.role !== "GK" && !pitch.is5v5 && node.uid !== pitch.carrierUid && !isBallChaser) {
        const tac = getTactics();
        if (tac.posture === "defensive") {
          node.targetX = Math.max(10, node.targetX - 7);
        } else if (tac.posture === "offensive" && !(isGkHolding && pitch.ballSide !== "user")) {
          const maxAttackX =
            pitch.ballSide === "user" && (node.role === "FW" || node.tacticalRole === "WING" || node.tacticalRole === "ST")
              ? Math.min(89, Math.max(52, deepestOppDef - 0.6))
              : 90;
          node.targetX = Math.min(maxAttackX, node.targetX + 7);
        }
        if (tac.lane === "wings" && (node.role === "MF" || node.role === "FW")) {
          const sideBias = node.baseY < 48 ? -1 : node.baseY > 52 ? 1 : node.y <= 50 ? -1 : 1;
          const carrierWideSameFlank = Boolean(
            pitch.ballSide === "user" &&
            carrier &&
            carrier.uid !== node.uid &&
            Math.abs(carrier.y - 50) >= 24 &&
            (carrier.y < 50) === (sideBias < 0)
          );
          if (!carrierWideSameFlank) {
            const wingFactor = Math.abs(node.targetY - 50) < 6 ? 0.5 : 1;
            node.targetY = Math.max(10, Math.min(90, node.targetY + sideBias * 6 * wingFactor));
          }
        } else if (tac.lane === "center" && (node.role === "MF" || node.role === "FW")) {
          node.targetY = node.targetY * 0.72 + 50 * 0.28;
        }
      } else if (node.side === "opp" && node.role !== "GK" && !pitch.is5v5 && node.uid !== pitch.carrierUid && !isBallChaser) {
        const oppPost = getOpponentDynamicPosture();
        if (oppPost === "offensive" && !(isGkHolding && pitch.ballSide !== "opp")) {
          const minOppX =
            pitch.ballSide === "opp" && (node.role === "FW" || node.tacticalRole === "WING" || node.tacticalRole === "ST")
              ? Math.max(11, Math.min(48, deepestOppDef + 0.6))
              : 10;
          node.targetX = Math.max(minOppX, node.targetX - 5);
        } else if (oppPost === "defensive") node.targetX = Math.min(90, node.targetX + 5);
      }

      // Garantia final: enquanto um goleiro segura a bola, nenhum marcador entra na área ou cola nele
      if (isGkHolding && node.role !== "GK" && node.side !== pitch.ballSide) {
        const safe = enforceGkSafeTarget(node.targetX, node.targetY);
        node.targetX = safe.tx;
        node.targetY = safe.ty;
      }
    });
  };

  assignTeamTargets(pitch.userNodes, userBackLine, oppBackLine);
  assignTeamTargets(pitch.oppNodes, oppBackLine, userBackLine);
}

function spawnPitchVfx(pitch, kind, x, y, opts = null) {
  if (!pitch || typeof document === "undefined" || (typeof state !== "undefined" && state.simSpeed === 4)) return;
  let layer = document.getElementById("pitch-vfx-layer");
  if (!layer) {
    const world = document.getElementById("live-pitch-world") || document.querySelector(".pitch-world");
    if (!world || typeof document.createElement !== "function" || typeof world.appendChild !== "function") return;
    layer = document.createElement("div");
    layer.id = "pitch-vfx-layer";
    layer.className = "pitch-vfx-layer";
    layer.setAttribute("aria-hidden", "true");
    world.appendChild(layer);
  }
  const poolSize = 12;
  if (!Array.isArray(pitch._vfxPool)) pitch._vfxPool = [];
  let el = null;
  if (pitch._vfxPool.length < poolSize) {
    el = document.createElement("div");
    el.className = "pitch-vfx-pop";
    layer.appendChild(el);
    pitch._vfxPool.push(el);
  } else {
    const idx = (pitch._vfxCursor || 0) % poolSize;
    pitch._vfxCursor = idx + 1;
    el = pitch._vfxPool[idx];
    if (!el || !el.parentNode) {
      el = document.createElement("div");
      el.className = "pitch-vfx-pop";
      layer.appendChild(el);
      pitch._vfxPool[idx] = el;
    }
  }
  const vfxCls =
    kind === "kick"
      ? opts?.big
        ? "vfx-kick-big"
        : "vfx-kick"
      : kind === "tackle"
      ? "vfx-tackle"
      : kind === "slide_turf"
      ? "vfx-slide-turf"
      : kind === "steal_poke"
      ? "vfx-steal-poke"
      : kind === "save"
      ? "vfx-save"
      : "vfx-dust";
  el.style.left = `${mapPitchX(pitch, x).toFixed(1)}%`;
  el.style.top = `${mapPitchY(pitch, y).toFixed(1)}%`;
  if (opts?.color && typeof el.style.setProperty === "function") {
    el.style.setProperty("--vfx-color", opts.color);
  }
  const altFire = !el._altFire;
  el._altFire = altFire;
  el.className = `pitch-vfx-pop ${vfxCls} ${altFire ? "is-firing-b" : "is-firing"}`;
}

function triggerPitchCameraFx(pitch, kind, customDur = null) {
  if (!pitch || (typeof state !== "undefined" && state.simSpeed === 4)) return;
  const dur = customDur || (kind === "shake-goal" ? 340 : kind === "zoom-punch" ? 440 : kind === "clash-rumble" ? 1250 : 210);
  const now = performance.now();
  if (pitch.camFx && pitch.camFx.kind === "shake-goal" && now - pitch.camFx.start < pitch.camFx.duration) return;
  pitch.camFx = { kind, start: now, duration: dur };
}

function showMatchSubBoard(pitch, side, inPlayer, outPlayer, minute, teamLabel) {
  if (!pitch || typeof document === "undefined" || (typeof state !== "undefined" && state.simSpeed === 4)) return;
  const boardEl = document.getElementById("pitch-sub-board");
  if (!boardEl) return;
  const inName = inPlayer?.name || "Reserva";
  const outName = outPlayer?.name || "Titular";
  const inSprite = typeof getPlayerFormSprite === "function" ? getPlayerFormSprite(inPlayer, inPlayer?.pos || "MF") : (inPlayer?.sprite || "");
  const outSprite = typeof getPlayerFormSprite === "function" ? getPlayerFormSprite(outPlayer, outPlayer?.pos || "MF") : (outPlayer?.sprite || "");
  const safeSide = side === "opp" ? "is-opp" : "is-user";
  const safeTeam = typeof escapeHtml === "function" ? escapeHtml(teamLabel || (side === "opp" ? pitch.oppTeamName || "Rival" : "Time")) : (teamLabel || "Time");
  const safeIn = typeof escapeHtml === "function" ? escapeHtml(inName) : inName;
  const safeOut = typeof escapeHtml === "function" ? escapeHtml(outName) : outName;

  boardEl.className = `pitch-sub-board ${safeSide} is-visible`;
  boardEl.innerHTML = `
    <div class="sub-board-head">
      <span>🔄 SUBSTITUIÇÃO • ${minute}' • ${safeTeam}</span>
    </div>
    <div class="sub-board-rows">
      <div class="sub-board-row is-in">
        <span class="sub-board-arrow">▲</span>
        ${inSprite ? `<img src="${inSprite}" alt="" />` : ""}
        <strong>${safeIn}</strong>
      </div>
      <div class="sub-board-row is-out">
        <span class="sub-board-arrow">▼</span>
        ${outSprite ? `<img src="${outSprite}" alt="" />` : ""}
        <span>${safeOut}</span>
      </div>
    </div>
  `;
  boardEl.style.display = "block";
  if (pitch._subBoardTimer) clearTimeout(pitch._subBoardTimer);
  const durMs = typeof state !== "undefined" && state.simSpeed === 2 ? 1200 : 2500;
  pitch._subBoardTimer = setTimeout(() => {
    boardEl.classList.remove("is-visible");
    boardEl.style.display = "none";
    pitch._subBoardTimer = null;
  }, durMs);
}

function resolveElemPalette(element = "Montanha", moveName = "") {
  const name = String(moveName || "").toLowerCase();
  const elem = String(element || "Montanha")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  if (/(sombri|dimensional|treva|negra|shadow|dark|demônio|demonio)/i.test(name)) {
    return { primary: "#c084fc", secondary: "#4f46e5", core: "#f3e8ff", elem };
  }
  if (/(fantasma|deus|justiça|justica|majin|solar|ouro|dourad)/i.test(name)) {
    return { primary: "#fde047", secondary: "#f59e0b", core: "#fffbeb", elem };
  }
  if (elem === "fogo") return { primary: "#fb923c", secondary: "#ef4444", core: "#fef08a", elem };
  if (elem === "vento") return { primary: "#38bdf8", secondary: "#0284c7", core: "#e0f2fe", elem };
  if (elem === "floresta") return { primary: "#4ade80", secondary: "#a855f7", core: "#dcfce7", elem };
  return { primary: "#fde047", secondary: "#f59e0b", core: "#fffbeb", elem };
}

function resolveGkTechVisual(moveName, element = "Montanha") {
  const name = String(moveName || "").toLowerCase();
  let style = "AURA";
  if (/(mão|mao|punho|garra|palma|hand|fist|knuckle|majin|demônio|demonio|fantasma|deus|justiça|justica|dimensional)/i.test(name)) {
    style = "HAND";
  } else if (/(tornado|redemoinho|vórtice|vortice|buraco|espiral|ciclone|tempestade|storm|vortex|wormhole|nevasca|gelo)/i.test(name)) {
    style = "VORTEX";
  } else if (/(muralha|escudo|barreira|parede|torre|\brede\b|gaiola|coliseu|defesa|wall|shield|guard|iron|ferro|montanha|rocha)/i.test(name)) {
    style = "SHIELD";
  }
  const pal = resolveElemPalette(element, moveName);
  return { style, primary: pal.primary, secondary: pal.secondary, core: pal.core, elem: pal.elem };
}

function buildGkTechFxSVG(fx) {
  const p = fx.primary || "#fde047";
  const s = fx.secondary || "#f59e0b";
  const c = fx.core || "#fffbeb";
  const sc = fx.shotColor || "#f97316";
  const phase = fx.phase || "SAVE_WIN";
  const elem = ["fogo", "vento", "floresta", "montanha"].includes(fx.elem) ? fx.elem : "montanha";
  const shotSpecial = fx.shotSpecial !== false;
  const defSpecial = fx.defSpecial !== false;

  if (phase === "CLASH") {
    if (!defSpecial && !shotSpecial) {
      return `<svg viewBox="0 0 120 120" class="gk-tech-svg fx-clash fx-neutral" aria-hidden="true">
      <circle cx="60" cy="60" r="34" fill="#f8fafc" opacity="0.14"/>
      <circle class="clash-ring-inner" cx="60" cy="60" r="24" fill="none" stroke="#f8fafc" stroke-width="2.0" stroke-dasharray="10 7" opacity="0.82"/>
      <path d="M24 44 L44 54 M24 76 L44 66 M96 44 L76 54 M96 76 L76 66" fill="none" stroke="#f8fafc" stroke-width="2.4" stroke-linecap="round" opacity="0.78"/>
      <circle class="clash-core-pulse" cx="60" cy="60" r="10" fill="#ffffff" opacity="0.82"/>
    </svg>`;
    }
    let elemAura = "";
    if (!defSpecial) {
      elemAura = `<circle cx="60" cy="60" r="36" fill="#f8fafc" opacity="0.10"/>
      <circle class="clash-ring-inner" cx="60" cy="60" r="26" fill="none" stroke="#f8fafc" stroke-width="2.0" stroke-dasharray="8 6" opacity="0.76"/>
      <path d="M20 46 L42 56 M20 74 L42 64" fill="none" stroke="#f8fafc" stroke-width="2.2" stroke-linecap="round" opacity="0.72"/>`;
    } else if (elem === "fogo") {
      elemAura = `<circle cx="60" cy="60" r="46" fill="${s}" opacity="0.24"/>
      <path class="elem-flame-flare" d="M60 6 L68 24 L84 14 L78 34 L98 28 L86 48 L108 54 L88 64 L104 82 L82 78 L88 100 L68 88 L60 112 L52 88 L32 100 L38 78 L16 82 L32 64 L12 54 L34 48 L22 28 L42 34 L36 14 L52 24 Z" fill="${p}" opacity="0.34" stroke="${c}" stroke-width="1.2"/>
      <circle class="clash-ring-outer" cx="60" cy="60" r="38" fill="none" stroke="${p}" stroke-width="3.0" stroke-dasharray="16 6" opacity="0.92"/>
      <path d="M12 36 L30 46 L24 55 L46 58" fill="none" stroke="${p}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M16 86 L34 72 L28 64 L49 62" fill="none" stroke="${c}" stroke-width="3.0" stroke-linecap="round" stroke-linejoin="round"/>`;
    } else if (elem === "vento") {
      elemAura = `<circle cx="60" cy="60" r="44" fill="${s}" opacity="0.18"/>
      <g class="elem-wind-blades">
        <path d="M60 12 A48 48 0 0 1 106 52 L92 50 A34 34 0 0 0 58 24 Z" fill="${p}" opacity="0.82"/>
        <path d="M104 80 A48 48 0 0 1 42 106 L48 92 A34 34 0 0 0 92 74 Z" fill="${c}" opacity="0.86"/>
        <path d="M18 68 A48 48 0 0 1 46 16 L50 28 A34 34 0 0 0 30 66 Z" fill="${p}" opacity="0.78"/>
      </g>
      <circle class="clash-ring-inner" cx="60" cy="60" r="31" fill="none" stroke="${c}" stroke-width="2.2" stroke-dasharray="12 5" opacity="0.96"/>
      <path d="M14 40 Q32 48 46 56" fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M14 78 Q34 70 48 64" fill="none" stroke="${p}" stroke-width="2.8" stroke-linecap="round"/>`;
    } else if (elem === "floresta") {
      elemAura = `<circle cx="60" cy="60" r="45" fill="${s}" opacity="0.22"/>
      <g class="elem-forest-spiral">
        <path d="M60 18 C82 18 98 34 94 56 C90 76 72 88 54 84 C36 80 26 62 32 46 C38 30 56 26 68 36" fill="none" stroke="${p}" stroke-width="3.2" stroke-linecap="round" opacity="0.9"/>
        <path d="M22 30 Q40 42 48 54" fill="none" stroke="${s}" stroke-width="3.0" stroke-linecap="round"/>
        <path d="M20 88 Q38 76 48 66" fill="none" stroke="${p}" stroke-width="3.0" stroke-linecap="round"/>
        <path d="M56 12 Q62 30 58 46" fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M64 108 Q58 90 62 74" fill="none" stroke="${s}" stroke-width="2.6" stroke-linecap="round"/>
      </g>
      <circle class="clash-ring-inner" cx="60" cy="60" r="28" fill="none" stroke="${c}" stroke-width="2.0" stroke-dasharray="6 6" opacity="0.92"/>`;
    } else {
      elemAura = `<circle cx="60" cy="60" r="46" fill="${s}" opacity="0.20"/>
      <g class="elem-mountain-prism">
        <polygon points="60,10 100,32 100,88 60,110 20,88 20,32" fill="${s}" fill-opacity="0.16" stroke="${p}" stroke-width="3.0"/>
        <polygon points="60,24 88,40 88,80 60,96 32,80 32,40" fill="none" stroke="${c}" stroke-width="2.0" stroke-dasharray="10 6" opacity="0.9"/>
      </g>
      <path d="M10 38 L29 46 L23 54 L46 58" fill="none" stroke="${p}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M14 84 L32 72 L28 65 L49 62" fill="none" stroke="${p}" stroke-width="3.0" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M36 10 L46 30 L39 36 L54 48" fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;
    }
    const shotLayer = shotSpecial
      ? `<path d="M110 34 L88 45 L95 53 L72 58" fill="none" stroke="${sc}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M108 86 L86 73 L91 65 L71 62" fill="none" stroke="${sc}" stroke-width="3.0" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M84 12 L74 32 L80 38 L66 49" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      <circle class="clash-core-pulse" cx="60" cy="60" r="14" fill="${c}" opacity="0.88"/>
      <circle cx="60" cy="60" r="21" fill="none" stroke="${sc}" stroke-width="2" opacity="0.78"/>`
      : `<path d="M98 44 L76 54 M98 76 L76 66 M84 26 L68 46" fill="none" stroke="#f8fafc" stroke-width="2.2" stroke-linecap="round" opacity="0.72"/>
      <circle class="clash-core-pulse" cx="60" cy="60" r="13" fill="${defSpecial ? c : "#ffffff"}" opacity="0.86"/>
      <circle cx="60" cy="60" r="19" fill="none" stroke="#f8fafc" stroke-width="1.8" opacity="0.65"/>`;
    const clashClass = defSpecial ? `fx-elem-${elem}` : "fx-neutral";
    return `<svg viewBox="0 0 120 120" class="gk-tech-svg fx-clash ${clashClass}" aria-hidden="true">
      ${elemAura}
      ${shotLayer}
    </svg>`;
  }

  if (phase === "SHATTER") {
    return `<svg viewBox="0 0 120 120" class="gk-tech-svg fx-shatter fx-elem-${elem}" aria-hidden="true">
      <circle cx="60" cy="60" r="18" fill="#ffffff" opacity="0.95"/>
      <circle cx="60" cy="60" r="34" fill="${s}" opacity="0.34"/>
      <polygon points="58,8 66,30 52,26" fill="${p}" stroke="${c}" stroke-width="1.2"/>
      <polygon points="102,28 84,48 79,36" fill="${p}" stroke="${c}" stroke-width="1.2"/>
      <polygon points="108,76 82,70 90,60" fill="${p}" stroke="${c}" stroke-width="1.2"/>
      <polygon points="62,112 56,88 70,92" fill="${p}" stroke="${c}" stroke-width="1.2"/>
      <polygon points="18,90 36,72 42,84" fill="${p}" stroke="${c}" stroke-width="1.2"/>
      <polygon points="14,38 40,46 31,56" fill="${p}" stroke="${c}" stroke-width="1.2"/>
      <path d="M60 60 L14 14 M60 60 L108 16 M60 60 L108 106 M60 60 L12 104" stroke="${c}" stroke-width="3.2" stroke-linecap="round"/>
    </svg>`;
  }

  return `<svg viewBox="0 0 120 120" class="gk-tech-svg fx-save-win fx-elem-${elem}" aria-hidden="true">
    <circle cx="60" cy="60" r="44" fill="${s}" opacity="0.22"/>
    <circle cx="60" cy="60" r="36" fill="none" stroke="${p}" stroke-width="4.2" opacity="0.95"/>
    <circle cx="60" cy="60" r="24" fill="none" stroke="${c}" stroke-width="2.4" opacity="0.88"/>
    <path d="M60 6 L64 26 M60 114 L56 94 M6 60 L26 56 M114 60 L94 64 M22 22 L37 35 M98 22 L83 35 M22 98 L37 85 M98 98 L83 85" stroke="${p}" stroke-width="3.0" stroke-linecap="round"/>
    <circle cx="60" cy="60" r="14" fill="${c}" opacity="0.58"/>
  </svg>`;
}

function triggerGkClashFx(pitch, gkNode, moveName, shotElem = "Fogo", durationMs = 1350, opts = {}) {
  if (!pitch || !gkNode || (typeof state !== "undefined" && state.simSpeed === 4)) return;
  const shotSpecial = opts.shotSpecial !== undefined ? Boolean(opts.shotSpecial) : true;
  const defSpecial = opts.defSpecial !== undefined ? Boolean(opts.defSpecial) : true;
  const gkPal = resolveElemPalette(gkNode.player?.element, moveName);
  const shotPal = resolveElemPalette(shotElem, "");
  pitch.gkTechFx = {
    x: gkNode.x,
    y: gkNode.y,
    facingLeft: Boolean(gkNode._facingLeft),
    phase: "CLASH",
    elem: gkPal.elem,
    shotSpecial,
    defSpecial,
    style: resolveGkTechVisual(moveName, gkNode.player?.element).style,
    primary: gkPal.primary,
    secondary: gkPal.secondary,
    core: gkPal.core,
    shotColor: shotSpecial ? shotPal.primary : "#f8fafc",
    key: `CLASH|${gkPal.elem}|${defSpecial ? 1 : 0}|${shotSpecial ? 1 : 0}|${gkPal.primary}|${shotSpecial ? shotPal.primary : "neutral"}`,
    start: performance.now(),
    duration: durationMs
  };
}

function triggerGkBreakFx(pitch, gkNode, moveName) {
  if (!pitch || !gkNode || (typeof state !== "undefined" && state.simSpeed === 4)) return;
  const gkPal = resolveElemPalette(gkNode.player?.element, moveName);
  pitch.gkTechFx = {
    x: gkNode.x,
    y: gkNode.y,
    facingLeft: Boolean(gkNode._facingLeft),
    phase: "SHATTER",
    elem: gkPal.elem,
    style: "SHATTER",
    primary: gkPal.primary,
    secondary: gkPal.secondary,
    core: gkPal.core,
    shotColor: "#ffffff",
    key: `SHATTER|${gkPal.elem}|${gkPal.primary}`,
    start: performance.now(),
    duration: 540
  };
}

function triggerGkSaveWinFx(pitch, gkNode, moveName) {
  if (!pitch || !gkNode || (typeof state !== "undefined" && state.simSpeed === 4)) return;
  const gkPal = resolveElemPalette(gkNode.player?.element, moveName);
  pitch.gkTechFx = {
    x: gkNode.x,
    y: gkNode.y,
    facingLeft: Boolean(gkNode._facingLeft),
    phase: "SAVE_WIN",
    elem: gkPal.elem,
    style: "SAVE_WIN",
    primary: gkPal.primary,
    secondary: gkPal.secondary,
    core: gkPal.core,
    shotColor: gkPal.core,
    key: `SAVE_WIN|${gkPal.elem}|${gkPal.primary}`,
    start: performance.now(),
    duration: 580
  };
}

function triggerGkTechniqueFx(pitch, node, moveName, opts = {}) {
  if (!pitch || !node || !moveName || (typeof state !== "undefined" && state.simSpeed === 4)) return;
  const gkPal = resolveElemPalette(node.player?.element, moveName);
  pitch.gkTechFx = {
    x: node.x,
    y: node.y,
    facingLeft: Boolean(node._facingLeft),
    phase: "SAVE_WIN",
    elem: gkPal.elem,
    style: "SAVE_WIN",
    primary: gkPal.primary,
    secondary: gkPal.secondary,
    core: gkPal.core,
    shotColor: gkPal.core,
    key: `SAVE_WIN|${gkPal.elem}|${gkPal.primary}`,
    start: performance.now(),
    duration: opts.duration || (typeof state !== "undefined" && state.simSpeed === 2 ? 380 : 620)
  };
}

function showPitchBadge(pitch, x, y, text, cls = "badge-pass", durationMs = 750, iconCat = null) {
  if (!pitch) return;
  const keepFloat =
    cls === "badge-goal" ||
    cls === "badge-keshin" ||
    /GOOOL|IMPEDIMENTO|CONTRA-ATAQUE|ESCANTEIO|FALTA|CART[ÃA]O|EXPULSO|P[ÊE]NALTI|TIRO LIVRE/i.test(String(text || ""));
  if (!keepFloat) return;
  pitch.floatBadge = {
    x: Math.max(12, Math.min(88, x)),
    y: Math.max(18, Math.min(86, y)),
    text,
    iconCat,
    cls,
    until: performance.now() + durationMs
  };
}

function showNodeBadge(pitch, uid, text, cls = "badge-dribble", durationMs = 1450, iconCat = null) {
  if (!pitch || !uid) return;
  const rawText = String(text || "").trim();
  if (/^Defesa sem t[eé]cnica|^Bloqueio sem t[eé]cnica|^Defesa Direta$|^Bloqueio de Corpo$/i.test(rawText)) return;
  const isNoisy = /^(Avançou(?:\s*\(Sem|$)|Roubou \(Sem|Perdeu a bola|Abafado|Saída de Bola|De Primeira|Passe p\/|Virada de Jogo|⚡ Dash|⚡ Tabela|Cruzamento|Recuperou|Interceptou|Interceptado|Adiantou|Alcançado|Passe Forte|Ganhou no Alto|Passou pelo Goleiro|Pegou com as mãos|Saída Corajosa|Saída pelo Alto|⚡ Arranque|⚡ Recuperação|💢 Ignorou|😤 Segurou|Falta marcada|★ Passe do Cap|⚡ Avançou|✨ De Primeira)/i.test(rawText);
  if (isNoisy) return;
  const cleanText = rawText.replace(/^(Defendeu|Bloqueou|Roubou|Avançou|GOOOL!)\s*•\s*/i, "").trim();
  if (!cleanText) return;
  const finalDuration =
    iconCat === "GK" || iconCat === "SH" || iconCat === "DF" || iconCat === "OF"
      ? Math.max(durationMs, 1550)
      : durationMs;
  if (!pitch.nodeBadges) pitch.nodeBadges = {};
  const scaled =
    state.simSpeed === 4 ? Math.min(340, finalDuration) : state.simSpeed === 2 ? Math.round(finalDuration * 0.5) : finalDuration;
  pitch.nodeBadges[uid] = {
    text: cleanText,
    iconCat,
    cls,
    until: performance.now() + scaled
  };
}

function syncNodeBadgesDOM(pitch, now) {
  if (!pitch) return;
  const allNodes = [...pitch.userNodes, ...pitch.oppNodes];
  allNodes.forEach((node) => {
    const badgeEl = document.getElementById(`pbadge-${node.uid}`);
    if (!badgeEl) return;
    const nb = pitch.nodeBadges ? pitch.nodeBadges[node.uid] : null;
    if (nb && now < nb.until) {
      const visNx = mapPitchX(pitch, node.x);
      const visNy = mapPitchY(pitch, node.y);
      const edgeCls = [
        visNy < 25 ? "pos-below" : "",
        visNx < 22 ? "pos-left" : visNx > 78 ? "pos-right" : ""
      ]
        .filter(Boolean)
        .join(" ");
      const nextClass = `pitch-token-action-badge ${nb.cls} ${edgeCls} is-visible`;
      if (badgeEl.className !== nextClass) badgeEl.className = nextClass;
      const rKey = `${nb.iconCat || ""}|${nb.text}`;
      if (badgeEl.dataset.renderKey !== rKey) {
        badgeEl.dataset.renderKey = rKey;
        const iconHTML = nb.iconCat ? renderPitchIconTag(nb.iconCat, "badge-move-icon") : "";
        badgeEl.innerHTML = `${iconHTML}<span>${nb.text}</span>`;
      }
    } else {
      if (badgeEl.className !== "pitch-token-action-badge") {
        badgeEl.className = "pitch-token-action-badge";
      }
    }
  });
}

function startBallFlight(pitch, fromX, fromY, toX, toY, durationMs, arcHeight = 2.6, kind = "PASS", trailColor = "#4ade80", opts = null) {
  if (!pitch) return;
  const now = performance.now();
  const dur = Math.max(55, durationMs);
  const isShot = kind === "SHOT" || kind === "GOAL";
  const hasExplicitPeakZ = typeof opts?.peakZ === "number" && opts.peakZ >= 0;
  // Disparo direto reto sem arco para chutes a gol
  const actualArc = isShot || kind === "CONTROL" || hasExplicitPeakZ ? 0 : arcHeight;
  const linearShot = Boolean(opts?.linear);
  pitch.ballFlight = {
    fromX,
    fromY,
    toX,
    toY,
    start: now,
    duration: dur,
    arcHeight: actualArc,
    kind,
    linear: linearShot,
    isSpecial: Boolean(opts?.isSpecial),
    elem: opts?.elem || null,
    followUid: opts?.followUid || null,
    fromZ: typeof opts?.fromZ === "number" ? opts.fromZ : null,
    toZ: typeof opts?.toZ === "number" ? opts.toZ : null,
    peakZ: hasExplicitPeakZ ? opts.peakZ : null,
    bounceAt: typeof opts?.bounceAt === "number" ? opts.bounceAt : null,
    bounceHeight: typeof opts?.bounceHeight === "number" ? opts.bounceHeight : null,
    horzEasePow: typeof opts?.horzEasePow === "number" ? opts.horzEasePow : null
  };
  if (kind !== "CONTROL" && trailColor) {
    const trailFromX = typeof opts?.trailOriginX === "number" ? opts.trailOriginX : fromX;
    const trailFromY = typeof opts?.trailOriginY === "number" ? opts.trailOriginY : fromY;
    const trailPeakZ = hasExplicitPeakZ ? opts.peakZ : 0;
    pitch.passTrail = {
      fromX: trailFromX,
      fromY: trailFromY,
      toX,
      toY,
      curX: fromX,
      curY: fromY,
      peakZ: trailPeakZ,
      bounceAt: typeof opts?.bounceAt === "number" ? opts.bounceAt : null,
      bounceHeight: typeof opts?.bounceHeight === "number" ? opts.bounceHeight : null,
      horzEasePow: typeof opts?.horzEasePow === "number" ? opts.horzEasePow : null,
      isAerial: trailPeakZ > 0.35,
      progress: 0,
      frozenPathD: null,
      isShot: Boolean(isShot),
      color: trailColor,
      start: now,
      flightDuration: dur,
      fadeUntil: now + dur + 460
    };
  }
}

function getSpeedMultiplier() {
  if (state.simSpeed === 4) return 6.4;
  if (state.simSpeed === 2) return 1.85;
  return 0.80;
}

function refreshPitchTokenChibiDOM(node, pitch, oppTeam = null) {
  if (!node || typeof document === "undefined") return;
  const tokEl = document.getElementById(`pnode-${node.uid}`);
  if (!tokEl) return;
  const dynSprite = typeof resolveDynamicNodeSprite === "function" ? resolveDynamicNodeSprite(node, pitch) : (node.player?.sprite || "");
  node._renderedSprite = dynSprite;
  const avEl = tokEl.querySelector(".pitch-token-avatar");
  const nmEl = tokEl.querySelector(".pitch-token-name");
  const shortName = (node.player?.name || node.label || "").split(" ").slice(-1)[0];
  if (avEl) {
    const cachedCrop = typeof HEAD_NORM_CACHE !== "undefined" ? HEAD_NORM_CACHE.get(dynSprite) : null;
    avEl.src = cachedCrop || dynSprite;
    avEl.alt = shortName;
    if (typeof applyChibiHeadNormalization === "function") applyChibiHeadNormalization(avEl, dynSprite);
  }
  if (nmEl) nmEl.textContent = shortName;

  if (typeof resolvePlayerChibiProfile === "function" && typeof buildChibiBodySVG === "function") {
    const teamRef = oppTeam || (typeof state !== "undefined" ? state.tournament?.stages?.[state.tournament?.stageIndex]?.oppTeam : null) || { name: pitch?.oppTeamName || "" };
    const chibi = resolvePlayerChibiProfile(node.player, node.role, node.side, teamRef);
    tokEl.classList.remove(
      "build-small", "build-normal", "build-tall", "build-heavy",
      "is-gk", "has-cape",
      "elem-fogo", "elem-vento", "elem-floresta", "elem-montanha"
    );
    tokEl.classList.add("has-chibi-body", `build-${chibi.build}`);
    if (chibi.isGk) tokEl.classList.add("is-gk");
    if (chibi.hasCape) tokEl.classList.add("has-cape");
    if (chibi.elemSlug) tokEl.classList.add(`elem-${chibi.elemSlug}`);

    const bodyGroup = tokEl.querySelector(".pitch-chibi-body-group");
    if (bodyGroup) {
      const oldSvg = bodyGroup.querySelector(".pitch-chibi-svg");
      const tmp = document.createElement("div");
      tmp.innerHTML = buildChibiBodySVG(chibi);
      const nextSvg = tmp.firstElementChild;
      if (nextSvg) {
        if (oldSvg) oldSvg.replaceWith(nextSvg);
        else bodyGroup.appendChild(nextSvg);
      }
    }
  }
  node._lastPose = "";
  const stamBar = tokEl.querySelector(".pitch-token-stamina-fill");
  if (stamBar) {
    const stamTh = typeof getStaminaBandThresholds === "function" ? getStaminaBandThresholds() : { green: 70, red: 45 };
    const stVal = Math.round(node.stamina ?? 100);
    stamBar.style.width = `${stVal}%`;
    stamBar.style.backgroundColor = stVal >= stamTh.green ? "#4ade80" : stVal >= stamTh.red ? "#facc15" : "#ef4444";
  }
}

function refreshAllLivePitchChibiKits(pitch, oppTeam) {
  if (!pitch || typeof refreshPitchTokenChibiDOM !== "function") return;
  [...(pitch.userNodes || []), ...(pitch.oppNodes || [])].forEach((n) => {
    if (n && !n.sentOff) refreshPitchTokenChibiDOM(n, pitch, oppTeam);
  });
}

function resolveDynamicNodeSprite(node, pitch) {
  const p = node?.player;
  if (!p) return "";
  const fs = p.formSprites;
  if (fs && fs.ATK && fs.DEF) {
    const isUser = node.side === "user";
    const dir = isUser ? 1 : -1;
    const inAtkHalf = isUser ? node.x >= 47 : node.x <= 53;
    const hasBall = pitch && (pitch.carrierUid === node.uid || pitch.dashFx?.uid === node.uid);
    const teamAttacking = pitch && pitch.ballSide === node.side;
    if (hasBall || (teamAttacking && (inAtkHalf || node.role === "FW" || (node.vx || 0) * dir > 2.0))) {
      return fs.ATK;
    }
    if (!teamAttacking || !inAtkHalf) {
      return fs.DEF;
    }
  }
  return getPlayerFormSprite(p, node.role);
}

function renderPitchDOMFrame(pitch, st, now) {
  // 1) Animações de dash (drible: Z, giro 360°, espectro duplo, explosão) e repulsão da onda de choque
  if (pitch.dashFx) {
    const df = pitch.dashFx;
    const dNode = findPitchNode(pitch, df.uid);
    const t = Math.min(1, Math.max(0, (now - df.start) / df.duration));
    let curX;
    let curY;
    if (df.style === "Z_DASH" && Array.isArray(df.waypoints) && df.waypoints.length >= 4) {
      const segCount = df.waypoints.length - 1;
      const scaled = t * segCount;
      const segIdx = Math.min(segCount - 1, Math.floor(scaled));
      const localT = scaled - segIdx;
      const localEased = localT * (2 - localT);
      const a = df.waypoints[segIdx];
      const b = df.waypoints[segIdx + 1];
      curX = a.x + (b.x - a.x) * localEased;
      curY = a.y + (b.y - a.y) * localEased;
    } else if ((df.style === "SPIN" || df.style === "PHANTOM_SPLIT") && Number.isFinite(df.ctrlX) && typeof evalQuadraticBezier === "function") {
      const eased = 1 - Math.pow(1 - t, 2.2);
      const pt = evalQuadraticBezier(df.fromX, df.fromY, df.ctrlX, df.ctrlY, df.toX, df.toY, eased);
      curX = pt.x;
      curY = pt.y;
    } else {
      const eased = 1 - Math.pow(1 - t, 3);
      curX = df.fromX + (df.toX - df.fromX) * eased;
      curY = df.fromY + (df.toY - df.fromY) * eased;
    }
    if (dNode) {
      dNode.x = curX;
      dNode.y = curY;
      if (!df.freeBall) {
        const dFoot = getNodeFootPos(pitch, dNode, { neutral: true });
        pitch.ballX = dFoot.x;
        pitch.ballY = dFoot.y;
      }
      if (pitch.passTrail && pitch.passTrail.isDash) {
        pitch.passTrail.curX = dNode.x;
        pitch.passTrail.curY = dNode.y;
        pitch.passTrail.progress = t;
        pitch.passTrail.u = t;
        pitch.passTrail.fadeUntil = Math.max(pitch.passTrail.fadeUntil, now + 380);
      }
    }
    if (t >= 1) pitch.dashFx = null;
  }

  if (pitch.pushTweens && pitch.pushTweens.length > 0) {
    pitch.pushTweens = pitch.pushTweens.filter((pt) => {
      if (!pt || !pt.node) return false;
      const t = Math.min(1, Math.max(0, (now - pt.start) / pt.duration));
      const eased = 1 - Math.pow(1 - t, 2.5);
      pt.node.x = pt.fromX + (pt.toX - pt.fromX) * eased;
      pt.node.y = pt.fromY + (pt.toY - pt.fromY) * eased;
      return t < 1;
    });
  }

  if (pitch.interceptTweens && pitch.interceptTweens.length > 0) {
    pitch.interceptTweens = pitch.interceptTweens.filter((tw) => {
      const t = Math.min(1, Math.max(0, (now - tw.start) / tw.duration));
      const eased = 1 - Math.pow(1 - t, 2.4);
      tw.node.x = tw.fromX + (tw.toX - tw.fromX) * eased;
      tw.node.y = tw.fromY + (tw.toY - tw.fromY) * eased;
      return t < 1;
    });
  }

  if (pitch.slideTweens && pitch.slideTweens.length > 0) {
    pitch.slideTweens = pitch.slideTweens.filter((tw) => {
      if (!tw || !tw.node) return false;
      const t = Math.min(1, Math.max(0, (now - tw.start) / tw.duration));
      const eased = 1 - Math.pow(1 - t, 2.45);
      tw.node.x = tw.fromX + (tw.toX - tw.fromX) * eased;
      tw.node.y = tw.fromY + (tw.toY - tw.fromY) * eased;
      const rawSlideDx = tw.toX - tw.fromX;
      if (Math.abs(rawSlideDx) > 0.1) {
        tw.node._facingLeft = pitch.sidesSwapped ? rawSlideDx > 0 : rawSlideDx < 0;
      }
      if (state.simSpeed === 1 && t < 0.86 && now - (tw.lastTurfAt || 0) >= 52) {
        tw.lastTurfAt = now;
        spawnPitchVfx(pitch, "slide_turf", tw.node.x, tw.node.y + 0.55);
      }
      tw.node._slidingActive = t < 1;
      return t < 1;
    });
  }

  const activeDashUid = pitch.dashFx ? pitch.dashFx.uid : null;
  const simClock = pitch.simTime || 0;
  const frameDt = Math.max(0.008, Math.min(0.06, (now - (pitch._lastRenderNow || now)) / 1000));
  pitch._lastRenderNow = now;
  const betaOn = true;
  const activeCoopFreeze = betaOn && pitch.coopFreeze && now < pitch.coopFreeze.start + pitch.coopFreeze.duration ? pitch.coopFreeze : null;
  if (!activeCoopFreeze && pitch.coopFreeze) pitch.coopFreeze = null;
  const coopStarSet = activeCoopFreeze
    ? new Set([
        activeCoopFreeze.shooterUid,
        ...(activeCoopFreeze.partnerUids || []),
        ...(activeCoopFreeze.extraStarUids || [])
      ])
    : null;
  const pitchFieldEl = document.getElementById("live-pitch-world") || document.querySelector(".pitch-world");
  if (pitchFieldEl) {
    const freezeCat = activeCoopFreeze ? String(activeCoopFreeze.cat || "SH").toUpperCase() : "";
    pitchFieldEl.classList.toggle("is-coop-freeze", Boolean(activeCoopFreeze));
    pitchFieldEl.classList.toggle("is-coop-cat-OF", freezeCat === "OF");
    pitchFieldEl.classList.toggle("is-coop-cat-DF", freezeCat === "DF");
    pitchFieldEl.classList.toggle("is-coop-cat-GK", freezeCat === "GK");
  }
  const coopBannerEl = document.getElementById("pitch-coop-banner");
  if (coopBannerEl) {
    if (activeCoopFreeze && !activeCoopFreeze.noBanner) {
      const elemSlug = String(activeCoopFreeze.elem || "Fogo")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
      const catTag = String(activeCoopFreeze.cat || "SH").toUpperCase();
      const isChainTier = activeCoopFreeze.tier === "CHAIN";
      const tierLabel = isChainTier
        ? "⚡ CHUTE EM CADEIA"
        : catTag === "OF"
        ? (activeCoopFreeze.tier === "TRIO" ? "⚡ DRIBLE TRIPLO" : activeCoopFreeze.tier === "DUPLA" ? "⚡ DRIBLE EM DUPLA" : "⚡ SUPER DRIBLE")
        : catTag === "DF"
        ? (activeCoopFreeze.tier === "TRIO" ? "⚡ BLOQUEIO TRIPLO" : activeCoopFreeze.tier === "DUPLA" ? "⚡ BLOQUEIO EM DUPLA" : "⚡ SUPER BLOQUEIO")
        : catTag === "GK"
        ? (activeCoopFreeze.tier === "TRIO" ? "⚡ DEFESA TRIPLA" : activeCoopFreeze.tier === "DUPLA" ? "⚡ DEFESA EM DUPLA" : "⚡ SUPER DEFESA")
        : (activeCoopFreeze.tier === "TRIO" ? "⚡ CHUTE TRIPLO" : activeCoopFreeze.tier === "DUPLA" ? "⚡ CHUTE EM DUPLA" : "⚡ SUPER TÉCNICA");
      const renderKey = `${catTag}|${activeCoopFreeze.tier}|${activeCoopFreeze.moveName}|${activeCoopFreeze.casterLabel || ""}|${elemSlug}`;
      coopBannerEl.style.display = "flex";
      coopBannerEl.className = `pitch-coop-banner is-anime-cutin is-cat-${catTag} ${isChainTier ? "is-chain-tier" : ""} elem-${elemSlug} ${activeCoopFreeze.side === "opp" ? "is-opp" : "is-user"}`.replace(/\s+/g, " ").trim();
      if (coopBannerEl.dataset.renderKey !== renderKey) {
        coopBannerEl.dataset.renderKey = renderKey;
        const safeMove = typeof escapeHtml === "function" ? escapeHtml(activeCoopFreeze.moveName) : activeCoopFreeze.moveName;
        const safeCasters = activeCoopFreeze.casterLabel
          ? (typeof escapeHtml === "function" ? escapeHtml(activeCoopFreeze.casterLabel) : activeCoopFreeze.casterLabel)
          : "";
        coopBannerEl.innerHTML = `
          <span class="anime-hissatsu-rays" aria-hidden="true"></span>
          <div class="anime-hissatsu-meta">
            <span class="coop-banner-tier">${tierLabel}</span>
            ${safeCasters ? `<span class="coop-banner-casters">${safeCasters}</span>` : ""}
          </div>
          <strong class="anime-hissatsu-title">${safeMove}</strong>
        `;
      }
    } else {
      if (coopBannerEl.style.display !== "none") {
        coopBannerEl.style.display = "none";
        coopBannerEl.dataset.renderKey = "";
      }
    }
  }

  const stepDomNode = (node) => {
    const el = document.getElementById(`pnode-${node.uid}`);
    if (el) {
      let jZ = 0;
      if (betaOn && (node.jumpDurationMs || 0) > 0 && (node.jumpStartMs || 0) > 0) {
        const elapsedJump = Math.max(0, now - node.jumpStartMs);
        const totalMs = Math.max(120, node.jumpDurationMs);
        const peakVal = node.jumpPeak || 0.88;
        if (elapsedJump >= totalMs) {
          node.jumpZ = 0;
          node.jumpStartMs = 0;
          node.jumpDurationMs = 0;
          node.jumpRiseMs = 0;
          node.jumpHangMs = 0;
          node.jumpFallMs = 0;
          node.jumpPeak = 0;
        } else if ((node.jumpRiseMs || 0) > 0) {
          const riseMs = Math.max(60, node.jumpRiseMs);
          const hangMs = Math.max(0, node.jumpHangMs || 0);
          const fallMs = Math.max(60, node.jumpFallMs || (totalMs - riseMs - hangMs));
          let arcVal = 0;
          if (elapsedJump < riseMs) {
            arcVal = Math.sin((elapsedJump / riseMs) * (Math.PI / 2)) * peakVal;
          } else if (elapsedJump < riseMs + hangMs) {
            arcVal = peakVal;
          } else {
            const u = Math.min(1, (elapsedJump - riseMs - hangMs) / fallMs);
            arcVal = Math.cos(u * (Math.PI / 2)) * peakVal;
          }
          jZ = Math.max(0, Math.min(1.0, arcVal));
          node.jumpZ = jZ;
        } else {
          const jp = elapsedJump / totalMs;
          const arcVal = Math.sin(jp * Math.PI) * peakVal;
          jZ = Math.max(0, Math.min(1.0, arcVal));
          node.jumpZ = jZ;
        }
      } else {
        node.jumpZ = 0;
      }
      const visNodeX = mapPitchX(pitch, node.x);
      const visNodeY = mapPitchY(pitch, node.y);
      const liftedNodeY = visNodeY;
      el.style.left = `${visNodeX.toFixed(2)}%`;
      el.style.top = `${liftedNodeY.toFixed(2)}%`;
      el.classList.toggle("is-jumping", jZ > 0.005);
      if (jZ > 0.005) {
        if (typeof el.style.setProperty === "function") {
          el.style.setProperty("--jump-lift", `-${(jZ * 42).toFixed(1)}px`);
          el.style.setProperty("--jump-scale", (1 + jZ * 0.14).toFixed(2));
          el.style.setProperty("--jump-shadow-scale", Math.max(0.46, 1 - jZ * 0.48).toFixed(2));
          el.style.setProperty("--jump-shadow-op", Math.max(0.22, 0.72 - jZ * 0.44).toFixed(2));
        }
      } else {
        if (typeof el.style.removeProperty === "function") {
          el.style.removeProperty("--jump-lift");
          el.style.removeProperty("--jump-scale");
          el.style.removeProperty("--jump-shadow-scale");
          el.style.removeProperty("--jump-shadow-op");
        }
      }
      el.classList.toggle("is-coop-star", Boolean(coopStarSet && coopStarSet.has(node.uid)));
      const isDribbleDash = node.uid === activeDashUid;
      const dashStyle = isDribbleDash ? (pitch.dashFx?.style || "BURST") : "";
      const isReceiveDash = Boolean(
        !isDribbleDash &&
        node.receiveDashUntil &&
        simClock < node.receiveDashUntil &&
        pitch.carrierUid !== node.uid
      );
      el.classList.toggle("is-dashing", isDribbleDash);
      el.classList.toggle("is-dribble-spin", dashStyle === "SPIN");
      el.classList.toggle("is-dribble-zdash", dashStyle === "Z_DASH");
      el.classList.toggle("is-dribble-phantom", dashStyle === "PHANTOM_SPLIT");
      el.classList.toggle("is-receiving-dash", isReceiveDash);

      const depthZ =
        20 +
        Math.round(visNodeY) +
        (jZ > 0.005 ? Math.round(14 + jZ * 26) : 0) +
        (isDribbleDash ? 14 : 0) +
        (node.uid === pitch.carrierUid ? 5 : 0) +
        (node.keshinState === "ACTIVE" ? 8 : 0);
      if (node._lastZIndex !== depthZ) {
        el.style.zIndex = String(depthZ);
        node._lastZIndex = depthZ;
      }

      const prevX = node._prevAnimX ?? node.x;
      const prevY = node._prevAnimY ?? node.y;
      const moveDx = node.x - prevX;
      const moveDy = node.y - prevY;
      const moved = Math.hypot(moveDx, moveDy);
      node._prevAnimX = node.x;
      node._prevAnimY = node.y;

      const instSpeed = moved / frameDt;
      if (moved < 0.012) {
        node._stillFrames = (node._stillFrames || 0) + 1;
        node._smoothSpeed = node._stillFrames >= 2 ? 0 : (node._smoothSpeed || 0) * 0.4;
      } else {
        node._stillFrames = 0;
        node._smoothSpeed = (node._smoothSpeed || 0) * 0.62 + instSpeed * 0.38;
      }

      const visDx = pitch.sidesSwapped ? -moveDx : moveDx;
      const visVx = pitch.sidesSwapped ? -(node.vx || 0) : (node.vx || 0);
      if (Math.abs(moveDx) > 0.14) {
        node._facingLeft = visDx < 0;
      } else if (Math.abs(node.vx || 0) > 2.4 && moved > 0.03) {
        node._facingLeft = visVx < 0;
      } else if (node.uid === pitch.carrierUid) {
        const atkDir = pitch.sidesSwapped ? (node.side === "user" ? -1 : 1) : (node.side === "user" ? 1 : -1);
        if (Math.abs(moveDx) <= 0.05) node._facingLeft = atkDir < 0;
      } else if (node._facingLeft === undefined) {
        node._facingLeft = (node.side === "user") === Boolean(pitch.sidesSwapped);
      }

      const activeAnim = node._animState && now < (node._animUntil || 0) ? node._animState : "";
      if (!activeAnim && node._animState) node._animState = "";
      const prevPose = node._lastPose || "idle";
      const smSpd = node._smoothSpeed || 0;
      const locoPose =
        isReceiveDash || (prevPose === "run" ? smSpd >= 6.8 : smSpd >= 8.6) ? "run" :
        (prevPose === "jog" || prevPose === "run" ? smSpd >= 0.75 : smSpd >= 1.35) ? "jog" :
        "idle";
      const pose =
        activeAnim === "knockdown" ? "knockdown" :
        activeAnim === "celebrate" ? "celebrate" :
        activeAnim === "clash" ? "clash" :
        activeAnim === "bicycle" ? "bicycle" :
        activeAnim === "header" ? "header" :
        activeAnim === "air_trap" ? "air_trap" :
        activeAnim === "flip" ? "flip" :
        activeAnim === "dive" ? "dive" :
        activeAnim === "kick_windup" ? "kick_windup" :
        activeAnim === "kick" ? "kick" :
        (activeAnim === "jump" || jZ > 0.06) ? "jump" :
        (node._slidingActive || activeAnim === "slide") ? "slide" :
        activeAnim === "tackle" ? "tackle" :
        activeAnim === "steal_stand" ? "steal_stand" :
        activeAnim === "body_check" ? "body_check" :
        isDribbleDash ? "dribble" :
        (node.staggerTimer || 0) > 0.18 && moved < 0.35 ? "stagger" :
        locoPose;

      if (pose === "idle" && node.uid !== pitch.carrierUid && moved <= 0.04) {
        const visBallX = mapPitchX(pitch, pitch.ballX ?? 50);
        if (Math.abs(visBallX - visNodeX) > 1.2) {
          node._facingLeft = visBallX < visNodeX;
        }
      }

      if (node._lastPose !== pose) {
        el.classList.toggle("chibi-pose-idle", pose === "idle");
        el.classList.toggle("chibi-pose-jog", pose === "jog");
        el.classList.toggle("chibi-pose-run", pose === "run");
        el.classList.toggle("chibi-pose-dribble", pose === "dribble");
        el.classList.toggle("chibi-pose-kick-windup", pose === "kick_windup");
        el.classList.toggle("chibi-pose-kick", pose === "kick");
        el.classList.toggle("chibi-pose-bicycle", pose === "bicycle");
        el.classList.toggle("chibi-pose-header", pose === "header");
        el.classList.toggle("chibi-pose-air-trap", pose === "air_trap");
        el.classList.toggle("chibi-pose-flip", pose === "flip");
        el.classList.toggle("chibi-pose-jump", pose === "jump");
        el.classList.toggle("chibi-pose-slide", pose === "slide");
        el.classList.toggle("chibi-pose-tackle", pose === "tackle");
        el.classList.toggle("chibi-pose-steal-stand", pose === "steal_stand");
        el.classList.toggle("chibi-pose-body-check", pose === "body_check");
        el.classList.toggle("chibi-pose-dive", pose === "dive");
        el.classList.toggle("chibi-pose-clash", pose === "clash");
        el.classList.toggle("chibi-pose-knockdown", pose === "knockdown");
        el.classList.toggle("chibi-pose-stagger", pose === "stagger");
        el.classList.toggle("chibi-pose-celebrate", pose === "celebrate");
        node._lastPose = pose;
      }
      if (pose === "kick_windup" && activeCoopFreeze) {
        node._facingLeft = (activeCoopFreeze.side === "user") === Boolean(pitch.sidesSwapped);
      }
      el.classList.toggle("is-facing-left", Boolean(node._facingLeft));

      if (
        (isDribbleDash || (pose === "run" && node.uid === pitch.carrierUid)) &&
        state.simSpeed === 1 &&
        now - (node._lastDustAt || 0) > 240
      ) {
        node._lastDustAt = now;
        spawnPitchVfx(pitch, "dust", node.x, node.y + 1.2);
      }
      if (node.player?.formSprites) {
        const nextSprite = resolveDynamicNodeSprite(node, pitch);
        if (nextSprite && node._renderedSprite !== nextSprite) {
          const imgEl = el.querySelector(".pitch-token-avatar");
          if (imgEl) {
            const cachedCrop = typeof HEAD_NORM_CACHE !== "undefined" ? HEAD_NORM_CACHE.get(nextSprite) : null;
            imgEl.src = cachedCrop || nextSprite;
            if (typeof applyChibiHeadNormalization === "function") applyChibiHeadNormalization(imgEl, nextSprite);
          }
          node._renderedSprite = nextSprite;
        }
      }
      if (isDribbleDash && state.simSpeed === 1 && el.parentElement && typeof document.createElement === "function") {
        const lastGhostAt = node._lastDashGhostAt || 0;
        const ghostInterval = 42;
        if (now - lastGhostAt >= ghostInterval) {
          node._lastDashGhostAt = now;
          const worldEl = el.parentElement;
          const rawGhostSrc = node._renderedSprite || (typeof getPlayerFormSprite === "function" ? getPlayerFormSprite(node.player, node.role) : node.player?.sprite);
          const avatarElNow = el.querySelector(".pitch-token-avatar");
          const gSprite = (typeof HEAD_NORM_CACHE !== "undefined" && HEAD_NORM_CACHE.get(rawGhostSrc)) || avatarElNow?.src || rawGhostSrc;
          if (gSprite && worldEl && typeof worldEl.appendChild === "function") {
            const styleCls = dashStyle === "SPIN" ? " is-spin" : dashStyle === "Z_DASH" ? " is-zdash" : dashStyle === "PHANTOM_SPLIT" ? " is-phantom" : "";
            const ghost = document.createElement("div");
            ghost.className = `pitch-dash-ghost ${node.side === "opp" ? "side-opp" : "side-user"}${isDribbleDash ? " is-dribble" : ""}${styleCls}${node._facingLeft ? " is-facing-left" : ""}`;
            ghost.style.left = `${visNodeX.toFixed(2)}%`;
            ghost.style.top = `${liftedNodeY.toFixed(2)}%`;
            ghost.style.zIndex = String(Math.max(15, depthZ - 1));
            const gImg = document.createElement("img");
            gImg.src = gSprite;
            gImg.alt = "";
            ghost.appendChild(gImg);
            worldEl.appendChild(ghost);
            setTimeout(() => {
              if (ghost.parentNode) ghost.parentNode.removeChild(ghost);
            }, 310);

            if (isDribbleDash && dashStyle === "PHANTOM_SPLIT" && pitch.dashFx && Number.isFinite(pitch.dashFx.decoyToX)) {
              const df = pitch.dashFx;
              const dtFrac = Math.min(1, Math.max(0, (now - df.start) / df.duration));
              const decEased = 1 - Math.pow(1 - dtFrac, 2.2);
              const rawDecX = df.fromX + (df.decoyToX - df.fromX) * decEased;
              const rawDecY = df.fromY + (df.decoyToY - df.fromY) * decEased;
              const decoy = document.createElement("div");
              decoy.className = `pitch-dash-ghost ${node.side === "opp" ? "side-opp" : "side-user"} is-dribble is-phantom-decoy${node._facingLeft ? " is-facing-left" : ""}`;
              decoy.style.left = `${mapPitchX(pitch, rawDecX).toFixed(2)}%`;
              decoy.style.top = `${mapPitchY(pitch, rawDecY).toFixed(2)}%`;
              decoy.style.zIndex = String(Math.max(15, depthZ - 2));
              const dImg = document.createElement("img");
              dImg.src = gSprite;
              dImg.alt = "";
              decoy.appendChild(dImg);
              worldEl.appendChild(decoy);
              setTimeout(() => {
                if (decoy.parentNode) decoy.parentNode.removeChild(decoy);
              }, 320);
            }
          }
        }
      }
    }
  };
  pitch.userNodes.forEach(stepDomNode);
  pitch.oppNodes.forEach(stepDomNode);

  const shockEl = document.getElementById("pitch-shockwave");
  if (shockEl) {
    const sf = pitch.shockFx;
    if (sf && now - sf.start < sf.duration) {
      const t = Math.max(0, Math.min(1, (now - sf.start) / sf.duration));
      const eased = 1 - Math.pow(1 - t, 2.2);
      const sizePx = 28 + eased * 130;
      shockEl.style.left = `${mapPitchX(pitch, sf.x).toFixed(1)}%`;
      shockEl.style.top = `${mapPitchY(pitch, sf.y).toFixed(1)}%`;
      shockEl.style.width = `${sizePx.toFixed(0)}px`;
      shockEl.style.height = `${sizePx.toFixed(0)}px`;
      shockEl.style.opacity = (0.95 * (1 - t)).toFixed(2);
      shockEl.classList.toggle("is-intercept", sf.variant === "INTERCEPT");
      shockEl.classList.add("is-active");
    } else {
      pitch.shockFx = null;
      shockEl.classList.remove("is-active", "is-intercept");
      shockEl.style.opacity = "0";
    }
  }

  const saveRingEl = document.getElementById("pitch-save-ring");
  if (saveRingEl) {
    const sr = pitch.saveRingFx;
    if (sr && now - sr.start < sr.duration) {
      const t = Math.max(0, Math.min(1, (now - sr.start) / sr.duration));
      const eased = Math.pow(t, 0.72);
      const sizePx = 136 - eased * 118;
      const opacity = t < 0.75 ? 0.35 + (t / 0.75) * 0.6 : Math.max(0, 0.95 * (1 - (t - 0.75) / 0.25));
      saveRingEl.style.left = `${mapPitchX(pitch, sr.x).toFixed(1)}%`;
      saveRingEl.style.top = `${mapPitchY(pitch, sr.y).toFixed(1)}%`;
      saveRingEl.style.width = `${Math.max(16, sizePx).toFixed(0)}px`;
      saveRingEl.style.height = `${Math.max(16, sizePx).toFixed(0)}px`;
      saveRingEl.style.opacity = opacity.toFixed(2);
      saveRingEl.classList.add("is-active");
    } else {
      pitch.saveRingFx = null;
      saveRingEl.classList.remove("is-active");
      saveRingEl.style.opacity = "0";
    }
  }

  const gkFxEl = document.getElementById("pitch-gk-tech-fx");
  if (gkFxEl) {
    const gfx = pitch.gkTechFx;
    if (gfx && now - gfx.start < gfx.duration) {
      const t = Math.max(0, Math.min(1, (now - gfx.start) / gfx.duration));
      const phase = gfx.phase || "SAVE_WIN";
      const scale =
        phase === "CLASH"
          ? 0.92 + Math.sin(now * 0.028) * 0.12
          : phase === "SHATTER"
          ? 0.65 + t * 0.85
          : 0.56 + Math.sin(Math.min(1, t * 1.45) * Math.PI * 0.5) * 0.68;
      const opacity =
        phase === "CLASH"
          ? t < 0.08 ? t / 0.08 : 0.95
          : t < 0.14 ? t / 0.14 : t > 0.68 ? Math.max(0, (1 - t) / 0.32) : 1;
      const fxKey = gfx.key || `${phase}|${gfx.elem || "montanha"}|${gfx.primary}`;
      if (gkFxEl.dataset.fxKey !== fxKey) {
        gkFxEl.dataset.fxKey = fxKey;
        gkFxEl.innerHTML = buildGkTechFxSVG(gfx);
      }
      const fxElem = gfx.elem || "montanha";
      const isNeutralFx = gfx.defSpecial === false && gfx.shotSpecial === false;
      const showDefElem = gfx.defSpecial !== false;
      gkFxEl.style.left = `${mapPitchX(pitch, gfx.x).toFixed(1)}%`;
      gkFxEl.style.top = `${mapPitchY(pitch, gfx.y).toFixed(1)}%`;
      gkFxEl.style.opacity = opacity.toFixed(2);
      gkFxEl.style.transform = `translate(-50%, -50%) translateZ(20px) rotateX(-22deg) translateY(-22px) scaleX(${gfx.facingLeft ? -1 : 1}) translateX(11px) scale(${scale.toFixed(2)})`;
      gkFxEl.classList.toggle("fx-phase-clash", phase === "CLASH");
      gkFxEl.classList.toggle("fx-phase-shatter", phase === "SHATTER");
      gkFxEl.classList.toggle("fx-phase-save-win", phase === "SAVE_WIN");
      gkFxEl.classList.toggle("fx-neutral", isNeutralFx || (!showDefElem && phase === "CLASH"));
      gkFxEl.classList.toggle("fx-elem-fogo", showDefElem && fxElem === "fogo");
      gkFxEl.classList.toggle("fx-elem-vento", showDefElem && fxElem === "vento");
      gkFxEl.classList.toggle("fx-elem-floresta", showDefElem && fxElem === "floresta");
      gkFxEl.classList.toggle("fx-elem-montanha", showDefElem && fxElem === "montanha");
      gkFxEl.classList.add("is-active");
    } else {
      pitch.gkTechFx = null;
      gkFxEl.classList.remove("is-active", "fx-phase-clash", "fx-phase-shatter", "fx-phase-save-win", "fx-neutral", "fx-elem-fogo", "fx-elem-vento", "fx-elem-floresta", "fx-elem-montanha");
      gkFxEl.style.opacity = "0";
    }
  }

  const goalBurstEl = document.getElementById("pitch-goal-burst");
  if (goalBurstEl) {
    const gb = pitch.goalBurstFx;
    if (gb && now - gb.start < gb.duration) {
      const t = Math.max(0, Math.min(1, (now - gb.start) / gb.duration));
      const scale = 0.52 + Math.sin(t * Math.PI * 0.5) * 0.88;
      const opacity = t < 0.15 ? 1 : Math.max(0, Math.pow(1 - (t - 0.15) / 0.85, 1.35));
      const visSide = mapPitchSide(pitch, gb.side);
      const dirScaleX = visSide === "right" ? -1 : 1;
      goalBurstEl.className = `pitch-goal-burst side-${visSide} is-active`;
      // Posicionamento exato onde a bola estufou a rede do gol (núcleo do SVG está em cx=24/160 = 15%, cy=70/140 = 50%)
      if (typeof gb.x === "number") {
        goalBurstEl.style.left = `${mapPitchX(pitch, gb.x).toFixed(1)}%`;
        goalBurstEl.style.right = "auto";
      }
      if (typeof gb.y === "number") {
        goalBurstEl.style.top = `${mapPitchY(pitch, gb.y).toFixed(1)}%`;
      }
      goalBurstEl.style.transform = `translate(-15%, -50%) translateZ(14px) rotateX(-22deg) scaleX(${dirScaleX}) scale(${scale.toFixed(3)})`;
      goalBurstEl.style.opacity = opacity.toFixed(3);
    } else {
      pitch.goalBurstFx = null;
      goalBurstEl.className = "pitch-goal-burst";
      goalBurstEl.style.opacity = "0";
    }
  }

  const BETA_BALL_LIFT_MULT = 8.4;
  let ballScale = 1;
  let ballLocalTransform = "";
  let ballSvgSpinDeg = null;
  let isShotBall = false;
  if (pitch.ballMode === "CARRIED" && !pitch.ballFlight) {
    if (betaOn) {
      const zCushion = Math.max(0, Number(pitch.ballZ) || 0);
      if (zCushion <= 0.008) {
        pitch.ballZ = 0;
        pitch.ballVz = 0;
      }
      const carryScale = zCushion > 0.008 ? 1 + zCushion * 0.24 : 1;
      ballLocalTransform = carryScale !== 1 ? `scale(${carryScale.toFixed(2)})` : "";
      ballSvgSpinDeg = null;
    } else {
      pitch.ballZ = 0;
      pitch.ballVz = 0;
    }
  }
  if (pitch.ballFlight) {
    const f = pitch.ballFlight;
    const t = Math.min(1, Math.max(0, (now - f.start) / f.duration));
    const isShot = f.kind === "SHOT" || f.kind === "GOAL";
    isShotBall = isShot;
    if (f.kind === "CONTROL" && f.followUid) {
      const followNode = findPitchNode(pitch, f.followUid);
      if (followNode) {
        const liveFoot = getNodeFootPos(pitch, followNode, { neutral: true });
        f.toX = liveFoot.x;
        f.toY = liveFoot.y;
      }
      const easedCtrl = 1 - Math.pow(1 - t, 2.2);
      pitch.ballX = f.fromX + (f.toX - f.fromX) * easedCtrl;
      pitch.ballY = f.fromY + (f.toY - f.fromY) * easedCtrl;
      pitch.ballZ = 0;
    } else if (f.peakZ != null && !isShot) {
      const easedArc = 1 - Math.pow(1 - t, f.horzEasePow || 2.4);
      pitch.ballX = f.fromX + (f.toX - f.fromX) * easedArc;
      pitch.ballY = f.fromY + (f.toY - f.fromY) * easedArc;
      if (f.bounceAt && f.bounceAt > 0 && f.bounceAt < 0.98) {
        if (t <= f.bounceAt) {
          pitch.ballZ = Math.sin((t / f.bounceAt) * Math.PI) * f.peakZ;
        } else {
          if (!f._bounced) {
            f._bounced = true;
            if (typeof spawnPitchVfx === "function") spawnPitchVfx(pitch, "dust", pitch.ballX, pitch.ballY);
          }
          const u2 = (t - f.bounceAt) / Math.max(0.02, 1 - f.bounceAt);
          pitch.ballZ = Math.sin(u2 * Math.PI) * (f.bounceHeight != null ? f.bounceHeight : f.peakZ * 0.26);
        }
      } else if (typeof f.fromZ === "number" || typeof f.toZ === "number") {
        const zStart = typeof f.fromZ === "number" ? f.fromZ : 0;
        const zEnd = typeof f.toZ === "number" ? f.toZ : 0;
        pitch.ballZ = Math.max(0, zStart + (zEnd - zStart) * t + Math.sin(t * Math.PI) * f.peakZ);
      } else {
        pitch.ballZ = Math.sin(t * Math.PI) * f.peakZ;
      }
    } else {
      const eased = isShot ? (f.linear ? t : Math.pow(t, 1.06)) : (1 - Math.pow(1 - t, 2.1));
      pitch.ballX = f.fromX + (f.toX - f.fromX) * eased;
      const verticalArc = isShot ? 0 : Math.sin(t * Math.PI) * (f.arcHeight || 0);
      if (betaOn) {
        pitch.ballY = f.fromY + (f.toY - f.fromY) * eased;
        if (isShot) {
          const z0 = typeof f.fromZ === "number" ? f.fromZ : 0.12;
          const z1 = typeof f.toZ === "number" ? f.toZ : 0.40;
          pitch.ballZ = Math.max(0, z0 + (z1 - z0) * eased);
        } else {
          pitch.ballZ = Math.min(1.3, verticalArc * 0.25);
        }
      } else {
        pitch.ballY = f.fromY + (f.toY - f.fromY) * eased - verticalArc;
        pitch.ballZ = 0;
      }
    }

    if (isShot) {
      // Disparo direto reto: distorção de movimento (squash & stretch alinhado à trajetória visual)
      const dx = mapPitchX(pitch, f.toX) - mapPitchX(pitch, f.fromX);
      const dy = (mapPitchY(pitch, f.toY) - mapPitchY(pitch, f.fromY)) * 0.55;
      const angleDeg = Math.atan2(dy, dx) * (180 / Math.PI);
      const flightIntensity = f.linear ? 0.65 + 0.35 * Math.sin(t * Math.PI) : Math.sin(t * Math.PI);
      const stretch = 1.0 + flightIntensity * 0.72;
      const squash = Math.max(0.62, 1.0 - flightIntensity * 0.32);
      ballLocalTransform = `rotate(${angleDeg.toFixed(1)}deg) scale(${stretch.toFixed(2)}, ${squash.toFixed(2)})`;
      ballSvgSpinDeg = null;
    } else if (f.kind === "CONTROL") {
      ballLocalTransform = "";
      ballSvgSpinDeg = null;
    } else {
      ballScale = betaOn ? 1 + Math.min(2.2, pitch.ballZ || 0) * 0.22 + Math.sin(t * Math.PI) * 0.05 : 1 + Math.sin(t * Math.PI) * 0.26;
      ballLocalTransform = `scale(${ballScale.toFixed(2)})`;
      ballSvgSpinDeg = null;
    }
    if (pitch.passTrail && f.kind !== "CONTROL") {
      pitch.passTrail.curX = pitch.ballX;
      pitch.passTrail.curY = pitch.ballY;
      pitch.passTrail.progress = t;
    }
    if (t >= 1) {
      pitch.ballX = f.toX;
      pitch.ballY = f.toY;
      if (f.kind === "GOAL" && pitch.goalNetBall) {
        pitch.ballZ = pitch.goalNetBall.z;
      } else if (f.kind === "SHOT" && typeof f.toZ === "number") {
        pitch.ballZ = f.toZ;
        if (!pitch.carrierUid && !pitch.goalNetBall) {
          pitch.holdBallPos = { x: f.toX, y: f.toY };
        }
      } else {
        pitch.ballZ = typeof f.toZ === "number" ? Math.max(0, f.toZ) : 0;
        if (!pitch.carrierUid && !pitch.goalNetBall && typeof f.toZ !== "number") {
          pitch.holdBallPos = { x: f.toX, y: f.toY };
        }
      }
      pitch.ballFlight = null;
    }
  } else if (pitch.ballMode === "GOAL_NET" && pitch.goalNetBall) {
    // Física viva dentro da trave após cruzar a linha: bate na rede de fundo/lateral/trave interna, quica e rola!
    const gnb = pitch.goalNetBall;
    const netDt = Math.min(0.04, Math.max(0.005, frameDt));
    const damp = Math.exp(-2.35 * netDt);
    gnb.vx *= damp;
    gnb.vy *= damp;
    gnb.x += gnb.vx * netDt;
    gnb.y += gnb.vy * netDt;

    gnb.vz -= 7.2 * netDt;
    gnb.z += gnb.vz * netDt;
    if (gnb.z <= 0) {
      gnb.z = 0;
      const bVz = Math.abs(gnb.vz);
      if (bVz > 0.55 && typeof spawnPitchVfx === "function") {
        spawnPitchVfx(pitch, "dust", gnb.x, gnb.y);
      }
      gnb.vz = bVz > 0.36 ? bVz * 0.48 : 0;
    } else if (gnb.z > 0.68) {
      // Teto da rede amortece a bola para baixo
      gnb.z = 0.68;
      gnb.vz = -Math.abs(gnb.vz) * 0.36;
    }

    if (gnb.side === "right") {
      // Gol direito: linha 95.5% até rede de fundo ~98.9%, redes laterais 37.6%..62.4%
      if (gnb.x >= 98.85) {
        gnb.x = 98.85;
        gnb.vx = -Math.abs(gnb.vx) * 0.44 - 1.2;
        gnb.vy += (gnb.y >= 50 ? -1 : 1) * Math.min(5.5, Math.abs(gnb.vx) * 0.32);
        gnb.vz = Math.max(gnb.vz * 0.5, 0.45);
      } else if (gnb.x < 95.85) {
        // Quica dentro da pequena área/boca do gol sem sair de volta pro meio do campo
        gnb.x = 95.85;
        gnb.vx = Math.abs(gnb.vx) * 0.34;
      }
    } else {
      // Gol esquerdo: rede de fundo ~1.15% até linha 4.5%
      if (gnb.x <= 1.15) {
        gnb.x = 1.15;
        gnb.vx = Math.abs(gnb.vx) * 0.44 + 1.2;
        gnb.vy += (gnb.y >= 50 ? -1 : 1) * Math.min(5.5, Math.abs(gnb.vx) * 0.32);
        gnb.vz = Math.max(gnb.vz * 0.5, 0.45);
      } else if (gnb.x > 4.15) {
        gnb.x = 4.15;
        gnb.vx = -Math.abs(gnb.vx) * 0.34;
      }
    }

    // Redes laterais / pé da trave interna
    if (gnb.y <= 37.8) {
      gnb.y = 37.8;
      gnb.vy = Math.abs(gnb.vy) * 0.48 + 0.6;
      gnb.vx *= 0.82;
    } else if (gnb.y >= 62.2) {
      gnb.y = 62.2;
      gnb.vy = -Math.abs(gnb.vy) * 0.48 - 0.6;
      gnb.vx *= 0.82;
    }

    pitch.ballX = gnb.x;
    pitch.ballY = gnb.y;
    pitch.ballZ = gnb.z;
    ballScale = 1 + Math.max(0, gnb.z) * 0.22;
    ballLocalTransform = ballScale !== 1 ? `scale(${ballScale.toFixed(2)})` : "";
  } else if (pitch.passState && pitch.ballMode === "PASS_FLIGHT") {
    const zHeight = betaOn ? Math.max(0, Number(pitch.ballZ) || 0) : 0;
    ballScale = !betaOn
      ? 1 + Math.sin(pitch.passState.progress * Math.PI) * 0.22
      : zHeight > 0.01
      ? 1 + zHeight * 0.24
      : 1 + Math.sin(pitch.passState.progress * Math.PI) * 0.04;
    ballLocalTransform = `scale(${ballScale.toFixed(2)})`;
    ballSvgSpinDeg = null;
    if (pitch.passTrail) {
      pitch.passTrail.curX = pitch.ballX;
      pitch.passTrail.curY = pitch.ballY;
      pitch.passTrail.progress = pitch.passState.progress;
      pitch.passTrail.u = easePassProgress(pitch.passState.progress);
      pitch.passTrail.fadeUntil = now + 320;
    }
  } else if (pitch.ballMode === "LOOSE_BALL" && pitch.looseState) {
    if (betaOn) {
      const zLoose = Math.max(0, Number(pitch.ballZ) || 0);
      ballScale = 1 + zLoose * 0.24;
      ballLocalTransform = `scale(${ballScale.toFixed(2)})`;
      ballSvgSpinDeg = null;
    } else {
      ballLocalTransform = "";
      ballSvgSpinDeg = null;
    }
  } else if (pitch.gkClashActive) {
    const gc = pitch.gkClashActive;
    const clashDir = gc.attIsUser ? -1 : 1;
    // Posiciona a bola exatamente nas mãos/luvas erguidas do goleiro (e não nos pés/joelhos!)
    pitch.ballX = gc.x + clashDir * 0.85 + Math.sin(now * 0.08) * 0.22;
    pitch.ballY = gc.y + Math.cos(now * 0.095) * 0.20;
    pitch.ballZ = gc.isGkHands !== false ? 0.40 : 0.30;
    ballLocalTransform = "scale(1.14)";
  } else if (pitch.holdBallPos && !pitch.carrierUid) {
    pitch.ballX = pitch.holdBallPos.x;
    pitch.ballY = pitch.holdBallPos.y;
    pitch.ballZ = 0;
  }

  const ballZVis = !betaOn ? 0 : Math.max(0, Math.min(2.4, Number(pitch.ballZ) || 0));
  const carrierForZ = pitch.carrierUid ? findPitchNode(pitch, pitch.carrierUid) : null;
  const effBallZ = ((pitch.ballMode === "AIR_HOLD" || pitch.ballMode === "CARRIED") && carrierForZ && (carrierForZ.jumpZ || 0) > 0.04)
    ? Math.max(ballZVis, carrierForZ.jumpZ * 0.72)
    : ballZVis;
  const visBallX = mapPitchX(pitch, pitch.ballX);
  const visBallY = mapPitchY(pitch, pitch.ballY);
  const ballShadowEl = document.getElementById("live-pitch-ball-shadow");
  if (ballShadowEl) {
    ballShadowEl.style.left = `${visBallX.toFixed(2)}%`;
    ballShadowEl.style.top = `${(visBallY + 0.6).toFixed(2)}%`;
    if (effBallZ > 0.02) {
      const shScale = Math.max(0.36, 1 - effBallZ * 0.26);
      const shAlpha = Math.max(0.16, 0.72 - effBallZ * 0.24);
      ballShadowEl.style.opacity = shAlpha.toFixed(2);
      ballShadowEl.style.transform = `translate(-50%, -50%) translateZ(1px) scale(${shScale.toFixed(2)})`;
      ballShadowEl.style.filter = `blur(${(0.6 + effBallZ * 1.4).toFixed(1)}px)`;
    } else {
      ballShadowEl.style.opacity = isShotBall ? "0.48" : "0.52";
      ballShadowEl.style.transform = `translate(-50%, -50%) translateZ(1px) scale(${isShotBall ? "0.82" : "0.95"})`;
      ballShadowEl.style.filter = isShotBall ? "blur(1.2px)" : "blur(0.4px)";
    }
  }

  const ballEl = document.getElementById("live-pitch-ball");
  const liftedY = Math.max(1.5, visBallY - effBallZ * BETA_BALL_LIFT_MULT);
  if (ballEl) {
    ballEl.style.left = `${visBallX.toFixed(2)}%`;
    ballEl.style.top = `${liftedY.toFixed(2)}%`;
    const minBallZPx = carrierForZ ? 18 + (carrierForZ.jumpZ || 0) * 14 : 18;
    const ballZPx = isShotBall
      ? Math.max(18, 18 + effBallZ * 26)
      : Math.max(minBallZPx, 18 + effBallZ * 34);
    ballEl.style.transform = `translate(-50%, -50%) translateZ(${ballZPx.toFixed(1)}px) rotateX(-22deg)${ballLocalTransform ? " " + ballLocalTransform : ""}`;
    ballEl.style.zIndex = "260";

    const clashActive = Boolean(pitch.gkClashActive);
    const clashIsSpecialShot = Boolean(clashActive && pitch.gkClashActive?.isSpecialShot);
    const specialShotFlame = Boolean((betaOn && isShotBall && pitch.ballFlight?.isSpecial) || clashIsSpecialShot);
    ballEl.classList.toggle("is-elem-flame", specialShotFlame);
    ballEl.classList.toggle("is-clash-spin", clashIsSpecialShot);
    ballEl.classList.toggle("is-anime-spin", false);
    ballEl.classList.toggle("is-spin-ccw", false);
    const prevBX = Number.isFinite(pitch._prevBallVisX) ? pitch._prevBallVisX : visBallX;
    const prevBY = Number.isFinite(pitch._prevBallVisY) ? pitch._prevBallVisY : visBallY;
    const dmx = visBallX - prevBX;
    const dmy = visBallY - prevBY;
    const stepDist = Math.hypot(dmx, dmy);
    pitch._prevBallVisX = visBallX;
    pitch._prevBallVisY = visBallY;
    const spinRate = isShotBall ? 48 : (pitch.ballMode === "PASS_FLIGHT" ? 36 : 28);
    pitch._ballSpinDeg = clashActive
      ? ((pitch._ballSpinDeg || 0) + 28) % 360
      : ((pitch._ballSpinDeg || 0) + stepDist * (dmx >= 0 ? spinRate : -spinRate)) % 360;
    const ballSvgEl = typeof ballEl.querySelector === "function" ? ballEl.querySelector(".pitch-ball-svg") : null;
    if (ballSvgEl) {
      ballSvgEl.style.transform = `rotate(${pitch._ballSpinDeg.toFixed(1)}deg)`;
    }
    const elemSlug = specialShotFlame
      ? String((clashActive ? pitch.gkClashActive?.elem : pitch.ballFlight?.elem) || "Fogo")
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
      : "";
    ballEl.classList.toggle("elem-fogo", elemSlug === "fogo");
    ballEl.classList.toggle("elem-vento", elemSlug === "vento");
    ballEl.classList.toggle("elem-floresta", elemSlug === "floresta");
    ballEl.classList.toggle("elem-montanha", elemSlug === "montanha");
  }

  const lineGlow = document.getElementById("pitch-pass-glow");
  const lineMain = document.getElementById("pitch-pass-line");
  const lineShadow = document.getElementById("pitch-pass-shadow-line");
  if (lineGlow && lineMain) {
    const tr = pitch.passTrail;
    if (tr && tr.isDash && now < tr.fadeUntil) {
      const visSwapped = Boolean(pitch.sidesSwapped);
      const rawFromX = Number.isFinite(tr.fromX) ? tr.fromX : 50;
      const rawFromY = Number.isFinite(tr.fromY) ? tr.fromY : 50;
      const fromX = mapPitchX(pitch, rawFromX);
      const fromY = mapPitchY(pitch, rawFromY);
      const rawEndX = tr.curX !== undefined ? tr.curX : tr.toX;
      const isActiveFlightTrail = Boolean(pitch.ballFlight && pitch.ballFlight.kind !== "CONTROL");
      const isActivelyFlying = pitch.ballMode === "PASS_FLIGHT" || isShotBall || isActiveFlightTrail || Boolean(tr.isDash && pitch.dashFx);
      const rawEndY = tr.curY !== undefined ? tr.curY : tr.toY;
      const endX = Number.isFinite(rawEndX) ? mapPitchX(pitch, rawEndX) : fromX;
      const endY = betaOn && (pitch.ballMode === "PASS_FLIGHT" || isShotBall || isActiveFlightTrail)
        ? liftedY
        : (Number.isFinite(rawEndY) ? mapPitchY(pitch, rawEndY) : fromY);
      const remain = Math.max(0, Math.min(1, (tr.fadeUntil - now) / 420));
      let pathD = "";
      if (!isActivelyFlying && tr.frozenPathD && tr.frozenSwapped === visSwapped) {
        pathD = tr.frozenPathD;
      } else if (tr.isDash && Array.isArray(tr.waypoints) && tr.waypoints.length >= 3) {
        const wps = tr.waypoints;
        const maxSeg = wps.length - 1;
        const p = Math.max(0.05, Math.min(1, Number(tr.progress) || 1));
        const reached = p * maxSeg;
        const pts = [`M ${mapPitchX(pitch, wps[0].x).toFixed(1)} ${mapPitchY(pitch, wps[0].y).toFixed(1)}`];
        for (let i = 1; i < wps.length; i++) {
          if (i <= reached) {
            pts.push(`L ${mapPitchX(pitch, wps[i].x).toFixed(1)} ${mapPitchY(pitch, wps[i].y).toFixed(1)}`);
          } else if (i - 1 < reached) {
            const frac = reached - (i - 1);
            const ix = wps[i - 1].x + (wps[i].x - wps[i - 1].x) * frac;
            const iy = wps[i - 1].y + (wps[i].y - wps[i - 1].y) * frac;
            pts.push(`L ${mapPitchX(pitch, ix).toFixed(1)} ${mapPitchY(pitch, iy).toFixed(1)}`);
          }
        }
        pathD = pts.join(" ");
        tr.frozenPathD = pathD;
        tr.frozenSwapped = visSwapped;
      } else if (isShotBall || tr.isShot) {
        pathD = `M ${fromX.toFixed(1)} ${fromY.toFixed(1)} L ${endX.toFixed(1)} ${endY.toFixed(1)}`;
        tr.frozenPathD = pathD;
        tr.frozenSwapped = visSwapped;
      } else if (betaOn && (tr.peakZ || 0) > 0.01) {
        const steps = 14;
        const maxP = Math.max(0.02, Math.min(1, Number(tr.progress) || Number(tr.u) || 1));
        const rawDstX = Number.isFinite(tr.toX) ? tr.toX : (Number.isFinite(rawEndX) ? rawEndX : rawFromX);
        const rawDstY = Number.isFinite(tr.toY) ? tr.toY : (Number.isFinite(rawEndY) ? rawEndY : rawFromY);
        const rawCpx = Number.isFinite(tr.ctrlX) ? tr.ctrlX : (rawFromX + rawDstX) * 0.5;
        const rawCpy = Number.isFinite(tr.ctrlY) ? tr.ctrlY : (rawFromY + rawDstY) * 0.5;
        const segs = [];
        for (let s = 0; s <= steps; s++) {
          const tp = (s / steps) * maxP;
          const up = tr.horzEasePow
            ? 1 - Math.pow(1 - tp, tr.horzEasePow)
            : (typeof easePassProgress === "function" ? easePassProgress(tp) : tp);
          const pt = typeof evalQuadraticBezier === "function"
            ? evalQuadraticBezier(rawFromX, rawFromY, rawCpx, rawCpy, rawDstX, rawDstY, up)
            : { x: rawFromX + (rawDstX - rawFromX) * up, y: rawFromY + (rawDstY - rawFromY) * up };
          const vx = mapPitchX(pitch, pt.x);
          const visPtY = mapPitchY(pitch, pt.y);
          let zAt = 0;
          if (tr.bounceAt && tr.bounceAt > 0 && tr.bounceAt < 0.98) {
            if (tp <= tr.bounceAt) {
              zAt = Math.sin((tp / tr.bounceAt) * Math.PI) * tr.peakZ;
            } else {
              const u2 = (tp - tr.bounceAt) / Math.max(0.02, 1 - tr.bounceAt);
              zAt = Math.sin(u2 * Math.PI) * (tr.bounceHeight != null ? tr.bounceHeight : tr.peakZ * 0.26);
            }
          } else {
            zAt = 4 * tp * (1 - tp) * tr.peakZ;
          }
          const vy = Math.max(1.5, visPtY - zAt * BETA_BALL_LIFT_MULT);
          segs.push(`${s === 0 ? "M" : "L"} ${vx.toFixed(1)} ${vy.toFixed(1)}`);
        }
        pathD = segs.join(" ");
        tr.frozenPathD = pathD;
        tr.frozenSwapped = visSwapped;
      } else if (Number.isFinite(tr.ctrlX) && Number.isFinite(tr.ctrlY)) {
        const u = Number.isFinite(tr.u) ? Math.max(0.02, Math.min(1, tr.u)) : 1;
        // De Casteljau: sub-curva exata de 0 até u para o traçado acompanhar a parábola da bola!
        const rawSubCx = rawFromX + (tr.ctrlX - rawFromX) * u;
        const rawSubCy = rawFromY + (tr.ctrlY - rawFromY) * u;
        const subCx = mapPitchX(pitch, rawSubCx);
        const subCy = mapPitchY(pitch, rawSubCy);
        pathD = `M ${fromX.toFixed(1)} ${fromY.toFixed(1)} Q ${subCx.toFixed(1)} ${subCy.toFixed(1)} ${endX.toFixed(1)} ${endY.toFixed(1)}`;
        tr.frozenPathD = pathD;
        tr.frozenSwapped = visSwapped;
      } else {
        pathD = `M ${fromX.toFixed(1)} ${fromY.toFixed(1)} L ${endX.toFixed(1)} ${endY.toFixed(1)}`;
        tr.frozenPathD = pathD;
        tr.frozenSwapped = visSwapped;
      }
      const isHighTrail = Boolean(isShotBall || tr.isShot || (betaOn && tr.isAerial) || (tr.isDash && tr.waypoints));
      lineGlow.setAttribute("d", pathD);
      lineGlow.setAttribute("stroke", tr.color);
      lineGlow.style.opacity = ((isHighTrail ? 0.34 : 0.14) * remain).toFixed(2);

      lineMain.setAttribute("d", pathD);
      lineMain.setAttribute("stroke", tr.color);
      lineMain.setAttribute(
        "stroke-dasharray",
        (isShotBall || tr.isShot || (tr.isDash && tr.waypoints)) ? "" : (betaOn && tr.isAerial) ? "3.4 2.2" : "2.2 1.6"
      );
      lineMain.style.opacity = ((isHighTrail ? 0.92 : 0.44) * remain).toFixed(2);

      if (lineShadow) {
        const groundEndY = Number.isFinite(rawEndY) ? mapPitchY(pitch, rawEndY) : fromY;
        let groundPathD = "";
        if (Number.isFinite(tr.ctrlX) && Number.isFinite(tr.ctrlY)) {
          const u = Number.isFinite(tr.u) ? Math.max(0.02, Math.min(1, tr.u)) : 1;
          const rawSubCx = rawFromX + (tr.ctrlX - rawFromX) * u;
          const rawSubCy = rawFromY + (tr.ctrlY - rawFromY) * u;
          const subCx = mapPitchX(pitch, rawSubCx);
          const subCy = mapPitchY(pitch, rawSubCy);
          groundPathD = `M ${fromX.toFixed(1)} ${fromY.toFixed(1)} Q ${subCx.toFixed(1)} ${subCy.toFixed(1)} ${endX.toFixed(1)} ${groundEndY.toFixed(1)}`;
        } else {
          groundPathD = `M ${fromX.toFixed(1)} ${fromY.toFixed(1)} L ${endX.toFixed(1)} ${groundEndY.toFixed(1)}`;
        }
        lineShadow.setAttribute("d", groundPathD);
        lineShadow.style.opacity = (0.52 * remain).toFixed(2);
      }
    } else {
      pitch.passTrail = null;
      lineGlow.style.opacity = "0";
      lineMain.style.opacity = "0";
      if (lineShadow) {
        lineShadow.style.opacity = "0";
      }
    }
  }
  if (typeof document !== "undefined" && typeof document.querySelector === "function") {
    const ringHost = document.getElementById("live-pitch-world") || document.querySelector(".pitch-world");
    if (ringHost) {
      let passRingEl = document.getElementById("pitch-pass-target-ring");
      if (!passRingEl && typeof document.createElement === "function" && typeof ringHost.appendChild === "function") {
        passRingEl = document.createElement("div");
        passRingEl.id = "pitch-pass-target-ring";
        passRingEl.className = "pitch-pass-target-ring";
        passRingEl.style.display = "none";
        ringHost.appendChild(passRingEl);
      }
      if (passRingEl) {
        const ps = pitch.passState;
        const showRing =
          pitch.ballMode === "PASS_FLIGHT" &&
          ps &&
          state.simSpeed === 1 &&
          (ps.isThroughBall || ps.isOneTwoPass || ps.isWingSwitch);
        if (showRing) {
          const ringColor = ps.isOneTwoPass ? "#facc15" : "#38bdf8";
          passRingEl.style.display = "block";
          passRingEl.style.left = `${mapPitchX(pitch, ps.toX)}%`;
          passRingEl.style.top = `${mapPitchY(pitch, ps.toY)}%`;
          passRingEl.style.borderColor = ringColor;
          passRingEl.classList.toggle("is-wing-switch", Boolean(ps.isWingSwitch));
          passRingEl.classList.toggle("is-one-two", Boolean(ps.isOneTwoPass));
        } else {
          passRingEl.style.display = "none";
        }
      }
    }
  }

  const synLineEl = document.getElementById("pitch-synergy-line");
  const triPolyEl = document.getElementById("pitch-coop-tri-poly");
  if (synLineEl) {
    const sfx = betaOn ? pitch.synergyLinkFx : null;
    if (sfx && now < sfx.start + sfx.duration) {
      const nA = findPitchNode(pitch, sfx.fromUid);
      const nB = findPitchNode(pitch, sfx.toUids?.[0]);
      const nC = sfx.toUids?.[1] ? findPitchNode(pitch, sfx.toUids[1]) : null;
      const remainSyn = Math.max(0, Math.min(1, (sfx.start + sfx.duration - now) / sfx.duration));
      if (nA && nB && nC && sfx.triangle && triPolyEl) {
        const p1 = `${mapPitchX(pitch, nA.x).toFixed(1)},${mapPitchY(pitch, nA.y).toFixed(1)}`;
        const p2 = `${mapPitchX(pitch, nB.x).toFixed(1)},${mapPitchY(pitch, nB.y).toFixed(1)}`;
        const p3 = `${mapPitchX(pitch, nC.x).toFixed(1)},${mapPitchY(pitch, nC.y).toFixed(1)}`;
        triPolyEl.setAttribute("points", `${p1} ${p2} ${p3}`);
        triPolyEl.setAttribute("stroke", sfx.color || "#c084fc");
        triPolyEl.style.opacity = (0.90 * remainSyn).toFixed(2);
        synLineEl.style.opacity = "0";
      } else if (nA && nB) {
        synLineEl.setAttribute("x1", mapPitchX(pitch, nA.x).toFixed(1));
        synLineEl.setAttribute("y1", mapPitchY(pitch, nA.y).toFixed(1));
        synLineEl.setAttribute("x2", mapPitchX(pitch, nB.x).toFixed(1));
        synLineEl.setAttribute("y2", mapPitchY(pitch, nB.y).toFixed(1));
        synLineEl.setAttribute("stroke", sfx.color || "#facc15");
        synLineEl.setAttribute("stroke-width", "2.6");
        synLineEl.style.opacity = (0.88 * remainSyn).toFixed(2);
        if (triPolyEl) triPolyEl.style.opacity = "0";
      } else {
        synLineEl.style.opacity = "0";
        if (triPolyEl) triPolyEl.style.opacity = "0";
      }
    } else {
      pitch.synergyLinkFx = null;
      synLineEl.style.opacity = "0";
      if (triPolyEl) triPolyEl.style.opacity = "0";
    }
  }

  const badgeEl = document.getElementById("pitch-float-badge");
  if (badgeEl) {
    const fb = pitch.floatBadge;
    if (fb && now < fb.until) {
      badgeEl.className = `pitch-float-badge ${fb.cls} is-visible`;
      badgeEl.style.left = `${mapPitchX(pitch, fb.x).toFixed(1)}%`;
      badgeEl.style.top = `${mapPitchY(pitch, fb.y).toFixed(1)}%`;
      const fKey = `${fb.iconCat || ""}|${fb.text}`;
      if (badgeEl.dataset.renderKey !== fKey) {
        badgeEl.dataset.renderKey = fKey;
        const iconHTML = fb.iconCat ? renderPitchIconTag(fb.iconCat, "badge-move-icon") : "";
        badgeEl.innerHTML = `${iconHTML}<span>${fb.text}</span>`;
      }
    } else {
      badgeEl.className = "pitch-float-badge";
    }
  }
  syncNodeBadgesDOM(pitch, now);

  const gLeft = document.getElementById("pitch-goal-left");
  const gRight = document.getElementById("pitch-goal-right");
  if (gLeft && gRight) {
    const activeFlash = pitch.goalFlashUntil && now < pitch.goalFlashUntil ? mapPitchSide(pitch, pitch.goalFlashSide) : null;
    gLeft.classList.toggle("goal-flash", activeFlash === "left");
    gRight.classList.toggle("goal-flash", activeFlash === "right");
  }

  updatePitchCameraTransform(pitch, now, false);
  positionCoopBannerBelowCaster(coopBannerEl, activeCoopFreeze);
}

function positionCoopBannerBelowCaster(coopBannerEl, activeCoopFreeze) {
  if (!coopBannerEl || !activeCoopFreeze) return;
  const vp = document.getElementById("live-tactical-pitch-viewport");
  if (!vp) return;
  const vr = vp.getBoundingClientRect();
  if (vr.width <= 0 || vr.height <= 0) return;

  const uids = [activeCoopFreeze.shooterUid, ...(activeCoopFreeze.partnerUids || [])].filter(Boolean);
  let maxBottom = -Infinity;
  let minLeft = Infinity;
  let maxRight = -Infinity;
  uids.forEach((u) => {
    const el = document.getElementById(`pnode-${u}`);
    if (!el) return;
    const r = el.getBoundingClientRect();
    if (r.width <= 0 || r.height <= 0) return;
    if (r.bottom > maxBottom) maxBottom = r.bottom;
    if (r.left < minLeft) minLeft = r.left;
    if (r.right > maxRight) maxRight = r.right;
  });
  if (!Number.isFinite(maxBottom)) return;

  const br = coopBannerEl.getBoundingClientRect();
  const bw = br.width || 180;
  const bh = br.height || 38;
  const padX = 10;
  const padTop = 42;
  const padBottom = 10;
  const gapBelow = 14;

  const relCenterX = ((minLeft + maxRight) * 0.5) - vr.left;
  const clampedLeft = Math.max(bw * 0.5 + padX, Math.min(vr.width - bw * 0.5 - padX, relCenterX));
  const relTop = (maxBottom - vr.top) + gapBelow;
  const clampedTop = Math.max(padTop, Math.min(vr.height - bh - padBottom, relTop));

  coopBannerEl.style.left = `${Math.round(clampedLeft)}px`;
  coopBannerEl.style.top = `${Math.round(clampedTop)}px`;
}

function updatePitchCameraTransform(pitch, now = performance.now(), snapImmediate = false) {
  if (!pitch) return;
  const viewportEl = document.getElementById("live-tactical-pitch-viewport");
  const worldEl = document.getElementById("live-pitch-world");
  if (!viewportEl || !worldEl) return;

  const camEl = typeof viewportEl.querySelector === "function" ? viewportEl.querySelector(".pitch-3d-camera") : null;
  if (
    snapImmediate ||
    !pitch._camMetrics ||
    pitch._camMetricsViewport !== viewportEl ||
    now - (pitch._camMetricsAt || 0) > 600
  ) {
    const vwRead = viewportEl.clientWidth;
    const vhRead = viewportEl.clientHeight;
    const wwRead = worldEl.offsetWidth;
    const whRead = worldEl.offsetHeight;
    const cwRead = camEl && camEl.clientWidth > 0 ? camEl.clientWidth : vwRead;
    const chRead = camEl && camEl.clientHeight > 0 ? camEl.clientHeight : vhRead;
    pitch._camMetrics = { vw: vwRead, vh: vhRead, ww: wwRead, wh: whRead, cw: cwRead, ch: chRead };
    pitch._camMetricsViewport = viewportEl;
    pitch._camMetricsAt = now;
  }
  const { vw, vh, ww, wh, cw, ch } = pitch._camMetrics;
  if (vw <= 0 || vh <= 0 || ww <= 0 || wh <= 0) return;

  const isCompactCam = cw < 680 || (ww / Math.max(1, cw)) > 3.6;

  const lastNow = pitch.camLastNow || now;
  const camDt = Math.min(0.05, Math.max(0.004, (now - lastNow) / 1000));
  pitch.camLastNow = now;

  // Foco suave da câmera acompanhando a bola, ação aérea, duelos e close anime de chute especial
  const ballPosX = Number.isFinite(pitch.ballX) ? pitch.ballX : 50;
  const ballPosY = Number.isFinite(pitch.ballY) ? pitch.ballY : 50;
  let targetX = ballPosX;
  let targetY = ballPosY;
  const activeFreeze = pitch.coopFreeze && now < pitch.coopFreeze.start + pitch.coopFreeze.duration ? pitch.coopFreeze : null;
  const activeKickStrike = pitch.kickStrikeFx && now < pitch.kickStrikeFx.start + pitch.kickStrikeFx.duration ? pitch.kickStrikeFx : null;
  if (!activeKickStrike && pitch.kickStrikeFx) pitch.kickStrikeFx = null;
  const camHoldFx = activeFreeze || activeKickStrike;
  const airActor = pitch.airAction ? findPitchNode(pitch, pitch.airAction.actorUid) : null;
  if (camHoldFx && Number.isFinite(camHoldFx.targetX) && Number.isFinite(camHoldFx.targetY)) {
    targetX = camHoldFx.targetX;
    targetY = camHoldFx.targetY;
  } else if (airActor) {
    targetX = airActor.x;
    targetY = airActor.y;
  } else if (pitch.ballFlight) {
    if (isCompactCam) {
      targetX = targetX * 0.84 + pitch.ballFlight.toX * 0.16;
      targetY = targetY * 0.84 + pitch.ballFlight.toY * 0.16;
    } else {
      targetX = targetX * 0.72 + pitch.ballFlight.toX * 0.28;
      targetY = targetY * 0.78 + pitch.ballFlight.toY * 0.22;
    }
  } else if (pitch.passState && pitch.ballMode === "PASS_FLIGHT") {
    if (isCompactCam) {
      targetX = targetX * 0.88 + pitch.passState.toX * 0.12;
      targetY = targetY * 0.88 + pitch.passState.toY * 0.12;
    } else {
      targetX = targetX * 0.8 + pitch.passState.toX * 0.2;
      targetY = targetY * 0.85 + pitch.passState.toY * 0.15;
    }
  } else if (pitch.ballMode === "LOOSE_BALL" && pitch.looseState) {
    const leadMul = isCompactCam ? 0.08 : 0.12;
    targetX = Math.max(6, Math.min(94, targetX + (pitch.looseState.vx || 0) * leadMul));
    targetY = Math.max(9, Math.min(91, targetY + (pitch.looseState.vy || 0) * leadMul));
  } else if (pitch.ballMode === "CARRIED" && pitch.carrierUid) {
    const carrier = findPitchNode(pitch, pitch.carrierUid);
    if (carrier) {
      const lookCap = isCompactCam ? 4.2 : 7.0;
      const dirBias = isCompactCam ? 2.0 : 3.5;
      targetX += Math.max(-lookCap, Math.min(lookCap, (carrier.vx || 0) * (isCompactCam ? 0.14 : 0.22) + (carrier.side === "user" ? dirBias : -dirBias)));
      const challenger = pitch.challengerUid ? findPitchNode(pitch, pitch.challengerUid) : null;
      if (challenger && Math.hypot(challenger.x - carrier.x, challenger.y - carrier.y) <= 12) {
        targetX = targetX * 0.78 + challenger.x * 0.22;
        targetY = targetY * 0.78 + challenger.y * 0.22;
      }
    }
  }

  if (pitch.camX === undefined) pitch.camX = targetX;
  if (pitch.camY === undefined) pitch.camY = targetY;

  if (snapImmediate || pitch.camSnap) {
    pitch.camX = targetX;
    pitch.camY = targetY;
    pitch.camSnap = false;
  } else {
    let camSpeed = camHoldFx ? 17.5 : (state.simSpeed === 4 ? 13 : state.simSpeed === 2 ? 8.8 : 5.4);
    if (isCompactCam && !camHoldFx) camSpeed *= 1.48;
    const alpha = 1 - Math.exp(-camSpeed * camDt);
    pitch.camX += (targetX - pitch.camX) * alpha;
    pitch.camY += (targetY - pitch.camY) * alpha;
  }

  let focusPxX = (mapPitchX(pitch, pitch.camX) / 100) * ww;
  let focusPxY = (mapPitchY(pitch, pitch.camY) / 100) * wh;
  if (!camHoldFx && isCompactCam && ww > cw) {
    const ballPxX = (mapPitchX(pitch, ballPosX) / 100) * ww;
    const maxOffsetX = cw * 0.30;
    if (ballPxX - focusPxX > maxOffsetX) focusPxX = ballPxX - maxOffsetX;
    else if (focusPxX - ballPxX > maxOffsetX) focusPxX = ballPxX + maxOffsetX;
    pitch.camX = mapPitchX(pitch, (focusPxX / ww) * 100);
  }
  if (!camHoldFx && isCompactCam && wh > ch) {
    const ballPxY = (mapPitchY(pitch, ballPosY) / 100) * wh;
    const maxOffsetY = ch * 0.28;
    if (ballPxY - focusPxY > maxOffsetY) focusPxY = ballPxY - maxOffsetY;
    else if (focusPxY - ballPxY > maxOffsetY) focusPxY = ballPxY + maxOffsetY;
    pitch.camY = mapPitchY(pitch, (focusPxY / wh) * 100);
  }

  const tx = ww > cw
    ? Math.round(Math.min(0, Math.max(cw - ww, cw * 0.5 - focusPxX)))
    : Math.round((cw - ww) * 0.5);
  const anchorRatioY = activeFreeze && !activeFreeze.noZoom ? (isCompactCam ? 0.44 : 0.45) : 0.5;
  const ty = wh > ch
    ? Math.round(Math.min(0, Math.max(ch - wh, ch * anchorRatioY - focusPxY)))
    : Math.round((ch - wh) * 0.5);
  worldEl.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;

  if (camEl) {
    const baseZoom = 1.0;
    let targetZoom = activeFreeze && !activeFreeze.noZoom
      ? (isCompactCam ? 1.14 : 1.22)
      : activeKickStrike
      ? (isCompactCam ? 1.20 : 1.28)
      : baseZoom;
    if (!camHoldFx && pitch.airAction) targetZoom = Math.max(targetZoom, baseZoom + 0.045);
    let shakeX = 0;
    let shakeY = 0;
    if (pitch.camFx) {
      const cf = pitch.camFx;
      const elapsed = now - cf.start;
      if (elapsed >= cf.duration) {
        pitch.camFx = null;
      } else {
        const remain = 1 - elapsed / cf.duration;
        if (cf.kind === "zoom-punch") {
          targetZoom = Math.max(targetZoom, baseZoom + 0.045 * Math.sin((elapsed / cf.duration) * Math.PI));
        } else if (cf.kind === "clash-rumble") {
          targetZoom = Math.max(targetZoom, baseZoom + 0.065);
          shakeX = Math.sin(elapsed * 0.14) * 1.2;
          shakeY = Math.cos(elapsed * 0.17) * 0.9;
        } else if (cf.kind === "shake-goal") {
          targetZoom = Math.max(targetZoom, baseZoom + 0.04);
          shakeX = Math.sin(elapsed * 0.095) * 3.0 * remain;
          shakeY = Math.cos(elapsed * 0.12) * 2.2 * remain;
        } else {
          shakeX = Math.sin(elapsed * 0.11) * 1.7 * remain;
          shakeY = Math.cos(elapsed * 0.13) * 1.1 * remain;
        }
      }
    }
    const curZoom = Number.isFinite(pitch._camZoom) ? pitch._camZoom : baseZoom;
    const zoomRate = activeFreeze ? 14.0 : 11.5;
    const nextZoom = snapImmediate ? targetZoom : curZoom + (targetZoom - curZoom) * (1 - Math.exp(-zoomRate * camDt));
    pitch._camZoom = nextZoom;
    if (Math.abs(nextZoom - 1) < 0.002 && Math.abs(shakeX) < 0.1 && Math.abs(shakeY) < 0.1) {
      camEl.style.transform = "rotateX(22deg)";
    } else {
      camEl.style.transform = `translate3d(${Math.round(shakeX)}px, ${Math.round(shakeY)}px, 0) rotateX(22deg) scale(${nextZoom.toFixed(4)})`;
    }
    if (activeFreeze && !activeFreeze.noBanner && snapImmediate) {
      positionCoopBannerBelowCaster(document.getElementById("pitch-coop-banner"), activeFreeze);
    }
  }
}

if (typeof window !== "undefined" && typeof window.addEventListener === "function" && !window._pitchResizeHookInstalled) {
  window._pitchResizeHookInstalled = true;
  window.addEventListener("resize", () => {
    const activePitch = typeof state !== "undefined" ? state?.tournament?.liveState?.pitch : null;
    if (activePitch) {
      activePitch._camMetrics = null;
      updatePitchCameraTransform(activePitch, performance.now(), true);
    }
  });
}

function startPitchRafLoop(st) {
  if (state.tournament.pitchRafId) {
    cancelAnimationFrame(state.tournament.pitchRafId);
    state.tournament.pitchRafId = null;
  }
  const loopGen = (state.tournament._pitchRafGen = (state.tournament._pitchRafGen || 0) + 1);

  let lastNow = performance.now();

  const step = (now) => {
    if (loopGen !== state.tournament._pitchRafGen) return;
    if (state.phase !== "tournament" || !st || !st.pitch) {
      state.tournament.pitchRafId = null;
      return;
    }

    const pitchEl = document.getElementById("live-pitch-box");
    if (!pitchEl) {
      state.tournament.pitchRafId = null;
      return;
    }

    const pitch = st.pitch;
    const rawDt = Math.min(0.036, Math.max(0.004, (now - lastNow) / 1000));
    lastNow = now;

    const isPaused = Boolean(
      state.tournament.pendingBeatFinish ||
      state.tournament.pendingClashFinish ||
      state.tournament.pendingWhistleFinish ||
      state.tournament.pendingShotFlightFinish ||
      state.tournament.pendingNetFlightFinish
    );
    if (!st.finished && st.running && !isPaused) {
      const simDtTotal = rawDt * getSpeedMultiplier();
      const subSteps = Math.min(8, Math.max(1, Math.ceil(simDtTotal / 0.028)));
      const subDt = simDtTotal / subSteps;
      for (let s = 0; s < subSteps; s++) {
        if (
          loopGen !== state.tournament._pitchRafGen ||
          state.tournament.pendingBeatFinish ||
          state.tournament.pendingClashFinish ||
          state.tournament.pendingWhistleFinish ||
          state.tournament.pendingShotFlightFinish ||
          state.tournament.pendingNetFlightFinish ||
          st.finished ||
          !st.running
        ) {
          break;
        }
        stepContinuousPhysics(st, pitch, subDt);
      }
    }

    if (loopGen !== state.tournament._pitchRafGen) return;
    const renderNow = Math.max(now, performance.now());
    renderPitchDOMFrame(pitch, st, renderNow);

    if (loopGen !== state.tournament._pitchRafGen) return;
    if (!st.finished || pitch.ballFlight || pitch.goalBurstFx || pitch.goalNetBall) {
      state.tournament.pitchRafId = requestAnimationFrame(step);
    } else {
      state.tournament.pitchRafId = null;
    }
  };

  state.tournament.pitchRafId = requestAnimationFrame(step);
}

function getEffectiveCarrierRole(carrier) {
  if (!carrier) return "MF";
  if (carrier.side === "user") {
    if (carrier.x >= 60 && carrier.role !== "GK") return "FW";
    if (carrier.x >= 36 && carrier.role === "DF") return "MF";
  } else {
    if (carrier.x <= 40 && carrier.role !== "GK") return "FW";
    if (carrier.x <= 64 && carrier.role === "DF") return "MF";
  }
  return carrier.role;
}

function pickWeightedNode(candidates) {
  if (!candidates || candidates.length === 0) return null;
  const weights = candidates.map((n) => {
    const staminaW = Math.max(0.25, n.stamina / 100);
    const skillW = Math.pow(Math.max(55, n.effOvr) / 80, 0.7);
    return staminaW * skillW;
  });
  const total = weights.reduce((a, b) => a + b, 0);
  let r = Math.random() * total;
  for (let i = 0; i < candidates.length; i++) {
    r -= weights[i];
    if (r <= 0) return candidates[i];
  }
  return candidates[candidates.length - 1];
}

function pitchVisDist(ax, ay, bx, by) {
  return Math.hypot(bx - ax, (by - ay) * 0.52);
}

function estimateDefenderInterceptTime(defNode, targetX, targetY, ballTime, reach = 2.15, speedScale = 1.0) {
  if (!defNode || defNode.sentOff || (defNode.staggerTimer || 0) > 0) return 99;
  const prof = getNodePersonality(defNode);
  const ant = Number.isFinite(prof.anticipation) ? prof.anticipation : 0.52;
  const vx = Number(defNode.vx) || 0;
  const vy = Number(defNode.vy) || 0;
  const momT = Math.min(0.22, Math.max(0, ballTime) * 0.45);
  const px = (defNode.x ?? 50) + vx * momT;
  const py = (defNode.y ?? 50) + vy * momT;
  const toTx = targetX - (defNode.x ?? 50);
  const toTy = targetY - (defNode.y ?? 50);
  const spdMag = Math.hypot(vx, vy);
  const distMag = Math.hypot(toTx, toTy);
  const movingToward = spdMag > 1.2 && distMag > 0.4 ? (vx * toTx + vy * toTy) / (spdMag * distMag) : 0;
  const tReact = movingToward > 0.25 ? 0.06 + (1 - ant) * 0.10 : 0.14 + (1 - ant) * 0.14;
  const stamMul = (defNode.stamina ?? 100) < 45 ? 0.84 : 1.0;
  const effSpeed = Math.max(6, (defNode.maxSpeed || 13) * stamMul * (1.06 + ant * 0.18) * speedScale);
  const distToCut = Math.max(0, pitchVisDist(px, py, targetX, targetY) - reach);
  return tReact + distToCut / effSpeed;
}

function computeBestInterceptPointOnPass(node, ps, pitch) {
  if (!node || !ps) return null;
  const prof = getNodePersonality(node);
  const ant = Number.isFinite(prof.anticipation) ? prof.anticipation : 0.52;
  const fromX = ps.fromX ?? 50;
  const fromY = ps.fromY ?? 50;
  const toX = ps.toX ?? 50;
  const toY = ps.toY ?? 50;
  const cpx = Number.isFinite(ps.ctrlX) ? ps.ctrlX : (fromX + toX) * 0.5;
  const cpy = Number.isFinite(ps.ctrlY) ? ps.ctrlY : (fromY + toY) * 0.5;
  const midX = (fromX + toX) * 0.5;
  const midY = (fromY + toY) * 0.5;
  const curveRead = 0.45 + ant * 0.55;
  const readCtrlX = midX + (cpx - midX) * curveRead;
  const readCtrlY = midY + (cpy - midY) * curveRead;
  const duration = Math.max(0.22, Number(ps.duration) || 0.6);
  const curProg = Math.max(0, Math.min(0.96, Number(ps.progress) || 0));
  const peakZ = Number(ps.peakZ) || 0;
  const sprintEst = Math.min(1.56, 1.16 + (prof.combativeness || 0.5) * 0.16 + ant * 0.22);
  const effSpd = Math.max(6, (node.maxSpeed || 13) * ((node.stamina ?? 100) < 45 ? 0.84 : 1.0) * sprintEst);

  const startS = Math.min(0.96, Math.max(0.20, curProg + 0.08));
  const steps = 6;
  let bestCut = null;
  let fallbackEnd = null;

  for (let i = 0; i < steps; i++) {
    const s = i === steps - 1 ? 1.0 : startS + ((1.0 - startS) * i) / (steps - 1);
    const bz = peakZ > 0 ? 4 * s * (1 - s) * peakZ : 0;
    const u = easePassProgress(Math.min(1, s));
    const pt = evalQuadraticBezier(fromX, fromY, readCtrlX, readCtrlY, toX, toY, u);
    const bx = Math.max(8, Math.min(92, pt.x));
    const by = Math.max(10, Math.min(90, pt.y));
    const tRem = Math.max(0.06, (s - curProg) * duration);
    const tNeed = Math.max(0, pitchVisDist(node.x, node.y, bx, by) - 2.15) / effSpd;
    const margin = tRem - tNeed;

    if (s >= 0.99) {
      fallbackEnd = { tx: bx, ty: by, s: 1.0, margin, canCut: margin >= -0.06 };
    }
    if (bz > 0.44 && s < 0.90) continue;
    if (margin >= -0.06 && (!bestCut || s < bestCut.s)) {
      bestCut = { tx: bx, ty: by, s, margin, canCut: true };
      break;
    }
  }
  return bestCut || fallbackEnd || { tx: Math.max(8, Math.min(92, toX)), ty: Math.max(10, Math.min(90, toY)), s: 1.0, margin: -1, canCut: false };
}

function evaluateTrajectorySafety(fromX, fromY, ctrlX, ctrlY, toX, toY, duration, peakZ, receiver, defNodes, attIsUser, opts = {}) {
  const activeDefs = (defNodes || []).filter((d) => d && d.role !== "GK" && !d.sentOff && (d.staggerTimer || 0) <= 0);
  const oppGk = (defNodes || []).find((d) => d && d.role === "GK" && !d.sentOff && (d.staggerTimer || 0) <= 0) || null;
  const safeDur = Math.max(0.20, Number(duration) || 0.55);
  const samples = [0.18, 0.32, 0.46, 0.60, 0.74, 0.88];
  const isRouteOfSky = Boolean(opts.isRouteOfSky);
  const passerReadFactor = Number.isFinite(opts.passerReadFactor) ? opts.passerReadFactor : 0.70;
  const defSpeedScale = 0.54 + passerReadFactor * 0.48;

  let minLaneMargin = 9.0;
  let gkMargin = 9.0;
  let contestedCount = 0;
  let directBlocker = false;

  for (let i = 0; i < samples.length; i++) {
    const s = samples[i];
    const z = peakZ > 0 ? 4 * s * (1 - s) * peakZ : 0;
    const u = easePassProgress(s);
    const pos = evalQuadraticBezier(fromX, fromY, ctrlX, ctrlY, toX, toY, u);
    const tBall = s * safeDur;

    if (z <= 0.42) {
      for (let j = 0; j < activeDefs.length; j++) {
        const d = activeDefs[j];
        if (pitchVisDist(d.x, d.y, pos.x, pos.y) <= 2.40) {
          directBlocker = true;
        }
        const margin = estimateDefenderInterceptTime(d, pos.x, pos.y, tBall, 2.25, defSpeedScale) - tBall;
        if (margin < minLaneMargin) minLaneMargin = margin;
        if (margin < 0.14) contestedCount++;
      }
    }
    if (oppGk && s >= 0.58) {
      const inGkBox = (attIsUser ? pos.x >= 79.5 : pos.x <= 20.5) && Math.abs(pos.y - 50) <= 20.5;
      if (inGkBox) {
        const gM = estimateDefenderInterceptTime(oppGk, pos.x, pos.y, tBall, peakZ >= 0.65 ? 3.5 : 3.2, defSpeedScale) - tBall;
        if (gM < gkMargin) gkMargin = gM;
      }
    }
  }

  // Endpoint receiver vs defender arrival race
  const recVx = Number(receiver?.vx) || 0;
  const recVy = Number(receiver?.vy) || 0;
  const recMomT = Math.min(0.20, safeDur * 0.40);
  const recPx = (receiver?.x ?? toX) + recVx * recMomT;
  const recPy = (receiver?.y ?? toY) + recVy * recMomT;
  const recSpd = Math.max(7, (receiver?.maxSpeed || 14) * ((receiver?.stamina ?? 100) < 45 ? 0.86 : 1.0) * (opts.isThroughBall ? 1.48 : 1.25));
  const tRec = Math.max(0, pitchVisDist(recPx, recPy, toX, toY) - 1.75) / recSpd;

  let tDefEnd = 9.0;
  let closestEndDef = null;
  let endMinDefDist = 99;
  let recNowMinDefDist = 99;
  const recCurX = receiver?.x ?? toX;
  const recCurY = receiver?.y ?? toY;
  for (let j = 0; j < activeDefs.length; j++) {
    const d = activeDefs[j];
    const dToEnd = pitchVisDist(d.x, d.y, toX, toY);
    if (dToEnd < endMinDefDist) endMinDefDist = dToEnd;
    if (dToEnd <= 3.10) {
      directBlocker = true;
    }
    const dToRecNow = pitchVisDist(d.x, d.y, recCurX, recCurY);
    if (dToRecNow < recNowMinDefDist) recNowMinDefDist = dToRecNow;
    const tD = estimateDefenderInterceptTime(d, toX, toY, safeDur, 2.05, defSpeedScale);
    if (tD < tDefEnd) {
      tDefEnd = tD;
      closestEndDef = d;
    }
  }
  const receiverMarkDist = Math.min(endMinDefDist, opts.isThroughBall || opts.isCross ? 99 : recNowMinDefDist);
  if (!opts.isThroughBall && !opts.isCross && recNowMinDefDist <= 3.00) {
    directBlocker = true;
  }
  const endInGkBox = oppGk && (attIsUser ? toX >= 79.5 : toX <= 20.5) && Math.abs(toY - 50) <= 20.5;
  if (endInGkBox) {
    const gEndM = estimateDefenderInterceptTime(oppGk, toX, toY, safeDur, peakZ >= 0.65 ? 3.5 : 3.2, defSpeedScale) - safeDur;
    if (gEndM < gkMargin) gkMargin = gEndM;
    const tGkEnd = gEndM + safeDur;
    if (tGkEnd < tDefEnd) tDefEnd = tGkEnd;
  }

  let endpointMargin = tDefEnd - Math.max(tRec, safeDur * 0.92);
  if (opts.underPressure) {
    minLaneMargin -= 0.025;
    endpointMargin -= 0.025;
  }
  if (peakZ >= 0.62 && closestEndDef && Math.abs(tDefEnd - tRec) <= 0.15) {
    endpointMargin += (((receiver?.attrs?.fis || 75) - (closestEndDef.attrs?.fis || 75)) * 0.008);
  }

  const gkDanger = gkMargin < 0.12;
  let safetyScore;
  if (directBlocker || minLaneMargin < -0.05 || endpointMargin < -0.10 || gkDanger) {
    const worst = Math.min(directBlocker ? -0.15 : 1, minLaneMargin, endpointMargin, gkDanger ? gkMargin - 0.18 : 1);
    safetyScore = Math.max(0.02, Math.min(0.14, 0.14 + worst * 0.25));
  } else if (minLaneMargin < 0.16 || endpointMargin < 0.12) {
    const lanePart = Math.max(0, Math.min(1, (minLaneMargin + 0.05) / 0.21));
    const endPart = Math.max(0, Math.min(1, (endpointMargin + 0.10) / 0.22));
    safetyScore = 0.18 + Math.min(lanePart, endPart) * 0.34 + (lanePart * 0.08 + endPart * 0.08);
  } else {
    const lanePart = Math.max(0, Math.min(1, (minLaneMargin - 0.16) / 0.40));
    const endPart = Math.max(0, Math.min(1, (endpointMargin - 0.12) / 0.42));
    safetyScore = 0.72 + Math.min(lanePart, endPart) * 0.18 + (lanePart + endPart) * 0.05;
  }
  if (contestedCount >= 2 && safetyScore > 0.20) {
    safetyScore = Math.max(0.18, safetyScore - 0.08 * (contestedCount - 1));
  }
  if (isRouteOfSky && peakZ >= 0.62) {
    safetyScore = Math.min(0.98, safetyScore + 0.10);
  }

  return {
    minLaneMargin,
    endpointMargin,
    gkMargin,
    receiverMarkDist,
    safetyScore: Math.max(0.02, Math.min(1.0, safetyScore)),
    contestedCount
  };
}

function evaluatePassPlan(carrier, receiver, defNodes, pitch, opts = {}) {
  if (!carrier || !receiver || carrier.uid === receiver.uid) return null;
  const attIsUser = carrier.side === "user";
  const fwdDir = attIsUser ? 1 : -1;
  const prof = getNodePersonality(carrier);
  const recProf = getNodePersonality(receiver);
  const fromX = Number.isFinite(pitch?.ballX) ? pitch.ballX : (carrier.x ?? 50);
  const fromY = Number.isFinite(pitch?.ballY) ? pitch.ballY : (carrier.y ?? 50);
  const isGkOutlet = Boolean(opts.isGkOutlet || carrier.role === "GK");
  const isKickoffPass = Boolean(opts.isKickoffPass);
  const isCutback = Boolean(opts.isCutback);
  const isCross = Boolean(opts.isCross);
  const isOneTwoPass = Boolean(opts.isOneTwoPass);
  const isReturnOneTwo = Boolean(opts.isReturnOneTwo);
  const safeRestart = Boolean(opts.safeRestart);
  const forceClearance = Boolean(opts.forceClearance);
  const isRouteOfSky = Boolean(
    attIsUser && !pitch?.is5v5 && (pitch?.hissatsuTacticTimer || 0) > 0 && pitch?.activeHissatsuTacticId === "route_of_sky"
  );
  const passerReadFactor = Math.max(
    0.32,
    Math.min(
      0.90,
      0.20 + (prof.vision || 0.55) * 0.46 + (prof.passPrecision || 0.55) * 0.24 - ((carrier.stamina ?? 100) < 45 ? 0.12 : 0)
    )
  );

  const oppOutfieldDefs = (defNodes || []).filter((d) => d && d.role !== "GK" && !d.sentOff);
  const carrierUnderPress = oppOutfieldDefs.some((d) => (d.staggerTimer || 0) <= 0 && pitchVisDist(d.x, d.y, carrier.x, carrier.y) < 4.8);
  const oppGk = (defNodes || []).find((d) => d && d.role === "GK" && !d.sentOff) || null;
  const oppDefLineX = oppOutfieldDefs.length > 0
    ? (attIsUser ? Math.max(...oppOutfieldDefs.map((d) => d.x)) : Math.min(...oppOutfieldDefs.map((d) => d.x)))
    : (attIsUser ? 84 : 16);

  const wasOffsideAtPassTime = Boolean(
    !pitch?.is5v5 &&
      !isKickoffPass &&
      (attIsUser
        ? (receiver.x > 50 && receiver.x > carrier.x + 0.8 && receiver.x > oppDefLineX + 0.8)
        : (receiver.x < 50 && receiver.x < carrier.x - 0.8 && receiver.x < oppDefLineX - 0.8))
  );

  const rx = Number.isFinite(receiver.x) ? receiver.x : 50;
  const ry = Number.isFinite(receiver.y) ? receiver.y : 50;
  const forwardGain = attIsUser ? (rx - carrier.x) : (carrier.x - rx);
  const forwardSpace = attIsUser ? (oppDefLineX - rx) : (rx - oppDefLineX);
  const minSafeX = attIsUser ? 8 : (oppGk ? Math.max(15, oppGk.x + 6.8) : 15);
  const maxSafeX = attIsUser ? (oppGk ? Math.min(85, oppGk.x - 6.8) : 85) : 92;

  const evalSpaceLead = (lx, ly) => {
    const cx = Math.max(minSafeX, Math.min(maxSafeX, lx));
    const cy = Math.max(12, Math.min(88, ly));
    const d = Math.hypot(cx - fromX, cy - fromY) || 0.1;
    const estSpd = 34 + Math.max(0, ((carrier.attrs?.tec || 75) - 70) * 0.08);
    const estDur = Math.max(0.32, Math.min(1.08, d / estSpd));
    const ev = evaluateTrajectorySafety(fromX, fromY, (fromX + cx) * 0.5, (fromY + cy) * 0.5, cx, cy, estDur, 0, receiver, defNodes, attIsUser, { isThroughBall: true, isRouteOfSky, passerReadFactor, underPressure: carrierUnderPress });
    return { x: cx, y: cy, ...ev };
  };

  let leadX = rx;
  let leadY = ry;
  let isThroughBall = false;

  const eligibleThrough = Boolean(
    !isKickoffPass &&
      !isCutback &&
      !isCross &&
      !isGkOutlet &&
      !safeRestart &&
      !isOneTwoPass &&
      !wasOffsideAtPassTime &&
      (opts.forceSpacePass ||
        isReturnOneTwo ||
        (forwardGain >= 1.5 && (forwardSpace >= 4.5 || forwardGain >= 4)))
  );

  const computeFeetLead = () => {
    const rawD = Math.hypot(rx - fromX, ry - fromY);
    const estT = Math.max(0.18, Math.min(0.62, rawD / 35));
    const velFactor = 0.42 + (prof.passPrecision || 0.55) * 0.22;
    let fx = rx + Math.max(-5.2, Math.min(5.2, (receiver.vx || 0) * estT * velFactor));
    let fy = ry + Math.max(-4.2, Math.min(4.2, (receiver.vy || 0) * estT * velFactor));
    if (!isGkOutlet && !safeRestart) {
      let nearestDef = null;
      let nearestDD = 8.0;
      let secondDef = null;
      for (let i = 0; i < oppOutfieldDefs.length; i++) {
        const d = oppOutfieldDefs[i];
        if ((d.staggerTimer || 0) > 0) continue;
        const dd = Math.hypot(d.x - fx, d.y - fy);
        if (dd < nearestDD) {
          secondDef = nearestDef;
          nearestDD = dd;
          nearestDef = d;
        } else if (!secondDef || dd < Math.hypot(secondDef.x - fx, secondDef.y - fy)) {
          secondDef = d;
        }
      }
      if (nearestDef && nearestDD > 0.15) {
        const awayMag = (0.75 + (prof.passPrecision || 0.55) * 0.65) * Math.min(1, (8.0 - nearestDD) / 4.2);
        const candFx = fx + ((fx - nearestDef.x) / nearestDD) * awayMag;
        const candFy = fy + ((fy - nearestDef.y) / nearestDD) * awayMag;
        const secondOk = !secondDef || Math.hypot(secondDef.x - candFx, secondDef.y - candFy) >= 4.5;
        if (secondOk) {
          fx = candFx;
          fy = candFy;
        }
      }
    }
    const fMinX = receiver.role === "GK" ? 5 : minSafeX;
    const fMaxX = receiver.role === "GK" ? 95 : maxSafeX;
    return {
      x: Math.max(fMinX, Math.min(fMaxX, fx)),
      y: Math.max(13, Math.min(87, fy))
    };
  };

  if (isKickoffPass) {
    leadX = Number.isFinite(rx) ? rx : 50;
    leadY = Number.isFinite(ry) ? ry : 44.2;
  } else if (isCutback) {
    const cutMinX = attIsUser ? 70 : 16.5;
    const cutMaxX = attIsUser ? 83.5 : 30;
    leadX = Math.max(cutMinX, Math.min(cutMaxX, rx + (receiver.vx || 0) * 0.22));
    leadY = Math.max(24, Math.min(76, ry + (receiver.vy || 0) * 0.22));
  } else if (isCross) {
    const crossMinX = attIsUser ? 74 : (oppGk ? Math.max(16.5, oppGk.x + 6.8) : 16.5);
    const crossMaxX = attIsUser ? (oppGk ? Math.min(83.5, oppGk.x - 6.8) : 83.5) : 26;
    const rawCrossX = rx + (receiver.vx || 0) * 0.20 + fwdDir * 1.0;
    leadX = Math.max(Math.min(crossMinX, crossMaxX), Math.min(Math.max(crossMinX, crossMaxX), rawCrossX));
    const gkAvoidOffset = oppGk && Math.abs(ry - oppGk.y) < 7.5 ? (ry >= oppGk.y ? 3.2 : -3.2) : 0;
    leadY = Math.max(22, Math.min(78, ry + (receiver.vy || 0) * 0.16 + gkAvoidOffset));
  } else if (eligibleThrough) {
    let awayYSign = ry < 50 ? 1 : -1;
    let closestD = null;
    let closestDD = 99;
    oppOutfieldDefs.forEach((d) => {
      const dd = Math.hypot(d.x - rx, d.y - ry);
      if (dd < closestDD) {
        closestDD = dd;
        closestD = d;
      }
    });
    if (closestD) awayYSign = ry >= closestD.y ? 1 : -1;
    else if (oppGk && Math.abs(ry - oppGk.y) < 10) awayYSign = ry >= oppGk.y ? 1 : -1;

    let pockets;
    if (isReturnOneTwo) {
      const aheadDashX = attIsUser
        ? Math.max(rx + 6.5, fromX + 3.5)
        : Math.min(rx - 6.5, fromX - 3.5);
      pockets = [
        evalSpaceLead(rx + fwdDir * 4.5, ry + (receiver.vy || 0) * 0.16),
        evalSpaceLead(rx + fwdDir * 7.5, ry + awayYSign * 2.4),
        evalSpaceLead(aheadDashX, ry + awayYSign * 2.8)
      ].sort((a, b) => (b.safetyScore + b.endpointMargin * 0.8) - (a.safetyScore + a.endpointMargin * 0.8));
    } else {
      const shortMag = 5.2 + (prof.passPrecision || 0.55) * 1.6;
      const deepMag = 7.8 + (prof.passPrecision || 0.55) * 2.7;
      pockets = [
        evalSpaceLead(rx + fwdDir * shortMag, ry + (receiver.vy || 0) * 0.18),
        evalSpaceLead(rx + fwdDir * deepMag, ry + (receiver.vy || 0) * 0.12),
        evalSpaceLead(rx + fwdDir * ((shortMag + deepMag) * 0.5), ry + awayYSign * 4.5)
      ].sort((a, b) => (b.safetyScore + b.endpointMargin * 0.8) - (a.safetyScore + a.endpointMargin * 0.8));
    }

    const bestPocket = pockets[0];
    if (
      bestPocket &&
      ((bestPocket.endpointMargin >= 0.04 && bestPocket.safetyScore >= 0.38) ||
        (isReturnOneTwo && bestPocket.safetyScore >= 0.26 && bestPocket.endpointMargin >= -0.02) ||
        (opts.forceSpacePass && !isReturnOneTwo))
    ) {
      leadX = bestPocket.x;
      leadY = bestPocket.y;
      isThroughBall = true;
    } else {
      const feet = computeFeetLead();
      leadX = feet.x;
      leadY = feet.y;
    }
  } else {
    const feet = computeFeetLead();
    leadX = feet.x;
    leadY = feet.y;
  }

  const dx = leadX - fromX;
  const dy = leadY - fromY;
  const dist = Math.hypot(dx, dy) || 0.1;
  const ux = dx / dist;
  const uy = dy / dist;
  const nx = -uy;
  const ny = ux;
  const midX = (fromX + leadX) * 0.5;
  const midY = (fromY + leadY) * 0.5;

  const isWingSwitch = Boolean(
    !isGkOutlet && !isOneTwoPass && !isReturnOneTwo && !isCross && !isCutback && !safeRestart &&
      Math.abs(leadY - fromY) >= 28 && dist >= 24
  );

  const computeDurFor = (type, pz) => {
    const whipBonus = isCross && pz < 0.9 ? 2 : 0;
    const baseSpd = (isCutback
      ? 40
      : (pz >= 0.9 ? 37 : pz > 0 ? 38 : dist > 30 ? 35 : isThroughBall ? 34 : 32)) + whipBonus;
    const spd = baseSpd + Math.max(-1.5, Math.min(3.0, ((carrier.attrs?.tec || 75) - 75) * 0.08));
    if (isKickoffPass) return { spd: 26, dur: Math.max(0.28, Math.min(0.45, dist / 26)) };
    if (isCutback) return { spd, dur: Math.max(0.25, Math.min(0.62, dist / spd)) };
    if (pz >= 0.9) return { spd, dur: Math.max(0.46, Math.min(0.94, dist / spd)) };
    if (pz > 0) return { spd, dur: Math.max(0.44, Math.min(0.84, dist / spd)) };
    return { spd, dur: Math.max(0.32, Math.min(1.18, dist / spd)) };
  };

  const variants = [];
  const pushVariant = (kind, passType, peakZ, cX, cY, curved, spinSign) => {
    const { spd, dur } = computeDurFor(passType, peakZ);
    const ev = evaluateTrajectorySafety(fromX, fromY, cX, cY, leadX, leadY, dur, peakZ, receiver, defNodes, attIsUser, { isThroughBall, isCross, isRouteOfSky, passerReadFactor, underPressure: carrierUnderPress });
    variants.push({ kind, passType, peakZ, ctrlX: cX, ctrlY: cY, isCurvedPass: curved, curveSpinSign: spinSign, passSpeed: spd, duration: dur, ...ev });
  };

  // Straight ground variant
  pushVariant("GROUND", "GROUND", 0, midX, midY, false, 0);

  // Curved ground variants (both sides)
  if (dist >= 10.5 && !isCutback && !isKickoffPass) {
    const arcMag = Math.min(5.8, Math.max(1.6, dist * (0.11 + (prof.passPrecision || 0.55) * 0.045)));
    pushVariant("CURVE_L", "GROUND", 0, Math.max(5, Math.min(95, midX + nx * arcMag)), Math.max(7, Math.min(93, midY + ny * arcMag * 1.12)), true, 1);
    pushVariant("CURVE_R", "GROUND", 0, Math.max(5, Math.min(95, midX - nx * arcMag)), Math.max(7, Math.min(93, midY - ny * arcMag * 1.12)), true, -1);
  }

  const groundSafe = variants[0].safetyScore;
  const groundBestSafety = Math.max(...variants.map((v) => v.safetyScore));

  // Chip variant over blockers (also enabled on preferChip / tight 1-2 returns / urgency)
  const sideUrgency = typeof getMatchSideUrgency === "function" ? getMatchSideUrgency(pitch, carrier.side) : 0;
  const ownHalfStreak = pitch?.ownHalfPassStreak || 0;
  const carrierInOwnHalf = attIsUser ? fromX < 50 : fromX > 50;
  const preferChipOpt = Boolean(opts.preferChip);
  const preferGroundOpt = Boolean(opts.preferGround);
  if (
    !preferGroundOpt &&
    !isCutback &&
    !isKickoffPass &&
    dist >= 11 &&
    dist <= 36 &&
    (preferChipOpt || groundBestSafety < 0.48 || ((isOneTwoPass || isReturnOneTwo) && groundBestSafety < 0.44)) &&
    (preferChipOpt || isOneTwoPass || isReturnOneTwo || sideUrgency >= 0.40 || ownHalfStreak >= 2 || (carrier.attrs?.tec || 75) >= 68 || prof.archetype === "ESTRATEGISTA" || isRouteOfSky)
  ) {
    const chipPeak = isReturnOneTwo ? 0.64 : Math.min(0.86, Math.max(0.64, 0.54 + dist * 0.01));
    pushVariant("CHIP", "CHIP", Number(chipPeak.toFixed(2)), midX, midY, false, 0);
  }

  // Lob / Cross / GK Clear aerial variant
  if (forceClearance || (isGkOutlet && dist >= 22)) {
    pushVariant("GK_CLEAR", "GK_CLEAR", 1.25, midX, midY, false, 0);
  } else if (isCross) {
    const recFis = receiver?.attrs?.fis || 75;
    const recVel = receiver?.attrs?.vel || 75;
    const cZ = recFis >= recVel + 4 ? 1.12 : 0.78;
    const crossSign = fromY < 50 ? fwdDir : -fwdDir;
    const cArc = Math.min(6.2, Math.max(2.2, dist * 0.15));
    pushVariant("CROSS", "CROSS", cZ, midX, midY, false, 0);
    pushVariant("CROSS_CURVE", "CROSS", cZ, Math.max(5, Math.min(95, midX + nx * cArc * crossSign)), Math.max(7, Math.min(93, midY + ny * cArc * crossSign)), true, crossSign);
  } else if (!preferGroundOpt && !isOneTwoPass && !isCutback && !isKickoffPass && (dist >= 32 || isWingSwitch || groundBestSafety < 0.32)) {
    const lobZ = Number(Math.min(1.22, 0.80 + Math.max(0, dist - 18) * 0.015).toFixed(2));
    pushVariant("LOB", "LOB", lobZ, midX, midY, false, 0);
  }

  const pickVariantScore = (v) => {
    if (forceClearance && v.passType === "GK_CLEAR") return v.safetyScore + 0.50;
    if (isGkOutlet && dist >= 22 && v.passType === "GK_CLEAR") return v.safetyScore + 0.25;
    if (isCross && v.passType === "CROSS") return v.safetyScore + (v.isCurvedPass ? 0.03 : 0.02) + 0.35;
    if (preferChipOpt && v.passType === "CHIP") return v.safetyScore + 0.32;
    let sc = v.safetyScore;
    if (v.kind === "GROUND") {
      if (v.safetyScore >= 0.48) sc += 0.24;
      else if (v.safetyScore >= 0.32) sc += 0.14;
    } else if (v.isCurvedPass) {
      if (v.safetyScore >= 0.46 && v.safetyScore > groundSafe + 0.05) sc += 0.20;
    } else if (v.passType === "CHIP") {
      if (isReturnOneTwo && groundBestSafety < 0.42) sc += 0.24;
      else if (groundBestSafety < 0.40) sc += 0.18;
      else if (groundBestSafety >= 0.48) sc -= 0.08;
    } else if (v.passType === "LOB") {
      if (groundBestSafety >= 0.50 && !isWingSwitch && dist < 36) sc -= 0.22;
      else if (!(dist >= 32 || isWingSwitch || groundBestSafety < 0.30)) sc -= 0.14;
    }
    return sc;
  };
  variants.sort((a, b) => pickVariantScore(b) - pickVariantScore(a));
  const best = variants[0];

  // Tactical value scoring for receiver selection
  const inFinalThird = attIsUser ? carrier.x >= 58 : carrier.x <= 42;
  const deepAttZone = attIsUser ? carrier.x >= 70 : carrier.x <= 30;
  const carrierTr = carrier.tacticalRole || carrier.role;
  const recTr = receiver.tacticalRole || receiver.role;
  const leadGain = attIsUser ? (leadX - fromX) : (fromX - leadX);
  if (
    carrier.keshinState === "ACTIVE" &&
    !isGkOutlet &&
    !isKickoffPass &&
    !opts.allowKeshinRecycle &&
    leadGain < -1
  ) {
    return null;
  }
  if (!safeRestart && !isGkOutlet && !isKickoffPass && !isCutback) {
    if (receiver.role === "GK" && (sideUrgency >= 0.35 || ownHalfStreak >= 1)) {
      return null;
    }
    if (
      carrierInOwnHalf &&
      !inFinalThird &&
      (carrier.role === "DF" || carrierTr === "CB" || carrierTr === "LIB") &&
      (receiver.role === "DF" || receiver.role === "GK") &&
      leadGain < 2 &&
      (sideUrgency >= 0.50 || ownHalfStreak >= 2)
    ) {
      return null;
    }
  }
  if (
    inFinalThird &&
    deepAttZone &&
    !isCutback &&
    !isGkOutlet &&
    !isKickoffPass &&
    (leadGain < -12 || receiver.role === "GK" || (recTr === "CB" && leadGain < -8))
  ) {
    return null;
  }
  let forwardFactor =
    leadGain >= 5 ? 2.50
    : leadGain >= 0 ? 1.95
    : leadGain >= -2 ? (inFinalThird ? 1.05 : 1.25)
    : leadGain >= -5 ? (inFinalThird ? 0.30 : 0.48)
    : (inFinalThird ? (leadGain < -10 ? 0.02 : 0.06) : (leadGain < -12 ? 0.05 : leadGain < -6 ? 0.12 : 0.20));
  if (leadGain >= 6) {
    forwardFactor *= (1 + sideUrgency * 0.85 + (ownHalfStreak >= 2 ? 0.50 : 0));
  } else if (leadGain < 0 && !isCutback && !isGkOutlet && !isKickoffPass && (sideUrgency >= 0.50 || ownHalfStreak >= 2)) {
    forwardFactor *= 0.22;
  }

  const idealMaxDist =
    carrierTr === "CB" ? ((prof.archetype === "ESTRATEGISTA" ? 32 : 24) + sideUrgency * 18 + (ownHalfStreak >= 2 ? 12 : 0))
    : prof.archetype === "ESTRATEGISTA" ? 46
    : prof.archetype === "COLETIVISTA" ? 28
    : 38;
  const distFactor = dist >= 8 && dist <= idealMaxDist ? 1.50 : dist < 6 ? 0.40 : 0.80;

  let minDefDist = 99;
  oppOutfieldDefs.forEach((d) => {
    const dd = pitchVisDist(d.x, d.y, leadX, leadY);
    if (dd < minDefDist) minDefDist = dd;
  });
  const recMarkDist = Number.isFinite(best.receiverMarkDist) ? best.receiverMarkDist : minDefDist;
  if (
    !safeRestart &&
    !isGkOutlet &&
    !isKickoffPass &&
    !isCutback &&
    !isReturnOneTwo &&
    leadGain < -2 &&
    recMarkDist < 5.0
  ) {
    return null;
  }
  const stamRedPass = typeof getStaminaBandThresholds === "function" ? getStaminaBandThresholds().red : 45;
  const staminaW = (receiver.stamina ?? 100) >= stamRedPass ? 1.15 : 0.58;
  const antiPingPongW = pitch && pitch.lastPasserUid === receiver.uid ? 0.42 : 1.0;
  const switchAffinity =
    carrierTr === "CB" ? 1.02
    : prof.archetype === "ESTRATEGISTA" ? 1.60
    : carrierTr === "AM" || carrierTr === "CM" || carrierTr === "DM" || carrierTr === "LIB" || carrierTr === "WB" || (carrier.attrs?.tec || 75) >= 84 ? 1.34
    : 1.06;
  const wingSwitchW = Math.abs(leadY - fromY) >= 16 && leadGain >= (inFinalThird ? -2 : -4) && minDefDist >= 7.5 ? switchAffinity : 1.0;
  const skillW = Math.pow(Math.max(55, receiver.effOvr || 75) / 80, 0.82);

  let elemSynergyW = 1.0;
  if (oppGk?.player?.element && receiver.player?.element && typeof ELEMENT_ADVANTAGE !== "undefined") {
    if (ELEMENT_ADVANTAGE[receiver.player.element] === oppGk.player.element) elemSynergyW = 1.60;
    else if (ELEMENT_ADVANTAGE[oppGk.player.element] === receiver.player.element) elemSynergyW = 0.78;
  }
  const oppGoalX = attIsUser ? 96 : 4;
  const recGoalDist = Math.hypot(leadX - oppGoalX, (leadY - 50) * 0.62);
  const tapInBonus = recGoalDist <= 19 && minDefDist >= 5.2 && best.gkMargin >= 0.14 ? (1.45 + prof.vision * 0.70) : 1.0;
  const openForwardGrass = attIsUser ? (oppDefLineX - rx) : (rx - oppDefLineX);
  const spaceRunBonus = openForwardGrass >= 6 && forwardGain >= 0 ? (1.30 + prof.vision * 0.45) : 1.0;

  let tacticLaneW = 1.0;
  let aceW = 1.0;
  let styleW = 1.0;
  if (attIsUser && !pitch?.is5v5 && typeof getTactics === "function") {
    const tac = getTactics();
    const isWide = leadY < 34 || leadY > 66;
    if (tac.lane === "wings") tacticLaneW = isWide ? 1.90 : 0.56;
    else if (tac.lane === "center") tacticLaneW = isWide ? 0.56 : 1.90;
    if (tac.acePlayerId && receiver.player?.id === tac.acePlayerId && minDefDist >= 4.2 && rx >= 42) aceW = 1.50;
    if (tac.style === "possession") styleW = dist <= 26 && minDefDist >= 5.2 ? 1.35 : 0.84;
    else if (tac.style === "vertical") styleW = leadGain >= 5 ? 1.38 : 0.78;
  }

  let pairAffinityW = 1.0;
  const betaOn = typeof isBetaMode === "function" && isBetaMode();
  if (betaOn && attIsUser && !pitch?.is5v5 && typeof getPairAffinityEntry === "function") {
    const pairEnt = getPairAffinityEntry(carrier.player, receiver.player);
    pairAffinityW = [1.0, 1.08, 1.18, 1.30][pairEnt?.level || 0] || 1.0;
    if ((pitch?.userTeamChem ?? 50) < 24 && (pairEnt?.points || 0) === 0) pairAffinityW *= 0.94;
  }
  if (betaOn && attIsUser && !pitch?.is5v5 && typeof getBetaPairArc === "function") {
    const arc = getBetaPairArc(carrier.player, receiver.player);
    if (arc?.state === "MELHORES_AMIGOS") pairAffinityW *= 1.12;
    else if (arc?.state === "TRETA_ABERTA") pairAffinityW *= 0.84;
  }

  const cbSafeBuildupW = carrierTr === "CB" && (recTr === "DM" || recTr === "FB" || recTr === "CM" || recTr === "LIB") && dist <= 28 && minDefDist >= 5.0 ? 1.42 : 1.0;
  const cbToCbPen = (carrierTr === "CB" && recTr === "CB" && leadGain < 3 && !isGkOutlet && !isKickoffPass) ? (ownHalfStreak >= 1 || sideUrgency >= 0.35 ? 0.06 : 0.24) : 1.0;
  let gkDistW = 1.0;
  if (isGkOutlet) {
    if (prof.archetype === "GOLEIRO_LIBERO" && (recTr === "WING" || recTr === "AM" || recTr === "WB" || recProf.archetype === "VELOZ") && dist >= 20 && minDefDist >= 6.5) gkDistW = 1.42;
    else if (prof.archetype !== "GOLEIRO_LIBERO" && (recTr === "FB" || recTr === "CB" || recTr === "DM") && minDefDist >= 6.0) gkDistW = 1.38;
  }
  let skillFitW = 1.0;
  const recInFinalThird = attIsUser ? rx >= 66 : rx <= 34;
  const recInAttHalf = attIsUser ? rx >= 44 : rx <= 56;
  if (recInFinalThird) skillFitW *= (recProf.hasShMove ? 1.25 : receiver.role === "DF" ? 0.80 : 1.0);
  if (receiver.keshinState === "ACTIVE" && recInAttHalf) skillFitW *= (recInFinalThird ? 2.15 : 1.85);
  if ((carrierTr === "CB" || carrierTr === "DM" || carrierTr === "CM") && !inFinalThird && (recTr === "AM" || recProf.archetype === "ESTRATEGISTA") && minDefDist >= 4.5) skillFitW *= 1.26;
  if (openForwardGrass >= 5 && (recProf.archetype === "VELOZ" || recTr === "WING" || recTr === "ST") && (receiver.attrs?.vel || 75) >= 84) skillFitW *= 1.22;

  let receiverMarkW = 1.0;
  if (leadGain < -2 && !isCutback && !isGkOutlet && !isKickoffPass) {
    if (recMarkDist < 6.5) {
      receiverMarkW = 0.26 + Math.max(0, (recMarkDist - 4.8) / 1.7) * 0.44;
    }
    if (best.safetyScore < 0.56) {
      receiverMarkW *= 0.45;
    }
  } else if (leadGain >= -2 && !isCross && !isCutback && !isGkOutlet && !isKickoffPass) {
    receiverMarkW = recMarkDist < 3.4 ? 0.50 : recMarkDist < 4.6 ? 0.78 : recMarkDist >= 6.0 ? 1.15 : 1.0;
  }

  const backToGkPenalty = receiver.role === "GK" ? 0.36 : 1.0;
  const backPenAdd = inFinalThird && !isCutback && !isGkOutlet && leadGain < -6
    ? Math.max(0.05, 1 / (1 + (Math.abs(leadGain + 6) * 0.45)))
    : 1.0;
  const tacticalScore =
    forwardFactor * backPenAdd * distFactor * staminaW * antiPingPongW * wingSwitchW * skillW *
    elemSynergyW * spaceRunBonus * tapInBonus * tacticLaneW * aceW * styleW *
    pairAffinityW * cbSafeBuildupW * cbToCbPen * gkDistW * skillFitW * receiverMarkW * backToGkPenalty;

  const safetyExp =
    prof.archetype === "COLETIVISTA" || (prof.composure || 0.55) >= 0.72 ? 2.2
    : prof.archetype === "ESTRATEGISTA" || (prof.passRiskAppetite || 0.5) >= 0.68 ? 1.45
    : 1.85;
  const riskBonus =
    (prof.archetype === "ESTRATEGISTA" || (prof.passRiskAppetite || 0.5) >= 0.65) &&
    best.safetyScore >= 0.40 &&
    (isThroughBall || isWingSwitch)
      ? 1.22
      : 1.0;
  const totalScore = tacticalScore * Math.pow(Math.max(0.02, best.safetyScore), safetyExp) * riskBonus;

  return {
    receiver,
    leadX,
    leadY,
    ctrlX: best.ctrlX,
    ctrlY: best.ctrlY,
    isCurvedPass: best.isCurvedPass,
    curveSpinSign: best.curveSpinSign,
    passType: best.passType,
    peakZ: best.peakZ,
    duration: best.duration,
    passSpeed: best.passSpeed,
    isThroughBall,
    isCutback,
    isCross,
    isWingSwitch,
    wasOffsideAtPassTime,
    dist,
    forwardGain: leadGain,
    minLaneMargin: best.minLaneMargin,
    endpointMargin: best.endpointMargin,
    gkMargin: best.gkMargin,
    receiverMarkDist: recMarkDist,
    safetyScore: best.safetyScore,
    tacticalScore,
    totalScore
  };
}

function findBestPassPlan(carrier, attNodes, defNodes, pitch, opts = {}) {
  if (!carrier || !Array.isArray(attNodes) || attNodes.length === 0) return null;
  const attIsUser = carrier.side === "user";
  const prof = getNodePersonality(carrier);
  const sideUrgency = typeof getMatchSideUrgency === "function" ? getMatchSideUrgency(pitch, carrier.side) : 0;
  const ownHalfStreak = pitch?.ownHalfPassStreak || 0;
  const urgencyRelax = (sideUrgency >= 0.35 || ownHalfStreak >= 2)
    ? Math.min(0.09, sideUrgency * 0.07 + (ownHalfStreak >= 2 ? 0.04 : 0))
    : 0;
  const safeRestart = Boolean(opts.safeRestart || opts.isGkOutlet || opts.isKickoffPass || opts.forceClearance);
  const minSafety = Number.isFinite(opts.minSafety) ? opts.minSafety : (safeRestart ? 0.0 : 0.38);
  const backMinSafety = Math.max(minSafety + 0.16, 0.58);
  const isPlanSafe = (p) => (
    p.forwardGain >= 5
      ? p.safetyScore >= Math.max(0.24, minSafety - urgencyRelax)
      : p.forwardGain >= -2
      ? p.safetyScore >= minSafety
      : p.safetyScore >= backMinSafety && (p.receiverMarkDist ?? 99) >= 5.2
  );

  const oppOutfield = (defNodes || []).filter((d) => d && d.role !== "GK" && !d.sentOff);
  const nearestPress = oppOutfield.reduce((mn, d) => Math.min(mn, pitchVisDist(d.x, d.y, carrier.x, carrier.y)), 99);
  const outfieldCandidates = attNodes.filter((n) => n && n.uid !== carrier.uid && n.role !== "GK" && !n.sentOff);
  if (outfieldCandidates.length === 0) return null;

  const evalList = (list) => {
    const out = [];
    for (let i = 0; i < list.length; i++) {
      const n = list[i];
      const pl = evaluatePassPlan(carrier, n, defNodes, pitch, opts);
      if (!pl) continue;
      if (!safeRestart && pl.wasOffsideAtPassTime) continue;
      if (Number.isFinite(opts.maxDist) && pl.dist > opts.maxDist) continue;
      out.push(pl);
    }
    return out;
  };

  let allPlans = evalList(outfieldCandidates);
  if (allPlans.length === 0 && !opts.strictForward) {
    allPlans = evalList(outfieldCandidates.filter((n) => !Number.isFinite(opts.maxDist) || Math.hypot(n.x - carrier.x, n.y - carrier.y) <= opts.maxDist + 8));
  }

  const inAttThird = attIsUser ? carrier.x >= 58 : carrier.x <= 42;
  const deepAttZone = attIsUser ? carrier.x >= 70 : carrier.x <= 30;
  const minFallbackFwd = deepAttZone ? -8 : inAttThird ? -14 : -999;
  const hasMinFwdOpt = Number.isFinite(opts.minForwardGain);

  let pool = [];
  if (hasMinFwdOpt) {
    pool = allPlans.filter((p) => p.forwardGain >= opts.minForwardGain && (safeRestart ? p.safetyScore >= minSafety : isPlanSafe(p)));
  } else if (opts.strictForward) {
    pool = allPlans.filter((p) => p.forwardGain >= -3 && (safeRestart ? p.safetyScore >= minSafety : isPlanSafe(p)));
    if (pool.length === 0 && opts.allowSafeFallback !== false) {
      pool = allPlans.filter((p) => p.forwardGain >= Math.max(-18, minFallbackFwd) && (safeRestart ? p.safetyScore >= minSafety : isPlanSafe(p)));
    }
    if (pool.length === 0 && opts.allowSafeFallback !== false) {
      pool = allPlans.filter((p) => p.forwardGain >= minFallbackFwd && (safeRestart ? p.safetyScore >= minSafety : isPlanSafe(p)));
    }
  } else {
    pool = allPlans.filter((p) => (safeRestart ? p.safetyScore >= minSafety : isPlanSafe(p)) && (!deepAttZone || opts.isCutback || p.forwardGain >= -12));
  }

  // Safe back-pass to own GK only if DF under heavy pressure in own third and no outfield pass is safe
  const inOwnThird = attIsUser ? carrier.x < 30 : carrier.x > 70;
  if (pool.length === 0 && !hasMinFwdOpt && carrier.role === "DF" && inOwnThird && nearestPress < 7.0 && !opts.strictForward && sideUrgency < 0.35 && ownHalfStreak < 2) {
    const ownGk = attNodes.find((n) => n && n.role === "GK" && !n.sentOff);
    if (ownGk) {
      const gkPlan = evaluatePassPlan(carrier, ownGk, defNodes, pitch, { ...opts, isThroughBall: false });
      if (gkPlan && gkPlan.safetyScore >= 0.62 && gkPlan.minLaneMargin >= 0.12) {
        pool = [gkPlan];
      }
    }
  }

  if (pool.length === 0) {
    if (safeRestart) {
      const sortedAll = (allPlans.length > 0 ? allPlans : evalList(attNodes.filter((n) => n && n.uid !== carrier.uid && !n.sentOff)))
        .sort((a, b) => (b.safetyScore - a.safetyScore) || (b.totalScore - a.totalScore));
      return sortedAll[0] || null;
    }
    return null;
  }

  pool.sort((a, b) => b.totalScore - a.totalScore);
  const iq = (prof.vision || 0.55) * 0.40 + (prof.passPrecision || 0.55) * 0.35 + (prof.composure || 0.55) * 0.25;
  const bestScore = pool[0].totalScore;
  const cutoffRatio = iq >= 0.72 ? 0.58 : iq >= 0.52 ? 0.48 : 0.38;
  const topPool = pool.slice(0, iq >= 0.72 ? 3 : 4).filter((p) => p.totalScore >= bestScore * cutoffRatio);
  if (topPool.length <= 1) return pool[0];

  const sharpness = 1.15 + iq * 1.65;
  const weights = topPool.map((p) => Math.pow(Math.max(0.01, p.totalScore / Math.max(0.01, bestScore)), sharpness));
  const totalW = weights.reduce((a, b) => a + b, 0);
  let r = Math.random() * totalW;
  for (let i = 0; i < topPool.length; i++) {
    r -= weights[i];
    if (r <= 0) return topPool[i];
  }
  return topPool[0];
}

function pickPassReceiver(nodes, defNodes, carrier, strictForward = false, pitch = null) {
  const plan = findBestPassPlan(carrier, nodes, defNodes, pitch, {
    strictForward,
    allowSafeFallback: true,
    safeRestart: true
  });
  return plan?.receiver || nodes.find((n) => n && n.uid !== carrier?.uid && !n.sentOff) || nodes[0];
}

function chooseTacticalAction(carrier, attNodes, defNodes, attIsUser, pitch) {
  if (pitch.justKickedOff) {
    pitch.justKickedOff = false;
    return { action: "PASS", strictForward: false, safeRestart: true };
  }

  const effRole = getEffectiveCarrierRole(carrier);
  if (effRole === "GK") return { action: "PASS", strictForward: true, safeRestart: true };

  const oppGk = defNodes.find((d) => d.role === "GK");
  const oppGkElem = oppGk?.player?.element;
  const carrierElem = carrier.player?.element;
  const isCarrierDisadvantagedVsGk = carrierElem && oppGkElem && ELEMENT_ADVANTAGE[oppGkElem] === carrierElem;

  const oppGoalX = attIsUser ? 96 : 4;
  const goalDist = Math.hypot(carrier.x - oppGoalX, carrier.y - 50);
  const inPenaltyX = attIsUser ? carrier.x >= 72 : carrier.x <= 28;
  const centralLane = carrier.y >= 24 && carrier.y <= 76;
  const inFinalThird = attIsUser ? carrier.x >= 58 : carrier.x <= 42;

  // Conta defensores na frente e mede pressão imediata em cima do portador
  let nearestDefDist = 99;
  const blockingDefs = defNodes.filter((d) => {
    if (d.role === "GK") return false;
    const dDist = Math.hypot(d.x - carrier.x, d.y - carrier.y);
    if (dDist < nearestDefDist) nearestDefDist = dDist;
    const isAhead = attIsUser ? d.x >= carrier.x - 1 : d.x <= carrier.x + 1;
    const nearCorridor = Math.abs(d.y - carrier.y) <= 13 && Math.abs(d.x - carrier.x) <= 16;
    return isAhead && nearCorridor;
  }).length;

  // Colega de ataque livre dentro da área em melhor ângulo
  const hasOpenBoxTarget = attNodes.some((n) => {
    if (n.uid === carrier.uid || n.role === "GK") return false;
    const insideBox = (attIsUser ? n.x >= 70 : n.x <= 30) && n.y >= 28 && n.y <= 72;
    const closerToGoal = Math.hypot(n.x - oppGoalX, n.y - 50) + 3 < goalDist;
    return insideBox && closerToGoal;
  });

  // Inteligência tática elemental: atacante em desvantagem contra o goleiro procura companheiro com vantagem ou neutro
  const hasBetterElementalTeammateInBox = attNodes.some((n) => {
    if (n.uid === carrier.uid || n.role === "GK") return false;
    const forwardPos = attIsUser ? n.x >= 65 : n.x <= 35;
    const elem = n.player?.element;
    const hasElemEdge = elem && oppGkElem && ELEMENT_ADVANTAGE[elem] === oppGkElem;
    const isNotDisadvantaged = elem && oppGkElem && ELEMENT_ADVANTAGE[oppGkElem] !== elem;
    return forwardPos && (hasElemEdge || isNotDisadvantaged);
  });

  const stamRedTac = typeof getStaminaBandThresholds === "function" ? getStaminaBandThresholds().red : 45;
  const isTired = carrier.stamina < stamRedTac;
  const underClosePress = nearestDefDist < 9.5;
  const tooManyDribbles = pitch.lastAction === "DRIBBLE" && (pitch.sameActionStreak || 0) >= 2;
  const stalePasses = (pitch.teamConsecutivePasses || 0) >= 3;
  const roll = Math.random();

  // 1) Cara a cara ou dentro da área central -> finaliza com inteligência ou rola pro colega livre
  if ((inPenaltyX && centralLane) || goalDist <= 22) {
    if (blockingDefs <= 1 || goalDist <= 18) {
      // Se estiver em desvantagem elemental contra o goleiro e tiver companheiro melhor posicionado/elemental, passa a bola!
      if (hasOpenBoxTarget && (isCarrierDisadvantagedVsGk ? roll < 0.65 : (blockingDefs >= 1 && roll < 0.24))) {
        return { action: "PASS", strictForward: true };
      }
      return { action: "SHOT", strictForward: true };
    }
    if (hasOpenBoxTarget && roll < (isCarrierDisadvantagedVsGk ? 0.70 : 0.36)) return { action: "PASS", strictForward: true };
    if (roll < (isCarrierDisadvantagedVsGk ? 0.45 : 0.78)) return { action: "SHOT", strictForward: true };
    return isTired ? { action: "SHOT", strictForward: true } : { action: "DRIBBLE", strictForward: true };
  }

  // 2) Ponta / linha de fundo na área -> cruza quando há opção livre, corta pra dentro se tiver espaço
  if (inPenaltyX && !centralLane) {
    if (hasOpenBoxTarget && roll < (isTired || tooManyDribbles || isCarrierDisadvantagedVsGk ? 0.85 : 0.60)) {
      return { action: "PASS", strictForward: true };
    }
    if (!isTired && !tooManyDribbles && roll < 0.85) return { action: "DRIBBLE", strictForward: true };
    return { action: "SHOT", strictForward: true };
  }

  // 3) Terço final / entrada da área
  if (inFinalThird || effRole === "FW") {
    // Se o atacante sabe que o goleiro anula seu elemento, prioriza rolar para outros atacantes/meias
    if (isCarrierDisadvantagedVsGk && hasBetterElementalTeammateInBox && roll < 0.68) {
      return { action: "PASS", strictForward: true };
    }
    const activePosture = !pitch.is5v5
      ? (attIsUser ? getTactics().posture : getOpponentDynamicPosture())
      : "balanced";
    const shotBoost = activePosture === "offensive" ? (attIsUser ? 0.16 : 0.11) : activePosture === "defensive" ? -0.14 : 0;
    if (blockingDefs === 0) {
      if (roll < Math.max(0.15, (isCarrierDisadvantagedVsGk ? 0.35 : 0.58) + shotBoost)) return { action: "SHOT", strictForward: true };
      if (!isTired && !tooManyDribbles && roll < 0.82) return { action: "DRIBBLE", strictForward: true };
      return { action: "PASS", strictForward: true };
    }
    if ((isTired || tooManyDribbles) && roll < 0.65) {
      return { action: "PASS", strictForward: true };
    }
    if (stalePasses && roll < 0.68) {
      return roll < 0.36 ? { action: "SHOT", strictForward: true } : { action: "DRIBBLE", strictForward: true };
    }
    if (roll < Math.max(0.14, 0.34 + shotBoost)) return { action: "SHOT", strictForward: true };
    if (roll < 0.66) return { action: "DRIBBLE", strictForward: true };
    return { action: "PASS", strictForward: true };
  }

  // 4) Defesa / Meio-campo construtivo: evita insistir no drible quando cansado ou encurralado, e quebra tiki-taka longo
  if (effRole === "DF") {
    if (isTired || underClosePress || tooManyDribbles) {
      return roll < 0.86 ? { action: "PASS", strictForward: true } : { action: "DRIBBLE", strictForward: false };
    }
    return roll < 0.74 ? { action: "PASS", strictForward: true } : { action: "DRIBBLE", strictForward: false };
  }

  if (isTired || tooManyDribbles) {
    return roll < 0.78 ? { action: "PASS", strictForward: false } : { action: "DRIBBLE", strictForward: false };
  }
  if (stalePasses) {
    if (roll < 0.52) return { action: "DRIBBLE", strictForward: false };
    if (roll < 0.68) return { action: "SHOT", strictForward: true };
    return { action: "PASS", strictForward: true };
  }
  if (underClosePress && blockingDefs >= 2) {
    return roll < 0.72 ? { action: "PASS", strictForward: false } : { action: "DRIBBLE", strictForward: false };
  }
  if (roll < 0.54) return { action: "PASS", strictForward: false };
  if (roll < 0.90) return { action: "DRIBBLE", strictForward: false };
  return { action: "SHOT", strictForward: true };
}

function pickMarkerFor(oppNodes, targetSectorRoles, refX = 50, refY = 50) {
  let pool = oppNodes.filter((n) => targetSectorRoles.includes(n.role));
  if (pool.length === 0) pool = oppNodes.filter((n) => n.role !== "GK");
  if (pool.length === 0) return oppNodes[0];

  // Escolhe prioritariamente o defensor mais próximo da jogada naquele corredor do campo!
  const weights = pool.map((n) => {
    const dist = Math.hypot(n.x - refX, (n.y - refY) * 1.15);
    const proxW = 1 / Math.pow(Math.max(5, dist), 1.35);
    const staminaW = Math.max(0.3, n.stamina / 100);
    const skillW = Math.pow(Math.max(55, n.effOvr) / 80, 0.6);
    return proxW * staminaW * skillW;
  });

  const total = weights.reduce((a, b) => a + b, 0);
  let r = Math.random() * total;
  for (let i = 0; i < pool.length; i++) {
    r -= weights[i];
    if (r <= 0) return pool[i];
  }
  return pool[pool.length - 1];
}

function syncLivePitchDOM(st) {
  const pitch = st?.pitch;
  if (!pitch) return;

  recomputePitchTargets(pitch);

  const tickerEl = document.getElementById("pitch-action-ticker");
  if (tickerEl && pitch.ticker && tickerEl.textContent !== pitch.ticker) {
    tickerEl.textContent = pitch.ticker;
  }

  const cardEl = document.getElementById("live-pitch-box");
  const possBar = document.getElementById("pitch-possession-bar");
  const isUserPoss = pitch.ballSide === "user";

  if (cardEl) {
    cardEl.classList.toggle("poss-user", isUserPoss);
    cardEl.classList.toggle("poss-opp", !isUserPoss);
  }
  if (possBar) {
    possBar.classList.toggle("poss-user", isUserPoss);
    possBar.classList.toggle("poss-opp", !isUserPoss);
    const userUpper = (typeof getActiveTeamName === "function" ? getActiveTeamName() : "Dream Team").toUpperCase();
    const teamLabel = isUserPoss ? userUpper : (pitch.oppTeamName || "ADVERSÁRIO").toUpperCase();
    const dirArrow = isUserPoss !== Boolean(pitch.sidesSwapped) ? "Atacando ➔" : "⬅ Atacando";
    const possKey = `${isUserPoss}|${teamLabel}|${dirArrow}`;
    if (possBar.dataset.possKey !== possKey) {
      possBar.dataset.possKey = possKey;
      possBar.innerHTML = `
        <span class="poss-team-chip">
          <span class="poss-pulse-dot"></span>
          <span>POSSE: ${teamLabel}</span>
        </span>
        <span class="poss-dir-label">${dirArrow}</span>
      `;
    }
  }

  const dirLeftEl = document.getElementById("pitch-dir-left");
  const dirRightEl = document.getElementById("pitch-dir-right");
  if (dirLeftEl && dirRightEl) {
    const swapped = Boolean(pitch.sidesSwapped);
    const activeUEmb = typeof getActiveUserEmblem === "function" ? getActiveUserEmblem() : (UI?.raimonEmblem || "");
    const dirKey = `${swapped}|${activeUEmb}|${pitch.oppTeamEmblem || ""}`;
    if (dirLeftEl.dataset.dirKey !== dirKey) {
      dirLeftEl.dataset.dirKey = dirKey;
      const userEmb = activeUEmb ? `<img src="${activeUEmb}" alt="" />` : "⚡";
      const oppEmb = pitch.oppTeamEmblem ? `<img src="${pitch.oppTeamEmblem}" alt="" />` : "⚔";
      dirLeftEl.style.color = swapped ? "#f87171" : "#4ade80";
      dirLeftEl.innerHTML = `${swapped ? oppEmb : userEmb} Gol →`;
      dirRightEl.style.color = swapped ? "#4ade80" : "#f87171";
      dirRightEl.innerHTML = `← Gol ${swapped ? userEmb : oppEmb}`;
    }
  }

  const tacNow = getTactics();
  const capId = tacNow.captainPlayerId || null;
  const markedOppId = tacNow.markedOppId || null;

  const stamThDom = typeof getStaminaBandThresholds === "function" ? getStaminaBandThresholds() : { green: 70, red: 45 };
  const updateNodeState = (list) => {
    list.forEach((node) => {
      const el = document.getElementById(`pnode-${node.uid}`);
      if (!el) return;
      el.classList.toggle("has-ball", node.uid === pitch.carrierUid);
      el.classList.toggle("is-challenger", node.uid === pitch.challengerUid);
      el.classList.toggle("is-tired", node.stamina < stamThDom.red);
      el.classList.toggle("is-keshin-active", node.keshinState === "ACTIVE");
      el.classList.toggle("is-keshin-exhausted", node.keshinState === "EXHAUSTED");
      el.classList.toggle("is-captain-node", !pitch.is5v5 && node.side === "user" && Boolean(capId && node.player?.id === capId));
      el.classList.toggle("is-marked-opp", !pitch.is5v5 && node.side === "opp" && node.role !== "GK" && Boolean(markedOppId && node.player?.id === markedOppId));
      el.classList.toggle("has-yellow-card", (node.yellowCards || 0) === 1 && !node.sentOff);
      el.classList.toggle("is-sent-off", Boolean(node.sentOff));

      const avEl = el._domAvEl || (el._domAvEl = el.querySelector(".pitch-token-avatar"));
      if (avEl && typeof applyChibiHeadNormalization === "function") {
        const sp = node._renderedSprite || (typeof resolveDynamicNodeSprite === "function" ? resolveDynamicNodeSprite(node, pitch) : node.player?.sprite) || "";
        if (sp && avEl.dataset?.normSrc !== sp) applyChibiHeadNormalization(avEl, sp);
      }
      const stamBar = el._domStamBar || (el._domStamBar = el.querySelector(".pitch-token-stamina-fill"));
      if (stamBar) {
        const stamPct = Math.round(node.stamina);
        if (el._lastStamPct !== stamPct) {
          el._lastStamPct = stamPct;
          stamBar.style.width = `${stamPct}%`;
          stamBar.style.backgroundColor =
            node.stamina >= stamThDom.green
              ? "#4ade80"
              : node.stamina >= stamThDom.red
              ? "#facc15"
              : "#ef4444";
        }
      }
    });
  };

  updateNodeState(pitch.userNodes);
  updateNodeState(pitch.oppNodes);
  syncNodeBadgesDOM(pitch, performance.now());

  const pendingPillEl = document.getElementById("pitch-pending-subs-pill");
  if (pendingPillEl) {
    const qCount = Array.isArray(st?.pendingSubs) ? st.pendingSubs.length : 0;
    if (qCount > 0) {
      pendingPillEl.style.display = "inline-flex";
      pendingPillEl.textContent = `🔄 ${qCount} sub${qCount > 1 ? "s" : ""} aguardando parada`;
    } else {
      pendingPillEl.style.display = "none";
    }
  }

  const hBtn = document.getElementById("btn-activate-hissatsu-tactic");
  const hHint = document.getElementById("pitch-coach-hint");
  if (hBtn && !pitch.is5v5) {
    const resolvedTacticId = pitch.activeHissatsuTacticId || pitch.usedHissatsuTacticId || tacNow.hissatsuTactic;
    const hObj = HISSATSU_TACTICS_CATALOG?.[resolvedTacticId] || HISSATSU_TACTICS_CATALOG?.route_of_sky;
    if ((pitch.hissatsuTacticTimer || 0) > 0) {
      const remMin = Math.max(1, Math.ceil((pitch.hissatsuTacticTimer || 0) * 1.45));
      hBtn.classList.add("is-tactic-active");
      hBtn.classList.remove("is-tactic-used");
      hBtn.disabled = true;
      hBtn.innerHTML = `<span>⚡ ${hObj?.name || "Tática"} (${remMin}')</span>`;
      if (hHint) hHint.textContent = `Ativa: ${hObj?.shortEffect || "efeito em campo!"}`;
    } else if (pitch.hissatsuTacticUsed) {
      hBtn.classList.remove("is-tactic-active");
      hBtn.classList.add("is-tactic-used");
      hBtn.disabled = true;
      hBtn.innerHTML = `<span>✓ ${hObj?.name || "Tática"} Usada</span>`;
      if (hHint) hHint.textContent = "Já utilizada nesta partida";
    } else {
      hBtn.classList.remove("is-tactic-active", "is-tactic-used");
      hBtn.disabled = false;
      hBtn.innerHTML = `<span>⚡ Ativar Tática: ${hObj?.name || "Rota do Céu"}</span>`;
      if (hHint) hHint.textContent = hObj?.shortEffect || "";
    }
  }

  const statsEl = document.getElementById("pitch-live-stats");
  if (statsEl && pitch.stats) {
    const s = pitch.stats;
    const totTicks = Math.max(1, s.userTicks + s.oppTicks);
    const userPoss = Math.round((s.userTicks / totTicks) * 100);
    statsEl.innerHTML = `
      <div class="pitch-stat-pill"><small>Posse</small><strong>${userPoss}% - ${100 - userPoss}%</strong></div>
      <div class="pitch-stat-pill"><small>Passes</small><strong>${s.userPassesOk}/${s.userPassesTry}</strong></div>
      <div class="pitch-stat-pill"><small>Dribles</small><strong>${s.userDribblesOk}/${s.userDribblesTry}</strong></div>
      <div class="pitch-stat-pill"><small>Roubos</small><strong>${s.userSteals}</strong></div>
      <div class="pitch-stat-pill"><small>Chutes</small><strong>${s.userShots} - ${s.oppShots}</strong></div>
    `;
  }
}

function buildLiveScoreboardHTML(st, stats, oppStats) {
  const stadiumStyle = UI.stadiumBg ? `background-image: url('${UI.stadiumBg}');` : "";
  const oppLvl = oppStats.oppLevel || oppStats.avgLevel || 1;
  const userTeamDisp = typeof getActiveTeamName === "function" ? getActiveTeamName() : "Dream Team";
  const isStory = typeof isStoryMode === "function" && isStoryMode();
  const userSubLine = isStory
    ? `OVR ${stats.ovr} • ATQ ${stats.atk} · MEI ${stats.mid} · DEF ${stats.def} • Quím ${stats.chem}%`
    : `Poder ${stats.power.toLocaleString("pt-BR")} • OVR ${stats.ovr} • Quím ${stats.chem}%`;
  const oppSubLine = isStory
    ? `OVR ${oppStats.ovr} • ATQ ${oppStats.atk} · MEI ${oppStats.mid} · DEF ${oppStats.def} • Quím ${oppStats.chem}%`
    : `Poder ${oppStats.power.toLocaleString("pt-BR")} • Nv. ${oppLvl} • OVR ${oppStats.ovr}`;
  const activeUEmb = typeof getActiveUserEmblem === "function" ? getActiveUserEmblem() : (UI?.raimonEmblem || "");
  if (typeof warmEmblemKitCache === "function") {
    const uEmbId = typeof getActiveUserEmblemId === "function" ? getActiveUserEmblemId() : "raimon";
    warmEmblemKitCache(activeUEmb, uEmbId, () => {
      if (st?.pitch) refreshAllLivePitchChibiKits(st.pitch, st.oppTeam);
    });
    if (st?.oppTeam?.emblem) {
      warmEmblemKitCache(st.oppTeam.emblem, st.oppTeam.id || st.oppTeam.name || "", () => {
        if (st?.pitch) refreshAllLivePitchChibiKits(st.pitch, st.oppTeam);
      });
    }
  }
  return `
    <div class="live-scoreboard" style="${stadiumStyle}">
      <div class="scoreboard-overlay"></div>
      <div class="score-team">
        ${activeUEmb ? `<img class="score-emblem" src="${activeUEmb}" alt="${escapeHtml(userTeamDisp)}" />` : `<div style="font-size:1.9rem;">⚡</div>`}
        <div style="font-weight:900; font-size:0.95rem; display:flex; align-items:center; justify-content:center; gap:5px;">
          <span>${escapeHtml(userTeamDisp)}</span>
          <span class="stage-opp-buff-badge" style="border-color:#4ade80; color:#86efac; background:rgba(21,128,61,0.35);">Nv. ${stats.avgLevel || 1}</span>
        </div>
        <div style="font-size:0.7rem; color:#fed7aa; font-weight:800;">${userSubLine}</div>
      </div>

      <div class="score-digits">
        <span id="live-score-user">${st.userScore}</span>
        <span style="font-size:1.2rem; color:#93c5fd;">X</span>
        <span id="live-score-opp">${st.oppScore}</span>
      </div>

      <div class="score-team">
        <img class="score-emblem" src="${st.oppTeam.emblem}" alt="${st.oppTeam.name}" />
        <div style="font-weight:900; font-size:0.95rem; display:flex; align-items:center; justify-content:center; gap:5px;">
          <span>${st.oppTeam.name}</span>
          <span class="stage-opp-buff-badge">⚡ Nv. ${oppLvl}</span>
        </div>
        <div style="font-size:0.7rem; color:#facc15; font-weight:800;">${oppSubLine}</div>
      </div>
    </div>
  `;
}

function buildMatchRecapBoxHTML(st, oppTeam, stats = calcSquadStats(), oppStats = calcOpponentStats(oppTeam, state.tournament.stageIndex)) {
  const pitch = st.pitch;
  const s = pitch?.stats || {};
  const totTicks = Math.max(1, (s.userTicks || 0) + (s.oppTicks || 0));
  const userPoss = Math.round(((s.userTicks || 0) / totTicks) * 100);
  const oppPoss = 100 - userPoss;
  const passTry = s.userPassesTry || 0;
  const passOk = s.userPassesOk || 0;
  const passAcc = passTry > 0 ? Math.round((passOk / passTry) * 100) : 0;
  const dribTry = s.userDribblesTry || 0;
  const dribOk = s.userDribblesOk || 0;
  const dribAcc = dribTry > 0 ? Math.round((dribOk / dribTry) * 100) : 0;

  const matchPlayers = Object.values(s.playerStats || {});
  const bestMatchPlayer = matchPlayers
    .slice()
    .sort(
      (a, b) =>
        (b.goals * 6 + b.assists * 4.5 + b.steals * 1.7 + b.dribblesOk * 1.3 + b.saves * 1.2) -
        (a.goals * 6 + a.assists * 4.5 + a.steals * 1.7 + a.dribblesOk * 1.3 + a.saves * 1.2)
    )[0];

  const userTeamDisp = typeof getActiveTeamName === "function" ? getActiveTeamName() : "Dream Team";
  const verdictText = st.penaltiesText
    ? st.won
      ? "Vitória nos Pênaltis"
      : "Derrota nos Pênaltis"
    : st.won
    ? (userTeamDisp === "Dream Team" ? "Vitória do Dream Team" : `Vitória: ${userTeamDisp}`)
    : st.isDraw
    ? "Empate"
    : `Vitória de ${oppTeam.name}`;
  const recapCardCls = st.won ? "recap-win" : st.isDraw ? "recap-draw" : "recap-loss";
  const recapPillCls = st.won ? "is-win" : st.isDraw ? "is-draw" : "is-loss";

  return `
    <div id="live-match-recap-box" class="live-pitch-card match-recap-card ${recapCardCls}">
      <div class="recap-top-bar">
        <span class="recap-phase-tag">Placar &amp; Estatísticas · ${st.stageName}</span>
        <span class="recap-verdict-pill ${recapPillCls}">${verdictText}</span>
      </div>

      ${buildLiveScoreboardHTML(st, stats, oppStats)}

      <div class="recap-poss-block">
        <div class="recap-poss-labels">
          <strong style="color:#4ade80;">Posse: ${userPoss}%</strong>
          <span>Posse de Bola</span>
          <strong style="color:#f87171;">${oppPoss}%</strong>
        </div>
        <div class="recap-poss-bar">
          <div class="recap-poss-user" style="width:${userPoss}%;"></div>
          <div class="recap-poss-opp" style="width:${oppPoss}%;"></div>
        </div>
      </div>

      <div class="recap-stats-grid">
        <div class="recap-stat-item">
          <small>Chutes</small>
          <strong>${s.userShots || 0} x ${s.oppShots || 0}</strong>
          <span>${escapeHtml(userTeamDisp)} vs ${oppTeam.name}</span>
        </div>
        <div class="recap-stat-item">
          <small>Passes Certos</small>
          <strong style="color:#86efac;">${passOk}/${passTry}</strong>
          <span>${passAcc}% de acerto</span>
        </div>
        <div class="recap-stat-item">
          <small>Dribles Certos</small>
          <strong style="color:#c084fc;">${dribOk}/${dribTry}</strong>
          <span>${dribAcc}% de sucesso</span>
        </div>
        <div class="recap-stat-item">
          <small>Roubos</small>
          <strong style="color:#38bdf8;">${s.userSteals || 0}</strong>
          <span>${pluralPt(s.userBlocks || 0, "bloqueio", "bloqueios")} na área</span>
        </div>
        <div class="recap-stat-item">
          <small>Defesas (GOL)</small>
          <strong style="color:#facc15;">${s.userSaves || 0} × ${s.oppSaves || 0}</strong>
          <span>${pluralPt(s.userGkReleases || 0, "reposição", "reposições")} · Rival ${s.oppSaves || 0}</span>
        </div>
        <div class="recap-stat-item">
          <small>Destaque</small>
          <strong style="font-size:0.84rem; color:#fde047;">${bestMatchPlayer ? bestMatchPlayer.name : "—"}</strong>
          <span>${
            bestMatchPlayer
              ? `${bestMatchPlayer.goals}G · ${bestMatchPlayer.assists}A · ${bestMatchPlayer.steals}R`
              : "—"
          }</span>
        </div>
      </div>
      <div class="recap-extra-row">
        <span>Escanteios: <strong>${s.userCorners || 0} × ${s.oppCorners || 0}</strong></span>
        ${(s.fouls || 0) > 0 || (s.yellowCards || 0) > 0 || (s.redCards || 0) > 0 ? `<span>Faltas: <strong>${s.fouls || 0}</strong>${(s.yellowCards || 0) > 0 ? ` · 🟨 ${s.yellowCards}` : ""}${(s.redCards || 0) > 0 ? ` · 🟥 ${s.redCards}` : ""}</span>` : ""}
        ${(st.storySubsUsed || 0) > 0 || (pitch?.oppSubsUsed || 0) > 0 ? `<span>Substituições: <strong>${st.storySubsUsed || 0} × ${pitch?.oppSubsUsed || 0}</strong></span>` : ""}
      </div>
      ${typeof buildStoryRecapRatingsHTML === "function" ? buildStoryRecapRatingsHTML(st) : ""}
    </div>
  `;
}
