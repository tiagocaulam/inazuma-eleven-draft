function buildWorldGroupTableHTML(wg, t) {
  if (!wg || !Array.isArray(wg.standings)) return "";
  return `
    <div class="world-group-card">
      <div class="world-group-head">
        <div style="display:flex; align-items:center; gap:6px;">
          ${ffLogoIconHTML("inline-ui-icon")}
          <strong>MUNDIAL (FFI) • ${wg.groupName} (Top 2 classificam às Oitavas)</strong>
        </div>
        ${wg.lastOtherResult ? `<span class="world-group-other">Outro jogo: ${wg.lastOtherResult}</span>` : ""}
      </div>
      <div class="world-group-table-wrap">
      <table class="world-group-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Seleção</th>
            <th class="num">P</th>
            <th class="num">J</th>
            <th class="num">V</th>
            <th class="num">E</th>
            <th class="num">D</th>
            <th class="num">SG</th>
          </tr>
        </thead>
        <tbody>
          ${wg.standings
            .map((row, idx) => {
              const rank = idx + 1;
              const rowCls = [
                row.isUser ? "is-user-row" : "",
                rank <= 2 ? "is-qualifies" : "is-elim"
              ]
                .filter(Boolean)
                .join(" ");
              const gdStr = row.gd > 0 ? `+${row.gd}` : String(row.gd);
              return `
                <tr class="${rowCls}">
                  <td class="pos-col">${rank}º</td>
                  <td class="team-col">
                    ${row.emblem ? `<img src="${row.emblem}" alt="" />` : ""}
                    <span>${row.name}</span>
                  </td>
                  <td class="num pts-col">${row.pts}</td>
                  <td class="num">${row.p}</td>
                  <td class="num">${row.w}</td>
                  <td class="num">${row.d}</td>
                  <td class="num">${row.l}</td>
                  <td class="num">${gdStr}</td>
                </tr>
              `;
            })
            .join("")}
        </tbody>
      </table>
      </div>
    </div>
  `;
}

function getActiveBracketForTournament(t, focusIdx) {
  if (!t) return null;
  if (focusIdx <= 3 && t.ffBracket) return t.ffBracket;
  if (focusIdx >= 7 && t.worldBracket) return t.worldBracket;
  return null;
}

function buildTournamentBracketContentHTML(br) {
  if (!br || !Array.isArray(br.rounds)) return "";
  const roundNames = ["Oitavas", "Quartas", "Semifinal", "Final"];
  const colsHTML = br.rounds
    .map((matches, rIdx) => {
      const cards = (matches || [])
        .map((m) => {
          const renderSide = (entry, scoreVal) => {
            if (!entry) {
              return `<div class="bracket-team-row is-tbd"><span class="bracket-team-name">A definir</span><span class="bracket-team-score">-</span></div>`;
            }
            const isWin = Boolean(m.played && m.winner && m.winner.id === entry.id);
            const isLoss = Boolean(m.played && m.winner && m.winner.id !== entry.id);
            const cls = ["bracket-team-row", entry.isUser ? "is-user-team" : "", isWin ? "is-winner" : "", isLoss ? "is-eliminated" : ""].filter(Boolean).join(" ");
            return `
              <div class="${cls}">
                ${entry.emblem ? `<img class="bracket-team-emblem" src="${entry.emblem}" alt="" />` : `<span class="bracket-emblem-ph"></span>`}
                <span class="bracket-team-name" title="${entry.name}">${entry.name}</span>
                <span class="bracket-team-score">${m.played && scoreVal !== null && scoreVal !== undefined ? scoreVal : ""}</span>
              </div>
            `;
          };
          const mCls = ["bracket-match-card", (m.a?.isUser || m.b?.isUser) ? "has-user-match" : "", m.played ? "is-played" : ""].filter(Boolean).join(" ");
          return `
            <div class="${mCls}">
              ${renderSide(m.a, m.scoreA)}
              ${renderSide(m.b, m.scoreB)}
              ${m.penText ? `<div class="bracket-pen-note">Pênaltis: ${m.penText}</div>` : ""}
            </div>
          `;
        })
        .join("");
      return `
        <div class="bracket-round-col">
          <div class="bracket-round-title">${roundNames[rIdx] || `Fase ${rIdx + 1}`}</div>
          <div class="bracket-round-matches">${cards}</div>
        </div>
      `;
    })
    .join("");

  return `
    ${br.champion ? `<div class="bracket-champion-banner">${ffLogoIconHTML("inline-ui-icon")} Campeão: <strong>${br.champion.name}</strong></div>` : ""}
    <div class="bracket-tree-scroll">
      <div class="bracket-rounds-grid">${colsHTML}</div>
    </div>
  `;
}

function buildTournamentBracketInlineHTML(t, focusIdx) {
  const br = getActiveBracketForTournament(t, focusIdx);
  if (!br || !Array.isArray(br.rounds)) return "";
  const isFF = br.title && !/Mundial|FFI/i.test(br.title);
  return `
    <div class="prep-inline-bracket-card">
      <div class="game-tab-panel-head">
        <span class="btn-inline-flex">${ffLogoIconHTML("inline-ui-icon")} ${br.title || "Chaveamento do Torneio"}</span>
        <small>${isFF ? "Futebol Fronteira · 16 Times" : "Mundial FFI · Eliminatórias"}</small>
      </div>
      ${buildTournamentBracketContentHTML(br)}
    </div>
  `;
}

function buildTournamentBracketModalHTML(t, focusIdx) {
  const br = getActiveBracketForTournament(t, focusIdx);
  if (!br || !Array.isArray(br.rounds)) return "";
  return `
    <div class="live-tactics-modal-backdrop" id="tournament-bracket-modal">
      <div class="live-tactics-modal-card bracket-modal-card">
        <div class="live-tactics-modal-head">
          <div>
            <div style="font-size:0.68rem; font-weight:900; color:#facc15; text-transform:uppercase;">${ffLogoIconHTML("inline-ui-icon")} Chaveamento Oficial (16 Times)</div>
            <h4 style="margin:0; font-size:1rem; font-weight:900; color:#fff;">${br.title || "Chaveamento do Torneio"}</h4>
          </div>
          <button type="button" class="ie-cmd-btn" id="btn-close-bracket-modal" style="padding:5px 12px; font-size:0.74rem; background:#334155;">
            <span>Fechar ✕</span>
          </button>
        </div>
        ${buildTournamentBracketContentHTML(br)}
      </div>
    </div>
  `;
}

function bindTournamentBracketModalEvents(liveStage = null) {
  const modal = document.getElementById("tournament-bracket-modal");
  const openBtn = document.getElementById("btn-open-bracket-modal");
  const closeBtn = document.getElementById("btn-close-bracket-modal");
  if (!modal) return;
  let pausedByBracket = false;
  const closeFn = () => {
    modal.classList.remove("is-open");
    if (pausedByBracket && liveStage && !liveStage.finished) {
      pausedByBracket = false;
      liveStage.running = true;
      startPitchRafLoop(liveStage);
      startMatchInterval();
    }
  };
  if (openBtn) {
    openBtn.addEventListener("click", () => {
      if (liveStage && liveStage.running && !liveStage.finished && !state.tournament.pendingWhistleFinish) {
        pausedByBracket = true;
        liveStage.running = false;
        clearTournamentTimers(true);
      }
      modal.classList.add("is-open");
    });
  }
  if (closeBtn) closeBtn.addEventListener("click", closeFn);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeFn();
  });
}

function buildFormationSelectorStripHTML() {
  return `
    <div class="tactics-control-bar" style="margin-bottom:8px; padding:7px 10px;">
      <div class="tac-group">
        <span class="tac-label">Formação</span>
        <div class="tac-pills">
          ${Object.keys(DB.formations || {})
            .map(
              (fk) =>
                `<button type="button" class="tac-pill-btn ${state.formation === fk ? "is-active" : ""}" data-tac-formation="${fk}">${fk}</button>`
            )
            .join("")}
        </div>
      </div>
    </div>
  `;
}

function syncTacticsLeadersDOM(rootEl) {
  if (!rootEl) return;
  const tac = getTactics();
  const slots = typeof getSlots === "function" ? getSlots() : [];
  const starters = slots
    .map((s) => ({ slot: s, player: state.squad?.[s.id] }))
    .filter((x) => Boolean(x.player));
  const capObj = typeof getActiveTeamCaptain === "function" ? getActiveTeamCaptain() : null;
  const capTacRole = capObj?.player?.id && capObj.player.id === tac.acePlayerId ? "CAMISA_10" : "NONE";
  const capAura = capObj && typeof getCaptainAuraInfo === "function" ? getCaptainAuraInfo(capObj.player, capObj.role, capTacRole) : null;
  const aceEntry = starters.find((x) => x.player.id === tac.acePlayerId && x.slot.role !== "GK") || null;
  const aceInBench = Boolean(
    tac.acePlayerId &&
    Array.isArray(state.storyRun?.bench) &&
    state.storyRun.bench.some((bp) => bp && bp.id === tac.acePlayerId)
  );
  if (tac.acePlayerId && !aceEntry && !aceInBench) {
    tac.acePlayerId = null;
  }

  const capSel = rootEl.querySelector("[data-tac-captain]");
  if (capSel) {
    capSel.innerHTML = starters
      .map(
        ({ slot, player }) =>
          `<option value="${player.id}" ${capObj?.player?.id === player.id ? "selected" : ""}>[${slot.role}] ${player.name} (OVR ${getEffectiveOvr(player, slot.role)})</option>`
      )
      .join("");
  }
  const capAuraEl = rootEl.querySelector("[data-tac-captain-aura]");
  if (capAuraEl && capAura) {
    capAuraEl.innerHTML = `<span class="tac-archetype-chip">${capAura.archetypeLabel || "Líder"}</span> <strong>Aura: ${capAura.name}</strong> — ${capAura.shortEffect}`;
  }

  const aceSel = rootEl.querySelector("[data-tac-ace]");
  if (aceSel) {
    aceSel.innerHTML = `
      <option value="" ${!aceEntry ? "selected" : ""}>Automático (distribuído)</option>
      ${starters
        .filter((x) => x.slot.role !== "GK")
        .map(
          ({ slot, player }) =>
            `<option value="${player.id}" ${aceEntry?.player?.id === player.id ? "selected" : ""}>[${slot.role}] ${player.name} (OVR ${getEffectiveOvr(player, slot.role)})</option>`
        )
        .join("")}
    `;
  }
  const aceNoteEl = rootEl.querySelector("[data-tac-ace-note]");
  if (aceNoteEl) {
    aceNoteEl.innerHTML = aceEntry
      ? `O time procura mais <strong>${aceEntry.player.name}</strong> nos passes decisivos e finalizações.`
      : "Passes distribuídos conforme espaço livre e personalidade.";
  }
}

function buildUserSquadModalHTML(stats, t) {
  const clipIcon = typeof buildClipboardIconSVG === "function" ? buildClipboardIconSVG("tactics-clip-svg inline-ui-icon") : "";
  const formIcon = typeof formationIconHTML === "function" ? formationIconHTML("inline-ui-icon") : "";
  const isStory = typeof isStoryMode === "function" && isStoryMode();
  const activeTeamDisp = typeof getActiveTeamName === "function" ? getActiveTeamName() : "Dream Team";
  const modalStrengthLabel = isStory ? `OVR Médio <span id="squad-modal-pwr-val">${stats.ovr}</span>` : `<span id="squad-modal-pwr-val">${stats.power.toLocaleString("pt-BR")}</span> Poder`;
  return `
    <div class="live-tactics-modal-backdrop" id="squad-overview-modal">
      <div class="live-tactics-modal-card squad-overview-modal-card">
        <div class="live-tactics-modal-head">
          <div>
            <div id="squad-modal-eyebrow" style="font-size:0.68rem; font-weight:900; color:#4ade80; text-transform:uppercase;">${escapeHtml(activeTeamDisp)} • Formação <span id="squad-modal-form-val">${state.formation}</span></div>
            <h4 id="squad-modal-title" style="margin:0; font-size:1rem; font-weight:900; color:#fff;">Escalação (${modalStrengthLabel})</h4>
          </div>
          <button type="button" class="ie-cmd-btn" id="btn-close-squad-modal" style="padding:5px 12px; font-size:0.74rem; background:#334155;">
            <span>Fechar ✕</span>
          </button>
        </div>

        <div id="modal-panel-squad">
          <div class="modal-section-subhead">${formIcon} Escalação &amp; Formação (<span id="squad-collapse-form-val">${state.formation}</span>)</div>
          ${buildFormationSelectorStripHTML()}
          <div id="squad-pitch-modal-body">
            ${buildPitchHTML(true)}
          </div>
          ${typeof buildStoryBenchSectionHTML === "function" ? buildStoryBenchSectionHTML() : ""}
        </div>

        <div id="modal-panel-tactics" class="modal-tactics-section">
          <div class="modal-section-subhead">${clipIcon} Prancheta Tática • Capitão &amp; Tática Especial</div>
          ${buildTacticsControlBarHTML(false, false)}
        </div>
      </div>
    </div>
  `;
}

function buildTournamentBracketStripHTML(t, focusStageIdx) {
  const focusStage = t.stages[focusStageIdx] || t.stages[t.stageIndex];
  if (!focusStage) return "";

  const compName = focusStage.competition === "WORLD" ? "MUNDIAL (FFI)" : "FUTEBOL FRONTEIRA";
  const statusTxt = focusStage.finished
    ? `${focusStage.userScore} x ${focusStage.oppScore} · ${focusStage.won ? "Vitória" : focusStage.isDraw ? "Empate" : "Derrota"}`
    : t.prep && focusStageIdx === t.prep.nextStageIdx
    ? "Fase de Preparação"
    : "Partida ao Vivo";

  const isGroup = focusStage.isGroupStage;
  const roundSub = isGroup
    ? `Fase de Grupos • Rodada ${focusStage.groupRoundIdx + 1}/3`
    : focusStage.competition === "WORLD"
    ? "Mata-Mata do Mundial"
    : "Mata-Mata Eliminatório";

  const userStats = calcSquadStats();
  const isStoryHero = typeof isStoryMode === "function" && isStoryMode();

  return `
    <div class="current-stage-hero-banner">
      <div class="current-stage-hero-left">
        <div class="current-stage-comp-badge">
          ${ffLogoIconHTML("inline-ui-icon")}
          <span>${compName}</span>
          <span style="opacity:0.4;">•</span>
          <span style="color:#93c5fd;">${roundSub}</span>
        </div>
        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
          <div class="current-stage-name-large">
            ${focusStage.stageName}
          </div>
          ${t.prep ? `
            <span class="prep-xp-pill" style="font-size:0.74rem; font-weight:900; background:rgba(161, 98, 7, 0.35); border:1px solid #facc15; color:#fde047;">
              ${isStoryHero ? `OVR Médio: ${userStats.ovr}` : `Poder: ${userStats.power.toLocaleString("pt-BR")}`}
            </span>
            <span class="prep-xp-pill" style="font-size:0.72rem; font-weight:900; background:rgba(21, 128, 61, 0.35); border:1px solid #4ade80; color:#86efac;">
              Nv. ${userStats.avgLevel || 1} • ${isStoryHero ? `ATQ ${userStats.atk}/MEI ${userStats.mid}/DEF ${userStats.def}` : `OVR ${userStats.ovr}`} • Quím ${userStats.chem}%
            </span>
          ` : ""}
        </div>
      </div>

      ${
        t.prep
          ? ""
          : `
        <div class="current-stage-vs-badge">
          <span class="current-stage-vs-label">ADVERSÁRIO:</span>
          <div class="current-stage-opp-box">
            ${focusStage.oppTeam?.emblem ? `<img src="${focusStage.oppTeam.emblem}" alt="" class="current-stage-opp-emblem" />` : ""}
            <span class="current-stage-opp-name">${focusStage.oppTeam?.name || "A Definir"}</span>
            ${(() => {
              const oSt = calcOpponentStats(focusStage.oppTeam, focusStageIdx);
              return `<span class="stage-opp-buff-badge" title="Nível do time adversário nesta fase (OVR ${oSt.ovr || focusStage.oppTeam?.baseOvr || 82})">Nv. ${getStageOpponentBuff(focusStageIdx).oppLevel} • ${isStoryHero ? `OVR ${oSt.ovr}` : `Poder ${oSt.power.toLocaleString("pt-BR")}`}</span>`;
            })()}
          </div>
          <span class="current-stage-status-pill">${statusTxt}</span>
        </div>
      `
      }
    </div>
  `;
}

