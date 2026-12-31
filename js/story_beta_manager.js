// ============================================================================
// TESTE BETA — SIMULADOR DE GERENCIAMENTO DE CLUBE (INAZUMA ELEVEN)
// Isolado em state.gameMode === "historia_beta" para preservar o Modo História.
// ============================================================================

function ensureStoryBetaState(sr = state.storyRun) {
  if (!sr) return null;
  if (!sr.betaMgr || typeof sr.betaMgr !== "object") {
    sr.betaMgr = {
      budget: 3200,
      fans: 180,
      boardTrust: 68,
      scoutFocusRole: "ALL",
      marketFilterRole: "ALL",
      marketTargets: [],
      marketCycleKey: null,
      marketSignReplaceIdx: null,
      pendingCampinhoTargetIdx: null,
      weeklyPlan: null,
      weeklyPlanCycleKey: null,
      activeDilemma: null,
      dilemmaCooldowns: {},
      dilemmaLastRound: -3,
      spotEvent: null,
      spotEventCycleKey: null,
      budgetLog: [],
      expressDmUsedCycleKey: null
    };
  }
  const b = sr.betaMgr;
  if (typeof b.budget !== "number" || Number.isNaN(b.budget)) b.budget = 3200;
  if (typeof b.fans !== "number" || Number.isNaN(b.fans)) b.fans = 180;
  if (typeof b.boardTrust !== "number" || Number.isNaN(b.boardTrust)) b.boardTrust = 68;
  b.fans = Math.max(0, Math.min(1000, Math.round(b.fans)));
  b.boardTrust = Math.max(0, Math.min(100, Math.round(b.boardTrust)));
  b.budget = Math.max(0, Math.round(b.budget));
  if (!["ALL", "GK", "DF", "MF", "FW"].includes(b.scoutFocusRole)) b.scoutFocusRole = "ALL";
  if (!["ALL", "GK", "DF", "MF", "FW"].includes(b.marketFilterRole)) b.marketFilterRole = "ALL";
  if (!Array.isArray(b.marketTargets)) b.marketTargets = [];
  if (b.pendingCampinhoTargetIdx !== null && b.pendingCampinhoTargetIdx !== undefined) {
    const pIdx = Number(b.pendingCampinhoTargetIdx);
    b.pendingCampinhoTargetIdx = Number.isInteger(pIdx) && pIdx >= 0 ? pIdx : null;
  } else {
    b.pendingCampinhoTargetIdx = null;
  }
  if (!b.dilemmaCooldowns || typeof b.dilemmaCooldowns !== "object") b.dilemmaCooldowns = {};
  if (!Array.isArray(b.budgetLog)) b.budgetLog = [];
  return b;
}

function getStoryBetaCycleKey(sr = state.storyRun, t = (typeof state !== "undefined" ? state.tournament : null)) {
  const sNum = Math.max(1, Number(sr?.seasonNumber) || 1);
  const stageNum = typeof t?.prep?.nextStageIdx === "number"
    ? t.prep.nextStageIdx
    : (typeof t?.stageIndex === "number" ? t.stageIndex : (Number(sr?.league?.roundIndex) || 0));
  return `BS${sNum}_R${stageNum}`;
}

function formatBetaYen(val) {
  const n = Math.round(Number(val) || 0);
  return `¥ ${n.toLocaleString("pt-BR")}`;
}

function pushBetaBudgetLog(b, delta, reason) {
  if (!b) return;
  if (!Array.isArray(b.budgetLog)) b.budgetLog = [];
  b.budgetLog.unshift({
    delta: Math.round(Number(delta) || 0),
    reason: String(reason || "Movimentação"),
    at: Date.now()
  });
  if (b.budgetLog.length > 8) b.budgetLog = b.budgetLog.slice(0, 8);
}

function getStoryBetaReputationTier(fans = 180) {
  const f = Math.max(0, Math.min(1000, Number(fans) || 0));
  if (f >= 780) {
    return { label: "Gigante Mundial", level: 4, ticketBonusPct: 45, marketOvrBonus: 4, color: "#facc15" };
  }
  if (f >= 500) {
    return { label: "Força Nacional", level: 3, ticketBonusPct: 28, marketOvrBonus: 3, color: "#38bdf8" };
  }
  if (f >= 240) {
    return { label: "Sensação Regional", level: 2, ticketBonusPct: 14, marketOvrBonus: 1, color: "#4ade80" };
  }
  return { label: "Clube de Bairro", level: 1, ticketBonusPct: 0, marketOvrBonus: 0, color: "#cbd5e1" };
}

function getStoryBetaSeasonGoal(sr = state.storyRun) {
  const div = sr?.division || "SERIE_B";
  if (div === "SERIE_A") {
    return { label: "Meta: G4 / Mundial", targetRank: 4 };
  }
  return { label: "Meta: Subir (G3)", targetRank: 3 };
}

function getStoryBetaUserForm(sr = state.storyRun) {
  const userRow = (sr?.league?.teams || []).find((tm) => tm && tm.isUser);
  const raw = Array.isArray(userRow?.form) ? userRow.form.slice(-5) : [];
  return raw;
}

function getStoryBetaShopItemPrice(item) {
  if (!item) return 1100;
  if (item.kind === "TECH_MANUAL" || item.teachMove) return 1650;
  const id = String(item.id || "").toLowerCase();
  if (id.includes("legend") || id.includes("keshin") || id.includes("secret") || id === "cape_zeus" || id === "glove_god_hand" || id === "shoes_fire_striker") return 2100;
  if (id.includes("gold") || id.includes("pro") || id.includes("thunder") || id.startsWith("cape_") || id.includes("royal_maestro") || id.includes("iron_wall") || id.includes("flame_guard") || id.includes("wind_phantom")) return 1550;
  if (id.includes("drink") || id.includes("ramen") || id.includes("basic")) return 900;
  return 1250;
}

function consumeStoryBetaAgenda(cost = 1, mgr = null) {
  if (typeof isStoryBetaMode !== "function" || !isStoryBetaMode()) return true;
  const t = state.tournament;
  const activeMgr = mgr || (t?.prep?.storyMgr ? t.prep.storyMgr : null);
  if (!activeMgr) return true;
  if (typeof activeMgr.betaAgendaLeft !== "number") {
    activeMgr.betaAgendaLeft = 3;
    activeMgr.betaAgendaMax = 3;
  }
  if (activeMgr.betaAgendaLeft < cost) return false;
  activeMgr.betaAgendaLeft = Math.max(0, activeMgr.betaAgendaLeft - cost);
  return true;
}

function canSpendStoryBetaAgenda(cost = 1, mgr = null) {
  if (typeof isStoryBetaMode !== "function" || !isStoryBetaMode()) return true;
  const t = state.tournament;
  const activeMgr = mgr || (t?.prep?.storyMgr ? t.prep.storyMgr : null);
  if (!activeMgr) return true;
  const left = typeof activeMgr.betaAgendaLeft === "number" ? activeMgr.betaAgendaLeft : 3;
  return left >= cost;
}

// ----------------------------------------------------------------------------
// BLOCO A — FAIXA DO CLUBE (STATUS EM 3 SEGUNDOS) & RIVALIDADES
// ----------------------------------------------------------------------------
function buildStoryBetaClubStripHTML(t = state.tournament, sr = state.storyRun, stats = null) {
  const b = ensureStoryBetaState(sr);
  if (!b) return "";
  const rep = getStoryBetaReputationTier(b.fans);
  const goal = getStoryBetaSeasonGoal(sr);
  const mgr = t?.prep?.storyMgr || null;
  const agendaLeft = typeof mgr?.betaAgendaLeft === "number" ? mgr.betaAgendaLeft : 3;
  const agendaMax = typeof mgr?.betaAgendaMax === "number" ? mgr.betaAgendaMax : 3;
  const form = getStoryBetaUserForm(sr);
  const injCnt = typeof countStoryInjuredPlayers === "function" ? countStoryInjuredPlayers() : 0;
  const tiredCnt = Object.values(state.squad || {}).filter((p) => {
    if (!p) return false;
    if (p.injury && Number(p.injury.gamesLeft) > 0) return false;
    const cond = typeof getPlayerCondition === "function" ? getPlayerCondition(p) : 100;
    return cond < 60;
  }).length;
  const nextStage = t?.stages?.[t?.prep?.nextStageIdx ?? t?.stageIndex ?? 0];
  const rivInfo = nextStage?.oppTeam?.id && typeof getStoryRivalryInfo === "function"
    ? getStoryRivalryInfo(nextStage.oppTeam.id, sr)
    : null;
  const isHotDerby = Boolean(rivInfo && rivInfo.heat >= 25);
  const trustColor = b.boardTrust >= 65 ? "#4ade80" : b.boardTrust >= 40 ? "#facc15" : "#f87171";
  const formHTML = form.length > 0
    ? form.map((res) => {
        const ch = String(res || "").toUpperCase();
        const cls = ch === "W" || ch === "V" ? "is-win" : ch === "D" || ch === "E" ? "is-draw" : "is-loss";
        const lbl = ch === "W" ? "V" : ch === "L" ? "D" : ch === "D" ? "E" : ch;
        return `<span class="beta-form-dot ${cls}">${lbl}</span>`;
      }).join("")
    : `<span class="beta-form-empty">Estreia</span>`;

  const alerts = [];
  if (injCnt > 0) {
    alerts.push(`<button type="button" class="beta-alert-pill is-danger" data-beta-quick-loc="hibiki" data-tip="Clique para abrir o DM / Fisioterapia e acelerar a recuperação">🏥 ${injCnt} DM</button>`);
  }
  if (tiredCnt > 0) {
    alerts.push(`<button type="button" class="beta-alert-pill is-warn" data-beta-quick-loc="dorm" data-tip="Titulares abaixo de 60% de condição física. Descanse ou rode o banco!">⚠️ ${tiredCnt} Cans.</button>`);
  }
  if (isHotDerby) {
    alerts.push(`<span class="beta-alert-pill is-derby" data-tip="Clássico quente! Estádio lotado garante +40% de bilheteria.">🔥 Clássico</span>`);
  }
  if (b.weeklyPlan && b.weeklyPlanCycleKey === getStoryBetaCycleKey(sr, t)) {
    alerts.push(`<span class="beta-alert-pill is-plan" data-tip="Plano Tático ativo para o próximo jogo: ${escapeHtmlAttr(b.weeklyPlan.label)}">🎯 ${escapeHtml(b.weeklyPlan.shortLabel || b.weeklyPlan.label)}</span>`);
  }

  return `
    <div class="beta-club-strip">
      <div class="beta-kpi-grid">
        <div class="beta-kpi-box is-budget" tabindex="0" data-tip="Verba da Diretoria: usada para contratar no Mercado, comprar itens na Loja e acelerar o DM. Entra via vitórias, bilheteria e metas.">
          <span class="beta-kpi-label">VERBA</span>
          <strong class="beta-kpi-val">${formatBetaYen(b.budget)}</strong>
        </div>
        <div class="beta-kpi-box is-rep" tabindex="0" data-tip="Reputação & Torcida (${b.fans}/1000): aumenta bilheteria (+${rep.ticketBonusPct}%) e libera jogadores melhores no Mercado (+${rep.marketOvrBonus} OVR).">
          <span class="beta-kpi-label">TORCIDA · ${escapeHtml(rep.label)}</span>
          <strong class="beta-kpi-val" style="color:${rep.color};">${b.fans} <small>/1000</small></strong>
        </div>
        <div class="beta-kpi-box is-trust" tabindex="0" data-tip="Confiança da Diretoria (${escapeHtmlAttr(goal.label)}). Vencer clássicos e cumprir a meta sobe a confiança e destrava bônus.">
          <span class="beta-kpi-label">DIRETORIA · ${escapeHtml(goal.label)}</span>
          <strong class="beta-kpi-val" style="color:${trustColor};">${b.boardTrust}%</strong>
        </div>
        <div class="beta-kpi-box is-agenda" tabindex="0" data-tip="Turnos de Agenda neste ciclo: cada grande decisão (Plano Tático, Hibiki, Coletivo, Amistoso, Evento no Mapa) consome 1 turno.">
          <span class="beta-kpi-label">AGENDA</span>
          <strong class="beta-kpi-val ${agendaLeft === 0 ? "is-empty" : ""}">${agendaLeft}/${agendaMax}</strong>
        </div>
      </div>
      <div class="beta-strip-foot">
        <div class="beta-form-wrap" tabindex="0" data-tip="Sequência recente na Liga (últimos 5 jogos)">
          <span class="beta-form-lbl">FORMA</span>
          ${formHTML}
        </div>
        <div class="beta-alerts-wrap">${alerts.join("")}</div>
      </div>
    </div>
  `;
}

