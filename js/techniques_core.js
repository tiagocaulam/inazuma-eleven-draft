// ============================================================================
// SISTEMA DE TÉCNICAS (6 SLOTS + RESERVA + FAIXAS DE ENERGIA) & CARREIRA
// ============================================================================

const MAX_EQUIPPED_TECHNIQUES = 6;
const TECH_CATS = ["SH", "OF", "DF", "GK"];
const TECH_ELEMS = ["Fogo", "Vento", "Floresta", "Montanha"];
const TECH_TIERS = { LOW: "LOW", MID: "MID", HIGH: "HIGH" };

const TECH_TIER_ORDER = { LOW: 0, MID: 1, HIGH: 2 };

function normalizeTechKey(moveName) {
  return String(moveName || "")
    .split("➔")
    .pop()
    .replace(/\s*\(enfraquecido\)\s*/gi, "")
    .replace(/^keshin:\s*/i, "")
    .replace(/(?:\s*(?:g[2-5]|shin|kai|v[2-4]|\+|★))+$/gi, "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/º/g, "o")
    .replace(/ª/g, "a")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

function getTechEvolutionStage(moveName) {
  const s = String(moveName || "");
  if (s.includes("★")) return 3;
  if (/\b(g3|g4|g5|v3|v4|shin)\b/i.test(s)) return 2;
  if (/\b(g2|v2|kai)\b|\+\s*$/i.test(s)) return 1;
  return 0;
}

function techStableHash(str) {
  const s = String(str || "");
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return ((h >>> 0) % 10000) / 10000;
}

const SHOT_BLOCK_DF_RX =
  /(o muro|the wall|a montanha|the mountain|muralha|mega muro|terremoto|barragem|giro espiral|bloqueio|ciclone|estrela cadente|corte girat|corte vulc|tempestade dupla|prisao|prisão|lapide|lápide|escudo|chao de gelo|chão de gelo|anjo da neve|guarda da baleia|furacao girat|furacão girat|cinturao|cinturão|gravitac|gravitaç|falcao voador|falcão voador|shinkuuma|rede do cacador|rede do caçador|ponte relampago|ponte relâmpago|defesa propulsora|corte dimensional|selva profunda|zona sigma|zona do pentagrama|a torre|the tower|a chama|la flamme|mochi kinako|barreira|fortaleza|o abrigo|cachoeira|gaiola|luz solar extrema|voo vulcanico|voo vulcânico|corte de disparo|bala de ar|parafuso girat|martelo de rocha|torre inexpugn|chamas protetoras|asas da muralha|tempestade defensiva|circulo sagrado|círculo sagrado|blindagem|rocha asterisco|cerca giratoria|cerca giratória|esmagamento do elefante|bomba pesada|martelo do julgamento)/i;

const HIGH_TIER_TECH_RX =
  /(fogo cruzado|crossfire|a origem|the birth|zero magnum|alvorecer negro|tempestade do tigre|explosao glacial|a fenix|fenix negra|zona mortal|grande fogo|fogo maximo|a terra|corrente de jato|jet stream|queda celestial|tenkuu|supernova|lanca de odin|excalibur|o furacao|o tufao|lobo lendario|a montanha|muralha de atlantida|muralha infinita|selva profunda|zona sigma|zona do pentagrama|tempo celestial|heaven's time|campo assassino|punho da justica|broca destruidora|impacto do norte|erupcao atomica|fogo do inferno|furia do trovao|trindade cosmica|coroa celestial|alvorada absoluta|muralha tripla|fortaleza de ferro|triangulo mortal|triangulo z|grande fenrir|espada da morte|ultima zona|impulso triplo|torre inexpugn|escudo vulcanico|barreira magma|tempestade defensiva|prisao da floresta|sobrecarga solar|dominio celestial|ilusao suprema|forca tectonica|god catch|maou|rei demonio|captura omega|martelo da ira|mao dimensional|dimensional hand|alma suprema|mão da alma suprema|mao da alma suprema|god hand [xvw]|super mao fantasma|lenda suprema|prime legend|ruptura mortal|death break|big bang|chaos|impacto divino|god break|impacto x|x blast|ultimo recurso|last resort|saikyou|onda dos onze|asura|infinity|neo galaxia|a galaxia|pinguins deus|kamakura|tempestade tornado|tempestade relampago|inazuma break|pinguins imperiais n[oº] 3|pinguins imperiais x|pinguins espaciais|furacao de fogo dd|furacao de fogo tc|meteoro cortante|parafuso explosivo|tempestade explosiva|muralha da china|esmagamento do elefante|bomba pesada|cortina da aurora|cavaleiro da tempestade|grande barreira de coral|mao dos guardioes|fortaleza suprema|santuario dos tres|vortice absoluto)/i;

const LOW_TIER_TECH_RX =
  /(^furacao de fogo$|^fire tornado$|mao fantasma \(god hand\)|^mao fantasma$|^god hand$|soco ardente|soco explosivo|escudo de energia|^o muro|^the wall$|giro espiral|saque rapido|defesa de clones|^ciclone$|bola falsa|bomba falsa|roubo flamejante|roubo congelante|carrinho|chao de gelo|investida ardente|deus do vento|shippuu dash|faisca em ziguezague|finta|giro do|malabarismo|passo da brisa|drible fantasma|drible sonico|passo ilusorio|bola ilusao|bola ilusoria|aikido|chute rolante|chute congelante|chute espiral|chute cometa|chute granada|chute falcao|chute ardente|vendaval cortante|disparo espiral|impacto rochoso|avanco flamejante|arrancada sismica|corte vulcanico|vortice defensivo|teia de espinhos|muralha de pedra|punho flamejante|barreira eolica|escudo da floresta|defesa rochosa|bloqueio acrobatico|cabecada kung fu|chute de clones|ataque kung fu|chute giratorio|tiro seguro|tiro duplo|nevoa confusa|imagem residual|corrida selvagem|ataque lamina|super escaneamento|costura de sombras|ciranda sombria|fantasma atras|olho ladrao|corte de arraste|colheita|shoulder charge|boas-vindas|chama rasteira|giro folha|trick cut|parede gigante|bloco de gelo|defesa capoeira|mergulho do cisne|garra selvagem|soco de pressao|corrida com bola|taco da coragem|cabecada giratoria|submarino|u-boat|salto lunar|drible escaneado|maldicao|noroi|aroma irresistivel|giro do macaco|circo do tatu|estrela cadente|redemoinho \(tsumuji\)|vento cortante|golpe rachador|bloqueio de aco|marcação rastreadora|marcacao rastreadora|caminhada furtiva|redemoinho de poeira|passo elegante|respingo de rosa|chute duplo|tiro calculado|bomba dinamite|ataque furtivo|corte de disparo)/i;

const CANONICAL_TECH_ELEMENT_OVERRIDES = {
  "furacao de fogo": "Fogo",
  "furacao de fogo (fire tornado)": "Fogo",
  "tempestade explosiva": "Fogo",
  "parafuso explosivo": "Fogo",
  "grande fogo": "Fogo",
  "fogo maximo": "Fogo",
  "meteoro cortante": "Fogo",
  "tempestade do tigre": "Fogo",
  "escudo de energia": "Fogo",
  "escudo de forca total": "Fogo",
  "presas de fera": "Fogo",
  "broca destruidora": "Fogo",
  "soco ardente": "Fogo",
  "soco explosivo": "Fogo",
  "investida ardente": "Fogo",
  "roubo flamejante": "Fogo",
  "corte vulcanico": "Fogo",
  "roda de fogo": "Fogo",
  "fogo do inferno": "Fogo",
  "mao fantasma (god hand)": "Montanha",
  "mao fantasma": "Montanha",
  "mao demoniaca (majin the hand)": "Montanha",
  "mao demoniaca": "Montanha",
  "punho da justica": "Montanha",
  "martelo da ira": "Montanha",
  "captura omega": "Montanha",
  "o muro (the wall)": "Montanha",
  "o muro": "Montanha",
  "a montanha (the mountain)": "Montanha",
  "a montanha": "Montanha",
  "muralha infinita": "Montanha",
  "muralha de atlantida": "Montanha",
  "terremoto mega": "Montanha",
  "barragem de pedra": "Montanha",
  "a terra (the earth)": "Montanha",
  "a terra": "Montanha",
  "excalibur": "Montanha",
  "cabecada megaton": "Montanha",
  "cabecada gigaton": "Montanha",
  "bola ilusao": "Floresta",
  "bola ilusoria (illusion ball)": "Floresta",
  "pinguins imperiais no 2": "Floresta",
  "pinguins imperiais no 3": "Floresta",
  "pinguins imperiais x": "Floresta",
  "zona mortal": "Floresta",
  "zona mortal 2": "Floresta",
  "campo assassino": "Floresta",
  "dobra espacial": "Floresta",
  "giro espiral": "Floresta",
  "fantasma atras de voce": "Floresta",
  "selva profunda": "Floresta",
  "zona sigma": "Floresta",
  "rei demonio (maou)": "Floresta",
  "alma suprema": "Floresta",
  "tempestade relampago (inazuma break)": "Vento",
  "tempestade relampago": "Vento",
  "relampago no 1": "Vento",
  "super relampago": "Vento",
  "vendaval eterno": "Vento",
  "lobo lendario": "Vento",
  "chao de gelo": "Vento",
  "fogo cruzado (crossfire)": "Vento",
  "fogo cruzado": "Vento",
  "corte giratorio": "Vento",
  "falcao voador (shinkuuma)": "Vento",
  "falcao voador": "Vento",
  "impulso tsunami": "Vento",
  "o tufao": "Vento",
  "o furacao": "Vento",
  "deus do vento (shippuu dash)": "Vento",
  "danca do deus do vento": "Vento",
  "tempo celestial (heaven's time)": "Vento",
  "tempo celestial": "Vento",
  "queda celestial (tenkuu otoshi)": "Vento",
  "queda celestial": "Vento",
  "a origem (the birth)": "Vento",
  "lenda suprema (prime legend)": "Vento",
  "prime legend": "Vento",
  "ciclone": "Vento",
  "ciclone duplo": "Vento",
  "guarda da baleia": "Vento",
  "estrela cadente": "Vento",
  "corrente de jato (jet stream)": "Vento",
  "impacto do norte": "Vento",
  "explosao glacial": "Vento"
};

const _STATIC_TRIO_MOVES = new Set([
  "a fenix", "a terra", "a terra (the earth)", "big bang", "corrente de jato (jet stream)",
  "espada crisantemo", "explosao do caos (chaos break)", "fenix negra",
  "furacao de fogo tc", "grande fenrir", "grande fogo", "impulso triplo",
  "nevasca tripla", "onda dos onze mais fortes", "pinguins espaciais",
  "pinguins imperiais no 2", "pinguins imperiais no 2 (tubarao)",
  "pinguins imperiais no 3", "pinguins imperiais x", "ruptura mortal (death break)",
  "supernova", "tempestade relampago (inazuma break)", "tempestade relampago cg",
  "the earth infinity (the earth ∞)", "tri-pegaso", "triangulo z", "triangulo zz",
  "urso polar no 2", "zona esmagadora mortal", "zona mortal", "zona mortal 2",
  "ultima zona mortal", "evolucao", "disparada tripla", "selva profunda",
  "zona sigma", "zona do pentagrama", "roda da tempestade", "triangulo dourado",
  "carrossel relampago", "orbita sincronizada", "vortice em trio", "sinfonia de passes",
  "avanco dimensional", "flecha em formacao", "labirinto ilusorio", "brisa cortante tripla",
  "mare crescente", "muralha tripla", "fortaleza de ferro", "triangulo defensivo",
  "circulo sagrado", "rede absoluta", "blindagem sonora", "prisao da tempestade",
  "muralha infinita tripla", "santuario dos tres", "barreira relampago",
  "fortaleza suprema", "vortice absoluto", "mao dos guardioes", "trindade cosmica",
  "triangulo mortal", "supernova tripla", "chama do sol nascente", "lanca da tempestade",
  "alvorada absoluta", "coroa celestial"
]);

const _STATIC_DUO_MOVES = new Set([
  "a origem (the birth)", "a origem", "alvorecer negro", "blitz do amanhecer",
  "dragao celestial", "explosao universo", "fogo cruzado (crossfire)", "fogo cruzado",
  "furacao dragao", "furacao duplo", "furacao de fogo dd", "golpe duplo",
  "granada dupla", "impacto duplo branco", "impacto wyvern", "impulso cruzado",
  "impulso duplo", "impulso duplo f", "impulso torre eiffel", "impulso unicornio",
  "lanca dupla", "lenda suprema (prime legend)", "lenda suprema", "prime legend",
  "mandibula dupla", "pinguins deus e demonio", "relampago no 1", "revolucao v",
  "super relampago", "super relampago no 1", "tempestade do tigre",
  "tempestade tornado furacao", "ultimo recurso σ", "vendaval wyvern", "zero magnum",
  "aguia de duas cabecas", "tormenta gemea", "bomba relampago", "explosao glacial",
  "disparo estelar duplo", "impacto solar gemeo", "chute furacao duplo",
  "furia do trovao", "meteoro cruzado", "sombra gemea", "cometa dual",
  "campo assassino", "corrida em dupla", "cruz britanica", "passe duplo",
  "passe do julgamento", "passe do julgamento 2", "passe do julgamento 3",
  "harmonia olimpica", "zero-quatro", "tabela relampago", "espiral cruzada",
  "corte sincronizado", "miragem em dupla", "finta celestial", "danca de dois ventos",
  "rota fantasma", "passo do trovao", "slalom sonico", "ciclone duplo",
  "tempestade dupla", "mistura dupla", "jogada ensaiada", "ponte relampago",
  "muralha de ferro", "barragem de pedra", "defesa propulsora", "sem saida",
  "guarda da baleia", "equacao defensiva", "zona de perfil", "prisao fractal",
  "armadilha maravilha", "cinturao de asteroides", "pressao gemea", "cadeado tatico",
  "escudo cruzado", "cerco da montanha", "pinca de aco", "corte em tesoura",
  "barreira dupla", "redemoinho protetor", "mao dupla celestial", "barreira gemea",
  "defesa sincronizada", "muralha cruzada", "vortice guardiao", "escudo duplo"
]);

let _TECH_COOP_LOOKUP = null;
let _TECH_DB_INDEX = null;
let _TECH_SPEC_CACHE = new Map();

function getTechCoopLookup() {
  if (_TECH_COOP_LOOKUP) return _TECH_COOP_LOOKUP;
  const map = new Map();
  const add = (mv, count) => {
    const k = normalizeTechKey(mv);
    if (!k) return;
    const prev = map.get(k) || 1;
    if (count > prev) map.set(k, count);
  };
  _STATIC_DUO_MOVES.forEach((m) => add(m, 2));
  _STATIC_TRIO_MOVES.forEach((m) => add(m, 3));

  if (typeof DUO_SHOT_MOVES !== "undefined" && DUO_SHOT_MOVES) DUO_SHOT_MOVES.forEach((m) => add(m, 2));
  if (typeof TRIO_SHOT_MOVES !== "undefined" && TRIO_SHOT_MOVES) TRIO_SHOT_MOVES.forEach((m) => add(m, 3));
  if (typeof DUO_OF_MOVES !== "undefined" && DUO_OF_MOVES) DUO_OF_MOVES.forEach((m) => add(m, 2));
  if (typeof TRIO_OF_MOVES !== "undefined" && TRIO_OF_MOVES) TRIO_OF_MOVES.forEach((m) => add(m, 3));
  if (typeof DUO_DF_MOVES !== "undefined" && DUO_DF_MOVES) DUO_DF_MOVES.forEach((m) => add(m, 2));
  if (typeof TRIO_DF_MOVES !== "undefined" && TRIO_DF_MOVES) TRIO_DF_MOVES.forEach((m) => add(m, 3));

  if (typeof COOP_LEARNABLE_MOVES === "object" && COOP_LEARNABLE_MOVES) {
    Object.entries(COOP_LEARNABLE_MOVES).forEach(([bucket, list]) => {
      const cnt = bucket.startsWith("TRIO_") ? 3 : bucket.startsWith("DUO_") ? 2 : 1;
      if (cnt <= 1 || !Array.isArray(list)) return;
      list.forEach((m) => add(m, cnt));
    });
  }
  _TECH_COOP_LOOKUP = map;
  return map;
}

function getTechDbIndex() {
  if (_TECH_DB_INDEX) return _TECH_DB_INDEX;
  const idx = new Map();
  const teams = typeof DB !== "undefined" && Array.isArray(DB?.teams) ? DB.teams : [];
  for (let ti = 0; ti < teams.length; ti++) {
    const players = teams[ti]?.players || [];
    for (let pi = 0; pi < players.length; pi++) {
      const pl = players[pi];
      const elem = TECH_ELEMS.includes(pl?.element) ? pl.element : "Vento";
      const ovr = Number(pl?.ovr) || 78;
      for (const cat of TECH_CATS) {
        const arr = pl?.moves?.[cat];
        if (!Array.isArray(arr)) continue;
        for (let mi = 0; mi < arr.length; mi++) {
          const mv = String(arr[mi] || "").trim();
          const k = normalizeTechKey(mv);
          if (!k) continue;
          let rec = idx.get(k);
          if (!rec) {
            rec = { countsByElem: {}, cats: {}, ovrSum: 0, ovrCount: 0, minIdx: mi, sample: mv };
            idx.set(k, rec);
          }
          rec.countsByElem[elem] = (rec.countsByElem[elem] || 0) + 1;
          rec.cats[cat] = (rec.cats[cat] || 0) + 1;
          rec.ovrSum += ovr;
          rec.ovrCount += 1;
          if (mi < rec.minIdx) rec.minIdx = mi;
        }
      }
    }
  }
  _TECH_DB_INDEX = idx;
  return idx;
}

function inferTechElementByKeywords(normKey) {
  if (/(fogo|chama|vulc|sol|magma|explos|ardent|flamej|fire|inferno|meteor|calor|brasa|lava|solar|fenix)/.test(normKey)) return "Fogo";
  if (/(gelo|neve|nevasca|glacial|vento|vendaval|tufao|furacao|ciclone|brisa|ar |aereo|celestial|tornado|trovao|relampago|sonico|eolico|asa|falcao|cisne|aguia|tsunami)/.test(normKey)) return "Vento";
  if (/(floresta|selva|folha|espinho|botanic|rosa|flor|sombra|ilus|fantasma|espirito|treva|negro|morte|mortal|sombrio|dimensional|veneno|sargaco|teia|pinguim|urso|miragem)/.test(normKey)) return "Floresta";
  if (/(muro|montanha|rocha|pedra|terra|terremoto|sism|titã|tita|aco|ferro|gravidade|gravit|atlas|atlant|colosso|mega|gigaton|megaton|fortaleza|muralha|escudo|torre|basalto|asteroide|planeta|ouro|dourad|guarda|parede|barreira)/.test(normKey)) return "Montanha";
  return null;
}

function getTechniqueSpec(moveName, catHint = null, elemHint = null, playerCtx = null) {
  const rawName = String(moveName || "").trim();
  const safeName = rawName || "Técnica";
  const baseKey = normalizeTechKey(safeName);
  const dbIndex = getTechDbIndex();
  const dbRec = dbIndex.get(baseKey) || null;

  let cat = TECH_CATS.includes(catHint) ? catHint : null;
  if (!cat && dbRec) {
    let bestC = "SH";
    let bestV = -1;
    Object.entries(dbRec.cats).forEach(([c, v]) => {
      if (v > bestV) { bestV = v; bestC = c; }
    });
    cat = bestC;
  }
  if (!cat) cat = "SH";

  const cacheKey = `${cat}::${safeName}::${elemHint || ""}`;
  let baseSpec = _TECH_SPEC_CACHE.get(cacheKey);
  if (!baseSpec) {
    const evoStage = getTechEvolutionStage(safeName);
    const coopLookup = getTechCoopLookup();
    let coop = coopLookup.get(baseKey) || 1;
    if (coop === 1) {
      if (/\b(triplo|tripla|trio|trindade|tres|três)\b/i.test(safeName)) coop = 3;
      else if (/\b(duplo|dupla|gemeo|gêmeo|gemea|gêmea|duo|dual)\b/i.test(safeName) && cat !== "OF") coop = 2;
    }

    // Elemento
    let element = CANONICAL_TECH_ELEMENT_OVERRIDES[baseKey] || null;
    if (!element && dbRec) {
      let bestEl = null;
      let bestCnt = -1;
      Object.entries(dbRec.countsByElem).forEach(([el, cnt]) => {
        if (cnt > bestCnt) { bestCnt = cnt; bestEl = el; }
      });
      element = bestEl;
    }
    if (!element) element = inferTechElementByKeywords(baseKey);
    if (!element) element = TECH_ELEMS.includes(elemHint) ? elemHint : "Vento";

    // Flags especiais (alinhadas com match_physics.js / core.js)
    const isLongShot = cat === "SH" && (
      typeof LONG_SHOT_RX !== "undefined" ? LONG_SHOT_RX.test(safeName) : false
    );
    const canChain = cat === "SH" && (
      typeof CHAIN_SHOT_RX !== "undefined" ? CHAIN_SHOT_RX.test(safeName) : false
    );
    const canCounter =
      (cat === "SH" && (typeof COUNTER_SHOT_RX !== "undefined" ? COUNTER_SHOT_RX.test(safeName) : false)) ||
      (cat === "DF" && (typeof COUNTER_DF_RX !== "undefined" ? COUNTER_DF_RX.test(safeName) : false));
    const canBlock = cat === "DF" && SHOT_BLOCK_DF_RX.test(safeName);

    // Faixa de energia (LOW | MID | HIGH)
    const heavyRxHit = typeof HEAVY_MOVE_RX !== "undefined" ? HEAVY_MOVE_RX.test(safeName) : false;
    const isHighExplicit = evoStage >= 3 || coop === 3 || heavyRxHit || HIGH_TIER_TECH_RX.test(baseKey);
    const isLowExplicit = !isHighExplicit && coop < 2 && LOW_TIER_TECH_RX.test(baseKey);
    const h = techStableHash(`${cat}:${baseKey}`);
    let tier = "MID";
    if (isHighExplicit) {
      tier = "HIGH";
    } else if (isLowExplicit) {
      tier = "LOW";
    } else if (dbRec) {
      const avgOvr = dbRec.ovrSum / Math.max(1, dbRec.ovrCount);
      if (avgOvr <= 81 && dbRec.minIdx === 0) tier = "LOW";
      else if (avgOvr >= 92 && dbRec.minIdx >= 2) tier = "HIGH";
      else if (coop >= 2 && avgOvr >= 88) tier = "HIGH";
      else if (h < 0.28 && avgOvr <= 86 && coop === 1) tier = "LOW";
      else if (h > 0.80 && avgOvr >= 87) tier = "HIGH";
      else tier = "MID";
    } else {
      if (coop >= 2) tier = "MID";
      else if (h < 0.30) tier = "LOW";
      else if (h > 0.78) tier = "HIGH";
      else tier = "MID";
    }

    // Poder e custo determinísticos
    const hStat = techStableHash(`stat:${cat}:${baseKey}`);
    let basePower = 66;
    let baseCost = 9;
    if (tier === "LOW") {
      basePower = 44 + Math.round(hStat * 14); // 44..58
      baseCost = 5 + Math.round(hStat * 2);    // 5..7
    } else if (tier === "MID") {
      basePower = 66 + Math.round(hStat * 18); // 66..84
      baseCost = 9 + Math.round(hStat * 3);    // 9..12
    } else {
      basePower = 92 + Math.round(hStat * 22); // 92..114
      baseCost = 14 + Math.round(hStat * 4);   // 14..18
    }
    const coopPwrBonus = coop === 3 ? 10 : coop === 2 ? 5 : 0;
    const coopCostAdd = coop >= 2 ? 1 : 0;
    const evoPwrBonus = evoStage === 3 ? 15 : evoStage === 2 ? 10 : evoStage === 1 ? 5 : 0;
    const evoCostAdd = evoStage >= 3 ? 2 : evoStage >= 1 ? 1 : 0;

    baseSpec = {
      name: safeName,
      baseKey,
      cat,
      element,
      tier,
      power: basePower + coopPwrBonus + evoPwrBonus,
      cost: baseCost + coopCostAdd + evoCostAdd,
      evoStage,
      coop,
      canBlock,
      canCounter,
      canChain,
      isLongShot,
      coopPartners: []
    };
    _TECH_SPEC_CACHE.set(cacheKey, baseSpec);
  }

  // Parceiros fixos aprendidos (por jogador)
  const learnedList = Array.isArray(playerCtx?.learnedCoopMoves) ? playerCtx.learnedCoopMoves : [];
  if (learnedList.length > 0) {
    const fixed = learnedList.find((x) => normalizeTechKey(x?.move) === baseSpec.baseKey);
    if (fixed) {
      return {
        ...baseSpec,
        coop: fixed.tier === "TRIO" ? 3 : fixed.tier === "DUO" ? 2 : baseSpec.coop,
        coopPartners: Array.isArray(fixed.partnerNames) ? [...fixed.partnerNames] : []
      };
    }
  }
  return baseSpec;
}

function getEffectiveTechMatchCost(spec, isStory = true) {
  const base = Number(spec?.cost) || 8;
  return isStory ? base : Math.round(base * 1.45);
}

function getTechniqueDuelBonus(spec) {
  const pwr = Number(spec?.power) || 50;
  return Math.max(-0.1, Math.min(2.25, (pwr - 48) * 0.028));
}

function getRoleCatOrder(role) {
  const r = String(role || "MF").toUpperCase();
  if (r === "GK") return ["GK", "DF", "OF", "SH"];
  if (r === "DF") return ["DF", "OF", "SH", "GK"];
  if (r === "MF") return ["OF", "SH", "DF", "GK"];
  return ["SH", "OF", "DF", "GK"];
}

function syncPlayerHissatsuSummary(player, role = null) {
  if (!player || !player.moves) return;
  const ord = getRoleCatOrder(role || player.pos || "MF");
  const primary = Array.isArray(player.moves[ord[0]]) ? player.moves[ord[0]] : [];
  const secondary = Array.isArray(player.moves[ord[1]]) ? player.moves[ord[1]] : [];
  const picks = [...primary, ...secondary].filter(Boolean).slice(0, 2);
  if (picks.length === 0) {
    for (const c of ord) {
      const arr = player.moves[c];
      if (Array.isArray(arr) && arr.length > 0) {
        picks.push(arr[0]);
        if (picks.length >= 2) break;
      }
    }
  }
  if (picks.length > 0) {
    player.hissatsu = picks.join(" / ");
  }
}

function addEntryToKnownMoves(player, moveName, cat, source = "innate") {
  if (!player || !moveName) return null;
  const safeCat = TECH_CATS.includes(cat) ? cat : "SH";
  const cleanName = String(moveName).trim();
  if (!cleanName) return null;
  if (!Array.isArray(player.knownMoves)) player.knownMoves = [];
  const key = normalizeTechKey(cleanName);
  const existing = player.knownMoves.find((x) => x && x.cat === safeCat && normalizeTechKey(x.move) === key);
  if (existing) {
    if (getTechEvolutionStage(cleanName) > getTechEvolutionStage(existing.move)) {
      existing.move = cleanName;
    }
    return existing;
  }
  const entry = { move: cleanName, cat: safeCat, source: source || "innate" };
  player.knownMoves.push(entry);
  return entry;
}

function getPlayerEquippedMovesFlat(player, role = null) {
  if (!player || !player.moves) return [];
  const ord = getRoleCatOrder(role || player.pos || "MF");
  const out = [];
  ord.forEach((cat) => {
    const arr = Array.isArray(player.moves[cat]) ? player.moves[cat] : [];
    const items = arr
      .filter(Boolean)
      .map((mv, idx) => ({
        move: mv,
        cat,
        idx,
        spec: getTechniqueSpec(mv, cat, player.element, player)
      }))
      .sort((a, b) => (TECH_TIER_ORDER[a.spec.tier] - TECH_TIER_ORDER[b.spec.tier]) || (b.spec.power - a.spec.power));
    items.forEach((it) => out.push(it));
  });
  return out;
}

function getPlayerReserveMovesFlat(player) {
  if (!player) return [];
  if (!Array.isArray(player.knownMoves)) return [];
  const eqKeys = new Set();
  TECH_CATS.forEach((cat) => {
    const arr = Array.isArray(player.moves?.[cat]) ? player.moves[cat] : [];
    arr.forEach((mv) => {
      if (mv) eqKeys.add(`${cat}::${normalizeTechKey(mv)}`);
    });
  });
  const seen = new Set();
  const res = [];
  player.knownMoves.forEach((entry) => {
    if (!entry || !entry.move) return;
    const cat = TECH_CATS.includes(entry.cat) ? entry.cat : "SH";
    const key = `${cat}::${normalizeTechKey(entry.move)}`;
    if (eqKeys.has(key) || seen.has(key)) return;
    seen.add(key);
    res.push({
      move: entry.move,
      cat,
      source: entry.source || "innate",
      spec: getTechniqueSpec(entry.move, cat, player.element, player)
    });
  });
  res.sort((a, b) => (b.spec.power - a.spec.power) || a.cat.localeCompare(b.cat));
  return res;
}

function getPlayerEnergyCoverage(player, role = null) {
  const eq = getPlayerEquippedMovesFlat(player, role);
  const countsByCat = { SH: 0, OF: 0, DF: 0, GK: 0 };
  let hasLow = false;
  let hasMid = false;
  let hasHigh = false;
  eq.forEach((it) => {
    if (countsByCat[it.cat] !== undefined) countsByCat[it.cat] += 1;
    if (it.spec.tier === "LOW") hasLow = true;
    else if (it.spec.tier === "MID") hasMid = true;
    else if (it.spec.tier === "HIGH") hasHigh = true;
  });
  return {
    hasLow,
    hasMid,
    hasHigh,
    countsByCat,
    totalEquipped: eq.length
  };
}

function ensurePlayerMoveLoadout(player, role = null) {
  if (!player) return player;
  const r = role || player.pos || "MF";
  const ord = getRoleCatOrder(r);
  const primaryCat = ord[0];
  const secondaryCat = ord[1];

  if (!player.moves || typeof player.moves !== "object") {
    player.moves = { SH: [], OF: [], DF: [], GK: [] };
  }
  TECH_CATS.forEach((c) => {
    if (!Array.isArray(player.moves[c])) player.moves[c] = [];
  });
  if (!Array.isArray(player.knownMoves)) {
    player.knownMoves = [];
  }

  // Deduplica e registra todas as técnicas existentes em knownMoves
  const allEquippedCands = [];
  const seenEq = new Set();
  TECH_CATS.forEach((cat) => {
    const cleanArr = [];
    player.moves[cat].forEach((raw) => {
      const mv = String(raw || "").trim();
      if (!mv) return;
      addEntryToKnownMoves(player, mv, cat, "innate");
      const k = `${cat}::${normalizeTechKey(mv)}`;
      if (seenEq.has(k)) {
        const prevIdx = cleanArr.findIndex((x) => normalizeTechKey(x) === normalizeTechKey(mv));
        if (prevIdx >= 0 && getTechEvolutionStage(mv) > getTechEvolutionStage(cleanArr[prevIdx])) {
          cleanArr[prevIdx] = mv;
        }
        return;
      }
      seenEq.add(k);
      cleanArr.push(mv);
      allEquippedCands.push({
        move: mv,
        cat,
        spec: getTechniqueSpec(mv, cat, player.element, player)
      });
    });
    player.moves[cat] = cleanArr;
  });

  // Se estiver dentro do limite (<= 6), só garante summary e sai
  if (allEquippedCands.length <= MAX_EQUIPPED_TECHNIQUES) {
    syncPlayerHissatsuSummary(player, r);
    return player;
  }

  // Seleciona automaticamente as 6 melhores e mais equilibradas (LOW/MID/HIGH + diversidade de categoria)
  const selected = [];
  const selectedKeys = new Set();
  const tryPick = (cand) => {
    if (!cand || selected.length >= MAX_EQUIPPED_TECHNIQUES) return false;
    const k = `${cand.cat}::${normalizeTechKey(cand.move)}`;
    if (selectedKeys.has(k)) return false;
    selectedKeys.add(k);
    selected.push(cand);
    return true;
  };
  const byPowerDesc = (a, b) => (b.spec.power - a.spec.power) || (b.spec.coop - a.spec.coop);

  // 1) Na categoria principal, garante 1 LOW, 1 MID e 1 HIGH se disponíveis
  ["LOW", "MID", "HIGH"].forEach((tier) => {
    const match = allEquippedCands
      .filter((c) => c.cat === primaryCat && c.spec.tier === tier)
      .sort(byPowerDesc)[0];
    if (match) tryPick(match);
  });

  // 2) Se ainda faltar algum tier globalmente, tenta cobrir em qualquer categoria
  ["LOW", "MID", "HIGH"].forEach((tier) => {
    if (selected.some((s) => s.spec.tier === tier)) return;
    const match = allEquippedCands
      .filter((c) => c.spec.tier === tier)
      .sort((a, b) => {
        const ra = ord.indexOf(a.cat);
        const rb = ord.indexOf(b.cat);
        return (ra - rb) || byPowerDesc(a, b);
      })[0];
    if (match) tryPick(match);
  });

  // 3) Garante 1 técnica de categoria secundária (preferindo canBlock se DF/MF)
  const secPool = allEquippedCands
    .filter((c) => c.cat === secondaryCat && !selectedKeys.has(`${c.cat}::${normalizeTechKey(c.move)}`))
    .sort((a, b) => ((b.spec.canBlock ? 1 : 0) - (a.spec.canBlock ? 1 : 0)) || byPowerDesc(a, b));
  if (secPool[0]) tryPick(secPool[0]);

  // 4) Para GK/DF/MF, garante bloqueio ou técnica de outra função útil se houver
  if (selected.length < MAX_EQUIPPED_TECHNIQUES && !selected.some((s) => s.spec.canBlock)) {
    const blkCand = allEquippedCands
      .filter((c) => c.spec.canBlock && !selectedKeys.has(`${c.cat}::${normalizeTechKey(c.move)}`))
      .sort(byPowerDesc)[0];
    if (blkCand) tryPick(blkCand);
  }

  // 5) Prioriza 1 técnica coop (dupla/trio) se existir
  if (selected.length < MAX_EQUIPPED_TECHNIQUES && !selected.some((s) => s.spec.coop >= 2)) {
    const coopCand = allEquippedCands
      .filter((c) => c.spec.coop >= 2 && !selectedKeys.has(`${c.cat}::${normalizeTechKey(c.move)}`))
      .sort(byPowerDesc)[0];
    if (coopCand) tryPick(coopCand);
  }

  // 6) Completa até 6 priorizando diversidade de categoria e maior poder
  while (selected.length < MAX_EQUIPPED_TECHNIQUES) {
    const rem = allEquippedCands.filter((c) => !selectedKeys.has(`${c.cat}::${normalizeTechKey(c.move)}`));
    if (rem.length === 0) break;
    rem.sort((a, b) => {
      const cntA = selected.filter((s) => s.cat === a.cat).length;
      const cntB = selected.filter((s) => s.cat === b.cat).length;
      if (cntA === 0 && cntB > 0) return -1;
      if (cntB === 0 && cntA > 0) return 1;
      const ordA = ord.indexOf(a.cat);
      const ordB = ord.indexOf(b.cat);
      return (b.spec.power - a.spec.power) || (ordA - ordB);
    });
    tryPick(rem[0]);
  }

  // Reconstrói player.moves preservando ordem útil dentro de cada categoria
  const nextMoves = { SH: [], OF: [], DF: [], GK: [] };
  selected.forEach((s) => nextMoves[s.cat].push(s.move));
  TECH_CATS.forEach((c) => {
    nextMoves[c].sort((a, b) => {
      const sa = getTechniqueSpec(a, c, player.element, player);
      const sb = getTechniqueSpec(b, c, player.element, player);
      return (TECH_TIER_ORDER[sa.tier] - TECH_TIER_ORDER[sb.tier]) || (sb.power - sa.power);
    });
  });
  player.moves = nextMoves;
  syncPlayerHissatsuSummary(player, r);
  return player;
}

function pickAutoReplaceCandidate(player, newSpec, role = null) {
  const r = role || player.pos || "MF";
  const primaryCat = getRoleCatOrder(r)[0];
  const eq = getPlayerEquippedMovesFlat(player, r);
  if (eq.length === 0) return null;

  const isOnlyPrimaryLow = (item) =>
    item.cat === primaryCat &&
    item.spec.tier === "LOW" &&
    eq.filter((x) => x.cat === primaryCat && x.spec.tier === "LOW").length <= 1;

  const sortVictim = (a, b) => {
    const aProt = isOnlyPrimaryLow(a) ? 1 : 0;
    const bProt = isOnlyPrimaryLow(b) ? 1 : 0;
    if (aProt !== bProt) return aProt - bProt;
    if (a.spec.power !== b.spec.power) return a.spec.power - b.spec.power;
    return (a.spec.coop || 1) - (b.spec.coop || 1);
  };

  // 1) Mesma categoria e mesma faixa de energia -> troca pela mais fraca
  const sameCatSameTier = eq.filter((x) => x.cat === newSpec.cat && x.spec.tier === newSpec.tier);
  if (sameCatSameTier.length > 0) {
    return sameCatSameTier.sort(sortVictim)[0];
  }

  // 2) Mesma categoria com >= 2 técnicas -> troca pela mais redundante (protegendo a única LOW principal)
  const sameCat = eq.filter((x) => x.cat === newSpec.cat);
  if (sameCat.length >= 2) {
    return sameCat.sort(sortVictim)[0];
  }

  // 3) Qualquer categoria não-principal com >= 2 técnicas
  const catCounts = { SH: 0, OF: 0, DF: 0, GK: 0 };
  eq.forEach((x) => { catCounts[x.cat] = (catCounts[x.cat] || 0) + 1; });
  const crowdedNonPrimary = eq.filter((x) => x.cat !== primaryCat && catCounts[x.cat] >= 2);
  if (crowdedNonPrimary.length > 0) {
    return crowdedNonPrimary.sort(sortVictim)[0];
  }

  // 4) Qualquer categoria com >= 2 técnicas (evitando remover única LOW principal)
  const crowdedAny = eq.filter((x) => catCounts[x.cat] >= 2);
  if (crowdedAny.length > 0) {
    return crowdedAny.sort(sortVictim)[0];
  }

  // 5) Fallback: menor poder (protegendo única LOW principal)
  return eq.slice().sort(sortVictim)[0];
}

function learnPlayerMove(player, moveName, cat, opts = {}) {
  if (!player || !moveName) {
    return { added: false, alreadyKnown: false, equipped: false, replacedMove: null, replacedCat: null };
  }
  const role = opts.role || player.pos || "MF";
  const safeCat = TECH_CATS.includes(cat) ? cat : getRoleCatOrder(role)[0];
  const cleanMove = String(moveName).trim();
  if (!cleanMove) {
    return { added: false, alreadyKnown: false, equipped: false, replacedMove: null, replacedCat: null };
  }
  ensurePlayerMoveLoadout(player, role);

  const key = normalizeTechKey(cleanMove);
  const newEvo = getTechEvolutionStage(cleanMove);
  const eqArr = player.moves[safeCat];
  const eqIdx = eqArr.findIndex((m) => normalizeTechKey(m) === key);

  // Registra parceiros coop se informados
  if (Array.isArray(opts.partnerIds) && opts.partnerIds.length > 0) {
    if (!Array.isArray(player.learnedCoopMoves)) player.learnedCoopMoves = [];
    const existingCoop = player.learnedCoopMoves.find((x) => normalizeTechKey(x?.move) === key);
    if (!existingCoop) {
      player.learnedCoopMoves.push({
        move: cleanMove,
        cat: safeCat,
        tier: opts.coopTier || (opts.partnerIds.length >= 2 ? "TRIO" : "DUO"),
        partnerIds: opts.partnerIds.map(String),
        partnerNames: Array.isArray(opts.partnerNames) ? [...opts.partnerNames] : []
      });
    } else if (!Array.isArray(existingCoop.partnerIds) || existingCoop.partnerIds.length === 0) {
      existingCoop.partnerIds = opts.partnerIds.map(String);
      existingCoop.partnerNames = Array.isArray(opts.partnerNames) ? [...opts.partnerNames] : [];
    }
  }

  // Já está equipada?
  if (eqIdx >= 0) {
    const oldMove = eqArr[eqIdx];
    if (newEvo > getTechEvolutionStage(oldMove)) {
      eqArr[eqIdx] = cleanMove;
      addEntryToKnownMoves(player, cleanMove, safeCat, opts.source || "innate");
      syncPlayerHissatsuSummary(player, role);
      return { added: false, upgraded: true, alreadyKnown: true, equipped: true, move: cleanMove, cat: safeCat, replacedMove: oldMove, replacedCat: safeCat };
    }
    addEntryToKnownMoves(player, oldMove, safeCat, opts.source || "innate");
    return { added: false, alreadyKnown: true, equipped: true, move: oldMove, cat: safeCat, replacedMove: null, replacedCat: null };
  }

  // Já está na reserva?
  const inReserve = (player.knownMoves || []).find((x) => x && x.cat === safeCat && normalizeTechKey(x.move) === key);
  if (inReserve && !opts.forceEquip) {
    if (newEvo > getTechEvolutionStage(inReserve.move)) {
      inReserve.move = cleanMove;
    }
    return { added: false, alreadyKnown: true, equipped: false, move: inReserve.move, cat: safeCat, replacedMove: null, replacedCat: null };
  }

  addEntryToKnownMoves(player, cleanMove, safeCat, opts.source || "learned");

  const eqFlat = getPlayerEquippedMovesFlat(player, role);
  const newSpec = getTechniqueSpec(cleanMove, safeCat, player.element, player);
  let replacedMove = null;
  let replacedCat = null;

  if (eqFlat.length >= MAX_EQUIPPED_TECHNIQUES) {
    const victim = pickAutoReplaceCandidate(player, newSpec, role);
    if (victim) {
      const vArr = player.moves[victim.cat];
      const vIdx = vArr.findIndex((m) => m === victim.move || normalizeTechKey(m) === normalizeTechKey(victim.move));
      if (vIdx >= 0) {
        addEntryToKnownMoves(player, vArr[vIdx], victim.cat, "innate");
        vArr.splice(vIdx, 1);
        replacedMove = victim.move;
        replacedCat = victim.cat;
      }
    }
  }

  if (opts.front) eqArr.unshift(cleanMove);
  else eqArr.push(cleanMove);

  syncPlayerHissatsuSummary(player, role);
  return {
    added: true,
    alreadyKnown: Boolean(inReserve),
    equipped: true,
    move: cleanMove,
    cat: safeCat,
    replacedMove,
    replacedCat
  };
}

function swapPlayerEquippedMove(player, eqCat, eqMove, resCat, resMove, role = null) {
  if (!player || !eqMove || !resMove) return { ok: false, reason: "Dados inválidos" };
  const r = role || player.pos || "MF";
  ensurePlayerMoveLoadout(player, r);
  const safeEqCat = TECH_CATS.includes(eqCat) ? eqCat : null;
  const safeResCat = TECH_CATS.includes(resCat) ? resCat : null;
  if (!safeEqCat || !safeResCat) return { ok: false, reason: "Categoria inválida" };

  const eqArr = player.moves[safeEqCat];
  const eqIdx = eqArr.findIndex((m) => m === eqMove || normalizeTechKey(m) === normalizeTechKey(eqMove));
  if (eqIdx < 0) return { ok: false, reason: "Técnica equipada não encontrada" };

  const resKey = normalizeTechKey(resMove);
  const resEntry = (player.knownMoves || []).find((x) => x && x.cat === safeResCat && normalizeTechKey(x.move) === resKey);
  if (!resEntry) return { ok: false, reason: "Técnica da reserva não encontrada" };

  const alreadyEquippedRes = player.moves[safeResCat].some((m) => normalizeTechKey(m) === resKey);
  if (alreadyEquippedRes) return { ok: false, reason: "Essa técnica já está equipada" };

  const removedName = eqArr[eqIdx];
  addEntryToKnownMoves(player, removedName, safeEqCat, "innate");
  eqArr.splice(eqIdx, 1);
  player.moves[safeResCat].push(resEntry.move);
  syncPlayerHissatsuSummary(player, r);
  return { ok: true, equippedMove: resEntry.move, equippedCat: safeResCat, unequippedMove: removedName, unequippedCat: safeEqCat };
}

function equipReserveMove(player, resCat, resMove, role = null) {
  if (!player || !resMove) return { ok: false, reason: "Dados inválidos" };
  const r = role || player.pos || "MF";
  ensurePlayerMoveLoadout(player, r);
  const safeResCat = TECH_CATS.includes(resCat) ? resCat : null;
  if (!safeResCat) return { ok: false, reason: "Categoria inválida" };

  const eqCount = getPlayerEquippedMovesFlat(player, r).length;
  if (eqCount >= MAX_EQUIPPED_TECHNIQUES) {
    return { ok: false, reason: "Limite de 6 técnicas atingido" };
  }
  const resKey = normalizeTechKey(resMove);
  const resEntry = (player.knownMoves || []).find((x) => x && x.cat === safeResCat && normalizeTechKey(x.move) === resKey);
  if (!resEntry) return { ok: false, reason: "Técnica não encontrada na reserva" };
  if (player.moves[safeResCat].some((m) => normalizeTechKey(m) === resKey)) {
    return { ok: false, reason: "Já equipada" };
  }
  player.moves[safeResCat].push(resEntry.move);
  syncPlayerHissatsuSummary(player, r);
  return { ok: true, equippedMove: resEntry.move, equippedCat: safeResCat };
}

function unequipPlayerMove(player, eqCat, eqMove, role = null) {
  if (!player || !eqMove) return { ok: false, reason: "Dados inválidos" };
  const r = role || player.pos || "MF";
  ensurePlayerMoveLoadout(player, r);
  const safeEqCat = TECH_CATS.includes(eqCat) ? eqCat : null;
  if (!safeEqCat) return { ok: false, reason: "Categoria inválida" };
  const eqCount = getPlayerEquippedMovesFlat(player, r).length;
  if (eqCount <= 1) return { ok: false, reason: "Mantenha ao menos 1 técnica equipada" };
  const eqArr = player.moves[safeEqCat];
  const eqIdx = eqArr.findIndex((m) => m === eqMove || normalizeTechKey(m) === normalizeTechKey(eqMove));
  if (eqIdx < 0) return { ok: false, reason: "Técnica não encontrada" };
  const removed = eqArr[eqIdx];
  addEntryToKnownMoves(player, removed, safeEqCat, "innate");
  eqArr.splice(eqIdx, 1);
  syncPlayerHissatsuSummary(player, r);
  return { ok: true, unequippedMove: removed, unequippedCat: safeEqCat };
}

function getNodeShotBlockMove(node) {
  const isStory = typeof isStoryBrasfootEnergyActive === "function" ? isStoryBrasfootEnergyActive() : true;
  const th = typeof getStaminaBandThresholds === "function"
    ? getStaminaBandThresholds()
    : { green: 60, red: 30, exhausted: 14 };
  const stamina = node?.stamina ?? 0;
  const exMin = typeof th.exhausted === "number" ? th.exhausted : (isStory ? 14 : 22);
  if (stamina < exMin) return null;
  const dfList = node?.player?.moves?.DF || [];
  if (!Array.isArray(dfList) || dfList.length === 0) return null;

  const eligible = dfList
    .map((m) => ({ move: m, spec: getTechniqueSpec(m, "DF", node?.player?.element, node?.player) }))
    .filter((e) => {
      if (!e.spec.canBlock) return false;
      if (e.spec.tier === "HIGH") return stamina >= th.green;
      if (e.spec.tier === "MID") return stamina >= th.red;
      return stamina >= exMin;
    });

  if (eligible.length === 0) return null;
  // Prefere bloqueios mais fortes se tiver fôlego verde, senão mais econômicos
  eligible.sort((a, b) => (b.spec.power - a.spec.power));
  const picked = stamina >= th.green
    ? eligible[0]
    : eligible[eligible.length - 1];
  const allowScalable = !(typeof isStoryMode === "function" && isStoryMode());
  const masteryLvl = (node?.side === "user" && allowScalable) ? (state.tournament?.prepBonuses?.hissatsuMasteryLvl || 0) : 0;
  const masteryBonus = [0, 0.6, 1.2, 1.8][masteryLvl] || 0;
  return {
    move: picked.move,
    spec: picked.spec,
    isHeavy: picked.spec.tier === "HIGH",
    exhausted: false,
    gatedReason: null,
    cost: getEffectiveTechMatchCost(picked.spec, isStory),
    duelBonus: getTechniqueDuelBonus(picked.spec) + masteryBonus
  };
}

// ============================================================================
// ESTATÍSTICAS PERSISTENTES DE CARREIRA & TEMPORADAS DO JOGADOR
// ============================================================================

function ensurePlayerCareerStats(player) {
  if (!player) return null;
  if (!player.careerStats || typeof player.careerStats !== "object") {
    player.careerStats = {
      matches: 0,
      goals: 0,
      assists: 0,
      saves: 0,
      cleanSheets: 0,
      goalsConceded: 0,
      steals: 0,
      blocks: 0,
      dribblesOk: 0,
      yellowCards: 0,
      redCards: 0,
      fouls: 0,
      ratingSum: 0,
      avgRating: 0,
      bestRating: 0,
      mvps: 0,
      seasons: []
    };
  }
  const cs = player.careerStats;
  ["matches", "goals", "assists", "saves", "cleanSheets", "goalsConceded", "steals", "blocks", "dribblesOk", "yellowCards", "redCards", "fouls", "ratingSum", "avgRating", "bestRating", "mvps"].forEach((k) => {
    cs[k] = Number(cs[k]) || 0;
  });
  if (!Array.isArray(cs.seasons)) cs.seasons = [];
  return cs;
}

function getOrCreateCareerSeasonEntry(cs, year, division, label) {
  const safeYear = Math.max(1, Number(year) || 1);
  const safeDiv = String(division || "TOURNAMENT");
  let row = cs.seasons.find((s) => s && Number(s.year) === safeYear && String(s.division || "") === safeDiv);
  if (!row) {
    row = {
      year: safeYear,
      division: safeDiv,
      label: label || (safeDiv === "SERIE_B" ? `Ano ${safeYear} · Série B` : safeDiv === "SERIE_A" ? `Ano ${safeYear} · Série A` : `Torneio Relâmpago`),
      matches: 0,
      goals: 0,
      assists: 0,
      saves: 0,
      cleanSheets: 0,
      goalsConceded: 0,
      steals: 0,
      blocks: 0,
      dribblesOk: 0,
      yellowCards: 0,
      redCards: 0,
      fouls: 0,
      ratingSum: 0,
      avgRating: 0,
      bestRating: 0,
      mvps: 0
    };
    cs.seasons.push(row);
    cs.seasons.sort((a, b) => (a.year - b.year) || String(a.division).localeCompare(String(b.division)));
  }
  return row;
}

function recordPlayerCareerMatchStats(st) {
  if (!st || st.isGoldenGoal5v5 || st.isStoryFriendly || st._careerStatsRecorded) return;
  st._careerStatsRecorded = true;

  const isStory = typeof isStoryMode === "function" && isStoryMode() && state.storyRun;
  const year = isStory ? Math.max(1, Number(state.storyRun.seasonNumber) || 1) : 1;
  const division = isStory ? (state.storyRun.division === "SERIE_B" ? "SERIE_B" : "SERIE_A") : "TOURNAMENT";
  const label = isStory
    ? `Ano ${year} · ${division === "SERIE_B" ? "Série B" : "Série A"}`
    : "Torneio Relâmpago";

  const pStats = st.pitch?.stats?.playerStats || {};
  const entries = Object.values(pStats).filter(Boolean);
  if (entries.length === 0) return;

  const rosterById = new Map();
  const rosterByName = new Map();
  const reg = (pl) => {
    if (!pl) return;
    if (pl.id != null) rosterById.set(String(pl.id), pl);
    if (pl.name) rosterByName.set(String(pl.name).toLowerCase(), pl);
  };
  Object.values(state.squad || {}).forEach(reg);
  (state.storyRun?.bench || []).forEach(reg);
  (st.storySubbedOut || []).forEach((e) => reg(e?.player));

  const gkSavesFallback = Number(st.pitch?.stats?.userSaves) || 0;
  const uGF = Number(st.userScore) || 0;
  const uGA = Number(st.oppScore) || 0;
  const computed = [];
  const seen = new Set();

  entries.forEach((ps) => {
    const dedup = ps.id != null ? String(ps.id) : `${ps.slotId || ""}:${ps.name || ""}`;
    if (seen.has(dedup)) return;
    const p = (ps.id != null && rosterById.get(String(ps.id)))
      || (ps.name && rosterByName.get(String(ps.name).toLowerCase()))
      || (ps.slotId ? state.squad?.[ps.slotId] : null);
    if (!p) return;
    seen.add(dedup);

    const role = ps.role || p.pos || "MF";
    const saves = role === "GK" ? Math.max(ps.saves || 0, gkSavesFallback) : (ps.saves || 0);
    const rating = typeof computePlayerMatchRating === "function"
      ? computePlayerMatchRating({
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
        })
      : 6.5;
    computed.push({ p, ps, role, saves, rating });
  });

  if (computed.length === 0) return;
  let topRating = -1;
  computed.forEach((c) => { if (c.rating > topRating) topRating = c.rating; });
  const mvpMarked = { done: false };

  computed.forEach(({ p, ps, role, saves, rating }) => {
    const cs = ensurePlayerCareerStats(p);
    const sRow = getOrCreateCareerSeasonEntry(cs, year, division, label);
    const isMvp = !mvpMarked.done && rating === topRating && rating >= 6.0;
    if (isMvp) mvpMarked.done = true;

    const addTo = (obj) => {
      obj.matches += 1;
      obj.goals += Number(ps.goals) || 0;
      obj.assists += Number(ps.assists) || 0;
      obj.saves += Number(saves) || 0;
      if (role === "GK") {
        if (uGA === 0) obj.cleanSheets += 1;
        obj.goalsConceded += uGA;
      }
      obj.steals += Number(ps.steals) || 0;
      obj.blocks += Number(ps.blocks) || 0;
      obj.dribblesOk += Number(ps.dribblesOk) || 0;
      obj.yellowCards += Number(ps.yellowCards) || 0;
      obj.redCards += Number(ps.redCards) || 0;
      obj.fouls += Number(ps.fouls) || 0;
      obj.ratingSum = Number(((Number(obj.ratingSum) || 0) + rating).toFixed(2));
      obj.avgRating = Number((obj.ratingSum / Math.max(1, obj.matches)).toFixed(2));
      obj.bestRating = Math.max(Number(obj.bestRating) || 0, rating);
      if (isMvp) obj.mvps += 1;
    };
    addTo(cs);
    addTo(sRow);
  });
}

function hydrateLegacyPlayerCareerStats(player) {
  if (!player) return null;
  const cs = ensurePlayerCareerStats(player);
  if (cs.matches > 0) return cs;
  const sr = typeof state !== "undefined" ? state.storyRun : null;
  if (!sr) return cs;

  const pid = player.id != null ? String(player.id) : null;
  if (!pid) return cs;

  const sources = [
    sr.league?.playerStats?.[pid],
    sr.cup?.playerStats?.[pid]
  ].filter((x) => x && (Number(x.matches) || 0) > 0);
  if (sources.length === 0) return cs;

  const year = Math.max(1, Number(sr.seasonNumber) || 1);
  const division = sr.division === "SERIE_B" ? "SERIE_B" : "SERIE_A";
  const label = `Ano ${year} · ${division === "SERIE_B" ? "Série B" : "Série A"}`;
  const sRow = getOrCreateCareerSeasonEntry(cs, year, division, label);

  sources.forEach((src) => {
    const addFrom = (obj) => {
      obj.matches += Number(src.matches) || 0;
      obj.goals += Number(src.goals) || 0;
      obj.assists += Number(src.assists) || 0;
      obj.saves += Number(src.saves) || 0;
      obj.cleanSheets += Number(src.cleanSheets) || 0;
      obj.goalsConceded += Number(src.goalsConceded) || 0;
      obj.steals += Number(src.steals) || 0;
      obj.blocks += Number(src.blocks) || 0;
      obj.yellowCards += Number(src.yellowCards) || 0;
      obj.redCards += Number(src.redCards) || 0;
      obj.fouls += Number(src.fouls) || 0;
      const rSum = Number(src.ratingSum) || ((Number(src.avgRating) || 0) * (Number(src.matches) || 0));
      obj.ratingSum = Number((obj.ratingSum + rSum).toFixed(2));
      obj.avgRating = Number((obj.ratingSum / Math.max(1, obj.matches)).toFixed(2));
      obj.bestRating = Math.max(obj.bestRating || 0, Number(src.bestRating) || 0);
    };
    addFrom(cs);
    addFrom(sRow);
  });
  return cs;
}