function clearWppRevealTimers() {
  if (typeof window === "undefined") return;
  if (Array.isArray(window._wppRevealTimers)) {
    window._wppRevealTimers.forEach((tid) => clearTimeout(tid));
  }
  window._wppRevealTimers = [];
}

function initWppChatSequence(wppFeedEl) {
  clearWppRevealTimers();
  if (!wppFeedEl || typeof wppFeedEl.querySelectorAll !== "function") {
    if (wppFeedEl) wppFeedEl.scrollTop = wppFeedEl.scrollHeight;
    return;
  }

  const animFromRaw = wppFeedEl.getAttribute("data-anim-from");
  const animFrom = animFromRaw !== null && animFromRaw !== "" ? Number(animFromRaw) : -1;
  const animMode = wppFeedEl.getAttribute("data-anim-mode") || "";

  const scrollFeedBottom = () => {
    wppFeedEl.scrollTop = wppFeedEl.scrollHeight;
    if (typeof requestAnimationFrame === "function") {
      requestAnimationFrame(() => {
        wppFeedEl.scrollTop = wppFeedEl.scrollHeight;
      });
    }
  };

  if (!Number.isInteger(animFrom) || animFrom < 0) {
    scrollFeedBottom();
    return;
  }

  const allRows = Array.from(wppFeedEl.querySelectorAll("[data-msg-idx]"));
  const pendingRows = allRows.filter((el) => Number(el.getAttribute("data-msg-idx")) >= animFrom);
  const typingEl = document.getElementById("wpp-typing-indicator");
  const typingNameEl = document.getElementById("wpp-typing-name");
  const typingAvatarEl = document.getElementById("wpp-typing-avatar");
  const coopEl = document.getElementById("wpp-coop-banner");
  const resolvedBarEl = document.getElementById("wpp-resolved-bar");
  const replyDrawerEl = document.getElementById("wpp-reply-drawer");

  const isReplyMode = animMode === "REPLY";
  const isRivalMode = animMode === "RIVAL";
  let finished = false;
  const setSreActiveSpeaker = (speakerName) => {
    if (!isRivalMode) return;
    const sceneEl = document.getElementById("sre-meet-scene");
    if (!sceneEl || typeof sceneEl.querySelectorAll !== "function") return;
    const target = String(speakerName || "").trim();
    sceneEl.querySelectorAll(".sre-meet-chibi").forEach((ch) => {
      const chName = String(ch.getAttribute("data-sre-speaker") || "").trim();
      ch.classList.toggle("is-speaking", Boolean(target && chName === target));
    });
  };

  const revealAllNow = () => {
    if (finished) return;
    finished = true;
    clearWppRevealTimers();
    setSreActiveSpeaker("");
    if (typingEl) typingEl.style.display = "none";
    pendingRows.forEach((el) => {
      el.classList.remove("is-wpp-hidden");
      el.classList.add("is-wpp-pop");
    });
    [coopEl, resolvedBarEl, replyDrawerEl].forEach((panel) => {
      if (panel) {
        panel.classList.remove("is-wpp-hidden");
        panel.classList.add("is-wpp-pop");
      }
    });
    if (typeof wppFeedEl.removeAttribute === "function") wppFeedEl.removeAttribute("title");
    scrollFeedBottom();
  };

  if (pendingRows.length === 0) {
    revealAllNow();
    return;
  }

  const scheduleWppTimer = (fn, ms) => {
    const tid = setTimeout(() => {
      if (finished || (typeof document !== "undefined" && document.body && typeof document.body.contains === "function" && !document.body.contains(wppFeedEl))) {
        return;
      }
      fn();
    }, ms);
    if (typeof window !== "undefined") {
      if (!Array.isArray(window._wppRevealTimers)) window._wppRevealTimers = [];
      window._wppRevealTimers.push(tid);
    }
  };

  if (typeof wppFeedEl.setAttribute === "function") {
    wppFeedEl.setAttribute("title", "Clique no chat para mostrar tudo de uma vez");
  }
  if (typeof wppFeedEl.addEventListener === "function") {
    wppFeedEl.addEventListener("click", revealAllNow, { once: true });
  }

  const playerMsgCount = pendingRows.filter((el) => el.getAttribute("data-msg-role") === "PLAYER").length;
  const typingDur = isRivalMode ? 720 : isReplyMode ? 430 : playerMsgCount > 4 ? 170 : 230;
  const betweenGap = isRivalMode ? 360 : isReplyMode ? 140 : 75;

  const showTypingFor = (rowEl) => {
    const name = rowEl.getAttribute("data-speaker-name") || "Jogador";
    setSreActiveSpeaker(name);
    if (!typingEl) return;
    const sprite = rowEl.getAttribute("data-speaker-sprite") || "";
    if (typingNameEl) typingNameEl.textContent = isRivalMode ? `${name} está falando` : `${name} está digitando`;
    if (typingAvatarEl) {
      if (sprite) {
        typingAvatarEl.src = sprite;
        typingAvatarEl.style.display = "";
      } else {
        typingAvatarEl.style.display = "none";
      }
    }
    typingEl.style.display = "flex";
    typingEl.classList.remove("is-wpp-pop");
    void typingEl.offsetWidth;
    typingEl.classList.add("is-wpp-pop");
    scrollFeedBottom();
  };

  scrollFeedBottom();

  const runStep = (idx) => {
    if (finished) return;
    if (idx >= pendingRows.length) {
      setSreActiveSpeaker("");
      if (typingEl) typingEl.style.display = "none";
      if (coopEl) {
        coopEl.classList.remove("is-wpp-hidden");
        coopEl.classList.add("is-wpp-pop");
        if (typeof playSfx === "function") playSfx("unlock");
      }
      scrollFeedBottom();
      scheduleWppTimer(() => {
        if (finished) return;
        finished = true;
        if (resolvedBarEl) {
          resolvedBarEl.classList.remove("is-wpp-hidden");
          resolvedBarEl.classList.add("is-wpp-pop");
        }
        if (replyDrawerEl) {
          replyDrawerEl.classList.remove("is-wpp-hidden");
          replyDrawerEl.classList.add("is-wpp-pop");
        }
        if (typeof wppFeedEl.removeAttribute === "function") wppFeedEl.removeAttribute("title");
        scrollFeedBottom();
      }, isReplyMode ? 160 : 90);
      return;
    }

    const rowEl = pendingRows[idx];
    const role = rowEl.getAttribute("data-msg-role") || "PLAYER";
    if (role === "COACH" || role === "SYSTEM") {
      if (role === "SYSTEM") setSreActiveSpeaker("");
      rowEl.classList.remove("is-wpp-hidden");
      rowEl.classList.add("is-wpp-pop");
      if (role === "COACH" && typeof playSfx === "function") playSfx("chat_send");
      scrollFeedBottom();
      const nextWait = role === "COACH" ? 210 : idx === 0 ? 150 : 120;
      scheduleWppTimer(() => runStep(idx + 1), nextWait);
      return;
    }

    showTypingFor(rowEl);
    scheduleWppTimer(() => {
      if (finished) return;
      if (typingEl) typingEl.style.display = "none";
      rowEl.classList.remove("is-wpp-hidden");
      rowEl.classList.add("is-wpp-pop");
      if (typeof playSfx === "function") playSfx("chat_msg");
      scrollFeedBottom();
      scheduleWppTimer(() => runStep(idx + 1), betweenGap);
    }, typingDur);
  };

  const startDelay = isRivalMode && document.getElementById("sre-meet-scene") ? 920 : 60;
  scheduleWppTimer(() => runStep(0), startDelay);
}