function buildStoryBetaRivalriesStripHTML(sr = state.storyRun) {
  const entries = Object.values(sr?.rivalries || {})
    .filter((r) => r && (r.heat > 0 || (r.wins || 0) + (r.draws || 0) + (r.losses || 0) > 0))
    .sort((a, b) => (b.heat || 0) - (a.heat || 0))
    .slice(0, 4);
  if (entries.length === 0) return "";
  return `
    <div class="beta-rivalries-panel">
      <div class="beta-rivalries-head">
        <span>⚔️ Rivalidades Ativas</span>
        <small>Clássicos quentes (calor 25+) rendem +40% de bilheteria</small>
      </div>
      <div class="beta-rivalries-grid">
        ${entries.map((r) => {
          const heat = Math.round(Number(r.heat) || 0);
          const hotCls = heat >= 40 ? "is-blazing" : heat >= 25 ? "is-hot" : "is-warm";
          return `
            <div class="beta-riv-card ${hotCls}" tabindex="0" data-tip="Histórico contra ${escapeHtmlAttr(r.clubName || "Rival")}: ${r.wins || 0}V ${r.draws || 0}E ${r.losses || 0}D">
              <div class="beta-riv-top">
                <strong>${escapeHtml(r.clubName || "Rival")}</strong>
                <span class="beta-riv-heat">🔥 ${heat}</span>
              </div>
              <small>${r.wins || 0}V · ${r.draws || 0}E · ${r.losses || 0}D</small>
            </div>
          `;
        }).join("")}
      </div>
    </div>
  `;
}

// ----------------------------------------------------------------------------
// BLOCO A — ESCRITÓRIO DE MERCADO & OLHEIRO (SEPARADO DO CAMPINHO)
// ----------------------------------------------------------------------------
function calcBetaPlayerPrice(player, repBonus = 0) {
  const ovr = Math.max(72, Math.min(97, Number(player?.ovr) || 78));
  const raw = 1150 + Math.max(0, ovr - 74) * 195 + (player?.keshin ? 650 : 0) - repBonus * 60;
  return Math.max(950, Math.round(raw / 50) * 50);
}

const MARKET_CHALLENGE_TYPES = ["5V5", "DEFEND_2V1", "ATTACK_1V2", "ATTACK_2V1_DF", "ATTACK_2V1_GK"];

function assignMarketTargetChallengeType(role = "MF", existingCounts = {}, slotIdx = 0) {
  const r = ["GK", "DF", "MF", "FW"].includes(role) ? role : "MF";
  const duelCount = (existingCounts.DEFEND_2V1 || 0) + (existingCounts.ATTACK_1V2 || 0) + (existingCounts.ATTACK_2V1_DF || 0) + (existingCounts.ATTACK_2V1_GK || 0);
  const cnt5v5 = existingCounts["5V5"] || 0;

  let pool;
  if (r === "FW") {
    pool = ["DEFEND_2V1", "DEFEND_2V1", "5V5"];
  } else if (r === "DF") {
    pool = ["ATTACK_1V2", "ATTACK_2V1_DF", "5V5"];
  } else if (r === "GK") {
    pool = ["ATTACK_2V1_GK", "ATTACK_2V1_GK", "5V5"];
  } else {
    pool = ["DEFEND_2V1", "ATTACK_1V2", "ATTACK_2V1_DF", "5V5"];
  }

  // Garante variedade entre os 4 alvos: ao menos 1 desafio 5x5 e ao menos 2 duelos/2x1 quando possível
  if (slotIdx === 3 && cnt5v5 === 0) {
    existingCounts["5V5"] = cnt5v5 + 1;
    return "5V5";
  }
  if (slotIdx >= 2 && duelCount < 2) {
    const duelOnly = pool.filter((k) => k !== "5V5");
    if (duelOnly.length > 0) pool = duelOnly;
  }
  if (cnt5v5 >= 2) {
    const duelOnly = pool.filter((k) => k !== "5V5");
    if (duelOnly.length > 0) pool = duelOnly;
  }

  // Prefere tipos ainda não sorteados neste ciclo
  const fresh = pool.filter((k) => !(existingCounts[k] > 0));
  const pickPool = fresh.length > 0 ? fresh : pool;
  const chosen = pickPool[Math.floor(Math.random() * pickPool.length)] || "5V5";
  existingCounts[chosen] = (existingCounts[chosen] || 0) + 1;
  return chosen;
}

function getMarketChallengeMeta(challengeType = "5V5", target = null) {
  const name = target?.player?.name || "o alvo";
  const kind = MARKET_CHALLENGE_TYPES.includes(challengeType) ? challengeType : "5V5";
  if (kind === "DEFEND_2V1") {
    return {
      kind,
      shortBadge: "2×1 Defesa",
      mapBadge: "2×1",
      title: "2×1: Segure o Craque",
      desc: "Você defende com 1 Zagueiro + Goleiro",
      ruleLine: `${name} tenta driblar nosso defensor e marcar no goleiro! Roube a bola ou defenda o chute para vencer.`
    };
  }
  if (kind === "ATTACK_1V2") {
    return {
      kind,
      shortBadge: "1×2 Drible",
      mapBadge: "1×2",
      title: "1×2: Drible e Marque",
      desc: "Seu atacante encara o alvo + goleiro",
      ruleLine: `Seu atacante enfrenta ${name} no 1×1 e precisa driblá-lo e fazer o gol no goleiro de rua para recrutar!`
    };
  }
  if (kind === "ATTACK_2V1_DF") {
    return {
      kind,
      shortBadge: "2×1 Ataque",
      mapBadge: "2×1",
      title: "2×1: Supere o Defensor",
      desc: "Sua dupla enfrenta o alvo + goleiro",
      ruleLine: `Seu meia e atacante combinam no 2×1 para driblar/superar ${name} e marcar no gol!`
    };
  }
  if (kind === "ATTACK_2V1_GK") {
    return {
      kind,
      shortBadge: "2×1 vs GK",
      mapBadge: "2×1",
      title: "2×1: Fure o Goleiro",
      desc: "Sua dupla encara o goleiro alvo",
      ruleLine: `Seu meia e atacante partem no 2×1 contra o goleiro ${name}! Faça 1 gol para vencer e recrutar!`
    };
  }
  return {
    kind: "5V5",
    shortBadge: "5×5",
    mapBadge: "5×5",
    title: "Desafio 5×5",
    desc: "Gol de Ouro no Campinho",
    ruleLine: `Partida 5×5 com Gol de Ouro contra a equipe de ${name}! Quem marcar primeiro vence.`
  };
}

function getPendingCampinhoRecruitTarget(sr = state.storyRun) {
  const b = sr?.betaMgr;
  if (!b || b.pendingCampinhoTargetIdx === null || b.pendingCampinhoTargetIdx === undefined) return null;
  const idx = Number(b.pendingCampinhoTargetIdx);
  if (!Number.isInteger(idx) || idx < 0) return null;
  const target = b.marketTargets?.[idx];
  if (!target || target.signed || target.dismissed || target.trialDone) return null;
  if (!target.challengeType) {
    target.challengeType = assignMarketTargetChallengeType(target.role, {}, idx);
  }
  return {
    idx,
    target,
    meta: getMarketChallengeMeta(target.challengeType, target)
  };
}

function ensureStoryBetaMarketTargets(sr = state.storyRun, forceRefresh = false) {
  const b = ensureStoryBetaState(sr);
  if (!b) return [];
  const cycleKey = getStoryBetaCycleKey(sr);
  if (!forceRefresh && Array.isArray(b.marketTargets) && b.marketTargets.length > 0 && b.marketCycleKey === cycleKey) {
    const hasProgress = b.marketTargets.some((tg) => tg && (tg.signed || tg.dismissed || tg.trialDone || tg.trialWon))
      || b.pendingCampinhoTargetIdx !== null;
    if (b.marketTargets.length >= 8 || hasProgress) {
      const counts = {};
      b.marketTargets.forEach((tg, i) => {
        if (!tg) return;
        tg.idx = i;
        if (tg.player) {
          const validPos = ["GK", "DF", "MF", "FW"].includes(tg.player.pos)
            ? tg.player.pos
            : (["GK", "DF", "MF", "FW"].includes(tg.role) ? tg.role : "MF");
          tg.player.pos = validPos;
          tg.role = validPos;
          const cleanAlts = Array.isArray(tg.player.altPositions)
            ? [...new Set(tg.player.altPositions.filter((r) => ["GK", "DF", "MF", "FW"].includes(r) && r !== validPos))]
            : [];
          tg.player.altPositions = cleanAlts;
          tg.altPositions = cleanAlts;
        }
        if (MARKET_CHALLENGE_TYPES.includes(tg.challengeType)) {
          counts[tg.challengeType] = (counts[tg.challengeType] || 0) + 1;
        }
      });
      b.marketTargets.forEach((tg, i) => {
        if (tg && !MARKET_CHALLENGE_TYPES.includes(tg.challengeType)) {
          tg.challengeType = assignMarketTargetChallengeType(tg.role, counts, i);
        }
      });
      return b.marketTargets;
    }
  }

  const occupied = typeof getAllOccupiedStoryPlayerKeys === "function"
    ? getAllOccupiedStoryPlayerKeys(sr, { ignoreFriendlyClubs: true })
    : new Set();
  const rep = getStoryBetaReputationTier(b.fans);
  const userAvgOvr = typeof calcSquadStats === "function" ? (calcSquadStats()?.ovr || 80) : 80;
  const userAvgLvl = typeof getStorySquadAvgLevel === "function" ? (getStorySquadAvgLevel() || 1) : 1;
  const targetOvr = Math.min(95, userAvgOvr + 1 + rep.marketOvrBonus);

  const candMap = new Map();
  const pushCand = (pl, srcName, srcEmblem) => {
    if (!pl || !pl.name) return;
    const key = typeof normalizeStoryPlayerKey === "function" ? normalizeStoryPlayerKey(pl) : String(pl.name).toLowerCase();
    if (!key || occupied.has(key)) return;
    const pos = ["GK", "DF", "MF", "FW"].includes(pl.pos) ? pl.pos : "MF";
    const alts = Array.isArray(pl.altPositions)
      ? [...new Set(pl.altPositions.filter((r) => ["GK", "DF", "MF", "FW"].includes(r) && r !== pos))]
      : [];
    const prev = candMap.get(key);
    if (!prev || (Number(pl.ovr) || 0) > (Number(prev.player.ovr) || 0)) {
      candMap.set(key, { key, player: pl, role: pos, altPositions: alts, srcName, srcEmblem });
    }
  };

  (typeof STORY_GAME_SCOUTS !== "undefined" ? STORY_GAME_SCOUTS : []).forEach((sc) => pushCand(sc, "Olheiro Livre", UI.ffLogo || ""));
  (DB.teams || []).forEach((tm) => {
    (tm?.players || []).forEach((pl) => pushCand(pl, tm.name || "Clube", tm.emblem || ""));
  });

  const shuffleList = (arr) => (typeof shuffleStoryCopy === "function" ? shuffleStoryCopy(arr) : arr.slice());
  const byRole = { GK: [], DF: [], MF: [], FW: [] };
  [...candMap.values()].forEach((entry) => {
    if (byRole[entry.role]) byRole[entry.role].push(entry);
  });

  const picked = [];
  const pickedKeys = new Set();
  const rolesOrder = ["GK", "DF", "MF", "FW"];
  rolesOrder.forEach((r) => {
    const rolePool = byRole[r].slice().sort(
      (a, bItem) => Math.abs((Number(a.player.ovr) || 78) - targetOvr) - Math.abs((Number(bItem.player.ovr) || 78) - targetOvr)
    );
    if (rolePool.length === 0) return;

    const hiWin = rolePool.filter((c) => {
      const ov = Number(c.player.ovr) || 78;
      return ov >= userAvgOvr - 1 && ov <= Math.min(96, userAvgOvr + 5 + rep.marketOvrBonus);
    });
    const firstPool = hiWin.length > 0 ? hiWin : rolePool.slice(0, Math.min(12, rolePool.length));
    const first = shuffleList(firstPool)[0];
    if (first) {
      picked.push(first);
      pickedKeys.add(first.key);
    }

    const restPool = rolePool.filter((c) => !pickedKeys.has(c.key));
    if (restPool.length > 0) {
      const wideWin = restPool.filter((c) => {
        const ov = Number(c.player.ovr) || 78;
        return ov >= Math.max(74, userAvgOvr - 6) && ov <= Math.min(96, userAvgOvr + 6 + rep.marketOvrBonus);
      });
      const baseSecond = wideWin.length > 0 ? wideWin : restPool.slice(0, Math.min(18, restPool.length));
      const diffOvr = first ? baseSecond.filter((c) => (Number(c.player.ovr) || 78) !== (Number(first.player.ovr) || 78)) : [];
      const secondPool = diffOvr.length > 0 ? diffOvr : baseSecond;
      const second = shuffleList(secondPool)[0];
      if (second) {
        picked.push(second);
        pickedKeys.add(second.key);
      }
    }
  });

  if (picked.length < 8) {
    const leftovers = [...candMap.values()]
      .filter((c) => !pickedKeys.has(c.key))
      .sort((a, bItem) => Math.abs((Number(a.player.ovr) || 78) - targetOvr) - Math.abs((Number(bItem.player.ovr) || 78) - targetOvr));
    for (const c of shuffleList(leftovers.slice(0, Math.min(20, leftovers.length)))) {
      if (picked.length >= 8) break;
      picked.push(c);
      pickedKeys.add(c.key);
    }
  }

  const roleChallengeSlots = {
    GK: shuffleList(["ATTACK_2V1_GK", "5V5"]),
    DF: (() => {
      const first = shuffleList(["ATTACK_1V2", "ATTACK_2V1_DF"])[0];
      const second = shuffleList(["ATTACK_1V2", "ATTACK_2V1_DF", "5V5"].filter((k) => k !== first))[0];
      return shuffleList([first, second]);
    })(),
    MF: (() => {
      const first = shuffleList(["DEFEND_2V1", "ATTACK_1V2", "ATTACK_2V1_DF"])[0];
      const second = shuffleList(["DEFEND_2V1", "ATTACK_1V2", "ATTACK_2V1_DF", "5V5"].filter((k) => k !== first))[0];
      return shuffleList([first, second]);
    })(),
    FW: shuffleList(["DEFEND_2V1", Math.random() < 0.7 ? "5V5" : "DEFEND_2V1"])
  };
  const roleUsedCnt = { GK: 0, DF: 0, MF: 0, FW: 0 };

  const challengeCounts = {};
  const targets = picked.map((entry, idx) => {
    const pCopy = JSON.parse(JSON.stringify(entry.player));
    pCopy.pos = entry.role;
    pCopy.altPositions = entry.altPositions;
    pCopy.ovr = Number(entry.player.ovr) || 78;
    pCopy.level = Math.max(1, Math.min(30, userAvgLvl));
    if (typeof checkAndLearnLevelMoves === "function") checkAndLearnLevelMoves(pCopy, entry.role);
    const price = calcBetaPlayerPrice(pCopy, rep.level - 1);
    const diff = pCopy.ovr - userAvgOvr;
    const fitLabel = diff >= 3 ? "Destaque" : diff >= 0 ? "Titular" : "Promessa";
    const rSlot = roleUsedCnt[entry.role] || 0;
    roleUsedCnt[entry.role] = rSlot + 1;
    const plannedType = roleChallengeSlots[entry.role]?.[rSlot];
    const challengeType = plannedType && MARKET_CHALLENGE_TYPES.includes(plannedType)
      ? plannedType
      : assignMarketTargetChallengeType(entry.role, challengeCounts, idx);
    challengeCounts[challengeType] = (challengeCounts[challengeType] || 0) + 1;
    return {
      idx,
      key: entry.key,
      role: entry.role,
      altPositions: entry.altPositions,
      srcName: entry.srcName,
      srcEmblem: entry.srcEmblem,
      price,
      discounted: false,
      signed: false,
      fitLabel,
      challengeType,
      player: pCopy
    };
  });

  b.marketTargets = targets;
  b.marketCycleKey = cycleKey;
  if (!forceRefresh) b.marketFilterRole = "ALL";
  else if (!["ALL", "GK", "DF", "MF", "FW"].includes(b.marketFilterRole)) b.marketFilterRole = "ALL";
  b.marketSignReplaceIdx = null;
  b.pendingCampinhoTargetIdx = null;
  return targets;
}

