// ============================================================================
// ABA "JOGADORES" — GRADE DO ELENCO, PERFIL INDIVIDUAL & TÉCNICAS (ÍCONES)
// ============================================================================

function getPlayersUiState() {
  if (!state.playersUi || typeof state.playersUi !== "object") {
    state.playersUi = {
      selectedPlayerId: null,
      profileSubTab: "overview", // "overview" | "techniques"
      filter: "ALL",             // "ALL" | "XI" | "RES" | "GK" | "DF" | "MF" | "FW"
      sortBy: "pos",             // "pos" | "ovr" | "goals" | "rating"
      selectedEquipKey: null,    // `${cat}::${move}`
      selectedReserveKey: null,  // `${cat}::${move}`
      reserveCatFilter: "ALL",   // "ALL" | "SH" | "OF" | "DF" | "GK"
      swapFeedback: null         // { text, ts }
    };
  }
  return state.playersUi;
}

const PUI_ESC = (s) => (typeof escapeHtml === "function" ? escapeHtml(String(s ?? "")) : String(s ?? ""));
const PUI_ATTR = (s) => (typeof escapeHtmlAttr === "function" ? escapeHtmlAttr(String(s ?? "")) : String(s ?? "").replace(/"/g, "&quot;"));

// Biblioteca compacta de ícones SVG (uso preferencial de ícones, zero texto excessivo)
const PUI_SVG = {
  power: (cls = "pui-ico") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 17.5L3 6V3h3l11.5 11.5" fill="currentColor" fill-opacity="0.18"/><path d="M13 19l6-6"/><path d="M16 16l4 4"/><path d="M19 21l2-2"/></svg>`,
  bolt: (cls = "pui-ico") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M13.5 2L4.5 13h6l-1.5 9 10.5-12h-6l0-8z" fill="currentColor" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/></svg>`,
  block: (cls = "pui-ico") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.5L4.5 5.8v5.7c0 5 3.2 8.7 7.5 10 4.3-1.3 7.5-5 7.5-10V5.8L12 2.5z" fill="currentColor" fill-opacity="0.22"/><circle cx="12" cy="11.5" r="2.7" fill="currentColor"/></svg>`,
  counter: (cls = "pui-ico") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 14L4 9l5-5"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/></svg>`,
  chain: (cls = "pui-ico") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.1.1l2.8-2.8a5 5 0 0 0-7.1-7.1L11.2 4.8"/><path d="M14 11a5 5 0 0 0-7.1-.1L4.1 13.7a5 5 0 0 0 7.1 7.1l1.6-1.6"/></svg>`,
  longShot: (cls = "pui-ico") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.2" fill="currentColor" fill-opacity="0.28"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>`,
  coop2: (cls = "pui-ico") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8.5" cy="8.2" r="3" fill="currentColor" fill-opacity="0.22"/><path d="M3 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5"/><circle cx="16.5" cy="9.2" r="2.4" fill="currentColor" fill-opacity="0.16"/><path d="M14.5 14.5c2.6.2 4.5 2 4.5 4.5"/></svg>`,
  coop3: (cls = "pui-ico") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="7.5" r="2.8" fill="currentColor" fill-opacity="0.26"/><path d="M7.5 19c0-2.8 2-4.7 4.5-4.7s4.5 1.9 4.5 4.7"/><circle cx="5.2" cy="10" r="2.1"/><path d="M2 18.8c0-1.9 1.4-3.3 3.4-3.5"/><circle cx="18.8" cy="10" r="2.1"/><path d="M22 18.8c0-1.9-1.4-3.3-3.4-3.5"/></svg>`,
  swap: (cls = "pui-ico") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 3l4 4-4 4"/><path d="M20 7H4"/><path d="M8 21l-4-4 4-4"/><path d="M4 17h16"/></svg>`,
  games: (cls = "pui-ico") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2.5" fill="currentColor" fill-opacity="0.14"/><path d="M8 2v4M16 2v4M3 9.5h18"/></svg>`,
  goal: (cls = "pui-ico") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="currentColor" fill-opacity="0.12"/><polygon points="12,7 16,10 14.5,14.8 9.5,14.8 8,10" fill="currentColor" fill-opacity="0.72"/></svg>`,
  assist: (cls = "pui-ico") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 16c4-1 7-4 11-9"/><path d="M11 6h5v5"/><circle cx="5.5" cy="16.5" r="2" fill="currentColor"/></svg>`,
  star: (cls = "pui-ico") => `<svg class="${cls}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.4l2.85 5.77 6.37.93-4.61 4.49 1.09 6.34L12 16.93l-5.7 3 1.09-6.34-4.61-4.49 6.37-.93L12 2.4z"/></svg>`,
  glove: (cls = "pui-ico") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 11V6a1.5 1.5 0 0 1 3 0v4M10 10V4.5a1.5 1.5 0 0 1 3 0V10M13 10V5.5a1.5 1.5 0 0 1 3 0V11M16 11V8a1.5 1.5 0 0 1 3 0v6a6 6 0 0 1-6 6H11a6 6 0 0 1-6-6v-3a1.5 1.5 0 0 1 2-1.4" fill="currentColor" fill-opacity="0.16"/></svg>`,
  trophy: (cls = "pui-ico") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 4h10v5a5 5 0 0 1-10 0V4z" fill="currentColor" fill-opacity="0.2"/><path d="M7 6H4v1.5A3.5 3.5 0 0 0 7 11M17 6h3v1.5A3.5 3.5 0 0 1 17 11M12 14v4M8 20h8"/></svg>`,
  cardYellow: (cls = "pui-card-ico is-yellow") => `<span class="${cls}" title="Cartões Amarelos" aria-label="Cartão Amarelo"></span>`,
  cardRed: (cls = "pui-card-ico is-red") => `<span class="${cls}" title="Cartões Vermelhos" aria-label="Cartão Vermelho"></span>`,
  cleanSheet: (cls = "pui-ico") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.5L4.5 5.8v5.7c0 5 3.2 8.7 7.5 10 4.3-1.3 7.5-5 7.5-10V5.8L12 2.5z" fill="currentColor" fill-opacity="0.18"/><path d="M9 12.2l2.1 2.1 4.2-4.4"/></svg>`,
  heart: (cls = "pui-ico") => `<svg class="${cls}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 20.5s-7.5-4.7-9.5-9.2C1 8 3 4.5 6.8 4.5c2 0 3.6 1 5.2 2.9 1.6-1.9 3.2-2.9 5.2-2.9C21 4.5 23 8 21.5 11.3c-2 4.5-9.5 9.2-9.5 9.2z"/></svg>`
};

function getTechTierMeta(tier) {
  if (tier === "LOW") return { key: "LOW", label: "Leve", cls: "tier-low", bars: 1, color: "#4ade80" };
  if (tier === "HIGH") return { key: "HIGH", label: "Forte", cls: "tier-high", bars: 3, color: "#f59e0b" };
  return { key: "MID", label: "Média", cls: "tier-mid", bars: 2, color: "#38bdf8" };
}

function buildTechTierBarsHTML(tier) {
  const m = getTechTierMeta(tier);
  return `<span class="pui-tier-bars ${m.cls}" title="Faixa de Energia: ${m.label}" aria-label="${m.label}">
    <i class="${m.bars >= 1 ? "is-on" : ""}"></i>
    <i class="${m.bars >= 2 ? "is-on" : ""}"></i>
    <i class="${m.bars >= 3 ? "is-on" : ""}"></i>
  </span>`;
}

function buildTechPropIconsHTML(spec) {
  if (!spec) return "";
  const badges = [];
  if (spec.canBlock) {
    badges.push(`<span class="pui-prop-badge is-block" title="Bloqueia Chute">${PUI_SVG.block("pui-prop-svg")}</span>`);
  }
  if (spec.canCounter) {
    badges.push(`<span class="pui-prop-badge is-counter" title="Contra-Chute (Rebate Chutes)">${PUI_SVG.counter("pui-prop-svg")}</span>`);
  }
  if (spec.canChain) {
    badges.push(`<span class="pui-prop-badge is-chain" title="Chute em Cadeia (Chain Shot)">${PUI_SVG.chain("pui-prop-svg")}</span>`);
  }
  if (spec.isLongShot) {
    badges.push(`<span class="pui-prop-badge is-long" title="Chute Longo (Fora da Área)">${PUI_SVG.longShot("pui-prop-svg")}</span>`);
  }
  if (spec.coop === 2) {
    const pTxt = Array.isArray(spec.coopPartners) && spec.coopPartners.length > 0 ? ` — ${spec.coopPartners.join(", ")}` : "";
    badges.push(`<span class="pui-prop-badge is-coop" title="${PUI_ATTR(`Técnica em Dupla${pTxt}`)}">${PUI_SVG.coop2("pui-prop-svg")}<b>2×</b></span>`);
  } else if (spec.coop >= 3) {
    const pTxt = Array.isArray(spec.coopPartners) && spec.coopPartners.length > 0 ? ` — ${spec.coopPartners.join(", ")}` : "";
    badges.push(`<span class="pui-prop-badge is-coop is-trio" title="${PUI_ATTR(`Técnica em Trio${pTxt}`)}">${PUI_SVG.coop3("pui-prop-svg")}<b>3×</b></span>`);
  }
  return badges.join("");
}

function getManagedSquadEntries() {
  const entries = [];
  const slots = typeof getSlots === "function" ? getSlots() : [];
  const tac = typeof getTactics === "function" ? getTactics() : {};
  slots.forEach((slot) => {
    const p = state.squad?.[slot.id];
    if (!p) return;
    if (typeof ensurePlayerMoveLoadout === "function") ensurePlayerMoveLoadout(p, slot.role);
    if (typeof hydrateLegacyPlayerCareerStats === "function") hydrateLegacyPlayerCareerStats(p);
    const effOvr = typeof getEffectiveOvr === "function" ? getEffectiveOvr(p, slot.role) : (Number(p.ovr) || 75);
    const attrs = typeof calcPlayerAttributes === "function" ? calcPlayerAttributes(p, slot.role) : null;
    entries.push({
      id: String(p.id),
      player: p,
      isStarter: true,
      slotId: slot.id,
      slotLabel: slot.label || slot.role,
      role: slot.role,
      effOvr,
      attrs,
      isCaptain: tac?.captainId && String(tac.captainId) === String(p.id),
      isPlaymaker: tac?.playmakerId && String(tac.playmakerId) === String(p.id),
      career: p.careerStats || { matches: 0, goals: 0, assists: 0, avgRating: 0, saves: 0, steals: 0, blocks: 0, yellowCards: 0, redCards: 0, seasons: [] }
    });
  });

  const bench = Array.isArray(state.storyRun?.bench) ? state.storyRun.bench : [];
  bench.forEach((p, idx) => {
    if (!p) return;
    const role = p.pos || "MF";
    if (typeof ensurePlayerMoveLoadout === "function") ensurePlayerMoveLoadout(p, role);
    if (typeof hydrateLegacyPlayerCareerStats === "function") hydrateLegacyPlayerCareerStats(p);
    const effOvr = typeof getEffectiveOvr === "function" ? getEffectiveOvr(p, role) : (Number(p.ovr) || 75);
    const attrs = typeof calcPlayerAttributes === "function" ? calcPlayerAttributes(p, role) : null;
    entries.push({
      id: String(p.id),
      player: p,
      isStarter: false,
      slotId: null,
      slotLabel: `BAN ${idx + 1}`,
      role,
      effOvr,
      attrs,
      isCaptain: tac?.captainId && String(tac.captainId) === String(p.id),
      isPlaymaker: tac?.playmakerId && String(tac.playmakerId) === String(p.id),
      career: p.careerStats || { matches: 0, goals: 0, assists: 0, avgRating: 0, saves: 0, steals: 0, blocks: 0, yellowCards: 0, redCards: 0, seasons: [] }
    });
  });

  return entries;
}

function sortAndFilterPlayerEntries(entries, ui) {
  const posRank = { GK: 0, DF: 1, MF: 2, FW: 3 };
  let list = entries.filter((e) => {
    if (ui.filter === "XI") return e.isStarter;
    if (ui.filter === "RES") return !e.isStarter;
    if (["GK", "DF", "MF", "FW"].includes(ui.filter)) return e.role === ui.filter || e.player.pos === ui.filter;
    return true;
  });

  list = list.slice().sort((a, b) => {
    if (ui.sortBy === "ovr") return (b.effOvr - a.effOvr) || ((posRank[a.role] ?? 9) - (posRank[b.role] ?? 9));
    if (ui.sortBy === "goals") return ((b.career.goals || 0) - (a.career.goals || 0)) || (b.effOvr - a.effOvr);
    if (ui.sortBy === "rating") return ((b.career.avgRating || 0) - (a.career.avgRating || 0)) || (b.effOvr - a.effOvr);
    // default "pos"
    if (a.isStarter !== b.isStarter) return a.isStarter ? -1 : 1;
    return ((posRank[a.role] ?? 9) - (posRank[b.role] ?? 9)) || (b.effOvr - a.effOvr);
  });
  return list;
}

function getOvrTierClass(ovr) {
  if (ovr >= 100) return "ovr-t100";
  if (ovr >= 90) return "ovr-t90";
  if (ovr >= 80) return "ovr-t80";
  if (ovr >= 70) return "ovr-t70";
  if (ovr >= 60) return "ovr-t60";
  return "ovr-t50";
}

function getConditionColor(cond) {
  const c = Math.max(0, Math.min(100, Number(cond ?? 100)));
  if (c >= 70) return "#4ade80";
  if (c >= 40) return "#facc15";
  return "#f87171";
}

function buildPlayersGridHTML(allEntries, ui) {
  const filtered = sortAndFilterPlayerEntries(allEntries, ui);
  const hasBench = allEntries.some((e) => !e.isStarter);
  const maxEq = typeof MAX_EQUIPPED_TECHNIQUES === "number" ? MAX_EQUIPPED_TECHNIQUES : 6;

  const filterBtns = [
    { k: "ALL", lbl: `Todos (${allEntries.length})` },
    ...(hasBench ? [{ k: "XI", lbl: "XI" }, { k: "RES", lbl: "RES" }] : []),
    { k: "GK", lbl: posIconHTML("GK", true) },
    { k: "DF", lbl: posIconHTML("DF", true) },
    { k: "MF", lbl: posIconHTML("MF", true) },
    { k: "FW", lbl: posIconHTML("FW", true) }
  ];

  const cardsHTML = filtered.map((e) => {
    const p = e.player;
    const cs = e.career;
    const sprite = typeof getPlayerFormSprite === "function" ? getPlayerFormSprite(p, e.role) : (p.sprite || p.spriteUrl || "");
    const cond = typeof p.condition === "number" ? Math.max(0, Math.min(100, Math.round(p.condition))) : 100;
    const condCol = getConditionColor(cond);
    const eqList = typeof getPlayerEquippedMovesFlat === "function" ? getPlayerEquippedMovesFlat(p, e.role) : [];
    const cov = typeof getPlayerEnergyCoverage === "function" ? getPlayerEnergyCoverage(p, e.role) : { hasLow: false, hasMid: false, hasHigh: false, totalEquipped: eqList.length };
    const missingAnyTier = !(cov.hasLow && cov.hasMid && cov.hasHigh);
    const reserveCount = typeof getPlayerReserveMovesFlat === "function" ? getPlayerReserveMovesFlat(p).length : 0;
    const injured = p.injury && Number(p.injury.gamesLeft) > 0;

    const pipsHTML = Array.from({ length: maxEq }, (_, idx) => {
      const slot = eqList[idx];
      if (!slot) return `<span class="pui-pip is-empty"></span>`;
      const tierCls = slot.spec?.tier === "LOW" ? "t-low" : slot.spec?.tier === "HIGH" ? "t-high" : "t-mid";
      return `<span class="pui-pip is-cat-${slot.cat} ${tierCls}" title="${PUI_ATTR(`${slot.cat}: ${slot.move}`)}"></span>`;
    }).join("");

    const statChip1 = e.role === "GK"
      ? `<span class="pui-mini-stat" title="Defesas">${PUI_SVG.glove("pui-ms-ico")}${cs.saves || 0}</span>`
      : `<span class="pui-mini-stat is-goal" title="Gols">${PUI_SVG.goal("pui-ms-ico")}${cs.goals || 0}</span>`;
    const statChip2 = `<span class="pui-mini-stat is-ast" title="Assistências">${PUI_SVG.assist("pui-ms-ico")}${cs.assists || 0}</span>`;
    const ratingTxt = cs.matches > 0 ? Number(cs.avgRating || 0).toFixed(1) : "—";
    const statChip3 = `<span class="pui-mini-stat is-rate ${cs.matches > 0 && typeof getRatingBadgeClass === "function" ? getRatingBadgeClass(cs.avgRating) : ""}" title="Nota Média">${PUI_SVG.star("pui-ms-ico")}${ratingTxt}</span>`;

    const cardsBadge = `${(cs.yellowCards || 0) > 0 ? `<span class="pui-mini-card" title="Amarelos">${PUI_SVG.cardYellow()}${cs.yellowCards}</span>` : ""}${(cs.redCards || 0) > 0 ? `<span class="pui-mini-card" title="Vermelhos">${PUI_SVG.cardRed()}${cs.redCards}</span>` : ""}`;

    return `
      <button type="button" class="player-roster-card ${e.isStarter ? "is-starter" : "is-bench"} ${injured ? "is-injured" : ""}" data-pui-open="${PUI_ATTR(e.id)}">
        <div class="prc-top">
          <div class="prc-avatar-box">
            ${sprite ? `<img class="prc-avatar" src="${PUI_ATTR(sprite)}" alt="${PUI_ATTR(p.name)}" />` : ""}
            ${elemIconHTML(p.element, "prc-elem-ico")}
          </div>
          <div class="prc-badges">
            <span class="prc-ovr ${getOvrTierClass(e.effOvr)}">${e.effOvr}</span>
            <span class="prc-status-tag ${e.isStarter ? "is-xi" : "is-res"}">${e.isStarter ? PUI_ESC(e.slotLabel) : "RES"}</span>
            <div class="prc-flags">
              ${e.isCaptain ? `<span class="prc-flag is-cap" title="Capitão">C</span>` : ""}
              ${e.isPlaymaker ? `<span class="prc-flag is-10" title="Camisa 10">10</span>` : ""}
              ${injured ? `<span class="prc-flag is-inj" title="Lesionado (${p.injury.gamesLeft}J)">+</span>` : ""}
            </div>
          </div>
        </div>

        <div class="prc-name-row">
          ${posIconHTML(e.role, true)}
          <span class="prc-name">${PUI_ESC(p.name)}</span>
        </div>

        <div class="prc-cond-bar" title="Condição física: ${cond}%">
          <span class="prc-cond-fill" style="width:${cond}%; background:${condCol};"></span>
        </div>

        <div class="prc-stats-row">
          ${statChip1}
          ${statChip2}
          ${statChip3}
          ${cardsBadge}
        </div>

        <div class="prc-tech-row" title="${eqList.length}/${maxEq} técnicas equipadas${reserveCount > 0 ? ` • ${reserveCount} na reserva` : ""}">
          <div class="player-tech-dots">${pipsHTML}</div>
          <span class="prc-tech-cnt">${eqList.length}/${maxEq}${reserveCount > 0 ? `<em class="prc-res-dot">+${reserveCount}</em>` : ""}${missingAnyTier ? `<i class="prc-warn-dot" title="Falta alguma faixa de energia (Leve/Média/Forte)"></i>` : ""}</span>
        </div>
      </button>
    `;
  }).join("");

  return `
    <div class="players-toolbar">
      <div class="players-filter-group">
        ${filterBtns.map((b) => `<button type="button" class="pui-filter-btn ${ui.filter === b.k ? "is-active" : ""}" data-pui-filter="${b.k}">${b.lbl}</button>`).join("")}
      </div>
      <div class="players-sort-group">
        <label class="pui-sort-wrap" aria-label="Ordenar jogadores">
          <select id="pui-sort-select" class="pui-sort-select">
            <option value="pos" ${ui.sortBy === "pos" ? "selected" : ""}>Posição</option>
            <option value="ovr" ${ui.sortBy === "ovr" ? "selected" : ""}>OVR</option>
            <option value="goals" ${ui.sortBy === "goals" ? "selected" : ""}>Gols</option>
            <option value="rating" ${ui.sortBy === "rating" ? "selected" : ""}>Nota</option>
          </select>
        </label>
      </div>
    </div>
    ${filtered.length > 0
      ? `<div class="players-roster-grid">${cardsHTML}</div>`
      : `<div class="pui-empty-box">Nenhum jogador neste filtro.</div>`
    }
  `;
}

function buildTechCardHTML(item, opts = {}) {
  const {
    slotIdx = null,
    isEquipped = true,
    isSelected = false,
    isSwapTarget = false,
    canUnequip = false,
    isStory = true,
    dataAttr = ""
  } = opts;
  const spec = item.spec;
  const tierMeta = getTechTierMeta(spec.tier);
  const displayCost = typeof getEffectiveTechMatchCost === "function"
    ? getEffectiveTechMatchCost(spec, isStory)
    : spec.cost;
  const tipParts = [
    spec.name,
    `Cat: ${spec.cat}`,
    `Elem: ${spec.element}`,
    `Faixa: ${tierMeta.label}`,
    `Poder: ${spec.power}`,
    `Energia: ${displayCost}`
  ];
  if (spec.canBlock) tipParts.push("Bloqueia Chute");
  if (spec.canCounter) tipParts.push("Contra-Chute");
  if (spec.canChain) tipParts.push("Chute em Cadeia");
  if (spec.isLongShot) tipParts.push("Chute Longo");
  if (spec.coop >= 2) {
    tipParts.push(spec.coop === 3 ? "Trio" : "Dupla");
    if (Array.isArray(spec.coopPartners) && spec.coopPartners.length) {
      tipParts.push(`Parceiros: ${spec.coopPartners.join(", ")}`);
    }
  }
  const fullTip = tipParts.join(" • ");

  return `
    <div class="tech-slot-card ${tierMeta.cls} is-cat-${item.cat} ${isSelected ? "is-swap-selected" : ""} ${isSwapTarget ? "is-swap-target" : ""} ${isEquipped ? "is-equipped" : "is-reserve"}" ${dataAttr} role="button" tabindex="0" title="${PUI_ATTR(fullTip)}">
      ${slotIdx != null ? `<span class="tsc-idx">${slotIdx + 1}</span>` : ""}
      <div class="tsc-icons-left">
        ${moveIconHTML(item.cat, "tsc-cat-ico")}
        ${elemIconHTML(spec.element, "tsc-elem-ico")}
      </div>
      <div class="tsc-main">
        <div class="tsc-name">${PUI_ESC(spec.name)}</div>
        <div class="tech-prop-icons">
          ${buildTechTierBarsHTML(spec.tier)}
          ${buildTechPropIconsHTML(spec)}
        </div>
      </div>
      <div class="tsc-metrics">
        <span class="tech-metric-pill is-pwr" title="Poder: ${spec.power}">${PUI_SVG.power("tsc-m-ico")}<strong>${spec.power}</strong></span>
        <span class="tech-metric-pill is-cost ${tierMeta.cls}" title="Energia: ${displayCost} (${tierMeta.label})">${PUI_SVG.bolt("tsc-m-ico")}<strong>${displayCost}</strong></span>
      </div>
      ${isEquipped && canUnequip
        ? `<button type="button" class="tsc-unequip-btn" data-pui-unequip-cat="${PUI_ATTR(item.cat)}" data-pui-unequip-move="${PUI_ATTR(item.move)}" title="Mover para reserva" aria-label="Mover para reserva">×</button>`
        : `<span class="tsc-action-glyph" aria-hidden="true">${isSwapTarget ? PUI_SVG.swap("tsc-act-ico") : isEquipped ? PUI_SVG.swap("tsc-act-ico") : "+"}</span>`
      }
    </div>
  `;
}

function buildPlayerOverviewSubTabHTML(entry) {
  const p = entry.player;
  const cs = entry.career;
  const role = entry.role;
  const attrs = entry.attrs || (typeof calcPlayerAttributes === "function" ? calcPlayerAttributes(p, role) : { for: 75, tec: 75, def: 75, vel: 75, fis: 75, primaryKey: "tec" });
  const attrDefs = [
    { k: "for", lbl: "FOR", full: "Força / Chute", col: "#f97316" },
    { k: "tec", lbl: "TEC", full: "Técnica / Drible", col: "#38bdf8" },
    { k: "def", lbl: "DEF", full: "Defesa / Guarda", col: "#4ade80" },
    { k: "vel", lbl: "VEL", full: "Velocidade", col: "#facc15" },
    { k: "fis", lbl: "FIS", full: "Físico / Vigor", col: "#c084fc" }
  ];

  const attrsHTML = attrDefs.map((d) => {
    const val = Math.max(0, Math.min(99, Math.round(Number(attrs[d.k]) || 70)));
    const pct = Math.max(12, Math.min(100, Math.round(((val - 35) / 64) * 100)));
    const bonus = Math.round(Number(p.bonusStats?.[d.k]) || 0);
    const progXp = val >= 99 ? 0 : Math.max(0, Math.min(99, Math.round(Number(p.statProg?.[d.k]) || 0)));
    const isPrim = attrs.primaryKey === d.k;
    return `
      <div class="pui-attr-row ${isPrim ? "is-primary" : ""}" title="${d.full}: ${val}${bonus > 0 ? ` (+${bonus} treino)` : ""}${val < 99 ? ` · XP: ${progXp}/100` : " · MÁX"}">
        <span class="pui-attr-lbl">${d.lbl}</span>
        <div class="pui-attr-track-wrap">
          <div class="pui-attr-track"><span class="pui-attr-fill" style="width:${pct}%; background:${d.col};"></span></div>
          ${val < 99 ? `<div class="pui-attr-xp-track"><span class="pui-attr-xp-fill" style="width:${progXp}%;"></span></div>` : ""}
        </div>
        <span class="pui-attr-val">${val}${bonus > 0 ? `<em>+${bonus}</em>` : ""}${val < 99 && progXp > 0 ? `<small class="pui-attr-xp-lbl">${progXp}%</small>` : ""}</span>
      </div>
    `;
  }).join("");

  const isGk = role === "GK" || p.pos === "GK";
  const rateCls = cs.matches > 0 && typeof getRatingBadgeClass === "function" ? getRatingBadgeClass(cs.avgRating) : "";
  const kpis = [
    { ico: PUI_SVG.games("pui-kpi-ico"), val: cs.matches || 0, lbl: "Jogos", cls: "" },
    { ico: PUI_SVG.goal("pui-kpi-ico"), val: cs.goals || 0, lbl: "Gols", cls: "is-goal" },
    { ico: PUI_SVG.assist("pui-kpi-ico"), val: cs.assists || 0, lbl: "Assist.", cls: "is-ast" },
    { ico: PUI_SVG.star("pui-kpi-ico"), val: cs.matches > 0 ? Number(cs.avgRating || 0).toFixed(1) : "—", lbl: "Média", cls: `is-rate ${rateCls}` },
    { ico: PUI_SVG.trophy("pui-kpi-ico"), val: cs.bestRating > 0 ? Number(cs.bestRating).toFixed(1) : "—", lbl: "Melhor", cls: "is-gold" },
    { ico: PUI_SVG.star("pui-kpi-ico"), val: cs.mvps || 0, lbl: "MVP", cls: "is-gold" },
    isGk
      ? { ico: PUI_SVG.glove("pui-kpi-ico"), val: cs.saves || 0, lbl: "Defesas", cls: "is-def" }
      : { ico: PUI_SVG.block("pui-kpi-ico"), val: (cs.steals || 0) + (cs.blocks || 0), lbl: "Des/Blq", cls: "is-def" },
    ...(isGk ? [{ ico: PUI_SVG.cleanSheet("pui-kpi-ico"), val: cs.cleanSheets || 0, lbl: "S/ Gol", cls: "is-def" }] : []),
    { ico: PUI_SVG.cardYellow("pui-card-ico is-yellow is-lg"), val: cs.yellowCards || 0, lbl: "Amarelos", cls: "is-yel" },
    { ico: PUI_SVG.cardRed("pui-card-ico is-red is-lg"), val: cs.redCards || 0, lbl: "Vermelhos", cls: "is-red" }
  ];

  const seasons = Array.isArray(cs.seasons) ? cs.seasons.slice().sort((a, b) => (b.year - a.year)) : [];
  const seasonsTableHTML = seasons.length > 0
    ? `
      <div class="pui-seasons-wrap">
        <table class="player-seasons-table">
          <thead>
            <tr>
              <th>Temp.</th>
              <th title="Jogos">${PUI_SVG.games("pui-th-ico")}</th>
              <th title="Gols">${PUI_SVG.goal("pui-th-ico")}</th>
              <th title="Assistências">${PUI_SVG.assist("pui-th-ico")}</th>
              <th title="Nota Média">${PUI_SVG.star("pui-th-ico")}</th>
              <th title="${isGk ? "Defesas / S/ Gol" : "Desarmes e Bloqueios"}">${isGk ? PUI_SVG.glove("pui-th-ico") : PUI_SVG.block("pui-th-ico")}</th>
              <th title="Cartões Amarelos">${PUI_SVG.cardYellow()}</th>
              <th title="Cartões Vermelhos">${PUI_SVG.cardRed()}</th>
            </tr>
          </thead>
          <tbody>
            ${seasons.map((s) => `
              <tr>
                <td class="pst-label">${PUI_ESC(s.label || `Ano ${s.year}`)}</td>
                <td>${s.matches || 0}</td>
                <td class="pst-g">${s.goals || 0}</td>
                <td class="pst-a">${s.assists || 0}</td>
                <td><span class="recap-rating-chip ${typeof getRatingBadgeClass === "function" ? getRatingBadgeClass(s.avgRating || 6) : ""}">${(s.matches || 0) > 0 ? Number(s.avgRating || 0).toFixed(1) : "—"}</span></td>
                <td>${isGk ? `${s.saves || 0}/${s.cleanSheets || 0}` : `${(s.steals || 0) + (s.blocks || 0)}`}</td>
                <td class="${(s.yellowCards || 0) > 0 ? "pst-yel" : ""}">${s.yellowCards || 0}</td>
                <td class="${(s.redCards || 0) > 0 ? "pst-red" : ""}">${s.redCards || 0}</td>
              </tr>
            `).join("")}
            ${seasons.length >= 2 ? `
              <tr class="pst-total-row">
                <td class="pst-label">Total</td>
                <td>${cs.matches || 0}</td>
                <td class="pst-g">${cs.goals || 0}</td>
                <td class="pst-a">${cs.assists || 0}</td>
                <td><span class="recap-rating-chip ${rateCls}">${cs.matches > 0 ? Number(cs.avgRating || 0).toFixed(1) : "—"}</span></td>
                <td>${isGk ? `${cs.saves || 0}/${cs.cleanSheets || 0}` : `${(cs.steals || 0) + (cs.blocks || 0)}`}</td>
                <td class="${(cs.yellowCards || 0) > 0 ? "pst-yel" : ""}">${cs.yellowCards || 0}</td>
                <td class="${(cs.redCards || 0) > 0 ? "pst-red" : ""}">${cs.redCards || 0}</td>
              </tr>
            ` : ""}
          </tbody>
        </table>
      </div>
    `
    : `<div class="pui-empty-box is-sm">Sem partidas oficiais registradas ainda.</div>`;

  return `
    <div class="pui-overview-grid">
      <div class="pui-section-card">
        <div class="pui-sec-head"><span>Atributos</span><small>${PUI_ESC(role)} · OVR ${entry.effOvr}</small></div>
        <div class="player-attrs-grid">${attrsHTML}</div>
      </div>

      <div class="pui-section-card">
        <div class="pui-sec-head"><span>Carreira</span><small>${seasons.length || 0} temp.</small></div>
        <div class="player-career-kpis">
          ${kpis.map((k) => `
            <div class="pui-kpi-tile ${k.cls}" title="${PUI_ATTR(k.lbl)}">
              <div class="pui-kpi-top">${k.ico}<strong>${k.val}</strong></div>
              <small>${k.lbl}</small>
            </div>
          `).join("")}
        </div>
      </div>
    </div>

    <div class="pui-section-card pui-seasons-card">
      <div class="pui-sec-head"><span>Por Temporada</span></div>
      ${seasonsTableHTML}
    </div>
  `;
}

function buildPlayerTechniquesSubTabHTML(entry, ui) {
  const p = entry.player;
  const role = entry.role;
  const maxEq = typeof MAX_EQUIPPED_TECHNIQUES === "number" ? MAX_EQUIPPED_TECHNIQUES : 6;
  const isStory = typeof isStoryBrasfootEnergyActive === "function" ? isStoryBrasfootEnergyActive() : true;
  const eqList = typeof getPlayerEquippedMovesFlat === "function" ? getPlayerEquippedMovesFlat(p, role) : [];
  const allReserve = typeof getPlayerReserveMovesFlat === "function" ? getPlayerReserveMovesFlat(p) : [];
  const cov = typeof getPlayerEnergyCoverage === "function"
    ? getPlayerEnergyCoverage(p, role)
    : { hasLow: false, hasMid: false, hasHigh: false, countsByCat: { SH: 0, OF: 0, DF: 0, GK: 0 }, totalEquipped: eqList.length };

  const resList = ui.reserveCatFilter === "ALL"
    ? allReserve
    : allReserve.filter((r) => r.cat === ui.reserveCatFilter);

  const hasSelEq = Boolean(ui.selectedEquipKey);
  const hasSelRes = Boolean(ui.selectedReserveKey);
  const selEqName = hasSelEq ? ui.selectedEquipKey.split("::").slice(1).join("::") : "";
  const selResName = hasSelRes ? ui.selectedReserveKey.split("::").slice(1).join("::") : "";

  const slotCards = Array.from({ length: maxEq }, (_, idx) => {
    const item = eqList[idx];
    if (!item) {
      return `
        <button type="button" class="tech-slot-card is-empty" data-pui-empty-slot="1" title="Espaço livre — clique em uma técnica da reserva para equipar">
          <span class="tsc-idx">${idx + 1}</span>
          <span class="tsc-empty-plus">+</span>
        </button>
      `;
    }
    const key = `${item.cat}::${item.move}`;
    const isSel = ui.selectedEquipKey === key;
    const isTarget = hasSelRes && !isSel;
    return buildTechCardHTML(item, {
      slotIdx: idx,
      isEquipped: true,
      isSelected: isSel,
      isSwapTarget: isTarget,
      canUnequip: eqList.length > 1,
      isStory,
      dataAttr: `data-pui-eq-cat="${PUI_ATTR(item.cat)}" data-pui-eq-move="${PUI_ATTR(item.move)}"`
    });
  }).join("");

  const reserveCards = resList.map((item) => {
    const key = `${item.cat}::${item.move}`;
    const isSel = ui.selectedReserveKey === key;
    const isTarget = hasSelEq && !isSel;
    return buildTechCardHTML(item, {
      isEquipped: false,
      isSelected: isSel,
      isSwapTarget: isTarget,
      isStory,
      dataAttr: `data-pui-res-cat="${PUI_ATTR(item.cat)}" data-pui-res-move="${PUI_ATTR(item.move)}"`
    });
  }).join("");

  const freshFeedback = ui.swapFeedback && (Date.now() - ui.swapFeedback.ts < 4500)
    ? `<div class="pui-swap-toast">${PUI_SVG.swap("pui-ms-ico")} <span>${PUI_ESC(ui.swapFeedback.text)}</span></div>`
    : "";

  const activeSwapBanner = (hasSelEq || hasSelRes)
    ? `
      <div class="pui-swap-banner">
        ${PUI_SVG.swap("pui-ms-ico")}
        <span>${hasSelEq ? `Trocar <strong>${PUI_ESC(selEqName)}</strong> ⇄ clique abaixo` : `Equipar <strong>${PUI_ESC(selResName)}</strong> ⇄ clique em um slot`}</span>
        <button type="button" class="pui-swap-cancel" data-pui-cancel-swap="1">✕</button>
      </div>
    `
    : "";

  const catFilters = [
    { k: "ALL", lbl: `${allReserve.length}` },
    ...["SH", "OF", "DF", "GK"].map((c) => ({ k: c, lbl: moveIconHTML(c, "pui-rf-ico") }))
  ];

  return `
    <div class="tech-coverage-bar">
      <div class="tcb-tiers">
        <span class="tcb-tier-pill tier-low ${cov.hasLow ? "is-ok" : "is-miss"}" title="Técnica de baixo gasto (essencial para fim de jogo)">${buildTechTierBarsHTML("LOW")}<span>Leve</span><b>${cov.hasLow ? "✓" : "!"}</b></span>
        <span class="tcb-tier-pill tier-mid ${cov.hasMid ? "is-ok" : "is-miss"}" title="Técnica de gasto médio">${buildTechTierBarsHTML("MID")}<span>Média</span><b>${cov.hasMid ? "✓" : "!"}</b></span>
        <span class="tcb-tier-pill tier-high ${cov.hasHigh ? "is-ok" : "is-miss"}" title="Técnica de alto gasto / poder">${buildTechTierBarsHTML("HIGH")}<span>Forte</span><b>${cov.hasHigh ? "✓" : "!"}</b></span>
      </div>
      <div class="tcb-cats">
        ${["SH", "OF", "DF", "GK"].map((c) => `<span class="tcb-cat-cnt ${cov.countsByCat[c] > 0 ? "is-on" : ""}" title="${c}">${moveIconHTML(c, "pui-rf-ico")}<b>${cov.countsByCat[c] || 0}</b></span>`).join("")}
        <span class="tcb-total">${eqList.length}/${maxEq}</span>
      </div>
    </div>

    ${freshFeedback}
    ${activeSwapBanner}

    <div class="players-tech-slots-grid">
      ${slotCards}
    </div>

    <div class="players-tech-reserve">
      <div class="ptr-head">
        <span>Reserva <b>(${allReserve.length})</b></span>
        <div class="ptr-cat-filters">
          ${catFilters.map((f) => `<button type="button" class="ptr-cf-btn ${ui.reserveCatFilter === f.k ? "is-active" : ""}" data-pui-res-filter="${f.k}" title="${f.k === "ALL" ? "Todas" : f.k}">${f.k === "ALL" ? `Todas (${f.lbl})` : f.lbl}</button>`).join("")}
        </div>
      </div>
      ${resList.length > 0
        ? `<div class="players-tech-reserve-grid">${reserveCards}</div>`
        : `<div class="pui-empty-box is-sm">${allReserve.length > 0 ? "Nenhuma nesta categoria." : "Nenhuma técnica na reserva ainda."}</div>`
      }
    </div>

    <div class="tech-legend-bar" aria-label="Legenda dos ícones">
      <span>${PUI_SVG.power("pui-leg-ico")}Poder</span>
      <span>${PUI_SVG.bolt("pui-leg-ico")}Energia</span>
      <span>${PUI_SVG.block("pui-leg-ico is-block")}Bloqueio</span>
      <span>${PUI_SVG.counter("pui-leg-ico is-counter")}Contra</span>
      <span>${PUI_SVG.chain("pui-leg-ico is-chain")}Chain</span>
      <span>${PUI_SVG.longShot("pui-leg-ico is-long")}Longo</span>
      <span>${PUI_SVG.coop2("pui-leg-ico is-coop")}2×/3×</span>
    </div>
  `;
}

function buildPlayerProfileHTML(entry, allEntries, ui) {
  const p = entry.player;
  const role = entry.role;
  const sprite = typeof getPlayerFormSprite === "function" ? getPlayerFormSprite(p, role) : (p.sprite || p.spriteUrl || "");
  const ordered = sortAndFilterPlayerEntries(allEntries, ui);
  const navPool = ordered.some((x) => x.id === entry.id) ? ordered : allEntries;
  const curIdx = navPool.findIndex((x) => x.id === entry.id);
  const prevEntry = curIdx > 0 ? navPool[curIdx - 1] : navPool[navPool.length - 1];
  const nextEntry = curIdx >= 0 && curIdx < navPool.length - 1 ? navPool[curIdx + 1] : navPool[0];
  const cond = typeof p.condition === "number" ? Math.max(0, Math.min(100, Math.round(p.condition))) : 100;
  const condCol = getConditionColor(cond);
  const eqCount = typeof getPlayerEquippedMovesFlat === "function" ? getPlayerEquippedMovesFlat(p, role).length : 0;
  const maxEq = typeof MAX_EQUIPPED_TECHNIQUES === "number" ? MAX_EQUIPPED_TECHNIQUES : 6;
  const isStoryOvr = typeof isStoryStatOvrMode === "function" && isStoryStatOvrMode();
  const devPct = isStoryOvr && typeof getStoryPlayerDevProgressPct === "function"
    ? Math.max(0, Math.min(100, Math.round(getStoryPlayerDevProgressPct(p, role))))
    : (typeof getPlayerLevel === "function" && typeof getXpForNextLevel === "function"
      ? Math.max(0, Math.min(100, Math.round(((Number(p.xp) || 0) / Math.max(1, getXpForNextLevel(getPlayerLevel(p)))) * 100)))
      : 0);
  const lvlTxt = isStoryOvr ? `EVOL ${devPct}%` : `Nv. ${typeof getPlayerLevel === "function" ? getPlayerLevel(p) : 1}`;
  const altPos = (Array.isArray(p.altPositions) ? p.altPositions : []).filter((x) => x && x !== p.pos && ["GK", "DF", "MF", "FW"].includes(x));
  const items = Array.isArray(p.equippedItems) ? p.equippedItems : [];
  const injured = p.injury && Number(p.injury.gamesLeft) > 0;

  return `
    <div class="player-profile-shell">
      <div class="pui-prof-nav">
        <button type="button" class="pui-nav-btn is-back" data-pui-back="1">← Jogadores</button>
        <div class="pui-nav-pager">
          <button type="button" class="pui-nav-btn is-step" data-pui-open="${PUI_ATTR(prevEntry?.id || "")}" title="Anterior">‹</button>
          <span class="pui-nav-pos">${curIdx + 1}/${navPool.length}</span>
          <button type="button" class="pui-nav-btn is-step" data-pui-open="${PUI_ATTR(nextEntry?.id || "")}" title="Próximo">›</button>
        </div>
      </div>

      <div class="player-profile-hero">
        <div class="pph-avatar-wrap">
          ${sprite ? `<img class="pph-avatar" src="${PUI_ATTR(sprite)}" alt="${PUI_ATTR(p.name)}" />` : ""}
          ${elemIconHTML(p.element, "pph-elem-ico")}
        </div>
        <div class="pph-identity">
          <div class="pph-name-line">
            <h3>${PUI_ESC(p.name)}</h3>
            ${entry.isCaptain ? `<span class="prc-flag is-cap" title="Capitão">C</span>` : ""}
            ${entry.isPlaymaker ? `<span class="prc-flag is-10" title="Camisa 10">10</span>` : ""}
            ${injured ? `<span class="pph-inj-tag" title="Lesionado">DM ${p.injury.gamesLeft}J</span>` : ""}
          </div>
          <div class="pph-meta-line">
            ${p.teamEmblem ? `<img class="pph-club-ico" src="${PUI_ATTR(p.teamEmblem)}" alt="" />` : ""}
            <span class="pph-pos-badges">${posIconHTML(role, true)}${altPos.map((ap) => posIconHTML(ap, true)).join("")}</span>
            <span class="prc-status-tag ${entry.isStarter ? "is-xi" : "is-res"}">${entry.isStarter ? PUI_ESC(entry.slotLabel) : "RESERVA"}</span>
            ${p.keshin?.name ? `<span class="pph-keshin-tag" title="${PUI_ATTR(`Incorporação: ${p.keshin.name}`)}">⚡ ${PUI_ESC(p.keshin.name)}</span>` : ""}
          </div>
          <div class="pph-bars-row">
            <div class="pph-bar-item" title="Condição física: ${cond}%">
              ${PUI_SVG.heart("pph-bar-ico")}
              <div class="pph-bar-track"><span style="width:${cond}%; background:${condCol};"></span></div>
              <b>${cond}%</b>
            </div>
            <div class="pph-bar-item" title="${lvlTxt}">
              <span class="pph-lvl-lbl">${lvlTxt}</span>
              <div class="pph-bar-track is-xp"><span style="width:${devPct}%;"></span></div>
            </div>
          </div>
        </div>
        <div class="pph-right">
          <div class="pph-ovr-badge ${getOvrTierClass(entry.effOvr)}">
            <small>OVR</small>
            <strong>${entry.effOvr}</strong>
          </div>
          ${items.length > 0 ? `
            <div class="pph-items-strip">
              ${items.map((it) => `<span class="pph-item-ico" title="${PUI_ATTR(it.title || "")}">${it.icon ? `<img src="${PUI_ATTR(it.icon)}" alt="" />` : "◆"}</span>`).join("")}
            </div>
          ` : ""}
        </div>
      </div>

      <div class="player-profile-subtabs" role="tablist">
        <button type="button" role="tab" aria-selected="${ui.profileSubTab === "overview" ? "true" : "false"}" class="pui-subtab-btn ${ui.profileSubTab === "overview" ? "is-active" : ""}" data-pui-subtab="overview">Status &amp; Carreira</button>
        <button type="button" role="tab" aria-selected="${ui.profileSubTab === "techniques" ? "true" : "false"}" class="pui-subtab-btn ${ui.profileSubTab === "techniques" ? "is-active" : ""}" data-pui-subtab="techniques">Técnicas (${eqCount}/${maxEq})</button>
      </div>

      <div class="pui-prof-body">
        ${ui.profileSubTab === "techniques"
          ? buildPlayerTechniquesSubTabHTML(entry, ui)
          : buildPlayerOverviewSubTabHTML(entry)
        }
      </div>
    </div>
  `;
}

function buildPlayersInnerHTML() {
  const ui = getPlayersUiState();
  const entries = getManagedSquadEntries();
  if (ui.selectedPlayerId) {
    const found = entries.find((e) => e.id === String(ui.selectedPlayerId));
    if (found) {
      return buildPlayerProfileHTML(found, entries, ui);
    }
    ui.selectedPlayerId = null;
  }
  return buildPlayersGridHTML(entries, ui);
}

function buildPlayersTabHTML() {
  return `
    <div class="game-tab-panel is-players-panel" id="players-hub-root">
      ${buildPlayersInnerHTML()}
    </div>
  `;
}

function refreshPlayersTabPanel() {
  const root = typeof document !== "undefined" ? document.getElementById("players-hub-root") : null;
  if (!root) return;
  root.innerHTML = buildPlayersInnerHTML();
  bindPlayersTabEvents(root.parentElement || document);
  if (typeof saveActiveRunProgress === "function") {
    saveActiveRunProgress();
  }
}

function bindPlayersTabEvents(scopeEl = typeof document !== "undefined" ? document : null) {
  if (!scopeEl) return;
  const root = scopeEl.id === "players-hub-root"
    ? scopeEl
    : scopeEl.querySelector?.("#players-hub-root");
  if (!root) return;

  const ui = getPlayersUiState();

  root.querySelectorAll("[data-pui-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      ui.filter = btn.getAttribute("data-pui-filter") || "ALL";
      refreshPlayersTabPanel();
    });
  });

  const sortSel = root.querySelector("#pui-sort-select");
  if (sortSel) {
    sortSel.addEventListener("change", () => {
      ui.sortBy = sortSel.value || "pos";
      refreshPlayersTabPanel();
    });
  }

  root.querySelectorAll("[data-pui-open]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const pid = btn.getAttribute("data-pui-open");
      if (!pid) return;
      ui.selectedPlayerId = pid;
      ui.selectedEquipKey = null;
      ui.selectedReserveKey = null;
      ui.swapFeedback = null;
      refreshPlayersTabPanel();
    });
  });

  root.querySelectorAll("[data-pui-back]").forEach((btn) => {
    btn.addEventListener("click", () => {
      ui.selectedPlayerId = null;
      ui.selectedEquipKey = null;
      ui.selectedReserveKey = null;
      ui.swapFeedback = null;
      refreshPlayersTabPanel();
    });
  });

  root.querySelectorAll("[data-pui-subtab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      ui.profileSubTab = btn.getAttribute("data-pui-subtab") || "overview";
      ui.selectedEquipKey = null;
      ui.selectedReserveKey = null;
      refreshPlayersTabPanel();
    });
  });

  root.querySelectorAll("[data-pui-res-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      ui.reserveCatFilter = btn.getAttribute("data-pui-res-filter") || "ALL";
      refreshPlayersTabPanel();
    });
  });

  root.querySelectorAll("[data-pui-cancel-swap]").forEach((btn) => {
    btn.addEventListener("click", () => {
      ui.selectedEquipKey = null;
      ui.selectedReserveKey = null;
      refreshPlayersTabPanel();
    });
  });

  const activeEntry = ui.selectedPlayerId
    ? getManagedSquadEntries().find((e) => e.id === String(ui.selectedPlayerId))
    : null;

  if (activeEntry) {
    // Botão × para enviar técnica equipada à reserva
    root.querySelectorAll("[data-pui-unequip-move]").forEach((btn) => {
      btn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        const cat = btn.getAttribute("data-pui-unequip-cat");
        const mv = btn.getAttribute("data-pui-unequip-move");
        if (typeof unequipPlayerMove === "function") {
          const res = unequipPlayerMove(activeEntry.player, cat, mv, activeEntry.role);
          if (res?.ok) {
            ui.selectedEquipKey = null;
            ui.selectedReserveKey = null;
            ui.swapFeedback = { text: `${mv} → reserva`, ts: Date.now() };
            if (typeof playSfx === "function") playSfx("click");
            refreshPlayersTabPanel();
          }
        }
      });
    });

    // Clique em slot equipado
    root.querySelectorAll("[data-pui-eq-move]").forEach((card) => {
      const handleSelect = () => {
        const eqCat = card.getAttribute("data-pui-eq-cat");
        const eqMove = card.getAttribute("data-pui-eq-move");
        const key = `${eqCat}::${eqMove}`;
        if (ui.selectedReserveKey) {
          const [resCat, ...resRest] = ui.selectedReserveKey.split("::");
          const resMove = resRest.join("::");
          if (typeof swapPlayerEquippedMove === "function") {
            const res = swapPlayerEquippedMove(activeEntry.player, eqCat, eqMove, resCat, resMove, activeEntry.role);
            if (res?.ok) {
              ui.selectedEquipKey = null;
              ui.selectedReserveKey = null;
              ui.swapFeedback = { text: `${eqMove} ⇄ ${resMove}`, ts: Date.now() };
              if (typeof playSfx === "function") playSfx("click");
              refreshPlayersTabPanel();
              return;
            }
          }
        }
        ui.selectedReserveKey = null;
        ui.selectedEquipKey = ui.selectedEquipKey === key ? null : key;
        refreshPlayersTabPanel();
      };
      card.addEventListener("click", handleSelect);
      card.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          handleSelect();
        }
      });
    });

    // Clique em técnica da reserva
    root.querySelectorAll("[data-pui-res-move]").forEach((card) => {
      const handleSelect = () => {
        const resCat = card.getAttribute("data-pui-res-cat");
        const resMove = card.getAttribute("data-pui-res-move");
        const key = `${resCat}::${resMove}`;

        if (ui.selectedEquipKey) {
          const [eqCat, ...eqRest] = ui.selectedEquipKey.split("::");
          const eqMove = eqRest.join("::");
          if (typeof swapPlayerEquippedMove === "function") {
            const res = swapPlayerEquippedMove(activeEntry.player, eqCat, eqMove, resCat, resMove, activeEntry.role);
            if (res?.ok) {
              ui.selectedEquipKey = null;
              ui.selectedReserveKey = null;
              ui.swapFeedback = { text: `${eqMove} ⇄ ${resMove}`, ts: Date.now() };
              if (typeof playSfx === "function") playSfx("click");
              refreshPlayersTabPanel();
              return;
            }
          }
        }

        const eqCount = typeof getPlayerEquippedMovesFlat === "function"
          ? getPlayerEquippedMovesFlat(activeEntry.player, activeEntry.role).length
          : 0;
        const maxEq = typeof MAX_EQUIPPED_TECHNIQUES === "number" ? MAX_EQUIPPED_TECHNIQUES : 6;
        if (eqCount < maxEq && typeof equipReserveMove === "function") {
          const res = equipReserveMove(activeEntry.player, resCat, resMove, activeEntry.role);
          if (res?.ok) {
            ui.selectedEquipKey = null;
            ui.selectedReserveKey = null;
            ui.swapFeedback = { text: `${resMove} equipada`, ts: Date.now() };
            if (typeof playSfx === "function") playSfx("click");
            refreshPlayersTabPanel();
            return;
          }
        }

        ui.selectedEquipKey = null;
        ui.selectedReserveKey = ui.selectedReserveKey === key ? null : key;
        refreshPlayersTabPanel();
      };
      card.addEventListener("click", handleSelect);
      card.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          handleSelect();
        }
      });
    });

    // Clique em slot vazio foca a reserva
    root.querySelectorAll("[data-pui-empty-slot]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const resSec = root.querySelector(".players-tech-reserve");
        if (resSec && typeof resSec.scrollIntoView === "function") {
          resSec.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      });
    });
  }
}