// TELA 3: TORNEIO FUTEBOL FRONTEIRA & MUNDIAL (FFI)
function renderTournamentScreen() {
  hideBondPlayersTooltip();
  clearWppRevealTimers();
  const container = document.getElementById("main-screen-container");
  if (!container) return;

  const t = state.tournament;
  document.body.classList.toggle("phase-prep", Boolean(t?.prep));
  const st = t.stages[t.stageIndex];
  if (typeof isStoryMode === "function" && isStoryMode() && state.storyRun?.phase === "PRESEASON") {
    state.storyRun.phase = "SERIE_A";
    if (!t.prep && typeof openBetweenMatchPrep === "function") {
      openBetweenMatchPrep(0);
      return;
    }
  }
  const stats = calcSquadStats();
  const focusIdx = t.prep ? t.prep.nextStageIdx : t.stageIndex;
  const showGroupTable = Boolean(t.worldUnlocked && t.worldGroup && focusIdx <= 6);
  const groupTableHTML = showGroupTable ? buildWorldGroupTableHTML(t.worldGroup, t) : "";
  const activeBracket = getActiveBracketForTournament(t, focusIdx);
  const bracketModalHTML = activeBracket ? buildTournamentBracketModalHTML(t, focusIdx) : "";

  const pct = Math.min(100, Math.round((st.minute / st.maxMinute) * 100));

  const isFFFinalWin = Boolean(st.finished && st.won && st.competition === "FF" && t.stageIndex === 3 && !t.worldUnlocked);
  const isWorldFinalWin = Boolean(st.finished && st.won && t.worldUnlocked && t.stageIndex === t.stages.length - 1);
  const isGroupElim = Boolean(st.finished && st.isGroupStage && st.groupRoundIdx === 2 && getUserGroupRank(t.worldGroup) > 2);
  const isStorySeasonEnded = Boolean(
    (st.isStoryLeague || st.isStoryCwc || st.isStoryCup || st.isStoryPlayoff || state.storyRun?.phase === "SERIE_A_DONE" || state.storyRun?.phase === "CWC_CHAMPION" || state.storyRun?.phase === "CWC_ENDED") &&
    st.finished &&
    t.stageIndex >= t.stages.length - 1
  );
  const isKnockoutLoss = Boolean(st.finished && !st.isGroupStage && !st.isStoryLeague && !st.isStoryFriendly && !st.isStoryCwc && !st.isStoryCup && !st.isStoryPlayoff && !st.won);
  const isRunEnded = isWorldFinalWin || isGroupElim || isKnockoutLoss || isStorySeasonEnded || (isFFFinalWin && t.showRunSummary);

  if (t.prep) {
    container.innerHTML = `
      ${t.prep.phase === "CHOOSE_LOC" ? "" : groupTableHTML}
      ${buildBetweenMatchPrepHTML(t, stats)}
      ${buildUserSquadModalHTML(stats, t)}
      ${bracketModalHTML}
      ${typeof buildStoryModalsHTML === "function" ? buildStoryModalsHTML(t) : ""}
    `;

    const squadModal = document.getElementById("squad-overview-modal");
    const openSquadBtn = document.getElementById("btn-open-squad-modal");
    const openTacModalBtn = document.getElementById("btn-open-tactics-modal");
    const closeSquadBtn = document.getElementById("btn-close-squad-modal");
    const panelSquad = document.getElementById("modal-panel-squad");
    const panelTactics = document.getElementById("modal-panel-tactics");
    const modalEyebrow = document.getElementById("squad-modal-eyebrow");
    const modalTitle = document.getElementById("squad-modal-title");
    const inlineTeamPanel = document.getElementById("prep-inline-team-panel");

    const bindScopedBenchSwap = (scopeRoot, refreshCb) => {
      if (!scopeRoot) return;
      const benchGrid = scopeRoot.querySelector("#story-bench-grid, .story-bench-grid");
      if (!benchGrid) return;
      benchGrid.querySelectorAll("[data-story-bench-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const bIdx = Number(btn.getAttribute("data-story-bench-idx"));
          if (!Number.isFinite(bIdx)) return;
          if (state.swapSlotId && typeof swapStarterWithBench === "function") {
            swapStarterWithBench(state.swapSlotId, bIdx);
          } else {
            state.swapSlotId = null;
            state.swapBenchIdx = state.swapBenchIdx === bIdx ? null : bIdx;
          }
          refreshCb();
        });
      });
    };

    const bindScopedPitch = (pitchContainer, refreshCb) => {
      if (!pitchContainer) return;
      pitchContainer.querySelectorAll("[data-slot]").forEach((node) => {
        node.addEventListener("click", () => {
          const slotId = node.getAttribute("data-slot");
          if (!slotId || !state.squad[slotId]) return;
          if (typeof state.swapBenchIdx === "number" && typeof swapStarterWithBench === "function") {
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
          refreshCb();
        });
      });
    };

    const refreshSquadPitchAndBench = () => {
      const modalPitchBody = document.getElementById("squad-pitch-modal-body");
      if (modalPitchBody) {
        modalPitchBody.innerHTML = buildPitchHTML(true);
        bindScopedPitch(modalPitchBody, refreshSquadPitchAndBench);
      }
      if (squadModal) {
        const modalBenchWrap = squadModal.querySelector(".story-bench-section");
        if (modalBenchWrap && typeof buildStoryBenchSectionHTML === "function") {
          modalBenchWrap.outerHTML = buildStoryBenchSectionHTML();
          bindScopedBenchSwap(squadModal, refreshSquadPitchAndBench);
        }
      }
      const inlinePitchWrap = document.getElementById("prep-inline-pitch-wrap");
      if (inlinePitchWrap) {
        inlinePitchWrap.innerHTML = buildPitchHTML(true);
        bindScopedPitch(inlinePitchWrap, refreshSquadPitchAndBench);
      }
      if (inlineTeamPanel) {
        const inlineBenchWrap = inlineTeamPanel.querySelector(".story-bench-section");
        if (inlineBenchWrap && typeof buildStoryBenchSectionHTML === "function") {
          inlineBenchWrap.outerHTML = buildStoryBenchSectionHTML();
          bindScopedBenchSwap(inlineTeamPanel, refreshSquadPitchAndBench);
        }
        const inlineFormVal = document.getElementById("prep-inline-form-val");
        if (inlineFormVal) inlineFormVal.textContent = state.formation;
        const inlineMetaEl = inlineTeamPanel.querySelector(".game-tab-panel-head small");
        if (inlineMetaEl) {
          const stNow = calcSquadStats();
          inlineMetaEl.textContent =
            typeof isStoryMode === "function" && isStoryMode()
              ? `OVR Médio ${stNow.ovr} • Entrosamento ${stNow.chem}%`
              : `Poder ${stNow.power.toLocaleString("pt-BR")} • Química ${stNow.chem}%`;
        }
      }
      renderHeaderAndBonds();
      syncTacticsLeadersDOM(container);
      const pwrVal = document.getElementById("squad-modal-pwr-val");
      if (pwrVal) {
        const stM = calcSquadStats();
        pwrVal.textContent = typeof isStoryMode === "function" && isStoryMode() ? String(stM.ovr) : stM.power.toLocaleString("pt-BR");
      }
    };

    if (inlineTeamPanel) {
      bindScopedPitch(document.getElementById("prep-inline-pitch-wrap"), refreshSquadPitchAndBench);
      bindScopedBenchSwap(inlineTeamPanel, refreshSquadPitchAndBench);
    }

    const inlineStatsPanel = document.getElementById("prep-inline-stats-panel");
    const refreshInlineStats = () => {
      if (!inlineStatsPanel || !state.storyRun) return;
      if (typeof buildStoryStatsSectionHTML === "function") {
        inlineStatsPanel.innerHTML = buildStoryStatsSectionHTML(state.storyRun, "story-inline-stats-body");
        bindInlineStatsListeners();
      }
    };
    const bindInlineStatsListeners = () => {
      if (!inlineStatsPanel || !state.storyRun?.league) return;
      inlineStatsPanel.querySelectorAll("[data-story-stats-comp]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.storyRun.activeStatsComp = btn.getAttribute("data-story-stats-comp") || "SERIE_A";
          refreshInlineStats();
        });
      });
      inlineStatsPanel.querySelectorAll("[data-story-stats-tab]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const tabKey = btn.getAttribute("data-story-stats-tab") || "ratings";
          state.storyRun.league.activeStatsTab = tabKey;
          refreshInlineStats();
        });
      });
    };
    bindInlineStatsListeners();
    if (typeof bindPlayersTabEvents === "function") bindPlayersTabEvents(container);

    container.querySelectorAll("[data-game-tab]").forEach((tabBtn) => {
      tabBtn.addEventListener("click", () => {
        const nextTab = tabBtn.getAttribute("data-game-tab");
        if (!nextTab || !t.prep) return;
        if (nextTab === "players" && t.prep.activeTab === "players" && state.playersUi) {
          state.playersUi.selectedPlayerId = null;
          state.playersUi.selectedEquipKey = null;
          state.playersUi.selectedReserveKey = null;
        }
        t.prep.activeTab = nextTab;
        state.swapSlotId = null;
        state.swapBenchIdx = null;
        if (nextTab === "news" && state.storyRun) {
          state.storyRun.unreadNews = 0;
        }
        saveActiveRunProgress();
        renderTournamentScreen();
      });
    });
    if (typeof syncGameTopTabsBars === "function") syncGameTopTabsBars(container);

    const closeSquadModal = () => {
      state.swapSlotId = null;
      state.swapBenchIdx = null;
      hideBondPlayersTooltip();
      if (squadModal) squadModal.classList.remove("is-open");
      renderTournamentScreen();
    };
    const openSplitModal = (mode) => {
      if (!squadModal) return;
      state.swapSlotId = null;
      state.swapBenchIdx = null;
      const isTactics = mode === "tactics";
      if (panelSquad) panelSquad.style.display = isTactics ? "none" : "block";
      if (panelTactics) panelTactics.style.display = isTactics ? "block" : "none";
      if (modalEyebrow) {
        const activeTeamDisp = typeof getActiveTeamName === "function" ? getActiveTeamName() : "Dream Team";
        modalEyebrow.innerHTML = isTactics
          ? `${escapeHtml(activeTeamDisp)} • Comando Tático`
          : `${escapeHtml(activeTeamDisp)} • Formação <span id="squad-modal-form-val">${state.formation}</span>`;
      }
      if (modalTitle) {
        const stM = calcSquadStats();
        const isStoryMod = typeof isStoryMode === "function" && isStoryMode();
        modalTitle.innerHTML = isTactics
          ? `Táticas, Capitão &amp; Especial`
          : isStoryMod
          ? `Escalação em Campo (OVR Médio <span id="squad-modal-pwr-val">${stM.ovr}</span>)`
          : `Escalação em Campo (<span id="squad-modal-pwr-val">${stM.power.toLocaleString("pt-BR")}</span> Poder)`;
      }
      if (!isTactics) {
        refreshSquadPitchAndBench();
      } else {
        syncTacticsLeadersDOM(squadModal);
      }
      squadModal.classList.add("is-open");
    };
    if (openSquadBtn) {
      openSquadBtn.addEventListener("click", () => openSplitModal("squad"));
    }
    if (openTacModalBtn) {
      openTacModalBtn.addEventListener("click", () => openSplitModal("tactics"));
    }
    const openChatFormBtn = document.getElementById("btn-chat-open-formation");
    if (openChatFormBtn) {
      openChatFormBtn.addEventListener("click", () => openSplitModal("squad"));
    }
    if (closeSquadBtn && squadModal) {
      closeSquadBtn.addEventListener("click", closeSquadModal);
    }
    if (squadModal) {
      squadModal.addEventListener("click", (e) => {
        if (e.target === squadModal) closeSquadModal();
      });
    }

    if (t.prep.clash5v5?.miniSt?.pitch) {
      updatePitchCameraTransform(t.prep.clash5v5.miniSt.pitch, performance.now(), true);
    }

    container.querySelectorAll("[data-prep-loc]").forEach((card) => {
      card.addEventListener("click", () => {
        startPrepLocationTripleSlot(card.getAttribute("data-prep-loc"));
      });
    });

    if (typeof isStoryMode === "function" && isStoryMode() && state.storyRun) {
      const srObj = state.storyRun;
      container.querySelectorAll("[data-story-mgr-action]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const act = btn.getAttribute("data-story-mgr-action");
          if (act && typeof executeStoryManagerAction === "function") executeStoryManagerAction(act);
        });
      });
      const skipMatchDayBtn = document.getElementById("btn-story-mgr-skip-matchday");
      if (skipMatchDayBtn && typeof skipStoryManagerToMatchDay === "function") {
        skipMatchDayBtn.addEventListener("click", () => skipStoryManagerToMatchDay());
      }
      const backMgrBtn = document.getElementById("btn-story-mgr-back");
      if (backMgrBtn) {
        backMgrBtn.addEventListener("click", () => {
          if (typeof clearWppRevealTimers === "function") clearWppRevealTimers();
          t.prep.phase = "CHOOSE_LOC";
          if (t.prep.storyMgr) {
            t.prep.storyMgr.activeLoc = null;
            t.prep.storyMgr.subLoc = null;
            t.prep.storyMgr.lastActionResult = null;
            t.prep.storyMgr.pickMode = null;
            t.prep.storyMgr.targetPlayerRef = null;
            t.prep.storyMgr.secretEditSlotIdx = null;
            t.prep.storyMgr.secretTempPlayerRef = null;
            t.prep.storyMgr.shopSelectedItemId = null;
          }
          saveActiveRunProgress();
          renderTournamentScreen();
        });
      }
      const bindMgrAttr = (attr, actionKey) => {
        container.querySelectorAll(`[${attr}]`).forEach((btn) => {
          btn.addEventListener("click", () => {
            if (typeof executeStoryManagerAction === "function") {
              executeStoryManagerAction(actionKey, btn.getAttribute(attr));
            }
          });
        });
      };
      const backSubBtn = document.getElementById("btn-story-subloc-back");
      if (backSubBtn) {
        backSubBtn.addEventListener("click", () => {
          if (typeof executeStoryManagerAction === "function") {
            executeStoryManagerAction("back_subloc", "1");
          }
        });
      }
      container.querySelectorAll("[data-story-mgr-loc]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (btn.getAttribute("data-pin-disabled") === "1") return;
          if (typeof executeStoryManagerAction === "function") {
            executeStoryManagerAction("open_loc", btn.getAttribute("data-story-mgr-loc"));
          }
        });
      });
      bindMgrAttr("data-story-subloc", "open_subloc");
      bindMgrAttr("data-story-pick-slot", "pick_slot");
      bindMgrAttr("data-story-slot-clear", "slot_clear");
      bindMgrAttr("data-story-close-pick-slot", "close_pick_slot");
      bindMgrAttr("data-story-secret-assign-keshin", "secret_assign_keshin");
      bindMgrAttr("data-story-secret-assign-move", "secret_assign_move");
      bindMgrAttr("data-story-action-result-close", "action_result_close");
      bindMgrAttr("data-story-train-run", "train_run");
      bindMgrAttr("data-story-ct-focus", "ct_focus");
      bindMgrAttr("data-story-ct-int", "ct_int");
      bindMgrAttr("data-story-secret-open", "secret_open");
      bindMgrAttr("data-story-secret-player", "secret_player");
      bindMgrAttr("data-story-secret-goal", "secret_goal");
      bindMgrAttr("data-story-secret-cat", "secret_cat");
      container.querySelectorAll("[data-story-move-slot-cat]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          if (typeof executeStoryManagerAction === "function") {
            executeStoryManagerAction("move_slot_cat", btn.getAttribute("data-story-move-slot-cat"), btn);
          }
        });
      });
      bindMgrAttr("data-story-secret-clear", "secret_clear");
      bindMgrAttr("data-story-coop-player", "coop_player");
      bindMgrAttr("data-story-coop-cat", "coop_cat");
      bindMgrAttr("data-story-coop-clear", "coop_clear");
      bindMgrAttr("data-story-coop-start", "coop_start");
      bindMgrAttr("data-story-coop-cancel", "coop_cancel");
      bindMgrAttr("data-story-hibiki-toggle", "hibiki_toggle");
      bindMgrAttr("data-story-hibiki-serve", "hibiki_serve");
      bindMgrAttr("data-story-shop-item", "shop_item");
      bindMgrAttr("data-story-shop-player", "shop_player");
      bindMgrAttr("data-story-physio-player", "physio_player");
      bindMgrAttr("data-story-day-report-close", "day_report_close");
      container.querySelectorAll("[data-story-mgr-sector]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (typeof executeStoryManagerAction === "function") {
            executeStoryManagerAction("sector_do", btn.getAttribute("data-story-mgr-sector"));
          }
        });
      });
      container.querySelectorAll("[data-story-mgr-player]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (typeof executeStoryManagerAction === "function") {
            executeStoryManagerAction("indiv_select_player", btn.getAttribute("data-story-mgr-player"));
          }
        });
      });
      container.querySelectorAll("[data-story-mgr-indiv-kind]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (typeof executeStoryManagerAction === "function") {
            executeStoryManagerAction("indiv_do", btn.getAttribute("data-story-mgr-indiv-kind"));
          }
        });
      });
      container.querySelectorAll("[data-story-mgr-scrim]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (typeof executeStoryManagerAction === "function") {
            executeStoryManagerAction("scrim_do", btn.getAttribute("data-story-mgr-scrim"));
          }
        });
      });
      container.querySelectorAll("[data-story-mgr-friendly]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.getAttribute("data-story-mgr-friendly"));
          if (!Number.isNaN(idx) && typeof startStoryInSeasonFriendly === "function") {
            startStoryInSeasonFriendly(idx);
          }
        });
      });
      container.querySelectorAll("[data-story-mgr-tactic]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (typeof executeStoryManagerAction === "function") {
            executeStoryManagerAction("tactic_do", btn.getAttribute("data-story-mgr-tactic"));
          }
        });
      });
      // TESTE BETA: sub-abas, mercado/olheiro, plano tático, fisio expressa, evento no mapa e dilemas
      container.querySelectorAll("[data-beta-subtab-squad]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (!state.tournament?.prep) return;
          state.tournament.prep.betaSubTabSquad = btn.getAttribute("data-beta-subtab-squad") || "team";
          if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
          renderTournamentScreen();
        });
      });
      container.querySelectorAll("[data-beta-subtab-comp]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (!state.tournament?.prep) return;
          state.tournament.prep.betaSubTabComp = btn.getAttribute("data-beta-subtab-comp") || "scout";
          if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
          renderTournamentScreen();
        });
      });
      container.querySelectorAll("[data-beta-quick-loc]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (typeof executeStoryManagerAction === "function") {
            executeStoryManagerAction("open_loc", btn.getAttribute("data-beta-quick-loc"));
          }
        });
      });
      container.querySelectorAll("[data-beta-market-role]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (typeof setStoryMarketFilterRole === "function") {
            setStoryMarketFilterRole(btn.getAttribute("data-beta-market-role"));
          }
        });
      });
      container.querySelectorAll("[data-beta-market-reroll]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (typeof rerollStoryBetaMarket === "function") rerollStoryBetaMarket(null);
        });
      });
      container.querySelectorAll("[data-beta-market-sign]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (typeof signStoryBetaMarketTarget === "function") {
            signStoryBetaMarketTarget(Number(btn.getAttribute("data-beta-market-sign")), null);
          }
        });
      });
      container.querySelectorAll("[data-beta-market-trial]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (typeof startStoryBetaMarketTrial === "function") {
            startStoryBetaMarketTrial(Number(btn.getAttribute("data-beta-market-trial")));
          }
        });
      });
      container.querySelectorAll("[data-beta-launch-campinho-trial]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (typeof openStoryCampinhoRecruitPreview === "function") {
            openStoryCampinhoRecruitPreview(Number(btn.getAttribute("data-beta-launch-campinho-trial")));
          }
        });
      });
      container.querySelectorAll("[data-beta-goto-city]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (!state.tournament?.prep) return;
          state.tournament.prep.activeTab = "city";
          state.tournament.prep.phase = "CHOOSE_LOC";
          if (state.tournament.prep.storyMgr) {
            state.tournament.prep.storyMgr.activeLoc = null;
            state.tournament.prep.storyMgr.subLoc = null;
            state.tournament.prep.storyMgr.pickMode = null;
          }
          saveActiveRunProgress();
          renderTournamentScreen();
        });
      });
      container.querySelectorAll("[data-beta-market-cancel-campinho]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (typeof cancelStoryCampinhoMarketInvite === "function") {
            cancelStoryCampinhoMarketInvite();
          }
        });
      });
      container.querySelectorAll("[data-beta-market-dismiss]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (typeof dismissStoryBetaMarketTarget === "function") {
            dismissStoryBetaMarketTarget(Number(btn.getAttribute("data-beta-market-dismiss")));
          }
        });
      });
      container.querySelectorAll("[data-beta-market-confirm-replace]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const [tIdx, bIdx] = String(btn.getAttribute("data-beta-market-confirm-replace") || "").split(":").map(Number);
          if (typeof signStoryBetaMarketTarget === "function" && !Number.isNaN(tIdx) && !Number.isNaN(bIdx)) {
            signStoryBetaMarketTarget(tIdx, bIdx);
          }
        });
      });
      container.querySelectorAll("[data-beta-market-cancel-replace]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (state.storyRun?.betaMgr) state.storyRun.betaMgr.marketSignReplaceIdx = null;
          renderTournamentScreen();
        });
      });
      container.querySelectorAll("[data-beta-weekly-plan]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (typeof pickStoryBetaWeeklyPlan === "function") {
            pickStoryBetaWeeklyPlan(btn.getAttribute("data-beta-weekly-plan"));
          }
        });
      });
      container.querySelectorAll("[data-beta-express-dm]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (typeof useStoryBetaExpressDm === "function") {
            useStoryBetaExpressDm(btn.getAttribute("data-beta-express-dm"));
          }
        });
      });
      container.querySelectorAll("[data-beta-spot-event]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (typeof triggerStoryBetaSpotEvent === "function") triggerStoryBetaSpotEvent();
        });
      });
      container.querySelectorAll("[data-beta-dilemma-choice]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (typeof resolveStoryBetaDilemmaChoice === "function") {
            resolveStoryBetaDilemmaChoice(Number(btn.getAttribute("data-beta-dilemma-choice")));
          }
        });
      });
      if (typeof initInazumaTouchTooltipsOnce === "function") initInazumaTouchTooltipsOnce();
      const actionModal = container.querySelector("#story-action-transition-modal");
      if (actionModal) {
        let closed = false;
        const closeActionModal = () => {
          if (closed) return;
          closed = true;
          if (state.tournament?.prep?.storyMgr) {
            state.tournament.prep.storyMgr.pendingActionCutscene = null;
          }
          actionModal.classList.add("is-closing");
          setTimeout(() => actionModal.remove(), 240);
          if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
        };
        actionModal.addEventListener("click", (ev) => {
          if (ev.target === actionModal || ev.target.closest("[data-story-action-modal-close]")) {
            closeActionModal();
          }
        });
        setTimeout(closeActionModal, 2600);
      }
      if (typeof applyChibiHeadNormalization === "function") {
        container.querySelectorAll(".beta-chibi-head[data-raw-sprite], .is-recruit-face[data-raw-sprite]").forEach((img) => {
          const raw = img.getAttribute("data-raw-sprite");
          if (raw) applyChibiHeadNormalization(img, raw);
        });
      }
      container.querySelectorAll("[data-story-cal-month]").forEach((mBtn) => {
        mBtn.addEventListener("click", () => {
          const dir = mBtn.getAttribute("data-story-cal-month");
          const cal = typeof ensureStoryCalendarState === "function" ? ensureStoryCalendarState(srObj) : srObj.calendar;
          if (!cal) return;
          if (dir === "prev") cal.viewMonth = Math.max(1, (cal.viewMonth || 1) - 1);
          else if (dir === "next") cal.viewMonth = Math.min(cal.totalMonths || 7, (cal.viewMonth || 1) + 1);
          else cal.viewMonth = Math.max(1, Math.min(cal.totalMonths || 7, Number(dir) || 1));
          saveActiveRunProgress();
          renderTournamentScreen();
        });
      });
      container.querySelectorAll("[data-story-table-tab]").forEach((tBtn) => {
        tBtn.addEventListener("click", () => {
          srObj.activeTableTab = tBtn.getAttribute("data-story-table-tab") || "SERIE_B";
          saveActiveRunProgress();
          renderTournamentScreen();
        });
      });
    }

    bindTacticsControls(container, () => {
      // Atualiza painel inline e modal in-place para preservar scroll e seleções!
      refreshSquadPitchAndBench();
      const formValEl = document.getElementById("squad-modal-form-val");
      if (formValEl) formValEl.textContent = state.formation;
      const collapseFormEl = document.getElementById("squad-collapse-form-val");
      if (collapseFormEl) collapseFormEl.textContent = state.formation;
      const openBtnSpan = openSquadBtn?.querySelector("span");
      if (openBtnSpan) {
        const formIcon = typeof formationIconHTML === "function" ? formationIconHTML("inline-ui-icon") : "";
        openBtnSpan.innerHTML = `${formIcon} Escalação (${state.formation})`;
      }
    });

    container.querySelectorAll("[data-scout-mark-id]").forEach((card) => {
      card.addEventListener("click", () => {
        const oppId = card.getAttribute("data-scout-mark-id");
        const oppRole = card.getAttribute("data-scout-mark-role");
        if (!oppId || oppRole === "GK") return;
        const tac = getTactics();
        tac.markedOppId = tac.markedOppId === oppId ? null : oppId;
        saveActiveRunProgress();
        renderAll();
      });
    });

    const cancelRestBtn = document.getElementById("btn-prep-cancel-rest");
    if (cancelRestBtn) {
      cancelRestBtn.addEventListener("click", () => {
        t.prep.phase = "CHOOSE_LOC";
        t.prep.locId = null;
        t.prep.choices = [];
        t.prep.energyNotice = null;
        saveActiveRunProgress();
        renderTournamentScreen();
      });
    }

    container.querySelectorAll("[data-prep-choice-idx]").forEach((cardEl) => {
      cardEl.addEventListener("click", (e) => {
        e.stopPropagation();
        const cIdx = parseInt(cardEl.getAttribute("data-prep-choice-idx"), 10);
        const chosen = t.prep.choices?.[cIdx];
        if (chosen) handleChoosePrepOption(chosen, cIdx);
      });
    });

    const benchRecruitBtn = document.getElementById("btn-recruit-to-bench");
    if (benchRecruitBtn && t.prep.recruitCandidate && typeof recruitFreeAgentToBench === "function") {
      benchRecruitBtn.addEventListener("click", () => {
        recruitFreeAgentToBench(t.prep.recruitCandidate, null);
      });
    }

    container.querySelectorAll("[data-recruit-replace-bench]").forEach((benchTarget) => {
      benchTarget.addEventListener("click", () => {
        const bIdx = Number(benchTarget.getAttribute("data-recruit-replace-bench"));
        if (Number.isFinite(bIdx) && t.prep.recruitCandidate && typeof recruitFreeAgentToBench === "function") {
          recruitFreeAgentToBench(t.prep.recruitCandidate, bIdx);
        }
      });
    });

    container.querySelectorAll("[data-recruit-replace-slot]").forEach((targetCard) => {
      targetCard.addEventListener("click", () => {
        const slotId = targetCard.getAttribute("data-recruit-replace-slot");
        if (slotId && t.prep.recruitCandidate) {
          handleRecruitStarPlayer(t.prep.recruitCandidate, slotId);
        }
      });
    });

    container.querySelectorAll("[data-recruit-cut-bench]").forEach((cutCard) => {
      cutCard.addEventListener("click", () => {
        const bIdx = Number(cutCard.getAttribute("data-recruit-cut-bench"));
        if (Number.isFinite(bIdx) && typeof completeStoryStarterRecruitWithBenchCut === "function") {
          completeStoryStarterRecruitWithBenchCut(bIdx);
        }
      });
    });

    const releaseStarterBtn = document.getElementById("btn-recruit-release-starter");
    if (releaseStarterBtn && typeof completeStoryStarterRecruitWithBenchCut === "function") {
      releaseStarterBtn.addEventListener("click", () => {
        completeStoryStarterRecruitWithBenchCut(-1);
      });
    }

    const cancelStarterSwapBtn = document.getElementById("btn-cancel-starter-swap");
    if (cancelStarterSwapBtn) {
      cancelStarterSwapBtn.addEventListener("click", () => {
        t.prep.pendingStarterSwap = null;
        saveActiveRunProgress();
        renderTournamentScreen();
      });
    }

    const skipRecruitBtn = document.getElementById("btn-skip-recruit");
    if (skipRecruitBtn) {
      skipRecruitBtn.addEventListener("click", () => {
        const rec = t.prep.recruitCandidate;
        const isBetaShort = Boolean(
          rec &&
          typeof rec.betaMarketTargetIdx === "number" &&
          typeof isStoryBetaMode === "function" &&
          isStoryBetaMode() &&
          Number(rec.betaMarketPrice) > 0 &&
          (state.storyRun?.betaMgr?.budget || 0) < Number(rec.betaMarketPrice)
        );
        if (!isBetaShort && typeof finalizeBetaMarketTargetAfterRecruitOffer === "function") {
          finalizeBetaMarketTargetAfterRecruitOffer(rec, false);
        }
        t.prep.recruitCandidate = null;
        t.prep.pendingStarterSwap = null;
        t.prep.phase = isBetaShort ? "CHOOSE_LOC" : "DONE";
        t.prep.appliedMsg = isBetaShort
          ? "Alvo segue liberado na aba Mercado até você ter verba suficiente para contratar."
          : "Recrutamento dispensado. Seu elenco original segue inalterado!";
        saveActiveRunProgress();
        renderTournamentScreen();
      });
    }

    const cancel5v5PrevBtn = document.getElementById("btn-cancel-5v5-preview");
    if (cancel5v5PrevBtn) {
      cancel5v5PrevBtn.addEventListener("click", () => {
        t.prep.phase = "CHOOSE_LOC";
        t.prep.clash5v5 = null;
        t.prep.event = null;
        t.prep.appliedMsg = null;
        if (t.prep.storyMgr) {
          t.prep.storyMgr.activeLoc = null;
          t.prep.storyMgr.subLoc = null;
          t.prep.storyMgr.pickMode = null;
        }
        saveActiveRunProgress();
        renderTournamentScreen();
      });
    }

    const secondEventBtn = document.getElementById("btn-prep-second-event");
    if (secondEventBtn) {
      secondEventBtn.addEventListener("click", () => {
        if (!t.prep.lastActionWasFreeRest) {
          t.prep.eventsRemaining = Math.max(0, (t.prep.eventsRemaining || 1) - 1);
        }
        t.prep.lastActionWasFreeRest = false;
        t.prep.phase = "CHOOSE_LOC";
        t.prep.locId = null;
        t.prep.choices = null;
        t.prep.slotStrips = null;
        t.prep.event = null;
        t.prep.synergySelectedSlots = [];
        t.prep.activeChatId = null;
        t.prep.clash5v5 = null;
        t.prep.recruitCandidate = null;
        t.prep.energyNotice = null;
        t.prep.appliedMsg = null;
        if (
          typeof isBetaMode === "function" &&
          isBetaMode() &&
          typeof spawnSpontaneousTeamChat === "function" &&
          Math.random() < 0.24
        ) {
          spawnSpontaneousTeamChat(t);
        }
        saveActiveRunProgress();
        renderTournamentScreen();
      });
    }

    const run5v5Btn = document.getElementById("btn-run-5v5");
    if (run5v5Btn) {
      run5v5Btn.addEventListener("click", () => runStreet5v5Challenge());
    }

    const prep5SpeedBtn = document.getElementById("btn-prep5-speed");
    if (prep5SpeedBtn) {
      prep5SpeedBtn.addEventListener("click", () => {
        const mSt5 = t.prep?.clash5v5?.miniSt;
        if (mSt5?.finished) return;
        state.simSpeed = state.simSpeed === 1 ? 2 : state.simSpeed === 2 ? 4 : 1;
        prep5SpeedBtn.innerHTML = `<span>Vel: ${state.simSpeed}x</span>`;
        if (
          state.simSpeed !== 1 &&
          (state.tournament.pendingClashFinish ||
            state.tournament.pendingBeatFinish ||
            state.tournament.pendingShotFlightFinish ||
            state.tournament.pendingNetFlightFinish)
        ) {
          clearTournamentTimers(true);
        }
        if (mSt5 && mSt5.running && !mSt5.finished) {
          startMatchInterval();
        }
      });
    }

    container.querySelectorAll("[data-prep-pick]").forEach((pCard) => {
      pCard.addEventListener("click", () => {
        applyPrepPlayerReward(pCard.getAttribute("data-prep-pick"));
      });
    });

    const openMapChatsBtn = document.getElementById("btn-open-map-chats");
    if (openMapChatsBtn) {
      openMapChatsBtn.addEventListener("click", () => {
        if (typeof openPrepTeamChats === "function") openPrepTeamChats("CHOOSE_LOC");
      });
    }

    const openDoneChatsBtn = document.getElementById("btn-open-map-chats-done");
    if (openDoneChatsBtn) {
      openDoneChatsBtn.addEventListener("click", () => {
        if (typeof openPrepTeamChats === "function") openPrepTeamChats("DONE");
      });
    }

    const closeChatsBtn = document.getElementById("btn-close-map-chats");
    if (closeChatsBtn) {
      closeChatsBtn.addEventListener("click", () => {
        if (typeof closePrepTeamChats === "function") closePrepTeamChats();
      });
    }

    const closeChatsTopBtn = document.getElementById("btn-close-map-chats-top");
    if (closeChatsTopBtn) {
      closeChatsTopBtn.addEventListener("click", () => {
        if (typeof closePrepTeamChats === "function") closePrepTeamChats();
      });
    }

    const closeChatsFooterBtn = document.getElementById("btn-close-map-chats-footer");
    if (closeChatsFooterBtn) {
      closeChatsFooterBtn.addEventListener("click", () => {
        if (typeof closePrepTeamChats === "function") closePrepTeamChats();
      });
    }

    const nextUnreadBtn = document.getElementById("btn-next-unread-chat");
    if (nextUnreadBtn) {
      nextUnreadBtn.addEventListener("click", () => {
        const nextId = nextUnreadBtn.getAttribute("data-next-chat-id");
        if (nextId && typeof selectPrepTeamChatThread === "function") {
          selectPrepTeamChatThread(nextId);
        }
      });
    }

    container.querySelectorAll("[data-chat-thread-id]").forEach((tabEl) => {
      tabEl.addEventListener("click", () => {
        const tid = tabEl.getAttribute("data-chat-thread-id");
        if (tid && typeof selectPrepTeamChatThread === "function") {
          selectPrepTeamChatThread(tid);
        }
      });
    });

    const fakePreviewEl = document.getElementById("wpp-fake-input-preview");
    const fakePlaceholder = fakePreviewEl?.getAttribute("data-placeholder") || "Toque em uma resposta acima para enviar...";
    container.querySelectorAll("[data-chat-choice]").forEach((btn) => {
      const showPreview = () => {
        if (!fakePreviewEl) return;
        const txt = btn.getAttribute("data-preview-line");
        if (txt) {
          fakePreviewEl.textContent = txt;
          fakePreviewEl.classList.add("is-typing");
        }
      };
      const clearPreview = () => {
        if (!fakePreviewEl) return;
        fakePreviewEl.textContent = fakePlaceholder;
        fakePreviewEl.classList.remove("is-typing");
      };
      btn.addEventListener("mouseenter", showPreview);
      btn.addEventListener("focus", showPreview);
      btn.addEventListener("mouseleave", clearPreview);
      btn.addEventListener("blur", clearPreview);
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-chat-choice"));
        if (typeof resolveSpontaneousTeamChat === "function") {
          resolveSpontaneousTeamChat(t.prep.activeChatId, Number.isFinite(idx) ? idx : 0);
        }
      });
    });

    const wppFeedEl = document.getElementById("wpp-chat-feed");
    if (wppFeedEl && (t.prep?.phase === "TEAM_CHAT" || t.prep?.phase === "STORY_MGR_PICK")) {
      initWppChatSequence(wppFeedEl);
    }

    bindTournamentBracketModalEvents(null);
    if (typeof bindStoryModalEvents === "function") bindStoryModalEvents(t);

    if (typeof initPrepMatchDayEntrance === "function") {
      initPrepMatchDayEntrance(container);
    }

    container.querySelectorAll("#btn-prep-skip-matchday").forEach((skipBtn) => {
      skipBtn.addEventListener("click", () => {
        if (typeof skipStoryManagerToMatchDay === "function") {
          skipStoryManagerToMatchDay();
        }
      });
    });

    container.querySelectorAll("#btn-prep-goto-matchday").forEach((gotoBtn) => {
      gotoBtn.addEventListener("click", () => {
        if (t.prep) {
          t.prep.activeTab = "city";
          t.prep.phase = "CHOOSE_LOC";
          if (t.prep.storyMgr) {
            t.prep.storyMgr.activeLoc = null;
            t.prep.storyMgr.subLoc = null;
          }
        }
        if (typeof window !== "undefined") window._pmdAnimatedStageKey = null;
        if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
        renderTournamentScreen();
      });
    });

    container.querySelectorAll("#btn-prep-proceed, [data-prep-proceed]").forEach((proceedBtn) => {
      proceedBtn.addEventListener("click", () => {
        if (typeof clearPrepMatchDayAnim === "function") clearPrepMatchDayAnim();
        if (typeof isStoryMode === "function" && isStoryMode() && typeof isStoryManagerMatchDay === "function" && !isStoryManagerMatchDay(t, state.storyRun)) {
          if (typeof skipStoryManagerToMatchDay === "function") skipStoryManagerToMatchDay();
          return;
        }
        const nextIdx = t.prep.nextStageIdx;
        t.prep = null;
        runLiveMatchSimulation(nextIdx);
      });
    });
    return;
  }

  if (isRunEnded && t.showRunSummary) {
    if (isStorySeasonEnded && typeof buildStorySeasonEndHTML === "function") {
      container.innerHTML = buildStorySeasonEndHTML(t, stats);
      if (typeof bindStoryModalEvents === "function") bindStoryModalEvents(t);
      if (typeof bindPlayersTabEvents === "function") bindPlayersTabEvents(container);
      container.querySelectorAll("[data-game-tab]").forEach((tabBtn) => {
        tabBtn.addEventListener("click", () => {
          const nextTab = tabBtn.getAttribute("data-game-tab");
          if (!nextTab || !state.storyRun) return;
          if (nextTab === "players" && state.storyRun.seasonEndTab === "players" && state.playersUi) {
            state.playersUi.selectedPlayerId = null;
            state.playersUi.selectedEquipKey = null;
            state.playersUi.selectedReserveKey = null;
          }
          state.storyRun.seasonEndTab = nextTab;
          if (nextTab === "news") state.storyRun.unreadNews = 0;
          saveActiveRunProgress();
          renderTournamentScreen();
        });
      });
      if (typeof syncGameTopTabsBars === "function") syncGameTopTabsBars(container);
      const endStatsPanel = document.getElementById("story-end-stats-panel");
      const refreshEndStats = () => {
        if (!endStatsPanel || !state.storyRun) return;
        if (typeof buildStoryStatsSectionHTML === "function") {
          endStatsPanel.innerHTML = buildStoryStatsSectionHTML(state.storyRun, "story-end-stats-body");
          bindEndStatsListeners();
        }
      };
      const bindEndStatsListeners = () => {
        if (!endStatsPanel || !state.storyRun?.league) return;
        endStatsPanel.querySelectorAll("[data-story-stats-comp]").forEach((btn) => {
          btn.addEventListener("click", () => {
            state.storyRun.activeStatsComp = btn.getAttribute("data-story-stats-comp") || "SERIE_A";
            refreshEndStats();
          });
        });
        endStatsPanel.querySelectorAll("[data-story-stats-tab]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const tabKey = btn.getAttribute("data-story-stats-tab") || "ratings";
            state.storyRun.league.activeStatsTab = tabKey;
            refreshEndStats();
          });
        });
      };
      bindEndStatsListeners();
      const cwcDirectBtn = document.getElementById("btn-start-cwc-direct");
      if (cwcDirectBtn && typeof startStoryClubWorldCup === "function") {
        cwcDirectBtn.addEventListener("click", () => {
          startStoryClubWorldCup(false);
          renderTournamentScreen();
        });
      }
      const cwcPlayInBtn = document.getElementById("btn-start-cwc-playin");
      if (cwcPlayInBtn && typeof startStoryClubWorldCup === "function") {
        cwcPlayInBtn.addEventListener("click", () => {
          startStoryClubWorldCup(true);
          renderTournamentScreen();
        });
      }
      const nextSeasonBtn = document.getElementById("btn-story-next-season");
      if (nextSeasonBtn && typeof startNextStorySeason === "function") {
        nextSeasonBtn.addEventListener("click", () => {
          startNextStorySeason(state.storyRun);
        });
      }
      container.querySelectorAll("[data-story-table-tab]").forEach((tBtn) => {
        tBtn.addEventListener("click", () => {
          if (!state.storyRun) return;
          state.storyRun.activeTableTab = tBtn.getAttribute("data-story-table-tab") || "SERIE_B";
          saveActiveRunProgress();
          renderTournamentScreen();
        });
      });
      const backBtn = document.getElementById("btn-story-back-menu");
      if (backBtn) backBtn.addEventListener("click", () => goToMenu());
      return;
    }
    const runSummaryObj = computeTournamentRunSummary(t);
    maybeAutoSaveRunToRanking(t);
    const isStoryModeActive = typeof isStoryMode === "function" && isStoryMode();
    const isRelampagoTitle = (isFFFinalWin || isWorldFinalWin) && !isStoryModeActive;
    if (isRelampagoTitle && typeof generateRelampagoChampionChats === "function") {
      generateRelampagoChampionChats(t, Boolean(isWorldFinalWin));
    }
    const champChats = isRelampagoTitle && Array.isArray(t.championChats) ? t.championChats : [];
    const unreadChampChats = champChats.filter((c) => c && !c.resolved).length;
    const champChatPanelHTML = champChats.length > 0
      ? (() => {
          const openCls = t.championInaZapOpen ? "is-open" : "";
          const badgeTxt = unreadChampChats > 0
            ? `${unreadChampChats} ${unreadChampChats === 1 ? "mensagem nova" : "mensagens novas"}`
            : "Todas respondidas ✓";
          const shellHTML = t.championInaZapOpen && typeof buildInaZapShellHTML === "function"
            ? buildInaZapShellHTML(champChats, t.championChatActiveId, t, {
                hideRespectPill: true,
                dateBanner: isWorldFinalWin
                  ? "INAZAP • CAMPEÃO DO MUNDO (FFI)"
                  : "INAZAP • CAMPEÃO DO FUTEBOL FRONTEIRA"
              })
            : "";
          return `
            <div class="champion-inazap-wrap ${openCls}" id="champion-inazap-wrap">
              <div class="champion-inazap-bar">
                <div class="ciz-left">
                  ${typeof buildInazumaChatSVG === "function" ? buildInazumaChatSVG("inline-svg-icon") : ""}
                  <div>
                    <strong>InaZap do Título • Vestiário Campeão</strong>
                    <span>Reaja às mensagens do elenco antes de exportar o Card Oficial!</span>
                  </div>
                </div>
                <button type="button" class="ie-cmd-btn ${unreadChampChats > 0 ? "ie-cmd-blue" : "ie-cmd-gold"}" id="btn-toggle-champion-inazap">
                  <span>${t.championInaZapOpen ? "Fechar InaZap ▲" : `Abrir InaZap (${badgeTxt}) ▼`}</span>
                </button>
              </div>
              ${shellHTML}
            </div>
          `;
        })()
      : "";
    // No relatório final, não repete cards de chaveamento/topo nem de fases anteriores
    container.innerHTML = `
      ${groupTableHTML}
      ${champChatPanelHTML}
      ${buildRunSummaryCardHTML(runSummaryObj, stats, t)}
    `;

    if (champChats.length > 0) {
      const toggleChampChatBtn = document.getElementById("btn-toggle-champion-inazap");
      if (toggleChampChatBtn) {
        toggleChampChatBtn.addEventListener("click", () => {
          t.championInaZapOpen = !t.championInaZapOpen;
          if (t.championInaZapOpen) {
            const firstUnread = champChats.find((c) => c && !c.resolved) || champChats[0];
            if (firstUnread) {
              t.championChatActiveId = firstUnread.id;
              if (!firstUnread._openedOnce) {
                firstUnread._openedOnce = true;
                firstUnread._animFromIdx = 0;
                firstUnread._animMode = "OPEN";
              }
            }
          }
          if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
          renderTournamentScreen();
        });
      }
      ["btn-close-map-chats", "btn-close-map-chats-top", "btn-close-map-chats-footer"].forEach((cid) => {
        const cEl = document.getElementById(cid);
        if (cEl) {
          cEl.addEventListener("click", () => {
            t.championInaZapOpen = false;
            if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
            renderTournamentScreen();
          });
        }
      });
      const selectChampThread = (tid) => {
        const ch = champChats.find((c) => c && c.id === tid);
        if (!ch) return;
        t.championChatActiveId = ch.id;
        if (!ch._openedOnce) {
          ch._openedOnce = true;
          ch._animFromIdx = 0;
          ch._animMode = "OPEN";
        }
        if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
        renderTournamentScreen();
      };
      container.querySelectorAll("[data-chat-thread-id]").forEach((rowBtn) => {
        rowBtn.addEventListener("click", () => selectChampThread(rowBtn.getAttribute("data-chat-thread-id")));
      });
      const nextUnreadChamp = document.getElementById("btn-next-unread-chat");
      if (nextUnreadChamp) {
        nextUnreadChamp.addEventListener("click", () => selectChampThread(nextUnreadChamp.getAttribute("data-next-chat-id")));
      }
      container.querySelectorAll("[data-chat-choice]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const cIdx = Number(btn.getAttribute("data-chat-choice"));
          if (typeof resolveRelampagoChampionChat === "function") {
            resolveRelampagoChampionChat(t.championChatActiveId, Number.isFinite(cIdx) ? cIdx : 0);
          }
        });
      });
      if (t.championInaZapOpen) {
        const wppFeedEl = document.getElementById("wpp-chat-feed");
        if (wppFeedEl && typeof initWppChatSequence === "function") {
          initWppChatSequence(wppFeedEl);
        }
      }
    }

    const rankingNameForm = document.getElementById("run-ranking-name-form");
    if (rankingNameForm) {
      rankingNameForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const inputEl = document.getElementById("run-ranking-name-input");
        const cleanName = setSavedTeamName(inputEl ? inputEl.value : "");
        if (inputEl) inputEl.value = cleanName === "Dream Team" ? "" : cleanName;
        t.rankingTeamName = cleanName;
        const summaryNow = computeTournamentRunSummary(t);
        const statsNow = calcSquadStats();
        if (summaryNow) {
          t.rankingSavedSignature = `${t.runId}|${summaryNow.matchesPlayed}|${summaryNow.wins}|${summaryNow.draws}|${summaryNow.losses}|${Math.round(statsNow.power)}|${cleanName}`;
        }
        if (!renameLocalRankingEntry(t.runId, cleanName) && summaryNow) {
          upsertLocalRankingEntry(buildRankingEntryFromRun(t, summaryNow, statsNow));
        }
        const cfg = getRankingConfig();
        if (cfg.isOnline) {
          t.rankingStatus = "saving";
          updateRunRankingStatusBadge(t, `⏳ Atualizando nome para "${escapeHtml(cleanName)}"...`);
          try {
            const renamed = await renameOnlineRankingEntry(t.runId, t.runEditToken, cleanName);
            if (!renamed && summaryNow) {
              await pushOnlineRankingEntry(buildRankingEntryFromRun(t, summaryNow, statsNow), t.runEditToken);
            }
            if (state.tournament === t) {
              t.rankingStatus = "online";
              updateRunRankingStatusBadge(t, `✓ Nome "${escapeHtml(cleanName)}" atualizado no Ranking Global!`);
            }
          } catch {
            if (state.tournament === t) {
              t.rankingStatus = "local";
              updateRunRankingStatusBadge(t, `✓ Nome "${escapeHtml(cleanName)}" atualizado localmente!`);
            }
          }
        } else {
          t.rankingStatus = "local";
          updateRunRankingStatusBadge(t, `✓ Nome "${escapeHtml(cleanName)}" atualizado no ranking!`);
        }
      });
    }

    const advanceFromSummaryBtn = document.getElementById("btn-advance-world-from-summary");
    if (advanceFromSummaryBtn) {
      advanceFromSummaryBtn.addEventListener("click", () => advanceToWorldCup());
    }

    const retryBtn = document.getElementById("btn-retry-stage");
    if (retryBtn) {
      retryBtn.addEventListener("click", () => runLiveMatchSimulation(t.stageIndex));
    }

    const newDraftLoss = document.getElementById("btn-new-draft-after-loss");
    if (newDraftLoss) {
      newDraftLoss.addEventListener("click", () => goToMenu());
    }

    const playAgainWin = document.getElementById("btn-play-again-draft");
    if (playAgainWin) {
      playAgainWin.addEventListener("click", () => goToMenu());
    }

    const rematchCup = document.getElementById("btn-rematch-cup");
    if (rematchCup) {
      rematchCup.addEventListener("click", () => startTournamentGo());
    }

    const exportPngBtn = document.getElementById("btn-export-run-png");
    if (exportPngBtn && runSummaryObj) {
      exportPngBtn.addEventListener("click", () => {
        exportRunSummaryImage(runSummaryObj, stats, t);
      });
    }
    return;
  }

  let postMatchBarHTML = "";
  if (st.finished) {
    if (st.isStoryFriendly) {
      const pre = state.storyRun?.preseason;
      const donePre = Boolean(pre && pre.dayIndex >= pre.maxDays);
      const actLeft = Number(pre?.actionsLeft ?? 0);
      const dayNum = Math.min(pre?.maxDays || 3, (pre?.dayIndex || 0) + 1);
      const fResTxt = !pre
        ? (st.won ? "Vitória no Amistoso 11×11!" : st.isDraw ? "Empate no Amistoso 11×11!" : `Amistoso 11×11 concluído vs ${st.oppTeam.name}`)
        : (st.won ? "Vitória no Amistoso!" : st.isDraw ? "Empate no Amistoso!" : `Teste concluído vs ${st.oppTeam.name}`);
      const subTxt = !pre
        ? `+24 XP de Atributo em campo, +2% Entrosamento, +${st.oppTeam?.xpReward || 85} XP e notas 0–10 aplicados!`
        : `+24 XP de Atributo em campo, +2% Entrosamento, XP e notas 0–10 aplicados! ${
            donePre
              ? "Pré-temporada concluída — hora da Série A!"
              : actLeft > 0
              ? `Dia ${dayNum}/${pre?.maxDays || 3} • ${actLeft} ${actLeft === 1 ? "ação restante" : "ações restantes"} hoje no mapa.`
              : `Anoiteceu no Dia ${dayNum}/${pre?.maxDays || 3} — vá ao Dormitório para virar o dia!`
          }`;
      const btnLbl = !pre
        ? "Voltar ao Centro Técnico →"
        : donePre
        ? "Iniciar Série A (Rodada 1) →"
        : "Voltar ao Mapa →";
      postMatchBarHTML = `
        <div class="match-finish-bar ${st.won ? "is-win" : st.isDraw ? "" : "is-loss"}">
          <div>
            <strong>${fResTxt}</strong>
            <span>${subTxt}</span>
          </div>
          <button class="ie-cmd-btn ie-cmd-green" id="btn-continue-preseason">
            <span>${btnLbl}</span>
          </button>
        </div>
      `;
    } else if (st.isStoryCwc) {
      const nextStage = t.stages[t.stageIndex + 1];
      const srCwc = state.storyRun?.cwc;
      if (nextStage && state.storyRun?.phase !== "CWC_ENDED" && state.storyRun?.phase !== "CWC_CHAMPION") {
        const resTxt = st.won ? "Classificação / Vitória no Mundial!" : st.isDraw ? "Empate no Mundial!" : `Fim de jogo vs ${st.oppTeam.name}`;
        postMatchBarHTML = `
          <div class="match-finish-bar ${st.won ? "is-win" : st.isDraw ? "" : "is-loss"}">
            <div>
              <strong>${resTxt}</strong>
              <span>Notas 0–10 e chaves atualizadas. Avance para preparar a próxima fase!</span>
            </div>
            <button class="ie-cmd-btn ie-cmd-green" id="btn-next-round">
              <span>Preparar para ${nextStage.stageName} →</span>
            </button>
          </div>
        `;
      } else {
        const isChamp = state.storyRun?.phase === "CWC_CHAMPION";
        postMatchBarHTML = `
          <div class="match-finish-bar ${isChamp ? "is-win" : "is-loss"}">
            <div>
              <strong>${isChamp ? "🏆 CAMPEÃO DO MUNDIAL DE CLUBES!" : escapeHtml(srCwc?.endedReason || "Fim do Mundial de Clubes")}</strong>
              <span>Confira premiação, artilharia e chaveamento completo da temporada.</span>
            </div>
            <button class="ie-cmd-btn ie-cmd-gold" id="btn-view-run-results">
              <span>Ver Premiação &amp; Campanha →</span>
            </button>
          </div>
        `;
      }
    } else if (st.isStoryCup) {
      const nextStage = t.stages[t.stageIndex + 1];
      const srCup = state.storyRun?.cup;
      const isGroupCup = st.cupPhase === "GROUPS";
      let cupResTxt = "";
      if (isGroupCup) {
        cupResTxt = st.won
          ? "Vitória na Fase de Grupos da Copa Inazuma!"
          : st.isDraw
          ? "Empate na Fase de Grupos da Copa Inazuma!"
          : `Derrota na Fase de Grupos para ${st.oppTeam.name}`;
        if ((st.cupGroupRoundIdx || 0) >= 2 && srCup) {
          cupResTxt += srCup.userEliminated
            ? " · Eliminado nos Grupos"
            : " · Classificado às Quartas de Final!";
        }
      } else if (srCup?.userChampion) {
        cupResTxt = "🏆 CAMPEÃO DA COPA INAZUMA!";
      } else {
        cupResTxt = st.won ? "Classificado na Copa Inazuma!" : `Eliminado da Copa Inazuma por ${st.oppTeam.name}`;
      }
      if (nextStage) {
        postMatchBarHTML = `
          <div class="match-finish-bar ${st.won ? "is-win" : st.isDraw ? "" : "is-loss"}">
            <div>
              <strong>${cupResTxt}</strong>
              <span>Notas 0–10 e tabela/chaveamento da Copa Inazuma atualizados!</span>
            </div>
            <button class="ie-cmd-btn ie-cmd-green" id="btn-next-round">
              <span>Preparar para ${nextStage.stageName} →</span>
            </button>
          </div>
        `;
      } else {
        postMatchBarHTML = `
          <div class="match-finish-bar ${st.won || srCup?.userChampion ? "is-win" : "is-loss"}">
            <div>
              <strong>${cupResTxt}</strong>
              <span>Confira o balanço completo da temporada!</span>
            </div>
            <button class="ie-cmd-btn ie-cmd-gold" id="btn-view-run-results">
              <span>Ver Premiação &amp; Próxima Temporada →</span>
            </button>
          </div>
        `;
      }
    } else if (st.isStoryPlayoff) {
      const nextStage = t.stages[t.stageIndex + 1];
      const poResTxt = st.won ? "Vitória no Playoff de Acesso!" : `Eliminado no Playoff de Acesso (${st.oppTeam.name})`;
      if (nextStage) {
        postMatchBarHTML = `
          <div class="match-finish-bar ${st.won ? "is-win" : "is-loss"}">
            <div>
              <strong>${poResTxt}</strong>
              <span>Você está na Final Única pelo acesso à Série A!</span>
            </div>
            <button class="ie-cmd-btn ie-cmd-gold" id="btn-next-round">
              <span>Preparar para ${nextStage.stageName} →</span>
            </button>
          </div>
        `;
      } else {
        postMatchBarHTML = `
          <div class="match-finish-bar ${st.won ? "is-win" : "is-loss"}">
            <div>
              <strong>${st.won ? "🎟️ ACESSO CONQUISTADO PARA A SÉRIE A!" : poResTxt}</strong>
              <span>Temporada encerrada. Veja os prêmios e avance para o próximo ano!</span>
            </div>
            <button class="ie-cmd-btn ie-cmd-gold" id="btn-view-run-results">
              <span>Ver Premiação &amp; Próxima Temporada →</span>
            </button>
          </div>
        `;
      }
    } else if (st.isStoryLeague) {
      const league = state.storyRun?.league;
      const divLbl = typeof getStoryActiveDivisionLabel === "function" ? getStoryActiveDivisionLabel(state.storyRun) : "Série A";
      const rank = typeof getUserStoryRank === "function" ? getUserStoryRank(league) : 1;
      const userRow = (league?.teams || []).find((tm) => tm.isUser) || { pts: 0 };
      const resTxt = st.won ? `Vitória na ${divLbl}!` : st.isDraw ? `Empate na ${divLbl}!` : `Derrota para ${st.oppTeam.name}`;
      const nextStage = t.stages[t.stageIndex + 1];
      if (nextStage) {
        postMatchBarHTML = `
          <div class="match-finish-bar ${st.won ? "is-win" : st.isDraw ? "" : "is-loss"}">
            <div>
              <strong>${resTxt} • ${rank}º lugar (${userRow.pts || 0} pts)</strong>
              <span>Notas 0–10 e estatísticas da rodada atualizadas! Avance para preparar a ${nextStage.stageName}.</span>
            </div>
            <button class="ie-cmd-btn ie-cmd-green" id="btn-next-round">
              <span>Preparar para ${nextStage.stageName} →</span>
            </button>
          </div>
        `;
      } else {
        postMatchBarHTML = `
          <div class="match-finish-bar ${rank <= 2 ? "is-win" : rank <= 4 ? "" : "is-loss"}">
            <div>
              <strong>Fim da ${divLbl} Inazuma! ${rank}º lugar (${userRow.pts || 0} pts)</strong>
              <span>Todas as 9 rodadas concluídas. Confira premiação, acessos e próximo ano!</span>
            </div>
            <button class="ie-cmd-btn ie-cmd-gold" id="btn-view-run-results">
              <span>Ver Classificação Final &amp; Premiação →</span>
            </button>
          </div>
        `;
      }
    } else if (isFFFinalWin) {
      postMatchBarHTML = `
        <div class="match-finish-bar is-win">
          <div>
            <strong>Campeão do Futebol Fronteira!</strong>
            <span>Você conquistou o Japão! Avance agora para a Fase de Grupos do Mundial (FFI) ou exporte o resumo.</span>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button class="ie-cmd-btn ie-cmd-gold" id="btn-advance-world-cup">
              <span>Avançar para o Mundial (FFI) →</span>
            </button>
            <button class="ie-cmd-btn" id="btn-view-run-results">
              <span>Resumo / Exportar PNG</span>
            </button>
          </div>
        </div>
      `;
    } else if (isRunEnded) {
      const isChamp = isWorldFinalWin;
      const endTitle = isChamp
        ? "Campeão Mundial (FFI)!"
        : isGroupElim
        ? `Eliminado no Grupo A (${getUserGroupRank(t.worldGroup)}º lugar)`
        : `Fim de jogo · ${st.oppTeam.name} venceu`;
      postMatchBarHTML = `
        <div class="match-finish-bar ${isChamp ? "is-win" : "is-loss"}">
          <div>
            <strong>${endTitle}</strong>
            <span>Clique para abrir o resumo completo da campanha, MVP e exportar imagem.</span>
          </div>
          <button class="ie-cmd-btn ${isChamp ? "ie-cmd-gold" : "ie-cmd-green"}" id="btn-view-run-results">
            <span>Ver Resultado &amp; Estatísticas →</span>
          </button>
        </div>
      `;
    } else {
      const nextStage = t.stages[t.stageIndex + 1];
      let barTitle = `Classificado para ${nextStage?.stageName || "a Próxima Fase"}!`;
      let barSub = "Visite a cidade, vá ao campo ou treine no Inabikari antes do próximo jogo.";
      if (st.isGroupStage) {
        const rank = getUserGroupRank(t.worldGroup);
        const pts = t.worldGroup?.standings?.find((r) => r.isUser)?.pts || 0;
        if (st.groupRoundIdx < 2) {
          const resTxt = st.won ? "Vitória" : st.isDraw ? "Empate" : "Derrota";
          const activeTeamDisp = typeof getActiveTeamName === "function" ? getActiveTeamName() : "Dream Team";
          barTitle = `${resTxt} na ${st.stageName}! ${escapeHtml(activeTeamDisp)} em ${rank}º no Grupo A (${pts} pts)`;
          barSub = `Restam ${2 - st.groupRoundIdx} rodada(s) no grupo. Prepare o elenco para o próximo duelo!`;
        } else {
          barTitle = `Classificado em ${rank}º no Grupo A (${pts} pts)! Rumo às ${nextStage?.stageName || "Oitavas"}!`;
          barSub = "Você garantiu vaga no Mata-Mata do Mundial! Escolha um local de preparação.";
        }
      }
      postMatchBarHTML = `
        <div class="match-finish-bar is-win">
          <div>
            <strong>${barTitle}</strong>
            <span>${barSub}</span>
          </div>
          <button class="ie-cmd-btn ie-cmd-green" id="btn-next-round">
            <span>Preparar para ${nextStage?.stageName || "Próxima Fase"} →</span>
          </button>
        </div>
      `;
    }
  }

  if (!st.pitch) st.pitch = initMatchPitchState(st, t.stageIndex);
  const oppStats = calcOpponentStats(st.oppTeam, t.stageIndex);
  const compHeaderLabel = st.competition === "FRIENDLY"
    ? "PRÉ-TEMPORADA · AMISTOSO"
    : st.isStoryCwc
    ? "MUNDIAL DE CLUBES"
    : st.competition === "SERIE_A"
    ? "SÉRIE A INAZUMA"
    : st.competition === "WORLD"
    ? "MUNDIAL (FFI)"
    : "FUTEBOL FRONTEIRA";

  // Na tela de partida ao vivo / transmissão, o banner de topo (bracketHTML) é omitido
  // para evitar redundâncias (adversário, status e competição já aparecem no cabeçalho e placar da partida).
  container.innerHTML = `
    ${groupTableHTML}
    ${bracketModalHTML}

    <div class="broadcast-card">
      <div class="broadcast-header">
        <div style="display:flex; align-items:center; gap:10px;">
          ${(typeof getActiveUserEmblem === "function" ? getActiveUserEmblem() : UI.raimonEmblem) ? `<img src="${typeof getActiveUserEmblem === "function" ? getActiveUserEmblem() : UI.raimonEmblem}" alt="" style="height:28px; width:28px; object-fit:contain;" />` : ""}
          <div>
            <span style="font-size:0.7rem; font-weight:900; color:#facc15; text-transform:uppercase;">
              ${compHeaderLabel} • ${st.stageName}
            </span>
            <h3 style="font-size:0.96rem; color:#fff; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
              <span>${escapeHtml(typeof getActiveTeamName === "function" ? getActiveTeamName() : "Dream Team")} (${(typeof isStoryMode === "function" && isStoryMode()) ? `OVR ${stats.ovr || 80}` : `Nv. ${stats.avgLevel || 1}`}) vs ${st.oppTeam.name}</span>
              <span class="stage-opp-buff-badge"><span class="btn-inline-flex">${typeof buildInazumaBoltSVG === "function" ? buildInazumaBoltSVG("inline-svg-icon") : ""} ${(typeof isStoryMode === "function" && isStoryMode()) ? `OVR ${oppStats.ovr || 80}` : `Nv. ${oppStats.oppLevel || 1}`}</span></span>
            </h3>
          </div>
        </div>
        ${activeBracket ? `<button type="button" class="ie-cmd-btn ie-cmd-blue" id="btn-open-bracket-modal" style="margin-left:auto; font-size:0.72rem; padding:6px 11px;"><span>Ver Chaveamento</span></button>` : ""}
      </div>

      <div class="time-bar-bg">
        <div class="time-bar-fill" id="live-bar-fill" style="width:${pct}%;"></div>
      </div>

      ${st.finished ? "" : buildTeamEnergyBarHTML(true, st.minute)}

      ${postMatchBarHTML}
      ${st.finished && typeof buildStoryBetaPostMatchFinanceHTML === "function" ? buildStoryBetaPostMatchFinanceHTML(st) : ""}
      ${st.finished && st.postMatchXpReport && typeof buildUnifiedXpGainPanelHTML === "function" ? buildUnifiedXpGainPanelHTML(st.postMatchXpReport) : ""}

      ${
        st.penaltiesText
          ? `<div style="text-align:center; background:rgba(250,204,21,0.15); border:1px solid #facc15; padding:6px; border-radius:8px; font-weight:800; color:#fde047; font-size:0.82rem; display:flex; align-items:center; justify-content:center; gap:6px;">
              ${typeof buildMiniBallSVG === "function" ? buildMiniBallSVG("inline-svg-icon") : ""} <span>${st.penaltiesText}</span>
            </div>`
          : ""
      }

      <div class="match-arena-grid">
        ${buildLivePitchBoxHTML(st, st.oppTeam, stats, oppStats)}

        <div class="match-right-panel">
          <div id="goals-columns-box" class="goals-columns">
        <div class="goals-list" id="live-goals-user">
          <div style="font-size:0.7rem; font-weight:800; color:#4ade80; text-transform:uppercase; display:flex; align-items:center; gap:5px;">
            ${moveIconHTML("SH")} <span>Gols (${escapeHtml(typeof getActiveTeamName === "function" ? getActiveTeamName() : "Dream Team")})</span>
          </div>
          ${
            st.goalsUser.length === 0
              ? `<div id="empty-goals-user" style="font-size:0.74rem; color:#64748b;">Nenhum gol marcado ainda...</div>`
              : st.goalsUser
                  .map(
                    (g) => `
                <div class="goal-item user-goal">
                  <img src="${g.sprite}" alt="" />
                  <div>
                    <div style="font-weight:800; color:#fff;">${g.minute}' ${g.name}</div>
                    <div style="font-size:0.68rem; color:${g.isHissatsu ? "#86efac" : "#cbd5e1"}; display:flex; align-items:center; flex-wrap:wrap; gap:4px;">
                      ${g.isHissatsu ? `${moveIconHTML("SH")} <span>${g.shotLabel}</span>` : `<span>${g.shotLabel}</span>`}${g.assistName ? `<span style="color:#93c5fd; margin-left:4px;">• Assist: ${g.assistName}</span>` : ""}
                    </div>
                  </div>
                </div>
              `
                  )
                  .join("")
          }
        </div>

        <div class="goals-list" id="live-goals-opp">
          <div style="font-size:0.7rem; font-weight:800; color:#f87171; text-transform:uppercase; display:flex; align-items:center; gap:5px;">
            ${moveIconHTML("SH")} <span>Gols de ${st.oppTeam.name}</span>
          </div>
          ${
            st.goalsOpp.length === 0
              ? `<div id="empty-goals-opp" style="font-size:0.74rem; color:#64748b;">Nenhum gol sofrido...</div>`
              : st.goalsOpp
                  .map(
                    (g) => `
                <div class="goal-item opp-goal">
                  <img src="${g.sprite}" alt="" />
                  <div>
                    <div style="font-weight:800; color:#fff;">${g.minute}' ${g.name}</div>
                    <div style="font-size:0.68rem; color:${g.isHissatsu ? "#fca5a5" : "#cbd5e1"}; display:flex; align-items:center; gap:4px;">
                      ${g.isHissatsu ? `${moveIconHTML("SH")} <span>${g.shotLabel}</span>` : `<span>${g.shotLabel}</span>`}
                    </div>
                  </div>
                </div>
              `
                  )
                  .join("")
          }
        </div>
      </div>
        </div>

        <div class="narration-history-box">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px;">
            <span style="font-size:0.74rem; font-weight:900; color:#facc15; text-transform:uppercase;">
              Narração ao Vivo (<span id="live-narration-count">${st.narration.length}</span>)
            </span>
            <span style="font-size:0.68rem; color:#93c5fd; display:inline-flex; align-items:center; gap:6px;">
              <span tabindex="0" data-tip="Técnica de Chute / Finalização" style="display:inline-flex; align-items:center; gap:2px; cursor:help;">${moveIconHTML("SH")} Chute</span>
              <span tabindex="0" data-tip="Técnica de Drible / Ofensiva" style="display:inline-flex; align-items:center; gap:2px; cursor:help;">${moveIconHTML("OF")} Drible</span>
              <span tabindex="0" data-tip="Técnica de Bloqueio / Roubo" style="display:inline-flex; align-items:center; gap:2px; cursor:help;">${moveIconHTML("DF")} Roubo</span>
              <span tabindex="0" data-tip="Técnica de Defesa do Goleiro" style="display:inline-flex; align-items:center; gap:2px; cursor:help;">${moveIconHTML("GK")} Defesa</span>
            </span>
          </div>
          <div class="narration-feed" id="live-narration-feed">
            ${st.narration
              .map((item) => buildNarrationItemHTML(item))
              .join("")}
          </div>
        </div>
      </div>
    </div>

    ${
      !st.finished && !st.penalties
        ? (() => {
          const isStoryLive = typeof isStoryMode === "function" && isStoryMode() && Boolean(state.storyRun);
          const qCountInit = Array.isArray(st.pendingSubs) ? st.pendingSubs.length : 0;
          const sqLabelInit = isStoryLive
            ? `Escalação & Banco (${st.storySubsUsed || 0}/5${qCountInit > 0 ? `+${qCountInit}⏳` : ""})`
            : `Formação (${state.formation})`;
          const liveTabs = [
            { key: "tactics", label: "Táticas" },
            { key: "squad", label: sqLabelInit }
          ];
          const liveTabsBarHTML = typeof buildGameTopTabsBarHTML === "function"
            ? buildGameTopTabsBarHTML(liveTabs, "tactics", {
                wrapperClass: "is-modal-tabs",
                barId: "live-tac-tabs-bar"
              })
            : "";
          return `
      <div class="live-tactics-modal-backdrop" id="live-tactics-modal">
        <div class="live-tactics-modal-card squad-overview-modal-card">
          <div class="live-tactics-modal-head">
            <div>
              <div style="font-size:0.68rem; font-weight:900; color:#facc15; text-transform:uppercase;">Jogo Pausado</div>
              <h4 style="margin:0; font-size:1rem; font-weight:900; color:#fff;"><span class="btn-inline-flex">${typeof buildClipboardIconSVG === "function" ? buildClipboardIconSVG("tactics-clip-svg inline-ui-icon") : ""} Prancheta Tática (<span id="live-tactics-modal-min">${st.minute}'</span>)</span></h4>
            </div>
            <button type="button" class="ie-cmd-btn ie-cmd-green" id="btn-close-live-tactics">
              <span>Retomar ▶</span>
            </button>
          </div>
          <div class="live-tac-matchup-strip">
            <div class="live-tac-team-box is-user">
              <div class="live-tac-team-name">${escapeHtml(typeof getActiveTeamName === "function" ? getActiveTeamName() : "Dream Team")}</div>
              <div class="live-tac-team-meta" id="live-tac-user-meta">${isStoryLive ? `OVR <strong>${stats.ovr || stats.avgAttr || 80}</strong> • Entros. ${stats.chem}%` : `Nv. ${stats.avgLevel || 1} • Poder <strong>${stats.power.toLocaleString("pt-BR")}</strong> • Quím ${stats.chem}%`}</div>
            </div>
            <div class="live-tac-vs-sep">VS</div>
            <div class="live-tac-team-box is-opp">
              <div class="live-tac-team-name">${st.oppTeam.name}</div>
              <div class="live-tac-team-meta">${isStoryLive ? `OVR <strong>${oppStats.ovr || oppStats.avgAttr || 80}</strong> • Entros. ${oppStats.chem}%` : `Nv. ${oppStats.oppLevel || 1} • Poder <strong>${oppStats.power.toLocaleString("pt-BR")}</strong> • Quím ${oppStats.chem}%`}</div>
            </div>
          </div>
          ${buildTeamEnergyBarHTML(true, st.minute, "live-modal")}
          ${liveTabsBarHTML}
          <div id="live-tac-pane-tactics" style="display:block;">
            <div class="modal-tactics-section">
              ${buildTacticsControlBarHTML(false, true)}
            </div>
          </div>
          <div id="live-tac-pane-squad" style="display:none;">
            ${buildFormationSelectorStripHTML()}
            <div id="live-tac-pitch-body">
              ${buildPitchHTML(true, getLiveStaminaMapForStage(st), typeof getLivePitchMetaForStage === "function" ? getLivePitchMetaForStage(st) : null)}
            </div>
            ${isStoryLive ? `<div id="live-tac-story-sub-slot">${typeof buildLiveBenchStripHTML === "function" ? buildLiveBenchStripHTML(st, "queue") : ""}</div>` : ""}
          </div>
        </div>
      </div>
    `;
        })()
        : ""
    }
  `;

  if (st.pitch && !st.finished && !st.penalties) {
    updatePitchCameraTransform(st.pitch, performance.now(), true);
    const tacModal = document.getElementById("live-tactics-modal");
    const paneTactics = document.getElementById("live-tac-pane-tactics");
    const paneSquad = document.getElementById("live-tac-pane-squad");
    const paneSubs = document.getElementById("live-tac-pane-subs");

    const syncLiveModalUserMeta = () => {
      const curSt = calcSquadStats();
      const uMeta = document.getElementById("live-tac-user-meta");
      if (!uMeta) return;
      uMeta.innerHTML =
        typeof isStoryMode === "function" && isStoryMode()
          ? `OVR <strong>${curSt.ovr || curSt.avgAttr || 80}</strong> • Entros. ${curSt.chem}%`
          : `Nv. ${curSt.avgLevel || 1} • Poder <strong>${curSt.power.toLocaleString("pt-BR")}</strong> • Quím ${curSt.chem}%`;
    };

    const syncLiveTabLabels = () => {
      if (!tacModal) return;
      const isStoryNow = typeof isStoryMode === "function" && isStoryMode() && Boolean(state.storyRun);
      const qCount = Array.isArray(st.pendingSubs) ? st.pendingSubs.length : 0;
      const sqTab = tacModal.querySelector('#live-tac-tabs-bar [data-game-tab="squad"]');
      if (sqTab) {
        const lbl = sqTab.querySelector(".gtab-label") || sqTab;
        lbl.textContent = isStoryNow
          ? `Escalação & Banco (${st.storySubsUsed || 0}/5${qCount > 0 ? `+${qCount}⏳` : ""})`
          : `Formação (${state.formation})`;
      }
    };

    const setLiveTacTab = (tabKey) => {
      const target = tabKey === "subs" && !paneSubs ? "tactics" : tabKey || "tactics";
      if (paneTactics) paneTactics.style.display = target === "tactics" ? "block" : "none";
      if (paneSquad) paneSquad.style.display = target === "squad" ? "block" : "none";
      if (paneSubs) paneSubs.style.display = target === "subs" ? "block" : "none";
      if (tacModal) {
        tacModal.querySelectorAll("#live-tac-tabs-bar [data-game-tab]").forEach((btn) => {
          const isAct = btn.getAttribute("data-game-tab") === target;
          btn.classList.toggle("is-active", isAct);
          btn.setAttribute("aria-selected", isAct ? "true" : "false");
        });
        if (typeof syncGameTopTabsBars === "function") syncGameTopTabsBars(tacModal);
      }
    };

    if (tacModal) {
      tacModal.querySelectorAll("#live-tac-tabs-bar [data-game-tab]").forEach((tabBtn) => {
        tabBtn.addEventListener("click", () => {
          setLiveTacTab(tabBtn.getAttribute("data-game-tab"));
        });
      });
    }

    const syncLivePitchNodesFromSquad = (formationChanged = false) => {
      if (!st.pitch || !Array.isArray(st.pitch.userNodes)) return;
      const oldStaminaByPlayerId = {};
      const oldKeshinByPlayerId = {};
      st.pitch.userNodes.forEach((n) => {
        if (n.player?.id) {
          if (typeof n.stamina === "number") {
            oldStaminaByPlayerId[n.player.id] = n.stamina;
          }
          oldKeshinByPlayerId[n.player.id] = {
            keshinUsed: Boolean(n.keshinUsed),
            keshinState: n.keshinState || null,
            keshinTimer: n.keshinTimer || 0
          };
        }
      });
      const oldStatsByPlayerId = {};
      if (st.pitch.stats?.playerStats) {
        Object.values(st.pitch.stats.playerStats).forEach((ps) => {
          if (ps?.id) oldStatsByPlayerId[ps.id] = ps;
        });
      }
      const formSlots = getSlots();
      const slotMap = Object.fromEntries(formSlots.map((s) => [s.id, s]));

      if (formationChanged) {
        // Remapeia cada nó ao novo slot da formação mantendo player, stamina, posição física e uid
        const takenNodeUids = new Set();
        formSlots.forEach((s) => {
          const p = state.squad[s.id];
          if (!p) return;
          let node = st.pitch.userNodes.find((n) => n.player?.id === p.id && !takenNodeUids.has(n.uid));
          if (!node) {
            node = st.pitch.userNodes.find((n) => !takenNodeUids.has(n.uid));
          }
          if (!node) return;
          takenNodeUids.add(node.uid);
          node.slotId = s.id;
          node.role = s.role;
          node.tacticalRole = getTacticalRole(s.label);
          node.label = s.label;
          node.baseX = Math.max(7, Math.min(76, (96 - s.y) * 0.78 + 4));
          node.baseY = Math.max(12, Math.min(88, s.x));
        });
      }

      st.pitch.userNodes.forEach((n) => {
        const p = state.squad[n.slotId];
        if (!p) return;
        const prevStam = oldStaminaByPlayerId[p.id];
        const prevKeshin = oldKeshinByPlayerId[p.id];
        n.player = p;
        n.aiProfile = null; // Invalida personalidade cacheada para refletir novo jogador/função!
        if (!formationChanged) {
          const s = slotMap[n.slotId];
          if (s) {
            n.role = s.role;
            n.tacticalRole = getTacticalRole(s.label);
            n.label = s.label;
          }
        }
        n.effOvr = getEffectiveOvr(p, n.role);
        n.level = getPlayerLevel(p);
        n.indivPower = calcIndividualPlayerPower(p, n.role, n.level);
        n.attrs = calcPlayerAttributes(p, n.role, n.level);
        n.spd = n.attrs.vel;
        n.maxSpeed = calcNodeBaseSpeed(n.tacticalRole, n.effOvr, p);
        if (typeof prevStam === "number") {
          n.stamina = prevStam;
        }
        if (prevKeshin) {
          n.keshinUsed = prevKeshin.keshinUsed;
          n.keshinState = prevKeshin.keshinState;
          n.keshinTimer = prevKeshin.keshinTimer;
        }
        if (st.pitch.stats?.playerStats) {
          const statKey = n.statKey || n.uid;
          const prevStat = oldStatsByPlayerId[p.id];
          st.pitch.stats.playerStats[statKey] = {
            ...(prevStat || {
              goals: 0, assists: 0, passesOk: 0, passesTry: 0,
              gkReleases: 0, dribblesOk: 0, dribblesTry: 0,
              steals: 0, blocks: 0, shots: 0, saves: 0,
              fouls: 0, yellowCards: 0, redCards: 0
            }),
            uid: statKey,
            slotId: n.slotId,
            role: n.role,
            id: p.id,
            name: p.name,
            fullName: p.fullName || p.name,
            sprite: getPlayerFormSprite(p, n.role),
            element: p.element,
            teamEmblem: p.teamEmblem,
            teamName: p.teamName,
            ovr: n.effOvr,
            ...(prevStat?.isSubIn ? { isSubIn: true, subbedInMinute: prevStat.subbedInMinute } : {}),
            ...(prevStat?.subbedOutMinute != null ? { subbedOutMinute: prevStat.subbedOutMinute } : {})
          };
        }
        if (typeof refreshPitchTokenChibiDOM === "function") {
          refreshPitchTokenChibiDOM(n, st.pitch, st.oppTeam);
        } else {
          const dynSprite = resolveDynamicNodeSprite(n, st.pitch);
          n._renderedSprite = dynSprite;
          const tokEl = document.getElementById(`pnode-${n.uid}`);
          if (tokEl) {
            const avEl = tokEl.querySelector(".pitch-token-avatar");
            const nmEl = tokEl.querySelector(".pitch-token-name");
            if (avEl) avEl.src = dynSprite;
            if (nmEl) nmEl.textContent = (p.name || n.label).split(" ").slice(-1)[0];
          }
        }
      });
      recomputePitchTargets(st.pitch);
      st.pitch.matchSupportInitialized = false;
      ensureMatchSupport(st, st.pitch);
      syncLivePitchDOM(st);
    };

    const refreshLiveSquadAndBenchUI = () => {
      const pitchBody = document.getElementById("live-tac-pitch-body");
      if (pitchBody) {
        const meta = typeof getLivePitchMetaForStage === "function" ? getLivePitchMetaForStage(st) : null;
        pitchBody.innerHTML = buildPitchHTML(true, getLiveStaminaMapForStage(st), meta);
        bindLiveTacPitch();
      }
      const subSlot = document.getElementById("live-tac-story-sub-slot");
      if (subSlot && typeof isStoryMode === "function" && isStoryMode() && typeof buildLiveBenchStripHTML === "function" && typeof bindLiveBenchStrip === "function") {
        subSlot.innerHTML = buildLiveBenchStripHTML(st, "queue");
        bindLiveBenchStrip(subSlot, st, "queue", () => {
          refreshLiveSquadAndBenchUI();
        });
      }
      syncLiveTabLabels();
      renderHeaderAndBonds();
      syncLiveModalUserMeta();
    };

    const bindLiveTacPitch = () => {
      const pitchBody = document.getElementById("live-tac-pitch-body");
      if (!pitchBody) return;
      pitchBody.querySelectorAll("[data-slot]").forEach((nodeEl) => {
        nodeEl.addEventListener("click", () => {
          const slotId = nodeEl.getAttribute("data-slot");
          if (!slotId || !state.squad[slotId]) return;
          if (typeof state.storySubPickIdx === "number" && typeof queueStoryInMatchSub === "function") {
            if (queueStoryInMatchSub(st, slotId, state.storySubPickIdx)) {
              state.storySubPickIdx = null;
              state.swapSlotId = null;
              if (typeof playSfx === "function") playSfx("prep_reward");
            }
          } else if (!state.swapSlotId) {
            state.swapSlotId = slotId;
          } else {
            if (state.swapSlotId !== slotId) {
              const tmp = state.squad[state.swapSlotId];
              state.squad[state.swapSlotId] = state.squad[slotId];
              state.squad[slotId] = tmp;
              syncLivePitchNodesFromSquad(false);
              saveActiveRunProgress();
            }
            state.swapSlotId = null;
          }
          refreshLiveSquadAndBenchUI();
        });
      });
    };

    if (tacModal) {
      bindTacticsControls(tacModal, () => {
        syncLivePitchNodesFromSquad(true);
        refreshLiveSquadAndBenchUI();
      });
    }

    const openTacBtn = document.getElementById("btn-open-live-tactics");
    const closeTacBtn = document.getElementById("btn-close-live-tactics");
    const pauseForTactics = () => {
      if (st.finished || state.tournament.pendingWhistleFinish) return;
      hideBondPlayersTooltip();
      st.running = false;
      clearTournamentTimers(true);
      state.swapSlotId = null;
      state.storySubPickIdx = null;
      const minEl = document.getElementById("live-tactics-modal-min");
      if (minEl) minEl.textContent = `${st.minute}'`;
      syncTeamEnergyBarDOM("live-modal", st.minute);
      refreshLiveSquadAndBenchUI();
      setLiveTacTab("tactics");
      if (tacModal) {
        tacModal.classList.add("is-open");
        if (typeof syncGameTopTabsBars === "function") syncGameTopTabsBars(tacModal);
      }
    };
    const resumeFromTactics = () => {
      state.swapSlotId = null;
      state.storySubPickIdx = null;
      hideBondPlayersTooltip();
      if (tacModal) tacModal.classList.remove("is-open");
      if (!st.finished) {
        st.running = true;
        startPitchRafLoop(st);
        startMatchInterval();
      }
    };
    if (openTacBtn) openTacBtn.addEventListener("click", pauseForTactics);
    if (closeTacBtn) closeTacBtn.addEventListener("click", resumeFromTactics);
    if (tacModal) {
      tacModal.addEventListener("click", (e) => {
        if (e.target === tacModal) resumeFromTactics();
      });
    }
  }

  if (!st.finished && st.penalties) {
    attachPenaltyListeners(st);
  }

  const speedBtn = document.getElementById("btn-toggle-speed");
  if (speedBtn) {
    speedBtn.addEventListener("click", () => {
      state.simSpeed = state.simSpeed === 1 ? 2 : state.simSpeed === 2 ? 4 : 1;
      speedBtn.innerHTML = `<span>Vel: ${state.simSpeed}x</span>`;
      if (
        state.simSpeed !== 1 &&
        (state.tournament.pendingClashFinish ||
          state.tournament.pendingBeatFinish ||
          state.tournament.pendingShotFlightFinish ||
          state.tournament.pendingNetFlightFinish)
      ) {
        clearTournamentTimers(true);
      }
      if (st.running && !st.finished && !state.tournament.pendingWhistleFinish) {
        startMatchInterval();
      }
    });
  }

  const hissatsuBtn = document.getElementById("btn-activate-hissatsu-tactic");
  if (hissatsuBtn) {
    hissatsuBtn.addEventListener("click", () => {
      if (typeof activateUserHissatsuTactic === "function") {
        activateUserHissatsuTactic(st);
      }
    });
  }

  const advanceWorldBtn = document.getElementById("btn-advance-world-cup");
  if (advanceWorldBtn) {
    advanceWorldBtn.addEventListener("click", () => {
      advanceToWorldCup();
    });
  }

  const viewResultsBtn = document.getElementById("btn-view-run-results");
  if (viewResultsBtn) {
    viewResultsBtn.addEventListener("click", () => {
      state.tournament.showRunSummary = true;
      renderTournamentScreen();
    });
  }

  const contPreBtn = document.getElementById("btn-continue-preseason");
  if (contPreBtn) {
    contPreBtn.addEventListener("click", () => {
      t.stages = (t.stages || []).filter((s) => !s.isStoryFriendly);
      const pre = state.storyRun?.preseason;
      if (pre && pre.dayIndex >= pre.maxDays && typeof beginStorySerieAFromPreseason === "function") {
        t.stageIndex = 0;
        beginStorySerieAFromPreseason();
      } else if (!pre) {
        if (typeof t._savedStageIdxBeforeFriendly === "number") {
          t.stageIndex = t._savedStageIdxBeforeFriendly;
        } else {
          t.stageIndex = Math.max(0, Math.min(t.stageIndex || 0, Math.max(0, (t.stages?.length || 1) - 1)));
        }
        if (t._savedPrepBeforeFriendly) {
          t.prep = t._savedPrepBeforeFriendly;
          t.prep.phase = "CHOOSE_LOC";
          t.prep.activeTab = "city";
          if (t.prep.storyMgr) {
            t.prep.storyMgr.activeLoc = null;
            t.prep.storyMgr.subLoc = null;
          }
          if (t._pendingFriendlyBreakthrough && typeof spawnProceduralBetaChat === "function") {
            const bt = t._pendingFriendlyBreakthrough;
            t._pendingFriendlyBreakthrough = null;
            spawnProceduralBetaChat(t, "POST_MATCH_BREAKTHROUGH", {
              forceSpawn: true,
              extraCtx: {
                breakthrough: bt,
                lastMatch: { oppName: bt.oppName || "Convidado", breakthroughs: [bt] }
              }
            });
          }
        }
        t._savedPrepBeforeFriendly = null;
        t._savedStageIdxBeforeFriendly = null;
        if (!t.prep && typeof openBetweenMatchPrep === "function") {
          openBetweenMatchPrep(t.stageIndex);
        } else {
          if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
          renderMainScreen();
        }
      } else {
        t.stageIndex = 0;
        renderMainScreen();
      }
    });
  }

  const nextRoundBtn = document.getElementById("btn-next-round");
  if (nextRoundBtn) {
    nextRoundBtn.addEventListener("click", () => {
      const nextSt = t.stages?.[t.stageIndex + 1];
      const worldRestOpt = Boolean(st?.cwcPhase === "PLAY_IN" && nextSt?.cwcPhase === "GROUPS");
      openBetweenMatchPrep(t.stageIndex + 1, worldRestOpt ? { worldFullRest: true } : {});
    });
  }

  bindTournamentBracketModalEvents(st);
}