function setStoryMarketFilterRole(role = "ALL") {
  const sr = state.storyRun;
  const b = ensureStoryBetaState(sr);
  if (!b) return;
  const nextRole = ["ALL", "GK", "DF", "MF", "FW"].includes(role) ? role : "ALL";
  b.marketFilterRole = nextRole;
  if (typeof isStoryBetaMode !== "function" || !isStoryBetaMode()) {
    if (b._marketNotice && /verba|¥|ienes|olheiro trouxe/i.test(b._marketNotice)) {
      b._marketNotice = null;
    }
  }
  if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
  renderTournamentScreen();
}

function rerollStoryBetaMarket(focusRole = null) {
  if (typeof isStoryBetaMode !== "function" || !isStoryBetaMode()) {
    if (focusRole) setStoryMarketFilterRole(focusRole);
    return;
  }
  if (focusRole) {
    setStoryMarketFilterRole(focusRole);
    return;
  }
  const sr = state.storyRun;
  const b = ensureStoryBetaState(sr);
  if (!b) return;
  const cost = 400;
  if (b.budget < cost) {
    if (typeof playSfx === "function") playSfx("error");
    b._marketNotice = `Verba insuficiente para novo relatório do olheiro (${formatBetaYen(cost)}).`;
    renderTournamentScreen();
    return;
  }
  b.budget -= cost;
  pushBetaBudgetLog(b, -cost, "Novo relatório do olheiro");
  b._marketNotice = "Olheiro trouxe 8 novos nomes para todas as posições!";
  ensureStoryBetaMarketTargets(sr, true);
  if (typeof playSfx === "function") playSfx("prep_reward");
  if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
  renderTournamentScreen();
}

function signStoryBetaMarketTarget(targetIdx, replaceBenchIdx = null) {
  const sr = state.storyRun;
  const b = ensureStoryBetaState(sr);
  if (!b) return;
  const target = b.marketTargets?.[Number(targetIdx)];
  if (!target || target.signed || target.dismissed) return;
  if (!target.trialWon) {
    b._marketNotice = `Vença o desafio no Campinho contra ${target.player.name} primeiro para liberar a contratação!`;
    if (typeof playSfx === "function") playSfx("error");
    renderTournamentScreen();
    return;
  }
  const isBetaEconomies = typeof isStoryBetaMode === "function" && isStoryBetaMode();
  const finalPrice = isBetaEconomies ? (target.discounted ? Math.round(target.price * 0.6) : target.price) : 0;
  if (isBetaEconomies && b.budget < finalPrice) {
    b._marketNotice = `Verba insuficiente (${formatBetaYen(finalPrice)} necessários).`;
    if (typeof playSfx === "function") playSfx("error");
    renderTournamentScreen();
    return;
  }
  if (!Array.isArray(sr.bench)) sr.bench = [];
  const maxBenchCap = typeof STORY_MAX_BENCH === "number" ? STORY_MAX_BENCH : 6;
  if (sr.bench.length >= maxBenchCap && replaceBenchIdx === null) {
    b.marketSignReplaceIdx = Number(targetIdx);
    renderTournamentScreen();
    return;
  }
  const newPlayer = JSON.parse(JSON.stringify(target.player));
  newPlayer._storyLiving = true;
  newPlayer.condition = 100;
  newPlayer.fatigueLoad = 0;
  let replacedBenchPlayer = null;
  if (sr.bench.length >= maxBenchCap && replaceBenchIdx !== null && sr.bench[replaceBenchIdx]) {
    replacedBenchPlayer = sr.bench[replaceBenchIdx];
    sr.bench[replaceBenchIdx] = newPlayer;
  } else {
    sr.bench.push(newPlayer);
  }
  target.signed = true;
  b.marketSignReplaceIdx = null;
  if (isBetaEconomies && finalPrice > 0) {
    b.budget -= finalPrice;
    pushBetaBudgetLog(b, -finalPrice, `Contratação: ${newPlayer.name}`);
  }
  b._marketNotice = `✅ ${newPlayer.name} (${target.role} · OVR ${newPlayer.ovr}) assinou e foi para o Banco!`;
  if (!Array.isArray(sr.usedFullNames)) sr.usedFullNames = [];
  if (!sr.usedFullNames.includes(target.key)) sr.usedFullNames.push(target.key);
  if (Array.isArray(sr.formerPlayers)) {
    sr.formerPlayers = sr.formerPlayers.filter((fp) => fp && fp.key !== target.key && String(fp.id) !== String(newPlayer.id));
  }
  if (replacedBenchPlayer && typeof registerStoryFormerPlayer === "function") {
    registerStoryFormerPlayer(replacedBenchPlayer, {
      reason: "MARKET_CUT",
      replacedByName: newPlayer.name,
      role: replacedBenchPlayer.pos || target.role
    }, sr);
  }
  if (typeof applyInitialRecruitSquadBond === "function") applyInitialRecruitSquadBond(newPlayer, state.tournament);
  if (typeof spawnRosterChangeInaZapChats === "function" && state.tournament) {
    spawnRosterChangeInaZapChats(state.tournament, {
      joinedPlayer: newPlayer,
      joinedRole: target.role || newPlayer.pos || "MF",
      joinedSlotId: null,
      joinedToBench: true,
      departedPlayer: replacedBenchPlayer,
      departedRole: replacedBenchPlayer?.pos || target.role || "MF",
      fromTeamName: target.srcName || ""
    });
  }
  if (typeof playSfx === "function") playSfx("prep_reward");
  if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
  renderTournamentScreen();
}

function dismissStoryBetaMarketTarget(targetIdx) {
  const sr = state.storyRun;
  const b = ensureStoryBetaState(sr);
  if (!b) return;
  const target = b.marketTargets?.[Number(targetIdx)];
  if (!target || target.signed) return;
  target.dismissed = true;
  b.marketSignReplaceIdx = null;
  b._marketNotice = `Você optou por não contratar ${target.player.name} nesta rodada.`;
  if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
  renderTournamentScreen();
}

function startStoryBetaMarketTrial(targetIdx) {
  const sr = state.storyRun;
  const b = ensureStoryBetaState(sr);
  if (!b) return;
  const idx = Number(targetIdx);
  const target = b.marketTargets?.[idx];
  if (!target || target.signed || target.dismissed || target.trialDone) return;
  if (!target.challengeType) {
    target.challengeType = assignMarketTargetChallengeType(target.role, {}, idx);
  }
  const meta = getMarketChallengeMeta(target.challengeType, target);
  b.pendingCampinhoTargetIdx = idx;
  b._marketNotice = `📍 ${target.player.name} está te esperando no Campinho na Cidade! Vá até o mapa da Cidade e clique no rosto dele ao lado do Campinho (ou entre no Campinho) para disputar o desafio (${meta.title}) e recrutá-lo.`;
  if (typeof playSfx === "function") playSfx("prep_reward");
  if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
  renderTournamentScreen();
}

function cancelStoryCampinhoMarketInvite() {
  const sr = state.storyRun;
  const b = ensureStoryBetaState(sr);
  if (!b) return;
  b.pendingCampinhoTargetIdx = null;
  b._marketNotice = "Convite no Campinho cancelado. Escolha outro alvo quando quiser.";
  if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
  renderTournamentScreen();
}

function openStoryCampinhoRecruitPreview(targetIdx) {
  const sr = state.storyRun;
  const t = state.tournament;
  const b = ensureStoryBetaState(sr);
  if (!b || !t?.prep) return;
  const idx = Number(targetIdx);
  const target = b.marketTargets?.[idx];
  if (!target || target.signed || target.dismissed || target.trialDone) return;
  if (typeof buildRecruitmentChallengeMatchup !== "function") {
    b._marketNotice = "Motor de desafios indisponível no momento.";
    renderTournamentScreen();
    return;
  }
  if (!target.challengeType) {
    target.challengeType = assignMarketTargetChallengeType(target.role, {}, idx);
  }
  const meta = getMarketChallengeMeta(target.challengeType, target);
  const c5 = buildRecruitmentChallengeMatchup(target, idx);
  if (!c5 || !Array.isArray(c5.userQuintet) || c5.userQuintet.length === 0 || !Array.isArray(c5.oppQuintet) || c5.oppQuintet.length === 0) {
    b._marketNotice = "Não foi possível montar o desafio agora.";
    renderTournamentScreen();
    return;
  }
  b.pendingCampinhoTargetIdx = idx;
  const tRole = ["GK", "DF", "MF", "FW"].includes(target.role) ? target.role : "MF";
  const sprite = typeof getPlayerFormSprite === "function"
    ? getPlayerFormSprite(target.player, tRole)
    : (target.player.spriteUrl || target.player.sprite || UI.ffLogo || "");
  t.prep.locId = "riverbank";
  t.prep.event = {
    id: "story_market_trial",
    kind: "STREET_5V5",
    title: `${meta.title} · ${target.player.name}`,
    summary: meta.ruleLine,
    icon: sprite
  };
  t.prep.clash5v5 = c5;
  t.prep.appliedMsg = null;
  t.prep.phase = "RESULT";
  if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
  renderTournamentScreen();
}

function finalizeBetaMarketTargetAfterRecruitOffer(starRecruit, signed = true) {
  if (typeof starRecruit?.betaMarketTargetIdx !== "number") return;
  const sr = state.storyRun;
  const b = ensureStoryBetaState(sr);
  if (!b) return;
  const idx = starRecruit.betaMarketTargetIdx;
  const mTarget = b.marketTargets?.[idx];
  if (!mTarget) return;
  if (signed) {
    const isBetaEconomies = typeof isStoryBetaMode === "function" && isStoryBetaMode();
    const price = Math.max(0, Number(starRecruit.betaMarketPrice) || 0);
    if (isBetaEconomies && price > 0) {
      b.budget = Math.max(0, b.budget - price);
      pushBetaBudgetLog(b, -price, `Contratação: ${mTarget.player?.name || "Reforço"}`);
    }
    mTarget.signed = true;
    mTarget.dismissed = false;
    if (!Array.isArray(sr.usedFullNames)) sr.usedFullNames = [];
    if (mTarget.key && !sr.usedFullNames.includes(mTarget.key)) sr.usedFullNames.push(mTarget.key);
    b._marketNotice = `✅ ${mTarget.player?.name || "Reforço"} assinou contrato com o clube!`;
  } else {
    mTarget.dismissed = true;
    b._marketNotice = `Você optou por não contratar ${mTarget.player?.name || "o jogador"} nesta rodada.`;
  }
  b.marketSignReplaceIdx = null;
  if (b.pendingCampinhoTargetIdx === idx) b.pendingCampinhoTargetIdx = null;
}

