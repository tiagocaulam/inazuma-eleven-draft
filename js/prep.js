// ============================================================================
// PREPARAÇÃO ENTRE PARTIDAS: LOCAIS DE INAZUMA + ROLETA + BOOSTS REAIS
// ============================================================================
const PREP_SVG_SUN = `<svg class="prep-inline-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4" fill="#fde047" stroke="#facc15"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" stroke="#fde047"/></svg>`;
const PREP_SVG_MOON = `<svg class="prep-inline-svg" viewBox="0 0 24 24" fill="#fef08a" stroke="#fde047" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
const PREP_SVG_LOCK = `<svg class="prep-inline-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2" fill="rgba(250,204,21,0.18)"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`;

function prepAssetIconHTML(src, alt = "") {
  return src ? `<img class="prep-inline-asset" src="${src}" alt="${alt}" />` : "";
}

function getPrepEquippedItemContext() {
  const itemIds = new Set();
  const equippedPlayers = new Set();
  const elemCounts = {};
  Object.values(state?.squad || {}).forEach((p) => {
    if (!p) return;
    if (p.element) elemCounts[p.element] = (elemCounts[p.element] || 0) + 1;
    if (Array.isArray(p.equippedItems) && p.equippedItems.length > 0) {
      equippedPlayers.add(p.id || p.name);
      p.equippedItems.forEach((it) => {
        if (it?.id) itemIds.add(it.id);
      });
    }
  });
  return { itemIds, equippedPlayerCount: equippedPlayers.size, elemCounts };
}

function getPrepScopeLabel(ev) {
  if (!ev) return "";
  if (ev.scopeLabel) return ev.scopeLabel;
  if (ev.kind === "PASSIVE_DOUBLE_EVENT") return "Permanente • Cidade";
  if (ev.kind === "PASSIVE_LATE_RESIST") return "Permanente • 75'+";
  if (ev.kind === "STREET_5V5") return "5 Titulares";
  if (ev.kind === "ENERGY_DRINK" || ev.kind === "RAMEN_FEAST") return "Elenco Todo";
  if (ev.kind === "REST_ACTIVE") {
    if (ev.restMode === "TACTICAL") return "Energia + Elenco";
    if (ev.restMode === "SNACK") return "Próxima Partida";
    if (ev.restMode === "BOND") return "Energia + Sintonia";
    return "Energia do Time";
  }
  if (ev.kind === "SYNERGY_PICK") return "2 ou 3 Titulares";
  if (ev.kind === "ELEM_BOOST_PICK") return "Mesmo Elemento";
  if (ev.kind === "KESHIN_PICK" || ev.kind === "EVO_PICK") return "1 Titular";
  if (ev.kind === "COLLECTIVE") {
    const roles = ev.applyRoles || [];
    if (roles.length === 1 && roles[0] === "MF") return "Todos os Meias";
    if (roles.length === 1 && roles[0] === "FW") return "Todos os Atacantes";
    if (roles.length === 2 && roles.includes("DF") && roles.includes("GK")) return "Goleiro & Zaga";
    return "Elenco Todo";
  }
  if (ev.kind === "ITEM_PICK") {
    const r = ev.targetRoles || [];
    if (r.length === 1 && r[0] === "GK") return "Goleiro";
    if (r.length === 1 && r[0] === "DF") return "1 Zagueiro";
    if (r.length === 2 && r.includes("FW") && r.includes("MF")) return "1 ATQ ou MEI";
    if (r.length === 2 && r.includes("MF") && r.includes("DF")) return "1 MEI ou DEF";
    if (r.length === 3 && !r.includes("GK")) return "1 Jogador de Linha";
    return "1 Titular";
  }
  if (ev.kind === "SCALABLE_BUFF") {
    const map = {
      efficiencyLvl: "Na Cidade",
      restLvl: "Dormitório & Intervalo",
      recoveryLvl: "Entre Partidas",
      enduranceLvl: "Em Campo",
      wingExplosionLvl: "ATQ & MEI",
      midSynergyLvl: "Meias & Química",
      defBlockLvl: "Goleiro & Zaga",
      hissatsuMasteryLvl: "Super Técnicas",
      xpSpiritLvl: "Pós-Partida",
      passBypassLvl: "Passes em Campo",
      counterShotLvl: "Defesa / Contra-Chute",
      dribbleEdgeLvl: "Dribles 1x1",
      pressStealLvl: "Marcação & Roubo",
      chainCoopLvl: "Chain & Co-op",
      gkReflexLvl: "Goleiro",
      keshinSurgeLvl: "Keshin & Supremas"
    };
    return map[ev.buffKey] || "Elenco Todo";
  }
  return "";
}

function getPrepChoiceComboHTML(ev) {
  if (!ev) return "";
  const { itemIds, equippedPlayerCount } = getPrepEquippedItemContext();
  if (ev.id === "shoes_legend") {
    const ready = itemIds.has("glove_legend");
    return ready
      ? `<div class="prep-choice-combo is-combo-ready"><strong>Combo pronto!</strong> Você já tem Luvas Lendárias (+65 Poder • +8% Quím)</div>`
      : `<div class="prep-choice-combo"><strong>Sinergia:</strong> combine com <em>Luvas Lendárias</em> para +65 Poder e +8% Química.</div>`;
  }
  if (ev.id === "glove_legend") {
    const hasShoes = itemIds.has("shoes_legend");
    const hasSpike = itemIds.has("spike_block");
    if (hasShoes && hasSpike) {
      return `<div class="prep-choice-combo is-combo-ready"><strong>Combo duplo pronto!</strong> Ativa Conjunto Lendário (+65) e Muralha (+55)!</div>`;
    }
    if (hasShoes) {
      return `<div class="prep-choice-combo is-combo-ready"><strong>Combo pronto!</strong> Você já tem Chuteiras Lendárias (+65 Poder • +8% Quím)</div>`;
    }
    if (hasSpike) {
      return `<div class="prep-choice-combo is-combo-ready"><strong>Combo pronto!</strong> Você já tem Travas de Bloqueio (+55 Poder • +6% Quím)</div>`;
    }
    return `<div class="prep-choice-combo"><strong>Sinergia:</strong> comba com <em>Chuteiras Lendárias</em> (+65) e <em>Travas de Bloqueio</em> (+55).</div>`;
  }
  if (ev.id === "spike_block") {
    const hasGlove = itemIds.has("glove_legend");
    const hasTower = itemIds.has("raimon_keeper_gloves");
    if (hasGlove && hasTower) {
      return `<div class="prep-choice-combo is-combo-ready"><strong>Combo duplo pronto!</strong> Ativa Muralha Impenetrável (+55) e Guardião da Torre (+55)!</div>`;
    }
    if (hasGlove) {
      return `<div class="prep-choice-combo is-combo-ready"><strong>Combo pronto!</strong> Você já tem Luvas Lendárias (+55 Poder • +6% Quím)</div>`;
    }
    if (hasTower) {
      return `<div class="prep-choice-combo is-combo-ready"><strong>Combo pronto!</strong> Você já tem Luvas da Torre de Aço (+55 Poder • +6% Quím)</div>`;
    }
    return `<div class="prep-choice-combo"><strong>Sinergia:</strong> combine com <em>Luvas Lendárias</em> ou <em>Luvas da Torre de Aço</em> (+55 Poder • +6% Quím).</div>`;
  }
  if (ev.id === "shoes_thunder") {
    const hasTempest = itemIds.has("captain_armband") || itemIds.has("elem_crest_boost");
    const hasBrain = itemIds.has("tactical_visor");
    if (hasTempest && hasBrain) {
      return `<div class="prep-choice-combo is-combo-ready"><strong>Combo duplo pronto!</strong> Ativa Tempestade Relâmpago (+50) e Cérebro do Time (+55)!</div>`;
    }
    if (hasTempest) {
      return `<div class="prep-choice-combo is-combo-ready"><strong>Combo pronto!</strong> Ativa Tempestade Relâmpago (+50 Poder • +6% Quím)</div>`;
    }
    if (hasBrain) {
      return `<div class="prep-choice-combo is-combo-ready"><strong>Combo pronto!</strong> Você já tem Óculos Táticos (+55 Poder • +7% Quím)</div>`;
    }
    return `<div class="prep-choice-combo"><strong>Sinergia:</strong> comba com <em>Braçadeira</em>, <em>Insígnia</em> (+50) ou <em>Óculos Táticos</em> (+55).</div>`;
  }
  if (ev.id === "captain_armband") {
    const hasThunder = itemIds.has("shoes_thunder");
    const hasVisor = itemIds.has("tactical_visor");
    if (hasThunder && hasVisor) {
      return `<div class="prep-choice-combo is-combo-ready"><strong>Combo duplo pronto!</strong> Ativa Tempestade Relâmpago (+50) e Cérebro do Time (+55)!</div>`;
    }
    if (hasThunder) {
      return `<div class="prep-choice-combo is-combo-ready"><strong>Combo pronto!</strong> Você já tem Chuteiras do Trovão (+50 Poder • +6% Quím)</div>`;
    }
    if (hasVisor) {
      return `<div class="prep-choice-combo is-combo-ready"><strong>Combo pronto!</strong> Você já tem Óculos Táticos (+55 Poder • +7% Quím)</div>`;
    }
    return `<div class="prep-choice-combo"><strong>Sinergia:</strong> combine com <em>Chuteiras do Trovão</em> (+50) ou <em>Óculos Táticos</em> (+55).</div>`;
  }
  if (ev.id === "elem_crest_boost") {
    const ready = itemIds.has("shoes_thunder");
    return ready
      ? `<div class="prep-choice-combo is-combo-ready"><strong>Combo pronto!</strong> Comba com Chuteiras do Trovão (+50 Poder) + Domínio Elemental (3+ iguais).</div>`
      : `<div class="prep-choice-combo"><strong>Sinergia:</strong> com 3+ titulares do mesmo elemento ativa <em>Domínio Elemental</em> (+14 Poder/jogador).</div>`;
  }
  if (ev.id === "tactical_visor") {
    const ready = itemIds.has("captain_armband") || itemIds.has("shoes_thunder");
    return ready
      ? `<div class="prep-choice-combo is-combo-ready"><strong>Combo pronto!</strong> Ativa Cérebro do Time (+55 Poder • +7% Quím)</div>`
      : `<div class="prep-choice-combo"><strong>Sinergia:</strong> combine com <em>Braçadeira Dourada</em> ou <em>Chuteiras do Trovão</em> para +55 Poder e +7% Quím.</div>`;
  }
  if (ev.id === "raimon_keeper_gloves") {
    const ready = itemIds.has("spike_block") || itemIds.has("keshin_charm");
    return ready
      ? `<div class="prep-choice-combo is-combo-ready"><strong>Combo pronto!</strong> Ativa Guardião da Torre (+55 Poder • +6% Quím)</div>`
      : `<div class="prep-choice-combo"><strong>Sinergia:</strong> combine com <em>Travas de Bloqueio</em> ou <em>Amuleto Keshin</em> para +55 Poder e +6% Quím.</div>`;
  }
  if (ev.id === "keshin_charm") {
    const ready = itemIds.has("raimon_keeper_gloves");
    return ready
      ? `<div class="prep-choice-combo is-combo-ready"><strong>Combo pronto!</strong> Você já tem Luvas da Torre de Aço (+55 Poder • +6% Quím)</div>`
      : `<div class="prep-choice-combo"><strong>Sinergia:</strong> combine com <em>Luvas da Torre de Aço</em> para ativar Guardião da Torre (+55 Poder • +6% Quím).</div>`;
  }
  if (ev.id === "lucky_amulet") {
    const ready = itemIds.has("misanga_friend");
    return ready
      ? `<div class="prep-choice-combo is-combo-ready"><strong>Combo pronto!</strong> Você já tem Pulseira da Amizade (+50 Poder • +8% Quím)</div>`
      : `<div class="prep-choice-combo"><strong>Sinergia:</strong> combine com <em>Pulseira da Amizade</em> para ativar Vínculo Inazuma (+50 Poder • +8% Quím).</div>`;
  }
  if (ev.id === "misanga_friend") {
    const hasLucky = itemIds.has("lucky_amulet");
    const nextCnt = Math.min(10, equippedPlayerCount + 1);
    if (hasLucky) {
      return `<div class="prep-choice-combo is-combo-ready"><strong>Combo pronto!</strong> Ativa Vínculo Inazuma (+50 Poder • +8% Quím) + Arsenal (${nextCnt}/10)!</div>`;
    }
    return equippedPlayerCount >= 2
      ? `<div class="prep-choice-combo is-combo-ready"><strong>Arsenal ativo!</strong> ${nextCnt} jogadores equipados (+${nextCnt * 14} Poder coletivo). Comba com <em>Talismã da Fortuna</em>!</div>`
      : `<div class="prep-choice-combo"><strong>Sinergia:</strong> comba com <em>Talismã da Fortuna</em> (+50 Poder • +8% Quím) e soma ao <em>Arsenal</em> (${equippedPlayerCount}/3).</div>`;
  }
  return "";
}

function getPrepBuffPill(ev) {
  if (!ev) return "";
  if (ev.shortDesc) return ev.shortDesc;
  if (ev.kind === "PASSIVE_DOUBLE_EVENT") return `<span class="b-tech">4 Ações/Rodada</span> • <span class="b-chem">-3% Custo · 4ª Ação 50% OFF</span>`;
  if (ev.kind === "PASSIVE_LATE_RESIST") return `<span class="b-chem">-50% Desgaste (75'+)</span>`;
  if (ev.kind === "STREET_5V5") return `<span class="b-lvl">+95 a 115 XP</span> • <span class="b-tech">Recruta Craque</span>`;
  if (ev.id === "shoes_legend") return `<span class="b-lvl">+1 Nv</span> • <span class="b-pwr">+5 FOR / +5 VEL</span> • <span class="b-pwr">+26 Poder</span>`;
  if (ev.id === "glove_legend") return `<span class="b-lvl">+1 Nv</span> • <span class="b-pwr">+6 DEF / +4 FIS</span> • <span class="b-pwr">+28 Poder</span>`;
  if (ev.id === "shoes_thunder") return `<span class="b-lvl">+1 Nv</span> • <span class="b-chem">+8 VEL / +3 TEC</span> • <span class="b-pwr">+22 Poder</span>`;
  if (ev.id === "spike_block") return `<span class="b-lvl">+1 Nv</span> • <span class="b-pwr">+5 DEF / +5 FIS</span> • <span class="b-pwr">+24 Poder</span>`;
  if (ev.id === "captain_armband") return `<span class="b-lvl">+1 Nv</span> • <span class="b-tech">+4 FOR / +3 TEC / +3 FIS</span> • <span class="b-chem">+6% Quím</span>`;
  if (ev.id === "misanga_friend") return `<span class="b-lvl">+1 Nv</span> • <span class="b-tech">+4 TEC / +4 FIS / +2 VEL</span> • <span class="b-chem">+8% Quím</span>`;
  if (ev.id === "tactical_visor") return `<span class="b-lvl">+1 Nv</span> • <span class="b-tech">+6 TEC / +2 VEL</span> • <span class="b-chem">-16% Intercep.</span>`;
  if (ev.id === "raimon_keeper_gloves") return `<span class="b-lvl">+1 Nv</span> • <span class="b-pwr">+5 DEF / +4 FIS</span> • <span class="b-chem">-15% Gasto GK</span>`;
  if (ev.id === "keshin_charm") return `<span class="b-lvl">+1 Nv</span> • <span class="b-tech">Keshin +45% / -20% Custo</span> • <span class="b-pwr">+24 Poder</span>`;
  if (ev.id === "lucky_amulet") return `<span class="b-lvl">+1 Nv</span> • <span class="b-lvl">+20% XP Jogo</span> • <span class="b-chem">+6% Quím</span>`;
  if (ev.id === "hibiki_ramen") return `<span class="b-chem">+25% Energia</span> • <span class="b-lvl">+35 XP</span> • <span class="b-tech">+Sintonia &amp; +4% Quím</span>`;
  if (ev.id === "elem_crest_boost") return `<span class="b-lvl">+125 XP</span> • <span class="b-pwr">+12 Poder</span> <span class="b-tech">(por titular igual)</span>`;
  if (ev.id === "elem_resonance_tome") return `<span class="b-lvl">+145 XP (Todos)</span> • <span class="b-chem">+6% Quím</span> • <span class="b-pwr">Links +</span>`;
  if (ev.id === "secret_hissatsu_mastery") return `<span class="b-lvl">+1 Nv (+65 XP Elenco)</span> • <span class="b-tech">Técnica Suprema</span> • <span class="b-pwr">+22 Poder</span>`;
  if (ev.kind === "KESHIN_PICK") return `<span class="b-lvl">+1 Nv (+65 XP Elenco)</span> • <span class="b-tech">Ativa 1x/Jogo</span> • <span class="b-pwr">+10% Chance Duelos (Aura)</span>`;
  if (ev.kind === "EVO_PICK") return `<span class="b-lvl">+${ev.levelGain || 1} Nv (+65 XP Elenco)</span> • <span class="b-tech">Evolui Técnica</span> • <span class="b-pwr">+${ev.indivPower || 16} Poder</span>`;
  if (ev.id === "river_xp") return `<span class="b-lvl">+105 XP (Todos)</span> • <span class="b-chem">+4% Quím</span> • <span class="b-pwr">+26 Poder</span>`;
  if (ev.id === "river_tactics") return `<span class="b-lvl">+135 XP (Meias)</span> • <span class="b-chem">+8% Quím</span> • <span class="b-pwr">+18 Poder</span>`;
  if (ev.id === "river_shot") return `<span class="b-lvl">+135 XP (ATQ)</span> • <span class="b-pwr">+14 Poder/ATQ</span> • <span class="b-pwr">+18 Time</span>`;
  if (ev.id === "river_defense") return `<span class="b-lvl">+135 XP (DEF/GOL)</span> • <span class="b-chem">+5% Quím</span> • <span class="b-pwr">+14 Poder/DEF</span>`;
  if (ev.id === "river_synergy_train") return `<span class="b-lvl">+105 XP (Todos)</span> • <span class="b-tech">+22 Sintonia</span> • <span class="b-chem">+5% Quím</span>`;
  if (ev.kind === "SCALABLE_BUFF") {
    const curLvl = state.tournament?.prepBonuses?.[ev.buffKey] || 0;
    const nextLvl = Math.min(ev.maxLevel || 3, curLvl + 1);
    if (ev.buffKey === "efficiencyLvl") {
      const nextD = [0, 4, 7, 10][nextLvl] || 10;
      return `<span class="b-chem">-${nextD}% Custo na Cidade</span>`;
    }
    if (ev.buffKey === "restLvl") {
      return `<span class="b-chem">Sono +${45 + nextLvl * 7}%</span> • <span class="b-lvl">Tática +${35 + nextLvl * 10} XP</span> • <span class="b-lvl">+${nextLvl * 4}% Intervalo</span>`;
    }
    if (ev.buffKey === "recoveryLvl") {
      const bonusR = nextLvl * 5;
      return `<span class="b-chem">+${bonusR}% Energia entre Partidas</span>`;
    }
    if (ev.buffKey === "enduranceLvl") {
      const nextP = [0, 8, 15, 22][nextLvl] || 22;
      return `<span class="b-chem">-${nextP}% Gasto em Campo</span>`;
    }
    if (ev.buffKey === "wingExplosionLvl") {
      return `<span class="b-pwr">+${nextLvl * 2} VEL &amp; FOR</span>`;
    }
    if (ev.buffKey === "midSynergyLvl") {
      return `<span class="b-tech">+${nextLvl * 2} TEC</span> • <span class="b-chem">+4% Quím</span>`;
    }
    if (ev.buffKey === "defBlockLvl") {
      return `<span class="b-pwr">+${nextLvl * 2} DEF &amp; FIS</span>`;
    }
    if (ev.buffKey === "hissatsuMasteryLvl") {
      const pct = [0, 2, 4, 5][nextLvl] || 5;
      return `<span class="b-pwr">+${pct}% Chance em Técnicas</span>`;
    }
    if (ev.buffKey === "xpSpiritLvl") {
      const nextP = [0, 12, 24, 36][nextLvl] || 36;
      return `<span class="b-lvl">+${nextP}% XP Pós-Jogo</span>`;
    }
    if (ev.buffKey === "passBypassLvl") {
      const nextP = [0, 15, 28, 40][nextLvl] || 40;
      return `<span class="b-chem">-${nextP}% Interceptações</span>`;
    }
    if (ev.buffKey === "counterShotLvl") {
      const nextP = [0, 12, 24, 35][nextLvl] || 35;
      const nextFPct = [0, 3, 6, 9][nextLvl] || 9;
      return `<span class="b-tech">+${nextP}% Ativação</span> • <span class="b-pwr">+${nextFPct}% Chance</span>`;
    }
    if (ev.buffKey === "dribbleEdgeLvl") {
      const pct = [0, 3, 5, 8][nextLvl] || 8;
      return `<span class="b-pwr">+${pct}% Chance Drible (+2% Corredor)</span>`;
    }
    if (ev.buffKey === "pressStealLvl") {
      const pct = [0, 3, 6, 9][nextLvl] || 9;
      const intPct = [0, 12, 24, 35][nextLvl] || 35;
      return `<span class="b-pwr">+${pct}% Desarme</span> • <span class="b-chem">+${intPct}% Intercep.</span>`;
    }
    if (ev.buffKey === "chainCoopLvl") {
      const chPct = [0, 10, 20, 30][nextLvl] || 30;
      const coopPct = [0, 15, 30, 45][nextLvl] || 45;
      return `<span class="b-tech">+${chPct}% Chain Shot</span> • <span class="b-pwr">+${coopPct}% Co-op</span>`;
    }
    if (ev.buffKey === "gkReflexLvl") {
      const gkPct = [0, 3, 6, 10][nextLvl] || 10;
      const crossPct = [0, 5, 10, 15][nextLvl] || 15;
      return `<span class="b-pwr">+${gkPct}% Defesa GK</span> • <span class="b-chem">+${crossPct}% Saída Alta</span>`;
    }
    if (ev.buffKey === "keshinSurgeLvl") {
      const wakePct = [0, 25, 50, 75][nextLvl] || 75;
      const costPct = [0, 15, 28, 40][nextLvl] || 40;
      return `<span class="b-tech">+${wakePct}% Despertar</span> • <span class="b-chem">-${costPct}% Custo Keshin</span>`;
    }
  }
  if (ev.kind === "REST_ACTIVE") {
    if (ev.restMode === "TACTICAL") {
      return `<span class="b-chem">+${ev.energyGain || 25}% Energia</span> • <span class="b-lvl">+${ev.xpGain || 35} XP (Todos)</span>`;
    }
    if (ev.restMode === "SNACK") {
      return `<span class="b-chem">+${ev.energyGain || 30}% Energia</span> • <span class="b-tech">-20% Gasto no Jogo</span>`;
    }
    return `<span class="b-chem">+${ev.energyGain || 45}% Energia</span>`;
  }
  if (ev.kind === "ENERGY_DRINK") return `<span class="b-chem">+${ev.energyGain || 40}% Energia</span> • <span class="b-pwr">+${ev.teamPower || 12} Poder</span>`;
  if (ev.levelGain && ev.indivPower) return `<span class="b-lvl">+${ev.levelGain} Nv</span> • <span class="b-pwr">+${ev.indivPower} Poder</span>`;
  if (ev.levelGain) return `<span class="b-lvl">+${ev.levelGain} Nível(is)</span>`;
  if (ev.teamPower) return `<span class="b-pwr">+${ev.teamPower} Poder</span>`;
  return ev.summary || "";
}

function getPrepChoiceSummary(ev) {
  if (!ev) return "";
  if (ev.kind === "SCALABLE_BUFF") {
    const curLvl = state.tournament?.prepBonuses?.[ev.buffKey] || 0;
    const nextLvl = Math.min(ev.maxLevel || 3, curLvl + 1);
    if (ev.buffKey === "efficiencyLvl") {
      const nextD = [0, 4, 7, 10][nextLvl] || 10;
      return `Deixa todas as visitas na cidade mais baratas em energia (<span class="b-chem">-${nextD}%</span>), permitindo treinar mais antes de cada jogo.`;
    }
    if (ev.buffKey === "restLvl") {
      return `Melhora o descanso gratuito no Dormitório (<span class="b-chem">Sono +${45 + nextLvl * 7}%</span> e <span class="b-lvl">Tática +${35 + nextLvl * 10} XP</span>) e recupera <span class="b-lvl">+${nextLvl * 4}% de fôlego</span> no intervalo das partidas.`;
    }
    if (ev.buffKey === "recoveryLvl") {
      return `Aumenta a recuperação passiva do elenco entre as partidas para <span class="b-chem">+${20 + nextLvl * 5}% de Energia</span> automáticos antes de cada rodada.`;
    }
    if (ev.buffKey === "enduranceLvl") {
      const nextP = [0, 8, 15, 22][nextLvl] || 22;
      return `Economiza <span class="b-chem">${nextP}% de energia</span> durante a partida inteira, seus titulares usam mais Super Técnicas antes de cansar.`;
    }
    if (ev.buffKey === "wingExplosionLvl") {
      return `Deixa Atacantes e Meias mais rápidos nas arrancadas e com finalizações mais pesadas (<span class="b-pwr">+${nextLvl * 2} VEL e FOR</span> permanentes).`;
    }
    if (ev.buffKey === "midSynergyLvl") {
      return `Melhora o controle de bola, passes e dribles dos Meias (<span class="b-tech">+${nextLvl * 2} TEC</span>) e fortalece o entrosamento do elenco (<span class="b-chem">+4% Química</span>).`;
    }
    if (ev.buffKey === "defBlockLvl") {
      return `Deixa Goleiro e Zagueiros mais difíceis de superar nos duelos e mais resistentes ao cansaço (<span class="b-pwr">+${nextLvl * 2} DEF e FIS</span>).`;
    }
    if (ev.buffKey === "hissatsuMasteryLvl") {
      const pct = [0, 2, 4, 5][nextLvl] || 5;
      return `Aumenta o poder das suas Super Técnicas, dando <span class="b-pwr">+${pct}% de chance</span> de vencer duelos de chute, drible e defesa.`;
    }
    if (ev.buffKey === "xpSpiritLvl") {
      const nextP = [0, 12, 24, 36][nextLvl] || 36;
      return `Acelera a evolução do elenco inteiro multiplicando em <span class="b-lvl">+${nextP}% o XP</span> ganho após cada partida oficial.`;
    }
    if (ev.buffKey === "passBypassLvl") {
      const nextP = [0, 15, 28, 40][nextLvl] || 40;
      return `Faz seus passes atravessarem a marcação com mais segurança, reduzindo em <span class="b-chem">${nextP}%</span> as interceptações do rival.`;
    }
    if (ev.buffKey === "counterShotLvl") {
      const nextP = [0, 12, 24, 35][nextLvl] || 35;
      const nextFPct = [0, 3, 6, 9][nextLvl] || 9;
      return `Quando um defensor entra na trajetória do chute rival, ativa Contra-Chute com <span class="b-tech">+${nextP}% frequência</span> e <span class="b-pwr">+${nextFPct}% chance de vencer</span>.`;
    }
    if (ev.buffKey === "dribbleEdgeLvl") {
      const pct = [0, 3, 5, 8][nextLvl] || 8;
      return `Aumenta em <span class="b-pwr">+${pct}% a chance</span> de passar pelo marcador no 1x1, com <span class="b-tech">+2% extra</span> no corredor tático escolhido.`;
    }
    if (ev.buffKey === "pressStealLvl") {
      const pct = [0, 3, 6, 9][nextLvl] || 9;
      const intPct = [0, 12, 24, 35][nextLvl] || 35;
      return `Eleva a pressão defensiva do time em campo, dando <span class="b-pwr">+${pct}% em duelos de roubo</span> e <span class="b-chem">+${intPct}% interceptações</span> de passe.`;
    }
    if (ev.buffKey === "chainCoopLvl") {
      const chPct = [0, 10, 20, 30][nextLvl] || 30;
      const coopPct = [0, 15, 30, 45][nextLvl] || 45;
      return `Aumenta em <span class="b-tech">+${chPct}% os Chain Shots</span> em sequência e amplia em <span class="b-pwr">+${coopPct}% o bônus</span> de técnicas em Dupla/Trio.`;
    }
    if (ev.buffKey === "gkReflexLvl") {
      const gkPct = [0, 3, 6, 10][nextLvl] || 10;
      const crossPct = [0, 5, 10, 15][nextLvl] || 15;
      return `Afia o reflexo do goleiro sob a barra: <span class="b-pwr">+${gkPct}% em defesas e abafas</span> e <span class="b-chem">+${crossPct}% para agarrar cruzamentos altos</span>.`;
    }
    if (ev.buffKey === "keshinSurgeLvl") {
      const wakePct = [0, 25, 50, 75][nextLvl] || 75;
      const costPct = [0, 15, 28, 40][nextLvl] || 40;
      return `Acelera em <span class="b-tech">+${wakePct}% o despertar de Incorporações</span> e reduz em <span class="b-chem">${costPct}% o gasto das técnicas de Incorporação</span> e exaustão pós-aura.`;
    }
  }
  return ev.summary || "";
}

function getPrepLocationsCatalog() {
  const restLvlCur = state?.tournament?.prepBonuses?.restLvl || 0;
  const restBase = typeof getRestEnergyGain === "function" ? getRestEnergyGain(state?.tournament) : 35;
  const fullRestGain = restBase + 10;
  const tacticalRestGain = Math.max(20, restBase - 10);
  const snackRestGain = Math.max(25, restBase - 5);
  const tacticalRestXp = 35 + restLvlCur * 10;
  const bondRestGain = Math.max(25, restBase - 5);
  const bondRestXp = 20;
  return [
    {
      id: "town",
      title: "Cidade de Inazuma",
      sub: "Lojas & Equipamentos",
      mapLabel: "Lojas & Itens",
      mapX: 50,
      mapY: 46,
      energyCost: 15,
      cta: "Visitar as Lojas",
      spinMsg: "Sorteando 3 equipamentos e amuletos na Cidade de Inazuma...",
      resultEyebrow: "Escolha 1 de 3 Descobertas na Cidade",
      banner: UI.locTown || UI.stadiumBg,
      badgeIcon: UI.iconShopBag || UI.itemShoesLegend,
      subIcon: UI.iconShopBoots || UI.itemShoesLegend,
      desc: "Equipamentos que combam entre si, Níveis, Amuletos Elementais e Passivas.",
      events: [
        {
          id: "coach_double_pass",
          title: "Passe Livre Permanente do Treinador",
          icon: UI.manualInazuma || UI.ffLogo,
          kind: "PASSIVE_DOUBLE_EVENT",
          weight: 2.2,
          summary: `Libera <span class="b-tech">1 ação extra na cidade</span> (4 ações/rodada), barateia em <span class="b-chem">-3%</span> as visitas e deixa a <span class="b-chem">4ª ação com 50% de desconto</span>.`
        },
        {
          id: "pendant_endurance",
          title: "Pingente da Resistência Final",
          icon: UI.itemPendantLightning || UI.tpPendant,
          kind: "PASSIVE_LATE_RESIST",
          weight: 2.0,
          summary: `Evita que seus titulares fiquem exaustos na reta final: a partir dos <span class="b-chem">75' de jogo</span>, gastam metade da energia.`
        },
        {
          id: "shoes_legend",
          title: "Chuteiras Lendárias",
          icon: UI.itemShoesLegend,
          kind: "ITEM_PICK",
          targetRoles: ["FW", "MF"],
          levelGain: 1,
          indivPower: 26,
          spdBoost: 2,
          teamPower: 14,
          teamChem: 0,
          weight: 2.0,
          summary: `Deixa <span class="b-pwr">chutes mais potentes</span> e aumenta a <span class="b-chem">velocidade</span> para vencer corridas e dribles em 1 Atacante ou Meia.`
        },
        {
          id: "glove_legend",
          title: "Luvas Lendárias",
          icon: UI.itemGloveLegend || UI.itemGloveRaimon,
          kind: "ITEM_PICK",
          targetRoles: ["GK"],
          levelGain: 1,
          indivPower: 28,
          teamPower: 14,
          teamChem: 0,
          weight: 1.55,
          summary: `Reforça as <span class="b-pwr">defesas do goleiro</span> contra chutes fortes e aumenta o <span class="b-chem">fôlego</span> para segurar pressão constante.`
        },
        {
          id: "raimon_keeper_gloves",
          title: "Luvas da Torre de Aço",
          icon: UI.itemGloveRaimon || UI.steelTowerIcon,
          kind: "ITEM_PICK",
          targetRoles: ["GK"],
          levelGain: 1,
          indivPower: 25,
          teamPower: 12,
          teamChem: 2,
          weight: 1.55,
          summary: `Reduz em <span class="b-chem">15% o gasto de energia</span> do goleiro nas defesas, mantendo o nível alto até os minutos finais.`
        },
        {
          id: "shoes_thunder",
          title: "Chuteiras do Trovão",
          icon: UI.itemShoesThunder,
          kind: "ITEM_PICK",
          targetRoles: ["FW", "MF", "DF"],
          levelGain: 1,
          indivPower: 22,
          spdBoost: 4,
          teamPower: 12,
          teamChem: 0,
          weight: 2.05,
          summary: `Explosão equilibrada de <span class="b-chem">velocidade</span> para escapar da marcação, além de <span class="b-tech">passes e dribles mais precisos</span>.`
        },
        {
          id: "spike_block",
          title: "Travas de Bloqueio",
          icon: UI.itemSpikeBlock,
          kind: "ITEM_PICK",
          targetRoles: ["DF"],
          levelGain: 1,
          indivPower: 24,
          teamPower: 12,
          teamChem: 0,
          weight: 1.55,
          summary: `Fortalece <span class="b-pwr">desarmes e bloqueios</span> na zaga, além de dar mais <span class="b-chem">resistência física</span> nos duelos defensivos.`
        },
        {
          id: "tactical_visor",
          title: "Óculos Táticos do Estrategista",
          icon: UI.manualSkill || UI.formation,
          kind: "ITEM_PICK",
          targetRoles: ["MF", "DF"],
          levelGain: 1,
          indivPower: 22,
          teamPower: 14,
          teamChem: 4,
          weight: 1.9,
          summary: `Amplia a leitura de passe (<span class="b-tech">+6 TEC / +2 VEL</span>) e reduz em <span class="b-chem">16%</span> a chance de interceptação nos passes do portador.`
        },
        {
          id: "captain_armband",
          title: "Braçadeira Dourada do Capitão",
          icon: UI.captain || UI.itemBraceletFortune,
          kind: "ITEM_PICK",
          targetRoles: ["GK", "DF", "MF", "FW"],
          levelGain: 1,
          indivPower: 24,
          teamPower: 16,
          teamChem: 6,
          weight: 1.75,
          summary: `Transforma 1 titular em <span class="b-tech">referência de força e liderança</span>, elevando a <span class="b-chem">Química</span> e o poder do time inteiro.`
        },
        {
          id: "keshin_charm",
          title: "Amuleto da Incorporação",
          icon: UI.keshinCoin || UI.manualKeshin,
          kind: "ITEM_PICK",
          targetRoles: ["GK", "DF", "MF", "FW"],
          levelGain: 1,
          indivPower: 24,
          teamPower: 14,
          teamChem: 2,
          weight: 1.8,
          summary: `Aumenta em <span class="b-tech">+45% a chance de despertar Keshin</span>, corta em <span class="b-chem">20% o gasto</span> da aura e dá garra extra nos duelos.`
        },
        {
          id: "elem_crest_boost",
          title: "Insígnia de Ressonância Elemental",
          icon: UI.elemFire || UI.itemPendantLightning,
          kind: "ELEM_BOOST_PICK",
          levelGain: 1,
          indivPower: 12,
          teamPower: 12,
          teamChem: 5,
          weight: 1.9,
          summary: `Evolui de uma vez todos os titulares do <span class="b-tech">mesmo elemento</span> escolhido com <span class="b-lvl">+125 XP</span> e <span class="b-pwr">+12 Poder</span> cada.`
        },
        {
          id: "misanga_friend",
          title: "Pulseira da Amizade",
          icon: UI.itemMisangaFriend || UI.itemBraceletFortune,
          kind: "ITEM_PICK",
          targetRoles: ["GK", "DF", "MF", "FW"],
          levelGain: 1,
          indivPower: 20,
          teamPower: 14,
          teamChem: 8,
          weight: 1.75,
          summary: `Aumenta <span class="b-tech">técnica, resistência e agilidade</span> de 1 titular, eleva a <span class="b-chem">Química</span> e aproxima a sintonia com os vizinhos de setor.`
        },
        {
          id: "lucky_amulet",
          title: "Talismã da Fortuna de Inazuma",
          icon: UI.itemBraceletFortune || UI.tpPendant,
          kind: "ITEM_PICK",
          targetRoles: ["GK", "DF", "MF", "FW"],
          levelGain: 1,
          indivPower: 20,
          teamPower: 14,
          teamChem: 6,
          weight: 1.75,
          summary: `Abençoa 1 titular com <span class="b-lvl">+20% XP pós-jogo</span>, refina técnica e fôlego (<span class="b-tech">+4 TEC / +3 FIS / +2 VEL</span>) e traz +6% Química.`
        },
        {
          id: "hibiki_ramen",
          title: "Lámen Especial do Rairaiken",
          icon: UI.onigiriIcon || UI.sportsDrink,
          kind: "RAMEN_FEAST",
          energyGain: 25,
          xpGain: 35,
          teamPower: 16,
          teamChem: 4,
          weight: 1.9,
          summary: `Reúne o elenco na barraca do Mestre Hibiki: <span class="b-chem">+25% Energia</span>, <span class="b-lvl">+35 XP</span> no time todo, <span class="b-chem">+4% Química</span> e fortalece duplas.`
        },
        {
          id: "energy_drink",
          title: "Bebida Energética Raijin",
          icon: UI.sportsDrink || UI.onigiriIcon || UI.itemPendantLightning,
          kind: "ENERGY_DRINK",
          energyGain: 40,
          teamPower: 12,
          weight: 1.7,
          summary: `Recarrega a <span class="b-chem">energia do elenco na hora</span> (+40%) para continuar treinando na cidade ou entrar inteiro no jogo.`
        },
        {
          id: "efficiency_upgrade",
          title: "Eficiência de Treino",
          icon: UI.manualSkill || UI.iconShopBoots || UI.iconShopBag,
          kind: "SCALABLE_BUFF",
          buffKey: "efficiencyLvl",
          maxLevel: 3,
          teamPower: 10,
          weight: 1.9,
          summary: `Deixa todas as visitas na cidade mais baratas em energia, permitindo treinar mais antes de cada jogo.`
        },
        {
          id: "rest_upgrade",
          title: "Descanso Aprimorado",
          icon: UI.raimonEmblem || UI.itemBraceletFortune,
          kind: "SCALABLE_BUFF",
          buffKey: "restLvl",
          maxLevel: 3,
          teamPower: 10,
          weight: 1.8,
          summary: `Melhora o descanso gratuito no Dormitório (<span class="b-chem">+7% Energia</span> e <span class="b-lvl">+10 XP</span> na Tática) e recupera mais fôlego no intervalo.`
        },
        {
          id: "xp_spirit_upgrade",
          title: "Espírito de Evolução",
          icon: UI.keshinCoin || UI.manualInazuma,
          kind: "SCALABLE_BUFF",
          buffKey: "xpSpiritLvl",
          maxLevel: 3,
          teamPower: 12,
          weight: 1.8,
          summary: `Acelera a subida de nível do elenco multiplicando o <span class="b-lvl">XP ganho após cada partida</span>.`
        },
        ...(typeof isStoryMode === "function" && isStoryMode()
          ? [
              {
                id: "city_scout_bench",
                title: "Olheiro na Cidade (Reserva + Treino)",
                icon: UI.iconCampinho || UI.manualInazuma || UI.ffLogo,
                kind: "STORY_CITY_SCOUT",
                weight: 3.1,
                summary: `Encontra <span class="b-tech">1 Agente Livre</span> para o <span class="b-lvl">Banco de Reservas</span> e dá <span class="b-pwr">+16 Poder e +65 XP</span> a <span class="b-chem">3 titulares</span>!`
              }
            ]
          : [])
      ]
    },
    {
      id: "riverbank",
      title: "Margem do Rio",
      sub: "Treinos Coletivos & 5x5",
      mapLabel: "Campinho",
      mapX: 31,
      mapY: 71,
      energyCost: 20,
      cta: "Ir para o Campinho",
      spinMsg: "Sorteando 3 treinos coletivos no Campinho...",
      resultEyebrow: "Escolha 1 de 3 Treinos no Campinho",
      banner: UI.locRiverbank || UI.stadiumBg,
      badgeIcon: UI.iconCampinho || UI.ffLogo,
      subIcon: UI.iconBattleVR || UI.ffLogo,
      desc: "Treinos coletivos para todos os setores (ATQ, MEI, DEF/GOL), vigor entre jogos e desafio 5x5.",
      events: [
        {
          id: "clash_5v5",
          title: "Confronto 5x5 com Craque",
          icon: UI.ffLogo || UI.moveSH,
          kind: "STREET_5V5",
          weight: 2.5,
          summary: `Partida rápida de Gol de Ouro: vencer dá <span class="b-lvl">muito XP</span> aos 5 participantes e libera o <span class="b-tech">recrutamento de um craque rival</span>.`
        },
        {
          id: "river_xp",
          title: "Intensivo Coletivo",
          icon: UI.keshinCoin || UI.formation,
          kind: "COLLECTIVE",
          applyRoles: ["GK", "DF", "MF", "FW"],
          levelGain: 1,
          teamPower: 16,
          teamChem: 4,
          xpGain: 90,
          weight: 2.2,
          summary: `Evolui os <span class="b-lvl">11 titulares juntos</span> com um grande pacote de XP, elevando o entrosamento e o poder geral.`
        },
        {
          id: "river_tactics",
          title: "Roda Tática de Meio-Campo",
          icon: UI.formation || UI.moveOF,
          kind: "COLLECTIVE",
          applyRoles: ["MF"],
          levelGain: 1,
          indivPower: 12,
          teamPower: 18,
          teamChem: 8,
          xpGain: 80,
          weight: 1.9,
          summary: `Foca evolução e controle de jogo em <span class="b-lvl">todos os Meias</span> e dá um salto na <span class="b-chem">Química</span> do elenco.`
        },
        {
          id: "river_shot",
          title: "Bombardeio de Finalização",
          icon: UI.moveSH,
          kind: "COLLECTIVE",
          applyRoles: ["FW"],
          levelGain: 1,
          indivPower: 14,
          teamPower: 18,
          teamChem: 0,
          xpGain: 80,
          weight: 1.9,
          summary: `Treino pesado de finalização para deixar <span class="b-pwr">todos os Atacantes</span> mais letais e com mais XP.`
        },
        {
          id: "river_defense",
          title: "Muralha Coletiva (DEF & GOL)",
          icon: UI.moveDF || UI.itemSpikeBlock,
          kind: "COLLECTIVE",
          applyRoles: ["DF", "GK"],
          levelGain: 1,
          indivPower: 14,
          teamPower: 16,
          teamChem: 5,
          xpGain: 135,
          weight: 2.0,
          summary: `Treino coletivo de cobertura para <span class="b-lvl">Goleiro e Zagueiros</span> ganharem XP, Química e firmeza nos duelos.`
        },
        ...(isBetaMode()
          ? [
              {
                id: "river_synergy_train",
                title: "Treino de Jogadas Combinadas",
                icon: UI.formation || UI.manualInazuma || UI.ffLogo,
                kind: "COLLECTIVE",
                levelGain: 1,
                indivPower: 10,
                teamPower: 16,
                teamChem: 5,
                xpGain: 105,
                weight: 2.2,
                summary: `Ensaio coletivo de triangulações e cobertura para todo o elenco ganhar <span class="b-lvl">+105 XP</span>, elevar <span class="b-tech">+22 Sintonia</span> em duplas próximas e inspirar uma conversa tática.`
              }
            ]
          : []),
        {
          id: "recovery_upgrade",
          title: "Vigor de Campanha",
          icon: UI.onigiriIcon || UI.sportsDrink || UI.tpPendant,
          kind: "SCALABLE_BUFF",
          buffKey: "recoveryLvl",
          maxLevel: 3,
          teamPower: 12,
          weight: 1.9,
          summary: `Eleva a recuperação automática de energia <span class="b-chem">entre todas as partidas</span> (+5%/+10%/+15% extra antes de cada rodada).`
        },
        {
          id: "wing_explosion_upgrade",
          title: "Explosão nas Alas",
          icon: UI.itemShoesThunder || UI.moveOF,
          kind: "SCALABLE_BUFF",
          buffKey: "wingExplosionLvl",
          maxLevel: 3,
          teamPower: 12,
          weight: 1.8,
          summary: `Deixa Atacantes e Meias mais rápidos nas arrancadas e com finalizações mais pesadas (<span class="b-chem">+2 VEL/FOR</span> por nível).`
        },
        {
          id: "mid_synergy_upgrade",
          title: "Sintonia de Meio-Campo",
          icon: UI.formation || UI.moveOF,
          kind: "SCALABLE_BUFF",
          buffKey: "midSynergyLvl",
          maxLevel: 3,
          teamPower: 12,
          teamChem: 4,
          weight: 1.8,
          summary: `Melhora o controle de bola, passes e dribles dos Meias (<span class="b-tech">+2 TEC</span>) e aumenta a <span class="b-chem">Química</span> do time.`
        },
        {
          id: "pass_bypass_upgrade",
          title: "Passe Cirúrgico",
          icon: UI.formation || UI.moveOF,
          kind: "SCALABLE_BUFF",
          buffKey: "passBypassLvl",
          maxLevel: 3,
          teamPower: 12,
          weight: 1.8,
          summary: `Faz seus passes atravessarem a marcação com mais segurança, reduzindo interceptações do rival.`
        },
        {
          id: "dribble_edge_upgrade",
          title: "Drible Imparável",
          icon: UI.moveOF || UI.itemShoesThunder,
          kind: "SCALABLE_BUFF",
          buffKey: "dribbleEdgeLvl",
          maxLevel: 3,
          teamPower: 12,
          weight: 1.8,
          summary: `Facilita vencer duelos de 1x1 no drible, com bônus extra ao atacar pelo corredor tático escolhido.`
        },
        {
          id: "press_steal_upgrade",
          title: "Pressão Asfixiante",
          icon: UI.moveDF || UI.itemSpikeBlock,
          kind: "SCALABLE_BUFF",
          buffKey: "pressStealLvl",
          maxLevel: 3,
          teamPower: 11,
          weight: 1.8,
          summary: `Aumenta a chance de roubar a bola nos duelos defensivos e interceptar passes adversários no meio-campo.`
        },
        {
          id: "chain_coop_upgrade",
          title: "Sincronia de Chain &amp; Duplas",
          icon: UI.moveSH || UI.formation,
          kind: "SCALABLE_BUFF",
          buffKey: "chainCoopLvl",
          maxLevel: 3,
          teamPower: 12,
          weight: 1.8,
          summary: `Aumenta a frequência e potência dos Chain Shots e amplifica técnicas combinadas em Dupla ou Trio.`
        }
      ]
    },
    {
      id: "training",
      title: "Centro Inabikari",
      sub: "Treino Secreto",
      mapLabel: "Treino Secreto",
      mapX: 82,
      mapY: 66,
      energyCost: 26,
      cta: "Treinar no Inabikari",
      spinMsg: "Sorteando 3 salas de treino no Centro Inabikari...",
      resultEyebrow: "Escolha 1 de 3 Treinos no Inabikari",
      banner: UI.locTraining || UI.stadiumBg,
      badgeIcon: UI.iconSecretTrain || UI.keshinPegasus,
      subIcon: UI.iconSpecialTrainVR || UI.steelTowerIcon,
      desc: "Manual Secreto, Incorporação Keshin, Evolução (+65 XP no elenco) e Sinergia Elemental.",
      events: [
        {
          id: "secret_hissatsu_mastery",
          title: "Manual Secreto de Inazuma",
          icon: UI.manualInazuma || UI.manualSkill,
          kind: "EVO_PICK",
          levelGain: 1,
          indivPower: 22,
          teamPower: 15,
          xpGain: 95,
          weight: 2.5,
          summary: `Ensina uma <span class="b-tech">Super Técnica suprema</span> para 1 titular e concede <span class="b-lvl">+65 XP coletivos</span> para todo o restante do time.`
        },
        {
          id: "keshin_awaken",
          title: "Despertar Incorporação",
          icon: UI.keshinPegasus || UI.keshinIcon,
          kind: "KESHIN_PICK",
          levelGain: 1,
          indivPower: 18,
          teamPower: 15,
          xpGain: 95,
          weight: 2.4,
          summary: `1 titular desperta uma <span class="b-tech">Incorporação</span> (1x/jogo) e o treino garante <span class="b-lvl">+65 XP</span> para os outros 10 titulares.`
        },
        {
          id: "evo_move",
          title: "Evoluir Técnica (G2/Shin)",
          icon: UI.manualSkill || UI.manualKeshin,
          kind: "EVO_PICK",
          levelGain: 1,
          indivPower: 16,
          teamPower: 14,
          xpGain: 85,
          weight: 2.2,
          summary: `Evolui a <span class="b-tech">técnica principal</span> de 1 titular para G2/Shin e distribui <span class="b-lvl">+65 XP</span> para o resto do elenco.`
        },
        {
          id: "endurance_upgrade",
          title: "Resistência em Campo",
          icon: UI.steelTowerIcon || UI.moveGK,
          kind: "SCALABLE_BUFF",
          buffKey: "enduranceLvl",
          maxLevel: 3,
          teamPower: 10,
          weight: 2.0,
          summary: `Economiza energia durante toda a partida, seus titulares usam mais Super Técnicas antes de cansar.`
        },
        {
          id: "elem_resonance_tome",
          title: "Tomo da Sincronia Elemental",
          icon: UI.elemWind || UI.formation,
          kind: "COLLECTIVE",
          applyRoles: ["GK", "DF", "MF", "FW"],
          levelGain: 1,
          teamPower: 16,
          teamChem: 6,
          xpGain: 145,
          elemResonance: true,
          weight: 1.9,
          summary: `Distribui <span class="b-lvl">+145 XP para os 11 titulares</span>, sobe a Química e amplifica os <span class="b-pwr">Links Elementais</span>.`
        },
        {
          id: "def_block_upgrade",
          title: "Bloco Defensivo",
          icon: UI.itemSpikeBlock || UI.moveDF,
          kind: "SCALABLE_BUFF",
          buffKey: "defBlockLvl",
          maxLevel: 3,
          teamPower: 12,
          weight: 1.9,
          summary: `Deixa Goleiro e Zagueiros mais difíceis de superar nos duelos e mais resistentes ao cansaço.`
        },
        {
          id: "hissatsu_mastery_upgrade",
          title: "Maestria de Hissatsu",
          icon: UI.manualInazuma || UI.moveSH,
          kind: "SCALABLE_BUFF",
          buffKey: "hissatsuMasteryLvl",
          maxLevel: 3,
          teamPower: 12,
          weight: 1.9,
          summary: `Aumenta o poder real das suas Super Técnicas, elevando a chance de vencer duelos de chute, drible e defesa.`
        },
        {
          id: "counter_shot_upgrade",
          title: "Reflexo de Contra-Chute",
          icon: UI.moveDF || UI.moveSH,
          kind: "SCALABLE_BUFF",
          buffKey: "counterShotLvl",
          maxLevel: 3,
          teamPower: 12,
          weight: 1.8,
          summary: `Ativa Contra-Chutes com mais frequência e potência quando um defensor entra na trajetória do chute rival.`
        },
        {
          id: "gk_reflex_upgrade",
          title: "Reflexo do Guardião",
          icon: UI.moveGK || UI.itemGloveRaimon,
          kind: "SCALABLE_BUFF",
          buffKey: "gkReflexLvl",
          maxLevel: 3,
          teamPower: 12,
          weight: 1.8,
          summary: `Eleva as defesas e abafas do goleiro sob a barra e melhora a saída pelo alto em cruzamentos na área.`
        },
        {
          id: "keshin_surge_upgrade",
          title: "Domínio da Incorporação",
          icon: UI.keshinMajin || UI.manualKeshin,
          kind: "SCALABLE_BUFF",
          buffKey: "keshinSurgeLvl",
          maxLevel: 3,
          teamPower: 12,
          weight: 1.7,
          summary: `Acelera a invocação de Incorporações, aumenta a força das técnicas de Incorporação e corta o custo de energia.`
        }
      ]
    },
    {
      id: "rest",
      title: "Dormitório do Clube",
      sub: "1x Grátis • Encerra o dia",
      mapLabel: "Dormitório (Grátis)",
      mapX: 19,
      mapY: 46,
      energyGain: fullRestGain,
      isRestLocation: true,
      cta: "Visitar Dormitório (Grátis)",
      resultEyebrow: "Dormitório do Clube • Escolha 1 Rotina (Grátis, encerra o dia)",
      banner: UI.locTown || UI.stadiumBg,
      badgeIcon: (typeof getActiveUserEmblem === "function" ? getActiveUserEmblem() : "") || UI.raimonEmblem || UI.iconDestVR || UI.ffLogo,
      subIcon: UI.onigiriIcon || UI.sportsDrink || UI.tpPendant,
      desc: "Descanso gratuito para conservar energia antes do jogo: se visitado antes de gastar todas as ações, encerra o dia e prepara o time para a próxima partida.",
      events: [
        {
          id: "rest_full_sleep",
          title: "Sono Completo no Dormitório",
          icon: UI.sportsDrink || UI.raimonEmblem || UI.ffLogo,
          kind: "REST_ACTIVE",
          restMode: "FULL",
          energyGain: fullRestGain,
          summary: `A maior recuperação de energia do Dormitório (<span class="b-chem">+${fullRestGain}%</span>, máx. 100%). Ideal para voltar ao verde com folga antes da partida.`
        },
        {
          id: "rest_tactical_video",
          title: "Análise Tática do Treinador",
          icon: UI.manualInazuma || UI.ffLogo,
          kind: "REST_ACTIVE",
          restMode: "TACTICAL",
          energyGain: tacticalRestGain,
          xpGain: tacticalRestXp,
          summary: `Recupera parte do fôlego (<span class="b-chem">+${tacticalRestGain}%</span>) enquanto todos os 11 titulares estudam o rival e ganham <span class="b-lvl">+${tacticalRestXp} XP</span>.`
        },
        {
          id: "rest_manager_snack",
          title: "Lanche Especial das Gerentes",
          icon: UI.onigiriIcon || UI.itemPendantLightning || UI.tpPendant,
          kind: "REST_ACTIVE",
          restMode: "SNACK",
          energyGain: snackRestGain,
          summary: `Recupera <span class="b-chem">+${snackRestGain}% de Energia</span> e deixa o elenco <span class="b-tech">20% mais resistente ao cansaço</span> durante toda a próxima partida.`
        }
      ]
    }
  ];
}

function pickWeightedPrepEvent(events) {
  const bonuses = state.tournament?.prepBonuses || {};
  const getW = (e) => {
    let w = e.weight || 1;
    if (e.kind === "SCALABLE_BUFF") {
      const cur = bonuses[e.buffKey] || 0;
      if (cur > 0 && cur < (e.maxLevel || 3)) w *= 1.45;
    }
    return w;
  };
  const total = events.reduce((s, e) => s + getW(e), 0);
  let r = Math.random() * total;
  for (let i = 0; i < events.length; i++) {
    r -= getW(events[i]);
    if (r <= 0) return events[i];
  }
  return events[events.length - 1];
}

function canPlayerEvolveAnyMove(player) {
  if (!player || !player.moves) return false;
  return ["SH", "OF", "DF", "GK"].some((cat) => {
    const arr = player.moves[cat];
    return Array.isArray(arr) && arr.length > 0 && !arr[0].includes("★");
  });
}

function evolvePlayerPrimaryMove(player, slotRole) {
  if (!player || !player.moves) return null;
  if (!player._baseMovesSnapshot) {
    player._baseMovesSnapshot = JSON.parse(JSON.stringify(player.moves));
  }
  if (player._baseHissatsuSnapshot === undefined) {
    player._baseHissatsuSnapshot = player.hissatsu || "";
  }
  const order =
    slotRole === "GK"
      ? ["GK", "DF", "SH", "OF"]
      : slotRole === "DF"
      ? ["DF", "OF", "SH", "GK"]
      : slotRole === "MF"
      ? ["OF", "SH", "DF", "GK"]
      : ["SH", "OF", "DF", "GK"];

  const baseMoves = player._baseMovesSnapshot || {};
  for (const cat of order) {
    const arr = player.moves[cat];
    if (Array.isArray(arr) && arr.length > 0) {
      const origList = Array.isArray(baseMoves[cat]) ? baseMoves[cat] : [];
      let targetIdx = arr.findIndex((m) => !m.includes("★") && (origList.length === 0 || origList.some((o) => m.startsWith(o))));
      if (targetIdx < 0) targetIdx = arr.findIndex((m) => !m.includes("★"));
      if (targetIdx < 0) continue;
      const oldName = arr[targetIdx];
      let nextName = oldName;
      if (cat === "GK") {
        nextName = oldName.includes("Shin") ? `${oldName} ★` : oldName.includes("Kai") ? oldName.replace("Kai", "Shin") : `${oldName} Shin`;
      } else if (cat === "DF") {
        nextName = oldName.includes("V2") ? oldName.replace("V2", "V3") : oldName.includes("V3") ? `${oldName} ★` : `${oldName} V2`;
      } else {
        nextName = oldName.includes("G2") ? oldName.replace("G2", "G3") : oldName.includes("G3") ? `${oldName} ★` : `${oldName} G2`;
      }
      arr[targetIdx] = nextName;
      if (Array.isArray(player.knownMoves) && typeof normalizeTechKey === "function") {
        const km = player.knownMoves.find((x) => x && x.cat === cat && normalizeTechKey(x.move) === normalizeTechKey(oldName));
        if (km) km.move = nextName;
        else player.knownMoves.push({ move: nextName, cat, source: "evolved" });
      }
      player.moveEvoCount = (player.moveEvoCount || 0) + 1;
      player.hissatsu = [
        ...(player.moves[order[0]] || []),
        ...(player.moves[order[1]] || [])
      ]
        .slice(0, 2)
        .join(" / ");
      return { cat, oldName, nextName };
    }
  }
  return null;
}

const SECRET_SUPREME_MOVES = {
  FW: {
    Fogo: ["Fogo Máximo ★", "Tornado de Fogo DD ★", "Big Bang Flame ★"],
    Vento: ["Prime Legend ★", "Corrente de Jato ★", "Lobo Lendário ★"],
    Floresta: ["A Terra (The Earth) ★", "Espiral da Aurora ★", "Big Bang ★"],
    Montanha: ["A Terra ★", "Meteoro Destruidor ★", "Canhão Tectônico ★"]
  },
  MF: {
    Fogo: ["Sobrecarga Solar ★", "Chama Celestial ★", "Fênix Dourada ★"],
    Vento: ["Campo Relâmpago ★", "Domínio Celestial ★", "Tempestade Cósmica ★"],
    Floresta: ["Ilusão Suprema ★", "Orquestra Astral ★", "Jardim Dimensional ★"],
    Montanha: ["Força Tectônica ★", "Impulso Gravítico ★", "Colosso em Campo ★"]
  },
  DF: {
    Fogo: ["Escudo Vulcânico ★", "Barreira Magma ★", "Chamas Protetoras ★"],
    Vento: ["Tempestade Defensiva ★", "Furacão Guardião ★", "Asas da Muralha ★"],
    Floresta: ["Prisão da Floresta ★", "Selva Profunda ★", "Zona Sigma ★"],
    Montanha: ["A Montanha ★", "Torre Inexpugnável ★", "Muralha Atlante ★"]
  },
  GK: {
    Fogo: ["Mão Ômega ★", "Martelo da Ira ★", "Punho Solar ★"],
    Vento: ["Mão Celestial W ★", "Mão Dimensional V ★", "Vórtice Sagrado ★"],
    Floresta: ["Alma Suprema ★", "Rei Demônio (Maou) ★", "Escudo Astral ★"],
    Montanha: ["Captura Ômega ★", "Mão de Titã ★", "Muralha Eterna ★"]
  }
};

function applySecretManualMastery(player, slotRole) {
  if (!player) return null;
  if (!player.moves) player.moves = { SH: [], OF: [], DF: [], GK: [] };
  if (!player._baseMovesSnapshot) {
    player._baseMovesSnapshot = JSON.parse(JSON.stringify(player.moves));
  }
  if (player._baseHissatsuSnapshot === undefined) {
    player._baseHissatsuSnapshot = player.hissatsu || "";
  }
  player.learnedSecretManual = true;
  player.moveEvoCount = (player.moveEvoCount || 0) + 1;

  const role = ["GK", "DF", "MF", "FW"].includes(slotRole) ? slotRole : (player.pos || "FW");
  const cat = role === "GK" ? "GK" : role === "DF" ? "DF" : role === "MF" ? "OF" : "SH";
  const elem = ["Fogo", "Vento", "Floresta", "Montanha"].includes(player.element) ? player.element : "Vento";

  const normKey = typeof normalizeTechKey === "function" ? normalizeTechKey : (s) => String(s || "").trim().toLowerCase();
  const usedSecret = new Set(Array.isArray(state.tournament?._usedSecretMoves) ? state.tournament._usedSecretMoves : []);
  const squadOwned = new Set();
  Object.values(state.squad || {}).forEach((sp) => {
    if (!sp?.moves?.[cat]) return;
    sp.moves[cat].forEach((m) => squadOwned.add(normKey(m)));
  });
  const ownMovesLow = new Set((player.moves[cat] || []).map((m) => normKey(m)));
  if (Array.isArray(player.knownMoves)) {
    player.knownMoves.forEach((km) => {
      if (km && km.cat === cat && km.move) ownMovesLow.add(normKey(km.move));
    });
  }

  // 1) Tenta primeiro uma técnica assinatura pesada ainda trancada da árvore canônica do próprio jogador
  let chosenMove = null;
  if (Array.isArray(player.canonicalMoveTree)) {
    const heavyCanon = player.canonicalMoveTree
      .slice()
      .reverse()
      .find((entry) => entry.cat === cat && entry.heavy && !ownMovesLow.has(normKey(entry.move)));
    if (heavyCanon) {
      chosenMove = heavyCanon.move.includes("★") ? heavyCanon.move : `${heavyCanon.move} ★`;
    }
  }

  // 2) Catálogo massivo por Posição × Elemento com anti-repetição global no elenco
  if (!chosenMove) {
    const elemPool = SECRET_SUPREME_MOVES[role]?.[elem] || SECRET_SUPREME_MOVES.FW.Fogo;
    const allRolePool = Object.values(SECRET_SUPREME_MOVES[role] || {}).flat();
    const freshElem = elemPool.filter((m) => !usedSecret.has(m) && !squadOwned.has(normKey(m)) && !ownMovesLow.has(normKey(m)));
    const freshRole = allRolePool.filter((m) => !usedSecret.has(m) && !squadOwned.has(normKey(m)) && !ownMovesLow.has(normKey(m)));
    const fallbackUnowned = allRolePool.filter((m) => !ownMovesLow.has(normKey(m)));
    const pickPool = freshElem.length > 0 ? freshElem : freshRole.length > 0 ? freshRole : fallbackUnowned.length > 0 ? fallbackUnowned : elemPool;
    chosenMove = pickPool[Math.floor(Math.random() * pickPool.length)];
  }

  if (state.tournament) {
    if (!Array.isArray(state.tournament._usedSecretMoves)) state.tournament._usedSecretMoves = [];
    if (!state.tournament._usedSecretMoves.includes(chosenMove)) {
      state.tournament._usedSecretMoves.push(chosenMove);
    }
  }
  if (typeof learnPlayerMove === "function") {
    learnPlayerMove(player, chosenMove, cat, { source: "manual", role, front: true });
  } else {
    if (!Array.isArray(player.moves[cat])) player.moves[cat] = [];
    if (!player.moves[cat].includes(chosenMove)) {
      player.moves[cat].unshift(chosenMove);
    }
    const order =
      role === "GK"
        ? ["GK", "DF", "SH", "OF"]
        : role === "DF"
        ? ["DF", "OF", "SH", "GK"]
        : role === "MF"
        ? ["OF", "SH", "DF", "GK"]
        : ["SH", "OF", "DF", "GK"];
    player.hissatsu = [
      ...(player.moves[order[0]] || []),
      ...(player.moves[order[1]] || [])
    ]
      .slice(0, 2)
      .join(" / ");
  }
  return chosenMove;
}

function getEligibleSlotsForPrepEvent(ev) {
  if (!ev) return [];
  return getSlots().filter((slot) => {
    const p = state.squad[slot.id];
    if (!p) return false;
    if (ev.targetRoles && ev.targetRoles.length > 0 && !ev.targetRoles.includes(slot.role)) {
      return false;
    }
    if (ev.kind === "ITEM_PICK" || ev.kind === "MANUAL_PICK") {
      if (typeof canPlayerEquipItem === "function") {
        if (!canPlayerEquipItem(p, ev).ok) return false;
      } else {
        const alreadyHas =
          Array.isArray(p.equippedItems) &&
          p.equippedItems.some((it) => it.id === ev.id || it.title === ev.title);
        if (alreadyHas) return false;
      }
    } else if (ev.kind === "ELEM_BOOST_PICK") {
      const alreadyHas =
        Array.isArray(p.equippedItems) &&
        p.equippedItems.some((it) => it.id === ev.id || it.title === ev.title);
      if (alreadyHas) return false;
    } else if (ev.kind === "KESHIN_PICK") {
      if (p.keshin) return false;
    } else if (ev.kind === "EVO_PICK") {
      if (ev.id === "secret_hissatsu_mastery") {
        if (p.learnedSecretManual) return false;
      } else if (!canPlayerEvolveAnyMove(p)) {
        return false;
      }
    }
    return true;
  });
}

function getEligiblePrepEventsForLocation(loc, t) {
  if (!loc || !Array.isArray(loc.events)) return [];
  const bonuses = t?.prepBonuses || {};
  const baseEligible = loc.events.filter((ev) => {
    if (ev.kind === "PASSIVE_DOUBLE_EVENT" && bonuses.permanentDoublePrep) return false;
    if (ev.kind === "PASSIVE_LATE_RESIST" && bonuses.lateMatchNoStaminaLoss) return false;
    if (ev.kind === "SCALABLE_BUFF") {
      return (bonuses[ev.buffKey] || 0) < (ev.maxLevel || 3);
    }
    if (ev.kind === "STORY_CITY_SCOUT") {
      return (
        typeof isStoryMode === "function" &&
        isStoryMode() &&
        typeof getStoryFreeAgent5v5Candidates === "function" &&
        getStoryFreeAgent5v5Candidates().length > 0
      );
    }
    if (ev.id === "elem_resonance_tome" && bonuses.elemResonance) return false;
    if (ev.id === "captain_armband") {
      const someoneHasArmband = Object.values(state.squad).some(
        (p) => Array.isArray(p?.equippedItems) && p.equippedItems.some((it) => it.id === "captain_armband")
      );
      if (someoneHasArmband) return false;
    }
    if (
      ev.kind === "ITEM_PICK" ||
      ev.kind === "MANUAL_PICK" ||
      ev.kind === "ELEM_BOOST_PICK" ||
      ev.kind === "KESHIN_PICK" ||
      ev.kind === "EVO_PICK"
    ) {
      return getEligibleSlotsForPrepEvent(ev).length > 0;
    }
    return true;
  });

  const usedThisRound = new Set(t?.prep?.usedEventIdsThisRound || []);
  if (usedThisRound.size > 0) {
    const withoutUsedThisRound = baseEligible.filter((ev) => !usedThisRound.has(ev.id));
    if (withoutUsedThisRound.length >= Math.min(3, baseEligible.length) && withoutUsedThisRound.length > 0) {
      return withoutUsedThisRound;
    }
  }

  if (baseEligible.length > 0) return baseEligible;

  return [
    {
      id: `fallback_${loc.id}`,
      title: loc.id === "town" ? "Suplemento Relâmpago" : "Treino Intensivo Relâmpago",
      icon: UI.sportsDrink || UI.manualSkill || UI.ffLogo,
      kind: "COLLECTIVE",
      applyRoles: ["GK", "DF", "MF", "FW"],
      levelGain: 1,
      teamPower: 35,
      teamChem: 3,
      xpGain: 100,
      weight: 1.0,
      summary: "+1 Nível em todos os titulares • +3% Química • +35 Poder"
    }
  ];
}

// ============================================================================
// (LEVEL_MOVE_CATALOG definido acima antes de getEvolvedOpponentRoster)

function checkAndLearnLevelMoves(player, slotRole = null) {
  if (!player) return [];
  const curLvl = getPlayerLevel(player);
  const role = slotRole || player.pos || "MF";
  const elem = player.element || "Fogo";
  if (!player.moves) player.moves = { SH: [], OF: [], DF: [], GK: [] };
  if (!player._baseMovesSnapshot) {
    player._baseMovesSnapshot = JSON.parse(JSON.stringify(player.moves));
  }
  if (player._baseHissatsuSnapshot === undefined) {
    player._baseHissatsuSnapshot = player.hissatsu || "";
  }
  if (!Array.isArray(player.learnedLvlMilestones)) {
    player.learnedLvlMilestones = [];
  }

  const learned = [];
  const normKey = typeof normalizeTechKey === "function" ? normalizeTechKey : (s) => String(s || "").trim().toLowerCase();
  const isStory = typeof isStoryMode === "function" && isStoryMode();
  if (isStory) {
    if (!Array.isArray(player.canonicalMoveTree) && typeof buildPlayerCanonicalMoveTree === "function") {
      player.canonicalMoveTree = buildPlayerCanonicalMoveTree(player, role);
    }
    const milestones = [3, 6, 10, 14, 18, 22];
    const devThresholds = { 3: 180, 6: 440, 10: 800, 14: 1250, 18: 1800, 22: 2450 };
    const devPts = Number(player.storyDevPoints) || 0;
    const squadOwned = new Set();
    if (!player._isOpponent) {
      Object.values(state.squad || {}).forEach((sp) => {
        if (!sp?.moves) return;
        ["SH", "OF", "DF", "GK"].forEach((c) => (sp.moves[c] || []).forEach((m) => squadOwned.add(normKey(m))));
      });
    }
    const gIdx = typeof buildGlobalElementalMoveIndex === "function" ? buildGlobalElementalMoveIndex() : null;
    milestones.forEach((mLvl) => {
      const unlockedByDev = devPts >= (devThresholds[mLvl] || 999999);
      if ((curLvl < mLvl && !unlockedByDev) || player.learnedLvlMilestones.includes(mLvl)) return;
      player.learnedLvlMilestones.push(mLvl);
      const allowHeavy = mLvl >= 6;
      const desiredTier = mLvl <= 3 ? "LOW" : mLvl === 6 ? "MID" : "HIGH";
      const cov = typeof getPlayerEnergyCoverage === "function" ? getPlayerEnergyCoverage(player, role) : null;
      const missingDesiredTier = cov && (
        (desiredTier === "LOW" && !cov.hasLow) ||
        (desiredTier === "MID" && !cov.hasMid) ||
        (desiredTier === "HIGH" && !cov.hasHigh)
      );
      let picked = null;
      const ownHas = (mv, cat) => {
        const mk = normKey(mv);
        if ((player.moves[cat] || []).some((m) => normKey(m) === mk)) return true;
        if (Array.isArray(player.knownMoves) && player.knownMoves.some((km) => km && km.cat === cat && normKey(km.move) === mk)) return true;
        return false;
      };
      if (Array.isArray(player.canonicalMoveTree)) {
        const getTier = (entry) => entry.tier || (typeof getTechniqueSpec === "function" ? getTechniqueSpec(entry.move, entry.cat, elem).tier : (entry.heavy ? "HIGH" : "LOW"));
        const canonCand =
          (missingDesiredTier && player.canonicalMoveTree.find((x) => !ownHas(x.move, x.cat) && x.isPrimaryCat && getTier(x) === desiredTier)) ||
          (missingDesiredTier && player.canonicalMoveTree.find((x) => !ownHas(x.move, x.cat) && getTier(x) === desiredTier)) ||
          player.canonicalMoveTree.find((x) => !ownHas(x.move, x.cat) && (allowHeavy || !x.heavy) && x.isPrimaryCat) ||
          player.canonicalMoveTree.find((x) => !ownHas(x.move, x.cat) && (allowHeavy || !x.heavy)) ||
          player.canonicalMoveTree.find((x) => !ownHas(x.move, x.cat));
        if (canonCand) picked = { move: canonCand.move, cat: canonCand.cat };
      }
      if (!picked && gIdx) {
        const primaryCat = role === "GK" ? "GK" : role === "DF" ? "DF" : role === "MF" ? "OF" : "SH";
        const elBucket = gIdx[primaryCat]?.[elem] || gIdx[primaryCat]?.Vento;
        const pool = desiredTier === "HIGH"
          ? [...(elBucket?.heavy || []), ...(elBucket?.mid || []), ...(elBucket?.basic || [])]
          : desiredTier === "MID"
          ? [...(elBucket?.mid || []), ...(elBucket?.basic || []), ...(elBucket?.heavy || [])]
          : [...(elBucket?.basic || []), ...(elBucket?.mid || [])];
        const fresh = pool.filter((m) => !ownHas(m, primaryCat) && !squadOwned.has(normKey(m)));
        const fallback = pool.filter((m) => !ownHas(m, primaryCat));
        const finalPool = fresh.length > 0 ? fresh : fallback;
        if (finalPool.length > 0) {
          picked = { move: finalPool[Math.floor(Math.random() * Math.min(finalPool.length, 6))], cat: primaryCat };
        }
      }
      if (picked) {
        let replacedMove = null;
        if (typeof learnPlayerMove === "function") {
          const lRes = learnPlayerMove(player, picked.move, picked.cat, { source: "level", role, level: mLvl, front: mLvl >= 10 });
          replacedMove = lRes?.replacedMove || null;
          if (!lRes?.added && !lRes?.upgraded) return;
        } else {
          if (!Array.isArray(player.moves[picked.cat])) player.moves[picked.cat] = [];
          if (mLvl >= 10) player.moves[picked.cat].unshift(picked.move);
          else player.moves[picked.cat].push(picked.move);
        }
        squadOwned.add(normKey(picked.move));
        learned.push({ move: picked.move, cat: picked.cat, level: mLvl, ...(replacedMove ? { replacedMove } : {}) });
      }
    });
  } else {
    const milestones = [3, 6, 10, 15];
    milestones.forEach((mLvl) => {
      if (curLvl >= mLvl && !player.learnedLvlMilestones.includes(mLvl)) {
        player.learnedLvlMilestones.push(mLvl);
        const spec = LEVEL_MOVE_CATALOG[mLvl]?.[role] || LEVEL_MOVE_CATALOG[mLvl]?.MF;
        if (!spec) return;
        const cat = spec.cat;
        let moveName = spec[elem] || spec.Fogo;
        if (!Array.isArray(player.moves[cat])) player.moves[cat] = [];
        if (player.moves[cat].includes(moveName)) {
          moveName = `${moveName} G2`;
        }
        if (typeof learnPlayerMove === "function") {
          const lRes = learnPlayerMove(player, moveName, cat, { source: "level", role, level: mLvl, front: mLvl >= 10 });
          if (lRes?.added || lRes?.upgraded) {
            learned.push({ move: moveName, cat, level: mLvl, ...(lRes?.replacedMove ? { replacedMove: lRes.replacedMove } : {}) });
          }
        } else if (!player.moves[cat].includes(moveName)) {
          if (mLvl >= 10) player.moves[cat].unshift(moveName);
          else player.moves[cat].push(moveName);
          learned.push({ move: moveName, cat, level: mLvl });
        }
      }
    });
  }

  if (learned.length > 0 && typeof syncPlayerHissatsuSummary === "function") {
    syncPlayerHissatsuSummary(player, role);
  } else if (learned.length > 0) {
    const order =
      role === "GK"
        ? ["GK", "DF", "SH", "OF"]
        : role === "DF"
        ? ["DF", "OF", "SH", "GK"]
        : role === "MF"
        ? ["OF", "SH", "DF", "GK"]
        : ["SH", "OF", "DF", "GK"];
    player.hissatsu = [
      ...(player.moves[order[0]] || []),
      ...(player.moves[order[1]] || [])
    ]
      .slice(0, 2)
      .join(" / ");
  }
  return learned;
}

function getXpForNextLevel(lvl) {
  const l = Math.max(1, Math.round(lvl || 1));
  if (typeof isStoryMode === "function" && isStoryMode()) {
    return Math.round(185 + (l - 1) * 44 + Math.pow(Math.max(0, l - 1), 1.60) * 12);
  }
  return Math.round(115 + (l - 1) * 24 + Math.pow(Math.max(0, l - 1), 1.55) * 6);
}

function gainPlayerXp(player, amount, slotRole = null) {
  const storyOvrOn =
    typeof isStoryStatOvrMode === "function" &&
    isStoryStatOvrMode() &&
    typeof applyStoryStatDevelopment === "function" &&
    typeof distributeStoryXpAsDevPoints === "function";

  if (storyOvrOn) {
    const role = slotRole || player?.pos || "MF";
    if (!player || !amount) {
      const curOvr = player ? getEffectiveOvr(player, role, Boolean(player._isOpponent)) : 75;
      const curPct = player && typeof getStoryPlayerDevProgressPct === "function" ? getStoryPlayerDevProgressPct(player, role) : 0;
      return {
        xpGained: 0,
        levelsGained: 0,
        ovrGained: 0,
        ovrBefore: curOvr,
        ovrAfter: curOvr,
        levelBefore: curOvr,
        levelAfter: curOvr,
        leveledUp: false,
        statUps: {},
        currentXp: curPct,
        learnedMoves: [],
        xpPctBefore: curPct,
        xpPctAfter: curPct,
        isStoryOvrMode: true
      };
    }
    const rawMap = distributeStoryXpAsDevPoints(role, amount);
    const res = applyStoryStatDevelopment(player, role, rawMap);
    return {
      xpGained: res.devPointsGained,
      levelsGained: res.ovrGained,
      ovrGained: res.ovrGained,
      ovrBefore: res.ovrBefore,
      ovrAfter: res.ovrAfter,
      levelBefore: res.ovrBefore,
      levelAfter: res.ovrAfter,
      leveledUp: res.ovrGained > 0,
      statUps: res.statUps,
      currentXp: res.progAfter,
      learnedMoves: res.learnedMoves || [],
      xpPctBefore: res.progBefore,
      xpPctAfter: res.progAfter,
      isStoryOvrMode: true
    };
  }

  if (!player || !amount) {
    const curL = player ? getPlayerLevel(player) : 1;
    const curNeed = getXpForNextLevel(curL);
    const curPct = curL >= 30 ? 100 : Math.max(0, Math.min(100, Math.round((((player?.xp) || 0) / Math.max(1, curNeed)) * 100)));
    return {
      xpGained: 0,
      levelsGained: 0,
      ovrGained: 0,
      currentXp: player?.xp || 0,
      learnedMoves: [],
      levelBefore: curL,
      levelAfter: curL,
      leveledUp: false,
      xpPctBefore: curPct,
      xpPctAfter: curPct
    };
  }
  const levelBefore = getPlayerLevel(player);
  const xpBefore = Number(player.xp) || 0;
  const needBefore = getXpForNextLevel(levelBefore);
  const xpPctBefore = levelBefore >= 30 ? 100 : Math.max(0, Math.min(100, Math.round((xpBefore / Math.max(1, needBefore)) * 100)));
  if (levelBefore >= 30) {
    player.xp = 0;
    return {
      xpGained: 0,
      levelsGained: 0,
      ovrGained: 0,
      currentXp: 0,
      learnedMoves: [],
      levelBefore: 30,
      levelAfter: 30,
      leveledUp: false,
      xpPctBefore: 100,
      xpPctAfter: 100
    };
  }
  player.xp = xpBefore + amount;
  let levelsGained = 0;
  while (getPlayerLevel(player) < 30) {
    const need = getXpForNextLevel(getPlayerLevel(player));
    if (player.xp < need) break;
    player.xp -= need;
    player.level = getPlayerLevel(player) + 1;
    levelsGained++;
  }
  const levelAfter = getPlayerLevel(player);
  if (levelAfter >= 30) {
    player.xp = 0;
  }
  const needAfter = getXpForNextLevel(levelAfter);
  const xpPctAfter = levelAfter >= 30 ? 100 : Math.max(0, Math.min(100, Math.round(((player.xp || 0) / Math.max(1, needAfter)) * 100)));
  const learnedMoves = levelsGained > 0 ? checkAndLearnLevelMoves(player, slotRole || player.pos) : [];
  return {
    xpGained: amount,
    levelsGained,
    ovrGained: levelsGained,
    currentXp: player.xp,
    learnedMoves,
    levelBefore,
    levelAfter,
    leveledUp: levelsGained > 0,
    xpPctBefore,
    xpPctAfter
  };
}

function buildUnifiedXpGainPanelHTML(report, opts = {}) {
  const cards = Array.isArray(report) ? report : (Array.isArray(report?.cards) ? report.cards : []);
  if (cards.length === 0) return "";
  const isStoryOvr = typeof isStoryStatOvrMode === "function" && isStoryStatOvrMode();
  const compact = Boolean(opts.compact);
  const grid5 = Boolean(opts.grid5 || compact);
  const eyebrow = opts.eyebrow || report?.eyebrow || "";
  const title = opts.title || report?.title || "";
  const subtitle = opts.subtitle || report?.subtitle || "";
  const summaryPillsList = Array.isArray(opts.summaryPills) ? opts.summaryPills : (Array.isArray(report?.summaryPills) ? report.summaryPills : []);

  const computedSummary = summaryPillsList.length > 0 ? summaryPillsList : (() => {
    const out = [];
    const cnt = { perfect: 0, great: 0, good: 0, normal: 0, poor: 0, lvlup: 0 };
    let totalXp = 0;
    cards.forEach((c) => {
      if (c.isInjured) return;
      const tk = c.tierKey || c.tier?.key || (c.leveledUp || (c.levelsGained || 0) > 0 || (c.ovrGained || 0) > 0 ? "perfect" : "normal");
      if (cnt[tk] !== undefined) cnt[tk]++;
      if (c.leveledUp || (c.levelsGained || 0) > 0 || (c.ovrGained || 0) > 0) cnt.lvlup++;
      totalXp += Math.round(Number(c.xpGained) || 0);
    });
    if (totalXp > 0) out.push({ cls: "is-normal", text: isStoryOvr ? `⚡ +${Math.round(totalXp)} Evolução` : `⚡ +${Math.round(totalXp)} XP Total` });
    if (cnt.lvlup > 0) out.push({ cls: "is-perfect", text: isStoryOvr ? `★ ${cnt.lvlup} OVR+` : `★ ${cnt.lvlup} Level Up` });
    if (cnt.perfect > 0 && !cnt.lvlup) out.push({ cls: "is-perfect", text: `★ ${cnt.perfect} Destaque` });
    if (cnt.great > 0) out.push({ cls: "is-great", text: `🔥 ${cnt.great} Excelente` });
    if (cnt.good > 0) out.push({ cls: "is-good", text: `✓ ${cnt.good} Bem` });
    return out;
  })();

  const summaryHTML = computedSummary.length > 0
    ? `<div class="str-summary-bar">${computedSummary.map((sp) => (typeof sp === "string" ? sp : `<span class="str-sum-pill ${escapeHtmlAttr(sp.cls || "is-normal")}">${escapeHtml(sp.text || "")}</span>`)).join("")}</div>`
    : "";

  const headerHTML = (eyebrow || title || subtitle) && !compact
    ? `
      <div class="uxp-head">
        <div class="uxp-head-left">
          ${eyebrow ? `<span class="uxp-eyebrow">${escapeHtml(eyebrow)}</span>` : ""}
          ${title ? `<strong class="uxp-title">${escapeHtml(title)}</strong>` : ""}
        </div>
        ${subtitle ? `<span class="uxp-sub">${escapeHtml(subtitle)}</span>` : ""}
      </div>
    `
    : "";

  const cardsHTML = cards.map((pc, idx) => {
    const rawName = String(pc.name || "Atleta");
    const nameParts = rawName.trim().split(/\s+/);
    const shortNm = nameParts.length > 1 ? nameParts[nameParts.length - 1] : rawName;
    const role = pc.role || "MF";
    const ovrBefore = pc.ovrBefore ?? pc.levelBefore ?? pc.oldLevel ?? pc.prevLevel ?? 75;
    const ovrAfter = pc.ovrAfter ?? pc.levelAfter ?? pc.newLevel ?? ovrBefore;
    const leveled = Boolean(pc.leveledUp || (pc.levelsGained || 0) > 0 || (isStoryOvr && ovrAfter > ovrBefore));
    const lvlBefore = pc.levelBefore ?? pc.oldLevel ?? pc.prevLevel ?? 1;
    const lvlAfter = pc.levelAfter ?? pc.newLevel ?? lvlBefore;
    const tierKey = pc.tierKey || pc.tier?.key || (leveled ? "perfect" : pc.isFocus ? "good" : "normal");
    const tierShort = pc.tierShort || pc.tier?.short || (leveled ? (isStoryOvr ? "OVR +1" : "LEVEL UP") : pc.rating != null ? `NOTA ${Number(pc.rating).toFixed(1)}` : pc.isScorer ? "GOL!" : pc.isBench ? "BANCO" : (isStoryOvr ? "EVOL" : "XP"));
    const rightBadge = pc.rightPill || (pc.rating != null ? `★ ${Number(pc.rating).toFixed(1)}` : (pc.pwrGained > 0 ? `+${pc.pwrGained} PWR` : pc.isBench && !pc.isSubIn ? "RESERVA" : ""));
    const xpFrom = leveled ? 0 : (typeof pc.xpPctBefore === "number" ? pc.xpPctBefore : 0);
    const xpTo = typeof pc.xpPctAfter === "number" ? pc.xpPctAfter : Math.min(100, Math.max(10, xpFrom + 18));
    const xpDelay = (0.06 + Math.min(idx, 17) * 0.04).toFixed(3);

    const deltaChips = [];
    if (pc.deltas && typeof pc.deltas === "object") {
      Object.entries(pc.deltas).forEach(([k, v]) => {
        if (v > 0) deltaChips.push(`<span class="sdr-stat-chip">+${v} ${escapeHtml(String(k).toUpperCase())}</span>`);
      });
    } else if (pc.statUps && typeof pc.statUps === "object") {
      Object.entries(pc.statUps).forEach(([k, v]) => {
        if (v > 0) deltaChips.push(`<span class="sdr-stat-chip">+${v} ${escapeHtml(String(k).toUpperCase())}</span>`);
      });
    } else if (Array.isArray(pc.statGains)) {
      pc.statGains.forEach((sg) => {
        if (sg && sg.delta > 0) deltaChips.push(`<span class="sdr-stat-chip">+${sg.delta} ${escapeHtml(String(sg.label || sg.key || "").toUpperCase())}</span>`);
      });
    }
    if (Array.isArray(pc.statTags)) {
      pc.statTags.forEach((tg) => {
        if (tg) deltaChips.push(`<span class="sdr-stat-chip is-perf">${escapeHtml(tg)}</span>`);
      });
    }
    if (pc.extraBadge) {
      deltaChips.push(`<span class="sdr-stat-chip is-extra">${escapeHtml(pc.extraBadge)}</span>`);
    }

    const moveChips = (Array.isArray(pc.learnedMoves) ? pc.learnedMoves : [])
      .map((mv) => `<span class="str-move-chip">⚡ ${escapeHtml(typeof mv === "string" ? mv : (mv?.move || mv?.name || "Técnica"))}</span>`)
      .join("");

    const xpDisplay = Math.round(Number(pc.xpGained) || 0);
    const tip = isStoryOvr
      ? `${rawName} · ${role} · OVR ${ovrBefore}→${ovrAfter} · +${xpDisplay} Evolução`
      : `${rawName} · ${role} · Nv.${lvlBefore}→${lvlAfter} · +${xpDisplay} XP`;
    const metaLabel = isStoryOvr
      ? `${escapeHtml(role)} · OVR ${ovrAfter}${leveled ? ` <b class="sdr-lvl-up">↑ OVR+</b>` : ""}`
      : `${escapeHtml(role)} · Nv.${lvlAfter}${leveled ? ` <b class="sdr-lvl-up">↑ Nv.+</b>` : ""}`;
    const footLabel = isStoryOvr
      ? (leveled ? `OVR ${ovrBefore}→${ovrAfter}` : `+${xpDisplay} EVOL`)
      : `+${xpDisplay} XP`;
    return `
      <div class="sdr-pcard is-tier-${escapeHtmlAttr(tierKey)} ${leveled ? "is-lvlup" : ""}" data-tip="${escapeHtmlAttr(tip)}">
        <div class="str-tier-row">
          <span class="str-tier-badge is-${escapeHtmlAttr(tierKey)}">${escapeHtml(tierShort)}</span>
          ${rightBadge ? `<span class="str-energy-pill">${escapeHtml(rightBadge)}</span>` : ""}
        </div>
        <div class="sdr-pcard-top">
          ${pc.sprite ? `<img src="${pc.sprite}" alt="${escapeHtmlAttr(rawName)}" />` : ""}
          <div class="sdr-pcard-meta">
            <strong>${pc.isBench && !pc.isSubIn ? "[R] " : ""}${escapeHtml(shortNm)}</strong>
            <small>${metaLabel}</small>
          </div>
        </div>
        <div class="sdr-pcard-xpbar"><span style="--xp-from:${xpFrom}%; --xp-to:${xpTo}%; width:${xpTo}%; animation-delay:${xpDelay}s;"></span></div>
        <div class="sdr-pcard-foot">
          <span class="sdr-xp-txt">${escapeHtml(footLabel)}</span>
          ${deltaChips.length > 0 ? `<div class="sdr-chips-row">${deltaChips.join("")}</div>` : ""}
        </div>
        ${moveChips ? `<div class="str-moves-row">${moveChips}</div>` : ""}
      </div>
    `;
  }).join("");

  return `
    <div class="story-train-result-card is-unified-xp-card ${compact ? "is-uxp-compact" : ""}">
      ${headerHTML}
      ${summaryHTML}
      <div class="sdr-players-grid is-train-result-grid ${grid5 ? "is-uxp-grid-5" : ""}">
        ${cardsHTML}
      </div>
    </div>
  `;
}
if (typeof window !== "undefined") {
  window.buildUnifiedXpGainPanelHTML = buildUnifiedXpGainPanelHTML;
}

function buildStreet5v5Matchup() {
  const slots = getSlots();
  const pickUserByRole = (role, usedSet) => {
    const exact = slots.filter((s) => s.role === role && state.squad[s.id] && !usedSet.has(s.id));
    const pool = exact.length > 0 ? exact : slots.filter((s) => s.role !== "GK" && state.squad[s.id] && !usedSet.has(s.id));
    const fallbackPool = pool.length > 0 ? pool : slots.filter((s) => state.squad[s.id] && !usedSet.has(s.id));
    const chosenSlot = fallbackPool[Math.floor(Math.random() * fallbackPool.length)];
    if (!chosenSlot) return null;
    usedSet.add(chosenSlot.id);
    return { slot: chosenSlot, player: state.squad[chosenSlot.id], role: chosenSlot.role };
  };
  const usedUser = new Set();
  const userQuintet = ["GK", "DF", "MF", "MF", "FW"]
    .map((r) => pickUserByRole(r, usedUser))
    .filter(Boolean);

  const usedOppIds = getPickedPlayerIds();
  const isStory5v5 = typeof isStoryMode === "function" && isStoryMode();
  const normKey = (p) =>
    typeof normalizeStoryPlayerKey === "function"
      ? normalizeStoryPlayerKey(p)
      : String(p?.fullName || p?.name || "").trim().toLowerCase();
  const usedFullNames = new Set(
    Object.values(state.squad)
      .filter(Boolean)
      .map((p) => normKey(p))
  );
  if (isStory5v5 && state.storyRun) {
    if (typeof getAllOccupiedStoryPlayerKeys === "function") {
      getAllOccupiedStoryPlayerKeys(state.storyRun).forEach((k) => {
        if (k) usedFullNames.add(k);
      });
    } else {
      (state.storyRun.bench || []).forEach((p) => {
        if (p) usedFullNames.add(normKey(p));
      });
      (state.storyRun.leagueFullNames || []).forEach((fn) => {
        if (fn) usedFullNames.add(normKey({ fullName: fn, name: fn }));
      });
    }
  }
  const rawFreeAgentCands =
    isStory5v5 && typeof getStoryFreeAgent5v5Candidates === "function"
      ? getStoryFreeAgent5v5Candidates()
      : null;
  const freeAgentCands = isStory5v5 && Array.isArray(rawFreeAgentCands)
    ? (() => {
        const eliteOnly = rawFreeAgentCands.filter((c) => (Number(c?.player?.ovr) || 0) >= 80);
        return eliteOnly.length >= 5 ? eliteOnly : rawFreeAgentCands;
      })()
    : rawFreeAgentCands;

  const starCandidates = [];
  if (freeAgentCands && freeAgentCands.length >= 5) {
    freeAgentCands.forEach((c) => {
      if ((c.player?.ovr || 0) >= 84) starCandidates.push(c);
    });
    if (starCandidates.length === 0) starCandidates.push(...freeAgentCands);
  } else {
    if (isStory5v5 && freeAgentCands && freeAgentCands.length > 0) {
      starCandidates.push(...freeAgentCands);
    }
    if (starCandidates.length === 0) {
      DB.teams.forEach((t) => {
        t.players.forEach((p) => {
          const fn = normKey(p);
          if (!usedOppIds.has(p.id) && fn && !usedFullNames.has(fn) && (isStory5v5 ? p.ovr >= 80 : p.ovr >= 87)) {
            starCandidates.push({
              player: p,
              teamName: isStory5v5 ? (p._isGameScout ? "Scout Livre (Inazuma)" : "Agente Livre (Sem Clube)") : t.name,
              teamId: isStory5v5 ? "free_agent" : t.id,
              emblem: isStory5v5 ? (UI.ffLogo || "") : t.emblem,
              role: p.pos
            });
          }
        });
      });
    }
  }
  const starRecruit = starCandidates.length > 0
    ? starCandidates[Math.floor(Math.random() * starCandidates.length)]
    : null;
  if (starRecruit) {
    usedOppIds.add(starRecruit.player.id);
    const sKey = normKey(starRecruit.player);
    if (sKey) usedFullNames.add(sKey);
    const fn = String(starRecruit.player?.fullName || starRecruit.player?.name || "").toLowerCase();
    const canonK = typeof CHARACTER_CANONICAL_KESHINS !== "undefined"
      ? CHARACTER_CANONICAL_KESHINS.find((c) => fn.includes(c.match))
      : null;
    const uiMap = typeof UI !== "undefined" ? UI : {};
    if (canonK) {
      starRecruit.previewKeshin = {
        name: canonK.name,
        iconKey: canonK.iconKey,
        icon: uiMap[canonK.iconKey] || uiMap.keshinIcon || "",
        move: canonK.move,
        moveCat: canonK.moveCat,
      };
    } else if ((starRecruit.player?.ovr || 0) >= 91 && Math.random() < 0.28 && typeof pickCanonicalKeshinForPlayer === "function") {
      starRecruit.previewKeshin = pickCanonicalKeshinForPlayer(
        starRecruit.player,
        starRecruit.role || "MF",
        new Set(),
        Math.floor(Math.random() * 1000)
      );
    } else {
      starRecruit.previewKeshin = null;
    }
  }

  let starPlaced = false;
  let pickedScoutCount = starRecruit?.player?._isGameScout ? 1 : 0;
  let pickedSlotNum = 0;
  const pickOppByRole = (role) => {
    pickedSlotNum++;
    if (starRecruit && !starPlaced && starRecruit.role === role) {
      starPlaced = true;
      return starRecruit;
    }
    const cands = [];
    if (freeAgentCands && freeAgentCands.length >= 5) {
      const rolePool = [];
      const flexPool = [];
      freeAgentCands.forEach((c) => {
        const fn = normKey(c.player);
        if (!usedOppIds.has(c.player.id) && fn && !usedFullNames.has(fn)) {
          const alts = Array.isArray(c.player?.altPositions) ? c.player.altPositions : [];
          if (c.role === role) rolePool.push(c);
          else if (alts.includes(role)) flexPool.push(c);
        }
      });
      const basePool = rolePool.length > 0 ? rolePool : flexPool;
      const wantScoutMix = pickedScoutCount < 2 || (pickedScoutCount < 3 && pickedSlotNum % 2 === 1);
      if (isStory5v5 && wantScoutMix) {
        const scoutMatches = basePool.filter((c) => c.player?._isGameScout);
        if (scoutMatches.length > 0) cands.push(...scoutMatches);
      }
      if (cands.length === 0) cands.push(...basePool);
      if (cands.length === 0) {
        freeAgentCands.forEach((c) => {
          const fn = normKey(c.player);
          if (!usedOppIds.has(c.player.id) && fn && !usedFullNames.has(fn)) cands.push(c);
        });
      }
    } else {
      if (isStory5v5 && freeAgentCands && freeAgentCands.length > 0) {
        freeAgentCands.forEach((c) => {
          const fn = normKey(c.player);
          if (!usedOppIds.has(c.player.id) && fn && !usedFullNames.has(fn) && c.role === role) {
            cands.push(c);
          }
        });
      }
      if (cands.length === 0) {
        DB.teams.forEach((t) => {
          t.players.forEach((p) => {
            const fn = normKey(p);
            const ovrOk = isStory5v5 ? (p.ovr || 0) >= 80 : (p.ovr >= 76 && p.ovr <= 89);
            if (!usedOppIds.has(p.id) && fn && !usedFullNames.has(fn) && p.pos === role && ovrOk) {
              cands.push({
                player: p,
                teamName: isStory5v5 ? "Agente Livre (Sem Clube)" : t.name,
                teamId: isStory5v5 ? "free_agent" : t.id,
                emblem: isStory5v5 ? (UI.ffLogo || "") : t.emblem,
                role
              });
            }
          });
        });
      }
    }
    if (cands.length === 0) {
      DB.teams.forEach((t) => {
        t.players.forEach((p) => {
          const fn = normKey(p);
          if (!usedOppIds.has(p.id) && fn && !usedFullNames.has(fn) && (!isStory5v5 || (p.ovr || 0) >= 80)) {
            cands.push({
              player: p,
              teamName: isStory5v5 ? "Agente Livre (Sem Clube)" : t.name,
              teamId: isStory5v5 ? "free_agent" : t.id,
              emblem: isStory5v5 ? (UI.ffLogo || "") : t.emblem,
              role: p.pos || role
            });
          }
        });
      });
    }
    const picked = cands.length > 0
      ? cands[Math.floor(Math.random() * cands.length)]
      : null;
    if (!picked) return null;
    if (picked.player?._isGameScout) pickedScoutCount++;
    usedOppIds.add(picked.player.id);
    const pKey = normKey(picked.player);
    if (pKey) usedFullNames.add(pKey);
    return picked;
  };
  const oppQuintet = ["GK", "DF", "MF", "MF", "FW"].map(pickOppByRole).filter(Boolean);

  return { userQuintet, oppQuintet, starRecruit, status: "READY", miniSt: null, xpSummary: [] };
}

function pickStreetHelperGk(sr = state.storyRun) {
  const occupied = typeof getAllOccupiedStoryPlayerKeys === "function"
    ? getAllOccupiedStoryPlayerKeys(sr, { ignoreFriendlyClubs: true })
    : new Set();
  const userAvgOvr = typeof calcSquadStats === "function" ? (calcSquadStats()?.ovr || 80) : 80;
  const userAvgLvl = typeof getStorySquadAvgLevel === "function" ? (getStorySquadAvgLevel() || 1) : 1;
  const targetOvr = Math.max(70, userAvgOvr - 2);
  const cands = [];
  (DB.teams || []).forEach((tm) => {
    (tm?.players || []).forEach((pl) => {
      if (!pl || pl.pos !== "GK") return;
      const key = typeof normalizeStoryPlayerKey === "function" ? normalizeStoryPlayerKey(pl) : String(pl.name || "").toLowerCase();
      if (key && occupied.has(key)) return;
      cands.push({ player: pl, teamName: "Goleiro de Rua", role: "GK" });
    });
  });
  if (cands.length === 0) {
    (DB.teams || []).forEach((tm) => {
      (tm?.players || []).forEach((pl) => {
        if (pl && pl.pos === "GK") cands.push({ player: pl, teamName: "Goleiro de Rua", role: "GK" });
      });
    });
  }
  cands.sort((a, b) => Math.abs((Number(a.player.ovr) || 75) - targetOvr) - Math.abs((Number(b.player.ovr) || 75) - targetOvr));
  const pool = cands.slice(0, Math.min(cands.length, 10));
  const picked = pool[Math.floor(Math.random() * pool.length)];
  if (!picked) return null;
  const clone = JSON.parse(JSON.stringify(picked.player));
  clone.level = Math.max(1, Math.min(30, userAvgLvl));
  if (typeof checkAndLearnLevelMoves === "function") checkAndLearnLevelMoves(clone, "GK");
  return { player: clone, role: "GK", teamName: "Goleiro de Rua" };
}

function buildRecruitmentChallengeMatchup(target, targetIdx) {
  const sr = state.storyRun;
  const mode = target?.challengeType || "5V5";
  const tRole = ["GK", "DF", "MF", "FW"].includes(target?.role) ? target.role : "MF";
  const meta = typeof getMarketChallengeMeta === "function"
    ? getMarketChallengeMeta(mode, target)
    : { kind: mode, shortBadge: "5×5", mapBadge: "5×5", title: "Desafio 5×5", desc: "Gol de Ouro", ruleLine: "" };

  const slots = typeof getSlots === "function" ? getSlots() : [];
  const healthyEntries = slots
    .map((sl) => ({ slot: sl, player: state.squad?.[sl.id], role: sl.role }))
    .filter((e) => e.player && !(e.player.injury && Number(e.player.injury.gamesLeft) > 0));
  const fallbackEntries = healthyEntries.length > 0
    ? healthyEntries
    : slots.map((sl) => ({ slot: sl, player: state.squad?.[sl.id], role: sl.role })).filter((e) => e.player);

  const scoreEntry = (e) => {
    const ovr = typeof getEffectiveOvr === "function" ? getEffectiveOvr(e.player, e.role) : (e.player?.ovr || 78);
    const cond = typeof getPlayerCondition === "function" ? getPlayerCondition(e.player) : 100;
    return ovr + cond * 0.08;
  };
  const pickBest = (preferRoles = [], excludeSet = new Set()) => {
    const avail = fallbackEntries.filter((e) => !excludeSet.has(e.slot?.id || e.player?.id));
    if (avail.length === 0) return null;
    let pool = [];
    for (const r of preferRoles) {
      pool = avail.filter((e) => e.role === r);
      if (pool.length > 0) break;
    }
    if (pool.length === 0) pool = avail;
    pool.sort((a, b) => scoreEntry(b) - scoreEntry(a));
    const chosen = pool[0];
    if (chosen) excludeSet.add(chosen.slot?.id || chosen.player?.id);
    return chosen;
  };

  if (mode === "5V5") {
    const c5 = buildStreet5v5Matchup();
    if (!c5 || !Array.isArray(c5.oppQuintet) || c5.oppQuintet.length === 0) return null;
    let replaceIdx = c5.oppQuintet.findIndex((op) => op && op.role === tRole);
    if (replaceIdx < 0) replaceIdx = tRole === "GK" ? 0 : Math.min(1, c5.oppQuintet.length - 1);
    const pClone = JSON.parse(JSON.stringify(target.player));
    c5.oppQuintet[replaceIdx] = {
      ...(c5.oppQuintet[replaceIdx] || {}),
      player: pClone,
      role: tRole,
      teamName: target.srcName || "Alvo do Mercado"
    };
    c5.starRecruit = null;
    c5.challengeMode = "5V5";
    c5.challengeMeta = meta;
    c5.betaMarketTrialTargetIdx = Number(targetIdx);
    c5.betaMarketTrialName = target.player.name;
    c5.status = "READY";
    return c5;
  }

  const pClone = JSON.parse(JSON.stringify(target.player));
  const used = new Set();
  let userQuintet = [];
  let oppQuintet = [];

  if (mode === "DEFEND_2V1") {
    const uGk = pickBest(["GK"], used);
    const uDf = pickBest(["DF", "MF", "FW"], used);
    userQuintet = [uGk, uDf].filter(Boolean);
    oppQuintet = [{ player: pClone, role: tRole === "GK" ? "FW" : tRole, teamName: target.srcName || "Alvo do Mercado" }];
  } else if (mode === "ATTACK_1V2") {
    const uAtt = pickBest(["FW", "MF", "DF"], used);
    const streetGk = pickStreetHelperGk(sr);
    userQuintet = [uAtt].filter(Boolean);
    oppQuintet = [
      { player: pClone, role: tRole === "GK" ? "DF" : tRole, teamName: target.srcName || "Alvo do Mercado" },
      ...(streetGk ? [streetGk] : [])
    ];
  } else if (mode === "ATTACK_2V1_DF") {
    const uMf = pickBest(["MF", "FW", "DF"], used);
    const uFw = pickBest(["FW", "MF", "DF"], used);
    const streetGk = pickStreetHelperGk(sr);
    userQuintet = [uMf, uFw].filter(Boolean);
    oppQuintet = [
      { player: pClone, role: tRole === "GK" ? "DF" : tRole, teamName: target.srcName || "Alvo do Mercado" },
      ...(streetGk ? [streetGk] : [])
    ];
  } else if (mode === "ATTACK_2V1_GK") {
    const uMf = pickBest(["MF", "FW", "DF"], used);
    const uFw = pickBest(["FW", "MF", "DF"], used);
    userQuintet = [uMf, uFw].filter(Boolean);
    oppQuintet = [{ player: pClone, role: "GK", teamName: target.srcName || "Alvo do Mercado" }];
  }

  return {
    userQuintet,
    oppQuintet,
    starRecruit: null,
    challengeMode: mode,
    challengeMeta: meta,
    betaMarketTrialTargetIdx: Number(targetIdx),
    betaMarketTrialName: target.player.name,
    status: "READY",
    miniSt: null,
    xpSummary: []
  };
}

function initStreet5v5PitchState(miniSt, c5) {
  const mode = c5?.challengeMode || "5V5";
  const isMiniChallenge = mode !== "5V5";

  const makeNode = (entry, coords, side, idx) => {
    const rawP = entry.player;
    const nextIdx = state.tournament?.prep?.nextStageIdx ?? state.tournament?.stageIndex ?? 0;
    const oppLvl = isMiniChallenge
      ? (Number(rawP.level) || (typeof getStorySquadAvgLevel === "function" ? getStorySquadAvgLevel() : 1))
      : (STAGE_OPPONENT_LEVELS[Math.min(nextIdx, STAGE_OPPONENT_LEVELS.length - 1)] || 1);
    const p = side === "opp" ? { ...rawP, level: oppLvl } : rawP;
    const pLvl = side === "opp" ? oppLvl : getPlayerLevel(p);
    const effOvr = side === "user" && entry.slot ? getEffectiveOvr(p, entry.slot.role) : p.ovr;
    const indivPower = calcIndividualPlayerPower(p, coords.role, pLvl);
    const attrs = calcPlayerAttributes(p, coords.role, pLvl);
    return {
      uid: `${side === "user" ? "u5" : "o5"}_${coords.key}`,
      side,
      slotId: entry.slot?.id || coords.key,
      role: coords.role,
      tacticalRole: coords.tacticalRole,
      label: coords.label,
      player: p,
      effOvr,
      level: pLvl,
      indivPower,
      attrs,
      spd: attrs.vel,
      stamina: 100,
      baseX: coords.x,
      baseY: coords.y,
      x: coords.x,
      y: coords.y,
      vx: 0,
      vy: 0,
      maxSpeed: calcNodeBaseSpeed(coords.tacticalRole, effOvr, p) * 1.12,
      targetX: coords.x,
      targetY: coords.y,
      targetSprint: 0.95,
      duelCooldown: 0,
      staggerTimer: 0,
      receiveDashUntil: 0,
      carryTime: 0,
      decisionTimer: isMiniChallenge ? 0.12 : (0.2 + (idx % 3) * 0.08),
      wanderPhase: idx * 1.27
    };
  };

  let userCoords;
  let oppCoords;
  let startSide;
  let startNode;
  let ballX = 50;
  let ballY = 50;
  let justKickedOff = true;
  let challengeMeta = null;

  if (mode === "DEFEND_2V1") {
    userCoords = [
      { key: "GK", role: "GK", tacticalRole: "GK", label: "GOL", x: 9, y: 50 },
      { key: "DF", role: "DF", tacticalRole: "CB", label: "ZAG", x: 35, y: 50 }
    ];
    oppCoords = [
      { key: "FW", role: "FW", tacticalRole: "ST", label: "ATA", x: 60, y: 50 }
    ];
    startSide = "opp";
    ballX = 60;
    ballY = 50;
    justKickedOff = false;
    challengeMeta = {
      kind: "DEFEND_2V1",
      attackSide: "opp",
      mustBeatDefender: true,
      targetName: c5.betaMarketTrialName || "Craque",
      maxMinute: 35
    };
  } else if (mode === "ATTACK_1V2") {
    userCoords = [
      { key: "FW", role: "FW", tacticalRole: "ST", label: "ATA", x: 40, y: 50 }
    ];
    oppCoords = [
      { key: "DF", role: "DF", tacticalRole: "CB", label: "ZAG", x: 65, y: 50 },
      { key: "GK", role: "GK", tacticalRole: "GK", label: "GOL", x: 91, y: 50 }
    ];
    startSide = "user";
    ballX = 40;
    ballY = 50;
    justKickedOff = false;
    challengeMeta = {
      kind: "ATTACK_1V2",
      attackSide: "user",
      mustBeatDefender: true,
      targetName: c5.betaMarketTrialName || "Defensor",
      maxMinute: 35
    };
  } else if (mode === "ATTACK_2V1_DF") {
    userCoords = [
      { key: "MF", role: "MF", tacticalRole: "CM", label: "MEI", x: 38, y: 42 },
      { key: "FW", role: "FW", tacticalRole: "ST", label: "ATA", x: 45, y: 62 }
    ];
    oppCoords = [
      { key: "DF", role: "DF", tacticalRole: "CB", label: "ZAG", x: 65, y: 50 },
      { key: "GK", role: "GK", tacticalRole: "GK", label: "GOL", x: 91, y: 50 }
    ];
    startSide = "user";
    ballX = 38;
    ballY = 42;
    justKickedOff = false;
    challengeMeta = {
      kind: "ATTACK_2V1_DF",
      attackSide: "user",
      mustBeatDefender: false,
      targetName: c5.betaMarketTrialName || "Defensor",
      maxMinute: 35
    };
  } else if (mode === "ATTACK_2V1_GK") {
    userCoords = [
      { key: "MF", role: "MF", tacticalRole: "CM", label: "MEI", x: 44, y: 42 },
      { key: "FW", role: "FW", tacticalRole: "ST", label: "ATA", x: 52, y: 62 }
    ];
    oppCoords = [
      { key: "GK", role: "GK", tacticalRole: "GK", label: "GOL", x: 91, y: 50 }
    ];
    startSide = "user";
    ballX = 44;
    ballY = 42;
    justKickedOff = false;
    challengeMeta = {
      kind: "ATTACK_2V1_GK",
      attackSide: "user",
      mustBeatDefender: false,
      targetName: c5.betaMarketTrialName || "Goleiro",
      maxMinute: 35
    };
  } else {
    userCoords = [
      { key: "GK", role: "GK", tacticalRole: "GK", label: "GOL", x: 9, y: 50 },
      { key: "DF", role: "DF", tacticalRole: "CB", label: "ZAG", x: 24, y: 50 },
      { key: "MF1", role: "MF", tacticalRole: "CM", label: "MEI", x: 37, y: 27 },
      { key: "MF2", role: "MF", tacticalRole: "CM", label: "MEI", x: 37, y: 73 },
      { key: "FW", role: "FW", tacticalRole: "ST", label: "ATA", x: 47, y: 50 }
    ];
    oppCoords = [
      { key: "GK", role: "GK", tacticalRole: "GK", label: "GOL", x: 91, y: 50 },
      { key: "DF", role: "DF", tacticalRole: "CB", label: "ZAG", x: 76, y: 50 },
      { key: "MF1", role: "MF", tacticalRole: "CM", label: "MEI", x: 63, y: 27 },
      { key: "MF2", role: "MF", tacticalRole: "CM", label: "MEI", x: 63, y: 73 },
      { key: "FW", role: "FW", tacticalRole: "ST", label: "ATA", x: 53, y: 50 }
    ];
    startSide = Math.random() < 0.55 ? "user" : "opp";
  }

  const userNodes = c5.userQuintet.map((entry, idx) => makeNode(entry, userCoords[idx] || userCoords[userCoords.length - 1], "user", idx));
  const oppNodes = c5.oppQuintet.map((entry, idx) => makeNode(entry, oppCoords[idx] || oppCoords[oppCoords.length - 1], "opp", idx));

  if (isMiniChallenge) {
    startNode = startSide === "user" ? userNodes[0] : oppNodes[0];
  } else {
    const startPool = startSide === "user" ? userNodes : oppNodes;
    startNode = startPool[4] || startPool[2] || startPool[0];
    if (startNode) {
      startNode.x = 50;
      startNode.y = 50;
      startNode.targetX = 50;
      startNode.targetY = 50;
    }
  }

  const pitch = {
    is5v5: true,
    challengeMeta,
    userNodes,
    oppNodes,
    oppTeamName: miniSt.oppTeam.name,
    initialSide: startSide,
    ballSide: startSide,
    ballMode: "CARRIED",
    carrierUid: startNode ? startNode.uid : (userNodes[0]?.uid || "u5_FW"),
    challengerUid: null,
    chaserUid: null,
    ballX,
    ballY,
    ballZ: 0,
    ballVx: 0,
    ballVy: 0,
    ballVz: 0,
    synergyLinkFx: null,
    camX: isMiniChallenge ? Math.round((ballX + 65) * 0.5) : 50,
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
    justKickedOff,
    passTrail: null,
    interceptTweens: [],
    floatBadge: null,
    nodeBadges: {},
    goalFlashSide: null,
    goalFlashUntil: 0,
    simTime: 0,
    minuteFloat: 0,
    matchSupport: { userTeamSupport: 2.2, oppTeamSupport: 2.0, ovrDiff: 0 },
    ticker: isMiniChallenge
      ? `0' ${c5.challengeMeta?.title || "Desafio no Campinho"}! ${c5.challengeMeta?.ruleLine || "Valendo recrutamento!"}`
      : `0' Bola rolando no 5x5! Quem fizer o 1º gol vence!`,
    lastClashMinute: -10,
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
      playerStats: {}
    }
  };
  recomputePitchTargets(pitch);
  return pitch;
}

function openBetweenMatchPrep(nextStageIdx, opts = {}) {
  clearTournamentTimers(false);
  const t = state.tournament;
  if (t?._preMatchConfigSnapshot && typeof restorePreMatchConfigSnapshot === "function") {
    restorePreMatchConfigSnapshot(t);
  }
  if (!t.prepBonuses) {
    t.prepBonuses = {
      xp: 0,
      chem: 0,
      power: 0,
      staminaMul: 1,
      lateMatchNoStaminaLoss: false,
      permanentDoublePrep: false,
      efficiencyLvl: 0,
      restLvl: 0,
      recoveryLvl: 0,
      enduranceLvl: 0,
      wingExplosionLvl: 0,
      midSynergyLvl: 0,
      defBlockLvl: 0,
      hissatsuMasteryLvl: 0,
      xpSpiritLvl: 0,
      passBypassLvl: 0,
      counterShotLvl: 0,
      dribbleEdgeLvl: 0,
      log: []
    };
  }
  t.nextMatchEnergyMul = 1;
  t.nextMatchChatBuffs = [];
  let autoRestMsg = null;
  if (opts && opts.worldFullRest) {
    t.teamEnergy = 100;
    autoRestMsg = `${prepAssetIconHTML(UI.ffLogo, "")} Viagem para a Ilha Liocott: Energia do elenco restaurada para 100%!`;
  } else if (nextStageIdx > 0 && !(typeof isStoryMode === "function" && isStoryMode())) {
    const prevE = Math.round(getTeamEnergy());
    const recGain = 20 + (t.prepBonuses?.recoveryLvl || 0) * 5;
    const nextE = Math.round(adjustTeamEnergy(recGain));
    if (nextE > prevE) {
      autoRestMsg = `${prepAssetIconHTML(UI.sportsDrink || UI.raimonEmblem, "")} Você recuperou +${nextE - prevE}% de Energia entre as partidas (${prevE}% ➔ ${nextE}%).`;
    }
  }
  // Até 3 ações por preparação na cidade (ou 4 com a passiva permanente do treinador)
  const allowedEvents = t.prepBonuses.permanentDoublePrep ? 4 : 3;
  // Limpa marcação especial do adversário anterior ao iniciar a preparação de uma nova partida
  getTactics().markedOppId = null;

  t.prep = {
    nextStageIdx,
    phase: "CHOOSE_LOC",
    activeTab: "city",
    locId: null,
    event: null,
    choices: [], // 3 opções sorteadas para o jogador escolher 1
    isSpinningSlots: false,
    slotsSpun: [false, false, false],
    eventsTotal: allowedEvents,
    eventsRemaining: allowedEvents,
    restUsedThisRound: false,
    lastActionWasFreeRest: false,
    autoRestMsg,
    usedEventIdsThisRound: [],
    synergySelectedSlots: [],
    teamChats: [],
    activeChatId: null,
    chatReturnPhase: "CHOOSE_LOC",
    appliedMsg: null,
    clash5v5: null,
    recruitCandidate: null,
    pendingStarterSwap: null,
    riskTargetSlotId: null
  };
  if (typeof isBetaMode === "function" && isBetaMode() && typeof generateInitialRoundTeamChats === "function") {
    generateInitialRoundTeamChats(t);
  }
  const shouldStoryAnnounce = typeof isStoryMode === "function" && isStoryMode() && state.storyRun && state.storyRun.phase !== "PRESEASON";
  if (shouldStoryAnnounce && typeof syncAndAnnounceStoryMatchDay === "function") {
    syncAndAnnounceStoryMatchDay(nextStageIdx, state.storyRun, t, { deferModal: true });
  }
  renderAll();
  if (shouldStoryAnnounce && typeof flushPendingStoryDaySplash === "function") {
    flushPendingStoryDaySplash();
  }
}

function isPrepNightTime(t = state.tournament) {
  const prep = t?.prep;
  if (!prep) return false;
  if (prep.restUsedThisRound) return true;
  if ((prep.eventsRemaining || 0) <= 0) return true;
  const curE = Math.round(getTeamEnergy());
  const nonRestCosts = getPrepLocationsCatalog()
    .filter((l) => !l.isRestLocation)
    .map((l) => getPrepLocationCost(l, t));
  const cheapestCost = nonRestCosts.length > 0 ? Math.min(...nonRestCosts) : 0;
  return curE < cheapestCost;
}

function buildCityPlotOptionPitch(ev, side, myName, otherName) {
  if (!ev) return side === "A" ? `Confia na minha escolha, professor!` : `Minha ideia ajuda muito mais o grupo!`;
  const title = ev.title || "essa opção";
  const id = String(ev.id || "");
  const bk = String(ev.buffKey || "");
  const isSideA = side === "A";

  if (id === "hibiki_ramen") {
    return isSideA
      ? `Professor, leva o time pro "${title}"! Sentar todo mundo na barraca do Mestre Hibiki acalma os ânimos e devolve energia!`
      : `Nem tudo se resolve correndo, ${otherName}: "${title}" junta o elenco inteiro e tira esse clima pesado!`;
  }
  if (id === "tactical_visor" || bk === "passBypassLvl" || bk === "midSynergyLvl") {
    return isSideA
      ? `Professor, com "${title}" a bola vai chegar limpa lá na frente sem o rival cortar nossos passes!`
      : `Sem visão e posse limpa a gente só corre à toa! Temos que fechar "${title}" hoje!`;
  }
  if (id === "raimon_keeper_gloves" || id === "glove_legend" || bk === "gkReflexLvl" || bk === "defBlockLvl") {
    return isSideA
      ? `Segura a barra lá atrás com "${title}", professor! Com a defesa blindada o resto do time sobe confiante!`
      : `Para de olhar só pro ataque, ${otherName}! "${title}" fecha o gol e garante o resultado!`;
  }
  if (id === "keshin_charm" || ev.kind === "KESHIN_PICK" || bk === "keshinSurgeLvl") {
    return isSideA
      ? `Hora de elevar o nível da Incorporação com "${title}"! No jogo grande isso decide sozinho!`
      : `Se for para virar o jogo na raça, professor, investe logo em "${title}"!`;
  }
  if (id === "shoes_legend" || id === "shoes_thunder" || bk === "wingExplosionLvl" || bk === "dribbleEdgeLvl") {
    return isSideA
      ? `Me dá "${title}", professor! Eu quebro a linha no 1x1 e resolvo na velocidade!`
      : `Falta explosão na frente! Escolhe "${title}" que a zaga rival não acompanha!`;
  }
  if (id === "spike_block" || bk === "pressStealLvl" || bk === "counterShotLvl") {
    return isSideA
      ? `Com "${title}" a gente sufoca a saída de bola deles e castiga no erro!`
      : `Quer ganhar dividida forte, ${otherName}? Então fecha "${title}" sem pensar duas vezes!`;
  }
  if (id === "lucky_amulet" || id === "misanga_friend" || id === "captain_armband" || bk === "xpSpiritLvl") {
    return isSideA
      ? `Investir em "${title}" puxa o moral, o entrosamento e a evolução do time inteiro!`
      : `Não adianta talento solto sem grupo fechado! Vamos de "${title}"!`;
  }
  if (ev.kind === "COLLECTIVE" || ev.kind === "STREET_5V5" || bk === "chainCoopLvl") {
    return isSideA
      ? `Resolve isso na bola com "${title}", professor! Treinar junto vale mais que qualquer discussão!`
      : `Chega de teoria, ${otherName}! Bora provar em campo com "${title}"!`;
  }
  if (ev.kind === "REST_ACTIVE") {
    return isSideA
      ? `Olha o cansaço do elenco, professor! O certo agora é escolher "${title}" e recuperar as pernas!`
      : `Se não descansar em "${title}", amanhã ninguém corre nem no primeiro tempo!`;
  }
  return isSideA
    ? `Professor, eu quero fazer "${title}"! É exatamente o que vai destravar meu jogo agora!`
    : `Nem pensar, ${otherName}! O que o time precisa de verdade agora é "${title}"!`;
}

function buildCityPlotDebateContext(t, plot, choices = []) {
  if (!plot || !Array.isArray(choices) || choices.length < 2) return null;
  const aName = plot.aName || "Jogador A";
  const bName = plot.bName || "Jogador B";
  const findSprite = (pid, fallback = "") => {
    const slots = typeof getSlots === "function" ? getSlots() : [];
    for (const sl of slots) {
      const p = state.squad?.[sl.id];
      if (p && p.id === pid) {
        return typeof getPlayerFormSprite === "function" ? getPlayerFormSprite(p, sl.role) : (p.sprite || fallback);
      }
    }
    return fallback;
  };
  const optA = choices[0];
  const optB = choices[1] || choices[0];
  const opt3 = choices[2] || null;
  const byChoiceIdx = {};
  if (optA) {
    byChoiceIdx[0] = { side: "A", playerId: plot.aId, playerName: aName, title: optA.title, badge: `📌 Pedido de ${aName}` };
  }
  if (optB && choices.length >= 2) {
    byChoiceIdx[1] = { side: "B", playerId: plot.bId, playerName: bName, title: optB.title, badge: `📌 Pedido de ${bName}` };
  }
  if (opt3) {
    byChoiceIdx[2] = { side: "THIRD", playerId: null, playerName: "Técnico", title: opt3.title, badge: `🧠 3ª Via (Sua Decisão)` };
  }
  const talkA = buildCityPlotOptionPitch(optA, "A", aName, bName);
  const talkB = buildCityPlotOptionPitch(optB, "B", bName, aName);
  const talk3 = opt3 ? `Ou então o senhor corta pelo meio e manda "${opt3.title}" pros dois engolirem o orgulho.` : "";
  return {
    plotId: plot.id,
    locId: plot.locId,
    locLabel: plot.locLabel,
    aId: plot.aId,
    bId: plot.bId,
    aName,
    bName,
    aSprite: findSprite(plot.aId),
    bSprite: findSprite(plot.bId),
    talkA,
    talkB,
    talk3,
    byChoiceIdx
  };
}

function startPrepLocationTripleSlot(locId) {
  const t = state.tournament;
  if (!t.prep) return;
  const loc = getPrepLocationsCatalog().find((x) => x.id === locId);
  if (!loc) return;

  if (t.prepTimerId) {
    clearTimeout(t.prepTimerId);
    t.prepTimerId = null;
  }

  const findOpenLocPlot = () =>
    typeof isBetaMode === "function" && isBetaMode() && Array.isArray(t.activeCityPlots)
      ? t.activeCityPlots.find((pl) => pl && !pl.resolved && pl.locId === locId) || null
      : null;

  if (loc.isRestLocation) {
    if (t.prep.restUsedThisRound) {
      t.prep.energyNotice = "Você já descansou no Dormitório do Clube antes desta partida.";
      renderTournamentScreen();
      return;
    }
    t.prep.energyNotice = null;
    t.prep.locId = locId;
    t.prep.phase = "PICK_CHOICE";
    t.prep.choices = [...loc.events];
    const openRestPlot = findOpenLocPlot();
    t.prep.activePlotContext = openRestPlot ? buildCityPlotDebateContext(t, openRestPlot, t.prep.choices) : null;
    t.prep.chosenPlotDecision = null;
    t.prep.appliedMsg = null;
    renderTournamentScreen();
    return;
  }

  if (t.prep.restUsedThisRound || (t.prep.eventsRemaining || 0) <= 0) {
    t.prep.energyNotice = "Suas ações desta preparação acabaram! Ajuste Táticas/Escalação ou inicie a partida.";
    renderTournamentScreen();
    return;
  }

  const reqCost = getPrepLocationCost(loc, t);
  if (reqCost > 0 && getTeamEnergy() < reqCost) {
    t.prep.energyNotice = `Energia insuficiente para ${loc.title} (precisa de ${reqCost}%, descanse no Dormitório do Clube!).`;
    renderTournamentScreen();
    return;
  }
  t.prep.energyNotice = null;
  if (reqCost > 0) {
    adjustTeamEnergy(-reqCost);
  }

  // Sorteia até 3 opções DISTINTAS e ELEGÍVEIS (itens únicos / passivas já adquiridos nunca reaparecem!)
  const availableEvents = [...getEligiblePrepEventsForLocation(loc, t)];
  const pickedThree = [];
  for (let c = 0; c < 3 && availableEvents.length > 0; c++) {
    const ev = pickWeightedPrepEvent(availableEvents);
    pickedThree.push(ev);
    const idx = availableEvents.indexOf(ev);
    if (idx !== -1) availableEvents.splice(idx, 1);
  }

  t.prep.locId = locId;
  t.prep.phase = "PICK_CHOICE";
  t.prep.choices = pickedThree;
  const openLocPlot = findOpenLocPlot();
  t.prep.activePlotContext = openLocPlot ? buildCityPlotDebateContext(t, openLocPlot, pickedThree) : null;
  t.prep.chosenPlotDecision = null;
  t.prep.appliedMsg = null;

  if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
  renderTournamentScreen();
}

function handleChoosePrepOption(choiceEvent, choiceIdx = -1) {
  const t = state.tournament;
  const prep = t.prep;
  if (!prep || !choiceEvent || prep.phase !== "PICK_CHOICE") return;
  prep.lastActionWasFreeRest = false;
  prep.event = choiceEvent;
  if (prep.activePlotContext && prep.activePlotContext.locId === prep.locId) {
    const resolvedIdx = choiceIdx >= 0 ? choiceIdx : (prep.choices || []).indexOf(choiceEvent);
    prep.chosenPlotDecision = {
      plotId: prep.activePlotContext.plotId,
      choiceIdx: resolvedIdx,
      chosenTitle: choiceEvent.title || ""
    };
  } else {
    prep.chosenPlotDecision = null;
  }
  if (choiceEvent.id) {
    if (!Array.isArray(prep.usedEventIdsThisRound)) prep.usedEventIdsThisRound = [];
    if (!prep.usedEventIdsThisRound.includes(choiceEvent.id)) {
      prep.usedEventIdsThisRound.push(choiceEvent.id);
    }
  }

  if (choiceEvent.kind === "REST_ACTIVE") {
    const base = getRestEnergyGain(t);
    const prevE = Math.round(getTeamEnergy());
    let gain = base + 10;
    let extraTxt = "";
    const affected = [];

    if (choiceEvent.restMode === "TACTICAL") {
      gain = Math.max(20, base - 10);
      const tacticalXp = 35 + (t.prepBonuses?.restLvl || 0) * 10;
      getSlots().forEach((slot) => {
        const p = state.squad[slot.id];
        if (!p) return;
        const prevLvl = getPlayerLevel(p);
        const beforePwr = calcIndividualPlayerPower(p, slot.role, prevLvl);
        const xpRes = gainPlayerXp(p, tacticalXp, slot.role);
        const newLvl = getPlayerLevel(p);
        const afterPwr = calcIndividualPlayerPower(p, slot.role, newLvl);
        affected.push({
          name: p.name,
          role: slot.role,
          sprite: getPlayerFormSprite(p, slot.role),
          xpGained: tacticalXp,
          prevLevel: prevLvl,
          newLevel: newLvl,
          levelsGained: Math.max(0, newLvl - prevLvl),
          pwrGained: Math.max(0, afterPwr - beforePwr),
          newPwr: afterPwr,
          learnedMoves: xpRes.learnedMoves || []
        });
      });
      t.prepBonuses.xp += tacticalXp;
      extraTxt = ` e <span class="b-lvl">+${tacticalXp} XP</span> para os 11 titulares`;
    } else if (choiceEvent.restMode === "SNACK") {
      gain = Math.max(25, base - 5);
      t.nextMatchEnergyMul = 0.80;
      extraTxt = ` e <span class="b-tech">-20% gasto de energia</span> na próxima partida`;
    } else if (choiceEvent.restMode === "BOND") {
      gain = Math.max(25, base - 5);
      const bondXp = 20;
      const allSlots = getSlots();
      allSlots.forEach((slot) => {
        const p = state.squad[slot.id];
        if (!p) return;
        const prevLvl = getPlayerLevel(p);
        const beforePwr = calcIndividualPlayerPower(p, slot.role, prevLvl);
        const xpRes = gainPlayerXp(p, bondXp, slot.role);
        const newLvl = getPlayerLevel(p);
        const afterPwr = calcIndividualPlayerPower(p, slot.role, newLvl);
        affected.push({
          name: p.name,
          role: slot.role,
          sprite: getPlayerFormSprite(p, slot.role),
          xpGained: bondXp,
          prevLevel: prevLvl,
          newLevel: newLvl,
          levelsGained: Math.max(0, newLvl - prevLvl),
          pwrGained: Math.max(0, afterPwr - beforePwr),
          newPwr: afterPwr,
          learnedMoves: xpRes.learnedMoves || []
        });
      });
      const candPairs = [];
      for (let i = 0; i < allSlots.length; i++) {
        for (let j = i + 1; j < allSlots.length; j++) {
          const pA = state.squad[allSlots[i].id];
          const pB = state.squad[allSlots[j].id];
          if (!pA || !pB) continue;
          const cur = typeof getPairAffinityEntry === "function" ? getPairAffinityEntry(pA, pB, t) : { level: 0, points: 0 };
          if ((cur.level || 0) < 3) {
            const dist = Math.hypot((allSlots[i].x || 50) - (allSlots[j].x || 50), (allSlots[i].y || 50) - (allSlots[j].y || 50));
            candPairs.push({ pA, pB, dist, points: cur.points || 0 });
          }
        }
      }
      candPairs.sort((a, b) => a.dist - b.dist || a.points - b.points);
      const boostedLabels = [];
      candPairs.slice(0, 3).forEach((pair) => {
        if (typeof addPairAffinityPoints === "function") {
          addPairAffinityPoints(pair.pA, pair.pB, 18, null, t);
        }
        boostedLabels.push(`${pair.pA.name} & ${pair.pB.name}`);
      });
      t.prepBonuses.xp += bondXp;
      const pairTxt = boostedLabels.length > 0 ? ` • <span class="b-tech">+18 Sintonia</span> (${boostedLabels.join(", ")})` : "";
      extraTxt = ` e <span class="b-lvl">+${bondXp} XP</span> no elenco${pairTxt}`;
    }

    const nextE = Math.round(adjustTeamEnergy(gain));
    if (typeof isStoryMode === "function" && isStoryMode() && typeof healStoryInjuriesBy === "function") {
      const healedNames = healStoryInjuriesBy(1);
      if (healedNames.length > 0) {
        extraTxt += ` • <span class="b-chem">DM (-1 jogo)</span>: ${healedNames.join(", ")}`;
      }
    }
    prep.restUsedThisRound = true;
    prep.lastActionWasFreeRest = true;
    prep.eventsRemaining = 0;
    prep.phase = "DONE";
    prep.affectedPlayers = affected;
    const plotNoteRest = typeof resolveCityPlotsForLocation === "function" ? resolveCityPlotsForLocation(t, prep.locId, choiceEvent.title) : "";
    prep.appliedMsg = `${choiceEvent.title}: <span class="b-chem">+${gain}% Energia</span> (${prevE}% ➔ ${nextE}%)${extraTxt}. <span style="color:#93c5fd;">(Noite encerrada, pronto para o jogo!)</span>${plotNoteRest}`;
    t.prepBonuses.log.push(`${choiceEvent.title} (+${gain}% Energia)`);
    if (typeof playSfx === "function") {
      const anyUp = affected.some((ap) => (ap.levelsGained || 0) > 0 || (ap.learnedMoves && ap.learnedMoves.length > 0));
      playSfx(anyUp ? "level_up" : "prep_reward");
    }
    renderAll();
    return;
  }

  // 1. Passiva Permanente: Passe Livre do Treinador (+1 ação extra e -3% custo de energia em todas as rodadas)
  if (choiceEvent.kind === "PASSIVE_DOUBLE_EVENT") {
    if (!t.prepBonuses.permanentDoublePrep) {
      t.prepBonuses.permanentDoublePrep = true;
      prep.eventsTotal = (prep.eventsTotal || 3) + 1;
      prep.eventsRemaining = (prep.eventsRemaining || 3) + 1;
      t.prepBonuses.log.push("Passe Livre do Treinador (4 Ações e -3% Custo na Cidade)");
    }
    prep.phase = "DONE";
    prep.affectedPlayers = [];
    const plotNotePass1 = typeof resolveCityPlotsForLocation === "function" ? resolveCityPlotsForLocation(t, prep.locId, choiceEvent.title) : "";
    prep.appliedMsg = `Passiva ativada: seu time agora tem <span class="b-tech">4 ações por rodada</span>, <span class="b-chem">-3% custo</span> nos locais e <span class="b-chem">50% de desconto na 4ª ação</span>.${plotNotePass1}`;
    renderAll();
    return;
  }

  // 2. Passiva: Pingente da Resistência Final (-50% gasto de stamina após 75', única vez!)
  if (choiceEvent.kind === "PASSIVE_LATE_RESIST") {
    if (!t.prepBonuses.lateMatchNoStaminaLoss) {
      t.prepBonuses.lateMatchNoStaminaLoss = true;
      t.prepBonuses.log.push("Resistência Final (-50% gasto aos 75'+)");
    }
    prep.phase = "DONE";
    prep.affectedPlayers = [];
    const plotNotePass2 = typeof resolveCityPlotsForLocation === "function" ? resolveCityPlotsForLocation(t, prep.locId, choiceEvent.title) : "";
    prep.appliedMsg = `Passiva equipada: os 11 titulares gastam <span class="b-chem">50% menos energia</span> a partir dos 75' de jogo.${plotNotePass2}`;
    renderAll();
    return;
  }

  // 2.5 Bebida Energética
  if (choiceEvent.kind === "ENERGY_DRINK") {
    const prevE = Math.round(getTeamEnergy());
    const gain = choiceEvent.energyGain || 40;
    const nextE = Math.round(adjustTeamEnergy(gain));
    const pwr = choiceEvent.teamPower || 12;
    const isStory = typeof isStoryMode === "function" && isStoryMode();
    if (isStory && typeof grantPlayerStatXp === "function") {
      getSlots().forEach((slot) => {
        const p = state.squad?.[slot.id];
        if (p) grantPlayerStatXp(p, slot.role, { fis: 15 });
      });
    } else if (isStory && typeof applyStorySquadAttrGain === "function") {
      applyStorySquadAttrGain(0.6);
    } else {
      t.prepBonuses.power += pwr;
    }
    t.prepBonuses.log.push(`${choiceEvent.title} (+${gain}% Energia)`);
    prep.phase = "DONE";
    prep.affectedPlayers = [];
    const plotNoteDrink = typeof resolveCityPlotsForLocation === "function" ? resolveCityPlotsForLocation(t, prep.locId, choiceEvent.title) : "";
    prep.appliedMsg = isStory
      ? `<span class="b-chem">+${gain}% de Energia do Time</span> (${prevE}% ➔ ${nextE}%) e <span class="b-tech">+15 XP FIS coletivo</span>!${plotNoteDrink}`
      : `<span class="b-chem">+${gain}% de Energia do Time</span> (${prevE}% ➔ ${nextE}%) e <span class="b-pwr">+${pwr} Poder</span>!${plotNoteDrink}`;
    renderAll();
    return;
  }

  // 2.5b Lámen Especial do Rairaiken (Energia + XP coletivo + Química + Sintonia em Beta)
  if (choiceEvent.kind === "RAMEN_FEAST") {
    const prevE = Math.round(getTeamEnergy());
    const gain = choiceEvent.energyGain || 25;
    const xpGain = choiceEvent.xpGain || 35;
    const chemGain = choiceEvent.teamChem || 4;
    const pwr = choiceEvent.teamPower || 16;
    const nextE = Math.round(adjustTeamEnergy(gain));
    const slots = getSlots();
    const affected = [];
    slots.forEach((slot) => {
      const p = state.squad[slot.id];
      if (!p) return;
      const prevLvl = getPlayerLevel(p);
      const beforePwr = calcIndividualPlayerPower(p, slot.role, prevLvl);
      const xpRes = gainPlayerXp(p, xpGain, slot.role);
      const newLvl = getPlayerLevel(p);
      const afterPwr = calcIndividualPlayerPower(p, slot.role, newLvl);
      affected.push({
        name: p.name,
        role: slot.role,
        sprite: getPlayerFormSprite(p, slot.role),
        xpGained: xpGain,
        prevLevel: prevLvl,
        newLevel: newLvl,
        levelsGained: Math.max(0, newLvl - prevLvl),
        pwrGained: Math.max(0, afterPwr - beforePwr),
        newPwr: afterPwr,
        learnedMoves: xpRes.learnedMoves || []
      });
    });
    const isStory = typeof isStoryMode === "function" && isStoryMode();
    t.prepBonuses.xp += xpGain;
    t.prepBonuses.chem = (t.prepBonuses.chem || 0) + chemGain;
    if (isStory && typeof grantPlayerStatXp === "function") {
      slots.forEach((slot) => {
        const p = state.squad?.[slot.id];
        if (p) grantPlayerStatXp(p, slot.role, { general: 20 });
      });
    } else if (isStory && typeof applyStorySquadAttrGain === "function") {
      applyStorySquadAttrGain(0.75);
    } else {
      t.prepBonuses.power += pwr;
    }
    let ramenBetaNote = "";
    if (typeof isBetaMode === "function" && isBetaMode()) {
      const pairList = [];
      for (let i = 0; i < slots.length; i++) {
        for (let j = i + 1; j < slots.length; j++) {
          const pA = state.squad[slots[i].id];
          const pB = state.squad[slots[j].id];
          if (!pA || !pB) continue;
          const arc = typeof getBetaPairArc === "function" ? getBetaPairArc(pA, pB, t) : null;
          const aff = typeof getPairAffinityEntry === "function" ? getPairAffinityEntry(pA, pB, t) : { points: 0, level: 0 };
          pairList.push({ pA, pB, arcState: arc?.state || "", pts: aff?.points || 0 });
        }
      }
      pairList.sort((a, b) => (a.arcState === "RIVALIDADE_FRIA" ? -1000 : 0) - (b.arcState === "RIVALIDADE_FRIA" ? -1000 : 0) || a.pts - b.pts);
      const boostedPairs = [];
      let calmedRival = false;
      pairList.slice(0, 2).forEach((ent) => {
        if (typeof addPairAffinityPoints === "function") {
          addPairAffinityPoints(ent.pA, ent.pB, 10, null, t);
        }
        if (!calmedRival && ent.arcState === "RIVALIDADE_FRIA" && typeof setBetaPairArc === "function") {
          setBetaPairArc(ent.pA, ent.pB, "RECONCILIADOS", "Lámen do Rairaiken", t);
          calmedRival = true;
        }
        boostedPairs.push(`${ent.pA.name} &amp; ${ent.pB.name}`);
      });
      if (boostedPairs.length > 0) {
        ramenBetaNote = ` • <span class="b-tech">+10 Sintonia</span> (${boostedPairs.join(", ")}${calmedRival ? " · Rivalidade superada" : ""})`;
      }
    }
    t.prepBonuses.log.push(`${choiceEvent.title} (+${gain}% Energia, +${xpGain} XP)`);
    prep.phase = "DONE";
    prep.affectedPlayers = affected;
    const plotNoteRamen = typeof resolveCityPlotsForLocation === "function" ? resolveCityPlotsForLocation(t, prep.locId, choiceEvent.title) : "";
    prep.appliedMsg = `${choiceEvent.title}: <span class="b-chem">+${gain}% Energia</span> (${prevE}% ➔ ${nextE}%), <span class="b-lvl">+${xpGain} XP</span> (11 titulares), <span class="b-chem">+${chemGain}% Química</span> e ${isStory ? `<span class="b-tech">+20 XP Geral</span>` : `<span class="b-pwr">+${pwr} Poder</span>`}${ramenBetaNote}!${plotNoteRamen}`;
    if (typeof playSfx === "function") {
      const anyUp = affected.some((ap) => (ap.levelsGained || 0) > 0 || (ap.learnedMoves && ap.learnedMoves.length > 0));
      playSfx(anyUp ? "level_up" : "prep_reward");
    }
    renderAll();
    return;
  }

  // 2.6 Buffs Escaláveis (Nv. 1 -> 2 -> 3)
  if (choiceEvent.kind === "SCALABLE_BUFF") {
    const key = choiceEvent.buffKey;
    const maxL = choiceEvent.maxLevel || 3;
    const prevL = t.prepBonuses[key] || 0;
    const nextL = Math.min(maxL, prevL + 1);
    const beforePwrBySlot = {};
    getSlots().forEach((slot) => {
      const p = state.squad[slot.id];
      if (p) beforePwrBySlot[slot.id] = calcIndividualPlayerPower(p, slot.role, getPlayerLevel(p));
    });
    t.prepBonuses[key] = nextL;
    const pwr = choiceEvent.teamPower || 10;
    const isStoryScale = typeof isStoryMode === "function" && isStoryMode();
    if (isStoryScale && typeof grantPlayerStatXp === "function") {
      getSlots().forEach((slot) => {
        const p = state.squad?.[slot.id];
        if (p) grantPlayerStatXp(p, slot.role, { general: 20 });
      });
    } else if (isStoryScale && typeof applyStorySquadAttrGain === "function") {
      applyStorySquadAttrGain(0.75);
    } else {
      t.prepBonuses.power += pwr;
    }
    if (key === "enduranceLvl") {
      t.prepBonuses.staminaMul = [1, 0.92, 0.85, 0.78][nextL] || 0.78;
    }
    const affected = [];
    const collectAffectedRoles = (roles, badgeTxt) => {
      getSlots().forEach((slot) => {
        const p = state.squad[slot.id];
        if (!p || (roles && !roles.includes(slot.role))) return;
        const lvl = getPlayerLevel(p);
        const beforeP = beforePwrBySlot[slot.id] || calcIndividualPlayerPower(p, slot.role, lvl);
        const afterP = calcIndividualPlayerPower(p, slot.role, lvl);
        affected.push({
          name: p.name,
          role: slot.role,
          sprite: getPlayerFormSprite(p, slot.role),
          prevLevel: lvl,
          newLevel: lvl,
          levelsGained: 0,
          pwrGained: Math.max(0, afterP - beforeP),
          newPwr: afterP,
          learnedMoves: [],
          extraBadge: badgeTxt
        });
      });
    };

    let effectTxt = "";
    if (key === "efficiencyLvl") {
      const disc = [0, 4, 7, 10][nextL] || 10;
      effectTxt = `<span class="b-chem">-${disc}% custo de energia</span> nos locais da cidade`;
    } else if (key === "restLvl") {
      effectTxt = `Sono do Dormitório agora recupera <span class="b-chem">+${45 + nextL * 7}% Energia</span>, Análise Tática dá <span class="b-lvl">+${35 + nextL * 10} XP</span> e intervalos recuperam <span class="b-lvl">+${nextL * 4}% fôlego</span>`;
    } else if (key === "recoveryLvl") {
      const recBonus = nextL * 5;
      effectTxt = `Recuperação passiva entre partidas sobe para <span class="b-chem">+${20 + recBonus}% de Energia</span> antes de cada rodada`;
    }
    else if (key === "enduranceLvl") {
      const pct = [0, 8, 15, 22][nextL] || 22;
      effectTxt = `<span class="b-chem">-${pct}% gasto de energia</span> em técnicas e desgaste de campo`;
    } else if (key === "wingExplosionLvl") {
      collectAffectedRoles(["FW", "MF"], `+${nextL * 2} VEL/FOR`);
      effectTxt = `<span class="b-chem">+2 VEL e +2 FOR</span> acumulados (<span class="b-pwr">+${nextL * 2} total</span>) para Atacantes e Meias`;
    } else if (key === "midSynergyLvl") {
      t.prepBonuses.chem = (t.prepBonuses.chem || 0) + (choiceEvent.teamChem || 4);
      collectAffectedRoles(["MF"], `+${nextL * 2} TEC`);
      effectTxt = `<span class="b-tech">+2 TEC</span> nos Meias (<span class="b-pwr">+${nextL * 2} total</span>) e <span class="b-chem">+4% Química</span>`;
    } else if (key === "defBlockLvl") {
      collectAffectedRoles(["GK", "DF"], `+${nextL * 2} DEF/FIS`);
      effectTxt = `<span class="b-pwr">+2 DEF e +2 FIS</span> acumulados (<span class="b-pwr">+${nextL * 2} total</span>) em Goleiro e Zaga`;
    } else if (key === "hissatsuMasteryLvl") {
      const pct = [0, 2, 4, 5][nextL] || 5;
      effectTxt = `<span class="b-pwr">+${pct}% chance</span> de vencer duelos ao usar Super Técnicas`;
    } else if (key === "xpSpiritLvl") {
      const pct = [0, 12, 24, 36][nextL] || 36;
      effectTxt = `<span class="b-lvl">+${pct}% XP</span> ganho após cada partida oficial`;
    } else if (key === "passBypassLvl") {
      const pct = [0, 15, 28, 40][nextL] || 40;
      effectTxt = `<span class="b-chem">-${pct}% chance</span> de interceptação nos passes do time`;
    } else if (key === "counterShotLvl") {
      const pct = [0, 12, 24, 35][nextL] || 35;
      const winPct = [0, 3, 6, 9][nextL] || 9;
      effectTxt = `<span class="b-tech">+${pct}% frequência</span> de Contra-Chute e <span class="b-pwr">+${winPct}% chance</span> de gol`;
    } else if (key === "dribbleEdgeLvl") {
      const pct = [0, 3, 5, 8][nextL] || 8;
      effectTxt = `<span class="b-pwr">+${pct}% chance</span> nos dribles 1x1 (+2% extra no corredor tático)`;
    } else if (key === "pressStealLvl") {
      const pct = [0, 3, 6, 9][nextL] || 9;
      const intPct = [0, 12, 24, 35][nextL] || 35;
      effectTxt = `<span class="b-pwr">+${pct}% desarmes</span> na defesa e <span class="b-chem">+${intPct}% interceptações</span> de passe`;
    } else if (key === "chainCoopLvl") {
      const chPct = [0, 10, 20, 30][nextL] || 30;
      const coopPct = [0, 15, 30, 45][nextL] || 45;
      effectTxt = `<span class="b-tech">+${chPct}% frequência de Chain Shots</span> e <span class="b-pwr">+${coopPct}% bônus Co-op</span>`;
    } else if (key === "gkReflexLvl") {
      const gkPct = [0, 3, 6, 10][nextL] || 10;
      const crossPct = [0, 5, 10, 15][nextL] || 15;
      effectTxt = `<span class="b-pwr">+${gkPct}% defesas/abafas do GK</span> e <span class="b-chem">+${crossPct}% interceptações aéreas</span>`;
    } else if (key === "keshinSurgeLvl") {
      const wakePct = [0, 25, 50, 75][nextL] || 75;
      const costPct = [0, 15, 28, 40][nextL] || 40;
      effectTxt = `<span class="b-tech">+${wakePct}% despertar Keshin</span> e <span class="b-chem">-${costPct}% custo</span> em técnicas Keshin`;
    }

    t.prepBonuses.log.push(`${choiceEvent.title} Nv. ${nextL}`);
    prep.phase = "DONE";
    prep.affectedPlayers = affected;
    const tierCls = nextL >= 3 ? "b-lvl" : nextL === 2 ? "b-tech" : "b-chem";
    const plotNoteScale = typeof resolveCityPlotsForLocation === "function" ? resolveCityPlotsForLocation(t, prep.locId, choiceEvent.title) : "";
    const scaleStatTxt = isStoryScale ? `<span class="b-tech">+20 XP Geral no elenco</span>` : `<span class="b-pwr">+${pwr} Poder</span>`;
    prep.appliedMsg = `<span class="${tierCls}">${choiceEvent.title} (Nv. ${prevL} ➔ Nv. ${nextL}/${maxL})</span>: ${effectTxt} e ${scaleStatTxt}.${plotNoteScale}`;
    renderAll();
    return;
  }

  // 3. 5v5 com Estrela Desafiante
  if (choiceEvent.kind === "STREET_5V5") {
    prep.clash5v5 = buildStreet5v5Matchup();
    prep.phase = "RESULT";
    if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
    renderTournamentScreen();
    return;
  }

  // 3.5 Olheiro na Cidade (Modo História: encontra Agente Livre pro Banco + buff em 3 titulares!)
  if (choiceEvent.kind === "STORY_CITY_SCOUT") {
    const cands = typeof getStoryFreeAgent5v5Candidates === "function" ? getStoryFreeAgent5v5Candidates() : [];
    const curBench = Array.isArray(state.storyRun?.bench) ? state.storyRun.bench : [];
    const benchRoles = curBench.reduce((acc, p) => {
      const r = p?.pos || "MF";
      acc[r] = (acc[r] || 0) + 1;
      return acc;
    }, {});
    const rankedCands = cands.slice().sort((a, b) => (benchRoles[a.role] || 0) - (benchRoles[b.role] || 0) || Math.random() - 0.5);
    const picked = rankedCands[0] || null;
    if (picked?.player) {
      if (picked.player.keshin) {
        picked.previewKeshin = { ...picked.player.keshin };
      } else if (Math.random() < 0.22 && typeof pickCanonicalKeshinForPlayer === "function") {
        picked.previewKeshin = pickCanonicalKeshinForPlayer(
          picked.player,
          picked.role || "MF",
          new Set(),
          Math.floor(Math.random() * 1000)
        );
      } else {
        picked.previewKeshin = null;
      }
    }

    const slots = getSlots().filter((s) => state.squad?.[s.id]);
    const shuffledSlots = slots.slice().sort(() => Math.random() - 0.5).slice(0, 3);
    const affected = [];
    let totalPwr = 0;
    const isStoryScout = typeof isStoryMode === "function" && isStoryMode();
    shuffledSlots.forEach((sl) => {
      const p = state.squad[sl.id];
      const prevLvl = getPlayerLevel(p);
      const beforePwr = calcIndividualPlayerPower(p, sl.role, prevLvl);
      const xpRes = gainPlayerXp(p, 65, sl.role);
      if (isStoryScout && typeof applyStoryAttrGain === "function") {
        applyStoryAttrGain(p, sl.role, 1.8);
      } else {
        p.bonusPower = (p.bonusPower || 0) + 16;
      }
      const newLvl = getPlayerLevel(p);
      const afterPwr = calcIndividualPlayerPower(p, sl.role, newLvl);
      const pwrGain = Math.max(16, afterPwr - beforePwr);
      totalPwr += isStoryScout ? 40 : pwrGain;
      affected.push({
        name: p.name,
        role: sl.role,
        sprite: getPlayerFormSprite(p, sl.role),
        xpGained: 65,
        prevLevel: prevLvl,
        newLevel: newLvl,
        levelsGained: Math.max(0, newLvl - prevLvl),
        pwrGained: pwrGain,
        newPwr: afterPwr,
        learnedMoves: xpRes.learnedMoves || []
      });
    });

    t.prepBonuses.xp += 65;
    t.prepBonuses.chem = (t.prepBonuses.chem || 0) + 2;
    if (!isStoryScout) t.prepBonuses.power += totalPwr;
    t.prepBonuses.log.push(`Olheiro na Cidade (+${affected.length} titulares, ${isStoryScout ? "+40 XP Atributo" : `+${totalPwr} Poder`})`);
    prep.affectedPlayers = affected;

    if (picked?.player) {
      prep.recruitCandidate = picked;
      prep.phase = "RECRUIT_OFFER";
      prep.appliedMsg = isStoryScout
        ? `Olheiro encontrou o agente livre ${picked.player.name} (OVR ${picked.player.ovr}) e treinou ${affected.length} titulares (+40 XP de Atributo, +65 XP, +2% Química)!`
        : `Olheiro encontrou o agente livre ${picked.player.name} (OVR ${picked.player.ovr}) e treinou ${affected.length} titulares (+${totalPwr} Poder, +2% Química)!`;
    } else {
      prep.phase = "DONE";
      prep.appliedMsg = isStoryScout
        ? `Olheiro da Cidade treinou ${affected.length} titulares (+40 XP de Atributo, +65 XP, +2% Química)!`
        : `Olheiro da Cidade treinou ${affected.length} titulares (+${totalPwr} Poder, +65 XP, +2% Química)!`;
    }
    if (typeof playSfx === "function") playSfx("prep_reward");
    if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
    renderTournamentScreen();
    return;
  }

  // 4. Coletivos normais
  if (choiceEvent.kind === "COLLECTIVE") {
    applyPrepCollectiveEvent(choiceEvent);
    return;
  }

  // 5. Itens, Keshin ou Evolução
  prep.phase = "RESULT";
  if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
  renderTournamentScreen();
}

function applyInitialRecruitSquadBond(newP, t = state.tournament) {
  if (!newP || !t) return null;
  const squadList = Object.values(state.squad || {}).filter((p) => p && p.id !== newP.id);
  const benchList = Array.isArray(state.storyRun?.bench) ? state.storyRun.bench.filter((p) => p && p.id !== newP.id) : [];
  const allOthers = [...squadList, ...benchList];
  let result = null;
  if (typeof findSquadCanonicalBondPair === "function") {
    for (const other of allOthers) {
      const bPair = findSquadCanonicalBondPair([newP, other]);
      if (bPair && typeof addPairAffinityPoints === "function") {
        addPairAffinityPoints(newP, other, 18, null, t);
        result = { kind: "BOND", partner: other, label: bPair.label || "Velha Amizade" };
        break;
      }
    }
  }
  if (!result && typeof hasFriendshipLinkBetween === "function") {
    const friend = allOthers.find((other) => hasFriendshipLinkBetween(newP, other));
    if (friend && typeof addPairAffinityPoints === "function") {
      addPairAffinityPoints(newP, friend, 18, null, t);
      result = { kind: "BOND", partner: friend, label: "Laço de Equipe" };
    }
  }
  if (typeof findSquadCanonicalTensionPair === "function") {
    for (const other of allOthers) {
      const tPair = findSquadCanonicalTensionPair([newP, other]);
      if (tPair && typeof setBetaPairArc === "function") {
        setBetaPairArc(newP, other, "RIVALIDADE_FRIA", tPair.label || "Rivalidade Antiga", t);
        if (!result) result = { kind: "RIVAL", partner: other, label: tPair.label || "Rivalidade Antiga" };
        break;
      }
    }
  }
  return result;
}

function buildRecruitOfferDialogueHTML(recPlayer, rec) {
  if (!recPlayer) return "";
  const persona = typeof resolveInazumaPersona === "function" ? resolveInazumaPersona(recPlayer) : { voice: "CAPTAIN_FIRE" };
  const teamRaw = typeof getActiveTeamName === "function" ? getActiveTeamName() : "nosso time";
  const teamG = typeof formatClubGrammarPT === "function"
    ? formatClubGrammarPT(teamRaw)
    : { em: `no ${teamRaw}`, pra: `pro ${teamRaw}`, de: `do ${teamRaw}` };
  const recShort = typeof shortFirstName === "function" ? shortFirstName(recPlayer) : recPlayer.name;
  const srcClubRaw = rec?.teamName || "";
  const srcClean = typeof cleanSpokenClubName === "function" ? cleanSpokenClubName(srcClubRaw) : srcClubRaw;
  const voiceLines = {
    COLD_ACE: `Se a proposta é séria, eu fecho. Não vim ${teamG.pra} passear, vim pra vencer.`,
    DIVINE_PRIDE: `Reconhecer meu nível foi o primeiro passo certo. Vou elevar o padrão ${teamG.de}.`,
    REBEL_TROLL: `Curti o desafio! Prometo dar show, irritar rival e animar esse vestiário kkk`,
    TACTICIAN: `Gostei da estrutura ${teamG.de}. Já enxerguei duas formas de acelerar a saída de bola com esse grupo.`,
    HOTHEAD: `É isso aí! Me entrega a camisa que eu entro com sangue nos olhos pra derrubar qualquer um!`,
    STOIC_WALL: `Poucas palavras e muito trabalho. Se precisar segurar a bronca ${teamG.em}, pode contar comigo.`,
    SPEED_SPARK: `Partiu! Esse campo parece perfeito pra arrancar em velocidade e incendiar a torcida!`,
    CHILL_JOKER: `Pelo clima do grupo parece da hora jogar aqui! Só me diz onde fica o armário e a cantina kkk`,
    HEART_TEAM: `Fico feliz de verdade com o convite! Vou dar o máximo por cada companheiro ${teamG.em}!`,
    CAPTAIN_FIRE: `Aceito na hora! Jogar ${teamG.em} vai ser incrível, bora buscar cada vitória juntos!`
  };
  let recLine = voiceLines[persona?.voice] || voiceLines.CAPTAIN_FIRE;
  if (srcClean && !/agente livre|mercado|olheiro|sem clube/i.test(srcClean)) {
    recLine = `Saio ${typeof formatClubGrammarPT === "function" ? formatClubGrammarPT(srcClean).de : `de ${srcClean}`} com respeito, mas agora quero vestir a camisa ${teamG.de}. ${recLine}`;
  }
  const squadList = Object.values(state.squad || {}).filter(Boolean);
  let bondPartner = null;
  let tensionPartner = null;
  if (typeof findSquadCanonicalBondPair === "function") {
    bondPartner = squadList.find((p) => findSquadCanonicalBondPair([recPlayer, p]));
  }
  if (!bondPartner && typeof hasFriendshipLinkBetween === "function") {
    bondPartner = squadList.find((p) => hasFriendshipLinkBetween(recPlayer, p));
  }
  if (typeof findSquadCanonicalTensionPair === "function") {
    tensionPartner = squadList.find((p) => findSquadCanonicalTensionPair([recPlayer, p]));
  }
  const reactTarget = tensionPartner || bondPartner || squadList[0] || null;
  const reactShort = reactTarget ? (typeof shortFirstName === "function" ? shortFirstName(reactTarget) : reactTarget.name) : "";
  const reactSprite = reactTarget
    ? ((typeof getPlayerFormSprite === "function" ? getPlayerFormSprite(reactTarget, reactTarget.pos || "MF") : "") || reactTarget.sprite || "")
    : "";
  const reactText = tensionPartner
    ? `Não acredito que trouxeram ${typeof playerArt === "function" ? playerArt(recPlayer) : recShort}... Tudo bem, mas a disputa pela vaga vai pegar fogo!`
    : bondPartner
    ? `${recShort} aqui ${teamG.em}?! Agora sim, a gente já se entende de olhos fechados em campo!`
    : `Reforço de peso pra somar no grupo! Bem-vindo ao vestiário, ${recShort}!`;
  const reactBadge = tensionPartner ? "⚔️ Rivalidade Antiga" : bondPartner ? "💛 Velha Amizade" : "📣 Reação do Elenco";
  const recSprite = (typeof getPlayerFormSprite === "function" ? getPlayerFormSprite(recPlayer, recPlayer.pos || "MF") : "") || recPlayer.sprite || recPlayer.spriteUrl || "";
  return `
    <div class="recruit-offer-chat-box">
      <div class="recruit-offer-bubble is-recruit">
        ${recSprite ? `<img src="${recSprite}" alt="" />` : ""}
        <div class="recruit-offer-bubble-body">
          <div class="recruit-offer-bubble-head"><strong>${escapeHtml(recPlayer.name)}</strong><span>${escapeHtml(persona?.meta?.label || "Reforço")}</span></div>
          <div class="recruit-offer-bubble-text">"${escapeHtml(typeof humanizeInaZapText === "function" ? humanizeInaZapText(recLine, recPlayer) : recLine)}"</div>
        </div>
      </div>
      ${reactTarget ? `
        <div class="recruit-offer-bubble is-squad ${tensionPartner ? "is-rival" : bondPartner ? "is-bond" : ""}">
          ${reactSprite ? `<img src="${reactSprite}" alt="" />` : ""}
          <div class="recruit-offer-bubble-body">
            <div class="recruit-offer-bubble-head"><strong>${escapeHtml(reactTarget.name)}</strong><span>${reactBadge}</span></div>
            <div class="recruit-offer-bubble-text">"${escapeHtml(typeof humanizeInaZapText === "function" ? humanizeInaZapText(reactText, reactTarget) : reactText)}"</div>
          </div>
        </div>
      ` : ""}
    </div>
  `;
}

function handleRecruitStarPlayer(starRecruit, replaceSlotId) {
  const t = state.tournament;
  const prep = t?.prep;
  if (!prep || !starRecruit || !replaceSlotId) return;

  const oldPlayer = state.squad[replaceSlotId];
  const targetSlot = getSlots().find((s) => s.id === replaceSlotId);
  const targetRole = targetSlot?.role || starRecruit.player?.pos || starRecruit.role || "MF";
  const isStory = typeof isStoryMode === "function" && isStoryMode() && state.storyRun;

  if (isStory) {
    const sr = state.storyRun;
    if (!Array.isArray(sr.bench)) sr.bench = [];
    if (
      typeof starRecruit.betaMarketTargetIdx === "number" &&
      typeof isStoryBetaMode === "function" &&
      isStoryBetaMode() &&
      Number(starRecruit.betaMarketPrice) > 0 &&
      (sr.betaMgr?.budget || 0) < Number(starRecruit.betaMarketPrice)
    ) {
      prep.appliedMsg = `Verba insuficiente para contratar ${starRecruit.player?.name || "o reforço"} (${typeof formatBetaYen === "function" ? formatBetaYen(starRecruit.betaMarketPrice) : `¥ ${starRecruit.betaMarketPrice}`}).`;
      if (typeof playSfx === "function") playSfx("error");
      renderAll();
      return;
    }
    const candKey = typeof normalizeStoryPlayerKey === "function"
      ? normalizeStoryPlayerKey(starRecruit.player)
      : String(starRecruit.player?.fullName || starRecruit.player?.name || "").trim().toLowerCase();
    const alreadyOwned = candKey && [
      ...Object.values(state.squad || {}),
      ...sr.bench
    ].filter(Boolean).some((p) => (typeof normalizeStoryPlayerKey === "function" ? normalizeStoryPlayerKey(p) : String(p?.fullName || p?.name || "").trim().toLowerCase()) === candKey);
    if (alreadyOwned) {
      prep.pendingStarterSwap = null;
      prep.recruitCandidate = null;
      prep.phase = "DONE";
      prep.appliedMsg = `${starRecruit.player?.name || "O jogador"} já faz parte do seu elenco.`;
      if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
      renderAll();
      return;
    }
    const maxBench = typeof STORY_MAX_BENCH === "number" ? STORY_MAX_BENCH : 6;
    if (sr.bench.length >= maxBench) {
      prep.pendingStarterSwap = { slotId: replaceSlotId };
      prep.phase = "RECRUIT_OFFER";
      if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
      renderAll();
      return;
    }

    const avgLvl = typeof getStorySquadAvgLevel === "function" ? getStorySquadAvgLevel() : 1;
    const recruitLvl = Math.max(getPlayerLevel(oldPlayer), avgLvl, 1);
    const newP = cloneFreshPlayerForSquad(
      starRecruit.player,
      {
        id: starRecruit.teamId || "free_agent",
        name: starRecruit.teamName || "Agente Livre (Sem Clube)",
        emblem: starRecruit.emblem || UI.ffLogo || ""
      },
      recruitLvl
    );
    checkAndLearnLevelMoves(newP, targetRole);
    if (starRecruit.previewKeshin) {
      newP.keshin = { ...starRecruit.previewKeshin };
    }
    state.squad[replaceSlotId] = newP;
    if (oldPlayer) {
      sr.bench.push(oldPlayer);
    }
    const tac = getTactics();
    if (oldPlayer?.id) {
      if (tac.captainPlayerId === oldPlayer.id) tac.captainPlayerId = newP.id;
      if (tac.acePlayerId === oldPlayer.id) tac.acePlayerId = null;
    }
    const rKey = typeof normalizeStoryPlayerKey === "function"
      ? normalizeStoryPlayerKey(newP)
      : String(newP.fullName || newP.name || "").trim().toLowerCase();
    if (rKey) {
      if (!Array.isArray(sr.usedFullNames)) sr.usedFullNames = [];
      if (!sr.usedFullNames.includes(rKey)) sr.usedFullNames.push(rKey);
      if (Array.isArray(sr.leagueFullNames) && !sr.leagueFullNames.includes(rKey)) {
        sr.leagueFullNames.push(rKey);
      }
    }
    if (Array.isArray(sr.freeAgentPool)) {
      sr.freeAgentPool = sr.freeAgentPool.filter(
        (fa) => String(fa.id) !== String(starRecruit.player?.id) && (!rKey || fa.key !== rKey)
      );
    }
    const newStatus = typeof getPlayerAttrAvg === "function" ? getPlayerAttrAvg(newP, targetRole) : getEffectiveOvr(newP, targetRole);
    if (typeof finalizeBetaMarketTargetAfterRecruitOffer === "function") {
      finalizeBetaMarketTargetAfterRecruitOffer(starRecruit, true);
    }
    prep.pendingStarterSwap = null;
    prep.recruitCandidate = null;
    prep.phase = "DONE";
    const recIsStory = typeof isStoryStatOvrMode === "function" && isStoryStatOvrMode();
    const recStatBadge = recIsStory
      ? `OVR ${getEffectiveOvr(newP, targetRole)} • Status ${newStatus}`
      : `OVR ${newP.ovr} • Nv. ${recruitLvl} • Status ${newStatus}`;
    prep.appliedMsg = oldPlayer
      ? `⭐ RECRUTAMENTO OFICIAL! ${newP.name} (${recStatBadge}) assumiu o XI inicial e ${oldPlayer.name} foi para o Banco (${sr.bench.length}/${maxBench})!`
      : `⭐ RECRUTAMENTO OFICIAL! ${newP.name} (${recStatBadge}) assumiu vaga no XI inicial!`;
    t.prepBonuses.log.push(recIsStory ? `Recrutou ${newP.name} (OVR ${getEffectiveOvr(newP, targetRole)})` : `Recrutou ${newP.name} (Nv.${recruitLvl})`);
    if (typeof applyInitialRecruitSquadBond === "function") applyInitialRecruitSquadBond(newP, t);
    spawnRosterChangeInaZapChats(t, {
      joinedPlayer: newP,
      joinedRole: targetRole,
      joinedSlotId: replaceSlotId,
      joinedToBench: false,
      fromTeamName: starRecruit.teamName || ""
    });
    if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
    renderAll();
    return;
  }

  const nextIdx = prep.nextStageIdx ?? t.stageIndex ?? 0;
  const stageTargetLvl = STAGE_OPPONENT_LEVELS[Math.min(nextIdx, STAGE_OPPONENT_LEVELS.length - 1)] || 1;
  const recruitLvl = Math.max(getPlayerLevel(oldPlayer), stageTargetLvl);
  const newP = cloneFreshPlayerForSquad(
    starRecruit.player,
    { id: starRecruit.teamId, name: starRecruit.teamName, emblem: starRecruit.emblem },
    recruitLvl
  );
  checkAndLearnLevelMoves(newP, targetRole);
  if (starRecruit.previewKeshin) {
    newP.keshin = { ...starRecruit.previewKeshin };
  }
  state.squad[replaceSlotId] = newP;
  if (oldPlayer?.id) {
    const tacNs = getTactics();
    if (tacNs.acePlayerId === oldPlayer.id) tacNs.acePlayerId = null;
    if (tacNs.captainPlayerId === oldPlayer.id) tacNs.captainPlayerId = newP.id;
  }
  const newPwr = calcIndividualPlayerPower(newP, targetRole, recruitLvl);
  prep.pendingStarterSwap = null;
  prep.phase = "DONE";
  prep.recruitCandidate = null;
  prep.appliedMsg = `⭐ RECRUTAMENTO OFICIAL! ${newP.name} (OVR ${newP.ovr} • Nv. ${recruitLvl} • Poder ${newPwr}) entrou como titular no lugar de ${oldPlayer?.name || "titular"}!`;
  t.prepBonuses.log.push(`Recrutou ${newP.name} (Nv.${recruitLvl})`);
  if (typeof applyInitialRecruitSquadBond === "function") applyInitialRecruitSquadBond(newP, t);
  spawnRosterChangeInaZapChats(t, {
    joinedPlayer: newP,
    joinedRole: targetRole,
    joinedSlotId: replaceSlotId,
    joinedToBench: false,
    departedPlayer: oldPlayer || null,
    departedRole: targetRole,
    fromTeamName: starRecruit.teamName || ""
  });
  renderAll();
}

function spawnRosterChangeInaZapChats(t, info = {}) {
  if (!t?.prep || typeof spawnProceduralBetaChat !== "function") return;
  const snapPlayer = (pl, roleFallback, slotId = null) => {
    if (!pl) return null;
    const r = roleFallback || pl.pos || "MF";
    const spr = typeof getPlayerFormSprite === "function" ? getPlayerFormSprite(pl, r) : (pl.sprite || pl.spriteUrl || "");
    return {
      id: pl.id,
      name: pl.name,
      fullName: pl.fullName || pl.name,
      slotId: slotId || null,
      role: r,
      pos: pl.pos || r,
      ovr: Number(pl.ovr) || 80,
      element: pl.element || "Vento",
      sprite: spr
    };
  };
  const depSnap = info.departedPlayer ? snapPlayer(info.departedPlayer, info.departedRole, null) : null;
  const joinSnap = info.joinedPlayer ? snapPlayer(info.joinedPlayer, info.joinedRole, info.joinedSlotId || null) : null;
  if (depSnap) {
    spawnProceduralBetaChat(t, "ROSTER_FAREWELL", {
      forceSpawn: true,
      extraCtx: {
        departedPlayer: depSnap,
        replacedByName: joinSnap?.name || null
      }
    });
  }
  if (joinSnap) {
    spawnProceduralBetaChat(t, "ROSTER_WELCOME", {
      forceSpawn: true,
      extraCtx: {
        joinedPlayer: joinSnap,
        joinedToBench: Boolean(info.joinedToBench),
        fromTeamName: info.fromTeamName || ""
      }
    });
  }
}
if (typeof window !== "undefined") {
  window.spawnRosterChangeInaZapChats = spawnRosterChangeInaZapChats;
}

function completeStoryStarterRecruitWithBenchCut(cutBenchIdx) {
  const t = state.tournament;
  const prep = t?.prep;
  const sr = state.storyRun;
  const starRecruit = prep?.recruitCandidate;
  const replaceSlotId = prep?.pendingStarterSwap?.slotId;
  if (!prep || !sr || !starRecruit || !replaceSlotId) return;
  if (!Array.isArray(sr.bench)) sr.bench = [];
  if (
    typeof starRecruit.betaMarketTargetIdx === "number" &&
    typeof isStoryBetaMode === "function" &&
    isStoryBetaMode() &&
    Number(starRecruit.betaMarketPrice) > 0 &&
    (sr.betaMgr?.budget || 0) < Number(starRecruit.betaMarketPrice)
  ) {
    prep.appliedMsg = `Verba insuficiente para contratar ${starRecruit.player?.name || "o reforço"} (${typeof formatBetaYen === "function" ? formatBetaYen(starRecruit.betaMarketPrice) : `¥ ${starRecruit.betaMarketPrice}`}).`;
    if (typeof playSfx === "function") playSfx("error");
    renderAll();
    return;
  }

  const oldPlayer = state.squad[replaceSlotId];
  const targetSlot = getSlots().find((s) => s.id === replaceSlotId);
  const targetRole = targetSlot?.role || starRecruit.player?.pos || starRecruit.role || "MF";
  const avgLvl = typeof getStorySquadAvgLevel === "function" ? getStorySquadAvgLevel() : 1;
  const recruitLvl = Math.max(getPlayerLevel(oldPlayer), avgLvl, 1);
  const newP = cloneFreshPlayerForSquad(
    starRecruit.player,
    {
      id: starRecruit.teamId || "free_agent",
      name: starRecruit.teamName || "Agente Livre (Sem Clube)",
      emblem: starRecruit.emblem || UI.ffLogo || ""
    },
    recruitLvl
  );
  checkAndLearnLevelMoves(newP, targetRole);
  if (starRecruit.previewKeshin) {
    newP.keshin = { ...starRecruit.previewKeshin };
  }

  let cutPlayerName = "";
  let departedPlayerObj = null;
  if (typeof cutBenchIdx === "number" && cutBenchIdx >= 0 && cutBenchIdx < sr.bench.length) {
    const cutPlayer = sr.bench[cutBenchIdx];
    departedPlayerObj = cutPlayer || null;
    cutPlayerName = cutPlayer?.name || "reserva";
    state.squad[replaceSlotId] = newP;
    if (oldPlayer) {
      sr.bench[cutBenchIdx] = oldPlayer;
    } else {
      sr.bench.splice(cutBenchIdx, 1);
    }
  } else if (cutBenchIdx === -1) {
    departedPlayerObj = oldPlayer || null;
    state.squad[replaceSlotId] = newP;
  } else {
    return;
  }

  const tac = getTactics();
  if (oldPlayer?.id) {
    if (tac.captainPlayerId === oldPlayer.id) tac.captainPlayerId = newP.id;
    if (tac.acePlayerId === oldPlayer.id) tac.acePlayerId = null;
  }

  const rKey = typeof normalizeStoryPlayerKey === "function"
    ? normalizeStoryPlayerKey(newP)
    : String(newP.fullName || newP.name || "").trim().toLowerCase();
  if (rKey) {
    if (!Array.isArray(sr.usedFullNames)) sr.usedFullNames = [];
    if (!sr.usedFullNames.includes(rKey)) sr.usedFullNames.push(rKey);
    if (Array.isArray(sr.leagueFullNames) && !sr.leagueFullNames.includes(rKey)) {
      sr.leagueFullNames.push(rKey);
    }
    if (Array.isArray(sr.formerPlayers)) {
      sr.formerPlayers = sr.formerPlayers.filter((fp) => fp && fp.key !== rKey && String(fp.id) !== String(newP.id));
    }
  }
  if (departedPlayerObj && typeof registerStoryFormerPlayer === "function") {
    registerStoryFormerPlayer(departedPlayerObj, {
      reason: cutBenchIdx === -1 ? "STARTER_REPLACED" : "BENCH_CUT",
      replacedByName: newP.name,
      role: departedPlayerObj.pos || targetRole
    }, sr);
  }
  if (Array.isArray(sr.freeAgentPool)) {
    sr.freeAgentPool = sr.freeAgentPool.filter(
      (fa) => String(fa.id) !== String(starRecruit.player?.id) && (!rKey || fa.key !== rKey)
    );
  }

  const newStatus = typeof getPlayerAttrAvg === "function" ? getPlayerAttrAvg(newP, targetRole) : getEffectiveOvr(newP, targetRole);
  if (typeof finalizeBetaMarketTargetAfterRecruitOffer === "function") {
    finalizeBetaMarketTargetAfterRecruitOffer(starRecruit, true);
  }
  prep.pendingStarterSwap = null;
  prep.recruitCandidate = null;
  prep.phase = "DONE";
  const recSwapIsStory = typeof isStoryStatOvrMode === "function" && isStoryStatOvrMode();
  const recSwapBadge = recSwapIsStory
    ? `OVR ${getEffectiveOvr(newP, targetRole)} • Status ${newStatus}`
    : `OVR ${newP.ovr} • Nv. ${recruitLvl} • Status ${newStatus}`;
  prep.appliedMsg = cutBenchIdx === -1
    ? `⭐ RECRUTAMENTO OFICIAL! ${newP.name} (${recSwapBadge}) assumiu a vaga titular e ${oldPlayer?.name || "o titular anterior"} foi dispensado (${typeof STORY_MAX_BENCH === "number" ? STORY_MAX_BENCH : 6} reservas mantidos)!`
    : `⭐ RECRUTAMENTO OFICIAL! ${newP.name} (${recSwapBadge}) entrou no XI inicial, ${oldPlayer?.name || "o titular anterior"} foi para o Banco (${sr.bench.length}/${typeof STORY_MAX_BENCH === "number" ? STORY_MAX_BENCH : 6}) e ${cutPlayerName} foi dispensado!`;
  t.prepBonuses.log.push(recSwapIsStory ? `Recrutou ${newP.name} (OVR ${getEffectiveOvr(newP, targetRole)})` : `Recrutou ${newP.name} (Nv.${recruitLvl})`);
  spawnRosterChangeInaZapChats(t, {
    joinedPlayer: newP,
    joinedRole: targetRole,
    joinedSlotId: replaceSlotId,
    joinedToBench: false,
    departedPlayer: departedPlayerObj,
    departedRole: departedPlayerObj?.pos || targetRole,
    fromTeamName: starRecruit.teamName || ""
  });
  if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
  renderAll();
}
if (typeof window !== "undefined") {
  window.completeStoryStarterRecruitWithBenchCut = completeStoryStarterRecruitWithBenchCut;
}

function applyPrepCollectiveEvent(event) {
  const t = state.tournament;
  if (!t.prep) return;
  const slots = getSlots();
  const affectedPlayers = [];
  let totalPowerGainedFromLevels = 0;
  const lvlGain = event.levelGain || event.ovrBoost || 0;
  const indivPwrGain = event.indivPower || 0;
  const isTeamWide = !event.applyRoles || event.applyRoles.length >= 4;

  slots.forEach((slot) => {
    const p = state.squad[slot.id];
    if (!p) return;
    if (!event.applyRoles || event.applyRoles.includes(slot.role)) {
      const prevLvl = getPlayerLevel(p);
      const beforePwr = calcIndividualPlayerPower(p, slot.role, prevLvl);
      const curNeedBefore = getXpForNextLevel(prevLvl);
      let xpPctBefore = prevLvl >= 30 ? 100 : Math.max(0, Math.min(100, Math.round(((Number(p.xp) || 0) / Math.max(1, curNeedBefore)) * 100)));
      let xpPctAfter = xpPctBefore;
      let xpGainedAmt = 0;
      let learnedMoves = [];
      if (lvlGain > 0) {
        // Em vez de pular direto de nível em bloco de 11 atletas, concede grande pacote de XP com progressão natural
        const xpAmount = isTeamWide ? Math.max(105, event.xpGain || 105) : Math.max(135, event.xpGain || 135);
        const xpRes = gainPlayerXp(p, xpAmount, slot.role);
        xpGainedAmt = xpRes.xpGained || 0;
        xpPctBefore = typeof xpRes.xpPctBefore === "number" ? xpRes.xpPctBefore : xpPctBefore;
        xpPctAfter = typeof xpRes.xpPctAfter === "number" ? xpRes.xpPctAfter : xpPctAfter;
        learnedMoves = xpRes.learnedMoves || [];
      }
      const isStoryColl = typeof isStoryMode === "function" && isStoryMode();
      if (isStoryColl && typeof applyStoryAttrGain === "function") {
        const attrStep = indivPwrGain > 0 ? Math.min(2, Math.max(1, Math.round(indivPwrGain / 10))) : (lvlGain > 0 ? 1 : 0);
        if (attrStep > 0) applyStoryAttrGain(p, slot.role, attrStep);
      } else {
        if (indivPwrGain > 0) {
          p.bonusPower = (p.bonusPower || 0) + indivPwrGain;
        } else if (lvlGain > 0 && isTeamWide) {
          p.bonusPower = (p.bonusPower || 0) + 10;
        }
      }
      const newLvl = getPlayerLevel(p);
      const afterPwr = calcIndividualPlayerPower(p, slot.role, newLvl);
      const pwrGained = Math.max(0, afterPwr - beforePwr);
      totalPowerGainedFromLevels += pwrGained;
      affectedPlayers.push({
        name: p.name,
        role: slot.role,
        sprite: getPlayerFormSprite(p, slot.role),
        prevLevel: prevLvl,
        newLevel: newLvl,
        levelBefore: prevLvl,
        levelAfter: newLvl,
        levelsGained: Math.max(0, newLvl - prevLvl),
        leveledUp: newLvl > prevLvl,
        xpGained: xpGainedAmt,
        xpPctBefore,
        xpPctAfter,
        pwrGained,
        newPwr: afterPwr,
        learnedMoves
      });
    }
  });
  t.prepBonuses.xp += event.xpGain || 0;
  t.prepBonuses.chem += event.teamChem || 0;
  const isStoryCollEvt = typeof isStoryMode === "function" && isStoryMode();
  if (isStoryCollEvt && (event.teamPower || 0) > 0 && typeof grantPlayerStatXp === "function") {
    getSlots().forEach((slot) => {
      const p = state.squad?.[slot.id];
      if (p) grantPlayerStatXp(p, slot.role, { general: 20 });
    });
  } else if (isStoryCollEvt && (event.teamPower || 0) > 0 && typeof applyStorySquadAttrGain === "function") {
    applyStorySquadAttrGain(0.75);
  } else {
    t.prepBonuses.power += event.teamPower || 0;
  }
  if (event.staminaMul) {
    t.prepBonuses.staminaMul = Math.min(t.prepBonuses.staminaMul || 1, event.staminaMul);
  }
  if (event.elemResonance) {
    t.prepBonuses.elemResonance = true;
  }
  t.prepBonuses.log.push(event.title);
  t.prep.phase = "DONE";
  t.prep.affectedPlayers = affectedPlayers;
  const totalPwr = totalPowerGainedFromLevels + (event.teamPower || 0);
  let synergyExtraMsg = "";
  if (typeof isBetaMode === "function" && isBetaMode() && event.id === "river_synergy_train") {
    const candPairs = [];
    for (let i = 0; i < slots.length; i++) {
      for (let j = i + 1; j < slots.length; j++) {
        const pA = state.squad[slots[i].id];
        const pB = state.squad[slots[j].id];
        if (!pA || !pB) continue;
        const cur = typeof getPairAffinityEntry === "function" ? getPairAffinityEntry(pA, pB, t) : { level: 0, points: 0 };
        if ((cur.points || 0) < 120) {
          const d = Math.hypot((slots[i].x || 50) - (slots[j].x || 50), (slots[i].y || 50) - (slots[j].y || 50));
          candPairs.push({ pA, pB, d, pts: cur.points || 0 });
        }
      }
    }
    candPairs.sort((a, b) => a.d - b.d || a.pts - b.pts);
    const boosted = [];
    candPairs.slice(0, 3).forEach((pair) => {
      if (typeof addPairAffinityPoints === "function") {
        addPairAffinityPoints(pair.pA, pair.pB, 22, null, t);
      }
      boosted.push(`${pair.pA.name} &amp; ${pair.pB.name}`);
    });
    if (typeof spawnSpontaneousTeamChat === "function") {
      spawnSpontaneousTeamChat(t, "CRIAR_TECNICA", { allowBonusCap: true });
    }
    if (boosted.length > 0) {
      synergyExtraMsg = ` • <span class="b-tech">+22 Sintonia</span> (${boosted.join(", ")})`;
    }
  }
  const plotNoteColl = typeof resolveCityPlotsForLocation === "function" ? resolveCityPlotsForLocation(t, t.prep.locId, event.title) : "";
  t.prep.appliedMsg = `${event.title} concluído: <span class="b-lvl">${affectedPlayers.length} jogador(es)</span> evoluíram (<span class="b-pwr">+${totalPwr} Poder Total</span>${event.teamChem ? ` • <span class="b-chem">+${event.teamChem}% Química</span>` : ""}${synergyExtraMsg}).${plotNoteColl}`;
  if (typeof playSfx === "function") {
    const anyUp = affectedPlayers.some((ap) => (ap.levelsGained || 0) > 0 || (ap.learnedMoves && ap.learnedMoves.length > 0));
    playSfx(anyUp ? "level_up" : "prep_reward");
  }
  renderAll();
}

function applyPrepPlayerReward(slotId) {
  const t = state.tournament;
  const prep = t.prep;
  const event = prep?.event;
  const player = state.squad[slotId];
  const slot = getSlots().find((s) => s.id === slotId);
  if (!prep || !event || !player || !slot) return;

  let msg = "";
  const affectedPlayers = [];
  const lvlGain = event.levelGain || event.ovrBoost || 1;
  const indivPwrGain = event.indivPower || 20;
  const prevLvl = getPlayerLevel(player);
  const beforePwr = calcIndividualPlayerPower(player, slot.role, prevLvl);

  if (event.kind === "ELEM_BOOST_PICK") {
    const targetElem = player.element || "Fogo";
    if (!Array.isArray(player.equippedItems)) player.equippedItems = [];
    player.equippedItems.push({ id: event.id, title: `${event.title} (${targetElem})`, icon: event.icon });
    if (!Array.isArray(t.prepBonuses.boostedElements)) t.prepBonuses.boostedElements = [];
    if (!t.prepBonuses.boostedElements.includes(targetElem)) {
      t.prepBonuses.boostedElements.push(targetElem);
    }
    t.prepBonuses.boostedElement = targetElem;
    let totalElemPwr = 0;
    getSlots().forEach((s) => {
      const mate = state.squad[s.id];
      if (mate && mate.element === targetElem) {
        const mPrevLvl = getPlayerLevel(mate);
        const bPwr = calcIndividualPlayerPower(mate, s.role, mPrevLvl);
        const xpRes = gainPlayerXp(mate, 125, s.role);
        if (typeof isStoryMode === "function" && isStoryMode() && typeof applyStoryAttrGain === "function") {
          applyStoryAttrGain(mate, s.role, Math.min(2, Math.max(1, Math.round(indivPwrGain / 10))));
        } else {
          mate.bonusPower = (mate.bonusPower || 0) + indivPwrGain;
        }
        const mNewLvl = getPlayerLevel(mate);
        const learnedMoves = xpRes.learnedMoves || [];
        const aPwr = calcIndividualPlayerPower(mate, s.role, mNewLvl);
        const mDelta = Math.max(0, aPwr - bPwr);
        totalElemPwr += mDelta;
        affectedPlayers.push({
          name: mate.name,
          role: s.role,
          sprite: getPlayerFormSprite(mate, s.role),
          prevLevel: mPrevLvl,
          newLevel: mNewLvl,
          levelBefore: xpRes.levelBefore ?? mPrevLvl,
          levelAfter: xpRes.levelAfter ?? mNewLvl,
          levelsGained: Math.max(0, mNewLvl - mPrevLvl),
          leveledUp: mNewLvl > mPrevLvl,
          xpGained: xpRes.xpGained || 0,
          xpPctBefore: typeof xpRes.xpPctBefore === "number" ? xpRes.xpPctBefore : 0,
          xpPctAfter: typeof xpRes.xpPctAfter === "number" ? xpRes.xpPctAfter : 100,
          pwrGained: mDelta,
          newPwr: aPwr,
          learnedMoves
        });
      }
    });
    msg = `Ressonância de <span class="b-tech">${targetElem}</span>: <span class="b-lvl">${affectedPlayers.length} jogador(es)</span> evoluíram (<span class="b-pwr">+${totalElemPwr + (event.teamPower || 0)} Poder Total</span>).`;
  } else if (event.kind === "ITEM_PICK" || event.kind === "MANUAL_PICK") {
    if (typeof isBetaMode === "function" && isBetaMode() && player?.id && typeof ensureBetaDynamicsState === "function") {
      ensureBetaDynamicsState(t);
      t.prepFavoritismCounts[player.id] = (t.prepFavoritismCounts[player.id] || 0) + 1;
      t.lastFavoritedItem = { playerId: player.id, playerName: player.name, itemId: event.id, itemTitle: event.title };
    }
    if (!Array.isArray(player.equippedItems)) player.equippedItems = [];
    const equipCheck = typeof canPlayerEquipItem === "function"
      ? canPlayerEquipItem(player, event)
      : { ok: !player.equippedItems.some((it) => it.id === event.id || it.title === event.title), slot: "" };
    const alreadyHas = !equipCheck.ok;
    if (!alreadyHas) {
      player.level = prevLvl + lvlGain;
      const isStoryInd = typeof isStoryMode === "function" && isStoryMode();
      if (!isStoryInd) {
        player.bonusPower = (player.bonusPower || 0) + indivPwrGain;
      }
      if (event.spdBoost) {
        player.bonusSpd = (player.bonusSpd || 0) + event.spdBoost;
      }
      if (!player.bonusStats) player.bonusStats = { for: 0, tec: 0, def: 0, vel: 0, fis: 0 };
      if (event.id === "shoes_legend") { player.bonusStats.for += 2; player.bonusStats.vel += 1; }
      else if (event.id === "shoes_thunder") { player.bonusStats.vel += 2; player.bonusStats.tec += 1; }
      else if (event.id === "glove_legend") { player.bonusStats.def += 2; player.bonusStats.fis += 1; }
      else if (event.id === "raimon_keeper_gloves") { player.bonusStats.def += 2; player.bonusStats.fis += 1; }
      else if (event.id === "spike_block") { player.bonusStats.def += 2; player.bonusStats.fis += 1; }
      else if (event.id === "tactical_visor") { player.bonusStats.tec += 2; player.bonusStats.vel += 1; }
      else if (event.id === "captain_armband") {
        player.bonusStats.for += 1; player.bonusStats.tec += 1; player.bonusStats.fis += 1;
      }
      else if (event.id === "misanga_friend") {
        player.bonusStats.tec += 1; player.bonusStats.fis += 1; player.bonusStats.vel += 1;
      }
      else if (event.id === "keshin_charm") {
        player.bonusStats.for += 1; player.bonusStats.def += 1; player.bonusStats.fis += 1;
      }
      else if (event.id === "lucky_amulet") {
        player.bonusStats.tec += 1; player.bonusStats.fis += 1; player.bonusStats.vel += 1;
      }
      const itemSlot = typeof getEquipmentItemSlot === "function" ? getEquipmentItemSlot(event) : (equipCheck.slot || "");
      player.equippedItems.push({ id: event.id, title: event.title, ...(itemSlot ? { slot: itemSlot } : {}), icon: event.icon });
    }
    let misangaPairNote = "";
    if (!alreadyHas && event.id === "misanga_friend" && typeof isBetaMode === "function" && isBetaMode() && typeof addPairAffinityPoints === "function") {
      const neighbors = getSlots()
        .filter((s) => s.id !== slot.id && state.squad?.[s.id])
        .map((s) => ({
          mate: state.squad[s.id],
          dist: Math.hypot((s.x || 50) - (slot.x || 50), (s.y || 50) - (slot.y || 50))
        }))
        .sort((a, b) => a.dist - b.dist)
        .slice(0, 2);
      const syncedNames = [];
      neighbors.forEach(({ mate }) => {
        addPairAffinityPoints(player, mate, 12, null, t);
        syncedNames.push(mate.name);
      });
      if (syncedNames.length > 0) {
        misangaPairNote = ` • <span class="b-tech">+12 Sintonia</span> (${syncedNames.join(", ")})`;
      }
    }
    const newLvl = getPlayerLevel(player);
    const learnedMoves = checkAndLearnLevelMoves(player, slot.role);
    const afterPwr = calcIndividualPlayerPower(player, slot.role, newLvl);
    const pwrDelta = Math.max(0, afterPwr - beforePwr);
    affectedPlayers.push({
      name: player.name,
      role: slot.role,
      sprite: getPlayerFormSprite(player, slot.role),
      prevLevel: prevLvl,
      newLevel: newLvl,
      levelBefore: prevLvl,
      levelAfter: newLvl,
      levelsGained: Math.max(0, newLvl - prevLvl),
      leveledUp: newLvl > prevLvl,
      xpPctBefore: 0,
      xpPctAfter: newLvl > prevLvl ? 100 : Math.min(100, Math.round(((player.xp || 0) / Math.max(1, getXpForNextLevel(newLvl))) * 100)),
      pwrGained: pwrDelta,
      newPwr: afterPwr,
      learnedMoves
    });
    msg = `${player.name} equipou <span class="b-tech">${event.title}</span> (<span class="b-lvl">Nv. ${prevLvl} → Nv. ${newLvl}</span> • <span class="b-pwr">+${pwrDelta} Poder</span>${misangaPairNote}).`;
  } else if (event.kind === "KESHIN_PICK") {
    if (!player.keshin) {
      const usedKeshins = new Set(
        Object.values(state.squad || {})
          .filter((sp) => sp && sp.keshin && sp.keshin.name)
          .map((sp) => sp.keshin.name)
      );
      const chosenK = pickCanonicalKeshinForPlayer(player, slot.role, usedKeshins, null);
      player.keshin = chosenK;
      if (typeof purgeCompletedKeshinProgress === "function") purgeCompletedKeshinProgress(state.storyRun);
      player.level = prevLvl + lvlGain;
      if (typeof isStoryMode === "function" && isStoryMode() && typeof applyStoryAttrGain === "function") {
        applyStoryAttrGain(player, slot.role, 1.1);
      } else {
        player.bonusPower = (player.bonusPower || 0) + indivPwrGain;
      }
      const newLvl = getPlayerLevel(player);
      const learnedMoves = checkAndLearnLevelMoves(player, slot.role);
      const afterPwr = calcIndividualPlayerPower(player, slot.role, newLvl);
      const pwrDelta = Math.max(0, afterPwr - beforePwr);
      const moveSuffix = chosenK.move ? ` • ${chosenK.move}` : "";
      affectedPlayers.push({
        name: player.name,
        role: slot.role,
        sprite: getPlayerFormSprite(player, slot.role),
        prevLevel: prevLvl,
        newLevel: newLvl,
        levelBefore: prevLvl,
        levelAfter: newLvl,
        levelsGained: Math.max(0, newLvl - prevLvl),
        leveledUp: newLvl > prevLvl,
        xpPctBefore: 0,
        xpPctAfter: newLvl > prevLvl ? 100 : Math.min(100, Math.round(((player.xp || 0) / Math.max(1, getXpForNextLevel(newLvl))) * 100)),
        pwrGained: pwrDelta,
        newPwr: afterPwr,
        extraBadge: `Keshin: ${chosenK.name}${moveSuffix}`,
        learnedMoves
      });
      msg = `${player.name} despertou <span class="b-tech">${chosenK.name}</span>${chosenK.move ? ` (Hissatsu: <strong>${chosenK.move}</strong>)` : ""} (<span class="b-lvl">Nv. ${prevLvl} → Nv. ${newLvl}</span> • <span class="b-pwr">+${pwrDelta} Poder</span>).`;
    } else {
      msg = `${player.name} já possui a Incorporação ${player.keshin.name}.`;
    }
  } else if (event.kind === "EVO_PICK") {
    let techBadge = "";
    if (event.id === "secret_hissatsu_mastery") {
      const learnedMove = applySecretManualMastery(player, slot.role);
      techBadge = `Técnica: ${learnedMove}`;
    } else {
      const evo = evolvePlayerPrimaryMove(player, slot.role);
      techBadge = evo ? `Evolução: ${evo.nextName}` : "Técnica Aperfeiçoada";
    }
    player.level = prevLvl + lvlGain;
    if (typeof isStoryMode === "function" && isStoryMode() && typeof applyStoryAttrGain === "function") {
      applyStoryAttrGain(player, slot.role, 1.1);
    } else {
      player.bonusPower = (player.bonusPower || 0) + indivPwrGain;
    }
    const newLvl = getPlayerLevel(player);
    const learnedMoves = checkAndLearnLevelMoves(player, slot.role);
    const afterPwr = calcIndividualPlayerPower(player, slot.role, newLvl);
    const pwrDelta = Math.max(0, afterPwr - beforePwr);
    affectedPlayers.push({
      name: player.name,
      role: slot.role,
      sprite: getPlayerFormSprite(player, slot.role),
      prevLevel: prevLvl,
      newLevel: newLvl,
      levelBefore: prevLvl,
      levelAfter: newLvl,
      levelsGained: Math.max(0, newLvl - prevLvl),
      leveledUp: newLvl > prevLvl,
      xpPctBefore: 0,
      xpPctAfter: newLvl > prevLvl ? 100 : Math.min(100, Math.round(((player.xp || 0) / Math.max(1, getXpForNextLevel(newLvl))) * 100)),
      pwrGained: pwrDelta,
      newPwr: afterPwr,
      extraBadge: techBadge,
      learnedMoves
    });
    msg = `${player.name} dominou <span class="b-tech">${techBadge}</span> (<span class="b-lvl">Nv. ${prevLvl} → Nv. ${newLvl}</span> • <span class="b-pwr">+${pwrDelta} Poder</span>).`;
  }

  // Treinos do Inabikari (Keshin / Manual / Evolução) também dão +35 XP reais para o restante do time titular!
  if (event.kind === "KESHIN_PICK" || event.kind === "EVO_PICK") {
    getSlots().forEach((s) => {
      if (s.id === slotId) return;
      const mate = state.squad[s.id];
      if (!mate) return;
      const mPrevLvl = getPlayerLevel(mate);
      const mBeforePwr = calcIndividualPlayerPower(mate, s.role, mPrevLvl);
      const mXp = gainPlayerXp(mate, 35, s.role);
      const mNewLvl = getPlayerLevel(mate);
      const mAfterPwr = calcIndividualPlayerPower(mate, s.role, mNewLvl);
      if (mXp.levelsGained > 0 || (mXp.learnedMoves && mXp.learnedMoves.length > 0)) {
        affectedPlayers.push({
          name: mate.name,
          role: s.role,
          sprite: getPlayerFormSprite(mate, s.role),
          prevLevel: mPrevLvl,
          newLevel: mNewLvl,
          levelBefore: mXp.levelBefore ?? mPrevLvl,
          levelAfter: mXp.levelAfter ?? mNewLvl,
          levelsGained: Math.max(0, mNewLvl - mPrevLvl),
          leveledUp: mNewLvl > mPrevLvl,
          xpGained: mXp.xpGained || 35,
          xpPctBefore: typeof mXp.xpPctBefore === "number" ? mXp.xpPctBefore : 0,
          xpPctAfter: typeof mXp.xpPctAfter === "number" ? mXp.xpPctAfter : 100,
          pwrGained: Math.max(0, mAfterPwr - mBeforePwr),
          newPwr: mAfterPwr,
          extraBadge: "+35 XP Coletivo",
          learnedMoves: mXp.learnedMoves || []
        });
      }
    });
    msg += ` <span class="b-lvl">(+35 XP coletivo para os outros 10 titulares!)</span>`;
  }

  t.prepBonuses.xp += event.xpGain || 55;
  t.prepBonuses.chem += event.teamChem || 0;
  if (!(typeof isStoryMode === "function" && isStoryMode())) {
    t.prepBonuses.power += event.teamPower || 0;
  } else if ((event.teamPower || 0) > 0 && typeof grantPlayerStatXp === "function") {
    getSlots().forEach((slot) => {
      const p = state.squad?.[slot.id];
      if (p) grantPlayerStatXp(p, slot.role, { general: 12 });
    });
  } else if ((event.teamPower || 0) > 0 && typeof applyStorySquadAttrGain === "function") {
    applyStorySquadAttrGain(0.45);
  }
  t.prepBonuses.log.push(`${event.title} (${player.name})`);
  prep.phase = "DONE";
  prep.affectedPlayers = affectedPlayers;
  const plotNoteInd = typeof resolveCityPlotsForLocation === "function" ? resolveCityPlotsForLocation(t, prep.locId, event.title) : "";
  prep.appliedMsg = msg + plotNoteInd;
  if (typeof playSfx === "function") {
    const anyUp = affectedPlayers.some((ap) => (ap.levelsGained || 0) > 0 || (ap.learnedMoves && ap.learnedMoves.length > 0));
    playSfx(anyUp ? "level_up" : "prep_reward");
  }
  renderAll();
}

function computeGroupChatClimate(selectedIds, t = state.tournament) {
  const validIds = Array.isArray(selectedIds) ? selectedIds.filter((id) => state.squad[id]) : [];
  const teamChem = typeof calcSquadStats === "function" ? (calcSquadStats()?.chem || 0) : 40;
  let pairPtsSum = 0;
  let pairCount = 0;
  let relBonus = 0;
  let egoClash = 0;

  for (let i = 0; i < validIds.length; i++) {
    for (let j = i + 1; j < validIds.length; j++) {
      const pA = state.squad[validIds[i]];
      const pB = state.squad[validIds[j]];
      const ent = typeof getPairAffinityEntry === "function" ? getPairAffinityEntry(pA, pB, t) : { points: 0, level: 0 };
      pairPtsSum += ent?.points || 0;
      pairCount++;
      if (typeof hasFriendshipLinkBetween === "function" && hasFriendshipLinkBetween(pA, pB)) {
        relBonus += 16;
      }
      if (pA.teamId && pA.teamId === pB.teamId) {
        relBonus += 10;
      }
      if (pA.element && pA.element === pB.element) {
        relBonus += 6;
      }
      const persA = typeof resolveInazumaPersona === "function" ? resolveInazumaPersona(pA) : null;
      const persB = typeof resolveInazumaPersona === "function" ? resolveInazumaPersona(pB) : null;
      const arcA = (typeof computePlayerArchetype === "function" ? computePlayerArchetype(pA)?.id : "") || pA.archetype || persA?.archetype || "";
      const arcB = (typeof computePlayerArchetype === "function" ? computePlayerArchetype(pB)?.id : "") || pB.archetype || persB?.archetype || "";
      const vA = persA?.voice || "";
      const vB = persB?.voice || "";
      const egoVoices = new Set(["EGO_STRIKER", "DIVINE_PRIDE", "REBEL_TROLL", "HOTHEAD", "COLD_ACE"]);
      const isEgoA = arcA === "EGO_STRIKER" || egoVoices.has(vA);
      const isEgoB = arcB === "EGO_STRIKER" || egoVoices.has(vB);
      if (isEgoA && isEgoB && (ent?.points || 0) < 35) {
        egoClash += 12;
      }
      if (typeof getBetaPairArc === "function") {
        const pairArc = getBetaPairArc(pA, pB, t);
        if (pairArc?.state === "TRETA_ABERTA") relBonus -= 18;
        else if (pairArc?.state === "RIVALIDADE_FRIA") relBonus -= 8;
        else if (pairArc?.state === "PARCERIA_EM_ALTA") relBonus += 10;
        else if (pairArc?.state === "RECONCILIADOS") relBonus += 14;
        else if (pairArc?.state === "MELHORES_AMIGOS") relBonus += 20;
      }
    }
  }

  const avgPairPts = pairCount > 0 ? pairPtsSum / pairCount : 0;
  const rawScore = Math.round(avgPairPts * 0.62 + teamChem * 0.46 + relBonus - egoClash);
  const climateScore = Math.max(0, Math.min(110, rawScore));

  if (climateScore < 26 || (teamChem < 24 && avgPairPts < 18)) {
    return {
      id: "TOXICO",
      label: "Clima Tenso • Discórdia",
      badgeClass: "is-toxic",
      icon: "⚡💢",
      climateScore,
      avgPairPts: Math.round(avgPairPts),
      teamChem: Math.round(teamChem),
      hint: "Química baixa gera intrigas e cobranças duras no grupo. Medie o clima antes de tentar técnicas combinadas."
    };
  }
  if (climateScore < 48) {
    return {
      id: "NEUTRO",
      label: "Resenha • Quebrando o Gelo",
      badgeClass: "is-neutral",
      icon: "💬😅",
      climateScore,
      avgPairPts: Math.round(avgPairPts),
      teamChem: Math.round(teamChem),
      hint: "Clima leve entre provocações e estudo do rival. Boa chance de elevar sintonia e começar a esboçar jogadas."
    };
  }
  if (climateScore < 74) {
    return {
      id: "CONFIANCA",
      label: "Alta Confiança • Ideias em Dobro",
      badgeClass: "is-trust",
      icon: "🔥🤝",
      climateScore,
      avgPairPts: Math.round(avgPairPts),
      teamChem: Math.round(teamChem),
      hint: "Elogios mútuos e sintonia afiada! Grande chance de aprender uma Técnica Combinada em Dupla/Trio."
    };
  }
  return {
    id: "SINTONIA_MAX",
    label: "Sintonia Máxima • Imparáveis!",
    badgeClass: "is-max",
    icon: "⚡🌟",
    climateScore,
    avgPairPts: Math.round(avgPairPts),
    teamChem: Math.round(teamChem),
    hint: "Entrosamento absoluto! Técnicas combinadas fluem naturalmente e fortalecem cada passe no próximo jogo."
  };
}

function getNextOpponentDisplayName(t) {
  const prep = t?.prep;
  const nextStage = t?.stages?.[prep?.nextStageIdx];
  return nextStage?.opp?.name || nextStage?.oppTeam?.name || nextStage?.team?.name || nextStage?.stageName || "o próximo adversário";
}

function getPlayerSignatureMoveName(p) {
  if (!p) return "Chute Relâmpago";
  const order = p.pos === "GK" ? ["GK", "DF", "SH", "OF"] : p.pos === "DF" ? ["DF", "OF", "SH", "GK"] : p.pos === "MF" ? ["OF", "SH", "DF", "GK"] : ["SH", "OF", "DF", "GK"];
  for (const cat of order) {
    if (Array.isArray(p.moves?.[cat]) && p.moves[cat][0]) return p.moves[cat][0];
  }
  return p.hissatsu || "Super Técnica";
}

const CHAT_ROLE_LABELS = {
  GK: "Goleiro",
  DF: "Zagueiro",
  MF: "Meia",
  FW: "Atacante"
};

const CHAT_ARCHETYPE_LABELS = {
  KEEPER_WALL: "Guardião",
  EGO_STRIKER: "Artilheiro",
  STRATEGIST: "Estrategista",
  PACE_LEADER: "Velocista",
  WARRIOR: "Guerreiro",
  COLLECTIVE: "Colaborativo"
};

const OPPOSITE_ELEM_PAIRS = new Set([
  "Fogo|Gelo", "Gelo|Fogo",
  "Fogo|Terra", "Terra|Fogo",
  "Vento|Terra", "Terra|Vento",
  "Montanha|Vento", "Vento|Montanha",
  "Fogo|Vento", "Vento|Fogo"
]);

function buildChatActorProfile(slot, player, t = state.tournament) {
  const tac = typeof getTactics === "function" ? getTactics() : {};
  const capObj = typeof getActiveTeamCaptain === "function" ? getActiveTeamCaptain() : null;
  const isAce = Boolean(tac.acePlayerId && player.id === tac.acePlayerId);
  const archetype = typeof computePlayerArchetype === "function"
    ? computePlayerArchetype(player, slot.role, isAce ? "CAMISA_10" : "NONE")
    : "COLLECTIVE";
  const moves = player.moves || {};
  const hasRealShMove = Array.isArray(moves.SH) && moves.SH.length > 0;
  const hasRealOfMove = Array.isArray(moves.OF) && moves.OF.length > 0;
  const hasRealDfMove = Array.isArray(moves.DF) && moves.DF.length > 0;
  const hasRealGkMove = Array.isArray(moves.GK) && moves.GK.length > 0;
  const shMove = (hasRealShMove && moves.SH[0]) || "Chute Relâmpago";
  const ofMove = (hasRealOfMove && moves.OF[0]) || "Drible Relâmpago";
  const dfMove = (hasRealDfMove && moves.DF[0]) || "Corte Rápido";
  const gkMove = (hasRealGkMove && moves.GK[0]) || "Mão Fantasma";
  let sigMove = shMove;
  let sigMoveCat = "SH";
  if (slot.role === "GK") {
    sigMove = gkMove;
    sigMoveCat = "GK";
  } else if (slot.role === "DF") {
    sigMove = dfMove;
    sigMoveCat = "DF";
  } else if (slot.role === "MF") {
    if (hasRealOfMove) {
      sigMove = moves.OF[0];
      sigMoveCat = "OF";
    } else if (hasRealShMove) {
      sigMove = moves.SH[0];
      sigMoveCat = "SH";
    } else {
      sigMove = ofMove;
      sigMoveCat = "OF";
    }
  } else {
    sigMove = shMove;
    sigMoveCat = "SH";
  }
  const persona = typeof resolveInazumaPersona === "function"
    ? resolveInazumaPersona({
        id: player.id,
        name: player.name,
        fullName: player.fullName,
        role: slot.role,
        archetype,
        element: player.element || "Vento",
        isCaptain: Boolean(capObj?.player?.id && capObj.player.id === player.id)
      })
    : null;
  return {
    slotId: slot.id,
    id: player.id,
    name: player.name,
    fullName: player.fullName || "",
    voiceKey: persona ? persona.voice : null,
    role: slot.role,
    roleLabel: CHAT_ROLE_LABELS[slot.role] || "Titular",
    archetype,
    archetypeLabel: CHAT_ARCHETYPE_LABELS[archetype] || "Colaborativo",
    element: player.element || "Vento",
    sprite: typeof getPlayerFormSprite === "function" ? getPlayerFormSprite(player, slot.role) : player.sprite,
    shMove,
    ofMove,
    dfMove,
    gkMove,
    sigMove,
    sigMoveCat,
    hasRealShMove,
    hasRealOfMove,
    hasRealDfMove,
    hasRealGkMove,
    teamName: player.teamName || "",
    teamId: player.teamId || "",
    ovr: player.ovr || 80,
    keshinName: player.keshin?.name || null,
    equipIds: Array.isArray(player.equippedItems) ? player.equippedItems.map((it) => it && it.id).filter(Boolean) : [],
    equipTitles: Array.isArray(player.equippedItems) ? player.equippedItems.map((it) => it && it.title).filter(Boolean) : [],
    equipTitle: Array.isArray(player.equippedItems) && player.equippedItems[0]?.title ? player.equippedItems[0].title : null,
    isCaptain: Boolean(capObj?.player?.id && capObj.player.id === player.id),
    isAce,
    level: typeof getPlayerLevel === "function" ? getPlayerLevel(player) : 1
  };
}

function getSquadChatActors(t = state.tournament) {
  const slots = typeof getSlots === "function" ? getSlots() : [];
  const out = [];
  slots.forEach((slot) => {
    const p = state.squad?.[slot.id];
    if (p) out.push(buildChatActorProfile(slot, p, t));
  });
  return out;
}

function pickChatActorsByPredicates(actors, specs = [], t = state.tournament) {
  if (!Array.isArray(actors) || actors.length < 2) return [];
  const picked = [];
  const used = new Set();
  const counts = t && typeof t.chatActorCounts === "object" && t.chatActorCounts ? t.chatActorCounts : {};
  const lastSet = new Set(Array.isArray(t?.lastChatActorIds) ? t.lastChatActorIds : []);
  const roundSet = new Set();
  if (Array.isArray(t?.prep?.teamChats)) {
    t.prep.teamChats.forEach((ch) => {
      (ch.participants || []).forEach((pt) => {
        if (pt?.id) roundSet.add(pt.id);
      });
    });
  }

  const pickBestFromPool = (pool) => {
    if (!pool || pool.length === 0) return null;
    const scored = pool.map((a) => {
      const c = counts[a.id] || 0;
      const penLast = lastSet.has(a.id) ? 16 : 0;
      const penRound = roundSet.has(a.id) ? 10 : 0;
      // Menor score = apareceu menos recentemente (com leve aleatoriedade para naturalidade)
      return { actor: a, score: c * 11 + penLast + penRound + Math.random() * 6.5 };
    });
    scored.sort((x, y) => x.score - y.score);
    return scored[0].actor;
  };

  const tryPick = (predFn, roleFallback = null, voicesFilter = null) => {
    const avail = actors.filter((a) => !used.has(a.slotId));
    if (avail.length === 0) return null;
    const matchVoices = (list) => {
      if (!Array.isArray(voicesFilter) || voicesFilter.length === 0 || typeof resolveInazumaPersona !== "function") return list;
      const vSet = new Set(voicesFilter);
      const matched = list.filter((a) => vSet.has(resolveInazumaPersona(a)?.voice));
      return matched.length > 0 ? matched : list;
    };
    let pool = predFn ? avail.filter((a) => predFn(a, picked)) : [];
    if (pool.length > 0) pool = matchVoices(pool);
    if (pool.length === 0 && Array.isArray(voicesFilter) && voicesFilter.length > 0) {
      const voicePool = matchVoices(avail);
      if (voicePool.length !== avail.length) pool = voicePool;
    }
    if (pool.length === 0 && roleFallback) {
      pool = matchVoices(avail.filter((a) => a.role === roleFallback));
    }
    if (pool.length === 0) {
      pool = avail;
    }
    const found = pickBestFromPool(pool);
    if (found) {
      used.add(found.slotId);
      picked.push(found);
    }
    return found;
  };
  specs.forEach((sp) => {
    if (typeof sp === "function") tryPick(sp, null, null);
    else if (sp && typeof sp === "object") tryPick(sp.pred, sp.role, sp.voices);
  });
  return picked;
}

function pickChatVariant(list) {
  if (!Array.isArray(list) || list.length === 0) return "";
  return list[Math.floor(Math.random() * list.length)];
}

function getTopOutfieldRivalHighlight(t = state.tournament) {
  try {
    const idx = t?.prep?.nextStageIdx ?? t?.stageIndex ?? 0;
    const stg = t?.stages?.[idx];
    const oppTeam = stg?.oppTeam;
    if (!oppTeam || typeof calcOpponentStats !== "function") return null;
    const stats = calcOpponentStats(oppTeam, idx);
    const hl = (stats?.highlights || []).find((h) => h.role !== "GK" && h.player?.id);
    if (hl) {
      return {
        id: hl.player.id,
        name: hl.player.name,
        role: hl.role,
        primaryMove: hl.primaryMove || "Técnica Principal"
      };
    }
    const pOut = (oppTeam.players || []).find((p) => p && p.pos !== "GK" && p.id);
    return pOut ? { id: pOut.id, name: pOut.name, role: pOut.pos || "FW", primaryMove: pOut.hissatsu || "Super Técnica" } : null;
  } catch {
    return null;
  }
}

function describeChatTacticsPatch(patch, actors = [], ctx = {}) {
  if (!patch || typeof patch !== "object") return "";
  const parts = [];
  if (patch.posture) {
    parts.push({ offensive: "Avançado", defensive: "Recuado", balanced: "Equilibrado" }[patch.posture] || patch.posture);
  }
  if (patch.style) {
    parts.push({ vertical: "Vertical", possession: "Posse", free: "Instinto" }[patch.style] || patch.style);
  }
  if (patch.lane) {
    parts.push({ wings: "Pontas", center: "Meio", balanced: "Livre" }[patch.lane] || patch.lane);
  }
  if (patch.intensity) {
    parts.push(`Esforço ${patch.intensity === "high" ? "Alto" : patch.intensity === "low" ? "Baixo" : "Médio"}`);
  }
  if (patch.hissatsuTactic && typeof HISSATSU_TACTICS_CATALOG === "object" && HISSATSU_TACTICS_CATALOG[patch.hissatsuTactic]) {
    parts.push(HISSATSU_TACTICS_CATALOG[patch.hissatsuTactic].name);
  }
  if (patch.captainActorIdx != null && actors[patch.captainActorIdx]) {
    parts.push(`Cap: ${actors[patch.captainActorIdx].name}`);
  }
  if (patch.aceActorIdx === "CLEAR") {
    parts.push("Camisa 10: Auto");
  } else if (patch.aceActorIdx != null && actors[patch.aceActorIdx]) {
    parts.push(`10: ${actors[patch.aceActorIdx].name}`);
  }
  if (patch.markRival === true) {
    parts.push(`Marcar: ${ctx.rivalStar?.name || "Rival"}`);
  } else if (patch.markRival === "CLEAR") {
    parts.push("Marcação Livre");
  }
  if (patch.formation) {
    parts.push(patch.formation);
  }
  return parts.length > 0 ? `⚙️ ${parts.slice(0, 2).join(" • ")}` : "";
}

function applyChatTacticalPatch(t, patch, actors = [], ctx = {}, opts = {}) {
  if (typeof isBetaMode === "function" && !isBetaMode()) return [];
  if (!t || !patch || typeof patch !== "object") return [];
  const tac = typeof getTactics === "function" ? getTactics() : null;
  if (!tac) return [];
  const changes = [];
  const shouldPromise = opts.recordPromises !== false && typeof recordBetaChatPromise === "function";
  const leadActor = actors[0] || null;

  if (patch.posture && ["offensive", "balanced", "defensive"].includes(patch.posture)) {
    tac.posture = patch.posture;
    const lbl = `Postura: ${{ offensive: "Avançado", balanced: "Equilibrado", defensive: "Recuado" }[patch.posture]}`;
    changes.push(lbl);
    if (shouldPromise) recordBetaChatPromise(t, "posture", patch.posture, lbl, leadActor?.id, leadActor?.name);
  }
  if (patch.style && ["vertical", "possession", "free"].includes(patch.style)) {
    tac.style = patch.style;
    const lbl = `Estilo: ${{ vertical: "Vertical", possession: "Posse", free: "Instinto" }[patch.style]}`;
    changes.push(lbl);
    if (shouldPromise) recordBetaChatPromise(t, "style", patch.style, lbl, leadActor?.id, leadActor?.name);
  }
  if (patch.lane && ["wings", "center", "balanced"].includes(patch.lane)) {
    tac.lane = patch.lane;
    const lbl = `Corredor: ${{ wings: "Pontas", center: "Meio", balanced: "Livre" }[patch.lane]}`;
    changes.push(lbl);
    if (shouldPromise) recordBetaChatPromise(t, "lane", patch.lane, lbl, leadActor?.id, leadActor?.name);
  }
  if (patch.intensity && ["high", "medium", "low"].includes(patch.intensity)) {
    tac.intensity = patch.intensity;
    const lbl = `Esforço: ${{ high: "Alto", medium: "Médio", low: "Baixo" }[patch.intensity]}`;
    changes.push(lbl);
    if (shouldPromise) recordBetaChatPromise(t, "intensity", patch.intensity, lbl, leadActor?.id, leadActor?.name);
  }
  if (patch.hissatsuTactic && typeof HISSATSU_TACTICS_CATALOG === "object" && HISSATSU_TACTICS_CATALOG[patch.hissatsuTactic]) {
    tac.hissatsuTactic = patch.hissatsuTactic;
    const lbl = `Tática Especial: ${HISSATSU_TACTICS_CATALOG[patch.hissatsuTactic].name}`;
    changes.push(lbl);
    if (shouldPromise) recordBetaChatPromise(t, "hissatsuTactic", patch.hissatsuTactic, lbl, leadActor?.id, leadActor?.name);
  }
  if (patch.captainActorIdx != null && actors[patch.captainActorIdx]?.id) {
    tac.captainPlayerId = actors[patch.captainActorIdx].id;
    const lbl = `Capitão: ${actors[patch.captainActorIdx].name}`;
    changes.push(lbl);
    if (shouldPromise) recordBetaChatPromise(t, "captainPlayerId", tac.captainPlayerId, lbl, actors[patch.captainActorIdx].id, actors[patch.captainActorIdx].name);
  }
  if (patch.aceActorIdx === "CLEAR") {
    tac.acePlayerId = null;
    changes.push("Camisa 10: Automático");
  } else if (patch.aceActorIdx != null && actors[patch.aceActorIdx]?.id) {
    tac.acePlayerId = actors[patch.aceActorIdx].id;
    const lbl = `Camisa 10: ${actors[patch.aceActorIdx].name}`;
    changes.push(lbl);
    if (shouldPromise) recordBetaChatPromise(t, "acePlayerId", tac.acePlayerId, lbl, actors[patch.aceActorIdx].id, actors[patch.aceActorIdx].name);
  }
  if (patch.markRival === true) {
    const targetRival = ctx.rivalStar || getTopOutfieldRivalHighlight(t);
    if (targetRival?.id) {
      tac.markedOppId = targetRival.id;
      changes.push(`Marcação Especial: ${targetRival.name}`);
    }
  } else if (patch.markRival === "CLEAR") {
    tac.markedOppId = null;
    changes.push("Marcação Especial: Livre");
  }
  if (patch.formation && typeof switchTeamFormation === "function" && DB?.formations?.[patch.formation]) {
    t.playerSuggestedFormation = patch.formation;
    const prevForm = state.formation;
    const switched = prevForm !== patch.formation ? switchTeamFormation(patch.formation) : false;
    if (switched) {
      const lbl = `Formação: ${patch.formation} (-50% debuff fora de pos.)`;
      changes.push(lbl);
      if (shouldPromise) recordBetaChatPromise(t, "formation", patch.formation, lbl, leadActor?.id, leadActor?.name);
      // Re-mapeia slotId dos chats abertos pelo player.id após trocar a formação
      if (Array.isArray(t.prep?.teamChats) && typeof getSlots === "function") {
        const curSlots = getSlots();
        const idToSlot = {};
        curSlots.forEach((sl) => {
          const p = state.squad?.[sl.id];
          if (p?.id) idToSlot[p.id] = sl.id;
        });
        t.prep.teamChats.forEach((ch) => {
          if (Array.isArray(ch.participants)) {
            ch.participants.forEach((pt) => {
              if (pt.id && idToSlot[pt.id]) pt.slotId = idToSlot[pt.id];
            });
            const coreLimit = ch.coreCount || ch.selectedIds?.length || ch.participants.length;
            const prevSet = new Set(Array.isArray(ch.selectedIds) ? ch.selectedIds : []);
            const mappedAll = ch.participants.map((pt) => pt.slotId).filter(Boolean);
            ch.selectedIds = mappedAll.slice(0, coreLimit);
            if (prevSet.size > 0 && ch.selectedIds.length === 0) ch.selectedIds = mappedAll.slice(0, Math.min(coreLimit, mappedAll.length));
          }
        });
      }
    } else if (prevForm === patch.formation) {
      changes.push(`Formação ${patch.formation} mantida (-50% debuff fora de pos.)`);
    }
  }
  return changes;
}

function mkSpontaneousMsg(actors, senderIdx, text, tone = "normal", opts = {}) {
  const actor = actors[senderIdx] || actors[0];
  const cleanText = typeof humanizeInaZapText === "function" ? humanizeInaZapText(text, actor) : text;
  return {
    senderIdx,
    speakerRole: `P${senderIdx}`,
    speakerName: actor.name,
    speakerSprite: actor.sprite,
    roleTag: actor.archetypeLabel ? `${actor.roleLabel} • ${actor.archetypeLabel}` : (actor.roleLabel || "Elenco"),
    tone,
    quote: opts.quote || null,
    reactions: Array.isArray(opts.reactions) ? opts.reactions : null,
    voiceKey: actor?.voiceKey || null,
    time: opts.time || null,
    text: cleanText
  };
}

function buildShuffledChatChoices(actors, defs, ctx = {}) {
  const list = ["great", "good", "poor"].map((q) => {
    const d = defs[q];
    const patchDesc = d.tacticsPatch ? describeChatTacticsPatch(d.tacticsPatch, actors, ctx) : "";
    const cleanCoach = typeof humanizeInaZapText === "function" ? humanizeInaZapText(d.coachLine, null) : d.coachLine;
    return {
      quality: q.toUpperCase(),
      label: typeof cleanInaZapLabel === "function" ? cleanInaZapLabel(d.label) : d.label,
      approachTag: d.approachTag,
      configTag: patchDesc,
      tacticsPatch: d.tacticsPatch || null,
      coachLine: cleanCoach,
      reactions: d.reactions.map((r) =>
        typeof r === "function" ? r() : mkSpontaneousMsg(actors, r.idx, r.text, r.tone || "normal", { quote: r.quote || null })
      )
    };
  });
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list.map((item, idx) => ({ ...item, id: idx }));
}

const CHAT_CATEGORY_META = {
  RAIVA: { categoryLabel: "Tensão / Discórdia", categoryIcon: "💢", badgeClass: "is-toxic" },
  CRIAR_TECNICA: { categoryLabel: "Criação de Técnica", categoryIcon: "⚡", badgeClass: "is-idea" },
  ELOGIO: { categoryLabel: "Elogio & União", categoryIcon: "🌟", badgeClass: "is-max" },
  TATICA_RIVAL: { categoryLabel: "Estudo do Rival", categoryIcon: "📋", badgeClass: "is-trust" },
  RESENHA: { categoryLabel: "Resenha de Elenco", categoryIcon: "💬", badgeClass: "is-neutral" }
};

function makeChatTpl(id, category, title, specs, buildDialogue, buildChoices) {
  const meta = CHAT_CATEGORY_META[category] || CHAT_CATEGORY_META.RESENHA;
  return {
    id,
    category,
    title,
    categoryLabel: meta.categoryLabel,
    categoryIcon: meta.categoryIcon,
    badgeClass: meta.badgeClass,
    pickActors: (actors, t) => pickChatActorsByPredicates(actors, specs, t),
    buildDialogue,
    buildChoices
  };
}

const SPONTANEOUS_CHAT_TEMPLATES = [
  // ===================== RAIVA / ATRITOS (8) =====================
  makeChatTpl(
    "rage_gk_vs_df",
    "RAIVA",
    "Cobrança na Grande Área",
    [
      { pred: (a) => a.role === "GK", role: "GK" },
      { pred: (a) => a.role === "DF", role: "DF" },
      { pred: (a) => a.role === "DF" || a.role === "MF", role: "DF" }
    ],
    (actors, ctx) => [
      mkSpontaneousMsg(actors, 0, `Já deu! Eu fico me esticando inteiro ${typeof moveWithArticle === "function" ? moveWithArticle(actors[0].gkMove, "em") : `em ${actors[0].gkMove}`} e vocês continuam abrindo o corredor para o chute livre!`, "toxic"),
      mkSpontaneousMsg(actors, 1, `Não vem jogar a culpa só na defesa, ${actors[0].name}! Contra ${ctx.oppName}, o meio não acompanha a segunda bola e sobra tudo nas nossas costas!`, "toxic"),
      mkSpontaneousMsg(actors, 2, `Eu até tento dar cobertura com ${actors[2].dfMove}, mas ninguém avisa quando o ponta corta para o meio...`, "tense"),
      mkSpontaneousMsg(actors, 0, `Pois ou a linha conversa antes da área ou eu não respondo pelos chutes de ${ctx.oppName}!`, "toxic")
    ],
    (actors, ctx) => buildShuffledChatChoices(actors, {
      great: {
        label: "Definir gatilho de grito entre Goleiro e Zaga para fechar o centro",
        approachTag: "Ajuste Defensivo",
        coachLine: `${actors[0].name}, você enxerga o campo inteiro. Comande a linha e ${actors[1].name}, feche o corredor antes da área!`,
        reactions: [
          { idx: 0, text: `Agora sim! Eu aviso a dobra na hora certa e ninguém entra limpo.`, tone: "calm" },
          { idx: 1, text: `Combinado! Se vier o comando da meta, eu travo na hora com ${actors[1].dfMove}.`, tone: "calm" },
          { idx: 2, text: `Com a linha alinhada desse jeito, ${ctx.oppName} vai bater na parede.`, tone: "hype" }
        ]
      },
      good: {
        label: "Pedir calma e dividir a responsabilidade entre todos",
        approachTag: "Apaziguar",
        coachLine: `Todo setor erra e acerta junto. Respirem fundo e simplifiquem a marcação hoje.`,
        reactions: [
          { idx: 1, text: `Certo... vou ficar mais atento na cobertura.`, tone: "calm" },
          { idx: 0, text: `Beleza, menos falação e mais atenção.`, tone: "normal" }
        ]
      },
      poor: {
        label: "Cobrar só o Goleiro para defender qualquer chute",
        approachTag: "Pulso Firme",
        coachLine: `${actors[0].name}, goleiro decisivo garante mesmo se a zaga falhar, para de reclamar e segura tudo!`,
        reactions: [
          { idx: 0, text: `Ah, claro! Agora eu viro mágico sozinho contra onze?! Inacreditável...`, tone: "toxic" },
          { idx: 1, text: `Puts... isso só deixou o clima ainda mais pesado no vestiário.`, tone: "tense" }
        ]
      }
    })
  ),

  makeChatTpl(
    "rage_ego_vs_strat",
    "RAIVA",
    "Fominha ou Lento?",
    [
      { pred: (a) => a.archetype === "EGO_STRIKER" || a.role === "FW", role: "FW" },
      { pred: (a) => a.archetype === "STRATEGIST" || a.role === "MF", role: "MF" }
    ],
    (actors, ctx) => [
      mkSpontaneousMsg(actors, 0, `Você segura a bola demais no meio, ${actors[1].name}! Eu faço o facão pronto pra soltar ${typeof moveWithArticle === "function" ? moveWithArticle(actors[0].shMove) : actors[0].shMove} e o passe nunca chega!`, "toxic"),
      mkSpontaneousMsg(actors, 1, `Claro que não chega! Você corre em linha reta para o meio de três marcadores e acha que eu tenho telepatia!`, "toxic"),
      mkSpontaneousMsg(actors, 0, `Minha função em campo é decidir! Contra ${ctx.oppName} o passe precisa chegar mais direto!`, "toxic"),
      mkSpontaneousMsg(actors, 1, `E eu organizo o time! Sem ângulo decente sua corrida só entrega contra-ataque!`, "tense")
    ],
    (actors, ctx) => buildShuffledChatChoices(actors, {
      great: {
        label: "Marcar sinal visual: meia segura 1 tempo para o atacante abrir em diagonal",
        approachTag: "Sincronia Tática",
        coachLine: `${actors[1].name} dita o segundo do passe; ${actors[0].name}, espere o ombro girar e ataque a diagonal livre.`,
        reactions: [
          { idx: 1, text: `Se ele cortar na diagonal assim, eu coloco na medida com ${actors[1].ofMove}!`, tone: "idea" },
          { idx: 0, text: `Fechado! Manda no espaço que eu chego destruindo contra ${ctx.oppName}!`, tone: "hype" }
        ]
      },
      good: {
        label: "Pedir para respeitarem a função de cada um em campo",
        approachTag: "Mediação",
        coachLine: `Precisamos do instinto de gol e da cabeça fria juntos. Sem brigas no treino.`,
        reactions: [
          { idx: 0, text: `Tudo bem, vou esperar o tempo certo.`, tone: "calm" },
          { idx: 1, text: `E eu acelero o passe quando vir ele livre.`, tone: "calm" }
        ]
      },
      poor: {
        label: "Mandar cada um resolver do seu jeito sem depender do outro",
        approachTag: "Dar Liberdade",
        coachLine: `Se não se entendem no passe, esqueçam a tabela e cada um resolve no talento individual.`,
        reactions: [
          { idx: 0, text: `Beleza! Então nem espere toque meu na área também!`, tone: "toxic" },
          { idx: 1, text: `Ótimo... agora que não saem mais dois toques juntos mesmo.`, tone: "toxic" }
        ]
      }
    })
  ),

  makeChatTpl(
    "rage_pace_vs_pace",
    "RAIVA",
    "Passe Atrasado na Corrida",
    [
      { pred: (a) => a.archetype === "PACE_LEADER" || a.role === "FW", role: "FW" },
      { pred: (a) => a.role === "DF" || a.role === "MF", role: "DF" },
      { pred: (a) => a.role === "MF", role: "MF" }
    ],
    (actors, ctx) => [
      mkSpontaneousMsg(actors, 0, `Quando eu disparo pela ponta, a bola tem que viajar na minha frente, não no meu calcanhar!`, "toxic"),
      mkSpontaneousMsg(actors, 1, `Espere aí, ${actors[0].name}! Você arranca a mil sem olhar se eu estou cercado!`, "toxic"),
      mkSpontaneousMsg(actors, 2, `A verdade é que vocês estão fora de sintonia no tempo do lançamento. ${ctx.oppName} vai cortar todas assim.`, "tense")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Instruir passe adiantado no espaço vazio para o velocista atacar na passada",
        approachTag: "Bola no Espaço",
        coachLine: `${actors[1].name}, não mire no pé dele, jogue 5 metros à frente no espaço vivo para o ${actors[0].name} usar a velocidade!`,
        reactions: [
          { idx: 0, text: `ISSO! Bola solta na frente é tudo que eu preciso para sumir na corrida!`, tone: "hype" },
          { idx: 1, text: `Beleza, agora fica muito mais fácil lançar sabendo onde você vai buscar.`, tone: "calm" }
        ]
      },
      good: {
        label: "Pedir para o ponta reduzir um pouco a arrancada para facilitar o passe",
        approachTag: "Pausa",
        coachLine: `${actors[0].name}, segure meio passo antes da linha para dar janela limpa ao passador.`,
        reactions: [
          { idx: 0, text: `Aham... não gosto de frear, mas vou tentar sincronizar.`, tone: "normal" },
          { idx: 1, text: `Ajuda bem na hora de achar o ângulo.`, tone: "calm" }
        ]
      },
      poor: {
        label: "Criticar a falta de técnica de ambos na frente do grupo",
        approachTag: "Cobrança Dura",
        coachLine: `Com esse nível de erro primário de passe e corrida, nenhum dos dois aguenta jogo grande!`,
        reactions: [
          { idx: 0, text: `Valeu pelo apoio hein, treinador... motivador demais.`, tone: "toxic" },
          { idx: 2, text: `Clima azedou feio no grupo agora.`, tone: "toxic" }
        ]
      }
    })
  ),

  makeChatTpl(
    "rage_trio_triangle",
    "RAIVA",
    "Curto-Circuito na Saída",
    [
      { pred: (a) => a.role === "DF", role: "DF" },
      { pred: (a) => a.role === "MF", role: "MF" },
      { pred: (a) => a.role === "FW", role: "FW" }
    ],
    (actors, ctx) => [
      mkSpontaneousMsg(actors, 0, `Quando eu roubo com ${actors[0].dfMove}, olho para o meio e não tem ninguém para receber!`, "toxic"),
      mkSpontaneousMsg(actors, 1, `Porque o ataque deita lá na frente e eu fico sozinho contra três volantes de ${ctx.oppName}!`, "toxic"),
      mkSpontaneousMsg(actors, 2, `Se eu voltar toda hora para buscar no círculo central, quem fica lá na frente para assustar a zaga deles?!`, "toxic")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Montar triângulo curto: DF entrega no MF que gira de primeira para o FW",
        approachTag: "Estrutura 3 Setores",
        coachLine: `${actors[1].name} se aproxima como pivô de tabela, e ${actors[2].name} recua só 4 passos para puxar o zagueiro e abrir o espaço!`,
        reactions: [
          { idx: 1, text: `Genial! Recebo de costas já sabendo onde o ${actors[2].name} está livre!`, tone: "idea" },
          { idx: 0, text: `É isso aí! Saída limpa e sem desespero.`, tone: "calm" },
          { idx: 2, text: `E quando girar para frente, sobra espaço para a minha arrancada!`, tone: "hype" }
        ]
      },
      good: {
        label: "Subir os três juntos em bloco mais compacto",
        approachTag: "Compactação",
        coachLine: `Encurtem a distância entre zaga e ataque em 10 metros. Fica tudo mais próximo.`,
        reactions: [
          { idx: 1, text: `Faz sentido, reduz meu sufoco no meio.`, tone: "calm" },
          { idx: 2, text: `Posso testar me aproximar um pouco mais.`, tone: "normal" }
        ]
      },
      poor: {
        label: "Mandar o zagueiro só dar chutão para frente e ignorar o meio",
        approachTag: "Bola Longa Forçada",
        coachLine: `${actors[0].name}, esmaga a bola para o alto lá na frente e acabou a discussão!`,
        reactions: [
          { idx: 1, text: `E eu virei enfeite no meio-campo agora?!`, tone: "toxic" },
          { idx: 2, text: `Chutão cego contra três zagueiros não funciona, treinador!`, tone: "toxic" }
        ]
      }
    })
  ),

  makeChatTpl(
    "rage_fatigue_temp",
    "RAIVA",
    "Nervos à Flor da Pele",
    [
      { pred: (a) => a.isCaptain || a.role === "MF", role: "MF" },
      { pred: (a) => a.role === "FW", role: "FW" },
      { pred: (a) => a.role === "DF", role: "DF" }
    ],
    (actors, ctx) => [
      mkSpontaneousMsg(actors, 1, `Com a perna pesada desse jeito nos treinos, todo mundo está chegando atrasado nas divididas e se estranhando!`, "tense"),
      mkSpontaneousMsg(actors, 2, `Não aguenta a pressão vai descansar no banco! Aqui ninguém dá moleza para ${ctx.oppName}!`, "toxic"),
      mkSpontaneousMsg(actors, 0, `Chega de grosseria! Descontar o cansaço nos colegas não faz ninguém correr mais rápido!`, "tense")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Transformar a irritação em foco competitivo e economia inteligente de fôlego",
        approachTag: "Canalizar Raiva",
        coachLine: `Guardem essa raiva para os adversários! Dosando corridas inúteis e soltando a bola rápido, vocês transformam tensão em força pura nos duelos!`,
        reactions: [
          { idx: 2, text: `Tem razão... descontar em ${actors[1].name} não resolve. Quero é passar por cima dos rivais!`, tone: "hype" },
          { idx: 0, text: `Boa, treinador. Cabeça no lugar e sangue nos olhos no apito!`, tone: "calm" },
          { idx: 1, text: `Fechado! Toda essa adrenalina agora vai para o jogo.`, tone: "hype" }
        ]
      },
      good: {
        label: "Pedir para encerrarem o bate-boca e hidratarem juntos",
        approachTag: "Paz no Grupo",
        coachLine: `Pausa para a água agora. Esfriem a cabeça antes de entrar em campo.`,
        reactions: [
          { idx: 1, text: `Beleza... precisava mesmo respirar.`, tone: "calm" },
          { idx: 2, text: `Tudo certo então.`, tone: "normal" }
        ]
      },
      poor: {
        label: "Dobrar a intensidade do atrito colocando os dois para se marcar duro",
        approachTag: "Incendiar Clima",
        coachLine: `Vão para o 1x1 agora e mostrem quem tem mais pulmão aqui!`,
        reactions: [
          { idx: 1, text: `Nessa altura você quer estourar todo mundo antes da partida?!`, tone: "toxic" },
          { idx: 2, text: `Se a gente se lesionar aqui a culpa é sua!`, tone: "toxic" }
        ]
      }
    })
  ),

  makeChatTpl(
    "rage_element_clash",
    "RAIVA",
    "Choque de Elementos",
    [
      { pred: () => true, role: "FW" },
      { pred: (a, p) => OPPOSITE_ELEM_PAIRS.has(`${p[0]?.element}|${a.element}`), role: "MF" }
    ],
    (actors) => [
      mkSpontaneousMsg(actors, 0, `Minha afinidade de ${actors[0].element} pede explosão e corte seco, mas o seu ritmo de ${actors[1].element} quebra minha passada!`, "toxic"),
      mkSpontaneousMsg(actors, 1, `Engraçado! Para mim quem atropela tudo sem pensar é justamente o seu estilo de ${actors[0].element}!`, "toxic"),
      mkSpontaneousMsg(actors, 0, `Desse jeito nossas jogadas nunca vão somar força nenhuma!`, "tense")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Usar o contraste dos elementos para confundir a marcação em dois tempos",
        approachTag: "Contraste Elemental",
        coachLine: `Vocês não precisam ser iguais! Use ${actors[1].element} para atrair o marcador e solte para o corte de ${actors[0].element} pegar o rival no contrapé!`,
        reactions: [
          { idx: 1, text: `Peraí... contraste de ritmo quebra o zagueiro na hora! Boa leitura!`, tone: "idea" },
          { idx: 0, text: `Gostei disso! Fica até mais imprevisível para o goleiro deles!`, tone: "hype" }
        ]
      },
      good: {
        label: "Focar nos fundamentos neutros sem depender de sinergia elemental",
        approachTag: "Fundamento Básico",
        coachLine: `Esqueçam o estilo por um segundo, um passe simples no pé sempre funciona.`,
        reactions: [
          { idx: 0, text: `É, no simples não tem como errar tanto.`, tone: "calm" },
          { idx: 1, text: `Verdade, menos atrito assim.`, tone: "normal" }
        ]
      },
      poor: {
        label: "Mandar evitarem trocar passes entre si durante a partida",
        approachTag: "Isolar Setor",
        coachLine: `Se ${actors[0].element} e ${actors[1].element} não batem, joguem em lados opostos e nem passem um para o outro.`,
        reactions: [
          { idx: 0, text: `Isolar o próprio time? Isso só deixa a gente mais previsível!`, tone: "toxic" },
          { idx: 1, text: `Terrível decisão...`, tone: "toxic" }
        ]
      }
    })
  ),

  makeChatTpl(
    "rage_shot_greed",
    "RAIVA",
    "Quem Bate a Bola?",
    [
      { pred: (a) => a.role === "FW", role: "FW" },
      { pred: (a) => a.role === "FW" || a.archetype === "EGO_STRIKER", role: "MF" },
      { pred: (a) => a.role === "MF", role: "MF" }
    ],
    (actors, ctx) => [
      mkSpontaneousMsg(actors, 0, `Duas vezes na cara da área eu estava livre de frente e você preferiu forçar ${typeof moveWithArticle === "function" ? moveWithArticle(actors[1].shMove) : actors[1].shMove} na muralha deles!`, "toxic"),
      mkSpontaneousMsg(actors, 1, `Se eu chegar com espaço eu chuto mesmo! Eu não sou garçom de ninguém, ${actors[0].name}!`, "toxic"),
      mkSpontaneousMsg(actors, 2, `Enquanto os dois disputam quem aparece na foto do gol, ${ctx.oppName} agradece os chutes bloqueados...`, "tense")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Regra clara: quem estiver com ângulo limpo finaliza; marcado, rola para o lado!",
        approachTag: "Hierarquia de Área",
        coachLine: `Gosto da fome de gol dos dois! Mas quem estiver sem bloqueio direto finaliza; se tiver dois marcadores na frente, rola que o colega empurra!`,
        reactions: [
          { idx: 0, text: `Justo! Se ele tiver ângulo limpo eu até abro espaço puxando o zagueiro.`, tone: "calm" },
          { idx: 1, text: `Fechado! Mas quando eu tiver livre não reclama se eu soltar o pé!`, tone: "hype" },
          { idx: 2, text: `Finalmente bom senso dentro da grande área!`, tone: "calm" }
        ]
      },
      good: {
        label: "Alternar as jogadas principais pelos dois corredores",
        approachTag: "Dividir Bolas",
        coachLine: `Vamos alternar os ataques entre os dois lados para ambos terem chances reais.`,
        reactions: [
          { idx: 1, text: `Justo para todo mundo.`, tone: "normal" },
          { idx: 0, text: `Certo, contanto que a bola chegue.`, tone: "calm" }
        ]
      },
      poor: {
        label: "Dizer que o time inteiro deve jogar exclusivamente para um único atacante",
        approachTag: "Privilégio",
        coachLine: `A partir de hoje só ${actors[1].name} finaliza; o resto só toca para ele.`,
        reactions: [
          { idx: 0, text: `Está de brincadeira comigo?! E ${typeof moveWithArticle === "function" ? moveWithArticle(actors[0].shMove) : actors[0].shMove} serve para quê?!`, tone: "toxic" },
          { idx: 2, text: `A zaga rival vai dobrar a marcação nele em dois minutos...`, tone: "tense" }
        ]
      }
    })
  ),

  makeChatTpl(
    "rage_warrior_hard",
    "RAIVA",
    "Entrada Firme Demais",
    [
      { pred: (a) => a.archetype === "WARRIOR" || a.role === "DF", role: "DF" },
      { pred: (a) => a.archetype === "STRATEGIST" || a.archetype === "PACE_LEADER" || a.role === "FW", role: "MF" }
    ],
    (actors, ctx) => [
      mkSpontaneousMsg(actors, 1, `Pega leve no coletivo, ${actors[0].name}! Quase arrancou minha perna tentando testar ${actors[0].dfMove} em treino!`, "toxic"),
      mkSpontaneousMsg(actors, 0, `Se eu aliviar no treino, você vai voar no primeiro tranco de ${ctx.oppName}! Futebol não é dança de salão!`, "toxic"),
      mkSpontaneousMsg(actors, 1, `Uma coisa é intensidade, outra é quebrar o próprio camisa de criação antes do apito!`, "tense")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Elogiar a garra do zagueiro e canalizá-la para antecipar a bola antes do contato",
        approachTag: "Intensidade Limpa",
        coachLine: `Admiro essa entrega, ${actors[0].name}! Mas use essa explosão para cortar a linha de passe ANTES do choque, assim protege nosso time e apavora o rival!`,
        reactions: [
          { idx: 0, text: `Antecipar o corte sem dar mole... beleza! ${actors[1].name}, valeu por aguentar a pressão, vai nos deixar casca-grossa.`, tone: "calm" },
          { idx: 1, text: `É isso aí! Se antecipar desse jeito atrás, eu jogo muito mais solto na frente.`, tone: "hype" }
        ]
      },
      good: {
        label: "Separar os dois em times diferentes no rachão",
        approachTag: "Separar Lados",
        coachLine: `Vamos baixar o contato direto hoje e treinar posicionamento sem carrinho.`,
        reactions: [
          { idx: 0, text: `Certo, sem contato excessivo por hoje.`, tone: "normal" },
          { idx: 1, text: `Melhor para os tornozelos do elenco...`, tone: "calm" }
        ]
      },
      poor: {
        label: "Mandar o atacante endurecer e parar de reclamar do tranco",
        approachTag: "Ignorar Queixa",
        coachLine: `${actors[1].name}, para de chorar! Se não aguenta um toque no treino não entra no campeonato.`,
        reactions: [
          { idx: 1, text: `Beleza então... quando eu ficar travado no jogo não pergunte o motivo.`, tone: "toxic" },
          { idx: 0, text: `Hmph... até eu percebi que peguei pesado e você piorou tudo.`, tone: "tense" }
        ]
      }
    })
  ),

  // ===================== CRIAR TÉCNICA (8) =====================
  makeChatTpl(
    "tech_twin_strikers",
    "CRIAR_TECNICA",
    "Impacto em Dupla no Ataque",
    [
      { pred: (a) => a.role === "FW", role: "FW" },
      { pred: (a) => a.role === "FW" || a.role === "MF", role: "FW" }
    ],
    (actors, ctx) => [
      mkSpontaneousMsg(actors, 0, `Ei, ${actors[1].name}, estou pensando numa técnica nova absurda para quebrar o goleiro de ${ctx.oppName}!`, "idea"),
      mkSpontaneousMsg(actors, 1, `Manda! Se misturar a velocidade ${typeof moveWithArticle === "function" ? moveWithArticle(actors[1].shMove, "de") : `de ${actors[1].shMove}`} com a pressão ${typeof moveWithArticle === "function" ? moveWithArticle(actors[0].shMove, "de") : `de ${actors[0].shMove}`}...`, "idea"),
      mkSpontaneousMsg(actors, 0, `Exato! Eu ergo a bola girando e nós dois batemos juntos no exato segundo do impacto! Eles não têm chance contra nós!`, "hype")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Ajustar o ângulo dos pés para o impacto simultâneo sem perder força",
        approachTag: "Sincronia Técnica",
        coachLine: `Façam um passo curto sincronizado: o toque de ${actors[0].name} cria o spin e ${actors[1].name} fecha o ângulo no segundo toque!`,
        reactions: [
          { idx: 0, text: `BATEU PERFEITO!! Senti o ar rasgar quando nossos pés encostaram juntos!`, tone: "hype" },
          { idx: 1, text: `Isso ficou INSANO! O goleiro nem vai ver de onde veio a curva!`, tone: "hype" }
        ]
      },
      good: {
        label: "Treinar primeiro com chute alternado antes de baterem juntos",
        approachTag: "Passo a Passo",
        coachLine: `Comecem num passe-chute rápido para garantir a direção primeiro.`,
        reactions: [
          { idx: 0, text: `Boa ideia, está pegando forma aos poucos.`, tone: "idea" },
          { idx: 1, text: `Logo a gente encaixa o tempo completo!`, tone: "normal" }
        ]
      },
      poor: {
        label: "Mandar baterem com força máxima no susto sem alinhar o tempo",
        approachTag: "Força Bruta",
        coachLine: `Só corram e chutem o mais forte que puderem ao mesmo tempo, sem perder tempo ajustando passo!`,
        reactions: [
          { idx: 0, text: `A gente quase trombou no ar e gastou fôlego à toa!`, tone: "tense" },
          { idx: 1, text: `Minha perna está pesada e a bola saiu torta... precisa de mais treino antes.`, tone: "tense" }
        ]
      }
    })
  ),

  makeChatTpl(
    "tech_trio_triangle",
    "CRIAR_TECNICA",
    "Formação de Triângulo Mortal",
    [
      { pred: (a) => a.role === "MF", role: "MF" },
      { pred: (a) => a.role === "FW", role: "FW" },
      { pred: (a) => a.role === "FW" || a.role === "MF", role: "MF" }
    ],
    (actors, ctx) => [
      mkSpontaneousMsg(actors, 0, `Galera, tive uma visão para o jogo contra ${ctx.oppName}: se desenharmos um triângulo em alta velocidade...`, "idea"),
      mkSpontaneousMsg(actors, 1, `Tipo eu atraio o zagueiro, você limpa com ${actors[0].ofMove} e joga para o alto no terceiro vértice?`, "idea"),
      mkSpontaneousMsg(actors, 2, `Aí eu entro fechando com tudo! Uma técnica em Trio dessa varre a defesa inteira!`, "hype")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Calibrar o ritmo dos 3 toques de primeira em velocidade crescente",
        approachTag: "Ritmo em Trio",
        coachLine: `1-2-3 sem deixar a bola cair! Cada passe aumenta o giro da bola até explodir na conclusão!`,
        reactions: [
          { idx: 0, text: `Um... dois... AGORA!! Que sincronia absurda nós três pegamos!`, tone: "hype" },
          { idx: 1, text: `Parece até coreografia de seleção mundial!!`, tone: "hype" },
          { idx: 2, text: `Estou arrepiado! Essa técnica vai entrar para a história do time!`, tone: "hype" }
        ]
      },
      good: {
        label: "Focar primeiro na ligação entre os dois meias e o atacante finalizador",
        approachTag: "Base Segura",
        coachLine: `Vamos consolidar os dois primeiros passes para não perder a bola no meio.`,
        reactions: [
          { idx: 0, text: `Ficou bem sólido assim!`, tone: "calm" },
          { idx: 2, text: `Bom treino de triangulação.`, tone: "normal" }
        ]
      },
      poor: {
        label: "Trocar o triângulo por jogada parada só esperando rebote",
        approachTag: "Conservador Demais",
        coachLine: `Inventar jogada em trio cansa muito, fiquem cada um fixo na sua zona esperando a sobra.`,
        reactions: [
          { idx: 0, text: `Ué... matou nossa melhor ideia antes mesmo de testar.`, tone: "tense" },
          { idx: 1, text: `Sem movimento ninguém abre aquela defesa...`, tone: "tense" }
        ]
      }
    })
  ),

  makeChatTpl(
    "tech_wing_cross",
    "CRIAR_TECNICA",
    "Cruzamento com Efeito & Voleio",
    [
      { pred: (a) => a.archetype === "PACE_LEADER" || a.role === "MF", role: "MF" },
      { pred: (a) => a.role === "FW", role: "FW" }
    ],
    (actors, ctx) => [
      mkSpontaneousMsg(actors, 0, `${actors[1].name}, quando eu chego na linha de fundo em velocidade, prefere que eu levante alta ou mande fechada com curva?`, "idea"),
      mkSpontaneousMsg(actors, 1, `Se você mandar girando na altura do peito, eu entro de primeira emendando com ${actors[1].shMove}!`, "hype"),
      mkSpontaneousMsg(actors, 0, `Bora treinar esse efeito na bola agora mesmo! O zagueiro de ${ctx.oppName} não vai achar nada pelo alto!`, "idea")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Treinar ponto de queda no segundo pau com curva fechada no pé dominante",
        approachTag: "Mira Aérea",
        coachLine: `${actors[0].name}, coloque rotação externa na bola para ela descer já morrendo na entrada da pequena área para o ${actors[1].name} bater de primeira!`,
        reactions: [
          { idx: 0, text: `Olha essa curva desenhada no ar!! Caiu na medida exata!`, tone: "hype" },
          { idx: 1, text: `QUE VOLEIO!! Parecia um foguete guiado!`, tone: "hype" }
        ]
      },
      good: {
        label: "Treinar cruzamento rasteiro rápido para garantir o domínio antes do chute",
        approachTag: "Cruzamento Baixo",
        coachLine: `Bola rápida na meia altura também facilita muito o controle na área.`,
        reactions: [
          { idx: 0, text: `Boa, bem mais seguro contra marcação baixa.`, tone: "calm" },
          { idx: 1, text: `Consigo emendar fácil assim.`, tone: "normal" }
        ]
      },
      poor: {
        label: "Proibir cruzamentos aéreos e mandar voltar sempre a bola para o meio",
        approachTag: "Bloquear Ala",
        coachLine: `Cruzamento é loteria. Chegou na linha de fundo, breca e toca para trás.`,
        reactions: [
          { idx: 0, text: `Sério?! Todo meu trabalho de ultrapassagem pelas pontas para recuar...`, tone: "tense" },
          { idx: 1, text: `Desanimei legal agora.`, tone: "tense" }
        ]
      }
    })
  ),

  makeChatTpl(
    "tech_wall_defense",
    "CRIAR_TECNICA",
    "Barreira Dupla na Zaga",
    [
      { pred: (a) => a.role === "DF", role: "DF" },
      { pred: (a) => a.role === "DF" || a.role === "GK", role: "DF" }
    ],
    (actors, ctx) => [
      mkSpontaneousMsg(actors, 0, `${actors[1].name}, estive testando juntar ${actors[0].dfMove} com a sua cobertura quando o atacante vem embalado!`, "idea"),
      mkSpontaneousMsg(actors, 1, `Tipo você fecha a esquerda e eu entro travando a frente no mesmo tempo?!`, "idea"),
      mkSpontaneousMsg(actors, 0, `Sim! Uma técnica defensiva combinada dessas fecha qualquer atacante de ${ctx.oppName} na porta da área!`, "hype")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Sincronizar a dobra: primeiro tira o ângulo, segundo trava e sai jogando",
        approachTag: "Engenharia Defensiva",
        coachLine: `${actors[0].name} induz para o corredor e ${actors[1].name} fecha o cadeado no timing certo, e já sai com posse limpa!`,
        reactions: [
          { idx: 0, text: `Ninguém passa por essa muralha! Ficou sólido demais!`, tone: "hype" },
          { idx: 1, text: `E a bola ainda sobra limpa no nosso pé para ligar o contra-ataque!`, tone: "hype" }
        ]
      },
      good: {
        label: "Treinar só a posição de bloqueio de chute sem avançar muito",
        approachTag: "Bloco Baixo",
        coachLine: `Mantenham o passo firme perto da meia-lua para bloquear chutes diretos.`,
        reactions: [
          { idx: 0, text: `Está bem firme assim atrás.`, tone: "calm" },
          { idx: 1, text: `Dá bastante segurança para o gol.`, tone: "calm" }
        ]
      },
      poor: {
        label: "Mandar os dois darem o bote ao mesmo tempo no mesmo jogador",
        approachTag: "Bote Duplo Cego",
        coachLine: `Cheguem os dois juntos no portador com tudo ao mesmo tempo!`,
        reactions: [
          { idx: 0, text: `Se ele der um toque para o lado a gente bate cabeça e deixa o gol vazio!`, tone: "tense" },
          { idx: 1, text: `Bote duplo aberto assim é pedir para tomar tabela...`, tone: "tense" }
        ]
      }
    })
  ),

  makeChatTpl(
    "tech_trio_counter",
    "CRIAR_TECNICA",
    "Contra-Ataque em 3 Segundos",
    [
      { pred: (a) => a.role === "DF", role: "DF" },
      { pred: (a) => a.role === "MF", role: "MF" },
      { pred: (a) => a.role === "FW", role: "FW" }
    ],
    (actors, ctx) => [
      mkSpontaneousMsg(actors, 0, `Toda vez que eu paro o ataque com ${actors[0].dfMove}, olho para frente já querendo ligar vocês dois em 2 toques!`, "idea"),
      mkSpontaneousMsg(actors, 1, `Se eu nem dominar, já devolver de primeira por cima para o ${actors[2].name} correr no espaço...`, "idea"),
      mkSpontaneousMsg(actors, 2, `Em 3 segundos a gente sai da nossa área e já está chutando contra ${ctx.oppName}! Vamos criar essa sequência!`, "hype")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Ensaiar passe de primeira do zagueiro e giro cego do meia para o atacante disparar",
        approachTag: "Transição Relâmpago",
        coachLine: `Recuperou atrás, olho no ${actors[1].name} antes mesmo da bola chegar, toque único de primeira rasgando o campo para o ${actors[2].name}!`,
        reactions: [
          { idx: 0, text: `Bola na saída perfeita!`, tone: "hype" },
          { idx: 1, text: `De primeira no ponto futuro, sem dar chance de voltarem!`, tone: "hype" },
          { idx: 2, text: `Gol em quatro segundos no treino!! ${actors[0].name}, que ligação absurda!`, tone: "hype" }
        ]
      },
      good: {
        label: "Treinar apenas a saída segura com 2 toques antes de acelerar",
        approachTag: "Transição Segura",
        coachLine: `Garantam o primeiro domínio firme antes de esticar a bola.`,
        reactions: [
          { idx: 0, text: `Menos chance de errar o passe atrás.`, tone: "calm" },
          { idx: 1, text: `Fica bem consistente assim.`, tone: "normal" }
        ]
      },
      poor: {
        label: "Pedir para o zagueiro segurar a bola por 5 segundos esperando todo mundo subir andando",
        approachTag: "Esfriar Ritmo",
        coachLine: `Freiem tudo quando roubar a bola. Não acelerem nada.`,
        reactions: [
          { idx: 2, text: `Aí dá tempo dos onze adversários fecharem a área inteira...`, tone: "tense" },
          { idx: 1, text: `Perdeu totalmente a surpresa da nossa corrida.`, tone: "tense" }
        ]
      }
    })
  ),

  makeChatTpl(
    "tech_midfield_orchestra",
    "CRIAR_TECNICA",
    "Finta & Tabela no Meio",
    [
      { pred: (a) => a.role === "MF", role: "MF" },
      { pred: (a) => a.role === "MF" || a.archetype === "STRATEGIST", role: "FW" }
    ],
    (actors) => [
      mkSpontaneousMsg(actors, 0, `${actors[1].name}, quando eles fecham o meio com dois volantes, e se a gente cruzar as linhas usando ${actors[0].ofMove} e ${actors[1].ofMove} em sequência?`, "idea"),
      mkSpontaneousMsg(actors, 1, `Um drible duplo em espelho?! O marcador não vai saber quem está com a bola nem para que lado girar!`, "hype")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Sincronizar troca de posição em X com passe curto escondido na passada",
        approachTag: "Orquestra no Meio",
        coachLine: `Cruzem as trajetórias em X bem na frente do marcador: quem vem de trás leva a bola limpa embalado!`,
        reactions: [
          { idx: 0, text: `PERFEITO!! O cone de marcação ficou girando sozinho no meio!`, tone: "hype" },
          { idx: 1, text: `Nunca mais ficamos presos contra linha de cinco volantes!`, tone: "hype" }
        ]
      },
      good: {
        label: "Treinar tabela simples de devolução rápida",
        approachTag: "Tabela Clássica",
        coachLine: `Toca e passa sem complicar muito o movimento.`,
        reactions: [
          { idx: 0, text: `Funciona bem demais.`, tone: "calm" },
          { idx: 1, text: `Clássico que nunca falha.`, tone: "calm" }
        ]
      },
      poor: {
        label: "Mandar driblar tudo sozinho antes de pensar em tocar",
        approachTag: "Individualismo",
        coachLine: `Não precisam cruzar juntos, quem pegar primeiro dribla todo mundo sozinho.`,
        reactions: [
          { idx: 0, text: `Mas a graça justamente era quebrar dois de uma vez em dupla...`, tone: "tense" },
          { idx: 1, text: `Vai cansar à toa no meio-campo.`, tone: "tense" }
        ]
      }
    })
  ),

  makeChatTpl(
    "tech_element_fusion",
    "CRIAR_TECNICA",
    "Ressonância Elemental",
    [
      { pred: () => true, role: "FW" },
      { pred: (a, p) => p[0] && a.element === p[0].element, role: "MF" }
    ],
    (actors, ctx) => [
      mkSpontaneousMsg(actors, 0, `Já reparou que nós dois carregamos a força de ${actors[0].element}? Quando treinamos perto, até a bola responde diferente!`, "idea"),
      mkSpontaneousMsg(actors, 1, `Com certeza! Se fundirmos ${actors[0].sigMove} com ${typeof moveWithArticle === "function" ? moveWithArticle(actors[1].sigMove) : actors[1].sigMove}, vai dar um salto absurdo de poder contra ${ctx.oppName}!`, "hype")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Alinhar o ritmo respiratório para dispararem a energia elemental juntos",
        approachTag: "Fusão Elemental",
        coachLine: `Deixem a mesma energia elemental correr no passe antes do golpe final, a bola vai ganhar rotação dupla!`,
        reactions: [
          { idx: 0, text: `A aura de ${actors[0].element} duplicou de brilho na hora!!`, tone: "hype" },
          { idx: 1, text: `Nossa conexão está num nível surreal agora!`, tone: "hype" }
        ]
      },
      good: {
        label: "Usar o elemento só nos duelos individuais perto um do outro",
        approachTag: "Cobertura Próxima",
        coachLine: `Joguem próximos no campo para multiplicar a vantagem do elemento.`,
        reactions: [
          { idx: 0, text: `Boa, já fortalece bastante nosso setor.`, tone: "calm" },
          { idx: 1, text: `Fechado!`, tone: "normal" }
        ]
      },
      poor: {
        label: "Ignorar a vantagem elemental e focar só em passe lateral lento",
        approachTag: "Desperdiçar Potencial",
        coachLine: `Não forcem aura nenhuma, joguem morno e sem arriscar técnica.`,
        reactions: [
          { idx: 0, text: `Que desperdício de sintonia natural...`, tone: "tense" },
          { idx: 1, text: `Logo hoje que a gente estava voando juntos!`, tone: "tense" }
        ]
      }
    })
  ),

  makeChatTpl(
    "tech_keshin_resonance",
    "CRIAR_TECNICA",
    "Isca de Incorporação",
    [
      { pred: (a) => Boolean(a.keshinName) || a.isAce, role: "FW" },
      { pred: (a) => a.role === "MF" || a.role === "FW", role: "MF" },
      { pred: (a) => a.role === "DF" || a.role === "MF", role: "DF" }
    ],
    (actors, ctx) => {
      const auraRef = actors[0].keshinName ? `minha Incorporação 【${actors[0].keshinName}】` : (typeof moveWithArticle === "function" ? moveWithArticle(actors[0].shMove) : actors[0].shMove);
      return [
        mkSpontaneousMsg(actors, 0, `Quando eu chamo atenção puxando ${auraRef}, ${ctx.oppName} manda dois marcadores em cima de mim na hora!`, "idea"),
        mkSpontaneousMsg(actors, 1, `E é justamente nessa hora que eu entro nas costas! Enquanto eles travam em você, a bola sobra limpa para a nossa jogada combinada!`, "hype"),
        mkSpontaneousMsg(actors, 2, `Se a gente ensaiar esse movimento como uma técnica combinada, não sobra defensor em pé!`, "idea")
      ];
    },
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Desenhar a finta: astro atrai a dobra e solta para o ataque conjunto no ponto cego",
        approachTag: "Isca & Golpe Final",
        coachLine: `${actors[0].name} puxa os holofotes e segura meio segundo, na hora da dobra, aciona ${actors[1].name} e ${actors[2].name} para o ataque combinado!`,
        reactions: [
          { idx: 0, text: `Eles vão cair na armadilha toda santa vez!!`, tone: "hype" },
          { idx: 1, text: `Técnica de seleção campeã isso aqui!!`, tone: "hype" },
          { idx: 2, text: `Pronto para explodir na hora do passe!`, tone: "hype" }
        ]
      },
      good: {
        label: "Focar em apoiar o craque caso ele fique cercado",
        approachTag: "Apoio Seguro",
        coachLine: `Fiquem sempre perto para dar opção de passe de saída caso dobrem a marcação.`,
        reactions: [
          { idx: 0, text: `Ter apoio perto tira muito peso das minhas costas.`, tone: "calm" },
          { idx: 1, text: `Estaremos sempre na linha de passe!`, tone: "calm" }
        ]
      },
      poor: {
        label: "Deixar o astro preso no meio dos marcadores sem aproximação de ninguém",
        approachTag: "Sobrecarregar Craque",
        coachLine: `${actors[0].name} que se vire com os dois marcadores sozinho, os outros ficam parados olhando.`,
        reactions: [
          { idx: 0, text: `Vou acabar tomando falta e perdendo todo o fôlego assim...`, tone: "tense" },
          { idx: 1, text: `Não faz sentido ter um time unido para jogar isolado.`, tone: "tense" }
        ]
      }
    })
  ),

  // ===================== ELOGIO / UNIÃO (7) =====================
  makeChatTpl(
    "praise_gk_wall",
    "ELOGIO",
    "Muralha Impassável",
    [
      { pred: (a) => a.role === "DF", role: "DF" },
      { pred: (a) => a.role === "GK", role: "GK" },
      { pred: (a) => a.role === "FW" || a.role === "DF", role: "FW" }
    ],
    (actors, ctx) => [
      mkSpontaneousMsg(actors, 0, `Cara, precisa falar: jogar atrás sabendo que ${actors[1].name} garante tudo com ${actors[1].gkMove} muda completamente nossa confiança!`, "praise"),
      mkSpontaneousMsg(actors, 2, `Até nos treinos de finalização é um sufoco passar por você, ${actors[1].name}!`, "praise"),
      mkSpontaneousMsg(actors, 1, `Vocês que tornam meu trabalho possível! Quando vocês fecham o ângulo na frente, fica muito mais tranquilo ler o chute de ${ctx.oppName}!`, "praise")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Celebrar a confiança mútua e estender essa garra para o vestiário inteiro",
        approachTag: "Inspirar Elenco",
        coachLine: `Essa confiança entre linha de frente, zaga e gol é o que constrói campeões. Levem essa leveza e fome de vitória para todo o time!`,
        reactions: [
          { idx: 1, text: `Podem ir para o ataque sem medo, o gol está trancado hoje!!`, tone: "hype" },
          { idx: 0, text: `O astral do grupo subiu nas alturas agora!`, tone: "hype" },
          { idx: 2, text: `Estou até sentindo as pernas mais leves para voar em campo!`, tone: "hype" }
        ]
      },
      good: {
        label: "Reforçar o elogio com foco na concentração defensiva",
        approachTag: "Reconhecimento",
        coachLine: `Parabéns pela dedicação atrás. Mantenham o mesmo nível de foco na partida.`,
        reactions: [
          { idx: 1, text: `Valeu, professor! Vamos continuar firme.`, tone: "calm" },
          { idx: 0, text: `Estamos fechados!`, tone: "normal" }
        ]
      },
      poor: {
        label: "Cortar o elogio dizendo que defender é apenas obrigação básica",
        approachTag: "Frieza",
        coachLine: `Goleiro está lá para defender mesmo, não tem nada demais para comemorar.`,
        reactions: [
          { idx: 0, text: `Nossa... custava reconhecer o esforço do cara?!`, tone: "tense" },
          { idx: 1, text: `Tudo bem, então... vamos voltar para o treino.`, tone: "tense" }
        ]
      }
    })
  ),

  makeChatTpl(
    "praise_captain_lead",
    "ELOGIO",
    "Espírito de Liderança",
    [
      { pred: (a) => a.isCaptain, role: "MF" },
      { pred: (a) => a.role === "FW", role: "FW" },
      { pred: (a) => a.role === "DF", role: "DF" }
    ],
    (actors, ctx) => [
      mkSpontaneousMsg(actors, 1, `${actors[0].name}, desde que você assumiu a faixa, até nos momentos apertados ninguém abaixa a cabeça!`, "praise"),
      mkSpontaneousMsg(actors, 2, `Verdade! Quando você puxa o ritmo, o time inteiro cresce em campo contra qualquer adversário!`, "praise"),
      mkSpontaneousMsg(actors, 0, `A força vem de vocês confiarem no meu comando. Contra ${ctx.oppName}, vamos jogar juntos até o último apito!`, "hype")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Dar voz ao Capitão para fechar o discurso motivacional para o time",
        approachTag: "Moral Máxima",
        coachLine: `Você representa a nossa identidade dentro das quatro linhas, ${actors[0].name}. Guiem o elenco com essa energia hoje!`,
        reactions: [
          { idx: 0, text: `TIME! Ninguém larga a mão de ninguém hoje, eles não têm chance contra nós!!`, tone: "hype" },
          { idx: 1, text: `BORA!! Estou pilhado para deixar tudo no gramado!`, tone: "hype" },
          { idx: 2, text: `Esse vestiário está imparável!!`, tone: "hype" }
        ]
      },
      good: {
        label: "Agradecer ao grupo e pedir serenidade tática durante os 90 minutos",
        approachTag: "Equilíbrio",
        coachLine: `Excelente postura de grupo. Mantenham a calma quando a bola rolar.`,
        reactions: [
          { idx: 0, text: `Com certeza, professor.`, tone: "calm" },
          { idx: 1, text: `Foco total!`, tone: "calm" }
        ]
      },
      poor: {
        label: "Desvalorizar a liderança falando que só importa quem faz o gol",
        approachTag: "Desprezo",
        coachLine: `Discurso não ganha jogo, só importa quem empurra a bola para a rede.`,
        reactions: [
          { idx: 0, text: `Caramba... espírito de equipe também ganha jogo, treinador.`, tone: "tense" },
          { idx: 2, text: `Que balde de água fria no vestiário...`, tone: "tense" }
        ]
      }
    })
  ),

  makeChatTpl(
    "praise_ace_clutch",
    "ELOGIO",
    "Frieza de Decisão",
    [
      { pred: (a) => a.role === "MF", role: "MF" },
      { pred: (a) => a.isAce || a.role === "FW", role: "FW" }
    ],
    (actors, ctx) => [
      mkSpontaneousMsg(actors, 0, `${actors[1].name}, é impressionante como no aperto você puxa ${actors[1].shMove} sem tremer um milímetro!`, "praise"),
      mkSpontaneousMsg(actors, 1, `Se eu consigo bater limpo desse jeito é porque seus passes com ${actors[0].ofMove} chegam sempre no tempo perfeito, ${actors[0].name}! Contra ${ctx.oppName} vai sair mais gol!`, "hype")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Valorizar a dupla criador-finalizador e inflamar a confiança para a vitória",
        approachTag: "Conexão Decisiva",
        coachLine: `Vocês dois juntos decidem qualquer torneio: passe genial com frieza mortal na conclusão!`,
        reactions: [
          { idx: 0, text: `Pode deixar que a bola vai chegar redonda de novo hoje!`, tone: "hype" },
          { idx: 1, text: `E eu garanto que vai morrer no fundo da rede!`, tone: "hype" }
        ]
      },
      good: {
        label: "Elogiar e lembrar de observar outros colegas livres na área",
        approachTag: "Visão Ampla",
        coachLine: `Ótima conexão! Só não esqueçam dos outros companheiros se fecharem vocês.`,
        reactions: [
          { idx: 1, text: `Pode deixar, olho sempre aberto.`, tone: "calm" },
          { idx: 0, text: `Combinado!`, tone: "calm" }
        ]
      },
      poor: {
        label: "Dizer que só tiveram sorte nas últimas finalizações",
        approachTag: "Minimizar Mérito",
        coachLine: `Não se empolguem demais, várias bolas entraram por sorte ou desvio.`,
        reactions: [
          { idx: 1, text: `Treinei horas todo dia para ouvir que foi sorte?!`, tone: "tense" },
          { idx: 0, text: `Poxa, treinador... reconhecimento zero hoje.`, tone: "tense" }
        ]
      }
    })
  ),

  makeChatTpl(
    "praise_df_sacrifice",
    "ELOGIO",
    "Guerreiro Silencioso",
    [
      { pred: (a) => a.role === "FW" || a.role === "MF", role: "FW" },
      { pred: (a) => a.role === "DF", role: "DF" }
    ],
    (actors) => [
      mkSpontaneousMsg(actors, 0, `A gente lá na frente leva os aplausos pelos gols, mas quem carrega o plano pesado é você travando tudo com ${actors[1].dfMove}, ${actors[1].name}!`, "praise"),
      mkSpontaneousMsg(actors, 1, `Valeu demais ouvir isso, ${actors[0].name}! Quando vejo você correndo para pressionar também, dá gosto de dar a vida lá atrás!`, "praise")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Destacar para o time inteiro que ataque e defesa vencem juntos",
        approachTag: "Espírito de Sacrifício",
        coachLine: `Reconhecimento gera entrega em dobro! Com essa humildade entre frente e zaga, o time recupera energia e força moral juntos!`,
        reactions: [
          { idx: 1, text: `Energia renovada 100%! Hoje ninguém passa por mim!`, tone: "hype" },
          { idx: 0, text: `E eu vou ajudar a abafar lá na frente para aliviar você!`, tone: "hype" }
        ]
      },
      good: {
        label: "Parabenizar os dois pelo respeito mútuo no elenco",
        approachTag: "Apoio",
        coachLine: `Muito bom ver o ataque valorizando o sistema defensivo.`,
        reactions: [
          { idx: 1, text: `Valeu, professor!`, tone: "calm" },
          { idx: 0, text: `Merecido demais!`, tone: "normal" }
        ]
      },
      poor: {
        label: "Concordar que defesa nunca aparece mesmo e focar só no ataque",
        approachTag: "Ignorar Defesa",
        coachLine: `Normal, futebol lembra dos artilheiros mesmo. Zagueiro só precisa não atrapalhar.`,
        reactions: [
          { idx: 1, text: `Tranquilo... bom saber o peso que você dá ao nosso esforço.`, tone: "toxic" },
          { idx: 0, text: `Que comentário infeliz, professor...`, tone: "tense" }
        ]
      }
    })
  ),

  makeChatTpl(
    "praise_mid_vision",
    "ELOGIO",
    "Passes Milimétricos",
    [
      { pred: (a) => a.role === "FW", role: "FW" },
      { pred: (a) => a.archetype === "STRATEGIST" || a.role === "MF", role: "MF" }
    ],
    (actors, ctx) => [
      mkSpontaneousMsg(actors, 0, `${actors[1].name}, jogar na frente contigo é fácil demais, seus passes com ${actors[1].ofMove} já chegam dizendo "só chuta"!`, "praise"),
      mkSpontaneousMsg(actors, 1, `Só funciona porque sua leitura de espaço é afiada! Contra ${ctx.oppName} vou te achar de novo nas costas da linha!`, "hype")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Incentivar essa sintonia refinada para acelerar a conexão nos jogos grandes",
        approachTag: "Refinar Conexão",
        coachLine: `Mantenham esse olhar conectado desde o aquecimento, a confiança entre vocês eleva o nível técnico de todo ataque!`,
        reactions: [
          { idx: 1, text: `Meu campo de visão até parece maior jogando com ele!`, tone: "hype" },
          { idx: 0, text: `Hoje sai gol de placa, pode anotar!`, tone: "hype" }
        ]
      },
      good: {
        label: "Elogiar e pedir atenção com a marcação alta do adversário",
        approachTag: "Cautela",
        coachLine: `Ótima leitura, só não prendam a bola demais sob pressão.`,
        reactions: [
          { idx: 1, text: `Toque rápido garantido.`, tone: "calm" },
          { idx: 0, text: `Certo!`, tone: "normal" }
        ]
      },
      poor: {
        label: "Exigir que mudem a forma de jogar porque ficou muito previsível",
        approachTag: "Quebrar Ritmo",
        coachLine: `Parem de procurar sempre um ao outro, estão previsíveis demais.`,
        reactions: [
          { idx: 0, text: `Mas é nossa melhor arma funcionando...`, tone: "tense" },
          { idx: 1, text: `Ok, vou segurar mais então.`, tone: "normal" }
        ]
      }
    })
  ),

  makeChatTpl(
    "praise_bench_rise",
    "ELOGIO",
    "Evolução do Elenco",
    [
      { pred: (a) => a.role === "DF", role: "DF" },
      { pred: (a) => a.role === "MF", role: "MF" },
      { pred: (a) => a.role === "FW", role: "FW" }
    ],
    (actors, ctx) => [
      mkSpontaneousMsg(actors, 1, `Olhando para trás desde o começo do torneio... cada um aqui evoluiu demais! Até os treinos pesados estão fluindo melhor.`, "praise"),
      mkSpontaneousMsg(actors, 0, `Verdade! Nossa defesa está mais firme e a bola sai mais limpa para o ataque.`, "praise"),
      mkSpontaneousMsg(actors, 2, `Com essa união, ${ctx.oppName} vai enfrentar a melhor versão do ${typeof getActiveTeamName === "function" ? getActiveTeamName() : "Dream Team"}!`, "hype")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Celebrar o crescimento coletivo e renovar o ânimo do grupo inteiro",
        approachTag: "União Total",
        coachLine: `Vocês construíram esse entrosamento na base do suor e respeito. Entrem em campo orgulhosos e com fome de jogo!`,
        reactions: [
          { idx: 2, text: `Ninguém para um elenco unido desse jeito!!`, tone: "hype" },
          { idx: 1, text: `Fôlego lá em cima e cabeça fria! Vamos para cima!`, tone: "hype" },
          { idx: 0, text: `Fechados até o fim!`, tone: "hype" }
        ]
      },
      good: {
        label: "Concordar e lembrar de manter os pés no chão",
        approachTag: "Humildade",
        coachLine: `Sim, evoluíram muito, mas o torneio ainda exige foco máximo.`,
        reactions: [
          { idx: 1, text: `Com certeza, passo de cada vez.`, tone: "calm" },
          { idx: 0, text: `Pé no chão e trabalho!`, tone: "calm" }
        ]
      },
      poor: {
        label: "Dizer que ainda falta muito para serem um time bom de verdade",
        approachTag: "Pessimismo",
        coachLine: `Não vejo motivo para comemorar, comparando com os favoritos ainda estamos bem atrás.`,
        reactions: [
          { idx: 2, text: `Nossa... a gente tentando levantar a moral e você derruba assim.`, tone: "tense" },
          { idx: 1, text: `Difícil manter a confiança desse jeito.`, tone: "tense" }
        ]
      }
    })
  ),

  makeChatTpl(
    "praise_same_elem",
    "ELOGIO",
    "Sintonia Elemental Pura",
    [
      { pred: () => true, role: "MF" },
      { pred: (a, p) => p[0] && a.element === p[0].element, role: "FW" }
    ],
    (actors) => [
      mkSpontaneousMsg(actors, 0, `${actors[1].name}, incrível como nos entendemos só no olhar, o ritmo de ${actors[0].element} conecta nossos passos automático!`, "praise"),
      mkSpontaneousMsg(actors, 1, `Total! Jogando lado a lado parece que cada dividida fica mais leve!`, "praise")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Potencializar essa confiança positiva para animar o vestiário inteiro",
        approachTag: "Aura Positiva",
        coachLine: `Essa sintonia natural de vocês contagia os onze titulares. Aproveitem esse embalo em campo!`,
        reactions: [
          { idx: 0, text: `Bateria carregada 100%!`, tone: "hype" },
          { idx: 1, text: `Eles que tentem parar nossa ligação hoje!`, tone: "hype" }
        ]
      },
      good: {
        label: "Apoiar e reforçar atenção na troca de passes",
        approachTag: "Sintonia",
        coachLine: `Sigam jogando próximos sempre que possível.`,
        reactions: [
          { idx: 0, text: `Pode deixar!`, tone: "calm" },
          { idx: 1, text: `Com certeza!`, tone: "calm" }
        ]
      },
      poor: {
        label: "Dizer que elemento não serve para nada em partida disputada",
        approachTag: "Desinteresse",
        coachLine: `Bobagem ficar reparando nisso. Corram e acabou.`,
        reactions: [
          { idx: 0, text: `Ok então...`, tone: "normal" },
          { idx: 1, text: `Clima deu uma esfriada.`, tone: "tense" }
        ]
      }
    })
  ),

  // ===================== ESTUDO DO RIVAL / TÁTICA (6) =====================
  makeChatTpl(
    "tac_break_defense",
    "TATICA_RIVAL",
    "Mapa da Zaga Adversária",
    [
      { pred: (a) => a.archetype === "STRATEGIST" || a.role === "MF", role: "MF" },
      { pred: (a) => a.role === "FW", role: "FW" },
      { pred: (a) => a.role === "MF" || a.role === "FW", role: "MF" }
    ],
    (actors, ctx) => [
      mkSpontaneousMsg(actors, 0, `Estive analisando os últimos lances de ${ctx.oppName}: os zagueiros deles perseguem muito o portador e deixam buraco atrás!`, "idea"),
      mkSpontaneousMsg(actors, 1, `Se eu puxar o beque para o lado fingindo receber curto, abre uma avenida no centro!`, "idea"),
      mkSpontaneousMsg(actors, 2, `Aí quem vem de trás usando ${actors[2].ofMove} invade livre para bater para o gol!`, "hype")
    ],
    (actors, ctx) => buildShuffledChatChoices(actors, {
      great: {
        label: "Confirmar a isca: atrair o zagueiro e explorar as costas com passe cirúrgico",
        approachTag: "Leitura Tática",
        coachLine: `Leitura brilhante de ${ctx.oppName}! Atraiam o primeiro marcador e rasguem a linha nas costas sem hesitar!`,
        reactions: [
          { idx: 0, text: `Já mapeamos o ponto fraco inteiro deles! Vai entrar passe limpo toda hora!`, tone: "hype" },
          { idx: 1, text: `Estou pronto para arrastar a zaga deles para o espaço errado!`, tone: "idea" },
          { idx: 2, text: `Com essa leitura, interceptar nossos passes vai ficar quase impossível!`, tone: "hype" }
        ]
      },
      good: {
        label: "Pedir cautela nos passes verticais para não perder posse cedo",
        approachTag: "Controle",
        coachLine: `Usem essa movimentação, mas só soltem a bola se tiverem certeza do espaço.`,
        reactions: [
          { idx: 0, text: `Faz sentido, segurança primeiro.`, tone: "calm" },
          { idx: 1, text: `Vou medir bem o risco.`, tone: "calm" }
        ]
      },
      poor: {
        label: "Ignorar a análise e pedir para o time chutar de qualquer distância desde o meio",
        approachTag: "Forçar Chutes",
        coachLine: `Não precisa ler defesa nenhuma, recebeu no meio, manda chutar direto de longe!`,
        reactions: [
          { idx: 0, text: `Chutar cego no bloco fechado só entrega a bola para ${ctx.oppName}...`, tone: "tense" },
          { idx: 2, text: `Desperdiçamos o estudo inteiro do rival.`, tone: "tense" }
        ]
      }
    })
  ),

  makeChatTpl(
    "tac_stop_ace",
    "TATICA_RIVAL",
    "Plano Anti-Artilheiro",
    [
      { pred: (a) => a.role === "GK", role: "GK" },
      { pred: (a) => a.role === "DF", role: "DF" },
      { pred: (a) => a.role === "DF" || a.role === "MF", role: "DF" }
    ],
    (actors, ctx) => [
      mkSpontaneousMsg(actors, 1, `O ataque de ${ctx.oppName} joga quase todas as bolas para o camisa principal deles armar técnica!`, "normal"),
      mkSpontaneousMsg(actors, 0, `Se deixarem ele girar de frente na entrada da área, até com ${actors[0].gkMove} vai ser duelo duro!`, "tense"),
      mkSpontaneousMsg(actors, 2, `A gente precisa cercar a linha do passe ANTES da bola chegar nele!`, "idea")
    ],
    (actors, ctx) => buildShuffledChatChoices(actors, {
      great: {
        label: "Antecipar o passe no craque rival e forçá-lo a tocar para trás",
        approachTag: "Fechar Linha",
        coachLine: `Isso! Cortem o oxigênio do passe antes que chegue no artilheiro de ${ctx.oppName} e não deem espaço para giro!`,
        reactions: [
          { idx: 2, text: `Vou colar na linha de passe desde o meio-campo!`, tone: "hype" },
          { idx: 1, text: `E se sobrar aqui atrás, trava na hora com ${actors[1].dfMove}!`, tone: "hype" },
          { idx: 0, text: `Assim jogo tranquilo no gol!`, tone: "calm" }
        ]
      },
      good: {
        label: "Manter marcação em zona tradicional perto da grande área",
        approachTag: "Zona Padrão",
        coachLine: `Fiquem bem posicionados em linha na frente da área para bloquear finalizações.`,
        reactions: [
          { idx: 1, text: `Certo, defesa fechada.`, tone: "calm" },
          { idx: 0, text: `Fica sólido assim.`, tone: "normal" }
        ]
      },
      poor: {
        label: "Mandar todo o setor defensivo avançar para o ataque sem preocupação",
        approachTag: "Expor Defesa",
        coachLine: `Esqueçam o ataque de ${ctx.oppName}, avancem todos para o meio e deixem o gol por conta do goleiro.`,
        reactions: [
          { idx: 0, text: `Vão me deixar no 3 contra 1 o jogo inteiro?!`, tone: "toxic" },
          { idx: 1, text: `Loucura tática...`, tone: "tense" }
        ]
      }
    })
  ),

  makeChatTpl(
    "tac_aerial_balls",
    "TATICA_RIVAL",
    "Por Cima ou Pelo Chão?",
    [
      { pred: (a) => a.role === "MF", role: "MF" },
      { pred: (a) => a.role === "FW", role: "FW" }
    ],
    (actors, ctx) => [
      mkSpontaneousMsg(actors, 0, `${actors[1].name}, a zaga de ${ctx.oppName} intercepta muito passe curto no chão quando aperta o meio.`, "normal"),
      mkSpontaneousMsg(actors, 1, `Então varia! Se fecharem o corredor rasteiro, manda cavadinha ou virada alta para o meu domínio, eu mato no peito e acelero!`, "idea")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Liberar cavadinhas e lançamentos altos sempre que houver bloqueio no corredor",
        approachTag: "Variação Aérea",
        coachLine: `Quando o zagueiro fechar sua linha de passe rasteira, erga a bola por cima para o ${actors[1].name} matar na corrida, leitura pura!`,
        reactions: [
          { idx: 0, text: `Perfeito! Com passe rasteiro e cavadinha alternados eles não leem nada!`, tone: "hype" },
          { idx: 1, text: `Adoro matar lançamento longo na passada!`, tone: "hype" }
        ]
      },
      good: {
        label: "Priorizar toque curto pelas pontas para contornar o meio congestionado",
        approachTag: "Pelas Alas",
        coachLine: `Abram o jogo pelos flancos com toques simples antes de entrar.`,
        reactions: [
          { idx: 0, text: `Bem seguro pelos lados.`, tone: "calm" },
          { idx: 1, text: `Também funciona bem.`, tone: "normal" }
        ]
      },
      poor: {
        label: "Proibir passes elevados mesmo quando houver dois zagueiros na linha",
        approachTag: "Rigidez",
        coachLine: `Só quero passe rasteiro no pé, mesmo se tiver um muro na frente.`,
        reactions: [
          { idx: 0, text: `Aí a chance de interceptação vai lá em cima...`, tone: "tense" },
          { idx: 1, text: `Fica bem mais difícil receber limpo assim.`, tone: "tense" }
        ]
      }
    })
  ),

  makeChatTpl(
    "tac_counter_press",
    "TATICA_RIVAL",
    "Pressão Pós-Perda",
    [
      { pred: (a) => a.archetype === "WARRIOR" || a.role === "DF", role: "DF" },
      { pred: (a) => a.archetype === "PACE_LEADER" || a.role === "FW", role: "FW" }
    ],
    (actors, ctx) => [
      mkSpontaneousMsg(actors, 1, `Se eu perder uma dividida na frente contra ${ctx.oppName}, consigo abafar o zagueiro deles nos primeiros 3 segundos!`, "idea"),
      mkSpontaneousMsg(actors, 0, `Boa! Se você fechar a saída para o meio, eu já avanço para roubar o passe forçado para o lado!`, "hype")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Alinhar o gatilho: atacante fecha passe central, defensor rouba o lateral!",
        approachTag: "Armadilha de Pressão",
        coachLine: `Pressão coordenada em dois tempos! Cercam o passe de saída que nós mesmos vamos interceptar já na intermediária!`,
        reactions: [
          { idx: 1, text: `Vou sufocar a saída de bola deles desde o primeiro segundo!`, tone: "hype" },
          { idx: 0, text: `E eu já fico pronto para o bote limpo atrás!`, tone: "hype" }
        ]
      },
      good: {
        label: "Recompor o time atrás rápido sempre que perder a posse",
        approachTag: "Reorganizar",
        coachLine: `Melhor recompor as linhas antes de tentar abafar muito alto.`,
        reactions: [
          { idx: 0, text: `Gasta menos fôlego assim.`, tone: "calm" },
          { idx: 1, text: `Certo, recompondo rápido.`, tone: "normal" }
        ]
      },
      poor: {
        label: "Correr desordenado atrás do goleiro rival sozinho",
        approachTag: "Corrida Inútil",
        coachLine: `Sai correndo sozinho atrás de quem tiver com a bola, sem olhar para os colegas.`,
        reactions: [
          { idx: 1, text: `Vou correr em círculo feito bobo e cansar em 10 minutos...`, tone: "tense" },
          { idx: 0, text: `Vai abrir um buraco enorme no meio assim.`, tone: "tense" }
        ]
      }
    })
  ),

  makeChatTpl(
    "tac_stamina_pacing",
    "TATICA_RIVAL",
    "Gestão de Fôlego em 90'",
    [
      { pred: (a) => a.isCaptain || a.role === "MF", role: "MF" },
      { pred: (a) => a.role === "FW", role: "FW" },
      { pred: (a) => a.role === "GK", role: "GK" }
    ],
    (actors, ctx) => [
      mkSpontaneousMsg(actors, 2, `Atenção time: ${ctx.oppName} costuma acelerar muito no segundo tempo. Não vale queimar toda técnica no começo.`, "normal"),
      mkSpontaneousMsg(actors, 0, `Verdade! Quando a perna começar a pesar, precisamos rodar passes simples para poupar arranque e guardar as técnicas pesadas!`, "idea"),
      mkSpontaneousMsg(actors, 1, `E guardar explosão para quando a defesa deles abrir no fim do jogo!`, "hype")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Definir pausas com passe seguro para economizar fôlego e atacar com inteligência",
        approachTag: "Ritmo Inteligente",
        coachLine: `Time maduro controla o relógio com a bola! Circulam com calma para evitar desgaste à toa e leiam cada brecha para não entregar posse boba!`,
        reactions: [
          { idx: 0, text: `Cabeça pensante do começo aos 90'!`, tone: "hype" },
          { idx: 1, text: `Aí chego inteiro na reta final para decidir!`, tone: "hype" },
          { idx: 2, text: `Dá gosto ver o elenco jogando com inteligência!`, tone: "calm" }
        ]
      },
      good: {
        label: "Pedir para dosarem Super Técnicas pesadas só nos momentos decisivos",
        approachTag: "Economia",
        coachLine: `Evitem gastar Super Técnicas em duelos pouco perigosos no meio.`,
        reactions: [
          { idx: 1, text: `Certo, guardar para o chute claro.`, tone: "calm" },
          { idx: 0, text: `Faz muita diferença no fim.`, tone: "calm" }
        ]
      },
      poor: {
        label: "Ordenar arrancada máxima o jogo todo mesmo sem energia",
        approachTag: "Exaustão",
        coachLine: `Não existe administrar nada, corram no máximo até as pernas travarem!`,
        reactions: [
          { idx: 1, text: `No segundo tempo ninguém vai conseguir nem ativar técnica desse jeito...`, tone: "tense" },
          { idx: 2, text: `Risco enorme de perdermos todos os duelos finais.`, tone: "tense" }
        ]
      }
    })
  ),

  makeChatTpl(
    "tac_set_shape",
    "TATICA_RIVAL",
    "Cobertura nas Subidas",
    [
      { pred: (a) => a.role === "DF", role: "DF" },
      { pred: (a) => a.role === "MF", role: "MF" },
      { pred: (a) => a.role === "FW", role: "FW" }
    ],
    (actors, ctx) => [
      mkSpontaneousMsg(actors, 0, `Se o nosso meio subir forte para apoiar o ataque contra ${ctx.oppName}, quem fica cobrindo o contra-ataque na intermediária?`, "normal"),
      mkSpontaneousMsg(actors, 1, `Eu seguro um passo atrás sempre que o ataque entrar na área, leio fácil onde eles tentam sair jogando!`, "idea"),
      mkSpontaneousMsg(actors, 2, `Sabendo que está coberto atrás, eu parto para cima com muito mais ousadia!`, "hype")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Consolidar a pirâmide: atacante agride, meia fecha rebote e zagueiro vigia lançamento",
        approachTag: "Equilíbrio de Setores",
        coachLine: `Cobertura em camadas! Ninguém corre perdido, e nossa leitura mata qualquer tentativa de passe longo deles!`,
        reactions: [
          { idx: 1, text: `Rebote e segunda bola vão ser tudo nossos!`, tone: "hype" },
          { idx: 0, text: `Zaga protegida e tranquila!`, tone: "calm" },
          { idx: 2, text: `Liberdade total com responsabilidade atrás!`, tone: "hype" }
        ]
      },
      good: {
        label: "Pedir para não subirem dois meias ao mesmo tempo",
        approachTag: "Prudência",
        coachLine: `Subam um de cada vez para manter sempre equilíbrio no centro.`,
        reactions: [
          { idx: 1, text: `Boa regra prática.`, tone: "calm" },
          { idx: 0, text: `Deixa tudo em ordem.`, tone: "normal" }
        ]
      },
      poor: {
        label: "Mandar todos ficarem presos atrás para não correr nenhum risco",
        approachTag: "Retranca Total",
        coachLine: `Ninguém passa da linha do meio-campo! Defendam o empate o jogo todo.`,
        reactions: [
          { idx: 2, text: `E como vamos fazer gol sem subir ninguém?!`, tone: "tense" },
          { idx: 1, text: `Assim vamos só chamar o rival para a nossa área.`, tone: "tense" }
        ]
      }
    })
  ),

  // ===================== RESENHA / DESCONTRAÇÃO (5) =====================
  makeChatTpl(
    "banter_snack_bet",
    "RESENHA",
    "Aposta do Lámen Pós-Jogo",
    [
      { pred: (a) => a.role === "FW", role: "FW" },
      { pred: (a) => a.role === "MF", role: "MF" },
      { pred: (a) => a.role === "DF", role: "DF" }
    ],
    (actors, ctx) => [
      mkSpontaneousMsg(actors, 0, `Bora fazer valer a pena contra ${ctx.oppName}: quem errar mais passes fáceis hoje paga o lámen da galera depois!`, "banter"),
      mkSpontaneousMsg(actors, 1, `Haha! Já vai separando o dinheiro, ${actors[0].name}, porque você chuta tudo e quase não toca!`, "banter"),
      mkSpontaneousMsg(actors, 2, `Eu vou é roubar três bolas e só dar toquinho seguro para o lado, refeição grátis garantida!`, "banter")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Entrar na zoeira e dobrar a aposta para o elenco jogar leve e confiante",
        approachTag: "Clima Leve",
        coachLine: `Fechado! Se o time vencer dando show de passes fáceis, eu mesmo pago a primeira rodada para todo mundo!`,
        reactions: [
          { idx: 0, text: `OLHA O TREINADOR!! Agora ninguém cansa nem com 120 minutos!`, tone: "hype" },
          { idx: 1, text: `Vestiário leve desse jeito joga o dobro!`, tone: "banter" },
          { idx: 2, text: `Melhor clima do campeonato inteiro!!`, tone: "hype" }
        ]
      },
      good: {
        label: "Rir da aposta e lembrar de priorizar a vitória do time",
        approachTag: "Bom Humor",
        coachLine: `Só não fiquem prendendo a bola por medo da aposta, joguem pelo time!`,
        reactions: [
          { idx: 1, text: `Haha, claro professor!`, tone: "banter" },
          { idx: 0, text: `Vitória em primeiro lugar sempre!`, tone: "calm" }
        ]
      },
      poor: {
        label: "Proibir brincadeiras e mandar todos ficarem em silêncio absoluto",
        approachTag: "Clima Rígido",
        coachLine: `Acabou a palhaçada! Quero cara fechada e silêncio total até entrar no ônibus!`,
        reactions: [
          { idx: 0, text: `Nossa... a gente só estava tentando relaxar antes da decisão.`, tone: "tense" },
          { idx: 2, text: `Tensão subiu do nada...`, tone: "tense" }
        ]
      }
    })
  ),

  makeChatTpl(
    "banter_technique_names",
    "RESENHA",
    "Ranking de Nomes Épicos",
    [
      { pred: (a) => a.role === "FW" || a.role === "MF", role: "FW" },
      { pred: (a) => a.role === "MF" || a.role === "DF", role: "MF" }
    ],
    (actors) => [
      mkSpontaneousMsg(actors, 0, `Falando sério: o nome "${actors[0].sigMove}" impõe muito mais respeito do que "${actors[1].sigMove}", admite vai!`, "banter"),
      mkSpontaneousMsg(actors, 1, `Para de viajar!! A minha "${actors[1].sigMove}" tem muito mais estilo! Pergunta para o treinador qual assusta mais!`, "banter")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Brincar que a jogada combinada das duas juntas teria o nome mais temido do torneio",
        approachTag: "Resenha Criativa",
        coachLine: `As duas são incríveis, imagina só o terror da torcida quando vocês usarem "${actors[0].sigMove}" e "${actors[1].sigMove}" na mesma jogada!`,
        reactions: [
          { idx: 0, text: `Haha! Verdade, combinado fica invencível!`, tone: "hype" },
          { idx: 1, text: `Ganhamos os dois então! Clima leve antes do jogo ajuda demais.`, tone: "banter" }
        ]
      },
      good: {
        label: "Elogiar as duas técnicas e focar na execução perfeita",
        approachTag: "Diplomacia",
        coachLine: `O melhor nome é aquele que vence o duelo dentro de campo!`,
        reactions: [
          { idx: 0, text: `Verdade total!`, tone: "calm" },
          { idx: 1, text: `Hoje vou provar em campo!`, tone: "normal" }
        ]
      },
      poor: {
        label: "Falar que ficar escolhendo técnica favorita é perda de tempo",
        approachTag: "Secura",
        coachLine: `Que papo infantil... fiquem quietos e parem com essa bobeira.`,
        reactions: [
          { idx: 0, text: `Tudo bem, desculpe...`, tone: "tense" },
          { idx: 1, text: `Clima secou rapidinho.`, tone: "normal" }
        ]
      }
    })
  ),

  makeChatTpl(
    "banter_gk_gloves",
    "RESENHA",
    "Desafio das Cobranças",
    [
      { pred: (a) => a.role === "GK", role: "GK" },
      { pred: (a) => a.role === "FW", role: "FW" },
      { pred: (a) => a.role === "MF", role: "MF" }
    ],
    (actors) => [
      mkSpontaneousMsg(actors, 0, `Nem usando ${actors[1].shMove} dez vezes seguidas você fura ${typeof moveWithArticle === "function" ? moveWithArticle(actors[0].gkMove) : actors[0].gkMove} hoje, ${actors[1].name}!`, "banter"),
      mkSpontaneousMsg(actors, 1, `Apostado! Três cobranças depois do aquecimento, se eu fizer duas você limpa as chuteiras de todo mundo!`, "banter"),
      mkSpontaneousMsg(actors, 2, `Eu sirvo as bolas só para assistir de camarote!`, "banter")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Autorizar só 2 minutinhos de desafio para afiar reflexos e soltar o grupo",
        approachTag: "Aquecimento Divertido",
        coachLine: `Dou 2 minutos valendo, aquece a luva do ${actors[0].name}, afia o pé do ${actors[1].name} e ainda deixa todo mundo leve!`,
        reactions: [
          { idx: 0, text: `PEGUEI!! Pode ir separando a escova de chuteira aí, haha!`, tone: "hype" },
          { idx: 1, text: `Na gaveta no segundo chute!! Está equilibrado demais, que ótimo clima!`, tone: "banter" },
          { idx: 2, text: `Todo mundo solto, leve e pronto para o jogo!`, tone: "hype" }
        ]
      },
      good: {
        label: "Deixar para depois da partida para preservar energia agora",
        approachTag: "Poupar Energia",
        coachLine: `Boa energia! Façam esse desafio na volta da vitória para não gastar perna agora.`,
        reactions: [
          { idx: 0, text: `Justo! Depois do jogo eu ganho mesmo.`, tone: "banter" },
          { idx: 1, text: `Anota aí que eu não esqueci não!`, tone: "normal" }
        ]
      },
      poor: {
        label: "Dar bronca por apostarem em aquecimento",
        approachTag: "Rigor Excessivo",
        coachLine: `Falta de seriedade! Não quero ver ninguém rindo ou apostando perto do campo.`,
        reactions: [
          { idx: 0, text: `Relaxar ajuda nos reflexos, treinador...`, tone: "tense" },
          { idx: 1, text: `Ficou pesado o ambiente sem necessidade.`, tone: "tense" }
        ]
      }
    })
  ),

  makeChatTpl(
    "banter_locker_music",
    "RESENHA",
    "Ritmo no Vestiário",
    [
      { pred: (a) => a.role === "MF", role: "MF" },
      { pred: (a) => a.role === "DF", role: "DF" },
      { pred: (a) => a.role === "FW", role: "FW" }
    ],
    (actors, ctx) => [
      mkSpontaneousMsg(actors, 0, `Coloquei aquela música agitada no vestiário para tirar o peso antes de enfrentar ${ctx.oppName}!`, "banter"),
      mkSpontaneousMsg(actors, 2, `Aprovada demais! Tira a tensão das pernas antes de entrar no estádio!`, "banter"),
      mkSpontaneousMsg(actors, 1, `Só faltava o técnico escolher a música tema de entrada!`, "banter")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Apoiar o som e usar o ritmo para soltar o corpo para o jogo",
        approachTag: "Leveza & Fôlego",
        coachLine: `Mantenham o som ligado! Atleta relaxado respira melhor, cansa menos e confia no próprio instinto!`,
        reactions: [
          { idx: 0, text: `Agora sim!! Vestiário em paz e mente afiada!`, tone: "hype" },
          { idx: 1, text: `O cansaço até sumiu!`, tone: "banter" },
          { idx: 2, text: `Bora entrar voando!!`, tone: "hype" }
        ]
      },
      good: {
        label: "Deixar tocar baixo só até a preleção começar",
        approachTag: "Equilíbrio",
        coachLine: `Podem curtir mais cinco minutinhos antes do plano final.`,
        reactions: [
          { idx: 0, text: `Fechado, professor!`, tone: "calm" },
          { idx: 2, text: `Valeu!`, tone: "banter" }
        ]
      },
      poor: {
        label: "Desligar a caixa de som e passar um sermão longo e cansativo",
        approachTag: "Peso Mental",
        coachLine: `Desliguem isso imediatamente! Sentem e ouçam meia hora de bronca sobre o que não errar.`,
        reactions: [
          { idx: 1, text: `Nossa... bateu um cansaço instantâneo agora.`, tone: "tense" },
          { idx: 2, text: `Entrar todo travado de preocupação nunca ajuda...`, tone: "tense" }
        ]
      }
    })
  ),

  makeChatTpl(
    "banter_rival_hype",
    "RESENHA",
    "Fama do Adversário",
    [
      { pred: (a) => a.role === "FW" || a.archetype === "PACE_LEADER", role: "FW" },
      { pred: (a) => a.role === "MF" || a.role === "DF", role: "MF" }
    ],
    (actors, ctx) => [
      mkSpontaneousMsg(actors, 0, `Todo mundo na cidade falando que ${ctx.oppName} está forte... ótimo! Adoro estragar festa de favorito!`, "banter"),
      mkSpontaneousMsg(actors, 1, `Haha! Eles ainda não viram nosso estilo encaixado em campo, vão levar um susto logo aos 10 minutos!`, "hype")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Canalizar essa confiança leve para o jogo sem pressão excessiva",
        approachTag: "Confiança Leve",
        coachLine: `Deixem o peso da obrigação nos ombros deles, vocês entram livres, rápidos e curtindo cada jogada!`,
        reactions: [
          { idx: 0, text: `Sem peso nenhum nas costas, eles que se cuidem!!`, tone: "hype" },
          { idx: 1, text: `Melhor espírito possível para jogar solto!`, tone: "hype" }
        ]
      },
      good: {
        label: "Lembrar de respeitar a qualidade rival dentro de campo",
        approachTag: "Respeito",
        coachLine: `Confiantes sim, mas com atenção dobrada do início ao fim.`,
        reactions: [
          { idx: 0, text: `Pode deixar, respeito total mas sem medo!`, tone: "calm" },
          { idx: 1, text: `Sempre ligados!`, tone: "calm" }
        ]
      },
      poor: {
        label: "Falar para o grupo ficar assustado e jogar esperando o rival mandar",
        approachTag: "Submissão",
        coachLine: `Temos que respeitar muito eles mesmo, provavelmente são bem melhores que a gente.`,
        reactions: [
          { idx: 0, text: `Ué... o próprio treinador já entrou derrotado?!`, tone: "toxic" },
          { idx: 1, text: `Que discurso estranho antes do jogo...`, tone: "tense" }
        ]
      }
    })
  ),

  // ===================== NOVAS VARIAÇÕES + DECISÕES TÁTICAS (44) =====================
  makeChatTpl(
    "rage_ace_shirt_ten",
    "RAIVA",
    "Disputa pela Camisa 10",
    [
      { pred: (a) => a.role === "FW", role: "FW" },
      { pred: (a) => a.archetype === "STRATEGIST" || a.role === "MF", role: "MF" }
    ],
    (actors, ctx) => {
      const a0Line = pickChatVariant([
        `Se é para decidir contra ${ctx.oppName}, a bola final tem que passar por mim! Tô com ${typeof moveWithArticle === "function" ? moveWithArticle(actors[0].shMove) : actors[0].shMove} no ponto!`,
        `Todo ataque trava porque ninguém sabe quem é a referência oficial na frente!`
      ]);
      return [
        mkSpontaneousMsg(actors, 0, a0Line, "toxic"),
        mkSpontaneousMsg(actors, 1, `Quem arma e pensa o jogo aqui sou eu com ${actors[1].ofMove}! Referência não é só ficar parado na área esperando!`, "toxic", {
          quote: { speakerName: actors[0].name, text: a0Line }
        })
      ];
    },
    (actors, ctx) => buildShuffledChatChoices(actors, {
      great: {
        label: `Definir ${actors[0].name} como Camisa 10 com estilo Vertical para acioná-lo rápido`,
        approachTag: "Hierarquia Ofensiva",
        tacticsPatch: { aceActorIdx: 0, style: "vertical" },
        coachLine: `${actors[0].name} assume a Camisa 10 nas finalizações e o time acelera no estilo Vertical para servi-lo limpo!`,
        reactions: [
          { idx: 0, text: `Pode jogar nas minhas costas que eu resolvo!`, tone: "hype" },
          { idx: 1, text: `Beleza! Sabendo que você é a referência, minhas enfiadas ficam ainda mais fáceis.`, tone: "calm" }
        ]
      },
      good: {
        label: "Deixar o Camisa 10 distribuído automaticamente conforme o espaço",
        approachTag: "Fluxo Livre",
        tacticsPatch: { aceActorIdx: "CLEAR" },
        coachLine: `Ninguém tem passe exclusivo, toca em quem estiver melhor livre contra ${ctx.oppName}.`,
        reactions: [
          { idx: 1, text: `Mais justo para o coletivo mesmo.`, tone: "calm" },
          { idx: 0, text: `Só me deixem livre então!`, tone: "normal" }
        ]
      },
      poor: {
        label: "Mudar para bloco recuado e desistir de acionar os dois na frente",
        approachTag: "Recuar Tudo",
        tacticsPatch: { posture: "defensive", intensity: "low" },
        coachLine: `Enquanto brigam por protagonismo, vou recuar o time inteiro e baixar o ritmo.`,
        reactions: [
          { idx: 0, text: `Poxa... matar o ataque por uma discussão?!`, tone: "toxic" },
          { idx: 1, text: `Não era isso que a gente queria resolver...`, tone: "tense" }
        ]
      }
    }, ctx)
  ),

  makeChatTpl(
    "rage_captain_pressure",
    "RAIVA",
    "Cobrança no Vestiário",
    [
      { pred: (a) => a.isCaptain || a.role === "MF", role: "MF" },
      { pred: (a) => a.role === "DF" || a.role === "FW", role: "DF" },
      { pred: (a) => a.role === "FW", role: "FW" }
    ],
    (actors, ctx) => [
      mkSpontaneousMsg(actors, 1, `Não aguento mais levar esporro sem feedback claro! Se quer mandar no time, ${actors[0].name}, mostra postura de líder contra ${ctx.oppName}!`, "toxic"),
      mkSpontaneousMsg(actors, 0, `Eu tento organizar todo mundo e você vira a cara! Quer a faixa? Pega e resolve então!`, "toxic"),
      mkSpontaneousMsg(actors, 2, `Gente... apaga o incêndio antes que o vestiário rache no meio!`, "tense")
    ],
    (actors, ctx) => buildShuffledChatChoices(actors, {
      great: {
        label: `Confirmar a liderança de ${actors[0].name} com Harmonia da Raimon para o time unir`,
        approachTag: "Unir Liderança",
        tacticsPatch: { captainActorIdx: 0, hissatsuTactic: "raimon_harmony" },
        coachLine: `${actors[0].name} é meu Capitão de confiança e vamos com Harmonia da Raimon para todo mundo falar a mesma língua!`,
        reactions: [
          { idx: 0, text: `Obrigado pela confiança, professor. Vou liderar ouvindo vocês dois!`, tone: "calm" },
          { idx: 1, text: `Justo... desculpa estourar. Fechado contigo, Capitão!`, tone: "calm" }
        ]
      },
      good: {
        label: `Testar ${actors[1].name} com a braçadeira para aliviar a pressão sobre ${actors[0].name}`,
        approachTag: "Rodízio de Faixa",
        tacticsPatch: { captainActorIdx: 1 },
        coachLine: `${actors[1].name}, assume a faixa neste jogo para puxar a zaga e liberar o ${actors[0].name} para pensar o jogo.`,
        reactions: [
          { idx: 1, text: `Beleza! Responsabilidade aceita!`, tone: "normal" },
          { idx: 0, text: `Menos peso para mim realmente ajuda.`, tone: "calm" }
        ]
      },
      poor: {
        label: "Deixar os dois se xingando e trocar para intensidade máxima sem organização",
        approachTag: "Caos Total",
        tacticsPatch: { intensity: "high", style: "free" },
        coachLine: `Resolvam na porrada em campo! Todo mundo no máximo sem tática.`,
        reactions: [
          { idx: 2, text: `Assim o vestiário explode aos 10 minutos...`, tone: "toxic" }
        ]
      }
    }, ctx)
  ),

  makeChatTpl(
    "rage_wing_vs_center",
    "RAIVA",
    "Briga de Corredor",
    [
      { pred: (a) => a.archetype === "PACE_LEADER" || a.role === "FW", role: "FW" },
      { pred: (a) => a.role === "MF", role: "MF" }
    ],
    (actors, ctx) => [
      mkSpontaneousMsg(actors, 0, `Eu me mato correndo pela lateral aberta contra ${ctx.oppName} e vocês só afunilam pelo meio entupido!`, "toxic"),
      mkSpontaneousMsg(actors, 1, `Pelo meio é o caminho mais curto para o gol com ${actors[1].ofMove}! Na ponta você se isola na bandeirinha!`, "toxic")
    ],
    (actors, ctx) => buildShuffledChatChoices(actors, {
      great: {
        label: "Abrir o corredor pelas Pontas e ativar Rota do Céu para explorar a velocidade",
        approachTag: "Ataque Pelas Pontas",
        tacticsPatch: { lane: "wings", hissatsuTactic: "route_of_sky" },
        coachLine: `Vamos atacar pelas Pontas com Rota do Céu! ${actors[1].name} vira o jogo por cima e ${actors[0].name} atropela livre!`,
        reactions: [
          { idx: 0, text: `AGORA SIM! Vai ter bola para a minha corrida o jogo todo!`, tone: "hype" },
          { idx: 1, text: `Com Rota do Céu atravessando os marcadores, fica fácil te achar na ala!`, tone: "idea" }
        ]
      },
      good: {
        label: "Centralizar as infiltrações pelo Meio usando posse curta",
        approachTag: "Infiltração Central",
        tacticsPatch: { lane: "center", style: "possession" },
        coachLine: `Vamos pelo Meio com toque curto, ${actors[0].name} fecha por dentro junto com o meia.`,
        reactions: [
          { idx: 1, text: `Por dentro o gol fica logo ali!`, tone: "calm" },
          { idx: 0, text: `Vou cortar da ponta para o centro então.`, tone: "normal" }
        ]
      },
      poor: {
        label: "Forçar jogo estático e mandar ambos não se aproximarem um do outro",
        approachTag: "Afunilar Sem Apoio",
        tacticsPatch: { posture: "balanced", lane: "balanced" },
        coachLine: `Cada um fique longe do outro e nem tente tabela.`,
        reactions: [
          { idx: 0, text: `Zero entrosamento assim...`, tone: "toxic" }
        ]
      }
    }, ctx)
  ),

  makeChatTpl(
    "rage_voice_note_rant",
    "RAIVA",
    "Áudio Revoltado no Grupo",
    [
      { pred: (a) => a.role === "DF", role: "DF" },
      { pred: (a) => a.role === "MF" || a.role === "FW", role: "MF" }
    ],
    (actors, ctx) => [
      mkSpontaneousMsg(actors, 0, `Olha o vídeo do gol que levamos no treino!! Eu dando carrinho com ${actors[0].dfMove} e ninguém fecha a sobra da entrada da área!`, "toxic"),
      mkSpontaneousMsg(actors, 1, `Escutei o áudio no volume mínimo e já deu para sentir a bronca daqui... contra ${ctx.oppName} eu volto sim!`, "tense")
    ],
    (actors, ctx) => buildShuffledChatChoices(actors, {
      great: {
        label: "Reconhecer a falha e ajustar Postura Recuada + Contra-Ataque Catenaccio",
        approachTag: "Fechar Sobras",
        tacticsPatch: { posture: "defensive", hissatsuTactic: "catenaccio" },
        coachLine: `${actors[0].name} tem ponto, contra ${ctx.oppName} ajustamos Postura Recuada e Catenaccio para transformar cada rebote em contra-ataque!`,
        reactions: [
          { idx: 0, text: `Isso mesmo, professor! Catenaccio trava tudo e ainda devolve rápido!`, tone: "hype" },
          { idx: 1, text: `E eu saio voando na transição assim que você roubar!`, tone: "hype" }
        ]
      },
      good: {
        label: "Manter equilíbrio e pedir foco na segunda bola",
        approachTag: "Ajuste Simples",
        tacticsPatch: { posture: "balanced" },
        coachLine: `Sem desespero: postura equilibrada e mais atenção na sobra.`,
        reactions: [
          { idx: 0, text: `Beleza, menos erro bobo então.`, tone: "calm" }
        ]
      },
      poor: {
        label: "Rir do áudio e mandar linha alta mesmo sem cobertura",
        approachTag: "Expor Zaga",
        tacticsPatch: { posture: "offensive", style: "vertical" },
        coachLine: `Deixa o áudio para lá e sobe a defesa toda sem cobertura mesmo.`,
        reactions: [
          { idx: 0, text: `Depois não reclama quando tomarmos bola nas costas!`, tone: "toxic" }
        ]
      }
    }, ctx)
  ),

  makeChatTpl(
    "rage_formation_complaint",
    "RAIVA",
    "Reclamação da Formação",
    [
      { pred: (a) => a.role === "MF", role: "MF" },
      { pred: (a) => a.role === "DF", role: "DF" },
      { pred: (a) => a.role === "FW", role: "FW" }
    ],
    (actors, ctx) => [
      mkSpontaneousMsg(actors, 0, `Desse jeito no esquema ${state.formation}, o meio fica aberto demais contra o ritmo de ${ctx.oppName}!`, "toxic"),
      mkSpontaneousMsg(actors, 1, `Se tirar zagueiro vai sobrar tudo nas minhas costas!!`, "toxic"),
      mkSpontaneousMsg(actors, 2, `E se tirar atacante quem faz os gols?!`, "tense")
    ],
    (actors, ctx) => buildShuffledChatChoices(actors, {
      great: {
        label: "Ajustar esquema para 3-5-2 e dominar o meio com 5 meias!",
        approachTag: "Mudar p/ 3-5-2",
        tacticsPatch: { formation: "3-5-2", style: "possession" },
        coachLine: `Fechado: mudamos para o 3-5-2 Imperial para dominar a posse com 5 meias e proteger a saída!`,
        reactions: [
          { idx: 0, text: `AGORA SIM! 3-5-2 enche o meio-campo de opções de passe!`, tone: "hype" },
          { idx: 1, text: `Três zagueiros bem protegidos pelos alas funciona demais!`, tone: "calm" }
        ]
      },
      good: {
        label: "Adotar 4-4-2 clássica equilibrada entre todos os setores",
        approachTag: "Mudar p/ 4-4-2",
        tacticsPatch: { formation: "4-4-2" },
        coachLine: `Vamos no 4-4-2 clássico: duas linhas de quatro sólidas e dupla na frente.`,
        reactions: [
          { idx: 1, text: `4-4-2 traz segurança imediata.`, tone: "calm" },
          { idx: 2, text: `Dupla de ataque sempre rende!`, tone: "normal" }
        ]
      },
      poor: {
        label: "Ignorar os três e colocar estilo aleatório sem ajuste",
        approachTag: "Ignorar Setores",
        tacticsPatch: { style: "free" },
        coachLine: `Fiquem quietos e joguem do jeito que cair sem reclamação.`,
        reactions: [
          { idx: 0, text: `Que teimosia...`, tone: "toxic" }
        ]
      }
    }, ctx)
  ),

  makeChatTpl(
    "rage_stamina_vs_intensity",
    "RAIVA",
    "Ritmo Insustentável",
    [
      { pred: (a) => a.role === "FW", role: "FW" },
      { pred: (a) => a.role === "MF", role: "MF" }
    ],
    (actors, ctx) => [
      mkSpontaneousMsg(actors, 0, `Você quer marcar em cima no talo desde o minuto 1 com o time desgastado desse jeito?! Vai travar todo mundo aos 60'!`, "toxic"),
      mkSpontaneousMsg(actors, 1, `Se aliviar agora ${ctx.oppName} toma conta da bola e a gente só assiste!`, "toxic")
    ],
    (actors, ctx) => buildShuffledChatChoices(actors, {
      great: {
        label: "Dosar para Esforço Médio + estilo Posse para economizar fôlego",
        approachTag: "Ritmo Inteligente",
        tacticsPatch: { intensity: "medium", style: "possession" },
        coachLine: `Esforço Médio com estilo Posse! Circulando a bola reduzimos o desgaste e controlamos o ritmo contra ${ctx.oppName}!`,
        reactions: [
          { idx: 0, text: `Perfeito! Fico inteiro para arrancar no 2º tempo!`, tone: "hype" },
          { idx: 1, text: `Posse controlada resolve os dois problemas.`, tone: "calm" }
        ]
      },
      good: {
        label: "Baixar para Esforço Baixo e priorizar conservação de fôlego",
        approachTag: "Poupar Elenco",
        tacticsPatch: { intensity: "low" },
        coachLine: `Esforço Baixo desde já para garantir fôlego no fim.`,
        reactions: [
          { idx: 0, text: `Pelo menos não morremos cedo.`, tone: "calm" }
        ]
      },
      poor: {
        label: "Puxar Esforço Alto no talo o jogo inteiro",
        approachTag: "Tudo ou Nada",
        tacticsPatch: { intensity: "high" },
        coachLine: `Vai ser Esforço Alto do começo ao fim, aguente quem aguentar!`,
        reactions: [
          { idx: 0, text: `Prepara a maca porque minhas pernas já estão gritando...`, tone: "toxic" }
        ]
      }
    }, ctx)
  ),

  makeChatTpl(
    "rage_marked_rival_panic",
    "RAIVA",
    "Medo da Estrela Rival",
    [
      { pred: (a) => a.role === "DF", role: "DF" },
      { pred: (a) => a.role === "GK", role: "GK" }
    ],
    (actors, ctx) => {
      const rName = ctx.rivalStar?.name || "o artilheiro deles";
      const rMove = ctx.rivalStar?.primaryMove || "o chute principal dele";
      return [
        mkSpontaneousMsg(actors, 1, `Se deixar ${rName} armar ${rMove} solto igual ontem, a culpa vai cair toda no meu colo de novo?!`, "toxic"),
        mkSpontaneousMsg(actors, 0, `Como é que eu vou adivinhar quem dobra nele se você não definir uma Marcação Especial?!`, "toxic")
      ];
    },
    (actors, ctx) => buildShuffledChatChoices(actors, {
      great: {
        label: `Ativar Marcação Especial em ${ctx.rivalStar?.name || "estrela rival"} com Pressão Relâmpago`,
        approachTag: "Anular Estrela",
        tacticsPatch: { markRival: true, hissatsuTactic: "lightning_press" },
        coachLine: `Marcação Especial ativada em ${ctx.rivalStar?.name || "ele"} + Pressão Relâmpago! Não vai respirar livre nem 1 segundo!`,
        reactions: [
          { idx: 0, text: `Agora sim! Com ordem clara eu grudo nele até o apito final!`, tone: "hype" },
          { idx: 1, text: `Tirou um peso gigante do gol!`, tone: "calm" }
        ]
      },
      good: {
        label: `Ativar Marcação Especial mantendo postura equilibrada`,
        approachTag: "Sombra Segura",
        tacticsPatch: { markRival: true, posture: "balanced" },
        coachLine: `Marcação Especial ligada nele, mas sem abandonar a linha.`,
        reactions: [
          { idx: 0, text: `Fechado, cobertura em dia.`, tone: "calm" }
        ]
      },
      poor: {
        label: "Remover toda marcação especial e avançar as linhas",
        approachTag: "Deixar Livre",
        tacticsPatch: { markRival: "CLEAR", posture: "offensive" },
        coachLine: `Deixa ${ctx.rivalStar?.name || "ele"} solto e todo mundo avança!`,
        reactions: [
          { idx: 1, text: `Você quer me matar do coração no gol?!`, tone: "toxic" }
        ]
      }
    }, ctx)
  ),

  makeChatTpl(
    "rage_blooper_laugh",
    "RAIVA",
    "Furada Viralizou",
    [
      { pred: (a) => a.role === "FW", role: "FW" },
      { pred: (a) => a.role === "MF" || a.role === "GK", role: "MF", voices: ["REBEL_TROLL", "CHILL_JOKER", "SPEED_SPARK"] },
      { pred: (a) => a.role === "DF", role: "DF" }
    ],
    (actors) => [
      mkSpontaneousMsg(actors, 1, `Alguém viu o vídeo de ${actors[0].name} furando a bola tentando mandar ${actors[0].shMove} no treino?!`, "banter"),
      mkSpontaneousMsg(actors, 0, `APAGA ESSA PORCARIA AGORA!! A bola molhada quicou errado e vocês ficam rindo igual bobos?!`, "toxic"),
      mkSpontaneousMsg(actors, 2, `Ih, pesou o clima... melhor nem mandar figurinha agora.`, "tense")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Transformar o tropeço em treino sério de domínio sob pressão",
        approachTag: "Foco Técnico",
        coachLine: `Até bola difícil exige concentração total no domínio! Canalizem essa energia para acertar tudo contra o adversário!`,
        reactions: [
          { idx: 0, text: `Certo... foco 100% agora. No jogo eu guardo duas só para responder!`, tone: "hype" },
          { idx: 1, text: `Desculpa aí fera, estou contigo para o passe perfeito hoje.`, tone: "calm" }
        ]
      },
      good: {
        label: "Pedir para apagarem o vídeo e seguirem o treino",
        approachTag: "Encerrar Zoeira",
        coachLine: `Chega de zoação no grupo. Foco total na partida agora.`,
        reactions: [
          { idx: 1, text: `Apaguei já, foi mal!`, tone: "normal" },
          { idx: 0, text: `Valeu.`, tone: "calm" }
        ]
      },
      poor: {
        label: "Compartilhar mais memes da furada no grupo",
        approachTag: "Botar Lenha",
        coachLine: `Tem que rir mesmo, foi feio demais, haha!`,
        reactions: [
          { idx: 0, text: `Até o técnico tirando onda... valeu mesmo hein.`, tone: "toxic" }
        ]
      }
    })
  ),

  makeChatTpl(
    "rage_dribble_lost_ball",
    "RAIVA",
    "Perda no Meio-Campo",
    [
      { pred: (a) => a.role === "DF", role: "DF" },
      { pred: (a) => a.role === "MF", role: "MF" }
    ],
    (actors, ctx) => [
      mkSpontaneousMsg(actors, 0, `Não dá para inventar drible na frente da área com ${ctx.oppName} pressionando! Solta a bola!!`, "toxic"),
      mkSpontaneousMsg(actors, 1, `Se eu não usar ${actors[1].ofMove} para limpar o volante, o passe morre no pé do rival!`, "toxic")
    ],
    (actors, ctx) => buildShuffledChatChoices(actors, {
      great: {
        label: "Ajustar estilo Posse para dar opção curta segura antes do drible",
        approachTag: "Apoio Curto",
        tacticsPatch: { style: "possession", lane: "center" },
        coachLine: `Com estilo Posse todo mundo se aproxima para dar passe curto, só use ${actors[1].ofMove} quando estiver no 1x1 limpo!`,
        reactions: [
          { idx: 1, text: `Tendo opção próxima eu solto muito mais fácil!`, tone: "calm" },
          { idx: 0, text: `E eu fico atrás pronto para cobertura!`, tone: "hype" }
        ]
      },
      good: {
        label: "Pedir para o meia soltar mais vertical ao recuperar a posse",
        approachTag: "Saída Rápida",
        tacticsPatch: { style: "vertical" },
        coachLine: `Pensou dois segundos, joga vertical para os atacantes brigarem.`,
        reactions: [
          { idx: 1, text: `Menos risco na frente da zaga mesmo.`, tone: "calm" }
        ]
      },
      poor: {
        label: "Proibir qualquer tentativa de drible do meia no jogo",
        approachTag: "Engessar Criador",
        tacticsPatch: { style: "free" },
        coachLine: `Se tentar um drible sequer vai para o banco na hora.`,
        reactions: [
          { idx: 1, text: `Cortou meu melhor recurso em campo...`, tone: "toxic" }
        ]
      }
    }, ctx)
  ),

  // ===================== CRIAR TÉCNICA (+9 = 17) =====================
  makeChatTpl(
    "tech_vertical_rocket",
    "CRIAR_TECNICA",
    "Foguete Vertical 1-2",
    [
      { pred: (a) => a.role === "MF", role: "MF" },
      { pred: (a) => a.role === "FW", role: "FW" },
      { pred: (a) => a.role === "FW" || a.role === "MF", role: "FW" }
    ],
    (actors, ctx) => [
      mkSpontaneousMsg(actors, 0, `Estou testando um passe rasante girando para ligar direto ${actors[1].shMove} e ${actors[2].shMove} contra ${ctx.oppName}!`, "idea"),
      mkSpontaneousMsg(actors, 1, `Se o time jogar no estilo Vertical, a gente rasga a defesa antes deles piscarem!`, "hype"),
      mkSpontaneousMsg(actors, 2, `Bora transformar essa tabela relâmpago numa técnica combinada AGORA!`, "hype")
    ],
    (actors, ctx) => buildShuffledChatChoices(actors, {
      great: {
        label: "Ajustar estilo Vertical + Postura Avançada para o trio testar a jogada!",
        approachTag: "Ataque Vertical",
        tacticsPatch: { style: "vertical", posture: "offensive" },
        coachLine: `Estilo Vertical e Postura Avançada ligados! Disparem o trio em velocidade máxima até cravar a técnica!`,
        reactions: [
          { idx: 0, text: `A bola saiu raspando a grama num foguete!!`, tone: "hype" },
          { idx: 1, text: `PERFEITO!! ${ctx.oppName} nunca vai acompanhar essa velocidade!`, tone: "hype" },
          { idx: 2, text: `Nasceu um golpe mortal do trio!!`, tone: "hype" }
        ]
      },
      good: {
        label: "Testar a jogada no contra-ataque mantendo postura equilibrada",
        approachTag: "Equilíbrio",
        tacticsPatch: { style: "vertical", posture: "balanced" },
        coachLine: `Vamos usar a transição vertical sem abrir muito atrás.`,
        reactions: [
          { idx: 0, text: `Boa segurança mantendo potência!`, tone: "calm" }
        ]
      },
      poor: {
        label: "Pedir passe devagar para o lado para não perder fôlego",
        approachTag: "Frear Ataque",
        tacticsPatch: { posture: "defensive", intensity: "low" },
        coachLine: `Esqueçam ataque rápido, segurem lá atrás.`,
        reactions: [
          { idx: 1, text: `Perdemos toda a explosão da jogada...`, tone: "tense" }
        ]
      }
    }, ctx)
  ),

  makeChatTpl(
    "tech_433_trident",
    "CRIAR_TECNICA",
    "Tridente de Ataque 4-3-3",
    [
      { pred: (a) => a.role === "FW", role: "FW" },
      { pred: (a) => a.role === "FW", role: "FW" },
      { pred: (a) => a.role === "MF" || a.role === "FW", role: "MF" }
    ],
    (actors, ctx) => [
      mkSpontaneousMsg(actors, 0, `Imagina nós três fechando em tridente na cara do goleiro de ${ctx.oppName}... ninguém segura!`, "idea"),
      mkSpontaneousMsg(actors, 1, `Mas precisamos do esquema com 3 atacantes para ficarmos próximos na área!`, "idea"),
      mkSpontaneousMsg(actors, 2, `Aí sai jogada combinada de primeira direto na rede!!`, "hype")
    ],
    (actors, ctx) => buildShuffledChatChoices(actors, {
      great: {
        label: "Mudar formação para 4-3-3 Ofensiva e sincronizar o Tridente!",
        approachTag: "Formação 4-3-3",
        tacticsPatch: { formation: "4-3-3", posture: "offensive" },
        coachLine: `Vai ser 4-3-3 Ofensiva! Três atacantes pressionando a zaga para inventar uma técnica mortal em trio!`,
        reactions: [
          { idx: 0, text: `TRIDENTE ATIVADO!! Vai ser chuva de gols!!`, tone: "hype" },
          { idx: 1, text: `Agora ninguém segura nós três perto da área!`, tone: "hype" }
        ]
      },
      good: {
        label: "Aproximar os atacantes usando corredor das Pontas",
        approachTag: "Apoio Pelas Alas",
        tacticsPatch: { lane: "wings" },
        coachLine: `Atacamos pelas pontas para juntar vocês na finalização.`,
        reactions: [
          { idx: 2, text: `Chego fechando fácil assim!`, tone: "calm" }
        ]
      },
      poor: {
        label: "Recuar todo mundo para o 3-5-2 deixando só um isolado na frente",
        approachTag: "Quebrar Tridente",
        tacticsPatch: { posture: "defensive" },
        coachLine: `Melhor isolar só um atacante e fechar atrás.`,
        reactions: [
          { idx: 0, text: `Acabou com o trio...`, tone: "tense" }
        ]
      }
    }, ctx)
  ),

  makeChatTpl(
    "tech_curved_pinpoint",
    "CRIAR_TECNICA",
    "Laboratório de Curva & Spin",
    [
      { pred: (a) => a.role === "MF", role: "MF" },
      { pred: (a) => a.role === "FW", role: "FW" }
    ],
    (actors) => [
      mkSpontaneousMsg(actors, 0, `Estou treinando bater com efeito por fora na bola para ela contornar o zagueiro e cair no seu pé!`, "idea"),
      mkSpontaneousMsg(actors, 1, `Sério?! Quando a bola faz essa curva girando no ar, consigo emendar de primeira com ${actors[1].shMove}!`, "hype")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Ativar Rota do Céu para o elenco abusar de lançamentos curvos!",
        approachTag: "Passes Curvos",
        tacticsPatch: { hissatsuTactic: "route_of_sky", lane: "wings" },
        coachLine: `Rota do Céu configurada! Usem essa curva para o passe voar sobre os marcadores direto para o ataque!`,
        reactions: [
          { idx: 0, text: `QUE EFEITO ABSURDO A BOLA FEZ!!`, tone: "hype" },
          { idx: 1, text: `Impossível para a zaga ler a trajetória!`, tone: "hype" }
        ]
      },
      good: {
        label: "Treinar o tempo do domínio quando a bola quicar com spin",
        approachTag: "Controle Fino",
        coachLine: `Amortecem o primeiro toque no quique antes de concluir.`,
        reactions: [
          { idx: 1, text: `Domínio macio garantido!`, tone: "calm" }
        ]
      },
      poor: {
        label: "Proibir passes com efeito por achar arriscado",
        approachTag: "Sem Efeito",
        tacticsPatch: { style: "free" },
        coachLine: `Nada de firula com curva, toca reto sempre.`,
        reactions: [
          { idx: 0, text: `Desanimou o treino de bola parada...`, tone: "tense" }
        ]
      }
    })
  ),

  makeChatTpl(
    "tech_catenaccio_counter",
    "CRIAR_TECNICA",
    "Muralha & Bote Coletivo",
    [
      { pred: (a) => a.role === "DF", role: "DF" },
      { pred: (a) => a.role === "MF", role: "MF" },
      { pred: (a) => a.role === "GK" || a.role === "DF", role: "GK" }
    ],
    (actors, ctx) => [
      mkSpontaneousMsg(actors, 0, `Se encaixarmos ${actors[0].dfMove} com um passe cego no instante do desarme, viramos o jogo em cima de ${ctx.oppName}!`, "idea"),
      mkSpontaneousMsg(actors, 2, `Quando a defesa sincroniza desse jeito, dá para sentir a aura subindo até debaixo das traves!`, "hype"),
      mkSpontaneousMsg(actors, 1, `Bora testar essa técnica defensiva combinada no esquema Catenaccio!`, "idea")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Configurar Contra-Ataque Catenaccio + Postura Recuada para engatilhar o golpe!",
        approachTag: "Catenaccio Letal",
        tacticsPatch: { hissatsuTactic: "catenaccio", posture: "defensive" },
        coachLine: `Catenaccio ativo! Roubem em dupla e disparem o contra-ataque sincronizado na hora!`,
        reactions: [
          { idx: 0, text: `Ninguém fura esse bloqueio combinado!!`, tone: "hype" },
          { idx: 2, text: `Defesa de ferro para o torneio inteiro!`, tone: "hype" }
        ]
      },
      good: {
        label: "Praticar só o posicionamento em linha atrás",
        approachTag: "Bloco Sólido",
        tacticsPatch: { posture: "defensive" },
        coachLine: `Compactem atrás antes de sair jogando.`,
        reactions: [
          { idx: 0, text: `Bem firme atrás.`, tone: "calm" }
        ]
      },
      poor: {
        label: "Abrir toda a defesa no 3-4-3 sem zagueiros extras",
        approachTag: "Expor Retaguarda",
        tacticsPatch: { posture: "offensive" },
        coachLine: `Esquece defesa, manda zagueiro para o ataque também.`,
        reactions: [
          { idx: 2, text: `Aí desmontou toda a muralha que estávamos montando...`, tone: "tense" }
        ]
      }
    })
  ),

  makeChatTpl(
    "tech_item_combo_lab",
    "CRIAR_TECNICA",
    "Teste de Equipamento Novo",
    [
      { pred: (a) => Boolean(a.equipTitle) || a.role === "FW", role: "FW" },
      { pred: (a) => a.role === "MF", role: "MF" }
    ],
    (actors) => {
      const eq = actors[0].equipTitle || "as chuteiras novas";
      return [
        mkSpontaneousMsg(actors, 0, `Cara, usando ${eq} eu senti minha arrancada e força subirem absurdo! Quer testar uma tabela rápida para ver o estrago?!`, "idea"),
        mkSpontaneousMsg(actors, 1, `Bora! Se eu acompanhar sua velocidade com ${actors[1].ofMove}, sai técnica nova na hora!`, "hype")
      ];
    },
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Acelerar no corredor e consolidar a técnica da dupla em velocidade!",
        approachTag: "Acelerar Jogada Combinada",
        tacticsPatch: { style: "vertical" },
        coachLine: `Aproveitem o boost do equipamento no estilo Vertical, quero vocês rasgando a marcação em dupla!`,
        reactions: [
          { idx: 0, text: `QUE IMPACTO ABSURDO!! Parecia um cometa no campo!`, tone: "hype" },
          { idx: 1, text: `Encaixou no primeiro toque!`, tone: "hype" }
        ]
      },
      good: {
        label: "Focar na precisão antes de forçar a corrida máxima",
        approachTag: "Precisão",
        coachLine: `Ajustem a passada devagar até pegar confiança no toque.`,
        reactions: [
          { idx: 0, text: `Está ótimo, pegando o jeito rápido.`, tone: "calm" }
        ]
      },
      poor: {
        label: "Mandar tirar ritmo e nem usar arranque na partida",
        approachTag: "Frear",
        tacticsPatch: { intensity: "low" },
        coachLine: `Joguem devagar sem correr com bola.`,
        reactions: [
          { idx: 0, text: `E o equipamento no pé fica só de enfeite...`, tone: "tense" }
        ]
      }
    })
  ),

  makeChatTpl(
    "tech_late_night_spark",
    "CRIAR_TECNICA",
    "Ideia de Madrugada",
    [
      { pred: (a) => a.role === "MF", role: "MF" },
      { pred: (a) => a.role === "FW", role: "FW" },
      { pred: (a) => a.role === "FW" || a.role === "MF", role: "MF" }
    ],
    (actors) => [
      mkSpontaneousMsg(actors, 0, `Acordei 02:14 pensando nisso!! Se eu der um toque picado com efeito e você já bater no giro, nasce uma técnica nova!`, "idea", { time: "02:14" }),
      mkSpontaneousMsg(actors, 1, `Cê não dorme não?!! Mas espera... pior que faz MUITO sentido! Amanhã no aquecimento nós três testamos isso!`, "hype", { time: "02:16" }),
      mkSpontaneousMsg(actors, 2, `Contem comigo fechando a triangulação!!`, "hype", { time: "02:17" })
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Validar o rascunho cedo no campo e testar a jogada combinada!",
        approachTag: "Ensaio Matinal",
        coachLine: `Mentes brilhantes não desligam! No primeiro toque do treino hoje nós montamos essa sequência no campo!`,
        reactions: [
          { idx: 0, text: `DEUS DO FUTEBOL!! Saiu exatamente igual eu sonhei!!`, tone: "hype" },
          { idx: 1, text: `Insônia abençoada essa, hein!`, tone: "hype" }
        ]
      },
      good: {
        label: "Anotar no quadro tático para testar com calma depois",
        approachTag: "Anotar Plano",
        coachLine: `Boa visão! Desenha na prancheta depois que todo mundo acordar.`,
        reactions: [
          { idx: 0, text: `Já deixei tudo riscado na prancheta!`, tone: "calm" }
        ]
      },
      poor: {
        label: "Dar sermão por mandarem mensagem de madrugada",
        approachTag: "Silenciar Ideia",
        coachLine: `Apaguem essa bobagem e vão dormir, proibido falar de técnica de noite.`,
        reactions: [
          { idx: 0, text: `Poxa... esfriou toda minha empolgação.`, tone: "tense" }
        ]
      }
    })
  ),

  makeChatTpl(
    "tech_lightning_press_trap",
    "CRIAR_TECNICA",
    "Bote Sincronizado no Meio",
    [
      { pred: (a) => a.role === "DF", role: "DF" },
      { pred: (a) => a.role === "MF", role: "MF" }
    ],
    (actors, ctx) => [
      mkSpontaneousMsg(actors, 1, `Quando ${ctx.oppName} tenta rodar a bola devagar, se nós dois fecharmos em pinça ao mesmo tempo...`, "idea"),
      mkSpontaneousMsg(actors, 0, `Você tira a saída curta e eu esmago com ${actors[0].dfMove}! Viramos máquina de roubar bola!`, "hype")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Ativar Pressão Relâmpago para o time engolir a saída adversária!",
        approachTag: "Pressão Relâmpago",
        tacticsPatch: { hissatsuTactic: "lightning_press", intensity: "high" },
        coachLine: `Pressão Relâmpago ativada! Quando fecharem em pinça, ninguém sai jogando limpo contra nós!`,
        reactions: [
          { idx: 0, text: `Mordemos a bola antes deles passarem do meio!!`, tone: "hype" },
          { idx: 1, text: `Pressão mortal funcionando liso!`, tone: "hype" }
        ]
      },
      good: {
        label: "Manter pressão moderada sem gastar tanta energia",
        approachTag: "Pressão Média",
        tacticsPatch: { intensity: "medium" },
        coachLine: `Fechem os espaços em ritmo médio para não estourar cedo.`,
        reactions: [
          { idx: 0, text: `Equilibrado e eficiente!`, tone: "calm" }
        ]
      },
      poor: {
        label: "Recuar todos atrás deixando o adversário trocar passes livre",
        approachTag: "Passividade",
        tacticsPatch: { intensity: "low", posture: "defensive" },
        coachLine: `Nem tentem pressionar, só assistam eles tocarem bola.`,
        reactions: [
          { idx: 1, text: `Aí matou nossa melhor arma defensiva...`, tone: "tense" }
        ]
      }
    })
  ),

  makeChatTpl(
    "tech_gk_long_counter",
    "CRIAR_TECNICA",
    "Reposição Míssil do Goleiro",
    [
      { pred: (a) => a.role === "GK", role: "GK" },
      { pred: (a) => a.role === "FW", role: "FW" },
      { pred: (a) => a.role === "MF", role: "MF" }
    ],
    (actors, ctx) => [
      mkSpontaneousMsg(actors, 0, `Quando eu seguro com ${actors[0].gkMove}, já levanto a cabeça na hora! Se você arrancar no segundo zero, ${actors[1].name}, mando na tua passada!`, "idea"),
      mkSpontaneousMsg(actors, 1, `Bola longa do goleiro direto ${typeof moveWithArticle === "function" ? moveWithArticle(actors[1].shMove, "para") : `pra eu soltar ${actors[1].shMove}`}?! ${ctx.oppName} nem volta a tempo!`, "hype"),
      mkSpontaneousMsg(actors, 2, `Eu corro logo atrás para emendar de primeira se precisar do terceiro toque!`, "idea")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Ligar Estilo Vertical + Rota do Céu para o contra-ataque direto do goleiro!",
        approachTag: "Ligação Direta",
        tacticsPatch: { style: "vertical", hissatsuTactic: "route_of_sky" },
        coachLine: `Estilo Vertical! Saiu da mão do ${actors[0].name}, vocês dois já partem na diagonal para cravar a técnica!`,
        reactions: [
          { idx: 0, text: `Lançamento teleguiado de 70 metros!!`, tone: "hype" },
          { idx: 1, text: `No peito e direto para o gol!! Técnica perfeita!`, tone: "hype" }
        ]
      },
      good: {
        label: "Manter opção de reposição curta segura quando estiverem marcados",
        approachTag: "Saída Curta",
        coachLine: `Se marcarem o ataque, sai jogando curto pelos lados com calma.`,
        reactions: [
          { idx: 0, text: `Combinado, sempre olho antes de repor.`, tone: "calm" }
        ]
      },
      poor: {
        label: "Proibir o goleiro de repor rápido pedindo para segurar o relógio",
        approachTag: "Lento Demais",
        tacticsPatch: { intensity: "low" },
        coachLine: `Segura a bola na mão 5 segundos sempre que defender.`,
        reactions: [
          { idx: 1, text: `Assim a defesa deles sempre se fecha toda...`, tone: "tense" }
        ]
      }
    })
  ),

  makeChatTpl(
    "tech_center_tiki_taka",
    "CRIAR_TECNICA",
    "Carrossel de Passe Curto",
    [
      { pred: (a) => a.role === "MF", role: "MF" },
      { pred: (a) => a.role === "MF", role: "MF" },
      { pred: (a) => a.role === "FW", role: "FW" }
    ],
    (actors) => [
      mkSpontaneousMsg(actors, 0, `Toque de 1 metro, giro rápido e passe invisível entre nós três, vamos virar um carrossel no meio-campo!`, "idea"),
      mkSpontaneousMsg(actors, 1, `Com Posse de Bola ativada ninguém intercepta um passe sequer!`, "hype"),
      mkSpontaneousMsg(actors, 2, `E no último toque eu finalizo livre dentro da área!!`, "hype")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Configurar estilo Posse + Corredor pelo Meio para o carrossel rodar liso!",
        approachTag: "Tiki-Taka Centro",
        tacticsPatch: { style: "possession", lane: "center" },
        coachLine: `Posse pelo Meio ativada! Toque de primeira até abrir o clarão final para o golpe combinado!`,
        reactions: [
          { idx: 0, text: `Os marcadores ficaram tontos tentando acompanhar!!`, tone: "hype" },
          { idx: 1, text: `Nossa tabela está imparável!!`, tone: "hype" },
          { idx: 2, text: `Bola redondinha na marca do pênalti!`, tone: "hype" }
        ]
      },
      good: {
        label: "Praticar o carrossel mantendo o corredor livre",
        approachTag: "Tabela Livre",
        tacticsPatch: { style: "possession" },
        coachLine: `Estilo Posse com liberdade de movimento para os lados também.`,
        reactions: [
          { idx: 0, text: `Flui muito bem!`, tone: "calm" }
        ]
      },
      poor: {
        label: "Mandar chutar balão de longe antes de completar 2 passes",
        approachTag: "Forçar Balão",
        tacticsPatch: { style: "vertical", lane: "wings" },
        coachLine: `Sem passe curto hoje, só chutão alto para os cantos.`,
        reactions: [
          { idx: 0, text: `Acabou com toda a beleza do meio-campo...`, tone: "tense" }
        ]
      }
    })
  ),

  // ===================== ELOGIO & UNIÃO (+8 = 15) =====================
  makeChatTpl(
    "praise_super_harmony",
    "ELOGIO",
    "Aura Coletiva Imbatível",
    [
      { pred: (a) => a.isCaptain || a.role === "MF", role: "MF" },
      { pred: (a) => a.role === "FW", role: "FW" },
      { pred: (a) => a.role === "DF", role: "DF" }
    ],
    (actors, ctx) => [
      mkSpontaneousMsg(actors, 0, `Pessoal, esse grupo tem algo especial. Mesmo contra ${ctx.oppName}, dá para sentir todo mundo jogando um pelo outro!`, "praise"),
      mkSpontaneousMsg(actors, 1, `Real! Hoje eu entrei em campo sem medo porque confio cegamente em quem está atrás e do meu lado!`, "hype"),
      mkSpontaneousMsg(actors, 2, `Essa união multiplica nosso fôlego!!`, "praise")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Ativar Harmonia da Raimon como Tática Especial e exaltar a união!",
        approachTag: "Harmonia Total",
        tacticsPatch: { hissatsuTactic: "raimon_harmony" },
        coachLine: `Harmonia da Raimon selecionada para o jogo! Quando a química brilha assim, nenhum adversário segura o nosso time!`,
        reactions: [
          { idx: 0, text: `É isso!! Energia renovada e elenco 100% fechado!`, tone: "hype" },
          { idx: 1, text: `Vamos buscar esse título juntos!!`, tone: "hype" }
        ]
      },
      good: {
        label: "Agradecer o clima e reforçar foco antes do apito",
        approachTag: "Foco Positivo",
        coachLine: `Orgulho de comandar um time unido assim. Sigam concentrados!`,
        reactions: [
          { idx: 0, text: `Estamos sempre juntos, professor!`, tone: "calm" }
        ]
      },
      poor: {
        label: "Falar que sentimentalismo atrapalha jogadores frios",
        approachTag: "Cortar Clima",
        coachLine: `Menos papo de amizade, futebol é cada um por si.`,
        reactions: [
          { idx: 1, text: `Nossa... jogou um balde de gelo no grupo inteiro.`, tone: "tense" }
        ]
      }
    })
  ),

  makeChatTpl(
    "praise_gk_clean_sheet",
    "ELOGIO",
    "Confiança Debaixo das Traves",
    [
      { pred: (a) => a.role === "GK", role: "GK" },
      { pred: (a) => a.role === "FW", role: "FW" }
    ],
    (actors, ctx) => [
      mkSpontaneousMsg(actors, 1, `${actors[0].name}, vi o treino de reflexos hoje, até bola desviada você foi buscar com ${actors[0].gkMove}!`, "praise"),
      mkSpontaneousMsg(actors, 0, `Estou no melhor momento do torneio! Podem ir buscar gols em cima de ${ctx.oppName} que eu seguro as pontas aqui atrás!`, "hype")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Dar liberdade ofensiva para o time sabendo que o gol está blindado!",
        approachTag: "Avançar Linhas",
        tacticsPatch: { posture: "offensive" },
        coachLine: `Com ${actors[0].name} nesse nível no gol, vamos em Postura Avançada sufocar o adversário no ataque!`,
        reactions: [
          { idx: 1, text: `AGORA SIM!! Pressão lá em cima sem medo de tomar bola atrás!`, tone: "hype" },
          { idx: 0, text: `Pode deixar a meta comigo!!`, tone: "hype" }
        ]
      },
      good: {
        label: "Elogiar o goleiro mantendo postura equilibrada",
        approachTag: "Equilíbrio",
        coachLine: `Nosso paredão dá calma para o time todo jogar leve!`,
        reactions: [
          { idx: 0, text: `Valeu, treinador!`, tone: "calm" }
        ]
      },
      poor: {
        label: "Lembrar de uma falha antiga só para mantê-lo nervoso",
        approachTag: "Abalar Confiança",
        coachLine: `Cuidado para não engolir frango igual no começo da temporada hein.`,
        reactions: [
          { idx: 0, text: `Valeu pela força... ajudou bastante a confiança agora...`, tone: "toxic" }
        ]
      }
    })
  ),

  makeChatTpl(
    "praise_training_workhorse",
    "ELOGIO",
    "O Último a Sair do Campo",
    [
      { pred: (a) => a.archetype === "WARRIOR" || a.role === "DF", role: "DF" },
      { pred: (a) => a.role === "MF", role: "MF" },
      { pred: (a) => a.role === "FW", role: "FW" }
    ],
    (actors) => [
      mkSpontaneousMsg(actors, 1, `Ontem fui pegar minha garrafa depois do treino e o ${actors[0].name} ainda estava aperfeiçoando ${actors[0].dfMove} sozinho no escuro!`, "praise"),
      mkSpontaneousMsg(actors, 2, `Dedicação surreal!! É por isso que você não perde dividida nenhuma!`, "praise"),
      mkSpontaneousMsg(actors, 0, `Quero estar 100% pronto quando o time precisar!`, "calm")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Usar o exemplo dele para o time inteiro recuperar o ânimo e elevar a entrega!",
        approachTag: "Exemplo de Raça",
        coachLine: `Olhem para o esforço do ${actors[0].name}! Essa fome de vencer renova a energia de qualquer vestiário!`,
        reactions: [
          { idx: 1, text: `Inspirou todo mundo! Hoje ninguém para de correr!`, tone: "hype" },
          { idx: 2, text: `Moral lá no teto!!`, tone: "hype" }
        ]
      },
      good: {
        label: "Parabenizar mas lembrar de descansar antes do jogo",
        approachTag: "Cuidar do Corpo",
        coachLine: `Orgulho do seu empenho, mas descansa o corpo agora para o jogo.`,
        reactions: [
          { idx: 0, text: `Pode deixar, professor!`, tone: "calm" }
        ]
      },
      poor: {
        label: "Dar bronca por ficar treinando depois do horário",
        approachTag: "Repreender",
        coachLine: `Ninguém pediu hora extra, só vai se machucar à toa.`,
        reactions: [
          { idx: 0, text: `Só queria melhorar para o time...`, tone: "tense" }
        ]
      }
    })
  ),

  makeChatTpl(
    "praise_winger_assist",
    "ELOGIO",
    "Rei das Assistências",
    [
      { pred: (a) => a.role === "FW", role: "FW" },
      { pred: (a) => a.archetype === "PACE_LEADER" || a.role === "MF", role: "MF" }
    ],
    (actors) => [
      mkSpontaneousMsg(actors, 0, `Cara, cada cruzamento ou passe seu pelas pontas chega tão limpo que metade dos meus gols são seus, ${actors[1].name}!`, "praise"),
      mkSpontaneousMsg(actors, 1, `E eu só cruzo tranquilo porque sei que você está sempre no lugar exato para matar o goleiro!`, "hype")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Privilegiar o corredor das Pontas para alimentar ainda mais essa dupla!",
        approachTag: "Corredor: Pontas",
        tacticsPatch: { lane: "wings" },
        coachLine: `Corredor pelas Pontas liberado! Continuem alimentando essa conexão mortal na área!`,
        reactions: [
          { idx: 1, text: `Vão chover assistências hoje!!`, tone: "hype" },
          { idx: 0, text: `Estou faminto por gol, só manda!`, tone: "hype" }
        ]
      },
      good: {
        label: "Elogiar e manter variedade pelos dois lados",
        approachTag: "Corredor Livre",
        tacticsPatch: { lane: "balanced" },
        coachLine: `Ótima sintonia, sigam variando quando a ala fechar.`,
        reactions: [
          { idx: 1, text: `Certo!`, tone: "calm" }
        ]
      },
      poor: {
        label: "Dizer para o ponta parar de cruzar e só recuar para o goleiro",
        approachTag: "Matar Jogada",
        coachLine: `Chega de cruzar, recuem tudo.`,
        reactions: [
          { idx: 0, text: `Estranho cortar justo o que está dando mais certo...`, tone: "tense" }
        ]
      }
    })
  ),

  makeChatTpl(
    "praise_smart_sub_adapt",
    "ELOGIO",
    "Adaptação Perfeita",
    [
      { pred: (a) => a.role === "DF" || a.role === "MF", role: "MF" },
      { pred: (a) => a.role === "FW" || a.role === "MF", role: "FW" }
    ],
    (actors, ctx) => [
      mkSpontaneousMsg(actors, 1, `Impressionante como você lê cada mudança do jogo em segundos, ${actors[0].name}. Dá muita paz jogar contra ${ctx.oppName} contigo no setor!`, "praise"),
      mkSpontaneousMsg(actors, 0, `Jogar com companheiros inteligentes deixa qualquer esquema 10x mais fácil!`, "praise")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: `Nomear ${actors[0].name} referência de confiança no time para o próximo duelo!`,
        approachTag: "Elevar Líder",
        coachLine: `Inteligência e humildade assim carregam um campeão! Entrem confiantes e com espírito renovado!`,
        reactions: [
          { idx: 0, text: `Valeu mesmo! Moral no máximo!`, tone: "hype" },
          { idx: 1, text: `Ninguém derruba nosso grupo hoje!`, tone: "hype" }
        ]
      },
      good: {
        label: "Confirmar que a leitura coletiva está afiada",
        approachTag: "Apoio",
        coachLine: `Continuem se comunicando em voz alta durante os 90 minutos.`,
        reactions: [
          { idx: 0, text: `Com certeza!`, tone: "calm" }
        ]
      },
      poor: {
        label: "Desviar do elogio cobrando mais gols",
        approachTag: "Frieza",
        coachLine: `Bonito elogiar, mas quero números, não conversa.`,
        reactions: [
          { idx: 1, text: `Clima deu uma travada...`, tone: "tense" }
        ]
      }
    })
  ),

  makeChatTpl(
    "praise_equip_respect",
    "ELOGIO",
    "Reconhecimento no Treino",
    [
      { pred: (a) => a.role === "DF", role: "DF" },
      { pred: (a) => a.role === "GK" || a.role === "DF", role: "GK" }
    ],
    (actors) => [
      mkSpontaneousMsg(actors, 0, `${actors[1].name}, aquela sua saída limpa de bola ontem livrou o time de sufoco três vezes seguidas!`, "praise"),
      mkSpontaneousMsg(actors, 1, `E quando você entra firme com ${actors[0].dfMove}, eu já sei que a bola é nossa antes mesmo da dividida!`, "hype")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Exaltar a firmeza defensiva e renovar a disposição do setor!",
        approachTag: "Moral Defensiva",
        coachLine: `Zaga e goleiro nessa sintonia tiram o sono de qualquer ataque!`,
        reactions: [
          { idx: 0, text: `Energia no talo e zero medo!`, tone: "hype" },
          { idx: 1, text: `Vamos sair sem sofrer gols!`, tone: "hype" }
        ]
      },
      good: {
        label: "Pedir para manterem a calma na saída de bola",
        approachTag: "Serenidade",
        coachLine: `Mantenham a tranquilidade sempre que pressionados.`,
        reactions: [
          { idx: 1, text: `Fica firme assim!`, tone: "calm" }
        ]
      },
      poor: {
        label: "Falar que só não levaram gol porque o treino foi fraco",
        approachTag: "Diminuir Feito",
        coachLine: `Nosso ataque no treino não exigiu nada de vocês.`,
        reactions: [
          { idx: 0, text: `Poxa... não é bem assim não.`, tone: "tense" }
        ]
      }
    })
  ),

  makeChatTpl(
    "praise_double_comeback",
    "ELOGIO",
    "Memória da Virada",
    [
      { pred: (a) => a.role === "FW", role: "FW" },
      { pred: (a) => a.role === "MF", role: "MF" },
      { pred: (a) => a.role === "GK", role: "GK" }
    ],
    (actors, ctx) => [
      mkSpontaneousMsg(actors, 1, `Lembram quando a gente parecia travado e bastou uma tabela para virar o jogo inteiro? Esse elenco nunca desiste!`, "praise"),
      mkSpontaneousMsg(actors, 0, `Quando a bola chega em ${actors[0].shMove} nos minutos finais, parece até cena de anime!`, "hype"),
      mkSpontaneousMsg(actors, 2, `Hoje contra ${ctx.oppName}, se precisarmos decidir no fim, todo mundo já sabe quem cresce!`, "hype")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Transformar essa confiança em energia extra imediata para o grupo!",
        approachTag: "Garra Inazuma",
        coachLine: `Esse é o verdadeiro Futebol Inazuma, coragem até o último segundo do relógio!`,
        reactions: [
          { idx: 0, text: `ARREPIEI!! Bora entrar para vencer desde já!`, tone: "hype" },
          { idx: 1, text: `Energia renovada de verdade!`, tone: "hype" }
        ]
      },
      good: {
        label: "Pedir para o time decidir cedo para não precisar sofrer no fim",
        approachTag: "Decidir Cedo",
        coachLine: `Ótima mentalidade, mas melhor construir o placar já no 1º tempo!`,
        reactions: [
          { idx: 0, text: `Melhor ainda, resolver cedo!`, tone: "calm" }
        ]
      },
      poor: {
        label: "Falar que virar jogos foi sorte pura e não volta a acontecer",
        approachTag: "Descrença",
        coachLine: `Se sairmos atrás de novo hoje, já era, não temos força para virar sempre.`,
        reactions: [
          { idx: 2, text: `Caramba, que falta de fé no próprio elenco...`, tone: "tense" }
        ]
      }
    })
  ),

  makeChatTpl(
    "praise_locker_gratitude",
    "ELOGIO",
    "Chuteira Brilhando",
    [
      { pred: (a) => a.role === "MF", role: "MF" },
      { pred: (a) => a.role === "DF", role: "DF" }
    ],
    (actors) => [
      mkSpontaneousMsg(actors, 0, `Valeu por cobrir minhas subidas o tempo inteiro sem reclamar uma vez sequer, ${actors[1].name}. Você faz eu jogar muito melhor!`, "praise"),
      mkSpontaneousMsg(actors, 1, `Estamos aqui para isso! Quando vejo você distribuindo passe lindo na frente, vale cada corrida atrás!`, "praise")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Reforçar essa parceria, juntos são imbatíveis no meio e na defesa!",
        approachTag: "Dupla de Confiança",
        coachLine: `Essa entrega sem vaidade faz a equipe inteira crescer e poupa fôlego de todo mundo!`,
        reactions: [
          { idx: 0, text: `Energia mil para a próxima partida!!`, tone: "hype" },
          { idx: 1, text: `Conte comigo em cada lance!`, tone: "hype" }
        ]
      },
      good: {
        label: "Aplaudir a parceria e alinhar saída curta",
        approachTag: "Boa Dupla",
        coachLine: `Continuem se cobrindo com inteligência.`,
        reactions: [
          { idx: 1, text: `Sempre atento!`, tone: "calm" }
        ]
      },
      poor: {
        label: "Dizer para o zagueiro parar de ajudar o meia e só olhar para o próprio lado",
        approachTag: "Desconectar Setor",
        coachLine: `Cada um cuida só do seu metro quadrado e pronto.`,
        reactions: [
          { idx: 0, text: `Justo quando a parceria estava voando...`, tone: "tense" }
        ]
      }
    })
  ),

  // ===================== ESTUDO DO RIVAL / TÁTICA (+10 = 16) =====================
  makeChatTpl(
    "tac_man_mark_star",
    "TATICA_RIVAL",
    "Dossiê do Craque Rival",
    [
      { pred: (a) => a.role === "DF", role: "DF" },
      { pred: (a) => a.role === "MF", role: "MF" }
    ],
    (actors, ctx) => {
      const rName = ctx.rivalStar?.name || "o camisa principal deles";
      const rMove = ctx.rivalStar?.primaryMove || "a Hissatsu principal";
      return [
        mkSpontaneousMsg(actors, 1, `Levantei os números de ${ctx.oppName}: quase toda bola perigosa passa pelo ${rName} (${rMove}).`, "idea"),
        mkSpontaneousMsg(actors, 0, `Se eu colar nele com Marcação Especial e fechar o espaço antes da área, cortamos o ataque inteiro de ${ctx.oppName}!`, "hype")
      ];
    },
    (actors, ctx) => buildShuffledChatChoices(actors, {
      great: {
        label: `Ativar Marcação Especial em ${ctx.rivalStar?.name || "estrela"} e fechar com ${actors[0].dfMove}!`,
        approachTag: "Sombra no Craque",
        tacticsPatch: { markRival: true },
        coachLine: `Excelente scout! Marcação Especial ativada nele, cortem a linha do passe e não deem meio metro!`,
        reactions: [
          { idx: 0, text: `Ele vai achar que tem minha sombra colada nas costas hoje!!`, tone: "hype" },
          { idx: 1, text: `E o passe para o resto do time deles vai cair todo errado!`, tone: "idea" }
        ]
      },
      good: {
        label: "Focar em interceptar em zona sem prender um marcador fixo",
        approachTag: "Marcação em Zona",
        tacticsPatch: { markRival: "CLEAR", style: "possession" },
        coachLine: `Fechamos em zona compacta sem deixar espaço para outros atacantes entrarem.`,
        reactions: [
          { idx: 1, text: `Mais equilibrado para o bloco todo.`, tone: "calm" }
        ]
      },
      poor: {
        label: "Deixar o craque livre e mandar o time todo para o ataque",
        approachTag: "Ignorar Scout",
        tacticsPatch: { markRival: "CLEAR", posture: "offensive" },
        coachLine: `Nem esquentem com quem tem a bola, deixem ele solto.`,
        reactions: [
          { idx: 0, text: `Estudamos o cara à toa então...`, tone: "tense" }
        ]
      }
    }, ctx)
  ),

  makeChatTpl(
    "tac_choose_343_blitz",
    "TATICA_RIVAL",
    "Blitz Para Vencer Cedo",
    [
      { pred: (a) => a.role === "FW", role: "FW" },
      { pred: (a) => a.role === "MF", role: "MF" },
      { pred: (a) => a.role === "FW" || a.role === "DF", role: "DF" }
    ],
    (actors, ctx) => [
      mkSpontaneousMsg(actors, 0, `Contra ${ctx.oppName}, se entrarmos já mordendo com 3 atacantes e 4 meias empurrando, matamos o jogo antes do intervalo!`, "idea"),
      mkSpontaneousMsg(actors, 1, `Um 3-4-3 Relâmpago?! Vai ter gente entrando na área por todo lado!`, "hype"),
      mkSpontaneousMsg(actors, 2, `Só garante que todo mundo pressione quando perder a bola!`, "normal")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Mudar para 3-4-3 Relâmpago + Estilo Vertical para atropelar desde o início!",
        approachTag: "Blitz 3-4-3",
        tacticsPatch: { formation: "3-4-3", style: "vertical", posture: "offensive" },
        coachLine: `Formação 3-4-3 Relâmpago + Estilo Vertical! Entramos para massacrar o campo adversário!`,
        reactions: [
          { idx: 0, text: `FORMAÇÃO RELÂMPAGO ATIVADA!!`, tone: "hype" },
          { idx: 1, text: `Ataque em massa e posse rápida!`, tone: "hype" }
        ]
      },
      good: {
        label: "Subir só a postura para Avançado mantendo a formação atual",
        approachTag: "Avançar Linha",
        tacticsPatch: { posture: "offensive" },
        coachLine: `Mantemos a base mas avançamos a postura do elenco.`,
        reactions: [
          { idx: 2, text: `Preserva a segurança atrás e agride bem!`, tone: "calm" }
        ]
      },
      poor: {
        label: "Desligar o ataque e jogar no Esforço Baixo recuado",
        approachTag: "Recuar Blitz",
        tacticsPatch: { posture: "defensive", intensity: "low" },
        coachLine: `Esqueçam ataque cedo, fica todo mundo atrás segurando 0x0.`,
        reactions: [
          { idx: 0, text: `Sem ousadia não assustamos ninguém...`, tone: "tense" }
        ]
      }
    })
  ),

  makeChatTpl(
    "tac_switch_wings_vs_343",
    "TATICA_RIVAL",
    "Flanco Descoberto",
    [
      { pred: (a) => a.role === "MF", role: "MF" },
      { pred: (a) => a.role === "FW", role: "FW" }
    ],
    (actors, ctx) => [
      mkSpontaneousMsg(actors, 0, `Os laterais de ${ctx.oppName} sobem demais para o ataque e deixam uma avenida vazia nos cantos!`, "idea"),
      mkSpontaneousMsg(actors, 1, `Se concentrarmos os passes pelas Pontas assim que roubarmos a bola, fico mano a mano com o goleiro!`, "hype")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Ajustar Corredor: Pontas + Estilo Vertical para explorar as alas abertas!",
        approachTag: "Explorar Alas",
        tacticsPatch: { lane: "wings", style: "vertical" },
        coachLine: `Leitura cirúrgica! Ataque pelas Pontas + Vertical para castigar os corredores vazios!`,
        reactions: [
          { idx: 0, text: `Cada roubada já vira inversão longa para o canto!`, tone: "hype" },
          { idx: 1, text: `Eles vão correr atrás de poeira na linha lateral!`, tone: "hype" }
        ]
      },
      good: {
        label: "Deixar corredor Livre para alternar entre centro e pontas",
        approachTag: "Corredor Livre",
        tacticsPatch: { lane: "balanced" },
        coachLine: `Sem forçar só a ponta, escolham o lado que tiver mais espaço.`,
        reactions: [
          { idx: 0, text: `Fica bem imprevisível também.`, tone: "calm" }
        ]
      },
      poor: {
        label: "Afunilar pelo Meio onde eles colocam três marcadores",
        approachTag: "Ir no Muro",
        tacticsPatch: { lane: "center" },
        coachLine: `Não interessa se a ponta está livre, só passem pelo meio congestionado.`,
        reactions: [
          { idx: 1, text: `Vamos bater direto na parede deles...`, tone: "tense" }
        ]
      }
    })
  ),

  makeChatTpl(
    "tac_high_press_trap",
    "TATICA_RIVAL",
    "Saída Lenta do Goleiro Rival",
    [
      { pred: (a) => a.role === "FW", role: "FW" },
      { pred: (a) => a.role === "MF", role: "MF" },
      { pred: (a) => a.role === "DF", role: "DF" }
    ],
    (actors, ctx) => [
      mkSpontaneousMsg(actors, 0, `Notei que o goleiro de ${ctx.oppName} demora para decidir quando aperta a marcação na entrada da área!`, "idea"),
      mkSpontaneousMsg(actors, 1, `Se subirmos o bloco na Pressão Relâmpago, roubamos a bola já perto do gol deles!`, "hype"),
      mkSpontaneousMsg(actors, 2, `Aí eu só fico vigiando o lançamento longo caso tentem escapar pelo alto.`, "calm")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Armar Pressão Relâmpago com Postura Avançada para sufocar na área deles!",
        approachTag: "Pressão Alta",
        tacticsPatch: { hissatsuTactic: "lightning_press", posture: "offensive" },
        coachLine: `Pressão Relâmpago + Postura Avançada! Sufocam a saída curta deles até forçar erro na cara do gol!`,
        reactions: [
          { idx: 0, text: `Vou morar na frente da área deles roubando saída!!`, tone: "hype" },
          { idx: 1, text: `Nenhuma saída limpa para o adversário hoje!`, tone: "hype" }
        ]
      },
      good: {
        label: "Pressionar só no meio-campo com postura equilibrada",
        approachTag: "Bloco Médio",
        tacticsPatch: { posture: "balanced" },
        coachLine: `Esperem passar do círculo central para fechar os passes com mais segurança.`,
        reactions: [
          { idx: 2, text: `Protege melhor nossas costas assim.`, tone: "calm" }
        ]
      },
      poor: {
        label: "Baixar tudo no próprio campo deixando eles saírem andando",
        approachTag: "Dar Espaço",
        tacticsPatch: { posture: "defensive", intensity: "low" },
        coachLine: `Deixem o goleiro deles sair jogando tranquilo sem apertar ninguém.`,
        reactions: [
          { idx: 0, text: `Desperdiçamos o melhor ponto fraco que achamos...`, tone: "tense" }
        ]
      }
    })
  ),

  makeChatTpl(
    "tac_ace_playmaker_shift",
    "TATICA_RIVAL",
    "Maestro Camisa 10",
    [
      { pred: (a) => a.archetype === "STRATEGIST" || a.role === "MF", role: "MF" },
      { pred: (a) => a.role === "FW", role: "FW" }
    ],
    (actors, ctx) => [
      mkSpontaneousMsg(actors, 1, `Contra a linha baixa de ${ctx.oppName}, precisamos de alguém centralizando as bolas perigosas com precisão cirúrgica!`, "idea"),
      mkSpontaneousMsg(
        actors,
        0,
        actors[0].sigMoveCat === "SH"
          ? `Se passar pelo meu pé na armação ou no chute decisivo com ${actors[0].sigMove}, eu abro a defesa deles!`
          : `Se passar pelo meu pé na armação com ${actors[0].ofMove || actors[0].sigMove}, eu desmonto a defesa deles pro ataque finalizar!`,
        "hype"
      )
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: `Dar a Camisa 10 para o ${actors[0].name} e focar estilo Posse pelo Meio!`,
        approachTag: "Camisa 10 Maestro",
        tacticsPatch: { aceActorIdx: 0, style: "possession", lane: "center" },
        coachLine: `${actors[0].name} vira nossa Referência Camisa 10 com Posse pelo Meio! Todo mundo gira em torno da visão dele!`,
        reactions: [
          { idx: 0, text: `Deixa comigo! Vou desmontar a retranca deles passe por passe!`, tone: "hype" },
          { idx: 1, text: `E eu só espero o espaço abrir para fuzilar!`, tone: "hype" }
        ]
      },
      good: {
        label: "Manter Camisa 10 automático para o time decidir em campo",
        approachTag: "Sem Fixar 10",
        tacticsPatch: { aceActorIdx: "CLEAR" },
        coachLine: `Cada lance pede um protagonista, mantemos o Camisa 10 aberto.`,
        reactions: [
          { idx: 1, text: `Boa flexibilidade.`, tone: "calm" }
        ]
      },
      poor: {
        label: "Mudar para Vertical cego sem armação pelo meio",
        approachTag: "Sem Armação",
        tacticsPatch: { style: "vertical", aceActorIdx: "CLEAR" },
        coachLine: `Não precisa de armador contra retranca, só chuta para frente.`,
        reactions: [
          { idx: 0, text: `Contra defesa fechada chutão cego nunca passa...`, tone: "tense" }
        ]
      }
    })
  ),

  makeChatTpl(
    "tac_elem_disadvantage_plan",
    "TATICA_RIVAL",
    "Cuidado Elemental no Duelo",
    [
      { pred: (a) => a.role === "FW", role: "FW" },
      { pred: (a) => a.role === "MF", role: "MF" }
    ],
    (actors, ctx) => [
      mkSpontaneousMsg(actors, 0, `Olhei a escalação de ${ctx.oppName}: o goleiro deles tem elemento chato para o meu chute individual!`, "normal"),
      mkSpontaneousMsg(actors, 1, `Fácil! Se você bater de frente em desvantagem, rola a bola para o companheiro com elemento favorável empurrar!`, "idea")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Instruir estilo Posse para rodar a bola até achar o melhor ângulo/elemento!",
        approachTag: "Escolha Inteligente",
        tacticsPatch: { style: "possession" },
        coachLine: `Estilo Posse ativo! Não forcem duelo desfavorável, toquem para o lado que tiver vantagem elemental!`,
        reactions: [
          { idx: 0, text: `Inteligente demais! Se fecharem com vantagem elemental em mim, eu assisto o colega!`, tone: "hype" },
          { idx: 1, text: `Chance de gol sobe absurdo assim!`, tone: "calm" }
        ]
      },
      good: {
        label: "Usar estilo Instinto para cada um ler na hora do lance",
        approachTag: "Leitura Livre",
        tacticsPatch: { style: "free" },
        coachLine: `Confio no instinto de vocês para decidir entre chutar ou tocar.`,
        reactions: [
          { idx: 0, text: `Certo, olho aberto na área.`, tone: "calm" }
        ]
      },
      poor: {
        label: "Mandar chutar de cara mesmo em total desvantagem elemental",
        approachTag: "Teimosia",
        tacticsPatch: { style: "vertical" },
        coachLine: `Não interessa elemento, pegou a bola, chuta direto mesmo na desvantagem.`,
        reactions: [
          { idx: 0, text: `O goleiro deles vai agradecer...`, tone: "tense" }
        ]
      }
    })
  ),

  makeChatTpl(
    "tac_set_piece_captain",
    "TATICA_RIVAL",
    "Voz de Comando em Campo",
    [
      { pred: (a) => a.archetype === "STRATEGIST" || a.role === "MF", role: "MF" },
      { pred: (a) => a.role === "DF", role: "DF" }
    ],
    (actors, ctx) => [
      mkSpontaneousMsg(actors, 1, `Contra ${ctx.oppName}, se sairmos atrás no placar ou entrar na prorrogação, quem segura a ansiedade do elenco?`, "normal"),
      mkSpontaneousMsg(actors, 0, `Precisamos do Capitão falando direto perto de quem arma e recebe cada passe decisivo!`, "idea")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: `Entregar a faixa ao Estrategista ${actors[0].name} e ativar Harmonia da Raimon!`,
        approachTag: "Capitão Maestro",
        tacticsPatch: { captainActorIdx: 0, hissatsuTactic: "raimon_harmony" },
        coachLine: `${actors[0].name} comanda com a cabeça fria e Harmonia da Raimon segura a calma nos momentos quentes!`,
        reactions: [
          { idx: 0, text: `Cada passe meu vai sair com precisão e confiança para o elenco!`, tone: "hype" },
          { idx: 1, text: `Com o maestro com a faixa, ninguém perde a cabeça!`, tone: "calm" }
        ]
      },
      good: {
        label: `Dar a faixa ao Guerreiro ${actors[1].name} pela força defensiva`,
        approachTag: "Capitão Guerreiro",
        tacticsPatch: { captainActorIdx: 1 },
        coachLine: `${actors[1].name} assume a braçadeira para blindar nossa zaga nos minutos finais.`,
        reactions: [
          { idx: 1, text: `Não passará nada na reta final!`, tone: "hype" }
        ]
      },
      poor: {
        label: "Dizer que Capitão não faz diferença nenhuma na partida",
        approachTag: "Descartar Aura",
        coachLine: `Qualquer um veste a faixa, não serve para nada mesmo.`,
        reactions: [
          { idx: 0, text: `Aura do Capitão literalmente puxa o time nos momentos críticos, professor...`, tone: "tense" }
        ]
      }
    })
  ),

  makeChatTpl(
    "tac_box_overload_433",
    "TATICA_RIVAL",
    "Invasão da Grande Área",
    [
      { pred: (a) => a.role === "FW", role: "FW" },
      { pred: (a) => a.role === "MF", role: "MF" }
    ],
    (actors, ctx) => [
      mkSpontaneousMsg(actors, 0, `A área de ${ctx.oppName} sempre fica vazia quando os meias empurram a marcação! Se entrarmos em mais gente...`, "idea"),
      mkSpontaneousMsg(actors, 1, `Um 4-3-3 bem aberto pelas alas cria duas opções livres de tap-in por ataque!`, "hype")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Mudar para 4-3-3 e atacar pelas Pontas!",
        approachTag: "4-3-3 Pontas",
        tacticsPatch: { formation: "4-3-3", lane: "wings" },
        coachLine: `Vamos de 4-3-3 com ataque pelas Pontas, inundem a área adversária!`,
        reactions: [
          { idx: 0, text: `Bola na área não vai faltar hoje!!`, tone: "hype" },
          { idx: 1, text: `Munição garantida pelos dois lados!`, tone: "calm" }
        ]
      },
      good: {
        label: "Manter 4-4-2 com posse equilibrada",
        approachTag: "Base 4-4-2",
        tacticsPatch: { formation: "4-4-2" },
        coachLine: `4-4-2 dá duas referências na frente sem abrir o meio.`,
        reactions: [
          { idx: 0, text: `Sólido também!`, tone: "calm" }
        ]
      },
      poor: {
        label: "Recuar todos para defender 90 minutos",
        approachTag: "Medo de Atacar",
        tacticsPatch: { posture: "defensive", lane: "balanced" },
        coachLine: `Fiquem longe da área deles.`,
        reactions: [
          { idx: 0, text: `Aí não fazemos gol nunca...`, tone: "tense" }
        ]
      }
    })
  ),

  makeChatTpl(
    "tac_energy_conservation",
    "TATICA_RIVAL",
    "Reserva de Energia Inteligente",
    [
      { pred: (a) => a.role === "MF", role: "MF" },
      { pred: (a) => a.role === "DF", role: "DF" },
      { pred: (a) => a.role === "FW", role: "FW" }
    ],
    (actors, ctx) => [
      mkSpontaneousMsg(actors, 0, `Pessoal, a gente precisa dosar o fôlego antes de enfrentar ${ctx.oppName}. Se queimarmos tudo no 1º tempo, o 2º vira pesadelo.`, "normal"),
      mkSpontaneousMsg(actors, 1, `Com Esforço Médio + estilo Posse, a gente cansa bem menos e usa técnica só na hora certa!`, "idea"),
      mkSpontaneousMsg(actors, 2, `Apoio! Quero perna inteira no fim do jogo para decidir!`, "calm")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Configurar Esforço Médio + Estilo Posse para administrar o fôlego e passes!",
        approachTag: "Controle + Posse",
        tacticsPatch: { intensity: "medium", style: "possession" },
        coachLine: `Perfeito! Esforço Médio com Posse, o time controla a bola e guarda fôlego para os momentos agudos!`,
        reactions: [
          { idx: 0, text: `Leitura madura de elenco campeão!`, tone: "hype" },
          { idx: 2, text: `Com perna inteira aos 80' ninguém me segura!`, tone: "hype" }
        ]
      },
      good: {
        label: "Colocar Esforço Baixo só para poupar no começo",
        approachTag: "Esforço Baixo",
        tacticsPatch: { intensity: "low" },
        coachLine: `Vamos com Esforço Baixo e subir depois se precisar.`,
        reactions: [
          { idx: 1, text: `Bem econômico!`, tone: "calm" }
        ]
      },
      poor: {
        label: "Mandar Esforço Alto sem posse para gastar toda bateria rápido",
        approachTag: "Queimar Fôlego",
        tacticsPatch: { intensity: "high", style: "vertical" },
        coachLine: `Gasta tudo em 20 minutos mesmo se estiver cansado!`,
        reactions: [
          { idx: 2, text: `No intervalo já estaremos mortos...`, tone: "tense" }
        ]
      }
    })
  ),

  makeChatTpl(
    "tac_aerial_sky_switch",
    "TATICA_RIVAL",
    "Bloqueio no Chão",
    [
      { pred: (a) => a.role === "DF", role: "DF" },
      { pred: (a) => a.role === "MF", role: "MF" },
      { pred: (a) => a.role === "FW", role: "FW" }
    ],
    (actors, ctx) => [
      mkSpontaneousMsg(actors, 1, `Os volantes de ${ctx.oppName} fecham muito bem o meio no chão. Passe curto ali está perigoso.`, "normal"),
      mkSpontaneousMsg(actors, 0, `Quando eu roubar com ${actors[0].dfMove}, posso pular o meio-campo lançando por cima para o ${actors[2].name}!`, "idea"),
      mkSpontaneousMsg(actors, 2, `Se ligarmos Rota do Céu, esses lançamentos por cima chegam limpinhos!!`, "hype")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Ativar Tática Especial Rota do Céu + estilo Vertical para furar por cima!",
        approachTag: "Rota do Céu",
        tacticsPatch: { hissatsuTactic: "route_of_sky", style: "vertical" },
        coachLine: `Rota do Céu na agulha! Pula a pressão do meio com bolas aéreas girando direto para o ataque!`,
        reactions: [
          { idx: 1, text: `Que atalho inteligente para o gol!`, tone: "hype" },
          { idx: 2, text: `Vou voar atrás desses lançamentos!!`, tone: "hype" }
        ]
      },
      good: {
        label: "Alternar entre chão e lançamento livremente",
        approachTag: "Instinto",
        tacticsPatch: { style: "free" },
        coachLine: `Joguem por instinto conforme o marcador der espaço.`,
        reactions: [
          { idx: 1, text: `Natural e variado!`, tone: "calm" }
        ]
      },
      poor: {
        label: "Forçar toque curto justamente onde estão os volantes deles",
        approachTag: "Teimar no Meio",
        tacticsPatch: { lane: "center", style: "possession" },
        coachLine: `Não chutem longo jamais, entrem driblando no bolo deles.`,
        reactions: [
          { idx: 0, text: `Perigo enorme de tomar contra-ataque ali...`, tone: "tense" }
        ]
      }
    })
  ),

  // ===================== RESENHA & VESTIÁRIO (+8 = 13) =====================
  makeChatTpl(
    "banter_goal_celebration",
    "RESENHA",
    "Enquete da Comemoração",
    [
      { pred: (a) => a.role === "FW", role: "FW" },
      { pred: (a) => a.role === "MF", role: "MF" },
      { pred: (a) => a.role === "DF", role: "DF" }
    ],
    (actors, ctx) => [
      mkSpontaneousMsg(actors, 0, `Se eu marcar gol hoje contra ${ctx.oppName}, qual comemoração mando na câmera: giro relâmpago ou corrida abraçando o banco?!`, "banter"),
      mkSpontaneousMsg(actors, 1, `Giro relâmpago!! Mas só se você me der créditos pela assistência depois na entrevista!`, "banter"),
      mkSpontaneousMsg(actors, 2, `Se ganharmos sem sofrer gol eu até faço o mortal lá atrás junto!`, "banter")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Votar na corrida com o elenco inteiro, vitória é de todo o grupo!",
        approachTag: "União do Time",
        coachLine: `Corre abraçando o time todo! Gol aqui nasce da zaga até a finalização, clima leve demais!`,
        reactions: [
          { idx: 0, text: `FECHADO!! Time inteiro comemorando na bandeirinha!`, tone: "hype" },
          { idx: 2, text: `Melhor grupo que já joguei!!`, tone: "hype" }
        ]
      },
      good: {
        label: "Autorizar qualquer comemoração depois que o 2º gol sair",
        approachTag: "Pé no Chão",
        coachLine: `Faz o que quiser quando abrirmos 2 gols de vantagem!`,
        reactions: [
          { idx: 0, text: `Combinado, professor, foco em marcar dois gols rápido!`, tone: "banter" }
        ]
      },
      poor: {
        label: "Proibir comemoração em gol por achar perda de postura",
        approachTag: "Sem Graça",
        coachLine: `Ninguém comemora nada, fez gol volta sério para o meio.`,
        reactions: [
          { idx: 0, text: `Ué, tirou a alegria do futebol...`, tone: "tense" }
        ]
      }
    })
  ),

  makeChatTpl(
    "banter_pingpong_tourney",
    "RESENHA",
    "Torneio de Tênis de Mesa",
    [
      { pred: (a) => a.role === "GK", role: "GK" },
      { pred: (a) => a.role === "DF", role: "DF" },
      { pred: (a) => a.role === "FW", role: "FW" }
    ],
    (actors) => [
      mkSpontaneousMsg(actors, 0, `Invicto na mesa do clube há 5 jogos!! Reflexo de goleiro até na raquete é outro nível!`, "banter"),
      mkSpontaneousMsg(actors, 2, `Só ganhou porque eu ainda não entrei na chave! Daqui a pouco eu te amasso igual na finalização!`, "banter"),
      mkSpontaneousMsg(actors, 1, `Estou organizando a tabela aqui. Técnico, entra no desafio também?`, "banter")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Entrar numa partida relâmpago para soltar os reflexos e descansar a mente!",
        approachTag: "Descontrair",
        coachLine: `Bora uma melhor de 3 rápida! Tira toda a tensão pré-jogo e ainda afia o tempo de reação!`,
        reactions: [
          { idx: 0, text: `TREINADOR DANDO SHOW NO VIDEOGAME!! HAHAHA!`, tone: "banter" },
          { idx: 2, text: `Vestiário leve e sem estresse nenhum para o jogo!`, tone: "hype" }
        ]
      },
      good: {
        label: "Assistir 5 minutinhos e mandar irem descansar",
        approachTag: "Moderação",
        coachLine: `Só mais um set e depois descanso total para o jogo.`,
        reactions: [
          { idx: 1, text: `Fechado, chefe!`, tone: "calm" }
        ]
      },
      poor: {
        label: "Confiscar a mesa e dar sermão na frente de todo mundo",
        approachTag: "Severidade",
        coachLine: `Proibido jogos recreativos no clube! Vão encarar a parede e pensar tática.`,
        reactions: [
          { idx: 0, text: `Poxa... a gente estava super leve...`, tone: "tense" }
        ]
      }
    })
  ),

  makeChatTpl(
    "banter_superstition_socks",
    "RESENHA",
    "Meião da Sorte",
    [
      { pred: (a) => a.role === "FW", role: "FW" },
      { pred: (a) => a.role === "MF", role: "MF" }
    ],
    (actors, ctx) => [
      mkSpontaneousMsg(actors, 0, `Juro para você: toda vez que eu coloco primeiro a chuteira direita antes de pegar ${ctx.oppName}, eu guardo gol!`, "banter"),
      mkSpontaneousMsg(actors, 1, `Que superstição boba... mas olha que semana passada funcionou mesmo!`, "banter")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Entrar na brincadeira e reforçar que a maior sorte é o entrosamento deles!",
        approachTag: "Bom Humor",
        coachLine: `Calça a direita, respira fundo e entra sorrindo, com a química de vocês a sorte sempre cai para o nosso lado!`,
        reactions: [
          { idx: 0, text: `Haha! Confiança no máximo agora!!`, tone: "hype" },
          { idx: 1, text: `Vestiário feliz joga muito melhor!`, tone: "banter" }
        ]
      },
      good: {
        label: "Rir e lembrar que o treino vale mais que amuleto",
        approachTag: "Realismo",
        coachLine: `Pode usar seu ritual, desde que mantenha o foco no passe.`,
        reactions: [
          { idx: 0, text: `Sempre!`, tone: "calm" }
        ]
      },
      poor: {
        label: "Zombar falando que quem precisa de superstição é jogador fraco",
        approachTag: "Sarcasmo",
        coachLine: `Coisa de atleta inseguro acreditar nessas baboseiras.`,
        reactions: [
          { idx: 0, text: `Ei... era só brincadeira para descontrair...`, tone: "tense" }
        ]
      }
    })
  ),

  makeChatTpl(
    "banter_crossbar_challenge",
    "RESENHA",
    "Desafio do Travessão",
    [
      { pred: (a) => a.role === "FW", role: "FW" },
      { pred: (a) => a.role === "MF", role: "MF" },
      { pred: (a) => a.role === "GK", role: "GK" }
    ],
    (actors) => [
      mkSpontaneousMsg(actors, 1, `Bate do meio-campo e acerta o travessão, ${actors[0].name}, duvido acertar de primeira!`, "banter"),
      mkSpontaneousMsg(actors, 0, `Olha a curva que ${typeof moveWithArticle === "function" ? moveWithArticle(actors[0].shMove) : actors[0].shMove} vai fazer no ar... só assiste!!`, "hype"),
      mkSpontaneousMsg(actors, 2, `Se acertar a trave eu pago o isotônico do grupo inteiro!`, "banter")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Autorizar 1 chute caprichado para calibrar o pé e animar o grupo!",
        approachTag: "Mira Afiada",
        coachLine: `Um chute só valendo! Calibra essa curva aí e anima o time inteiro!`,
        reactions: [
          { idx: 0, text: `*CLANG!!* NO ÂNGULO DO TRAVESSÃO!! VAI SEPARANDO O ISOTÔNICO!!`, tone: "hype" },
          { idx: 2, text: `NÃO ACREDITO QUE ACERTOU!! HAHAHA! CLIMA PERFEITO!!`, tone: "banter" }
        ]
      },
      good: {
        label: "Sugerir tentar mirando no ângulo do gol normal",
        approachTag: "Mira no Gol",
        coachLine: `Prefiro no fundo da rede do que na trave, capricha lá!`,
        reactions: [
          { idx: 0, text: `No ângulo baixo então, fácil!`, tone: "calm" }
        ]
      },
      poor: {
        label: "Dar bronca por chutarem na trave sem permissão",
        approachTag: "Brigar à Toa",
        coachLine: `Chega! Estão desperdiçando força atoa no campo.`,
        reactions: [
          { idx: 0, text: `Nossa... era só um chute de aquecimento...`, tone: "tense" }
        ]
      }
    })
  ),

  makeChatTpl(
    "banter_crowd_hype",
    "RESENHA",
    "Estádio Lotado Hoje",
    [
      { pred: (a) => a.role === "MF", role: "MF" },
      { pred: (a) => a.role === "FW", role: "FW" }
    ],
    (actors, ctx) => [
      mkSpontaneousMsg(actors, 0, `Espiei a arquibancada agora: está lotado para o duelo contra ${ctx.oppName}! Dá um frio bom na barriga!`, "banter"),
      mkSpontaneousMsg(actors, 1, `Adoro estádio cheio!! Quanto maior o barulho, mais bonito fica quando eu mando ${actors[1].shMove}!`, "hype")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Usar a energia da torcida como combustível leve, divirtam-se jogando!",
        approachTag: "Show no Estádio",
        coachLine: `O estádio veio ver espetáculo! Entrem leves, confiantes e mostrem o melhor futebol de vocês!`,
        reactions: [
          { idx: 0, text: `A arquibancada vai tremer hoje!!`, tone: "hype" },
          { idx: 1, text: `Vou fazer eles gritarem meu nome!`, tone: "hype" }
        ]
      },
      good: {
        label: "Pedir calma nos primeiros 5 minutos apesar do barulho",
        approachTag: "Começo Frio",
        coachLine: `Ignorem o barulho no começo e acertem os primeiros passes.`,
        reactions: [
          { idx: 0, text: `Certo, pés no chão logo cedo!`, tone: "calm" }
        ]
      },
      poor: {
        label: "Colocar medo falando que a torcida vai vaiar se errarem um passe",
        approachTag: "Pressão Negativa",
        coachLine: `Se errarem o primeiro passe essa multidão inteira cai matando em vocês.`,
        reactions: [
          { idx: 0, text: `Valeu por deixar todo mundo travado agora...`, tone: "tense" }
        ]
      }
    })
  ),

  makeChatTpl(
    "banter_sprint_race",
    "RESENHA",
    "Quem é o Mais Rápido?",
    [
      { pred: (a) => a.archetype === "PACE_LEADER" || a.role === "FW", role: "FW" },
      { pred: (a) => a.role === "DF" || a.role === "MF", role: "DF" }
    ],
    (actors) => [
      mkSpontaneousMsg(actors, 0, `Na corrida limpa de 30 metros não tem ninguém nesse elenco que me pegue! Nem tente apostar!`, "banter"),
      mkSpontaneousMsg(actors, 1, `Você corre muito sem bola, mas quando tenta passar por mim com ${actors[1].dfMove} eu fecho na antecipação!`, "banter")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Brincar que velocidade + antecipação juntas formam o time perfeito!",
        approachTag: "Sinergia de Ritmo",
        coachLine: `Um voando nas pontas e o outro cortando na cobertura: é por isso que somos duros de bater!`,
        reactions: [
          { idx: 0, text: `Verdade! Com essa arrancada e essa cobertura ninguém segura a gente!`, tone: "hype" },
          { idx: 1, text: `Clima leve e respeito puro!`, tone: "banter" }
        ]
      },
      good: {
        label: "Deixar o pique guardado só para os lances do jogo",
        approachTag: "Poupar Perna",
        coachLine: `Deixem para medir velocidade em arrancada nos lances reais da partida.`,
        reactions: [
          { idx: 0, text: `Economizando o gás para a primeira arrancada do jogo!`, tone: "calm" }
        ]
      },
      poor: {
        label: "Mandar correrem 10 voltas no campo para provar agora",
        approachTag: "Cansar Elenco",
        coachLine: `Deem 10 voltas correndo ao redor do estádio agora para eu ver quem ganha.`,
        reactions: [
          { idx: 1, text: `Morremos antes do apito inicial...`, tone: "tense" }
        ]
      }
    })
  ),

  makeChatTpl(
    "banter_chef_onigiri",
    "RESENHA",
    "Onigiri Pós-Treino",
    [
      { pred: (a) => a.role === "GK" || a.role === "DF", role: "GK" },
      { pred: (a) => a.role === "MF", role: "MF" },
      { pred: (a) => a.role === "FW", role: "FW" }
    ],
    (actors) => [
      mkSpontaneousMsg(actors, 0, `As gerentes mandaram bandeja dupla de onigiri recheado agora! Quem chegou primeiro já garantiu os melhores!`, "banter"),
      mkSpontaneousMsg(actors, 2, `GUARDA DOIS PARA MIM AÍ!! Depois desse treino eu comeria quatro fácil!!`, "banter"),
      mkSpontaneousMsg(actors, 1, `Nada recupera a vibe do grupo melhor que comida boa depois de ralar no campo!`, "praise")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Liberar pausa rápida para o lanche para todo mundo entrar leve e bem disposto!",
        approachTag: "Vibe Leve",
        coachLine: `Comam tranquilo e conversem, time bem alimentado e unido cansa metade em campo!`,
        reactions: [
          { idx: 2, text: `SALVOU DEMAIS TREINADOR!!`, tone: "hype" },
          { idx: 1, text: `Energia leve e elenco sorrindo!`, tone: "hype" }
        ]
      },
      good: {
        label: "Pedir para comerem leve para não pesar no estômago antes do jogo",
        approachTag: "Comer Leve",
        coachLine: `Um ou dois só agora, deixem a bandeja cheia para o pós-jogo!`,
        reactions: [
          { idx: 0, text: `Justo, haha! Guardei para depois da vitória!`, tone: "banter" }
        ]
      },
      poor: {
        label: "Tirar a bandeja e dizer que ninguém mereceu lanche",
        approachTag: "Cortar Pausa",
        coachLine: `Sem lanche antes da partida, voltem já para o banco!`,
        reactions: [
          { idx: 2, text: `Poxa... até o onigiri foi bloqueado hoje.`, tone: "tense" }
        ]
      }
    })
  ),

  makeChatTpl(
    "banter_captain_tactic_joke",
    "RESENHA",
    "Prancheta do Treinador",
    [
      { pred: (a) => a.archetype === "STRATEGIST" || a.role === "MF", role: "MF" },
      { pred: (a) => a.role === "FW", role: "FW" }
    ],
    (actors, ctx) => [
      mkSpontaneousMsg(actors, 0, `Se o técnico desenhar mais uma seta na prancheta contra ${ctx.oppName}, vai parecer um mapa do tesouro!`, "banter"),
      mkSpontaneousMsg(actors, 1, `O importante é a última seta apontar para o fundo da rede de ${ctx.oppName}!`, "hype")
    ],
    (actors) => buildShuffledChatChoices(actors, {
      great: {
        label: "Rir junto e dizer que o tesouro é o troféu na mão deles!",
        approachTag: "Humor & Foco",
        coachLine: `O X no mapa marca exatamente onde vocês levantam a taça! Joguem leves e soltos!`,
        reactions: [
          { idx: 0, text: `Haha! Agora entendi o mapa inteiro!`, tone: "hype" },
          { idx: 1, text: `Bora buscar esse tesouro então!!`, tone: "hype" }
        ]
      },
      good: {
        label: "Resumir em uma única instrução simples",
        approachTag: "Simplicidade",
        coachLine: `Só lembrem: toquem rápido e finalizem com convicção!`,
        reactions: [
          { idx: 1, text: `Direto ao ponto, gostei!`, tone: "calm" }
        ]
      },
      poor: {
        label: "Ficar ofendido com a brincadeira e passar 20 slides extras",
        approachTag: "Levar a Mal",
        coachLine: `Acham engraçado? Agora vão ver mais vinte diagramas táticos!`,
        reactions: [
          { idx: 0, text: `Opa... a brincadeira saiu caro hoje, haha.`, tone: "tense" }
        ]
      }
    })
  )
];

function mkAutoChatTemplate(cfg) {
  const catMeta = {
    RAIVA: { label: "Desentendimento", icon: "💢", badge: "is-tense" },
    CRIAR_TECNICA: { label: "Inovação", icon: "⚡", badge: "is-idea" },
    ELOGIO: { label: "Sintonia", icon: "🤝", badge: "is-warm" },
    TATICA_RIVAL: { label: "Análise", icon: "📋", badge: "is-neutral" },
    RESENHA: { label: "Achado / Resenha", icon: "🎁", badge: "is-warm" }
  }[cfg.category] || { label: "Vestiário", icon: "💬", badge: "is-neutral" };
  return {
    id: cfg.id,
    contextTrigger: cfg.contextTrigger || null,
    interactionMode: "AUTO_COMPLETE",
    category: cfg.category,
    categoryLabel: cfg.categoryLabel || catMeta.label,
    categoryIcon: cfg.categoryIcon || catMeta.icon,
    badgeClass: cfg.badgeClass || catMeta.badge,
    title: cfg.title,
    pickActors: (actors, t) => pickChatActorsByPredicates(actors, cfg.actorSpecs, t),
    buildDialogue: (a, ctx) => cfg.dialogue(a, ctx).map((m) => mkSpontaneousMsg(a, m.idx, m.text, m.tone || "normal", m.quote ? { quote: m.quote } : {})),
    buildChoices: () => [],
    buildAutoOutcome: (a, ctx) => cfg.outcome(a, ctx)
  };
}

function mkDilemmaChatTemplate(cfg) {
  const catMeta = {
    RAIVA: { label: "Desentendimento", icon: "💢", badge: "is-tense" },
    CRIAR_TECNICA: { label: "Debate Técnico", icon: "⚡", badge: "is-idea" },
    ELOGIO: { label: "Liderança", icon: "⚖️", badge: "is-warm" },
    TATICA_RIVAL: { label: "Dilema Tático", icon: "📋", badge: "is-neutral" },
    RESENHA: { label: "Vestiário", icon: "⚖️", badge: "is-neutral" }
  }[cfg.category] || { label: "Dilema", icon: "⚖️", badge: "is-neutral" };
  return {
    id: cfg.id,
    contextTrigger: cfg.contextTrigger || null,
    interactionMode: "DILEMMA",
    category: cfg.category,
    categoryLabel: cfg.categoryLabel || catMeta.label,
    categoryIcon: cfg.categoryIcon || catMeta.icon,
    badgeClass: cfg.badgeClass || catMeta.badge,
    title: cfg.title,
    pickActors: (actors, t) => pickChatActorsByPredicates(actors, cfg.actorSpecs, t),
    buildDialogue: (a, ctx) => cfg.dialogue(a, ctx).map((m) => mkSpontaneousMsg(a, m.idx, m.text, m.tone || "normal", m.quote ? { quote: m.quote } : {})),
    buildChoices: (a, ctx) => {
      const list = cfg.options(a, ctx).map((opt, oIdx) => ({
        id: opt.id ?? oIdx,
        label: typeof cleanInaZapLabel === "function" ? cleanInaZapLabel(opt.label) : opt.label,
        approachTag: opt.approachTag || (opt.quality === "IGNORE_SILENT" ? "Não se meter" : "Escolha"),
        configTag: opt.tacticsPatch ? describeChatTacticsPatch(opt.tacticsPatch, a, ctx) : "",
        tacticsPatch: opt.tacticsPatch || null,
        questSpec: opt.questSpec || null,
        openFormationModal: Boolean(opt.openFormationModal),
        quality: opt.quality || "TRADEOFF",
        customEffects: opt.effects || {},
        coachLine: opt.coachLine || "",
        reactions: (opt.reactions || []).map((r) => mkSpontaneousMsg(a, r.idx, r.text, r.tone || "normal", r.quote ? { quote: r.quote } : {}))
      }));
      // Mantém opção de silêncio por último se existir, embaralhando as demais
      const silentOpts = list.filter((x) => x.quality === "IGNORE_SILENT");
      const activeOpts = list.filter((x) => x.quality !== "IGNORE_SILENT");
      for (let i = activeOpts.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [activeOpts[i], activeOpts[j]] = [activeOpts[j], activeOpts[i]];
      }
      return [...activeOpts, ...silentOpts];
    }
  };
}

SPONTANEOUS_CHAT_TEMPLATES.push(
  // ===== 16 CONVERSAS COMPLETAS AUTOMÁTICAS (SEM PRECISAR DE RESPOSTA) =====
  mkAutoChatTemplate({
    id: "auto_found_boots_river",
    category: "RESENHA",
    categoryIcon: "🎁",
    title: "Achado na Margem do Rio",
    actorSpecs: [{ role: "FW" }, { role: "MF" }],
    dialogue: (a) => [
      { idx: 0, text: `Ei ${a[1].name}, olha o que estava numa caixa esquecida perto da arquibancada do campinho!` },
      { idx: 1, text: `Mentira... isso é um par de Chuteiras do Relâmpago novinho?! Perguntei para o zelador e ele disse que deixaram de doação para o clube!`, tone: "hype" },
      { idx: 0, text: `Ficou do meu tamanho certinho! Sente só a leveza disso no arranque.`, tone: "hype" },
      { idx: 1, text: `Agora ninguém te alcança na corrida. Bora estrear no próximo jogo!`, quote: { speakerName: a[0].name, text: "Ficou do meu tamanho certinho!" } }
    ],
    outcome: (a) => ({
      kind: "FOUND_ITEM",
      itemId: "shoes_thunder",
      targetActorIdx: 0,
      headline: `🎁 ${a[0].name} encontrou um equipamento!`,
      note: "Acharam chuteiras novas na Margem do Rio",
      affPts: 14,
      chemDelta: 1
    })
  }),
  mkAutoChatTemplate({
    id: "auto_found_gloves_locker",
    category: "RESENHA",
    categoryIcon: "🧤",
    title: "Armário Antigo do Clube",
    actorSpecs: [{ role: "GK" }, { role: "DF" }],
    dialogue: (a) => [
      { idx: 1, text: `${a[0].name}, fui limpar o fundo do armário de materiais e achei uma maleta antiga da Raimon.` },
      { idx: 0, text: `O que tinha dentro?! Não me diga que são aquelas luvas reforçadas que o pessoal comentava!`, tone: "hype" },
      { idx: 1, text: `Exatamente! Estão intactas, só precisavam de uma limpeza. São suas, muralha.`, tone: "hype" },
      { idx: 0, text: `Caramba, valeu demais ${a[1].name}! Com essa aderência não passa nem vento!`, tone: "hype" }
    ],
    outcome: (a) => ({
      kind: "FOUND_ITEM",
      itemId: "glove_legend",
      targetActorIdx: 0,
      headline: `🧤 Relíquia encontrada no vestiário!`,
      note: `${a[1].name} encontrou luvas reforçadas para ${a[0].name}`,
      affPts: 16,
      chemDelta: 2
    })
  }),
  mkAutoChatTemplate({
    id: "auto_found_misanga_bag",
    category: "ELOGIO",
    categoryIcon: "🎁",
    title: "Surpresa na Mochila",
    actorSpecs: [{ role: "MF" }, { role: "DF" }, { role: "FW" }],
    dialogue: (a) => [
      { idx: 0, text: `Gente, quem colocou uma pulseira trançada com as cores do time dentro da minha chuteira?` },
      { idx: 1, text: `Fui eu e o ${a[2].name}! A gente viu que você estava puxando o ritmo todo dia e quis dar um amuleto de sorte.` },
      { idx: 2, text: `Usa no próximo jogo que o passe vai sair teleguiado, confia!`, tone: "hype" },
      { idx: 0, text: `Nossa, que incrível... valeu mesmo, pessoal! Agora eu corro o dobro por vocês!`, tone: "hype" }
    ],
    outcome: (a) => ({
      kind: "FOUND_ITEM",
      itemId: "misanga_friend",
      targetActorIdx: 0,
      headline: `🎁 Presente entre companheiros!`,
      note: `${a[0].name} recebeu um amuleto especial do grupo`,
      affPts: 20,
      chemDelta: 2
    })
  }),
  mkAutoChatTemplate({
    id: "auto_found_spike_training",
    category: "RESENHA",
    categoryIcon: "🛡️",
    title: "Equipamento Esquecido no Depósito",
    actorSpecs: [{ role: "DF" }, { role: "MF" }],
    dialogue: (a) => [
      { idx: 0, text: `Achei um par de caneleiras de bloqueio pesadas lá no depósito do ginásio.` },
      { idx: 1, text: `Sério? Essas travam qualquer dividida dura! Testa aí no treino.` },
      { idx: 0, text: `Testei agora num bote, nem senti o impacto. Vou levar para o jogo!`, tone: "hype" },
      { idx: 1, text: `Boa! Vai sobrar menos trabalho para o nosso goleiro.` }
    ],
    outcome: (a) => ({
      kind: "FOUND_ITEM",
      itemId: "spike_block",
      targetActorIdx: 0,
      headline: `🛡️ Equipamento defensivo recuperado!`,
      note: `${a[0].name} reforçou a proteção para os duelos`,
      affPts: 12,
      xpAmt: 20
    })
  }),
  mkAutoChatTemplate({
    id: "auto_found_armband_field",
    category: "ELOGIO",
    categoryIcon: "⭐",
    title: "Herança de Capitão",
    actorSpecs: [{ role: "MF" }, { role: "GK" }],
    dialogue: (a) => [
      { idx: 1, text: `${a[0].name}, o ex-treinador da escola passou aqui mais cedo e deixou essa braçadeira para alguém que organiza o time.` },
      { idx: 0, text: `Para mim? Mas tem tanta gente boa no elenco...` },
      { idx: 1, text: `Todo mundo te escuta quando o jogo aperta. Coloca no braço e puxa a fila!`, tone: "hype" },
      { idx: 0, text: `Fechado. Não vou decepcionar ninguém aqui.` }
    ],
    outcome: (a) => ({
      kind: "FOUND_ITEM",
      itemId: "captain_armband",
      targetActorIdx: 0,
      headline: `⭐ Item de liderança conquistado!`,
      note: `${a[0].name} ganhou respeito extra no vestiário`,
      affPts: 18,
      chemDelta: 2
    })
  }),
  mkAutoChatTemplate({
    id: "auto_found_legend_boots",
    category: "RESENHA",
    categoryIcon: "👟",
    title: "Encomenda Misteriosa",
    actorSpecs: [{ role: "FW" }, { role: "DF" }],
    dialogue: (a) => [
      { idx: 1, text: `Chegou uma caixa na portaria com o nome do nosso time e um bilhete: "Para o artilheiro que não desiste".` },
      { idx: 0, text: `Olha o acabamento dessas travas... é edição lendária! Quem mandou isso?`, tone: "hype" },
      { idx: 1, text: `Sem remetente, só um raio desenhado no papel. Bota no pé e faz gol para agradecer!`, tone: "hype" },
      { idx: 0, text: `Pode deixar comigo!`, tone: "hype" }
    ],
    outcome: (a) => ({
      kind: "FOUND_ITEM",
      itemId: "shoes_legend",
      targetActorIdx: 0,
      headline: `👟 Presente misterioso para o ataque!`,
      note: `${a[0].name} recebeu chuteiras de alto nível`,
      affPts: 14,
      pwrDelta: 6
    })
  }),
  mkAutoChatTemplate({
    id: "auto_found_visor_tactics",
    category: "RESENHA",
    categoryIcon: "👓",
    title: "Sala Tática Esquecida",
    actorSpecs: [{ role: "MF" }, { role: "DF" }],
    dialogue: (a) => [
      { idx: 1, text: `${a[0].name}, olha o estojo trancado que eu achei embaixo das pranchetas antigas do clube.` },
      { idx: 0, text: `Mentira! São Óculos Táticos do Estrategista originais, igual aos dos armadores veteranos!`, tone: "hype" },
      { idx: 1, text: `Bota pra treinar leitura de passe hoje mesmo! Vai sobrar espaço livre no meio.`, tone: "hype" },
      { idx: 0, text: `Com essa precisão extra contra a marcação rival, cada bola enfiada entra limpa!` }
    ],
    outcome: (a) => ({
      kind: "FOUND_ITEM",
      itemId: "tactical_visor",
      targetActorIdx: 0,
      headline: `👓 Achado tático na prancheta!`,
      note: `${a[0].name} equipou os Óculos Táticos`,
      affPts: 14,
      chemDelta: 2
    })
  }),
  mkAutoChatTemplate({
    id: "auto_found_keshin_charm",
    category: "ELOGIO",
    categoryIcon: "🌀",
    title: "Brilho na Torre de Aço",
    actorSpecs: [{ role: "FW" }, { role: "MF" }],
    dialogue: (a) => [
      { idx: 0, text: `Ei ${a[1].name}, olha esse pingente brilhando perto dos pneus da Torre de Aço!` },
      { idx: 1, text: `Caramba! É o Amuleto da Incorporação que os antigos campeões usavam nos treinos pesados!`, tone: "hype" },
      { idx: 0, text: `Senti uma pressão absurda só de segurar ele. Parece que a aura responde na hora!`, tone: "hype" },
      { idx: 1, text: `Leva pro jogo! Quando o duelo apertar, esse amuleto segura o fôlego inteiro.` }
    ],
    outcome: (a) => ({
      kind: "FOUND_ITEM",
      itemId: "keshin_charm",
      targetActorIdx: 0,
      headline: `🌀 Relíquia encontrada na Torre de Aço!`,
      note: `${a[0].name} ganhou o Amuleto da Incorporação`,
      affPts: 16,
      xpAmt: 20
    })
  }),
  mkAutoChatTemplate({
    id: "auto_coop_late_night",
    category: "CRIAR_TECNICA",
    categoryIcon: "⚡",
    title: "Virada de Noite no Campinho",
    actorSpecs: [{ role: "FW" }, { role: "MF" }],
    dialogue: (a) => [
      { idx: 0, text: `Ficamos até escurecer repetindo aquele passe com giro e... CARA, finalmente encaixou!` },
      { idx: 1, text: `Quando você girou no ar depois do meu toque por cima, a bola rasgou a rede de treino!`, tone: "hype" },
      { idx: 0, text: `A gente nem precisou pedir para o técnico, nasceu no instinto puro!`, tone: "hype" },
      { idx: 1, text: `Só guarda segredo até entrar em campo contra ${a[0].name ? "o próximo rival" : "eles"}!` }
    ],
    outcome: () => ({
      kind: "COOP_BREAKTHROUGH",
      headline: `⚡ Descoberta espontânea no campinho!`,
      note: "A dupla lapidou uma jogada combinada por conta própria",
      affPts: 24,
      xpAmt: 30,
      buffType: "COOP_SYNC"
    })
  }),
  mkAutoChatTemplate({
    id: "auto_coop_improvised_trio",
    category: "CRIAR_TECNICA",
    categoryIcon: "⚡",
    title: "Triangulação de Aquecimento",
    actorSpecs: [{ role: "FW" }, { role: "MF" }, { role: "DF" }],
    dialogue: (a) => [
      { idx: 2, text: `Vocês viram o que saiu agora no bobinho de aquecimento?!` },
      { idx: 1, text: `Eu dei de letra, você lançou por cima e o ${a[0].name} pegou de primeira sem deixar cair!`, tone: "hype" },
      { idx: 0, text: `Se a gente repetir essa sequência no jogo real, o goleiro deles nem vê a cor da bola!`, tone: "hype" },
      { idx: 2, text: `Bora batizar essa jogada de vez!` }
    ],
    outcome: () => ({
      kind: "COOP_BREAKTHROUGH",
      headline: `⚡ Trio em sintonia absurda!`,
      note: "Uma triangulação improvisada virou arma real do time",
      affPts: 22,
      chemDelta: 2,
      buffType: "COOP_SYNC"
    })
  }),
  mkAutoChatTemplate({
    id: "auto_coop_aerial_click",
    category: "CRIAR_TECNICA",
    categoryIcon: "✈️",
    title: "Tempo de Bola Perfeito",
    actorSpecs: [{ role: "MF" }, { role: "FW" }],
    dialogue: (a) => [
      { idx: 0, text: `Consegui pegar o tempo exato da sua passada na bola alta, ${a[1].name}.` },
      { idx: 1, text: `Percebi! Nos últimos três cruzamentos eu nem precisei frear, só ataquei a bola no ponto mais alto.`, tone: "hype" },
      { idx: 0, text: `Agora quando eu levantar a mão esquerda, já sabe que vai vir com efeito por cima do zagueiro.`, tone: "hype" },
      { idx: 1, text: `Combinado! Vai ser gol certo!` }
    ],
    outcome: () => ({
      kind: "COOP_BREAKTHROUGH",
      headline: `✈️ Conexão aérea afinada!`,
      note: "Passe por cima e finalização ficaram sincronizados",
      affPts: 20,
      xpAmt: 25,
      buffType: "COOP_SYNC"
    })
  }),
  mkAutoChatTemplate({
    id: "auto_drama_cold_shoulder",
    category: "RAIVA",
    categoryIcon: "💢",
    title: "Clima Pesado no Corredor",
    actorSpecs: [{ role: "FW", voices: ["HOTHEAD", "COLD_ACE", "DIVINE_PRIDE"] }, { role: "MF", voices: ["COLD_ACE", "REBEL_TROLL", "TACTICIAN"] }],
    dialogue: (a) => [
      { idx: 0, text: `Fala sério, ${a[1].name}, no último treino você segurou a bola 3 vezes comigo livre. Está de brincadeira?`, tone: "toxic" },
      { idx: 1, text: `Eu não toco para quem fica parado reclamando em vez de dar opção. Quer bola? Corre.`, tone: "toxic", quote: { speakerName: a[0].name, text: "você segurou a bola 3 vezes comigo livre" } },
      { idx: 0, text: `Beleza então. No jogo eu resolvo sozinho e você vê de longe.`, tone: "toxic" },
      { idx: 1, text: `Quero só ver.` }
    ],
    outcome: () => ({
      kind: "TENSION_FALLOUT",
      tone: "POOR",
      headline: `💢 Discussão sem acordo no vestiário`,
      note: "O clima esfriou, mas ambos entraram mordidos para provar valor",
      affPts: -10,
      chemDelta: -3,
      buffType: "BLOOD_FOCUS"
    })
  }),
  mkAutoChatTemplate({
    id: "auto_drama_steal_spotlight",
    category: "RAIVA",
    categoryIcon: "😤",
    title: "Ciúme da Entrevista",
    actorSpecs: [{ role: "FW", voices: ["DIVINE_PRIDE", "COLD_ACE", "REBEL_TROLL", "HOTHEAD"] }, { role: "DF", voices: ["HOTHEAD", "STOIC_WALL", "COLD_ACE"] }],
    dialogue: (a) => [
      { idx: 1, text: `Vi o jornal da escola hoje... você falou que "decidiu o jogo sozinho", ${a[0].name}. E a gente lá atrás se matando?`, tone: "toxic" },
      { idx: 0, text: `Ué, o repórter perguntou do gol! Não tenho culpa se ninguém pergunta de carrinho.`, tone: "toxic" },
      { idx: 1, text: `Tranquilo. Da próxima vez vamos ver se você faz gol sem a gente recuperar a bola.`, tone: "toxic" },
      { idx: 0, text: `Relaxa, vou fazer dois para ninguém ter dúvida.` }
    ],
    outcome: () => ({
      kind: "TENSION_FALLOUT",
      tone: "POOR",
      headline: `😤 Atrito de ego entre ataque e defesa`,
      note: "A sintonia caiu um pouco, mas o orgulho elevou o foco competitivo",
      affPts: -8,
      chemDelta: -2,
      pwrDelta: 10
    })
  }),
  mkAutoChatTemplate({
    id: "auto_drama_blamed_goal",
    category: "RAIVA",
    categoryIcon: "🔥",
    title: "Bate-Boca Pós-Treino",
    actorSpecs: [{ role: "GK" }, { role: "DF" }],
    dialogue: (a) => [
      { idx: 0, text: `${a[1].name}, se você abrir a barreira daquele jeito de novo no jogo real, a gente vai tomar goleada!`, tone: "toxic" },
      { idx: 1, text: `E se você gritasse antes em vez de reclamar depois que a bola entra, ajudava também!`, tone: "toxic" },
      { idx: 0, text: `Hmph... vou treinar reflexos sozinho então.`, tone: "toxic" },
      { idx: 1, text: `E eu vou rever o posicionamento. Mas pare de perder a calma no grupo.` }
    ],
    outcome: () => ({
      kind: "TENSION_FALLOUT",
      tone: "POOR",
      headline: `🔥 Cobrança áspera no setor defensivo`,
      note: "Saíram emburrados, mas revisaram os próprios erros no treino",
      affPts: -7,
      chemDelta: -2,
      xpAmt: 30
    })
  }),
  mkAutoChatTemplate({
    id: "auto_bond_ramen_night",
    category: "RESENHA",
    categoryIcon: "🍜",
    title: "Lámen Depois do Treino",
    actorSpecs: [{ role: "DF" }, { role: "MF" }, { role: "GK" }],
    dialogue: (a) => [
      { idx: 0, text: `Quem topa passar na barraca de lámen da estação antes de ir dormir? Eu pago o caldo extra!` },
      { idx: 2, text: `Estou dentro! Depois daquele treino puxado eu como duas tigelas fácil!`, tone: "hype" },
      { idx: 1, text: `Partiu! Só não deixa o ${a[2].name} pedir pimenta nível máximo igual semana passada.`, quote: { speakerName: a[2].name, text: "eu como duas tigelas fácil!" } },
      { idx: 2, text: `Aquela vez foi acidente tático!! 😂` }
    ],
    outcome: () => ({
      kind: "CHEMISTRY_BOND",
      headline: `🍜 Noite de lámen fortaleceu o grupo!`,
      note: "Voltaram descansados, rindo e muito mais entrosados",
      affPts: 24,
      chemDelta: 3,
      energyDelta: 5,
      buffType: "LIGHT_LOCKER"
    })
  }),
  mkAutoChatTemplate({
    id: "auto_bond_funny_blunder",
    category: "ELOGIO",
    categoryIcon: "😂",
    title: "Vídeo do Escorregão",
    actorSpecs: [{ role: "FW" }, { role: "GK" }],
    dialogue: (a) => [
      { idx: 1, text: `Pessoal, eu salvei o vídeo do ${a[0].name} tentando dar bicicleta e caindo sentado na lama!` },
      { idx: 0, text: `APAGA ISSO AGORA!! 😂 Pelo menos eu levantei e fiz o gol no rebote!`, tone: "hype" },
      { idx: 1, text: `Pior que foi! Esse teu espírito de nunca desistir contagia todo mundo aqui, sério mesmo.` },
      { idx: 0, text: `Valeu ${a[1].name}! Mas se vazar esse vídeo eu chuto 50 bombas no seu treino amanhã!` }
    ],
    outcome: () => ({
      kind: "CHEMISTRY_BOND",
      headline: `😂 Zoeira virou moral lá em cima!`,
      note: "O bom humor aliviou a pressão antes da partida",
      affPts: 22,
      chemDelta: 3,
      buffType: "MORALE_BOOST"
    })
  }),
  mkAutoChatTemplate({
    id: "auto_tactic_self_mark",
    category: "TATICA_RIVAL",
    categoryIcon: "🎯",
    title: "Marcação Cerrada no 10",
    actorSpecs: [{ role: "DF" }, { role: "MF" }],
    dialogue: (a, ctx) => [
      { idx: 1, text: `${a[0].name}, assisti dois jogos do ${ctx.oppName}. Quase todas as jogadas passam pelo ${ctx.rivalStar?.name || "camisa 10 deles"}.` },
      { idx: 0, text: `Reparei nisso também! Ele sempre corta para a perna boa antes de puxar a técnica.` },
      { idx: 1, text: `Se a gente grudar nele desde o apito inicial, o time deles trava inteiro.`, tone: "hype" },
      { idx: 0, text: `Fechado! Já anotei aqui: vou fazer sombra nele o jogo todo.` }
    ],
    outcome: (a, ctx) => ({
      kind: "SELF_TACTIC",
      headline: `🎯 Dupla fechou plano anti-${ctx.rivalStar?.name || "Rival"}!`,
      note: "Combinaram marcação especial por iniciativa própria",
      affPts: 16,
      tacticsPatch: { markRival: true },
      buffType: "RIVAL_READ"
    })
  }),
  mkAutoChatTemplate({
    id: "auto_secret_dawn_drill",
    category: "ELOGIO",
    categoryIcon: "🌅",
    title: "Treino às 5 da Manhã",
    actorSpecs: [{ role: "FW" }, { role: "MF" }],
    dialogue: (a) => [
      { idx: 0, text: `Achei que só eu era doido de aparecer no campo antes do sol nascer, ${a[1].name}.` },
      { idx: 1, text: `Não consegui dormir pensando no próximo jogo. Já que estamos aqui, bora fazer 30 finalizações?` },
      { idx: 0, text: `Bora! A perna está pesando um pouco, mas o chute está saindo um canhão!`, tone: "hype" },
      { idx: 1, text: `Esse esforço extra vai fazer diferença nos minutos finais.` }
    ],
    outcome: () => ({
      kind: "SECRET_TRAINING",
      headline: `🌅 Treino secreto na madrugada!`,
      note: "Ganharam ritmo e força extra, pagando um leve cansaço",
      affPts: 18,
      xpAmt: 55,
      pwrDelta: 12,
      energyDelta: -4
    })
  }),

  // ===== 12 DILEMAS / DESENTENDIMENTOS SEM "RESPOSTA CERTA" (TRADE-OFFS REAIS) =====
  mkDilemmaChatTemplate({
    id: "dilemma_ego_striker_vs_mid",
    category: "RAIVA",
    title: "Briga: Fominha ou Lento?",
    actorSpecs: [{ role: "FW" }, { role: "MF" }],
    dialogue: (a) => [
      { idx: 0, text: `Técnico, na boa: o ${a[1].name} demora uma eternidade para soltar a bola! Quando chega em mim já tem dois zagueiros.`, tone: "toxic" },
      { idx: 1, text: `Você que sai correndo de cabeça baixa sem olhar o espaço! Se eu chutar de qualquer jeito vira contra-ataque deles.`, tone: "toxic", quote: { speakerName: a[0].name, text: "demora uma eternidade para soltar a bola!" } },
      { idx: 0, text: `Então decide aí, professor: a gente joga rápido para decidir ou fica tocando de lado?` }
    ],
    options: (a) => [
      {
        label: `Dar razão a ${a[0].name}: jogo direto nele como Camisa 10`,
        approachTag: "+Ataque / -Sintonia",
        tacticsPatch: { style: "vertical", aceActorIdx: 0 },
        effects: { pwrDelta: 12, affPts: -6, chemDelta: -1, buffType: "BLOOD_FOCUS", note: `${a[0].name} assume o protagonismo` },
        coachLine: `Quero bola rápida no ${a[0].name}. ${a[1].name}, acelera esse passe!`,
        reactions: [
          { idx: 0, text: `É disso que eu estou falando! Pode deixar que eu resolvo!`, tone: "hype" },
          { idx: 1, text: `Certo... vou soltar mais rápido, mesmo que arrisque perder a posse.`, tone: "tense" }
        ]
      },
      {
        label: `Dar razão a ${a[1].name}: valorizar a posse e paciência`,
        approachTag: "+Química / +Posse",
        tacticsPatch: { style: "possession" },
        effects: { affPts: 10, chemDelta: 3, pwrDelta: 0, buffType: "RIVAL_READ", note: "Mais controle no meio, menos explosão" },
        coachLine: `${a[1].name} tem razão: sem pressa boba. ${a[0].name}, melhora sua movimentação!`,
        reactions: [
          { idx: 1, text: `Obrigado, professor. Assim a bola chega limpa.`, tone: "hype" },
          { idx: 0, text: `Hmph... tudo bem, mas se não chegar bola eu vou cobrar de novo.`, tone: "tense" }
        ]
      },
      {
        label: `Cobrar os dois pesado e exigir intensidade máxima`,
        approachTag: "+Duelo / -Energia",
        tacticsPatch: { intensity: "high" },
        effects: { pwrDelta: 10, xpAmt: 35, energyDelta: -5, affPts: 4, buffType: "BLOOD_FOCUS", note: "Tensão virou ritmo frenético" },
        coachLine: `Chega de desculpa dos dois! Quero pressão alta e intensidade máxima de ambos!`,
        reactions: [
          { idx: 0, text: `Justo. Vou correr o dobro então.` },
          { idx: 1, text: `Fechado. Vai cansar, mas vamos engolir o meio deles.` }
        ]
      }
    ]
  }),
  mkDilemmaChatTemplate({
    id: "dilemma_gk_blames_def",
    category: "RAIVA",
    title: "Bronca do Goleiro na Zaga",
    actorSpecs: [{ role: "GK" }, { role: "DF" }, { role: "DF" }],
    dialogue: (a) => [
      { idx: 0, text: `Vocês dois precisam acordar! Estou levando chute cara a cara todo treino porque sobem demais!`, tone: "toxic" },
      { idx: 1, text: `A gente sobe para pressionar! Se ficar colado na área vamos jogar sufocados o tempo todo.`, tone: "toxic" },
      { idx: 2, text: `Professor, ou a gente fecha a casinha ou assume o risco lá na frente. Qual vai ser?` }
    ],
    options: (a) => [
      {
        label: `Apoiar ${a[0].name}: recuar a linha e travar a defesa`,
        approachTag: "Recuado / +Defesa",
        tacticsPatch: { posture: "defensive", hissatsuTactic: "catenaccio" },
        effects: { chemDelta: 2, affPts: 8, pwrDelta: 6, buffType: "RIVAL_READ", note: "Defesa blindada, ataque mais isolado" },
        coachLine: `${a[0].name} está certo. Próximo jogo é linha baixa e Catenaccio fechado!`,
        reactions: [
          { idx: 0, text: `Agora sim! Ninguém passa da nossa área.`, tone: "hype" },
          { idx: 1, text: `Tudo bem, vamos segurar lá atrás então.` }
        ]
      },
      {
        label: `Apoiar a zaga: manter linha alta e coragem ofensiva`,
        approachTag: "Avançado / +Poder",
        tacticsPatch: { posture: "offensive" },
        effects: { pwrDelta: 14, affPts: -4, xpAmt: 25, buffType: "BLOOD_FOCUS", note: "Time mais agressivo, goleiro exigido" },
        coachLine: `Prefiro errar atacando! ${a[0].name}, confia na sua defesa e esteja pronto para o mano a mano!`,
        reactions: [
          { idx: 1, text: `Boa, professor! Vamos sufocar eles no campo deles!`, tone: "hype" },
          { idx: 0, text: `Beleza... então vou ter que fazer milagre mesmo.`, tone: "tense" }
        ]
      },
      {
        label: `Acalmar os ânimos e equilibrar a cobertura`,
        approachTag: "Equilibrado / +Sintonia",
        tacticsPatch: { posture: "balanced" },
        effects: { affPts: 14, chemDelta: 2, energyDelta: 3, note: "Menos atrito, postura neutra" },
        coachLine: `Sem apontar dedo. Um sobe, o outro faz a sobra, e ${a[0].name} orienta na calma.`,
        reactions: [
          { idx: 2, text: `Faz sentido, assim ninguém fica exposto.` },
          { idx: 0, text: `Combinado. Vou avisar antes de gritar.` }
        ]
      }
    ]
  }),
  mkDilemmaChatTemplate({
    id: "dilemma_captain_dispute",
    category: "ELOGIO",
    title: "Dois Estilos de Liderança",
    actorSpecs: [{ role: "MF" }, { role: "DF" }],
    dialogue: (a) => [
      { idx: 0, text: `Acho que a gente está leve demais antes dos jogos. Precisamos de alguém cobrando forte no vestiário.` },
      { idx: 1, text: `Discordo, ${a[0].name}. Se ficar dando bronca antes do apito o pessoal entra travado. Liderança é dar confiança.` },
      { idx: 0, text: `Técnico, quem você quer puxando a braçadeira e ditando o clima no próximo jogo?` }
    ],
    options: (a) => [
      {
        label: `Passar a faixa para ${a[0].name} (liderança exigente)`,
        approachTag: "Cap. Firme / +Duelo",
        tacticsPatch: { captainActorIdx: 0, intensity: "high" },
        effects: { pwrDelta: 12, energyDelta: -4, affPts: 4, buffType: "BLOOD_FOCUS", note: "Cobrança alta e foco total" },
        coachLine: `${a[0].name} vai de capitão. Quero postura firme e cobrança do primeiro ao último minuto!`,
        reactions: [
          { idx: 0, text: `Pode deixar. Ninguém vai tirar o pé.`, tone: "hype" },
          { idx: 1, text: `Beleza, respeito a decisão. Vou ajudar a equilibrar o grupo.` }
        ]
      },
      {
        label: `Passar a faixa para ${a[1].name} (liderança acolhedora)`,
        approachTag: "Cap. Leve / +Energia",
        tacticsPatch: { captainActorIdx: 1, intensity: "medium" },
        effects: { chemDelta: 3, affPts: 12, energyDelta: 4, buffType: "LIGHT_LOCKER", note: "Vestiário unido e leve" },
        coachLine: `${a[1].name} assume a braçadeira. Quero o elenco confiante e jogando solto!`,
        reactions: [
          { idx: 1, text: `Valeu, professor! Vamos jogar juntos e felizes.`, tone: "hype" },
          { idx: 0, text: `Ok... se a intensidade cair eu dou um toque.` }
        ]
      },
      {
        label: `Manter a faixa atual e pedir que os dois se complementem`,
        approachTag: "+Sintonia / Neutro",
        effects: { affPts: 16, xpAmt: 25, chemDelta: 1, note: "Sem mudança de capitão, mais entrosamento" },
        coachLine: `Um cobra e o outro acolhe, o time precisa das duas vozes juntas.`,
        reactions: [
          { idx: 0, text: `Justo. Eu aperto, ele acalma.` },
          { idx: 1, text: `Um cobra firme e o outro dá confiança, combinado!` }
        ]
      }
    ]
  }),
  mkDilemmaChatTemplate({
    id: "dilemma_rest_or_grind",
    category: "RESENHA",
    title: "Treino Extra ou Descanso?",
    actorSpecs: [{ role: "FW" }, { role: "MF" }, { role: "DF" }],
    dialogue: (a, ctx) => [
      { idx: 0, text: `O ${ctx.oppName} vem forte. Quero puxar mais uma hora de treino físico hoje à noite!` },
      { idx: 2, text: `Você ficou louco?! Minha perna já está gritando. Se a gente forçar agora vamos chegar mortos no jogo.`, tone: "tense" },
      { idx: 1, text: `Professor, a gente puxa no limite ou segura o fôlego para o jogo?` }
    ],
    options: () => [
      {
        label: `Puxar treino pesado: ganhar força mesmo cansando`,
        approachTag: "+XP +Poder / -Energia",
        tacticsPatch: { intensity: "high" },
        effects: { xpAmt: 55, pwrDelta: 14, energyDelta: -8, affPts: 6, note: "Elenco mais forte, porém mais cansado" },
        coachLine: `Quem quer título aguenta o tranco! Mais 40 minutos de treino intenso agora!`,
        reactions: [
          { idx: 0, text: `Isso!! Vamos ficar monstros!`, tone: "hype" },
          { idx: 2, text: `Ai minhas pernas... tudo bem, vamos lá.`, tone: "tense" }
        ]
      },
      {
        label: `Liberar descanso total: preservar fôlego para a partida`,
        approachTag: "+Energia / +Leveza",
        tacticsPatch: { intensity: "low" },
        effects: { energyDelta: 10, chemDelta: 2, affPts: 10, buffType: "LIGHT_LOCKER", note: "Fôlego renovado, menos ritmo" },
        coachLine: `Todo mundo para o descanso! Quero perna fresca na hora que a bola rolar.`,
        reactions: [
          { idx: 2, text: `Obrigado, professor!! Vou dormir igual pedra.`, tone: "hype" },
          { idx: 0, text: `Hm... tudo bem, guardo essa energia para o jogo.` }
        ]
      },
      {
        label: `Sessão leve só de vídeo e passe curto`,
        approachTag: "+Leitura / Equilibrado",
        tacticsPatch: { style: "possession", intensity: "medium" },
        effects: { xpAmt: 25, affPts: 12, buffType: "RIVAL_READ", note: "Meio-termo tático sem desgaste" },
        coachLine: `Nada de corrida: só toque curto e leitura tática do rival.`,
        reactions: [
          { idx: 1, text: `Solução perfeita. Todo mundo sai ganhando.` }
        ]
      }
    ]
  }),
  mkDilemmaChatTemplate({
    id: "dilemma_wing_vs_middle_fight",
    category: "TATICA_RIVAL",
    title: "Disputa pelo Corredor de Ataque",
    actorSpecs: [{ role: "MF" }, { role: "FW" }],
    dialogue: (a, ctx) => [
      { idx: 0, text: `A lateral do ${ctx.oppName} deixa uma avenida aberta! Temos que forçar tudo pelas pontas.` },
      { idx: 1, text: `E eu fico olhando?! Pelo meio a gente tabela mais rápido e chega de frente para o gol!` },
      { idx: 0, text: `Técnico, por onde o time vai construir o ataque?` }
    ],
    options: () => [
      {
        label: `Forçar pelas Pontas (largura e cruzamentos)`,
        approachTag: "Corredor: Pontas",
        tacticsPatch: { lane: "wings" },
        effects: { pwrDelta: 8, affPts: 8, buffType: "COOP_SYNC", note: "Mais cruzamentos e passes aéreos" },
        coachLine: `Vamos castigar os lados do campo! Abre o jogo nas pontas!`,
        reactions: [
          { idx: 0, text: `Vai chover cruzamento na área!`, tone: "hype" },
          { idx: 1, text: `Beleza, vou me posicionar para cabecear e pegar sobra.` }
        ]
      },
      {
        label: `Infiltrar pelo Meio (tabelas curtas e rápidas)`,
        approachTag: "Corredor: Meio",
        tacticsPatch: { lane: "center" },
        effects: { pwrDelta: 10, chemDelta: 2, buffType: "RIVAL_READ", note: "Ataque central objetivo" },
        coachLine: `Quero triangulação rápida por dentro, furando o miolo da zaga!`,
        reactions: [
          { idx: 1, text: `É isso aí! É gol na certa pelo meio!`, tone: "hype" },
          { idx: 0, text: `Entendido, vou fechar por dentro para dar apoio.` }
        ]
      },
      {
        label: `Deixar livre para o instinto do momento`,
        approachTag: "Livre / +Moral",
        tacticsPatch: { lane: "balanced", style: "free" },
        effects: { affPts: 14, energyDelta: 3, buffType: "MORALE_BOOST", note: "Criatividade total sem amarras" },
        coachLine: `Não vamos engessar: leiam o espaço e ataquem por onde estiver aberto!`,
        reactions: [
          { idx: 0, text: `Fechado, a gente alterna durante o jogo.` }
        ]
      }
    ]
  }),
  mkDilemmaChatTemplate({
    id: "dilemma_formation_clash",
    category: "TATICA_RIVAL",
    title: "Debate de Formação",
    actorSpecs: [{ role: "DF" }, { role: "FW" }, { role: "MF" }],
    dialogue: (a) => [
      { idx: 0, text: `Se a gente for com 3 zagueiros vamos sofrer nos contra-ataques. Prefiro linha de 4 firme!` },
      { idx: 1, text: `Mas com 3 atacantes a gente amassa eles no primeiro tempo!` },
      { idx: 2, text: `E se a gente encher o meio-campo no 3-5-2 para dominar a posse? Você manda, professor.` }
    ],
    options: () => [
      {
        label: `Adotar 4-4-2 Clássica (equilíbrio defensivo)`,
        approachTag: "Formação 4-4-2",
        tacticsPatch: { formation: "4-4-2", posture: "balanced" },
        effects: { chemDelta: 3, affPts: 10, note: "Solidez nos dois lados do campo" },
        coachLine: `Vamos de 4-4-2 clássica: consistência atrás e dupla afinada na frente.`,
        reactions: [{ idx: 0, text: `Excelente, assim nossa linha de 4 fecha tudo.`, tone: "hype" }]
      },
      {
        label: `Adotar 3-4-3 Relâmpago (ataque total)`,
        approachTag: "Formação 3-4-3",
        tacticsPatch: { formation: "3-4-3", posture: "offensive" },
        effects: { pwrDelta: 12, energyDelta: -4, buffType: "BLOOD_FOCUS", note: "Pressão máxima com 3 na frente" },
        coachLine: `Vamos para cima no 3-4-3! Três atacantes sufocando a saída deles!`,
        reactions: [{ idx: 1, text: `Bora massacrar no ataque!!`, tone: "hype" }]
      },
      {
        label: `Adotar 3-5-2 Imperial (domínio do meio-campo)`,
        approachTag: "Formação 3-5-2",
        tacticsPatch: { formation: "3-5-2", style: "possession" },
        effects: { xpAmt: 30, affPts: 8, buffType: "RIVAL_READ", note: "Meio povoado controlando o jogo" },
        coachLine: `3-5-2 fechado! Quem manda no meio-campo manda na partida.`,
        reactions: [{ idx: 2, text: `A bola não vai sair do nosso pé!`, tone: "hype" }]
      }
    ]
  }),
  mkDilemmaChatTemplate({
    id: "dilemma_clique_locker",
    category: "RAIVA",
    title: "Panelinha no Vestiário",
    actorSpecs: [{ role: "DF" }, { role: "MF" }, { role: "FW" }],
    dialogue: (a) => [
      { idx: 0, text: `Está ficando chato isso: vocês só conversam entre si e deixam metade do banco de lado.`, tone: "toxic" },
      { idx: 2, text: `Não é panelinha! A gente só tem mais afinidade porque joga junto lá na frente.`, tone: "tense" },
      { idx: 1, text: `Professor, está começando a dividir o grupo. Como a gente lida com isso?` }
    ],
    options: () => [
      {
        label: `Misturar os grupos nos treinos e cortar panelinhas`,
        approachTag: "+Química / -Conforto",
        effects: { chemDelta: 4, affPts: 12, energyDelta: -3, note: "Integração geral do elenco" },
        coachLine: `Aqui é um time só. A partir de hoje, duplas misturadas em todo aquecimento.`,
        reactions: [
          { idx: 0, text: `Era tudo que eu queria ouvir.`, tone: "hype" },
          { idx: 2, text: `Beleza... vou tentar conversar mais com o pessoal da zaga.` }
        ]
      },
      {
        label: `Respeitar as afinidades naturais desde que entreguem em campo`,
        approachTag: "+Poder Combinado / -Química",
        effects: { pwrDelta: 10, chemDelta: -1, buffType: "COOP_SYNC", note: "Conexões fortes mantidas, vestiário menos homogêneo" },
        coachLine: `Não precisam ser melhores amigos fora de campo, só respeitem e passem a bola lá dentro.`,
        reactions: [
          { idx: 2, text: `Justo. Em campo eu jogo por todo mundo.` },
          { idx: 0, text: `Tudo bem, desde que não falte respeito.` }
        ]
      },
      {
        label: `Fazer um jantar coletivo para quebrar o gelo`,
        approachTag: "+Sintonia / +Leveza",
        effects: { affPts: 16, energyDelta: 4, buffType: "LIGHT_LOCKER", note: "Clima relaxado antes do jogo" },
        coachLine: `Hoje ninguém sai separado: todo mundo vai comer junto depois do treino!`,
        reactions: [
          { idx: 1, text: `Isso mesmo, comida resolve metade das brigas!`, tone: "hype" }
        ]
      }
    ]
  }),
  mkDilemmaChatTemplate({
    id: "dilemma_risky_tactic_vs_safe",
    category: "TATICA_RIVAL",
    title: "Qual Tática Especial Preparar?",
    actorSpecs: [{ role: "MF" }, { role: "DF" }],
    dialogue: (a, ctx) => [
      { idx: 0, text: `Contra o ${ctx.oppName}, podemos surpreender com Pressão Relâmpago logo de cara!` },
      { idx: 1, text: `Arriscado... se errarmos o bote eles saem na cara do gol. Eu iria de Catenaccio ou Rota do Céu.` },
      { idx: 0, text: `Você escolhe a carta na manga, técnico.` }
    ],
    options: () => [
      {
        label: `Preparar Pressão Relâmpago (roubos altos, mais desgaste)`,
        approachTag: "Tática: Pressão",
        tacticsPatch: { hissatsuTactic: "lightning_press", intensity: "high" },
        effects: { pwrDelta: 12, energyDelta: -5, buffType: "BLOOD_FOCUS", note: "Marcação sufocante" },
        coachLine: `Vamos de Pressão Relâmpago! Não deixem eles respirarem!`,
        reactions: [{ idx: 0, text: `Vamos roubar toda bola no campo deles!`, tone: "hype" }]
      },
      {
        label: `Preparar Contra-Ataque Catenaccio (muralha segura)`,
        approachTag: "Tática: Catenaccio",
        tacticsPatch: { hissatsuTactic: "catenaccio", posture: "defensive" },
        effects: { chemDelta: 2, affPts: 10, buffType: "RIVAL_READ", note: "Defesa sólida pronta para o bote" },
        coachLine: `Catenaccio armado! Primeiro fecha a porta, depois mata no contra-ataque.`,
        reactions: [{ idx: 1, text: `Sábia decisão. Vai ser difícil passar da gente.`, tone: "hype" }]
      },
      {
        label: `Preparar Rota do Céu (passes que rasgam a zaga)`,
        approachTag: "Tática: Rota do Céu",
        tacticsPatch: { hissatsuTactic: "route_of_sky", posture: "offensive" },
        effects: { pwrDelta: 8, affPts: 10, buffType: "COOP_SYNC", note: "Ataque fluido e aéreo" },
        coachLine: `Rota do Céu! Vamos passar por cima da marcação deles com classe!`,
        reactions: [{ idx: 0, text: `Nossa arma favorita! Bora voar!`, tone: "hype" }]
      }
    ]
  }),
  mkDilemmaChatTemplate({
    id: "dilemma_star_vs_teamplay",
    category: "ELOGIO",
    title: "Peso da Camisa 10",
    actorSpecs: [{ role: "FW" }, { role: "MF" }],
    dialogue: (a) => [
      { idx: 0, text: `Professor, estou numa fase absurda. Se o jogo travar, manda todas as bolas em mim que eu assumo a bronca.` },
      { idx: 1, text: `Confiança é ótimo, ${a[0].name}, mas se ficar previsível eles vão botar dois marcadores em cima de você.` },
      { idx: 0, text: `Deixo com o técnico: foco em mim ou distribuído?` }
    ],
    options: (a) => [
      {
        label: `Entregar a Camisa 10 para ${a[0].name}`,
        approachTag: "10 Fixo / +Poder",
        tacticsPatch: { aceActorIdx: 0 },
        effects: { pwrDelta: 14, affPts: 4, buffType: "MORALE_BOOST", note: `${a[0].name} vira referência central` },
        coachLine: `A bola decisiva é sua, ${a[0].name}. Mostra por que você pediu essa responsabilidade!`,
        reactions: [{ idx: 0, text: `Pode contar comigo! Não vou tremer!`, tone: "hype" }]
      },
      {
        label: `Distribuir o protagonismo (Camisa 10 Automático)`,
        approachTag: "Coletivo / +Química",
        tacticsPatch: { aceActorIdx: "CLEAR" },
        effects: { chemDelta: 3, affPts: 14, buffType: "RIVAL_READ", note: "Time mais imprevisível" },
        coachLine: `Ninguém carrega o time sozinho. Todo mundo decide, assim eles não sabem quem marcar!`,
        reactions: [{ idx: 1, text: `Perfeito! Vamos confundir a marcação deles.`, tone: "hype" }]
      },
      {
        label: `Passar a criação da 10 para ${a[1].name} surpreender`,
        approachTag: "10 Surpresa / +XP",
        tacticsPatch: { aceActorIdx: 1 },
        effects: { xpAmt: 35, pwrDelta: 8, affPts: 6, note: "Fator surpresa vindo de trás" },
        coachLine: `Eles vão marcar ${a[0].name}, então ${a[1].name} vai comandar as ações como 10!`,
        reactions: [{ idx: 1, text: `Opa! Deixa comigo que eu chego de surpresa!`, tone: "hype" }]
      }
    ]
  }),
  mkDilemmaChatTemplate({
    id: "dilemma_trash_talk_rival",
    category: "RAIVA",
    title: "Provocação Antes do Jogo",
    actorSpecs: [{ role: "FW", voices: ["REBEL_TROLL", "HOTHEAD", "DIVINE_PRIDE"] }, { role: "GK" }],
    dialogue: (a, ctx) => [
      { idx: 1, text: `${a[0].name}, você postou mesmo que a defesa do ${ctx.oppName} parece cone de treino?! Os rivais estão furiosos!`, tone: "tense" },
      { idx: 0, text: `Falei só a verdade! É bom que eles venham pilhados e deixem espaço atrás.`, tone: "hype" },
      { idx: 1, text: `Técnico, manda ele apagar isso ou a gente banca a marra?` }
    ],
    options: () => [
      {
        label: `Bancar a provocação: entrar mordido para cima deles`,
        approachTag: "+Duelo / -Química",
        tacticsPatch: { posture: "offensive" },
        effects: { pwrDelta: 12, chemDelta: -2, buffType: "BLOOD_FOCUS", note: "Clima quente em campo" },
        coachLine: `Agora que falou, sustenta dentro de campo! Quero personalidade e coragem!`,
        reactions: [{ idx: 0, text: `É isso! Vou balançar as redes para calar a arquibancada!`, tone: "hype" }]
      },
      {
        label: `Mandar baixar a bola e focar no estudo tático`,
        approachTag: "+Leitura / +Química",
        effects: { chemDelta: 3, affPts: 10, buffType: "RIVAL_READ", note: "Cabeça fria contra rival irritado" },
        coachLine: `Futebol se ganha na bola, não na rede social. Baixa a bola e estuda o jogo.`,
        reactions: [{ idx: 1, text: `Bem melhor. Cabeça fria vence jogo grande.` }]
      },
      {
        label: `Levar na esportiva para tirar o peso do grupo`,
        approachTag: "+Leveza / +XP",
        effects: { xpAmt: 30, affPts: 10, buffType: "LIGHT_LOCKER", note: "Sem estresse interno" },
        coachLine: `Já está postado, só não deixa subir à cabeça. Riam disso e joguem leve.`,
        reactions: [{ idx: 0, text: `Haha combinado, professor!` }]
      }
    ]
  }),
  mkDilemmaChatTemplate({
    id: "dilemma_bench_envy",
    category: "RAIVA",
    title: "Só o Ataque Ganha Fama?",
    actorSpecs: [{ role: "DF" }, { role: "FW" }],
    dialogue: (a) => [
      { idx: 0, text: `Engraçado que quando a gente vence de 1 a 0, todo mundo só grita o nome do ${a[1].name}. Ninguém lembra dos cinco botes que salvei.`, tone: "tense" },
      { idx: 1, text: `Ei, eu sempre te agradeço! Mas a torcida gosta de gol, fazer o quê?` },
      { idx: 0, text: `Só queria sentir que o trabalho sujo lá atrás vale o mesmo aqui dentro, professor.` }
    ],
    options: (a) => [
      {
        label: `Exaltar a defesa e montar o jogo a partir dela`,
        approachTag: "+Sintonia / Recuado",
        tacticsPatch: { posture: "defensive" },
        effects: { affPts: 16, chemDelta: 3, note: `${a[0].name} valorizado como pilar` },
        coachLine: `Sem defesa não existe campeão. Hoje o time vai jogar organizado a partir de ${a[0].name}!`,
        reactions: [{ idx: 0, text: `Obrigado por reconhecer, professor. Dou a vida lá atrás!`, tone: "hype" }]
      },
      {
        label: `Lembrar que gols vencem jogos e manter o foco ofensivo`,
        approachTag: "+Poder / Avançado",
        tacticsPatch: { posture: "offensive" },
        effects: { pwrDelta: 12, affPts: -4, xpAmt: 25, note: "Ataque em alta, zaga mais cobrada" },
        coachLine: `Cada setor tem seu papel, sem gol também não ganha. Foco no que cada um faz melhor.`,
        reactions: [
          { idx: 1, text: `Vou continuar fazendo minha parte na frente.` },
          { idx: 0, text: `Entendi... vou provar meu valor em campo mesmo.`, tone: "tense" }
        ]
      },
      {
        label: `Unir os dois: cada gol começa no desarme da defesa`,
        approachTag: "+Moral / +Energia",
        effects: { affPts: 14, energyDelta: 4, buffType: "MORALE_BOOST", note: "Reconhecimento equilibrado" },
        coachLine: `O desarme do ${a[0].name} é metade do gol do ${a[1].name}. Quando um brilha, os dois brilham!`,
        reactions: [{ idx: 1, text: `Se eu marcar hoje, vou correr para abraçar você, ${a[0].name}!`, tone: "hype" }]
      }
    ]
  }),
  mkDilemmaChatTemplate({
    id: "dilemma_aerial_vs_ground",
    category: "CRIAR_TECNICA",
    title: "Bola Alta ou Toque Rasteiro?",
    actorSpecs: [{ role: "MF" }, { role: "FW" }],
    dialogue: (a) => [
      { idx: 0, text: `Com os passes por cima novos, a gente pode quebrar a linha deles com lançamento longo direto!` },
      { idx: 1, text: `Mas se errar o domínio no alto a gente devolve a bola de graça! Toque rasteiro é mais seguro.` },
      { idx: 0, text: `Qual estilo você quer priorizar, técnico?` }
    ],
    options: () => [
      {
        label: `Apostar no Jogo Vertical e bolas por cima`,
        approachTag: "Estilo: Vertical",
        tacticsPatch: { style: "vertical" },
        effects: { pwrDelta: 10, xpAmt: 25, buffType: "COOP_SYNC", note: "Mais velocidade e lançamentos aéreos" },
        coachLine: `Vamos verticalizar! Lança por cima da zaga e acelera na corrida!`,
        reactions: [{ idx: 0, text: `Show! Vou caprichar na curva desses lançamentos!`, tone: "hype" }]
      },
      {
        label: `Priorizar Posse de Bola e toque curto seguro`,
        approachTag: "Estilo: Posse",
        tacticsPatch: { style: "possession" },
        effects: { chemDelta: 3, affPts: 12, buffType: "RIVAL_READ", note: "Menos erros de passe" },
        coachLine: `Bola no chão, posse paciente e zero desperdício!`,
        reactions: [{ idx: 1, text: `Perfeito, assim a gente desgasta eles correndo atrás.`, tone: "hype" }]
      },
      {
        label: `Estilo Instinto: alternar alto e rasteiro na hora`,
        approachTag: "Estilo: Instinto",
        tacticsPatch: { style: "free" },
        effects: { affPts: 10, pwrDelta: 6, buffType: "MORALE_BOOST", note: "Imprevisibilidade total" },
        coachLine: `Misturem os dois! Quando eles fecharem o chão, sobe a bola. Quando recuarem, toca curto.`,
        reactions: [{ idx: 0, text: `Boa! Vai deixar a marcação deles perdida.` }]
      }
    ]
  }),

  // ===== 30 NOVOS TEMPLATES: PÓS-5x5, PÓS-JOGO, RESPEITO, PROMESSAS, ARCOS CAP. 2 & OPÇÃO SILÊNCIO =====
  // --- PÓS-5x5 (6) ---
  mkAutoChatTemplate({
    id: "ctx_5v5_win_combo",
    contextTrigger: "POST_5V5_WIN",
    category: "CRIAR_TECNICA",
    categoryIcon: "⚡",
    title: "Faísca do 5x5 na Margem do Rio",
    actorSpecs: [{ role: "FW" }, { role: "MF" }],
    dialogue: (a, ctx) => [
      { idx: 0, text: pickChatVariant([`Cara, que vitória insana no 5x5!!${ctx.scorerName ? ` Aquele gol de ouro de ${ctx.scorerName} foi absurdo!` : ""}`, `O 5x5 na Margem do Rio ligou um turbo na gente hoje!`]), tone: "hype" },
      { idx: 1, text: `Na hora da tabela curta no espaço apertado, eu senti que nossa jogada combinada encaixou no automático!`, tone: "hype" },
      { idx: 0, text: `Se a gente levar esse mesmo tempo de passe para o campo oficial, ninguém segura a gente!` },
      { idx: 1, text: `Bora registrar essa jogada agora mesmo enquanto o corpo ainda lembra!`, tone: "hype" }
    ],
    outcome: () => ({
      kind: "COOP_BREAKTHROUGH",
      headline: `⚡ O 5x5 despertou uma conexão especial!`,
      note: "A vitória no Gol de Ouro acelerou o entrosamento da dupla",
      affPts: 24,
      xpAmt: 25,
      respectDelta: 2,
      setArc: "PARCERIA_EM_ALTA",
      buffType: "COOP_SYNC"
    })
  }),
  mkAutoChatTemplate({
    id: "ctx_5v5_win_hype",
    contextTrigger: "POST_5V5_WIN",
    category: "ELOGIO",
    categoryIcon: "🔥",
    title: "Resenha da Vitória no 5x5",
    actorSpecs: [{ role: "MF" }, { role: "DF" }, { role: "FW" }],
    dialogue: (a, ctx) => [
      { idx: 2, text: `Ainda estou rindo da cara dos desafiantes quando saiu o Gol de Ouro${ctx.scorerName ? ` de ${ctx.scorerName}` : ""}!`, tone: "hype" },
      { idx: 1, text: `Vocês jogaram muito leve! Quando o time se diverte assim, o futebol flui sozinho.` },
      { idx: 0, text: `Aquele 5x5 deu moral para o elenco inteiro. Estamos prontos para o próximo desafio!`, tone: "hype" }
    ],
    outcome: () => ({
      kind: "CHEMISTRY_BOND",
      headline: `🔥 Moral lá em cima após vencer o 5x5!`,
      note: "O quinteto voltou com confiança renovada",
      affPts: 20,
      chemDelta: 3,
      respectDelta: 2,
      setArc: "PARCERIA_EM_ALTA",
      buffType: "MORALE_BOOST"
    })
  }),
  mkDilemmaChatTemplate({
    id: "ctx_5v5_win_tactic",
    contextTrigger: "POST_5V5_WIN",
    category: "TATICA_RIVAL",
    title: "Levar o Ritmo do 5x5 para o Jogo?",
    actorSpecs: [{ role: "FW" }, { role: "DF" }],
    dialogue: (a) => [
      { idx: 0, text: `Professor, viu como nossa pressão alta funcionou no 5x5? Vamos entrar assim no jogo oficial!` },
      { idx: 1, text: `Calma ${a[0].name}, campo oficial é muito maior. Se subir tudo igual 5x5 vamos cansar rápido.` },
      { idx: 0, text: `Você decide, técnico: ritmo frenético ou controle?` }
    ],
    options: () => [
      {
        label: `Manter a pegada agressiva do 5x5 no jogo oficial`,
        approachTag: "Avançado / +Duelo",
        tacticsPatch: { posture: "offensive", intensity: "high" },
        effects: { pwrDelta: 12, energyDelta: -4, respectDelta: 2, buffType: "BLOOD_FOCUS", note: "Embalados pelo 5x5" },
        coachLine: `Vamos surfar essa onda! Pressão alta desde o apito inicial!`,
        reactions: [{ idx: 0, text: `Vamos para cima deles!!`, tone: "hype" }]
      },
      {
        label: `Transformar a sintonia do 5x5 em posse de bola inteligente`,
        approachTag: "Posse / +Química",
        tacticsPatch: { style: "possession", posture: "balanced" },
        effects: { chemDelta: 3, affPts: 12, respectDelta: 2, buffType: "COOP_SYNC", note: "Tabelas curtas sem desgaste" },
        coachLine: `Quero a mesma tabela rápida do 5x5, mas com inteligência e posse de bola.`,
        reactions: [{ idx: 1, text: `Isso mesmo, sem deixar a zaga vendida.`, tone: "hype" }]
      },
      {
        label: `👀 Visualizar e deixar eles decidirem o ritmo em campo`,
        quality: "IGNORE_SILENT",
        approachTag: "Não se meter"
      }
    ]
  }),
  mkDilemmaChatTemplate({
    id: "ctx_5v5_loss_blame",
    contextTrigger: "POST_5V5_LOSS",
    category: "RAIVA",
    title: "Cobrança Pós-Derrota no 5x5",
    actorSpecs: [{ role: "DF" }, { role: "FW" }],
    dialogue: (a) => [
      { idx: 0, text: `Perder aquele Gol de Ouro foi ridículo! ${a[1].name}, você perdeu a bola na frente e nem voltou para marcar!`, tone: "toxic" },
      { idx: 1, text: `E você deu espaço para o cara chutar limpo! Não joga tudo nas minhas costas não.`, tone: "toxic", quote: { speakerName: a[0].name, text: "você perdeu a bola na frente e nem voltou para marcar!" } },
      { idx: 0, text: `Se jogar com essa moleza ${typeof isStoryMode === "function" && isStoryMode() ? "na temporada vamos penar" : "no torneio vamos rodar cedo"}, professor!` }
    ],
    options: (a) => [
      {
        label: `Assumir a responsabilidade como técnico e proteger os dois`,
        approachTag: "+Respeito / +Química",
        effects: { respectDelta: 5, indivRespectDelta: 4, chemDelta: 2, affPts: 10, note: "Elenco valoriza técnico que segura a bronca" },
        coachLine: `A derrota no 5x5 é minha conta. Esqueçam a culpa e transformem isso em foco para ${typeof isStoryMode === "function" && isStoryMode() ? "o campeonato" : "o torneio"}.`,
        reactions: [{ idx: 0, text: `Valeu, professor... foi mal pelo estouro, ${a[1].name}.` }]
      },
      {
        label: `Cobrar disciplina defensiva firme dos dois`,
        approachTag: "Recuado / +Duelo / -Clima",
        tacticsPatch: { posture: "defensive" },
        effects: { pwrDelta: 10, respectDelta: 1, affPts: -6, setArc: "TRETA_ABERTA", buffType: "BLOOD_FOCUS", note: "Cobrança dura acendeu rivalidade" },
        coachLine: `Os dois erraram! Quero postura séria e comprometimento defensivo no próximo jogo.`,
        reactions: [{ idx: 1, text: `Beleza... vou provar em campo então.`, tone: "tense" }]
      },
      {
        label: `👀 Visualizar e não se meter`,
        quality: "IGNORE_SILENT",
        approachTag: "Não se meter"
      }
    ]
  }),
  mkAutoChatTemplate({
    id: "ctx_5v5_loss_revenge",
    contextTrigger: "POST_5V5_LOSS",
    category: "RAIVA",
    categoryIcon: "🔥",
    title: "Sangue nos Olhos Após o 5x5",
    actorSpecs: [{ role: "MF" }, { role: "GK" }],
    dialogue: (a) => [
      { idx: 0, text: `Ainda está entalado aquele Gol de Ouro que tomamos na Margem do Rio...` },
      { idx: 1, text: `Bom! Deixa arder mesmo. Prefiro levar esse susto agora do que ${typeof isStoryMode === "function" && isStoryMode() ? "no jogo oficial" : "no torneio oficial"}.` },
      { idx: 0, text: `Verdade. Próximo adversário vai pagar a conta desse 5x5!`, tone: "hype" },
      { idx: 1, text: `Fechado. Hoje ninguém tira a bola da nossa área.` }
    ],
    outcome: () => ({
      kind: "CHEMISTRY_BOND",
      headline: `🔥 Derrota no 5x5 virou combustível!`,
      note: "O grupo transformou a frustração em foco absoluto",
      affPts: 16,
      xpAmt: 30,
      buffType: "BLOOD_FOCUS"
    })
  }),
  mkAutoChatTemplate({
    id: "ctx_5v5_loss_fallout",
    contextTrigger: "POST_5V5_LOSS",
    category: "RAIVA",
    categoryIcon: "💢",
    title: "Silêncio Tenso Após o 5x5",
    actorSpecs: [{ role: "FW" }, { role: "MF" }],
    dialogue: (a) => [
      { idx: 0, text: `Nem vou comentar aquele passe errado no 5x5, ${a[1].name}.`, tone: "toxic" },
      { idx: 1, text: `Ótimo, porque eu também não vou comentar o gol feito que você isolou antes.`, tone: "toxic" },
      { idx: 0, text: `Beleza. Cada um no seu canto até o jogo.`, tone: "toxic" }
    ],
    outcome: () => ({
      kind: "TENSION_FALLOUT",
      tone: "POOR",
      headline: `💢 Atrito aberto após perder o 5x5`,
      note: "A dupla saiu bicuda da Margem do Rio",
      affPts: -10,
      chemDelta: -2,
      respectDelta: -2,
      setArc: "TRETA_ABERTA"
    })
  }),

  // --- PÓS-PARTIDA OFICIAL (8) ---
  mkAutoChatTemplate({
    id: "ctx_match_hero_praise",
    contextTrigger: "POST_MATCH_HERO",
    category: "ELOGIO",
    categoryIcon: "🌟",
    title: "Homenagem ao Artilheiro",
    actorSpecs: [{ role: "FW" }, { role: "MF" }, { role: "DF" }],
    dialogue: (a, ctx) => {
      const lm = ctx.lastMatch || {};
      const hero = lm.topScorerName || a[0].name;
      return [
        { idx: 1, text: `Pessoal, o que ${hero} jogou contra ${lm.oppName || "o último rival"} foi absurdo!! ${(lm.topScorerGoals || 2)} ${(lm.topScorerGoals || 2) === 1 ? "gol decisivo" : "gols decisivos"}!`, tone: "hype" },
        { idx: 2, text: `Da zaga eu só via a bola morrendo no ângulo. Que fase absurda!`, tone: "hype" },
        { idx: 0, text: `Sem os passes de vocês eu não fazia metade! Bora manter esse nível até a final!`, tone: "hype" }
      ];
    },
    outcome: () => ({
      kind: "CHEMISTRY_BOND",
      headline: `🌟 Moral disparou com o brilho do artilheiro!`,
      note: "A atuação do último jogo contagiou o vestiário",
      affPts: 22,
      chemDelta: 3,
      respectDelta: 3,
      setArc: "PARCERIA_EM_ALTA",
      buffType: "MORALE_BOOST"
    })
  }),
  mkDilemmaChatTemplate({
    id: "ctx_match_hero_jealousy",
    contextTrigger: "POST_MATCH_HERO",
    category: "RAIVA",
    title: "Ciúme dos Holofotes Pós-Jogo",
    actorSpecs: [{ role: "FW" }, { pred: (a) => a.role === "FW" || a.role === "MF", role: "MF", voices: ["HOTHEAD", "COLD_ACE", "DIVINE_PRIDE", "REBEL_TROLL"] }],
    dialogue: (a, ctx) => {
      const lm = ctx.lastMatch || {};
      return [
        { idx: 1, text: `Legal ${(lm.topScorerGoals || 2) === 1 ? "o gol" : `os ${lm.topScorerGoals || 2} gols`} de ${lm.topScorerName || a[0].name} contra ${lm.oppName || "o rival"}, mas eu também abri espaço o jogo inteiro e ninguém passou para mim!`, tone: "toxic" },
        { idx: 0, text: `Se eu estou quente na frente do gol eu vou bater mesmo! Quer gol? Pede a bola com mais fome.`, tone: "tense" },
        { idx: 1, text: `Professor, esse time joga para um só ou para o ataque todo?` }
      ];
    },
    options: (a) => [
      {
        label: `Confirmar a fase de ${a[0].name} como referência (Camisa 10)`,
        approachTag: "10 Fixo / +Poder / -Sintonia",
        tacticsPatch: { aceActorIdx: 0 },
        effects: { pwrDelta: 12, affPts: -6, indivRespectDelta: -6, indivRespectIdxs: [1], setArc: "TRETA_ABERTA", note: `${a[1].name} ficou mordido` },
        coachLine: `Quem está decidindo tem prioridade na área. ${a[1].name}, sua hora vai chegar.`,
        reactions: [{ idx: 1, text: `Entendi o recado...`, tone: "tense" }]
      },
      {
        label: `Pedir mais divisão de jogadas no ataque`,
        approachTag: "Coletivo / +Química",
        tacticsPatch: { aceActorIdx: "CLEAR" },
        effects: { chemDelta: 3, affPts: 14, respectDelta: 3, setArc: "PARCERIA_EM_ALTA", note: "Ataque mais unido" },
        coachLine: `O mérito dos gols é da dupla. No próximo jogo quero vocês tabelando juntos!`,
        reactions: [{ idx: 0, text: `Fechado, professor. Vou procurar mais o ${a[1].name}.` }]
      },
      {
        label: `👀 Visualizar e não se meter`,
        quality: "IGNORE_SILENT",
        approachTag: "Não se meter"
      }
    ]
  }),
  mkDilemmaChatTemplate({
    id: "ctx_match_loss_crisis",
    contextTrigger: "POST_MATCH_LOSS",
    category: "TATICA_RIVAL",
    title: "Reunião de Crise Pós-Derrota",
    actorSpecs: [{ role: "DF" }, { role: "MF" }, { role: "FW" }],
    dialogue: (a, ctx) => {
      const lm = ctx.lastMatch || {};
      return [
        { idx: 0, text: `A derrota por ${lm.userScore ?? 0}x${lm.oppScore ?? 1} para o ${lm.oppName || "rival"} doeu demais. A gente precisa mudar algo urgente, professor.`, tone: "tense" },
        { idx: 1, text: `Eu senti que ficamos expostos demais no meio. Talvez fechar a casinha no próximo jogo ajude.` },
        { idx: 2, text: `Nada disso! Perdemos porque fomos tímidos! Temos que ir para o tudo ou nada!` }
      ];
    },
    options: () => [
      {
        label: `Ouvir a defesa: fechar no Catenaccio e reconstruir confiança`,
        approachTag: "Recuado / +Respeito",
        tacticsPatch: { posture: "defensive", hissatsuTactic: "catenaccio" },
        effects: { respectDelta: 4, chemDelta: 2, buffType: "RIVAL_READ", note: "Ajuste pragmático pós-derrota" },
        coachLine: `Vamos corrigir a base primeiro. Defesa sólida e contra-ataque letal!`,
        reactions: [{ idx: 0, text: `Boa, professor. Assim a gente estanca o sangramento.` }]
      },
      {
        label: `Ouvir o ataque: resposta agressiva imediata`,
        approachTag: "Avançado / +Poder",
        tacticsPatch: { posture: "offensive", style: "vertical" },
        effects: { pwrDelta: 14, respectDelta: 2, buffType: "BLOOD_FOCUS", note: "Orgulho ferido virou ataque total" },
        coachLine: `Quem cai levanta atacando! Vamos sufocar o próximo adversário!`,
        reactions: [{ idx: 2, text: `É isso! Vamos lavar a alma em campo!`, tone: "hype" }]
      },
      {
        label: `Bancar o plano atual e exigir calma ao elenco`,
        approachTag: "Firmeza / +XP / -Respeito?",
        effects: { xpAmt: 35, respectDelta: -3, chemDelta: 1, note: "Parte do grupo duvida da teimosia" },
        coachLine: `Não vou mudar tudo por uma derrota. Executem o plano melhor e o resultado vem.`,
        reactions: [{ idx: 1, text: `Ok... vamos confiar no processo, mas a pressão subiu.`, tone: "tense" }]
      }
    ]
  }),
  mkDilemmaChatTemplate({
    id: "ctx_match_loss_locker_heat",
    contextTrigger: "POST_MATCH_LOSS",
    category: "RAIVA",
    title: "Clima Quente Depois da Derrota",
    actorSpecs: [{ role: "GK" }, { role: "DF" }],
    dialogue: (a, ctx) => {
      const lm = ctx.lastMatch || {};
      return [
        { idx: 0, text: `Tomar ${lm.oppScore ?? 2} ${(lm.oppScore ?? 2) === 1 ? "gol" : "gols"} contra ${lm.oppName || "o rival"} daquele jeito não dá! Parecia que eu estava jogando sozinho na área!`, tone: "toxic" },
        { idx: 1, text: `Ah pronto, agora a culpa é toda da zaga? A bola passou debaixo do seu braço também!`, tone: "toxic" }
      ];
    },
    options: () => [
      {
        label: `Cortar a briga e lembrar que todos perdem juntos`,
        approachTag: "+Respeito / +Sintonia",
        effects: { respectDelta: 4, affPts: 12, chemDelta: 2, note: "Vestiário apaziguado" },
        coachLine: `Quando perde, perde todo mundo, inclusive eu. Esfriem a cabeça e fechem juntos!`,
        reactions: [{ idx: 0, text: `Certo, professor. Foi mal pelo exagero.` }]
      },
      {
        label: `Usar a raiva como cobrança de treino extra`,
        approachTag: "+Poder / -Energia",
        effects: { pwrDelta: 12, xpAmt: 35, energyDelta: -6, buffType: "BLOOD_FOCUS", note: "Treino tenso mas produtivo" },
        coachLine: `Usem essa irritação no campo de treino agora! Quero ver resposta!`,
        reactions: [{ idx: 1, text: `Beleza! Ninguém passa por mim no próximo jogo.` }]
      },
      {
        label: `👀 Visualizar e não se meter`,
        quality: "IGNORE_SILENT",
        approachTag: "Não se meter"
      }
    ]
  }),
  mkAutoChatTemplate({
    id: "ctx_match_penalties_bond",
    contextTrigger: "POST_MATCH_PENALTIES",
    category: "ELOGIO",
    categoryIcon: "🏆",
    title: "Sobreviventes dos Pênaltis",
    actorSpecs: [{ role: "GK" }, { role: "FW" }, { role: "MF" }],
    dialogue: (a, ctx) => [
      { idx: 1, text: `Meu coração ainda está acelerado daquela disputa de pênaltis contra o ${ctx.lastMatch?.oppName || "rival"}!!`, tone: "hype" },
      { idx: 0, text: `Quando eu olhei para vocês abraçados no meio-campo, tive certeza que ia pegar a cobrança!`, tone: "hype" },
      { idx: 2, text: `Um grupo que passa por um teste de nervos desses junto não quebra nunca mais!`, tone: "hype" }
    ],
    outcome: () => ({
      kind: "CHEMISTRY_BOND",
      headline: `🏆 Drama dos pênaltis blindou o vestiário!`,
      note: "A vitória heroica elevou química e respeito ao máximo",
      affPts: 26,
      chemDelta: 4,
      respectDelta: 4,
      setArc: "PARCERIA_EM_ALTA",
      buffType: "MORALE_BOOST"
    })
  }),
  mkAutoChatTemplate({
    id: "ctx_match_gk_wall",
    contextTrigger: "POST_MATCH_GK_WALL",
    category: "ELOGIO",
    categoryIcon: "🧤",
    title: "Zero Gols Sofridos!",
    actorSpecs: [{ role: "GK" }, { role: "DF" }],
    dialogue: (a, ctx) => [
      { idx: 1, text: `Passar ileso contra o ${ctx.lastMatch?.oppName || "rival"} foi lindo demais, ${a[0].name}! Você fechou o gol!`, tone: "hype" },
      { idx: 0, text: `Mérito seu também! Toda bola que chegou já veio prensada pela sua marcação.` },
      { idx: 1, text: `Nossa dupla defensiva está virando fortaleza!` }
    ],
    outcome: () => ({
      kind: "CHEMISTRY_BOND",
      headline: `🧤 Sistema defensivo em plena sintonia!`,
      note: "O jogo sem sofrer gols fortaleceu a confiança lá atrás",
      affPts: 20,
      chemDelta: 2,
      respectDelta: 2,
      setArc: "PARCERIA_EM_ALTA",
      buffType: "RIVAL_READ"
    })
  }),
  mkDilemmaChatTemplate({
    id: "ctx_match_disobey_confront",
    contextTrigger: "POST_MATCH_DISOBEY",
    category: "RAIVA",
    title: "Desobediência em Campo!",
    actorSpecs: [{ role: "FW" }, { role: "MF" }],
    dialogue: (a, ctx) => [
      { idx: 1, text: `Todo mundo viu no último jogo contra o ${ctx.lastMatch?.oppName || "rival"}: o técnico pediu calma e o pessoal saiu desobedecendo ordem em campo!`, tone: "toxic" },
      { idx: 0, text: `Ah, me poupa! Eu vi a brecha e tentei resolver! Não dá para jogar engessado quando a gente não concorda com o plano.`, tone: "toxic" },
      { idx: 1, text: `Professor, se você não botar ordem agora, o vestiário vai virar bagunça!` }
    ],
    options: () => [
      {
        label: `Enquadrar firme: quem desobedecer perde espaço no esquema`,
        approachTag: "Autoridade / +Respeito",
        effects: { respectDelta: 8, indivRespectDelta: -4, chemDelta: -1, pwrDelta: 6, note: "Ordem restabelecida na firmeza" },
        coachLine: `Aqui existe comando! Da próxima vez que ignorar uma ordem tática, vai ouvir no vestiário inteiro!`,
        reactions: [{ idx: 0, text: `...Tudo bem, professor. Entendi o recado.`, tone: "tense" }]
      },
      {
        label: `Ouvir por que desobedeceram e abrir espaço para o estilo Instinto`,
        approachTag: "Estilo Instinto / +Moral",
        tacticsPatch: { style: "free" },
        effects: { respectDelta: 5, indivRespectDelta: 6, affPts: 10, buffType: "MORALE_BOOST", note: "Diálogo recuperou confiança" },
        coachLine: `Se o plano travou vocês, me falem antes, não na birra. Vou dar mais liberdade no estilo Instinto.`,
        reactions: [{ idx: 0, text: `Valeu por escutar, professor. Agora estou fechado com você.`, tone: "hype" }]
      },
      {
        label: `Ignorar o episódio para não criar mais atrito`,
        approachTag: "-Respeito / +Leveza",
        effects: { respectDelta: -6, energyDelta: 3, note: "Elenco sentiu falta de pulso" },
        coachLine: `Esqueçam isso, já passou. Vamos pensar no próximo jogo.`,
        reactions: [{ idx: 1, text: `Se você diz... mas achei brando demais.`, tone: "tense" }]
      }
    ]
  }),
  mkDilemmaChatTemplate({
    id: "ctx_match_disobey_apology",
    contextTrigger: "POST_MATCH_DISOBEY",
    category: "ELOGIO",
    title: "Conversa Franca Pós-Jogo",
    actorSpecs: [{ role: "MF" }, { role: "DF" }],
    dialogue: () => [
      { idx: 0, text: `Professor, sei que no calor do jogo teve lance que a gente fugiu do combinado. Foi mal pela cabeça quente.` },
      { idx: 1, text: `A gente quer ganhar tanto quanto você. Só precisamos alinhar a confiança de novo.` }
    ],
    options: () => [
      {
        label: `Aceitar as desculpas e renovar o pacto de confiança`,
        approachTag: "+Respeito / +Química",
        effects: { respectDelta: 9, indivRespectDelta: 8, chemDelta: 3, affPts: 12, note: "Vestiário reconquistado" },
        coachLine: `Página virada. Eu confio em vocês, e vocês confiam no plano. Vamos juntos!`,
        reactions: [{ idx: 0, text: `Fechado 100%, professor!`, tone: "hype" }]
      },
      {
        label: `Exigir que provem em campo obedecendo a tática`,
        approachTag: "+Respeito / +Duelo",
        effects: { respectDelta: 6, pwrDelta: 10, buffType: "BLOOD_FOCUS", note: "Cobrança produtiva" },
        coachLine: `Desculpa se mostra correndo pelo time no próximo jogo. Quero execução perfeita!`,
        reactions: [{ idx: 1, text: `Pode deixar. Vai ver a diferença.` }]
      },
      {
        label: `Dar bronca fria e encerrar o assunto`,
        approachTag: "-Respeito Individual",
        effects: { respectDelta: -3, indivRespectDelta: -6, note: "Clima continuou distante" },
        coachLine: `Espero mesmo que não se repita.`,
        reactions: [{ idx: 0, text: `Ok...`, tone: "tense" }]
      }
    ]
  }),

  // --- RESPEITO, QUEBRA DE PALAVRA, FADIGA & FAVORITISMO (6) ---
  mkDilemmaChatTemplate({
    id: "ctx_broken_promise_confront",
    contextTrigger: "BROKEN_PROMISE",
    category: "RAIVA",
    title: "Você Quebrou o Combinado!",
    actorSpecs: [{ role: "FW" }, { role: "MF" }],
    dialogue: (a, ctx) => {
      const bp = ctx.brokenPromise || {};
      return [
        { idx: 0, text: `Professor, na boa... a gente combinou 【${bp.label || "a estratégia"}】 aqui no grupo e na hora do jogo você mudou tudo sem avisar?!`, tone: "toxic" },
        { idx: 1, text: `Ficou estranho mesmo, técnico. Se a sua palavra não vale, fica difícil confiar no vestiário.`, tone: "tense" }
      ];
    },
    options: () => [
      {
        label: `Pedir desculpas e admitir que mudou por leitura do rival`,
        approachTag: "Recupera Respeito",
        effects: { respectDelta: 7, indivRespectDelta: 6, chemDelta: 1, note: "Transparência acalmou o elenco" },
        coachLine: `Vocês têm razão, devia ter avisado antes de ajustar a tática. Da próxima eu alinho direto com vocês.`,
        reactions: [{ idx: 0, text: `Beleza, professor. Só avisa a gente antes que fica tudo certo.` }]
      },
      {
        label: `Bancar autoridade: o técnico decide a escalação na hora H`,
        approachTag: "+Poder / -Respeito",
        effects: { respectDelta: -5, indivRespectDelta: -6, pwrDelta: 8, note: "Autoridade dura, elenco desconfiado" },
        coachLine: `Eu escuto sugestões, mas a decisão final na beira do campo é sempre minha.`,
        reactions: [{ idx: 1, text: `Certo... então não promete antes.`, tone: "toxic" }]
      },
      {
        label: `👀 Visualizar e não responder`,
        quality: "IGNORE_SILENT",
        approachTag: "Não se meter"
      }
    ]
  }),
  mkAutoChatTemplate({
    id: "ctx_broken_promise_cold",
    contextTrigger: "BROKEN_PROMISE",
    category: "RAIVA",
    categoryIcon: "🥶",
    title: "Desconfiança no Vestiário",
    actorSpecs: [{ role: "MF" }, { role: "DF" }],
    dialogue: (a, ctx) => {
      const bp = ctx.brokenPromise || {};
      return [
        { idx: 0, text: `Viu que o técnico combinou ${bp.label || "um plano"} e trocou tudo antes do apito?`, tone: "tense" },
        { idx: 1, text: `Vi sim... melhor a gente não depender tanto do que ele fala e se virar em campo.` },
        { idx: 0, text: `Pois é. Vamos focar no nosso jogo.`, tone: "tense" }
      ];
    },
    outcome: () => ({
      kind: "TENSION_FALLOUT",
      tone: "POOR",
      headline: `🥶 Promessa quebrada abalou a confiança`,
      note: "O elenco está menos disposto a seguir ordens cegamente",
      respectDelta: -5,
      indivRespectDelta: -6,
      chemDelta: -2
    })
  }),
  mkDilemmaChatTemplate({
    id: "ctx_low_respect_revolt",
    contextTrigger: "LOW_RESPECT_CONFRONT",
    category: "RAIVA",
    title: "Vestiário Questionando o Técnico",
    actorSpecs: [{ role: "MF" }, { role: "FW" }, { role: "DF" }],
    dialogue: () => [
      { idx: 0, text: `Professor, sendo bem sincero: o vestiário está rachado com suas últimas decisões. Tem gente que não está fechada contigo.`, tone: "toxic" },
      { idx: 1, text: `A gente sente que você não confia no nosso jeito de jogar!`, tone: "toxic" },
      { idx: 2, text: `Se a gente não se acertar hoje, vai ter jogador ignorando o plano em campo.` }
    ],
    options: () => [
      {
        label: `Fazer discurso sincero e abrir espaço para os líderes`,
        approachTag: "++Respeito / +Química",
        tacticsPatch: { style: "free" },
        effects: { respectDelta: 14, indivRespectDelta: 10, chemDelta: 3, affPts: 12, note: "Vestiário reconectado com o técnico" },
        coachLine: `Eu errei em algumas decisões. Quero construir esse título COM vocês, não mandando de longe.`,
        reactions: [{ idx: 0, text: `Era isso que a gente precisava ouvir, professor! Estamos juntos!`, tone: "hype" }]
      },
      {
        label: `Reafirmar liderança com foco total no objetivo`,
        approachTag: "+Respeito / +Duelo",
        effects: { respectDelta: 8, pwrDelta: 10, buffType: "BLOOD_FOCUS", note: "Respeito recuperado na firmeza" },
        coachLine: `Não precisam amar cada ordem minha, mas confiem que quero levantar essa taça tanto quanto vocês!`,
        reactions: [{ idx: 2, text: `Justo. Vamos dar um voto de confiança em campo.` }]
      },
      {
        label: `Bater de frente: quem não quiser jogar, fica fora`,
        approachTag: "-Respeito / +Fúria",
        effects: { respectDelta: -8, indivRespectDelta: -8, pwrDelta: 12, chemDelta: -3, note: "Clima explodiu no vestiário" },
        coachLine: `Se não gostaram, o banco está logo ali! Quem entra em campo obedece!`,
        reactions: [{ idx: 1, text: `Beleza então... vamos ver no que dá.`, tone: "toxic" }]
      }
    ]
  }),
  mkDilemmaChatTemplate({
    id: "ctx_low_respect_ultimatum",
    contextTrigger: "LOW_RESPECT_CONFRONT",
    category: "ELOGIO",
    title: "Ponte de Paz no Vestiário",
    actorSpecs: [{ role: "GK" }, { role: "MF" }],
    dialogue: () => [
      { idx: 0, text: `Técnico, conversei com o pessoal do elenco. O clima estava tenso, mas todo mundo quer vencer esse campeonato.` },
      { idx: 1, text: `Dá um gesto de confiança para o elenco hoje, uma folga leve ou apoio no vestiário, que o grupo fecha contigo de novo.` }
    ],
    options: () => [
      {
        label: `Agradecer aos líderes e dar um voto de confiança total`,
        approachTag: "++Respeito / +Energia",
        effects: { respectDelta: 12, indivRespectDelta: 8, energyDelta: 6, buffType: "LIGHT_LOCKER", note: "Paz selada no vestiário" },
        coachLine: `Obrigado por puxarem essa conversa. Hoje o grupo decide o ritmo do aquecimento, confio em vocês!`,
        reactions: [{ idx: 0, text: `Show!! O clima já mudou da água para o vinho!`, tone: "hype" }]
      },
      {
        label: `Fechar pacto de trabalho duro lado a lado`,
        approachTag: "+Respeito / +XP",
        effects: { respectDelta: 9, xpAmt: 35, affPts: 10, note: "União pelo trabalho" },
        coachLine: `Vou estar junto com vocês em cada treino. Sem distância entre banco e campo.`,
        reactions: [{ idx: 1, text: `É disso que o time precisava!`, tone: "hype" }]
      },
      {
        label: `Dizer que não precisa fazer média com ninguém`,
        approachTag: "-Respeito / +Orgulho",
        effects: { respectDelta: -6, pwrDelta: 6, note: "Distância mantida" },
        coachLine: `Meu trabalho é ganhar jogos, não fazer amizade.`,
        reactions: [{ idx: 0, text: `Entendi... fiz minha parte.`, tone: "tense" }]
      }
    ]
  }),
  mkDilemmaChatTemplate({
    id: "ctx_fatigue_complaint",
    contextTrigger: "FATIGUE_COMPLAINT",
    category: "RAIVA",
    title: "Elenco no Limite do Cansaço",
    actorSpecs: [{ role: "DF" }, { role: "MF" }],
    dialogue: () => [
      { idx: 0, text: `Professor, o elenco todo tá esgotado... já tem gente se arrastando no corredor antes de treinar!`, tone: "tense" },
      { idx: 1, text: `Se a gente entrar no jogo nesse ritmo sem aliviar a intensidade, no segundo tempo ninguém corre.` }
    ],
    options: () => [
      {
        label: `Reduzir a intensidade para Baixa e poupar pernas`,
        approachTag: "Esforço: Baixo / +Respeito",
        tacticsPatch: { intensity: "low" },
        effects: { energyDelta: 10, respectDelta: 5, buffType: "LIGHT_LOCKER", note: "Elenco agradeceu o cuidado" },
        coachLine: `Vocês têm razão. Vamos diminuir o ritmo para economizar fôlego e recuperar o elenco!`,
        reactions: [{ idx: 0, text: `Ufa!! Valeu por ouvir a gente, professor!`, tone: "hype" }]
      },
      {
        label: `Manter ritmo Médio e pedir superação inteligente`,
        approachTag: "Esforço: Médio / +XP",
        tacticsPatch: { intensity: "medium" },
        effects: { xpAmt: 30, respectDelta: 1, energyDelta: 3, note: "Equilíbrio sem parar" },
        coachLine: `Vamos dosar sem perder competitividade. Corram com inteligência!`,
        reactions: [{ idx: 1, text: `Fechado, vamos administrar a bola.` }]
      },
      {
        label: `Ignorar a reclamação: campeão corre até cansado`,
        approachTag: "Alta / +Poder / -Respeito",
        tacticsPatch: { intensity: "high" },
        effects: { pwrDelta: 12, respectDelta: -7, indivRespectDelta: -8, energyDelta: -4, note: "Grupo irritado com sobrecarga" },
        coachLine: `Sem corpo mole! Cansaço é psicológico, quero intensidade alta!`,
        reactions: [{ idx: 0, text: `Nossa... assim você vai quebrar o time inteiro.`, tone: "toxic" }]
      }
    ]
  }),
  mkDilemmaChatTemplate({
    id: "ctx_favoritism_call",
    contextTrigger: "FAVORITISM",
    category: "RAIVA",
    title: "Indireta sobre Favoritismo",
    actorSpecs: [{ role: "FW" }, { role: "DF" }],
    dialogue: (a, ctx) => {
      const favItem = ctx?.favItemTitle ? ` (até ${ctx.favItemTitle})` : "";
      return [
        { idx: 1, text: `Só eu que reparei que todo treino especial e equipamento${favItem} vai para o ${a[0].name}? A gente aqui também rala todo dia, professor.`, tone: "tense" },
        { idx: 0, text: `Ei, eu não pedi nada! Só aproveitei as oportunidades que o técnico deu.` }
      ];
    },
    options: (a) => [
      {
        label: `Reconhecer e dar atenção especial para ${a[1].name} agora`,
        approachTag: "+Respeito / +Sintonia",
        effects: { respectDelta: 5, indivRespectDelta: 6, xpAmt: 40, affPts: 12, note: `${a[1].name} se sentiu valorizado` },
        coachLine: `Justo, ${a[1].name}. Vou equilibrar melhor os treinos, hoje o foco extra é seu!`,
        reactions: [{ idx: 1, text: `Valeu, professor! Era só isso que eu queria sentir.`, tone: "hype" }]
      },
      {
        label: `Explicar que investir no craque ajuda o time todo`,
        approachTag: "+Poder / -Respeito Ind.",
        effects: { pwrDelta: 10, respectDelta: -2, indivRespectDelta: -6, indivRespectIdxs: [1], note: `${a[1].name} não engoliu bem` },
        coachLine: `Cada escolha é pelo bem do time. Quando ${a[0].name} fica mais forte, todos ganham.`,
        reactions: [{ idx: 1, text: `Tudo bem...`, tone: "tense" }]
      },
      {
        label: `👀 Visualizar e não se meter`,
        quality: "IGNORE_SILENT",
        approachTag: "Não se meter"
      }
    ]
  }),

  // --- MICRO-ARCOS CAPÍTULO 2 (6) ---
  mkDilemmaChatTemplate({
    id: "ctx_arc_feud_reconcile",
    contextTrigger: "ARC_FEUD_CH2",
    category: "RAIVA",
    categoryIcon: "🔥",
    title: "Cap. 2: Hora de Resolver a Treta",
    actorSpecs: [{ role: "FW" }, { role: "MF" }],
    dialogue: (a) => [
      { idx: 0, text: `Professor, desde aquela briga passada eu e o ${a[1].name} quase não nos falamos. Em campo está atrapalhando.`, tone: "tense" },
      { idx: 1, text: `Concordo. Ou a gente enterra o machado hoje de vez, ou assume que vai jogar cada um por si.` }
    ],
    options: (a) => [
      {
        label: `Colocar os dois para treinar uma jogada combinada juntos`,
        approachTag: "✨ Reconciliação + Técnica!",
        effects: { affPts: 32, chemDelta: 4, respectDelta: 5, setArc: "RECONCILIADOS", grantCoopAttempt: true, buffType: "COOP_SYNC", note: "A treta virou química explosiva!" },
        coachLine: `Ninguém sai do campo hoje até vocês acertarem dez tabelas seguidas. Vão se entender jogando!`,
        reactions: [
          { idx: 0, text: `Haha... pior que no décimo passe a gente até riu! Foi mal por tudo, ${a[1].name}.`, tone: "hype" },
          { idx: 1, text: `Esquece o passado. Agora somos imparáveis!`, tone: "hype" }
        ]
      },
      {
        label: `Transformar a treta em rivalidade saudável (quem joga mais)`,
        approachTag: "⚔️ Rivalidade / +Poder",
        effects: { pwrDelta: 16, chemDelta: -1, respectDelta: 2, setArc: "RIVALIDADE_FRIA", buffType: "BLOOD_FOCUS", note: "Rivalidade interna elevou o nível individual" },
        coachLine: `Não precisam virar melhores amigos, disputem para ver quem decide mais jogos pelo time!`,
        reactions: [
          { idx: 0, text: `Desafio aceito! Vou fazer mais que ele.`, tone: "hype" },
          { idx: 1, text: `Pode apostar que não vai!`, tone: "hype" }
        ]
      },
      {
        label: `👀 Visualizar e deixar resolverem sozinhos`,
        quality: "IGNORE_SILENT",
        approachTag: "Não se meter"
      }
    ]
  }),
  mkAutoChatTemplate({
    id: "ctx_arc_feud_breakthrough",
    contextTrigger: "ARC_FEUD_CH2",
    category: "ELOGIO",
    categoryIcon: "✨",
    title: "Cap. 2: As Pazes no Vestiário",
    actorSpecs: [{ role: "FW" }, { role: "DF" }],
    dialogue: (a) => [
      { idx: 0, text: `Ei ${a[1].name}... passei aqui só para dizer que exagerei naquela discussão passada. Foi mal mesmo.` },
      { idx: 1, text: `Que nada, eu também fui cabeça dura. A gente só quer ganhar esse torneio.` },
      { idx: 0, text: `Toca aqui então! No próximo jogo eu te cubro se precisar!`, tone: "hype" },
      { idx: 1, text: `Fechado! Clima zerado!`, tone: "hype" }
    ],
    outcome: () => ({
      kind: "COOP_BREAKTHROUGH",
      headline: `✨ Reconciliação espontânea!`,
      note: "A antiga treta foi superada e fortaleceu ainda mais o elenco",
      affPts: 28,
      chemDelta: 4,
      respectDelta: 3,
      setArc: "RECONCILIADOS",
      buffType: "MORALE_BOOST"
    })
  }),
  mkDilemmaChatTemplate({
    id: "ctx_arc_feud_escalate",
    contextTrigger: "ARC_FEUD_CH2",
    category: "RAIVA",
    categoryIcon: "💥",
    title: "Cap. 2: A Treta Voltou Pior",
    actorSpecs: [{ role: "MF" }, { role: "DF" }],
    dialogue: (a) => [
      { idx: 0, text: `Não dá mais, professor! O ${a[1].name} deu uma entrada dura em mim no coletivo de propósito!`, tone: "toxic" },
      { idx: 1, text: `Se não aguenta dividida de treino, pede para sair! Você que veio provocar primeiro!`, tone: "toxic" }
    ],
    options: () => [
      {
        label: `Intervir com pulso firme e impor respeito mútuo`,
        approachTag: "+Respeito / +Foco",
        effects: { respectDelta: 6, affPts: 10, setArc: "RIVALIDADE_FRIA", buffType: "BLOOD_FOCUS", note: "Conflito contido pela autoridade" },
        coachLine: `PAROU OS DOIS! Aqui ninguém machuca companheiro. Canalizem essa raiva contra o adversário!`,
        reactions: [{ idx: 0, text: `Entendido, professor... não vai se repetir.` }]
      },
      {
        label: `Sentar com os dois em particular e mediar na calma`,
        approachTag: "✨ Reconciliar / -Energia",
        effects: { affPts: 24, chemDelta: 3, energyDelta: -3, respectDelta: 4, setArc: "RECONCILIADOS", note: "Conversa longa zerou a mágoa" },
        coachLine: `Venham os dois aqui fora. A gente só volta para o campo quando vocês apertarem as mãos.`,
        reactions: [{ idx: 1, text: `Valeu por conversar com a gente sem gritar, professor.` }]
      },
      {
        label: `👀 Visualizar e não se meter`,
        quality: "IGNORE_SILENT",
        approachTag: "Não se meter"
      }
    ]
  }),
  mkAutoChatTemplate({
    id: "ctx_arc_bond_evolve",
    contextTrigger: "ARC_BOND_CH2",
    category: "CRIAR_TECNICA",
    categoryIcon: "⚡",
    title: "Cap. 2: Dupla Inseparável!",
    actorSpecs: [{ role: "FW" }, { role: "MF" }],
    dialogue: (a) => [
      { idx: 0, text: `Desde que a gente engrenou junto, eu já sei onde você vai tocar só pelo jeito que você pisa na grama, ${a[1].name}!`, tone: "hype" },
      { idx: 1, text: `Telepatia pura! Testamos aquela variação nova hoje cedo e saiu perfeita de primeira!`, tone: "hype" },
      { idx: 0, text: `O próximo goleiro não faz ideia do que espera por ele!`, tone: "hype" }
    ],
    outcome: () => ({
      kind: "COOP_BREAKTHROUGH",
      headline: `⚡ Parceria evoluiu para sintonia máxima!`,
      note: "A conexão construída nas últimas rodadas deu frutos",
      affPts: 26,
      chemDelta: 3,
      xpAmt: 35,
      setArc: "MELHORES_AMIGOS",
      buffType: "COOP_SYNC"
    })
  }),
  mkDilemmaChatTemplate({
    id: "ctx_arc_bond_trio",
    contextTrigger: "ARC_BOND_CH2",
    category: "TATICA_RIVAL",
    title: "Cap. 2: Esquema em Torno da Dupla",
    actorSpecs: [{ role: "FW" }, { role: "MF" }],
    dialogue: (a) => [
      { idx: 0, text: `Professor, eu e o ${a[1].name} estamos voando juntos! Que tal montar o próximo jogo girando em torno da nossa tabela?` },
      { idx: 1, text: `Se você liberar a Rota do Céu para a gente, a gente rasga qualquer marcação!` }
    ],
    options: () => [
      {
        label: `Aprovar! Ativar Rota do Céu focada na dupla`,
        approachTag: "Rota do Céu / +Combinada",
        tacticsPatch: { hissatsuTactic: "route_of_sky", aceActorIdx: 0 },
        effects: { pwrDelta: 12, affPts: 16, respectDelta: 3, buffType: "COOP_SYNC", note: "Dupla assumiu o protagonismo" },
        coachLine: `Aprovado! Vamos de Rota do Céu com vocês comandando o ritmo!`,
        reactions: [{ idx: 0, text: `Vamos dar show!!`, tone: "hype" }]
      },
      {
        label: `Manter o equilíbrio coletivo para não sobrecarregar os dois`,
        approachTag: "+Química / +Leveza",
        effects: { chemDelta: 3, affPts: 10, respectDelta: 2, buffType: "LIGHT_LOCKER", note: "Time inteiro envolvido" },
        coachLine: `Vocês são nossa arma, mas quero o time todo participando para não ficar previsível.`,
        reactions: [{ idx: 1, text: `Faz sentido, professor. Vamos puxar os outros junto!` }]
      }
    ]
  }),
  mkAutoChatTemplate({
    id: "ctx_arc_bond_praise_coach",
    contextTrigger: "ARC_BOND_CH2",
    category: "ELOGIO",
    categoryIcon: "🫡",
    title: "Cap. 2: Elenco Fechado com Você",
    actorSpecs: [{ role: "MF" }, { role: "DF" }],
    dialogue: () => [
      { idx: 0, text: `Sabe o que mudou nesse time? O jeito que o técnico conduziu a gente nas últimas rodadas.` },
      { idx: 1, text: `Demais! Hoje todo mundo entra em campo sabendo que pode confiar no plano e no colega do lado.`, tone: "hype" },
      { idx: 0, text: `Valeu por acreditar na gente, professor! Vamos buscar esse título juntos!`, tone: "hype" }
    ],
    outcome: () => ({
      kind: "CHEMISTRY_BOND",
      headline: `🫡 Respeito ao Técnico em alta!`,
      note: "A parceria do elenco fortaleceu a confiança na comissão técnica",
      affPts: 20,
      chemDelta: 3,
      respectDelta: 6,
      indivRespectDelta: 6,
      buffType: "MORALE_BOOST"
    })
  }),

  // --- 4 DILEMAS COTIDIANOS ESPONTÂNEOS COM OPÇÃO "VISUALIZAR E NÃO SE METER" ---
  mkDilemmaChatTemplate({
    id: "dilemma_silent_music_fight",
    category: "RESENHA",
    title: "Guerra pela Caixa de Som",
    actorSpecs: [{ role: "FW" }, { role: "GK" }],
    dialogue: (a) => [
      { idx: 0, text: pickChatVariant([`Quem tirou meu rock pesado da caixa de som antes do aquecimento?! Assim não dá para entrar pilhado!`, `De novo essa música calma no vestiário, ${a[1].name}? Quero som alto para acordar!`]) },
      { idx: 1, text: `Essa barulheira me dá dor de cabeça! Preciso de concentração, não de show de metal!`, tone: "tense" }
    ],
    options: () => [
      {
        label: `Revezar uma música de cada um no vestiário`,
        approachTag: "+Leveza / +Sintonia",
        effects: { affPts: 12, energyDelta: 3, respectDelta: 2, buffType: "LIGHT_LOCKER", note: "Trégua musical selada" },
        coachLine: `Uma música animada, uma calma. Todo mundo feliz e focado!`,
        reactions: [{ idx: 0, text: `Justo, aceito o acordo!` }]
      },
      {
        label: `Proibir som alto: foco total no silêncio`,
        approachTag: "+Foco / -Clima",
        effects: { pwrDelta: 8, chemDelta: -1, respectDelta: 1, buffType: "RIVAL_READ", note: "Vestiário sério" },
        coachLine: `Desliga a caixa de som. Hoje quero concentração silenciosa.`,
        reactions: [{ idx: 1, text: `Obrigado, professor.` }]
      },
      {
        label: `👀 Visualizar e não se meter`,
        quality: "IGNORE_SILENT",
        approachTag: "Não se meter"
      }
    ]
  }),
  mkDilemmaChatTemplate({
    id: "dilemma_silent_late_training",
    category: "RAIVA",
    title: "Atraso no Treino da Manhã",
    actorSpecs: [{ role: "DF", voices: ["STOIC_WALL", "CAPTAIN_FIRE", "TACTICIAN"] }, { role: "FW", voices: ["REBEL_TROLL", "CHILL_JOKER", "SPEED_SPARK"] }],
    dialogue: (a) => [
      { idx: 0, text: `Todo mundo no campo às 7h e o ${a[1].name} apareceu 20 minutos atrasado bocejando!`, tone: "toxic" },
      { idx: 1, text: `O trem atrasou, cara! Já pedi desculpa e corri dobrado no aquecimento!`, tone: "tense" }
    ],
    options: (a) => [
      {
        label: `Aplicar voltas extras no campo como regra igual para todos`,
        approachTag: "+Respeito / +XP / -Energia",
        effects: { respectDelta: 4, xpAmt: 30, energyDelta: -3, note: "Disciplina justa mantida" },
        coachLine: `Regra é regra: 5 voltas extras no campo e assunto encerrado, ${a[1].name}.`,
        reactions: [{ idx: 1, text: `Beleza, justo. Já vou pagar as voltas.` }]
      },
      {
        label: `Relevar desta vez pelo atraso do transporte`,
        approachTag: "+Moral / -Respeito?",
        effects: { energyDelta: 3, affPts: 6, respectDelta: -2, indivRespectDelta: 5, indivRespectIdxs: [1], note: `${a[0].name} achou brando` },
        coachLine: `Transporte falha mesmo. Só sai mais cedo amanhã, está liberado.`,
        reactions: [{ idx: 0, text: `Hm... tudo bem, então.`, tone: "tense" }]
      },
      {
        label: `👀 Visualizar e não se meter`,
        quality: "IGNORE_SILENT",
        approachTag: "Não se meter"
      }
    ]
  }),
  mkDilemmaChatTemplate({
    id: "dilemma_silent_shirt_number",
    category: "CRIAR_TECNICA",
    title: "Quem Bate as Bolas Paradas?",
    actorSpecs: [{ role: "MF" }, { role: "FW" }],
    dialogue: (a) => [
      { idx: 0, text: `Eu tenho mais curva no chute, devia bater todas as faltas e escanteios!` },
      { idx: 1, text: `Curva não ganha jogo se não tiver força! Deixa comigo que eu mando míssil!` }
    ],
    options: (a) => [
      {
        label: `Faltas de longe com ${a[1].name}, cruzamentos com ${a[0].name}`,
        approachTag: "+Sintonia / +Combinada",
        effects: { affPts: 14, xpAmt: 25, respectDelta: 3, buffType: "COOP_SYNC", note: "Especialidades bem divididas" },
        coachLine: `Bola na área é de ${a[0].name}, bomba para o gol é de ${a[1].name}. Simples!`,
        reactions: [{ idx: 0, text: `Perfeito, faz total sentido!`, tone: "hype" }]
      },
      {
        label: `Fazer um desafio de 5 cobranças no treino agora`,
        approachTag: "+Poder / -Energia",
        effects: { pwrDelta: 12, xpAmt: 35, energyDelta: -4, note: "Disputa acirrou a pontaria" },
        coachLine: `Resolvam na bola: quem acertar mais no ângulo assume as cobranças!`,
        reactions: [{ idx: 1, text: `Fechado!! Separe as bolas!`, tone: "hype" }]
      },
      {
        label: `👀 Visualizar e não se meter`,
        quality: "IGNORE_SILENT",
        approachTag: "Não se meter"
      }
    ]
  }),
  mkDilemmaChatTemplate({
    id: "dilemma_silent_diet_snack",
    category: "RESENHA",
    title: "Flagra na Lanchonete",
    actorSpecs: [{ role: "DF", voices: ["CHILL_JOKER", "REBEL_TROLL", "SPEED_SPARK"] }, { role: "MF", voices: ["CHILL_JOKER", "REBEL_TROLL", "SPEED_SPARK"] }],
    dialogue: (a) => [
      { idx: 0, text: `Professor, flagrei o ${a[1].name} comendo dois hambúrgueres gigantes na véspera do jogo!` },
      { idx: 1, text: `Dedo-duro!! 😂 Era carboidrato estratégico para aguentar correr 90 minutos!` }
    ],
    options: () => [
      {
        label: `Entrar na zoeira e liberar um lanche leve para o grupo`,
        approachTag: "+Energia / +Leveza",
        effects: { energyDelta: 5, affPts: 14, respectDelta: 2, buffType: "LIGHT_LOCKER", note: "Vestiário riu e relaxou" },
        coachLine: `Só perdoo se fizer assistência amanhã! Mas hoje está liberado relaxar.`,
        reactions: [{ idx: 1, text: `Anotado, professor! Vou voar em campo!`, tone: "hype" }]
      },
      {
        label: `Puxar a orelha: foco na preparação física`,
        approachTag: "+Foco / +XP",
        effects: { xpAmt: 25, pwrDelta: 6, respectDelta: 2, note: "Compromisso profissional" },
        coachLine: `Sem exagero antes de decisão. Quero todo mundo leve no aquecimento!`,
        reactions: [{ idx: 1, text: `Combinado, foi só hoje!` }]
      },
      {
        label: `👀 Visualizar e não se meter`,
        quality: "IGNORE_SILENT",
        approachTag: "Não se meter"
      }
    ]
  })
);

function pushNextMatchChatBuff(t, newBuff) {
  if (!t || !newBuff) return;
  if (!Array.isArray(t.nextMatchChatBuffs)) t.nextMatchChatBuffs = [];
  const existing = t.nextMatchChatBuffs.find((b) => b.type === newBuff.type);
  if (existing) {
    const merged = new Set([...(existing.playerIds || []), ...(newBuff.playerIds || [])]);
    existing.playerIds = [...merged];
  } else {
    t.nextMatchChatBuffs.push({
      type: newBuff.type,
      label: newBuff.label,
      desc: newBuff.desc || "",
      playerIds: Array.isArray(newBuff.playerIds) ? [...newBuff.playerIds] : []
    });
  }
}

function pickWeightedChatCategory(t, actors) {
  const teamChem = typeof calcSquadStats === "function" ? (calcSquadStats()?.chem || 45) : 45;
  const energy = typeof getTeamEnergy === "function" ? getTeamEnergy() : 85;
  const weights = {
    RAIVA: teamChem < 35 || energy < 60 ? 2.8 : 1.5,
    CRIAR_TECNICA: teamChem >= 50 ? 2.6 : 1.7,
    ELOGIO: teamChem >= 45 ? 2.1 : 1.2,
    TATICA_RIVAL: 1.8,
    RESENHA: 1.6
  };
  const cats = Object.keys(weights);
  const sum = cats.reduce((a, c) => a + weights[c], 0);
  let r = Math.random() * sum;
  for (const c of cats) {
    r -= weights[c];
    if (r <= 0) return c;
  }
  return "RESENHA";
}

function formatChatTimestamp(baseMin, idx = 0) {
  const tot = (Number(baseMin) || 920) + idx;
  const hh = String(Math.floor(tot / 60) % 24).padStart(2, "0");
  const mm = String(tot % 60).padStart(2, "0");
  return `${hh}:${mm}`;
}

function stampThreadTimestamps(msgs, baseMin) {
  if (!Array.isArray(msgs)) return [];
  return msgs.map((m, i) => ({
    ...m,
    time: m.time || formatChatTimestamp(baseMin, i)
  }));
}

const CHAT_FINDABLE_ITEMS = [
  { id: "shoes_thunder", title: "Chuteiras do Trovão", roles: ["FW", "MF", "DF"], bonusPower: 14, spdBoost: 2, bonusStats: { vel: 2, tec: 1 }, iconKey: "itemShoesThunder" },
  { id: "shoes_legend", title: "Chuteiras Lendárias", roles: ["FW", "MF"], bonusPower: 16, spdBoost: 2, bonusStats: { for: 2, vel: 1 }, iconKey: "itemShoesLegend" },
  { id: "glove_legend", title: "Luvas Lendárias", roles: ["GK"], bonusPower: 18, spdBoost: 0, bonusStats: { def: 2, fis: 1 }, iconKey: "itemGloveLegend" },
  { id: "raimon_keeper_gloves", title: "Luvas da Torre de Aço", roles: ["GK"], bonusPower: 16, spdBoost: 0, bonusStats: { def: 2, fis: 1 }, iconKey: "itemGloveRaimon" },
  { id: "spike_block", title: "Travas de Bloqueio", roles: ["DF"], bonusPower: 16, spdBoost: 0, bonusStats: { def: 2, fis: 1 }, iconKey: "itemSpikeBlock" },
  { id: "tactical_visor", title: "Óculos Táticos do Estrategista", roles: ["MF", "DF"], bonusPower: 14, spdBoost: 1, bonusStats: { tec: 2, vel: 1 }, iconKey: "itemGogglesTactical" },
  { id: "misanga_friend", title: "Pulseira da Amizade", roles: ["MF", "FW", "DF", "GK"], bonusPower: 12, spdBoost: 1, bonusStats: { tec: 1, fis: 1, vel: 1 }, iconKey: "itemMisangaFriend" },
  { id: "captain_armband", title: "Braçadeira Dourada do Capitão", roles: ["MF", "DF", "GK", "FW"], bonusPower: 15, spdBoost: 0, bonusStats: { for: 1, tec: 1, fis: 1 }, iconKey: "captain" },
  { id: "keshin_charm", title: "Amuleto da Incorporação", roles: ["GK", "DF", "MF", "FW"], bonusPower: 15, spdBoost: 0, bonusStats: { for: 1, def: 1, fis: 1 }, iconKey: "keshinCoin" },
  { id: "lucky_amulet", title: "Talismã da Fortuna de Inazuma", roles: ["GK", "DF", "MF", "FW"], bonusPower: 12, spdBoost: 1, bonusStats: { tec: 1, fis: 1, vel: 1 }, iconKey: "itemBraceletFortune" }
];

function applyChatEnergyDeltaSafe(delta, targetSlotIds = null) {
  const d = Number(delta) || 0;
  if (d === 0) return Math.round(typeof getTeamEnergy === "function" ? getTeamEnergy() : 100);
  if (typeof isStoryMode === "function" && isStoryMode() && typeof adjustPlayerCondition === "function") {
    const sr = state.storyRun;
    const targets = Array.isArray(targetSlotIds) && targetSlotIds.length > 0
      ? targetSlotIds.map((sid) => state.squad?.[sid]).filter(Boolean)
      : [...Object.values(state.squad || {}), ...(Array.isArray(sr?.bench) ? sr.bench : [])].filter(Boolean);
    targets.forEach((p) => adjustPlayerCondition(p, d));
    if (typeof syncTeamEnergyFromConditions === "function") {
      return Math.round(syncTeamEnergyFromConditions());
    }
  }
  return typeof adjustTeamEnergy === "function" ? Math.round(adjustTeamEnergy(d)) : 100;
}

function grantFoundItemFromChat(t, targetSlotId, preferredItemId = null) {
  const player = targetSlotId ? state.squad?.[targetSlotId] : null;
  if (!player) return null;
  const slots = typeof getSlots === "function" ? getSlots() : [];
  const role = slots.find((s) => s.id === targetSlotId)?.role || player.pos || "MF";
  if (!Array.isArray(player.equippedItems)) player.equippedItems = [];
  const ownedIds = new Set(player.equippedItems.map((it) => it.id));

  const canEquipCandidate = (it) => {
    if (!it) return false;
    if (typeof canPlayerEquipItem === "function") return canPlayerEquipItem(player, it).ok;
    return !ownedIds.has(it.id);
  };

  if (typeof isStoryMode === "function" && isStoryMode() && typeof STORY_MGR_EQUIPMENT !== "undefined" && typeof applyStoryEquipmentItem === "function") {
    let eq = preferredItemId ? STORY_MGR_EQUIPMENT.find((it) => it.id === preferredItemId && canEquipCandidate(it)) : null;
    if (!eq) {
      const rolePool = STORY_MGR_EQUIPMENT.filter((it) => canEquipCandidate(it) && it.roles.includes(role));
      const pool = rolePool.length > 0 ? rolePool : STORY_MGR_EQUIPMENT.filter((it) => canEquipCandidate(it));
      if (pool.length > 0) eq = pool[Math.floor(Math.random() * pool.length)];
    }
    if (eq && applyStoryEquipmentItem(player, eq)) {
      return { kind: "ITEM", title: eq.title, playerName: player.name, powerGain: 0, gainLabel: eq.desc };
    }
    if (typeof gainPlayerXp === "function") gainPlayerXp(player, 35, role);
    return { kind: "KIT", title: "Kit de Treino Secreto", playerName: player.name, powerGain: 0, gainLabel: "+35 XP" };
  }

  let itemDef = preferredItemId ? CHAT_FINDABLE_ITEMS.find((it) => it.id === preferredItemId && canEquipCandidate(it)) : null;
  if (!itemDef) {
    const roleMatches = CHAT_FINDABLE_ITEMS.filter((it) => canEquipCandidate(it) && it.roles.includes(role));
    const pool = roleMatches.length > 0 ? roleMatches : CHAT_FINDABLE_ITEMS.filter((it) => canEquipCandidate(it));
    if (pool.length > 0) {
      itemDef = pool[Math.floor(Math.random() * pool.length)];
    }
  }

  if (itemDef) {
    player.bonusPower = (player.bonusPower || 0) + itemDef.bonusPower;
    if (itemDef.spdBoost) player.bonusSpd = (player.bonusSpd || 0) + itemDef.spdBoost;
    if (!player.bonusStats) player.bonusStats = { for: 0, tec: 0, def: 0, vel: 0, fis: 0 };
    Object.keys(itemDef.bonusStats || {}).forEach((k) => {
      player.bonusStats[k] = (player.bonusStats[k] || 0) + itemDef.bonusStats[k];
    });
    const icon = (typeof UI === "object" && UI && UI[itemDef.iconKey]) ? UI[itemDef.iconKey] : "";
    const itemSlot = typeof getEquipmentItemSlot === "function" ? getEquipmentItemSlot(itemDef) : "";
    player.equippedItems.push({ id: itemDef.id, title: itemDef.title, ...(itemSlot ? { slot: itemSlot } : {}), icon });
    return { kind: "ITEM", title: itemDef.title, playerName: player.name, powerGain: itemDef.bonusPower };
  }

  // Fallback se já tiver todos os itens da lista
  player.bonusPower = (player.bonusPower || 0) + 14;
  if (typeof gainPlayerXp === "function") gainPlayerXp(player, 35, role);
  return { kind: "KIT", title: "Kit de Treino Secreto", playerName: player.name, powerGain: 14 };
}

function canLearnCoopMoveFromChat(t, quality = "GREAT", opts = {}) {
  const curStage = t?.prep?.nextStageIdx ?? t?.stageIndex ?? 0;
  const learnedCount = t?.chatCoopLearnCount || 0;
  const lastStage = Number.isFinite(t?.lastChatCoopLearnStage) ? t.lastChatCoopLearnStage : -99;
  const cap = opts.forceCoopByFriendship ? 10 : 8;
  if (learnedCount >= cap) return false;
  if (!opts.forceCoopByFriendship && learnedCount > 0 && curStage - lastStage < 2) return false;
  if (opts.forceAllowed || opts.forceCoopByFriendship) return true;
  const bonus = Number(opts.friendshipBonus) || 0;
  const prob = (quality === "GREAT" ? (learnedCount === 0 ? 0.72 : 0.45) : quality === "GOOD" ? 0.14 : 0) + bonus;
  return Math.random() < Math.min(0.95, prob);
}

function makeChatBuffByType(buffType, playerIds) {
  const pids = Array.isArray(playerIds) ? playerIds : [];
  const defs = {
    BLOOD_FOCUS: {
      label: "🔥 Sangue nos Olhos (+Duelo)",
      desc: "Participantes recebem +1.05 de duelo na próxima partida"
    },
    COOP_SYNC: {
      label: "⚡ Sincronia Combinada (+Dupla/Passe)",
      desc: "Mais força em técnicas combinadas (+0.95) e 12% menos interceptações"
    },
    MORALE_BOOST: {
      label: "🌟 Moral Inspirada (+Duelo & Fôlego)",
      desc: "+0.75 de duelo acima de 55% de fôlego e 6% menos desgaste"
    },
    RIVAL_READ: {
      label: "📋 Leitura do Rival (+Zaga / -14% Int.)",
      desc: "+0.55 em duelos defensivos/GK e 14% menos interceptações"
    },
    LIGHT_LOCKER: {
      label: "😄 Vestiário Leve (-12% Cansaço & +Intervalo)",
      desc: "12% menos gasto de stamina e +8 de fôlego no intervalo"
    },
    FIRST_HALF_BLITZ: {
      label: "🚀 Blitz Inicial (+Ataque até 35')",
      desc: "+1.15 em chutes e dribles até os 35 minutos"
    },
    SECOND_HALF_SURGE: {
      label: "💪 Virada no 2º Tempo (+Duelo 46'+)",
      desc: "+1.25 de duelo no segundo tempo ou quando estiver atrás no placar"
    },
    KEEPER_WALL_AURA: {
      label: "🧱 Muralha Blindada (+GK/DF)",
      desc: "+1.15 de duelo para goleiro e defensores"
    },
    RIVALRY_SPARK: {
      label: "⚔️ Faísca Rival (+1.35 Duelo / +14% Cansaço)",
      desc: "Bônus ofensivo e defensivo intenso ao custo de maior gasto de fôlego",
      isTradeoff: true
    },
    ELEMENTAL_EDGE: {
      label: "✨ Sintonia Elemental (+SH/OF)",
      desc: "+1.00 em chutes e dribles explorando vantagem elemental"
    },
    LOCKER_TENSION: {
      label: "💢 Tensão no Vestiário (-0.65 Duelo / +12% Int.)",
      desc: "Clima pesado reduz duelos e facilita interceptações do adversário",
      isDebuff: true
    }
  };
  const d = defs[buffType];
  if (!d) return null;
  return {
    type: buffType,
    label: d.label,
    desc: d.desc,
    isDebuff: Boolean(d.isDebuff),
    isTradeoff: Boolean(d.isTradeoff),
    playerIds: pids
  };
}

function pickExtraGroupChatActors(actors, coreActors, desiredExtraCount, t = state.tournament) {
  if (!Array.isArray(actors) || desiredExtraCount <= 0) return [];
  const used = new Set((coreActors || []).map((a) => a.slotId));
  const counts = t && typeof t.chatActorCounts === "object" && t.chatActorCounts ? t.chatActorCounts : {};
  const lastSet = new Set(Array.isArray(t?.lastChatActorIds) ? t.lastChatActorIds : []);
  const extras = [];
  for (let i = 0; i < desiredExtraCount; i++) {
    const avail = actors.filter((a) => !used.has(a.slotId));
    if (avail.length === 0) break;
    const scored = avail.map((a) => ({
      actor: a,
      score: (counts[a.id] || 0) * 10 + (lastSet.has(a.id) ? 12 : 0) + Math.random() * 8
    }));
    scored.sort((x, y) => x.score - y.score);
    const chosen = scored[0].actor;
    used.add(chosen.slotId);
    extras.push(chosen);
  }
  return extras;
}

function buildSquadGroupChimeIns(participants, coreCount, category, interactionMode, ctx = {}) {
  if (typeof buildDynamicGroupChimeIns === "function") {
    return buildDynamicGroupChimeIns(participants, coreCount, category, interactionMode, ctx, state?.tournament);
  }
  const out = [];
  if (!Array.isArray(participants) || participants.length <= coreCount) return out;
  const opp = ctx.oppName || "o próximo adversário";
  const a0 = participants[0] || { name: "Companheiro" };
  const e1Idx = coreCount;
  const e2Idx = coreCount + 1;
  const e1 = participants[e1Idx];
  const e2 = participants[e2Idx];
  const e3 = participants[coreCount + 2];

  const byCatLine1 = {
    RAIVA: [
      `Calma aí, vocês dois. No grupo inteiro todo mundo está escutando essa discussão.`,
      `Deixa eu entrar no meio rapidinho: o clima pesado antes de pegar ${opp} só atrapalha nosso vestiário.`,
      `Olha o tom da conversa, pessoal... somos do mesmo time dentro de campo.`
    ],
    CRIAR_TECNICA: [
      `Se essa jogada pegar embalo nos treinos, eu ajudo a puxar a marcação para abrir o corredor de vocês!`,
      `Fico imaginando a cara da defesa de ${opp} tentando adivinhar essa combinação!`,
      `Posso entrar dando apoio no segundo toque se a marcação apertar em cima de vocês.`
    ],
    ELOGIO: [
      `Concordo totalmente! O ambiente do nosso elenco cresce a cada treino juntos.`,
      `Dá orgulho fazer parte de um grupo assim antes de encarar ${opp}.`,
      `Quando a sintonia bate fora de campo, em campo a bola parece correr sozinha.`
    ],
    TATICA_RIVAL: [
      `Estava observando o mesmo detalhe de ${opp} no vídeo! Se fecharmos esse espaço, eles travam.`,
      `Para o meu setor também muda bastante conforme o plano que escolhermos contra ${opp}.`,
      `Boa leitura! Eu posso ajustar minha recomposição para ajudar nessa estratégia.`
    ],
    RESENHA: [
      `Cheguei agora no grupo e já estão aprontando antes do jogo contra ${opp}!`,
      `Não me deixem de fora dessa resenha no vestiário não!`,
      `Esse elenco tem uma energia única, até no intervalo do treino rende história.`
    ]
  };
  let lastIdx = -1;
  let lastName = "";
  if (Array.isArray(ctx.existingMessages)) {
    for (let k = ctx.existingMessages.length - 1; k >= 0; k--) {
      const prev = ctx.existingMessages[k];
      if (!prev || prev.speakerRole === "SYSTEM") continue;
      if (prev.speakerRole === "COACH") break;
      lastIdx = Number.isInteger(prev.senderIdx) ? prev.senderIdx : -1;
      lastName = String(prev.speakerName || "").trim();
      break;
    }
  }
  const canSpeak = (idx, actor) => {
    if (!actor) return false;
    if (idx === lastIdx) return false;
    const nm = String(actor.name || "").trim();
    if (lastName && nm && nm === lastName) return false;
    return true;
  };
  const markSpoke = (idx, actor) => {
    lastIdx = idx;
    lastName = String(actor?.name || "").trim();
  };
  if (canSpeak(e1Idx, e1)) {
    const tone1 = category === "RAIVA" ? "tense" : category === "CRIAR_TECNICA" ? "idea" : category === "ELOGIO" ? "praise" : "normal";
    out.push(mkSpontaneousMsg(participants, e1Idx, pickChatVariant(byCatLine1[category] || byCatLine1.RESENHA), tone1));
    markSpoke(e1Idx, e1);
  }
  if (canSpeak(e2Idx, e2) && (interactionMode === "AUTO_COMPLETE" || Math.random() < 0.72)) {
    const line2 = pickChatVariant([
      `Exatamente o que eu ia falar! ${a0.name} levantou um ponto que envolve o time todo.`,
      `Estou acompanhando tudo aqui, o que decidirmos agora vai refletir direto contra ${opp}.`,
      `Podem contar comigo também no que precisarem em campo.`,
      `Se todo mundo remar para o mesmo lado, ${opp} não segura nosso ritmo.`
    ]);
    out.push(mkSpontaneousMsg(participants, e2Idx, line2, category === "RAIVA" ? "calm" : "hype"));
    markSpoke(e2Idx, e2);
  }
  const e3Idx = coreCount + 2;
  if (canSpeak(e3Idx, e3) && interactionMode === "AUTO_COMPLETE") {
    const line3 = pickChatVariant([
      `Fechado com vocês! O elenco inteiro sente quando o grupo se movimenta junto.`,
      `Boa! Agora ficou muito mais claro para todo mundo do time.`
    ]);
    out.push(mkSpontaneousMsg(participants, e3Idx, line3, "calm"));
    markSpoke(e3Idx, e3);
  }
  return out;
}

function buildSilentResolutionDialogue(participants, coreCount, silentMatured, category, ctx = {}) {
  if (typeof buildDynamicSilentResolution === "function") {
    return buildDynamicSilentResolution(participants, coreCount, silentMatured, category, ctx, state?.tournament);
  }
  if (!Array.isArray(participants) || participants.length === 0) return [];
  const opp = ctx.oppName || "o adversário";
  let lastSpIdx = -1;
  let lastSpName = "";
  if (Array.isArray(ctx.existingMessages)) {
    for (let k = ctx.existingMessages.length - 1; k >= 0; k--) {
      const prev = ctx.existingMessages[k];
      if (!prev || prev.speakerRole === "SYSTEM") continue;
      if (prev.speakerRole === "COACH") break;
      lastSpIdx = Number.isInteger(prev.senderIdx) ? prev.senderIdx : -1;
      lastSpName = String(prev.speakerName || "").trim();
      break;
    }
  }
  const swap01 = participants.length >= 2 && (lastSpIdx === 0 || (lastSpName && String(participants[0]?.name || "").trim() === lastSpName));
  const firstIdx = swap01 ? 1 : 0;
  const secondIdx = swap01 ? 0 : 1;
  const a0 = participants[firstIdx] || participants[0] || { name: "Jogador" };
  const a1 = participants[secondIdx] || a0;

  if (participants.length === 1) {
    return [
      mkSpontaneousMsg(
        participants,
        0,
        silentMatured
          ? `O professor visualizou e confiou que a gente se acerta. Bora focar em ${opp}!`
          : `Sério que o técnico só visualizou a mensagem e não falou nada?! Assim fica difícil!`,
        silentMatured ? "calm" : "toxic"
      )
    ];
  }

  if (participants.length === 2) {
    if (silentMatured) {
      const cool1 = pickChatVariant([
        `Bora esfriar a cabeça, ${a0.name}. Eu passei do ponto também, o foco tem que ser ganhar de ${opp}!`,
        `Ele está certo em confiar na gente, ${a0.name}. Vamos deixar isso para trás e focar em ${opp}.`
      ]);
      return [
        mkSpontaneousMsg(
          participants,
          firstIdx,
          pickChatVariant([
            `Parece que o técnico visualizou e preferiu deixar a gente resolver como time...`,
            `O professor nem precisou responder. O recado está claro, temos que resolver isso entre a gente.`
          ]),
          "tense"
        ),
        mkSpontaneousMsg(participants, secondIdx, cool1, "calm"),
        mkSpontaneousMsg(
          participants,
          firstIdx,
          pickChatVariant([
            `Fechado, ${a1.name}! Resolvido entre nós, agora ninguém segura a nossa sintonia contra ${opp}!`,
            `Beleza, ${a1.name}. Bola para frente e foco total no próximo jogo!`
          ]),
          "hype",
          { quote: { speakerName: a1.name, text: cool1 } }
        )
      ];
    }

    return [
      mkSpontaneousMsg(
        participants,
        firstIdx,
        pickChatVariant([
          `Sério que o técnico só visualizou a mensagem e não falou nada?! Assim fica difícil!`,
          `Ele leu tudo e ficou calado... parece que ninguém está levando a sério o que eu disse.`
        ]),
        "toxic"
      ),
      mkSpontaneousMsg(
        participants,
        secondIdx,
        pickChatVariant([
          `Está vendo, ${a0.name}? Se nem a comissão se posiciona, cada um vai ter que se virar em campo mesmo.`,
          `Melhor encerrar esse assunto por aqui antes que piore ainda mais para o jogo contra ${opp}.`
        ]),
        "toxic"
      ),
      mkSpontaneousMsg(
        participants,
        firstIdx,
        pickChatVariant([
          `O clima ficou pesado de vez... vamos ver como vamos reagir quando a bola rolar.`,
          `Treino hoje vai ser tenso. Tomara que essa faísca não atrapalhe nossos passes em campo.`
        ]),
        "tense"
      )
    ];
  }

  const medIdx = 2;
  const med = participants[medIdx] || a0;
  const fourthIdx = participants.length >= 4 ? 3 : firstIdx;

  if (silentMatured) {
    const medLine = pickChatVariant([
      `Ele está certo em confiar na gente, ${a0.name} e ${a1.name}. Vamos conversar direito porque o foco é ${opp}!`,
      `Pessoal, respirem fundo. O vestiário é nosso para fechar o grupo, não para dividir antes do apito.`
    ]);
    return [
      mkSpontaneousMsg(
        participants,
        firstIdx,
        pickChatVariant([
          `Parece que o técnico visualizou e preferiu deixar a gente resolver como time...`,
          `O professor nem precisou responder. O recado está claro, temos que resolver isso entre a gente.`
        ]),
        "tense"
      ),
      mkSpontaneousMsg(
        participants,
        medIdx,
        medLine,
        "calm"
      ),
      mkSpontaneousMsg(
        participants,
        secondIdx,
        pickChatVariant([
          `Você tem razão, ${med.name}. Eu passei do ponto também... bola para frente, ${a0.name}.`,
          `Beleza, ${a0.name}. Vamos deixar a cabeça quente para trás e pensar só em ganhar de ${opp}.`
        ]),
        "calm",
        { quote: { speakerName: med.name, text: medLine } }
      ),
      mkSpontaneousMsg(
        participants,
        fourthIdx,
        pickChatVariant([
          `É isso! Resolvido entre nós, o técnico vai ver o grupo unido em campo!`,
          `Crescemos muito nessa conversa. Agora ninguém segura a nossa sintonia contra ${opp}!`
        ]),
        "hype"
      )
    ];
  }

  return [
    mkSpontaneousMsg(
      participants,
      firstIdx,
      pickChatVariant([
        `Sério que o técnico só visualizou a mensagem e não falou nada?! Assim fica difícil!`,
        `Ele leu tudo e ficou calado... parece que ninguém está levando a sério o que eu disse.`
      ]),
      "toxic"
    ),
    mkSpontaneousMsg(
      participants,
      secondIdx,
      pickChatVariant([
        `Está vendo, ${a0.name}? Se nem a comissão se posiciona, cada um vai ter que se virar em campo mesmo.`,
        `Melhor encerrar esse assunto por aqui antes que piore ainda mais para o jogo contra ${opp}.`
      ]),
      "toxic"
    ),
    mkSpontaneousMsg(
      participants,
      medIdx,
      pickChatVariant([
        `Pessoal, baixem a guarda... se formos para campo nesse clima, quem ganha com isso é ${opp}.`,
        `Calma aí, gente! Não deixem esse silêncio transformar o vestiário num campo minado.`
      ]),
      "tense"
    ),
    mkSpontaneousMsg(
      participants,
      fourthIdx,
      pickChatVariant([
        `O clima ficou pesado de vez... vamos ver como vamos reagir quando a bola rolar.`,
        `Treino hoje vai ser tenso. Tomara que essa faísca não atrapalhe nossos passes em campo.`
      ]),
      "tense"
    )
  ];
}

function buildPostDecisionWrapUpMessages(participants, coreCount, quality, category, configChanges = [], ctx = {}, existingCount = 0, learnedCoop = null) {
  if (typeof buildDynamicPostDecisionWrapUp === "function") {
    return buildDynamicPostDecisionWrapUp(participants, coreCount, quality, category, configChanges, ctx, existingCount, state?.tournament, learnedCoop);
  }
  if (!Array.isArray(participants) || participants.length === 0) return [];
  const opp = ctx.oppName || "o adversário";
  const out = [];
  const hasTacChange = Array.isArray(configChanges) && configChanges.length > 0;
  const tacText = hasTacChange ? configChanges[0] : "";
  const coopMove = learnedCoop?.learned ? learnedCoop.move : "";
  const hasSpecificHighlight = Boolean(tacText || coopMove);
  const isStoryEvent = Boolean(ctx.isStoryEvent);
  let needed = 0;
  if (isStoryEvent && existingCount >= 1 && !hasSpecificHighlight) {
    needed = 0;
  } else if (existingCount >= 2) {
    needed = hasSpecificHighlight ? 1 : 0;
  } else if (existingCount === 1) {
    needed = 1;
  } else {
    needed = Math.min(2, participants.length);
  }
  if (needed === 0) return out;

  let lastSpIdx = -1;
  let lastSpName = "";
  if (Array.isArray(ctx.existingMessages)) {
    for (let k = ctx.existingMessages.length - 1; k >= 0; k--) {
      const prev = ctx.existingMessages[k];
      if (!prev || prev.speakerRole === "SYSTEM") continue;
      if (prev.speakerRole === "COACH") break;
      lastSpIdx = Number.isInteger(prev.senderIdx) ? prev.senderIdx : -1;
      lastSpName = String(prev.speakerName || "").trim();
      break;
    }
  }
  const usedSpIdxs = new Set();
  const usedSpNames = new Set();
  const pickSpeaker = () => {
    const safeCoreEnd = Math.max(0, Math.min(coreCount || 0, participants.length));
    const isOk = (idx, p) => {
      if (!p) return false;
      const nm = String(p.name || "").trim();
      if (idx === lastSpIdx || (lastSpName && nm === lastSpName)) return false;
      if (usedSpIdxs.has(idx) || (nm && usedSpNames.has(nm))) return false;
      return true;
    };
    for (let idx = safeCoreEnd; idx < participants.length; idx++) {
      if (isOk(idx, participants[idx])) return idx;
    }
    for (let idx = 0; idx < safeCoreEnd; idx++) {
      if (isOk(idx, participants[idx])) return idx;
    }
    return -1;
  };

  const positiveLines = [
    hasTacChange ? `Anotado o ajuste (${tacText})! Já estou visualizando a movimentação contra ${opp}.` : `Agora sim ficou claro para o time inteiro como vamos jogar contra ${opp}!`,
    `Pode confiar na nossa entrega, professor. O grupo fechou junto e vai correr até o apito final!`,
    `Essa conversa destravou o que faltava no vestiário. Vamos entrar leves e mordendo em cada bola!`,
    `Que sintonia boa no grupo hoje! Até no aquecimento vai dar para sentir a diferença.`
  ];
  const tradeoffLines = [
    hasTacChange ? `Entendido: ${tacText}. Cada um sabe exatamente o papel que vai cumprir em campo.` : `Decisão tomada, professor. Cada escolha tem seu preço e vamos assumir juntos em campo.`,
    `Vou adaptar meu posicionamento para compensar esse detalhe contra ${opp}.`,
    `Justo! O importante é o elenco inteiro seguir na mesma direção sem ficar dividido.`,
    `Combinado. Vamos provar na prática que essa aposta da comissão funciona.`
  ];
  const tenseLines = [
    `Não era bem o que eu esperava ouvir, professor... mas vou fazer o meu em campo.`,
    `O clima ainda ficou meio atravessado por aqui. Vamos torcer para não pesar contra ${opp}.`,
    `Pessoal, respirem fundo, agora não adianta reclamar, temos que jogar bola.`,
    `Fica o alerta para os próximos treinos, porque a pressão no vestiário subiu.`
  ];

  const pool = quality === "GREAT" || quality === "GOOD"
    ? positiveLines
    : quality === "TRADEOFF"
    ? tradeoffLines
    : tenseLines;
  const tone = quality === "GREAT" ? "hype" : quality === "GOOD" ? "calm" : quality === "TRADEOFF" ? "normal" : "tense";

  const usedIdx = new Set();
  for (let i = 0; i < needed; i++) {
    const spIdx = pickSpeaker();
    if (spIdx < 0) break;
    let pIdx = i % pool.length;
    while (usedIdx.has(pIdx) && usedIdx.size < pool.length) {
      pIdx = (pIdx + 1) % pool.length;
    }
    usedIdx.add(pIdx);
    const actor = participants[spIdx];
    out.push(mkSpontaneousMsg(participants, spIdx, pool[pIdx], tone));
    usedSpIdxs.add(spIdx);
    const nm = String(actor?.name || "").trim();
    if (nm) usedSpNames.add(nm);
    lastSpIdx = spIdx;
    lastSpName = nm;
  }
  return out;
}

function sanitizeChatQuotes(messages, opts = {}) {
  if (!Array.isArray(messages) || messages.length === 0) return messages;
  const startIdx = Math.max(0, Number(opts.startIdx) || 0);
  const enrichNatural = Boolean(opts.enrichNaturalQuotes);
  const isPlayerMsg = (msg) => Boolean(msg && msg.speakerRole !== "SYSTEM" && msg.speakerRole !== "COACH");
  let validQuotesCount = 0;

  for (let i = 0; i < messages.length; i++) {
    const m = messages[i];
    if (!m) continue;
    if (i < startIdx) {
      if (m.quote && m.quote.text) validQuotesCount++;
      continue;
    }
    if (!isPlayerMsg(m)) {
      m.quote = null;
      continue;
    }

    if (m.quote && m.quote.text) {
      const targetAuthor = String(m.quote.speakerName || "").trim();
      const rawQuoteTxt = String(m.quote.text || "").trim();
      let matchedPrev = null;
      let authorLatestPrev = null;

      for (let j = i - 1; j >= 0; j--) {
        const prev = messages[j];
        if (!prev || prev.speakerRole === "SYSTEM" || !prev.text) continue;
        if (prev.speakerName === m.speakerName) continue;
        if (targetAuthor && prev.speakerName === targetAuthor) {
          if (!authorLatestPrev) authorLatestPrev = prev;
          if (rawQuoteTxt && String(prev.text).toLowerCase().includes(rawQuoteTxt.toLowerCase())) {
            matchedPrev = prev;
            break;
          }
        }
      }

      if (matchedPrev) {
        m.quote = { speakerName: matchedPrev.speakerName, text: matchedPrev.text };
        validQuotesCount++;
      } else if (authorLatestPrev) {
        // Autor falou antes, mas a variante sorteada diferiu do texto fixo: sincroniza para a mensagem real!
        m.quote = { speakerName: authorLatestPrev.speakerName, text: authorLatestPrev.text };
        validQuotesCount++;
      } else {
        // Autor ainda não enviou nenhuma mensagem anterior: remove marcação fantasma
        m.quote = null;
      }
    }
  }

  if (enrichNatural) {
    const playerMsgsCount = messages.filter((x) => isPlayerMsg(x)).length;
    const maxQuotes = playerMsgsCount >= 6 ? 2 : 1;
    if (validQuotesCount < maxQuotes && playerMsgsCount >= 4) {
      for (let i = Math.max(startIdx, 2); i < messages.length && validQuotesCount < maxQuotes; i++) {
        const m = messages[i];
        if (!isPlayerMsg(m) || m.quote) continue;
        // Só marca mensagem anterior se houve outra fala intermediária e o texto citado for real e conciso
        const inBetween = messages[i - 1];
        if (!inBetween || inBetween.speakerName === m.speakerName) continue;
        const candOffsets = [2, 3];
        for (let k = 0; k < candOffsets.length; k++) {
          const j = i - candOffsets[k];
          if (j < 0) continue;
          const prev = messages[j];
          if (!isPlayerMsg(prev) || !prev.text) continue;
          if (prev.speakerName === m.speakerName) continue;
          const len = String(prev.text).trim().length;
          if (len >= 18 && len <= 115 && Math.random() < 0.65) {
            m.quote = { speakerName: prev.speakerName, text: prev.text };
            validQuotesCount++;
            break;
          }
        }
      }
    }
  }

  return messages;
}

const CITY_PLOT_LOC_LABELS = {
  riverbank: "Campinho (Margem do Rio)",
  training: "Centro Inabikari",
  town: "Lojas de Inazuma",
  rest: "Dormitório do Clube"
};

function ensureCityPlotForFeud(t, pA, pB, topic = "", preferredLocId = null) {
  if (typeof isBetaMode === "function" && !isBetaMode()) return null;
  if (typeof isStoryMode === "function" && isStoryMode()) return null;
  if (!t || !pA || !pB) return null;
  if (typeof ensureBetaDynamicsState === "function") ensureBetaDynamicsState(t);
  if (!Array.isArray(t.activeCityPlots)) t.activeCityPlots = [];
  const rawIdA = String(pA.id || pA.fullName || pA.name || "").trim();
  const rawIdB = String(pB.id || pB.fullName || pB.name || "").trim();
  if (!rawIdA || !rawIdB || rawIdA === rawIdB) return null;
  const key = typeof getPairAffinityKey === "function" ? getPairAffinityKey(rawIdA, rawIdB) : [rawIdA, rawIdB].sort().join("__");
  const existing = t.activeCityPlots.find((pl) => pl && !pl.resolved && pl.arcKey === key);
  if (existing) return existing;
  const usedLocs = new Set(t.activeCityPlots.filter((pl) => pl && !pl.resolved).map((pl) => pl.locId));
  const locIds = ["riverbank", "training", "town", "rest"];
  const freeLocs = locIds.filter((id) => !usedLocs.has(id));
  const pool = freeLocs.length > 0 ? freeLocs : locIds;
  const pickedLoc =
    preferredLocId && locIds.includes(preferredLocId)
      ? preferredLocId
      : pool[Math.floor(Math.random() * pool.length)];
  const entry = {
    id: `plot_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
    arcKey: key,
    aId: rawIdA,
    bId: rawIdB,
    aName: pA.name || rawIdA,
    bName: pB.name || rawIdB,
    locId: pickedLoc,
    locLabel: CITY_PLOT_LOC_LABELS[pickedLoc] || pickedLoc,
    topic: topic || "vestiário",
    resolved: false,
    createdStage: t?.prep?.nextStageIdx ?? t?.stageIndex ?? 0
  };
  t.activeCityPlots.push(entry);
  return entry;
}

function resolveCityPlotsForLocation(t, locId, eventTitle = "") {
  if (typeof isBetaMode === "function" && !isBetaMode()) return "";
  if (!t || !locId || !Array.isArray(t.activeCityPlots) || t.activeCityPlots.length === 0) return "";
  const matching = t.activeCityPlots.filter((pl) => pl && !pl.resolved && pl.locId === locId);
  if (matching.length === 0) return "";
  const slots = typeof getSlots === "function" ? getSlots() : [];
  const decision = t.prep?.chosenPlotDecision && t.prep.chosenPlotDecision.plotId
    ? t.prep.chosenPlotDecision
    : null;
  const ctxDebate = t.prep?.activePlotContext && t.prep.activePlotContext.locId === locId
    ? t.prep.activePlotContext
    : null;
  const notes = [];
  matching.forEach((pl) => {
    pl.resolved = true;
    const findP = (pid) => {
      for (const sl of slots) {
        const p = state.squad?.[sl.id];
        if (p && p.id === pid) return p;
      }
      return null;
    };
    const pA = findP(pl.aId) || { id: pl.aId, name: pl.aName };
    const pB = findP(pl.bId) || { id: pl.bId, name: pl.bName };
    const isMatchedDec = Boolean(decision && decision.plotId === pl.id);
    const pickedIdx = isMatchedDec ? Number(decision.choiceIdx) : -1;
    const chosenTitle = (isMatchedDec && decision.chosenTitle) || eventTitle || pl.locLabel;
    pl.resolvedEvent = chosenTitle;

    const r = Math.random();
    let arcState = "RECONCILIADOS";
    let affPts = 22;
    let chemDelta = 3;
    let respectDelta = 3;
    let indivRespectDelta = 4;
    let powerBoostPid = null;
    let headline = `🤝 ${pl.aName} & ${pl.bName} se acertaram em ${pl.locLabel}!`;
    let lineA = `Valeu por fechar "${chosenTitle}" com a gente em ${pl.locLabel}! Zeramos aquela treta com o ${pl.bName}.`;
    let lineB = `No fim o técnico enxergou certo com "${chosenTitle}". Baita clima agora!`;
    let lineCap = `Aeeee!! Agora sim ninguém segura o vestiário!`;
    let summaryText = "";

    if (pickedIdx === 0 || pickedIdx === 1) {
      const winnerP = pickedIdx === 0 ? pA : pB;
      const otherP = pickedIdx === 0 ? pB : pA;
      if (r < 0.42) {
        arcState = "RECONCILIADOS";
        headline = `✨ ${otherP.name} reconheceu "${chosenTitle}" e zerou a treta com ${winnerP.name}!`;
        lineA = pickedIdx === 0
          ? `Viu só ${pl.bName}? "${chosenTitle}" encaixou certinho pra equipe inteira.`
          : `Beleza ${pl.bName}, confesso que "${chosenTitle}" rendeu demais hoje! Passou o climão.`;
        lineB = pickedIdx === 1
          ? `Tamo fechado, ${pl.aName}! O técnico sabia o que tava fazendo.`
          : `Admito que você tinha razão em pedir "${chosenTitle}", ${pl.aName}. Bora pro jogo!`;
        summaryText = `🤝 <strong>${escapeHtml(pl.aName)} &amp; ${escapeHtml(pl.bName)}</strong> se entenderam após "${escapeHtml(chosenTitle)}" (+22 Sintonia, +3% Química)!`;
      } else if (r < 0.76) {
        arcState = "PARCERIA_EM_ALTA";
        affPts = 26;
        chemDelta = 2;
        respectDelta = 2;
        headline = `🔥 ${winnerP.name} puxou ${otherP.name} em "${chosenTitle}" e virou Parceria em Alta!`;
        lineA = pickedIdx === 0
          ? `Depois daquele treino com "${chosenTitle}", a gente achou um ritmo absurdo juntos!`
          : `Confesso que duvidei, mas "${chosenTitle}" encaixou certinho com o meu jogo!`;
        lineB = pickedIdx === 1
          ? `Viu só, ${pl.aName}? Quando a gente junta ideia boa em campo o time voa!`
          : `Tô até assustado como encaixou fácil! Valeu por escolher isso, professor!`;
        summaryText = `🔥 <strong>${escapeHtml(winnerP.name)} &amp; ${escapeHtml(otherP.name)}</strong> viraram Parceria em Alta em "${escapeHtml(chosenTitle)}" (+26 Sintonia, +2% Química)!`;
      } else {
        arcState = "RIVALIDADE_FRIA";
        affPts = 14;
        chemDelta = 1;
        respectDelta = 1;
        indivRespectDelta = 2;
        powerBoostPid = otherP.id;
        headline = `⚔️ ${otherP.name} aceitou a rivalidade saudável após "${chosenTitle}"!`;
        lineA = pickedIdx === 0
          ? `O técnico escolheu "${chosenTitle}" e o resultado falou por si só.`
          : `Justo... mas no próximo jogo quero provar meu valor em campo junto contigo, ${winnerP.name}!`;
        lineB = pickedIdx === 1
          ? `O técnico escolheu "${chosenTitle}" e o resultado falou por si só.`
          : `Justo... mas no próximo jogo quero provar meu valor em campo junto contigo, ${winnerP.name}!`;
        lineCap = `Competitividade no ponto certo!! Vai render gols no campeonato!`;
        summaryText = `⚔️ Rivalidade saudável! <strong>${escapeHtml(otherP.name)}</strong> ganhou +10 Poder de superação e +14 Sintonia com <strong>${escapeHtml(winnerP.name)}</strong>!`;
      }
    } else if (pickedIdx >= 2 || ctxDebate) {
      if (r < 0.38) {
        arcState = "RECONCILIADOS";
        affPts = 26;
        chemDelta = 3;
        respectDelta = 4;
        headline = `🧠 3ª Via! ${pl.aName} & ${pl.bName} aprovaram "${chosenTitle}" juntos!`;
        lineA = `Haha o técnico não escolheu nem o meu nem o seu, mandou "${chosenTitle}" e calou os dois kkk!`;
        lineB = `Pior que deu certo demais!! Valeu por cortar a teimosia dos dois, professor!`;
        summaryText = `🧠 <strong>3ª Via!</strong> "${escapeHtml(chosenTitle)}" uniu <strong>${escapeHtml(pl.aName)} &amp; ${escapeHtml(pl.bName)}</strong> (+26 Sintonia, +4 Respeito, +3% Química)!`;
      } else if (r < 0.74) {
        arcState = "PARCERIA_EM_ALTA";
        affPts = 22;
        chemDelta = 2;
        respectDelta = 3;
        headline = `🤝 Visão do Técnico! "${chosenTitle}" transformou a treta em parceria!`;
        lineA = `Olhando agora, "${chosenTitle}" era exatamente o que faltava entre nós dois, ${pl.bName}.`;
        lineB = `Total! Em campo a gente mostra que virou a página com o professor.`;
        summaryText = `🤝 <strong>${escapeHtml(pl.aName)} &amp; ${escapeHtml(pl.bName)}</strong> ganharam +22 Sintonia e Parceria em Alta com "${escapeHtml(chosenTitle)}"!`;
      } else {
        arcState = "RECONCILIADOS";
        affPts = 18;
        chemDelta = 2;
        respectDelta = 2;
        [pA, pB].forEach((px) => {
          if (px && px.id && typeof gainPlayerXp === "function") {
            const slMatch = slots.find((sl) => state.squad?.[sl.id]?.id === px.id);
            if (slMatch && state.squad[slMatch.id]) gainPlayerXp(state.squad[slMatch.id], 25, slMatch.role);
          }
        });
        headline = `✨ Acerto coletivo! "${chosenTitle}" rendeu pazes e +25 XP para a dupla!`;
        lineA = `Saímos mais fortes desse papo com "${chosenTitle}"! Valeu professor!`;
        lineB = `Agora sim cabeça limpa e 100% no time!`;
        summaryText = `✨ <strong>${escapeHtml(pl.aName)} &amp; ${escapeHtml(pl.bName)}</strong> se reconciliaram com "${escapeHtml(chosenTitle)}" (+18 Sintonia, +25 XP pra dupla)!`;
      }
    } else {
      summaryText = `🤝 <strong>${escapeHtml(pl.aName)} &amp; ${escapeHtml(pl.bName)}</strong> fizeram as pazes em ${escapeHtml(pl.locLabel)} (+22 Sintonia, +3% Química)!`;
    }

    if (powerBoostPid) {
      const targetSlot = slots.find((sl) => state.squad?.[sl.id]?.id === powerBoostPid);
      if (targetSlot && state.squad[targetSlot.id]) {
        state.squad[targetSlot.id].bonusPower = (state.squad[targetSlot.id].bonusPower || 0) + 10;
      }
    }
    if (typeof setBetaPairArc === "function") {
      setBetaPairArc(pA, pB, arcState, chosenTitle || pl.topic || "cidade", t);
    }
    if (typeof addPairAffinityPoints === "function" && pA.id && pB.id) {
      addPairAffinityPoints(pA, pB, affPts, null, t);
    }
    if (typeof adjustCoachRespect === "function") {
      adjustCoachRespect(respectDelta, [pA.id, pB.id].filter(Boolean), indivRespectDelta, t);
    }
    if (t.prepBonuses && chemDelta !== 0) {
      t.prepBonuses.chem = (t.prepBonuses.chem || 0) + chemDelta;
    }
    if (typeof spawnProceduralBetaChat === "function") {
      spawnProceduralBetaChat(t, "CITY_PLOT_RESOLVED", {
        allowBonusCap: true,
        extraCtx: {
          plot: pl,
          plotResolution: {
            chosenTitle,
            arcState,
            lineA,
            lineB,
            lineCap,
            headline,
            categoryLabel: arcState === "RIVALIDADE_FRIA" ? "Superação" : "Acerto na Cidade",
            chatAffPts: 6,
            chatChemDelta: 1,
            chatRespectDelta: 1
          }
        }
      });
    }
    notes.push(summaryText);
  });
  if (t.prep) {
    t.prep.activePlotContext = null;
    t.prep.chosenPlotDecision = null;
  }
  return notes.length > 0 ? `<div style="margin-top:6px;font-size:0.78rem;color:#86efac;">${notes.join(" ")}</div>` : "";
}

function spawnProceduralBetaChat(t = state.tournament, forcedKind = null, opts = {}) {
  if (typeof isBetaMode === "function" && !isBetaMode()) return null;
  if (typeof generateProceduralBetaChat !== "function") return null;
  const prep = t?.prep;
  if (!prep) return null;
  if (!Array.isArray(prep.teamChats)) prep.teamChats = [];
  const isStoryNow = typeof isStoryMode === "function" && isStoryMode();
  const maxChatsThisRound = isStoryNow ? (opts.allowBonusCap ? 10 : 8) : (opts.allowBonusCap ? 4 : 2);
  if (!opts.forceSpawn && prep.teamChats.length >= maxChatsThisRound) return null;

  const actors = getSquadChatActors(t);
  if (actors.length < 2) return null;

  const oppName = getNextOpponentDisplayName(t);
  const rivalStar = getTopOutfieldRivalHighlight(t);
  const respectInfo = typeof getCoachRespectInfo === "function" ? getCoachRespectInfo(t) : { value: 66, tier: "MID" };
  const nextStageIdx = prep?.nextStageIdx ?? t?.stageIndex ?? 0;
  const nextStageObj = t?.stages?.[nextStageIdx];
  const oppGkElem = (nextStageObj?.oppTeam?.players || []).find((p) => p && p.pos === "GK")?.element || null;
  const ctx = {
    oppName,
    teamName: typeof getActiveTeamName === "function" ? getActiveTeamName() : "Dream Team",
    stageIdx: nextStageIdx,
    stageName: nextStageObj?.stageName || "Fase Decisiva",
    oppGkElem,
    rivalStar,
    teamEnergy: Math.round(typeof getTeamEnergy === "function" ? getTeamEnergy() : 85),
    teamChem: Math.round(typeof calcSquadStats === "function" ? (calcSquadStats()?.chem || 45) : 45),
    coachRespect: respectInfo.value,
    ...(opts.extraCtx || {})
  };

  const gen = generateProceduralBetaChat(t, actors, ctx, forcedKind, opts);
  if (!gen || !Array.isArray(gen.coreActors) || gen.coreActors.length < 2) return null;

  const chosenActors = Array.isArray(gen.participants) && gen.participants.length >= 2 ? gen.participants : gen.coreActors;
  const coreCount = gen.coreCount || gen.coreActors.length;
  const selectedIds = Array.isArray(gen.selectedIds) && gen.selectedIds.length > 0
    ? gen.selectedIds
    : gen.coreActors.map((a) => a.slotId).filter(Boolean);

  if (!t.chatActorCounts || typeof t.chatActorCounts !== "object") t.chatActorCounts = {};
  gen.coreActors.forEach((a) => {
    if (a?.id) t.chatActorCounts[a.id] = (t.chatActorCounts[a.id] || 0) + 1;
  });
  t.lastChatActorIds = gen.coreActors.map((a) => a.id).filter(Boolean);

  const climate = computeGroupChatClimate(selectedIds, t);
  const baseTimeMin = 840 + Math.floor(Math.random() * 180) + prep.teamChats.length * 14;
  const interactionMode = gen.interactionMode || "CLASSIC";
  const baseMessages = Array.isArray(gen.messages) ? gen.messages : [];
  const chimeInMessages = buildSquadGroupChimeIns(chosenActors, coreCount, gen.category, interactionMode, {
    ...ctx,
    existingMessages: baseMessages
  });
  const messages = sanitizeChatQuotes(stampThreadTimestamps([...baseMessages, ...chimeInMessages], baseTimeMin), {
    startIdx: 0,
    enrichNaturalQuotes: false
  });
  if (interactionMode !== "AUTO_COMPLETE" && typeof attachDynamicEmojiReactions === "function") {
    attachDynamicEmojiReactions(messages, chosenActors, gen.category, "GOOD", 0);
  }
  const choices = interactionMode === "AUTO_COMPLETE" ? [] : (Array.isArray(gen.choices) ? gen.choices : []);
  if (Array.isArray(choices) && typeof humanizeInaZapText === "function") {
    choices.forEach((c) => {
      if (!c) return;
      if (c.coachLine) c.coachLine = humanizeInaZapText(c.coachLine, null);
      if (Array.isArray(c.reactions)) {
        c.reactions.forEach((r) => {
          if (r && r.text) r.text = humanizeInaZapText(r.text, chosenActors[r.senderIdx] || null);
        });
      }
    });
  }

  const chatObj = {
    id: `chat_${Date.now()}_${Math.floor(Math.random() * 10000)}`,
    templateId: gen.id || `proc_${Date.now()}`,
    contextTrigger: gen.contextTrigger || null,
    interactionMode,
    category: gen.category || "RESENHA",
    categoryLabel: gen.categoryLabel || "Vestiário",
    categoryIcon: gen.categoryIcon || "💬",
    badgeClass: gen.badgeClass || "cat-banter",
    title: gen.title || "Papo no Vestiário",
    oppName,
    ctx,
    baseTimeMin,
    climate,
    coreCount,
    participants: chosenActors,
    selectedIds,
    messages,
    choices,
    autoOutcome: gen.autoOutcome || null,
    resolved: false,
    chosenIdx: null,
    outcomeQuality: null,
    outcomeSummary: "",
    learnedCoop: null,
    grantedBuff: null,
    foundItem: null,
    appliedConfigChanges: [],
    noCoopLearn: Boolean(gen.noCoopLearn)
  };

  if (!Array.isArray(t.chatTemplateHistory)) t.chatTemplateHistory = [];
  if (gen.id) {
    t.chatTemplateHistory.push(gen.id);
    if (t.chatTemplateHistory.length > 24) {
      t.chatTemplateHistory = t.chatTemplateHistory.slice(-24);
    }
  }

  prep.teamChats.push(chatObj);
  return chatObj;
}

function spawnSpontaneousTeamChat(t = state.tournament, forcedCategory = null, opts = {}) {
  if (typeof isBetaMode === "function" && !isBetaMode()) return null;
  const prep = t?.prep;
  if (!prep) return null;
  if (!Array.isArray(prep.teamChats)) prep.teamChats = [];
  const isStorySpont = typeof isStoryMode === "function" && isStoryMode();
  const maxChatsThisRound = isStorySpont ? (opts.allowBonusCap ? 10 : 8) : (opts.allowBonusCap ? 3 : 2);
  if (prep.teamChats.length >= maxChatsThisRound) return null;

  if (!opts.contextTrigger && !opts.interactionMode && !forcedCategory && typeof generateProceduralBetaChat === "function" && Math.random() < 0.52) {
    const procChat = spawnProceduralBetaChat(t, null, opts);
    if (procChat) return procChat;
  }

  const actors = getSquadChatActors(t);
  if (actors.length < 2) return null;

  const usedThisRound = new Set(prep.teamChats.map((c) => c.templateId));
  const recentHistory = new Set(Array.isArray(t.chatTemplateHistory) ? t.chatTemplateHistory.slice(-16) : []);
  const filterByMode = (list) => {
    let out = opts.contextTrigger
      ? list.filter((tpl) => tpl.contextTrigger === opts.contextTrigger)
      : list.filter((tpl) => !tpl.contextTrigger);
    if (opts.interactionMode) {
      out = out.filter((tpl) => (tpl.interactionMode || "CLASSIC") === opts.interactionMode);
    }
    return out;
  };

  const category = forcedCategory || pickWeightedChatCategory(t, actors);
  let pool = opts.contextTrigger
    ? filterByMode(SPONTANEOUS_CHAT_TEMPLATES.filter((tpl) => !usedThisRound.has(tpl.id) && !recentHistory.has(tpl.id)))
    : filterByMode(
        SPONTANEOUS_CHAT_TEMPLATES.filter((tpl) => tpl.category === category && !usedThisRound.has(tpl.id) && !recentHistory.has(tpl.id))
      );
  if (pool.length === 0 && opts.contextTrigger) {
    pool = filterByMode(SPONTANEOUS_CHAT_TEMPLATES.filter((tpl) => !usedThisRound.has(tpl.id)));
  }
  if (pool.length === 0 && !opts.contextTrigger) {
    pool = filterByMode(SPONTANEOUS_CHAT_TEMPLATES.filter((tpl) => tpl.category === category && !usedThisRound.has(tpl.id)));
  }
  if (pool.length === 0 && !opts.contextTrigger) {
    pool = filterByMode(SPONTANEOUS_CHAT_TEMPLATES.filter((tpl) => !usedThisRound.has(tpl.id) && !recentHistory.has(tpl.id)));
  }
  if (pool.length === 0 && !opts.contextTrigger) {
    pool = filterByMode(SPONTANEOUS_CHAT_TEMPLATES.filter((tpl) => !usedThisRound.has(tpl.id)));
  }
  if (pool.length === 0) return null;

  // Dá leve preferência a conversas automáticas e dilemas para que o elenco pareça vivo e variado
  if (!opts.interactionMode && !forcedCategory && !opts.contextTrigger) {
    const rollMode = Math.random();
    if (rollMode < 0.34) {
      const autoPool = pool.filter((tpl) => tpl.interactionMode === "AUTO_COMPLETE");
      if (autoPool.length > 0) pool = autoPool;
    } else if (rollMode < 0.62) {
      const dilPool = pool.filter((tpl) => tpl.interactionMode === "DILEMMA");
      if (dilPool.length > 0) pool = dilPool;
    }
  }

  const tpl = pool[Math.floor(Math.random() * pool.length)];
  let actorSource = actors;
  if (Array.isArray(opts.preferredPlayerIds) && opts.preferredPlayerIds.length >= 1) {
    const prefSet = new Set(opts.preferredPlayerIds);
    const preferred = actors.filter((a) => prefSet.has(a.id));
    const others = actors.filter((a) => !prefSet.has(a.id));
    if (preferred.length >= 1) {
      actorSource = [...preferred, ...others];
    }
  }
  let coreActors = Array.isArray(opts.exactActorIds) && opts.exactActorIds.length >= 2
    ? (() => {
        const matched = opts.exactActorIds.map((pid) => actors.find((a) => a.id === pid)).filter(Boolean);
        return matched.length >= 2 ? matched : tpl.pickActors(actorSource, t);
      })()
    : tpl.pickActors(actorSource, t);
  if (!coreActors || coreActors.length < 2) return null;
  if (tpl.contextTrigger === "POST_MATCH_HERO" && opts.extraCtx?.lastMatch) {
    const lmHero = opts.extraCtx.lastMatch;
    const scorer =
      actors.find((a) => lmHero.topScorerId && a.id === lmHero.topScorerId) ||
      actors.find((a) => lmHero.topScorerName && a.name === lmHero.topScorerName) ||
      coreActors[0];
    if (scorer) {
      const rest = coreActors.filter((a) => a.id !== scorer.id);
      const backup = rest.length > 0 ? rest : actors.filter((a) => a.id !== scorer.id).slice(0, 1);
      if (backup.length > 0) {
        coreActors = [scorer, ...backup].slice(0, Math.max(2, coreActors.length));
      }
    }
  }

  const coreCount = coreActors.length;
  const maxExtras = coreCount >= 3 ? (Math.random() < 0.55 ? 2 : 1) : (Math.random() < 0.35 ? 3 : 2);
  const extraActors = pickExtraGroupChatActors(actors, coreActors, maxExtras, t);
  const chosenActors = [...coreActors, ...extraActors];

  // Registra participação dos atores principais e falantes extras para manter rotação natural do elenco
  if (!t.chatActorCounts || typeof t.chatActorCounts !== "object") t.chatActorCounts = {};
  coreActors.forEach((a) => {
    if (a?.id) t.chatActorCounts[a.id] = (t.chatActorCounts[a.id] || 0) + 1;
  });
  if (extraActors[0]?.id) {
    t.chatActorCounts[extraActors[0].id] = (t.chatActorCounts[extraActors[0].id] || 0) + 1;
  }
  t.lastChatActorIds = coreActors.map((a) => a.id).filter(Boolean);
  if (!Array.isArray(t.chatTemplateHistory)) t.chatTemplateHistory = [];
  t.chatTemplateHistory.push(tpl.id);
  if (t.chatTemplateHistory.length > 32) t.chatTemplateHistory = t.chatTemplateHistory.slice(-32);

  const selectedIds = coreActors.map((a) => a.slotId);
  const oppName = getNextOpponentDisplayName(t);
  const rivalStar = getTopOutfieldRivalHighlight(t);
  const respectInfo = typeof getCoachRespectInfo === "function" ? getCoachRespectInfo(t) : { value: 66, tier: "MID" };
  const nextStageIdx = prep?.nextStageIdx ?? t?.stageIndex ?? 0;
  const nextStageObj = t?.stages?.[nextStageIdx];
  const oppGkElem = (nextStageObj?.oppTeam?.players || []).find((p) => p && p.pos === "GK")?.element || null;
  const ctx = {
    oppName,
    teamName: typeof getActiveTeamName === "function" ? getActiveTeamName() : "Dream Team",
    stageIdx: nextStageIdx,
    stageName: nextStageObj?.stageName || "Fase Decisiva",
    oppGkElem,
    rivalStar,
    teamEnergy: Math.round(typeof getTeamEnergy === "function" ? getTeamEnergy() : 85),
    teamChem: Math.round(typeof calcSquadStats === "function" ? (calcSquadStats()?.chem || 45) : 45),
    coachRespect: respectInfo.value,
    ...(opts.extraCtx || {})
  };
  const climate = computeGroupChatClimate(selectedIds, t);
  const baseTimeMin = 840 + Math.floor(Math.random() * 180) + prep.teamChats.length * 14;
  const interactionMode = tpl.interactionMode || "CLASSIC";
  const baseMessages = tpl.buildDialogue(chosenActors, ctx);
  const chimeInMessages = buildSquadGroupChimeIns(chosenActors, coreCount, tpl.category, interactionMode, {
    ...ctx,
    existingMessages: baseMessages
  });
  const messages = sanitizeChatQuotes(stampThreadTimestamps([...baseMessages, ...chimeInMessages], baseTimeMin), {
    startIdx: 0,
    enrichNaturalQuotes: false
  });
  if (interactionMode !== "AUTO_COMPLETE" && typeof attachDynamicEmojiReactions === "function") {
    attachDynamicEmojiReactions(messages, chosenActors, tpl.category, "GOOD", 0);
  }
  const choices = interactionMode === "AUTO_COMPLETE" ? [] : (typeof tpl.buildChoices === "function" ? tpl.buildChoices(chosenActors, ctx) : []);
  if (Array.isArray(choices) && typeof humanizeInaZapText === "function") {
    choices.forEach((c) => {
      if (!c) return;
      if (c.coachLine) c.coachLine = humanizeInaZapText(c.coachLine, null);
      if (Array.isArray(c.reactions)) {
        c.reactions.forEach((r) => {
          if (r && r.text) r.text = humanizeInaZapText(r.text, chosenActors[r.senderIdx] || null);
        });
      }
    });
  }
  const autoOutcome = interactionMode === "AUTO_COMPLETE" && typeof tpl.buildAutoOutcome === "function"
    ? tpl.buildAutoOutcome(chosenActors, ctx)
    : null;

  const chatObj = {
    id: `chat_${Date.now()}_${Math.floor(Math.random() * 10000)}`,
    templateId: tpl.id,
    contextTrigger: tpl.contextTrigger || null,
    interactionMode,
    category: tpl.category,
    categoryLabel: tpl.categoryLabel,
    categoryIcon: tpl.categoryIcon,
    badgeClass: tpl.badgeClass,
    title: tpl.title,
    oppName,
    ctx,
    baseTimeMin,
    climate,
    coreCount,
    participants: chosenActors,
    selectedIds,
    messages,
    choices,
    autoOutcome,
    resolved: false,
    chosenIdx: null,
    outcomeQuality: null,
    outcomeSummary: "",
    learnedCoop: null,
    grantedBuff: null,
    foundItem: null,
    appliedConfigChanges: []
  };

  prep.teamChats.push(chatObj);
  return chatObj;
}

function spawnContextualBetaChat(t = state.tournament, triggerKey, opts = {}) {
  if (!triggerKey) return null;
  return spawnSpontaneousTeamChat(t, null, { ...opts, contextTrigger: triggerKey });
}

function generateInitialRoundTeamChats(t = state.tournament) {
  if (typeof isBetaMode === "function" && !isBetaMode()) return [];
  if (typeof ensureBetaDynamicsState === "function") ensureBetaDynamicsState(t);
  const created = [];
  const curStage = t?.prep?.nextStageIdx ?? t?.stageIndex ?? 0;

  if (typeof getActiveBetaArcsByState === "function") {
    getActiveBetaArcsByState("TRETA_ABERTA", t).forEach((arc) => {
      ensureCityPlotForFeud(t, { id: arc.aId, name: arc.aName }, { id: arc.bId, name: arc.bName }, arc.topic);
    });
  }

  // 1. Gatilhos contextuais de memória viva (adicional natural ao espontâneo!)
  if (t.pendingBrokenPromise && Math.random() < 0.85) {
    const bp = t.pendingBrokenPromise;
    t.pendingBrokenPromise = null;
    const ch = spawnContextualBetaChat(t, "BROKEN_PROMISE", {
      preferredPlayerIds: bp.actorId ? [bp.actorId] : [],
      extraCtx: { brokenPromise: bp }
    });
    if (ch) created.push(ch);
  }

  if (created.length === 0 && t.lastMatchMemory && !t.lastMatchMemory.consumed) {
    const lm = t.lastMatchMemory;
    lm.consumed = true;
    const goalDiff = Number(lm.goalDiff) || 0;
    const lastWasBlowoutWin = t._lastPostMatchKind === "POST_MATCH_BLOWOUT";
    const lastWasBlowoutLoss = t._lastPostMatchKind === "POST_MATCH_BLOWOUT_LOSS";
    const heroEligible = (Number(lm.topScorerGoals) || 0) >= 2;
    const gkWallEligible = Boolean(lm.cleanSheet && lm.won);
    const shouldAltFromBlowout = lastWasBlowoutWin && (heroEligible || gkWallEligible);

    if (Array.isArray(lm.breakthroughs) && lm.breakthroughs.length > 0 && typeof spawnProceduralBetaChat === "function") {
      const ch = spawnProceduralBetaChat(t, "POST_MATCH_BREAKTHROUGH", {
        extraCtx: { lastMatch: lm, breakthrough: lm.breakthroughs[0] }
      });
      if (ch) {
        created.push(ch);
        t._lastPostMatchKind = "POST_MATCH_BREAKTHROUGH";
      }
    } else if (lm.ballHogIncident && Math.random() < 0.85 && typeof spawnProceduralBetaChat === "function") {
      const ch = spawnProceduralBetaChat(t, "POST_MATCH_BALL_HOG", {
        extraCtx: { lastMatch: lm, ballHogIncident: lm.ballHogIncident }
      });
      if (ch) {
        created.push(ch);
        t._lastPostMatchKind = "POST_MATCH_BALL_HOG";
      }
    } else if (lm.wasComeback && Math.random() < 0.85 && typeof spawnProceduralBetaChat === "function") {
      const ch = spawnProceduralBetaChat(t, "POST_MATCH_COMEBACK", {
        extraCtx: { lastMatch: lm }
      });
      if (ch) {
        created.push(ch);
        t._lastPostMatchKind = "POST_MATCH_COMEBACK";
      }
    } else if (lm.won && goalDiff >= 3 && !shouldAltFromBlowout && Math.random() < 0.72 && typeof spawnProceduralBetaChat === "function") {
      const ch = spawnProceduralBetaChat(t, "POST_MATCH_BLOWOUT", {
        extraCtx: { lastMatch: lm }
      });
      if (ch) {
        created.push(ch);
        t._lastPostMatchKind = "POST_MATCH_BLOWOUT";
      }
    } else if (!lm.won && goalDiff <= -3 && !lastWasBlowoutLoss && Math.random() < 0.78 && typeof spawnProceduralBetaChat === "function") {
      const ch = spawnProceduralBetaChat(t, "POST_MATCH_BLOWOUT_LOSS", {
        extraCtx: { lastMatch: lm }
      });
      if (ch) {
        created.push(ch);
        t._lastPostMatchKind = "POST_MATCH_BLOWOUT_LOSS";
      }
    }
    if (created.length === 0 && typeof spawnProceduralBetaChat === "function") {
      let procKind = null;
      let matchTrigger = null;
      let prefIds = [];
      if (lm.disobediences > 0 && Math.random() < 0.80) {
        matchTrigger = "POST_MATCH_DISOBEY";
      } else if (lm.viaPenalties && lm.won) {
        if (Math.random() < 0.68) procKind = "POST_MATCH_PENALTIES_PROC";
        else matchTrigger = "POST_MATCH_PENALTIES";
        if (lm.gkHeroId) prefIds.push(lm.gkHeroId);
      } else if (lm.isDraw) {
        procKind = "POST_MATCH_DRAW";
      } else if (!lm.won && !lm.isDraw) {
        if (Math.random() < 0.72) procKind = "POST_MATCH_LOSS_NORMAL";
        else matchTrigger = "POST_MATCH_LOSS";
      } else if (shouldAltFromBlowout) {
        if (heroEligible && (!gkWallEligible || Math.random() < 0.62)) {
          if (Math.random() < 0.65) procKind = "POST_MATCH_HERO_PROC";
          else matchTrigger = "POST_MATCH_HERO";
          if (lm.topScorerId) prefIds.push(lm.topScorerId);
        } else if (gkWallEligible) {
          if (Math.random() < 0.65) procKind = "POST_MATCH_GK_WALL_PROC";
          else matchTrigger = "POST_MATCH_GK_WALL";
          if (lm.gkHeroId) prefIds.push(lm.gkHeroId);
        }
      } else if (heroEligible && t._lastPostMatchKind !== "POST_MATCH_HERO" && Math.random() < 0.45) {
        procKind = "POST_MATCH_HERO_PROC";
        if (lm.topScorerId) prefIds.push(lm.topScorerId);
      } else if (gkWallEligible && t._lastPostMatchKind !== "POST_MATCH_GK_WALL" && Math.random() < 0.35) {
        procKind = "POST_MATCH_GK_WALL_PROC";
        if (lm.gkHeroId) prefIds.push(lm.gkHeroId);
      } else if (lm.won) {
        procKind = "POST_MATCH_WIN_NORMAL";
      }

      if (procKind) {
        const ch = spawnProceduralBetaChat(t, procKind, {
          preferredPlayerIds: prefIds,
          extraCtx: { lastMatch: lm }
        });
        if (ch) {
          created.push(ch);
          t._lastPostMatchKind = procKind;
        }
      }
      if (created.length === 0 && matchTrigger) {
        const ch = spawnContextualBetaChat(t, matchTrigger, {
          preferredPlayerIds: prefIds,
          extraCtx: { lastMatch: lm }
        });
        if (ch) {
          created.push(ch);
          t._lastPostMatchKind = matchTrigger;
        }
      }
      if (created.length === 0) {
        t._lastPostMatchKind = null;
      }
    }
  }

  const isStoryGen = typeof isStoryMode === "function" && isStoryMode();
  if (!isStoryGen && created.length === 0 && Array.isArray(t.activeCityPlots)) {
    const openPlot = t.activeCityPlots.find((pl) => pl && !pl.resolved);
    if (openPlot && Math.random() < 0.62 && typeof spawnProceduralBetaChat === "function") {
      const ch = spawnProceduralBetaChat(t, "PLOT_FEUD_ESCALATION", {
        extraCtx: { plot: openPlot }
      });
      if (ch) created.push(ch);
    }
  }

  // Gatilho prioritário: técnica combinada por amizade entre titulares
  if (created.length < 2 && typeof spawnProceduralBetaChat === "function" && typeof getPairAffinityEntry === "function") {
    if (!Array.isArray(t._friendshipCoopDoneKeys)) t._friendshipCoopDoneKeys = [];
    const doneKeys = new Set(t._friendshipCoopDoneKeys);
    const starterObjs = Object.values(state.squad || {}).filter(Boolean);
    let coopPair = null;
    for (let i = 0; i < starterObjs.length && !coopPair; i++) {
      for (let j = i + 1; j < starterObjs.length && !coopPair; j++) {
        const pA = starterObjs[i];
        const pB = starterObjs[j];
        const pk = typeof getPairAffinityKey === "function" ? getPairAffinityKey(pA.id, pB.id) : `${pA.id}__${pB.id}`;
        if (!pk || doneKeys.has(pk)) continue;
        const aff = getPairAffinityEntry(pA, pB, t);
        const arc = typeof getBetaPairArc === "function" ? getBetaPairArc(pA, pB, t) : null;
        const hasLink = typeof hasFriendshipLinkBetween === "function" && hasFriendshipLinkBetween(pA, pB);
        if ((aff?.level || 0) >= 2 || (hasLink && (aff?.level || 0) >= 1) || arc?.state === "MELHORES_AMIGOS" || arc?.state === "RECONCILIADOS") {
          coopPair = { pA, pB, pk };
        }
      }
    }
    if (coopPair && (created.length === 0 || Math.random() < 0.72)) {
      const ch = spawnProceduralBetaChat(t, "PROC_FRIENDSHIP_COOP_UNLOCK", {
        exactActorIds: [coopPair.pA.id, coopPair.pB.id],
        extraCtx: { pairKey: coopPair.pk }
      });
      if (ch) {
        ch.friendshipCoopPairKey = coopPair.pk;
        t._friendshipCoopDoneKeys.push(coopPair.pk);
        created.push(ch);
      }
    }
  }

  if (created.length < 2 && typeof getActiveBetaArcsByState === "function") {
    const openFeuds = getActiveBetaArcsByState("TRETA_ABERTA", t).filter((a) => curStage - (a.updatedStage ?? a.startedStage ?? 0) >= 1);
    if (openFeuds.length > 0 && Math.random() < 0.65) {
      const arc = openFeuds[Math.floor(Math.random() * openFeuds.length)];
      const ch = Math.random() < 0.5 && typeof spawnProceduralBetaChat === "function"
        ? spawnProceduralBetaChat(t, "PROC_FEUD_FOLLOWUP", { exactActorIds: [arc.aId, arc.bId], extraCtx: { arc } })
        : spawnContextualBetaChat(t, "ARC_FEUD_CH2", { exactActorIds: [arc.aId, arc.bId], extraCtx: { arc } });
      if (ch) created.push(ch);
    }
  }

  if (created.length < 2 && typeof getActiveBetaArcsByState === "function") {
    const hotBonds = getActiveBetaArcsByState("PARCERIA_EM_ALTA", t).filter((a) => curStage - (a.updatedStage ?? a.startedStage ?? 0) >= 1);
    if (hotBonds.length > 0 && Math.random() < 0.48) {
      const arc = hotBonds[Math.floor(Math.random() * hotBonds.length)];
      const ch = spawnContextualBetaChat(t, "ARC_BOND_CH2", {
        exactActorIds: [arc.aId, arc.bId],
        extraCtx: { arc }
      });
      if (ch) created.push(ch);
    }
  }

  if (created.length === 0) {
    const rInfo = typeof getCoachRespectInfo === "function" ? getCoachRespectInfo(t) : { value: 66, tier: "MID" };
    const energy = typeof getTeamEnergy === "function" ? getTeamEnergy() : 85;
    const favEntries = Object.entries(t.prepFavoritismCounts || {}).sort((a, b) => b[1] - a[1]);
    if (rInfo.tier === "LOW" && Math.random() < 0.55) {
      const ch = spawnContextualBetaChat(t, "LOW_RESPECT_CONFRONT", {});
      if (ch) created.push(ch);
    } else if (energy < 46 && Math.random() < 0.50) {
      const ch = spawnContextualBetaChat(t, "FATIGUE_COMPLAINT", {});
      if (ch) created.push(ch);
    } else if (favEntries.length > 0 && favEntries[0][1] >= 2 && Math.random() < 0.38) {
      const favId = favEntries[0][0];
      t.prepFavoritismCounts[favId] = 0;
      const favItemTitle = t.lastFavoritedItem?.playerId === favId ? (t.lastFavoritedItem.itemTitle || null) : null;
      const ch = spawnContextualBetaChat(t, "FAVORITISM", { preferredPlayerIds: [favId], extraCtx: { favPlayerId: favId, favItemTitle } });
      if (ch) created.push(ch);
    }
  }

  // 2. Complemento espontâneo (no Modo História, o calendário diário já gera conversas sob medida)
  if (!isStoryGen) {
    const teamChem = typeof calcSquadStats === "function" ? (calcSquadStats()?.chem || 45) : 45;
    const r = Math.random();
    let extraSpontaneous = 0;
    if (created.length > 0) {
      extraSpontaneous = r < 0.25 ? 1 : 0;
    } else if (teamChem < 42) {
      extraSpontaneous = r < 0.25 ? 0 : r < 0.80 ? 1 : 2;
    } else {
      extraSpontaneous = r < 0.35 ? 0 : r < 0.85 ? 1 : 2;
    }
    for (let i = 0; i < extraSpontaneous; i++) {
      const ch = spawnSpontaneousTeamChat(t);
      if (ch) created.push(ch);
    }
  }
  return created;
}

function buildStructuredChatOutcomeHTML({ headline = "", subnote = "", chips = [], details = [] } = {}) {
  const safeHead = headline || "Desfecho";
  const chipsHTML = (chips || []).filter(Boolean).map((c) => `<span class="wpp-out-chip">${c}</span>`).join("");
  const detailsHTML = (details || []).filter(Boolean).map((d) => `<div class="wpp-outcome-row">${d}</div>`).join("");
  return `
    <div class="wpp-outcome-structured">
      <div class="wpp-outcome-head">${safeHead}</div>
      ${subnote ? `<div class="wpp-outcome-sub">${subnote}</div>` : ""}
      ${chipsHTML ? `<div class="wpp-outcome-chips">${chipsHTML}</div>` : ""}
      ${detailsHTML ? `<div class="wpp-outcome-details">${detailsHTML}</div>` : ""}
    </div>
  `.trim();
}

function finalizeAutonomousTeamChat(chatId, skipRender = false) {
  const t = state.tournament;
  const prep = t?.prep;
  if (!prep || !Array.isArray(prep.teamChats)) return;
  const chat = prep.teamChats.find((c) => c.id === (chatId || prep.activeChatId));
  if (!chat || chat.resolved || chat.interactionMode !== "AUTO_COMPLETE") return;

  const out = chat.autoOutcome || {};
  const selectedIds = (chat.selectedIds || []).filter((id) => state.squad?.[id]);
  const slotsMap = {};
  (typeof getSlots === "function" ? getSlots() : []).forEach((s) => { slotsMap[s.id] = s; });
  const playerIds = selectedIds.map((sid) => state.squad[sid]?.id).filter(Boolean);
  const baseT = chat.baseTimeMin || 920;

  const affPts = Math.max(-14, Math.min(18, Number(out.affPts) || 0));
  const xpAmt = Math.max(0, Math.min(30, Number(out.xpAmt) || 0));
  const chemDelta = Math.max(-3, Math.min(3, Number(out.chemDelta) || 0));
  const pwrDelta = Math.max(-6, Math.min(8, Number(out.pwrDelta) || 0));
  const energyDelta = Math.max(-8, Math.min(8, Number(out.energyDelta) || 0));

  let maxNewAffLv = 0;
  if (affPts !== 0) {
    for (let i = 0; i < selectedIds.length; i++) {
      for (let j = i + 1; j < selectedIds.length; j++) {
        const res = typeof addPairAffinityPoints === "function"
          ? addPairAffinityPoints(state.squad[selectedIds[i]], state.squad[selectedIds[j]], affPts, null, t)
          : null;
        if (res) maxNewAffLv = Math.max(maxNewAffLv, res.newLevel || 0);
      }
    }
  }
  const isStoryChat = typeof isStoryMode === "function" && isStoryMode();
  let effectiveXpAmt = xpAmt;
  if (isStoryChat && pwrDelta > 0) {
    effectiveXpAmt = Math.min(34, effectiveXpAmt + Math.round(pwrDelta * 2));
  }
  if (effectiveXpAmt > 0) {
    selectedIds.forEach((sid) => {
      const p = state.squad[sid];
      if (p && typeof gainPlayerXp === "function") gainPlayerXp(p, effectiveXpAmt, slotsMap[sid]?.role || "MF");
    });
    t.prepBonuses.xp = (t.prepBonuses.xp || 0) + effectiveXpAmt;
  }
  if (chemDelta !== 0) {
    t.prepBonuses.chem = Math.max(-10, (t.prepBonuses.chem || 0) + chemDelta);
  }
  if (!isStoryChat && pwrDelta !== 0) {
    t.prepBonuses.power = (t.prepBonuses.power || 0) + pwrDelta;
  }
  if (energyDelta !== 0) {
    applyChatEnergyDeltaSafe(energyDelta, out?.targetSlotIds || null);
  }

  let foundItem = null;
  let learnedCoop = { learned: false, move: null, cat: null, tier: null, recipientNames: [], newlyAddedNames: [] };
  let grantedBuff = null;
  const autoChips = [];
  const autoDetails = [];

  if (out.kind === "FOUND_ITEM") {
    const targetIdx = Number.isInteger(out.targetActorIdx) ? out.targetActorIdx : 0;
    const targetSlot = selectedIds[targetIdx] || selectedIds[0];
    foundItem = grantFoundItemFromChat(t, targetSlot, out.itemId || null);
    if (foundItem) {
      const itemGainTxt = isStoryChat ? (foundItem.gainLabel || foundItem.title) : `+${foundItem.powerGain} Poder`;
      autoDetails.push(`🎁 <strong>${foundItem.playerName}</strong> equipou <strong>${foundItem.title}</strong> (${itemGainTxt})`);
      chat.messages.push({
        senderIdx: -2,
        speakerRole: "SYSTEM",
        speakerName: "Achado do Elenco",
        speakerSprite: "",
        roleTag: "Item",
        tone: "system",
        time: formatChatTimestamp(baseT, chat.messages.length),
        text: `🎁 ${foundItem.playerName} encontrou e equipou 【${foundItem.title}】 (${itemGainTxt})!`
      });
    }
  }

  if (out.kind === "COOP_BREAKTHROUGH") {
    if (canLearnCoopMoveFromChat(t, "GREAT", { forceAllowed: false }) && typeof teachCoopMoveToGroup === "function") {
      const groupEntries = selectedIds.map((sid) => ({
        player: state.squad[sid],
        role: slotsMap[sid]?.role || "MF"
      }));
      learnedCoop = teachCoopMoveToGroup(groupEntries, Math.max(1, maxNewAffLv));
      if (learnedCoop.learned) {
        t.chatCoopLearnCount = (t.chatCoopLearnCount || 0) + 1;
        t.lastChatCoopLearnStage = t?.prep?.nextStageIdx ?? t?.stageIndex ?? 0;
        const tierTxt = learnedCoop.tier === "TRIO" ? "Trio" : "Dupla";
        chat.messages.push({
          senderIdx: -2,
          speakerRole: "SYSTEM",
          speakerName: `Nova Técnica em ${tierTxt}!`,
          speakerSprite: "",
          roleTag: learnedCoop.cat || "SH",
          tone: "system",
          time: formatChatTimestamp(baseT, chat.messages.length),
          text: `⚡ Por conta própria, o grupo criou a técnica 【${learnedCoop.move}】 (${learnedCoop.cat})!`
        });
        autoDetails.push(`⚡ Nova Técnica (${tierTxt}): <strong>${learnedCoop.move}</strong>`);
      }
    }
    if (!learnedCoop.learned) {
      if (isStoryChat) {
        selectedIds.forEach((sid) => {
          const p = state.squad[sid];
          if (p && typeof gainPlayerXp === "function") gainPlayerXp(p, 40, slotsMap[sid]?.role || "MF");
        });
        t.prepBonuses.xp = (t.prepBonuses.xp || 0) + 40;
        autoChips.push(`<span class="b-lvl">+40 XP Coletivo</span>`);
      } else {
        t.prepBonuses.power = (t.prepBonuses.power || 0) + 10;
        autoChips.push(`<span class="b-pwr">+10 Poder Combinado</span>`);
      }
      autoDetails.push(`🔥 Sintonia refinada nos bastidores.`);
    }
  }

  if (out.buffType) {
    grantedBuff = makeChatBuffByType(out.buffType, playerIds);
    if (grantedBuff) {
      pushNextMatchChatBuff(t, grantedBuff);
      autoDetails.push(`✨ Buff: <strong>${grantedBuff.label}</strong>`);
    }
  }

  const configChanges = out.tacticsPatch ? applyChatTacticalPatch(t, out.tacticsPatch, chat.participants, chat.ctx || {}, { recordPromises: false }) : [];
  if (configChanges.length > 0) {
    chat.messages.push({
      senderIdx: -2,
      speakerRole: "SYSTEM",
      speakerName: "Acordo do Elenco",
      speakerSprite: "",
      roleTag: "Tática",
      tone: "system",
      time: formatChatTimestamp(baseT, chat.messages.length),
      text: `⚙️ O grupo combinou para o próximo jogo: ${configChanges.join(" • ")}`
    });
    autoDetails.push(`<span class="b-tech">⚙️ ${configChanges.join(" • ")}</span>`);
  }

  // Atualiza Respeito e Micro-Arcos em conversas autônomas
  const autoRespectDelta = out.respectDelta != null ? Number(out.respectDelta) : (out.kind === "TENSION_FALLOUT" ? -2 : out.kind === "CHEMISTRY_BOND" ? 2 : 0);
  const autoIndivRespect = out.indivRespectDelta != null ? Number(out.indivRespectDelta) : 0;
  if ((autoRespectDelta !== 0 || autoIndivRespect !== 0) && typeof adjustCoachRespect === "function") {
    adjustCoachRespect(autoRespectDelta, playerIds, autoIndivRespect, t);
    if (autoRespectDelta > 0) autoChips.push(`<span class="b-chem">+${autoRespectDelta} Respeito</span>`);
    else if (autoRespectDelta < 0) autoChips.push(`<span style="color:#fca5a5;">${autoRespectDelta} Respeito</span>`);
  }
  const autoArcState = out.setArc || (out.kind === "TENSION_FALLOUT" ? "TRETA_ABERTA" : out.kind === "CHEMISTRY_BOND" ? "PARCERIA_EM_ALTA" : null);
  if (autoArcState && selectedIds.length >= 2 && typeof setBetaPairArc === "function") {
    setBetaPairArc(state.squad[selectedIds[0]], state.squad[selectedIds[1]], autoArcState, chat.title, t);
    if (autoArcState === "TRETA_ABERTA") {
      const createdPlot = ensureCityPlotForFeud(t, state.squad[selectedIds[0]], state.squad[selectedIds[1]], chat.title);
      autoDetails.push(`<span style="color:#fca5a5;">🔥 Treta Aberta${createdPlot ? ` (Resolver em ${escapeHtml(createdPlot.locLabel)})` : ""}</span>`);
    }
    else if (autoArcState === "PARCERIA_EM_ALTA") autoDetails.push(`<span class="b-tech">🤝 Parceria em Alta</span>`);
    else if (autoArcState === "RECONCILIADOS") autoDetails.push(`<span class="b-chem">✨ Reconciliados</span>`);
    else if (autoArcState === "MELHORES_AMIGOS") autoDetails.push(`<span class="b-chem">💛 Melhores Amigos</span>`);
    else if (autoArcState === "RIVALIDADE_FRIA") autoDetails.push(`<span style="color:#fde68a;">⚔️ Rivalidade Fria</span>`);
  }

  if (affPts > 0) autoChips.push(`<span class="b-tech">+${affPts} Sintonia</span>`);
  else if (affPts < 0) autoChips.push(`<span style="color:#fca5a5;">${affPts} Sintonia</span>`);
  if (chemDelta > 0) autoChips.push(`<span class="b-chem">+${chemDelta}% ${isStoryChat ? "Entros." : "Química"}</span>`);
  else if (chemDelta < 0) autoChips.push(`<span style="color:#fca5a5;">${chemDelta}% ${isStoryChat ? "Entros." : "Química"}</span>`);
  if (!isStoryChat && pwrDelta > 0) autoChips.push(`<span class="b-pwr">+${pwrDelta} Poder</span>`);
  else if (!isStoryChat && pwrDelta < 0) autoChips.push(`<span style="color:#fca5a5;">${pwrDelta} Poder</span>`);
  if (effectiveXpAmt > 0) autoChips.push(`<span class="b-lvl">+${effectiveXpAmt} XP</span>`);
  if (energyDelta > 0) autoChips.push(`<span class="b-chem">+${energyDelta}% Energia</span>`);
  else if (energyDelta < 0) autoChips.push(`<span style="color:#fca5a5;">${energyDelta}% Energia</span>`);

  const headline = out.headline || "💬 Acontecimento do Elenco";
  chat.messages.push({
    senderIdx: -2,
    speakerRole: "SYSTEM",
    speakerName: "Desfecho",
    speakerSprite: "",
    roleTag: "Resumo",
    tone: "system",
    time: formatChatTimestamp(baseT, chat.messages.length),
    text: `${headline}${out.note ? ` (${out.note})` : ""}`
  });

  chat.messages = stampThreadTimestamps(chat.messages, baseT);
  sanitizeChatQuotes(chat.messages, { startIdx: 0, enrichNaturalQuotes: false });
  if (typeof attachDynamicEmojiReactions === "function") {
    attachDynamicEmojiReactions(chat.messages, chat.participants, chat.category, out.tone || "GOOD", 0);
  }

  chat.resolved = true;
  chat.outcomeQuality = out.tone || "AUTO";
  chat.learnedCoop = learnedCoop;
  chat.grantedBuff = grantedBuff;
  chat.foundItem = foundItem;
  chat.appliedConfigChanges = configChanges;
  chat.outcomeSummary = buildStructuredChatOutcomeHTML({
    headline,
    subnote: out.note || "",
    chips: autoChips,
    details: autoDetails
  });
  t.prepBonuses.log.push(`Chat Autônomo (${chat.title}): ${headline}`);

  if (!skipRender && out.kind === "TENSION_FALLOUT" && typeof playSfx === "function") {
    playSfx("fail");
  }
  if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
  if (!skipRender) renderAll();
}

function openPrepTeamChats(returnPhase = null) {
  if (typeof isBetaMode === "function" && !isBetaMode()) return;
  const prep = state.tournament?.prep;
  if (!prep) return;
  if (!Array.isArray(prep.teamChats)) prep.teamChats = [];
  if (!returnPhase) {
    prep.chatReturnPhase = prep.phase === "TEAM_CHAT" ? (prep.chatReturnPhase || "CHOOSE_LOC") : prep.phase;
  } else {
    prep.chatReturnPhase = returnPhase;
  }
  const firstUnread = prep.teamChats.find((c) => !c.resolved);
  prep.activeChatId = (firstUnread || prep.teamChats[prep.teamChats.length - 1] || {}).id || null;
  prep.phase = "TEAM_CHAT";
  const activeObj = prep.teamChats.find((c) => c.id === prep.activeChatId);
  if (activeObj && activeObj.interactionMode === "AUTO_COMPLETE" && !activeObj.resolved) {
    finalizeAutonomousTeamChat(activeObj.id, true);
  }
  if (activeObj && !activeObj._openedOnce) {
    activeObj._openedOnce = true;
    activeObj._animFromIdx = 0;
    activeObj._animMode = "OPEN";
  }
  if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
  renderTournamentScreen();
}

function selectPrepTeamChatThread(chatId) {
  const prep = state.tournament?.prep;
  if (!prep || !Array.isArray(prep.teamChats)) return;
  const found = prep.teamChats.find((c) => c.id === chatId);
  if (!found) return;
  prep.activeChatId = found.id;
  if (found.interactionMode === "AUTO_COMPLETE" && !found.resolved) {
    finalizeAutonomousTeamChat(found.id, true);
  }
  if (!found._openedOnce) {
    found._openedOnce = true;
    found._animFromIdx = 0;
    found._animMode = "OPEN";
  }
  if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
  renderTournamentScreen();
}

function closePrepTeamChats() {
  const prep = state.tournament?.prep;
  if (!prep) return;
  prep.phase = prep.chatReturnPhase && prep.chatReturnPhase !== "TEAM_CHAT" ? prep.chatReturnPhase : "CHOOSE_LOC";
  if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
  renderTournamentScreen();
}

function resolveSpontaneousTeamChat(chatId, choiceIdx) {
  const t = state.tournament;
  const prep = t?.prep;
  if (!prep || !Array.isArray(prep.teamChats)) return;
  const chat = prep.teamChats.find((c) => c.id === (chatId || prep.activeChatId));
  if (!chat || chat.resolved) return;
  if (chat.interactionMode === "AUTO_COMPLETE") {
    finalizeAutonomousTeamChat(chat.id, false);
    return;
  }

  const choice = chat.choices?.[choiceIdx] || chat.choices?.[0];
  if (!choice) return;

  const baseT = chat.baseTimeMin || 920;
  const curLen = chat.messages.length;
  chat._openedOnce = true;
  chat._animFromIdx = curLen;
  chat._animMode = "REPLY";
  const isSilentIgnore = choice.quality === "IGNORE_SILENT";
  const coreCount = Number.isInteger(chat.coreCount) ? chat.coreCount : Math.min(3, (chat.participants || []).length || 2);
  let silentMatured = false;

  if (isSilentIgnore) {
    chat.messages.push({
      senderIdx: -2,
      speakerRole: "SYSTEM",
      speakerName: "Visualizado",
      speakerSprite: "",
      roleTag: "Silêncio",
      tone: "system",
      time: formatChatTimestamp(baseT, curLen),
      text: `👀 Visualizado pelo Técnico (optou por não se meter)`
    });
    const rVal = typeof getCoachRespectInfo === "function" ? getCoachRespectInfo(t).value : 66;
    silentMatured = Math.random() < (rVal >= 65 ? 0.56 : 0.40);
    const silentMsgs = buildSilentResolutionDialogue(
      chat.participants || [],
      coreCount,
      silentMatured,
      chat.category,
      { ...(chat.ctx || {}), existingMessages: chat.messages }
    );
    silentMsgs.forEach((sm) => {
      chat.messages.push({
        ...sm,
        time: sm.time || formatChatTimestamp(baseT, chat.messages.length)
      });
    });
  } else {
    const cleanCoachText = typeof humanizeInaZapText === "function" ? humanizeInaZapText(choice.coachLine, null) : choice.coachLine;
    chat.messages.push({
      senderIdx: -1,
      speakerRole: "COACH",
      speakerName: "Você (Técnico)",
      speakerSprite: UI.coachIcon || UI.ffLogo || "",
      roleTag: "Técnico",
      tone: "coach",
      time: formatChatTimestamp(baseT, curLen),
      text: cleanCoachText
    });
  }

  const rawQuality = choice.quality || "GOOD";
  const quality = isSilentIgnore ? (silentMatured ? "TRADEOFF" : "POOR") : rawQuality;
  const configChanges = applyChatTacticalPatch(t, choice.tacticsPatch, chat.participants, chat.ctx || {});

  let baseReactionCount = 0;
  if (!isSilentIgnore) {
    const baseReactions = Array.isArray(choice.reactions) ? choice.reactions : [];
    baseReactionCount = baseReactions.length;
    baseReactions.forEach((m) => {
      const mActor = chat.participants?.[m.senderIdx] || null;
      const cleanTxt = typeof humanizeInaZapText === "function" ? humanizeInaZapText(m.text, mActor) : m.text;
      chat.messages.push({
        ...m,
        text: cleanTxt,
        time: m.time || formatChatTimestamp(baseT, chat.messages.length)
      });
    });
  }

  if (configChanges.length > 0) {
    chat.messages.push({
      senderIdx: -2,
      speakerRole: "SYSTEM",
      speakerName: "Configuração da Equipe",
      speakerSprite: "",
      roleTag: "Tática",
      tone: "system",
      time: formatChatTimestamp(baseT, chat.messages.length),
      text: `⚙️ Configuração para o próximo jogo: ${configChanges.join(" • ")}`
    });
  }

  const selectedIds = (chat.selectedIds || []).filter((id) => state.squad?.[id]);
  const slotsMap = {};
  (typeof getSlots === "function" ? getSlots() : []).forEach((s) => { slotsMap[s.id] = s; });
  const playerIds = selectedIds.map((sid) => state.squad[sid]?.id).filter(Boolean);

  const ce = choice.customEffects && typeof choice.customEffects === "object" ? choice.customEffects : null;
  if (isSilentIgnore) {
    chat.messages.push({
      senderIdx: -2,
      speakerRole: "SYSTEM",
      speakerName: "Desfecho",
      speakerSprite: "",
      roleTag: "Vestiário",
      tone: "system",
      time: formatChatTimestamp(baseT, chat.messages.length),
      text: silentMatured
        ? `🤝 Sem interferência do técnico, os jogadores conversaram depois e se entenderam por conta própria!`
        : `🔥 Sem resposta do técnico, o clima azedou e virou uma treta aberta no vestiário!`
    });
  }

  const isExplicit = Boolean(ce?.explicitEffects);
  const rawAffPts = isSilentIgnore
    ? (silentMatured ? 10 : -8)
    : ce && ce.affPts != null
    ? Number(ce.affPts)
    : isExplicit
    ? 0
    : quality === "TRADEOFF"
    ? 4
    : quality === "GREAT"
    ? (chat.category === "CRIAR_TECNICA" || chat.category === "ELOGIO" ? 18 : 14)
    : quality === "GOOD"
    ? 9
    : (chat.category === "RAIVA" ? -6 : 3);
  let affPts = Math.max(-14, Math.min(18, rawAffPts));
  const rawXpAmt = isSilentIgnore
    ? (silentMatured ? 12 : 0)
    : ce && ce.xpAmt != null
    ? Number(ce.xpAmt)
    : isExplicit
    ? 0
    : quality === "TRADEOFF"
    ? 10
    : quality === "GREAT"
    ? 20
    : quality === "GOOD"
    ? 12
    : 0;
  const xpAmt = Math.max(0, Math.min(30, rawXpAmt));
  const rawChemDelta = isSilentIgnore
    ? (silentMatured ? 1 : -3)
    : ce && ce.chemDelta != null
    ? Number(ce.chemDelta)
    : isExplicit
    ? 0
    : quality === "TRADEOFF"
    ? 0
    : quality === "GREAT"
    ? 2
    : quality === "GOOD"
    ? 1
    : (chat.category === "RAIVA" ? -2 : 0);
  const chemDelta = Math.max(-3, Math.min(3, rawChemDelta));
  const rawPwrDelta = isSilentIgnore
    ? (silentMatured ? 3 : 0)
    : ce && ce.pwrDelta != null
    ? Number(ce.pwrDelta)
    : isExplicit
    ? 0
    : quality === "TRADEOFF"
    ? 3
    : quality === "GREAT"
    ? 4
    : 0;
  const pwrDelta = Math.max(-6, Math.min(8, rawPwrDelta));
  const energyDelta = ce && ce.energyDelta != null ? Math.max(-8, Math.min(8, Number(ce.energyDelta))) : 0;

  let maxNewAffLv = 0;
  let pairPtsTotal = 0;
  let pairCnt = 0;
  for (let i = 0; i < selectedIds.length; i++) {
    for (let j = i + 1; j < selectedIds.length; j++) {
      const pA = state.squad[selectedIds[i]];
      const pB = state.squad[selectedIds[j]];
      const res = typeof addPairAffinityPoints === "function" ? addPairAffinityPoints(pA, pB, affPts, null, t) : null;
      if (res) {
        maxNewAffLv = Math.max(maxNewAffLv, res.newLevel || 0);
        pairPtsTotal += res.entry?.points || 0;
        pairCnt++;
      }
    }
  }

  const isStoryChat = typeof isStoryMode === "function" && isStoryMode();
  let effectiveXpAmt = xpAmt;
  if (isStoryChat && pwrDelta > 0) {
    effectiveXpAmt = Math.min(34, effectiveXpAmt + Math.round(pwrDelta * 2));
  }
  if (effectiveXpAmt > 0) {
    selectedIds.forEach((sid) => {
      const p = state.squad[sid];
      const role = slotsMap[sid]?.role || "MF";
      if (p && typeof gainPlayerXp === "function") {
        gainPlayerXp(p, effectiveXpAmt, role);
      }
    });
    t.prepBonuses.xp += effectiveXpAmt;
  }
  if (chemDelta !== 0) {
    t.prepBonuses.chem = Math.max(-10, (t.prepBonuses.chem || 0) + chemDelta);
  }
  if (!isStoryChat && pwrDelta !== 0) {
    t.prepBonuses.power = (t.prepBonuses.power || 0) + pwrDelta;
  }
  if (energyDelta !== 0) {
    applyChatEnergyDeltaSafe(energyDelta, ce?.targetSlotIds || null);
  }

  let learnedCoop = { learned: false, move: null, cat: null, tier: null, recipientNames: [], newlyAddedNames: [] };
  let grantedBuff = null;
  const statChips = [];
  const detailRows = [];

  if (ce) {
    if (Number.isFinite(Number(ce.condDelta)) && Number(ce.condDelta) !== 0 && typeof adjustPlayerCondition === "function") {
      const cDelta = Number(ce.condDelta);
      selectedIds.forEach((sid) => {
        const p = state.squad[sid];
        if (p) adjustPlayerCondition(p, cDelta);
      });
      if (Number.isInteger(ce.benchIdx) && state.storyRun?.bench?.[ce.benchIdx]) {
        adjustPlayerCondition(state.storyRun.bench[ce.benchIdx], cDelta);
      }
      if (typeof syncTeamEnergyFromConditions === "function") syncTeamEnergyFromConditions();
      statChips.push(cDelta > 0 ? `<span class="b-chem">+${cDelta}% Fôlego Individual</span>` : `<span style="color:#fca5a5;">${cDelta}% Fôlego</span>`);
    }
    if (Number.isFinite(Number(ce.fatigueDelta)) && Number(ce.fatigueDelta) !== 0) {
      const fDelta = Number(ce.fatigueDelta);
      selectedIds.forEach((sid) => {
        const p = state.squad[sid];
        if (p) p.fatigueLoad = Math.max(0, Math.min(100, (Number(p.fatigueLoad) || 0) + fDelta));
      });
      statChips.push(fDelta < 0 ? `<span class="b-chem">${fDelta} Desgaste</span>` : `<span style="color:#fca5a5;">+${fDelta} Desgaste</span>`);
    }
    if ((ce.attrBoost && ce.attrBoost.stat && Number(ce.attrBoost.amt)) || ce.statXp) {
      const STAT_LBL = { for: "FOR", tec: "TEC", vel: "VEL", def: "DEF", fis: "FIS" };
      const spec = {};
      let baseChip = "";
      if (ce.statXp && typeof ce.statXp === "object") {
        if (ce.statXp.stat && ["for", "tec", "vel", "def", "fis"].includes(String(ce.statXp.stat))) {
          const k = String(ce.statXp.stat);
          const xp = Math.max(5, Math.min(22, Math.round(Number(ce.statXp.xp) || 18)));
          spec[k] = xp;
          baseChip = `+${xp} XP ${STAT_LBL[k]}`;
        } else if (Number(ce.statXp.general) > 0) {
          const xp = Math.max(5, Math.min(20, Math.round(Number(ce.statXp.general))));
          spec.general = xp;
          baseChip = `+${xp} XP Geral`;
        } else if (Number(ce.statXp.random) > 0) {
          const xp = Math.max(5, Math.min(22, Math.round(Number(ce.statXp.random))));
          spec.random = xp;
          baseChip = `+${xp} XP Aleat.`;
        }
      } else {
        const statKey = String(ce.attrBoost.stat);
        const amt = Number(ce.attrBoost.amt) || 1;
        if (["for", "tec", "vel", "def", "fis"].includes(statKey)) {
          const xp = Math.max(8, Math.min(22, Math.round(Number(ce.attrBoost.xp) || amt * 16)));
          spec[statKey] = xp;
          baseChip = `+${xp} XP ${STAT_LBL[statKey]}`;
        }
      }
      if (Object.keys(spec).length > 0) {
        const upsByStat = {};
        selectedIds.forEach((sid) => {
          const p = state.squad[sid];
          if (!p) return;
          const slot = (typeof getSlots === "function" ? getSlots() : []).find((s) => s.id === sid);
          const r = slot?.role || p.pos || "MF";
          if (typeof grantPlayerStatXp === "function") {
            const gRes = grantPlayerStatXp(p, r, spec);
            Object.entries(gRes?.statUps || {}).forEach(([k, v]) => {
              if (v > 0) upsByStat[k] = (upsByStat[k] || 0) + v;
            });
          } else if (typeof applyStoryStatDevelopment === "function") {
            const gRes = applyStoryStatDevelopment(p, r, spec);
            Object.entries(gRes?.statUps || {}).forEach(([k, v]) => {
              if (v > 0) upsByStat[k] = (upsByStat[k] || 0) + v;
            });
          }
        });
        statChips.push(`<span class="b-tech">${baseChip}</span>`);
        const upTags = Object.entries(upsByStat).map(([k, v]) => `↑ +${v} ${STAT_LBL[k] || k.toUpperCase()}!`);
        if (upTags.length > 0) {
          statChips.push(`<span class="b-lvl">${upTags.join(" ")}</span>`);
        }
      }
    }
    if (ce.rivalryHeat && ce.rivalryHeat.clubId && Number(ce.rivalryHeat.delta) && state.storyRun) {
      const rivMap = (state.storyRun.rivalries ||= {});
      const cid = ce.rivalryHeat.clubId;
      if (!rivMap[cid]) {
        rivMap[cid] = { clubId: cid, clubName: ce.rivalryHeat.clubName || "Rival", heat: 10, meetings: 0, wins: 0, draws: 0, losses: 0, lastScore: "", reasons: [] };
      }
      rivMap[cid].heat = Math.max(0, Math.min(100, (Number(rivMap[cid].heat) || 0) + Number(ce.rivalryHeat.delta)));
      statChips.push(`<span style="color:#fca5a5;">⚔️ +${Number(ce.rivalryHeat.delta)} Calor (${escapeHtml(rivMap[cid].clubName || "Rival")})</span>`);
    }
    if (ce.trainingBoost && ce.trainingBoost.kind && ce.trainingBoost.key && Number(ce.trainingBoost.amt) && state.storyRun?.trainingProgress) {
      const bucket = state.storyRun.trainingProgress[ce.trainingBoost.kind];
      if (bucket && typeof bucket === "object") {
        const curV = Number(bucket[ce.trainingBoost.key]) || 0;
        const rawNext = curV + Number(ce.trainingBoost.amt);
        if (ce.trainingBoost.kind === "keshin") {
          const allRo = [
            ...Object.values(state.squad || {}).filter(Boolean),
            ...(state.storyRun?.bench || []).filter(Boolean)
          ];
          const tp = allRo.find((pl) => String(pl.id || pl.name) === String(ce.trainingBoost.key));
          if (!tp || tp.keshin) {
            delete bucket[ce.trainingBoost.key];
            if (typeof purgeCompletedKeshinProgress === "function") purgeCompletedKeshinProgress(state.storyRun);
          } else if (rawNext >= 100 && typeof pickCanonicalKeshinForPlayer === "function") {
            const usedK = new Set(allRo.map((pl) => pl?.keshin?.name).filter(Boolean));
            const kObj = pickCanonicalKeshinForPlayer(tp, tp.pos || "MF", usedK, null);
            tp.keshin = kObj;
            delete bucket[ce.trainingBoost.key];
            if (typeof purgeCompletedKeshinProgress === "function") purgeCompletedKeshinProgress(state.storyRun);
            chat.messages.push({
              senderIdx: -2,
              speakerRole: "SYSTEM",
              speakerName: "Incorporação!",
              speakerSprite: "",
              roleTag: "Despertar",
              tone: "system",
              time: formatChatTimestamp(baseT, chat.messages.length),
              text: `🔥 [DESPERTAR!] ${tp.name} ultrapassou o limite no treino e despertou a Incorporação 【${kObj.name}】!`
            });
            statChips.push(`<span class="b-tech">🔥 Incorporação: ${escapeHtml(kObj.name)}</span>`);
            detailRows.push(`🔥 <strong>${escapeHtml(tp.name)}</strong> despertou <strong>${escapeHtml(kObj.name)}</strong>!`);
          } else {
            bucket[ce.trainingBoost.key] = Math.min(95, rawNext);
            statChips.push(`<span class="b-tech">⚡ +${Number(ce.trainingBoost.amt)}% Progresso</span>`);
          }
        } else {
          const nextV = Math.min(95, rawNext);
          bucket[ce.trainingBoost.key] = nextV;
          statChips.push(`<span class="b-tech">⚡ +${Number(ce.trainingBoost.amt)}% Progresso</span>`);
        }
      }
    }
    if (ce.awakenKeshinImmediate?.playerId && ce.awakenKeshinImmediate?.keshin) {
      const targetP = [
        ...Object.values(state.squad || {}).filter(Boolean),
        ...(state.storyRun?.bench || []).filter(Boolean)
      ].find((pl) => pl && pl.id === ce.awakenKeshinImmediate.playerId);
      if (targetP && !targetP.keshin) {
        const kObj = { ...ce.awakenKeshinImmediate.keshin };
        if (!kObj.icon && typeof UI === "object" && UI) {
          kObj.icon = UI[kObj.iconKey] || UI.keshinIcon || "";
        }
        targetP.keshin = kObj;
        const pidKey = String(targetP.id || targetP.name);
        if (state.storyRun?.trainingProgress?.keshin && pidKey in state.storyRun.trainingProgress.keshin) {
          delete state.storyRun.trainingProgress.keshin[pidKey];
        }
        if (typeof purgeCompletedKeshinProgress === "function") purgeCompletedKeshinProgress(state.storyRun);
        chat.messages.push({
          senderIdx: -2,
          speakerRole: "SYSTEM",
          speakerName: "Incorporação!",
          speakerSprite: "",
          roleTag: "Despertar",
          tone: "system",
          time: formatChatTimestamp(baseT, chat.messages.length),
          text: `🔥 [DESPERTAR!] ${targetP.name} rompeu o próprio limite e despertou a Incorporação 【${kObj.name}】!`
        });
        statChips.push(`<span class="b-tech">🔥 Incorporação: ${escapeHtml(kObj.name)}</span>`);
        detailRows.push(`🔥 Incorporação despertada: <strong>${escapeHtml(kObj.name)}</strong>`);
      } else if (targetP && targetP.keshin && typeof purgeCompletedKeshinProgress === "function") {
        purgeCompletedKeshinProgress(state.storyRun);
      }
    }
    if (Number.isInteger(ce.benchIdx) && Number(ce.benchXp) > 0 && state.storyRun?.bench?.[ce.benchIdx]) {
      const bp = state.storyRun.bench[ce.benchIdx];
      if (typeof gainPlayerXp === "function") gainPlayerXp(bp, Number(ce.benchXp), bp.pos || "MF");
      statChips.push(`<span class="b-lvl">+${Number(ce.benchXp)} XP (${escapeHtml(bp.name)})</span>`);
    }
  }

  // Atualiza Respeito ao Técnico & Micro-Arcos
  const respectDelta = Math.max(-6, Math.min(4, isSilentIgnore
    ? (silentMatured ? 2 : -4)
    : ce && ce.respectDelta != null
    ? Number(ce.respectDelta)
    : quality === "GREAT"
    ? 2
    : quality === "GOOD"
    ? 1
    : quality === "POOR"
    ? -4
    : 0));
  const indivRespectDelta = ce && ce.indivRespectDelta != null ? Math.max(-6, Math.min(5, Number(ce.indivRespectDelta))) : (quality === "POOR" ? -4 : quality === "GREAT" ? 2 : 0);
  if ((respectDelta !== 0 || indivRespectDelta !== 0) && typeof adjustCoachRespect === "function") {
    const targetIds = Array.isArray(ce?.indivRespectIdxs)
      ? ce.indivRespectIdxs.map((idx) => chat.participants?.[idx]?.id).filter(Boolean)
      : playerIds;
    adjustCoachRespect(respectDelta, targetIds, indivRespectDelta, t);
    if (respectDelta > 0) statChips.push(`<span class="b-chem">+${respectDelta} Respeito</span>`);
    else if (respectDelta < 0) statChips.push(`<span style="color:#fca5a5;">${respectDelta} Respeito</span>`);
  }

  const targetArc = isSilentIgnore
    ? (silentMatured ? "RECONCILIADOS" : "TRETA_ABERTA")
    : ce?.setArc || (quality === "POOR" && chat.category === "RAIVA" ? "TRETA_ABERTA" : quality === "GREAT" && (chat.category === "ELOGIO" || chat.category === "CRIAR_TECNICA") ? "PARCERIA_EM_ALTA" : null);
  if (targetArc && selectedIds.length >= 2 && typeof setBetaPairArc === "function") {
    setBetaPairArc(state.squad[selectedIds[0]], state.squad[selectedIds[1]], targetArc, chat.title, t);
    if (targetArc === "TRETA_ABERTA") {
      const createdPlot = ensureCityPlotForFeud(t, state.squad[selectedIds[0]], state.squad[selectedIds[1]], chat.title, ce?.cityPlotLoc || null);
      detailRows.push(`<span style="color:#fca5a5;">🔥 Treta Aberta${createdPlot ? ` (Resolver em ${escapeHtml(createdPlot.locLabel)})` : ""}</span>`);
    }
    else if (targetArc === "RECONCILIADOS") detailRows.push(`<span class="b-chem">✨ Reconciliados</span>`);
    else if (targetArc === "RIVALIDADE_FRIA") detailRows.push(`<span style="color:#fde68a;">⚔️ Rivalidade Fria</span>`);
    else if (targetArc === "PARCERIA_EM_ALTA") detailRows.push(`<span class="b-tech">🤝 Parceria em Alta</span>`);
    else if (targetArc === "MELHORES_AMIGOS") detailRows.push(`<span class="b-chem">💛 Melhores Amigos</span>`);
  }

  const isKeshinOrQuestChat = Boolean(
    choice?.questSpec ||
    chat.noCoopLearn ||
    ce?.noCoopLearn ||
    ce?.awakenKeshinImmediate ||
    /keshin|incorporação|incorporacao|espírito guerreiro|espirito guerreiro|aura de /i.test(`${chat.title || ""} ${chat.categoryLabel || ""} ${chat.templateId || ""}`) ||
    /quest_learn_move|quest_keshin|proc_quest_/i.test(chat.templateId || chat.id || "")
  );
  const allowCoopTry = !isKeshinOrQuestChat && (
    (chat.category === "CRIAR_TECNICA" && (quality === "GREAT" || quality === "GOOD")) ||
    Boolean(ce?.grantCoopAttempt) ||
    Boolean(ce?.forceCoopByFriendship)
  );
  if (allowCoopTry) {
    const coopOpts = {
      forceCoopByFriendship: Boolean(ce?.forceCoopByFriendship),
      friendshipBonus: ce?.friendshipBonus || (maxNewAffLv >= 2 ? 0.25 : 0)
    };
    if (canLearnCoopMoveFromChat(t, quality === "TRADEOFF" ? "GREAT" : quality, coopOpts) && typeof teachCoopMoveToGroup === "function") {
      const groupEntries = selectedIds.map((sid) => ({
        player: state.squad[sid],
        role: slotsMap[sid]?.role || "MF"
      }));
      learnedCoop = teachCoopMoveToGroup(groupEntries, Math.max(1, maxNewAffLv), ce?.preferredCoopCat || null);
      if (learnedCoop.learned && chat.friendshipCoopPairKey) {
        if (!Array.isArray(t._friendshipCoopDoneKeys)) t._friendshipCoopDoneKeys = [];
        if (!t._friendshipCoopDoneKeys.includes(chat.friendshipCoopPairKey)) t._friendshipCoopDoneKeys.push(chat.friendshipCoopPairKey);
      }
      if (learnedCoop.learned) {
        t.chatCoopLearnCount = (t.chatCoopLearnCount || 0) + 1;
        t.lastChatCoopLearnStage = t?.prep?.nextStageIdx ?? t?.stageIndex ?? 0;
        for (let i = 0; i < selectedIds.length; i++) {
          for (let j = i + 1; j < selectedIds.length; j++) {
            addPairAffinityPoints(state.squad[selectedIds[i]], state.squad[selectedIds[j]], 6, "coopMoves", t);
          }
        }
        const tierTxt = learnedCoop.tier === "TRIO" ? "Trio" : "Dupla";
        chat.messages.push({
          senderIdx: -2,
          speakerRole: "SYSTEM",
          speakerName: `Nova Técnica em ${tierTxt}!`,
          speakerSprite: "",
          roleTag: learnedCoop.cat || "SH",
          tone: "system",
          time: formatChatTimestamp(baseT, chat.messages.length),
          text: `⚡ O grupo desenvolveu e aprendeu a técnica combinada 【${learnedCoop.move}】 (${learnedCoop.cat}) para usar em campo!`
        });
        detailRows.push(`⚡ Nova Técnica (${tierTxt}): <strong>${learnedCoop.move}</strong>`);
      }
    } else if (quality === "GREAT") {
      if (isStoryChat) {
        selectedIds.forEach((sid) => {
          const p = state.squad[sid];
          if (p && typeof gainPlayerXp === "function") gainPlayerXp(p, 15, slotsMap[sid]?.role || "MF");
        });
        t.prepBonuses.xp += 15;
        statChips.push(`<span class="b-lvl">+15 XP Coletivo</span>`);
      } else {
        t.prepBonuses.power = (t.prepBonuses.power || 0) + 3;
        statChips.push(`<span class="b-pwr">+3 Poder Combinado</span>`);
      }
      detailRows.push(`🔥 Jogada lapidada nos bastidores.`);
    }
  }

  if (quality === "TRADEOFF") {
    if (ce?.buffType) {
      grantedBuff = makeChatBuffByType(ce.buffType, playerIds);
      if (grantedBuff) {
        pushNextMatchChatBuff(t, grantedBuff);
        detailRows.push(`✨ Buff: <strong>${grantedBuff.label}</strong>`);
      }
    }
    if (ce?.note) {
      detailRows.push(typeof cleanInaZapLabel === "function" ? cleanInaZapLabel(ce.note) : ce.note);
    }
  } else if (quality === "GREAT") {
    const catToBuff = {
      RAIVA: "BLOOD_FOCUS",
      CRIAR_TECNICA: "COOP_SYNC",
      ELOGIO: "MORALE_BOOST",
      TATICA_RIVAL: "RIVAL_READ",
      RESENHA: "LIGHT_LOCKER"
    };
    if (!isExplicit && chat.category === "ELOGIO" && !Number.isFinite(Number(ce?.energyDelta))) {
      const prevE = typeof getTeamEnergy === "function" ? Math.round(getTeamEnergy()) : 80;
      const nextE = applyChatEnergyDeltaSafe(4);
      statChips.push(`<span class="b-chem">+4% Energia</span>`);
      detailRows.push(`🔋 Energia do time: ${prevE}% ➔ ${nextE}%`);
    }
    const desiredBuff = ce?.buffType || (!isExplicit ? (catToBuff[chat.category] || "LIGHT_LOCKER") : null);
    grantedBuff = desiredBuff ? makeChatBuffByType(desiredBuff, playerIds) : null;
    if (grantedBuff) {
      pushNextMatchChatBuff(t, grantedBuff);
      detailRows.push(`✨ Buff ativo: <strong>${grantedBuff.label}</strong>`);
    }
    if (ce?.note) detailRows.push(typeof cleanInaZapLabel === "function" ? cleanInaZapLabel(ce.note) : ce.note);
  } else if (quality === "GOOD") {
    if (ce?.buffType) {
      grantedBuff = makeChatBuffByType(ce.buffType, playerIds);
      if (grantedBuff) {
        pushNextMatchChatBuff(t, grantedBuff);
        detailRows.push(`✨ Buff ativo: <strong>${grantedBuff.label}</strong>`);
      }
    }
    if (ce?.note) detailRows.push(typeof cleanInaZapLabel === "function" ? cleanInaZapLabel(ce.note) : ce.note);
  } else if (quality === "POOR" || (isSilentIgnore && !silentMatured)) {
    if (!isSilentIgnore && chat.category === "CRIAR_TECNICA" && typeof getTeamEnergy === "function") {
      if (getTeamEnergy() > 14) {
        applyChatEnergyDeltaSafe(-4);
        statChips.push(`<span style="color:#fca5a5;">-4% Energia</span>`);
        detailRows.push(`<span style="color:#fca5a5;">😓 Desgaste forçado no treino extra.</span>`);
      }
    }
    if ((quality === "POOR" && chat.category === "RAIVA") || (isSilentIgnore && !silentMatured)) {
      grantedBuff = makeChatBuffByType(ce?.buffType || "LOCKER_TENSION", playerIds);
      if (grantedBuff) {
        pushNextMatchChatBuff(t, grantedBuff);
        detailRows.push(`<span style="color:#fca5a5;">💢 ${grantedBuff.label}</span>`);
      }
      detailRows.push(`<span style="color:#fca5a5;">⚠️ Atrito aplicou ${affPts} Sintonia e ${chemDelta}% ${isStoryChat ? "Entrosamento" : "Química"}.</span>`);
    }
    if (ce?.note) detailRows.push(typeof cleanInaZapLabel === "function" ? cleanInaZapLabel(ce.note) : ce.note);
  } else if (ce?.note) {
    detailRows.push(typeof cleanInaZapLabel === "function" ? cleanInaZapLabel(ce.note) : ce.note);
  }

  const headerDesc = quality === "TRADEOFF"
    ? `⚖️ Escolha do Técnico`
    : quality === "GREAT"
    ? `🌟 Administração Perfeita!`
    : quality === "GOOD"
    ? `👍 Boa Gestão`
    : `⚠️ Gestão Conturbada`;
  const baseStatChips = [];
  if (affPts > 0) baseStatChips.push(`<span class="b-tech">+${affPts} Sintonia</span>`);
  else if (affPts < 0) baseStatChips.push(`<span style="color:#fca5a5;">${affPts} Sintonia</span>`);
  if (effectiveXpAmt > 0) baseStatChips.push(`<span class="b-lvl">+${effectiveXpAmt} XP</span>`);
  if (chemDelta > 0) baseStatChips.push(`<span class="b-chem">+${chemDelta}% ${isStoryChat ? "Entros." : "Química"}</span>`);
  else if (chemDelta < 0) baseStatChips.push(`<span style="color:#fca5a5;">${chemDelta}% ${isStoryChat ? "Entros." : "Química"}</span>`);
  if (!isStoryChat && pwrDelta > 0) baseStatChips.push(`<span class="b-pwr">+${pwrDelta} Poder</span>`);
  else if (!isStoryChat && pwrDelta < 0) baseStatChips.push(`<span style="color:#fca5a5;">${pwrDelta} Poder</span>`);
  if (energyDelta > 0) baseStatChips.push(`<span class="b-chem">+${energyDelta}% Energia</span>`);
  else if (energyDelta < 0) baseStatChips.push(`<span style="color:#fca5a5;">${energyDelta}% Energia</span>`);

  if (!isSilentIgnore) {
    const extraWrapUp = buildPostDecisionWrapUpMessages(
      chat.participants || [],
      coreCount,
      quality,
      chat.category,
      configChanges,
      {
        ...(chat.ctx || {}),
        existingMessages: chat.messages,
        isStoryEvent: Boolean(chat.isStoryEvent) || String(chat.id || "").startsWith("story_ev_")
      },
      baseReactionCount,
      learnedCoop
    );
    extraWrapUp.forEach((wm) => {
      let prevPlayer = null;
      for (let k = chat.messages.length - 1; k >= 0; k--) {
        const prev = chat.messages[k];
        if (!prev || prev.speakerRole === "SYSTEM") continue;
        if (prev.speakerRole === "COACH") break;
        prevPlayer = prev;
        break;
      }
      const sameIdx = prevPlayer && Number.isInteger(prevPlayer.senderIdx) && prevPlayer.senderIdx >= 0 && prevPlayer.senderIdx === wm.senderIdx;
      const sameName = prevPlayer && prevPlayer.speakerName && wm.speakerName && String(prevPlayer.speakerName).trim() === String(wm.speakerName).trim();
      if (sameIdx || sameName) return;
      chat.messages.push({
        ...wm,
        time: wm.time || formatChatTimestamp(baseT, chat.messages.length)
      });
    });
  }

  if (choice?.questSpec && typeof choice.questSpec === "object") {
    if (typeof ensureBetaDynamicsState === "function") ensureBetaDynamicsState(t);
    if (!Array.isArray(t.pendingMatchQuests)) t.pendingMatchQuests = [];
    const alreadyQueued = t.pendingMatchQuests.some(
      (pq) => pq && !pq.completed && pq.playerId === choice.questSpec.playerId && pq.kind === choice.questSpec.kind
    );
    if (!alreadyQueued) {
      t.pendingMatchQuests.push({
        ...choice.questSpec,
        completed: false,
        stageIdx: t.prep?.nextStageIdx ?? t.stageIndex ?? 0
      });
    }
    if (choice.questSpec.kind === "AWAKEN_KESHIN") {
      chat.messages.push({
        senderIdx: -2,
        speakerRole: "SYSTEM",
        speakerName: "Promessa em Campo",
        speakerSprite: "",
        roleTag: "Incorporação",
        tone: "system",
        time: formatChatTimestamp(baseT, chat.messages.length),
        text: `🔥 ${choice.questSpec.playerName} vai tentar despertar sua Incorporação no próximo jogo ou amistoso!`
      });
      detailRows.push(`🔥 Promessa em campo: tentar despertar <strong>sua Incorporação</strong> no próximo jogo ou amistoso`);
    } else if (choice.questSpec.kind === "LEARN_MOVE" && choice.questSpec.moveName) {
      chat.messages.push({
        senderIdx: -2,
        speakerRole: "SYSTEM",
        speakerName: "Promessa em Campo",
        speakerSprite: "",
        roleTag: choice.questSpec.cat || "SH",
        tone: "system",
        time: formatChatTimestamp(baseT, chat.messages.length),
        text: `⚡ ${choice.questSpec.playerName} vai tentar estrear 【${choice.questSpec.moveName}】 no próximo jogo ou amistoso!`
      });
      detailRows.push(`⚡ Promessa em campo: tentar despertar <strong>${escapeHtml(choice.questSpec.moveName)}</strong> no próximo jogo ou amistoso`);
    }
  }
  chat.messages = stampThreadTimestamps(chat.messages, baseT);
  sanitizeChatQuotes(chat.messages, { startIdx: curLen, enrichNaturalQuotes: false });
  if (typeof attachDynamicEmojiReactions === "function") {
    attachDynamicEmojiReactions(chat.messages, chat.participants, chat.category, quality, curLen);
  }

  chat.resolved = true;
  chat.chosenIdx = choiceIdx;
  chat.outcomeQuality = quality;
  chat.learnedCoop = learnedCoop;
  chat.grantedBuff = grantedBuff;
  chat.appliedConfigChanges = configChanges;
  chat.needsFormationAdjust = Boolean(
    choice?.tacticsPatch?.formation ||
    choice?.openFormationModal ||
    /forma[çc][ãa]o|escala[çc][ãa]o/i.test(chat.title || "") ||
    /formation/i.test(chat.templateId || "")
  );
  if (configChanges.length > 0) {
    detailRows.push(`<span class="b-tech">⚙️ ${configChanges.join(" • ")}</span>`);
  }
  chat.outcomeSummary = buildStructuredChatOutcomeHTML({
    headline: headerDesc,
    chips: [...baseStatChips, ...statChips],
    details: detailRows
  });
  t.prepBonuses.log.push(`Chat (${chat.title}): ${quality}${learnedCoop.learned ? ` + ${learnedCoop.move}` : ""}${configChanges.length ? ` [${configChanges.join(", ")}]` : ""}`);

  if (typeof playSfx === "function") {
    if (quality === "POOR") playSfx("fail");
    else if (quality === "GREAT") playSfx("prep_reward");
  }
  if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
  renderAll();
}

function resolveRelampagoChampionChat(chatId, choiceIdx) {
  const t = state.tournament;
  if (!t || !Array.isArray(t.championChats)) return;
  const chat = t.championChats.find((c) => c && c.id === (chatId || t.championChatActiveId));
  if (!chat || chat.resolved) return;

  const choice = chat.choices?.[choiceIdx] || chat.choices?.[0];
  if (!choice) return;

  const baseT = chat.baseTimeMin || 1330;
  const curLen = chat.messages.length;
  chat._openedOnce = true;
  chat._animFromIdx = curLen;
  chat._animMode = "REPLY";

  const coachTxt = typeof humanizeInaZapText === "function"
    ? humanizeInaZapText(choice.coachLine || choice.label, null)
    : (choice.coachLine || choice.label);
  chat.messages.push({
    senderIdx: -1,
    speakerRole: "COACH",
    speakerName: "Você (Técnico)",
    speakerSprite: UI.coachIcon || UI.ffLogo || "",
    roleTag: "Técnico",
    tone: "coach",
    time: formatChatTimestamp(baseT, curLen),
    text: coachTxt
  });

  (choice.reactions || []).forEach((rm) => {
    const actor = chat.participants?.[rm.senderIdx] || null;
    const cleanTxt = typeof humanizeInaZapText === "function" ? humanizeInaZapText(rm.text, actor) : rm.text;
    chat.messages.push({
      ...rm,
      text: cleanTxt,
      time: rm.time || formatChatTimestamp(baseT, chat.messages.length)
    });
  });

  chat.messages = stampThreadTimestamps(chat.messages, baseT);
  sanitizeChatQuotes(chat.messages, { startIdx: curLen, enrichNaturalQuotes: false });
  if (typeof attachDynamicEmojiReactions === "function") {
    attachDynamicEmojiReactions(chat.messages, chat.participants, chat.category, choice.quality || "GREAT", curLen);
  }

  chat.resolved = true;
  chat.chosenIdx = choiceIdx;
  chat.outcomeQuality = choice.quality || "GREAT";
  chat.outcomeSummary = buildStructuredChatOutcomeHTML({
    headline: "🏆 Vestiário em Festa!",
    chips: [`<span class="b-chem">Campanha Eternizada</span>`],
    details: [`<span class="b-tech">📸 Mensagem registrada antes do Card Oficial de Campeão!</span>`]
  });

  if (typeof playSfx === "function") playSfx("prep_reward");
  if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
  renderAll();
}
if (typeof window !== "undefined") {
  window.resolveRelampagoChampionChat = resolveRelampagoChampionChat;
}

function runStreet5v5Challenge() {
  const t = state.tournament;
  const prep = t.prep;
  const c5 = prep?.clash5v5;
  if (!prep || !c5 || c5.status !== "READY") return;

  const isMarketTrialLaunch = typeof c5.betaMarketTrialTargetIdx === "number";
  if (isMarketTrialLaunch) {
    const sr = state.storyRun;
    const mgr = typeof ensureStoryManagerDayState === "function" ? ensureStoryManagerDayState(t, sr) : t.prep.storyMgr;
    const bMgr = sr?.betaMgr;
    if (typeof canSpendStoryDayAction === "function" && !canSpendStoryDayAction(mgr, 1)) {
      if (bMgr) bMgr._marketNotice = "Sem ações restantes hoje (3/3 usadas), durma no Dormitório para renovar.";
      if (mgr) mgr.lastResultMsg = "Sem ações restantes hoje (3/3 usadas), durma no Dormitório para renovar.";
      renderTournamentScreen();
      return;
    }
    if (typeof isStoryBetaMode === "function" && isStoryBetaMode() && typeof canSpendStoryBetaAgenda === "function") {
      if (!canSpendStoryBetaAgenda(1, mgr)) {
        if (bMgr) bMgr._marketNotice = "Sem turnos de Agenda restantes neste ciclo, durma ou avance para o Dia de Jogo.";
        if (mgr) mgr.lastResultMsg = "Sem turnos de Agenda restantes neste ciclo.";
        renderTournamentScreen();
        return;
      }
      consumeStoryBetaAgenda(1, mgr);
    }
    if (typeof consumeStoryDayAction === "function") consumeStoryDayAction(mgr, 1);
  }

  const cMode = c5.challengeMode || "5V5";
  const cMeta = c5.challengeMeta || null;
  const isMiniChallenge = cMode !== "5V5" && Boolean(cMeta);

  clearTournamentTimers(false);
  c5.status = "RUNNING";
  c5.xpSummary = [];

  const miniSt = {
    stageName: isMiniChallenge ? `Campinho (${cMeta.shortBadge})` : "Margem do Rio (5x5)",
    oppTeam: {
      id: isMiniChallenge ? `street_${cMode.toLowerCase()}` : "street_5v5",
      name: isMiniChallenge ? (c5.betaMarketTrialName || "Desafiante") : "Desafiantes 5x5",
      emblem: UI.ffLogo || UI.raimonEmblem
    },
    minute: 0,
    maxMinute: isMiniChallenge ? 35 : 99,
    userScore: 0,
    oppScore: 0,
    goalsUser: [],
    goalsOpp: [],
    narration: [
      {
        cls: "",
        iconCat: "FF",
        text: isMiniChallenge
          ? `0' ${cMeta.title}! ${cMeta.ruleLine}`
          : "0' Começa o 5x5 na Margem do Rio (1 GK + 4 linha), quem fizer o 1º gol vence!"
      }
    ],
    running: true,
    finished: false,
    won: null,
    penalties: null,
    penaltiesText: null,
    isGoldenGoal5v5: true,
    _goldenHandled: false,
    challengeOutcome: null,
    pitch: null,
    onGoldenGoalDone: (finishedSt, scorerName, forcedWon = null) => {
      if (!state.tournament.prep || state.tournament.prep.clash5v5 !== c5) return;
      state.tournament.prep.affectedPlayers = [];
      c5.status = "DONE";
      const won = typeof forcedWon === "boolean" ? forcedWon : (finishedSt.userScore > finishedSt.oppScore);
      const pwr = won ? 22 : -20;
      let totalXpGiven = 0;

      const isStory5v5Done = typeof isStoryMode === "function" && isStoryMode();
      c5.xpSummary = c5.userQuintet.map((entry) => {
        const p = entry.player;
        const role = entry.slot?.role || entry.role;
        const isScorer = won && scorerName && p.name === scorerName;
        const xpAmt = won ? (isScorer ? 115 : 95) : 40;
        totalXpGiven += xpAmt;
        const prevLvl = getPlayerLevel(p);
        const beforePwr = calcIndividualPlayerPower(p, role, prevLvl);
        const res = gainPlayerXp(p, xpAmt, role);
        const newLvl = getPlayerLevel(p);
        const afterPwr = calcIndividualPlayerPower(p, role, newLvl);
        const leveled = (res.levelsGained || 0) > 0;
        return {
          name: p.name,
          role,
          sprite: getPlayerFormSprite(p, role),
          xpGained: res.xpGained,
          levelsGained: res.levelsGained,
          leveledUp: leveled,
          prevLevel: prevLvl,
          newLevel: newLvl,
          levelBefore: res.levelBefore ?? prevLvl,
          levelAfter: res.levelAfter ?? newLvl,
          xpPctBefore: typeof res.xpPctBefore === "number" ? res.xpPctBefore : 0,
          xpPctAfter: typeof res.xpPctAfter === "number" ? res.xpPctAfter : 25,
          tierKey: (leveled || isScorer) ? "perfect" : won ? "great" : "normal",
          tierShort: leveled ? "LEVEL UP!" : isScorer ? "GOL DE OURO" : won ? "VITÓRIA" : "5×5",
          extraBadge: won && isStory5v5Done ? "+15 XP Geral" : "",
          pwrGained: Math.max(0, afterPwr - beforePwr),
          newPwr: afterPwr,
          curXp: res.currentXp,
          learnedMoves: res.learnedMoves || [],
          isScorer
        };
      });

      t.prepBonuses.xp += totalXpGiven;
      if (isStory5v5Done) {
        if (won && typeof grantPlayerStatXp === "function") {
          (typeof getSlots === "function" ? getSlots() : []).forEach((slot) => {
            const p = state.squad?.[slot.id];
            if (p) grantPlayerStatXp(p, slot.role, { general: 15 });
          });
        } else if (won && typeof applyStorySquadAttrGain === "function") {
          applyStorySquadAttrGain(0.5);
        }
        // Consumo individual real de energia dos atletas que disputaram o desafio!
        const allUserNodes = finishedSt.pitch?.userNodes || [];
        const allSquadObjs = [...Object.values(state.squad || {}), ...(state.storyRun?.bench || [])].filter(Boolean);
        allUserNodes.forEach((node) => {
          const orig = allSquadObjs.find((p) => p && (p.id && node.player?.id ? p.id === node.player.id : p.name === node.player?.name));
          if (orig && typeof adjustPlayerCondition === "function") {
            const spent = Math.max(4, Math.min(18, Math.round((100 - (node.stamina ?? 85)) * 0.35)));
            adjustPlayerCondition(orig, -spent);
          }
        });
        if (typeof syncTeamEnergyFromConditions === "function") syncTeamEnergyFromConditions();
      } else {
        t.prepBonuses.power += pwr;
      }
      t.prepBonuses.log.push(`${isMiniChallenge ? cMeta.shortBadge : "5x5"} Campinho (${finishedSt.userScore}x${finishedSt.oppScore})`);
      let drinkMsg = "";
      if (won && !isStory5v5Done) {
        const prevE = Math.round(getTeamEnergy());
        const nextE = applyChatEnergyDeltaSafe(15);
        drinkMsg = ` + <span class="b-chem">Bebida Energética (+15% Energia: ${prevE}% ➔ ${nextE}%)</span>`;
      }

      if (typeof isBetaMode === "function" && isBetaMode() && typeof ensureBetaDynamicsState === "function") {
        ensureBetaDynamicsState(t);
        const quintetIds = c5.userQuintet.map((e) => e.player?.id).filter(Boolean);
        t.last5v5Memory = {
          won,
          scorerName: scorerName || null,
          quintetIds,
          stageIdx: prep.nextStageIdx ?? t.stageIndex ?? 0
        };
        if (typeof adjustCoachRespect === "function") {
          adjustCoachRespect(won ? 2 : -1, quintetIds, won ? 2 : -1, t);
        }
        if (isMiniChallenge && typeof spawnProceduralBetaChat === "function") {
          const targetObj = state.storyRun?.betaMgr?.marketTargets?.[c5.betaMarketTrialTargetIdx] || null;
          spawnProceduralBetaChat(t, "POST_CAMPINHO_DUEL", {
            allowBonusCap: true,
            preferredPlayerIds: quintetIds,
            extraCtx: {
              won,
              duelMode: cMode,
              challengeTitle: cMeta?.title || "desafio no Campinho",
              targetName: c5.betaMarketTrialName || targetObj?.player?.name || "o alvo",
              targetPlayer: targetObj?.player || null,
              scorerName: scorerName || ""
            }
          });
        } else if (!isMiniChallenge && typeof spawnContextualBetaChat === "function" && Math.random() < 0.62) {
          spawnContextualBetaChat(t, won ? "POST_5V5_WIN" : "POST_5V5_LOSS", {
            allowBonusCap: true,
            preferredPlayerIds: quintetIds,
            extraCtx: { scorerName: scorerName || "" }
          });
        }
      }

      const plotNote5v5 = typeof resolveCityPlotsForLocation === "function"
        ? resolveCityPlotsForLocation(t, prep.locId || "riverbank", "Desafio 5x5 Margem do Rio")
        : "";
      const isMarketTrial = typeof c5.betaMarketTrialTargetIdx === "number";
      if (isMarketTrial) {
        const bMgr = state.storyRun?.betaMgr;
        const mTarget = bMgr?.marketTargets?.[c5.betaMarketTrialTargetIdx];
        if (bMgr && bMgr.pendingCampinhoTargetIdx === c5.betaMarketTrialTargetIdx) {
          bMgr.pendingCampinhoTargetIdx = null;
        }
        if (mTarget) {
          mTarget.trialDone = true;
          mTarget.trialWon = Boolean(won);
          if (won) {
            mTarget.discounted = true;
            if (t.prepBonuses) t.prepBonuses.chem = (t.prepBonuses.chem || 0) + 2;
            bMgr._marketNotice = `🏆 Vitória no desafio (${cMeta?.shortBadge || "5×5"})! ${mTarget.player.name} aceitou negociar.`;
          } else {
            bMgr._marketNotice = `😤 ${mTarget.player.name} venceu o desafio (${cMeta?.shortBadge || "5×5"}) e recusou o convite nesta rodada.`;
          }
        }
        if (won && mTarget?.player) {
          const isBetaEconomies = typeof isStoryBetaMode === "function" && isStoryBetaMode();
          const finalPrice = isBetaEconomies ? Math.round((Number(mTarget.price) || 0) * 0.6) : 0;
          prep.phase = "RECRUIT_OFFER";
          prep.activeTab = "city";
          prep.pendingStarterSwap = null;
          prep.recruitCandidate = {
            player: mTarget.player,
            role: mTarget.role || mTarget.player.pos || "MF",
            teamName: mTarget.srcName || "Olheiro do Mercado",
            emblem: mTarget.srcEmblem || UI.ffLogo || "",
            previewKeshin: mTarget.player.keshin || null,
            betaMarketTargetIdx: c5.betaMarketTrialTargetIdx,
            betaMarketPrice: finalPrice,
            challengeTitle: cMeta?.title || "Desafio 5×5"
          };
          prep.appliedMsg = `🏆 Vitória no ${cMeta?.title || "Desafio 5×5"}${scorerName ? ` (${scorerName})` : ""}! +2% Química e ${mTarget.player.name} topou jogar pelo seu time!`;
        } else {
          prep.phase = "DONE";
          prep.activeTab = "city";
          prep.recruitCandidate = null;
          prep.pendingStarterSwap = null;
          const failWhy = isMiniChallenge
            ? (cMode === "DEFEND_2V1"
              ? `${c5.betaMarketTrialName || "O alvo"} conseguiu driblar e marcar!`
              : `${c5.betaMarketTrialName || "O alvo"} segurou o ataque no desafio ${cMeta.shortBadge}!`)
            : `${c5.betaMarketTrialName || "O alvo"} venceu o Desafio 5×5 (0 × 1).`;
          prep.appliedMsg = `${failWhy} Ele não aceitou assinar nesta rodada. (+${totalXpGiven} XP de aprendizado)`;
        }
      } else if (won && c5.starRecruit) {
        prep.phase = "RECRUIT_OFFER";
        prep.recruitCandidate = c5.starRecruit;
        prep.pendingStarterSwap = null;
        prep.appliedMsg = `Vitória épica por Gol de Ouro (1 x 0${scorerName ? ` · ${scorerName}` : ""})! Os 5 participantes ganharam +95 a +115 XP${drinkMsg} e o craque rival ${c5.starRecruit.player.name} (OVR ${c5.starRecruit.player.ovr}) quer se juntar ao ${typeof getActiveTeamName === "function" ? getActiveTeamName() : "Dream Team"}!${plotNote5v5}`;
      } else {
        prep.phase = "DONE";
        prep.appliedMsg = (won
          ? (isStory5v5Done
            ? `Vitória por Gol de Ouro (1 x 0${scorerName ? ` · ${scorerName}` : ""})! Todos os 5 participantes ganharam +95 a +115 XP${drinkMsg} e o elenco ganhou +1 Status!`
            : `Vitória por Gol de Ouro (1 x 0${scorerName ? ` · ${scorerName}` : ""})! Todos os 5 participantes ganharam +95 a +115 XP${drinkMsg} e o time ganhou +${pwr} Poder!`)
          : (isStory5v5Done
            ? `Os Desafiantes venceram o Gol de Ouro (0 x 1). O time sentiu o revés, mas ganhou +${totalXpGiven} XP de aprendizado.`
            : `Os Desafiantes venceram o Gol de Ouro (0 x 1). O time sentiu a pressão (-20 Poder), mas ganhou +${totalXpGiven} XP de aprendizado.`)) + plotNote5v5;
      }
      renderAll();
    }
  };

  miniSt.pitch = initStreet5v5PitchState(miniSt, c5);
  c5.miniSt = miniSt;

  renderTournamentScreen();
  ensureMatchSupport(miniSt, miniSt.pitch);
  startPitchRafLoop(miniSt);
}

function buildTeamEnergyBarHTML(isLive = false, activeMinute = 0, customPrefix = null) {
  if (typeof isStoryMode === "function" && isStoryMode()) return "";
  const val = Math.round(getTeamEnergy());
  const band = getTeamEnergyBand(val);
  const prefix = customPrefix || (isLive ? "live" : "prep");
  const isLiveCtx = Boolean(isLive || customPrefix === "live-modal");
  const descText = isLiveCtx ? (band.liveDesc || band.desc) : band.desc;
  const showLateBadge = Boolean(
    state.tournament?.prepBonuses?.lateMatchNoStaminaLoss && activeMinute >= 75
  );
  return `
    <div class="team-energy-strip ${isLiveCtx ? "is-live" : ""}" id="${prefix}-team-energy-strip" style="border-color:${band.border}; background:${band.bg};">
      <div class="team-energy-row">
        <span class="team-energy-title">${typeof uiAssetIconHTML === "function" ? uiAssetIconHTML("tpPendant", "", "inline-ui-icon") : ""} Energia do Time: <strong id="${prefix}-team-energy-pill" style="color:${band.color};">${val}% (${band.label})</strong><span class="team-energy-passive-badge" id="${prefix}-team-energy-passive" style="display:${showLateBadge ? "inline-flex" : "none"};">${typeof uiAssetIconHTML === "function" ? uiAssetIconHTML("itemSpikeBlock", "", "inline-ui-icon") : ""} -50% (75'+)</span></span>
        <span class="team-energy-desc" id="${prefix}-team-energy-desc">${descText}</span>
      </div>
      <div class="team-energy-bar-bg">
        <div class="team-energy-bar-fill" id="${prefix}-team-energy-fill" style="width:${val}%; background:${band.color};"></div>
      </div>
    </div>
  `;
}

function syncTeamEnergyBarDOM(prefix = "live", activeMinute = 0) {
  const eVal = Math.round(getTeamEnergy());
  const eBand = getTeamEnergyBand(eVal);
  const isLiveCtx = prefix === "live" || prefix === "live-modal";
  const stripEl = document.getElementById(`${prefix}-team-energy-strip`);
  const pillEl = document.getElementById(`${prefix}-team-energy-pill`);
  const descEl = document.getElementById(`${prefix}-team-energy-desc`);
  const fillEl = document.getElementById(`${prefix}-team-energy-fill`);
  const passiveEl = document.getElementById(`${prefix}-team-energy-passive`);
  if (stripEl) {
    stripEl.style.borderColor = eBand.border;
    stripEl.style.background = eBand.bg;
  }
  if (pillEl) {
    pillEl.textContent = `${eVal}% (${eBand.label})`;
    pillEl.style.color = eBand.color;
  }
  if (descEl) {
    descEl.textContent = isLiveCtx ? (eBand.liveDesc || eBand.desc) : eBand.desc;
  }
  if (fillEl) {
    fillEl.style.width = `${eVal}%`;
    fillEl.style.background = eBand.color;
  }
  if (passiveEl) {
    const showLate = Boolean(
      state.tournament?.prepBonuses?.lateMatchNoStaminaLoss && activeMinute >= 75
    );
    passiveEl.style.display = showLate ? "inline-flex" : "none";
  }
}

function getIntensityHintText(intensity) {
  if (intensity === "low") {
    return "Poupar / Básicas: prioriza jogadas básicas sem gastar Super Técnicas pesadas e sem ativar Keshin.";
  }
  if (intensity === "high") {
    return "Tudo de Si: dispara técnicas pesadas, cadeias e Keshin no máximo em campo (alto desgaste).";
  }
  return "Equilibrado: uso tático padrão de Super Técnicas e Keshin conforme o lance.";
}

function getMarkingHintText(marking) {
  if (marking === "low") {
    return "Por Zona (Baixa): conserva fôlego em campo, menos pressão direta no portador.";
  }
  if (marking === "high") {
    return "Pressão Intensa: +força nos desarmes e marcação alta, mas cansa muito mais.";
  }
  return "Média: cobertura equilibrada entre pressão e economia física.";
}

function getTacticsSingleHints(tac) {
  const postureMap = {
    defensive: "Recuado: +6% defesa, bloco baixo (-3% ataque)",
    balanced: "Equilibrado: sem bônus ou penalidade",
    offensive: "Avançado: +5% ataque, linha alta (-4% defesa)"
  };
  const laneMap = {
    wings: "Pontas: foco nas alas (escala com VEL)",
    balanced: "Livre: escolhem o melhor espaço",
    center: "Meio: infiltração central (escala com TEC)"
  };
  const styleMap = {
    possession: "Posse: tabelas curtas, -14% interceptações e menos desgaste",
    free: "Instinto: cada jogador segue sua personalidade",
    vertical: "Vertical: enfiadas rápidas e chutes diretos"
  };
  return {
    intensity: getIntensityHintText(tac.intensity),
    marking: getMarkingHintText(tac.marking),
    posture: postureMap[tac.posture] || postureMap.balanced,
    lane: laneMap[tac.lane] || laneMap.balanced,
    style: styleMap[tac.style] || styleMap.free
  };
}

function buildPrepTacticsTriggerBarHTML(t) {
  const tac = getTactics();
  const hCatalog = typeof HISSATSU_TACTICS_CATALOG === "object" ? HISSATSU_TACTICS_CATALOG : {};
  const activeHissatsu = hCatalog[tac.hissatsuTactic] || hCatalog.route_of_sky;
  const capObj = typeof getActiveTeamCaptain === "function" ? getActiveTeamCaptain() : null;
  const intLabel = tac.intensity === "high" ? "Tudo de Si" : tac.intensity === "low" ? "Poupar" : "Equil.";
  const markingLabel = tac.marking === "high" ? "Intensa" : tac.marking === "low" ? "Por Zona" : null;
  const postureLabel = tac.posture === "offensive" ? "Avançado" : tac.posture === "defensive" ? "Recuado" : null;
  const styleLabel = tac.style === "vertical" ? "Vertical" : tac.style === "possession" ? "Posse" : null;
  const laneLabel = tac.lane === "wings" ? "Pontas" : tac.lane === "center" ? "Meio" : null;
  const aceSlot = tac.acePlayerId
    ? (typeof getSlots === "function" ? getSlots() : []).map((s) => state.squad?.[s.id]).find((p) => p?.id === tac.acePlayerId)
    : null;
  const markedOppName = tac.markedOppId
    ? (() => {
        const oppPlayers = t?.stages?.[t?.prep?.nextStageIdx]?.oppTeam?.players || [];
        return oppPlayers.find((p) => p?.id === tac.markedOppId)?.name || "Rival";
      })()
    : null;
  return `
    <div class="prep-tactics-launch-bar">
      <div class="prep-tactics-launch-info">
        <div class="prep-tactics-launch-title">Estratégia &amp; Time</div>
        <div class="prep-tactics-launch-pills">
          <span class="prep-tac-chip">Técnicas: <strong>${intLabel}</strong></span>
          ${markingLabel ? `<span class="prep-tac-chip">Marcação: <strong>${markingLabel}</strong></span>` : ""}
          ${postureLabel ? `<span class="prep-tac-chip">Postura: <strong>${postureLabel}</strong></span>` : ""}
          ${styleLabel ? `<span class="prep-tac-chip">Estilo: <strong>${styleLabel}</strong></span>` : ""}
          ${laneLabel ? `<span class="prep-tac-chip">Corredor: <strong>${laneLabel}</strong></span>` : ""}
          <span class="prep-tac-chip">Tática: <strong>${activeHissatsu?.name || "Rota do Céu"}</strong></span>
          ${capObj ? `<span class="prep-tac-chip">${captainIconHTML("inline-ui-icon")} Cap: <strong>${capObj.player.name}</strong></span>` : ""}
          ${aceSlot ? `<span class="prep-tac-chip">10: <strong>${aceSlot.name}</strong></span>` : ""}
          ${markedOppName ? `<span class="prep-tac-chip">Marcado: <strong>${markedOppName}</strong></span>` : ""}
          ${typeof isBetaMode === "function" && isBetaMode() && typeof getCoachRespectInfo === "function"
            ? (() => {
                const ri = getCoachRespectInfo(t);
                return `<span class="prep-tac-chip is-respect-${ri.tier.toLowerCase()}" title="Respeito do elenco com o técnico (${ri.label}). Abaixo de 45% jogadores podem desobedecer ordens em campo!">${ri.iconHTML || ri.icon} Respeito: <strong style="color:${ri.color};">${ri.value}%</strong></span>`;
              })()
            : ""}
        </div>
      </div>
      <div class="prep-tactics-launch-btns">
        <button type="button" class="ie-cmd-btn ie-cmd-blue" id="btn-open-tactics-modal">
          <span class="btn-inline-flex">${typeof buildClipboardIconSVG === "function" ? buildClipboardIconSVG("tactics-clip-svg inline-ui-icon") : ""} Táticas &amp; Líderes</span>
        </button>
        <button type="button" class="ie-cmd-btn ie-cmd-gold" id="btn-open-squad-modal">
          <span class="btn-inline-flex">${typeof formationIconHTML === "function" ? formationIconHTML("inline-ui-icon") : ""} Escalação (${state.formation})</span>
        </button>
      </div>
    </div>
  `;
}

function buildTacticsControlBarHTML(showSquadBtn = false, isLiveMatch = false) {
  const tac = getTactics();
  const pillBtn = (attr, val, label, active) =>
    `<button type="button" class="tac-pill-btn ${active ? "is-active" : ""}" ${attr}="${val}">${label}</button>`;

  const hints = getTacticsSingleHints(tac);
  const hCatalog = typeof HISSATSU_TACTICS_CATALOG === "object" ? HISSATSU_TACTICS_CATALOG : {};
  const activeHissatsu = hCatalog[tac.hissatsuTactic] || hCatalog.route_of_sky;

  const slots = typeof getSlots === "function" ? getSlots() : [];
  const starters = slots
    .map((s) => ({ slot: s, player: state.squad?.[s.id] }))
    .filter((x) => Boolean(x.player));
  const capObj = typeof getActiveTeamCaptain === "function" ? getActiveTeamCaptain() : null;
  const capTacRole = capObj?.player?.id && capObj.player.id === tac.acePlayerId ? "CAMISA_10" : "NONE";
  const capAura = capObj && typeof getCaptainAuraInfo === "function" ? getCaptainAuraInfo(capObj.player, capObj.role, capTacRole) : null;
  const acePlayer = starters.find((x) => x.player.id === tac.acePlayerId)?.player || null;

  const TACTIC_CARD_META = {
    route_of_sky: { tag: "ATAQUE", tone: "is-sky", icon: UI.moveOF || UI.iconDestVR, brief: "Passes rasgam a marcação" },
    catenaccio: { tag: "DEFESA", tone: "is-def", icon: UI.moveDF || UI.itemSpikeBlock, brief: "Trava a zaga + contra-ataque" },
    lightning_press: { tag: "PRESSÃO", tone: "is-volt", icon: UI.itemShoesThunder || UI.moveOF, brief: "Marcação alta e roubos" },
    raimon_harmony: { tag: "SINERGIA", tone: "is-team", icon: UI.raimonEmblem || UI.ffLogo, brief: "Buff coletivo e fôlego" }
  };

  const extraPreMatchHTML = isLiveMatch
    ? ""
    : `
      <div class="tac-extra-grid">
        <div class="tac-extra-card">
          <div class="tac-extra-head">
            <span class="tac-label">Tática Especial (1x ao vivo no jogo)</span>
          </div>
          <div class="tac-hissatsu-grid">
            ${Object.values(hCatalog)
              .map((ht) => {
                const isActive = tac.hissatsuTactic === ht.id;
                const meta = TACTIC_CARD_META[ht.id] || { tag: "TÁTICA", tone: "is-sky", icon: UI.ffLogo, brief: "" };
                return `
                  <button type="button" class="tac-hissatsu-card ${meta.tone} ${isActive ? "is-active" : ""}" data-tac-hissatsu="${ht.id}">
                    <div class="tac-hissatsu-card-top">
                      ${meta.icon ? `<img class="tac-hissatsu-ico" src="${meta.icon}" alt="" />` : ""}
                      <span class="tac-hissatsu-tag">${meta.tag}</span>
                      ${isActive ? `<span class="tac-hissatsu-active-dot">ATIVA</span>` : ""}
                    </div>
                    <div class="tac-hissatsu-name">${ht.name}</div>
                    <div class="tac-hissatsu-brief">${meta.brief}</div>
                  </button>
                `;
              })
              .join("")}
          </div>
          <div class="tac-extra-desc" data-tac-hissatsu-desc>
            <strong>${activeHissatsu?.name || ""}:</strong> ${activeHissatsu?.desc || ""}
          </div>
        </div>

        <div class="tac-extra-card tac-leaders-card">
          <div class="tac-leader-row">
            <label class="tac-label">${captainIconHTML("inline-ui-icon")} Capitão do Time</label>
            <select class="tac-select" data-tac-captain>
              ${starters
                .map(
                  ({ slot, player }) =>
                    `<option value="${player.id}" ${capObj?.player?.id === player.id ? "selected" : ""}>[${slot.role}] ${player.name} (OVR ${getEffectiveOvr(player, slot.role)})</option>`
                )
                .join("")}
            </select>
            <div class="tac-aura-note" data-tac-captain-aura>
              ${capAura ? `<span class="tac-archetype-chip">${capAura.archetypeLabel || "Líder"}</span> <strong>Aura: ${capAura.name}</strong>, ${capAura.shortEffect}` : ""}
            </div>
          </div>

          <div class="tac-leader-row">
            <label class="tac-label">Referência Ofensiva (Camisa 10)</label>
            <select class="tac-select" data-tac-ace>
              <option value="" ${!acePlayer ? "selected" : ""}>Automático (distribuído)</option>
              ${starters
                .filter((x) => x.slot.role !== "GK")
                .map(
                  ({ slot, player }) =>
                    `<option value="${player.id}" ${acePlayer?.id === player.id ? "selected" : ""}>[${slot.role}] ${player.name} (OVR ${getEffectiveOvr(player, slot.role)})</option>`
                )
                .join("")}
            </select>
            <div class="tac-aura-note" data-tac-ace-note>
              ${acePlayer ? `O time procura mais <strong>${acePlayer.name}</strong> nos passes decisivos e finalizações.` : "Passes distribuídos conforme espaço livre e personalidade."}
            </div>
          </div>
        </div>
      </div>
    `;

  return `
    <div class="tactics-control-bar is-clean-modal-tac">
      <div class="tac-cards-grid">
        <div class="tac-setting-card">
          <div class="tac-setting-top">
            <span class="tac-label">Uso de Técnicas</span>
            <div class="tac-pills">
              ${pillBtn("data-tac-intensity", "low", "Poupar", tac.intensity === "low")}
              ${pillBtn("data-tac-intensity", "medium", "Equilibrado", tac.intensity === "medium")}
              ${pillBtn("data-tac-intensity", "high", "Tudo de Si", tac.intensity === "high")}
            </div>
          </div>
          <div class="tac-setting-hint" data-tac-hint-intensity>${hints.intensity}</div>
        </div>

        <div class="tac-setting-card">
          <div class="tac-setting-top">
            <span class="tac-label">Marcação</span>
            <div class="tac-pills">
              ${pillBtn("data-tac-marking", "low", "Por Zona", (tac.marking || "medium") === "low")}
              ${pillBtn("data-tac-marking", "medium", "Média", (tac.marking || "medium") === "medium")}
              ${pillBtn("data-tac-marking", "high", "Intensa", (tac.marking || "medium") === "high")}
            </div>
          </div>
          <div class="tac-setting-hint" data-tac-hint-marking>${hints.marking}</div>
        </div>

        <div class="tac-setting-card">
          <div class="tac-setting-top">
            <span class="tac-label">Postura</span>
            <div class="tac-pills">
              ${pillBtn("data-tac-posture", "defensive", "Recuado", tac.posture === "defensive")}
              ${pillBtn("data-tac-posture", "balanced", "Equilibrado", tac.posture === "balanced")}
              ${pillBtn("data-tac-posture", "offensive", "Avançado", tac.posture === "offensive")}
            </div>
          </div>
          <div class="tac-setting-hint" data-tac-hint-posture>${hints.posture}</div>
        </div>

        <div class="tac-setting-card">
          <div class="tac-setting-top">
            <span class="tac-label">Ataque</span>
            <div class="tac-pills">
              ${pillBtn("data-tac-lane", "wings", "Pontas", tac.lane === "wings")}
              ${pillBtn("data-tac-lane", "balanced", "Livre", tac.lane === "balanced")}
              ${pillBtn("data-tac-lane", "center", "Meio", tac.lane === "center")}
            </div>
          </div>
          <div class="tac-setting-hint" data-tac-hint-lane>${hints.lane}</div>
        </div>

        <div class="tac-setting-card">
          <div class="tac-setting-top">
            <span class="tac-label">Estilo</span>
            <div class="tac-pills">
              ${pillBtn("data-tac-style", "possession", "Posse", tac.style === "possession")}
              ${pillBtn("data-tac-style", "free", "Instinto", tac.style === "free")}
              ${pillBtn("data-tac-style", "vertical", "Vertical", tac.style === "vertical")}
            </div>
          </div>
          <div class="tac-setting-hint" data-tac-hint-style>${hints.style}</div>
        </div>
      </div>

      ${extraPreMatchHTML}
    </div>
  `;
}

function bindTacticsControls(rootEl, onFormationChanged = null) {
  if (!rootEl) return;
  const syncActive = (attr, val) => {
    rootEl.querySelectorAll(`[${attr}]`).forEach((b) => {
      b.classList.toggle("is-active", b.getAttribute(attr) === val);
    });
  };
  const syncHints = () => {
    const hints = getTacticsSingleHints(getTactics());
    rootEl.querySelectorAll("[data-tac-hint-intensity]").forEach((el) => { el.textContent = hints.intensity; });
    rootEl.querySelectorAll("[data-tac-hint-marking]").forEach((el) => { el.textContent = hints.marking; });
    rootEl.querySelectorAll("[data-tac-hint-posture]").forEach((el) => { el.textContent = hints.posture; });
    rootEl.querySelectorAll("[data-tac-hint-lane]").forEach((el) => { el.textContent = hints.lane; });
    rootEl.querySelectorAll("[data-tac-hint-style]").forEach((el) => { el.textContent = hints.style; });
  };
  rootEl.querySelectorAll("[data-tac-formation]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const fk = btn.getAttribute("data-tac-formation");
      if (switchTeamFormation(fk)) {
        syncActive("data-tac-formation", fk);
        saveActiveRunProgress();
        if (typeof onFormationChanged === "function") onFormationChanged(fk);
      }
    });
  });
  rootEl.querySelectorAll("[data-tac-intensity]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.getAttribute("data-tac-intensity");
      getTactics().intensity = val;
      syncActive("data-tac-intensity", val);
      syncHints();
      saveActiveRunProgress();
    });
  });
  rootEl.querySelectorAll("[data-tac-marking]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.getAttribute("data-tac-marking");
      getTactics().marking = val;
      syncActive("data-tac-marking", val);
      syncHints();
      saveActiveRunProgress();
    });
  });
  rootEl.querySelectorAll("[data-tac-posture]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.getAttribute("data-tac-posture");
      getTactics().posture = val;
      syncActive("data-tac-posture", val);
      syncHints();
      saveActiveRunProgress();
    });
  });
  rootEl.querySelectorAll("[data-tac-lane]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.getAttribute("data-tac-lane");
      getTactics().lane = val;
      syncActive("data-tac-lane", val);
      syncHints();
      saveActiveRunProgress();
    });
  });
  rootEl.querySelectorAll("[data-tac-style]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.getAttribute("data-tac-style");
      getTactics().style = val;
      syncActive("data-tac-style", val);
      syncHints();
      saveActiveRunProgress();
    });
  });
  rootEl.querySelectorAll("[data-tac-hissatsu]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.getAttribute("data-tac-hissatsu");
      const hObj = HISSATSU_TACTICS_CATALOG?.[val];
      if (!hObj) return;
      getTactics().hissatsuTactic = val;
      syncActive("data-tac-hissatsu", val);
      rootEl.querySelectorAll(".tac-hissatsu-card").forEach((card) => {
        const isOn = card.getAttribute("data-tac-hissatsu") === val;
        const dot = card.querySelector(".tac-hissatsu-active-dot");
        if (isOn && !dot) {
          card.querySelector(".tac-hissatsu-card-top")?.insertAdjacentHTML("beforeend", `<span class="tac-hissatsu-active-dot">ATIVA</span>`);
        } else if (!isOn && dot) {
          dot.remove();
        }
      });
      rootEl.querySelectorAll("[data-tac-hissatsu-desc]").forEach((el) => {
        el.innerHTML = `<strong>${hObj.name}:</strong> ${hObj.desc}`;
      });
      saveActiveRunProgress();
    });
  });
  const refreshCapAuraInRoot = () => {
    const capObj = getActiveTeamCaptain();
    const tac = getTactics();
    const tacRole = capObj?.player?.id && capObj.player.id === tac.acePlayerId ? "CAMISA_10" : "NONE";
    const aura = capObj ? getCaptainAuraInfo(capObj.player, capObj.role, tacRole) : null;
    rootEl.querySelectorAll("[data-tac-captain-aura]").forEach((el) => {
      el.innerHTML = aura
        ? `<span class="tac-archetype-chip">${aura.archetypeLabel || "Líder"}</span> <strong>Aura: ${aura.name}</strong>, ${aura.shortEffect}`
        : "";
    });
  };
  rootEl.querySelectorAll("[data-tac-captain]").forEach((sel) => {
    sel.addEventListener("change", () => {
      getTactics().captainPlayerId = sel.value || null;
      refreshCapAuraInRoot();
      saveActiveRunProgress();
    });
  });
  rootEl.querySelectorAll("[data-tac-ace]").forEach((sel) => {
    sel.addEventListener("change", () => {
      getTactics().acePlayerId = sel.value || null;
      const chosen = Object.values(state.squad || {}).find((p) => p && p.id === sel.value);
      rootEl.querySelectorAll("[data-tac-ace-note]").forEach((el) => {
        el.innerHTML = chosen
          ? `O time procura mais <strong>${chosen.name}</strong> nos passes decisivos e finalizações.`
          : "Passes distribuídos conforme espaço livre e personalidade.";
      });
      refreshCapAuraInRoot();
      saveActiveRunProgress();
    });
  });
}

function escapeHtmlAttr(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function buildActiveScalableBuffsHTML(t) {
  if (typeof isStoryMode === "function" && isStoryMode()) return "";
  const b = t?.prepBonuses || {};
  const chips = [];

  if (b.permanentDoublePrep) {
    const title = "Passe Livre do Treinador";
    const stat = "4 Ações (4ª com 50% OFF) • -3% Custo na Cidade";
    const desc = "Libera 1 ação extra na cidade antes de cada partida (com metade do custo de energia na 4ª ação) e barateia todas as visitas pelo resto do torneio.";
    chips.push(
      `<button type="button" class="scalable-buff-chip is-passive" aria-label="${escapeHtmlAttr(`${title}, ${stat}`)}" data-buff-tip-title="${escapeHtmlAttr(title)}" data-buff-tip-stat="${escapeHtmlAttr(stat)}" data-buff-tip-desc="${escapeHtmlAttr(desc)}">Passe Livre <strong>4 Ações</strong></button>`
    );
  }
  if (b.lateMatchNoStaminaLoss) {
    const title = "Pingente da Resistência Final";
    const stat = "-50% Desgaste a partir dos 75'";
    const desc = "Seus 11 titulares gastam metade da energia na reta final das partidas, mantendo fôlego para viradas.";
    chips.push(
      `<button type="button" class="scalable-buff-chip is-passive" aria-label="${escapeHtmlAttr(`${title}, ${stat}`)}" data-buff-tip-title="${escapeHtmlAttr(title)}" data-buff-tip-stat="${escapeHtmlAttr(stat)}" data-buff-tip-desc="${escapeHtmlAttr(desc)}">Resistência 75'+ <strong>-50%</strong></button>`
    );
  }

  const defs = [
    {
      key: "efficiencyLvl",
      label: "Eficiência",
      fullTitle: "Eficiência de Treino",
      stat: (l) => `-${[0, 4, 7, 10][l] || 10}% Custo na Cidade`,
      desc: () => "Deixa todas as visitas na cidade mais baratas em energia, permitindo treinar mais antes de cada jogo."
    },
    {
      key: "restLvl",
      label: "Descanso",
      fullTitle: "Descanso Aprimorado",
      stat: (l) => `Sono +${45 + l * 7}% • Tática +${35 + l * 10} XP • +${l * 4}% Intervalo`,
      desc: () => "Melhora a recuperação gratuita no Dormitório do Clube, aumenta o XP da Análise Tática e recupera mais fôlego no intervalo."
    },
    {
      key: "recoveryLvl",
      label: "Vigor Campanha",
      fullTitle: "Vigor de Campanha",
      stat: (l) => `+${20 + l * 5}% Energia entre Partidas (+${l * 5}% extra)`,
      desc: () => "Aumenta a recuperação automática de energia do elenco entre todas as rodadas do torneio."
    },
    {
      key: "enduranceLvl",
      label: "Resistência",
      fullTitle: "Resistência em Campo",
      stat: (l) => `-${[0, 8, 15, 22][l] || 22}% Gasto em Campo`,
      desc: () => "Economiza energia durante toda a partida, seus jogadores conseguem usar mais Super Técnicas antes de cansar."
    },
    {
      key: "wingExplosionLvl",
      label: "Explosão Alas",
      fullTitle: "Explosão nas Alas",
      stat: (l) => `+${l * 2} VEL & +${l * 2} FOR (ATQ e MEI)`,
      desc: () => "Deixa Atacantes e Meias mais rápidos nas arrancadas e com finalizações mais pesadas."
    },
    {
      key: "midSynergyLvl",
      label: "Sintonia Meio",
      fullTitle: "Sintonia de Meio-Campo",
      stat: (l) => `+${l * 2} TEC (Meias) • +${l * 4}% Química`,
      desc: () => "Melhora o controle de bola, passes e dribles dos Meias, além de elevar o entrosamento coletivo do time."
    },
    {
      key: "defBlockLvl",
      label: "Bloco Defensivo",
      fullTitle: "Bloco Defensivo",
      stat: (l) => `+${l * 2} DEF & +${l * 2} FIS (GK e Zaga)`,
      desc: () => "Deixa Goleiro e Zagueiros mais seguros nos desarmes e defesas, além de mais resistentes ao cansaço."
    },
    {
      key: "hissatsuMasteryLvl",
      label: "Maestria Técnica",
      fullTitle: "Maestria de Hissatsu",
      stat: (l) => `+${[0, 2, 4, 5][l] || 5}% Chance em Super Técnicas`,
      desc: () => "Aumenta o poder real das suas Super Técnicas, elevando a chance de vencer duelos de chute, drible e defesa."
    },
    {
      key: "xpSpiritLvl",
      label: "Espírito XP",
      fullTitle: "Espírito de Evolução",
      stat: (l) => `+${[0, 12, 24, 36][l] || 36}% XP Pós-Jogo`,
      desc: () => "Acelera a subida de nível do elenco inteiro ao multiplicar o XP ganho após cada partida oficial."
    },
    {
      key: "passBypassLvl",
      label: "Passe Cirúrgico",
      fullTitle: "Passe Cirúrgico",
      stat: (l) => `-${[0, 15, 28, 40][l] || 40}% Interceptações Rivais`,
      desc: () => "Faz seus passes atravessarem a marcação com mais segurança, reduzindo roubadas de bola do adversário."
    },
    {
      key: "counterShotLvl",
      label: "Contra-Chute",
      fullTitle: "Reflexo de Contra-Chute",
      stat: (l) => `+${[0, 12, 24, 35][l] || 35}% Frequência • +${[0, 3, 6, 9][l] || 9}% Chance`,
      desc: () => "Ativa contra-chutes com mais frequência e potência quando um defensor entra na trajetória do chute rival."
    },
    {
      key: "dribbleEdgeLvl",
      label: "Drible Imparável",
      fullTitle: "Drible Imparável",
      stat: (l) => `+${[0, 3, 5, 8][l] || 8}% Chance Drible (+2% Corredor)`,
      desc: () => "Facilita vencer duelos 1x1 no drible, com chance extra ao atacar pelo corredor tático escolhido."
    },
    {
      key: "pressStealLvl",
      label: "Pressão Roubo",
      fullTitle: "Pressão Asfixiante",
      stat: (l) => `+${[0, 3, 6, 9][l] || 9}% Roubo • +${[0, 12, 24, 35][l] || 35}% Intercep.`,
      desc: () => "Eleva a agressividade na marcação defensiva para desarmar portadores e interceptar passes."
    },
    {
      key: "chainCoopLvl",
      label: "Chain & Co-op",
      fullTitle: "Sincronia de Chain & Duplas",
      stat: (l) => `+${[0, 10, 20, 30][l] || 30}% Chain • +${[0, 15, 30, 45][l] || 45}% Co-op`,
      desc: () => "Aumenta a frequência e potência dos Chain Shots em sequência e o bônus das técnicas em Dupla/Trio."
    },
    {
      key: "gkReflexLvl",
      label: "Reflexo GK",
      fullTitle: "Reflexo do Guardião",
      stat: (l) => `+${[0, 3, 6, 10][l] || 10}% Defesa GK • +${[0, 5, 10, 15][l] || 15}% Cruzamento`,
      desc: () => "Melhora as defesas e abafas do goleiro sob a barra e sua saída pelo alto em cruzamentos na área."
    },
    {
      key: "keshinSurgeLvl",
      label: "Domínio Keshin",
      fullTitle: "Domínio da Incorporação",
      stat: (l) => `+${[0, 25, 50, 75][l] || 75}% Despertar • -${[0, 15, 28, 40][l] || 40}% Custo`,
      desc: () => "Acelera a invocação de Incorporações em campo e reduz drasticamente o desgaste das técnicas de Incorporação."
    }
  ];

  defs.forEach((d) => {
    const lvl = b[d.key] || 0;
    if (lvl <= 0) return;
    const cls = lvl >= 3 ? "is-nv3" : lvl === 2 ? "is-nv2" : "is-nv1";
    const fullTitle = `${d.fullTitle} (Nv. ${lvl}/3)`;
    const statTxt = d.stat(lvl);
    const descTxt = d.desc(lvl);
    chips.push(
      `<button type="button" class="scalable-buff-chip ${cls}" aria-label="${escapeHtmlAttr(`${fullTitle}, ${statTxt}`)}" data-buff-tip-title="${escapeHtmlAttr(fullTitle)}" data-buff-tip-stat="${escapeHtmlAttr(statTxt)}" data-buff-tip-desc="${escapeHtmlAttr(descTxt)}">${d.label} <strong>Nv.${lvl}</strong></button>`
    );
  });

  if (chips.length === 0) return "";
  return `
    <div class="active-scalable-buffs-wrap">
      <div class="active-scalable-buffs-label">Buffs Ativos <span>(clique para ver o efeito)</span></div>
      <div class="active-scalable-buffs-row">
        ${chips.join("")}
      </div>
    </div>
  `;
}

function buildOpponentScoutCardHTML(nextStage, stageIdx, opts = {}) {
  const oppTeam = nextStage?.oppTeam;
  if (!oppTeam) return "";
  const isCompact = Boolean(opts?.compact);
  const isStory = typeof isStoryMode === "function" && isStoryMode();
  const oppStats = calcOpponentStats(oppTeam, stageIdx);
  const highlights = oppStats.highlights || [];
  const tac = getTactics();
  let markedId = tac.markedOppId || null;
  const markedHighlight = highlights.find((h) => h.role !== "GK" && h.player?.id === markedId) || null;
  if (markedId && !markedHighlight && highlights.some((h) => h.role === "GK" && h.player?.id === markedId)) {
    tac.markedOppId = null;
    markedId = null;
  }
  const rivInfo = isStory && typeof getStoryRivalryInfo === "function" ? getStoryRivalryInfo(oppTeam.id) : null;
  const rivBadgeHTML = rivInfo && (rivInfo.heat > 0 || rivInfo.meetings > 0)
    ? `<span class="story-rivalry-badge ${rivInfo.heat >= 45 ? "is-hot" : ""}">⚔️ Rixa · ${rivInfo.tierLabel} (${rivInfo.heat}/100)</span>`
    : "";
  const headerHTML = isCompact ? "" : `
      <div class="opp-scout-head">
        <div class="opp-scout-team-info">
          ${oppTeam.emblem ? `<img src="${oppTeam.emblem}" alt="" class="opp-scout-emblem" />` : ""}
          <div>
            <div class="opp-scout-eyebrow">${isStory ? `Scout do Adversário • OVR ${oppStats.ovr || 80}` : `Scout do Adversário • Nv. ${oppStats.oppLevel || 1}`}</div>
            <div class="opp-scout-team-name">${oppTeam.name}</div>
            ${rivBadgeHTML}
          </div>
        </div>
        <div class="opp-scout-stats-row">
          <span class="opp-stat-pill">ATQ <strong>${oppStats.atk}</strong></span>
          <span class="opp-stat-pill">MEI <strong>${oppStats.mid}</strong></span>
          <span class="opp-stat-pill">DEF <strong>${oppStats.def}</strong></span>
          <span class="opp-stat-pill">OVR <strong>${oppStats.ovr}</strong></span>
          <span class="opp-stat-pill">${isStory ? "Entros." : "Quím"} <strong>${oppStats.chem}%</strong></span>
          ${isStory ? "" : `<span class="opp-stat-pill is-pwr">Poder <strong>${oppStats.power.toLocaleString("pt-BR")}</strong></span>`}
        </div>
      </div>`;
  return `
    <div class="opp-scout-card${isCompact ? " is-compact" : ""}">
      ${headerHTML}
      <div class="opp-scout-subhead-row">
        <span class="opp-scout-subhead">Destaques do Rival</span>
        <span class="opp-scout-mark-hint">
          ${markedHighlight
            ? `Marcando: <strong>${markedHighlight.player.name}</strong> (-4% of.)`
            : "Marcação Especial (-4% of.): clique em 1 jogador de linha"}
        </span>
      </div>
      <div class="opp-scout-highlights-grid">
        ${highlights
          .map((h) => {
            const p = h.player;
            const canMark = h.role !== "GK";
            const isMarked = Boolean(canMark && markedId && p.id === markedId);
            const strengthLabel = isStory
              ? ""
              : ` • <span class="b-pwr">Poder ${h.indivPower}</span>`;
            const innerHTML = `
                <img class="opp-scout-avatar" src="${getPlayerFormSprite(p, h.role)}" alt="${p.name}" />
                <div class="opp-scout-pinfo">
                  <div class="opp-scout-pname-row">
                    ${posIconHTML(h.role, true)}
                    ${elemIconHTML(p.element, "inline-elem-icon")}
                    <span class="opp-scout-pname">${p.name}</span>
                  </div>
                  <div class="opp-scout-pmeta">
                    <span>OVR ${h.effOvr}</span>${strengthLabel}
                  </div>
                  <div class="opp-scout-pmove">${h.primaryMove}</div>
                  ${
                    h.keshin
                      ? `<div class="opp-scout-keshin-pill">Incorporação: ${h.keshin.name}</div>`
                      : ""
                  }
                  <div class="opp-scout-mark-tag ${isMarked ? "is-active" : ""} ${!canMark ? "is-gk-locked" : ""}">
                    ${!canMark ? "Goleiro" : isMarked ? "MARCANDO" : "Marcar"}
                  </div>
                </div>
            `;
            if (!canMark) {
              return `<div class="opp-scout-player is-gk-scout">${innerHTML}</div>`;
            }
            return `
              <button type="button" class="opp-scout-player is-clickable-scout ${isMarked ? "is-marked-target" : ""}" data-scout-mark-id="${p.id}" data-scout-mark-role="${h.role}" title="${isMarked ? "Remover Marcação Especial" : `Ativar Marcação Especial em ${p.name}`}">
                ${innerHTML}
              </button>
            `;
          })
          .join("")}
      </div>
    </div>
  `;
}

function buildInaZapShellHTML(threads = [], activeChatId = null, t = state.tournament, opts = {}) {
  const list = Array.isArray(threads) ? threads : [];
  const activeChat = list.find((c) => c && c.id === activeChatId) || list[0] || null;
  const unreadThreads = list.filter((c) => c && !c.resolved);
  const nextUnread = unreadThreads.find((c) => c.id !== activeChat?.id) || null;
  const closeRaw = opts.closeLabel || "";
  const backShortLabel = opts.backShortLabel || (closeRaw ? (closeRaw.startsWith("←") ? closeRaw : `← ${closeRaw}`) : "← Mapa");
  const backFullLabel = opts.backFullLabel || (closeRaw ? (closeRaw.startsWith("←") ? closeRaw : `← ${closeRaw}`) : "← Voltar ao Mapa");
  const emptyTitle = opts.sidebarBrandText || opts.emptyTitle || "InaZap • Vestiário";
  const emptyMsg = opts.emptyMsg || "Nenhuma conversa ativa nesta rodada no momento.";
  const showFormationBtn = opts.showFormationBtn !== false;
  const showRespectPill = opts.hideRespectPill !== true;

  const resolveZapSprite = (obj) => {
    if (obj?.speakerSprite) return obj.speakerSprite;
    if (obj?.sprite) return obj.sprite;
    if (obj?.slotId && state.squad?.[obj.slotId]) {
      return getPlayerFormSprite(state.squad[obj.slotId], obj.roleLabel || obj.roleTag || "MF");
    }
    const nm = String(obj?.speakerName || obj?.name || "").trim();
    if (nm) {
      const sqHit = Object.values(state.squad || {}).find((p) => p && p.name === nm);
      if (sqHit) return getPlayerFormSprite(sqHit, obj.roleLabel || obj.roleTag || sqHit.pos || "MF");
    }
    return "";
  };

  const sidebarThreadsHTML = list
    .map((ch) => {
      const isAct = activeChat && ch.id === activeChat.id;
      const firstPt = (ch.participants || [])[0];
      const firstSpr = resolveZapSprite(firstPt);
      const lastMsg = Array.isArray(ch.messages) && ch.messages.length > 0 ? ch.messages[ch.messages.length - 1] : null;
      const rawSnip = String(lastMsg?.text || "").replace(/<[^>]+>/g, "");
      const snippet = rawSnip.length > 44 ? `${rawSnip.slice(0, 44)}...` : rawSnip;
      const lastTime = lastMsg?.time || "15:20";
      const rowTitle = ch.topicTitle || ch.title || ch.topicTag || ch.categoryLabel || "Vestiário";
      return `
        <button type="button" class="wpp-thread-row ${isAct ? "is-active" : ""} ${ch.resolved ? "is-resolved" : "is-unread"}" data-chat-thread-id="${escapeHtmlAttr(ch.id)}">
          <div class="wpp-thread-avatar-wrap">
            ${firstSpr ? `<img class="wpp-thread-avatar" src="${firstSpr}" alt="${escapeHtmlAttr(firstPt?.name || "")}" />` : `<span class="wpp-thread-avatar-fallback">${ch.categoryIcon || "💬"}</span>`}
            <span class="wpp-thread-cat-mini">${ch.categoryIcon || "💬"}</span>
          </div>
          <div class="wpp-thread-info">
            <div class="wpp-thread-top">
              <span class="wpp-thread-title">${escapeHtml(rowTitle)}</span>
              <span class="wpp-thread-time">${escapeHtml(lastTime)}</span>
            </div>
            <div class="wpp-thread-bottom">
              <span class="wpp-thread-snippet">${escapeHtml(snippet)}</span>
              ${ch.resolved ? `<span class="wpp-checks is-read">✓✓</span>` : `<span class="wpp-unread-count">1</span>`}
            </div>
          </div>
        </button>
      `;
    })
    .join("");

  if (!activeChat) {
    return `
      <div class="wpp-shell">
        <div class="wpp-main" style="width:100%;">
          <div class="wpp-topbar">
            <div class="wpp-topbar-title">${escapeHtml(emptyTitle)}</div>
            <button type="button" class="wpp-back-btn" id="btn-close-map-chats">${escapeHtml(backFullLabel)}</button>
          </div>
          <div class="wpp-feed" id="wpp-chat-feed">
            <div class="wpp-sys-row"><span class="wpp-sys-pill">${escapeHtml(emptyMsg)}</span></div>
          </div>
        </div>
      </div>
    `;
  }

  const namesSubtitle = (activeChat.participants || []).map((pt) => `${pt.name} (${pt.roleLabel})`).join(", ");
  const ptList = activeChat.participants || [];
  const headerAvatarsHTML =
    ptList
      .slice(0, 4)
      .map((pt) => {
        const spr = resolveZapSprite(pt);
        return spr ? `<img src="${spr}" alt="${escapeHtmlAttr(pt.name)}" />` : "";
      })
      .join("") +
    (ptList.length > 4 ? `<span class="wpp-topbar-more">+${ptList.length - 4}</span>` : "");
  const senderPaletteClass = ["is-c0", "is-c1", "is-c2", "is-c3", "is-c4"];
  const animFrom = Number.isInteger(activeChat._animFromIdx) ? activeChat._animFromIdx : -1;
  const animMode = activeChat._animMode || "";
  activeChat._animFromIdx = null;
  activeChat._animMode = null;

  const formatInazapTechText = (raw) =>
    String(raw || "").replace(/【([^】]+)】/g, `<strong class="inazap-tech-name">$1</strong>`);

  const feedHTML = (activeChat.messages || [])
    .map((m, mIdx) => {
      const hideCls = animFrom >= 0 && mIdx >= animFrom ? " is-wpp-hidden" : "";
      const mSprite = resolveZapSprite(m);
      const msgAttrs = `data-msg-idx="${mIdx}" data-msg-role="${escapeHtmlAttr(m.speakerRole || "PLAYER")}" data-speaker-name="${escapeHtmlAttr(m.speakerName || "")}" data-speaker-sprite="${escapeHtmlAttr(mSprite)}"`;
      if (m.speakerRole === "SYSTEM") {
        return `<div class="wpp-sys-row${hideCls}" ${msgAttrs}><span class="wpp-sys-pill">${formatInazapTechText(m.text)}</span></div>`;
      }
      if (m.speakerRole === "COACH") {
        return `
          <div class="wpp-row is-out${hideCls}" ${msgAttrs}>
            <div class="wpp-bubble is-out">
              <div class="wpp-bubble-text">${formatInazapTechText(m.text)}</div>
              <div class="wpp-bubble-meta">
                <span>${m.time || "15:25"}</span>
                <span class="wpp-checks is-read">✓✓</span>
              </div>
            </div>
          </div>
        `;
      }
      const cIdx = Math.max(0, Number(m.senderIdx) || 0) % 5;
      const quoteHTML = m.quote?.text
        ? `
          <div class="wpp-quoted">
            <div class="wpp-quoted-name">${m.quote.speakerName || ""}</div>
            <div class="wpp-quoted-txt">${formatInazapTechText(m.quote.text)}</div>
          </div>
        `
        : "";
      const toneBadge = m.tone === "toxic" ? " is-toxic" : m.tone === "hype" ? " is-hype" : m.tone === "idea" ? " is-idea" : "";
      const reactionsHTML = Array.isArray(m.reactions) && m.reactions.length > 0
        ? `<div class="wpp-reactions-row">${m.reactions
            .map((r) => `<span class="wpp-reaction-pill">${r.emoji}${Number(r.count) > 1 ? `<span class="wpp-reaction-count">${r.count}</span>` : ""}</span>`)
            .join("")}</div>`
        : "";
      const hasReactCls = reactionsHTML ? " has-reactions" : "";
      return `
        <div class="wpp-row is-in ${toneBadge}${hasReactCls}${hideCls}" ${msgAttrs}>
          ${mSprite ? `<img class="wpp-msg-avatar" src="${mSprite}" alt="${escapeHtmlAttr(m.speakerName || "")}" />` : ""}
          <div class="wpp-bubble is-in ${senderPaletteClass[cIdx]}">
            <div class="wpp-msg-head">
              <span class="wpp-msg-author">${m.speakerName}</span>
              ${m.roleTag ? `<span class="wpp-msg-role">${m.roleTag}</span>` : ""}
            </div>
            ${quoteHTML}
            <div class="wpp-bubble-text">${formatInazapTechText(m.text)}</div>
            <div class="wpp-bubble-meta">
              <span>${m.time || "15:21"}</span>
            </div>
            ${reactionsHTML}
          </div>
        </div>
      `;
    })
    .join("");

  const coopBannerHTML = activeChat.learnedCoop?.learned
    ? `
      <div id="wpp-coop-banner" class="synergy-coop-learned-banner${animFrom >= 0 ? " is-wpp-hidden" : ""}">
        <div style="font-size:0.7rem; font-weight:900; color:#fde047; text-transform:uppercase; letter-spacing:0.4px; display:flex; align-items:center; gap:5px;">
          ${typeof buildInazumaBoltSVG === "function" ? buildInazumaBoltSVG("inline-svg-icon") : ""} Nova Técnica em ${activeChat.learnedCoop.tier === "TRIO" ? "Trio" : "Dupla"} Desbloqueada!
        </div>
        <div style="font-size:0.96rem; font-weight:900; color:#fff; margin-top:2px;">
          ${activeChat.learnedCoop.move} <span style="font-size:0.74rem; color:#93c5fd;">(${activeChat.learnedCoop.cat})</span>
        </div>
        <div style="font-size:0.68rem; color:#cbd5e1; margin-top:2px;">
          Aprendida por: <strong>${(activeChat.learnedCoop.recipientNames || []).join(" &amp; ")}</strong>
        </div>
      </div>
    `
    : "";

  const qualCls =
    activeChat.interactionMode === "AUTO_COMPLETE"
      ? (activeChat.outcomeQuality === "POOR" ? "is-poor" : "is-auto")
      : activeChat.outcomeQuality === "TRADEOFF"
      ? "is-tradeoff"
      : activeChat.outcomeQuality === "GREAT"
      ? "is-great"
      : activeChat.outcomeQuality === "POOR"
      ? "is-poor"
      : "is-good";
  const modeBadgeHTML =
    activeChat.interactionMode === "AUTO_COMPLETE"
      ? `<span class="wpp-mode-pill">${typeof uiAssetIconHTML === "function" ? uiAssetIconHTML("itemMisangaFriend", "", "inline-ui-icon") : ""} Completa</span>`
      : activeChat.interactionMode === "DILEMMA"
      ? `<span class="wpp-mode-pill is-dilemma">${typeof uiAssetIconHTML === "function" ? uiAssetIconHTML("whistleIcon", "", "inline-ui-icon") : ""} Dilema</span>`
      : "";

  const sendIconSVG = `
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
    </svg>
  `;
  const emojiIconSVG = `
    <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-3.5-9c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm7 0c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z"/>
    </svg>
  `;

  const composerHTML = activeChat.resolved
    ? `
      <div class="wpp-composer-zone">
        <div id="wpp-resolved-bar" class="wpp-resolved-bar${animFrom >= 0 ? " is-wpp-hidden" : ""}">
          <div class="synergy-outcome-card ${qualCls}">${formatInazapTechText(activeChat.outcomeSummary || "")}</div>
          <div class="wpp-resolved-actions">
            ${showFormationBtn && activeChat.needsFormationAdjust
              ? `<button type="button" class="ie-cmd-btn ie-cmd-blue" id="btn-chat-open-formation"><span class="btn-inline-flex">${typeof formationIconHTML === "function" ? formationIconHTML("inline-ui-icon") : ""} Ajustar Formação e Escalação</span></button>`
              : ""}
            ${nextUnread
              ? `<button type="button" class="ie-cmd-btn ie-cmd-gold" id="btn-next-unread-chat" data-next-chat-id="${nextUnread.id}"><span>Próxima Conversa (${unreadThreads.length}) →</span></button>`
              : ""}
            <button type="button" class="ie-cmd-btn ie-cmd-green" id="btn-close-map-chats-footer">
              <span>${backFullLabel}</span>
            </button>
          </div>
        </div>
        <div class="wpp-fake-bar is-sent">
          <span class="wpp-fake-emoji">${emojiIconSVG}</span>
          <div class="wpp-fake-input" id="wpp-fake-input-preview">${activeChat.interactionMode === "AUTO_COMPLETE" ? "Conversa concluída pelo elenco ✓✓" : "Orientação enviada ao grupo ✓✓"}</div>
          <span class="wpp-fake-send-circle">${sendIconSVG}</span>
        </div>
      </div>
    `
    : `
      <div class="wpp-composer-zone">
        <div id="wpp-reply-drawer" class="wpp-reply-drawer${animFrom >= 0 ? " is-wpp-hidden" : ""}">
          ${(activeChat.choices || [])
            .map(
              (ch, idx) => {
                const rawTag = ch.approachTag || ch.hint || "Orientar";
                const dispTag = (typeof isStoryMode === "function" && isStoryMode())
                  ? rawTag
                      .replace(/\+?\s*\d*\s*Poder\s+Combinado/gi, "+XP Coletivo")
                      .replace(/\+?\s*\d*\s*Poder/gi, "+XP")
                      .replace(/(\+XP\s*){2,}/gi, "+XP Forte ")
                      .replace(/\bQu[íi]mica\b/gi, "Entros.")
                      .replace(/\bQu[íi]m\b/gi, "Entros.")
                      .replace(/\s{2,}/g, " ")
                      .trim()
                  : rawTag;
                return `
                <button type="button" class="wpp-reply-option" data-chat-choice="${idx}" data-preview-line="${escapeHtmlAttr(String(ch.coachLine || ch.label || "").replace(/[【】]/g, ""))}">
                  <div class="wpp-reply-main">
                    <span class="wpp-reply-text">${formatInazapTechText(ch.label)}</span>
                    <span class="wpp-reply-tags">
                      ${ch.configTag ? `<span class="wpp-config-tag">${ch.configTag}</span>` : ""}
                      <span class="wpp-approach-tag">${dispTag}</span>
                    </span>
                  </div>
                  <span class="wpp-reply-arrow">${sendIconSVG}</span>
                </button>
              `;
              }
            )
            .join("")}
        </div>
        <div class="wpp-fake-bar">
          <span class="wpp-fake-emoji">${emojiIconSVG}</span>
          <div class="wpp-fake-input" id="wpp-fake-input-preview" data-placeholder="Toque em uma resposta acima para enviar...">Toque em uma resposta acima para enviar...</div>
          <span class="wpp-fake-send-circle">${sendIconSVG}</span>
        </div>
      </div>
    `;

  const dateBanner = opts.dateBanner || opts.datePillText || `HOJE • PRÉ-JOGO VS ${String(activeChat.oppName || "RIVAL").toUpperCase()}`;
  const headerTitle = activeChat.topicTitle || activeChat.title || "Papo de Vestiário";
  const headerSub = activeChat.oppName ? `${namesSubtitle} • vs ${activeChat.oppName}` : namesSubtitle;

  return `
    <div class="wpp-shell">
      <aside class="wpp-sidebar">
        <div class="wpp-sidebar-head">
          <div class="wpp-sidebar-brand">
            <span class="wpp-brand-dot"></span>
            <span>${emptyTitle}</span>
            ${unreadThreads.length > 0 ? `<span class="wpp-brand-unread">${unreadThreads.length}</span>` : ""}
          </div>
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            ${showRespectPill && typeof getCoachRespectInfo === "function"
              ? (() => {
                  const ri = getCoachRespectInfo(t);
                  return `<span class="wpp-respect-pill is-${ri.tier.toLowerCase()}" title="Respeito do elenco com o técnico (${ri.label}). Abaixo de 45% jogadores podem desobedecer ordens em campo!">${ri.icon} Respeito ${ri.value}% • ${ri.label}</span>`;
                })()
              : ""}
            <button type="button" class="wpp-back-btn" id="btn-close-map-chats">${backShortLabel}</button>
          </div>
        </div>
        <div class="wpp-thread-list">${sidebarThreadsHTML}</div>
      </aside>
      <section class="wpp-main">
        <div class="wpp-topbar">
          <div class="wpp-topbar-left">
            <button type="button" class="wpp-back-btn is-mobile-back" id="btn-close-map-chats-top">←</button>
            <div class="wpp-topbar-avatars">${headerAvatarsHTML}</div>
            <div class="wpp-topbar-meta">
              <div class="wpp-topbar-title">${escapeHtml(headerTitle)}</div>
              <div class="wpp-topbar-sub">${escapeHtml(headerSub)}</div>
            </div>
          </div>
          <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; justify-content:flex-end;">
            ${modeBadgeHTML}
            <span class="synergy-climate-badge ${activeChat.badgeClass || "is-neutral"}">${activeChat.categoryIcon || "💬"} ${activeChat.topicTag || activeChat.categoryLabel || "Resenha"}</span>
          </div>
        </div>
        <div class="wpp-feed" id="wpp-chat-feed" data-anim-from="${animFrom}" data-anim-mode="${animMode}">
          <div class="wpp-sys-row"><span class="wpp-sys-pill is-date">${dateBanner}</span></div>
          ${feedHTML}
          <div class="wpp-typing-row" id="wpp-typing-indicator" style="display:none;">
            <img class="wpp-msg-avatar wpp-typing-avatar" id="wpp-typing-avatar" src="" alt="" style="display:none;" />
            <div class="wpp-typing-bubble">
              <span class="wpp-typing-name" id="wpp-typing-name">Digitando</span>
              <span class="wpp-typing-dots" aria-hidden="true"><span></span><span></span><span></span></span>
            </div>
          </div>
          ${coopBannerHTML}
        </div>
        ${composerHTML}
      </section>
    </div>
  `;
}
if (typeof window !== "undefined") {
  window.buildInaZapShellHTML = buildInaZapShellHTML;
}

function buildInaZapMapFabHTML(unreadCount = 0, opts = {}) {
  const unread = Math.max(0, Number(unreadCount) || 0);
  const titleAttr = opts.title || "Abrir InaZap do elenco (+Entrosamento e Sintonia, 0 energia, 0 ações)";
  const ariaAttr = opts.ariaLabel || `InaZap (${unread} pendentes)`;
  const btnId = opts.id || "btn-open-map-chats";
  return `
    <button type="button" class="prep-map-chat-fab ${unread > 0 ? "has-unread" : ""}" id="${btnId}" aria-label="${escapeHtmlAttr(ariaAttr)}" title="${escapeHtmlAttr(titleAttr)}">
      <svg class="prep-map-chat-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-3 9H7V9h10v2zm-4 4H7v-2h6v2zm4-8H7V5h10v2z"/>
      </svg>
      ${unread > 0 ? `<span class="prep-map-chat-dot" aria-hidden="true"></span><span class="prep-map-chat-badge is-alert">${unread}</span>` : ""}
    </button>
  `;
}

function buildPrepMatchDayCardHTML(t, nextStage, stats, opts = {}) {
  const oppTeam = nextStage?.oppTeam;
  const oppStats = oppTeam ? calcOpponentStats(oppTeam, t.prep?.nextStageIdx || 0) : null;
  const userTeamDisp = typeof getActiveTeamName === "function" ? getActiveTeamName() : "Dream Team";
  const userLvl = stats?.avgLevel || 1;
  const oppLvl = oppStats?.oppLevel || oppStats?.avgLevel || 1;
  const userOvr = stats?.ovr || 0;
  const oppOvr = oppStats?.ovr || 0;
  const isStory = Boolean(opts.isStory);
  let matchDayPillText = "DIA DE JOGO • SEM AÇÕES HOJE";
  if (isStory && typeof getStoryCurrentCalendarDay === "function") {
    const absD = getStoryCurrentCalendarDay();
    if (typeof absDayToStoryMonthDay === "function") {
      const md = absDayToStoryMonthDay(absD);
      matchDayPillText = `MÊS ${md.month} · DIA ${md.day} · DIA DE JOGO`;
    } else {
      matchDayPillText = `DIA ${absD} · DIA DE JOGO`;
    }
  }
  const activeUserEmb = typeof getActiveUserEmblem === "function" ? getActiveUserEmblem() : (UI?.raimonEmblem || "");
  const userEmblemHTML = activeUserEmb
    ? `<img class="pmd-emblem" src="${activeUserEmb}" alt="${escapeHtml(userTeamDisp)}" />`
    : `<span class="pmd-emblem-fallback">⚡</span>`;
  const oppEmblemHTML = oppTeam?.emblem
    ? `<img class="pmd-emblem" src="${oppTeam.emblem}" alt="${escapeHtml(oppTeam.name)}" />`
    : `<span class="pmd-emblem-fallback">🛡️</span>`;

  const uAtk = Number(stats?.atk) || 0;
  const uMid = Number(stats?.mid) || 0;
  const uDef = Number(stats?.def) || 0;
  const uChem = Number(stats?.chem) || 0;
  const oAtk = Number(oppStats?.atk) || 0;
  const oMid = Number(oppStats?.mid) || 0;
  const oDef = Number(oppStats?.def) || 0;
  const oChem = Number(oppStats?.chem) || 0;
  const chemLbl = isStory ? "ENTR" : "QUÍM";

  const svgBoltSolid = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.8 1.5L3.8 13.5h6.5l-1.9 9 11.8-12.5h-6.7l.3-8.5z"/></svg>`;
  const svgPlayArrow = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 3.5l14.5 8.5L5 20.5V3.5z"/></svg>`;
  const svgShieldSolid = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2L4 5.5v6.2c0 5.1 3.4 9.5 8 10.8 4.6-1.3 8-5.7 8-10.8V5.5L12 2z"/></svg>`;
  const svgCrosshair = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M11 2h2v3.1A7 7 0 0 1 18.9 11H22v2h-3.1A7 7 0 0 1 13 18.9V22h-2v-3.1A7 7 0 0 1 5.1 13H2v-2h3.1A7 7 0 0 1 11 5.1V2zm1 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4z"/></svg>`;
  const dayIconHTML = (typeof UI !== "undefined" && (UI.iconBattleVR || UI.ffLogo))
    ? `<img class="pmd-day-ico-img" src="${UI.iconBattleVR || UI.ffLogo}" alt="" />`
    : svgBoltSolid;

  const cmpRowHTML = (label, uVal, oVal) => {
    const sum = Math.max(1, uVal + oVal);
    const totalSegs = 10;
    const uSegs = Math.max(1, Math.min(totalSegs - 1, Math.round((uVal / sum) * totalSegs)));
    const segsHTML = Array.from({ length: totalSegs }, (_, i) => {
      const isUser = i < uSegs;
      const delay = isUser ? (0.34 + i * 0.025).toFixed(2) : (0.48 + (totalSegs - 1 - i) * 0.025).toFixed(2);
      return `<span class="pmd-cmp-seg ${isUser ? "is-user" : "is-rival"}" style="animation-delay:${delay}s;"></span>`;
    }).join("");
    return `
      <div class="pmd-cmp-row">
        <div class="pmd-cmp-head">
          <span class="pmd-cmp-diff ${uVal > oVal ? "is-user" : uVal < oVal ? "is-lose" : ""}">${uVal > oVal ? "▲" : uVal < oVal ? "▼" : "="}</span>
          <span class="pmd-cmp-lbl">${label}</span>
          <span class="pmd-cmp-diff ${oVal > uVal ? "is-rival" : oVal < uVal ? "is-lose" : ""}">${oVal > uVal ? "▲" : oVal < uVal ? "▼" : "="}</span>
        </div>
        <div class="pmd-cmp-track" aria-label="${label} ${uVal} vs ${oVal}">
          ${segsHTML}
        </div>
      </div>
    `;
  };

  const userPowerTagHTML = !isStory
    ? `<div class="pmd-power-tag" data-pmd-count="${Math.max(0, Math.round(Number(stats?.power) || 0))}" data-pmd-prefix="PODER " data-pmd-locale="1">PODER ${(Number(stats?.power) || 0).toLocaleString("pt-BR")}</div>`
    : "";
  const oppPowerTagHTML = !isStory && oppStats
    ? `<div class="pmd-power-tag is-rival" data-pmd-count="${Math.max(0, Math.round(Number(oppStats.power) || 0))}" data-pmd-prefix="PODER " data-pmd-locale="1">PODER ${(Number(oppStats.power) || 0).toLocaleString("pt-BR")}</div>`
    : "";

  const formName = (typeof state !== "undefined" && state?.formation) ? state.formation : "4-4-2";
  const energyVal = Math.max(0, Math.min(100, Math.round(typeof getTeamEnergy === "function" ? getTeamEnergy() : 100)));
  const energyCls = energyVal >= 70 ? "is-good" : energyVal >= 45 ? "is-warn" : "is-low";
  const gpSegsCount = Math.max(0, Math.min(5, Math.round(energyVal / 20)));
  const gpMiniSegsHTML = Array.from({ length: 5 }, (_, i) =>
    `<span class="pmd-gp-seg ${i < gpSegsCount ? `is-on ${energyCls}` : ""}"></span>`
  ).join("");
  const tac = typeof getTactics === "function" ? getTactics() : {};
  const highlights = Array.isArray(oppStats?.highlights) ? oppStats.highlights : [];
  const markedObj = tac?.markedOppId ? highlights.find((h) => h.role !== "GK" && h.player?.id === tac.markedOppId) : null;
  const markedLabel = markedObj?.player?.name ? String(markedObj.player.name).split(" ").slice(-1)[0] : "Zona Livre";
  const pmdStageKey = `${t.prep?.nextStageIdx ?? 0}:${nextStage?.stageName || ""}:${oppTeam?.id || oppTeam?.name || ""}`;

  const chatBtnHTML = opts.showBetaChatFab
    ? `<button type="button" class="ie-cmd-btn ie-cmd-blue pmd-chat-btn ${opts.unreadBetaChats > 0 ? "has-unread" : ""}" id="btn-open-map-chats">
        <span class="pmd-btn-inner">${typeof buildInazumaChatSVG === "function" ? buildInazumaChatSVG("pmd-btn-svg") : `<svg class="pmd-btn-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/></svg>`}<span>InaZap${opts.unreadBetaChats > 0 ? ` (${opts.unreadBetaChats})` : ""}</span></span>
      </button>`
    : "";

  const isOvrOnly = typeof isStoryStatOvrMode === "function" && isStoryStatOvrMode();

  return `
    <div class="prep-matchday-card" data-pmd-stage-key="${escapeHtmlAttr(pmdStageKey)}">
      <div class="pmd-top-stripe" aria-hidden="true"></div>
      <div class="pmd-head">
        <span class="pmd-day-pill">
          <span class="pmd-day-ico">${dayIconHTML}</span>
          <span>${matchDayPillText}</span>
        </span>
        <span class="pmd-stage-pill"><span>${escapeHtml(nextStage?.stageName || "Próxima Partida")}</span></span>
      </div>

      <div class="pmd-versus">
        <div class="pmd-club is-user">
          <div class="pmd-club-hero">
            <div class="pmd-emblem-frame">${userEmblemHTML}</div>
            <div class="pmd-club-ident">
              <div class="pmd-club-side-tag">SEU TIME</div>
              <div class="pmd-club-name">${escapeHtml(userTeamDisp)}</div>
              <div class="pmd-club-meta-row">
                ${isOvrOnly ? "" : `<span class="pmd-lvl-pill" data-pmd-count="${Math.max(1, Math.round(userLvl))}" data-pmd-prefix="NV. ">NV. ${userLvl}</span>`}
                <span class="pmd-ovr-pill" data-pmd-count="${Math.max(0, Math.round(userOvr))}" data-pmd-prefix="OVR ">OVR ${userOvr}</span>
              </div>
            </div>
          </div>
          <div class="pmd-telemetry-grid">
            <div class="pmd-tel-cell"><small>ATQ</small><strong data-pmd-count="${Math.max(0, Math.round(uAtk))}">${uAtk}</strong></div>
            <div class="pmd-tel-cell"><small>MEI</small><strong data-pmd-count="${Math.max(0, Math.round(uMid))}">${uMid}</strong></div>
            <div class="pmd-tel-cell"><small>DEF</small><strong data-pmd-count="${Math.max(0, Math.round(uDef))}">${uDef}</strong></div>
            <div class="pmd-tel-cell is-chem"><small>${chemLbl}</small><strong data-pmd-count="${Math.max(0, Math.round(uChem))}" data-pmd-suffix="%">${uChem}%</strong></div>
          </div>
          ${userPowerTagHTML}
        </div>

        <div class="pmd-center-col">
          <div class="pmd-vs-wrap" aria-hidden="true">
            <span class="pmd-vs-bolt">${svgBoltSolid}</span>
            <div class="pmd-vs-badge"><span>VS</span></div>
          </div>
          <div class="pmd-cmp-bars">
            ${cmpRowHTML("ATQ", uAtk, oAtk)}
            ${cmpRowHTML("MEI", uMid, oMid)}
            ${cmpRowHTML("DEF", uDef, oDef)}
          </div>
        </div>

        <div class="pmd-club is-rival">
          <div class="pmd-club-hero is-rival">
            <div class="pmd-emblem-frame is-rival">${oppEmblemHTML}</div>
            <div class="pmd-club-ident">
              <div class="pmd-club-side-tag is-rival">RIVAL</div>
              <div class="pmd-club-name">${escapeHtml(oppTeam?.name || "Adversário")}</div>
              <div class="pmd-club-meta-row">
                ${isOvrOnly ? "" : `<span class="pmd-lvl-pill is-rival" data-pmd-count="${Math.max(1, Math.round(oppLvl))}" data-pmd-prefix="NV. ">NV. ${oppLvl}</span>`}
                <span class="pmd-ovr-pill" data-pmd-count="${Math.max(0, Math.round(oppOvr))}" data-pmd-prefix="OVR ">OVR ${oppOvr}</span>
              </div>
            </div>
          </div>
          <div class="pmd-telemetry-grid">
            <div class="pmd-tel-cell"><small>ATQ</small><strong data-pmd-count="${Math.max(0, Math.round(oAtk))}">${oAtk}</strong></div>
            <div class="pmd-tel-cell"><small>MEI</small><strong data-pmd-count="${Math.max(0, Math.round(oMid))}">${oMid}</strong></div>
            <div class="pmd-tel-cell"><small>DEF</small><strong data-pmd-count="${Math.max(0, Math.round(oDef))}">${oDef}</strong></div>
            <div class="pmd-tel-cell is-chem"><small>${chemLbl}</small><strong data-pmd-count="${Math.max(0, Math.round(oChem))}" data-pmd-suffix="%">${oChem}%</strong></div>
          </div>
          ${oppPowerTagHTML}
        </div>
      </div>

      <div class="pmd-readiness-strip">
        <div class="pmd-ready-slot">
          <span class="pmd-ready-ico">${svgShieldSolid}</span>
          <small>TÁTICA</small>
          <strong>${escapeHtml(formName)}</strong>
        </div>
        <div class="pmd-ready-slot pmd-gp-slot ${energyCls}">
          <span class="pmd-gp-badge">GP</span>
          <span class="pmd-gp-segs" aria-hidden="true">${gpMiniSegsHTML}</span>
          <strong data-pmd-count="${energyVal}" data-pmd-suffix="%">${energyVal}%</strong>
        </div>
        <div class="pmd-ready-slot ${markedObj ? "is-mark" : ""}">
          <span class="pmd-ready-ico">${svgCrosshair}</span>
          <small>MARCA</small>
          <strong>${escapeHtml(markedLabel)}</strong>
        </div>
      </div>

      <div class="pmd-cta-row">
        <button type="button" class="ie-cmd-btn ie-cmd-green pmd-start-btn" data-prep-proceed="1">
          <span class="pmd-btn-inner"><span>Iniciar Partida</span>${svgPlayArrow}</span>
        </button>
        ${chatBtnHTML}
      </div>
    </div>
    <div class="prep-matchday-marking-wrap">
      ${buildOpponentScoutCardHTML(nextStage, t.prep?.nextStageIdx || 0, { compact: true })}
    </div>
  `;
}

function clearPrepMatchDayAnim() {
  if (typeof window === "undefined") return;
  if (Array.isArray(window._pmdAnimTimers)) {
    window._pmdAnimTimers.forEach((id) => clearTimeout(id));
  }
  window._pmdAnimTimers = [];
  if (window._pmdAnimRaf) {
    cancelAnimationFrame(window._pmdAnimRaf);
    window._pmdAnimRaf = null;
  }
}

function initPrepMatchDayEntrance(container) {
  if (!container || typeof window === "undefined") return;
  const card = container.querySelector(".prep-matchday-card");
  if (!card) {
    clearPrepMatchDayAnim();
    return;
  }
  const stageKey = card.getAttribute("data-pmd-stage-key") || "matchday";
  if (window._pmdAnimatedStageKey === stageKey) return;
  window._pmdAnimatedStageKey = stageKey;
  clearPrepMatchDayAnim();

  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const sfx = (name, opts) => {
    if (typeof playSfx === "function") playSfx(name, opts);
  };

  card.classList.add("is-pmd-entering");
  const schedule = (fn, ms) => {
    const tid = setTimeout(fn, ms);
    window._pmdAnimTimers.push(tid);
  };

  // Prepara contadores em 0 antes da subida sincronizada
  const counterNodes = Array.from(card.querySelectorAll("[data-pmd-count]")).map((el) => {
    const target = Math.max(0, Number(el.getAttribute("data-pmd-count")) || 0);
    const prefix = el.getAttribute("data-pmd-prefix") || "";
    const suffix = el.getAttribute("data-pmd-suffix") || "";
    const useLocale = el.getAttribute("data-pmd-locale") === "1";
    const isRival = Boolean(el.closest(".pmd-club.is-rival"));
    const isReady = Boolean(el.closest(".pmd-readiness-strip"));
    const format = (v) => `${prefix}${useLocale ? v.toLocaleString("pt-BR") : v}${suffix}`;
    el.textContent = format(0);
    return { el, target, format, delay: isReady ? 560 : isRival ? 440 : 120, dur: isReady ? 340 : 560 };
  });

  schedule(() => sfx("matchday_emblem", { pitchMul: 0.96 }), 90);
  schedule(() => sfx("matchday_vs"), 290);
  schedule(() => sfx("matchday_emblem", { pitchMul: 1.14 }), 450);

  let lastTickStep = -1;
  [210, 310, 410, 560, 680, 800].forEach((ms, i) => {
    schedule(() => {
      if (lastTickStep !== i) {
        lastTickStep = i;
        sfx("matchday_tick", { pitchMul: 0.92 + i * 0.09 });
      }
    }, ms);
  });

  schedule(() => sfx("matchday_swoosh"), 820);

  const startTs = performance.now();
  const maxEnd = 1040;
  const tickFrame = (now) => {
    if (!card.isConnected) {
      clearPrepMatchDayAnim();
      return;
    }
    const elapsed = now - startTs;
    let anyActive = false;
    counterNodes.forEach((item) => {
      if (elapsed < item.delay) {
        anyActive = true;
        return;
      }
      const p = Math.min(1, (elapsed - item.delay) / item.dur);
      const eased = 1 - Math.pow(1 - p, 3);
      const cur = p >= 1 ? item.target : Math.round(item.target * eased);
      item.el.textContent = item.format(cur);
      if (p < 1) anyActive = true;
    });
    if (anyActive && elapsed < maxEnd + 200) {
      window._pmdAnimRaf = requestAnimationFrame(tickFrame);
    } else {
      counterNodes.forEach((item) => {
        item.el.textContent = item.format(item.target);
      });
      window._pmdAnimRaf = null;
    }
  };
  window._pmdAnimRaf = requestAnimationFrame(tickFrame);

  schedule(() => {
    card.classList.remove("is-pmd-entering");
  }, 1250);
}

if (typeof window !== "undefined") {
  window.clearPrepMatchDayAnim = clearPrepMatchDayAnim;
  window.initPrepMatchDayEntrance = initPrepMatchDayEntrance;
}

function buildBetweenMatchPrepHTML(t, stats) {
  const prep = t.prep;
  const nextStage = t.stages[prep.nextStageIdx];
  const locations = getPrepLocationsCatalog();
  const activeLoc = locations.find((l) => l.id === prep.locId);
  const isFirstMatchEver = prep.nextStageIdx === 0;
  const isWorldDebut = nextStage.competition === "WORLD" && nextStage.isGroupStage && nextStage.groupRoundIdx === 0;

  let bodyHTML = "";
  let topBannerHTML = "";
  let topTabsBarHTML = "";

  const curTeamEnergy = Math.round(getTeamEnergy());
  const remActions = Math.max(0, prep.eventsRemaining || 0);
  const totActions = prep.eventsTotal || (t.prepBonuses?.permanentDoublePrep ? 4 : 3);
  const isStory = typeof isStoryMode === "function" && isStoryMode();
  const isBeta = typeof isBetaMode === "function" && isBetaMode();

  if (prep.phase === "CHOOSE_LOC") {
    const activeTeamDisp = typeof getActiveTeamName === "function" ? getActiveTeamName() : "Dream Team";
    const isMatchDay = isStory && typeof isStoryManagerMatchDay === "function"
      ? isStoryManagerMatchDay(t, state.storyRun)
      : Boolean(prep.restUsedThisRound);
    const isNight = !isMatchDay && (isStory && t.prep?.storyMgr
      ? (t.prep.storyMgr.actionsLeft || 0) <= 0
      : isPrepNightTime(t));
    const sr = state.storyRun;
    const storySeasonTag = isStory && typeof getStorySeasonTag === "function" ? getStorySeasonTag(sr) : "Temporada";
    const mgrActionsLeft = isStory && t.prep?.storyMgr ? Math.max(0, t.prep.storyMgr.actionsLeft || 0) : remActions;
    const mgrActionsMax = isStory && t.prep?.storyMgr ? (t.prep.storyMgr.maxActions || 2) : totActions;
    const storySingleBonus = isStory ? (t.storyNextMatchPrepBonus || null) : null;
    const prepHeadline = isMatchDay
      ? `Dia de Jogo! ${escapeHtml(activeTeamDisp)} vs ${escapeHtml(nextStage?.oppTeam?.name || "Adversário")}, defina a Marcação Especial e inicie a partida.`
      : isStory
      ? `${storySeasonTag} • Planeje o dia antes de enfrentar ${escapeHtml(nextStage?.oppTeam?.name || "o próximo rival")}:`
      : isFirstMatchEver
      ? `Prepare ${activeTeamDisp === "Dream Team" ? "seu Dream Team" : `o ${escapeHtml(activeTeamDisp)}`} antes da partida de estreia!`
      : isWorldDebut
      ? "Prepare a seleção para a estreia na Fase de Grupos do Mundial!"
      : `Escolha até ${totActions} ações na cidade ou ajuste seu time nas abas acima:`;

    const snackActive = !isStory && (t.nextMatchEnergyMul || 1) < 1;
    const storyPrepTagHTML = storySingleBonus
      ? `<div class="prep-banner-notice is-chat-buffs"><span class="prep-chat-buff-pill">📋 Plano Tático: ${escapeHtml(storySingleBonus.label || "Preparo Tático (1 Jogo)")}</span></div>`
      : "";
    const activeChatBuffsHTML =
      isBeta && Array.isArray(t.nextMatchChatBuffs) && t.nextMatchChatBuffs.length > 0
        ? `<div class="prep-banner-notice is-chat-buffs">${t.nextMatchChatBuffs.map((b) => `<span class="prep-chat-buff-pill${b.isDebuff ? " is-debuff" : b.isTradeoff ? " is-tradeoff" : ""}" title="${b.desc || ""}">${b.label}</span>`).join("")}</div>`
        : "";
    const storyInjuryHTML = isStory && typeof getStoryInjuryBannerHTML === "function" ? getStoryInjuryBannerHTML(curTeamEnergy) : "";
    const storyNoticePieces = [storyInjuryHTML, storyPrepTagHTML, activeChatBuffsHTML].filter(Boolean);
    const storyMatchDayNoticesHTML = storyNoticePieces.length > 0
      ? `<div class="story-matchday-notices">${storyNoticePieces.join("")}</div>`
      : "";
    topBannerHTML = `
      <div class="prep-top-banner">
        <div class="prep-banner-main">
          <h3 style="font-size:1.0rem; font-weight:900; color:#fff; margin:0 0 6px 0;">
            ${prepHeadline}
          </h3>
          ${buildTeamEnergyBarHTML(false)}
          ${typeof getStoryInjuryBannerHTML === "function" ? getStoryInjuryBannerHTML(curTeamEnergy) : ""}
          ${prep.autoRestMsg ? `<div class="prep-banner-notice is-rest">${prep.autoRestMsg}</div>` : ""}
          ${snackActive ? `<div class="prep-banner-notice is-snack">${prepAssetIconHTML(UI.onigiriIcon || UI.tpPendant, "")} Lanche Ativo (-20% gasto de energia no próximo jogo)</div>` : ""}
          ${storyPrepTagHTML}
          ${activeChatBuffsHTML}
          ${prep.energyNotice ? `<div class="prep-banner-notice is-warn">${prepAssetIconHTML(UI.whistleIcon || UI.refereeWhistle, "")} ${prep.energyNotice}</div>` : ""}
        </div>
        <div class="prep-banner-actions">
          <span class="prep-xp-pill">Ações: ${isStory ? `${mgrActionsLeft}/${mgrActionsMax}` : `${remActions}/${totActions}`}</span>
          ${!isStory && typeof isFourthActionHalfCostActive === "function" && isFourthActionHalfCostActive(t) ? `<span class="prep-xp-pill prep-half-cost-pill">4ª Ação: 50% OFF!</span>` : ""}
          <span class="prep-xp-pill">${isMatchDay ? `${PREP_SVG_SUN} Dia de Jogo` : isStory ? `Dormitório: Avança Dia` : `Dormitório: ${isNight ? `${PREP_SVG_MOON} Liberado` : "Disponível"}`}</span>
        </div>
      </div>
    `;

    const isCwcStage = Boolean(nextStage?.isStoryCwc || sr?.phase === "CWC");
    const isCupStage = Boolean(nextStage?.isStoryCup);
    const isPlayoffStage = Boolean(nextStage?.isStoryPlayoff);
    const hasBracketOrGroup = Boolean(
      isStory ||
      (typeof getActiveBracketForTournament === "function" && getActiveBracketForTournament(t, prep.nextStageIdx)) ||
      (t.worldUnlocked && t.worldGroup && prep.nextStageIdx <= 6)
    );
    const unreadNews = isStory && sr ? (sr.unreadNews || 0) : 0;
    const betaChatsList = isBeta && Array.isArray(prep.teamChats) ? prep.teamChats : [];
    const unreadBetaChats = isBeta ? betaChatsList.filter((c) => !c.resolved).length : 0;

    const maxBenchTab = typeof STORY_MAX_BENCH === "number" ? STORY_MAX_BENCH : 6;
    const isStoryBeta = typeof isStoryBetaMode === "function" && isStoryBetaMode();
    const prepTabs = isStoryBeta
      ? [
          { key: "city", label: isMatchDay ? "Dia de Jogo" : "Cidade" },
          { key: "squad_hub", label: `Elenco (${(sr?.bench || []).length}/${maxBenchTab})` },
          { key: "players", label: "Jogadores" },
          { key: "market", label: "Mercado" },
          { key: "comp_hub", label: isCwcStage ? "Mundial" : isCupStage ? "Copa & Liga" : isPlayoffStage ? "Playoffs" : "Competições" },
          { key: "news", label: "InaNews", badge: unreadNews > 0 ? unreadNews : null }
        ]
      : isStory
      ? [
          { key: "city", label: isMatchDay ? "Dia de Jogo" : "Centro Técnico" },
          { key: "squad_hub", label: `Time (${(sr?.bench || []).length}/${maxBenchTab})` },
          { key: "players", label: "Jogadores" },
          { key: "scout", label: "Adversário" }
        ]
      : [
          { key: "city", label: isMatchDay ? "Dia de Jogo" : "Cidade" },
          { key: "team", label: "Time" },
          { key: "players", label: "Jogadores" },
          { key: "tactics", label: "Táticas" },
          { key: "scout", label: "Adversário" }
        ];
    if (!isStoryBeta && isStory) {
      prepTabs.push({ key: "market", label: "Mercado" });
      prepTabs.push({ key: "comp", label: isCwcStage ? "Mundial" : isCupStage ? "Copa & Tabela" : isPlayoffStage ? "Playoffs" : "Tabela" });
      prepTabs.push({ key: "calendar", label: "Calendário" });
      prepTabs.push({ key: "stats", label: "Estatísticas" });
      prepTabs.push({ key: "news", label: "InaNews", badge: unreadNews > 0 ? unreadNews : null });
    } else if (!isStoryBeta) {
      if (hasBracketOrGroup) {
        prepTabs.push({ key: "comp", label: t.worldUnlocked && t.worldGroup && prep.nextStageIdx <= 6 ? "Grupo & Chave" : "Chaveamento" });
      }
    }
    if (isStory && (prep.activeTab === "team" || prep.activeTab === "tactics")) {
      prep.betaSubTabSquad = prep.activeTab === "tactics" ? "tactics" : "team";
      prep.activeTab = "squad_hub";
    }
    const activeTab = prepTabs.some((tb) => tb.key === prep.activeTab) ? prep.activeTab : "city";
    prep.activeTab = activeTab;

    const proceedCTA = isStory
      ? (!isMatchDay
        ? (activeTab !== "city"
          ? `
      <button type="button" class="ie-cmd-btn ie-cmd-slate ie-cmd-secondary game-tabs-cta-btn is-secondary-cta" id="btn-prep-skip-matchday">
        <span>⏭ Simular até o Jogo</span>
      </button>`
          : "")
        : activeTab !== "city"
        ? `
      <button type="button" class="ie-cmd-btn ie-cmd-green game-tabs-cta-btn" id="btn-prep-goto-matchday">
        <span>Ir para Dia de Jogo →</span>
      </button>`
        : "")
      : `
      <button type="button" class="ie-cmd-btn ie-cmd-green game-tabs-cta-btn" id="btn-prep-proceed">
        <span>Ir para ${nextStage.stageName} →</span>
      </button>
    `;
    topTabsBarHTML = typeof buildGameTopTabsBarHTML === "function"
      ? buildGameTopTabsBarHTML(prepTabs, activeTab, {
          wrapperClass: isStory ? "story-league-bar is-prep-tabs" : "is-prep-tabs",
          rightHTML: proceedCTA
        })
      : "";

    const mapImgSrc = UI.inazumaMap || UI.locTown || UI.stadiumBg;
    const storyDayTag = isStory && typeof getStoryCurrentCalendarDay === "function"
      ? `Dia ${getStoryCurrentCalendarDay()} (Dia de Jogo)`
      : "Dia";
    const mapHeaderTxt = !isNight
      ? `${PREP_SVG_SUN}<span>${storyDayTag} • ${remActions} ${remActions === 1 ? "ação restante" : "ações restantes"}</span>`
      : !prep.restUsedThisRound
      ? `${PREP_SVG_MOON}<span>Anoiteceu • Visite o Dormitório do Clube</span>`
      : `${PREP_SVG_MOON}<span>Noite encerrada • Pronto para jogar</span>`;
    const storyCalendarHTML = isStory && typeof buildStoryCalendarTimelineHTML === "function"
      ? buildStoryCalendarTimelineHTML(state.storyRun, t)
      : "";
    const showBetaChatFab = isBeta && betaChatsList.length > 0;
    const mapStageHTML = mapImgSrc
      ? `
        ${storyCalendarHTML}
        <div class="prep-inazuma-map-stage ${isNight ? "is-night-mode" : ""} ${showBetaChatFab ? "has-beta-chat-fab" : ""}">
          <img class="prep-inazuma-map-img" src="${mapImgSrc}" alt="Mapa da Cidade de Inazuma" />
          <div class="prep-inazuma-map-shade"></div>
          <div class="prep-map-header-tag">
            ${mapHeaderTxt}
          </div>
          ${isNight ? `<div class="prep-map-moon-badge" title="Noite em Inazuma">${PREP_SVG_MOON}<span>Noite</span></div>` : ""}
          <div class="prep-map-footer-tag">
            ${UI.iconDestVR ? `<img src="${UI.iconDestVR}" alt="" />` : PREP_SVG_SUN}
            <span>${isNight ? "Noite em Inazuma" : "Inazuma"}</span>
          </div>
          ${locations
            .map(
              (loc) => {
                const reqCost = getPrepLocationCost(loc, t);
                const isNoActions = remActions <= 0;
                const isRestUsed = Boolean(loc.isRestLocation && prep.restUsedThisRound);
                const isRestReady = Boolean(loc.isRestLocation && !isRestUsed);
                const isRestEarlyDay = Boolean(loc.isRestLocation && !isNight && !isRestUsed);
                const isRestReadyNight = Boolean(loc.isRestLocation && isNight && !isRestUsed);
                const isDisabled = loc.isRestLocation
                  ? isRestUsed
                  : (isNoActions || curTeamEnergy < reqCost);
                const locPlot = isBeta && Array.isArray(t.activeCityPlots)
                  ? t.activeCityPlots.find((pl) => pl && !pl.resolved && pl.locId === loc.id)
                  : null;
                const plotHint = locPlot ? ` • Trama ativa: ${locPlot.aName} x ${locPlot.bName}` : "";
                const pinTitle = (loc.isRestLocation
                  ? isRestUsed
                    ? `${loc.title}, Descanso já utilizado nesta rodada`
                    : isRestEarlyDay
                    ? `${loc.title}, Grátis: encerra as ações restantes do dia para conservar energia`
                    : `${loc.title}, Descanso noturno gratuito para preparar o elenco`
                  : isNoActions
                  ? `${loc.title}, Ações desta rodada encerradas`
                  : isDisabled
                  ? `${loc.title}, Energia insuficiente (precisa de ${reqCost}%)`
                  : `${loc.title}, ${loc.sub}`) + plotHint;
                const energyBadge = loc.isRestLocation
                  ? `<span class="pin-energy-tag is-gain">${isRestUsed ? "Usado" : isRestEarlyDay ? "Encerra Dia" : "Grátis"}</span>`
                  : `<span class="pin-energy-tag is-cost">-${reqCost}%</span>`;
                const plotTagHTML = locPlot ? `<span class="pin-plot-tag" title="Trama aberta no vestiário">${typeof uiAssetIconHTML === "function" ? uiAssetIconHTML("elemFire", "", "inline-ui-icon") : ""} Trama</span>` : "";
                return `
            <div class="prep-map-pin ${loc.isRestLocation ? "is-rest-pin" : ""} ${isRestReadyNight ? "is-night-highlight" : isRestReady ? "is-rest-open" : ""} ${locPlot ? "has-city-plot" : ""} ${isDisabled ? "is-disabled" : ""}" data-prep-loc="${loc.id}" style="left:${loc.mapX || 50}%; top:${loc.mapY || 50}%;" title="${pinTitle}">
              <div class="prep-map-pin-orb">
                ${loc.badgeIcon ? `<img class="pin-main-icon" src="${loc.badgeIcon}" alt="" />` : ""}
                ${loc.subIcon ? `<span class="prep-map-pin-sub"><img src="${loc.subIcon}" alt="" /></span>` : ""}
                ${energyBadge}
                ${plotTagHTML}
              </div>
              <span class="prep-map-pin-label">${loc.mapLabel || loc.title}</span>
            </div>
          `;
              }
            )
            .join("")}
          ${(() => {
            if (!showBetaChatFab) return "";
            return buildInaZapMapFabHTML(unreadBetaChats, {
              title: "Abrir conversas espontâneas do elenco (0 energia, 0 ações)",
              ariaLabel: `Conversas (${unreadBetaChats} pendentes)`
            });
          })()}
        </div>
      `
      : "";

    const betaClubStripHTML = isStoryBeta && typeof buildStoryBetaClubStripHTML === "function"
      ? buildStoryBetaClubStripHTML(t, sr, stats)
      : "";
    const betaDilemmaModalHTML = isStoryBeta && typeof buildStoryBetaDilemmaCardHTML === "function"
      ? buildStoryBetaDilemmaCardHTML(sr)
      : "";

    if (activeTab === "city") {
      bodyHTML = isMatchDay && isStory
        ? `${betaClubStripHTML}${storyMatchDayNoticesHTML}${buildPrepMatchDayCardHTML(t, nextStage, stats, { isStory, showBetaChatFab, unreadBetaChats })}`
        : isMatchDay
        ? `
        ${topBannerHTML}
        ${storyCalendarHTML}
        ${buildPrepMatchDayCardHTML(t, nextStage, stats, { isStory, showBetaChatFab, unreadBetaChats })}
      `
        : isStory && typeof buildStoryManagerCityHTML === "function"
        ? `${betaClubStripHTML}${buildStoryManagerCityHTML(t, stats)}`
        : `
        ${topBannerHTML}
        ${mapStageHTML}
      `;
    } else if (activeTab === "squad_hub" && isStory) {
      const sqSub = prep.betaSubTabSquad === "tactics" ? "tactics" : "team";
      prep.betaSubTabSquad = sqSub;
      const subTabsHTML = `
        <div class="beta-subtabs-bar">
          <button type="button" class="beta-subtab-btn ${sqSub === "team" ? "is-active" : ""}" data-beta-subtab-squad="team">Escalação &amp; Banco</button>
          <button type="button" class="beta-subtab-btn ${sqSub === "tactics" ? "is-active" : ""}" data-beta-subtab-squad="tactics">Táticas &amp; Capitão</button>
        </div>
      `;
      if (sqSub === "tactics") {
        const clipIco = typeof buildClipboardIconSVG === "function" ? buildClipboardIconSVG("tactics-clip-svg inline-ui-icon") : "";
        bodyHTML = `${betaClubStripHTML}${subTabsHTML}<div class="game-tab-panel is-tactics-panel"><div class="game-tab-panel-head"><span class="btn-inline-flex">${clipIco} Táticas, Capitão, Camisa 10 &amp; Tática Especial</span></div>${buildTacticsControlBarHTML(false, false)}</div>`;
      } else {
        const formIco = typeof formationIconHTML === "function" ? formationIconHTML("inline-ui-icon") : "";
        bodyHTML = `${betaClubStripHTML}${subTabsHTML}<div class="game-tab-panel is-team-panel" id="prep-inline-team-panel"><div class="game-tab-panel-head"><span class="btn-inline-flex">${formIco} Escalação &amp; Formação (<strong id="prep-inline-form-val">${state.formation}</strong>)</span><small>OVR Médio ${stats.ovr} • Entrosamento ${stats.chem}%</small></div>${buildFormationSelectorStripHTML()}<div id="prep-inline-pitch-wrap">${buildPitchHTML(true)}</div>${typeof buildStoryBenchSectionHTML === "function" ? buildStoryBenchSectionHTML() : ""}${buildActiveScalableBuffsHTML(t)}</div>`;
      }
    } else if (activeTab === "players" && typeof buildPlayersTabHTML === "function") {
      bodyHTML = `${betaClubStripHTML}${buildPlayersTabHTML()}`;
    } else if (activeTab === "market" && isStory && typeof buildStoryBetaMarketTabHTML === "function") {
      bodyHTML = `${betaClubStripHTML}${buildStoryBetaMarketTabHTML(t, sr)}`;
    } else if (activeTab === "comp_hub" && isStoryBeta) {
      const cSub = ["scout", "comp", "calendar", "stats"].includes(prep.betaSubTabComp) ? prep.betaSubTabComp : "scout";
      prep.betaSubTabComp = cSub;
      const subTabsHTML = `
        <div class="beta-subtabs-bar">
          <button type="button" class="beta-subtab-btn ${cSub === "scout" ? "is-active" : ""}" data-beta-subtab-comp="scout">Próximo Jogo</button>
          <button type="button" class="beta-subtab-btn ${cSub === "comp" ? "is-active" : ""}" data-beta-subtab-comp="comp">Tabela</button>
          <button type="button" class="beta-subtab-btn ${cSub === "calendar" ? "is-active" : ""}" data-beta-subtab-comp="calendar">Calendário</button>
          <button type="button" class="beta-subtab-btn ${cSub === "stats" ? "is-active" : ""}" data-beta-subtab-comp="stats">Estatísticas</button>
        </div>
      `;
      if (cSub === "scout") {
        bodyHTML = `${betaClubStripHTML}${subTabsHTML}<div class="game-tab-panel is-scout-panel">${typeof buildStoryFullScoutBodyHTML === "function" ? buildStoryFullScoutBodyHTML(t) : buildOpponentScoutCardHTML(nextStage, prep.nextStageIdx)}</div>`;
      } else if (cSub === "comp") {
        const compBody = isCwcStage && sr?.cwc && typeof buildStoryCwcModalBodyHTML === "function"
          ? `<div style="margin-bottom:14px;">${buildStoryCwcModalBodyHTML(sr)}</div>${buildStoryTableModalBodyHTML(sr.league)}`
          : typeof buildStoryTableModalBodyHTML === "function"
          ? buildStoryTableModalBodyHTML(sr.league)
          : "";
        bodyHTML = `${betaClubStripHTML}${subTabsHTML}<div class="game-tab-panel is-comp-panel">${compBody}</div>`;
      } else if (cSub === "calendar" && sr && typeof buildStoryCalendarTabHTML === "function") {
        bodyHTML = `${betaClubStripHTML}${subTabsHTML}<div class="game-tab-panel is-calendar-panel">${buildStoryCalendarTabHTML(sr, t)}</div>`;
      } else if (sr?.league && typeof buildStoryStatsSectionHTML === "function") {
        bodyHTML = `${betaClubStripHTML}${subTabsHTML}<div class="game-tab-panel is-stats-panel" id="prep-inline-stats-panel">${buildStoryStatsSectionHTML(sr, "story-inline-stats-body")}</div>`;
      } else {
        bodyHTML = `${betaClubStripHTML}${subTabsHTML}`;
      }
    } else if (activeTab === "team") {
      const formIco = typeof formationIconHTML === "function" ? formationIconHTML("inline-ui-icon") : "";
      bodyHTML = `
        <div class="game-tab-panel is-team-panel" id="prep-inline-team-panel">
          <div class="game-tab-panel-head">
            <span class="btn-inline-flex">${formIco} Escalação &amp; Formação (<strong id="prep-inline-form-val">${state.formation}</strong>)</span>
            <small>${isStory ? `OVR Médio ${stats.ovr} • Entrosamento ${stats.chem}%` : `Poder ${stats.power.toLocaleString("pt-BR")} • Química ${stats.chem}%`}</small>
          </div>
          ${buildFormationSelectorStripHTML()}
          <div id="prep-inline-pitch-wrap">${buildPitchHTML(true)}</div>
          ${typeof buildStoryBenchSectionHTML === "function" ? buildStoryBenchSectionHTML() : ""}
          ${buildActiveScalableBuffsHTML(t)}
        </div>
      `;
    } else if (activeTab === "tactics") {
      const clipIco = typeof buildClipboardIconSVG === "function" ? buildClipboardIconSVG("tactics-clip-svg inline-ui-icon") : "";
      bodyHTML = `
        <div class="game-tab-panel is-tactics-panel">
          <div class="game-tab-panel-head">
            <span class="btn-inline-flex">${clipIco} Táticas, Capitão, Camisa 10 &amp; Tática Especial</span>
            ${isBeta && typeof getCoachRespectInfo === "function" ? (() => { const ri = getCoachRespectInfo(t); return `<small>Respeito Técnico: <strong style="color:${ri.color};">${ri.value}%</strong> (${ri.label})</small>`; })() : ""}
          </div>
          ${buildTacticsControlBarHTML(false, false)}
        </div>
      `;
    } else if (activeTab === "scout") {
      bodyHTML = `
        <div class="game-tab-panel is-scout-panel">
          ${isStory && typeof buildStoryFullScoutBodyHTML === "function"
            ? buildStoryFullScoutBodyHTML(t)
            : buildOpponentScoutCardHTML(nextStage, prep.nextStageIdx)}
        </div>
      `;
    } else if (activeTab === "comp") {
      let compBody = "";
      if (isStory && sr) {
        compBody = isCwcStage && sr.cwc && typeof buildStoryCwcModalBodyHTML === "function"
          ? `<div style="margin-bottom:14px;">${buildStoryCwcModalBodyHTML(sr)}</div>${buildStoryTableModalBodyHTML(sr.league)}`
          : typeof buildStoryTableModalBodyHTML === "function"
          ? buildStoryTableModalBodyHTML(sr.league)
          : "";
      } else {
        const gHTML = t.worldUnlocked && t.worldGroup && prep.nextStageIdx <= 6 && typeof buildWorldGroupTableHTML === "function"
          ? buildWorldGroupTableHTML(t.worldGroup, t)
          : "";
        const bHTML = typeof buildTournamentBracketInlineHTML === "function"
          ? buildTournamentBracketInlineHTML(t, prep.nextStageIdx)
          : "";
        compBody = `${gHTML}${bHTML}`;
      }
      bodyHTML = `<div class="game-tab-panel is-comp-panel">${compBody}</div>`;
    } else if (activeTab === "calendar" && isStory && sr && typeof buildStoryCalendarTabHTML === "function") {
      bodyHTML = `<div class="game-tab-panel is-calendar-panel">${buildStoryCalendarTabHTML(sr, t)}</div>`;
    } else if (activeTab === "stats" && isStory && sr?.league && typeof buildStoryStatsRowsHTML === "function") {
      if (typeof buildStoryStatsSectionHTML === "function") {
        bodyHTML = `<div class="game-tab-panel is-stats-panel" id="prep-inline-stats-panel">${buildStoryStatsSectionHTML(sr, "story-inline-stats-body")}</div>`;
      } else {
        const sTab = sr.league.activeStatsTab || "ratings";
        const statsDivLbl = typeof getStoryActiveDivisionLabel === "function" ? getStoryActiveDivisionLabel(sr) : "Série A";
        bodyHTML = `
          <div class="game-tab-panel is-stats-panel" id="prep-inline-stats-panel">
            <div class="game-tab-panel-head">
              <span>Central de Estatísticas • Ano ${sr.seasonNumber || 1} (${statsDivLbl}) • Notas 0 a 10</span>
            </div>
            <div class="story-stats-tabs">
              ${[
                ["ratings", "Maiores Notas (0 a 10)"],
                ["goals", "Artilharia"],
                ["assists", "Assistências"],
                ["gk", "Goleiros"],
                ["steals", "Roubos de Bola"]
              ]
                .map(([k, lbl]) => `<button type="button" class="story-stats-tab ${sTab === k ? "is-active" : ""}" data-story-stats-tab="${k}">${lbl}</button>`)
                .join("")}
            </div>
            <div class="story-stats-list" id="story-inline-stats-body">${buildStoryStatsRowsHTML(sr.league, sTab)}</div>
          </div>
        `;
      }
    } else if (activeTab === "news" && isStory && sr && typeof buildStoryNewsModalBodyHTML === "function") {
      sr.unreadNews = 0;
      const rivStrip = isStoryBeta && typeof buildStoryBetaRivalriesStripHTML === "function"
        ? buildStoryBetaRivalriesStripHTML(sr)
        : "";
      bodyHTML = `${betaClubStripHTML}<div class="game-tab-panel is-news-panel">${rivStrip}${buildStoryNewsModalBodyHTML(sr)}</div>`;
    } else {
      bodyHTML = isMatchDay && isStory
        ? `${betaClubStripHTML}${storyMatchDayNoticesHTML}${buildPrepMatchDayCardHTML(t, nextStage, stats, { isStory, showBetaChatFab, unreadBetaChats })}`
        : isMatchDay
        ? `${topBannerHTML}${storyCalendarHTML}${buildPrepMatchDayCardHTML(t, nextStage, stats, { isStory, showBetaChatFab, unreadBetaChats })}`
        : `${topBannerHTML}${mapStageHTML}`;
    }

    return `
      ${topTabsBarHTML}
      <div class="prep-stage-card" style="position:relative;">
        ${bodyHTML}
      </div>
      ${betaDilemmaModalHTML}
    `;
  } else if (prep.phase === "STORY_MGR_PICK" && isStory && typeof buildStoryManagerPickHTML === "function") {
    bodyHTML = buildStoryManagerPickHTML(t, stats);
    return `
      <div class="prep-stage-card" style="position:relative;">
        ${topBannerHTML}
        ${bodyHTML}
      </div>
    `;
  } else if (prep.phase === "PICK_CHOICE" || prep.phase === "SPINNING_CHOICES") {
    const slotColsHTML = (prep.choices || []).map((chosenWinner, sIdx) => {
      let rarityCls = "";
      let badgeTxt = `OPÇÃO ${sIdx + 1}`;
      if (chosenWinner.kind === "SCALABLE_BUFF") {
        const curL = t.prepBonuses?.[chosenWinner.buffKey] || 0;
        const nextL = Math.min(chosenWinner.maxLevel || 3, curL + 1);
        rarityCls = nextL >= 3 ? "rarity-nv3" : nextL === 2 ? "rarity-nv2" : "rarity-nv1";
        badgeTxt = nextL >= 3 ? "NV. 3 ★" : nextL === 2 ? "NV. 2" : "NV. 1";
      } else if (chosenWinner.kind === "PASSIVE_DOUBLE_EVENT" || chosenWinner.kind === "PASSIVE_LATE_RESIST") {
        rarityCls = "rarity-unique";
        badgeTxt = "PASSIVA";
      } else if (chosenWinner.kind === "ITEM_PICK" || chosenWinner.kind === "ELEM_BOOST_PICK") {
        badgeTxt = "EQUIPAMENTO";
      } else if (chosenWinner.kind === "ENERGY_DRINK" || chosenWinner.kind === "RAMEN_FEAST") {
        badgeTxt = chosenWinner.kind === "RAMEN_FEAST" ? "BANQUETE" : "CONSUMÍVEL";
      } else if (chosenWinner.kind === "REST_ACTIVE") {
        badgeTxt = "DORMITÓRIO GRÁTIS";
      } else if (chosenWinner.kind === "STREET_5V5") {
        badgeTxt = "DESAFIO 5x5";
      } else if (chosenWinner.kind === "KESHIN_PICK") {
        rarityCls = "rarity-nv3";
        badgeTxt = "KESHIN";
      } else if (chosenWinner.kind === "EVO_PICK") {
        rarityCls = "rarity-nv2";
        badgeTxt = "TÉCNICA";
      } else if (chosenWinner.kind === "SYNERGY_PICK") {
        rarityCls = "rarity-nv2";
        badgeTxt = "SINTONIA";
      } else if (chosenWinner.kind === "COLLECTIVE") {
        badgeTxt = "TREINO";
      }
      const scopeTxt = getPrepScopeLabel(chosenWinner);
      const comboHTML = getPrepChoiceComboHTML(chosenWinner);
      const plotCtx = prep.activePlotContext && prep.activePlotContext.locId === prep.locId ? prep.activePlotContext : null;
      const adv = plotCtx?.byChoiceIdx?.[sIdx] || null;
      const advHTML = adv
        ? `<div class="prep-choice-advocate ${adv.side === "A" ? "is-side-a" : adv.side === "B" ? "is-side-b" : "is-third-way"}">${escapeHtml(adv.badge)}</div>`
        : "";
      return `
        <div class="prep-slot-col is-clickable-choice ${rarityCls}" data-prep-choice-idx="${sIdx}">
          <div class="prep-slot-col-header">
            <span class="prep-slot-badge">${badgeTxt}</span>
            ${scopeTxt ? `<span class="prep-slot-scope">${scopeTxt}</span>` : ""}
          </div>
          <div class="prep-choice-card-body is-revealed-choice">
            ${advHTML}
            <div class="prep-choice-name">${chosenWinner.title}</div>
            <div class="prep-choice-icon-wrap">
              ${chosenWinner.icon ? `<img src="${chosenWinner.icon}" alt="" />` : ""}
            </div>
            <div class="prep-choice-buff-pill">${getPrepBuffPill(chosenWinner)}</div>
            <div class="prep-choice-summary">${getPrepChoiceSummary(chosenWinner)}</div>
            ${comboHTML}
            <button type="button" class="ie-cmd-btn ie-cmd-gold prep-btn-pick">
              <span>ESCOLHER</span>
            </button>
          </div>
        </div>
      `;
    }).join("");

    bodyHTML = `
      <div class="prep-triple-slot-container">
        <div class="prep-triple-header ${activeLoc?.banner ? "has-loc-hero" : ""}">
          ${activeLoc?.banner ? `<img class="prep-loc-hero-bg" src="${activeLoc.banner}" alt="${activeLoc.title || ""}" />` : ""}
          <div class="prep-loc-hero-shade"></div>
          <div class="prep-loc-hero-content">
            <div style="font-size:0.68rem; font-weight:900; color:#facc15; text-transform:uppercase; letter-spacing:0.4px;">${activeLoc?.sub || "LOCAL"}</div>
            <div style="font-size:1.18rem; font-weight:900; color:#fff; line-height:1.2; text-shadow:0 2px 6px rgba(0,0,0,0.8);">${activeLoc?.title || ""}</div>
            <div class="prep-triple-choose-prompt" style="font-size:0.8rem; color:#bae6fd; font-weight:800; margin-top:2px;">
              Escolha 1 opção:
            </div>
          </div>
        </div>
        ${activeLoc?.isRestLocation ? `
          <div class="prep-rest-energy-preview">
            ${buildTeamEnergyBarHTML(false)}
            ${!isPrepNightTime(t) ? `
              <div class="prep-early-rest-warn">
                ${PREP_SVG_MOON} <span><strong>Encerrar o dia e descansar agora?</strong> Você ainda tem ${remActions} ${remActions === 1 ? "ação disponível" : "ações disponíveis"} na cidade, escolher uma rotina no Dormitório encerra o dia para preparar a equipe diretamente para a partida.</span>
              </div>
            ` : ""}
            <div style="display:flex; justify-content:flex-end; margin-top:6px;">
              <button type="button" class="ie-cmd-btn" id="btn-prep-cancel-rest" style="padding:5px 12px; font-size:0.72rem; background:#334155;">
                <span>← Voltar ao Mapa</span>
              </button>
            </div>
          </div>
        ` : ""}
        ${prep.activePlotContext && prep.activePlotContext.locId === prep.locId ? `
          <div class="prep-city-plot-banner">
            <div class="prep-city-plot-head">${typeof buildInazumaBoltSVG === "function" ? buildInazumaBoltSVG("inline-svg-icon") : ""} TRAMA ABERTA EM ${escapeHtml(prep.activePlotContext.locLabel || activeLoc?.title || "CIDADE")} • ${escapeHtml(prep.activePlotContext.aName)} vs ${escapeHtml(prep.activePlotContext.bName)}</div>
            <div class="prep-city-plot-voices">
              <div class="prep-city-plot-voice">
                ${prep.activePlotContext.aSprite ? `<img src="${prep.activePlotContext.aSprite}" alt="${escapeHtml(prep.activePlotContext.aName)}" />` : ""}
                <div><strong>${escapeHtml(prep.activePlotContext.aName)}:</strong> "${escapeHtml(prep.activePlotContext.talkA)}"</div>
              </div>
              <div class="prep-city-plot-voice">
                ${prep.activePlotContext.bSprite ? `<img src="${prep.activePlotContext.bSprite}" alt="${escapeHtml(prep.activePlotContext.bName)}" />` : ""}
                <div><strong>${escapeHtml(prep.activePlotContext.bName)}:</strong> "${escapeHtml(prep.activePlotContext.talkB)}"</div>
              </div>
            </div>
            ${prep.activePlotContext.talk3 ? `<div class="prep-city-plot-tip">${typeof uiAssetIconHTML === "function" ? uiAssetIconHTML("manualSkill", "", "inline-ui-icon") : ""} 3ª Via do Técnico: ${escapeHtml(prep.activePlotContext.talk3)}</div>` : ""}
          </div>
        ` : ""}
        <div class="prep-triple-cols-grid ${(prep.choices || []).length >= 4 ? "is-four-cols" : ""}">
          ${slotColsHTML}
        </div>
      </div>
    `;
  } else if (prep.phase === "RECRUIT_OFFER" && prep.recruitCandidate) {
    const rec = prep.recruitCandidate;
    const recPlayer = rec.player;
    const recMovesHTML = ["SH", "OF", "DF", "GK"].flatMap((cat) => {
      const list = Array.isArray(recPlayer?.moves?.[cat]) ? recPlayer.moves[cat] : [];
      return list.filter(Boolean).map((mv) =>
        `<span class="prep-recruit-move-chip">${typeof moveIconHTML === "function" ? moveIconHTML(cat, "inline-ui-icon") : cat} ${escapeHtml(mv)}</span>`
      );
    }).join("");
    const recKeshin = rec.previewKeshin || recPlayer.keshin || null;
    const recKeshinHTML = recKeshin
      ? `<div class="prep-recruit-keshin-pill">${recKeshin.icon ? `<img src="${recKeshin.icon}" alt="" />` : (typeof buildInazumaBoltSVG === "function" ? buildInazumaBoltSVG("inline-svg-icon") : "")} <span>Incorporação: <strong>${escapeHtml(recKeshin.name)}</strong>${recKeshin.move ? ` (${escapeHtml(recKeshin.move)})` : ""}</span></div>`
      : `<div class="prep-recruit-keshin-pill" style="opacity:0.78; border-color:rgba(148,163,184,0.35); background:rgba(15,23,42,0.55); color:#cbd5e1;"><span>Incorporação: Nenhuma (pode despertar depois)</span></div>`;
    const isStoryFreeAgent = typeof isStoryMode === "function" && isStoryMode() && state.storyRun;
    const curBench = isStoryFreeAgent && Array.isArray(state.storyRun.bench) ? state.storyRun.bench : [];
    const maxBenchCap = typeof STORY_MAX_BENCH === "number" ? STORY_MAX_BENCH : 6;
    const pendingSwapSlotId = isStoryFreeAgent && prep.pendingStarterSwap?.slotId ? prep.pendingStarterSwap.slotId : null;
    const pendingSwapOldPlayer = pendingSwapSlotId ? state.squad?.[pendingSwapSlotId] : null;
    const pendingSwapSlot = pendingSwapSlotId ? getSlots().find((s) => s.id === pendingSwapSlotId) : null;
    const isCityScoutOffer = isStoryFreeAgent && prep.event?.kind === "STORY_CITY_SCOUT";
    const isMarketChallengeOffer = typeof rec.betaMarketTargetIdx === "number";
    const isBetaEconOffer = isMarketChallengeOffer && typeof isStoryBetaMode === "function" && isStoryBetaMode() && Number(rec.betaMarketPrice) > 0;
    const offerPrice = isBetaEconOffer ? Number(rec.betaMarketPrice) : 0;
    const offerBudget = isBetaEconOffer ? (state.storyRun?.betaMgr?.budget || 0) : 0;
    const canAffordOffer = !isBetaEconOffer || offerBudget >= offerPrice;
    const offerPriceLabel = isBetaEconOffer
      ? (typeof formatBetaYen === "function" ? formatBetaYen(offerPrice) : `¥ ${offerPrice}`)
      : "";
    const offerXpStripHTML = (isMarketChallengeOffer || !isCityScoutOffer) && prep.clash5v5?.status === "DONE" && Array.isArray(prep.clash5v5?.xpSummary) && prep.clash5v5.xpSummary.length > 0 && typeof buildUnifiedXpGainPanelHTML === "function"
      ? buildUnifiedXpGainPanelHTML(prep.clash5v5.xpSummary, { compact: true })
      : "";
    const offerPriceBannerHTML = isBetaEconOffer
      ? `<div class="beta-offer-price-pill ${canAffordOffer ? "is-ok" : "is-short"}">
          Contrato com 40% OFF: <strong>${offerPriceLabel}</strong> · Sua verba: <strong>${typeof formatBetaYen === "function" ? formatBetaYen(offerBudget) : `¥ ${offerBudget}`}</strong>
          ${!canAffordOffer ? ` <small>(Verba insuficiente, dispensar não perde, ou aguarde entrar caixa na aba Mercado)</small>` : ""}
        </div>`
      : "";

    if (pendingSwapSlotId && pendingSwapOldPlayer) {
      const oldStatus = typeof getPlayerAttrAvg === "function"
        ? getPlayerAttrAvg(pendingSwapOldPlayer, pendingSwapSlot?.role || pendingSwapOldPlayer.pos || "MF")
        : getEffectiveOvr(pendingSwapOldPlayer, pendingSwapSlot?.role || pendingSwapOldPlayer.pos || "MF");
      const oldLvl = getPlayerLevel(pendingSwapOldPlayer);
      bodyHTML = `
        <div class="prep-recruit-container">
          <div class="prep-recruit-hero">
            <div class="prep-recruit-badge">⭐ BANCO COMPLETO (${maxBenchCap}/${maxBenchCap}) • ESCOLHA DE ELENCO ⭐</div>
            <div style="font-size:1.1rem; font-weight:900; color:#fff; margin-top:6px;">
              ${escapeHtml(recPlayer.name)} assumirá a vaga de ${escapeHtml(pendingSwapOldPlayer.name)} no XI inicial!
            </div>
            <div style="font-size:0.78rem; color:#cbd5e1; max-width:620px; margin:4px auto 0;">
              ${escapeHtml(pendingSwapOldPlayer.name)} (OVR ${getEffectiveOvr(pendingSwapOldPlayer, pendingSwapSlot?.role || pendingSwapOldPlayer.pos || "MF")} • Status ${oldStatus}) sairá dos 11 titulares e o Banco já está com ${maxBenchCap}/${maxBenchCap} reservas. Escolha qual reserva dispensar para abrir vaga no Banco, ou dispense ${escapeHtml(pendingSwapOldPlayer.name)} diretamente:
            </div>
            ${offerPriceBannerHTML}
          </div>

          <div class="prep-recruit-card-preview">
            <img class="prep-recruit-img" src="${getPlayerFormSprite(pendingSwapOldPlayer, pendingSwapSlot?.role || pendingSwapOldPlayer.pos || "MF")}" alt="${escapeHtml(pendingSwapOldPlayer.name)}" />
            <div>
              <div style="font-size:0.7rem; font-weight:900; color:#facc15; text-transform:uppercase;">Titular indo para o Banco</div>
              <div style="font-size:1.02rem; font-weight:900; color:#fff;">${escapeHtml(pendingSwapOldPlayer.name)}</div>
              <div style="font-size:0.78rem; font-weight:800; color:#93c5fd;">${posIconHTML(pendingSwapSlot?.role || pendingSwapOldPlayer.pos || "MF", true)} OVR ${getEffectiveOvr(pendingSwapOldPlayer, pendingSwapSlot?.role || pendingSwapOldPlayer.pos || "MF")} • Status ${oldStatus}</div>
            </div>
          </div>

          <div class="story-recruit-bench-full">
            <div style="font-size:0.78rem; font-weight:800; color:#facc15; margin-bottom:6px;">
              Clique em 1 dos ${maxBenchCap} reservas abaixo para dispensá-lo e mover ${escapeHtml(pendingSwapOldPlayer.name)} para o Banco:
            </div>
            <div class="story-bench-grid">
              ${curBench
                .map((bp, bIdx) => {
                  const bpStatus = typeof getPlayerAttrAvg === "function" ? getPlayerAttrAvg(bp, bp.pos || "MF") : getEffectiveOvr(bp, bp.pos || "MF");
                  return `
                <button type="button" class="story-bench-card is-swap-target ${!canAffordOffer ? "is-disabled" : ""}" ${!canAffordOffer ? "disabled" : ""} data-recruit-cut-bench="${bIdx}">
                  <img class="story-bench-avatar" src="${getPlayerFormSprite(bp, bp.pos || "MF")}" alt="${escapeHtml(bp.name)}" />
                  <div class="story-bench-info">
                    <div class="story-bench-name">${posIconHTML(bp.pos || "MF", true)} <span>${escapeHtml(bp.name)}</span></div>
                    <div class="story-bench-meta">OVR ${getEffectiveOvr(bp, bp.pos || "MF")} • Status ${bpStatus} • Dispensar</div>
                  </div>
                </button>
              `;
                })
                .join("")}
            </div>
          </div>

          <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:10px; margin-top:16px;">
            <button type="button" class="ie-cmd-btn ie-cmd-red" id="btn-recruit-release-starter" ${!canAffordOffer ? "disabled" : ""}>
              <span>Dispensar ${escapeHtml(pendingSwapOldPlayer.name)} e manter os ${maxBenchCap} reservas</span>
            </button>
            <button type="button" class="ie-cmd-btn" id="btn-cancel-starter-swap" style="background:#334155;">
              <span>← Escolher outro titular</span>
            </button>
          </div>
        </div>
      `;
    } else {
      const benchRecruitBlockHTML = isStoryFreeAgent
        ? curBench.length < maxBenchCap
          ? `
            <div class="story-recruit-bench-box">
              <div>
                <strong>Vaga Aberta no Banco de Reservas (${curBench.length}/${maxBenchCap})</strong>
                <span>Contrate ${isMarketChallengeOffer ? escapeHtml(recPlayer.name) : `o agente livre ${escapeHtml(recPlayer.name)}`} direto para o banco sem precisar tirar ninguém dos 11 titulares!${isBetaEconOffer ? ` (${offerPriceLabel})` : ""}</span>
              </div>
              <button type="button" class="ie-cmd-btn ie-cmd-green" id="btn-recruit-to-bench" ${!canAffordOffer ? "disabled" : ""}>
                <span>Contratar para o Banco (${curBench.length + 1}/${maxBenchCap}) ▶</span>
              </button>
            </div>
          `
          : `
            <div class="story-recruit-bench-full">
              <div style="font-size:0.78rem; font-weight:800; color:#facc15; margin-bottom:6px;">
                Banco Completo (${maxBenchCap}/${maxBenchCap}), clique em um reserva para substituí-lo por ${escapeHtml(recPlayer.name)}:
              </div>
              <div class="story-bench-grid">
                ${curBench
                  .map((bp, bIdx) => {
                    const bpStatus = typeof getPlayerAttrAvg === "function" ? getPlayerAttrAvg(bp, bp.pos || "MF") : bp.ovr;
                    return `
                  <button type="button" class="story-bench-card is-swap-target ${!canAffordOffer ? "is-disabled" : ""}" ${!canAffordOffer ? "disabled" : ""} data-recruit-replace-bench="${bIdx}">
                    <img class="story-bench-avatar" src="${getPlayerFormSprite(bp, bp.pos || "MF")}" alt="${escapeHtml(bp.name)}" />
                    <div class="story-bench-info">
                      <div class="story-bench-name">${posIconHTML(bp.pos || "MF", true)} <span>${escapeHtml(bp.name)}</span></div>
                      <div class="story-bench-meta">OVR ${bp.ovr} • Status ${bpStatus} • Substituir reserva</div>
                    </div>
                  </button>
                `;
                  })
                  .join("")}
              </div>
            </div>
          `
        : "";
      const recNatPos = ["GK", "DF", "MF", "FW"].includes(recPlayer.pos) ? recPlayer.pos : (rec.role || "MF");
      const recAlts = (Array.isArray(recPlayer.altPositions) ? recPlayer.altPositions : []).filter((r) => ["GK", "DF", "MF", "FW"].includes(r) && r !== recNatPos);
      const recPosLabel = `${recNatPos}${recAlts.length ? `/${recAlts.join("/")}` : ""}`;
      bodyHTML = `
        <div class="prep-recruit-container">
          <div class="prep-recruit-hero">
            <div class="prep-recruit-badge">⭐ ${isMarketChallengeOffer ? "DESAFIO VENCIDO · CONTRATAÇÃO IMEDIATA" : isCityScoutOffer ? "OLHEIRO NA CIDADE • AGENTE LIVRE + TREINO" : isStoryFreeAgent ? "PENEIRA 5x5 • AGENTE LIVRE DISPONÍVEL" : "OPORTUNIDADE DE RECRUTAMENTO DE CRAQUE"} ⭐</div>
            <div style="font-size:1.15rem; font-weight:900; color:#fff; margin-top:6px;">
              ${recPlayer.name} (OVR ${recPlayer.ovr} · ${recPosLabel}) quer jogar no seu time!
            </div>
            <div style="font-size:0.78rem; color:#cbd5e1; max-width:620px; margin:4px auto 0;">
              ${
                isMarketChallengeOffer
                  ? `${prep.appliedMsg || `Você venceu o ${rec.challengeTitle || "desafio"}!`} Contrate para o banco (${curBench.length}/${maxBenchCap}) ou escale direto como titular.`
                  : isCityScoutOffer
                  ? `${prep.appliedMsg || "3 titulares evoluíram na cidade!"} Escolha uma vaga no banco (${curBench.length}/${maxBenchCap}) ou entre os titulares.`
                  : isStoryFreeAgent
                  ? `Contrate para o banco (${curBench.length}/${maxBenchCap}) ou escale direto como titular.`
                  : `Selecione o titular que sairá para dar lugar a ${escapeHtml(recPlayer.name)}:`
              }
            </div>
            ${offerPriceBannerHTML}
            ${offerXpStripHTML}
          </div>

          <div class="prep-recruit-card-preview">
            <img class="prep-recruit-img" src="${(typeof getPlayerFormSprite === "function" ? getPlayerFormSprite(recPlayer, recNatPos) : "") || recPlayer.sprite || recPlayer.spriteUrl || ""}" alt="${recPlayer.name}" />
            <div>
              <div style="font-size:1.05rem; font-weight:900; color:#fde047;">${recPlayer.name}</div>
              <div style="font-size:0.78rem; font-weight:800; color:#93c5fd;">${posIconHTML(recNatPos, true)} ${recPosLabel} · OVR ${recPlayer.ovr} • ${rec.teamName}</div>
              <div class="prep-recruit-moves">${recMovesHTML || `<span class="prep-recruit-move-chip">${escapeHtml(recPlayer.hissatsu || "Super Técnica")}</span>`}</div>
              ${recKeshinHTML}
            </div>
          </div>

          ${buildRecruitOfferDialogueHTML(recPlayer, rec)}

          ${benchRecruitBlockHTML}

          <div style="font-size:0.78rem; font-weight:800; color:#facc15; margin:14px 0 6px;">
            ${isStoryFreeAgent
              ? (curBench.length < maxBenchCap
                ? `Ou clique em um titular para colocar ${escapeHtml(recPlayer.name)} direto no XI inicial (o titular substituído vai para o Banco ${curBench.length + 1}/${maxBenchCap}):`
                : `Ou clique em um titular para colocar ${escapeHtml(recPlayer.name)} direto no XI inicial (Banco ${maxBenchCap}/${maxBenchCap}, você escolherá qual reserva dispensar):`)
              : `Clique no titular que sairá para dar lugar a ${escapeHtml(recPlayer.name)}:`}
          </div>
          <div class="prep-pick-grid">
            ${getSlots().map((slot) => {
              const p = state.squad[slot.id];
              if (!p) return "";
              const curOvr = getEffectiveOvr(p, slot.role);
              const curLvl = getPlayerLevel(p);
              const curPwr = calcIndividualPlayerPower(p, slot.role, curLvl);
              const nextIdx = prep.nextStageIdx ?? t.stageIndex ?? 0;
              const recLvl = isStoryFreeAgent
                ? Math.max(curLvl, typeof getStorySquadAvgLevel === "function" ? getStorySquadAvgLevel() : 1)
                : Math.max(curLvl, STAGE_OPPONENT_LEVELS[Math.min(nextIdx, STAGE_OPPONENT_LEVELS.length - 1)] || 1);
              const recEffOvr = getEffectiveOvr(recPlayer, slot.role);
              const recFitsPos = typeof playerMatchesRole === "function" ? playerMatchesRole(recPlayer, slot.role) : (recNatPos === slot.role);
              const recPwr = calcIndividualPlayerPower({ ...recPlayer, level: recLvl }, slot.role, recLvl);
              const curStatTxt = isStoryFreeAgent && typeof getPlayerAttrAvg === "function"
                ? `Status ${getPlayerAttrAvg(p, slot.role)}`
                : `Poder ${curPwr}`;
              const recStatTxt = isStoryFreeAgent && typeof getPlayerAttrAvg === "function"
                ? `Status ${getPlayerAttrAvg({ ...recPlayer, level: recLvl }, slot.role)}`
                : `Poder ${recPwr}`;
              return `
                <div class="prep-pick-card is-recruit-target ${!canAffordOffer ? "is-disabled" : ""}" ${canAffordOffer ? `data-recruit-replace-slot="${slot.id}"` : `aria-disabled="true"`}>
                  <img class="prep-pick-sprite" src="${getPlayerFormSprite(p, slot.role)}" alt="${p.name}" />
                  <div style="min-width:0; flex:1;">
                    <div style="font-size:0.78rem; font-weight:900; color:#fff; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
                      ${posIconHTML(slot.role, true)} ${p.name} ${(typeof isStoryStatOvrMode === "function" && isStoryStatOvrMode()) ? "" : `<span style="color:#86efac;">(Nv.${curLvl})</span>`}
                    </div>
                    <div style="font-size:0.68rem; font-weight:800; color:#94a3b8;">
                      OVR ${curOvr} • ${curStatTxt}
                    </div>
                    <div style="font-size:0.64rem; color:#fde047; font-weight:700;">
                      Entra ${recPlayer.name} (OVR ${recEffOvr}${!recFitsPos ? " · Fora de pos." : ""}${(typeof isStoryStatOvrMode === "function" && isStoryStatOvrMode()) ? "" : ` • Nv.${recLvl}`} • ${recStatTxt})
                    </div>
                  </div>
                </div>
              `;
            }).join("")}
          </div>

          <div style="text-align:center; margin-top:14px;">
            <button class="ie-cmd-btn" id="btn-skip-recruit" style="background:#334155;">
              <span>${!canAffordOffer ? "Voltar ao Mapa (Decidir depois no Mercado)" : "Não quero recrutar (Manter meu time original)"}</span>
            </button>
          </div>
        </div>
      `;
    }
  } else {
    const is5v5Live = prep.phase === "RESULT" && prep.clash5v5?.status === "RUNNING" && prep.clash5v5?.miniSt;

    let outcomeHTML = "";
    if (prep.phase === "SPINNING") {
      outcomeHTML = `
        <div style="text-align:center; font-size:0.82rem; font-weight:800; color:#fde047; padding:6px 0;">
          ${activeLoc?.spinMsg || `Explorando ${activeLoc?.title || "Inazuma"}...`}
        </div>
      `;
    } else if (prep.phase === "RESULT" && prep.event) {
      const ev = prep.event;
      if (ev.kind === "STREET_5V5" && prep.clash5v5) {
        const c5 = prep.clash5v5;
        const cMode = c5.challengeMode || "5V5";
        const cMeta = c5.challengeMeta || null;
        const isMiniCh = cMode !== "5V5" && Boolean(cMeta);
        const isMarketPreview = typeof c5.betaMarketTrialTargetIdx === "number";
        const actsLeftPrev = typeof state.tournament?.prep?.storyMgr?.actionsLeft === "number"
          ? state.tournament.prep.storyMgr.actionsLeft
          : 3;
        const noActsForPreview = isMarketPreview && actsLeftPrev < 1;
        if (c5.status === "RUNNING" && c5.miniSt) {
          const mSt = c5.miniSt;
          const livePitchHTML = buildLivePitchBoxHTML(mSt, mSt.oppTeam, stats, {
            ovr: 86,
            power: 900,
            chem: 60
          });
          outcomeHTML = `
            <div class="prep-reward-box">
              <div class="prep-5v5-live-head">
                <div>
                  <div style="font-size:0.68rem; font-weight:900; color:#facc15; text-transform:uppercase;">${isMiniCh ? `CAMPINHO • ${escapeHtml(cMeta.shortBadge.toUpperCase())} AO VIVO` : "MARGEM DO RIO • 5x5 AO VIVO (GOL DE OURO)"}</div>
                  <div style="font-size:0.82rem; font-weight:800; color:#cbd5e1;">${isMiniCh ? escapeHtml(cMeta.ruleLine) : "Quem fizer o 1º gol vence!"}</div>
                </div>
                <div class="prep-5v5-score-pill">
                  <span>${escapeHtml(typeof getActiveTeamName === "function" ? getActiveTeamName() : "Dream Team")}</span>
                  <span id="live-score-user">${mSt.userScore}</span>
                  <span style="color:#93c5fd;">×</span>
                  <span id="live-score-opp">${mSt.oppScore}</span>
                  <span>${isMiniCh ? escapeHtml(String(c5.betaMarketTrialName || "Alvo").split(" ").slice(-1)[0]) : "Desafiantes"}</span>
                </div>
                <div style="display:flex; align-items:center; gap:8px;">
                  <button class="ie-cmd-btn" id="btn-prep5-speed" style="padding:5px 10px; font-size:0.72rem;">
                    <span>Vel: ${state.simSpeed}x</span>
                  </button>
                  <div class="minute-clock" id="live-clock-text">${mSt.minute}'</div>
                </div>
              </div>
              ${livePitchHTML}
              <div class="narration-history-box" style="max-height:130px;">
                <div class="narration-feed" id="live-narration-feed">
                  ${mSt.narration.map((item) => buildNarrationItemHTML(item)).join("")}
                </div>
              </div>
            </div>
          `;
        } else {
          const renderMini = (list, sideCls) =>
            list
              .map(
                (x) => `
              <div class="prep-4v4-mini ${sideCls}">
                <img src="${x.slot ? getPlayerFormSprite(x.player, x.slot.role) : (typeof getPlayerFormSprite === "function" ? getPlayerFormSprite(x.player, x.role || "MF") : x.player.sprite)}" alt="${escapeHtmlAttr(x.player.name)}" />
                <div style="min-width:0;">
                  <div style="font-size:0.7rem; font-weight:800; color:#fff; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escapeHtml(x.player.name)}</div>
                  <div style="font-size:0.62rem; color:#93c5fd; font-weight:700;">${x.slot?.role || x.role} · OVR ${x.slot ? getEffectiveOvr(x.player, x.slot.role) : x.player.ovr}</div>
                </div>
              </div>
            `
              )
              .join("");

          outcomeHTML = `
            <div class="prep-reward-box">
              <div class="prep-reward-hero">
                <div class="prep-reward-icon-frame">
                  ${ev.icon ? `<img src="${ev.icon}" alt="" />` : ""}
                </div>
                <div style="flex:1; min-width:200px;">
                  <div style="font-size:0.7rem; font-weight:900; color:#facc15; text-transform:uppercase;">${isMiniCh ? `CAMPINHO • ${escapeHtml(cMeta.shortBadge.toUpperCase())}` : (activeLoc?.resultEyebrow || "Margem do Rio")}</div>
                  <div style="font-size:1.05rem; font-weight:900; color:#fff;">${escapeHtml(ev.title)}</div>
                  <div style="font-size:0.76rem; color:#cbd5e1;">${escapeHtml(ev.summary || cMeta?.ruleLine || "")}</div>
                  ${noActsForPreview ? `<div style="font-size:0.72rem; color:#fca5a5; font-weight:800; margin-top:4px;">Sem ações restantes hoje, durma no Dormitório para renovar.</div>` : ""}
                </div>
                <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
                  ${isMarketPreview ? `<button type="button" class="ie-cmd-btn ie-cmd-slate" id="btn-cancel-5v5-preview"><span>← Voltar ao Mapa</span></button>` : ""}
                  <button class="ie-cmd-btn ie-cmd-gold" id="btn-run-5v5" ${noActsForPreview ? "disabled" : ""}>
                    <span>${isMarketPreview ? `⚔️ Iniciar Desafio (1 Ação)!` : "Assistir 5x5 (Gol de Ouro)!"}</span>
                  </button>
                </div>
              </div>
              <div class="prep-4v4-matchup">
                <div class="prep-4v4-side">${renderMini(c5.userQuintet, "is-user")}</div>
                <div style="font-weight:900; font-size:0.95rem; color:#facc15;">VS</div>
                <div class="prep-4v4-side">${renderMini(c5.oppQuintet, "is-opp")}</div>
              </div>
            </div>
          `;
        }
      } else {
        // Escolha de jogador elegível para Item / Keshin / Evolução / Manual (sem permitir duplicatas no mesmo jogador!)
        const eligibleSlots = getEligibleSlotsForPrepEvent(ev);
        const pickList = eligibleSlots.length > 0 ? eligibleSlots : getSlots().filter((s) => state.squad[s.id]);

        const pickComboHTML = getPrepChoiceComboHTML(ev);
        outcomeHTML = `
          <div class="prep-reward-box">
            <div class="prep-reward-hero">
              <div class="prep-reward-icon-frame">
                ${ev.icon ? `<img src="${ev.icon}" alt="" />` : ""}
              </div>
              <div style="flex:1; min-width:200px;">
                <div style="font-size:0.7rem; font-weight:900; color:#facc15; text-transform:uppercase;">${activeLoc?.resultEyebrow || activeLoc?.title || ""}</div>
                <div style="font-size:1.05rem; font-weight:900; color:#fff;">${ev.title}</div>
                <div class="prep-choice-buff-pill is-hero-pill">${getPrepBuffPill(ev)}</div>
                <div style="font-size:0.76rem; color:#cbd5e1; margin-top:4px;">${getPrepChoiceSummary(ev)}</div>
                ${pickComboHTML}
              </div>
            </div>
            <div style="font-size:0.76rem; font-weight:800; color:#93c5fd;">
              Selecione qual jogador do seu elenco vai receber este bônus:
            </div>
            <div class="prep-pick-grid">
              ${pickList
                .map((slot) => {
                  const p = state.squad[slot.id];
                  const curOvr = getEffectiveOvr(p, slot.role);
                  const curLvl = getPlayerLevel(p);
                  const lvlGain = ev.levelGain || ev.ovrBoost || 1;
                  const nextLvl = curLvl + lvlGain;
                  const curPwr = calcIndividualPlayerPower(p, slot.role, curLvl);
                  const pwrPerLvl = calcPowerPerLevel(curOvr);
                  const extraItemPwr =
                    (ev.indivPower || 20) +
                    (ev.id === "secret_hissatsu_mastery" ? 18 : ev.kind === "EVO_PICK" ? 13 : 0);
                  const nextPwr = curPwr + (ev.kind === "ELEM_BOOST_PICK" ? 0 : lvlGain * pwrPerLvl) + extraItemPwr;
                  const previewGainLine =
                    ev.kind === "ELEM_BOOST_PICK"
                      ? `+125 XP • Poder ${curPwr} ➔ ${nextPwr}+ (todos de ${p.element})`
                      : `Nv. ${curLvl} ➔ Nv. ${nextLvl} • Poder ${curPwr} ➔ ${nextPwr}`;
                  const extraInfo =
                    ev.kind === "ELEM_BOOST_PICK"
                      ? `Elemento: ${p.element} (+125 XP e +${ev.indivPower || 12} Poder em todos de ${p.element})`
                      : ev.kind === "EVO_PICK"
                      ? (() => {
                          const ord = slot.role === "GK" ? ["GK", "DF", "SH", "OF"] : slot.role === "DF" ? ["DF", "OF", "SH", "GK"] : slot.role === "MF" ? ["OF", "SH", "DF", "GK"] : ["SH", "OF", "DF", "GK"];
                          for (const c of ord) {
                            if (p.moves?.[c]?.length) return `Técnica: ${p.moves[c][0]}`;
                          }
                          return p.hissatsu;
                        })()
                      : p.keshin
                      ? `Incorporação: ${p.keshin.name}`
                      : p.equippedItems?.length
                      ? `Itens: ${p.equippedItems.map((x) => x.title).join(", ")}`
                      : p.hissatsu;

                  return `
                    <div class="prep-pick-card" data-prep-pick="${slot.id}">
                      <img class="prep-pick-sprite" src="${getPlayerFormSprite(p, slot.role)}" alt="${p.name}" />
                      <div style="min-width:0; flex:1;">
                        <div style="display:flex; align-items:center; gap:4px; flex-wrap:wrap; font-size:0.76rem; font-weight:900; color:#fff;">
                          ${posIconHTML(slot.role, true)}
                          <span style="min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; flex:1 1 auto;">${p.name}</span>
                          <span style="color:#fde047; flex-shrink:0;">(OVR ${curOvr})</span>
                        </div>
                        <div style="font-size:0.68rem; font-weight:800; color:#4ade80; margin-top:2px;">
                          ${previewGainLine}
                        </div>
                        ${formatPlayerStatsStripHTML(p, slot.role, curLvl)}
                        <div style="font-size:0.64rem; color:#94a3b8; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; margin-top:2px;">
                          ${extraInfo || ""}
                        </div>
                      </div>
                    </div>
                  `;
                })
                .join("")}
            </div>
          </div>
        `;
      }
    } else if (prep.phase === "TEAM_CHAT") {
      outcomeHTML = buildInaZapShellHTML(
        Array.isArray(prep.teamChats) ? prep.teamChats : [],
        prep.activeChatId,
        t
      );
    } else if (prep.phase === "DONE") {
      const rawAffected = prep.affectedPlayers && prep.affectedPlayers.length > 0
        ? prep.affectedPlayers
        : (prep.clash5v5?.xpSummary || []);
      const affectedCardsHTML =
        rawAffected.length > 0 && typeof buildUnifiedXpGainPanelHTML === "function"
          ? buildUnifiedXpGainPanelHTML(rawAffected, {
              eyebrow: prep.clash5v5 ? "EXPERIÊNCIA · CAMPINHO 5×5" : "EVOLUÇÃO DO ELENCO",
              title: prep.event?.title || (prep.clash5v5 ? "Desafio 5×5 no Campinho" : "Treino & Preparação"),
              grid5: rawAffected.length <= 5
            })
          : "";

      outcomeHTML = `
        <div class="prep-reward-box ${affectedCardsHTML ? "is-xp-unified" : ""}">
          <div class="prep-reward-hero">
            <div class="prep-reward-icon-frame">
              ${prep.event?.icon ? `<img src="${prep.event.icon}" alt="" />` : ""}
            </div>
            <div style="flex:1; min-width:200px;">
              <div style="font-size:0.68rem; font-weight:900; color:#4ade80; text-transform:uppercase; letter-spacing:0.4px;">Preparação Concluída</div>
              <div style="font-size:0.92rem; font-weight:800; color:#fff; margin-top:2px;">${prep.appliedMsg || "Bônus aplicado."}</div>
              <div class="prep-summary-pills-row">
                ${typeof isStoryMode === "function" && isStoryMode() ? "" : `<span class="prep-summary-stat-pill">Nível Médio <span class="b-lvl">${stats.avgLevel || 1}</span></span>`}
                ${typeof isStoryMode === "function" && isStoryMode() ? "" : `<span class="prep-summary-stat-pill">Poder <span class="b-pwr">${stats.power.toLocaleString("pt-BR")}</span></span>`}
                <span class="prep-summary-stat-pill">OVR ${stats.ovr}</span>
                <span class="prep-summary-stat-pill">${typeof isStoryMode === "function" && isStoryMode() ? "Entrosamento" : "Química"} <span class="b-chem">${stats.chem}%</span></span>
                ${typeof isStoryMode === "function" && isStoryMode() ? "" : `<span class="prep-summary-stat-pill">Energia <span class="b-chem">${Math.round(getTeamEnergy())}%</span></span>`}
              </div>
            </div>
            <div class="prep-reward-actions">
              ${(() => {
                const unreadDoneChats = typeof isBetaMode === "function" && isBetaMode() && Array.isArray(prep.teamChats)
                  ? prep.teamChats.filter((c) => !c.resolved).length
                  : 0;
                const doneChatBtn = unreadDoneChats > 0
                  ? `<button type="button" class="ie-cmd-btn ie-cmd-blue" id="btn-open-map-chats-done"><span class="btn-inline-flex">${typeof buildInazumaChatSVG === "function" ? buildInazumaChatSVG("inline-svg-icon") : ""} Conversas (${unreadDoneChats})</span></button>`
                  : "";
                const minCityCost = Math.min(...locations.filter((l) => !l.isRestLocation).map((l) => getPrepLocationCost(l, t)));
                const cantAffordMoreCity = curTeamEnergy < minCityCost;
                const entersNightNow = !prep.lastActionWasFreeRest && !prep.restUsedThisRound && (prep.eventsRemaining === 1 || cantAffordMoreCity);
                const hasMoreDayActions = prep.lastActionWasFreeRest ? (prep.eventsRemaining > 0 && !cantAffordMoreCity) : (prep.eventsRemaining > 1 && !cantAffordMoreCity);
                const isStoryDone = typeof isStoryMode === "function" && isStoryMode();
                if (isStoryDone) {
                  if (typeof isStoryManagerMatchDay === "function" && !isStoryManagerMatchDay(t, state.storyRun)) {
                    return `
                <button type="button" class="ie-cmd-btn ie-cmd-green" id="btn-prep-second-event">
                  <span>Voltar ao Centro Técnico →</span>
                </button>
                ${doneChatBtn}
                <button type="button" class="ie-cmd-btn ie-cmd-slate ie-cmd-secondary" id="btn-prep-skip-matchday">
                  <span>⏭ Simular até o Dia de Jogo</span>
                </button>`;
                  }
                  return `
                ${doneChatBtn}
                <button type="button" class="ie-cmd-btn ie-cmd-green" id="btn-prep-goto-matchday">
                  <span>Ir para Dia de Jogo →</span>
                </button>
                <button type="button" class="ie-cmd-btn ie-cmd-slate ie-cmd-secondary" id="btn-prep-second-event">
                  <span>Ajustar Escalação / Mapa</span>
                </button>`;
                }
                if (hasMoreDayActions) {
                  return `
                ${doneChatBtn}
                <button class="ie-cmd-btn ie-cmd-gold" id="btn-prep-second-event">
                  <span>Voltar para o Mapa →</span>
                </button>`;
                }
                if (entersNightNow) {
                  return `
                ${doneChatBtn}
                <button class="ie-cmd-btn ie-cmd-gold" id="btn-prep-second-event">
                  <span>${PREP_SVG_MOON} Anoitecer • Ir para o Dormitório →</span>
                </button>`;
                }
                return `
                ${doneChatBtn}
                <button class="ie-cmd-btn ie-cmd-green" id="btn-prep-proceed">
                  <span>Ir para ${nextStage.stageName} →</span>
                </button>
                <button class="ie-cmd-btn ie-cmd-gold" id="btn-prep-second-event" style="font-size:0.76rem; padding:7px 14px;">
                  <span>${prep.restUsedThisRound ? "Dia de Jogo / Marcação Especial" : "Ajustar Escalação / Mapa"}</span>
                </button>`;
              })()}
            </div>
          </div>
          ${affectedCardsHTML}
        </div>
      `;
    }

    bodyHTML = outcomeHTML;
  }

  return `
    <div class="prep-stage-card" style="position:relative;">
      ${topBannerHTML}
      ${bodyHTML}
    </div>
  `;
}