function renderMainScreen() {
  renderHeaderAndBonds();
  if (state.phase === "menu") {
    renderStartMenuScreen();
  } else if (state.phase === "story_intro" && typeof renderStoryIntroScreen === "function") {
    renderStoryIntroScreen();
  } else if (state.phase === "tournament") {
    renderTournamentScreen();
    saveActiveRunProgress();
  } else {
    renderDraftScreen();
    saveActiveRunProgress();
  }
}

function hideBondPlayersTooltip() {
  const tip = document.getElementById("bond-players-tooltip");
  if (tip) {
    tip.classList.remove("is-open");
    tip._anchorEl = null;
  }
}

function showBondPlayersTooltip(anchorEl, playersRaw) {
  if (!anchorEl || !playersRaw) return;
  let tip = document.getElementById("bond-players-tooltip");
  if (!tip) {
    tip = document.createElement("div");
    tip.id = "bond-players-tooltip";
    tip.className = "bond-players-tooltip";
    document.body.appendChild(tip);
  }
  if (tip.classList.contains("is-open") && tip._anchorEl === anchorEl) {
    hideBondPlayersTooltip();
    return;
  }
  const names = playersRaw.split("||").map((s) => s.trim()).filter(Boolean);
  if (names.length === 0) {
    hideBondPlayersTooltip();
    return;
  }
  tip.innerHTML = `<div class="bond-players-tooltip-names">${names.map((n) => `<span class="bond-players-tooltip-name">${n}</span>`).join("")}</div>`;
  tip.classList.add("is-open");
  tip._anchorEl = anchorEl;

  const rect = anchorEl.getBoundingClientRect();
  const tipRect = tip.getBoundingClientRect();
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  let left = Math.max(10, Math.min(vw - tipRect.width - 10, rect.left + rect.width / 2 - tipRect.width / 2));
  let top = rect.top - tipRect.height - 8;
  if (top < 8) {
    top = Math.min(vh - tipRect.height - 8, rect.bottom + 8);
  }
  tip.style.left = `${Math.round(left)}px`;
  tip.style.top = `${Math.round(top)}px`;
}