function buildStoryBetaMarketTabHTML(t = state.tournament, sr = state.storyRun) {
  const b = ensureStoryBetaState(sr);
  if (!b) return "";
  const targets = ensureStoryBetaMarketTargets(sr, false);
  const bench = Array.isArray(sr?.bench) ? sr.bench : [];
  const replaceForIdx = b.marketSignReplaceIdx;
  const pendingCamp = getPendingCampinhoRecruitTarget(sr);

  const roles = [
    ["ALL", "Todos"],
    ["GK", "Goleiros"],
    ["DF", "Defesa"],
    ["MF", "Meio"],
    ["FW", "Ataque"]
  ];

  const sceneHTML = buildStoryBetaLocationSceneHTML("market", sr, t, t?.prep?.storyMgr || null);
  const isBetaEconomies = typeof isStoryBetaMode === "function" && isStoryBetaMode();
  const actionsLeft = typeof t?.prep?.storyMgr?.actionsLeft === "number" ? t.prep.storyMgr.actionsLeft : 3;
  const wonPending = targets.filter((tg) => tg && tg.trialWon && !tg.signed && !tg.dismissed);

  const visibleNotice = b._marketNotice && (isBetaEconomies || !/verba|¥|ienes/i.test(b._marketNotice))
    ? b._marketNotice
    : null;
  const activeFilter = ["ALL", "GK", "DF", "MF", "FW"].includes(b.marketFilterRole) ? b.marketFilterRole : "ALL";
  const targetMatchesRole = (tg, rKey) => {
    if (!tg || !tg.player) return false;
    if (rKey === "ALL") return true;
    const nat = ["GK", "DF", "MF", "FW"].includes(tg.player.pos) ? tg.player.pos : tg.role;
    const alts = Array.isArray(tg.player.altPositions) ? tg.player.altPositions : (Array.isArray(tg.altPositions) ? tg.altPositions : []);
    return nat === rKey || alts.includes(rKey);
  };
  const filteredTargets = targets.filter((tg) => targetMatchesRole(tg, activeFilter));

  return `
    <div class="game-tab-panel is-market-panel">
      ${sceneHTML}
      <div class="game-tab-panel-head">
        <span>🕵️ Mercado &amp; Olheiro (Renova toda rodada)</span>
        <small>${isBetaEconomies ? `Verba: <strong>${formatBetaYen(b.budget)}</strong> · ` : ""}Chame p/ Campinho e vença o desafio · Ações: <strong>${actionsLeft}/${t?.prep?.storyMgr?.maxActions || 3}</strong></small>
      </div>

      ${visibleNotice ? `<div class="beta-inline-notice">${escapeHtml(visibleNotice)}</div>` : ""}

      ${pendingCamp ? `
        <div class="beta-campinho-banner">
          <img class="bcb-avatar" src="${typeof getPlayerFormSprite === "function" ? getPlayerFormSprite(pendingCamp.target.player, pendingCamp.target.player.pos || pendingCamp.target.role) : ""}" alt="${escapeHtmlAttr(pendingCamp.target.player.name)}" />
          <div class="bcb-info">
            <strong>📍 ${escapeHtml(pendingCamp.target.player.name)} está esperando no Campinho na Cidade!</strong>
            <small>${escapeHtml(pendingCamp.meta.title)} · ${escapeHtml(pendingCamp.meta.desc)}</small>
          </div>
          <div class="bcb-actions">
            <button type="button" class="ie-cmd-btn ie-cmd-gold" data-beta-goto-city="1"><span>🗺️ Ir para a Cidade →</span></button>
            <button type="button" class="beta-mini-cancel" data-beta-market-cancel-campinho="1" title="Cancelar convite">✕</button>
          </div>
        </div>
      ` : ""}

      ${wonPending.length > 0 ? wonPending.map((tg) => {
        const wOrigIdx = typeof tg.idx === "number" ? tg.idx : targets.indexOf(tg);
        const wNat = ["GK", "DF", "MF", "FW"].includes(tg.player?.pos) ? tg.player.pos : (tg.role || "MF");
        return `
        <div class="beta-replace-box">
          <div class="beta-replace-head">
            <strong>🏆 Vitória no desafio!</strong> Deseja contratar <span>${escapeHtml(tg.player.name)}</span> (${wNat} · OVR ${Number(tg.player.ovr) || 78})?
            <div style="display:flex; gap:6px;">
              <button type="button" class="ie-cmd-btn ie-cmd-green beta-btn-sign" data-beta-market-sign="${wOrigIdx}"><span>✅ Contratar p/ Banco</span></button>
              <button type="button" class="beta-mini-cancel" data-beta-market-dismiss="${wOrigIdx}">Dispensar</button>
            </div>
          </div>
        </div>
      `;
      }).join("") : ""}

      <div class="beta-scout-toolbar">
        <div class="beta-role-filters">
          ${roles.map(([k, lbl]) => {
            const cnt = targets.filter((tg) => targetMatchesRole(tg, k)).length;
            return `
            <button type="button" class="beta-filter-pill ${activeFilter === k ? "is-active" : ""}" data-beta-market-role="${k}" data-tip="Filtrar relatório atual por ${lbl} (não gasta ações)">
              ${lbl} <span class="beta-filter-cnt">${cnt}</span>
            </button>
          `;
          }).join("")}
        </div>
        ${isBetaEconomies ? `<button type="button" class="ie-cmd-btn ie-cmd-slate beta-reroll-btn" data-beta-market-reroll="1" ${b.budget < 400 ? "disabled" : ""} data-tip="Gastar ¥ 400 para trocar todos os 8 alvos da rodada">
          <span>🔄 Novo Relatório (¥ 400)</span>
        </button>` : ""}
      </div>

      ${replaceForIdx !== null && targets[replaceForIdx] ? `
        <div class="beta-replace-box">
          <div class="beta-replace-head">
            <strong>Banco cheio (${typeof STORY_MAX_BENCH === "number" ? STORY_MAX_BENCH : 6}/${typeof STORY_MAX_BENCH === "number" ? STORY_MAX_BENCH : 6}):</strong> escolha quem sai para entrada de <span>${escapeHtml(targets[replaceForIdx].player.name)}</span>
            <button type="button" class="beta-mini-cancel" data-beta-market-cancel-replace="1">Cancelar</button>
          </div>
          <div class="beta-replace-grid">
            ${bench.map((bp, bIdx) => {
              const bpNat = ["GK", "DF", "MF", "FW"].includes(bp.pos) ? bp.pos : "MF";
              const bpStatus = typeof getPlayerAttrAvg === "function" ? getPlayerAttrAvg(bp, bpNat) : (Number(bp.ovr) || 78);
              return `
              <button type="button" class="beta-replace-card" data-beta-market-confirm-replace="${replaceForIdx}:${bIdx}">
                <img src="${typeof getPlayerFormSprite === "function" ? getPlayerFormSprite(bp, bpNat) : ""}" alt="" />
                <div>
                  <strong>${escapeHtml(bp.name)}</strong>
                  <small>${bpNat} · OVR ${Number(bp.ovr) || 78} · Status ${bpStatus}</small>
                </div>
              </button>
            `;
            }).join("")}
          </div>
        </div>
      ` : ""}

      <div class="beta-market-grid">
        ${filteredTargets.map((tg) => {
          const origIdx = typeof tg.idx === "number" ? tg.idx : targets.indexOf(tg);
          const pl = tg.player;
          const natPos = ["GK", "DF", "MF", "FW"].includes(pl.pos) ? pl.pos : (tg.role || "MF");
          const alts = (Array.isArray(pl.altPositions) ? pl.altPositions : (Array.isArray(tg.altPositions) ? tg.altPositions : []))
            .filter((r) => ["GK", "DF", "MF", "FW"].includes(r) && r !== natPos);
          const plLvl = typeof getPlayerLevel === "function" ? getPlayerLevel(pl) : (Number(pl.level) || 1);
          const plStatus = typeof getPlayerAttrAvg === "function" ? getPlayerAttrAvg(pl, natPos) : (Number(pl.ovr) || 78);
          const finalPrice = tg.discounted ? Math.round(tg.price * 0.6) : tg.price;
          const canAfford = b.budget >= finalPrice;
          const sprite = typeof getPlayerFormSprite === "function" ? getPlayerFormSprite(pl, natPos) : (pl.spriteUrl || pl.sprite || "");
          const meta = getMarketChallengeMeta(tg.challengeType, tg);
          const isInvitedHere = pendingCamp && pendingCamp.idx === origIdx;
          return `
            <div class="beta-market-card ${tg.signed ? "is-signed" : ""} ${tg.discounted ? "is-discounted" : ""} ${isInvitedHere ? "is-campinho-waiting" : ""}">
              <div class="beta-mc-top">
                <div class="beta-mc-pos-group">
                  <span class="beta-mc-role is-pos-${natPos.toLowerCase()}">${typeof posIconHTML === "function" ? posIconHTML(natPos, true) : ""}<span>${natPos}</span></span>
                  ${alts.length > 0 ? `<span class="beta-mc-alt" title="Posição secundária">/${alts.join("/")}</span>` : ""}
                  <span class="beta-mc-fit">${escapeHtml(tg.fitLabel)}</span>
                </div>
                <span class="beta-mc-ovr">OVR <strong>${Number(pl.ovr) || 78}</strong></span>
              </div>
              <div class="beta-mc-body">
                <img class="beta-mc-sprite" src="${sprite}" alt="${escapeHtmlAttr(pl.name)}" />
                <div class="beta-mc-info">
                  <strong>${escapeHtml(pl.name)}</strong>
                  <small>${escapeHtml(pl.element || "Vento")} · Nv.${plLvl} · Status ${plStatus}</small>
                  <small class="beta-mc-origin">Origem: ${escapeHtml(tg.srcName)}</small>
                  ${pl.keshin ? `<span class="beta-mc-keshin">⚡ ${escapeHtml(pl.keshin.name)}</span>` : ""}
                </div>
              </div>
              <div class="beta-mc-foot">
                <div class="beta-mc-price">
                  ${isBetaEconomies
                    ? `${tg.discounted ? `<del>${formatBetaYen(tg.price)}</del>` : ""}<strong>${formatBetaYen(finalPrice)}</strong><span class="beta-mc-challenge" data-tip="${escapeHtmlAttr(meta.ruleLine)}">${escapeHtml(meta.shortBadge)}</span>`
                    : (tg.trialWon
                      ? `<span class="beta-mc-won-pill">✓ Liberado</span>`
                      : `<span class="beta-mc-challenge" data-tip="${escapeHtmlAttr(meta.ruleLine)}">${escapeHtml(meta.shortBadge)}</span>`)}
                </div>
                <div class="beta-mc-actions">
                  ${tg.signed
                    ? `<span class="beta-signed-pill">CONTRATADO ✓</span>`
                    : tg.dismissed
                    ? `<span class="beta-form-empty">Dispensado</span>`
                    : tg.trialWon
                    ? `
                      <button type="button" class="beta-mini-cancel" data-beta-market-dismiss="${origIdx}">Dispensar</button>
                      <button type="button" class="ie-cmd-btn ${!isBetaEconomies || canAfford ? "ie-cmd-green" : "ie-cmd-slate"} beta-btn-sign" data-beta-market-sign="${origIdx}" ${isBetaEconomies && !canAfford ? "disabled" : ""}>
                        <span>Contratar</span>
                      </button>`
                    : tg.trialDone
                    ? `<span class="beta-form-empty">Recusou convite</span>`
                    : isInvitedHere
                    ? `
                      <button type="button" class="ie-cmd-btn ie-cmd-gold beta-btn-sign" data-beta-goto-city="1" data-tip="Vá até o Campinho no mapa da Cidade para enfrentar ${escapeHtmlAttr(pl.name)}!">
                        <span>📍 Ir p/ Campinho →</span>
                      </button>
                      <button type="button" class="beta-mini-cancel" data-beta-market-cancel-campinho="1" title="Cancelar convite">✕</button>`
                    : `<button type="button" class="ie-cmd-btn ie-cmd-blue beta-btn-sign" data-beta-market-trial="${origIdx}" data-tip="${escapeHtmlAttr(meta.ruleLine)} (Chamar é grátis, 1 Ação ao jogar no Campinho)">
                        <span>⚔️ Desafiar</span>
                      </button>`}
                </div>
              </div>
            </div>
          `;
        }).join("")}
      </div>

      ${isBetaEconomies && b.budgetLog.length > 0 ? `
        <div class="beta-finance-log">
          <div class="beta-finance-log-title">Últimas movimentações da Verba</div>
          <div class="beta-finance-log-list">
            ${b.budgetLog.slice(0, 4).map((it) => `
              <span class="beta-flog-item ${it.delta >= 0 ? "is-pos" : "is-neg"}">
                ${it.delta >= 0 ? "+" : ""}${formatBetaYen(it.delta)} · ${escapeHtml(it.reason)}
              </span>
            `).join("")}
          </div>
        </div>
      ` : ""}
    </div>
  `;
}

// ----------------------------------------------------------------------------
// BLOCO B — FINANÇAS PÓS-JOGO, PLANO TÁTICO VS RIVAL & EVENTO DO MAPA
// ----------------------------------------------------------------------------
function applyStoryBetaMatchFinances(st, sr = state.storyRun) {
  if (typeof isStoryBetaMode !== "function" || !isStoryBetaMode() || !st || !sr) return null;
  if (st._betaFinanceApplied) return st.betaFinanceSummary || null;
  st._betaFinanceApplied = true;
  const b = ensureStoryBetaState(sr);
  if (!b) return null;

  const u = Number(st.userScore) || 0;
  const o = Number(st.oppScore) || 0;
  const won = typeof st.won === "boolean" ? st.won : u > o;
  const draw = !won && u === o && !st.viaPenalties;
  const isFriendly = Boolean(st.isStoryFriendly);
  const oppId = st.oppTeam?.id || null;
  const riv = oppId && typeof getStoryRivalryInfo === "function" ? getStoryRivalryInfo(oppId, sr) : null;
  const isDerby = Boolean(riv && riv.heat >= 25);
  const rep = getStoryBetaReputationTier(b.fans);

  let prize = 0;
  let ticket = 0;
  let fanDelta = 0;
  let trustDelta = 0;
  let label = "";

  if (isFriendly) {
    const diff = String(st.oppTeam?.difficulty || "EQUILIBRADO").toUpperCase();
    prize = diff === "ELITE" ? 850 : diff === "FORTE" ? 450 : 250;
    if (!won) prize = Math.round(prize * 0.65);
    fanDelta = won ? 14 : draw ? 6 : 2;
    label = `Amistoso ${diff}`;
  } else {
    const baseTicket = Math.round(b.fans * 1.35 * (1 + rep.ticketBonusPct / 100));
    ticket = isDerby ? Math.round(baseTicket * 1.4) : baseTicket;
    if (won) {
      prize = 1200;
      fanDelta = isDerby ? 55 : 35;
      trustDelta = isDerby ? 10 : 6;
      label = isDerby ? "Vitória em Clássico!" : "Vitória Oficial";
    } else if (draw) {
      prize = 550;
      fanDelta = isDerby ? 16 : 8;
      trustDelta = 1;
      label = "Empate Oficial";
    } else {
      prize = 250;
      ticket = Math.round(ticket * 0.65);
      fanDelta = -20;
      trustDelta = isDerby ? -10 : -7;
      label = "Derrota Oficial";
    }
  }

  const totalGain = prize + ticket;
  b.budget += totalGain;
  b.fans = Math.max(0, Math.min(1000, b.fans + fanDelta));
  b.boardTrust = Math.max(0, Math.min(100, b.boardTrust + trustDelta));
  pushBetaBudgetLog(b, totalGain, `${label}${ticket > 0 ? ` (+Bilheteria)` : ""}`);

  const summary = { label, prize, ticket, totalGain, fanDelta, trustDelta, isDerby };
  st.betaFinanceSummary = summary;
  // Consome o Plano Tático da Semana após uma partida oficial
  if (!isFriendly) {
    b.weeklyPlan = null;
    b.weeklyPlanCycleKey = null;
    b.weeklyPlanAppliedChemDelta = 0;
    sr.weeklyPlanAppliedChemDelta = 0;
  }
  return summary;
}

function getBetaWeeklyPlanPhysicsMods(pitch = null) {
  if (typeof isStoryMode !== "function" || !isStoryMode()) return null;
  if (pitch && pitch.is5v5) return null;
  const plan = state.storyRun?.weeklyPlan || state.storyRun?.betaMgr?.weeklyPlan;
  if (!plan || !plan.id) return null;
  const map = {
    high_press: {
      id: "high_press",
      label: "Pressão Alta",
      userDribBonus: 0,
      userDefBonus: 1.35,
      userShotBonus: 0.25,
      userGkBonus: 0,
      userInterceptBonus: 0.045,
      userStaminaDrainExtra: 0.14,
      oppStarPenalty: 0
    },
    fast_counter: {
      id: "fast_counter",
      label: "Contra-Ataque Rápido",
      userDribBonus: 1.25,
      userDefBonus: -0.55,
      userShotBonus: 0.85,
      userGkBonus: 0,
      userInterceptBonus: 0,
      userStaminaDrainExtra: 0,
      oppStarPenalty: 0
    },
    aerial_block: {
      id: "aerial_block",
      label: "Compactação & Aéreo",
      userDribBonus: -0.50,
      userDefBonus: 1.05,
      userShotBonus: 0,
      userGkBonus: 1.15,
      userInterceptBonus: 0.02,
      userStaminaDrainExtra: 0,
      oppStarPenalty: 0
    },
    mark_star: {
      id: "mark_star",
      label: "Marcação no Craque",
      userDribBonus: -0.35,
      userDefBonus: 0.25,
      userShotBonus: 0,
      userGkBonus: 0,
      userInterceptBonus: 0.02,
      userStaminaDrainExtra: 0.04,
      oppStarPenalty: 1.60
    }
  };
  return map[plan.id] || null;
}

function analyzeNextOpponentForBeta(nextStage) {
  const players = Array.isArray(nextStage?.oppTeam?.players) ? nextStage.oppTeam.players : [];
  if (players.length === 0) {
    return {
      domElem: "Vento",
      strongSector: "MF",
      starName: "Camisa 10",
      tip: "Adversário equilibrado, foque na forma física e no entrosamento."
    };
  }
  const elemCount = {};
  const secSums = { FW: [], MF: [], DF: [], GK: [] };
  let star = players[0];
  players.forEach((p) => {
    if (!p) return;
    const el = p.element || "Vento";
    elemCount[el] = (elemCount[el] || 0) + 1;
    const pos = ["FW", "MF", "DF", "GK"].includes(p.pos) ? p.pos : "MF";
    secSums[pos].push(Number(p.ovr) || 78);
    if ((Number(p.ovr) || 0) > (Number(star?.ovr) || 0)) star = p;
  });
  const domElem = Object.entries(elemCount).sort((a, b) => b[1] - a[1])[0]?.[0] || "Vento";
  const strongSector = Object.entries(secSums)
    .map(([k, arr]) => [k, arr.length ? arr.reduce((s, v) => s + v, 0) / arr.length : 0])
    .sort((a, b) => b[1] - a[1])[0]?.[0] || "MF";
  const sectorLabel = { FW: "Ataque", MF: "Meio-campo", DF: "Defesa", GK: "Goleiro" }[strongSector] || "Meio";
  const tip = `${nextStage?.oppTeam?.name || "Rival"} concentra força no ${sectorLabel} (${domElem}) e gira em torno de ${star?.name || "destaque"} (OVR ${star?.ovr || 80}).`;
  return { domElem, strongSector, starName: star?.name || "Craque", tip };
}

function getStoryBetaWeeklyPlans() {
  return [
    {
      id: "high_press",
      label: "Pressão Alta",
      shortLabel: "Pressão",
      gain: "+12% Roubos / Ataque",
      cost: "-6% Energia pós-jogo",
      bonus: { chem: 2, atkPct: 6 }
    },
    {
      id: "fast_counter",
      label: "Contra-Ataque Rápido",
      shortLabel: "Contra-Atq",
      gain: "+8% Finalização e Velocidade",
      cost: "-3% Posse no meio",
      bonus: { chem: 1, spdPct: 6 }
    },
    {
      id: "aerial_block",
      label: "Compactação & Aéreo",
      shortLabel: "Compacto",
      gain: "+10% Defesa e Bloqueios",
      cost: "-3% Ritmo ofensivo",
      bonus: { chem: 2, defPct: 6 }
    },
    {
      id: "mark_star",
      label: "Marcação no Craque",
      shortLabel: "Marcar 10",
      gain: "-12% força do destaque rival",
      cost: "-2% Química coletiva",
      bonus: { chem: -2, markStar: true }
    }
  ];
}

function pickStoryBetaWeeklyPlan(planId) {
  const sr = state.storyRun;
  const t = state.tournament;
  if (!sr || !t?.prep) return;
  const plan = getStoryBetaWeeklyPlans().find((p) => p.id === planId);
  if (!plan) return;
  const cycleKey = getStoryBetaCycleKey(sr, t);
  const prevCycle = sr.weeklyPlanCycleKey || sr.betaMgr?.weeklyPlanCycleKey || null;
  const prevDelta = prevCycle === cycleKey
    ? Number(sr.weeklyPlanAppliedChemDelta ?? sr.betaMgr?.weeklyPlanAppliedChemDelta ?? 0)
    : 0;
  const nextDelta = Number(plan.bonus?.chem) || 0;
  // Plano Tático custa 0 ações no Modo História e no Teste Beta!
  sr.weeklyPlan = plan;
  sr.weeklyPlanCycleKey = cycleKey;
  sr.weeklyPlanAppliedChemDelta = nextDelta;
  if (sr.betaMgr && typeof sr.betaMgr === "object") {
    sr.betaMgr.weeklyPlan = plan;
    sr.betaMgr.weeklyPlanCycleKey = cycleKey;
    sr.betaMgr.weeklyPlanAppliedChemDelta = nextDelta;
  }
  if (t.prepBonuses) {
    t.prepBonuses.chem = Math.max(-10, (t.prepBonuses.chem || 0) - prevDelta + nextDelta);
  }
  t.storyNextMatchPrepBonus = { ...(t.storyNextMatchPrepBonus || {}), label: `Plano: ${plan.label}`, chem: nextDelta };
  if (t.prep.storyMgr) {
    t.prep.storyMgr.lastResultMsg = `🎯 Plano da Semana definido: ${plan.label} (${plan.gain}).`;
  }
  if (typeof playSfx === "function") playSfx("prep_reward");
  if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
  renderTournamentScreen();
}

function buildStoryWeeklyPlanBoxHTML(t = state.tournament, sr = state.storyRun) {
  if (!t || !sr) return "";
  const nextSt = t.stages?.[t.prep?.nextStageIdx ?? t.stageIndex ?? 0];
  if (!nextSt?.oppTeam) return "";
  const scoutTip = analyzeNextOpponentForBeta(nextSt);
  const plans = getStoryBetaWeeklyPlans();
  const curCycle = getStoryBetaCycleKey(sr, t);
  const activePlanObj = sr?.weeklyPlanCycleKey === curCycle
    ? sr.weeklyPlan
    : (sr?.betaMgr?.weeklyPlanCycleKey === curCycle ? sr.betaMgr.weeklyPlan : null);
  const activePlanId = activePlanObj?.id || null;
  const svgCrosshair = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M11 2h2v3.1A7 7 0 0 1 18.9 11H22v2h-3.1A7 7 0 0 1 13 18.9V22h-2v-3.1A7 7 0 0 1 5.1 13H2v-2h3.1A7 7 0 0 1 11 5.1V2zm1 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4z"/></svg>`;
  const svgBolt = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.8 1.5L3.8 13.5h6.5l-1.9 9 11.8-12.5h-6.7l.3-8.5z"/></svg>`;
  const svgShield = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2L4 5.5v6.2c0 5.1 3.4 9.5 8 10.8 4.6-1.3 8-5.7 8-10.8V5.5L12 2z"/></svg>`;
  const planIconHTML = (id) => {
    const uiObj = typeof UI !== "undefined" ? UI : null;
    if (id === "high_press") return uiObj?.moveOF ? `<img src="${uiObj.moveOF}" alt="" />` : svgBolt;
    if (id === "fast_counter") return uiObj?.moveSH ? `<img src="${uiObj.moveSH}" alt="" />` : svgBolt;
    if (id === "aerial_block") return uiObj?.moveDF ? `<img src="${uiObj.moveDF}" alt="" />` : svgShield;
    return svgCrosshair;
  };
  const formatPlanLine = (txt) => {
    const raw = String(txt || "").trim();
    return escapeHtml(raw.replace(/^[+]\s*/, "+").replace(/^[\-−]\s*/, "−"));
  };
  return `
    <div class="beta-weekly-plan-box wp-ie">
      <div class="wp-ie-head">
        <div class="wp-ie-title-row">
          <div class="wp-ie-title">
            <span class="wp-ie-title-ico">${svgCrosshair}</span>
            <strong>Plano Tático vs ${escapeHtml(nextSt?.oppTeam?.name || "Rival")}</strong>
          </div>
        </div>
        <div class="wp-ie-tip">${escapeHtml(scoutTip.tip)}</div>
      </div>
      <div class="wp-ie-grid">
        ${plans.map((pl) => {
          const isActive = activePlanId === pl.id;
          return `
            <button type="button" class="wp-ie-card is-plan-${escapeHtmlAttr(pl.id)} ${isActive ? "is-active" : ""}" data-beta-weekly-plan="${escapeHtmlAttr(pl.id)}">
              <div class="wp-ie-card-top">
                <span class="wp-ie-card-ico">${planIconHTML(pl.id)}</span>
                <strong class="wp-ie-card-name">${escapeHtml(pl.label)}</strong>
                ${isActive ? `<span class="wp-ie-active-tag">ATIVO</span>` : ""}
              </div>
              <div class="wp-ie-card-lines">
                <span class="wp-ie-gain"><b>▲</b><span>${formatPlanLine(pl.gain)}</span></span>
                <span class="wp-ie-cost"><b>▼</b><span>${formatPlanLine(pl.cost)}</span></span>
              </div>
            </button>
          `;
        }).join("")}
      </div>
    </div>
  `;
}