function showActiveBuffTooltip(anchorEl) {
  if (!anchorEl) return;
  const title = anchorEl.getAttribute("data-buff-tip-title") || "";
  const stat = anchorEl.getAttribute("data-buff-tip-stat") || "";
  const desc = anchorEl.getAttribute("data-buff-tip-desc") || "";
  if (!title && !desc) return;

  let tip = document.getElementById("bond-players-tooltip");
  if (!tip) {
    tip = document.createElement("div");
    tip.id = "bond-players-tooltip";
    tip.className = "bond-players-tooltip";
    document.body.appendChild(tip);
  }
  if (tip.classList.contains("is-open") && tip._anchorEl === anchorEl) {
    hideBondPlayersTooltip();
    return;
  }
  tip.innerHTML = `
    <div class="buff-tooltip-card">
      <div class="buff-tooltip-title">${title}</div>
      ${stat ? `<div class="buff-tooltip-stat">${stat}</div>` : ""}
      ${desc ? `<div class="buff-tooltip-desc">${desc}</div>` : ""}
    </div>
  `;
  tip.classList.add("is-open");
  tip._anchorEl = anchorEl;

  const rect = anchorEl.getBoundingClientRect();
  const tipRect = tip.getBoundingClientRect();
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const left = Math.max(10, Math.min(vw - tipRect.width - 10, rect.left + rect.width / 2 - tipRect.width / 2));
  let top = rect.top - tipRect.height - 8;
  if (top < 8) {
    top = Math.min(vh - tipRect.height - 8, rect.bottom + 8);
  }
  tip.style.left = `${Math.round(left)}px`;
  tip.style.top = `${Math.round(top)}px`;
}

function renderAll() {
  hideBondPlayersTooltip();
  renderMainScreen();
}

function goToMenu() {
  saveActiveRunProgress();
  clearRankingEscListener();
  if (typeof clearStoryIntroRuntime === "function") clearStoryIntroRuntime();
  clearTournamentTimers(false);
  if (state.spinTimerId) {
    clearTimeout(state.spinTimerId);
    state.spinTimerId = null;
  }
  if (typeof stopRouletteSpinAudio === "function") stopRouletteSpinAudio();
  state.isSpinning = false;
  state.storyLockNotice = false;
  state.phase = "menu";
  state.squad = {};
  state.currentTeam = null;
  state.selectedPlayer = null;
  state.peekField = false;
  state.swapSlotId = null;
  state.swapBenchIdx = null;
  state.usedTeamIds = [];
  state.draftTeamName = null;
  state.storyRun = null;
  state.tournament = createFreshTournamentState();
  renderAll();
}

function updateSettingsBtnIndicator() {
  const btn = document.getElementById("btn-settings");
  if (!btn) return;
  const on = typeof isSfxEnabled === "function" ? isSfxEnabled() : true;
  const icoHTML = typeof buildInazumaSoundSVG === "function" ? buildInazumaSoundSVG(on, "inline-svg-icon topbar-sound-ico") : "";
  btn.innerHTML = `<span class="topbar-btn-inner">${icoHTML}<span class="topbar-btn-txt">${on ? "Som" : "Mudo"}</span></span>`;
  btn.classList.toggle("is-sfx-muted", !on);
}