function useStoryBetaExpressDm(refKey) {
  const sr = state.storyRun;
  const t = state.tournament;
  const b = ensureStoryBetaState(sr);
  if (!b || !t?.prep) return;
  const cycleKey = getStoryBetaCycleKey(sr, t);
  if (b.expressDmUsedCycleKey === cycleKey) return;
  const cost = 750;
  if (b.budget < cost) {
    if (t.prep.storyMgr) t.prep.storyMgr.lastResultMsg = `Verba insuficiente para Fisio Expressa (${formatBetaYen(cost)}).`;
    renderTournamentScreen();
    return;
  }
  const all = typeof getAllStoryRosterEntries === "function" ? getAllStoryRosterEntries(sr) : [];
  const entry = all.find((e) => e.refKey === refKey);
  if (!entry?.player?.injury || (Number(entry.player.injury.gamesLeft) || 0) <= 0) return;

  b.budget -= cost;
  b.expressDmUsedCycleKey = cycleKey;
  entry.player.injury.gamesLeft = Math.max(0, (Number(entry.player.injury.gamesLeft) || 1) - 1);
  if (entry.player.injury.gamesLeft <= 0) {
    entry.player.injury = null;
    entry.player.condition = Math.max(68, Number(entry.player.condition) || 68);
  }
  pushBetaBudgetLog(b, -cost, `Fisio Expressa: ${entry.player.name}`);
  if (t.prep.storyMgr) {
    t.prep.storyMgr.lastResultMsg = entry.player.injury
      ? `🏥 Fisio Expressa aplicada em ${entry.player.name} (-1 jogo fora).`
      : `✅ ${entry.player.name} recebeu alta antecipada do DM!`;
  }
  if (typeof playSfx === "function") playSfx("prep_reward");
  if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
  renderTournamentScreen();
}

function ensureStoryBetaSpotEvent(sr = state.storyRun, t = state.tournament) {
  const b = ensureStoryBetaState(sr);
  if (!b) return null;
  const cycleKey = getStoryBetaCycleKey(sr, t);
  if (b.spotEventCycleKey === cycleKey) return b.spotEvent;
  const pool = [
    { id: "open_training", label: "Treino Aberto", tag: "+45 Torcida", mapX: 34, mapY: 46, desc: "Abra os portões por 1 turno: +45 Torcida, +¥ 350, mas elenco gasta -4% energia." },
    { id: "press_day", label: "Entrevista InaNews", tag: "+¥ 500", mapX: 66, mapY: 50, desc: "Coletiva rápida com a imprensa: +¥ 500 Verba e +4% Confiança da Diretoria." },
    { id: "flash_clinic", label: "Clínica Rápida", tag: "+Química", mapX: 33, mapY: 28, desc: "Mini-clínica tática com veteranos: +3% Entrosamento e +60 XP para titulares." }
  ];
  b.spotEvent = { ...pool[Math.floor(Math.random() * pool.length)], done: false };
  b.spotEventCycleKey = cycleKey;
  return b.spotEvent;
}

function triggerStoryBetaSpotEvent() {
  const sr = state.storyRun;
  const t = state.tournament;
  const b = ensureStoryBetaState(sr);
  if (!b?.spotEvent || b.spotEvent.done) return;
  if (!consumeStoryBetaAgenda(1)) {
    if (t?.prep?.storyMgr) t.prep.storyMgr.lastResultMsg = "Sem turnos de Agenda restantes para este evento.";
    renderTournamentScreen();
    return;
  }
  const ev = b.spotEvent;
  ev.done = true;
  if (ev.id === "open_training") {
    b.fans = Math.min(1000, b.fans + 45);
    b.budget += 350;
    pushBetaBudgetLog(b, 350, "Treino Aberto (Torcida)");
    Object.values(state.squad || {}).forEach((p) => {
      if (p) p.condition = Math.max(40, (Number(p.condition) || 100) - 4);
    });
    if (typeof syncTeamEnergyFromConditions === "function") syncTeamEnergyFromConditions();
  } else if (ev.id === "press_day") {
    b.budget += 500;
    b.boardTrust = Math.min(100, b.boardTrust + 4);
    pushBetaBudgetLog(b, 500, "Coletiva InaNews");
  } else {
    if (t?.prepBonuses) t.prepBonuses.chem = (t.prepBonuses.chem || 0) + 3;
    Object.values(state.squad || {}).forEach((p) => {
      if (p && typeof gainPlayerXp === "function") gainPlayerXp(p, 60, p.pos || "MF");
    });
  }
  if (t?.prep?.storyMgr) {
    t.prep.storyMgr.lastResultMsg = `✨ Evento concluído: ${ev.label}!`;
  }
  if (typeof playSfx === "function") playSfx("prep_reward");
  if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
  renderTournamentScreen();
}

// ----------------------------------------------------------------------------
// BLOCO C — CENÁRIOS VIVOS COM CHIBIS IDLE
// ----------------------------------------------------------------------------
function buildSceneSoccerBallSVG() {
  return `<svg class="beta-ball-svg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.5" fill="#f8fafc" stroke="#0f172a" stroke-width="1.6"/><polygon points="12,7.2 16,10.1 14.5,14.8 9.5,14.8 8,10.1" fill="#0f172a"/><path d="M12 7.2V2.2M16 10.1l4.7-1.6M14.5 14.8l3.1 4.1M9.5 14.8l-3.1 4.1M8 10.1L3.3 8.5" stroke="#0f172a" stroke-width="1.35" stroke-linecap="round"/></svg>`;
}

function buildStoryBetaLocationSceneHTML(loc, sr = state.storyRun, t = state.tournament, mgr = null) {
  if (typeof isStoryMode !== "function" || !isStoryMode()) return "";
  const isBeta = typeof isStoryBetaMode === "function" && isStoryBetaMode();
  const allEntries = typeof getAllStoryRosterEntries === "function" ? getAllStoryRosterEntries(sr) : [];
  const injuredEntries = allEntries.filter((e) => e.player?.injury && Number(e.player.injury.gamesLeft) > 0);
  const healthyEntries = allEntries.filter((e) => !(e.player?.injury && Number(e.player.injury.gamesLeft) > 0));
  const tiredEntries = allEntries.filter((e) => !(e.player?.injury && Number(e.player.injury.gamesLeft) > 0) && (typeof getPlayerCondition === "function" ? getPlayerCondition(e.player) : 100) < 65);
  const ownedNames = new Set(allEntries.map((e) => String(e.player?.name || "").toLowerCase()));

  const hasInjuredInHibiki = loc === "hibiki" && injuredEntries.length > 0;
  const bgMap = {
    ct: UI.locCtField || UI.locTraining || UI.stadiumBg || "",
    train_result: UI.locCtField || UI.locTraining || UI.stadiumBg || "",
    inabikari: UI.locInabikari || UI.locTraining || "",
    hibiki: hasInjuredInHibiki
      ? (UI.locHospital || UI.locHibiki || UI.locTown || "")
      : (UI.locHibiki || UI.locTown || ""),
    dorm: UI.locDorm || UI.locTown || "",
    riverbank: UI.locRiverbank || UI.stadiumBg || "",
    shop: UI.locTown || UI.locMarket || "",
    market: UI.locMarket || UI.locTown || ""
  };
  const titleMap = {
    ct: "ESTÁDIO & CENTRO DE TREINO",
    train_result: "RESULTADO DO TREINO · CT",
    inabikari: "CENTRO INABIKARI",
    hibiki: hasInjuredInHibiki ? "HOSPITAL / DEPARTAMENTO MÉDICO" : "RESTAURANTE DO HIBIKI",
    riverbank: "CAMPINHO DA BEIRA DO RIO",
    shop: "SHOPPING DE INAZUMA",
    dorm: "SEDE & DORMITÓRIO",
    market: "ESTAÇÃO & ESCRITÓRIO DO OLHEIRO"
  };

  let statusTxt = "Elenco pronto";
  let picked = [];
  let propType = "ball";

  if (loc === "hibiki") {
    const physioRefs = new Set(Array.isArray(sr?.dailyRoutine?.physioRefs) ? sr.dailyRoutine.physioRefs : []);
    const ramenRefs = new Set(Array.isArray(mgr?.hibikiPickedRefs) ? mgr.hibikiPickedRefs : []);
    const seen = new Set();
    const present = [];
    for (const e of [
      ...injuredEntries,
      ...allEntries.filter((x) => physioRefs.has(x.refKey)),
      ...allEntries.filter((x) => ramenRefs.has(x.refKey))
    ]) {
      if (!e || seen.has(e.refKey)) continue;
      seen.add(e.refKey);
      present.push(e);
      if (present.length >= 4) break;
    }
    picked = present;
    if (injuredEntries.length > 0) {
      statusTxt = `DM · ${injuredEntries.length} atleta(s)`;
      propType = "dm";
    } else if (picked.length > 0) {
      statusTxt = `${picked.length} no Restaurante`;
      propType = "idle";
    } else {
      statusTxt = "Sem atletas no local";
      propType = "idle";
    }
  } else if (loc === "dorm") {
    picked = tiredEntries.slice(0, 4);
    statusTxt = tiredEntries.length > 0 ? `${tiredEntries.length} descansando` : "Elenco descansado";
    propType = "zzz";
  } else if (loc === "inabikari") {
    const rt = sr?.dailyRoutine;
    const byRef = new Map(allEntries.map((e) => [e.refKey, e]));
    const seen = new Set();
    const coopList = [];
    const otherList = [];
    (rt?.coopTraining?.playerRefs || []).forEach((ref) => {
      const e = byRef.get(ref);
      if (!e || seen.has(e.refKey)) return;
      seen.add(e.refKey);
      coopList.push({ ...e, inabRole: "coop" });
    });
    (rt?.secretSlots || []).forEach((sl) => {
      const e = byRef.get(sl?.playerRef);
      if (!e || seen.has(e.refKey)) return;
      seen.add(e.refKey);
      if (sl.kind === "keshin") {
        const pid = String(e.player?.id || e.player?.name || "");
        const keshinProg = Math.max(0, Math.min(100, Number(sr?.trainingProgress?.keshin?.[pid]) || 0));
        otherList.push({ ...e, inabRole: "keshin", keshinProg });
      } else {
        otherList.push({ ...e, inabRole: "move" });
      }
    });
    picked = [...coopList, ...otherList].slice(0, 4);
    statusTxt = picked.length > 0 ? `${picked.length} em treino secreto` : "Nenhuma vaga ocupada";
    propType = "spark";
  } else if (loc === "market") {
    const allAvail = (sr?.betaMgr?.marketTargets || []).filter(
      (tg) => tg && !tg.signed && !tg.dismissed && !ownedNames.has(String(tg.player?.name || "").toLowerCase())
    );
    const fRole = ["GK", "DF", "MF", "FW"].includes(sr?.betaMgr?.marketFilterRole) ? sr.betaMgr.marketFilterRole : "ALL";
    const matching = fRole === "ALL"
      ? allAvail
      : allAvail.filter((tg) => {
          const nat = ["GK", "DF", "MF", "FW"].includes(tg.player?.pos) ? tg.player.pos : tg.role;
          const alts = Array.isArray(tg.player?.altPositions) ? tg.player.altPositions : (Array.isArray(tg.altPositions) ? tg.altPositions : []);
          return nat === fRole || alts.includes(fRole);
        });
    const targets = matching.length > 0 ? matching : allAvail;
    picked = targets.slice(0, 4).map((tg) => ({ player: tg.player, role: tg.player?.pos || tg.role, isTarget: true }));
    statusTxt = picked.length > 0 ? `${picked.length} alvo(s) exibidos` : "Nenhum alvo restante";
    propType = "scout";
  } else if (loc === "shop") {
    statusTxt = isBeta ? `Verba: ${formatBetaYen(sr?.betaMgr?.budget || 0)}` : "Vitrine Promocional";
    const claimedName = mgr?.shopOffer?.claimed ? String(mgr?.shopOffer?.claimedBy || "").toLowerCase() : "";
    const shopper = claimedName ? allEntries.find((e) => String(e.player?.name || "").toLowerCase() === claimedName) : null;
    picked = shopper ? [shopper] : [];
    propType = "idle";
  } else if (loc === "ct" || loc === "train_result") {
    const focusMap = {
      all: "Geral",
      geral: "Geral",
      for: "Força / Chute",
      tec: "Técnica",
      def: "Defesa",
      vel: "Velocidade",
      fis: "Físico",
      attack: "Ataque",
      midfield: "Meio",
      defense: "Defesa",
      gk: "Goleiro"
    };
    const fKey = sr?.dailyRoutine?.teamFocus || "geral";
    const actLeft = typeof mgr?.actionsLeft === "number" ? mgr.actionsLeft : (typeof t?.prep?.storyMgr?.actionsLeft === "number" ? t.prep.storyMgr.actionsLeft : 3);
    const actMax = mgr?.maxActions || t?.prep?.storyMgr?.maxActions || 3;
    statusTxt = loc === "train_result"
      ? `Concluído: ${focusMap[fKey] || "Geral"}`
      : `Treino: ${focusMap[fKey] || "Geral"} · Ações ${actLeft}/${actMax}`;
    const roleFilter = { for: "FW", attack: "FW", tec: "MF", midfield: "MF", def: "DF", defense: "DF", gk: "GK" }[fKey];
    const matched = roleFilter ? healthyEntries.filter((e) => e.role === roleFilter) : healthyEntries;
    picked = (matched.length > 0 ? matched : healthyEntries).slice(0, 4);
    propType = "ball";
  } else {
    const pendingCamp = loc === "riverbank" ? getPendingCampinhoRecruitTarget(sr) : null;
    if (pendingCamp && pendingCamp.target?.player) {
      statusTxt = `⭐ Desafio: ${pendingCamp.target.player.name}`;
      picked = [
        ...healthyEntries.slice(0, 3),
        { player: pendingCamp.target.player, role: pendingCamp.target.role || pendingCamp.target.player.pos || "MF", isTarget: true }
      ];
    } else {
      statusTxt = "Aquecimento";
      picked = healthyEntries.slice(0, 4);
    }
    propType = "ball";
  }

  const bg = bgMap[loc] || UI.stadiumBg || "";
  const title = titleMap[loc] || "INAZUMA";
  const floorSlots = picked.length === 1
    ? [{ x: 50, y: 9, z: 2 }]
    : picked.length === 3
    ? [{ x: 22, y: 8, z: 2 }, { x: 50, y: 11, z: 1 }, { x: 78, y: 8, z: 2 }]
    : picked.length === 2
    ? [{ x: 32, y: 9, z: 2 }, { x: 68, y: 9, z: 2 }]
    : [{ x: 16, y: 8, z: 2 }, { x: 38, y: 11, z: 1 }, { x: 62, y: 11, z: 1 }, { x: 84, y: 8, z: 2 }];

  let ballPass = null;
  if ((loc === "ct" || loc === "train_result" || loc === "riverbank") && picked.length >= 2) {
    ballPass = { x1: floorSlots[0].x + 4, x2: floorSlots[picked.length - 1].x - 4, isCoop: false, bounceOnly: false };
  } else if ((loc === "ct" || loc === "train_result" || loc === "riverbank") && picked.length === 1) {
    ballPass = { x1: 50, x2: 50, isCoop: false, bounceOnly: true };
  } else if (loc === "inabikari") {
    const coopIdxs = [];
    picked.forEach((e, idx) => {
      if (e.inabRole === "coop") coopIdxs.push(idx);
    });
    if (coopIdxs.length >= 2) {
      const sA = floorSlots[coopIdxs[0]];
      const sB = floorSlots[coopIdxs[coopIdxs.length - 1]];
      if (sA && sB) {
        ballPass = { x1: sA.x + 4, x2: sB.x - 4, isCoop: true, bounceOnly: false };
      }
    }
  }

  return `
    <div class="beta-loc-scene is-scene-${escapeHtmlAttr(loc)} ${hasInjuredInHibiki ? "is-scene-dm" : ""}" ${bg ? `style="background-image:url('${bg}')"` : ""}>
      <div class="beta-loc-scene-shade"></div>
      <div class="beta-loc-scene-badge">${title}</div>
      <div class="beta-loc-scene-status">${escapeHtml(statusTxt)}</div>
      <div class="beta-loc-scene-stage">
        ${ballPass && !ballPass.bounceOnly && (loc === "ct" || loc === "train_result") ? `
          <svg class="beta-ct-pass-arc" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
            <path d="M ${ballPass.x1} 34 Q ${(ballPass.x1 + ballPass.x2) / 2} 10 ${ballPass.x2} 34" fill="none" stroke="rgba(250,204,21,0.55)" stroke-width="0.9" stroke-dasharray="2.5 2"/>
          </svg>
        ` : ""}
        ${picked.map((e, i) => {
          const p = e.player;
          if (!p) return "";
          const slot = floorSlots[i] || { x: 50, y: 14, z: 1 };
          const role = e.role || p.pos || "MF";
          const rawSprite = typeof getPlayerFormSprite === "function" ? getPlayerFormSprite(p, role) : (p.spriteUrl || p.sprite || "");
          const cachedCrop = typeof HEAD_NORM_CACHE !== "undefined" ? HEAD_NORM_CACHE.get(rawSprite) : null;
          const imgSrc = cachedCrop || rawSprite;
          const isInj = Boolean(p.injury && Number(p.injury.gamesLeft) > 0);
          const cond = typeof getPlayerCondition === "function" ? getPlayerCondition(p) : 100;
          const isTired = !isInj && cond < 60 && !e.isTarget;
          const facingLeft = slot.x > 52;
          const isDrilling = loc === "ct" || loc === "train_result" || loc === "riverbank" || e.inabRole === "coop";
          const kRatio = e.inabRole === "keshin" ? (Number(e.keshinProg) || 0) / 100 : 0;
          const kScale = (0.65 + kRatio * 0.95).toFixed(2);
          const kOp = (0.48 + kRatio * 0.52).toFixed(2);
          const tipTxt = e.isTarget
            ? `${p.name} (Alvo ${role} · OVR ${p.ovr || 78})`
            : isInj
            ? `${p.name} (${role} · OVR ${p.ovr || 78}) · Lesionado (${p.injury.gamesLeft}J fora)`
            : e.inabRole === "keshin"
            ? `${p.name} (${role} · OVR ${p.ovr || 78}) · Keshin ${e.keshinProg || 0}%`
            : `${p.name} (${role} · OVR ${p.ovr || 78}) · Energia ${cond}%`;
          const bodySvg = typeof buildChibiBodySVG === "function" && typeof resolvePlayerChibiProfile === "function"
            ? buildChibiBodySVG(resolvePlayerChibiProfile(p, role, e.isTarget ? "opp" : "user", { name: state.draftTeamName || "Raimon" }))
            : "";
          return `
            <div class="beta-idle-chibi ${isInj ? "is-injured" : isTired ? "is-tired" : ""} ${isDrilling ? "is-drilling" : ""} ${facingLeft ? "is-facing-left" : ""} prop-${propType}" tabindex="0" data-tip="${escapeHtmlAttr(tipTxt)}" style="left:${slot.x}%; bottom:${slot.y}px; z-index:${slot.z}; animation-delay:${(i * 0.31).toFixed(2)}s;">
              ${isInj ? `<span class="beta-chibi-status is-dm">DM ${p.injury.gamesLeft}J</span>` : isTired ? `<span class="beta-chibi-status is-zzz">Zzz</span>` : e.isTarget ? `<span class="beta-chibi-status is-target">ALVO</span>` : ""}
              ${e.inabRole === "keshin" ? `<div class="beta-keshin-aura" aria-hidden="true" style="--keshin-scale:${kScale}; --keshin-op:${kOp};"></div>` : e.inabRole === "move" ? `<div class="beta-chibi-aura" aria-hidden="true"></div>` : ""}
              <div class="beta-chibi-shadow" aria-hidden="true"></div>
              <div class="beta-chibi-rig">
                <img class="beta-chibi-head" src="${imgSrc}" data-raw-sprite="${escapeHtmlAttr(rawSprite)}" alt="${escapeHtmlAttr(p.name)}" />
                ${bodySvg ? `<div class="beta-chibi-body">${bodySvg}</div>` : ""}
              </div>
              <span class="beta-chibi-name">${escapeHtml(String(p.name || "").split(" ").slice(-1)[0])}</span>
            </div>
          `;
        }).join("")}
        ${ballPass ? (ballPass.bounceOnly
          ? `<div class="beta-idle-ball is-bouncing" style="left:50%;" aria-hidden="true">${buildSceneSoccerBallSVG()}<span class="beta-ball-shadow"></span></div>`
          : `<div class="beta-idle-ball is-passing ${ballPass.isCoop ? "is-coop-ball" : ""}" style="--ball-x1:${ballPass.x1}%; --ball-x2:${ballPass.x2}%;" aria-hidden="true">${buildSceneSoccerBallSVG()}<span class="beta-ball-shadow"></span></div>`)
        : ""}
      </div>
    </div>
  `;
}