let _settingsEscHandler = null;
function closeSettingsModal() {
  const existing = document.getElementById("settings-modal");
  if (existing && existing.remove) existing.remove();
  if (_settingsEscHandler && typeof document.removeEventListener === "function") {
    document.removeEventListener("keydown", _settingsEscHandler);
    _settingsEscHandler = null;
  }
}

function openSettingsModal() {
  closeSettingsModal();
  const cfg = typeof getSfxSettings === "function" ? getSfxSettings() : { enabled: true, volume: 0.65 };
  const pct = Math.round((cfg.volume ?? 0.65) * 100);

  const backdrop = document.createElement("div");
  backdrop.id = "settings-modal";
  backdrop.className = "settings-modal-backdrop";
  backdrop.innerHTML = `
    <div class="settings-modal-card" role="dialog" aria-modal="true" aria-label="Configurações do Jogo">
      <div class="settings-modal-head">
        <strong class="ie-inline-title">${typeof buildInazumaGearSVG === "function" ? buildInazumaGearSVG("inline-svg-icon") : ""} Configurações</strong>
        <button type="button" class="settings-close-x" id="btn-close-settings-x" aria-label="Fechar">✕</button>
      </div>
      <div class="settings-modal-body">
        <div class="settings-row">
          <div class="settings-row-info">
            <strong>Efeitos Sonoros (SFX)</strong>
            <small>Apito, chutes, super técnicas, gols, pênaltis e mensagens do InaZap</small>
          </div>
          <label class="settings-switch">
            <input type="checkbox" id="cfg-sfx-enabled" ${cfg.enabled ? "checked" : ""} />
            <span class="settings-switch-track"></span>
          </label>
        </div>

        <div class="settings-row is-column">
          <div class="settings-row-head">
            <strong>Volume dos Efeitos</strong>
            <span id="cfg-sfx-vol-label">${pct}%</span>
          </div>
          <input type="range" id="cfg-sfx-volume" class="settings-slider" min="0" max="100" step="5" value="${pct}" ${!cfg.enabled ? "disabled" : ""} />
        </div>
      </div>
      <div class="settings-modal-foot">
        <button type="button" class="ie-cmd-btn ie-cmd-gold" id="btn-sfx-test">
          <span class="btn-inline-flex">${typeof uiAssetIconHTML === "function" ? uiAssetIconHTML("whistleIcon", "", "inline-ui-icon") : ""} Testar Som</span>
        </button>
        <button type="button" class="ie-cmd-btn ie-cmd-green" id="btn-close-settings">
          <span>Fechar</span>
        </button>
      </div>
    </div>
  `;

  document.body.appendChild(backdrop);

  const enabledChk = document.getElementById("cfg-sfx-enabled");
  const volSlider = document.getElementById("cfg-sfx-volume");
  const volLabel = document.getElementById("cfg-sfx-vol-label");

  if (enabledChk) {
    enabledChk.addEventListener("change", () => {
      const nextOn = Boolean(enabledChk.checked);
      if (volSlider) volSlider.disabled = !nextOn;
      if (typeof setSfxSettings === "function") setSfxSettings({ enabled: nextOn });
      if (nextOn) {
        if (typeof unlockSfxAudio === "function") unlockSfxAudio();
        if (typeof playSfx === "function") playSfx("prep_reward", { force: true });
      }
    });
  }

  if (volSlider) {
    volSlider.addEventListener("input", () => {
      const v = Number(volSlider.value) || 0;
      if (volLabel) volLabel.textContent = `${v}%`;
      if (typeof setSfxSettings === "function") setSfxSettings({ volume: v / 100 });
    });
  }

  const testBtn = document.getElementById("btn-sfx-test");
  if (testBtn) {
    testBtn.addEventListener("click", () => {
      if (enabledChk && !enabledChk.checked) {
        enabledChk.checked = true;
        if (volSlider) volSlider.disabled = false;
        if (typeof setSfxSettings === "function") setSfxSettings({ enabled: true });
      }
      if (typeof unlockSfxAudio === "function") unlockSfxAudio();
      if (typeof playSfx === "function") playSfx("goal", { force: true });
    });
  }

  const closeX = document.getElementById("btn-close-settings-x");
  const closeBtn = document.getElementById("btn-close-settings");
  if (closeX) closeX.addEventListener("click", closeSettingsModal);
  if (closeBtn) closeBtn.addEventListener("click", closeSettingsModal);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeSettingsModal();
  });

  _settingsEscHandler = (e) => {
    if (e.key === "Escape") closeSettingsModal();
  };
  document.addEventListener("keydown", _settingsEscHandler);
}

function init() {
  const topLogo = document.getElementById("topbar-logo-img");
  if (topLogo && UI.ieLogo) {
    topLogo.src = UI.ieLogo;
  }
  const topEmblem = document.getElementById("topbar-emblem");
  const activeTopEmb = typeof getActiveUserEmblem === "function" ? getActiveUserEmblem() : UI.raimonEmblem;
  if (topEmblem && topEmblem.tagName === "IMG" && activeTopEmb) {
    topEmblem.src = activeTopEmb;
  }

  updateSettingsBtnIndicator();
  const settingsBtn = document.getElementById("btn-settings");
  if (settingsBtn) {
    settingsBtn.addEventListener("click", () => openSettingsModal());
  }

  const resetBtn = document.getElementById("btn-reset");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => goToMenu());
  }

  const autoBtn = document.getElementById("btn-auto-draft");
  if (autoBtn) {
    autoBtn.addEventListener("click", () => {
      clearTournamentTimers(false);
      if (state.spinTimerId) {
        clearTimeout(state.spinTimerId);
        state.spinTimerId = null;
      }
      if (typeof stopRouletteSpinAudio === "function") stopRouletteSpinAudio();
      const wasDraft = state.phase === "draft";
      state.isSpinning = false;
      state.phase = "draft";
      state.tournament = createFreshTournamentState();
      if (!wasDraft) {
        state.squad = {};
        state.usedTeamIds = [];
        state.rerollsLeft = state.hideOvrBeforePick ? 0 : 3;
      }
      const openSlots = getOpenSlots();
      const pickedIds = getPickedPlayerIds();
      const pickedFulls = getPickedFullNames();
      openSlots.forEach((slot) => {
        const candidates = [];
        DB.teams.forEach((t) => {
          t.players.forEach((p) => {
            const fnKey = (p.fullName || p.name || "").trim().toLowerCase();
            if (!pickedIds.has(p.id) && !(fnKey && pickedFulls.has(fnKey)) && playerMatchesRole(p, slot.role)) {
              candidates.push(cloneFreshPlayerForSquad(p, t, 1));
            }
          });
        });
        if (candidates.length === 0) {
          DB.teams.forEach((t) => {
            t.players.forEach((p) => {
              const fnKey = (p.fullName || p.name || "").trim().toLowerCase();
              if (!pickedIds.has(p.id) && !(fnKey && pickedFulls.has(fnKey))) {
                candidates.push(cloneFreshPlayerForSquad(p, t, 1));
              }
            });
          });
        }
        if (candidates.length > 0) {
          const pick = candidates[Math.floor(Math.random() * candidates.length)];
          state.squad[slot.id] = pick;
          pickedIds.add(pick.id);
          const fnKey = (pick.fullName || pick.name || "").trim().toLowerCase();
          if (fnKey) pickedFulls.add(fnKey);
        }
      });
      state.selectedPlayer = null;
      state.peekField = false;
      state.swapSlotId = null;
      renderAll();
    });
  }

  document.addEventListener("click", (e) => {
    if (typeof unlockSfxAudio === "function") unlockSfxAudio();
    const uiTrigger = e.target?.closest?.(".ie-cmd-btn, .prep-loc-pin, .wpp-reply-option, .wpp-thread-row, .prep-map-chat-fab");
    if (uiTrigger && uiTrigger.id !== "btn-sfx-test" && typeof playSfx === "function") {
      playSfx("ui_click");
    }
    const buffChip = e.target.closest("[data-buff-tip-title]");
    if (buffChip) {
      e.stopPropagation();
      showActiveBuffTooltip(buffChip);
      return;
    }
    const synToggle = e.target.closest("[data-toggle-synergies]");
    if (synToggle) {
      e.stopPropagation();
      state.synergiesExpanded = !state.synergiesExpanded;
      const hdr = synToggle.closest("#pitch-synergies-header");
      if (hdr) {
        hdr.classList.toggle("is-expanded", Boolean(state.synergiesExpanded));
        hdr.classList.toggle("is-collapsed", !state.synergiesExpanded);
      }
      synToggle.setAttribute("aria-expanded", state.synergiesExpanded ? "true" : "false");
      const chev = synToggle.querySelector(".pitch-syn-chev");
      if (chev) chev.textContent = state.synergiesExpanded ? "▴" : "▾";
      return;
    }
    const chip = e.target.closest("[data-bond-players]");
    if (chip) {
      e.stopPropagation();
      showBondPlayersTooltip(chip, chip.getAttribute("data-bond-players"));
      return;
    }
    if (!e.target.closest("#bond-players-tooltip")) {
      hideBondPlayersTooltip();
    }
  });

  window.addEventListener("pagehide", () => saveActiveRunProgress());

  renderAll();
}

document.addEventListener("DOMContentLoaded", init);

function initInazumaTouchTooltipsOnce() {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  if (window._ieTouchTipsBound) return;
  window._ieTouchTipsBound = true;
  let hideTimer = null;

  const getBar = () => {
    let el = document.getElementById("ie-touch-tip-bar");
    if (!el && document.body) {
      el = document.createElement("div");
      el.id = "ie-touch-tip-bar";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    return el;
  };

  const hideBar = () => {
    const el = document.getElementById("ie-touch-tip-bar");
    if (el) el.classList.remove("is-visible");
    if (hideTimer) {
      clearTimeout(hideTimer);
      hideTimer = null;
    }
  };

  document.addEventListener("pointerdown", (ev) => {
    if (!ev || ev.pointerType !== "touch") return;
    const target = ev.target && typeof ev.target.closest === "function" ? ev.target.closest("[data-tip]") : null;
    const text = target ? String(target.getAttribute("data-tip") || "").trim() : "";
    if (!text) {
      hideBar();
      return;
    }
    const bar = getBar();
    if (!bar) return;
    bar.textContent = text;
    bar.classList.add("is-visible");
    if (hideTimer) clearTimeout(hideTimer);
    hideTimer = setTimeout(hideBar, 3200);
  }, { passive: true });

  window.addEventListener("scroll", hideBar, { passive: true });
  document.addEventListener("keydown", (ev) => {
    if (ev && ev.key === "Escape") hideBar();
  });
}