// ----------------------------------------------------------------------------
// BLOCO C — DILEMAS CONTEXTUAIS VARIADOS (COM COOLDOWN)
// ----------------------------------------------------------------------------
function maybeGenerateStoryBetaDilemma(sr = state.storyRun, t = state.tournament) {
  if (typeof isStoryBetaMode !== "function" || !isStoryBetaMode() || !sr) return null;
  const b = ensureStoryBetaState(sr);
  if (!b || b.activeDilemma) return b?.activeDilemma || null;
  const roundIdx = Number(sr.league?.roundIndex) || 0;
  if (roundIdx - (Number(b.dilemmaLastRound) || -3) < 2) return null;

  const squadArr = Object.values(state.squad || {}).filter(Boolean);
  const benchArr = Array.isArray(sr.bench) ? sr.bench.filter(Boolean) : [];
  const tiredStar = squadArr.find((p) => (typeof getPlayerCondition === "function" ? getPlayerCondition(p) : 100) < 62);
  const benchStar = benchArr.slice().sort((a, bb) => (bb.ovr || 0) - (a.ovr || 0))[0] || null;
  const topStar = squadArr.slice().sort((a, bb) => (bb.ovr || 0) - (a.ovr || 0))[0] || null;
  const form = getStoryBetaUserForm(sr);
  const lostLast = form.length > 0 && String(form[form.length - 1]).toUpperCase().startsWith("L");
  const wonLastTwo = form.length >= 2
    && String(form[form.length - 1]).toUpperCase().startsWith("W")
    && String(form[form.length - 2]).toUpperCase().startsWith("W");
  const injuredPlayer = squadArr.find((p) => p.injury && Number(p.injury.gamesLeft) > 0) || null;
  const hasSecretSlots = Array.isArray(sr.dailyRoutine?.secretSlots) && sr.dailyRoutine.secretSlots.length > 0;
  const nextOppId = t?.stages?.[t?.prep?.nextStageIdx ?? t?.stageIndex ?? 0]?.oppTeam?.id || null;
  const nextRiv = nextOppId && typeof getStoryRivalryInfo === "function" ? getStoryRivalryInfo(nextOppId, sr) : null;
  const isHotUpcoming = Boolean(nextRiv && nextRiv.heat >= 20);
  const agendaLeftNow = typeof t?.prep?.storyMgr?.betaAgendaLeft === "number" ? t.prep.storyMgr.betaAgendaLeft : 3;

  const candidates = [
    {
      id: "sponsor_bonus",
      ok: true,
      title: "Proposta de Patrocínio Relâmpago",
      text: "Um patrocinador local oferece bônus para estampar a marca no próximo jogo, mas pede um treino extra aberto que cansa levemente os titulares.",
      choices: [
        { label: "Aceitar contrato", gain: "+¥ 700 Verba · +10 Torcida", cost: "-7% Condição titulares", fx: { budget: 700, fans: 10, condDelta: -7 } },
        { label: "Recusar e focar no campo", gain: "+2% Entrosamento", cost: "Sem dinheiro extra", fx: { chem: 2 } }
      ]
    },
    {
      id: "tired_star",
      ok: Boolean(tiredStar),
      title: `${tiredStar?.name || "Titular"} quer jogar no sacrifício`,
      text: "Mesmo desgastado fisicamente, ele bate na porta do vestiário pedindo para não ficar fora do próximo jogo.",
      choices: [
        { label: "Escalar no sacrifício", gain: "+1% Entrosamento · +10 Torcida", cost: "-10% Condição do atleta", fx: { chem: 1, fans: 10, condDeltaTarget: -10, targetName: tiredStar?.name } },
        { label: "Poupar o atleta", gain: "+16% Condição recuperada", cost: "-3% Confiança momentânea", fx: { condDeltaTarget: 16, targetName: tiredStar?.name, trust: -3 } }
      ]
    },
    {
      id: "bench_unhappy",
      ok: Boolean(benchStar),
      title: `${benchStar?.name || "Reserva"} pede mais minutos`,
      text: "O reserva tem treinado forte e cobrou uma oportunidade. Uma resposta dura pode esfriar o ambiente do banco.",
      choices: [
        { label: "Prometer chance e elogiar", gain: "+65 XP p/ reserva · +1% Química", cost: "-¥ 250 bônus de incentivo", fx: { budget: -250, chem: 1, benchXp: 65, targetBenchName: benchStar?.name, respectDelta: 1 } },
        { label: "Cobrar paciência", gain: "+3% Confiança Diretoria", cost: "-10 Torcida", fx: { trust: 3, fans: -10 } }
      ]
    },
    {
      id: "board_pressure",
      ok: lostLast,
      title: "Pressão da Diretoria pós-derrota",
      text: "Após o último tropeço, a diretoria quer um posicionamento firme antes da próxima rodada.",
      choices: [
        { label: "Prometer reação imediata", gain: "+7 Confiança · +18 Torcida", cost: "Exige foco total (-¥ 250 bicho)", fx: { trust: 7, fans: 18, budget: -250 } },
        { label: "Pedir calma e projeto", gain: "+2% Química coletiva", cost: "-5 Confiança Diretoria", fx: { chem: 2, trust: -5 } }
      ]
    },
    {
      id: "rival_loan_offer",
      ok: Boolean(topStar),
      title: "Sondagem de Mídia por Craque",
      text: `Jornalistas estão especulando uma oferta alta de fora por ${topStar?.name || "seu destaque"}. Como você reage?`,
      choices: [
        { label: "Blindar o camisa 10", gain: "+20 Torcida · +2% Química", cost: "Sem bônus financeiro", fx: { fans: 20, chem: 2 } },
        { label: "Usar na negociação comercial", gain: "+¥ 600 Verba", cost: "-12 Torcida", fx: { budget: 600, fans: -12 } }
      ]
    },
    {
      id: "fan_rally",
      ok: true,
      title: "Bandeirão da Torcida Organizada",
      text: "A torcida quer fazer uma festa no estádio e pediu apoio do clube para o material.",
      choices: [
        { label: "Bancar o bandeirão", gain: "+40 Torcida · +2% Química", cost: "-¥ 450 Verba", fx: { budget: -450, fans: 40, chem: 2 } },
        { label: "Agradecer sem investir", gain: "Sem custo de caixa", cost: "-5 Torcida", fx: { fans: -5 } }
      ]
    },
    {
      id: "derby_interview",
      ok: isHotUpcoming,
      title: "Entrevista Provocativa Pré-Clássico",
      text: `A imprensa perguntou se o time vai engolir o rival ${nextRiv?.clubName || "no clássico"}. Sua fala vai repercutir no vestiário.`,
      choices: [
        { label: "Assumir o favoritismo", gain: "+30 Torcida · +¥ 350 Bilheteria", cost: "-2% Química (pressão extra)", fx: { fans: 30, budget: 350, chem: -2, rivalryHeat: nextOppId ? { clubId: nextOppId, clubName: nextRiv?.clubName || "Rival", delta: 12 } : null } },
        { label: "Respeitar o rival e fechar o grupo", gain: "+2% Química coletiva", cost: "-8 Torcida", fx: { chem: 2, fans: -8, respectDelta: 2 } }
      ]
    },
    {
      id: "secret_overload",
      ok: hasSecretSlots,
      title: "Carga Dobrada no Inabikari",
      text: "Os atletas em treino secreto pedem uma sessão dupla para acelerar técnica/Incorporação antes do jogo.",
      choices: [
        { label: "Liberar sessão dupla", gain: "+18% progresso secreto", cost: "-14% Condição dos atletas", fx: { secretBoost: 18, condDelta: -14 } },
        { label: "Manter ritmo seguro", gain: "+3% Confiança do DM/Diretoria", cost: "Sem aceleração extra", fx: { trust: 3 } }
      ]
    },
    {
      id: "injury_rush",
      ok: Boolean(injuredPlayer),
      title: `DM dividido sobre ${injuredPlayer?.name || "atleta lesionado"}`,
      text: "A comissão técnica sugere antecipar a alta com infiltrações, mas os médicos preferem cautela.",
      choices: [
        { label: "Antecipar retorno (-1 jogo DM)", gain: "Volta antes ao campo", cost: "-¥ 350 · -15% Condição", fx: { healEarly: injuredPlayer?.name, budget: -350, condDeltaTarget: -15, targetName: injuredPlayer?.name } },
        { label: "Respeitar prazo médico", gain: "+5% Confiança Diretoria · +1% Quím", cost: "Segue fora no próximo jogo", fx: { trust: 5, chem: 1 } }
      ]
    },
    {
      id: "win_streak_hype",
      ok: wonLastTwo,
      title: "Euforia nas Arquibancadas!",
      text: "Duas vitórias seguidas deixaram a cidade em festa. Como você conduz o vestiário nesta semana?",
      choices: [
        { label: "Surfar a boa fase com a torcida", gain: "+30 Torcida · +¥ 300", cost: "-2% Química (excesso de confiança)", fx: { fans: 30, budget: 300, chem: -2 } },
        { label: "Pés no chão e foco tático", gain: "+2% Química · +4% Confiança", cost: "Sem bônus imediato", fx: { chem: 2, trust: 4 } }
      ]
    },
    {
      id: "youth_gem_24h",
      ok: true,
      title: "Olheiro Achou Joia por 24h",
      text: "Um olheiro de fora ofereceu o contato prioritário de um reforço de peso. Vale investir para atualizar a lista do Mercado?",
      choices: [
        { label: "Pagar prioridade (¥ 500)", gain: "8 novos alvos atualizados", cost: "-¥ 500 Verba", fx: { budget: -500, unlockHotTarget: true } },
        { label: "Manter caixa atual", gain: "Verba preservada", cost: "Oportunidade perdida", fx: {} }
      ]
    },
    {
      id: "captain_day_off",
      ok: agendaLeftNow >= 1,
      title: "Capitão pede folga coletiva",
      text: "O capitão sentiu o elenco no limite e pediu para cancelar um treino e liberar descanso hoje.",
      choices: [
        { label: "Conceder folga", gain: "+12% Condição p/ titulares", cost: "-1 turno de Agenda", fx: { condDelta: 12, agendaCost: 1, respectDelta: 2 } },
        { label: "Manter cronograma firme", gain: "+3% Confiança Diretoria", cost: "-5% Condição titulares", fx: { trust: 3, condDelta: -5, respectDelta: -2 } }
      ]
    }
  ];

  const eligible = candidates.filter((c) => {
    if (!c.ok) return false;
    const lastUsed = b.dilemmaCooldowns[c.id];
    return lastUsed === undefined || (roundIdx - Number(lastUsed)) >= 6;
  });
  if (eligible.length === 0) return null;
  const picked = eligible[Math.floor(Math.random() * eligible.length)];
  b.activeDilemma = {
    id: picked.id,
    title: picked.title,
    text: picked.text,
    choices: picked.choices
  };
  b.dilemmaCooldowns[picked.id] = roundIdx;
  b.dilemmaLastRound = roundIdx;
  return b.activeDilemma;
}

function buildStoryBetaDilemmaCardHTML(sr = state.storyRun) {
  const d = sr?.betaMgr?.activeDilemma;
  if (!d) return "";
  return `
    <div class="beta-dilemma-backdrop" id="beta-dilemma-modal">
      <div class="beta-dilemma-card">
        <div class="beta-dilemma-eyebrow">⚡ DILEMA DO TÉCNICO</div>
        <h3>${escapeHtml(d.title)}</h3>
        <p>${escapeHtml(d.text)}</p>
        <div class="beta-dilemma-choices">
          ${d.choices.map((ch, idx) => `
            <button type="button" class="beta-dilemma-btn" data-beta-dilemma-choice="${idx}">
              <strong>${escapeHtml(ch.label)}</strong>
              <span class="bdc-gain">+ ${escapeHtml(ch.gain)}</span>
              <span class="bdc-cost">− ${escapeHtml(ch.cost)}</span>
            </button>
          `).join("")}
        </div>
      </div>
    </div>
  `;
}

function resolveStoryBetaDilemmaChoice(choiceIdx) {
  const sr = state.storyRun;
  const t = state.tournament;
  const b = ensureStoryBetaState(sr);
  const d = b?.activeDilemma;
  if (!b || !d) return;
  const ch = d.choices?.[Number(choiceIdx)];
  if (!ch) return;
  const fx = ch.fx || {};
  if (Number(fx.budget) < 0 && b.budget < Math.abs(Number(fx.budget))) {
    if (t?.prep?.storyMgr) {
      t.prep.storyMgr.lastResultMsg = `Verba insuficiente (${formatBetaYen(Math.abs(Number(fx.budget)))} necessários).`;
    }
    if (typeof playSfx === "function") playSfx("error");
    renderTournamentScreen();
    return;
  }
  if (fx.budget) {
    b.budget = Math.max(0, b.budget + fx.budget);
    pushBetaBudgetLog(b, fx.budget, `Dilema: ${ch.label}`);
  }
  if (fx.fans) b.fans = Math.max(0, Math.min(1000, b.fans + fx.fans));
  if (fx.trust) b.boardTrust = Math.max(0, Math.min(100, b.boardTrust + fx.trust));
  if (fx.chem && t?.prepBonuses) t.prepBonuses.chem = Math.max(-10, (t.prepBonuses.chem || 0) + fx.chem);
  if (fx.condDelta) {
    Object.values(state.squad || {}).forEach((p) => {
      if (p) p.condition = Math.max(35, Math.min(100, (Number(p.condition) || 100) + fx.condDelta));
    });
    if (typeof syncTeamEnergyFromConditions === "function") syncTeamEnergyFromConditions();
  }
  if (fx.condDeltaTarget && fx.targetName) {
    const p = Object.values(state.squad || {}).find((pl) => pl && pl.name === fx.targetName);
    if (p) p.condition = Math.max(35, Math.min(100, (Number(p.condition) || 100) + fx.condDeltaTarget));
    if (typeof syncTeamEnergyFromConditions === "function") syncTeamEnergyFromConditions();
  }
  if (fx.benchXp && typeof gainPlayerXp === "function") {
    const targetBp = fx.targetBenchName
      ? (sr.bench || []).find((bp) => bp && bp.name === fx.targetBenchName)
      : null;
    const targets = targetBp ? [targetBp] : (sr.bench || []).filter(Boolean);
    targets.forEach((bp) => gainPlayerXp(bp, fx.benchXp, bp.pos || "MF"));
  }
  if (fx.secretBoost && Array.isArray(sr.dailyRoutine?.secretSlots)) {
    if (!sr.trainingProgress || typeof sr.trainingProgress !== "object") sr.trainingProgress = { keshin: {}, move: {} };
    if (!sr.trainingProgress.keshin) sr.trainingProgress.keshin = {};
    if (!sr.trainingProgress.move) sr.trainingProgress.move = {};
    const allEnts = typeof getAllStoryRosterEntries === "function" ? getAllStoryRosterEntries(sr) : [];
    sr.dailyRoutine.secretSlots.forEach((sl) => {
      if (!sl) return;
      const entry = allEnts.find((e) => e.refKey === sl.playerRef);
      const pid = String(entry?.player?.id || entry?.player?.name || sl.playerId || "");
      if (!pid) return;
      if (sl.kind === "keshin" && (!entry?.player || entry.player.keshin)) {
        delete sr.trainingProgress.keshin[pid];
        return;
      }
      const bucket = sl.kind === "keshin" ? sr.trainingProgress.keshin : sr.trainingProgress.move;
      bucket[pid] = Math.min(95, (Number(bucket[pid]) || 0) + fx.secretBoost);
    });
  }
  if (fx.respectDelta && typeof adjustCoachRespect === "function" && t) {
    adjustCoachRespect(fx.respectDelta, [], 0, t);
  }
  if (fx.rivalryHeat?.clubId && Number(fx.rivalryHeat.delta)) {
    const rivMap = (sr.rivalries ||= {});
    const cid = fx.rivalryHeat.clubId;
    if (!rivMap[cid]) {
      rivMap[cid] = { clubId: cid, clubName: fx.rivalryHeat.clubName || "Rival", heat: 10, meetings: 0, wins: 0, draws: 0, losses: 0, lastScore: "", reasons: [] };
    }
    rivMap[cid].heat = Math.max(0, Math.min(100, (Number(rivMap[cid].heat) || 0) + Number(fx.rivalryHeat.delta)));
  }
  if (fx.healEarly) {
    const p = Object.values(state.squad || {}).find((pl) => pl && pl.name === fx.healEarly);
    if (p?.injury && Number(p.injury.gamesLeft) > 0) {
      p.injury.gamesLeft = Math.max(0, Number(p.injury.gamesLeft) - 1);
      if (p.injury.gamesLeft <= 0) p.injury = null;
    }
  }
  if (fx.agendaCost && t?.prep?.storyMgr) {
    consumeStoryBetaAgenda(fx.agendaCost, t.prep.storyMgr);
  }
  if (fx.unlockHotTarget && typeof ensureStoryBetaMarketTargets === "function") {
    ensureStoryBetaMarketTargets(sr, true);
    b._marketNotice = "🌟 Novo relatório prioritário chegou ao Mercado!";
  }
  b.activeDilemma = null;
  if (t?.prep?.storyMgr) {
    t.prep.storyMgr.lastResultMsg = `Decisão tomada: ${ch.label} (${ch.gain}).`;
  }
  if (typeof playSfx === "function") playSfx("prep_reward");
  if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
  renderTournamentScreen();
}

function buildStoryBetaPostMatchFinanceHTML(st) {
  if (typeof isStoryBetaMode !== "function" || !isStoryBetaMode() || !st?.finished || !st?.betaFinanceSummary) {
    return "";
  }
  const f = st.betaFinanceSummary;
  const fanSign = (Number(f.fanDelta) || 0) >= 0 ? "+" : "";
  const trustSign = (Number(f.trustDelta) || 0) >= 0 ? "+" : "";
  const fanCls = (Number(f.fanDelta) || 0) >= 0 ? "is-pos" : "is-neg";
  const trustCls = (Number(f.trustDelta) || 0) >= 0 ? "is-pos" : "is-neg";
  return `
    <div class="beta-postmatch-finance">
      <div class="beta-pmf-head">
        <span class="beta-pmf-title">💰 BALANÇO DA PARTIDA · ${escapeHtml(f.label || "Resultado")}</span>
        ${f.isDerby ? `<span class="beta-pmf-derby">🔥 CLÁSSICO +40% BILHETERIA</span>` : ""}
      </div>
      <div class="beta-pmf-grid">
        <div class="beta-pmf-chip" tabindex="0" data-tip="Premiação oficial pelo resultado da partida">
          <small>PRÊMIO</small>
          <strong class="is-pos">+${formatBetaYen(f.prize || 0)}</strong>
        </div>
        <div class="beta-pmf-chip" tabindex="0" data-tip="Renda de estádio calculada pela sua Torcida/Reputação e calor da rivalidade">
          <small>BILHETERIA</small>
          <strong class="is-pos">${(f.ticket || 0) > 0 ? `+${formatBetaYen(f.ticket)}` : "Amistoso"}</strong>
        </div>
        <div class="beta-pmf-chip" tabindex="0" data-tip="Variação de Torcida/Reputação após o apito final">
          <small>TORCIDA</small>
          <strong class="${fanCls}">${fanSign}${f.fanDelta || 0}</strong>
        </div>
        <div class="beta-pmf-chip" tabindex="0" data-tip="Variação da Confiança da Diretoria">
          <small>DIRETORIA</small>
          <strong class="${trustCls}">${trustSign}${f.trustDelta || 0}%</strong>
        </div>
      </div>
    </div>
  `;
}
