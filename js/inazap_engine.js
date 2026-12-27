// Motor dinâmico de personalidades, falas brasileiras e reações vivas para o InaZap (Teste Beta)
(function () {
  // Regras específicas (nomes completos / casos ambíguos) são checadas primeiro com word-boundary só em name + fullName (NUNCA em actor.id!)
  const CANONICAL_SPECIFIC_RULES = [
    { voice: "HEART_TEAM", patterns: ["mark kruger", "mark krueger"] },
    { voice: "HOTHEAD", patterns: ["fubuki atsuya", "atsuya fubuki"] },
    { voice: "HEART_TEAM", patterns: ["fubuki shirou", "shirou fubuki", "shiro fubuki"] },
    { voice: "TACTICIAN", patterns: ["kiyama tatsuya", "tatsuya kiyama", "kiyama hiroto", "hiroto kiyama"] },
    { voice: "HOTHEAD", patterns: ["hiroto kira", "kira hiroto", "ryouhei haizaki"] },
    { voice: "HEART_TEAM", patterns: ["kageyama hikaru"] },
    { voice: "DIVINE_PRIDE", patterns: ["yurika beor"] },
    { voice: "CAPTAIN_FIRE", patterns: ["mac robingo"] },
    { voice: "STOIC_WALL", patterns: ["falcao da silva", "falco da silva", "gigi blasi"] }
  ];

  const CANONICAL_VOICE_RULES = [
    // CAPTAIN_FIRE: apaixonado, pilha alta, chama a galera pro campo
    { voice: "CAPTAIN_FIRE", patterns: ["endou", "endo", "tenma", "asuto", "inamori", "rococo", "fidio", "sangoku", "shinsuke", "taiyou", "michinari", "ronijo"] },
    // COLD_ACE: seco, poucas palavras, direto e letal
    { voice: "COLD_ACE", patterns: ["gouenji", "goenji", "tsurugi", "gazel", "suzuno", "shadow", "yukimura"] },
    // TACTICIAN: cerebral, leitura limpa de campo e espaço
    { voice: "TACTICIAN", patterns: ["kidou", "kido", "shindou", "nosaka", "ichihoshi", "froy", "nakata", "clario", "mizukamiya", "alpha", "otomura", "gran", "choi", "okuiri"] },
    // HOTHEAD: esquentado, competitivo, fala na lata
    { voice: "HOTHEAD", patterns: ["someoka", "burn", "nagumo", "desarm", "saginuma", "atsuya", "haizaki", "baddap", "drago", "mukata", "senguuji", "nishiki", "ibuki", "sakuma", "kurama", "kozoumaru", "kusaka", "grent"] },
    // REBEL_TROLL: provocador, irônico, ri de treta e mete lenha com humor
    { voice: "REBEL_TROLL", patterns: ["fudou", "kariya", "kogure", "beta", "gamma", "zanark", "saru", "ulvida", "reina", "matatagi", "ozrock", "medusa", "zanakurou", "mistre"] },
    // DIVINE_PRIDE: confiante, teatral, elegante, se acha acima da média
    { voice: "DIVINE_PRIDE", patterns: ["aphrodi", "afuro", "hakuryuu", "edgar", "poseidon", "apollon", "artemis", "alvega", "xeno", "minamisawa", "yurika", "phobos", "dante"] },
    // CHILL_JOKER: resenha, comida, zoeira, quebra o gelo, fala leve
    { voice: "CHILL_JOKER", patterns: ["tsunami", "kabeyama", "max", "matsuno", "megane", "kurimatsu", "shishido", "tamagorou", "golem", "hamano", "amagi", "kinako", "torb", "dylan", "goujin", "kurumada", "angelo"] },
    // STOIC_WALL: guardião firme, protetor da defesa/gol, seguro
    { voice: "STOIC_WALL", patterns: ["genda", "tobitaka", "hijikata", "domon", "sugimori", "nero", "teles", "nishikage", "blasi", "tetsukado", "zagomel"] },
    // SPEED_SPARK: elétrico, fala rápido, foca em velocidade e contra-ataque
    { voice: "SPEED_SPARK", patterns: ["kazemaru", "toramaru", "midorikawa", "reize", "hiura", "kirina", "shourin", "nae", "mansaku", "hayami", "kirigakure", "arata"] },
    // HEART_TEAM: parceiro leal, equilibrado, acolhedor no grupo
    { voice: "HEART_TEAM", patterns: ["handa", "jin", "tachimukai", "fei", "norika", "ichinose", "kirino", "fubuki", "kurosaki", "mahoro", "ponko", "konoha", "sakura", "minaho", "manabe", "sakanoue", "shuu", "nishigaki", "hiyori"] }
  ];

  const VOICE_META = {
    CAPTAIN_FIRE: { label: "Alma do Time", laughs: ["haha", "kkk"], slang: "bora", intensity: 3 },
    COLD_ACE: { label: "Frio e Direto", laughs: ["tsc", "hm"], slang: "foco", intensity: 1 },
    TACTICIAN: { label: "Cabeça Fria", laughs: ["haha"], slang: "espaço", intensity: 2 },
    HOTHEAD: { label: "Sangue Quente", laughs: ["aham", "pff"], slang: "bora logo", intensity: 3 },
    REBEL_TROLL: { label: "Provocador", laughs: ["kkk", "kkkk"], slang: "quero só ver", intensity: 2 },
    DIVINE_PRIDE: { label: "Estrela", laughs: ["hmph", "haha"], slang: "perfeito", intensity: 2 },
    CHILL_JOKER: { label: "Resenha", laughs: ["kkk", "rs", "kkkk"], slang: "relaxa", intensity: 2 },
    STOIC_WALL: { label: "Muralha", laughs: ["haha"], slang: "garantido", intensity: 2 },
    SPEED_SPARK: { label: "Veloz", laughs: ["haha", "kkk"], slang: "partiu", intensity: 3 },
    HEART_TEAM: { label: "Parceiro", laughs: ["haha", "kk"], slang: "tmj", intensity: 2 }
  };

  const GIVEN_NAME_ICONIC_SET = new Set([
    "tenma", "fei", "shinsuke", "kinako", "zanark", "toramaru", "asuto", "taiyou",
    "mark", "dylan", "drago", "baddap", "froy", "clario", "norika", "aphrodi",
    "hiroto", "tatsuya", "atsuya", "hikaru", "mitsuru", "ryugel", "gandares",
    "yurika", "falcao", "falco", "ronijo", "shuu", "beta", "gamma", "alpha",
    "saru", "gran", "burn", "gazel", "mac", "gigi", "angelo", "edgar", "dante",
    "leone", "diego", "ulvida", "bellatrix", "pandora", "medusa", "hilary",
    "meia", "giris", "phobos", "nae", "sakura", "konoha", "touko", "rika",
    "clara", "reina", "terumi", "yamato", "nakata"
  ]);

  const FEMALE_NAME_TOKENS = new Set([
    "kinako", "touko", "rika", "beta", "ulvida", "reina", "norika", "sakura",
    "konoha", "nae", "yurika", "clara", "medusa", "bellatrix", "pandora",
    "hilary", "meia", "natsumi", "haruna", "aki", "otonashi", "aoi", "midori",
    "akane", "anna", "fuyuka", "goldie", "tori", "sue", "skie", "jade", "rosie",
    "celia", "silvia", "nelly", "rean", "saggy", "kii", "iccy", "aurelia",
    "bell", "angie", "mako", "kako", "otome", "yuka", "otoha", "karen", "lisa",
    "stella", "iris", "luna", "mila", "sofi", "sofia", "bella", "michele"
  ]);

  const FEMALE_PAIR_NAMES = new Set(["ulvida", "bellatrix", "reina yagami", "yagami reina", "goldie", "nanobana kinako", "kinako nanobana"]);

  function normNameKey(raw) {
    return String(raw || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9 ]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function hasWordMatch(hay, pat) {
    const pNorm = normNameKey(pat);
    if (!pNorm) return false;
    const esc = pNorm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`(?:^| )${esc}(?: |$)`).test(hay);
  }

  function hashActorSeed(str) {
    let h = 2166136261;
    const s = String(str || "actor");
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return Math.abs(h);
  }

  function shortFirstName(actorOrName) {
    const raw = typeof actorOrName === "string" ? actorOrName : (actorOrName?.name || "");
    const clean = String(raw || "")
      .trim()
      .replace(/\s*\([^)]*\)/g, "")
      .replace(/['"`]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    const parts = clean.split(/\s+/).filter(Boolean);
    if (parts.length === 0) return "parceiro";
    if (parts.length === 1) return parts[0];
    const firstLow = normNameKey(parts[0]);
    const fullLow = normNameKey(clean);
    if (fullLow.includes("aphrodi")) return "Aphrodi";
    if (fullLow.includes("mac robingo") || fullLow.includes("ronijo")) return "Ronijo";
    if (fullLow.includes("falcao") || fullLow.includes("falco da silva")) return "Falcão";
    if (GIVEN_NAME_ICONIC_SET.has(firstLow)) return parts[0];
    const lastPart = parts[parts.length - 1];
    if (lastPart.length >= 4 && !/^(da|de|do|dos|das|silva|junior|jr|beor)$/i.test(lastPart)) {
      return lastPart;
    }
    return parts[0];
  }

  function getPlayerGrammaticalGender(actorOrName) {
    if (!actorOrName) return "m";
    if (typeof actorOrName === "object" && (actorOrName.gender === "F" || actorOrName.gender === "f")) return "f";
    const raw = typeof actorOrName === "string"
      ? actorOrName
      : `${actorOrName.name || ""} ${actorOrName.fullName || ""}`;
    const norm = normNameKey(raw);
    if (!norm) return "m";
    if (FEMALE_PAIR_NAMES.has(norm)) return "f";
    const tokens = norm.split(/\s+/);
    for (let i = 0; i < tokens.length; i++) {
      if (FEMALE_NAME_TOKENS.has(tokens[i])) return "f";
    }
    return "m";
  }

  function playerArt(actorOrName, prep = "") {
    const f = getPlayerGrammaticalGender(actorOrName) === "f";
    if (prep === "de") return f ? "da" : "do";
    if (prep === "em") return f ? "na" : "no";
    if (prep === "para") return f ? "pra" : "pro";
    if (prep === "a") return f ? "à" : "ao";
    if (prep === "por") return f ? "pela" : "pelo";
    return f ? "a" : "o";
  }

  function playerPron(actorOrName) {
    return getPlayerGrammaticalGender(actorOrName) === "f" ? "ela" : "ele";
  }

  function cleanSpokenClubName(rawName) {
    return String(rawName || "Adversário")
      .replace(/\s*\([^)]*\)/g, "")
      .replace(/\s{2,}/g, " ")
      .trim() || "Adversário";
  }

  function formatClubGrammarPT(rawName) {
    const raw = cleanSpokenClubName(rawName);
    if (/^(o\s+)?pr[óo]ximo\s+advers[áa]rio$/i.test(raw) || /^(o\s+)?advers[áa]rio$/i.test(raw)) {
      const stem = raw.replace(/^o\s+/i, "");
      return {
        raw: stem, plural: false,
        subj: `o ${stem}`, Subj: `O ${stem}`,
        de: `do ${stem}`, em: `no ${stem}`,
        contra: `contra o ${stem}`, para: `pro ${stem}`, pra: `pro ${stem}`, por: `pelo ${stem}`, com: `com o ${stem}`
      };
    }
    if (/^(o\s+)?rival$/i.test(raw)) {
      return {
        raw: "rival", plural: false,
        subj: "o rival", Subj: "O rival",
        de: "do rival", em: "no rival",
        contra: "contra o rival", para: "pro rival", pra: "pro rival", por: "pelo rival", com: "com o rival"
      };
    }
    const leadPlMasc = raw.match(/^Os\s+(.+)$/i);
    if (leadPlMasc) {
      const stem = leadPlMasc[1].trim();
      return {
        raw, plural: true,
        subj: `os ${stem}`, Subj: `Os ${stem}`,
        de: `dos ${stem}`, em: `nos ${stem}`,
        contra: `contra os ${stem}`, para: `pros ${stem}`, pra: `pros ${stem}`, por: `pelos ${stem}`, com: `com os ${stem}`
      };
    }
    const leadPlFem = raw.match(/^As\s+(.+)$/i);
    if (leadPlFem) {
      const stem = leadPlFem[1].trim();
      return {
        raw, plural: true,
        subj: `as ${stem}`, Subj: `As ${stem}`,
        de: `das ${stem}`, em: `nas ${stem}`,
        contra: `contra as ${stem}`, para: `pras ${stem}`, pra: `pras ${stem}`, por: `pelas ${stem}`, com: `com as ${stem}`
      };
    }
    const leadSingFem = raw.match(/^A\s+(.+)$/i);
    if (leadSingFem) {
      const stem = leadSingFem[1].trim();
      return {
        raw, plural: false,
        subj: `a ${stem}`, Subj: `A ${stem}`,
        de: `da ${stem}`, em: `na ${stem}`,
        contra: `contra a ${stem}`, para: `pra ${stem}`, pra: `pra ${stem}`, por: `pela ${stem}`, com: `com a ${stem}`
      };
    }
    const leadSingMasc = raw.match(/^O\s+(.+)$/i);
    if (leadSingMasc) {
      const stem = leadSingMasc[1].trim();
      return {
        raw, plural: false,
        subj: `o ${stem}`, Subj: `O ${stem}`,
        de: `do ${stem}`, em: `no ${stem}`,
        contra: `contra o ${stem}`, para: `pro ${stem}`, pra: `pro ${stem}`, por: `pelo ${stem}`, com: `com o ${stem}`
      };
    }
    if (/^(Imperadores|Cavaleiros|Knights|Reis|Gigantes|Dragões|Lobos)\b/i.test(raw)) {
      return {
        raw, plural: true,
        subj: `os ${raw}`, Subj: `Os ${raw}`,
        de: `dos ${raw}`, em: `nos ${raw}`,
        contra: `contra os ${raw}`, para: `pros ${raw}`, pra: `pros ${raw}`, por: `pelos ${raw}`, com: `com os ${raw}`
      };
    }
    if (/^(Academia|Tempestade|Frota|Seleção|Escola|Tropa|Ordem|Equipe|Turma|Aliança|Guarda)\b/i.test(raw) || /^Raimon\b/i.test(raw)) {
      return {
        raw, plural: false,
        subj: `a ${raw}`, Subj: `A ${raw}`,
        de: `da ${raw}`, em: `na ${raw}`,
        contra: `contra a ${raw}`, para: `pra ${raw}`, pra: `pra ${raw}`, por: `pela ${raw}`, com: `com a ${raw}`
      };
    }
    if (/^(Colégio|Instituto|Claustro|Monte|Domínio|Protocolo|Clube|Time|Esquadrão|Unicórnio|Dragão|Pó|Caos|Super Onze|The Empire|Império|Dream Team|Nosso Clube|Zero)\b/i.test(raw)) {
      return {
        raw, plural: false,
        subj: `o ${raw}`, Subj: `O ${raw}`,
        de: `do ${raw}`, em: `no ${raw}`,
        contra: `contra o ${raw}`, para: `pro ${raw}`, pra: `pro ${raw}`, por: `pelo ${raw}`, com: `com o ${raw}`
      };
    }
    return {
      raw, plural: false,
      subj: raw, Subj: raw,
      de: `de ${raw}`, em: `em ${raw}`,
      contra: `contra ${raw}`, para: `pra ${raw}`, pra: `pra ${raw}`, por: `por ${raw}`, com: `com ${raw}`
    };
  }

  function resolveInazumaPersona(actor) {
    if (!actor) return { voice: "HEART_TEAM", meta: VOICE_META.HEART_TEAM, isCanonical: false };
    if (actor._personaVoice && VOICE_META[actor._personaVoice] && actor._personaIsCanonical !== undefined) {
      return { voice: actor._personaVoice, meta: VOICE_META[actor._personaVoice], isCanonical: Boolean(actor._personaIsCanonical) };
    }
    // Nunca inclui actor.id (evita que prefixes de time como seidouzan_/firedragon_/thekingdom_ sequestrem elencos inteiros)
    const haystack = normNameKey(`${actor.name || ""} ${actor.fullName || ""}`);
    for (let i = 0; i < CANONICAL_SPECIFIC_RULES.length; i++) {
      const rule = CANONICAL_SPECIFIC_RULES[i];
      if (rule.patterns.some((pat) => hasWordMatch(haystack, pat))) {
        actor._personaVoice = rule.voice;
        actor._personaIsCanonical = true;
        return { voice: rule.voice, meta: VOICE_META[rule.voice], isCanonical: true };
      }
    }
    for (let i = 0; i < CANONICAL_VOICE_RULES.length; i++) {
      const rule = CANONICAL_VOICE_RULES[i];
      if (rule.patterns.some((pat) => hasWordMatch(haystack, pat))) {
        actor._personaVoice = rule.voice;
        actor._personaIsCanonical = true;
        return { voice: rule.voice, meta: VOICE_META[rule.voice], isCanonical: true };
      }
    }

    // Fallback determinístico equilibrado por arquétipo/posição/hash único
    let fallbackVoice = "HEART_TEAM";
    const arch = String(actor.archetype || "");
    const role = String(actor.role || actor.pos || "").toUpperCase();
    const el = String(actor.element || "");
    const h = hashActorSeed(actor.id || actor.name);
    if (actor.isCaptain) {
      fallbackVoice = ["CAPTAIN_FIRE", "TACTICIAN", "STOIC_WALL", "HOTHEAD"][h % 4];
    } else if (arch === "WARRIOR") {
      fallbackVoice = ["CAPTAIN_FIRE", "HOTHEAD", "STOIC_WALL"][h % 3];
    } else if (arch === "EGO_STRIKER") {
      fallbackVoice = el === "Vento" ? "DIVINE_PRIDE" : ["COLD_ACE", "HOTHEAD", "DIVINE_PRIDE"][h % 3];
    } else if (arch === "STRATEGIST") {
      fallbackVoice = h % 4 === 0 ? "REBEL_TROLL" : "TACTICIAN";
    } else if (arch === "KEEPER_WALL") {
      fallbackVoice = ["STOIC_WALL", "CAPTAIN_FIRE", "HEART_TEAM"][h % 3];
    } else if (arch === "PACE_LEADER") {
      fallbackVoice = h % 3 === 0 ? "REBEL_TROLL" : "SPEED_SPARK";
    } else if (role === "GK") {
      fallbackVoice = ["STOIC_WALL", "CAPTAIN_FIRE", "HEART_TEAM", "COLD_ACE"][h % 4];
    } else if (role === "DF") {
      fallbackVoice = ["STOIC_WALL", "HOTHEAD", "CHILL_JOKER", "TACTICIAN", "HEART_TEAM"][h % 5];
    } else if (role === "FW") {
      fallbackVoice = ["COLD_ACE", "HOTHEAD", "DIVINE_PRIDE", "SPEED_SPARK", "CAPTAIN_FIRE", "REBEL_TROLL"][h % 6];
    } else if (role === "MF") {
      fallbackVoice = ["TACTICIAN", "HEART_TEAM", "SPEED_SPARK", "REBEL_TROLL", "CHILL_JOKER"][h % 5];
    } else {
      const allV = ["CAPTAIN_FIRE", "COLD_ACE", "TACTICIAN", "HOTHEAD", "REBEL_TROLL", "DIVINE_PRIDE", "CHILL_JOKER", "STOIC_WALL", "SPEED_SPARK", "HEART_TEAM"];
      fallbackVoice = allV[h % allV.length];
    }
    // Só persiste cache quando o objeto já possui arquétipo ou posição definida (evita fixar voz ruim em stubs crus)
    if (arch || role) {
      actor._personaVoice = fallbackVoice;
      actor._personaIsCanonical = false;
    }
    return { voice: fallbackVoice, meta: VOICE_META[fallbackVoice], isCanonical: false };
  }

  const RAW_PAREN_CLEAN_RX = /\s*\((?:Teikoku|Aliea|The Lagoon|Brasil|Inglaterra|Argentina|Itália|Coreia|Rússia|Espanha|EUA|EUA\s*-\s*Orion|Espanha\s*-\s*Orion|GO|Ares|Orion|Galaxy|Ares\/Orion|God Hand|The Wall|Heaven's Time|Crossfire|Inazuma Break|The Birth|Prime Legend|The Earth|Jet Stream|Quinto Setor|Hakuren|Oumihara|Manyuuji|Seidouzan|Mikage Sennou|Igajima|Nose|Occult|Fogo\s*&\s*Gelo|Luz Eterna\s*&\s*Escuridão|Tubarão|Gran|Burn|Gazel|Respeito\s+\d+%|\d+%\s+ou\s+abaixo)\)/gi;

  function applyCommonPtCleanups(rawText) {
    let txt = String(rawText || "");
    if (!txt) return "";

    // 1) Elimina 100% de travessões, meia-risca e ponto-e-vírgula de prosa (preservando entidades HTML)
    txt = txt
      .replace(/&(amp|lt|gt|quot|apos|#\d+|#x[0-9a-f]+);/gi, (ent) => `__HTMLENT_${ent.slice(1, -1)}__`)
      .replace(/\s*[—–]\s*([a-zà-ÿ])/g, ", $1")
      .replace(/\s*[—–]\s*([A-ZÀ-Ÿ0-9])/g, ". $1")
      .replace(/[—–]+/g, ", ")
      .replace(/\s*;\s*([a-zà-ÿ])/g, ". $1")
      .replace(/\s*;\s*/g, ". ")
      .replace(/__HTMLENT_([^_]+)__/g, "&$1;")
      .replace(RAW_PAREN_CLEAN_RX, "")
      .replace(/^\s*!\s+/, "")
      .replace(/\s{2,}/g, " ")
      .replace(/,\s*,+/g, ",")
      .replace(/\.\s+\.+/g, "...")
      .replace(/\.{4,}/g, "...");

    // 2) Expressões artificiais, jargões, typos e concordâncias
    const naturalSwaps = [
      [/comprou a ideia/gi, "fechou junto"],
      [/assumir a maturidade aqui dentro/gi, "resolver isso entre a gente"],
      [/assumir a maturidade/gi, "segurar a onda aqui"],
      [/blindar(?:mos)? o vestiário/gi, "fechar o grupo"],
      [/hierarquia ofensiva/gi, "quem decide na frente"],
      [/dentro das quatro linhas/gi, "no campo"],
      [/administração perfeita/gi, "mandou muito bem"],
      [/elevar o nível/gi, "subir o ritmo"],
      [/fator psicológico/gi, "cabeça no lugar"],
      [/protocolo tático/gi, "esquema de jogo"],
      [/executar até o último segundo do relógio/gi, "correr até o apito final"],
      [/cumprir minha parte no gramado/gi, "fazer o meu em campo"],
      [/\bdebuff\b/gi, "desgaste"],
      [/\bbuff\b/gi, "embalo"],
      [/\bClean sheet\b/gi, "Jogo sem sofrer gol"],
      [/\bcard oficial\b/gi, "quadro oficial"],
      [/baixar o PNG quando quiser/gi, "eternizar a foto oficial"],
      [/\bApanhei uns cacoetes\b/gi, "Peguei uns cacoetes"],
      [/\bpra não derrubar eu\b/gi, "pra não me derrubar"],
      [/\bo pé vai tar leve\b/gi, "o pé vai estar leve"],
      [/\bcorreria atoa\b/gi, "correria à toa"],
      [/\bsó dosam a força\b/gi, "só dosem a força"],
      [/\bEncurtam a distância\b/gi, "Encurtem a distância"],
      [/\bFurada Viralisou\b/gi, "Furada Viralizou"],
      [/\bno zaga\b/gi, "na zaga"],
      [/\bminha peso\b/gi, "meu peso"],
      [/\bFalta 45 minutos\b/gi, "Faltam 45 minutos"],
      [/\bTomar 1 gols\b/gi, "Tomar 1 gol"],
      [/\bEsforço Alta\b/g, "Esforço Alto"],
      [/\bEsforço Média\b/g, "Esforço Médio"],
      [/\bEsforço Baixa\b/g, "Esforço Baixo"],
      [/\bAmuleto\s+do\s+Espírito\s+Guerreiro\b/gi, "Amuleto da Incorporação"],
      [/\b(meu|seu|teu|nosso)\s+Espírito\s+Guerreiro\b/gi, (_, p) => {
        const map = { meu: "minha", seu: "sua", teu: "tua", nosso: "nossa" };
        const rep = map[p.toLowerCase()] || "minha";
        return (p[0] === p[0].toUpperCase() ? rep[0].toUpperCase() + rep.slice(1) : rep) + " Incorporação";
      }],
      [/\b(o|um|do|no|ao|pro|pelo|esse|este|aquele)\s+Espírito\s+Guerreiro\b/gi, (_, a) => {
        const map = { o: "a", um: "uma", do: "da", no: "na", ao: "à", pro: "pra", pelo: "pela", esse: "essa", este: "esta", aquele: "aquela" };
        const rep = map[a.toLowerCase()] || "a";
        return (a[0] === a[0].toUpperCase() ? rep[0].toUpperCase() + rep.slice(1) : rep) + " Incorporação";
      }],
      [/\bEspíritos\s+Guerreiros\b/gi, "Incorporações"],
      [/\bEspírito\s+Guerreiro\b/gi, "Incorporação"],
      [/\bminha\s+Keshin\b/gi, "minha Incorporação"],
      [/\bmeu\s+Keshin\b/gi, "minha Incorporação"],
      [/\bdas\s+técnicas\s+Keshin\b/gi, (m) => (m[0] === "D" ? "Dos" : "dos") + " golpes de Incorporação"],
      [/\bnas\s+técnicas\s+Keshin\b/gi, (m) => (m[0] === "N" ? "Nos" : "nos") + " golpes de Incorporação"],
      [/\bas\s+técnicas\s+Keshin\b/gi, (m) => (m[0] === "A" ? "Os" : "os") + " golpes de Incorporação"],
      [/\b(a|da|na|uma)\s+técnica\s+Keshin\b/gi, (_, a) => {
        const map = { a: "o", da: "do", na: "no", uma: "um" };
        const rep = map[a.toLowerCase()] || "o";
        return (a[0] === a[0].toUpperCase() ? rep[0].toUpperCase() + rep.slice(1) : rep) + " golpe de Incorporação";
      }],
      [/\btécnicas\s+Keshin\b/gi, "golpes de Incorporação"],
      [/\btécnica\s+Keshin\b/gi, "golpe de Incorporação"],
      [/\bHissatsu\s+combinada\b/gi, "técnica combinada"],
      [/\bHissatsu\s+pesada\b/gi, "técnica pesada"],
      [/\b(o|um|do|no|meu|seu|nosso|esse|este)\s+Hissatsu\b/gi, (_, a) => {
        const map = { o: "a", um: "uma", do: "da", no: "na", meu: "minha", seu: "sua", nosso: "nossa", esse: "essa", este: "esta" };
        const rep = map[a.toLowerCase()] || "a";
        return (a[0] === a[0].toUpperCase() ? rep[0].toUpperCase() + rep.slice(1) : rep) + " Super Técnica";
      }],
      [/\bHissatsu\b/gi, "Super Técnica"],
      [/\b(da|na|pela)\s+nossa\s+química\b/gi, (_, p) => {
        const map = { da: "do", na: "no", pela: "pelo" };
        const rep = map[p.toLowerCase()] || "do";
        return (p[0] === p[0].toUpperCase() ? rep[0].toUpperCase() + rep.slice(1) : rep) + " nosso entrosamento";
      }],
      [/\bnossa\s+química\b/gi, (m) => (m[0] === m[0].toUpperCase() ? "Nosso entrosamento" : "nosso entrosamento")],
      [/\ba\s+química\b/gi, (m) => (m[0] === m[0].toUpperCase() ? "O entrosamento" : "o entrosamento")],
      [/\bde\s+química\b/gi, "de entrosamento"],
      [/\bzero\s+química\b/gi, (m) => (m[0] === "Z" ? "Zero entrosamento" : "zero entrosamento")],
      [/Química\s+que\s+vem/g, "Entrosamento que vem"],
      [/\b(meu|seu|teu|nosso|o|um|do|no|ao|pro|pelo|esse|este|aquele)\s+Incorpora([çc][ãa]o)\b/gi, (_, a, tail) => {
        const map = { meu: "minha", seu: "sua", teu: "tua", nosso: "nossa", o: "a", um: "uma", do: "da", no: "na", ao: "à", pro: "pra", pelo: "pela", esse: "essa", este: "esta", aquele: "aquela" };
        const rep = map[a.toLowerCase()] || "a";
        return (a[0] === a[0].toUpperCase() ? rep[0].toUpperCase() + rep.slice(1) : rep) + " Incorpora" + tail;
      }],
      [/\b(Incorpora[çc][ãa]o)(\s+(?:est[áa]|t[áa]|aparece|ficou|foi|veio|saiu|parece))?\s+(inteiro|desperto|despertado|ativo|pronto|carregado|quebrado|liberado|invocado|armado|evolu[íi]do|selado|esgotado|ativado)\b/gi, (_, inc, verb, adj) => {
        const femMap = {
          inteiro: "inteira", desperto: "desperta", despertado: "despertada", ativo: "ativa",
          pronto: "pronta", carregado: "carregada", quebrado: "quebrada", liberado: "liberada",
          invocado: "invocada", armado: "armada", evoluído: "evoluída", evoluido: "evoluída",
          selado: "selada", esgotado: "esgotada", ativado: "ativada"
        };
        return `${inc}${verb || ""} ${femMap[adj.toLowerCase()] || adj}`;
      }],
      [/\bcom\s+o\s+elenco\s+em\s+\d+%\s+de\s+energia\b/gi, "com o elenco já sentindo o peso nas pernas"],
      [/\bcom\s+a\s+energia\s+do\s+time\s+em\s+\d+%\b/gi, "com o time já desgastado dessa sequência"],
      [/\bsem\s+energia\s+em\s+\d+%/gi, "sem fôlego"],
      [/\b(?:com\s+)?energia\s+em\s+\d+%/gi, "com o fôlego no limite"],
      [/\bnossa\s+energia\s+está\s+em\s+\d+%/gi, "o cansaço já tá batendo forte no elenco"],
      // Contrações duplicadas & preposições com clubes
      [/\bcontra\s+o\s+o\b/gi, "contra o"],
      [/\bcontra\s+a\s+a\b/gi, "contra a"],
      [/\bpara\s+o\s+o\b/gi, "pro"],
      [/\bpara\s+n(o|a|os|as)\b/gi, "n$1"],
      [/\bpra\s+(o|a|os|as)\s+/gi, (_, art) => ({ o: "pro ", a: "pra ", os: "pros ", as: "pras " }[art.toLowerCase()] || "pra ")],
      [/\b(do|de)\s+o\s+(?=[a-záéíóúâêôãõç])/gi, "do "],
      [/\b(da|de)\s+a\s+(?=[a-záéíóúâêôãõç])/gi, "da "],
      [/\b(no|em)\s+o\s+(?=[a-záéíóúâêôãõç])/gi, "no "],
      [/\b(na|em)\s+a\s+(?=[a-záéíóúâêôãõç])/gi, "na "],
      [/\bpro\s+o\s+(?=[a-záéíóúâêôãõç])/gi, "pro "],
      [/\b(de|do)\s+A\s+Lagoa\b/g, "da Lagoa"],
      [/\b(no|na|em)\s+A\s+Lagoa\b/g, "na Lagoa"],
      [/\b(pro|pra)\s+A\s+Lagoa\b/g, "pra Lagoa"],
      [/\b(o|a)\s+A\s+Lagoa\b/g, "a Lagoa"],
      [/\bcontra\s+A\s+Lagoa\b/g, "contra a Lagoa"],
      [/\b(de|do)\s+Os\s+(Reis|Pequenos Gigantes)\b/g, "dos $2"],
      [/\b(no|na|em)\s+Os\s+(Reis|Pequenos Gigantes)\b/g, "nos $2"],
      [/\b(pro|pra)\s+Os\s+(Reis|Pequenos Gigantes)\b/g, "pros $2"],
      [/\b(o|a)\s+Os\s+(Reis|Pequenos Gigantes)\b/g, "os $2"],
      [/\bcontra\s+Os\s+(Reis|Pequenos Gigantes)\b/g, "contra os $2"],
      [/\bde\s+(Colégio|Instituto|Claustro|Monte|Domínio|Protocolo)\b/g, "do $1"],
      [/\bde\s+(Academia|Tempestade|Frota|Seleção)\b/g, "da $1"],
      [/\bdo\s+(Academia|Tempestade|Frota|Seleção)\b/g, "da $1"],
      [/\bno\s+(Academia|Tempestade|Frota|Seleção)\b/g, "na $1"],
      [/\bpro\s+(Academia|Tempestade|Frota|Seleção)\b/g, "pra $1"],
      [/\bo\s+(Academia|Tempestade|Frota|Seleção)\b/g, "a $1"],
      [/\bdo\s+Raimon\b/g, "da Raimon"],
      [/\bno\s+Raimon\b/g, "na Raimon"],
      [/\bpro\s+Raimon\b/g, "pra Raimon"],
      [/\bo\s+Raimon\b/g, "a Raimon"],
      [/\bde\s+o\s+(próximo adversário|próximo time|adversário|time)\b/gi, "do $1"],
      [/\bpra\s+o\s+(próximo adversário|próximo time|adversário|time)\b/gi, "pro $1"],
      [/\bno\s+o\s+(próximo adversário|próximo time|adversário|time)\b/gi, "no $1"]
    ];
    for (let i = 0; i < naturalSwaps.length; i++) {
      txt = txt.replace(naturalSwaps[i][0], naturalSwaps[i][1]);
    }
    txt = txt
      .replace(/\s{2,}/g, " ")
      .replace(/\s+([,.!?])/g, "$1")
      .trim();
    if (!txt) return "";
    txt = txt.replace(/^([a-zà-ÿ])/, (_, ch) => ch.toUpperCase());
    txt = txt.replace(/([.!?]\s+)([a-zà-ÿ])/g, (_, sep, ch) => `${sep}${ch.toUpperCase()}`);
    return txt;
  }

  function cleanInaZapLabel(rawText) {
    return applyCommonPtCleanups(rawText);
  }

  function humanizeInaZapText(rawText, actor = null) {
    let txt = applyCommonPtCleanups(rawText);
    if (!txt) return "";

    // Variação orgânica estrita por voz (COLD_ACE nunca grita em CAPS nem ri com kkk/haha)
    const p = resolveInazumaPersona(actor);
    if (p.voice === "COLD_ACE") {
      txt = txt
        .replace(/^(Haha|K+k+|Rs+|Aeee+)[,!.\s]*/i, "")
        .replace(/(?:^|\s)(k{2,}|haha+|rs+|aeee+)[!?.]*(?=\s|$|[,.])/gi, "")
        .replace(/\?{2,}/g, "?")
        .replace(/!{2,}/g, ".")
        .replace(/\b([A-ZÀ-Ÿ]{5,})\b/g, (w) => {
          if (/^(EX|GK|FW|MF|DF|OVR|FFI|INAZUMA)$/.test(w)) return w;
          return w.toLowerCase();
        })
        .replace(/\s{2,}/g, " ")
        .trim();
      txt = txt.replace(/^([a-zà-ÿ])/, (_, ch) => ch.toUpperCase());
      if (txt && !/[.!?]$/.test(txt)) txt += ".";
    } else if (p.voice === "REBEL_TROLL" || p.voice === "CHILL_JOKER") {
      txt = txt.replace(/\bHaha\b/g, "kkk");
    }

    return txt.trim();
  }

  function humanizeTacticalChangeForChat(rawChange = "") {
    const raw = String(rawChange || "").trim();
    if (!raw) return "";
    const low = raw.toLowerCase();
    if (low.includes("postura:")) {
      if (low.includes("avançado")) return "postura agressiva no ataque";
      if (low.includes("recuado")) return "linha mais fechada atrás";
      return "postura equilibrada entre ataque e defesa";
    }
    if (low.includes("estilo:")) {
      if (low.includes("posse")) return "troca de passes com calma";
      if (low.includes("vertical")) return "jogada vertical rápida pro ataque";
      return "liberdade pra improvisar em campo";
    }
    if (low.includes("corredor:")) {
      if (low.includes("pontas")) return "saída pelas pontas";
      if (low.includes("meio")) return "infiltração pelo meio";
      return "movimentação livre pelos lados e pelo centro";
    }
    if (low.includes("esforço:")) {
      if (low.includes("alto") || low.includes("alta")) return "pressão alta no campo todo";
      if (low.includes("baixo") || low.includes("baixa")) return "preservação de fôlego em campo";
      return "intensidade controlada";
    }
    if (low.includes("formação:")) {
      const f = raw.replace(/^[^:]+:\s*/, "").trim();
      return f ? `nova formação ${f}` : "nova formação em campo";
    }
    if (low.includes("capitão:")) {
      const n = raw.replace(/^[^:]+:\s*/, "").trim();
      return n ? `faixa de capitão com ${n}` : "liderança em campo";
    }
    if (low.includes("camisa 10:")) {
      const n = raw.replace(/^[^:]+:\s*/, "").trim();
      if (low.includes("automático")) return "divisão de jogadas sem fixar camisa 10";
      return n ? `criação centralizada com ${n}` : "referência técnica no meio";
    }
    if (low.includes("marcação especial:")) {
      const n = raw.replace(/^[^:]+:\s*/, "").trim();
      if (low.includes("livre")) return "marcação por setor sem perseguir um só jogador";
      return n ? `marcação colada em ${n}` : "marcação individual no destaque deles";
    }
    if (low.includes("tática especial:")) {
      const n = raw.replace(/^[^:]+:\s*/, "").trim();
      return n ? `tática especial ${n}` : "tática especial do time";
    }
    return raw.replace(/^[^:]+:\s*/, "").trim();
  }

  function moveWithArticle(moveName, prep = "") {
    const clean = String(moveName || "técnica")
      .replace(/\s*\([^)]*\)/g, "")
      .replace(/\s+(?:OF|GK|DF|SH)$/g, "")
      .replace(/★/g, "")
      .replace(/\s{2,}/g, " ")
      .trim();
    const low = clean.toLowerCase();
    // Evita duplo artigo quando já começa com possessivo
    if (/^(minha|meu|nossa|nosso|sua|seu|tua|teu)\s+/i.test(low)) {
      if (prep === "de") return `de ${clean}`;
      if (prep === "em") return `em ${clean}`;
      if (prep === "para") return `pra ${clean}`;
      if (prep === "com") return `com ${clean}`;
      return clean;
    }
    // Evita duplo artigo quando a técnica já começa com O/A/Os/As
    if (/^(o|a|os|as)\s+/i.test(low)) {
      const lowerLead = clean.charAt(0).toLowerCase() + clean.slice(1);
      if (prep === "de") return low.startsWith("a ") ? `da ${clean.slice(2)}` : low.startsWith("as ") ? `das ${clean.slice(3)}` : low.startsWith("os ") ? `dos ${clean.slice(3)}` : `do ${clean.slice(2)}`;
      if (prep === "em") return low.startsWith("a ") ? `na ${clean.slice(2)}` : low.startsWith("as ") ? `nas ${clean.slice(3)}` : low.startsWith("os ") ? `nos ${clean.slice(3)}` : `no ${clean.slice(2)}`;
      if (prep === "para") return low.startsWith("a ") ? `pra ${clean.slice(2)}` : low.startsWith("as ") ? `pras ${clean.slice(3)}` : low.startsWith("os ") ? `pros ${clean.slice(3)}` : `pro ${clean.slice(2)}`;
      if (prep === "com") return `com ${lowerLead}`;
      return lowerLead;
    }
    const firstWord = (low.split(/\s+/)[0] || "").replace(/[^a-zà-ÿ]/gi, "");
    let art = "o";
    if (/^(asas|chamas|garras|ondas|estrelas|l[aâ]minas|sombras|espadas|rosas|balas|cinzas|presas)\b/i.test(low)) {
      art = "as";
    } else if (/^(pinguins|raios|meteoros|lobos|drag[õo]es|ventos|golpes|punhos|canh[õo]es|furac[õo]es|tornados|disparos|chutes|olhos)\b/i.test(low)) {
      art = "os";
    } else if (
      /^(grande\s+(muralha|barreira|defesa|torre)|m[aã]o|barreira|muralha|torre|rede|dan[çc]a|finta|bola|espiral|l[aâ]mina|estrela|zona|defesa|guarda|asa|chama|aura|tempestade|tormenta|brisa|armadilha|trava|supernova|selva|harmonia|cerca|[aâ]ncora|arte|linha|[aá]guia|nuvem|v[ií]bora|rota|quebra|mar[eé]|coroa|alvorada|pin[çc]a|blindagem|equa[çc][aã]o|trindade|sinfonia|[oó]rbita|fortaleza|jogada|tabela|disparada|passada|press[aã]o|terra|origem|lenda|f[eê]nix|flecha|garra|for[çc]a|onda|flor|luz|sombra|nevasca|avalanche|espada|cruz|corrida|roleta|parede|cortina|explos[aã]o|ilus[aã]o|miragem|chuva|queda|presa|serpente|corrente|pris[aã]o|esfera|rajada|lan[çc]a|ponte|roda|t[eé]cnica|alta|bala|bomba|carga|cintura|ciranda|c[úu]pula|curva|dobra|energia|estaca|fa[íi]sca|fenda|fera|foice|f[úu]ria|gaiola|gal[áa]xia|gravidade|guilhotina|h[ée]lice|l[óo]gica|mand[íi]bula|mina|n[ée]voa|palma|pena|rocha|teia|tesoura|[úu]ltima)\b/i.test(low) ||
      /(?:ç[ãa]o|s[ãa]o|dade|agem|tude|[êe]ncia|[âa]ncia|eira|ada|ida|ina|ura)$/i.test(firstWord)
    ) {
      art = "a";
    }
    if (prep === "de") {
      const map = { a: "da", o: "do", as: "das", os: "dos" };
      return `${map[art]} ${clean}`;
    }
    if (prep === "em") {
      const map = { a: "na", o: "no", as: "nas", os: "nos" };
      return `${map[art]} ${clean}`;
    }
    if (prep === "com") {
      return `com ${art} ${clean}`;
    }
    if (prep === "para") {
      const map = { a: "pra", o: "pro", as: "pras", os: "pros" };
      return `${map[art]} ${clean}`;
    }
    return `${art} ${clean}`;
  }

  function describeActorMoveAction(actor = {}, ctx = {}) {
    const move = ctx.sigMove || actor.sigMove || "técnica";
    const cat = ctx.sigMoveCat || actor.sigMoveCat || (actor.role === "GK" ? "GK" : actor.role === "DF" ? "DF" : actor.role === "MF" ? "OF" : "SH");
    const opp = ctx.oppName || "eles";
    const mArt = moveWithArticle(move);
    const mEm = moveWithArticle(move, "em");
    const mCom = moveWithArticle(move, "com");
    if (cat === "GK") {
      return {
        cat,
        move,
        clutchLine: `${mCom.charAt(0).toUpperCase() + mCom.slice(1)} fechando o gol, ${opp} não passa lá atrás hoje.`,
        supportLine: `lá atrás o gol tá trancado ${mCom}!`,
        breakLine: `Se tentarem chutar da entrada da área eu seguro ${mEm}.`
      };
    }
    if (cat === "DF") {
      return {
        cat,
        move,
        clutchLine: `Se o ataque de ${opp} tentar entrar na área, eu travo na hora ${mCom}.`,
        supportLine: `na marcação eu fecho a porta ${mCom}!`,
        breakLine: `Quem tentar passar por mim para ${mEm}.`
      };
    }
    if (cat === "OF") {
      return {
        cat,
        move,
        clutchLine: `Se der meio metro de espaço, eu corto a marcação ${mCom} e deixo alguém na cara do gol.`,
        supportLine: `se abrir corredor no meio eu passo liso ${mCom}!`,
        breakLine: `${mCom.charAt(0).toUpperCase() + mCom.slice(1)} eu limpo dois marcadores e sirvo na boa.`
      };
    }
    return {
      cat: "SH",
      move,
      clutchLine: `Se der espaço ${moveWithArticle(move, "para")}, o goleiro de ${opp} nem vê a cor da bola.`,
      supportLine: `se sobrar na área eu solto ${mArt}!`,
      breakLine: `Quando eu engatilhar ${mArt}, a zaga deles não acompanha.`
    };
  }

  function pickFreshWeighted(t, pool = [], threadUsedSet = null) {
    if (!Array.isArray(pool) || pool.length === 0) return null;
    const store = t && typeof t === "object" ? t : null;
    const history = store && Array.isArray(store._usedInaZapLineKeys) ? store._usedInaZapLineKeys : [];
    const recentSet = new Set(history.slice(-85));
    const isFreshInThread = (item) => {
      if (!threadUsedSet || !item?.text) return true;
      return !threadUsedSet.has(String(item.text).trim().toLowerCase());
    };
    let candidates = pool.filter((item) => item && item.key && !recentSet.has(item.key) && isFreshInThread(item));
    if (candidates.length === 0) {
      const shorterSet = new Set(history.slice(-24));
      candidates = pool.filter((item) => item && item.key && !shorterSet.has(item.key) && isFreshInThread(item));
    }
    if (candidates.length === 0) {
      candidates = pool.filter((item) => item && isFreshInThread(item));
    }
    if (candidates.length === 0) candidates = pool;
    const chosen = candidates[Math.floor(Math.random() * candidates.length)];
    if (store && chosen?.key) {
      if (!Array.isArray(store._usedInaZapLineKeys)) store._usedInaZapLineKeys = [];
      store._usedInaZapLineKeys.push(chosen.key);
      if (store._usedInaZapLineKeys.length > 140) {
        store._usedInaZapLineKeys = store._usedInaZapLineKeys.slice(-140);
      }
    }
    return chosen;
  }

  function getPersonaReplyBank(voice, ctx = {}) {
    const opp = ctx.oppName || "eles";
    const move = ctx.sigMove || "minha técnica";
    const other = ctx.otherName || "galera";
    const tac = humanizeTacticalChangeForChat(ctx.tacText || "");
    const coopMove = ctx.coopMove || "";
    const mArt = moveWithArticle(move);
    const mDe = moveWithArticle(move, "de");
    const mEm = moveWithArticle(move, "em");
    const mCom = moveWithArticle(move, "com");
    const mv = describeActorMoveAction(ctx.actor || {}, {
      sigMove: move,
      sigMoveCat: ctx.sigMoveCat,
      oppName: opp
    });

    const banks = {
      CAPTAIN_FIRE: {
        GREAT: [
          { key: "cf_g1", text: `É isso aí, professor!! Com o time fechado assim ninguém segura a gente contra ${opp}!` },
          { key: "cf_g2", text: `Boraaa! Essa energia no grupo já me deu pilha pra treinar mais duas horas!` },
          { key: "cf_g3", text: tac ? `Curti demais apostar em ${tac}! Bora entrar mordendo desde o primeiro minuto!` : `Tô arrepiado já, sério. Bora fazer valer cada gota de suor contra ${opp}!` },
          { key: "cf_g4", text: `Futebol é isso aqui, ${other}! Quando todo mundo olha pro mesmo lado sai jogada gigante!` },
          { key: "cf_g5", text: `Com esse foco contra ${opp}, a torcida vai sair do estádio sem voz!` }
        ],
        GOOD: [
          { key: "cf_ok1", text: tac ? `Fechado em ${tac}! Todo mundo ajudando na marcação fica bem mais leve!` : `Boa, professor! Se a gente correr um pelo outro já muda a cara do jogo.` },
          { key: "cf_ok2", text: `Beleza! Já vou avisando a linha de trás pra ninguém desligar contra ${opp}.` },
          { key: "cf_ok3", text: `Tamo junto nessa! Agora é ir pro campo e testar na prática.` },
          { key: "cf_ok4", text: `Firmeza, ${other}! Cada bola dividida contra ${opp} vai ser nossa!` }
        ],
        TRADEOFF: [
          { key: "cf_tr1", text: `Beleza, professor. Tem risco, mas futebol sem coragem não tem graça nenhuma!` },
          { key: "cf_tr2", text: tac ? `Vai exigir mais fôlego com ${tac}, então bora puxar o ritmo no aquecimento!` : `Se apertar lá atrás eu mesmo cubro a sobra, pode deixar comigo.` },
          { key: "cf_tr3", text: `Aposta alta pede entrega dobrada! Bora segurar juntos em campo!` }
        ],
        POOR: [
          { key: "cf_bd1", text: `Pô professor... eu vou dar o sangue igual, mas senti que a galera ficou meio travada.` },
          { key: "cf_bd2", text: `Eita, assim o clima pesa antes do jogo. Bora tentar não levar isso pro campo, pessoal.` },
          { key: "cf_bd3", text: `Não curti muito o rumo, mas vestiário campeão resolve jogando bola!` }
        ],
        CHIME_RAGE: [
          { key: "cf_cr1", text: `Ei ei, para tudo vocês dois! A gente tá no mesmo barco contra ${opp}!` },
          { key: "cf_cr2", text: `Calma aí, ${other}! Não deixa uma discussão boba esfriar o nosso treino!` },
          { key: "cf_cr3", text: `Respirem fundo os dois! Se dividirmos o grupo agora quem ganha é ${opp}!` },
          { key: "cf_cr4", text: `Bora focar no escudo que a gente carrega antes de sair trocando farpa aqui!` }
        ],
        CHIME_HYP: [
          { key: "cf_ch1", text: `Tô dentro total! Se der brecha eu grito na hora pra gente encaixar!` },
          { key: "cf_ch2", text: `Cara, que absurdo vai ficar isso quando sair contra ${opp}!!` },
          { key: "cf_ch3", text: `Essa é a faísca que faltava! Quero ver todo mundo ligado no lance!` },
          { key: "cf_ch4", text: `Se precisarem de corredor aberto ou apoio no lance, tô colado com vocês!` }
        ]
      },

      COLD_ACE: {
        GREAT: [
          { key: "ca_g1", text: `Fechado. Toca no tempo certo que o gol sai.` },
          { key: "ca_g2", text: tac ? `Bom ajuste em ${tac}. Agora é mostrar contra ${opp}.` : `Certo. Só façam a parte de vocês que eu resolvo no meu setor.` },
          { key: "ca_g3", text: mv.clutchLine },
          { key: "ca_g4", text: `${other}, mantém o olho na minha corrida. Um segundo basta.` },
          { key: "ca_g5", text: `Objetivo claro. Contra ${opp} ninguém vacila.` }
        ],
        GOOD: [
          { key: "ca_ok1", text: `Certo. Faz sentido pra cima de ${opp}.` },
          { key: "ca_ok2", text: `Ok. Foca no treino que eu tô pronto.` },
          { key: "ca_ok3", text: `Beleza, menos conversa e mais jogo.` },
          { key: "ca_ok4", text: `Combinado, ${other}. Só manter o ritmo.` }
        ],
        TRADEOFF: [
          { key: "ca_tr1", text: `Tem custo, mas funciona. Eu banco lá na frente.` },
          { key: "ca_tr2", text: tac ? `Aceito o risco com ${tac}. Só não vacilem na saída.` : `Tanto faz o desgaste. O que importa é vencer ${opp}.` },
          { key: "ca_tr3", text: `Ousado. Desde que a bola chegue inteira, por mim tudo bem.` }
        ],
        POOR: [
          { key: "ca_bd1", text: `...Decisão estranha, técnico.` },
          { key: "ca_bd2", text: `Se a bola não chegar limpa desse jeito, não cobra depois.` },
          { key: "ca_bd3", text: `Tsc. Tomara que dê certo contra ${opp}.` }
        ],
        CHIME_RAGE: [
          { key: "ca_cr1", text: `Chega. Os dois estão falando demais.` },
          { key: "ca_cr2", text: `Se tiverem essa energia toda pra marcar ${opp}, já ajuda.` },
          { key: "ca_cr3", text: `Discussão inútil. Resolvam treinando.` },
          { key: "ca_cr4", text: `Poupem fôlego pro jogo.` }
        ],
        CHIME_HYP: [
          { key: "ca_ch1", text: `Interessante. Se abrir o corredor eu entro.` },
          { key: "ca_ch2", text: `Não atrasem o passe. Só isso.` },
          { key: "ca_ch3", text: `Boa ideia. Dá pra quebrar a marcação de ${opp} nisso.` },
          { key: "ca_ch4", text: `Me acionem na hora certa que funciona.` }
        ]
      },

      TACTICIAN: {
        GREAT: [
          { key: "tc_g1", text: tac ? `Boa leitura, técnico! Com ${tac}, o meio de ${opp} vai abrir espaço nas costas dos volantes.` : `Exato! Se a gente girar a bola rápido pelo meio, ${opp} não acompanha a troca.` },
          { key: "tc_g2", text: mv.cat === "DF" || mv.cat === "GK" ? `${other}, se você fechar a primeira linha comigo, a gente trava o ataque de ${opp} ${mCom}.` : `${other}, se você puxar um marcador quando eu preparar ${mArt}, a linha deles quebra inteira.` },
          { key: "tc_g3", text: `Perfeito. Já até marquei onde costuma sobrar o rebote contra o esquema deles.` },
          { key: "tc_g4", text: `Com essa organização, cada passe nosso contra ${opp} vai ter dois alvos livres.` }
        ],
        GOOD: [
          { key: "tc_ok1", text: `Faz bastante sentido. Dá pra controlar o ritmo sem se expor.` },
          { key: "tc_ok2", text: tac ? `Anotado sobre ${tac}. Só precisamos sincronizar a distância entre linhas.` : `Certo, vou ajustar a leitura de passe pensando nisso.` },
          { key: "tc_ok3", text: `Boa, assim ninguém corre errado atrás da bola.` },
          { key: "tc_ok4", text: `Equilibrado, ${other}. Dá pra rodar o jogo com tranquilidade.` }
        ],
        TRADEOFF: [
          { key: "tc_tr1", text: `É uma aposta ousada. Ganha poder de fogo mas exige cobertura rápida se perdermos a bola.` },
          { key: "tc_tr2", text: `Beleza, vou ficar de olho na transição de ${opp} pra não deixar buraco.` },
          { key: "tc_tr3", text: `Tem margem de risco calculada. Se ajustarmos o tempo da pressão, compensa.` }
        ],
        POOR: [
          { key: "tc_bd1", text: `Sinceramente, professor? Esse plano entrega exatamente o espaço que ${opp} gosta.` },
          { key: "tc_bd2", text: `Não curti a ideia, mas vou tentar consertar o posicionamento na hora.` },
          { key: "tc_bd3", text: `Vamos ficar com a linha curta se jogarmos assim... olho atento lá atrás.` }
        ],
        CHIME_RAGE: [
          { key: "tc_cr1", text: `Pessoal, brigar aqui só ajuda ${opp}. Olhem pro que a gente precisa ajustar no campo.` },
          { key: "tc_cr2", text: `Os dois têm parte de razão, mas se não conversarem direito vai dar erro de passe na hora H.` },
          { key: "tc_cr3", text: `Se a comunicação quebrar fora de campo, dentro dele o meio-campo vira uma peneira.` },
          { key: "tc_cr4", text: `Baixem a temperatura, ${other}. A gente precisa das duas cabeças frescas contra ${opp}.` }
        ],
        CHIME_HYP: [
          { key: "tc_ch1", text: `O ângulo dessa jogada é ótimo. Se soltar de primeira não tem interceptação que pegue.` },
          { key: "tc_ch2", text: `Eu calculo o tempo da tabela com vocês, manda o sinal no treino.` },
          { key: "tc_ch3", text: `Se puxarmos dois marcadores pro centro, essa saída abre um clarão.` },
          { key: "tc_ch4", text: `Tecnicamente é exatamente o ponto fraco da defesa de ${opp}!` }
        ]
      },

      HOTHEAD: {
        GREAT: [
          { key: "hh_g1", text: `Aí sim!! Tava na hora de partir pra cima sem medo de ${opp}!!` },
          { key: "hh_g2", text: mv.cat === "DF" || mv.cat === "GK" ? `Quero ver o ataque deles passar ${mDe} depois dessa conversa!` : `Quero ver a zaga deles aguentar ${mArt} depois dessa conversa!` },
          { key: "hh_g3", text: tac ? `Mandar ${tac} agora ficou brabo demais!! Bora atropelar!` : `É disso que eu tô falando! Agora ninguém tira o olho da bola!` },
          { key: "hh_g4", text: `Agora sim o sangue ferveu do jeito certo! Coitado de ${opp}!` }
        ],
        GOOD: [
          { key: "hh_ok1", text: `Beleza, fechou! Só quero intensidade lá dentro.` },
          { key: "hh_ok2", text: `Tô pronto já. Se ${opp} vier duro eu respondo em campo!` },
          { key: "hh_ok3", text: `Demorou, ${other}, agora sim vamos jogar sério.` },
          { key: "hh_ok4", text: `Bora pra cima então, sem moleza em dividida nenhuma!` }
        ],
        TRADEOFF: [
          { key: "hh_tr1", text: `Pode mandar o risco! Melhor morrer tentando ganhar do que ficar assistindo ${opp} jogar!` },
          { key: "hh_tr2", text: `Se cansar eu corro na raça mesmo, tô nem aí!` },
          { key: "hh_tr3", text: `Jogo grande é pra quem bota a cara! Manda ver!` }
        ],
        POOR: [
          { key: "hh_bd1", text: `Ah qual é, professor?! Desse jeito a gente vai entrar recuado apanhando!` },
          { key: "hh_bd2", text: `Não desceu bem não... mas bora ver quem aguenta na hora do jogo.` },
          { key: "hh_bd3", text: `Ficar segurando freio contra ${opp} me tira do sério, mas bora lá.` }
        ],
        CHIME_RAGE: [
          { key: "hh_cr1", text: `Ôpa, querem resolver no grito ou mostrando bola no campo?!` },
          { key: "hh_cr2", text: `Para de chorar os dois, ${opp} não vai ter dó de ninguém amanhã!` },
          { key: "hh_cr3", text: `Se é pra ter fogo, vamo jogar essa raiva toda em cima da marcação de ${opp}!` },
          { key: "hh_cr4", text: `Bora testar quem tem razão na próxima disputa de bola do treino, simples!` }
        ],
        CHIME_HYP: [
          { key: "hh_ch1", text: `Tô dentro!! Me coloca nessa jogada que eu dou a vida em campo!` },
          { key: "hh_ch2", text: `Quero ver se a marcação deles segura o tranco da nossa jogada!` },
          { key: "hh_ch3", text: `Essa sim tem cara de lance que derruba goleiro!!` },
          { key: "hh_ch4", text: `Já quero testar isso agora mesmo antes do treino acabar!` }
        ]
      },

      REBEL_TROLL: {
        GREAT: [
          { key: "rt_g1", text: `Olha só, até que o técnico mandou bem nessa kkk. Quero ver ${opp} entender algo agora.` },
          { key: "rt_g2", text: `Haha beleza, pelo menos não ficou aquele papo chato. Agora vai ficar divertido.` },
          { key: "rt_g3", text: `Se deixarem solto eu aposto que faço o marcador de ${opp} cair sentado kkk` },
          { key: "rt_g4", text: `Bom plano professor, até eu fiquei com vontade de assistir esse jogo kkk` }
        ],
        GOOD: [
          { key: "rt_ok1", text: `É, dá pro gasto. Melhor do que ficar parado no treino sem fazer nada kkk` },
          { key: "rt_ok2", text: `Tranquilo, ${other}. Só não me pede pra sorrir depois da jogada kkk` },
          { key: "rt_ok3", text: `Bora testar então. Se der bom eu até falo que foi ideia sua.` },
          { key: "rt_ok4", text: `Fechou! Se ${opp} piscar a gente já apronta.` }
        ],
        TRADEOFF: [
          { key: "rt_tr1", text: `Opa, gostei da loucura kkk. Se der errado ninguém viu quem sugeriu hein!` },
          { key: "rt_tr2", text: `Arriscado? Bem melhor assim. Jogo morno dá sono.` },
          { key: "rt_tr3", text: `Gosto quando a comissão joga pra bagunçar o plano dos caras kkk` }
        ],
        POOR: [
          { key: "rt_bd1", text: `kkkkk sério mesmo essa ordem? Tá bom né, quem sou eu...` },
          { key: "rt_bd2", text: `Vish, já vi tudo. Depois não reclama se o plano azedar no meio do jogo.` },
          { key: "rt_bd3", text: `Ah pronto... boa sorte pra quem for obedecer isso aí kkk` }
        ],
        CHIME_RAGE: [
          { key: "rt_cr1", text: `Pega a pipoca que o grupo hoje tá pegando fogo kkk` },
          { key: "rt_cr2", text: `Ué, já acabou a briga ou vai ter segundo tempo? kkk` },
          { key: "rt_cr3", text: `Vocês dois discutindo por aqui parece até pré-jogo de rival kkk` },
          { key: "rt_cr4", text: `Duvido vocês dois pararem de olhar torto até entrar no campo kkk` }
        ],
        CHIME_HYP: [
          { key: "rt_ch1", text: `Se vocês errarem esse tempo novo eu vou zoar a semana inteira kkk` },
          { key: "rt_ch2", text: `Até que ficou sinistro hein. Quero ver ${opp} tentar marcar isso!` },
          { key: "rt_ch3", text: `Se funcionar de primeira no jogo eu finjo que ajudei a inventar kkk` },
          { key: "rt_ch4", text: `Isso aí vai deixar o camisa 10 de ${opp} falando sozinho!` }
        ]
      },

      DIVINE_PRIDE: {
        GREAT: [
          { key: "dp_g1", text: `Agora sim uma estratégia digna do nosso futebol. ${opp} vai apenas assistir.` },
          { key: "dp_g2", text: `Quando eu acionar ${mArt} com esse apoio, o jogo vira obra de arte.` },
          { key: "dp_g3", text: `Perfeito, professor. A vitória já começa a tomar forma.` },
          { key: "dp_g4", text: `Com esse nível de exigência, ninguém neste torneio nos acompanha.` }
        ],
        GOOD: [
          { key: "dp_ok1", text: `Aceitável. Se mantiverem esse padrão, nós controlamos ${opp} fácil.` },
          { key: "dp_ok2", text: `Muito bem, ${other}. Só capriche no timing e o resto flui.` },
          { key: "dp_ok3", text: `Razoável. Façamos o necessário com elegância.` }
        ],
        TRADEOFF: [
          { key: "dp_tr1", text: `Um preço pequeno para quem busca o extraordinário em campo.` },
          { key: "dp_tr2", text: `Não temo o risco. Grandes jogadas exigem ousadia.` },
          { key: "dp_tr3", text: `Que assim seja. Vamos impor nossa superioridade.` }
        ],
        POOR: [
          { key: "dp_bd1", text: `Isso limita completamente o meu brilho em campo, treinador.` },
          { key: "dp_bd2", text: `Comum demais... esperava algo muito mais ambicioso contra ${opp}.` },
          { key: "dp_bd3", text: `Se querem jogar no básico, que seja... mas podemos muito mais.` }
        ],
        CHIME_RAGE: [
          { key: "dp_cr1", text: `Que falta de elegância ficar batendo boca antes da entrada em campo.` },
          { key: "dp_cr2", text: `Elevem o nível, por favor. Brigas pequenas não combinam com quem quer o topo.` },
          { key: "dp_cr3", text: `Enquanto discutem detalhes banais, ${opp} espera por nós.` },
          { key: "dp_cr4", text: `Usem o talento dentro do campo em vez de desperdiçar energia aqui.` }
        ],
        CHIME_HYP: [
          { key: "dp_ch1", text: `Com a minha presença no lance, essa jogada fica simplesmente impecável.` },
          { key: "dp_ch2", text: `Interessante... deixe-me polir os detalhes finais disso no treino.` },
          { key: "dp_ch3", text: `Um movimento refinado assim realmente merece destaque no próximo jogo.` },
          { key: "dp_ch4", text: `Se o passe vier na altura exata, a execução será perfeita.` }
        ]
      },

      CHILL_JOKER: {
        GREAT: [
          { key: "cj_g1", text: `Aeee boa professor!! Se a gente ganhar de ${opp} hoje eu pago um lámen pra galera kkk` },
          { key: "cj_g2", text: `Cara, agora sim deu ânimo! Sério, parecia até que ia chover no vestiário antes.` },
          { key: "cj_g3", text: `Boraa! Quem der assistência ganha folga de carregar as bolas amanhã kkk` },
          { key: "cj_g4", text: `Esse técnico manja demais kkk agora ninguém segura a gente!` }
        ],
        GOOD: [
          { key: "cj_ok1", text: `Showw! Bem mais tranquilo agora, vamo que vamo!` },
          { key: "cj_ok2", text: `Boa ${other}, fechou total! Só não esquece de tocar pra mim livre kkk` },
          { key: "cj_ok3", text: `Tranquilaço! Tudo certo pro jogo contra ${opp}.` },
          { key: "cj_ok4", text: `Massa demais! Só manter o passo leve que o gol vem.` }
        ],
        TRADEOFF: [
          { key: "cj_tr1", text: `Eita, vai cansar um pouco mas depois a gente come dobrado pra recuperar kkk` },
          { key: "cj_tr2", text: `Opa, apostinha boa hein! Bora encarar!` },
          { key: "cj_tr3", text: `Beleza kkk só me separa uma garrafinha d'água extra no banco!` }
        ],
        POOR: [
          { key: "cj_bd1", text: `Ué... achei que ia ser mais de boa, deu até um frio na barriga agora.` },
          { key: "cj_bd2", text: `Vish maria, clima azedou legal aqui no zap kkk melhor eu ir encher minha garrafa.` },
          { key: "cj_bd3", text: `Poxa, deu uma brochada de leve mas amanhã a gente corre igual!` }
        ],
        CHIME_RAGE: [
          { key: "cj_cr1", text: `Calma aí gente kkk respira, toma uma água gelada antes de mandar áudio bravo!` },
          { key: "cj_cr2", text: `Poxa, vamos parar de brigar antes que tirem nosso lanche pós-treino!` },
          { key: "cj_cr3", text: `Ôpa ôpa, olha a pressão arterial galera kkk vamos resolver de boa!` },
          { key: "cj_cr4", text: `Gente, eu só queria tomar meu suco em paz e vocês já tão em pé de guerra kkk` }
        ],
        CHIME_HYP: [
          { key: "cj_ch1", text: `Eitaa! Só toma cuidado pra não me derrubar no meio desse lance kkk` },
          { key: "cj_ch2", text: `Maneiro demais!! Quero ver a cara do time de ${opp} vendo isso.` },
          { key: "cj_ch3", text: `Olocoo!! Se sair isso no jogo eu comemoro até dando cambalhota kkk` },
          { key: "cj_ch4", text: `Rapaz, essa jogada aí parece coisa de final de campeonato!` }
        ]
      },

      STOIC_WALL: {
        GREAT: [
          { key: "sw_g1", text: mv.cat === "DF" || mv.cat === "GK" ? `Podem avançar tranquilos contra ${opp}. ${mCom.charAt(0).toUpperCase() + mCom.slice(1)}, a meta tá fechada hoje.` : `Podem confiar, professor! Eu ajudo na recomposição pra gente pressionar ${opp} com segurança.` },
          { key: "sw_g2", text: tac ? `Excelente apostar em ${tac}, professor! Protege exatamente onde ${opp} costuma forçar.` : `Confiança lá em cima. Se fecharmos os espaços atrás, a bola lá na frente entra.` },
          { key: "sw_g3", text: `Tamo fechado, ${other}. Pode soltar o jogo sem medo de contra-ataque.` },
          { key: "sw_g4", text: `Lá atrás não passa nada hoje, professor. O time todo pode atacar inteiro.` }
        ],
        GOOD: [
          { key: "sw_ok1", text: `Combinado. Vou manter a linha organizada e avisar todo mundo na marcação.` },
          { key: "sw_ok2", text: `Podem deixar a cobertura comigo. Foco total até o fim.` },
          { key: "sw_ok3", text: `Firme e seguro, ${other}. Seguimos firmes contra ${opp}.` }
        ],
        TRADEOFF: [
          { key: "sw_tr1", text: `Vai puxar mais da defesa, mas eu aguento o tranco. Pode mandar.` },
          { key: "sw_tr2", text: `Se alguém cansar no segundo tempo eu fecho o espaço na raça.` },
          { key: "sw_tr3", text: `Mesmo mais exposto atrás, eu garanto a primeira trava na área.` }
        ],
        POOR: [
          { key: "sw_bd1", text: `Deixar a defesa exposta assim contra ${opp} me preocupa bastante, professor.` },
          { key: "sw_bd2", text: `Não concordo com esse caminho, mas não vou abandonar minha área.` },
          { key: "sw_bd3", text: `Vai exigir milagre na cobertura lá atrás se eles contra-atacarem.` }
        ],
        CHIME_RAGE: [
          { key: "sw_cr1", text: `Ei, foco. Lá atrás eu preciso que vocês se falem direito, não que briguem.` },
          { key: "sw_cr2", text: `Respirem os dois. Quando a bola rolar eu quero todo mundo inteiro.` },
          { key: "sw_cr3", text: `União defensiva começa aqui no grupo, não deixem o clima rachar.` },
          { key: "sw_cr4", text: `Já enfrentei jogos duros antes e garanto: time dividido perde sozinho.` }
        ],
        CHIME_HYP: [
          { key: "sw_ch1", text: `Boa iniciativa. Quando recuperar atrás eu já mando a bola direto pra vocês.` },
          { key: "sw_ch2", text: `Firmeza. Se encaixar no treino ninguém para.` },
          { key: "sw_ch3", text: `Lá atrás eu seguro a onda pra vocês testarem isso com calma.` },
          { key: "sw_ch4", text: `Gostei da coragem! Vai pegar ${opp} desprevenido.` }
        ]
      },

      SPEED_SPARK: {
        GREAT: [
          { key: "ss_g1", text: `Vambora!! Se a bola cair no espaço eu disparo antes mesmo da zaga de ${opp} piscar!` },
          { key: "ss_g2", text: mv.cat === "OF" || mv.cat === "SH" ? `Curti demais!! Já tô imaginando a velocidade que a gente vai pegar ${mCom}!` : `Curti demais!! Já tô imaginando a velocidade da nossa saída de bola contra ${opp}!` },
          { key: "ss_g3", text: `Partiu campo agora!! Quero testar esse arranque no treino antes de esfriar!` },
          { key: "ss_g4", text: `Ritmo lá em cima, professor!! Desse jeito ${opp} não vê a placa!` }
        ],
        GOOD: [
          { key: "ss_ok1", text: `Fechado! Se acelerar no contra-ataque a gente pega ${opp} todo aberto.` },
          { key: "ss_ok2", text: `Beleza ${other}, só lança na corrida que eu chego primeiro!` },
          { key: "ss_ok3", text: `Tô pronto já! É só soar o apito que eu decolo!` }
        ],
        TRADEOFF: [
          { key: "ss_tr1", text: `Puxado na correria? Deixa comigo que perna aqui não falta!` },
          { key: "ss_tr2", text: `Pode exigir o ritmo alto, eu aguento ir e voltar o jogo todo.` },
          { key: "ss_tr3", text: `Se cansar no fim a gente decide nos primeiros 20 minutos!` }
        ],
        POOR: [
          { key: "ss_bd1", text: `Poxa, segurar tanto o ritmo assim tira meu melhor ponto em campo.` },
          { key: "ss_bd2", text: `Beleza então... só achei lento demais pra pegar ${opp}.` },
          { key: "ss_bd3", text: `Vou obedecer, mas se precisar de arrancada vai fazer falta.` }
        ],
        CHIME_RAGE: [
          { key: "ss_cr1", text: `Gente, menos briga no chat e mais pique no campo, pfvr!` },
          { key: "ss_cr2", text: `Enquanto vocês digitam textão ${opp} tá treinando lá kkk bora focar!` },
          { key: "ss_cr3", text: `Deixem essa treta pra trás rapidão antes que esfrie nosso ritmo!` },
          { key: "ss_cr4", text: `Vambora resolver correndo no rachão em vez de ficar no clima pesado!` }
        ],
        CHIME_HYP: [
          { key: "ss_ch1", text: `Opa! Se for jogada em velocidade pode me chamar na hora!` },
          { key: "ss_ch2", text: `Se eu puxar o marcador no drible sobra limpo pra vocês!` },
          { key: "ss_ch3", text: `Velocidade pura nisso aí!! Quando lançarem na ponta já tô lá!` },
          { key: "ss_ch4", text: `Só dar o toque na frente que eu acompanho qualquer arrancada!` }
        ]
      },

      HEART_TEAM: {
        GREAT: [
          { key: "ht_g1", text: `Muito bom ouvir isso, professor! Dá uma confiança enorme pra todo mundo.` },
          { key: "ht_g2", text: `Valeu mesmo, galera. Assim a gente joga leve e dando o máximo contra ${opp}!` },
          { key: "ht_g3", text: coopMove ? `A gente conseguiu encaixar ${moveWithArticle(coopMove)}!! Nem acredito, bora mostrar pro estádio inteiro!` : `Bora! Eu ajudo no que precisar pro time funcionar 100%.` },
          { key: "ht_g4", text: `Quando todo mundo se apoia assim, o jogo flui naturalmente!` }
        ],
        GOOD: [
          { key: "ht_ok1", text: `Boa, professor! Tmj time, vamos pra cima de ${opp} unidos.` },
          { key: "ht_ok2", text: `Gostei da ideia, ${other}. Se der tudo certo hoje a gente comemora depois!` },
          { key: "ht_ok3", text: `Show! Todo mundo junto fica bem mais tranquilo.` }
        ],
        TRADEOFF: [
          { key: "ht_tr1", text: `Justo! Cada um faz um esforço a mais e a gente compensa junto em campo.` },
          { key: "ht_tr2", text: `Combinado então. Ninguém vai deixar ninguém na mão hoje.` },
          { key: "ht_tr3", text: `Topado! Se precisar de cobertura eu dou uma força extra.` }
        ],
        POOR: [
          { key: "ht_bd1", text: `Ficou meio estranho esse clima... tomara que dê tudo certo no jogo.` },
          { key: "ht_bd2", text: `Vou fazer minha parte direitinho, mas não fiquei tão seguro não.` },
          { key: "ht_bd3", text: `Vamos manter a calma pessoal, a gente ainda se ajuda dentro de campo.` }
        ],
        CHIME_RAGE: [
          { key: "ht_cr1", text: `Calma galera, a gente se ajuda todo dia no treino, não vale brigar por isso.` },
          { key: "ht_cr2", text: `Bora conversar de boa, faltando pouco pra enfrentar ${opp}.` },
          { key: "ht_cr3", text: `Todo mundo quer o mesmo resultado aqui, só precisamos alinhar o passo.` },
          { key: "ht_cr4", text: `Não deixem um mal-entendido apagar o esforço da semana inteira.` }
        ],
        CHIME_HYP: [
          { key: "ht_ch1", text: `Caramba, que daora! Se eu puder ajudar na tabela só falar!` },
          { key: "ht_ch2", text: `Tô animado pra ver vocês soltando isso no jogo!` },
          { key: "ht_ch3", text: `Que entrosamento bonito tá ficando entre vocês!` },
          { key: "ht_ch4", text: `Tamo torcendo e correndo junto por vocês em campo!` }
        ]
      }
    };

    return banks[voice] || banks.HEART_TEAM;
  }

  function getCategoryCoherentPool(kind, category, voice, quality, ctx = {}) {
    const opp = ctx.oppName || "o adversário";
    const tac = humanizeTacticalChangeForChat(ctx.tacText || "");
    const coop = ctx.coopMove || "";
    const coopCat = ctx.coopCat || "SH";
    const other = ctx.otherName || "pessoal";

    // DILEMA antes da resposta do técnico: nunca comemora decisão antecipada e foca nos dois lados da escolha
    if (kind === "CHIME" && ctx.interactionMode === "DILEMMA") {
      const dilemmaChimes = {
        CAPTAIN_FIRE: [
          { key: "cd_cf1", text: `Os dois caminhos têm valor contra ${opp}, só precisamos decidir juntos e ir com tudo!` },
          { key: "cd_cf2", text: `Não importa o lado escolhido, o grupo inteiro vai abraçar e correr dobrado!` },
          { key: "cd_cf3", text: `Bora ouvir o comando e fechar questão logo antes do treino começar!` }
        ],
        COLD_ACE: [
          { key: "cd_ca1", text: `Os dois pontos fazem sentido. Falta definir qual vale mais contra ${opp}.` },
          { key: "cd_ca2", text: `Sem perder tempo. Decidam logo pra gente treinar.` },
          { key: "cd_ca3", text: `Só não fiquem no meio do caminho.` }
        ],
        TACTICIAN: [
          { key: "cd_tc1", text: `Cada opção mexe num equilíbrio diferente do time contra ${opp}. Depende do risco que queremos correr.` },
          { key: "cd_tc2", text: `Um lado garante segurança, o outro força o erro de ${opp}. Boa dúvida pro vestiário.` },
          { key: "cd_tc3", text: `Olhando pelo mapa do campo, as duas escolhas pedem ajustes distintos no meio.` }
        ],
        HOTHEAD: [
          { key: "cd_hh1", text: `Eu já tenho meu lado preferido nessa história aí, bora bater o martelo logo!` },
          { key: "cd_hh2", text: `Prefiro arriscar pra ganhar de ${opp} do que ficar em cima do muro!` },
          { key: "cd_hh3", text: `Seja o que for, ninguém pode entrar meia-boca depois!` }
        ],
        REBEL_TROLL: [
          { key: "cd_rt1", text: `Clássico dilema do grupo kkk quero só ver que lado vai levar essa.` },
          { key: "cd_rt2", text: `Se ninguém decidir logo a gente tira no par ou ímpar kkk` },
          { key: "cd_rt3", text: `Cada um defendendo o seu lado aí tá melhor que mesa redonda kkk` }
        ],
        DIVINE_PRIDE: [
          { key: "cd_dp1", text: `Duas filosofias bem claras. Resta saber qual combina melhor com a nossa ambição.` },
          { key: "cd_dp2", text: `Qualquer decisão tomada com firmeza nos deixa acima de ${opp}.` },
          { key: "cd_dp3", text: `Escolham a opção que mais valoriza o nosso talento em campo.` }
        ],
        CHILL_JOKER: [
          { key: "cd_cj1", text: `Rapaz, essa dividida aí deixou até o grupo pensativo kkk` },
          { key: "cd_cj2", text: `Pior que faz sentido o que os dois falaram, ${other}!` },
          { key: "cd_cj3", text: `Seja qual for o plano contra ${opp}, eu fecho com a galera!` }
        ],
        STOIC_WALL: [
          { key: "cd_sw1", text: `Só espero que a escolha não deixe nossa linha vulnerável atrás.` },
          { key: "cd_sw2", text: `Precisamos de uma diretriz clara pra todo mundo saber seu papel.` },
          { key: "cd_sw3", text: `Quando definirmos o rumo, eu garanto a cobertura no meu setor.` }
        ],
        SPEED_SPARK: [
          { key: "cd_ss1", text: `Por mim vamos pro caminho que deixar o jogo mais rápido contra ${opp}!` },
          { key: "cd_ss2", text: `Boa discussão! Só definam logo pro treino render.` },
          { key: "cd_ss3", text: `Se abrir espaço pra correr, eu apoio na hora!` }
        ],
        HEART_TEAM: [
          { key: "cd_ht1", text: `Legal ver todo mundo dando opinião sincera pelo bem do time.` },
          { key: "cd_ht2", text: `Independente do que for definido, vamos estar juntos nessa contra ${opp}.` },
          { key: "cd_ht3", text: `Os dois argumentos ajudam o grupo a crescer!` }
        ]
      };
      return dilemmaChimes[voice] || dilemmaChimes.HEART_TEAM;
    }

    // ELOGIO pré-decisão: exalta companheiros e grupo SEM agradecer decisão do técnico antes da hora
    if (kind === "CHIME" && category === "ELOGIO") {
      const chimeElogio = {
        CAPTAIN_FIRE: [
          { key: "ce_cf1", text: `Dá gosto demais jogar num elenco que se apoia assim todo dia!!` },
          { key: "ce_cf2", text: `Com essa irmandade aqui dentro, ${opp} vai ter que suar dobrado!` },
          { key: "ce_cf3", text: `Todo mundo crescendo junto na hora certa do campeonato!` },
          { key: "ce_cf4", text: `Orgulho absurdo de dividir esse vestiário com vocês, ${other}!` }
        ],
        COLD_ACE: [
          { key: "ce_ca1", text: `Reconhecimento merecido. A entrega no treino está aparecendo.` },
          { key: "ce_ca2", text: `Bom momento do grupo. Agora manter esse padrão contra ${opp}.` },
          { key: "ce_ca3", text: `Entrosamento sólido. Faz diferença na hora decisiva.` },
          { key: "ce_ca4", text: `Continuem nesse ritmo sem perder foco.` }
        ],
        TACTICIAN: [
          { key: "ce_tc1", text: `Dá pra ver no campo: quando a sintonia sobe assim, os passes saem de olhos fechados.` },
          { key: "ce_tc2", text: `Cada setor tá entendendo o tempo do outro muito melhor contra ${opp}.` },
          { key: "ce_tc3", text: `Confiança mútua reduz erros de posicionamento pela metade.` },
          { key: "ce_tc4", text: `Esse equilíbrio emocional ajuda demais nas viradas de jogo.` }
        ],
        HOTHEAD: [
          { key: "ce_hh1", text: `É isso aí!! Moral nas alturas pra atropelar ${opp} sem dó!!` },
          { key: "ce_hh2", text: `Quando o grupo fecha desse jeito não tem zaga que aguente nossa pressão!` },
          { key: "ce_hh3", text: `Esse fogo no vestiário dá vontade de entrar em campo agora mesmo!` },
          { key: "ce_hh4", text: `Ninguém tira a confiança desse elenco hoje!!` }
        ],
        REBEL_TROLL: [
          { key: "ce_rt1", text: `Olha os caras se elogiando ao vivo kkk mas pior que tá merecido mesmo!` },
          { key: "ce_rt2", text: `Se continuarem jogando assim vou até ficar sem piada pra fazer no treino kkk` },
          { key: "ce_rt3", text: `Belo momento do time! Quero ver ${opp} segurar a onda agora!` },
          { key: "ce_rt4", text: `Até quem geralmente é calado tá sorrindo hoje kkk sinal bom!` }
        ],
        DIVINE_PRIDE: [
          { key: "ce_dp1", text: `A evolução coletiva deste grupo finalmente acompanha o nosso talento.` },
          { key: "ce_dp2", text: `Um elenco em harmonia assim transforma o jogo contra ${opp} em espetáculo.` },
          { key: "ce_dp3", text: `Justo reconhecer quem eleva o padrão dos treinos todos os dias.` },
          { key: "ce_dp4", text: `É dessa excelência que nascem as grandes campanhas.` }
        ],
        CHILL_JOKER: [
          { key: "ce_cj1", text: `Clima bom demais no grupo kkk dá até prazer acordar cedo pro treino!` },
          { key: "ce_cj2", text: `Aeee galera mandando bem demais! Tô me sentindo em família aqui!` },
          { key: "ce_cj3", text: `Quando o vestiário tá leve assim a bola até procura o gol sozinha kkk` },
          { key: "ce_cj4", text: `Só vitória e sintonia boa antes de pegar ${opp}!` }
        ],
        STOIC_WALL: [
          { key: "ce_sw1", text: `Essa confiança entre os setores deixa todo mundo mais seguro nas divididas.` },
          { key: "ce_sw2", text: `Treino sério e união sincera formam a base de uma equipe difícil de bater.` },
          { key: "ce_sw3", text: `Daqui de trás eu sinto como o time inteiro está correndo mais firme.` },
          { key: "ce_sw4", text: `Justíssimo o reconhecimento, ${other}. Seguimos firmes juntos.` }
        ],
        SPEED_SPARK: [
          { key: "ce_ss1", text: `Com o grupo embalado assim até os piques no fim do treino parecem leves!` },
          { key: "ce_ss2", text: `Essa energia positiva acelera o ritmo de todo mundo contra ${opp}!` },
          { key: "ce_ss3", text: `Daora demais ver a sintonia fluindo em cada tabela!` },
          { key: "ce_ss4", text: `Vamo com essa vibração toda pra cima de ${opp}!` }
        ],
        HEART_TEAM: [
          { key: "ce_ht1", text: `Bonito demais ver o grupo se valorizando assim fora e dentro de campo.` },
          { key: "ce_ht2", text: `Cada treino juntos deixa esse time ainda mais unido, ${other}!` },
          { key: "ce_ht3", text: `Com essa força coletiva, ninguém se sente sozinho contra ${opp}.` },
          { key: "ce_ht4", text: `Dá muito orgulho fazer parte desse elenco!` }
        ]
      };
      return chimeElogio[voice] || chimeElogio.HEART_TEAM;
    }

    // Resenha / vestiário leve: NUNCA mistura tática séria ou contra-ataque fora de contexto
    if (category === "RESENHA") {
      if (kind === "CHIME") {
        const chimeResenha = {
          CAPTAIN_FIRE: [
            { key: "cr_cf1", text: `Haha esse grupo não tem jeito mesmo! Só não vale perder a hora do treino depois.` },
            { key: "cr_cf2", text: `Kkk bom demais ver todo mundo leve antes de encarar ${opp}.` },
            { key: "cr_cf3", text: `Adoro essa energia no grupo! Só guardar fôlego pro aquecimento!` },
            { key: "cr_cf4", text: `Vestiário feliz joga muito melhor, bora manter o pique!` }
          ],
          COLD_ACE: [
            { key: "cr_ca1", text: `Vocês não param um minuto no grupo.` },
            { key: "cr_ca2", text: `Só guardem metade desse gás pro campo.` },
            { key: "cr_ca3", text: `Aproveitem a folga enquanto dá. Amanhã é sério.` },
            { key: "cr_ca4", text: `Foco também no descanso antes de ${opp}.` }
          ],
          TACTICIAN: [
            { key: "cr_tc1", text: `Pelo menos o astral do vestiário tá lá em cima hoje kkk` },
            { key: "cr_tc2", text: `Vocês distraem até a comissão técnica antes de ${opp} haha` },
            { key: "cr_tc3", text: `Um pouco de resenha ajuda a soltar a tensão antes do jogo.` },
            { key: "cr_tc4", text: `Só não virem a noite conversando no grupo hein pessoal haha` }
          ],
          HOTHEAD: [
            { key: "cr_hh1", text: `Quero só ver quem vai aguentar correr amanhã depois dessa resenha kkk` },
            { key: "cr_hh2", text: `Haha deixa o treino começar que eu quero ver a disposição de vocês!` },
            { key: "cr_hh3", text: `Se tiver desafio valendo algo depois do treino eu entro na hora!` },
            { key: "cr_hh4", text: `Resenha tá boa mas amanhã quero esse mesmo fogo contra ${opp}!` }
          ],
          REBEL_TROLL: [
            { key: "cr_rt1", text: `kkkkk alguém salva o print disso aqui pro técnico ver depois` },
            { key: "cr_rt2", text: `Se alguém tropeçar amanhã eu já sei o motivo hein kkk` },
            { key: "cr_rt3", text: `Eu sabia que esse assunto ia render pérola no grupo kkk` },
            { key: "cr_rt4", text: `Nunca decepcionam na bagunça pós-treino kkk` }
          ],
          DIVINE_PRIDE: [
            { key: "cr_dp1", text: `Curioso o senso de humor desse elenco às vésperas do jogo.` },
            { key: "cr_dp2", text: `Ao menos a confiança do vestiário está intacta antes de ${opp}.` },
            { key: "cr_dp3", text: `Vocês transformam qualquer pausa em teatro, impressionante.` },
            { key: "cr_dp4", text: `Contanto que durmam na hora certa, aproveitem o momento.` }
          ],
          CHILL_JOKER: [
            { key: "cr_cj1", text: `Kkkk já cheguei no grupo rindo! Tem mais história boa aí?` },
            { key: "cr_cj2", text: `Olha, eu não julgo não kkk depois do treino eu também capricho no lanche!` },
            { key: "cr_cj3", text: `Resenha de qualidade merece até figurinha nova no grupo kkk` },
            { key: "cr_cj4", text: `Por mim o vestiário ficava nessa vibe até depois da final kkk` }
          ],
          STOIC_WALL: [
            { key: "cr_sw1", text: `Haha só cuidado pra não pesar no aquecimento amanhã cedo.` },
            { key: "cr_sw2", text: `Tudo bem dar uma relaxada, só não deixem cair a concentração depois.` },
            { key: "cr_sw3", text: `Bom ver a turma sorrindo depois de tanta cobrança na semana.` },
            { key: "cr_sw4", text: `Só lembrem da hora de descansar direito pra encarar ${opp}.` }
          ],
          SPEED_SPARK: [
            { key: "cr_ss1", text: `kkkk ainda bem que eu queimo tudo no primeiro pique do treino!` },
            { key: "cr_ss2", text: `Esse chat rende demais todo dia antes dos jogos!` },
            { key: "cr_ss3", text: `Não pisca não que já tem mais piada chegando no grupo kkk` },
            { key: "cr_ss4", text: `Bora aproveitar a leveza pra recarregar a bateria pro próximo jogo!` }
          ],
          HEART_TEAM: [
            { key: "cr_ht1", text: `Haha adoro quando o grupo fica leve assim antes de entrar em campo!` },
            { key: "cr_ht2", text: `Faz bem dar uma risada junto pra quebrar a pressão antes de ${opp}.` },
            { key: "cr_ht3", text: `Esse clima de amizade é o que faz diferença nos momentos difíceis.` },
            { key: "cr_ht4", text: `Só risada boa com esse time kkk` }
          ]
        };
        return chimeResenha[voice] || chimeResenha.HEART_TEAM;
      }

      const wrapResenha = {
        GREAT: {
          CAPTAIN_FIRE: [
            { key: "wr_g_cf1", text: `Haha boa, professor!! Vestiário leve desse jeito joga muito mais solto!` },
            { key: "wr_g_cf2", text: `Aeee! Amanhã contra ${opp} a gente entrega o dobro dentro de campo!` },
            { key: "wr_g_cf3", text: `Esse clima unido dá uma força absurda pro time inteiro!` }
          ],
          COLD_ACE: [
            { key: "wr_g_ca1", text: `Se render em campo amanhã, tá valendo.` },
            { key: "wr_g_ca2", text: `Só não relaxem demais antes de ${opp}.` },
            { key: "wr_g_ca3", text: `Bom astral. Agora foco no próximo compromisso.` }
          ],
          TACTICIAN: [
            { key: "wr_g_tc1", text: `Clima leve assim limpa a cabeça pra tomarmos boas decisões em campo!` },
            { key: "wr_g_tc2", text: `Valeu professor, até o descanso rende mais com o grupo entrosado assim.` },
            { key: "wr_g_tc3", text: `Amanhã ninguém entra tenso demais contra ${opp}!` }
          ],
          HOTHEAD: [
            { key: "wr_g_hh1", text: `Aí sim!! Depois dessa moral, quero ver quem segura a gente!` },
            { key: "wr_g_hh2", text: `Partiu campo amanhã com sangue nos olhos e sorriso no rosto!` },
            { key: "wr_g_hh3", text: `Fechado! Vamos descontar essa pilha toda na bola!` }
          ],
          REBEL_TROLL: [
            { key: "wr_g_rt1", text: `Aí sim professor kkk sabia que ia entrar na resenha!` },
            { key: "wr_g_rt2", text: `Fechado, agora tá devendo uma pizza pra turma se ganharmos hein kkk` },
            { key: "wr_g_rt3", text: `Melhor técnico da liga, zero frescura no vestiário kkk` }
          ],
          DIVINE_PRIDE: [
            { key: "wr_g_dp1", text: `Excelente condução do ambiente, professor. Chegaremos leves e confiantes.` },
            { key: "wr_g_dp2", text: `Quando o espírito está em paz, o futebol flui como arte.` },
            { key: "wr_g_dp3", text: `Amanhã retribuiremos essa confiança em grande estilo.` }
          ],
          CHILL_JOKER: [
            { key: "wr_g_cj1", text: `Aeee!! Melhor técnico possível kkk vou dormir feliz hoje!` },
            { key: "wr_g_cj2", text: `Isso sim levanta a moral do grupo inteiro!!` },
            { key: "wr_g_cj3", text: `Já garanti minha risada do dia, amanhã o pé vai estar leve!` }
          ],
          STOIC_WALL: [
            { key: "wr_g_sw1", text: `Muito bom manter a união leve assim antes de encarar ${opp}.` },
            { key: "wr_g_sw2", text: `Grupo feliz corre pelo companheiro do lado até o fim.` },
            { key: "wr_g_sw3", text: `Boa, professor! Agora descanso caprichado pro elenco.` }
          ],
          SPEED_SPARK: [
            { key: "wr_g_ss1", text: `Vambora!! Astral lá em cima e perna leve pro jogo de amanhã!` },
            { key: "wr_g_ss2", text: `Showww! Clima bom assim dá vontade até de fazer tiro extra no treino!` },
            { key: "wr_g_ss3", text: `Tudo certo aqui no grupo, amanhã é dia de voar!` }
          ],
          HEART_TEAM: [
            { key: "wr_g_ht1", text: `É disso que a gente precisava! Todo mundo unido e sorrindo antes de enfrentar ${opp}!` },
            { key: "wr_g_ht2", text: `Quando o vestiário tá leve assim, ninguém deixa companheiro na mão em campo.` },
            { key: "wr_g_ht3", text: `Valeu por cuidar do astral do grupo, professor!` }
          ],
          DEFAULT: [
            { key: "wr_g_df1", text: `Combinado, professor! O clima no grupo ficou leve demais agora!` },
            { key: "wr_g_df2", text: `Haha fechou! Amanhã contra ${opp} todo mundo entra com o astral lá em cima.` },
            { key: "wr_g_df3", text: `Merecido depois da semana puxada de treinos!` }
          ]
        },
        GOOD: {
          COLD_ACE: [
            { key: "wr_ok_ca1", text: `Justo. Hora de descansar pro jogo.` },
            { key: "wr_ok_ca2", text: `Certo. Foco amanhã.` },
            { key: "wr_ok_ca3", text: `Entendido. Cada um faz a sua parte.` }
          ],
          REBEL_TROLL: [
            { key: "wr_ok_rt1", text: `Beleza professor, tá bom até demais kkk` },
            { key: "wr_ok_rt2", text: `Recado dado hein galera, sem exagero hoje!` },
            { key: "wr_ok_rt3", text: `Justo kkk pelo menos não cortou a resenha inteira.` }
          ],
          CHILL_JOKER: [
            { key: "wr_ok_cj1", text: `Tranquilo! Já tá de bom tamanho pro nosso grupo kkk` },
            { key: "wr_ok_cj2", text: `Fechado chefia! Agora sim partiu descanso.` },
            { key: "wr_ok_cj3", text: `Showw! Já vou até guardar o celular e dormir cedo hoje.` }
          ],
          DEFAULT: [
            { key: "wr_ok_df1", text: `Tudo certo então! Deu pra dar boas risadas e manter a cabeça no jogo.` },
            { key: "wr_ok_df2", text: `Combinado! Amanhã cedo estamos inteiros pro aquecimento.` },
            { key: "wr_ok_df3", text: `Boa, professor! Equilíbrio certinho no vestiário.` },
            { key: "wr_ok_df4", text: `Fechado! Vamo com o espírito leve enfrentar ${opp}.` }
          ]
        },
        TRADEOFF: {
          COLD_ACE: [
            { key: "wr_tr_ca1", text: `Aceito os limites. O jogo contra ${opp} exige cabeça no lugar.` },
            { key: "wr_tr_ca2", text: `Decisão sensata.` },
            { key: "wr_tr_ca3", text: `Justo. Sem distrações até o apito.` }
          ],
          REBEL_TROLL: [
            { key: "wr_tr_rt1", text: `Tudo bem, professor, dessa vez eu dou uma segurada kkk` },
            { key: "wr_tr_rt2", text: `Equilíbrio diplomático, gostei de ver.` }
          ],
          CHILL_JOKER: [
            { key: "wr_tr_cj1", text: `Beleza, só metade da zoeira hoje então kkk` },
            { key: "wr_tr_cj2", text: `Tranquilo, depois do jogo a gente dobra a comemoração!` }
          ],
          DEFAULT: [
            { key: "wr_tr_df1", text: `Justo, professor! Deu uma segurada boa sem perder o foco antes de ${opp}.` },
            { key: "wr_tr_df2", text: `Anotado! Cada um sabe o limite antes de decisão.` },
            { key: "wr_tr_df3", text: `Combinado, bora fechar a noite tranquilos!` },
            { key: "wr_tr_df4", text: `Beleza, foco na medida certa sem cortar o clima!` }
          ]
        },
        POOR: {
          COLD_ACE: [
            { key: "wr_bd_ca1", text: `Tanto faz. Concentração pra amanhã.` },
            { key: "wr_bd_ca2", text: `Fim de papo.` }
          ],
          CHILL_JOKER: [
            { key: "wr_bd_cj1", text: `Poxa, achei que ia levar mais na esportiva kkk bora dormir logo então.` },
            { key: "wr_bd_cj2", text: `Eita, clima fechou do nada kkk vou até desligar o celular.` },
            { key: "wr_bd_cj3", text: `Beleza né... acabou a diversão de hoje, fui dormir kkk` }
          ],
          REBEL_TROLL: [
            { key: "wr_bd_rt1", text: `Vish, zero humor hoje hein professor kkk fui!` },
            { key: "wr_bd_rt2", text: `Ok ok, clima de quartel ativado.` },
            { key: "wr_bd_rt3", text: `Silêncio no grupo então kkk até amanhã!` }
          ],
          DEFAULT: [
            { key: "wr_bd_df1", text: `Entendido... acabou a resenha por hoje então, galera.` },
            { key: "wr_bd_df2", text: `Ficou meio pesado o papo, mas amanhã a gente responde em campo.` },
            { key: "wr_bd_df3", text: `Certo, técnico. Todo mundo focado amanhã.` },
            { key: "wr_bd_df4", text: `Pessoal deu uma murchada aqui, mas amanhã passa.` }
          ]
        }
      };
      const qKey = quality === "GREAT" || quality === "GOOD" || quality === "TRADEOFF" ? quality : "POOR";
      return wrapResenha[qKey][voice] || wrapResenha[qKey].DEFAULT;
    }

    // Estudo do Rival: chime-ins táticos coerentes para TODAS as 10 vozes
    if (category === "TATICA_RIVAL" && kind === "CHIME") {
      const chimeTat = {
        TACTICIAN: [
          { key: "ct_tc1", text: `Concordo com a leitura. Contra ${opp}, quem dominar o meio controla o placar.` },
          { key: "ct_tc2", text: `Se o ataque deles aperta pelos lados, ajustar o tempo do passe já resolve metade.` },
          { key: "ct_tc3", text: `Reparei que a linha defensiva de ${opp} sobe descoordenada quando viramos a bola rápido.` },
          { key: "ct_tc4", text: `Se fecharmos a saída curta deles pelo centro, o goleiro vai ter que rifar toda hora.` }
        ],
        COLD_ACE: [
          { key: "ct_ca1", text: `Só me digam onde querem que eu ataque contra ${opp}.` },
          { key: "ct_ca2", text: `Se abrir espaço na área deles eu resolvo.` },
          { key: "ct_ca3", text: `Leitura clara. Só executar quando o jogo começar.` },
          { key: "ct_ca4", text: `A zaga de ${opp} vacila se receber pressão contínua.` }
        ],
        CAPTAIN_FIRE: [
          { key: "ct_cf1", text: `Boa visão! Se o time todo se ajudar na volta defensiva, ${opp} não passa!` },
          { key: "ct_cf2", text: `Tamo ligado nesse detalhe! Só dar o sinal que a gente ajusta na hora.` },
          { key: "ct_cf3", text: `É estudando ${opp} assim antes do apito que a gente sai na frente!` },
          { key: "ct_cf4", text: `Se cada um cobrir o setor do parceiro, esse esquema funciona 100%!` }
        ],
        STOIC_WALL: [
          { key: "ct_sw1", text: `Do meu setor também dá pra fechar esse corredor de ${opp}.` },
          { key: "ct_sw2", text: `Se combinarmos a cobertura atrás, ninguém entra livre.` },
          { key: "ct_sw3", text: `A linha de trás já sabe onde apertar contra os pontas de ${opp}.` },
          { key: "ct_sw4", text: `Comunicação constante lá atrás evita surpresa em contra-ataque.` }
        ],
        SPEED_SPARK: [
          { key: "ct_ss1", text: `Se der brecha nas costas da linha de ${opp}, eu chego primeiro nessa bola!` },
          { key: "ct_ss2", text: `Só me acionarem rápido quando roubarmos no meio.` },
          { key: "ct_ss3", text: `Reparei nos laterais de ${opp}: quando sobem, demoram muito pra voltar!` },
          { key: "ct_ss4", text: `Dá pra explorar esse corredor na velocidade sem dar chance de recuperação!` }
        ],
        HOTHEAD: [
          { key: "ct_hh1", text: `Sem mistério: é pressionar a saída de ${opp} até sufocar eles!` },
          { key: "ct_hh2", text: `Não podemos deixar os criadores de ${opp} pensarem com a bola no pé!` },
          { key: "ct_hh3", text: `Se o plano for ir pra cima e abafar na área deles, eu assino embaixo!` },
          { key: "ct_hh4", text: `O ponto fraco deles aparece na hora que a dividida aperta!` }
        ],
        REBEL_TROLL: [
          { key: "ct_rt1", text: `Se ${opp} já tá previsível no vídeo, imagina quando mudarmos o passo no jogo kkk` },
          { key: "ct_rt2", text: `Apanhei uns cacoetes do goleiro de ${opp} também, ele sempre atrasa um segundo pra cair.` },
          { key: "ct_rt3", text: `Boa sacada! Se enganarmos eles no primeiro tempo já desmonta o plano todo.` },
          { key: "ct_rt4", text: `Adoro quando o time descobre onde o rival se aperta sozinho kkk` }
        ],
        DIVINE_PRIDE: [
          { key: "ct_dp1", text: `Observação precisa. Explorando essa brecha, ${opp} não encontrará resposta tática.` },
          { key: "ct_dp2", text: `Conhecendo os padrões de ${opp}, nossa superioridade técnica se impõe naturalmente.` },
          { key: "ct_dp3", text: `Ajuste elegante que coloca o controle da partida nas nossas mãos.` },
          { key: "ct_dp4", text: `Cada fraqueza mapeada aproxima nossa equipe de uma vitória segura.` }
        ],
        CHILL_JOKER: [
          { key: "ct_cj1", text: `Rapaz, olhando desse jeito ${opp} parece até mais fácil de marcar haha` },
          { key: "ct_cj2", text: `Tô anotando tudo aqui mentalmente kkk depois não falem que não prestei atenção!` },
          { key: "ct_cj3", text: `Boa leitura! Assim até quem tá lá trás já sabe onde a bola vai pingar!` },
          { key: "ct_cj4", text: `Gostei do estudo, dá muita calma saber o que ${opp} vai tentar!` }
        ],
        HEART_TEAM: [
          { key: "ct_ht1", text: `Bem observado! Conversando assim todo mundo entra sabendo o que esperar de ${opp}.` },
          { key: "ct_ht2", text: `Cada detalhe desses ajuda o setor vizinho a fechar junto na hora H.` },
          { key: "ct_ht3", text: `Se todo mundo acompanhar essa movimentação, ninguém fica perdido em campo.` },
          { key: "ct_ht4", text: `Ótima troca de ideias antes de entrarmos no aquecimento contra ${opp}.` }
        ]
      };
      return chimeTat[voice] || chimeTat.HEART_TEAM;
    }

    // Wrap-up específico por categoria quando há ajuste tático ou técnica combinada
    if (kind === "WRAP" && coop && (quality === "GREAT" || quality === "GOOD")) {
      const mCoop = moveWithArticle(coop);
      const targetReaction =
        coopCat === "DF" || coopCat === "GK"
          ? `Quero ver o ataque de ${opp} passar por essa barreira!`
          : coopCat === "OF"
          ? `A marcação de ${opp} vai ficar perdida com esse giro!`
          : `O goleiro de ${opp} não segura isso nunca!`;
      const coopLines = {
        CAPTAIN_FIRE: [
          { key: "wc_cf1", text: `${mCoop.charAt(0).toUpperCase() + mCoop.slice(1)} encaixou bonito demais!! Quero soltar logo contra ${opp}!` },
          { key: "wc_cf2", text: `Sintonia absurda!! Quando sair ${mCoop} no jogo o estádio vem abaixo!` }
        ],
        COLD_ACE: [
          { key: "wc_ca1", text: `${mCoop.charAt(0).toUpperCase() + mCoop.slice(1)} ficou limpa. Só chamar na hora certa.` },
          { key: "wc_ca2", text: `Movimento limpo. Vamos usar contra ${opp}.` }
        ],
        TACTICIAN: [
          { key: "wc_tc1", text: `O tempo de bola ${moveWithArticle(coop, "de")} ficou perfeito pra surpreender ${opp}.` },
          { key: "wc_tc2", text: `Essa combinação quebra qualquer linha compacta de ${opp}.` }
        ],
        HOTHEAD: [
          { key: "wc_hh1", text: `${mCoop.charAt(0).toUpperCase() + mCoop.slice(1)} tá braba demais!! ${targetReaction}` },
          { key: "wc_hh2", text: `Agora sim temos uma arma absurda pra cima deles!!` }
        ],
        REBEL_TROLL: [
          { key: "wc_rt1", text: `Imagina a cara do time de ${opp} levando ${mCoop} do nada kkk` },
          { key: "wc_rt2", text: `Pior que ${mCoop} saiu limpa de primeira kkk quero ver segurarem!` }
        ],
        DIVINE_PRIDE: [
          { key: "wc_dp1", text: `Uma obra de arte em movimento: ${mCoop} vai brilhar contra ${opp}.` },
          { key: "wc_dp2", text: `Poucas duplas conseguem executar ${mCoop} com tamanha classe.` }
        ],
        CHILL_JOKER: [
          { key: "wc_cj1", text: `Olha só, até no improviso ${mCoop} saiu bonita demais kkk` },
          { key: "wc_cj2", text: `Aposto que a arquibancada vai pirar quando soltarmos ${mCoop}!` }
        ],
        STOIC_WALL: [
          { key: "wc_sw1", text: `Execução sólida em ${mCoop}. Agora é repetir no jogo com confiança.` },
          { key: "wc_sw2", text: `Com ${mCoop} alinhada no treino, ganhamos peso em todo lance decisivo.` }
        ],
        SPEED_SPARK: [
          { key: "wc_ss1", text: `A velocidade de saída ${moveWithArticle(coop, "de")} tá absurda! Ninguém acompanha!` },
          { key: "wc_ss2", text: `Quero puxar contra-ataque e fechar logo com ${mCoop}!` }
        ],
        HEART_TEAM: [
          { key: "wc_ht1", text: `É emocionante ver como nossa amizade virou ${mCoop} dentro de campo!` },
          { key: "wc_ht2", text: `Jogar junto assim dá outra força. ${mCoop.charAt(0).toUpperCase() + mCoop.slice(1)} é a cara desse grupo!` }
        ],
        DEFAULT: [
          { key: "wc_df1", text: `Incrível termos fechado ${mCoop}! Vai ser arma pesada contra ${opp}!` },
          { key: "wc_df2", text: `Ficou absurdo esse encaixe em ${mCoop}! Orgulho demais dessa parceria!` }
        ]
      };
      return coopLines[voice] || coopLines.DEFAULT;
    }

    if (kind === "WRAP" && tac && (quality === "GREAT" || quality === "GOOD" || quality === "TRADEOFF")) {
      const tacLines = {
        TACTICIAN: [
          { key: "wt_tc1", text: `Anotado, vamos com ${tac}. Isso encaixa certinho pra enfrentar ${opp}.` },
          { key: "wt_tc2", text: `Com ${tac}, nossa saída e recomposição ficam bem mais alinhadas.` }
        ],
        STOIC_WALL: [
          { key: "wt_sw1", text: `Beleza, fechou em ${tac}. Já me preparo com o setor todo.` },
          { key: "wt_sw2", text: `Garanto a cobertura lá atrás dentro desse ajuste de ${tac}.` }
        ],
        COLD_ACE: [
          { key: "wt_ca1", text: `Certo, apostamos em ${tac}. Foco em campo.` },
          { key: "wt_ca2", text: `Ajuste feito em ${tac}. Agora é jogar.` }
        ],
        CAPTAIN_FIRE: [
          { key: "wt_cf1", text: `Fechou em ${tac}!! Agora é executar com garra contra ${opp}!` },
          { key: "wt_cf2", text: `Todo mundo ligado na movimentação de ${tac} pro próximo jogo!` }
        ],
        HOTHEAD: [
          { key: "wt_hh1", text: `Bora pra cima com ${tac}!! Quero ver quem para a gente!` },
          { key: "wt_hh2", text: `Gostei da pegada em ${tac}! É assim que se entra em jogo grande!` }
        ],
        REBEL_TROLL: [
          { key: "wt_rt1", text: `Olha, apostar em ${tac} contra ${opp} pode render demais kkk` },
          { key: "wt_rt2", text: `Se ${tac} surpreender eles logo no começo vai ser lindo kkk` }
        ],
        DIVINE_PRIDE: [
          { key: "wt_dp1", text: `Decisão cirúrgica em ${tac}. ${opp} não terá saída.` },
          { key: "wt_dp2", text: `Com ${tac} bem executado, controlamos o espetáculo.` }
        ],
        CHILL_JOKER: [
          { key: "wt_cj1", text: `Demorou professor, vamos de ${tac} e já era!` },
          { key: "wt_cj2", text: `Anotado sobre ${tac} kkk agora ninguém se perde no campinho!` }
        ],
        SPEED_SPARK: [
          { key: "wt_ss1", text: `Com ${tac} eu já sei exatamente o corredor pra acelerar!` },
          { key: "wt_ss2", text: `Partiu treinar ${tac} na velocidade máxima!` }
        ],
        HEART_TEAM: [
          { key: "wt_ht1", text: `Todo mundo fechado em ${tac}! Assim a gente se ajuda bem mais em campo.` },
          { key: "wt_ht2", text: `Pode contar comigo pra sustentar ${tac} ao lado do grupo!` }
        ],
        DEFAULT: [
          { key: "wt_df1", text: `Combinado em ${tac}! Todo mundo na mesma página pro próximo jogo.` },
          { key: "wt_df2", text: `Anotado o plano em ${tac}! Agora é executar bem contra ${opp}.` }
        ]
      };
      return tacLines[voice] || tacLines.DEFAULT;
    }

    return null;
  }

  function getLastPlayerSpeaker(messages) {
    if (!Array.isArray(messages) || messages.length === 0) return { idx: -1, name: "" };
    for (let i = messages.length - 1; i >= 0; i--) {
      const m = messages[i];
      if (!m || m.speakerRole === "SYSTEM") continue;
      if (m.speakerRole === "COACH") return { idx: -1, name: "" };
      return {
        idx: Number.isInteger(m.senderIdx) ? m.senderIdx : -1,
        name: String(m.speakerName || "").trim()
      };
    }
    return { idx: -1, name: "" };
  }

  function getPostCoachSpoken(messages) {
    const idxs = new Set();
    const names = new Set();
    if (!Array.isArray(messages) || messages.length === 0) return { idxs, names };
    for (let i = messages.length - 1; i >= 0; i--) {
      const m = messages[i];
      if (!m || m.speakerRole === "SYSTEM") continue;
      if (m.speakerRole === "COACH") break;
      if (Number.isInteger(m.senderIdx) && m.senderIdx >= 0) idxs.add(m.senderIdx);
      const nm = String(m.speakerName || "").trim();
      if (nm) names.add(nm);
    }
    return { idxs, names };
  }

  function buildDynamicGroupChimeIns(participants, coreCount, category, interactionMode, ctx = {}, t = (typeof state !== "undefined" ? state.tournament : null)) {
    const out = [];
    if (!Array.isArray(participants) || participants.length <= coreCount) return out;
    const opp = ctx.oppName || "o próximo time";
    const a0 = participants[0] || { name: "Parceiro" };
    const a1 = participants[1] || a0;
    let lastSp = getLastPlayerSpeaker(ctx.existingMessages);
    const threadUsedTexts = new Set(
      (Array.isArray(ctx.existingMessages) ? ctx.existingMessages : [])
        .map((m) => String(m?.text || "").trim().toLowerCase())
        .filter(Boolean)
    );

    for (let idx = coreCount; idx < participants.length; idx++) {
      if (idx === coreCount + 1 && interactionMode !== "AUTO_COMPLETE" && Math.random() > 0.72) continue;
      if (idx >= coreCount + 2 && interactionMode !== "AUTO_COMPLETE") continue;

      const actor = participants[idx];
      if (!actor) continue;
      if (idx === lastSp.idx || (lastSp.name && String(actor.name || "").trim() === lastSp.name)) continue;
      const persona = resolveInazumaPersona(actor);
      const otherActor = idx % 2 === 0 ? a0 : a1;
      const otherShort = shortFirstName(otherActor);
      const bank = getPersonaReplyBank(persona.voice, {
        actor,
        oppName: opp,
        sigMove: actor.sigMove || actor.shMove || "minha técnica",
        sigMoveCat: actor.sigMoveCat,
        otherName: otherShort
      });

      let chosenPool = getCategoryCoherentPool("CHIME", category, persona.voice, "GOOD", {
        oppName: opp,
        interactionMode,
        otherName: otherShort
      });
      let tone = "normal";
      if (interactionMode === "DILEMMA" && chosenPool) {
        tone = category === "RAIVA" ? "tense" : "normal";
      } else if (category === "ELOGIO") {
        chosenPool = chosenPool || bank.CHIME_HYP;
        tone = "praise";
      } else if (category === "RAIVA") {
        chosenPool = bank.CHIME_RAGE || chosenPool;
        tone = persona.voice === "REBEL_TROLL" ? "normal" : "tense";
      } else if (category === "CRIAR_TECNICA") {
        chosenPool = bank.CHIME_HYP || chosenPool;
        tone = "idea";
      } else if (category === "TATICA_RIVAL") {
        tone = persona.voice === "TACTICIAN" ? "idea" : "normal";
      } else if (category === "RESENHA") {
        tone = persona.voice === "CHILL_JOKER" || persona.voice === "REBEL_TROLL" ? "hype" : "normal";
      }

      const poolArr = chosenPool || bank.CHIME_HYP || bank.GOOD;
      const picked = pickFreshWeighted(t, poolArr, threadUsedTexts);
      const rawLine = picked?.text || `Tamo junto nessa contra ${opp}, ${otherShort}!`;
      const norm = String(rawLine).trim().toLowerCase();
      if (threadUsedTexts.has(norm)) continue;
      threadUsedTexts.add(norm);
      if (typeof mkSpontaneousMsg === "function") {
        out.push(mkSpontaneousMsg(participants, idx, rawLine, tone));
        lastSp = { idx, name: String(actor.name || "").trim() };
      }
    }
    return out;
  }

  function buildDynamicSilentResolution(participants, coreCount, silentMatured, category, ctx = {}, t = (typeof state !== "undefined" ? state.tournament : null)) {
    if (typeof mkSpontaneousMsg !== "function" || !Array.isArray(participants) || participants.length === 0) return [];
    const opp = ctx.oppName || "o adversário";
    const lastSp = getLastPlayerSpeaker(ctx.existingMessages);
    const swap01 = participants.length >= 2 && (lastSp.idx === 0 || (lastSp.name && String(participants[0]?.name || "").trim() === lastSp.name));
    const firstIdx = swap01 ? 1 : 0;
    const secondIdx = swap01 ? 0 : 1;
    const a0 = participants[firstIdx] || participants[0] || { name: "Jogador" };
    const a1 = participants[secondIdx] || a0;
    const p0 = resolveInazumaPersona(a0).voice;
    const p1 = resolveInazumaPersona(a1).voice;
    const n0 = shortFirstName(a0);
    const n1 = shortFirstName(a1);

    const open0 = p0 === "COLD_ACE"
      ? `O professor só leu. Quer que a gente resolva sozinho.`
      : p0 === "REBEL_TROLL"
      ? `kkkk o técnico meteu só um visualizado e sumiu, brabo.`
      : p0 === "HOTHEAD"
      ? `Ótimo, o técnico nem respondeu... deixou na nossa mão mesmo.`
      : `Parece que o professor visualizou e confiou que a gente se acerta por aqui.`;

    const bad0 = p0 === "HOTHEAD"
      ? `Sério que o técnico só olhou a mensagem e ignorou?! Assim não dá!`
      : p0 === "REBEL_TROLL"
      ? `Vácuo ao vivo kkkk tá ótimo, cada um por si no vestiário então.`
      : p0 === "COLD_ACE"
      ? `Se ninguém da comissão responde, não espera clima bom depois.`
      : `Pô, leu tudo e não falou nada... fica difícil saber o que fazer assim.`;

    if (participants.length === 1) {
      return [mkSpontaneousMsg(participants, 0, silentMatured ? open0 : bad0, silentMatured ? "calm" : "toxic")];
    }

    if (participants.length === 2) {
      if (silentMatured) {
        const cool1 = p1 === "COLD_ACE"
          ? `Certo, ${n0}. Passei do ponto também. Foco contra ${opp}.`
          : p1 === "HOTHEAD"
          ? `Tá bom vai... esquentei à toa mesmo, ${n0}. Em campo a gente se entende na bola.`
          : p1 === "DIVINE_PRIDE"
          ? `Admito que exagerei um pouco, ${n0}. Deixemos o orgulho de lado contra ${opp}.`
          : `Bora esfriar a cabeça, ${n0}. O foco agora tem que ser ganhar de ${opp}!`;

        const close0 = p0 === "REBEL_TROLL"
          ? `Olha só, quem diria que ia acabar em paz kkk. Agora quero ver gols, ${n1}!`
          : p0 === "CHILL_JOKER"
          ? `Aeeee!! Agora sim deu paz no grupo, ${n1}! Bora descansar bem pra amanhã!`
          : p0 === "CAPTAIN_FIRE"
          ? `É disso que eu tô falando, ${n1}!! Assim mesmo que o time fica forte de verdade!`
          : `Fechou, ${n1}! Resolvido entre nós, amanhã contra ${opp} vai dar gosto de jogar.`;

        return [
          mkSpontaneousMsg(participants, firstIdx, open0, "tense"),
          mkSpontaneousMsg(participants, secondIdx, cool1, "calm"),
          mkSpontaneousMsg(participants, firstIdx, close0, "hype", { quote: { speakerName: a1.name, text: cool1 } })
        ];
      }

      const bad1Two = p1 === "COLD_ACE"
        ? `Tanto faz. No campo eu resolvo do meu jeito.`
        : p1 === "HOTHEAD"
        ? `Beleza ${n0}, então nem adianta falar mais nada! Quebra tudo lá em campo e pronto!`
        : `Viu só, ${n0}? Melhor parar por aqui antes que dê briga pior antes de ${opp}.`;

      const badClose0 = p0 === "CAPTAIN_FIRE"
        ? `Poxa ${n1}... assim vai ser duro segurar o vestiário amanhã.`
        : p0 === "COLD_ACE"
        ? `Treino pesado hoje. Fim de papo.`
        : `Tomara que essa treta não atrapalhe na hora que a bola rolar contra ${opp}...`;

      return [
        mkSpontaneousMsg(participants, firstIdx, bad0, "toxic"),
        mkSpontaneousMsg(participants, secondIdx, bad1Two, "toxic"),
        mkSpontaneousMsg(participants, firstIdx, badClose0, "tense")
      ];
    }

    const medIdx = 2;
    const med = participants[medIdx] || a0;
    const fourthIdx = participants.length >= 4 ? 3 : firstIdx;
    const fourth = participants[fourthIdx] || a0;

    const pMed = resolveInazumaPersona(med).voice;
    const p4 = resolveInazumaPersona(fourth).voice;
    const nMed = shortFirstName(med);

    if (silentMatured) {
      const medPool = {
        CAPTAIN_FIRE: `Então bora resolver logo! ${n0} e ${n1}, a gente precisa de vocês dois voando contra ${opp}!`,
        TACTICIAN: `Ele fez certo em não interferir. ${n0}, ${n1}, olhem pro campo: contra ${opp} vocês se completam se não segurarem a bola demais.`,
        COLD_ACE: `Menos ego, vocês dois. No jogo contra ${opp} a gente depende um do outro.`,
        REBEL_TROLL: `Haha já vi que sobrou pra mim acalmar a creche. Seguinte, ${n0} e ${n1}, resolvam no treino quem passa melhor kkk`,
        CHILL_JOKER: `Poxa, o chefe deixou no vácuo de propósito pra gente fazer as pazes kkk. Bora virar a página gente!`,
        DIVINE_PRIDE: `Um grande time resolve suas diferenças sem precisar de babá. Foco total em superar ${opp}.`
      };
      const medLine = humanizeInaZapText(
        medPool[pMed] || `Bora esfriar a cabeça, ${n0} e ${n1}. O foco agora tem que ser ganhar de ${opp}!`,
        med
      );

      const ack1 = p1 === "COLD_ACE"
        ? `Certo, ${nMed}. Passei do ponto também. Bora treinar, ${n0}.`
        : p1 === "HOTHEAD"
        ? `Tá bom vai... esquentei à toa mesmo, ${n0}. Em campo a gente se entende na bola.`
        : p1 === "DIVINE_PRIDE"
        ? `Admito que exagerei um pouco. Deixemos o orgulho de lado contra ${opp}, ${n0}.`
        : `Tem razão, ${nMed}. Bola pra frente, ${n0}, mal aí qualquer coisa!`;

      const close4 = p4 === "REBEL_TROLL"
        ? `Olha só, quem diria que ia acabar em paz kkk. Agora quero ver gols!`
        : p4 === "CHILL_JOKER"
        ? `Aeeee!! Agora sim deu paz no grupo, bora descansar bem pra amanhã!`
        : p4 === "CAPTAIN_FIRE"
        ? `É disso que eu tô falando!! Assim mesmo que o time fica forte de verdade!`
        : `Resolvido entre nós então! Amanhã contra ${opp} vai dar gosto de jogar.`;

      return [
        mkSpontaneousMsg(participants, firstIdx, open0, "tense"),
        mkSpontaneousMsg(participants, medIdx, medLine, "calm"),
        mkSpontaneousMsg(participants, secondIdx, ack1, "calm", { quote: { speakerName: med.name, text: medLine } }),
        mkSpontaneousMsg(participants, fourthIdx, close4, "hype")
      ];
    }

    // Clima azedou após vácuo
    const bad1 = p1 === "COLD_ACE"
      ? `Tanto faz. No campo eu resolvo do meu jeito.`
      : p1 === "HOTHEAD"
      ? `Beleza ${n0}, então nem adianta falar mais nada! Quebra tudo lá em campo e pronto!`
      : `Viu só, ${n0}? Melhor parar por aqui antes que dê briga pior antes de ${opp}.`;

    const badMed = pMed === "TACTICIAN"
      ? `Cuidado com esse clima... se entrarmos divididos assim, ${opp} vai explorar cada erro nosso.`
      : pMed === "CHILL_JOKER"
      ? `Eita que pesou o clima legal hein... alguém muda de assunto pfv kkk`
      : `Ei, baixem a bola vocês dois! Brigar entre nós não ajuda em nada!`;

    const bad4 = p4 === "CAPTAIN_FIRE"
      ? `Poxa galera... assim vai ser duro segurar o vestiário amanhã.`
      : p4 === "COLD_ACE"
      ? `Treino pesado hoje. Fim de papo.`
      : `Tomara que essa treta não atrapalhe na hora que a bola rolar contra ${opp}...`;

    return [
      mkSpontaneousMsg(participants, firstIdx, bad0, "toxic"),
      mkSpontaneousMsg(participants, secondIdx, bad1, "toxic"),
      mkSpontaneousMsg(participants, medIdx, badMed, "tense"),
      mkSpontaneousMsg(participants, fourthIdx, bad4, "tense")
    ];
  }

  function buildDynamicPostDecisionWrapUp(participants, coreCount, quality, category, configChanges = [], ctx = {}, existingCount = 0, t = (typeof state !== "undefined" ? state.tournament : null), learnedCoop = null) {
    if (typeof mkSpontaneousMsg !== "function" || !Array.isArray(participants) || participants.length === 0) return [];
    const out = [];
    const opp = ctx.oppName || "o adversário";
    const tacText = Array.isArray(configChanges) && configChanges.length > 0 ? configChanges[0] : "";
    const coopMove = learnedCoop?.learned ? learnedCoop.move : "";
    const coopCat = learnedCoop?.learned ? (learnedCoop.cat || "SH") : "";
    // Máximo coeso de mensagens pós-técnico evitando repetição e encheção de linguiça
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

    let lastSp = getLastPlayerSpeaker(ctx.existingMessages);
    const spokenPostCoach = getPostCoachSpoken(ctx.existingMessages);
    const usedWrapIdxs = new Set();
    const usedWrapNames = new Set();

    const isSameAsLast = (idx, p) =>
      idx === lastSp.idx || (lastSp.name && String(p?.name || "").trim() === lastSp.name);
    const alreadyUsedWrap = (idx, p) =>
      usedWrapIdxs.has(idx) || (p?.name && usedWrapNames.has(String(p.name).trim()));
    const spokePostCoach = (idx, p) =>
      spokenPostCoach.idxs.has(idx) || (p?.name && spokenPostCoach.names.has(String(p.name).trim()));

    const pickNextDistinctSpeaker = () => {
      const safeCoreEnd = Math.max(0, Math.min(coreCount || 0, participants.length));
      for (let idx = safeCoreEnd; idx < participants.length; idx++) {
        const p = participants[idx];
        if (!p) continue;
        if (!isSameAsLast(idx, p) && !alreadyUsedWrap(idx, p) && !spokePostCoach(idx, p)) return idx;
      }
      for (let idx = 0; idx < safeCoreEnd; idx++) {
        const p = participants[idx];
        if (!p) continue;
        if (!isSameAsLast(idx, p) && !alreadyUsedWrap(idx, p) && !spokePostCoach(idx, p)) return idx;
      }
      for (let idx = 0; idx < participants.length; idx++) {
        const p = participants[idx];
        if (!p) continue;
        if (!isSameAsLast(idx, p) && !alreadyUsedWrap(idx, p)) return idx;
      }
      return -1;
    };

    const qBucket = quality === "GREAT" ? "GREAT" : quality === "GOOD" ? "GOOD" : quality === "TRADEOFF" ? "TRADEOFF" : "POOR";
    const tone = quality === "GREAT" ? "hype" : quality === "GOOD" ? "calm" : quality === "TRADEOFF" ? "normal" : "tense";

    const usedLineTexts = new Set(
      (Array.isArray(ctx.existingMessages) ? ctx.existingMessages : [])
        .map((m) => String(m?.text || "").trim().toLowerCase())
        .filter(Boolean)
    );
    for (let i = 0; i < needed; i++) {
      const spIdx = pickNextDistinctSpeaker();
      if (spIdx < 0) break;
      const actor = participants[spIdx] || participants[0];
      const partner = participants[0] && participants[0].id !== actor.id ? participants[0] : (participants[1] || actor);
      const persona = resolveInazumaPersona(actor);

      // Prioriza fala 100% coerente com o assunto (RESENHA / técnica aprendida / ajuste tático) antes do banco geral da voz
      let catPool = getCategoryCoherentPool("WRAP", category, persona.voice, qBucket, {
        oppName: opp,
        tacText: i === 0 ? tacText : "",
        coopMove: i === 0 || i === needed - 1 ? coopMove : "",
        coopCat
      });

      const bank = getPersonaReplyBank(persona.voice, {
        actor,
        oppName: opp,
        sigMove: actor.sigMove || actor.shMove || "minha técnica",
        sigMoveCat: actor.sigMoveCat,
        otherName: shortFirstName(partner),
        tacText: i === 0 ? tacText : "",
        coopMove: i === 0 ? coopMove : ""
      });

      const pureResenhaBackup = [
        { key: "prb_1", text: `Tudo alinhado por aqui! Agora bora guardar energia pro jogo.` },
        { key: "prb_2", text: `Showww! Esse vestiário fechado vale ouro.` },
        { key: "prb_3", text: `Fechado, galera! Amanhã ninguém segura esse grupo!` }
      ];
      const fallbackPool = bank[qBucket] || bank.GOOD || [];
      let unusedInThread = [];
      if (category === "RESENHA") {
        const strictCat = (catPool || []).filter((item) => item?.text && !usedLineTexts.has(String(item.text).trim().toLowerCase()));
        unusedInThread = strictCat.length > 0
          ? strictCat
          : pureResenhaBackup.filter((item) => !usedLineTexts.has(item.text.trim().toLowerCase()));
      } else {
        const unusedCat = (catPool || []).filter((item) => item?.text && !usedLineTexts.has(String(item.text).trim().toLowerCase()));
        const unusedFallback = fallbackPool.filter((item) => item?.text && !usedLineTexts.has(String(item.text).trim().toLowerCase()));
        unusedInThread = unusedCat.length > 0 ? unusedCat : unusedFallback;
      }
      if (unusedInThread.length === 0) continue;
      const picked = pickFreshWeighted(t, unusedInThread, usedLineTexts);
      const msgText = picked?.text || (category === "RESENHA"
        ? `Tudo certo por aqui então, galera!`
        : `Fechado então, professor! Bora encarar ${opp}, ${shortFirstName(partner)}!`);
      const normTxt = String(msgText).trim().toLowerCase();
      if (usedLineTexts.has(normTxt)) continue;
      usedLineTexts.add(normTxt);
      out.push(mkSpontaneousMsg(participants, spIdx, msgText, tone));
      usedWrapIdxs.add(spIdx);
      const spName = String(actor.name || "").trim();
      if (spName) usedWrapNames.add(spName);
      lastSp = { idx: spIdx, name: spName };
    }
    return out;
  }

  function attachDynamicEmojiReactions(messages, participants, category, quality, fromIdx = 0) {
    if (!Array.isArray(messages) || messages.length === 0) return messages;
    const safeStart = Math.max(0, fromIdx || 0);
    const slice = messages.slice(safeStart);
    const playerRows = slice.filter((m) => m && m.speakerRole !== "SYSTEM" && m.speakerRole !== "COACH");
    if (playerRows.length < 2) return messages;

    const alreadyHas = slice.some((m) => Array.isArray(m?.reactions) && m.reactions.length > 0);
    if (alreadyHas) return messages;

    const pickEmojisForMsg = (m) => {
      if (m.tone === "toxic" || m.tone === "angry") return Math.random() < 0.5 ? ["👀", "😤"] : ["😤"];
      if (m.tone === "tense" || m.tone === "tired") return ["👀"];
      if (m.tone === "idea") return ["⚡", "🔥"];
      if (m.tone === "banter") return ["😂", "👀"];
      if (m.tone === "happy" || m.tone === "warm") return ["👏", "😊"];
      if (m.tone === "hype" || m.tone === "praise" || m.tone === "fire") {
        return String(m.text || "").includes("kkk") ? ["😂", "🔥"] : ["🔥", "👏"];
      }
      if (String(m.text || "").includes("kkk") || String(m.text || "").includes("lámen")) return ["😂"];
      if (category === "ELOGIO" || quality === "GREAT") return ["👏"];
      return null;
    };

    let reactedCount = 0;
    const maxReact = playerRows.length >= 5 ? 2 : 1;
    // Prioriza mensagens marcantes do meio/fim sem encher todas
    for (let idx = safeStart; idx < messages.length && reactedCount < maxReact; idx++) {
      const m = messages[idx];
      if (!m || m.speakerRole === "SYSTEM" || m.speakerRole === "COACH") continue;
      if (idx === safeStart && Math.random() > 0.35) continue;
      const pool = pickEmojisForMsg(m);
      if (!pool || Math.random() > 0.62) continue;
      const picked = pool[Math.floor(Math.random() * pool.length)];
      const cnt = (participants?.length || 2) >= 4 && Math.random() < 0.4 ? 2 : 1;
      const pills = [{ emoji: picked, count: cnt }];
      if (pool.length > 1 && Math.random() < 0.28) {
        const second = pool.find((x) => x !== picked);
        if (second) pills.push({ emoji: second, count: 1 });
      }
      m.reactions = pills;
      reactedCount++;
    }
    return messages;
  }

  const LEARNABLE_SIGNATURE_MOVES = {
    SH: {
      Fogo: ["Furacão de Fogo EX", "Tormenta de Fogo", "Chute Infernal", "Impacto Solar", "Explosão Carmesim", "Bomba Vulcânica"],
      Vento: ["Tornado Dragão", "Lâmina Celestial", "Tiro Sônico", "Vendaval Estelar", "Furacão Supremo", "Flecha de Prata"],
      Floresta: ["Estrela Cadente", "Zona Mortal X", "Pinguins Imperiais X", "Tiro Fantasma", "Disparo Meteoro", "Lança Astral"],
      Montanha: ["Impacto Meteoro", "Canhão de Rocha", "Martelo Sísmico", "Bomba Tectônica", "Cometa Dourado", "Chute Titânico"]
    },
    OF: {
      Fogo: ["Ziguezague Flamejante", "Corrida Ardente", "Corte Vulcânico", "Impulso Solar", "Passada Meteoro", "Finta Brasa"],
      Vento: ["Dança do Vento", "Espiral Celeste", "Finta Relâmpago", "Vendaval Veloz", "Brisa Cortante", "Slalom Sônico"],
      Floresta: ["Drible Fantasma", "Bola Ilusão EX", "Corte Estelar", "Miragem Noturna", "Dança Astral", "Sombra Enganosa"],
      Montanha: ["Arrancada Brutal", "Trator de Campo", "Quebra-Linhas", "Giro Tectônico", "Impulso Colosso", "Choque de Pedra"]
    },
    DF: {
      Fogo: ["Corte Vulcaniano", "Barreira Magma", "Pressão Ardente", "Desarme Explosivo", "Escudo de Brasas", "Bloqueio Solar"],
      Vento: ["Giro Defensivo", "Vórtice Guardião", "Corte Ciclone", "Interceptação Relâmpago", "Asa Protetora", "Tornado de Marcação"],
      Floresta: ["Rede de Caça", "Prisão de Espinhos", "Corte Sombrio", "Armadilha Dimensional", "Manto Astral", "Trava Ilusória"],
      Montanha: ["A Muralha Suprema", "Torre Inabalável", "Barreira da Montanha", "Pilar de Ferro", "Bloqueio Sísmico", "Escudo Atlante"]
    },
    GK: {
      Fogo: ["Punho da Justiça G2", "Martelo de Fogo", "Mão Solar", "Chama do Guardião", "Bloqueio Incandescente", "Mão Vulcânica"],
      Vento: ["Mão Invencível", "Mão Fantasma V", "Escudo Celestial", "Vórtice do Guardião", "Mão Dimensional", "Defesa Relâmpago"],
      Floresta: ["Defesa Cósmica", "Mão Demoníaca", "Captura Astral", "Escudo das Sombras", "Mão Infinita", "Véu Protetor"],
      Montanha: ["Muralha de Pedra", "Mão de Titã", "Defesa Colosso", "Escudo da Montanha", "Captura Sísmica", "Bloqueio Ômega"]
    }
  };

  function resolvePlayerLatentKeshin(actor = {}, realPlayer = null, usedKeshinNames = null) {
    if (typeof pickCanonicalKeshinForPlayer === "function") {
      try {
        const picked = pickCanonicalKeshinForPlayer(realPlayer || actor, actor.role || "MF", usedKeshinNames, null);
        if (picked && picked.name) return picked;
      } catch (_e) {}
    }
    const el = String(actor.element || realPlayer?.element || "Vento");
    const byEl = {
      Fogo: { name: "Fênix Carmesim", iconKey: "keshinIcon", move: "Chama Imperial", moveCat: "SH" },
      Vento: { name: "Águia da Tempestade", iconKey: "keshinIcon", move: "Asas do Vendaval", moveCat: "OF" },
      Floresta: { name: "Guardião Esmeralda", iconKey: "keshinIcon", move: "Raiz Protetora", moveCat: "DF" },
      Montanha: { name: "Titã de Basalto", iconKey: "keshinIcon", move: "Impacto Sísmico", moveCat: "GK" }
    };
    const base = byEl[el] || byEl.Vento;
    const uIcon = typeof UI === "object" && UI ? (UI[base.iconKey] || UI.keshinIcon || "") : "";
    return { name: base.name, iconKey: base.iconKey, icon: uIcon, move: base.move, moveCat: base.moveCat };
  }

  function pickFreshLearnableMoveForActor(actor = {}, realPlayer = null) {
    const role = actor.role || "MF";
    let cat = "SH";
    if (role === "GK") cat = "GK";
    else if (role === "DF") cat = "DF";
    else if (role === "MF") cat = actor.hasRealOfMove === false ? "OF" : Math.random() < 0.62 ? "OF" : "SH";
    else cat = "SH";
    const normKey = typeof normalizeTechKey === "function" ? normalizeTechKey : (s) => String(s || "").trim().toLowerCase();
    const owned = Array.isArray(realPlayer?.moves?.[cat]) ? realPlayer.moves[cat] : [];
    const ownedLow = new Set(owned.map((m) => normKey(m)));
    if (Array.isArray(realPlayer?.knownMoves)) {
      realPlayer.knownMoves.forEach((km) => {
        if (km && km.cat === cat && km.move) ownedLow.add(normKey(km.move));
      });
    }
    const usedRun = new Set(
      (Array.isArray(state?.tournament?._usedLearnableMoves) ? state.tournament._usedLearnableMoves : []).map((m) => normKey(m))
    );
    const squadOwned = new Set();
    Object.values(state?.squad || {}).forEach((sp) => {
      if (!sp?.moves?.[cat]) return;
      sp.moves[cat].forEach((m) => squadOwned.add(normKey(m)));
    });

    // 1) Se tiver técnica canônica trancada na árvore do próprio jogador, prioriza aprendê-la!
    let chosen = null;
    if (Array.isArray(realPlayer?.canonicalMoveTree)) {
      const canonCand = realPlayer.canonicalMoveTree.find((x) => x.cat === cat && !ownedLow.has(normKey(x.move)));
      if (canonCand) chosen = canonCand.move;
    }

    // 2) Catálogo elemental amplo sem repetir no elenco ou na run
    if (!chosen) {
      const el = ["Fogo", "Vento", "Floresta", "Montanha"].includes(actor.element || realPlayer?.element)
        ? (actor.element || realPlayer?.element)
        : "Vento";
      const elemPool = LEARNABLE_SIGNATURE_MOVES[cat]?.[el] || [];
      const fullCatPool = Object.values(LEARNABLE_SIGNATURE_MOVES[cat] || {}).flat();
      const freshElem = elemPool.filter((m) => !ownedLow.has(m.toLowerCase()) && !usedRun.has(m.toLowerCase()) && !squadOwned.has(m.toLowerCase()));
      const freshCat = fullCatPool.filter((m) => !ownedLow.has(m.toLowerCase()) && !usedRun.has(m.toLowerCase()) && !squadOwned.has(m.toLowerCase()));
      const unownedPool = fullCatPool.filter((m) => !ownedLow.has(m.toLowerCase()));
      const pickPool = freshElem.length > 0 ? freshElem : freshCat.length > 0 ? freshCat : unownedPool.length > 0 ? unownedPool : elemPool;
      chosen = pickPool[Math.floor(Math.random() * pickPool.length)];
    }

    if (chosen && state?.tournament) {
      if (!Array.isArray(state.tournament._usedLearnableMoves)) state.tournament._usedLearnableMoves = [];
      if (!state.tournament._usedLearnableMoves.includes(chosen)) {
        state.tournament._usedLearnableMoves.push(chosen);
      }
    }
    return { cat, moveName: chosen };
  }

  function makeProcMsg(participants, idx, text, tone = "normal", opts = {}) {
    if (typeof mkSpontaneousMsg === "function") {
      return mkSpontaneousMsg(participants, idx, text, tone, opts);
    }
    const a = participants[idx] || participants[0] || { name: "Jogador", roleLabel: "Titular", sprite: "" };
    return {
      senderIdx: idx,
      speakerRole: "PLAYER",
      speakerName: a.name,
      speakerSprite: a.sprite || "",
      roleTag: a.roleLabel || "Titular",
      tone,
      text: humanizeInaZapText(text, a),
      quote: opts.quote || null
    };
  }

  function pickVariant(arr) {
    if (!Array.isArray(arr) || arr.length === 0) return "";
    return arr[Math.floor(Math.random() * arr.length)];
  }

  const CANONICAL_TENSION_PAIRS = [
    [["kidou", "kido"], ["fudou"], "rivalidade tática e orgulho da Imperial"],
    [["someoka"], ["fubuki"], "disputa por espaço e confiança no ataque"],
    [["someoka"], ["gouenji", "goenji"], "ciúme de artilheiro e cobrança pesada"],
    [["endou", "endo"], ["fudou"], "choque entre liderança positiva e provocação"],
    [["endou", "endo"], ["desarm", "saginuma"], "acerto de contas da época da Aliea"],
    [["endou", "endo"], ["zanark"], "caos total contra espírito de equipe"],
    [["tenma"], ["tsurugi"], "respeito difícil e desconfiança inicial"],
    [["kirino"], ["kariya"], "desconfiança na zaga e pegadinhas"],
    [["shindou"], ["tsurugi"], "cobrança tática contra ego de atacante"],
    [["shindou"], ["ibuki"], "exigência máxima entre maestro e goleiro"],
    [["aphrodi", "afuro"], ["gouenji", "goenji"], "duelo de egos no ataque"],
    [["aphrodi", "afuro"], ["endou", "endo"], "choque entre orgulho divino e garra"],
    [["burn", "nagumo"], ["gazel", "suzuno"], "fogo contra gelo pela liderança"],
    [["haizaki"], ["asuto", "inamori"], "fúria explosiva contra otimismo"],
    [["haizaki"], ["nosaka"], "rivalidade mental e ressentimento"],
    [["kurama"], ["tenma"], "impaciência com o excesso de entusiasmo"],
    [["fudou"], ["sakuma"], "antiga desavença de vestiário"],
    [["kazemaru"], ["fubuki"], "pressão por resultado e dúvida"]
  ];

  const CANONICAL_BOND_PAIRS = [
    [["endou", "endo"], ["gouenji", "goenji"], "dupla eterna de ataque e gol"],
    [["endou", "endo"], ["kidou", "kido"], "confiança cega entre capitão e maestro"],
    [["endou", "endo"], ["kazemaru"], "amizade de infância na corrida"],
    [["endou", "endo"], ["tachimukai"], "mentor e discípulo nas luvas"],
    [["gouenji", "goenji"], ["toramaru"], "mestre e pupilo na grande área"],
    [["gouenji", "goenji"], ["fubuki"], "fogo e gelo em perfeita sintonia"],
    [["kidou", "kido"], ["sakuma"], "irmandade de longa data"],
    [["kidou", "kido"], ["genda"], "parceria antiga de defesa e meio"],
    [["ichinose"], ["domon"], "irmandade de infância em campo"],
    [["kiyama hiroto", "gran"], ["midorikawa"], "laço antigo de superação"],
    [["tenma"], ["shinsuke"], "dupla inseparável de risada e garra"],
    [["shindou"], ["kirino"], "melhores amigos no comando do time"],
    [["nosaka"], ["nishikage"], "lealdade silenciosa absoluta"],
    [["fubuki shirou", "fubuki"], ["atsuya"], "laço de irmãos no gelo"],
    [["kabeyama"], ["kurimatsu"], "parceiros de resenha e defesa"],
    [["tsunami"], ["tachimukai"], "incentivo constante no vestiário"],
    [["mark kruger", "mark krueger"], ["dylan"], "dupla ofensiva afinadíssima"]
  ];

  function actorMatchesTokens(actor, tokens) {
    if (!actor || !Array.isArray(tokens)) return false;
    const hay = normNameKey(`${actor.name || ""} ${actor.fullName || ""}`);
    return tokens.some((tok) => hasWordMatch(hay, tok));
  }

  function findSquadCanonicalPairFromList(actors, list) {
    if (!Array.isArray(actors) || actors.length < 2) return null;
    const hits = [];
    for (let i = 0; i < list.length; i++) {
      const [toksA, toksB, topic] = list[i];
      const a = actors.find((x) => actorMatchesTokens(x, toksA));
      const b = actors.find((x) => x && x.id !== a?.id && actorMatchesTokens(x, toksB));
      if (a && b) hits.push({ a, b, topic });
    }
    if (hits.length === 0) return null;
    return hits[Math.floor(Math.random() * hits.length)];
  }

  function findSquadCanonicalTensionPair(actors) {
    return findSquadCanonicalPairFromList(actors, CANONICAL_TENSION_PAIRS);
  }

  function findSquadCanonicalBondPair(actors) {
    return findSquadCanonicalPairFromList(actors, CANONICAL_BOND_PAIRS);
  }

  function generateProceduralBetaChat(t, actors = [], ctx = {}, forcedKind = null, opts = {}) {
    if (!Array.isArray(actors) || actors.length < 2) return null;
    const oppRaw = ctx.oppName || "o adversário";
    const oppG = formatClubGrammarPT(oppRaw);
    const opp = oppG.raw;
    const teamRaw = ctx.teamName || "nosso time";
    const teamG = formatClubGrammarPT(teamRaw);
    const teamName = teamG.raw;
    const teamChem = Number(ctx.teamChem) || 45;
    const teamEnergy = Number(ctx.teamEnergy) || 85;
    const stageName = ctx.stageName || "Fase Decisiva";
    const oppGkElem = ctx.oppGkElem || null;
    const squadObj = typeof state !== "undefined" && state?.squad ? state.squad : {};
    const findReal = (actor) => Object.values(squadObj).find((p) => p && p.id === actor?.id) || null;
    const actorCounts = t && typeof t.chatActorCounts === "object" ? t.chatActorCounts : {};
    const lastIds = new Set(Array.isArray(t?.lastChatActorIds) ? t.lastChatActorIds : []);

    const pickFairActor = (pred = null, excludeIds = []) => {
      const ex = new Set((excludeIds || []).filter(Boolean));
      let pool = actors.filter((a) => a && !ex.has(a.id) && (!pred || pred(a)));
      if (pool.length === 0) {
        pool = actors.filter((a) => a && !ex.has(a.id));
      }
      if (pool.length === 0) return actors[0];
      const weights = pool.map((a) => {
        const cnt = Number(actorCounts[a.id]) || 0;
        const recentPenalty = lastIds.has(a.id) ? 0.42 : 1.0;
        return recentPenalty / (1 + cnt * 1.45);
      });
      const total = weights.reduce((s, w) => s + w, 0);
      let r = Math.random() * total;
      for (let i = 0; i < pool.length; i++) {
        r -= weights[i];
        if (r <= 0) return pool[i];
      }
      return pool[pool.length - 1];
    };

    const pickOther = (excludeIds, pred = null) => pickFairActor(pred, excludeIds);

    const shuffleChoices = (arr) => {
      const copy = [...arr];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    };

    // Detecta elegibilidade de cenários contextuais ricos
    const normTeam = (s) => normNameKey(cleanSpokenClubName(s || ""));
    const oppKey = normTeam(opp);
    const exClubActor = actors.find((a) => {
      const tn = normTeam(a.teamName);
      return tn && oppKey && (oppKey.includes(tn) || tn.includes(oppKey));
    }) || null;
    let sharedSchoolPair = null;
    if (!exClubActor) {
      const bySchool = new Map();
      actors.forEach((a) => {
        const k = normTeam(a.teamName);
        if (!k) return;
        if (!bySchool.has(k)) bySchool.set(k, []);
        bySchool.get(k).push(a);
      });
      const pairs = [...bySchool.values()].filter((g) => g.length >= 2);
      if (pairs.length > 0) {
        const grp = pairs[Math.floor(Math.random() * pairs.length)];
        sharedSchoolPair = [grp[0], grp[1]];
      }
    }
    const canonTension = findSquadCanonicalTensionPair(actors);
    const canonBond = findSquadCanonicalBondPair(actors);
    const activeFeudArcs = typeof getActiveBetaArcsByState === "function"
      ? [...getActiveBetaArcsByState("TRETA_ABERTA", t), ...getActiveBetaArcsByState("RIVALIDADE_FRIA", t)]
      : [];
    const benchListNow = typeof state !== "undefined" && Array.isArray(state.storyRun?.bench)
      ? state.storyRun.bench.filter(Boolean)
      : [];
    const advMap = typeof ELEMENT_ADVANTAGE === "object" && ELEMENT_ADVANTAGE ? ELEMENT_ADVANTAGE : null;
    const elemEdgeActor = oppGkElem && advMap
      ? pickFairActor((a) => a.role !== "GK" && advMap[a.element] === oppGkElem)
      : null;
    const hasElemEdge = Boolean(oppGkElem && advMap && actors.some((a) => a.role !== "GK" && advMap[a.element] === oppGkElem));
    const eligibleKeshin = actors.some((a) => {
      const rp = findReal(a);
      return rp && !rp.keshin && a.role !== "GK";
    });

    const gearHolders = actors.filter((a) => (Array.isArray(a.equipTitles) && a.equipTitles.length > 0) || Boolean(a.equipTitle));
    const lessGearedActor = actors.find((a) => (!a.equipTitles || a.equipTitles.length === 0) && !a.equipTitle) ||
      actors.find((a) => (a.equipTitles?.length || (a.equipTitle ? 1 : 0)) < (gearHolders[0]?.equipTitles?.length || 1));
    const hasGearEnvyPair = Boolean(gearHolders.length >= 1 && lessGearedActor && lessGearedActor.id !== gearHolders[0].id);
    const hasGearComboOrPair =
      gearHolders.length >= 2 ||
      (typeof calcSquadStats === "function" &&
        (calcSquadStats()?.activeBonds || []).some((b) => /Combo|Muralha|Tempestade|Arsenal|Cérebro|Guardião|Vínculo/i.test(String(b.label || ""))));

    const kindsPool = [
      "QUEST_LEARN_MOVE",
      "QUEST_AWAKEN_KESHIN",
      "PROC_FORMATION_DEBATE",
      "PROC_RIVAL_COUNTERPLAN",
      "PROC_MOVE_SPAR",
      "PROC_GK_DF_SYNC",
      "PROC_LOCKER_BANTER",
      "PROC_SQUAD_FRICTION",
      "PROC_EX_CLUB_REUNION",
      "PROC_ELEMENTAL_MATCHUP",
      "PROC_CAPTAINCY_PRESSURE",
      "PROC_CHEMISTRY_DUO_LAB",
      "PROC_TOURNAMENT_FEVER",
      "PROC_SET_PIECE_CHOREOGRAPHY",
      "PROC_BENCH_FATIGUE_ROTATION",
      "PROC_RIVAL_TRASH_TALK",
      "PROC_ITEM_ENVY",
      "PROC_ITEM_WISHLIST",
      "PROC_RAIRAIKEN_RAMEN",
      "PROC_GEAR_COMBO_HYPE",
      "PROC_PRANK_CHAOS",
      "PROC_PANELINHA_CLIQUE",
      "PROC_EGO_SPOTLIGHT",
      "PROC_BENCH_REVOLT",
      "PROC_FEUD_FOLLOWUP",
      "PROC_FRIENDSHIP_BOND_CHAT"
    ];

    let kind = forcedKind;
    if (!kind) {
      const isStoryProc = typeof isStoryMode === "function" && isStoryMode();
      const nextStgObj = t?.stages?.[t?.prep?.nextStageIdx ?? t?.stageIndex ?? 0];
      const isStoryKnockout = Boolean(nextStgObj?.isStoryCup || nextStgObj?.isStoryPlayoff || nextStgObj?.isStoryCwc);
      const candidates = kindsPool.filter((k) => {
        if (k === "QUEST_AWAKEN_KESHIN" && (!eligibleKeshin || isStoryProc)) return false;
        if (k === "QUEST_LEARN_MOVE" && isStoryProc) return false;
        if (k === "PROC_ITEM_WISHLIST" && isStoryProc) return false;
        if (k === "PROC_ITEM_ENVY" && (!hasGearEnvyPair || isStoryProc)) return false;
        if (k === "PROC_TOURNAMENT_FEVER" && isStoryProc && !isStoryKnockout) return false;
        if (k === "PROC_EX_CLUB_REUNION" && !exClubActor && !sharedSchoolPair) return false;
        if (k === "PROC_ELEMENTAL_MATCHUP" && !hasElemEdge) return false;
        if (k === "PROC_GEAR_COMBO_HYPE" && (!hasGearComboOrPair || isStoryProc)) return false;
        if (k === "PROC_BENCH_REVOLT" && benchListNow.length === 0) return false;
        if (k === "PROC_FEUD_FOLLOWUP" && activeFeudArcs.length === 0) return false;
        return true;
      });
      const recentProc = t && Array.isArray(t._usedProcKinds) ? t._usedProcKinds.slice(-6) : [];
      const freshKinds = candidates.filter((k) => !recentProc.includes(k));
      const pickFrom = freshKinds.length > 0 ? freshKinds : candidates;
      kind = pickFrom[Math.floor(Math.random() * pickFrom.length)];
      if (t && typeof t === "object" && kind) {
        if (!Array.isArray(t._usedProcKinds)) t._usedProcKinds = [];
        t._usedProcKinds.push(kind);
        if (t._usedProcKinds.length > 10) t._usedProcKinds = t._usedProcKinds.slice(-10);
      }
    }

    const baseResult = (meta) => {
      const coreIds = new Set(meta.coreActors.map((c) => c.id));
      const remaining = actors.filter((a) => !coreIds.has(a.id));
      remaining.sort((a, b) => {
        const scoreA = (Number(actorCounts[a.id]) || 0) + (lastIds.has(a.id) ? 2 : 0) + Math.random() * 1.6;
        const scoreB = (Number(actorCounts[b.id]) || 0) + (lastIds.has(b.id) ? 2 : 0) + Math.random() * 1.6;
        return scoreA - scoreB;
      });
      const extraActors = remaining.slice(0, 2);
      const participants = [...meta.coreActors, ...extraActors];
      return {
        ...meta,
        participants,
        selectedIds: meta.coreActors.map((a) => a.slotId).filter(Boolean),
        coreCount: meta.coreActors.length,
        interactionMode: meta.interactionMode || "CLASSIC"
      };
    };

    // Helper anti-repetição para qualquer pool de conversas
    const pickNonRepeatingPostMatchVariant = (poolKey, scenarios) => {
      if (!Array.isArray(scenarios) || scenarios.length === 0) return null;
      if (t) {
        if (!t._usedPostMatchIds || typeof t._usedPostMatchIds !== "object") t._usedPostMatchIds = {};
        if (!Array.isArray(t._usedPostMatchIds[poolKey])) t._usedPostMatchIds[poolKey] = [];
      }
      const usedArr = t?._usedPostMatchIds?.[poolKey] || [];
      let pool = scenarios.filter((sc) => !usedArr.includes(sc.id));
      if (pool.length === 0) {
        if (t?._usedPostMatchIds) t._usedPostMatchIds[poolKey] = [];
        pool = scenarios;
      }
      const chosen = pool[Math.floor(Math.random() * pool.length)];
      if (t?._usedPostMatchIds) t._usedPostMatchIds[poolKey].push(chosen.id);
      return chosen;
    };

    const normalizeAlternatingMsgs = (core, rawLines) => {
      const out = [];
      let prevIdx = -1;
      (rawLines || []).forEach((ln) => {
        if (!ln) return;
        let idx = Math.max(0, Number(ln.idx) || 0) % core.length;
        if (idx === prevIdx && core.length > 1) idx = (idx + 1) % core.length;
        prevIdx = idx;
        out.push(makeProcMsg(core, idx, ln.text, ln.tone || "hype", ln.quote ? { quote: ln.quote } : {}));
      });
      return out;
    };

    const buildPoolScenarioChat = (poolKey, meta, coreActors, scenarios) => {
      const core = (coreActors || []).filter((v, i, arr) => v && arr.findIndex((x) => x.id === v.id) === i);
      if (core.length < 2) return null;
      const chosen = pickNonRepeatingPostMatchVariant(poolKey, scenarios);
      if (!chosen) return null;
      const msgs = normalizeAlternatingMsgs(core, chosen.lines);
      const choices = shuffleChoices(chosen.choices.map((ch) => ({
        label: cleanInaZapLabel(ch.label),
        approachTag: ch.approachTag,
        quality: ch.quality || "GOOD",
        tacticsPatch: ch.tacticsPatch || undefined,
        coachLine: ch.coachLine,
        customEffects: ch.customEffects || { affPts: 14, chemDelta: 2, respectDelta: 1 },
        reactions: normalizeAlternatingMsgs(core, ch.reactions || [])
      })));
      return baseResult({
        id: chosen.id,
        contextTrigger: meta.contextTrigger,
        category: meta.category || "ELOGIO",
        categoryLabel: meta.categoryLabel || "Vestiário",
        categoryIcon: meta.categoryIcon || "⚽",
        badgeClass: meta.badgeClass || "cat-chem",
        title: cleanInaZapLabel(typeof chosen.title === "string" ? chosen.title : meta.title),
        noCoopLearn: Boolean(meta.noCoopLearn),
        coreActors: core,
        messages: msgs,
        choices
      });
    };

    // 1. Pós-jogo: Despertar em campo celebrado no grupo
    if (kind === "POST_MATCH_BREAKTHROUGH") {
      const bt = ctx.breakthrough || ctx.lastMatch?.breakthroughs?.[0];
      if (!bt) return null;
      const hero = actors.find((a) => a.id === bt.playerId) || pickFairActor();
      const cap = pickOther([hero.id], (a) => a.isCaptain || resolveInazumaPersona(a).voice === "CAPTAIN_FIRE");
      const tact = pickOther([hero.id, cap.id], (a) => resolveInazumaPersona(a).voice === "TACTICIAN");
      const core = [hero, cap, tact].filter((v, i, arr) => v && arr.findIndex((x) => x.id === v.id) === i);
      if (core.length < 2) return null;
      const isKeshin = bt.kind === "AWAKEN_KESHIN";
      const isOrganic = Boolean(bt.organic);
      const isFriendly = Boolean(bt.inFriendly);
      const btArt = moveWithArticle(bt.name);
      const line0 = isKeshin
        ? (isOrganic && isFriendly
            ? `Nem acreditei, professor!! Mesmo sendo um amistoso, na hora que a dividida apertou a vontade de vencer falou mais alto e ${btArt} respondeu do nada!!`
            : isOrganic
            ? `Nem precisei de treino especial, professor... quando o jogo apertou eu recusei baixar a cabeça e ${btArt} despertou na pura força de vontade!!`
            : isFriendly
            ? `Quem diria que já no amistoso eu ia conseguir invocar ${btArt} em campo!! Agora chego voando pro campeonato!`
            : `Cara, ainda tô sentindo a aura ${moveWithArticle(bt.name, "de")} no corpo!! Quando entrou aquela bola parecia outro nível!`)
        : `Galera, viram na hora do jogo?! ${btArt.charAt(0).toUpperCase() + btArt.slice(1)} finalmente saiu limpa quando eu mais precisava!`;
      const line1 = isKeshin
        ? (isOrganic
            ? `Despertar a Incorporação assim no meio da partida, na raça pura, é coisa de gigante, ${shortFirstName(hero)}!!`
            : `Arrepiou o estádio todo, ${shortFirstName(hero)}!! Todo mundo sentiu o peso da tua aura naquele lance!`)
        : `Baita evolução, ${shortFirstName(hero)}!! Agora já chega contra ${opp} com arma nova no pé!`;
      const msgs = [
        makeProcMsg(core, 0, line0, "hype"),
        makeProcMsg(core, 1, line1, "praise", { quote: { speakerName: core[0].name, text: isKeshin ? (isOrganic ? "força de vontade" : "aura") : "saiu" } }),
        ...(core[2] ? [makeProcMsg(core, 2, `Contra ${opp}, saber que a gente pode contar com ${btArt} muda completamente o nosso peso em campo.`, "idea")] : [])
      ];
      const choices = shuffleChoices([
        {
          label: `Construir o plano contra ${opp} em volta da nova força de ${shortFirstName(hero)}!`,
          approachTag: "Valorizar Despertar",
          quality: "GREAT",
          tacticsPatch: hero.role === "DF" || hero.role === "GK" ? { posture: "balanced" } : { aceActorIdx: 0 },
          coachLine: isOrganic
            ? `Isso não veio de treino nenhum, ${shortFirstName(hero)}, veio da sua força de vontade quando o time mais precisou! Contra ${opp} você é nossa referência!`
            : `O mérito é todo da sua entrega, ${shortFirstName(hero)}! Contra ${opp} a gente vai explorar ${btArt} no momento decisivo.`,
          reactions: [
            makeProcMsg(core, 0, `Pode mandar a bola pra mim na hora H que eu correspondo!`, "hype"),
            makeProcMsg(core, 1, `Bora!! Grupo inteiro empurrando o ${shortFirstName(hero)} pra cima deles!`, "hype")
          ]
        },
        {
          label: "Manter os pés no chão e dividir o protagonismo com o elenco todo",
          approachTag: "Grupo Unido",
          quality: "GOOD",
          coachLine: `Excelente passo, ${shortFirstName(hero)}, só lembra que a jogada só brilha porque o time cria espaço pra ela.`,
          reactions: [
            makeProcMsg(core, 0, `Concordo total, professor! Sem os passes de vocês eu não chegava lá.`, "calm"),
            makeProcMsg(core, 1, `Espírito certinho de campeão!`, "calm")
          ]
        }
      ]);
      return baseResult({
        id: `proc_bt_${bt.kind.toLowerCase()}`,
        contextTrigger: "POST_MATCH_BREAKTHROUGH",
        noCoopLearn: true,
        category: "ELOGIO",
        categoryLabel: isOrganic ? "Força de Vontade" : "Superação",
        categoryIcon: "🔥",
        badgeClass: "cat-chem",
        title: `Despertar: ${bt.name}`,
        coreActors: core,
        messages: msgs,
        choices
      });
    }

    // 1b. Boas-vindas a novo membro do elenco (titular ou banco)
    if (kind === "ROSTER_WELCOME" && ctx.joinedPlayer) {
      const jp = ctx.joinedPlayer;
      const joinActor = {
        id: jp.id || `join_${Date.now()}`,
        name: jp.name || "Reforço",
        fullName: jp.fullName || jp.name || "Reforço",
        slotId: jp.slotId || null,
        role: jp.role || jp.pos || "MF",
        roleLabel: ctx.joinedToBench ? `NOVO · RES` : (jp.role || jp.pos || "NOVO"),
        archetypeLabel: ctx.joinedToBench ? "Reforço" : "Novo Titular",
        sprite: jp.sprite || "",
        ovr: Number(jp.ovr) || 82,
        pos: jp.pos || jp.role || "MF",
        element: jp.element || "Vento",
        teamName: ctx.fromTeamName || jp.teamName || ""
      };
      const cap = pickFairActor((a) => a.id !== joinActor.id && (a.isCaptain || resolveInazumaPersona(a).voice === "CAPTAIN_FIRE"));
      const samePosPeer = pickOther([joinActor.id, cap.id], (a) => a.role === joinActor.role) || pickOther([joinActor.id, cap.id]);
      const third = pickOther([joinActor.id, cap.id, samePosPeer?.id]);
      const core = [joinActor, cap, samePosPeer, third].filter((v, i, arr) => v && arr.findIndex((x) => x.id === v.id) === i).slice(0, 3);
      if (core.length < 2) return null;
      const jN = shortFirstName(core[0]);
      const cN = shortFirstName(core[1]);
      const pN = core[2] ? shortFirstName(core[2]) : cN;
      const jArt = playerArt(core[0]);
      const jDe = playerArt(core[0], "de");
      const jPro = playerArt(core[0], "para");
      const jVoice = resolveInazumaPersona(core[0]).voice;
      const fromClean = ctx.fromTeamName && !/livre|inazuma/i.test(ctx.fromTeamName) ? cleanSpokenClubName(ctx.fromTeamName) : "";
      const fromG = fromClean ? formatClubGrammarPT(fromClean) : null;
      const fromTxt = fromG ? `, saindo ${fromG.de}` : "";
      const roleInPt = { GK: "no gol", DF: "na zaga", MF: "no meio-campo", FW: "no ataque" }[joinActor.role] || "no elenco";
      const rolePt = { GK: "gol", DF: "zaga", MF: "meio-campo", FW: "ataque" }[joinActor.role] || "grupo";

      const isEdgyJoin = ["COLD_ACE", "DIVINE_PRIDE", "REBEL_TROLL", "HOTHEAD"].includes(jVoice);
      const reunionBuddy = core.find((a) => {
        if (a.id === joinActor.id) return false;
        const tn = normTeam(a.teamName);
        const jf = normTeam(joinActor.teamName);
        if (tn && jf && (tn === jf || tn.includes(jf) || jf.includes(tn))) return true;
        return typeof hasFriendshipLinkBetween === "function" && hasFriendshipLinkBetween(joinActor, a);
      });

      const welcomeOpener = jVoice === "COLD_ACE"
        ? `Cheguei${fromTxt}. Não vim fazer média no grupo, vim ganhar jogos.`
        : jVoice === "DIVINE_PRIDE"
        ? `Finalmente ${teamG.subj} ganhou alguém à altura desse palco${fromTxt}. Não se assustem com o nível.`
        : jVoice === "REBEL_TROLL"
        ? `E aí turma, cheguei pra bagunçar o vestiário${fromTxt} kkk espero que aguentem meu ritmo.`
        : jVoice === "HOTHEAD"
        ? `Tô pronto desde já${fromTxt}! Ninguém segura minha vaga se entrar dormindo no treino!`
        : `Valeu demais pela recepção, ${cN}! Chego${fromTxt} pra somar em cada bola dividida!`;

      const welcomeScenarios = [
        ...(reunionBuddy ? [{
          id: "wlc_canon_reunion",
          title: `Reencontro: ${jN} e ${shortFirstName(reunionBuddy)}`,
          lines: [
            { idx: 1, tone: "hype", text: `Olha quem voltou a dividir vestiário com ${shortFirstName(reunionBuddy)}! ${jN} fechou com ${teamG.subj}${fromTxt}!` },
            { idx: 0, tone: jVoice === "COLD_ACE" ? "calm" : "happy", text: jVoice === "COLD_ACE" ? `Bom jogar ao seu lado de novo, ${shortFirstName(reunionBuddy)}. O entrosamento já vem pronto.` : `Quem diria que a gente ia se reencontrar aqui, ${shortFirstName(reunionBuddy)}! Bora reviver aquelas jogadas!` },
            ...(core[2] ? [{ idx: 2, tone: "praise", text: `Se vocês dois já têm leitura de anos, quero ver ${oppG.subj} segurar essa tabela!` }] : [])
          ],
          choices: [
            {
              label: `Apostar na química antiga entre ${jN} e ${shortFirstName(reunionBuddy)}!`,
              approachTag: "Dupla Reunida",
              quality: "GREAT",
              coachLine: `Parceria que já se conhece vale ouro! Coloquem essa sintonia em campo desde já contra ${oppG.subj}!`,
              customEffects: { affPts: 24, chemDelta: 3, respectDelta: 2, setArc: "PARCERIA_EM_ALTA", buffType: "COOP_SYNC" },
              reactions: [
                { idx: 0, tone: "fire", text: `Pode contar com a gente, professor.` },
                { idx: 1, tone: "hype", text: `Esse elenco acabou de subir de patamar!` }
              ]
            },
            {
              label: `Integrar a dupla ao ritmo do resto do grupo`,
              approachTag: "Coletivo Primeiro",
              quality: "GOOD",
              coachLine: `Ótimo ter vocês juntos de novo, mas quero todo o vestiário na mesma sintonia.`,
              customEffects: { affPts: 16, chemDelta: 2, buffType: "LIGHT_LOCKER" },
              reactions: [
                { idx: 1, tone: "calm", text: `Perfeito, quanto mais unido o elenco melhor!` }
              ]
            }
          ]
        }] : []),
        ...(isEdgyJoin ? [{
          id: "wlc_edgy_entrance",
          title: `Chegada Quente: ${jN}`,
          lines: [
            { idx: 0, tone: "tense", text: welcomeOpener },
            { idx: 1, tone: "fire", text: `Chegou com marra forte, ${jN}! Só lembra que ${teamG.subj} já tem gente brigando por cada centímetro ${roleInPt}!` },
            ...(core[2] ? [{ idx: 2, tone: "banter", text: `Eita, mal assinou e já soltou faísca no grupo kkk vai ter disputa boa no treino.` }] : [])
          ],
          choices: [
            {
              label: `Canalizar o ego de ${jN} numa disputa forte pela posição!`,
              approachTag: "Fogo no Setor",
              quality: "TRADEOFF",
              coachLine: `Confiança alta é ótima se virar futebol em campo, ${jN}. Provem no treino quem merece começar contra ${oppG.subj}!`,
              customEffects: { affPts: 6, pwrDelta: 10, xpAmt: 30, setArc: "RIVALIDADE_FRIA", buffType: "RIVALRY_SPARK", note: "Disputa acesa elevou o nível do setor" },
              reactions: [
                { idx: 0, tone: "fire", text: `Justo. O campo responde.` },
                { idx: 1, tone: "fire", text: `Pode vir que ninguém aqui afina não!` }
              ]
            },
            {
              label: `Cortar o clima pesado e exigir respeito ao elenco logo de cara`,
              approachTag: "Pés no Chão",
              quality: "GREAT",
              coachLine: `Talento não substitui grupo, ${jN}. Aqui você brilha jogando junto com ${cN} e com os demais!`,
              customEffects: { affPts: 16, chemDelta: 2, respectDelta: 3, buffType: "COOP_SYNC" },
              reactions: [
                { idx: 0, tone: "calm", text: `Entendido, professor. Vou mostrar no passe também.` },
                { idx: 1, tone: "praise", text: `Boa cobrança, técnico.` }
              ]
            },
            {
              label: `Deixar a faísca correr solta pra ver quem se destaca`,
              approachTag: "Clima Tenso",
              quality: "POOR",
              coachLine: `Resolvam isso no coletivo do jeito que acharem melhor.`,
              customEffects: { affPts: -6, chemDelta: -1, pwrDelta: 8, respectDelta: -2, setArc: "TRETA_ABERTA", buffType: "LOCKER_TENSION", note: "Entrada ríspida abriu atrito no vestiário" },
              reactions: [
                { idx: 1, tone: "angry", text: `Então que fique claro: ninguém me tira espaço fácil.` },
                { idx: 0, tone: "tense", text: `Vamos ver no campo.` }
              ]
            }
          ]
        }] : []),
        {
          id: "wlc_warm_ramen",
          title: `Bem-vindo, ${jN}!`,
          lines: [
            { idx: 1, tone: "hype", text: `Galera, agora é oficial: ${jArt} ${jN} fechou com a gente${fromTxt}! Bora receber bem no vestiário!` },
            { idx: 0, tone: jVoice === "COLD_ACE" ? "calm" : "happy", text: welcomeOpener },
            ...(core[2] ? [{ idx: 2, tone: "banter", text: `Só aviso logo que o trote aqui é puxar a primeira rodada no lámen do Mestre Hibiki depois da vitória kkk` }] : [])
          ],
          choices: [
            {
              label: `Integrar ${jN} rápido às tabelas e ao clima do grupo!`,
              approachTag: "Grupo Aberto",
              quality: "GREAT",
              coachLine: `Seja bem-vindo, ${jN}! Aqui todo mundo corre junto desde o primeiro treino. Já cola com ${cN} nas tabelas!`,
              customEffects: { affPts: 20, chemDelta: 3, respectDelta: 2, buffType: "LIGHT_LOCKER" },
              reactions: [
                { idx: 0, tone: "hype", text: `Pode contar comigo desde já, professor!` },
                { idx: 1, tone: "hype", text: `Esse elenco só cresce! Contra ${oppG.subj} você já vai sentir nossa pegada.` }
              ]
            },
            {
              label: `Motivar ${jN} a conquistar espaço trabalhando duro`,
              approachTag: "Mérito em Campo",
              quality: "GOOD",
              coachLine: `Fico feliz de contar contigo, ${jN}. Mostra sua força nos coletivos que o espaço aparece naturalmente.`,
              customEffects: { affPts: 14, xpAmt: 25, respectDelta: 1, buffType: "MORALE_BOOST" },
              reactions: [
                { idx: 0, tone: "calm", text: `É assim que eu gosto, vou conquistar meu espaço trabalhando duro.` }
              ]
            }
          ]
        },
        {
          id: "wlc_pos_fire",
          title: `Reforço ${roleInPt}`,
          lines: [
            { idx: 1, tone: "praise", text: `Com ${jN} chegando pra ajudar ${roleInPt}, nossa briga por posição vai subir muito a régua aqui dentro!` },
            { idx: 0, tone: "fire", text: `Respeito todo mundo, mas ninguém vai ganhar moleza nos coletivos comigo não, ${cN}!` },
            ...(core[2] ? [{ idx: 2, tone: "hype", text: `É disso que eu gosto! Concorrência sadia ${roleInPt} puxa todo mundo pra frente!` }] : [])
          ],
          choices: [
            {
              label: `Incentivar essa disputa sadia pra ninguém acomodar no setor!`,
              approachTag: "Competitividade Sadia",
              quality: "GREAT",
              coachLine: `Mentalidade perfeita, ${jN}! Quem ganha com essa disputa ${roleInPt} é ${teamG.subj} inteiro.`,
              customEffects: { affPts: 16, chemDelta: 2, xpAmt: 30, respectDelta: 2, buffType: "BLOOD_FOCUS" },
              reactions: [
                { idx: 0, tone: "fire", text: `Bora trabalhar! Quero estar pronto pra quando precisar.` },
                { idx: 1, tone: "hype", text: `Ninguém dorme no ponto aqui mais!` }
              ]
            },
            {
              label: `Pedir entrosamento rápido entre ${jN} e o setor`,
              approachTag: "Entrosar Setor",
              quality: "GOOD",
              coachLine: `Conversa bastante com o pessoal ${roleInPt}, ${jN}, pra vocês já falarem a mesma língua em campo.`,
              customEffects: { affPts: 18, chemDelta: 2, buffType: "COOP_SYNC" },
              reactions: [
                { idx: 0, tone: "calm", text: `Pode deixar, professor. Já tô decorando os movimentos.` }
              ]
            }
          ]
        },
        {
          id: "wlc_break_ice",
          title: `Primeiro Papo com ${jN}`,
          lines: [
            { idx: 0, tone: "calm", text: `Oi pessoal. Fui bem recebido na chegada, mas ainda tô pegando o jeito de como vocês jogam juntos.` },
            { idx: 1, tone: "happy", text: `Fica tranquilo, ${jN}! Em dois treinos você já tá entrosado com a galera inteira.` },
            ...(core[2] ? [{ idx: 2, tone: "calm", text: `Qualquer dúvida sobre cobertura antes de pegar ${oppG.subj}, só chamar que alinhamos na hora.` }] : [])
          ],
          choices: [
            {
              label: `Tirar o peso da estreia e deixar ${jN} à vontade no elenco`,
              approachTag: "Confiança Total",
              quality: "GREAT",
              coachLine: `Joga o teu futebol natural, ${jN}! Você tá aqui pelo que sabe fazer com a bola no pé.`,
              customEffects: { affPts: 20, chemDelta: 2, respectDelta: 2, buffType: "MORALE_BOOST" },
              reactions: [
                { idx: 0, tone: "happy", text: `Valeu por tirar esse peso, professor. Já me sinto em casa.` },
                { idx: 1, tone: "praise", text: `Tamo junto, ${jN}!` }
              ]
            },
            {
              label: `Colocar ${cN} pra apadrinhar a adaptação do reforço`,
              approachTag: "Dupla de Adaptação",
              quality: "GOOD",
              coachLine: `${cN}, ajuda ${jN} a pegar os atalhos do nosso esquema hoje mesmo nos treinos.`,
              customEffects: { affPts: 16, xpAmt: 20, buffType: "COOP_SYNC" },
              reactions: [
                { idx: 1, tone: "happy", text: `Pode deixar comigo, professor!` },
                { idx: 0, tone: "calm", text: `Obrigado pela força, ${cN}.` }
              ]
            }
          ]
        },
        {
          id: "wlc_hungry_bench",
          title: `Fome de Jogo: ${jN}`,
          lines: [
            { idx: 0, tone: "fire", text: `Acabei de vestir a camisa ${teamG.de} e já tô ligado! ${ctx.joinedToBench ? "Sei que começo no banco, mas tô pronto pra entrar rasgando quando chamar!" : "Quero estrear com o pé direito e dar dor de cabeça pra qualquer rival!"}` },
            { idx: 1, tone: "hype", text: `Olha o brilho no olho ${jDe} ${jN}! Com essa vontade aí o vestiário ganha outra energia na hora!` }
          ],
          choices: [
            {
              label: `Preparar ${jN} pra entrar incendiando no 2º tempo!`,
              approachTag: "Energia de Reforço",
              quality: "GREAT",
              coachLine: `Adoro jogador com fome de campo assim, ${jN}! Mantenha essa chama acesa porque todo mundo decide aqui!`,
              customEffects: { affPts: 18, chemDelta: 2, energyDelta: 3, respectDelta: 2, buffType: "SECOND_HALF_SURGE" },
              reactions: [
                { idx: 0, tone: "fire", text: `Quando me chamar, vou entrar voando!` },
                { idx: 1, tone: "hype", text: `Essa é a alma ${teamG.de}!` }
              ]
            },
            {
              label: `Pedir paciência e adaptação tática passo a passo`,
              approachTag: "Passo a Passo",
              quality: "GOOD",
              coachLine: `Segura a ansiedade na medida certa, ${jN}. Primeiro encaixa nos treinos pra depois arrebentar nos jogos.`,
              customEffects: { affPts: 14, chemDelta: 2, buffType: "RIVAL_READ" },
              reactions: [
                { idx: 0, tone: "calm", text: `Combinado, professor, cabeça fria e treino forte!` }
              ]
            }
          ]
        },
        {
          id: "wlc_admire_style",
          title: `Estilo Novo: ${jN}`,
          lines: [
            { idx: 1, tone: "idea", text: `Já enfrentei times com ${jN} antes e sempre dava trabalho marcar. Que alívio ter ${jArt} ${jN} do nosso lado agora!` },
            { idx: 0, tone: "happy", text: `Agora quero ver quem vai parar a gente jogando juntos contra ${oppG.subj}!` },
            ...(core[2] ? [{ idx: 2, tone: "hype", text: `Com ${jN} tabelando aqui comigo e com ${cN}, vai sobrar jogada perigosa!` }] : [])
          ],
          choices: [
            {
              label: `Encaixar o estilo único de ${jN} nas jogadas do time!`,
              approachTag: "Encaixe Tático",
              quality: "GREAT",
              coachLine: `Vamos aproveitar o que você tem de melhor, ${jN}! Com o elenco dando cobertura, teu estilo vai render o dobro.`,
              customEffects: { affPts: 18, chemDelta: 3, xpAmt: 20, respectDelta: 2, buffType: "COOP_SYNC" },
              reactions: [
                { idx: 0, tone: "hype", text: `Já quero testar isso no próximo coletivo!` },
                { idx: 1, tone: "hype", text: `${teamG.Subj} ficou ainda mais perigoso!` }
              ]
            },
            {
              label: `Celebrar a chegada e fechar o vestiário`,
              approachTag: "Vestiário Fechado",
              quality: "GOOD",
              coachLine: `Quanto mais talento unido pelo mesmo objetivo, mais longe a gente vai.`,
              customEffects: { affPts: 15, chemDelta: 2, buffType: "LIGHT_LOCKER" },
              reactions: [
                { idx: 0, tone: "happy", text: `Fechado com o grupo!` }
              ]
            }
          ]
        },
        {
          id: "wlc_club_pride",
          title: `Camisa Nova (${rolePt})`,
          lines: [
            { idx: 0, tone: "hype", text: `Vestir a camisa ${teamG.de} depois de acompanhar essa campanha dá uma responsabilidade enorme. Podem cobrar entrega máxima de mim!` },
            { idx: 1, tone: "praise", text: `Aqui a camisa pesa, ${jN}, mas quando o grupo joga unido ela empurra a gente pra frente.` }
          ],
          choices: [
            {
              label: `Fechar o pacto de vestiário dando total apoio ${jPro} ${jN}!`,
              approachTag: "Bem-Vindo ao Time",
              quality: "GREAT",
              coachLine: `Você agora é parte dessa família, ${jN}. Ganha junto, luta junto e comemora junto com ${teamG.subj}!`,
              customEffects: { affPts: 20, chemDelta: 2, respectDelta: 2, buffType: "MORALE_BOOST" },
              reactions: [
                { idx: 0, tone: "fire", text: `Vou honrar cada minuto com essa camisa!` },
                { idx: 1, tone: "hype", text: `Bora pra cima deles!` }
              ]
            },
            {
              label: `Lembrar que trabalho em equipe vem sempre antes de tudo`,
              approachTag: "União Primeiro",
              quality: "GOOD",
              coachLine: `Confiança total em você, ${jN}. Joga pro grupo que o grupo joga pra você.`,
              customEffects: { affPts: 14, chemDelta: 2 },
              reactions: [
                { idx: 0, tone: "calm", text: `Pode contar comigo, professor.` }
              ]
            }
          ]
        }
      ];
      return buildPoolScenarioChat(
        "roster_welcome",
        {
          contextTrigger: "ROSTER_WELCOME",
          noCoopLearn: true,
          category: "ELOGIO",
          categoryLabel: "Boas-Vindas",
          categoryIcon: "🤝",
          badgeClass: "cat-chem",
          title: `Bem-vindo, ${jN}!`
        },
        core,
        welcomeScenarios
      );
    }

    // 1c. Despedida de jogador que saiu ou foi dispensado do elenco
    if (kind === "ROSTER_FAREWELL" && ctx.departedPlayer) {
      const dp = ctx.departedPlayer;
      const depActor = {
        id: dp.id || `dep_${Date.now()}`,
        name: dp.name || "Companheiro",
        fullName: dp.fullName || dp.name || "Companheiro",
        slotId: null,
        role: dp.role || dp.pos || "MF",
        roleLabel: "Despedida",
        archetypeLabel: "Ex-Elenco",
        sprite: dp.sprite || "",
        ovr: Number(dp.ovr) || 80,
        pos: dp.pos || dp.role || "MF",
        element: dp.element || "Vento"
      };
      const cap = pickFairActor((a) => a.isCaptain || resolveInazumaPersona(a).voice === "CAPTAIN_FIRE");
      const buddy = pickOther([cap.id], (a) => a.role === depActor.role) || pickOther([cap.id]);
      const core = [depActor, cap, buddy].filter((v, i, arr) => v && arr.findIndex((x) => x.id === v.id) === i);
      if (core.length < 2) return null;
      const dN = shortFirstName(core[0]);
      const dArtO = playerArt(core[0]);
      const dArtDo = playerArt(core[0], "de");
      const dArtAo = playerArt(core[0], "a");
      const dArtPro = playerArt(core[0], "para");
      const cN = shortFirstName(core[1]);
      const depVoice = resolveInazumaPersona(core[0]).voice;
      const repName = ctx.replacedByName ? shortFirstName(ctx.replacedByName) : null;
      const fwlHeartLine = depVoice === "COLD_ACE"
        ? `Tô seguindo meu caminho. Foi bom jogar ${teamG.em}. Nos vemos se o torneio cruzar nossas rotas.`
        : depVoice === "REBEL_TROLL"
        ? `Partiu novos ares, galera! Não chorem muito sem minha resenha ${teamG.em} kkk valeu de verdade por cada jogo.`
        : depVoice === "TACTICIAN"
        ? `Ciclo encerrado ${teamG.em}. Deixo aqui meu agradecimento por cada leitura e ajuste que fizemos juntos.`
        : `Pessoal, tô passando pra agradecer por cada treino e cada jogo lado a lado ${teamG.em}. Carrego vocês comigo onde eu jogar.`;
      const farewellScenarios = [
        {
          id: "fwl_heartfelt",
          title: `Até Logo, ${dN}`,
          lines: [
            { idx: 0, tone: depVoice === "COLD_ACE" ? "calm" : "warm", text: fwlHeartLine },
            { idx: 1, tone: "praise", text: `Vai fazer falta demais no vestiário, ${dN}... Obrigado por tudo que segurou com a gente até aqui!` },
            ...(core[2] ? [{ idx: 2, tone: "calm", text: `As portas aqui sempre ficam abertas pro parceiro que honrou a camisa.` }] : [])
          ],
          choices: [
            {
              label: `Agradecer pela entrega e desejar sorte na próxima caminhada`,
              approachTag: "Respeito Eterno",
              quality: "GREAT",
              coachLine: `Obrigado por tudo que você deu ${teamG.por}, ${dN}. Sucesso onde você for, vai sempre ser parte da nossa história.`,
              customEffects: { affPts: 16, chemDelta: 2, respectDelta: 2, buffType: "MORALE_BOOST" },
              reactions: [
                { idx: 0, tone: "happy", text: `Valeu, professor! Tamo na torcida por vocês levantarem essa taça!` },
                { idx: 1, tone: "calm", text: `A gente vai honrar esse grupo por você também, ${dN}.` }
              ]
            },
            {
              label: `Fazer despedida rápida e manter o foco no próximo jogo`,
              approachTag: "Ciclo Novo",
              quality: "GOOD",
              coachLine: `Ciclos mudam no futebol, ${dN}. Desejo o melhor no teu novo clube.`,
              customEffects: { affPts: 10, chemDelta: 1 },
              reactions: [
                { idx: 0, tone: "calm", text: `Certo, professor. Arrebentem contra ${opp}!` }
              ]
            }
          ]
        },
        {
          id: "fwl_rival_promise",
          title: `Nos Vemos em Campo, ${dN}`,
          lines: [
            { idx: 0, tone: "fire", text: `Não vou choramingar despedida não! Tô indo seguir meu caminho, mas se a gente se cruzar em campo um dia, não vou aliviar nem meio segundo ${teamG.pra} kkk` },
            { idx: 1, tone: "hype", text: `Ah é?! Então pode ir treinando dobrado lá fora, ${dN}, porque aqui o nível também não para de subir!` }
          ],
          choices: [
            {
              label: `Entrar no desafio e desejar grandes duelos pela frente!`,
              approachTag: "Rivalidade Saudável",
              quality: "GREAT",
              coachLine: `Isso aí, ${dN}! Quero ver você brilhando, e se a gente se enfrentar um dia vai ser jogaço!`,
              customEffects: { affPts: 14, xpAmt: 25, respectDelta: 2, buffType: "RIVALRY_SPARK" },
              reactions: [
                { idx: 0, tone: "fire", text: `Pode anotar que eu vou dar trabalho demais pra vocês!` },
                { idx: 1, tone: "hype", text: `Até logo, parceiro, boa sorte lá!` }
              ]
            },
            {
              label: `Agradecer o espírito competitivo e encerrar o papo em paz`,
              approachTag: "Até Breve",
              quality: "GOOD",
              coachLine: `Segue firme com essa garra, ${dN}. Obrigado pelo tempo com a gente.`,
              customEffects: { affPts: 12 },
              reactions: [
                { idx: 0, tone: "calm", text: `Valeu, professor! Abraço a todos.` }
              ]
            }
          ]
        },
        {
          id: "fwl_passing_torch",
          title: `Despedida de ${dN}`,
          lines: [
            { idx: 0, tone: "calm", text: `${repName ? `Cuida bem da vaga, ${repName}, e ` : ""}pessoal, não deixem a peteca cair contra ${opp}. Eu vi o quanto esse elenco rala todo dia pra vencer.` },
            { idx: 1, tone: "calm", text: `Pode confiar, ${dN}. Cada dividida sua nos treinos ajudou a moldar esse grupo.` }
          ],
          choices: [
            {
              label: `Transformar a despedida em combustível para o grupo lutar ainda mais!`,
              approachTag: "Homenagem em Campo",
              quality: "GREAT",
              coachLine: `Mudanças no elenco doem, mas também renovam o compromisso. Vamos lutar por cada companheiro que passou por aqui!`,
              customEffects: { affPts: 16, chemDelta: 2, buffType: "MORALE_BOOST", respectDelta: 2 },
              reactions: [
                { idx: 1, tone: "fire", text: `Por todos que vestiram essa camisa! Bora vencer ${opp}!` },
                { idx: 0, tone: "happy", text: `Vou estar assistindo e torcendo daqui!` }
              ]
            },
            {
              label: `Agradecer o profissionalismo ${dArtDo} até o último treino`,
              approachTag: "Profissionalismo",
              quality: "GOOD",
              coachLine: `Exemplo de atleta até o último dia, ${dN}. Tudo de bom na sequência.`,
              customEffects: { affPts: 12, respectDelta: 1 },
              reactions: [
                { idx: 0, tone: "calm", text: `Obrigado pelas palavras, professor.` }
              ]
            }
          ]
        },
        {
          id: "fwl_emotional",
          title: `Faltou Palavra: ${dN}`,
          lines: [
            { idx: 1, tone: "tense", text: `Poxa, estranho olhar pro armário no vestiário e ver que ${dArtO} tá saindo hoje... futebol às vezes tem dessas coisas.` },
            { idx: 0, tone: "calm", text: `Faz parte da caminhada, ${cN}. Não abaixem o ritmo nem um segundo, vou sempre torcer pra ver vocês erguendo troféu.` }
          ],
          choices: [
            {
              label: `Reconhecer o sentimento do grupo e fechar todo mundo unido`,
              approachTag: "Laço Forte",
              quality: "GREAT",
              coachLine: `Sentir a saída de um parceiro mostra que esse vestiário tem coração de verdade. Agora é transformar isso em união dentro de campo.`,
              customEffects: { affPts: 18, chemDelta: 2, respectDelta: 2, buffType: "SECOND_HALF_SURGE" },
              reactions: [
                { idx: 1, tone: "calm", text: `Tem razão, professor. Vamos seguir juntos e fortes.` },
                { idx: 0, tone: "happy", text: `Orgulho de ter dividido vestiário com vocês.` }
              ]
            },
            {
              label: `Seguir o trabalho olhando para a frente`,
              approachTag: "Seguir em Frente",
              quality: "GOOD",
              coachLine: `Agradecido demais ${dArtAo}, mas o campeonato não espera. Vamos virar a chave pros treinos.`,
              customEffects: { affPts: 10, xpAmt: 20 },
              reactions: [
                { idx: 0, tone: "calm", text: `É isso mesmo. Boa campanha pra vocês!` }
              ]
            }
          ]
        },
        {
          id: "fwl_locker_joke",
          title: `Última Resenha ${dArtDo}`,
          lines: [
            { idx: 0, tone: "banter", text: `Antes de entregar a chave do armário, quero deixar registrado que nunca perdi no pingue-pongue da concentração pra ninguém aqui kkk` },
            { idx: 1, tone: "banter", text: `Mentirosooo kkk semana passada você tomou virada de 11 a 2 e saiu correndo!! Vai fazer falta essa resenha, ${dN}!` }
          ],
          choices: [
            {
              label: `Deixar a leveza tomar conta e agradecer pelas risadas e entrega`,
              approachTag: "Alto Astral",
              quality: "GREAT",
              coachLine: `Haha esse bom humor segurou muita pressão no grupo, ${dN}. Obrigado por tudo, volta pra visitar no fim da temporada!`,
              customEffects: { affPts: 16, energyDelta: 4, chemDelta: 2, respectDelta: 2, buffType: "LIGHT_LOCKER" },
              reactions: [
                { idx: 0, tone: "happy", text: `Com certeza volto pra comemorar o título com vocês!` },
                { idx: 1, tone: "happy", text: `Bora pra cima!!` }
              ]
            },
            {
              label: `Fechar a despedida desejando boa jornada`,
              approachTag: "Boa Sorte",
              quality: "GOOD",
              coachLine: `Boa sorte na nova casa, ${dN}. As portas seguem abertas.`,
              customEffects: { affPts: 12 },
              reactions: [
                { idx: 0, tone: "calm", text: `Valeu, professor!` }
              ]
            }
          ]
        }
      ];
      return buildPoolScenarioChat(
        "roster_farewell",
        {
          contextTrigger: "ROSTER_FAREWELL",
          noCoopLearn: true,
          category: "RESENHA",
          categoryLabel: "Despedida",
          categoryIcon: "👋",
          badgeClass: "cat-banter",
          title: `Até Logo, ${dN}`
        },
        core,
        farewellScenarios
      );
    }

    // 1d. Atritos e Brigas Variadas de Vestiário (6 cenários distintos sem repetição!)
    if (kind === "PROC_SQUAD_FRICTION") {
      const hot = pickFairActor((a) => resolveInazumaPersona(a).voice === "HOTHEAD" || resolveInazumaPersona(a).voice === "REBEL_TROLL" || a.role === "FW");
      const rival = pickOther([hot.id], (a) => a.role === "DF" || a.role === "MF" || a.id !== hot.id);
      const med = pickOther([hot.id, rival.id], (a) => a.isCaptain || resolveInazumaPersona(a).voice === "TACTICIAN");
      const core = [hot, rival, med].filter((v, i, arr) => v && arr.findIndex((x) => x.id === v.id) === i);
      if (core.length < 2) return null;
      const n0 = shortFirstName(core[0]);
      const n1 = shortFirstName(core[1]);
      const frictionScenarios = [
        {
          id: "frc_recomp",
          title: `Faísca: ${n0} × ${n1}`,
          lines: [
            { idx: 1, tone: "toxic", text: `Não dá pra ficar correndo pelos dois lá atrás enquanto você fica plantado esperando a bola no pé, ${n0}!!` },
            { idx: 0, tone: "toxic", text: `E se eu voltar até a minha bandeirinha toda hora, quem vai sobrar inteiro pra puxar o contra-ataque contra ${opp}?!` },
            ...(core[2] ? [{ idx: 2, tone: "tense", text: `Ei, baixem o tom! Se a gente entrar rachado contra ${opp}, quem agradece são eles.` }] : [])
          ],
          choices: [
            {
              label: `Alinhar a cobertura: ataque aperta na saída e meio fecha a dobra!`,
              approachTag: "Unir Setores",
              quality: "GREAT",
              coachLine: `Chega de apontar dedo! ${n0}, fecha a linha do passe na saída deles, e ${n1}, garante a sobra sem precisar dar pique dobrado.`,
              customEffects: { affPts: 22, chemDelta: 2, setArc: "RECONCILIADOS", respectDelta: 2 },
              reactions: [
                { idx: 0, tone: "calm", text: `Desse jeito faz sentido, professor. Fechado.` },
                { idx: 1, tone: "calm", text: `Assim eu consigo cobrir sem estourar.` }
              ]
            },
            {
              label: `Cobrar sacrifício coletivo de todo mundo sem exceção`,
              approachTag: "Cobrança Firme",
              quality: "TRADEOFF",
              coachLine: `Aqui todo mundo marca e todo mundo ataca. Não quero desculpa no vestiário antes de pegar ${opp}.`,
              customEffects: { pwrDelta: 6, setArc: "TRETA_ABERTA", cityPlotLoc: "riverbank", affPts: -6, respectDelta: 1, note: "Clima segue tenso, resolver no Campinho" },
              reactions: [
                { idx: 0, tone: "tense", text: `Beleza... mas depois não reclama se faltar perna lá na frente.` },
                { idx: 1, tone: "tense", text: `Quero só ver na hora do jogo.` }
              ]
            }
          ]
        },
        {
          id: "frc_setpiece",
          title: `Disputa na Bola Parada`,
          lines: [
            { idx: 0, tone: "tense", text: `Na última falta perto da área eu já tava com a bola arrumada e o ${n1} veio tomar da minha mão!` },
            { idx: 1, tone: "toxic", text: `Daquela distância minha batida entra muito mais limpa! Não vou entregar bola de ouro pra você isolar na arquibancada!` },
            ...(core[2] ? [{ idx: 2, tone: "tense", text: `Professor, resolve logo quem bate as faltas porque os dois quase saíram no empurrão no treino!` }] : [])
          ],
          choices: [
            {
              label: `Definir rodízio inteligente por lado e fechar ensaio em dupla!`,
              approachTag: "Ensaio em Dupla",
              quality: "GREAT",
              coachLine: `Parem de brigar por ego! Os dois têm ótima batida, vão treinar falta juntos enganando o goleiro de ${opp} sem saber quem bate!`,
              customEffects: { affPts: 22, chemDelta: 3, setArc: "RECONCILIADOS", respectDelta: 2 },
              reactions: [
                { idx: 0, tone: "hype", text: `O goleiro nunca vai saber qual dos dois vai bater!! Topa, ${n1}?` },
                { idx: 1, tone: "calm", text: `Agora falou bonito. Bora ensaiar essa finta.` }
              ]
            },
            {
              label: `Escolher apenas um batedor oficial na marra`,
              approachTag: "Ordem Seca",
              quality: "POOR",
              coachLine: `Acabou a discussão: bate quem eu mandar na hora do jogo e ponto final.`,
              customEffects: { affPts: -8, setArc: "TRETA_ABERTA", cityPlotLoc: "ct", respectDelta: -2, note: "Atrito aberto no grupo (Treino/CT)" },
              reactions: [
                { idx: 1, tone: "toxic", text: `Tá bom então... depois a gente se acerta no vestiário.` }
              ]
            }
          ]
        },
        {
          id: "frc_pace_clash",
          title: `Choque de Ideias: Ritmo`,
          lines: [
            { idx: 0, tone: "toxic", text: `Vocês ficam tocando bolinha pro lado no meio enquanto eu arranco em profundidade sozinho feito bobo!!` },
            { idx: 1, tone: "tense", text: `Você corre feito trem desgovernado sem olhar onde tá o time, ${n0}! Se eu mandar ligação direta toda hora a gente perde a posse em dois segundos!` },
            ...(core[2] ? [{ idx: 2, tone: "calm", text: `Dois estilos diferentes batendo cabeça... professor, qual é a nossa cara contra ${opp}?` }] : [])
          ],
          choices: [
            {
              label: `Unir os dois estilos: posse pra atrair e bola enfiada no espaço certo`,
              approachTag: "Sinal Combinado",
              quality: "GREAT",
              tacticsPatch: { style: "balanced" },
              coachLine: `Os dois têm razão pela metade! ${n1} segura a bola pra puxar o zagueiro deles, e quando levantar a cabeça o ${n0} dispara no espaço!`,
              customEffects: { affPts: 20, chemDelta: 2, setArc: "RECONCILIADOS", respectDelta: 2 },
              reactions: [
                { idx: 1, tone: "calm", text: `Quando ele sai no tempo do meu passe, ninguém acompanha.` },
                { idx: 0, tone: "hype", text: `Fechou então! Vou esperar seu giro pra arrancar!` }
              ]
            },
            {
              label: `Mandar o ataque parar de reclamar e obedecer o toque do meio`,
              approachTag: "Engessar Frentes",
              quality: "TRADEOFF",
              tacticsPatch: { style: "possession" },
              coachLine: `Quem dita o ritmo é o meio-campo. Segura a corrida aí na frente até a bola chegar.`,
              customEffects: { affPts: -5, chemDelta: 1, setArc: "RIVALIDADE_FRIA" },
              reactions: [
                { idx: 0, tone: "tense", text: `Certo... vou ficar travado na linha mesmo.` }
              ]
            }
          ]
        },
        {
          id: "frc_hard_tackle",
          title: `Entrada Dura no Coletivo`,
          lines: [
            { idx: 1, tone: "toxic", text: `Tá louco, ${n0}?! Chegar desse jeito por baixo em treino antes do jogo é querer me mandar pro departamento médico!!` },
            { idx: 0, tone: "angry", text: `Eu fui na bola e tirei o pé no fim! Se contra ${opp} você cair fácil assim também, a gente tá perdido!` },
            ...(core[2] ? [{ idx: 2, tone: "tense", text: `Separa agora! Não precisa arrancar a perna do colega pra mostrar raça!` }] : [])
          ],
          choices: [
            {
              label: `Exigir pedido de desculpas na hora e transformar firmeza em respeito!`,
              approachTag: "Pacto de Respeito",
              quality: "GREAT",
              coachLine: `Treino é pra competir forte, nunca pra machucar companheiro! Apertem a mão agora e guardem essas divididas secas pro ${opp}.`,
              customEffects: { affPts: 22, chemDelta: 2, setArc: "RECONCILIADOS", respectDelta: 3 },
              reactions: [
                { idx: 0, tone: "calm", text: `Foi mal pelo susto, ${n1}. Passei do ponto ali.` },
                { idx: 1, tone: "calm", text: `Esquenta não... na próxima só avisa antes kkk tamo junto.` }
              ]
            },
            {
              label: `Dizer que treino pegado faz parte e deixar os dois se resolverem`,
              approachTag: "Clima Ferveu",
              quality: "POOR",
              coachLine: `Quem não aguentar dividida dura no CT vai sofrer bem pior no campeonato.`,
              customEffects: { affPts: -10, setArc: "TRETA_ABERTA", cityPlotLoc: "riverbank", respectDelta: -3, note: "Clima azedou após dividida no treino" },
              reactions: [
                { idx: 1, tone: "toxic", text: `Ah é? Então no próximo coletivo eu vou chegar igual.` },
                { idx: 0, tone: "tense", text: `Quero ver então.` }
              ]
            }
          ]
        },
        {
          id: "frc_spotlight",
          title: `Ego na Hora de Decidir`,
          lines: [
            { idx: 0, tone: "tense", text: `Engraçado que quando eu tô livre pra finalizar ninguém me procura, mas se o ${n1} levanta a mão a bola vai direto nele...` },
            { idx: 1, tone: "toxic", text: `Talvez porque eu apareço pra tabela em vez de me esconder atrás do zagueiro! Se quer a bola, pede firme em campo!` },
            ...(core[2] ? [{ idx: 2, tone: "tense", text: `Olha a conversa fiada no grupo... tem que cortar essa ciumeira antes de pegar ${opp}!` }] : [])
          ],
          choices: [
            {
              label: `Chamar os dois pra frente e lembrar que gol tem valor igual pra todo mundo`,
              approachTag: "Sem Vaidade",
              quality: "GREAT",
              coachLine: `Camisa aqui não tem dono nem estrela intocável. Quem estiver melhor colocado recebe o passe, simples assim!`,
              customEffects: { affPts: 20, chemDelta: 3, setArc: "RECONCILIADOS", respectDelta: 2 },
              reactions: [
                { idx: 0, tone: "calm", text: `É só isso que eu peço, professor. Jogo limpo entre nós.` },
                { idx: 1, tone: "calm", text: `Fechado, ${n0}. Se abrir espaço eu te acho.` }
              ]
            },
            {
              label: `Deixar a disputa interna rolar pra ver quem responde com gols`,
              approachTag: "Rivalidade Fria",
              quality: "TRADEOFF",
              coachLine: `Provem dentro das quatro linhas quem merece mais bolas no ataque.`,
              customEffects: { affPts: -4, xpAmt: 25, setArc: "RIVALIDADE_FRIA" },
              reactions: [
                { idx: 0, tone: "tense", text: `Pode deixar que vou responder fazendo gol.` },
                { idx: 1, tone: "tense", text: `Vamos ver então.` }
              ]
            }
          ]
        },
        {
          id: "frc_mistake_blame",
          title: `Cobrança Pesada no Elenco`,
          lines: [
            { idx: 1, tone: "toxic", text: `Chega de passar pano! Se a gente repetir aqueles passes displicentes do treino contra ${opp}, toma gol logo aos dez minutos!` },
            { idx: 0, tone: "angry", text: `Eu tentei acelerar a jogada pra sair do aperto! Ficar xingando colega na frente do grupo todo também não melhora nada!` }
          ],
          choices: [
            {
              label: `Transformar a cobrança dura em apoio construtivo dentro do treino`,
              approachTag: "Cobrança & Apoio",
              quality: "GREAT",
              coachLine: `Cobrança é sinal de time que quer vencer, ${n1}, mas precisa ajudar o companheiro a corrigir, nunca humilhar. Agora ajustem juntos!`,
              customEffects: { affPts: 20, chemDelta: 2, xpAmt: 20, setArc: "RECONCILIADOS", respectDelta: 2 },
              reactions: [
                { idx: 1, tone: "calm", text: `Falei quente demais mesmo. Tamo aqui pra acertar juntos, ${n0}.` },
                { idx: 0, tone: "calm", text: `Valeu por reconhecer. Eu vou caprichar mais nesse passe.` }
              ]
            },
            {
              label: `Apoiar a cobrança dura sem aliviar o clima`,
              approachTag: "Pressão Interna",
              quality: "POOR",
              coachLine: `Tem razão na crítica, não dá pra errar passe simples assim.`,
              customEffects: { affPts: -8, setArc: "TRETA_ABERTA", cityPlotLoc: "hibiki", respectDelta: -2, note: "Ressentimento após cobrança no grupo" },
              reactions: [
                { idx: 0, tone: "toxic", text: `Ótimo... vou pro meu canto então.` }
              ]
            }
          ]
        }
      ];
      return buildPoolScenarioChat(
        "squad_friction",
        {
          contextTrigger: "PROC_SQUAD_FRICTION",
          noCoopLearn: true,
          category: "RAIVA",
          categoryLabel: "Atrito no Vestiário",
          categoryIcon: "💢",
          badgeClass: "cat-tension",
          title: `Clima Quente: ${n0} × ${n1}`
        },
        core,
        frictionScenarios
      );
    }

    // 2. Pós-jogo: Virada épica celebrada no grupo (8 variações sem repetição)
    if (kind === "POST_MATCH_COMEBACK") {
      const lm = ctx.lastMatch || { userScore: 3, oppScore: 2, oppName: opp };
      const scorer = (lm.topScorerId && actors.find((a) => a.id === lm.topScorerId))
        || pickFairActor((a) => a.role === "FW" || a.role === "MF");
      const cap = pickOther([scorer.id], (a) => a.isCaptain || resolveInazumaPersona(a).voice === "CAPTAIN_FIRE");
      const gk = pickOther([scorer.id, cap.id], (a) => a.role === "GK" || resolveInazumaPersona(a).voice === "STOIC_WALL");
      const prevOpp = cleanSpokenClubName(lm.oppName || opp);
      const placar = `${lm.userScore || 2} x ${lm.oppScore || 1}`;
      const cName = shortFirstName(cap);
      const sName = shortFirstName(scorer);
      const cbVariants = [
        {
          id: "proc_cb_locker_spark",
          title: `Virada Histórica (${placar})`,
          lines: [
            { idx: 0, tone: "hype", text: `Gente, até agora tô arrepiado com aquela virada de ${placar} em cima de ${prevOpp}!! Ninguém abaixou a cabeça!` },
            { idx: 1, tone: "praise", text: `Quando o time entrou pro 2º tempo acreditando até o fim, virou outra chave! Agora contra ${opp} entramos gigantes.` },
            ...(gk ? [{ idx: 2, tone: "hype", text: `A entrega lá atrás pra segurar o placar depois da virada também foi insana!` }] : [])
          ],
          choices: [
            { label: "Transformar o espírito da virada em combustível desde o minuto 1!", approachTag: "Garra Inazuma", quality: "GREAT", coachLine: `Virada assim só acontece em time com alma! Contra ${opp} quero essa mesma coragem desde o apito inicial!`, customEffects: { affPts: 20, chemDelta: 3, buffType: "MORALE_BOOST", respectDelta: 2 }, reactions: [{ idx: 0, tone: "hype", text: `Agora ninguém segura a gente!! Bora com tudo contra ${opp}!` }, { idx: 1, tone: "hype", text: `Com essa confiança no talo vai sair mais gol ainda!` }] },
            { label: "Comemorar a raça e corrigir os sustos iniciais", approachTag: "Equilíbrio", quality: "GOOD", tacticsPatch: { posture: "balanced" }, coachLine: `Bravos demais na reação, agora vamos entrar ligados desde cedo contra ${opp} pra não sair atrás!`, customEffects: { affPts: 14, chemDelta: 2, buffType: "RIVAL_READ", respectDelta: 1 }, reactions: [{ idx: 0, tone: "calm", text: `Justíssimo, professor! Começar ligado evita susto.` }, { idx: 1, tone: "calm", text: `Boa leitura. Virada é linda, mas dominar cedo é melhor.` }] }
          ]
        },
        {
          id: "proc_cb_silence_crowd",
          title: `Calando o Estádio (${placar})`,
          lines: [
            { idx: 1, tone: "hype", text: `A cara da torcida de ${prevOpp} quando virou o placar pra ${placar} não tem preço kkk` },
            { idx: 0, tone: "praise", text: `Você lá na frente puxou o time inteiro na pressão, ${sName}! Mudou a energia de todo mundo.` },
            ...(gk ? [{ idx: 2, tone: "calm", text: `Lá atrás bastava uma bola parada segura pro contra-ataque matar ${prevOpp}.` }] : [])
          ],
          choices: [
            { label: "Manter essa frieza nas horas difíceis contra qualquer rival!", approachTag: "Sangue Frio", quality: "GREAT", coachLine: `Time grande cresce quando o jogo aperta! Quero essa calma contra ${opp}!`, customEffects: { affPts: 18, chemDelta: 3, buffType: "RIVAL_READ", respectDelta: 2 }, reactions: [{ idx: 1, tone: "hype", text: `Pode apostar que contra ${opp} ninguém treme!` }, { idx: 0, tone: "hype", text: `Mentalidade blindada!` }] },
            { label: "Não depender de sustos: pressionar alto logo no começo", approachTag: "Pressão Alta", quality: "GOOD", tacticsPatch: { intensity: "high" }, coachLine: `Dessa vez vamos sufocar ${opp} antes deles pensarem em abrir o placar!`, customEffects: { affPts: 14, chemDelta: 2, respectDelta: 1 }, reactions: [{ idx: 0, tone: "hype", text: `Partiu sufocar desde o apito!` }, { idx: 1, tone: "idea", text: `Fechado, intensidade máxima!` }] }
          ]
        },
        {
          id: "proc_cb_halftime_shift",
          title: `O Ajuste do Intervalo (${placar})`,
          lines: [
            { idx: 0, tone: "idea", text: `A virada de ${placar} sobre ${prevOpp} nasceu exatamente na conversa do intervalo!` },
            { idx: 1, tone: "praise", text: `O corredor abriu todinho no 2º tempo depois que você reorganizou a marcação, ${cName}.` }
          ],
          choices: [
            { label: "Valorizar a leitura coletiva que virou o jogo", approachTag: "Tática Viva", quality: "GREAT", coachLine: `Vocês leram o campo comigo e executaram perfeito! Agora foco em ${opp}!`, customEffects: { affPts: 18, chemDelta: 3, buffType: "RIVAL_READ", respectDelta: 2 }, reactions: [{ idx: 0, tone: "hype", text: `Leitura afiada faz milagre mesmo!` }, { idx: 1, tone: "hype", text: `Já decorei o mapa de espaços de ${opp}!` }] },
            { label: "Seguir firme sem relaxar depois do apito", approachTag: "Disciplina", quality: "GOOD", coachLine: `Belo trabalho, mas o próximo jogo contra ${opp} começa 0x0.`, customEffects: { affPts: 13, respectDelta: 1 }, reactions: [{ idx: 0, tone: "calm", text: `Certo, pés no chão.` }, { idx: 1, tone: "calm", text: `Vamos com tudo de novo.` }] }
          ]
        },
        {
          id: "proc_cb_last_gasp",
          title: `Raça Até os Acréscimos (${placar})`,
          lines: [
            { idx: 1, tone: "hype", text: `Achei que o empate já ia ficar travado contra ${prevOpp}, aí sobrou aquela bola pro ${placar}!!` },
            { idx: 0, tone: "hype", text: `Aqui ninguém larga o jogo antes do último apito! Esse grupo acredita até o segundo final!` }
          ],
          choices: [
            { label: "Elogiar o fôlego e a entrega até o minuto final!", approachTag: "Pulmão de Aço", quality: "GREAT", coachLine: `Quem corre até os 90 minutos merece cada virada! Parabéns pelo espírito contra ${prevOpp}!`, customEffects: { affPts: 19, chemDelta: 3, buffType: "MORALE_BOOST", respectDelta: 2 }, reactions: [{ idx: 1, tone: "hype", text: `Aqui ninguém desliga até o árbitro apitar!` }, { idx: 0, tone: "hype", text: `Até o último segundo!` }] },
            { label: "Cuidar da recuperação para não desgastar demais", approachTag: "Recuperação", quality: "GOOD", coachLine: `Raça absurda, mas cuidem das pernas hoje antes de encarar ${opp}.`, customEffects: { affPts: 14, energyDelta: 6 }, reactions: [{ idx: 0, tone: "calm", text: `Boa, descanso em dia pra render de novo!` }, { idx: 1, tone: "calm", text: `Pode deixar professor.` }] }
          ]
        },
        {
          id: "proc_cb_keeper_belief",
          title: `Segurando a Reação (${placar})`,
          lines: [
            ...(gk ? [{ idx: 2, tone: "hype", text: `Quando ${sName} diminuiu o placar eu gritei pra zaga inteira que a gente ia virar ${prevOpp} pra ${placar}!!` }] : [{ idx: 0, tone: "hype", text: `Quando saiu o nosso primeiro gol contra ${prevOpp}, todo mundo acreditou no ${placar}!` }]),
            { idx: 1, tone: "hype", text: `E com vocês fechando a porta lá atrás ficou fácil acreditar no ataque!` }
          ],
          choices: [
            { label: "Setores conectados fazem qualquer virada acontecer!", approachTag: "União Total", quality: "GREAT", coachLine: `Defesa firme deu coragem pro ataque virar em cima de ${prevOpp}!`, customEffects: { affPts: 20, chemDelta: 3, buffType: "COOP_SYNC", respectDelta: 2 }, reactions: [{ idx: 0, tone: "hype", text: `Um setor empurra o outro sempre!` }, { idx: 1, tone: "hype", text: `União pura contra ${opp}!` }] },
            { label: "Manter compactação dupla contra o próximo rival", approachTag: "Compactação", quality: "GOOD", tacticsPatch: { posture: "balanced" }, coachLine: `Repetir essa segurança defensiva desde o começo contra ${opp}!`, customEffects: { affPts: 14, chemDelta: 2 }, reactions: [{ idx: 0, tone: "calm", text: `Fechado, professor!` }, { idx: 1, tone: "calm", text: `Linha firme lá atrás.` }] }
          ]
        },
        {
          id: "proc_cb_statement_win",
          title: `Recado para a Liga (${placar})`,
          lines: [
            { idx: 0, tone: "hype", text: `Todo mundo da tabela viu esse ${placar} contra ${prevOpp}! Quem pegar a gente sabe que o jogo só acaba no fim.` },
            { idx: 1, tone: "idea", text: `Agora ${opp} já deve estar estudando como segurar a nossa pressão no 2º tempo!` }
          ],
          choices: [
            { label: "Usar o respeito conquistado pra ditar o ritmo contra o próximo rival!", approachTag: "Imposição", quality: "GREAT", coachLine: `Mostramos força de campeonato hoje! Contra ${opp} vamos mandar no campo!`, customEffects: { affPts: 18, chemDelta: 2, buffType: "MORALE_BOOST", respectDelta: 2 }, reactions: [{ idx: 0, tone: "hype", text: `Respeito se conquista correndo! Vamos pra cima de ${opp}!` }, { idx: 1, tone: "hype", text: `Vão ter que correr muito pra acompanhar!` }] },
            { label: "Surpreender variando o lado de ataque contra o próximo rival", approachTag: "Variação Tática", quality: "GOOD", tacticsPatch: { lane: "wings" }, coachLine: `Se ${opp} espera jogo pelo centro, vamos acelerar pelas pontas!`, customEffects: { affPts: 15, buffType: "RIVAL_READ" }, reactions: [{ idx: 1, tone: "idea", text: `Adoro quando surpreende nas alas!` }, { idx: 0, tone: "hype", text: `Boa leitura!` }] }
          ]
        },
        {
          id: "proc_cb_duo_chemistry",
          title: `Tabela Que Destravou (${placar})`,
          lines: [
            { idx: 1, tone: "praise", text: `${cName}, aquela bola enfiada no meio da zaga de ${prevOpp} me deixou na cara do gol pra iniciar o ${placar}!` },
            { idx: 0, tone: "hype", text: `Bateu o olho e eu já sabia que você ia atacar o espaço, ${sName}!` }
          ],
          choices: [
            { label: "Treinar ainda mais essa sintonia letal entre vocês!", approachTag: "Sintonia Letal", quality: "GREAT", coachLine: `Conexão assim decide campeonato! Continuem afinando esse passe pro próximo jogo!`, customEffects: { affPts: 24, chemDelta: 3, buffType: "COOP_SYNC", respectDelta: 1 }, reactions: [{ idx: 1, tone: "hype", text: `No próximo sai outro golaço de tabela!` }, { idx: 0, tone: "hype", text: `Tamo muito conectados!` }] },
            { label: "Abrir espaço também pros outros setores participarem", approachTag: "Jogo Coletivo", quality: "GOOD", coachLine: `Excelente conexão, e todo o elenco crescendo junto!`, customEffects: { affPts: 16, chemDelta: 2 }, reactions: [{ idx: 0, tone: "calm", text: `Com certeza, professor!` }, { idx: 1, tone: "calm", text: `Quanto mais opções melhor.` }] }
          ]
        },
        {
          id: "proc_cb_adrenaline_reset",
          title: `Adrenalina no Talo (${placar})`,
          lines: [
            { idx: 0, tone: "calm", text: `Ainda tô recuperando o fôlego daquele ${placar} em cima de ${prevOpp}... que jogo maluco!` },
            { idx: 1, tone: "hype", text: `Adrenalina pura, ${cName}! Só não podemos dormir nos primeiros minutos contra ${opp}.` }
          ],
          choices: [
            { label: "Canalizar essa energia pra começar a 100% contra o próximo rival!", approachTag: "Foco Total", quality: "GREAT", coachLine: `Adrenalina na medida certa transforma o time! Entrem ligados contra ${opp}!`, customEffects: { affPts: 18, chemDelta: 2, buffType: "MORALE_BOOST", respectDelta: 2 }, reactions: [{ idx: 0, tone: "hype", text: `Anotado professor! Desde o minuto 1!` }, { idx: 1, tone: "hype", text: `Partiu atropelar!` }] },
            { label: "Respirar fundo e dosar o esforço hoje no CT", approachTag: "Calma & Controle", quality: "GOOD", coachLine: `Hoje é dia de baixar a rotação e recuperar bem antes de ${opp}.`, customEffects: { affPts: 14, energyDelta: 5 }, reactions: [{ idx: 0, tone: "calm", text: `Mente serena e corpo pronto.` }, { idx: 1, tone: "calm", text: `Bora descansar direito.` }] }
          ]
        }
      ];
      return buildPoolScenarioChat(
        "COMEBACK",
        { contextTrigger: "POST_MATCH_COMEBACK", category: "ELOGIO", categoryLabel: "Virada Épica", categoryIcon: "🔥", badgeClass: "cat-chem" },
        [cap, scorer, gk],
        cbVariants
      );
    }

    // 2B. Pós-jogo: Vitória normal / equilibrada (10 variações anti-repetição)
    if (kind === "POST_MATCH_WIN_NORMAL") {
      const lm = ctx.lastMatch || { userScore: 2, oppScore: 1, oppName: opp };
      const scorer = (lm.topScorerId && actors.find((a) => a.id === lm.topScorerId))
        || pickFairActor((a) => a.role === "FW" || a.role === "MF");
      const mid = pickOther([scorer.id], (a) => a.role === "MF" || a.role === "DF");
      const cap = pickOther([scorer.id, mid?.id], (a) => a.isCaptain || resolveInazumaPersona(a).voice === "CAPTAIN_FIRE");
      const prevOpp = cleanSpokenClubName(lm.oppName || opp);
      const placar = `${lm.userScore ?? 2} x ${lm.oppScore ?? 1}`;
      const sN = shortFirstName(scorer);
      const mN = shortFirstName(mid);
      const variants = [
        { id: "win_n1", title: `3 Pontos Firme (${placar})`, lines: [{ idx: 0, tone: "hype", text: `Vitória suada de ${placar} contra ${prevOpp}! O time soube sofrer e matar quando apareceu a chance.` }, { idx: 1, tone: "calm", text: `Isso mostra maturidade demais pro grupo antes de encarar ${opp}.` }], choices: [{ label: "Valorizar a consistência e buscar ainda mais fluidez!", approachTag: "Consistência", coachLine: `Competimos muito bem contra ${prevOpp}! Continuem evoluindo pro jogo contra ${opp}.`, quality: "GREAT", customEffects: { affPts: 15, chemDelta: 2, respectDelta: 1, buffType: "MORALE_BOOST" }, reactions: [{ idx: 0, tone: "hype", text: `Bora seguir somando!` }, { idx: 1, tone: "hype", text: `Constância ganha taça!` }] }, { label: "Ajustar pequenos erros na saída de bola", approachTag: "Lapidar Passes", coachLine: `Ganhar é ótimo, mas dá pra sair ainda mais limpo contra ${opp}.`, customEffects: { affPts: 12, buffType: "RIVAL_READ" }, reactions: [{ idx: 1, tone: "calm", text: `Já notei onde apertar o passe.` }, { idx: 0, tone: "calm", text: `Vamos lapidar!` }] }] },
        { id: "win_n2", title: `Controle de Meio (${placar})`, lines: [{ idx: 1, tone: "praise", text: `O meio-campo engoliu a posse de bola naquele ${placar} contra ${prevOpp}, ${sN}!` }, { idx: 0, tone: "hype", text: `Quando vocês controlam o ritmo lá atrás, a bola chega limpinha na frente pra mim!` }], choices: [{ label: "Manter posse e paciência no próximo duelo!", approachTag: "Posse Criativa", quality: "GREAT", tacticsPatch: { style: "possession" }, coachLine: `Controle de meio define jogos duros! Vamos repetir contra ${opp}.`, customEffects: { affPts: 15, chemDelta: 2 }, reactions: [{ idx: 1, tone: "hype", text: `Toque envolvente ativo!` }, { idx: 0, tone: "hype", text: `Só esperar na área!` }] }, { label: "Buscar mais verticalidade nos contra-ataques", approachTag: "Ataque Direto", quality: "TRADEOFF", tacticsPatch: { style: "vertical" }, coachLine: `Posse boa, mas contra ${opp} quero transição ainda mais rápida!`, customEffects: { affPts: 13, buffType: "FIRST_HALF_BLITZ", note: "Saída rápida nos primeiros minutos" }, reactions: [{ idx: 0, tone: "hype", text: `Bola enfiada na hora certa!` }, { idx: 1, tone: "calm", text: `Combinado!` }] }] },
        { id: "win_n3", title: `Gol Decisivo de ${sN}`, lines: [{ idx: 2, tone: "praise", text: `${sN}, na hora que o jogo contra ${prevOpp} pediu precisão você colocou lá dentro pro ${placar}!` }, { idx: 0, tone: "hype", text: `Faro de gol afiado! Tudo graças à bola que o setor construiu.` }], choices: [{ label: "Premiar a entrega ofensiva e manter a fome de gols!", approachTag: "Faro de Gol", quality: "GREAT", coachLine: `Frieza na hora H faz a diferença, ${sN}! Fome de gol ligada contra ${opp}!`, customEffects: { affPts: 16, chemDelta: 2, buffType: "FIRST_HALF_BLITZ" }, reactions: [{ idx: 0, tone: "hype", text: `Tô confiante demais!` }, { idx: 2, tone: "hype", text: `Vamos abastecer você lá na frente!` }] }, { label: "Dividir os méritos com quem puxou a marcação", approachTag: "Espírito Coletivo", coachLine: `O gol premia o movimento sem bola do grupo inteiro.`, customEffects: { affPts: 15, chemDelta: 2 }, reactions: [{ idx: 1, tone: "calm", text: `Reconhecimento merecido pra turma toda!` }, { idx: 0, tone: "hype", text: `Time fechado!` }] }] },
        { id: "win_n4", title: `Trabalho Silencioso (${placar})`, lines: [{ idx: 0, tone: "calm", text: `Ninguém fala muito, mas aquele ${placar} contra ${prevOpp} foi ganho nas divididas do meio de campo.` }, { idx: 1, tone: "idea", text: `Total! Quando a segunda bola fica nossa, ${opp} que se cuide no próximo jogo.` }], choices: [{ label: "Elogiar a entrega tática e a recomposição", approachTag: "Raça Tática", quality: "GREAT", coachLine: `É essa disciplina invisível que sustenta vitórias importantes!`, customEffects: { affPts: 15, chemDelta: 2, respectDelta: 1, buffType: "SECOND_HALF_SURGE" }, reactions: [{ idx: 0, tone: "calm", text: `Valeu, professor.` }, { idx: 1, tone: "hype", text: `Segura a nossa pegada!` }] }, { label: "Cuidar da energia física após jogo pegado", approachTag: "Descanso Certo", coachLine: `Jogo físico exige recuperação inteligente agora antes de ${opp}.`, customEffects: { affPts: 12, energyDelta: 5 }, reactions: [{ idx: 1, tone: "calm", text: `Boa, descanso em primeiro lugar.` }, { idx: 0, tone: "calm", text: `Pronto pra próxima.` }] }] },
        { id: "win_n5", title: `De Olho em ${opp}`, lines: [{ idx: 2, tone: "idea", text: `Mal acabou o ${placar} em cima de ${prevOpp} e a galera já tá trocando vídeo dos atacantes de ${opp}!` }, { idx: 0, tone: "hype", text: `Assim que eu gosto! Vitória comemorada, foco imediato no próximo desafio.` }], choices: [{ label: "Estudar o ponto fraco do próximo rival juntos!", approachTag: "Scout Focado", quality: "GREAT", coachLine: `Preparação de campeão começa logo após vencer! Vamos dissecar ${opp}!`, customEffects: { affPts: 15, buffType: "RIVAL_READ", chemDelta: 2 }, reactions: [{ idx: 2, tone: "hype", text: `Já achei uma brecha na zaga deles!` }, { idx: 0, tone: "hype", text: `Partiu explorar!` }] }, { label: "Curtir a vitória hoje e pensar no rival amanhã", approachTag: "Leveza", quality: "GOOD", coachLine: `Respirem um pouco hoje, amanhã a gente fecha o plano para ${opp}.`, customEffects: { affPts: 14, energyDelta: 4, buffType: "LIGHT_LOCKER" }, reactions: [{ idx: 0, tone: "calm", text: `Justíssimo, professor!` }, { idx: 1, tone: "calm", text: `Merecido depois de ${placar}.` }] }] },
        { id: "win_n6", title: `Conexão Pelas Pontas`, lines: [{ idx: 0, tone: "hype", text: `Os cruzamentos e infiltrações abertas no ${placar} deixaram a defesa de ${prevOpp} tonta!` }, { idx: 1, tone: "hype", text: `Se continuar rodando o jogo rápido assim pelas alas, ${opp} não acompanha.` }], choices: [{ label: "Apostar no corredor aberto pelas alas novamente!", approachTag: "Alas Velozes", tacticsPatch: { lane: "wings" }, quality: "GREAT", coachLine: `Explorar as pontas com velocidade virou nossa marca!`, customEffects: { affPts: 15, chemDelta: 2, buffType: "FIRST_HALF_BLITZ" }, reactions: [{ idx: 0, tone: "hype", text: `Corredor liberado!` }, { idx: 1, tone: "hype", text: `Ninguém segura nossa corrida!` }] }, { label: "Alternar pontas e centro pra não ficar previsível", approachTag: "Equilíbrio", tacticsPatch: { lane: "balanced" }, coachLine: `Alternância inteligente mantém ${opp} sempre na dúvida!`, customEffects: { affPts: 14, buffType: "RIVAL_READ" }, reactions: [{ idx: 1, tone: "calm", text: `Leitura excelente.` }, { idx: 0, tone: "calm", text: `Vamos variar bem.` }] }] },
        { id: "win_n7", title: `Vestiário Leve (${placar})`, lines: [{ idx: 1, tone: "hype", text: `Clima aqui dentro tá tão bom depois desse ${placar} em cima de ${prevOpp} que parece que a gente joga junto há anos kkk` }, { idx: 2, tone: "praise", text: `Essa leveza dentro do vestiário tá aparecendo na confiança dos passes em campo!` }], choices: [{ label: "Celebrar a harmonia do elenco e reforçar os laços!", approachTag: "Harmonia", quality: "GREAT", coachLine: `Grupo leve joga o dobro! Continuem se apoiando assim contra ${opp}!`, customEffects: { affPts: 18, chemDelta: 3, respectDelta: 1, buffType: "LIGHT_LOCKER" }, reactions: [{ idx: 1, tone: "hype", text: `Vamo que vamo família!` }, { idx: 2, tone: "hype", text: `Sintonia 100%!` }] }, { label: "Transformar bom humor em foco competitivo no treino", approachTag: "Foco & Alegria", coachLine: `Alegria fora, concentração máxima quando o treino apitar!`, customEffects: { affPts: 14, chemDelta: 2 }, reactions: [{ idx: 2, tone: "calm", text: `Combinado, técnico!` }, { idx: 0, tone: "hype", text: `Foco máximo!` }] }] },
        { id: "win_n8", title: `Defesa Sólida (${placar})`, lines: [{ idx: 2, tone: "calm", text: `Gostei da nossa compactação no ${placar} contra ${prevOpp}. Quase não demos chute limpo da entrada da área.` }, { idx: 0, tone: "praise", text: `Dá outra tranquilidade pro ataque criar sabendo que vocês fecham a porta atrás!` }], choices: [{ label: "Manter postura equilibrada sem deixar espaços!", approachTag: "Solidez", quality: "GREAT", coachLine: `Defesa segura é a base da nossa campanha até aqui!`, customEffects: { affPts: 15, chemDelta: 2, buffType: "KEEPER_WALL_AURA" }, reactions: [{ idx: 2, tone: "hype", text: `Tranca passada!` }, { idx: 0, tone: "hype", text: `Pode deixar a criação com a gente.` }] }, { label: "Soltar um pouco mais o time no próximo confronto", approachTag: "Ousadia", tacticsPatch: { posture: "offensive" }, coachLine: `Base segura pronta: contra ${opp} podemos adiantar a linha!`, customEffects: { affPts: 14 }, reactions: [{ idx: 0, tone: "hype", text: `Partiu ataque pesado!` }, { idx: 1, tone: "idea", text: `Pressão adiantada.` }] }] },
        { id: "win_n9", title: `Ritmo Crescente`, lines: [{ idx: 0, tone: "idea", text: `Comparem nosso futebol de hoje (${placar} em ${prevOpp}) com os primeiros jogos: a evolução tática tá visível.` }, { idx: 1, tone: "hype", text: `Cada treino específico está fazendo diferença nos duelos chave!` }], choices: [{ label: "Reconhecer a evolução e mirar o topo da tabela!", approachTag: "Ambição", quality: "GREAT", coachLine: `Degrau por degrau estamos ficando mais fortes! O topo espera por vocês!`, customEffects: { affPts: 16, chemDelta: 2, respectDelta: 2, buffType: "MORALE_BOOST" }, reactions: [{ idx: 0, tone: "hype", text: `Ninguém para a nossa subida!` }, { idx: 1, tone: "hype", text: `Rumo ao topo!` }] }, { label: "Reforçar que ainda há margem pra melhorar", approachTag: "Pé no Chão", coachLine: `Evoluímos bem, mas não atingimos o teto ainda! Continuem famintos.`, customEffects: { affPts: 14, buffType: "RIVAL_READ" }, reactions: [{ idx: 0, tone: "calm", text: `Sempre dá pra melhorar.` }, { idx: 1, tone: "calm", text: `Seguimos treinando forte!` }] }] },
        { id: "win_n10", title: `Respeito em Campo (${placar})`, lines: [{ idx: 1, tone: "praise", text: `Vitória limpa de ${placar} contra ${prevOpp}, todo mundo se ajudando na cobertura mesmo nos minutos finais.` }, { idx: 2, tone: "hype", text: `Quando o último apito bateu e todo mundo abraçou, senti a força real desse elenco!` }], choices: [{ label: "Fortalecer esse espírito vencedor pro duelo contra o próximo rival!", approachTag: "Vestiário Forte", quality: "GREAT", coachLine: `É assim que se constrói um clube gigante! Vamos juntos contra ${opp}!`, customEffects: { affPts: 18, chemDelta: 2, buffType: "MORALE_BOOST" }, reactions: [{ idx: 1, tone: "hype", text: `Time fechado demais!` }, { idx: 2, tone: "hype", text: `Vamos pra cima de ${opp}!` }] }, { label: "Rodar observações individuais antes da próxima escalação", approachTag: "Ajuste Fino", coachLine: `Quem esteve no banco também vai ter papel importante nessa sequência!`, customEffects: { affPts: 15, chemDelta: 2 }, reactions: [{ idx: 2, tone: "calm", text: `Todo mundo precisa estar pronto.` }, { idx: 0, tone: "calm", text: `Elenco unido!` }] }] }
      ];
      return buildPoolScenarioChat(
        "WIN_NORMAL",
        { contextTrigger: "POST_MATCH_WIN_NORMAL", category: "ELOGIO", categoryLabel: "Pós-Vitória", categoryIcon: "🏆", badgeClass: "cat-chem" },
        [scorer, mid, cap],
        variants
      );
    }

    // 2C. Pós-jogo: Empate (8 variações anti-repetição)
    if (kind === "POST_MATCH_DRAW") {
      const lm = ctx.lastMatch || { userScore: 1, oppScore: 1, oppName: opp };
      const cap = pickFairActor((a) => a.isCaptain || resolveInazumaPersona(a).voice === "CAPTAIN_FIRE");
      const mf = pickOther([cap.id], (a) => a.role === "MF");
      const fw = pickOther([cap.id, mf?.id], (a) => a.role === "FW");
      const prevOpp = cleanSpokenClubName(lm.oppName || opp);
      const placar = `${lm.userScore ?? 1} x ${lm.oppScore ?? 1}`;
      const drawVariants = [
        { id: "draw_1", title: `Ponto Valioso (${placar})`, lines: [{ idx: 0, tone: "calm", text: `Esse ${placar} travado contra ${prevOpp} deixou gosto de quero mais, mas somamos ponto fora de sufoco.` }, { idx: 1, tone: "idea", text: `Faltou capricho só na última bola pra matar o jogo!` }], choices: [{ label: "Valorizar o ponto somado e calibrar a finalização pro próximo jogo!", approachTag: "Calibrar Mira", quality: "GREAT", coachLine: `Somar ponto em jogo duro conta lá na frente! Agora foco em decidir contra ${opp}!`, customEffects: { affPts: 14, chemDelta: 2, buffType: "SECOND_HALF_SURGE" }, reactions: [{ idx: 0, tone: "calm", text: `Vamos calibrar o pé!` }, { idx: 2, tone: "hype", text: `Contra ${opp} ela entra!` }] }, { label: "Cobrar mais agressividade pra buscar os 3 pontos", approachTag: "Sede de Vitória", tacticsPatch: { posture: "offensive" }, coachLine: `Empate não basta quando temos futebol pra ganhar! Quero o time mais agressivo contra ${opp}.`, customEffects: { affPts: 12, respectDelta: 1 }, reactions: [{ idx: 2, tone: "hype", text: `É isso! Partiu buscar a vitória!` }, { idx: 0, tone: "idea", text: `Entendido, professor!` }] }] },
        { id: "draw_2", title: `Detalhe na Área (${placar})`, lines: [{ idx: 2, tone: "tense", text: `Que frustração esse ${placar} contra ${prevOpp}... duas bolas passaram raspando a trave!` }, { idx: 0, tone: "calm", text: `Bola na trave só significa que a criação funcionou. Só não podemos perder a confiança agora.` }], choices: [{ label: "Apoiar o ataque e dar confiança pra chutar!", approachTag: "Confiança", quality: "GREAT", coachLine: `Continuem arriscando que os gols voltam já contra ${opp}!`, customEffects: { affPts: 16, chemDelta: 2, buffType: "MORALE_BOOST" }, reactions: [{ idx: 2, tone: "hype", text: `Valeu a força, técnico!` }, { idx: 0, tone: "hype", text: `A próxima entra limpa!` }] }, { label: "Trabalhar infiltração curta antes do chute", approachTag: "Toque Fino", coachLine: `Aproximar mais um passe antes de bater melhora o ângulo contra ${opp}.`, customEffects: { affPts: 13, buffType: "RIVAL_READ" }, reactions: [{ idx: 1, tone: "idea", text: `Faz sentido, vou chegar junto!` }, { idx: 2, tone: "calm", text: `Combinado.` }] }] },
        { id: "draw_3", title: `Igualdade Tática (${placar})`, lines: [{ idx: 1, tone: "idea", text: `${prevOpp} travou cada saída nossa no ${placar}. Foi um xadrez tático do começo ao fim!` }, { idx: 0, tone: "calm", text: `Verdade. Só com leitura melhor de espaços quebramos retranca fechada assim contra ${opp}.` }], choices: [{ label: "Variar corredores pra quebrar defesas fechadas!", approachTag: "Quebrar Linhas", tacticsPatch: { style: "free" }, quality: "GREAT", coachLine: `Jogo mais livre e troca de lado desmontam bloqueio igual ao de ${prevOpp}!`, customEffects: { affPts: 15, buffType: "RIVAL_READ" }, reactions: [{ idx: 1, tone: "hype", text: `Com liberdade eu abro esse cadeado!` }, { idx: 0, tone: "calm", text: `Boa estratégia!` }] }, { label: "Manter paciência pra não entregar contra-ataque", approachTag: "Controle", coachLine: `Melhor 1 ponto seguro do que se jogar sem cobertura e perder.`, customEffects: { affPts: 13, chemDelta: 1 }, reactions: [{ idx: 0, tone: "calm", text: `Consciência total.` }, { idx: 1, tone: "calm", text: `Verdade!` }] }] },
        { id: "draw_4", title: `Empate Com Luta (${placar})`, lines: [{ idx: 0, tone: "hype", text: `Ninguém saiu satisfeito com o ${placar} contra ${prevOpp}, mas ninguém deixou de dividir uma bola sequer!` }, { idx: 1, tone: "praise", text: `Com essa entrega, uma hora o placar vira vitória larga naturalmente.` }], choices: [{ label: "Reconhecer a entrega e focar nos 3 pontos vs próximo rival!", approachTag: "Raça & Foco", quality: "GREAT", coachLine: `Raça assim eu nunca reclamo! Vamos transformar esforço em vitória contra ${opp}!`, customEffects: { affPts: 16, chemDelta: 2, buffType: "SECOND_HALF_SURGE" }, reactions: [{ idx: 0, tone: "hype", text: `Bora buscar os 3 pontos!` }, { idx: 1, tone: "hype", text: `Prontos pra batalha!` }] }, { label: "Recuperar energia após jogo intenso", approachTag: "Fôlego", coachLine: `Descanso bem dosado agora garante perna pra correr contra ${opp}.`, customEffects: { affPts: 13, energyDelta: 5 }, reactions: [{ idx: 0, tone: "calm", text: `Fechado, professor.` }, { idx: 2, tone: "calm", text: `Energia vai fazer falta!` }] }] },
        { id: "draw_5", title: `Bola Parada & Marcação`, lines: [{ idx: 1, tone: "tense", text: `Levamos um gol evitável naquele ${placar} contra ${prevOpp}. Custou os 2 pontos extras.` }, { idx: 2, tone: "calm", text: `Também perdi um duelo chave na frente que podia ter resolvido. O empate ficou na conta do time inteiro.` }], choices: [{ label: "Cobrar concentração nos detalhes dos dois lados do campo!", approachTag: "Atenção Dupla", quality: "GREAT", coachLine: `Jogo parelho se ganha nos detalhes! Sem desligar nem no ataque nem atrás contra ${opp}!`, customEffects: { affPts: 15, chemDelta: 2, respectDelta: 1, buffType: "KEEPER_WALL_AURA" }, reactions: [{ idx: 1, tone: "calm", text: `Assumo minha parte e vou ajustar!` }, { idx: 2, tone: "calm", text: `Eu também, professor!` }] }, { label: "Virar a página rápido e pensar no próximo jogo", approachTag: "Página Virada", coachLine: `Passado resolvido! Toda atenção agora em vencer ${opp}.`, customEffects: { affPts: 14 }, reactions: [{ idx: 0, tone: "calm", text: `Cabeça limpa!` }, { idx: 1, tone: "calm", text: `Foco em ${opp}.` }] }] },
        { id: "draw_6", title: `Duelo Parecido em ${opp}`, lines: [{ idx: 0, tone: "idea", text: `Se ${prevOpp} deu trabalho nesse ${placar}, ${opp} deve vir numa pegada parecida.` }, { idx: 1, tone: "hype", text: `Ainda bem que já sentimos o nível físico agora! Não vamos ser pegos de surpresa.` }], choices: [{ label: "Usar o empate como ensaio tático para vencer agora!", approachTag: "Aprendizado", coachLine: `Cada empate ensina o ajuste certo pra ganhar o jogo seguinte contra ${opp}!`, customEffects: { affPts: 15, buffType: "RIVAL_READ", chemDelta: 2 }, reactions: [{ idx: 0, tone: "hype", text: `Lição aprendida!` }, { idx: 1, tone: "hype", text: `Agora é vitória!` }] }, { label: "Intensificar treino do setor que menos criou", approachTag: "Treino Extra", coachLine: `Hoje ajustamos a criação no CT pra bola entrar limpo contra ${opp}.`, customEffects: { affPts: 14 }, reactions: [{ idx: 2, tone: "hype", text: `Tô dentro!` }, { idx: 1, tone: "calm", text: `Bora trabalhar.` }] }] },
        { id: "draw_7", title: `Gosto Amargo (${placar})`, lines: [{ idx: 2, tone: "tense", text: `Tô mordido com esse ${placar}... merecíamos sair com a vitória em cima de ${prevOpp}!` }, { idx: 0, tone: "hype", text: `Guarda essa raiva pro apito contra ${opp}, parceiro! Lá dentro você desconta com gols!` }], choices: [{ label: "Transformar a frustração em fome de gol no próximo jogo!", approachTag: "Fome de Vitória", quality: "GREAT", coachLine: `Ótimo sinal sair inconformado com empate! Mostrem essa sede contra ${opp}!`, customEffects: { affPts: 17, chemDelta: 2, buffType: "BLOOD_FOCUS" }, reactions: [{ idx: 2, tone: "hype", text: `Pode contar os minutos que eu vou balançar a rede!` }, { idx: 0, tone: "hype", text: `Isso aí!` }] }, { label: "Manter calma pra não apressar as jogadas", approachTag: "Paciência", coachLine: `Raiva sem controle apressa o passe! Joguem com cabeça fria contra ${opp}.`, customEffects: { affPts: 14 }, reactions: [{ idx: 2, tone: "calm", text: `Certo professor, cabeça no lugar.` }, { idx: 0, tone: "calm", text: `Equilíbrio sempre.` }] }] },
        { id: "draw_8", title: `Ajuste de Ritmo (${placar})`, lines: [{ idx: 1, tone: "calm", text: `No ${placar} contra ${prevOpp} nosso 1º tempo foi lento e só aceleramos no fim.` }, { idx: 0, tone: "idea", text: `Se começarmos no ritmo do 2º tempo desde já, ${opp} não aguenta os 90 minutos!` }], choices: [{ label: "Entrar no ritmo máximo desde o começo!", approachTag: "Início Forte", tacticsPatch: { intensity: "high" }, quality: "GREAT", coachLine: `Vamos impor o ritmo forte nos primeiros 15 minutos contra ${opp}!`, customEffects: { affPts: 15, chemDelta: 2, buffType: "FIRST_HALF_BLITZ" }, reactions: [{ idx: 0, tone: "hype", text: `Bora com tudo desde o apito!` }, { idx: 1, tone: "hype", text: `Ritmo lá em cima!` }] }, { label: "Construir vantagem cadenciando a posse primeiro", approachTag: "Cadência", tacticsPatch: { intensity: "medium" }, coachLine: `Ritmo inteligente nos mantém vivos até os 90 minutos contra ${opp}.`, customEffects: { affPts: 14 }, reactions: [{ idx: 1, tone: "calm", text: `Justo, evita cansar cedo!` }, { idx: 2, tone: "calm", text: `Concordo!` }] }] }
      ];
      return buildPoolScenarioChat(
        "DRAW",
        { contextTrigger: "POST_MATCH_DRAW", category: "TATICA_RIVAL", categoryLabel: "Análise do Empate", categoryIcon: "⚖️", badgeClass: "cat-tactic" },
        [cap, mf, fw],
        drawVariants
      );
    }

    // 2D. Pós-jogo: Derrota Normal (6 variações anti-repetição)
    if (kind === "POST_MATCH_LOSS_NORMAL") {
      const lm = ctx.lastMatch || { userScore: 1, oppScore: 2, oppName: opp };
      const cap = pickFairActor((a) => a.isCaptain || resolveInazumaPersona(a).voice === "CAPTAIN_FIRE");
      const df = pickOther([cap.id], (a) => a.role === "DF" || a.role === "GK");
      const fw = pickOther([cap.id, df?.id], (a) => a.role === "FW" || a.role === "MF");
      const prevOpp = cleanSpokenClubName(lm.oppName || opp);
      const placar = `${lm.userScore ?? 1} x ${lm.oppScore ?? 2}`;
      const lossVariants = [
        { id: "loss_n1", title: `Lição de ${prevOpp} (${placar})`, lines: [{ idx: 0, tone: "tense", text: `Doído perder por ${placar} pra ${prevOpp}... mas o campeonato continua e ninguém pode se abater agora.` }, { idx: 1, tone: "calm", text: `Se fecharmos melhor o corredor central já evitamos o principal erro antes de ${opp}.` }], choices: [{ label: "Blindar o vestiário e corrigir o posicionamento juntos!", approachTag: "Blindar Elenco", quality: "GREAT", coachLine: `Derrota dói, mas não apaga nossa qualidade! Vamos fechar o meio e responder contra ${opp}!`, customEffects: { affPts: 16, chemDelta: 2, buffType: "RIVAL_READ", respectDelta: 1 }, reactions: [{ idx: 0, tone: "hype", text: `Tamo fechado contigo, professor!` }, { idx: 1, tone: "calm", text: `Já ajustando a cobertura!` }] }, { label: "Cobrar mais entrega nas divididas do próximo jogo", approachTag: "Cobrança Firme", coachLine: `Não podemos entrar moles assim! Contra ${opp} quero vitória em cada dividida!`, customEffects: { affPts: 13, respectDelta: 1 }, reactions: [{ idx: 2, tone: "hype", text: `Entendido, vamos morder tudo!` }, { idx: 0, tone: "calm", text: `Recado dado.` }] }] },
        { id: "loss_n2", title: `Hora de Reagir (${placar})`, lines: [{ idx: 2, tone: "tense", text: `Custou caro sair atrás de ${prevOpp} nesse ${placar}. Corremos o dobro e não deu tempo.` }, { idx: 0, tone: "hype", text: `Agora temos a chance perfeita de dar resposta imediata contra ${opp}!` }], choices: [{ label: "Usar o orgulho ferido para jogar o dobro na próxima!", approachTag: "Reação Imediata", quality: "GREAT", coachLine: `Time forte cai uma vez e levanta voando! Resposta em campo contra ${opp}!`, customEffects: { affPts: 18, chemDelta: 2, buffType: "SECOND_HALF_SURGE" }, reactions: [{ idx: 2, tone: "hype", text: `Quero jogo logo pra tirar esse peso!` }, { idx: 0, tone: "hype", text: `Vamo pra cima!` }] }, { label: "Analisar vídeo do rival com frieza", approachTag: "Cabeça Fria", coachLine: `Sem emoção exagerada, vamos analisar ${opp} nos detalhes.`, customEffects: { affPts: 14, buffType: "RIVAL_READ" }, reactions: [{ idx: 1, tone: "calm", text: `Ótimo, foco tático.` }, { idx: 0, tone: "calm", text: `Seguimos firmes.` }] }] },
        { id: "loss_n3", title: `Cobertura Desalinhada`, lines: [{ idx: 1, tone: "tense", text: `Nesse ${placar} pra ${prevOpp}, quando um subiu ninguém fez a dobra atrás e pagamos o preço.` }, { idx: 0, tone: "calm", text: `Erro de sincronia se corrige treinando junto e falando mais durante a partida.` }], choices: [{ label: "Definir voz de comando clara entre zaga e meio!", approachTag: "Comunicação", tacticsPatch: { posture: "balanced" }, coachLine: `Quero todo setor gritando cobertura o jogo inteiro contra ${opp}!`, customEffects: { affPts: 16, chemDelta: 2 }, reactions: [{ idx: 1, tone: "calm", text: `Combinado, comunicação total!` }, { idx: 0, tone: "hype", text: `Ninguém joga no escuro!` }] }, { label: "Fechar um pouco mais a postura fora de casa", approachTag: "Segurança", tacticsPatch: { posture: "defensive" }, coachLine: `Vamos solidificar atrás primeiro pra recuperar confiança contra ${opp}.`, customEffects: { affPts: 14 }, reactions: [{ idx: 1, tone: "calm", text: `Linha fechada garante o zero!` }, { idx: 2, tone: "calm", text: `Saímos no contra-ataque.` }] }] },
        { id: "loss_n4", title: `Faltou Capricho`, lines: [{ idx: 2, tone: "tense", text: `Criamos chance de ganhar de ${prevOpp}, mas perdemos gols que não costumamos errar... deu ${placar}.` }, { idx: 0, tone: "calm", text: `Um dia infeliz na pontaria acontece. O importante é continuar chegando na área!` }], choices: [{ label: "Dar moral pro ataque e calibrar chutes no treino!", approachTag: "Apoio Ofensivo", coachLine: `Quem cria muitas chances volta a fazer gols rapidinho! Confio em vocês contra ${opp}!`, customEffects: { affPts: 17, chemDelta: 2 }, reactions: [{ idx: 2, tone: "hype", text: `Valeu professor, contra ${opp} a bola vai entrar!` }, { idx: 0, tone: "hype", text: `Ataque apoiado faz estrago!` }] }, { label: "Rodar opções de finalização e reservas", approachTag: "Avaliar Banco", coachLine: `Se alguém estiver cansado, o banco entra com gás novo contra ${opp}.`, customEffects: { affPts: 13 }, reactions: [{ idx: 0, tone: "calm", text: `Rotação ajuda muito!` }, { idx: 1, tone: "calm", text: `Justo.` }] }] },
        { id: "loss_n5", title: `Desgaste Cobrou (${placar})`, lines: [{ idx: 1, tone: "tense", text: `Senti as pernas pesando no 2º tempo contra ${prevOpp}... na hora do bote faltou explosão nesse ${placar}.` }, { idx: 0, tone: "calm", text: `Sequência de jogos pesa mesmo. Hora de recuperar o físico inteligente pro próximo desafio.` }], choices: [{ label: "Priorizar recuperação física antes de enfrentar o próximo rival!", approachTag: "Gestão de Fôlego", quality: "GREAT", coachLine: `Elenco cansado não vence duelos! Vamos cuidar da energia pra encarar ${opp} inteiros!`, customEffects: { affPts: 15, energyDelta: 8, chemDelta: 1, buffType: "LIGHT_LOCKER" }, reactions: [{ idx: 1, tone: "calm", text: `Alívio demais, obrigado professor!` }, { idx: 0, tone: "calm", text: `Fôlego vai voltar 100%!` }] }, { label: "Dosar esforço em campo sem correr errado", approachTag: "Economia Tática", tacticsPatch: { intensity: "low" }, coachLine: `Jogar com a bola economiza pernas! Controle inteligente contra ${opp}.`, customEffects: { affPts: 13 }, reactions: [{ idx: 0, tone: "calm", text: `Beleza, menos correria à toa!` }, { idx: 2, tone: "calm", text: `Combinado.` }] }] },
        { id: "loss_n6", title: `Unidos na Derrota (${placar})`, lines: [{ idx: 0, tone: "calm", text: `É fácil sorrir quando goleia, mas quero ver quem segura a mão do companheiro depois desse ${placar} pra ${prevOpp}.` }, { idx: 2, tone: "hype", text: `Aqui ninguém larga ninguém não, capitão!! Esse grupo vai dar a volta por cima contra ${opp}!` }], choices: [{ label: "União de verdade se prova agora, todos juntos!", approachTag: "Irmandade", quality: "GREAT", coachLine: `Orgulho dessa postura! Time que se fecha na derrota volta invencível contra ${opp}!`, customEffects: { affPts: 20, chemDelta: 3, respectDelta: 2, buffType: "MORALE_BOOST" }, reactions: [{ idx: 0, tone: "hype", text: `Vestiário blindado!` }, { idx: 2, tone: "hype", text: `Que venha ${opp}!` }] }, { label: "Simplificar o jogo pra recuperar o básico", approachTag: "Básico Bem Feito", coachLine: `Sem invenção contra ${opp}: passe simples, marcação forte e entrega.`, customEffects: { affPts: 14 }, reactions: [{ idx: 1, tone: "calm", text: `Simples e seguro.` }, { idx: 0, tone: "calm", text: `Fechado!` }] }] }
      ];
      return buildPoolScenarioChat(
        "LOSS_NORMAL",
        { contextTrigger: "POST_MATCH_LOSS", category: "RAIVA", categoryLabel: "Reação Pós-Derrota", categoryIcon: "🛡️", badgeClass: "cat-tension" },
        [cap, df, fw],
        lossVariants
      );
    }

    // 2E. Pós-jogo: Muralha no Gol (6 variações anti-repetição)
    if (kind === "POST_MATCH_GK_WALL_PROC") {
      const lm = ctx.lastMatch || { userScore: 2, oppScore: 0, oppName: opp };
      const gk = (lm.gkHeroId && actors.find((a) => a.id === lm.gkHeroId))
        || pickFairActor((a) => a.role === "GK");
      const df = pickOther([gk.id], (a) => a.role === "DF");
      const cap = pickOther([gk.id, df?.id], (a) => a.isCaptain || a.role === "MF");
      const gkN = shortFirstName(gk);
      const prevOpp = cleanSpokenClubName(lm.oppName || opp);
      const gkVariants = [
        { id: "gk_w1", title: `Muralha ${gkN} (${lm.userSaves ? `${lm.userSaves} defesas` : "Zero Gols"})`, lines: [{ idx: 1, tone: "praise", text: `${gkN}, você fechou o gol completamente contra ${prevOpp}!! Nem vento passava naquela meta.` }, { idx: 0, tone: "hype", text: `A zaga travou o ângulo certo e eu fui na confiança total!` }], choices: [{ label: "Exaltar o paredão e manter zaga + goleiro sincronizados!", approachTag: "Zero Gols", coachLine: `Segurança absurda lá atrás, ${gkN}! Esse padrão defensivo vai parar ${opp}!`, quality: "GREAT", customEffects: { affPts: 18, chemDelta: 3, buffType: "KEEPER_WALL_AURA" }, reactions: [{ idx: 0, tone: "hype", text: `Pode chutar que eu pego!` }, { idx: 1, tone: "hype", text: `Zaga e meta fechadas!` }] }, { label: "Cuidar das luvas e evitar desgaste do guardião", approachTag: "Preservar GK", coachLine: `Excelente noite, ${gkN}, agora recuperar fôlego pra ${opp}.`, customEffects: { affPts: 14, energyDelta: 5 }, reactions: [{ idx: 0, tone: "calm", text: `Valeu professor!` }, { idx: 2, tone: "calm", text: `Muralha pronta!` }] }] },
        { id: "gk_w2", title: `Zero no Placar de ${prevOpp}`, lines: [{ idx: 2, tone: "hype", text: `Sair de campo sem sofrer gol contra ${prevOpp} dá outra moral pro time inteiro, ${gkN}!` }, { idx: 0, tone: "calm", text: `Cada defesa limpa me deixa mais tranquilo pra comandar a linha daqui de trás.` }], choices: [{ label: "Dar o comando da linha defensiva pro goleiro!", approachTag: "Voz da Área", quality: "GREAT", coachLine: `Você enxerga tudo de frente, ${gkN}, siga comandando a zaga contra ${opp}!`, customEffects: { affPts: 18, chemDelta: 2, respectDelta: 2, buffType: "KEEPER_WALL_AURA" }, reactions: [{ idx: 0, tone: "hype", text: `Deixa comigo!` }, { idx: 1, tone: "calm", text: `Obedecemos seu grito na área.` }] }, { label: "Agradecer ao setor inteiro pela marcação", approachTag: "Bloco Inteiro", coachLine: `Jogo sem sofrer gol começa lá no atacante pressionando a saída!`, customEffects: { affPts: 15, chemDelta: 2 }, reactions: [{ idx: 2, tone: "calm", text: `Todo mundo marca junto.` }, { idx: 0, tone: "calm", text: `Verdade!` }] }] },
        { id: "gk_w3", title: `Defesa de Filme de ${gkN}`, lines: [{ idx: 1, tone: "hype", text: `Aquela ponte no ângulo contra ${prevOpp} salvou a vitória inteira, ${gkN}!! Até o rival aplaudiu!` }, { idx: 0, tone: "hype", text: `Quando a bola partiu eu já tava voando, instinto puro de guardião!` }], choices: [{ label: "Transformar aquela defesa em símbolo de garra contra o próximo rival!", approachTag: "Alma de Guardião", quality: "GREAT", coachLine: `Lances assim mudam temporadas, ${gkN}! Que ${opp} sinta essa parede!`, customEffects: { affPts: 19, chemDelta: 3, buffType: "KEEPER_WALL_AURA" }, reactions: [{ idx: 0, tone: "hype", text: `Nenhuma bola entra fácil aqui!` }, { idx: 1, tone: "hype", text: `Ídolo na área!` }] }, { label: "Fechar mais os chutes de fora antes de testar o GK", approachTag: "Bloquear Chutes", coachLine: `Vamos bloquear mais na entrada da área pra não sobrecarregar o ${gkN} vs ${opp}.`, customEffects: { affPts: 14 }, reactions: [{ idx: 1, tone: "calm", text: `Pode deixar, travo o chute antes!` }, { idx: 0, tone: "calm", text: `Agradeço demais!` }] }] },
        { id: "gk_w4", title: `Sintonia Defesa-Gol`, lines: [{ idx: 0, tone: "praise", text: `Gostei demais da nossa conversa antes das faltas e escanteios contra ${prevOpp}!` }, { idx: 1, tone: "calm", text: `Com você posicionando a barreira tudo ficou automático lá atrás.` }], choices: [{ label: "Refinar jogadas defensivas pro próximo adversário!", approachTag: "Linha Firme", quality: "GREAT", coachLine: `Manter essa comunicação limpa contra as bolas paradas de ${opp}!`, customEffects: { affPts: 17, chemDelta: 3, buffType: "KEEPER_WALL_AURA" }, reactions: [{ idx: 0, tone: "hype", text: `Sincronia perfeita!` }, { idx: 1, tone: "hype", text: `Fechado!` }] }, { label: "Liberar contra-ataque rápido após cada defesa", approachTag: "Ligação Direta", coachLine: `Pegou a bola firme, ${gkN}? Já lança pro ataque pegar ${opp} aberto!`, customEffects: { affPts: 15 }, reactions: [{ idx: 0, tone: "idea", text: `Reposicionamento relâmpago pronto!` }, { idx: 2, tone: "hype", text: `Eu disparo na frente!` }] }] },
        { id: "gk_w5", title: `Reflexo Imbatível`, lines: [{ idx: 2, tone: "praise", text: `Não importa de onde ${prevOpp} chutasse, ${gkN} estava no lugar exato antes da bola chegar!` }, { idx: 0, tone: "calm", text: `Estudar o pé dominante dos atacantes antes do apito fez toda a diferença.` }], choices: [{ label: "Mandar scout detalhado dos atacantes do próximo rival pro GK!", approachTag: "Estudo de Chute", quality: "GREAT", coachLine: `Já separa o vídeo dos finalizadores de ${opp} pro ${gkN} antecipar tudo!`, customEffects: { affPts: 16, buffType: "RIVAL_READ", chemDelta: 2 }, reactions: [{ idx: 0, tone: "hype", text: `Já quero ver como eles batem!` }, { idx: 2, tone: "calm", text: `Preparação exemplar!` }] }, { label: "Manter rotina normal de treino sob a barra", approachTag: "Constância", coachLine: `Trabalho sério de todo dia garante esses reflexos.`, customEffects: { affPts: 13 }, reactions: [{ idx: 0, tone: "calm", text: `Sem segredo: trabalho duro.` }, { idx: 1, tone: "calm", text: `Isso aí.` }] }] },
        { id: "gk_w6", title: `Paz Lá Atrás`, lines: [{ idx: 1, tone: "calm", text: `Jogar tendo ${gkN} inteiro e seguro atrás da linha tira metade do nervosismo do time!` }, { idx: 0, tone: "hype", text: `E saber que vocês confiam em mim me dá força pra defender até o impossível contra ${opp}!` }], choices: [{ label: "Confiança mútua entre goleiro e time vale ouro!", approachTag: "Elo Inquebrável", quality: "GREAT", coachLine: `Quando goleiro e equipe confiam assim, o adversário sofre o dobro!`, customEffects: { affPts: 18, chemDelta: 3, respectDelta: 1, buffType: "KEEPER_WALL_AURA" }, reactions: [{ idx: 0, tone: "hype", text: `Fecha comigo que eu fecho o gol!` }, { idx: 1, tone: "hype", text: `Elo blindado!` }] }, { label: "Cuidar da recuperação do elenco todo hoje", approachTag: "Equilíbrio", coachLine: `Todo setor precisa estar inteiro contra ${opp}.`, customEffects: { affPts: 13, energyDelta: 4 }, reactions: [{ idx: 0, tone: "calm", text: `Combinado.` }, { idx: 1, tone: "calm", text: `Certo.` }] }] }
      ];
      return buildPoolScenarioChat(
        "GK_WALL",
        { contextTrigger: "POST_MATCH_GK_WALL", category: "ELOGIO", categoryLabel: "Muralha no Gol", categoryIcon: "🧤", badgeClass: "cat-chem" },
        [gk, df, cap],
        gkVariants
      );
    }

    // 2F. Pós-jogo: Craque da Partida (6 variações anti-repetição)
    if (kind === "POST_MATCH_HERO_PROC") {
      const lm = ctx.lastMatch || { userScore: 3, oppScore: 1, oppName: opp };
      const hero = (lm.topScorerId && actors.find((a) => a.id === lm.topScorerId))
        || pickFairActor((a) => a.role === "FW" || a.role === "MF");
      const cap = pickOther([hero.id], (a) => a.isCaptain || a.role === "MF");
      const assist = pickOther([hero.id, cap?.id], (a) => a.role === "MF" || a.role === "DF");
      const hN = shortFirstName(hero);
      const prevOpp = cleanSpokenClubName(lm.oppName || opp);
      const hGoals = Number(lm.topScorerGoals) || 2;
      const gWord = hGoals === 1 ? "gol" : "gols";
      const gWordCap = hGoals === 1 ? "Gol" : "Gols";
      const bWord = hGoals === 1 ? "bola" : "bolas";
      const fWord = hGoals === 1 ? "foi" : "foram";
      const dWord = hGoals === 1 ? "daquele" : "daqueles";
      const sWord = hGoals === 1 ? "seu" : "seus";
      const heroVariants = [
        { id: "hero_p1", title: `Show de ${hN} (${hGoals} ${gWordCap})`, lines: [{ idx: 1, tone: "praise", text: `${hN}, você guardou ${hGoals} ${gWord} contra ${prevOpp} com uma naturalidade absurda!!` }, { idx: 0, tone: "hype", text: `Quando a bola tá chegando redonda daquele jeito no pé, só falta empurrar com força!` }], choices: [{ label: "Elevar o artilheiro a referência do ataque contra o próximo rival!", approachTag: "Camisa 10 Quente", quality: "GREAT", coachLine: `Fase iluminada, ${hN}! Continuem procurando você na área contra ${opp}!`, customEffects: { affPts: 18, chemDelta: 2, buffType: "FIRST_HALF_BLITZ" }, reactions: [{ idx: 0, tone: "hype", text: `Podem mandar que eu decido!` }, { idx: 1, tone: "hype", text: `Artilheiro em chamas!` }] }, { label: "Usar a atenção sobre o artilheiro pra abrir pros companheiros", approachTag: "Isca Tática", coachLine: `A zaga de ${opp} vai dobrar em você, ${hN}, abre espaço pros meias chegarem!`, customEffects: { affPts: 15, buffType: "RIVAL_READ" }, reactions: [{ idx: 0, tone: "idea", text: `Boa, puxo dois e solto!` }, { idx: 2, tone: "hype", text: `Eu entro livre!` }] }] },
        { id: "hero_p2", title: `Noite Iluminada de ${hN}`, lines: [{ idx: 2, tone: "praise", text: `Todo mundo viu a estrela de ${hN} brilhar hoje com ${hGoals} ${bWord} na rede de ${prevOpp}!` }, { idx: 0, tone: "calm", text: `Mais importante que os gols foi o placar final pro clube subir na tabela.` }], choices: [{ label: "Humildade de líder, time acima de tudo!", approachTag: "Liderança", quality: "GREAT", coachLine: `Mentalidade coletiva somada a faro de gol faz um craque completo, ${hN}!`, customEffects: { affPts: 18, chemDelta: 3, respectDelta: 2, buffType: "MORALE_BOOST" }, reactions: [{ idx: 0, tone: "hype", text: `Sempre pelo escudo!` }, { idx: 1, tone: "hype", text: `Exemplo puro!` }] }, { label: "Dar sequência titular mantendo o ritmo alto", approachTag: "Ritmo Forte", coachLine: `Não mexemos em fase quente, segue firme pra enfrentar ${opp}!`, customEffects: { affPts: 14 }, reactions: [{ idx: 0, tone: "hype", text: `Bora pra mais!` }, { idx: 2, tone: "calm", text: `Tudo certo.` }] }] },
        { id: "hero_p3", title: `Mira Calibrada`, lines: [{ idx: 0, tone: "hype", text: `Tô sentindo o gol gigante ultimamente, galera! Hoje ${fWord} ${hGoals} contra ${prevOpp}, amanhã quero mais!` }, { idx: 1, tone: "hype", text: `Esse pé calibrado aí é ouro puro pra gente contra ${opp}!` }], choices: [{ label: "Alimentar o centroavante com cruzamentos e enfiadas rápidas!", approachTag: "Servir o Craque", quality: "GREAT", coachLine: `Meio e pontas trabalhando pra deixar ${hN} na cara do gol de ${opp}!`, customEffects: { affPts: 17, chemDelta: 2, buffType: "COOP_SYNC" }, reactions: [{ idx: 0, tone: "hype", text: `Só botar perto da área!` }, { idx: 2, tone: "hype", text: `Passe garantido!` }] }, { label: "Cuidar pra não depender só de um jogador", approachTag: "Ataque Plural", coachLine: `Ótima fase, ${hN}, mas quero todo setor finalizando bem vs ${opp}.`, customEffects: { affPts: 14 }, reactions: [{ idx: 0, tone: "calm", text: `Justo, quanto mais gente marcando melhor.` }, { idx: 1, tone: "calm", text: `Combinado!` }] }] },
        { id: "hero_p4", title: `Assinatura de ${hN}`, lines: [{ idx: 1, tone: "hype", text: `Virou até manchete no estádio depois ${dWord} ${hGoals} ${gWord} em ${prevOpp}, ${hN}!!` }, { idx: 0, tone: "calm", text: `Agora que vão marcar mais colado, é treinar movimento diferente pra surpreender ${opp}.` }], choices: [{ label: "Treinar movimentação falsa e diagonais curtas!", approachTag: "Desmarque", coachLine: `Diagonal curta quebra marcação individual! Bom plano contra ${opp}!`, customEffects: { affPts: 16, buffType: "RIVAL_READ", chemDelta: 2 }, reactions: [{ idx: 0, tone: "idea", text: `Já visualizando os espaços!` }, { idx: 1, tone: "hype", text: `Vão ficar tontos!` }] }, { label: "Comemorar em equipe e manter leveza", approachTag: "Grupo Unido", coachLine: `Aproveitem o momento sem perder a concentração pro próximo duelo!`, customEffects: { affPts: 15, chemDelta: 2 }, reactions: [{ idx: 0, tone: "calm", text: `Com certeza!` }, { idx: 2, tone: "hype", text: `Tamo junto!` }] }] },
        { id: "hero_p5", title: `Dupla Decisiva`, lines: [{ idx: 0, tone: "praise", text: `Eu guardei ${hGoals} contra ${prevOpp}, mas a visão de passe de vocês me deu metade do trabalho feito!` }, { idx: 2, tone: "hype", text: `Você faz a corrida perfeita na hora exata, ${hN}! Fica fácil enxergar o passe.` }], choices: [{ label: "Reconhecer a dupla e multiplicar esse entrosamento!", approachTag: "Parceria", coachLine: `Assistência e gol são irmãos gêmeos! Continuem afinando vs ${opp}!`, customEffects: { affPts: 20, chemDelta: 3, buffType: "COOP_SYNC" }, reactions: [{ idx: 0, tone: "hype", text: `Parceria fechada!` }, { idx: 2, tone: "hype", text: `Vêm mais gols por aí!` }] }, { label: "Seguir o plano coletivo normalmente", approachTag: "Consistência", coachLine: `Todo o time participando torna o ataque letal.`, customEffects: { affPts: 14 }, reactions: [{ idx: 0, tone: "calm", text: `Certo.` }, { idx: 1, tone: "calm", text: `Fechado.` }] }] },
        { id: "hero_p6", title: `Pressão nos Rivais`, lines: [{ idx: 1, tone: "idea", text: `Os defensores de ${opp} já devem estar perdendo o sono vendo ${sWord} ${hGoals} ${gWord} de hoje, ${hN} kkk` }, { idx: 0, tone: "hype", text: `Se derem meio metro na frente da área, solto tudo sem pensar duas vezes!` }], choices: [{ label: "Manter postura agressiva e confiança no limite!", approachTag: "Confiança Alta", quality: "GREAT", coachLine: `Chutem quando abrir ângulo, fase boa se aproveita até o fim!`, customEffects: { affPts: 16, chemDelta: 2, buffType: "BLOOD_FOCUS" }, reactions: [{ idx: 0, tone: "hype", text: `Bola na rede garantida!` }, { idx: 1, tone: "hype", text: `Bora pra cima!` }] }, { label: "Calma nas escolhas pra não desperdiçar posse", approachTag: "Eficiência", coachLine: `Escolher a melhor hora de bater é sinal de craque.`, customEffects: { affPts: 14 }, reactions: [{ idx: 0, tone: "calm", text: `Sim, professor.` }, { idx: 2, tone: "calm", text: `Boa!` }] }] }
      ];
      return buildPoolScenarioChat(
        "HERO_PROC",
        { contextTrigger: "POST_MATCH_HERO", category: "ELOGIO", categoryLabel: "Craque do Jogo", categoryIcon: "🌟", badgeClass: "cat-chem" },
        [hero, cap, assist],
        heroVariants
      );
    }

    // 2G. Pós-jogo: Pênaltis (6 variações anti-repetição)
    if (kind === "POST_MATCH_PENALTIES_PROC") {
      const lm = ctx.lastMatch || { oppName: opp };
      const gk = (lm.gkHeroId && actors.find((a) => a.id === lm.gkHeroId))
        || pickFairActor((a) => a.role === "GK");
      const cap = pickOther([gk.id], (a) => a.isCaptain || a.role === "MF");
      const kicker = pickOther([gk.id, cap?.id], (a) => a.role === "FW");
      const gkN = shortFirstName(gk);
      const prevOpp = cleanSpokenClubName(lm.oppName || opp);
      const penVariants = [
        { id: "pen_1", title: `Coração na Marca da Cal`, lines: [{ idx: 1, tone: "hype", text: `Quase infartei nos pênaltis contra ${prevOpp}!! Que frieza da galera pra bater e sua pra pegar, ${gkN}!` }, { idx: 0, tone: "hype", text: `Olhei no olho do batedor e fui seco no canto certo!!` }], choices: [{ label: "Celebrar a classificação épica nos pênaltis!", approachTag: "Sangue Frio", quality: "GREAT", coachLine: `Decisão nos pênaltis testa a alma do time! Vocês passaram no teste contra ${prevOpp}!`, customEffects: { affPts: 20, chemDelta: 3, buffType: "SECOND_HALF_SURGE" }, reactions: [{ idx: 0, tone: "hype", text: `Pode mandar mata-mata!` }, { idx: 1, tone: "hype", text: `Grupo blindado!` }] }, { label: "Buscar resolver os próximos jogos antes dos 90 minutos", approachTag: "Eficiência", coachLine: `Emoção ótima, mas contra ${opp} queremos resolver no tempo normal!`, customEffects: { affPts: 14 }, reactions: [{ idx: 2, tone: "hype", text: `Fechado, mato cedo!` }, { idx: 0, tone: "calm", text: `Meu coração agradece kkk` }] }] },
        { id: "pen_2", title: `Mãos de Ferro nos Pênaltis`, lines: [{ idx: 2, tone: "praise", text: `Na hora da última cobrança contra ${prevOpp}, todo mundo sabia que você ia defender, ${gkN}!` }, { idx: 0, tone: "calm", text: `Treinar pênalti todo dia parece chato, mas na hora H paga cada minuto.` }], choices: [{ label: "Exaltar a preparação e confiança na marca da cal!", approachTag: "Preparo Frio", quality: "GREAT", coachLine: `Nada é sorte nos pênaltis, é treino e frieza de vocês!`, customEffects: { affPts: 18, chemDelta: 2, respectDelta: 2, buffType: "KEEPER_WALL_AURA" }, reactions: [{ idx: 0, tone: "hype", text: `Preparo sempre vence!` }, { idx: 2, tone: "hype", text: `Batedor nenhum treme!` }] }, { label: "Recuperar fôlego depois de 120 minutos pesados", approachTag: "Recuperação", coachLine: `Depois de prorrogação e pênaltis, foco na recuperação física hoje.`, customEffects: { affPts: 14, energyDelta: 8 }, reactions: [{ idx: 1, tone: "calm", text: `Pernas agradecem!` }, { idx: 0, tone: "calm", text: `Boa!` }] }] },
        { id: "pen_3", title: `Batedores Gelados`, lines: [{ idx: 0, tone: "praise", text: `Os nossos batedores não tremeram nem meio centímetro na frente do goleiro de ${prevOpp}!` }, { idx: 2, tone: "hype", text: `Quando o grupo apoia atrás no círculo central, você caminha pra bola sabendo que vai entrar!` }], choices: [{ label: "Fortalecer a confiança coletiva pros próximos mata-matas!", approachTag: "União na Pressão", quality: "GREAT", coachLine: `Essa união no círculo central venceu ${prevOpp}! Levem isso contra ${opp}!`, customEffects: { affPts: 19, chemDelta: 3, buffType: "MORALE_BOOST" }, reactions: [{ idx: 2, tone: "hype", text: `Inquebráveis!` }, { idx: 1, tone: "hype", text: `Vamo pra cima!` }] }, { label: "Virar o foco pro duelo tático vs próximo rival", approachTag: "Foco Novo", coachLine: `Avançamos! Agora estudo total em cima de ${opp}.`, customEffects: { affPts: 14, buffType: "RIVAL_READ" }, reactions: [{ idx: 1, tone: "calm", text: `Anotado.` }, { idx: 0, tone: "calm", text: `Prontos.` }] }] },
        { id: "pen_4", title: `Sobreviventes da Copa`, lines: [{ idx: 1, tone: "hype", text: `Passar por ${prevOpp} nos pênaltis dá um cascudo de maturidade gigante pra quem sonha com taça!` }, { idx: 0, tone: "calm", text: `Agora quem vier na próxima fase vai encontrar um time calejado.` }], choices: [{ label: "Transformar a sobrevivência em confiança de campeão!", approachTag: "Casca Grossa", quality: "GREAT", coachLine: `Quem sobrevive nos pênaltis ganha casca de campeão!`, customEffects: { affPts: 18, chemDelta: 3, buffType: "SECOND_HALF_SURGE" }, reactions: [{ idx: 1, tone: "hype", text: `Casca de ferro!` }, { idx: 0, tone: "hype", text: `Ninguém derruba!` }] }, { label: "Cuidar dos detalhes táticos no tempo normal", approachTag: "Ajuste Tático", coachLine: `Vamos caprichar mais na criação pra vencer ${opp} sem sofrimento.`, customEffects: { affPts: 14 }, reactions: [{ idx: 2, tone: "calm", text: `Pode deixar.` }, { idx: 1, tone: "calm", text: `Combinado.` }] }] },
        { id: "pen_5", title: `Leitura na Batida`, lines: [{ idx: 0, tone: "idea", text: `Reparei que o batedor de ${prevOpp} abria o ombro um segundo antes, foi o suficiente pra pular certo!` }, { idx: 1, tone: "praise", text: `Olho de águia até na marca do pênalti, ${gkN}!` }], choices: [{ label: "Elogiar o olho clínico do guardião!", approachTag: "Leitura Fina", quality: "GREAT", coachLine: `Inteligência e reflexo andando juntos no gol!`, customEffects: { affPts: 17, chemDelta: 2, respectDelta: 1, buffType: "RIVAL_READ" }, reactions: [{ idx: 0, tone: "hype", text: `Estudando sempre!` }, { idx: 1, tone: "hype", text: `Muralha!` }] }, { label: "Manter rotina de descanso pra recuperar 120 minutos", approachTag: "Descanso", coachLine: `Fôlego vem primeiro agora antes de encarar ${opp}.`, customEffects: { affPts: 14, energyDelta: 6 }, reactions: [{ idx: 2, tone: "calm", text: `Precisando mesmo!` }, { idx: 0, tone: "calm", text: `Certo.` }] }] },
        { id: "pen_6", title: `Vestiário Explosivo Pós-Pênaltis`, lines: [{ idx: 2, tone: "hype", text: `A explosão do grupo inteiro correndo abraçar o ${gkN} depois do apito contra ${prevOpp} vai ficar pra história!` }, { idx: 0, tone: "hype", text: `Quase derrubaram o goleiro na comemoração kkk mas valeu cada segundo!!` }], choices: [{ label: "Guardar essa energia pra entrar incendiando contra o próximo rival!", approachTag: "Chama Acesa", quality: "GREAT", coachLine: `Esse abraço resume tudo! Vamos com essa força total contra ${opp}!`, customEffects: { affPts: 20, chemDelta: 3, buffType: "MORALE_BOOST" }, reactions: [{ idx: 2, tone: "hype", text: `Fogo total contra ${opp}!` }, { idx: 0, tone: "hype", text: `Bora!!` }] }, { label: "Celebrar hoje, pés no chão amanhã", approachTag: "Equilíbrio", coachLine: `Festa merecida, amanhã trabalho sério visando ${opp}.`, customEffects: { affPts: 15, chemDelta: 2 }, reactions: [{ idx: 1, tone: "calm", text: `Perfeito!` }, { idx: 0, tone: "calm", text: `Fechado!` }] }] }
      ];
      return buildPoolScenarioChat(
        "PENALTIES",
        { contextTrigger: "POST_MATCH_PENALTIES", category: "ELOGIO", categoryLabel: "Heróis nos Pênaltis", categoryIcon: "🎯", badgeClass: "cat-chem" },
        [gk, cap, kicker],
        penVariants
      );
    }

    // 3. Pós-jogo: Goleada / Vitória larga (8 cenários distintos sem repetição consecutiva)
    if (kind === "POST_MATCH_BLOWOUT") {
      const lm = ctx.lastMatch || { userScore: 4, oppScore: 0, oppName: opp };
      const placar = `${lm.userScore ?? 4} x ${lm.oppScore ?? 0}`;
      const prevOpp = cleanSpokenClubName(lm.oppName || opp);
      const ace = (lm.topScorerId && actors.find((a) => a.id === lm.topScorerId))
        || (lm.topScorerName && actors.find((a) => a.name === lm.topScorerName))
        || pickFairActor((a) => a.role === "FW");
      const cap = pickOther([ace.id], (a) => a.isCaptain || resolveInazumaPersona(a).voice === "CAPTAIN_FIRE");
      const tact = pickOther([ace.id, cap.id], (a) => resolveInazumaPersona(a).voice === "TACTICIAN" || a.role === "MF");
      const gk = pickOther([ace.id], (a) => a.role === "GK" || resolveInazumaPersona(a).voice === "STOIC_WALL");
      const df = pickOther([ace.id, gk.id], (a) => a.role === "DF");
      const fw2 = pickOther([ace.id], (a) => a.role === "FW" || a.role === "MF");
      const joker = pickOther([ace.id, cap.id], (a) => {
        const v = resolveInazumaPersona(a).voice;
        return v === "CHILL_JOKER" || v === "REBEL_TROLL" || v === "SPEED_SPARK";
      });
      const mkCore = (...list) => list.filter((v, i, arr) => v && arr.findIndex((x) => x.id === v.id) === i);
      const reactByVoice = (actor, byVoice, fallbackText) => {
        const v = resolveInazumaPersona(actor).voice;
        return byVoice[v] || fallbackText;
      };

      const scenarios = [
        {
          id: "proc_blowout_showtime",
          category: "ELOGIO",
          categoryLabel: "Futebol Arte",
          categoryIcon: "⚽",
          badgeClass: "cat-chem",
          title: `Espetáculo (${placar})`,
          core: mkCore(ace, joker, cap),
          build: (c) => {
            const i2 = c[2] ? 2 : 1;
            const n0 = shortFirstName(c[0]);
            const n1 = shortFirstName(c[1]);
            const msgs = [
              makeProcMsg(c, 0, `${placar} pra cima de ${prevOpp} jogando leve daquele jeito... hoje a bola pediu passagem no nosso pé!`, "hype"),
              makeProcMsg(c, 1, `Rapaz, até eu olhando do outro lado fiquei de boca aberta com o ritmo desse ataque kkk a torcida quase derrubou o estádio!`, "hype", { quote: { speakerName: c[0].name, text: prevOpp } }),
              ...(c[2] ? [makeProcMsg(c, 2, `Lindo demais ver o time solto assim, ${n0}! Só não esqueçam que ${opp} assistiu tudo de camarote.`, "calm")] : [])
            ];
            const choices = shuffleChoices([
              {
                label: `Incentivar a criatividade ofensiva contra ${opp} mantendo marcação atenta`,
                approachTag: "Futebol Ousado",
                quality: "GREAT",
                tacticsPatch: { posture: "offensive" },
                coachLine: `O ${placar} em cima de ${prevOpp} veio porque vocês jogaram com coragem! Contra ${opp} quero essa mesma ousadia com responsabilidade!`,
                customEffects: { affPts: 18, chemDelta: 2, pwrDelta: 8, respectDelta: 2, buffType: "MORALE_BOOST" },
                reactions: [
                  makeProcMsg(c, 0, reactByVoice(c[0], {
                    COLD_ACE: `Coragem e eficiência. Contra ${opp} vai ser igual.`,
                    DIVINE_PRIDE: `Quando nos deixam criar em campo, o espetáculo acontece naturalmente.`,
                    HOTHEAD: `É disso que eu tô falando!! Vamos amassar a defesa de ${opp} também!`
                  }, `Pode deixar, professor!! Contra ${opp} a gente joga ainda mais bonito!`), "hype"),
                  makeProcMsg(c, (c[2] ? 2 : 0), reactByVoice(c[i2], {
                    COLD_ACE: `Só manter a cobertura no lugar.`,
                    CAPTAIN_FIRE: `Time feliz e corajoso ninguém segura!! Bora pra cima de ${opp}!`
                  }, `Baita astral no grupo, ${n1}! Todo mundo fechado pro próximo desafio.`), "praise")
                ]
              },
              {
                label: `Transformar a boa fase em controle de posse e passes seguros`,
                approachTag: "Controle Técnico",
                quality: "GOOD",
                tacticsPatch: { style: "possession" },
                coachLine: `Lindo espetáculo no ${placar}, mas contra ${opp} quem manda no jogo é quem controla a bola com calma.`,
                customEffects: { affPts: 14, chemDelta: 3, respectDelta: 1, xpAmt: 24 },
                reactions: [
                  makeProcMsg(c, 1, reactByVoice(c[1], {
                    COLD_ACE: `Posse limpa evita corrida desnecessária.`,
                    REBEL_TROLL: `Fazer ${opp} correr atrás da bola cansa mais eles que qualquer coisa kkk`
                  }, `Boa! Vamos rodar a bola até achar o espaço perfeito contra ${opp}.`), "calm"),
                  makeProcMsg(c, 0, `Justo, chefe. Passe certo abre qualquer defesa.`, "calm")
                ]
              },
              {
                label: `Cobrar intensidade máxima nos treinos para tentar repetir a dose`,
                approachTag: "Pressão Total",
                quality: "TRADEOFF",
                tacticsPatch: { intensity: "high" },
                coachLine: `Quem quer manter padrão de goleada não tira o pé! Quero intensidade alta contra ${opp} do início ao fim.`,
                customEffects: { pwrDelta: 12, energyDelta: -5, affPts: 10, buffType: "BLOOD_FOCUS", note: "Ritmo altíssimo com desgaste extra" },
                reactions: [
                  makeProcMsg(c, 0, reactByVoice(c[0], {
                    COLD_ACE: `Por mim tudo bem. Ritmo forte mantém o foco.`,
                    HOTHEAD: `Aí sim!! Nada de corpo mole, quero atropelar ${opp}!`
                  }, `Pesado, mas se é pra manter o nível alto a gente aguenta!`), "hype"),
                  makeProcMsg(c, 1, `Eita, preparem o fôlego galera kkk o técnico não quer ninguém relaxado!`, "normal")
                ]
              }
            ]);
            return { msgs, choices };
          }
        },
        {
          id: "proc_blowout_humble",
          category: "TATICA_RIVAL",
          categoryLabel: "Pés no Chão",
          categoryIcon: "🧠",
          badgeClass: "cat-tactic",
          title: `Zero Ilusão (${placar})`,
          core: mkCore(tact, ace, cap),
          build: (c) => {
            const i2 = c[2] ? 2 : 1;
            const n1 = shortFirstName(c[1]);
            const msgs = [
              makeProcMsg(c, 0, `Todo mundo comemorando o ${placar} contra ${prevOpp}, mas olhando o vídeo de novo vi três brechas que ${opp} não perdoaria.`, "idea"),
              makeProcMsg(c, 1, `Sério que você já tá catando defeito depois de meter ${placar}?! Deixa o pessoal respirar um pouco também.`, "tense", { quote: { speakerName: c[0].name, text: placar } }),
              ...(c[2] ? [makeProcMsg(c, 2, `Calma ${n1}, o aviso tem sentido. Goleada esconde erro fácil se a gente entrar distraído contra ${opp}.`, "calm")] : [])
            ];
            const choices = shuffleChoices([
              {
                label: `Zerar o placar na cabeça: começar ${opp} do 0 x 0 e corrigir as brechas`,
                approachTag: "Foco Cirúrgico",
                quality: "GREAT",
                coachLine: `O ${placar} contra ${prevOpp} já entrou pra estatística. Contra ${opp} começa 0 x 0 e respeito se mostra corrigindo detalhe!`,
                customEffects: { affPts: 14, chemDelta: 3, respectDelta: 2, xpAmt: 26, buffType: "RIVAL_READ" },
                reactions: [
                  makeProcMsg(c, 0, reactByVoice(c[0], {
                    TACTICIAN: `Leitura exata, professor. É esse cuidado que sustenta campanha invicta.`,
                    COLD_ACE: `Certo. Passado não ganha o próximo jogo.`
                  }, `Exatamente! Já separei os ajustes pra gente fechar esses espaços contra ${opp}.`), "calm"),
                  makeProcMsg(c, 1, reactByVoice(c[1], {
                    HOTHEAD: `Tá bom vai... melhor corrigir agora que passar aperto contra ${opp}.`,
                    COLD_ACE: `Justo. Foco em ${opp}.`
                  }, `Faz sentido. Vamos entrar ligados desde o primeiro lance.`), "calm")
                ]
              },
              {
                label: `Elogiar a goleada e revisar só os pontos-chave sem pesar o clima`,
                approachTag: "Equilíbrio Leve",
                quality: "GOOD",
                coachLine: `Vocês merecem curtir o ${placar} sim, ${n1}. Só vamos alinhar aqueles detalhes rápidos no quadro antes de pegar ${opp}.`,
                customEffects: { affPts: 16, chemDelta: 2, respectDelta: 1 },
                reactions: [
                  makeProcMsg(c, (c[2] ? 2 : 1), `Medida certa, técnico! Nem clima pesado nem salto alto.`, "calm"),
                  makeProcMsg(c, 0, `Fechado, dois ajustes rápidos já resolvem o principal.`, "calm")
                ]
              },
              {
                label: `Fechar a casinha atrás contra ${opp} para evitar qualquer surpresa`,
                approachTag: "Cautela Tática",
                quality: "TRADEOFF",
                tacticsPatch: { posture: "defensive" },
                coachLine: `Não vamos cair na armadilha de achar que todo jogo vai ser ${placar}. Contra ${opp} quero linha mais protegida atrás.`,
                customEffects: { chemDelta: 2, affPts: 8, respectDelta: 1, buffType: "RIVAL_READ", note: "Postura mais segura na marcação" },
                reactions: [
                  makeProcMsg(c, 0, `Prudente. Melhor garantir a segurança defensiva primeiro.`, "calm"),
                  makeProcMsg(c, 1, reactByVoice(c[1], {
                    HOTHEAD: `Ah, recuar justo quando o ataque tava voando?`,
                    COLD_ACE: `Se abrir espaço no contra-ataque, funciona.`
                  }, `Um pouco conservador, mas vamos cumprir o plano.`), "normal")
                ]
              }
            ]);
            return { msgs, choices };
          }
        },
        {
          id: "proc_blowout_topscorer",
          category: "ELOGIO",
          categoryLabel: "Artilharia",
          categoryIcon: "🌟",
          badgeClass: "cat-chem",
          title: `Faro de ${shortFirstName(ace)} (${placar})`,
          core: mkCore(ace, tact, fw2),
          build: (c) => {
            const i2 = c[2] ? 2 : 1;
            const nAce = shortFirstName(c[0]);
            const goalsTxt = lm.topScorerGoals >= 2 ? `com ${lm.topScorerGoals} gols na conta` : `chamando o jogo`;
            const msgs = [
              makeProcMsg(c, 1, `${nAce} saiu do ${placar} contra ${prevOpp} ${goalsTxt}! Quando a bola caía perto da área já dava pra comemorar antes do chute!`, "hype"),
              makeProcMsg(c, 0, `Quando o meio entrega a bola na passada certa fica bem mais fácil finalizar. ${opp} vai ter trabalho se marcar frouxo igual.`, "praise"),
              ...(c[2] ? [makeProcMsg(c, 2, `E se ${opp} colar dois marcadores em você, ${nAce}, o espaço abre pra quem chegar junto na área!`, "idea")] : [])
            ];
            const choices = shuffleChoices([
              {
                label: `Centralizar a referência em ${nAce} aproveitando a fase iluminada!`,
                approachTag: "Camisa 10 Quente",
                quality: "GREAT",
                tacticsPatch: { aceActorIdx: 0 },
                coachLine: `Fase de artilheiro se alimenta! Contra ${opp} vamos procurar o ${nAce} nos últimos metros que a bola tá entrando!`,
                customEffects: { affPts: 18, pwrDelta: 8, respectDelta: 2, buffType: "MORALE_BOOST" },
                reactions: [
                  makeProcMsg(c, 0, reactByVoice(c[0], {
                    COLD_ACE: `Só mandarem a bola limpa na área.`,
                    DIVINE_PRIDE: `Escolha sábia. Prometo transformar cada passe em gol contra ${opp}.`
                  }, `Pode mandar pro meu setor que eu empurro pra rede contra ${opp}!!`), "hype"),
                  makeProcMsg(c, 1, `Já sei exatamente qual corredor usar pra achar o ${nAce}!`, "praise")
                ]
              },
              {
                label: `Dividir as chegadas no ataque para confundir a marcação de ${opp}`,
                approachTag: "Ataque Plural",
                quality: "GOOD",
                tacticsPatch: { aceActorIdx: "CLEAR" },
                coachLine: `Como ${opp} vai marcar o ${nAce} dobrado depois do ${placar}, quero todo mundo chegando livre pra finalizar!`,
                customEffects: { affPts: 16, chemDelta: 3, respectDelta: 2 },
                reactions: [
                  makeProcMsg(c, (c[2] ? 2 : 1), reactByVoice(c[i2], {
                    SPEED_SPARK: `Boa!! Se puxarem a marcação pro ${nAce} eu entro rasgando pelo lado!`,
                    HEART_TEAM: `Assim o ataque todo participa e ninguém fica previsível!`
                  }, `Perfeito! Quando ${opp} fechar nele a gente aparece do outro lado!`), "hype"),
                  makeProcMsg(c, 0, `Bem pensado. Se dividirem a atenção deles, todo mundo ganha espaço.`, "calm")
                ]
              },
              {
                label: `Acelerar lançamentos verticais diretos pro ataque desde o início`,
                approachTag: "Bola Direta",
                quality: "TRADEOFF",
                tacticsPatch: { style: "vertical", aceActorIdx: 0 },
                coachLine: `Sem rodeio contra ${opp}: recuperou a bola, estica rápido pra cima do ${nAce} resolver na velocidade!`,
                customEffects: { pwrDelta: 12, affPts: -2, respectDelta: 1, buffType: "BLOOD_FOCUS", note: "Jogo direto focado no artilheiro" },
                reactions: [
                  makeProcMsg(c, 0, reactByVoice(c[0], {
                    COLD_ACE: `Direto ao ponto. Gosto assim.`,
                    HOTHEAD: `Bola na frente que eu parto pra dentro da zaga!!`
                  }, `Pode esticar sem medo, vou brigar por cada bola!`), "hype"),
                  makeProcMsg(c, 1, `Só cuidado pra gente não rifar posse à toa se o passe apertar.`, "normal")
                ]
              }
            ]);
            return { msgs, choices };
          }
        },
        {
          id: "proc_blowout_defense",
          category: "ELOGIO",
          categoryLabel: "Muralha & Ataque",
          categoryIcon: "🛡️",
          badgeClass: "cat-chem",
          title: `Base Intacta (${placar})`,
          core: mkCore(gk, df, ace),
          build: (c) => {
            const i2 = c[2] ? 2 : 1;
            const nGk = shortFirstName(c[0]);
            const nDf = shortFirstName(c[1]);
            const defNote = lm.cleanSheet
              ? `zerando o placar contra ${prevOpp}`
              : `travando a reação de ${prevOpp}`;
            const msgs = [
              makeProcMsg(c, (c[2] ? 2 : 0), `Todo mundo falando do ${placar}, mas quem permitiu a gente atacar sem medo foi o ${nGk} e o ${nDf} ${defNote}!`, "praise"),
              makeProcMsg(c, 1, `Quando o ataque pressiona lá na frente, metade do ataque de ${prevOpp} já chega mastigada aqui atrás!`, "calm"),
              makeProcMsg(c, 0, `Cada bola dividida que vocês ganham antes da área tira um peso enorme da meta. Contra ${opp} quero a mesma concentração!`, "calm")
            ];
            const choices = shuffleChoices([
              {
                label: `Valorizar o trabalho defensivo e premiar a entrega coletiva do grupo!`,
                approachTag: "Elenco Valorizado",
                quality: "GREAT",
                coachLine: `Goleada de ${placar} nasce lá atrás no grito do ${nGk} e na cobertura do ${nDf}! Orgulho dessa equipe inteira!`,
                customEffects: { affPts: 20, chemDelta: 3, respectDelta: 3, buffType: "MORALE_BOOST" },
                reactions: [
                  makeProcMsg(c, 0, reactByVoice(c[0], {
                    STOIC_WALL: `Reconhecimento justo pro setor todo. Seguimos firmes contra ${opp}.`,
                    CAPTAIN_FIRE: `Aeee!! Time unido da defesa ao ataque é outro patamar!`
                  }, `Valeu, professor! Saber que o grupo inteiro vê o esforço lá atrás dá gás dobrado!`), "hype"),
                  makeProcMsg(c, 1, `Fechados pro jogo contra ${opp}! Ninguém passa fácil por aqui.`, "praise")
                ]
              },
              {
                label: `Ajustar a altura da linha defensiva para encaixar no estilo de ${opp}`,
                approachTag: "Ajuste Fino",
                quality: "GOOD",
                tacticsPatch: { posture: "balanced" },
                coachLine: `Defesa sólida dá liberdade pro ataque criar. Vamos equilibrar a linha contra ${opp} pra não deixar corredor nas costas.`,
                customEffects: { affPts: 14, chemDelta: 2, xpAmt: 24 },
                reactions: [
                  makeProcMsg(c, 1, `Combinado! Linha compacta e comunicação ligada o tempo todo.`, "calm"),
                  makeProcMsg(c, (c[2] ? 2 : 0), `Com essa segurança atrás a gente joga leve lá na frente.`, "calm")
                ]
              },
              {
                label: `Exigir treino extra de saída de bola e cobertura antes de ${opp}`,
                approachTag: "Rigor Defensivo",
                quality: "TRADEOFF",
                coachLine: `Mesmo no ${placar} contra ${prevOpp}, quero saída limpa lá de trás. Vamos repetir marcação e cobertura no campo!`,
                customEffects: { xpAmt: 36, pwrDelta: 8, energyDelta: -5, affPts: 8, buffType: "RIVAL_READ", note: "Treino firme de recomposição" },
                reactions: [
                  makeProcMsg(c, 0, `Disciplina nunca sobra. Vamos afinar a saída de bola.`, "calm"),
                  makeProcMsg(c, 1, `Perna vai pesar um pouco hoje, mas contra ${opp} não entra nada!`, "normal")
                ]
              }
            ]);
            return { msgs, choices };
          }
        },
        {
          id: "proc_blowout_bond",
          category: "CRIAR_TECNICA",
          categoryLabel: "Sintonia Total",
          categoryIcon: "🤝",
          badgeClass: "cat-chem",
          title: `Engrenagem (${placar})`,
          core: mkCore(cap, tact, ace),
          build: (c) => {
            const i2 = c[2] ? 2 : 1;
            const n0 = shortFirstName(c[0]);
            const n2 = shortFirstName(c[i2]);
            const msgs = [
              makeProcMsg(c, 0, `Teve lance naquele ${placar} contra ${prevOpp} que parecia que a gente se comunicava sem nem olhar pro lado!`, "hype"),
              makeProcMsg(c, 1, `O tempo de corrida e passe encaixou redondo. Quando um puxava a zaga, outro já entrava no vazio.`, "idea", { quote: { speakerName: c[0].name, text: prevOpp } }),
              ...(c[2] ? [makeProcMsg(c, 2, `Se a gente lapidar mais uma combinação desse nível antes de ${opp}, ninguém segura!`, "hype")] : [])
            ];
            const choices = shuffleChoices([
              {
                label: `Aproveitar a sintonia para tentar lapidar uma jogada combinada para ${opp}!`,
                approachTag: "Combo & Técnica",
                quality: "GREAT",
                coachLine: `Quando o entrosamento bate nesse nível, nasce jogada especial! Tentem afinar uma combinação nova pra estrear contra ${opp}!`,
                customEffects: { affPts: 22, chemDelta: 3, respectDelta: 2, grantCoopAttempt: true, buffType: "COOP_SYNC" },
                reactions: [
                  makeProcMsg(c, 0, reactByVoice(c[0], {
                    CAPTAIN_FIRE: `Boraaa ${n2}!! Vamos fechar essa combinação até sair perfeita!`,
                    COLD_ACE: `Boa hora pra sincronizar uma jogada decisiva.`
                  }, `Fechado!! Já tô imaginando o rosto do goleiro de ${opp}!`), "hype"),
                  makeProcMsg(c, (c[2] ? 2 : 0), `Tamo na mesma página, ${n0}! Vamos ensaiar agora mesmo.`, "hype")
                ]
              },
              {
                label: `Consolidar esse toque de bola no estilo Posse para controlar ${opp}`,
                approachTag: "Posse & Triângulo",
                quality: "GOOD",
                tacticsPatch: { style: "possession" },
                coachLine: `Não precisa inventar nada mirabolante: só repitam essa troca rápida contra ${opp} que os espaços abrem sozinhos.`,
                customEffects: { affPts: 16, chemDelta: 3, xpAmt: 24 },
                reactions: [
                  makeProcMsg(c, 1, `Cirúrgico. Posse curta aproveita 100% do nosso entrosamento atual.`, "calm"),
                  makeProcMsg(c, 0, `Bora manter a bola rodando limpa!`, "calm")
                ]
              },
              {
                label: `Dar liberdade criativa total pra improvisarem dentro de campo`,
                approachTag: "Instinto Solto",
                quality: "TRADEOFF",
                tacticsPatch: { style: "free" },
                coachLine: `Com a sintonia alta assim, confio no instinto de vocês! Contra ${opp}, sintam o jogo e criem na hora.`,
                customEffects: { pwrDelta: 8, affPts: 12, energyDelta: 3, buffType: "LIGHT_LOCKER", note: "Liberdade criativa em campo" },
                reactions: [
                  makeProcMsg(c, (c[2] ? 2 : 0), reactByVoice(c[i2], {
                    REBEL_TROLL: `Aeee, zero coleira tática kkk agora vai sair arte contra ${opp}!`,
                    DIVINE_PRIDE: `Liberdade criativa é tudo que um ataque inspirado precisa.`
                  }, `Gostei! Com liberdade sai até jogada que o rival nem estudou!`), "hype"),
                  makeProcMsg(c, 1, `Só lembrem de recompor juntos se a jogada quebrar.`, "calm")
                ]
              }
            ]);
            return { msgs, choices };
          }
        },
        {
          id: "proc_blowout_rivalry_goal",
          category: "RAIVA",
          categoryLabel: "Disputa Interna",
          categoryIcon: "🔥",
          badgeClass: "cat-tension",
          title: `Fome de Gol (${placar})`,
          core: mkCore(ace, fw2, cap),
          build: (c) => {
            const i2 = c[2] ? 2 : 1;
            const n0 = shortFirstName(c[0]);
            const n1 = shortFirstName(c[1]);
            const msgs = [
              makeProcMsg(c, 1, `Belo ${placar} em cima de ${prevOpp}, ${n0}, mas no último ataque eu tava livre na esquerda e você bateu pro gol mesmo marcado!`, "tense"),
              makeProcMsg(c, 0, reactByVoice(c[0], {
                COLD_ACE: `Eu estava de frente pro gol. Na próxima aparece melhor na linha.`,
                HOTHEAD: `Na cara da área com a perna quente eu bato mesmo!! Quer gol, chega junto!`
              }, `No calor do ${placar} eu achei que entrava, ué! Próxima vez eu olho mais pro lado.`), "tense", { quote: { speakerName: c[1].name, text: prevOpp } }),
              ...(c[2] ? [makeProcMsg(c, 2, `Ótimo que todo mundo quer marcar, mas contra ${opp} essa disputa tem que somar gols e não travar o passe!`, "calm")] : [])
            ];
            const choices = shuffleChoices([
              {
                label: `Transformar a disputa em metas combinadas: quem der assistência ganha moral igual`,
                approachTag: "Rivalidade Saudável",
                quality: "GREAT",
                coachLine: `Quero os dois com fome de gol contra ${opp}, mas quem serve o colega livre vale tanto quanto quem empurra pra rede!`,
                customEffects: { affPts: 16, chemDelta: 2, pwrDelta: 8, respectDelta: 3, setArc: "RIVALIDADE_FRIA", buffType: "BLOOD_FOCUS" },
                reactions: [
                  makeProcMsg(c, 1, `Fechado então, ${n0}: quero ver quem termina o jogo contra ${opp} participando de mais gols!`, "hype"),
                  makeProcMsg(c, 0, reactByVoice(c[0], {
                    COLD_ACE: `Desafio aceito. Só esteja bem posicionado.`,
                    HOTHEAD: `Tô dentro!! Vai sair faísca lá na frente contra ${opp}!`
                  }, `Aceito na hora! Bora dobrar os gols em cima de ${opp}!`), "hype")
                ]
              },
              {
                label: `Cortar o clima agora e priorizar passe pro jogador mais livre`,
                approachTag: "União no Ataque",
                quality: "GOOD",
                coachLine: `Não é hora de vaidade individual, ${n0} e ${n1}. Contra ${opp} o gol é do time todo!`,
                customEffects: { affPts: 18, chemDelta: 3, respectDelta: 2, setArc: "PARCERIA_EM_ALTA" },
                reactions: [
                  makeProcMsg(c, 0, `Certo, professor. Vou levantar a cabeça na entrada da área.`, "calm"),
                  makeProcMsg(c, (c[2] ? 2 : 1), `É isso! Ataque falando a mesma língua vale ouro.`, "calm")
                ]
              },
              {
                label: `Alimentar a disputa dos atacantes para subir a agressividade contra ${opp}`,
                approachTag: "Fogo Máximo",
                quality: "TRADEOFF",
                tacticsPatch: { posture: "offensive" },
                coachLine: `Resolvam essa fome lá na área de ${opp}! Quero os dois atacando o gol o tempo inteiro!`,
                customEffects: { pwrDelta: 14, affPts: -6, indivRespectDelta: -3, setArc: "TRETA_ABERTA", buffType: "BLOOD_FOCUS", note: "Ataque agressivo, clima quente no grupo" },
                reactions: [
                  makeProcMsg(c, 0, `Pode deixar que contra ${opp} eu não desperdiço uma.`, "hype"),
                  makeProcMsg(c, 1, `Beleza então... cada um garante o seu lá na frente.`, "toxic")
                ]
              }
            ]);
            return { msgs, choices };
          }
        },
        {
          id: "proc_blowout_warning",
          category: "TATICA_RIVAL",
          categoryLabel: "Alerta no Grupo",
          categoryIcon: "⚠️",
          badgeClass: "cat-tactic",
          title: `Cuidado Pós-${placar}`,
          core: mkCore(joker, tact, cap),
          build: (c) => {
            const i2 = c[2] ? 2 : 1;
            const n0 = shortFirstName(c[0]);
            const msgs = [
              makeProcMsg(c, 0, `Depois de meter ${placar} em ${prevOpp}, já tem gente no vestiário achando que amanhã contra ${opp} é treino de luxo kkk`, "banter"),
              makeProcMsg(c, 1, `Esse é exatamente o perigo, ${n0}. ${opp} vem mordido vendo esse placar e vai fechar todos os espaços no começo.`, "tense"),
              ...(c[2] ? [makeProcMsg(c, 2, `Concordo! Se entrarmos no ritmo lento contra ${opp}, a gente toma susto antes de acordar.`, "calm")] : [])
            ];
            const choices = shuffleChoices([
              {
                label: `Manter a rotina séria e fazer estudo curto e direto do plano de ${opp}`,
                approachTag: "Disciplina Leve",
                quality: "GREAT",
                coachLine: `Goleada de ${placar} não dá vantagem no apito inicial contra ${opp}! Vamos manter o foco sério e entrar mordendo desde o 1º minuto!`,
                customEffects: { affPts: 14, chemDelta: 2, respectDelta: 3, xpAmt: 28, buffType: "RIVAL_READ" },
                reactions: [
                  makeProcMsg(c, 1, `Postura de campeão, professor. Já deixei tudo mapeado sobre ${opp}.`, "calm"),
                  makeProcMsg(c, 0, reactByVoice(c[0], {
                    REBEL_TROLL: `Vish, já vi que hoje ninguém vai dormir tarde kkk tamo ligado!`,
                    CHILL_JOKER: `Recado entendido chefia, foco total até depois do jogo!`
                  }, `Beleza! Hora de virar a chavinha pro duelo com ${opp}.`), "calm")
                ]
              },
              {
                label: `Dosar o treino: meia carga pra descansar e meia carga pra focar em ${opp}`,
                approachTag: "Ritmo Dosado",
                quality: "GOOD",
                coachLine: `Sem pânico nem relaxamento: descanso rápido pra perna ficar fresca e foco total na bola contra ${opp}.`,
                customEffects: { energyDelta: 4, affPts: 14, chemDelta: 2, respectDelta: 1 },
                reactions: [
                  makeProcMsg(c, (c[2] ? 2 : 1), `Equilíbrio perfeito pro grupo chegar inteiro e alerta.`, "calm"),
                  makeProcMsg(c, 0, `Aí sim, deu pra respirar e não perder a concentração!`, "normal")
                ]
              },
              {
                label: `Cortar qualquer brincadeira no grupo e dobrar a cobrança hoje`,
                approachTag: "Pulso Rígido",
                quality: "TRADEOFF",
                coachLine: `Acabou a festa do ${placar}! Quem achar que ${opp} vai entregar o jogo vai correr dobrado no treino agora!`,
                customEffects: { xpAmt: 38, pwrDelta: 8, energyDelta: -6, respectDelta: -2, affPts: -4, buffType: "BLOOD_FOCUS", note: "Cobrança rígida pesou no astral" },
                reactions: [
                  makeProcMsg(c, 1, `Recado duro, mas todo mundo acordou na hora.`, "tense"),
                  makeProcMsg(c, 0, `Nossa... fechou o tempo mesmo hein. Partiu correr.`, "tense")
                ]
              }
            ]);
            return { msgs, choices };
          }
        },
        {
          id: "proc_blowout_celebration",
          category: "RESENHA",
          categoryLabel: "Vestiário",
          categoryIcon: "🍜",
          badgeClass: "cat-banter",
          title: `Festa do ${placar}!`,
          core: mkCore(joker, cap, ace),
          build: (c) => {
            const i2 = c[2] ? 2 : 1;
            const n1 = shortFirstName(c[1]);
            const msgs = [
              makeProcMsg(c, 0, `Pessoal tá cantando no ônibus até agora depois do ${placar} em cima de ${prevOpp} kkk fazia tempo que não via o vestiário tão leve!`, "hype"),
              makeProcMsg(c, 1, `Grupo unido assim corre o dobro pelo companheiro, mas amanhã a chave vira pro jogo contra ${opp}!`, "praise"),
              ...(c[2] ? [makeProcMsg(c, 2, reactByVoice(c[2], {
                COLD_ACE: `Bom clima ajuda, desde que todos cheguem inteiros contra ${opp}.`,
                DIVINE_PRIDE: `Vitórias desse porte merecem celebração à altura antes do próximo triunfo.`
              }, `Até quem é quieto tá rindo hoje! Só manter essa união quando a bola rolar contra ${opp}.`), "calm")] : [])
            ];
            const choices = shuffleChoices([
              {
                label: `Liberar a comemoração hoje no jantar do grupo para unir ainda mais o elenco!`,
                approachTag: "Moral & Energia",
                quality: "GREAT",
                coachLine: `Podem comemorar o ${placar} juntos hoje no jantar! Time unido e feliz joga muito mais leve contra ${opp}!`,
                customEffects: { energyDelta: 6, affPts: 20, chemDelta: 3, respectDelta: 2, buffType: "LIGHT_LOCKER" },
                reactions: [
                  makeProcMsg(c, 0, reactByVoice(c[0], {
                    REBEL_TROLL: `Aeeeee!! Melhor técnico do campeonato disparado kkk`,
                    CHILL_JOKER: `Partiu Rairaiken comemorar esse ${placar}!!`
                  }, `Aeee!! Moral no teto pro duelo contra ${opp}!`), "hype"),
                  makeProcMsg(c, 1, `Boa, professor! Amanhã a gente retribui correndo tudo em campo.`, "hype")
                ]
              },
              {
                label: `Comemorar rápido no vestiário e já puxar descanso cedo pra ${opp}`,
                approachTag: "Descanso Esperto",
                quality: "GOOD",
                coachLine: `Parabéns pelo ${placar}, rapaziada! Curtam a noite tranquilos e durmam cedo pra voar contra ${opp}.`,
                customEffects: { energyDelta: 4, affPts: 14, chemDelta: 2, respectDelta: 1 },
                reactions: [
                  makeProcMsg(c, c[2] ? 2 : 0, `Justo. Descanso em dia garante o mesmo ritmo contra ${opp}.`, "calm"),
                  makeProcMsg(c, 1, `Fechado, vou garantir que todo mundo descanse bem hoje!`, "calm")
                ]
              },
              {
                label: `Transformar a empolgação em desafio divertido de chutes no campinho`,
                approachTag: "Desafio Leve",
                quality: "TRADEOFF",
                coachLine: `Se tá todo mundo com tanta energia pós-${placar}, vamos fazer um desafio rápido de finalização antes de fechar o dia!`,
                customEffects: { xpAmt: 32, pwrDelta: 6, energyDelta: -4, affPts: 12, buffType: "COOP_SYNC", note: "Resenha virou treino leve de pontaria" },
                reactions: [
                  makeProcMsg(c, 0, `Opa! Aposto que eu acerto o ângulo antes de todo mundo kkk`, "hype"),
                  makeProcMsg(c, (c[2] ? 2 : 1), `Gostei da ideia, afia o pé sem perder o bom humor.`, "hype")
                ]
              }
            ]);
            return { msgs, choices };
          }
        }
      ];

      const usedIds = t && Array.isArray(t._usedBlowoutIds) ? t._usedBlowoutIds : [];
      let availScenarios = scenarios.filter((s) => !usedIds.includes(s.id));
      if (availScenarios.length === 0) {
        const lastUsed = usedIds[usedIds.length - 1] || null;
        if (t) t._usedBlowoutIds = [];
        availScenarios = scenarios.filter((s) => s.id !== lastUsed);
        if (availScenarios.length === 0) availScenarios = scenarios;
      }
      const chosen = availScenarios[Math.floor(Math.random() * availScenarios.length)];
      if (t) {
        if (!Array.isArray(t._usedBlowoutIds)) t._usedBlowoutIds = [];
        t._usedBlowoutIds.push(chosen.id);
      }
      if (!chosen || chosen.core.length < 2) return null;
      const built = chosen.build(chosen.core);
      return baseResult({
        id: chosen.id,
        contextTrigger: "POST_MATCH_BLOWOUT",
        category: chosen.category,
        categoryLabel: chosen.categoryLabel,
        categoryIcon: chosen.categoryIcon,
        badgeClass: chosen.badgeClass,
        title: chosen.title,
        coreActors: chosen.core,
        messages: built.msgs,
        choices: built.choices
      });
    }

    // 3b. Pós-jogo: Derrota por Goleada (goalDiff <= -3, 4 cenários distintos sem repetição consecutiva)
    if (kind === "POST_MATCH_BLOWOUT_LOSS") {
      const lm = ctx.lastMatch || { userScore: 0, oppScore: 3, oppName: opp };
      const placar = `${lm.userScore ?? 0} x ${lm.oppScore ?? 3}`;
      const prevOpp = cleanSpokenClubName(lm.oppName || opp);
      const cap = pickFairActor((a) => a.isCaptain || resolveInazumaPersona(a).voice === "CAPTAIN_FIRE");
      const gk = pickOther([cap.id], (a) => a.role === "GK" || resolveInazumaPersona(a).voice === "STOIC_WALL");
      const df = pickOther([cap.id, gk.id], (a) => a.role === "DF");
      const tact = pickOther([cap.id, gk.id], (a) => resolveInazumaPersona(a).voice === "TACTICIAN" || a.role === "MF");
      const fw = pickOther([cap.id, gk.id], (a) => a.role === "FW");
      const joker = pickOther([cap.id, gk.id], (a) => {
        const v = resolveInazumaPersona(a).voice;
        return v === "CHILL_JOKER" || v === "HEART_TEAM" || v === "REBEL_TROLL";
      });
      const mkCore = (...list) => list.filter((v, i, arr) => v && arr.findIndex((x) => x.id === v.id) === i);
      const reactByVoice = (actor, byVoice, fallbackText) => {
        const v = resolveInazumaPersona(actor).voice;
        return byVoice[v] || fallbackText;
      };

      const lossScenarios = [
        {
          id: "proc_blowout_loss_captain",
          category: "TATICA_RIVAL",
          categoryLabel: "Reconstrução",
          categoryIcon: "🫡",
          badgeClass: "cat-tactic",
          title: `Voz do Capitão (${placar})`,
          core: mkCore(cap, tact, gk),
          build: (c) => {
            const i2 = c[2] ? 2 : 1;
            const n0 = shortFirstName(c[0]);
            const msgs = [
              makeProcMsg(c, 0, `Levar ${placar} de ${prevOpp} machuca demais, gente... mas quem tem que erguer a cabeça primeiro aqui sou eu. Ninguém aponta dedo pro colega.`, "tense"),
              makeProcMsg(c, 1, `Valeu por puxar a fila, ${n0}. A gente quebrou no meio quando tomou o segundo gol e deu espaço livre pra ${prevOpp}.`, "calm", { quote: { speakerName: c[0].name, text: prevOpp } }),
              ...(c[2] ? [makeProcMsg(c, 2, `Se a gente corrigir a distância entre os setores antes de ${opp}, esse tipo de placar não se repete nunca mais.`, "calm")] : [])
            ];
            const choices = shuffleChoices([
              {
                label: `Assumir junto com o elenco e unir todo mundo para dar a volta por cima contra ${opp}`,
                approachTag: "União & Respeito",
                quality: "GREAT",
                coachLine: `A derrota por ${placar} também passa por mim! Agora fechamos juntos: contra ${opp} a gente mostra o caráter desse grupo!`,
                customEffects: { affPts: 18, chemDelta: 3, respectDelta: 5, buffType: "MORALE_BOOST" },
                reactions: [
                  makeProcMsg(c, 0, reactByVoice(c[0], {
                    CAPTAIN_FIRE: `É isso, professor!! Quando a comissão fecha com a gente na derrota, ninguém larga a mão de ninguém!`,
                    COLD_ACE: `Postura de líder. Agora é responder contra ${opp}.`
                  }, `Valeu por segurar a barra junto com o time! Vamos lutar dobrado contra ${opp}.`), "hype"),
                  makeProcMsg(c, (c[2] ? 2 : 0), `Vestiário fechado outra vez. Ninguém abaixa a cabeça!`, "calm")
                ]
              },
              {
                label: `Fechar o esquema no Catenaccio para estancar os espaços contra ${opp}`,
                approachTag: "Defesa Compacta",
                quality: "GOOD",
                tacticsPatch: { posture: "defensive", hissatsuTactic: "catenaccio" },
                coachLine: `Depois de um ${placar}, primeiro a gente fecha a casa. Contra ${opp} vamos jogar compactos e sólidos!`,
                customEffects: { chemDelta: 2, respectDelta: 3, affPts: 12, buffType: "RIVAL_READ" },
                reactions: [
                  makeProcMsg(c, 1, `Decisão inteligente. Estancar atrás devolve a confiança pro time inteiro.`, "calm"),
                  makeProcMsg(c, (c[2] ? 2 : 0), `Pode deixar que na nossa área ninguém entra fácil agora.`, "calm")
                ]
              },
              {
                label: `Cobrar reação imediata em treino tático pesado antes de ${opp}`,
                approachTag: "Cobrança Dura",
                quality: "TRADEOFF",
                coachLine: `Um ${placar} exige resposta no campo de treino! Quero todo mundo corrigindo marcação e passe hoje mesmo.`,
                customEffects: { xpAmt: 40, pwrDelta: 8, energyDelta: -6, respectDelta: -1, buffType: "BLOOD_FOCUS", note: "Treino intenso de correção" },
                reactions: [
                  makeProcMsg(c, 0, `Justo, professor. Vamos suar dobrado pra apagar esse jogo.`, "tense"),
                  makeProcMsg(c, 1, `Vai cansar a perna, mas não podemos repetir os mesmos erros contra ${opp}.`, "normal")
                ]
              }
            ]);
            return { msgs, choices };
          }
        },
        {
          id: "proc_blowout_loss_shield",
          category: "RAIVA",
          categoryLabel: "Alerta Defensivo",
          categoryIcon: "🛡️",
          badgeClass: "cat-tension",
          title: `Ferida Aberta (${placar})`,
          core: mkCore(gk, df, tact),
          build: (c) => {
            const i2 = c[2] ? 2 : 1;
            const n0 = shortFirstName(c[0]);
            const n1 = shortFirstName(c[1]);
            const msgs = [
              makeProcMsg(c, 0, `Tomar ${placar} contra ${prevOpp} foi revoltante! Toda vez que eles aceleravam parecia que eu ficava no mano a mano sem cobertura!`, "toxic"),
              makeProcMsg(c, 1, `A gente também não recebeu ajuda do meio quando ${prevOpp} veio em bloco, ${n0}! Sobrou bola nas costas o jogo todo!`, "tense", { quote: { speakerName: c[0].name, text: placar } }),
              ...(c[2] ? [makeProcMsg(c, 2, `Sem briga entre nós agora: precisamos ajustar essa linha juntos antes que ${opp} explore o mesmo buraco.`, "calm")] : [])
            ];
            const choices = shuffleChoices([
              {
                label: `Blindar a entrada da área com linha compacta e devolver paz entre GK e zaga`,
                approachTag: "Pacto Defensivo",
                quality: "GREAT",
                tacticsPatch: { posture: "defensive" },
                coachLine: `Ninguém joga sozinho lá atrás! Contra ${opp} o bloco inteiro volta junto pra proteger o ${n0} e o ${n1}.`,
                customEffects: { affPts: 18, chemDelta: 3, respectDelta: 4, buffType: "RIVAL_READ" },
                reactions: [
                  makeProcMsg(c, 0, reactByVoice(c[0], {
                    STOIC_WALL: `É só isso que eu peço: linha fechada e comunicação limpa. O resto eu seguro.`,
                    HOTHEAD: `Beleza! Com o time voltando junto quero ver passar por nós contra ${opp}!`
                  }, `Desculpa o desabafo, ${n1}. Com o bloco fechado vamos nos recuperar!`), "calm"),
                  makeProcMsg(c, 1, `Fechado, ${n0}! Ninguém fura nossa linha contra ${opp}.`, "calm")
                ]
              },
              {
                label: `Segurar a posse no meio-campo para diminuir os ataques de ${opp}`,
                approachTag: "Posse Segura",
                quality: "GOOD",
                tacticsPatch: { posture: "balanced", style: "possession" },
                coachLine: `O melhor jeito de proteger nossa defesa contra ${opp} é parar de entregar a bola rápido. Posse e troca curta!`,
                customEffects: { affPts: 14, chemDelta: 2, respectDelta: 2 },
                reactions: [
                  makeProcMsg(c, (c[2] ? 2 : 0), `Leitura perfeita! Menos perda de bola tira 70% dos sustos atrás.`, "calm"),
                  makeProcMsg(c, 1, `Faz todo sentido. Ajudar na posse alivia a pressão na área.`, "calm")
                ]
              },
              {
                label: `Ativar pressão agressiva na saída de ${opp} para sufocar o jogo`,
                approachTag: "Pressão Relâmpago",
                quality: "TRADEOFF",
                tacticsPatch: { intensity: "high", hissatsuTactic: "lightning_press" },
                coachLine: `Se recuarmos com medo eles crescem! Quero marcação alta sufocando ${opp} longe do nosso gol!`,
                customEffects: { pwrDelta: 10, energyDelta: -6, affPts: -4, respectDelta: 1, setArc: "RIVALIDADE_FRIA", buffType: "BLOOD_FOCUS", note: "Pressão alta pra impedir o rival de jogar" },
                reactions: [
                  makeProcMsg(c, 1, `Arriscado, mas se a frente morder forte eu garanto a sobra atrás.`, "tense"),
                  makeProcMsg(c, 0, `Só não deixem buraco se a primeira linha perder a dividida.`, "tense")
                ]
              }
            ]);
            return { msgs, choices };
          }
        },
        {
          id: "proc_blowout_loss_reset",
          category: "ELOGIO",
          categoryLabel: "Reset Mental",
          categoryIcon: "🔄",
          badgeClass: "cat-chem",
          title: `Virar a Chave (${placar})`,
          core: mkCore(joker, cap, fw),
          build: (c) => {
            const i2 = c[2] ? 2 : 1;
            const n0 = shortFirstName(c[0]);
            const msgs = [
              makeProcMsg(c, 0, `Ninguém nem olha pra tela no vestiário desde o ${placar} contra ${prevOpp}... parece que acabou o campeonato hoje.`, "normal"),
              makeProcMsg(c, 1, `Valeu por tentar quebrar o silêncio, ${n0}. Uma derrota feia derruba qualquer um se a gente ficar remoendo até pegar ${opp}.`, "calm"),
              ...(c[2] ? [makeProcMsg(c, 2, `A bola não entrou lá na frente e tudo deu errado atrás, mas o próximo jogo já começa zerado.`, "tense")] : [])
            ];
            const choices = shuffleChoices([
              {
                label: `Limpar a cabeça do elenco, recuperar fôlego e lembrar da força desse time!`,
                approachTag: "Respiro & União",
                quality: "GREAT",
                coachLine: `Um placar duro como ${placar} não apaga quem vocês são! Respirem fundo, recuperem as pernas e vamos leves pra vencer ${opp}!`,
                customEffects: { energyDelta: 6, affPts: 20, chemDelta: 3, respectDelta: 4, buffType: "LIGHT_LOCKER" },
                reactions: [
                  makeProcMsg(c, 0, reactByVoice(c[0], {
                    CHILL_JOKER: `Ufa... era isso que o vestiário precisava ouvir! Já voltou até o ânimo kkk`,
                    REBEL_TROLL: `Boa professor, remoer o ${placar} não muda o passado mesmo!`
                  }, `Finalmente o clima destravou! Tamo inteiro de novo pra encarar ${opp}.`), "hype"),
                  makeProcMsg(c, (c[2] ? 2 : 0), `Cabeça limpa agora. Na próxima a rede balança pro nosso lado.`, "praise")
                ]
              },
              {
                label: `Focar em metas curtas: vencer os primeiros 15 minutos contra ${opp}`,
                approachTag: "Passo a Passo",
                quality: "GOOD",
                coachLine: `Esqueçam o placar final agora. Contra ${opp} quero foco absoluto em ganhar cada dividida nos primeiros 15 minutos!`,
                customEffects: { affPts: 14, chemDelta: 2, xpAmt: 28, respectDelta: 2 },
                reactions: [
                  makeProcMsg(c, 1, `Meta simples e clara. Começar forte devolve a confiança na hora.`, "calm"),
                  makeProcMsg(c, (c[2] ? 2 : 0), `Fechado, vamos construir o jogo bola por bola.`, "calm")
                ]
              },
              {
                label: `Cortar distrações e fechar o grupo em concentração total para ${opp}`,
                approachTag: "Foco Fechado",
                quality: "TRADEOFF",
                coachLine: `Sem clima leve depois de ${placar}. Quero silêncio, descanso e revisão tática até bater ${opp}!`,
                customEffects: { xpAmt: 34, pwrDelta: 8, energyDelta: -4, respectDelta: -2, affPts: -4, buffType: "BLOOD_FOCUS", note: "Concentração rígida pós-goleada" },
                reactions: [
                  makeProcMsg(c, 0, `Entendido... concentração total no quarto então.`, "tense"),
                  makeProcMsg(c, 1, `Cada um engole o orgulho e foca em ${opp}.`, "tense")
                ]
              }
            ]);
            return { msgs, choices };
          }
        },
        {
          id: "proc_blowout_loss_pride",
          category: "RAIVA",
          categoryLabel: "Orgulho Ferido",
          categoryIcon: "🔥",
          badgeClass: "cat-tension",
          title: `Resposta de Sangue (${placar})`,
          core: mkCore(fw, cap, df),
          build: (c) => {
            const i2 = c[2] ? 2 : 1;
            const n0 = shortFirstName(c[0]);
            const msgs = [
              makeProcMsg(c, 0, reactByVoice(c[0], {
                COLD_ACE: `${placar} contra ${prevOpp} é inaceitável. Quero resposta imediata contra ${opp}.`,
                HOTHEAD: `Que humilhação esse ${placar} contra ${prevOpp}!! Tô mordido até agora, quero descontar tudo em ${opp}!`
              }, `Não dá pra engolir um ${placar} desses calado! Contra ${opp} a gente tem que entrar pra devolver em dobro!`), "tense"),
              makeProcMsg(c, 1, `Gosto da fome de resposta, ${n0}, mas se a gente sair correndo feito louco contra ${opp} abre espaço igual contra ${prevOpp}.`, "calm", { quote: { speakerName: c[0].name, text: placar } }),
              ...(c[2] ? [makeProcMsg(c, 2, `A raiva tem que virar força na dividida, não buraco na marcação!`, "tense")] : [])
            ];
            const choices = shuffleChoices([
              {
                label: `Transformar a raiva em energia disciplinada sem perder a organização!`,
                approachTag: "Garra & Ordem",
                quality: "GREAT",
                coachLine: `Quero essa revolta inteira na hora da dividida contra ${opp}, mas com cabeça fria pra executar nosso esquema!`,
                customEffects: { affPts: 16, chemDelta: 2, pwrDelta: 10, respectDelta: 4, buffType: "BLOOD_FOCUS" },
                reactions: [
                  makeProcMsg(c, 0, reactByVoice(c[0], {
                    COLD_ACE: `Intensidade com precisão. Vai funcionar contra ${opp}.`,
                    HOTHEAD: `Pode contar comigo!! Vou morder cada bola sem largar a marcação!`
                  }, `É isso!! Raiva canalizada pro jogo, professor!`), "hype"),
                  makeProcMsg(c, (c[2] ? 2 : 0), `Assim sim! Garra forte sem deixar a defesa descoberta.`, "praise")
                ]
              },
              {
                label: `Segurar o ímpeto e reconstruir a confiança tocando a bola no meio`,
                approachTag: "Cabeça Fria",
                quality: "GOOD",
                tacticsPatch: { style: "possession", posture: "balanced" },
                coachLine: `Resposta grande se dá jogando bola, não na pressa. Contra ${opp} vamos retomar o controle pelo meio!`,
                customEffects: { affPts: 16, chemDelta: 3, respectDelta: 2 },
                reactions: [
                  makeProcMsg(c, 1, `Maturidade pura. Retomar a posse acalma o jogo todo.`, "calm"),
                  makeProcMsg(c, 0, `Certo... vou controlar a pressa e caprichar no último passe.`, "calm")
                ]
              },
              {
                label: `Soltar o time inteiro no ataque contra ${opp} para lavar a alma!`,
                approachTag: "Tudo ou Nada",
                quality: "TRADEOFF",
                tacticsPatch: { posture: "offensive", style: "vertical" },
                coachLine: `Quem apanhou de ${placar} levanta atacando! Contra ${opp} vamos empurrar eles pra própria área desde o minuto 1!`,
                customEffects: { pwrDelta: 14, energyDelta: -5, affPts: -4, respectDelta: 1, setArc: "TRETA_ABERTA", buffType: "BLOOD_FOCUS", note: "Postura agressiva arriscando contra-ataques" },
                reactions: [
                  makeProcMsg(c, 0, `Bora pra cima deles sem freio!!`, "hype"),
                  makeProcMsg(c, (c[2] ? 2 : 1), `Tomara que o ataque resolva rápido porque atrás vai ficar esticado...`, "toxic")
                ]
              }
            ]);
            return { msgs, choices };
          }
        }
      ];

      const usedLossIds = t && Array.isArray(t._usedBlowoutLossIds) ? t._usedBlowoutLossIds : [];
      let availLoss = lossScenarios.filter((s) => !usedLossIds.includes(s.id));
      if (availLoss.length === 0) {
        const lastUsed = usedLossIds[usedLossIds.length - 1] || null;
        if (t) t._usedBlowoutLossIds = [];
        availLoss = lossScenarios.filter((s) => s.id !== lastUsed);
        if (availLoss.length === 0) availLoss = lossScenarios;
      }
      const chosenLoss = availLoss[Math.floor(Math.random() * availLoss.length)];
      if (t) {
        if (!Array.isArray(t._usedBlowoutLossIds)) t._usedBlowoutLossIds = [];
        t._usedBlowoutLossIds.push(chosenLoss.id);
      }
      if (!chosenLoss || chosenLoss.core.length < 2) return null;
      const builtLoss = chosenLoss.build(chosenLoss.core);
      return baseResult({
        id: chosenLoss.id,
        contextTrigger: "POST_MATCH_BLOWOUT_LOSS",
        category: chosenLoss.category,
        categoryLabel: chosenLoss.categoryLabel,
        categoryIcon: chosenLoss.categoryIcon,
        badgeClass: chosenLoss.badgeClass,
        title: chosenLoss.title,
        coreActors: chosenLoss.core,
        messages: builtLoss.msgs,
        choices: builtLoss.choices
      });
    }

    // 4. Pós-jogo: Jogador fominha / segurou bola ignorando colega livre
    if (kind === "POST_MATCH_BALL_HOG") {
      const inc = ctx.ballHogIncident || ctx.lastMatch?.ballHogIncident;
      if (!inc) return null;
      const hog = actors.find((a) => a.id === inc.hogId) || pickFairActor((a) => a.role === "FW");
      const victim = actors.find((a) => a.id === inc.victimId && a.id !== hog.id) || pickOther([hog.id], (a) => a.role === "FW" || a.role === "MF");
      const med = pickOther([hog.id, victim.id], (a) => a.isCaptain || resolveInazumaPersona(a).voice === "CAPTAIN_FIRE" || resolveInazumaPersona(a).voice === "TACTICIAN");
      const core = [victim, hog, med].filter((v, i, arr) => v && arr.findIndex((x) => x.id === v.id) === i);
      const vPers = resolveInazumaPersona(hog).voice;
      const hogReply = vPers === "COLD_ACE"
        ? `Eu tinha ângulo. Da próxima vez aparece mais limpo na linha de passe.`
        : vPers === "HOTHEAD"
        ? `Na hora do jogo eu fui pra resolver! Não vou ficar esperando se o espaço tá na minha frente!`
        : `Foi mal, no calor do lance achei que dava pra bater dali direto...`;
      const msgs = [
        makeProcMsg(core, 0, `Preciso falar na moral, ${shortFirstName(hog)}: aos ${inc.minute || 30}' eu entrei livre na cara do gol e você segurou a bola!`, "tense"),
        makeProcMsg(core, 1, hogReply, "tense", { quote: { speakerName: core[0].name, text: "não toquei" } }),
        ...(core[2] ? [makeProcMsg(core, 2, `Gente, acertem aqui fora antes que vire bola de neve contra ${opp}. Técnico, qual é a regra ali na área?`, "calm")] : [])
      ];
      const choices = shuffleChoices([
        {
          label: `Cobrar jogo coletivo: prioridade é tocar pra quem estiver melhor posicionado!`,
          approachTag: "Jogo Coletivo",
          quality: "GREAT",
          tacticsPatch: { style: "possession" },
          coachLine: `Quem vê o companheiro livre e passa constrói mais gols, ${shortFirstName(hog)}. Contra ${opp} quero posse e tabela na área.`,
          customEffects: { affPts: 22, chemDelta: 3, respectDelta: 2 },
          reactions: [
            makeProcMsg(core, 0, `Valeu, professor! É só confiança que eu meto pra dentro.`, "calm"),
            makeProcMsg(core, 1, vPers === "COLD_ACE" ? `Certo. Se correr no tempo certo, a bola chega.` : `Beleza, vou levantar mais a cabeça na próxima.`, "calm")
          ]
        },
        {
          label: `Liberar autonomia pro finalizador decidir se chuta ou toca na área`,
          approachTag: "Instinto Livre",
          quality: "TRADEOFF",
          tacticsPatch: { style: "free" },
          coachLine: `Dentro da área quem tá com a bola tem frações de segundo pra decidir. Confiar no instinto também faz parte.`,
          customEffects: { affPts: -6, pwrDelta: 8, setArc: "TRETA_ABERTA", respectDelta: -1, note: "Risco de atrito por individualismo" },
          reactions: [
            makeProcMsg(core, 1, `Era isso que eu precisava ouvir. Deixa comigo lá na frente.`, "hype"),
            makeProcMsg(core, 0, `Beleza né... depois não reclama se o ataque morrer sozinho lá na área.`, "toxic")
          ]
        }
      ]);
      return baseResult({
        id: "proc_ball_hog",
        contextTrigger: "POST_MATCH_BALL_HOG",
        category: "RAIVA",
        categoryLabel: "Individualismo",
        categoryIcon: "💢",
        badgeClass: "cat-tension",
        title: `Bola Presa com ${shortFirstName(hog)}`,
        coreActors: core,
        messages: msgs,
        choices
      });
    }

    // 5. Plot da Cidade: Treta Aberta pedindo acerto no mapa da cidade
    if (kind === "PLOT_FEUD_ESCALATION") {
      const plot = ctx.plot || (Array.isArray(t?.activeCityPlots) ? t.activeCityPlots.find((pl) => !pl.resolved) : null);
      if (!plot) return null;
      const a0 = actors.find((a) => a.id === plot.aId) || pickFairActor();
      const a1 = actors.find((a) => a.id === plot.bId && a.id !== a0.id) || pickOther([a0.id]);
      const med = pickOther([a0.id, a1.id], (a) => a.isCaptain || resolveInazumaPersona(a).voice === "CHILL_JOKER");
      const core = [a0, a1, med].filter((v, i, arr) => v && arr.findIndex((x) => x.id === v.id) === i);
      const locName = plot.locLabel || "Campinho";
      const msgs = [
        makeProcMsg(core, 0, `Não adianta fingir que tá tudo certo, ${shortFirstName(a1)}. Desde aquele papo eu sinto o clima estranho no treino.`, "tense"),
        makeProcMsg(core, 1, `Por mim a gente resolve no campo mesmo. Tô cansado de indireta antes de pegar ${opp}.`, "tense"),
        ...(core[2] ? [makeProcMsg(core, 2, `Ó, se a galera for junta lá em ${locName} hoje, aposto que vocês se acertam antes do apito!`, "idea")] : [])
      ];
      const choices = shuffleChoices([
        {
          label: `Combinar de resolver a treta direto em ${locName} hoje ainda!`,
          approachTag: "Resolver na Cidade",
          quality: "GOOD",
          coachLine: `Ninguém guarda mágoa pro jogo contra ${opp}. Hoje vamos passar em ${locName} pra fechar esse clima de vez!`,
          customEffects: { affPts: 10, respectDelta: 1 },
          reactions: [
            makeProcMsg(core, 0, `Se passar por lá hoje eu topo conversar olho no olho.`, "calm"),
            makeProcMsg(core, 1, `Fechado então. Nos vemos em ${locName}.`, "calm")
          ]
        },
        {
          label: `Cortar o clima agora mesmo e selar as pazes pelo bem do time`,
          approachTag: "Paz Imediata",
          quality: "GREAT",
          coachLine: `A gente precisa dos dois inteiros contra ${opp}. Deixem a vaidade aqui no chat e apertem a mão no próximo treino!`,
          customEffects: { affPts: 24, chemDelta: 2, setArc: "RECONCILIADOS", respectDelta: 2 },
          reactions: [
            makeProcMsg(core, 0, `Certo, professor. Bola pra frente, ${shortFirstName(a1)}.`, "calm"),
            makeProcMsg(core, 1, `Combinado, ${shortFirstName(a0)}. Tamo fechado contra ${opp}!`, "hype")
          ]
        }
      ]);
      return baseResult({
        id: "proc_plot_feud_esc",
        contextTrigger: "PLOT_FEUD_ESCALATION",
        category: "RAIVA",
        categoryLabel: "Clima & Cidade",
        categoryIcon: "🏙️",
        badgeClass: "cat-tension",
        title: `Trama: ${shortFirstName(a0)} × ${shortFirstName(a1)}`,
        coreActors: core,
        messages: msgs,
        choices
      });
    }

    // 6. Desfecho celebrando resolução após ação na cidade
    if (kind === "CITY_PLOT_RESOLVED") {
      const plot = ctx.plot;
      if (!plot) return null;
      const a0 = actors.find((a) => a.id === plot.aId) || pickFairActor();
      const a1 = actors.find((a) => a.id === plot.bId && a.id !== a0.id) || pickOther([a0.id]);
      const cap = pickOther([a0.id, a1.id], (a) => a.isCaptain);
      const core = [a0, a1, cap].filter((v, i, arr) => v && arr.findIndex((x) => x.id === v.id) === i);
      const pr = ctx.plotResolution || null;
      const line0 = pr?.lineA || `Valeu por levar a gente em ${plot.locLabel}, professor! Deu pra zerar aquela treta com o ${shortFirstName(a1)}.`;
      const line1 = pr?.lineB || `Pois é, jogamos limpo e acabou o climão. Agora contra ${opp} pode contar com nossa tabela!`;
      const line2 = pr?.lineCap || `Aeeee!! Agora sim esse vestiário tá com cara de campeão!!`;
      const msgs = [
        makeProcMsg(core, 0, line0, pr?.arcState === "RIVALIDADE_FRIA" ? "tense" : "hype"),
        makeProcMsg(core, 1, line1, "hype"),
        ...(core[2] ? [makeProcMsg(core, 2, line2, "praise")] : [])
      ];
      return baseResult({
        id: "proc_city_resolved",
        contextTrigger: "CITY_PLOT_RESOLVED",
        category: "ELOGIO",
        categoryLabel: pr?.categoryLabel || "Reconciliação",
        categoryIcon: "🤝",
        badgeClass: "cat-chem",
        interactionMode: "AUTO_COMPLETE",
        title: pr?.chosenTitle ? `${plot.locLabel}: ${pr.chosenTitle}` : `Pazes em ${plot.locLabel}`,
        coreActors: core,
        messages: msgs,
        choices: [],
        autoOutcome: {
          kind: "CHEMISTRY_BOND",
          headline: pr?.headline || `✨ ${shortFirstName(a0)} e ${shortFirstName(a1)} selaram as pazes em ${plot.locLabel}!`,
          affPts: pr?.chatAffPts ?? 8,
          chemDelta: pr?.chatChemDelta ?? 1,
          setArc: pr?.arcState || "RECONCILIADOS",
          respectDelta: pr?.chatRespectDelta ?? 2
        }
      });
    }

    // 7. Quest: Jogador tentando aprender uma nova técnica (desperta no jogo!)
    if (kind === "QUEST_LEARN_MOVE") {
      const learner = pickFairActor((a) => a.role !== "GK");
      const partner = pickOther([learner.id], (a) => a.role !== "GK");
      const med = pickOther([learner.id, partner.id], (a) => a.isCaptain || resolveInazumaPersona(a).voice === "TACTICIAN");
      const core = [learner, partner, med].filter((v, i, arr) => v && arr.findIndex((x) => x.id === v.id) === i);
      const realLearner = findReal(learner);
      const mvPick = pickFreshLearnableMoveForActor(learner, realLearner);
      const mvArt = moveWithArticle(mvPick.moveName);
      const mvCom = moveWithArticle(mvPick.moveName, "com");
      const verb = mvPick.cat === "SH"
        ? `soltar um chute absurdo ${mvCom}`
        : mvPick.cat === "OF"
        ? `cortar qualquer marcador ${mvCom}`
        : mvPick.cat === "DF"
        ? `fechar a área inteira ${mvCom}`
        : `defender até pensamento ${mvCom}`;
      const openers = [
        `Professor, tô treinando escondido faz dois dias pra conseguir ${verb}! Só falta confiança pra tentar no jogo!`,
        `Fiquei depois do treino ajustando o tempo de bola pra tentar ${verb} contra ${opp}. Se der brecha em campo eu mando!`
      ];
      const msgs = [
        makeProcMsg(core, 0, pickVariant(openers), "idea"),
        makeProcMsg(core, 1, `Eu vi ${shortFirstName(learner)} ralar nos treinos! Se encaixar ${mvArt} contra ${opp}, vai levantar a arquibancada!`, "hype"),
        ...(core[2] ? [makeProcMsg(core, 2, `Deixa o técnico aprovar o desafio que a gente dá cobertura em campo pra soltar!`, "calm")] : [])
      ];
      const choices = shuffleChoices([
        {
          label: `Liberar ${shortFirstName(learner)} para tentar despertar【${mvPick.moveName}】durante o jogo!`,
          approachTag: "Missão em Campo",
          quality: "GREAT",
          questSpec: {
            kind: "LEARN_MOVE",
            playerId: learner.id,
            playerName: learner.name,
            moveName: mvPick.moveName,
            cat: mvPick.cat,
            boostPower: 8
          },
          coachLine: `Pode ir pra cima sem medo contra ${opp}! Na primeira oportunidade em campo, solta ${mvArt} que o grupo garante!`,
          customEffects: { affPts: 14, xpAmt: 20, buffType: "COOP_SYNC", note: `Missão ativa: ${shortFirstName(learner)} despertará ${mvPick.moveName} em campo` },
          reactions: [
            makeProcMsg(core, 0, `Valeu demais pela confiança! Em campo eu faço ${mvArt} acontecer!`, "hype"),
            makeProcMsg(core, 1, `Bora!! Quando pegar na bola contra ${opp} todo mundo abre espaço pra você!`, "hype")
          ]
        },
        {
          label: `Pedir foco no básico primeiro e guardar a técnica nova pros treinos da cidade`,
          approachTag: "Segurança",
          quality: "GOOD",
          coachLine: `Calma, ${shortFirstName(learner)}. Usa o que você já domina 100% contra ${opp} e lapida a novidade aos poucos.`,
          customEffects: { chemDelta: 2, affPts: 10 },
          reactions: [
            makeProcMsg(core, 0, `Certo, professor... vou seguir aperfeiçoando até sair automática.`, "calm"),
            makeProcMsg(core, 1, `Decisão prudente pra um jogo grande assim.`, "calm")
          ]
        }
      ]);
      return baseResult({
        id: "proc_quest_learn_move",
        noCoopLearn: true,
        category: "CRIAR_TECNICA",
        categoryLabel: "Despertar Técnico",
        categoryIcon: "⚡",
        badgeClass: "cat-tech",
        title: `Meta: ${mvPick.moveName}`,
        coreActors: core,
        messages: msgs,
        choices
      });
    }

    // 8. Quest: Jogador sem Keshin sentindo despertar de Espírito Guerreiro!
    if (kind === "QUEST_AWAKEN_KESHIN") {
      const cand = pickFairActor((a) => {
        const rp = findReal(a);
        return rp && !rp.keshin && a.role !== "GK";
      }) || pickFairActor((a) => {
        const rp = findReal(a);
        return rp && !rp.keshin;
      });
      if (!cand || findReal(cand)?.keshin) return generateProceduralBetaChat(t, actors, ctx, "QUEST_LEARN_MOVE", opts);
      const partner = pickOther([cand.id]);
      const cap = pickOther([cand.id, partner.id], (a) => a.isCaptain);
      const core = [cand, partner, cap].filter((v, i, arr) => v && arr.findIndex((x) => x.id === v.id) === i);
      const usedKeshins = new Set(Object.values(squadObj).map((p) => p?.keshin?.name).filter(Boolean));
      const keshin = resolvePlayerLatentKeshin(cand, findReal(cand), usedKeshins);
      const pid = String(cand.id || cand.name);
      const keshinProg = Number(typeof state !== "undefined" ? state.storyRun?.trainingProgress?.keshin?.[pid] : 0) || 0;
      const canAwakenNow = keshinProg >= 80 || (Number(cand.ovr) >= 91 && Math.random() < 0.25);

      const openK = pickVariant([
        `Treinador, estranho falar isso, mas toda vez que divido bola forte sinto uma pressão quente nas costas... acho que minha Incorporação tá quase despertando!`,
        `Senti uma aura pesada vibrando no treino de hoje, professor. Parece que minha Incorporação quer sair na hora que o bicho pegar contra ${opp}!`,
        `Quando forço a passada no limite, professor, sinto uma Incorporação pulsando... falta só um empurrão em jogo de verdade!`,
        `Tô sentindo o chamado da minha Incorporação cada vez mais perto, no próximo confronto sinto que ela rompe de vez!`
      ]);
      const allyComment = pickVariant([
        `Eu também senti o clima mudar no campo quando ${shortFirstName(cand)} partiu pro duelo hoje!`,
        `Quando você cresceu na dividida hoje, ${shortFirstName(cand)}, até a defesa deu um passo pra trás!`,
        `Essa pressão que tá saindo de você nos treinos não é comum, tá batendo na porta!`
      ]);
      const msgs = [
        makeProcMsg(core, 0, openK, "idea"),
        makeProcMsg(core, 1, allyComment, "hype"),
        ...(core[2] ? [makeProcMsg(core, 2, `Se você liberar uma Incorporação no meio do jogo, valendo taça ou até num amistoso forte, o estádio inteiro vai tremer!`, "hype")] : [])
      ];
      const awakenChoice = canAwakenNow
        ? {
            label: `Puxar o limite agora e despertar a Incorporação de ${shortFirstName(cand)} de vez!`,
            approachTag: "Despertar Agora",
            quality: "GREAT",
            coachLine: `Não segura mais essa aura, ${shortFirstName(cand)}! Deixa ela romper agora mesmo, é seu momento de despertar sua Incorporação!`,
            customEffects: {
              affPts: 18,
              respectDelta: 2,
              noCoopLearn: true,
              awakenKeshinImmediate: { playerId: cand.id, keshin },
              note: `Incorporação ${keshin.name} despertada!`
            },
            reactions: [
              makeProcMsg(core, 0, `AÍ ESTÁ!! Consegui materializar minha Incorporação 【${keshin.name}】!! Valeu por acreditar, professor!!`, "hype"),
              makeProcMsg(core, 1, `CARAMBA!! Ele despertou a Incorporação aqui mesmo na nossa frente!!`, "hype")
            ]
          }
        : {
            label: `Autorizar ${shortFirstName(cand)} a buscar sua Incorporação no próximo jogo ou amistoso!`,
            approachTag: "Despertar em Campo",
            quality: "GREAT",
            questSpec: {
              kind: "AWAKEN_KESHIN",
              playerId: cand.id,
              playerName: cand.name,
              keshin
            },
            coachLine: `Não segura essa energia, ${shortFirstName(cand)}! Quando o próximo jogo, ou até um amistoso, pedir no fogo real, libera sua Incorporação em campo!`,
            customEffects: {
              affPts: 16,
              respectDelta: 2,
              noCoopLearn: true,
              note: `Meta em campo: tentar despertar a Incorporação de ${shortFirstName(cand)} no próximo jogo ou amistoso`
            },
            reactions: [
              makeProcMsg(core, 0, `No próximo jogo, valendo ponto ou num amistoso pra testar no fogo real, eu vou romper esse limite e despertar minha Incorporação no gramado!`, "hype"),
              makeProcMsg(core, 1, `Ansioso demais pra ver essa aura explodir no jogo!!`, "hype")
            ]
          };
      const choices = shuffleChoices([
        awakenChoice,
        {
          label: `Manter o ritmo estável e deixar a Incorporação amadurecer naturalmente`,
          approachTag: "Ritmo Seguro",
          quality: "GOOD",
          coachLine: `Vai com calma pra não travar a perna, ${shortFirstName(cand)}. A Incorporação vem naturalmente quando o jogo pedir.`,
          customEffects: { energyDelta: 4, chemDelta: 1, noCoopLearn: true },
          reactions: [
            makeProcMsg(core, 0, `Entendido, professor. Vou guardar fôlego e esperar a hora certa em campo.`, "calm")
          ]
        }
      ]);
      return baseResult({
        id: "proc_quest_keshin",
        noCoopLearn: true,
        category: "CRIAR_TECNICA",
        categoryLabel: "Incorporação",
        categoryIcon: "🔥",
        badgeClass: "cat-tech",
        title: `Aura de ${shortFirstName(cand)}`,
        coreActors: core,
        messages: msgs,
        choices
      });
    }

    // 9. Debate orgânico de Formação (abre botão "Ajustar Formação e Escalação" no chat!)
    if (kind === "PROC_FORMATION_DEBATE") {
      const curForm = typeof state !== "undefined" && state.formation ? state.formation : "4-3-3";
      const allForms = typeof DB === "object" && DB?.formations ? Object.keys(DB.formations) : ["4-3-3", "4-4-2", "3-4-3", "3-5-2"];
      const alts = allForms.filter((f) => f !== curForm);
      const targetForm = alts[Math.floor(Math.random() * alts.length)] || "3-5-2";
      const tact = pickFairActor((a) => resolveInazumaPersona(a).voice === "TACTICIAN" || a.role === "MF");
      const wing = pickOther([tact.id], (a) => a.role === "MF" || a.role === "FW");
      const cap = pickOther([tact.id, wing.id], (a) => a.isCaptain);
      const core = [tact, wing, cap].filter((v, i, arr) => v && arr.findIndex((x) => x.id === v.id) === i);
      const formReason = targetForm === "3-5-2"
        ? `ganhar o meio-campo com cinco meias e não deixar ${opp} respirar na saída`
        : targetForm === "3-4-3"
        ? `pressionar a zaga de ${opp} lá em cima com três atacantes abertos`
        : targetForm === "4-3-3"
        ? `ter equilíbrio atrás e velocidade pelas pontas contra ${opp}`
        : `fechar duas linhas sólidas de quatro e sair no contra-ataque em dupla`;
      const msgs = [
        makeProcMsg(core, 0, `Professor, olhando pro jeito que ${opp} joga, o nosso ${curForm} pode sofrer espaço. Mudar pro ${targetForm} ia ajudar demais pra ${formReason}!`, "idea"),
        makeProcMsg(core, 1, `Concordo! Mesmo se alguém tiver que quebrar galho fora de posição no ${targetForm}, a gente se ajuda e perde só metade do entrosamento pra compensar.`, "hype")
      ];
      const choices = shuffleChoices([
        {
          label: `Mudar para ${targetForm} (menos desgaste improvisado) e abrir a prancheta!`,
          approachTag: `Formação ${targetForm}`,
          quality: "GREAT",
          tacticsPatch: { formation: targetForm },
          openFormationModal: true,
          coachLine: `Fechado, vamos com a ideia de vocês no ${targetForm} contra ${opp}! Vou abrir a escalação, e quem precisar atuar fora de posição vai se adaptar muito mais rápido.`,
          reactions: [
            makeProcMsg(core, 0, `Boa!! Com o ${targetForm} encaixado e o grupo fechado, o meio de ${opp} vai ficar sem saída.`, "hype"),
            makeProcMsg(core, 1, `Tô pronto já! Só ajustar os nomes na prancheta e partir pro campo.`, "hype")
          ]
        },
        {
          label: `Manter o ${curForm} por entrosamento, mas ajustar a movimentação pelas pontas`,
          approachTag: `Manter ${curForm}`,
          quality: "GOOD",
          tacticsPatch: { lane: "wings" },
          coachLine: `O grupo já conhece o ${curForm} de cor. Vamos manter o desenho e abrir mais pelas pontas pra quebrar a marcação.`,
          reactions: [
            makeProcMsg(core, 0, `Faz sentido também! Entrosamento conta muito em jogo apertado.`, "calm"),
            makeProcMsg(core, 1, `Show, corredor aberto pelas laterais comigo é só festa!`, "calm")
          ]
        }
      ]);
      return baseResult({
        id: "proc_formation_debate",
        category: "TATICA_RIVAL",
        categoryLabel: "Formação Tática",
        categoryIcon: "📐",
        badgeClass: "cat-tactic",
        title: `Ajuste para o ${targetForm}`,
        coreActors: core,
        messages: msgs,
        choices
      });
    }

    // 10. Resenha / duelo amistoso de técnicas (GK-aware e com artigo correto!)
    if (kind === "PROC_MOVE_SPAR") {
      const a0 = pickFairActor((a) => a.hasRealShMove || a.hasRealOfMove || a.hasRealDfMove || a.hasRealGkMove);
      const isA0Gk = a0.role === "GK";
      const a1 = isA0Gk
        ? pickOther([a0.id], (a) => a.role === "FW" || a.role === "MF")
        : pickOther([a0.id], (a) => a.role !== "GK");
      const a2 = pickOther([a0.id, a1.id], (a) => resolveInazumaPersona(a).voice === "CHILL_JOKER" || resolveInazumaPersona(a).voice === "REBEL_TROLL");
      const core = [a0, a1, a2].filter((v, i, arr) => v && arr.findIndex((x) => x.id === v.id) === i);
      const isGkDuel = a0.role === "GK" || a1.role === "GK";
      let msgs;
      if (isGkDuel) {
        const gkA = a0.role === "GK" ? a0 : a1;
        const fwA = a0.role === "GK" ? a1 : a0;
        const gkMoveArt = moveWithArticle(gkA.gkMove || gkA.sigMove);
        const shMoveArt = moveWithArticle(fwA.shMove || fwA.sigMove);
        const gkLine = `Bora ficar depois do treino batendo falta e chute de fora, ${shortFirstName(fwA)}? Quero testar ${gkMoveArt} contra ${shMoveArt}!`;
        const fwLine = `Fechou, ${shortFirstName(gkA)}. Vamos ver se ${gkMoveArt} segura quando eu caprichar no ângulo.`;
        msgs = [
          makeProcMsg(core, a0.id === gkA.id ? 0 : 1, gkLine, "banter"),
          makeProcMsg(core, a0.id === gkA.id ? 1 : 0, fwLine, "hype")
        ];
      } else {
        const d0 = describeActorMoveAction(a0, { oppName: opp });
        const d1 = describeActorMoveAction(a1, { oppName: opp });
        const sparOpener = pickVariant([
          `Bora apostar no treino de hoje, ${shortFirstName(a1)}? Quero ver se você aguenta o ritmo ${moveWithArticle(d0.move, "de")}!`,
          `Desafio relâmpago depois do aquecimento, ${shortFirstName(a1)}: se você passar ${moveWithArticle(d0.move, "de")}, eu pago o lanche!`,
          `Hoje eu tô a fim de testar ${moveWithArticle(d0.move)} em 1x1 contra você, ${shortFirstName(a1)}! Topa ou vai correr?`
        ]);
        msgs = [
          makeProcMsg(core, 0, sparOpener, "banter"),
          makeProcMsg(core, 1, `Fechou! ${d1.breakLine} Aposto o suco de depois do treino!`, "hype")
        ];
      }
      const choices = shuffleChoices([
        {
          label: "Incentivar o desafio saudável e marcar um mini-treino de duelos!",
          approachTag: "Competição Boa",
          quality: "GREAT",
          coachLine: `Gostei de ver essa fome de bola! Podem apostar o desafio no treino, só lembrem de levar essa pegada contra ${opp}.`,
          customEffects: { affPts: 18, xpAmt: 28, buffType: "MORALE_BOOST" },
          reactions: [
            makeProcMsg(core, 0, `Agora ficou oficial hein, ${shortFirstName(a1)}! Quero ver pagar a aposta depois.`, "hype"),
            makeProcMsg(core, 1, `Pode separar a carteira que hoje ninguém me segura no treino!`, "hype")
          ]
        },
        {
          label: "Elogiar o foco, mas pedir cuidado pra ninguém se machucar na dividida",
          approachTag: "Cuidado Físico",
          quality: "GOOD",
          coachLine: `Competitividade lá em cima é ótimo, só dosem a força na dividida pra chegarmos inteiros contra ${opp}.`,
          customEffects: { energyDelta: 3, affPts: 10 },
          reactions: [
            makeProcMsg(core, 0, `Combinado, professor! Vai ser só na técnica limpa.`, "calm")
          ]
        }
      ]);
      return baseResult({
        id: "proc_move_spar",
        category: "RESENHA",
        categoryLabel: isGkDuel ? "Duelo Gol × Ataque" : "Desafio no Treino",
        categoryIcon: "⚡",
        badgeClass: "cat-banter",
        title: `Duelo: ${shortFirstName(a0)} × ${shortFirstName(a1)}`,
        coreActors: core,
        messages: msgs,
        choices
      });
    }

    // 11. Sintonia Goleiro & Zaga
    if (kind === "PROC_GK_DF_SYNC") {
      const gk = pickFairActor((a) => a.role === "GK");
      const df = pickOther([gk.id], (a) => a.role === "DF");
      const cap = pickOther([gk.id, df.id], (a) => a.isCaptain);
      const core = [gk, df, cap].filter((v, i, arr) => v && arr.findIndex((x) => x.id === v.id) === i);
      const star = ctx.rivalStar?.name || `o camisa 10 de ${opp}`;
      const gkEm = moveWithArticle(gk.gkMove || gk.sigMove, "em");
      const dfCom = moveWithArticle(df.dfMove || df.sigMove, "com");
      const msgs = [
        makeProcMsg(core, 0, `${shortFirstName(df)}, hoje no coletivo repara no tempo da saída contra ${star}: se fechar o ângulo do chute cruzado eu pego ${gkEm}.`, "idea"),
        makeProcMsg(core, 1, `Fechado demais! Quando eles avançarem pelo meio eu já fecho o chute ${dfCom} pro seu lado.`, "calm")
      ];
      const choices = shuffleChoices([
        {
          label: `Travar marcação especial em cima de ${star} com linha mais compacta!`,
          approachTag: "Fechar a Área",
          quality: "GREAT",
          tacticsPatch: { markRival: true, posture: "defensive" },
          coachLine: `Comunicação perfeita lá atrás! Vamos colar a marcação em ${star} e dar segurança ${playerArt(gk, "para")} trabalhar tranquilo.`,
          customEffects: { affPts: 16, chemDelta: 2, buffType: "KEEPER_WALL_AURA" },
          reactions: [
            makeProcMsg(core, 0, `Valeu professor! Linha alinhada desse jeito não passa nada hoje.`, "hype"),
            makeProcMsg(core, 1, `Pode deixar o homem comigo que eu não desgrudo um minuto!`, "hype")
          ]
        },
        {
          label: `Manter marcação equilibrada sem perseguir um único jogador`,
          approachTag: "Por Setor",
          quality: "GOOD",
          tacticsPatch: { posture: "balanced", markRival: "CLEAR" },
          coachLine: `Bom papo lá atrás. Vamos defender por setor pra não abrir buraco pros outros atacantes deles.`,
          reactions: [
            makeProcMsg(core, 0, `Combinado, olho em todos os setores!`, "calm")
          ]
        }
      ]);
      return baseResult({
        id: "proc_gk_df_sync",
        category: "TATICA_RIVAL",
        categoryLabel: "Linha Defensiva",
        categoryIcon: "🛡️",
        badgeClass: "cat-tactic",
        title: `Paredão com ${shortFirstName(gk)}`,
        coreActors: core,
        messages: msgs,
        choices
      });
    }

    // 12. Plano contra estrela rival
    if (kind === "PROC_RIVAL_COUNTERPLAN") {
      const tact = pickFairActor((a) => resolveInazumaPersona(a).voice === "TACTICIAN" || a.role === "MF");
      const fw = pickOther([tact.id], (a) => a.role === "FW");
      const med = pickOther([tact.id, fw.id]);
      const core = [tact, fw, med].filter((v, i, arr) => v && arr.findIndex((x) => x.id === v.id) === i);
      const star = ctx.rivalStar?.name || `o craque de ${opp}`;
      const msgs = [
        makeProcMsg(core, 0, pickVariant([
          `Revendo o último jogo de ${opp}, quase toda jogada perigosa passa pelos pés de ${star}. Se cortarmos essa linha de passe, eles travam.`,
          `Assisti ao vídeo de ${opp} ontem à noite: ${star} é o motor do time. Travou a recepção dele, metade do ataque deles desaparece.`,
          `Se deixarmos ${star} receber de frente, ${opp} empurra a gente pra área. A chave é negar o primeiro passe.`,
          `Reparei num padrão claro de ${opp}: toda vez que recuperam a bola, já procuram ${star} no corredor central.`
        ]), "idea"),
        makeProcMsg(core, 1, pickVariant([
          `E quando recuperarmos a bola, dá pra sair rápido nas costas dos laterais deles que sobem muito!`,
          `Fechado! Assim que interceptar no meio eu já acelero no espaço que a zaga deixa aberta.`,
          `Eles adiantam demais a linha sem bola, uma enfiada rápida deixa a gente na cara do gol!`,
          `Boa leitura! Com ${star} desligado da jogada, o contra-ataque vai sair limpo!`
        ]), "hype")
      ];
      const choices = shuffleChoices([
        {
          label: "Pressionar forte na saída e explorar contra-ataques verticais!",
          approachTag: "Pressão & Ataque",
          quality: "GREAT",
          tacticsPatch: { style: "vertical", intensity: "high" },
          coachLine: `Leitura cirúrgica! Vamos apertar a saída de ${opp} e acelerar na vertical assim que roubar a bola.`,
          reactions: [
            makeProcMsg(core, 0, `Excelente! A transição rápida vai desmontar o meio deles.`, "hype"),
            makeProcMsg(core, 1, `Só manda em profundidade que eu disparo na frente!`, "hype")
          ]
        },
        {
          label: "Trocar passes com calma pra cansar a marcação de " + opp,
          approachTag: "Controle de Bola",
          quality: "GOOD",
          tacticsPatch: { style: "possession", intensity: "medium" },
          coachLine: `Sem pressa: vamos girar a bola com paciência e fazer ${opp} correr atrás da gente.`,
          reactions: [
            makeProcMsg(core, 0, `Ótimo controle de risco, professor. A gente manda no ritmo assim.`, "calm")
          ]
        }
      ]);
      return baseResult({
        id: "proc_rival_counter",
        category: "TATICA_RIVAL",
        categoryLabel: "Leitura Rival",
        categoryIcon: "📋",
        badgeClass: "cat-tactic",
        title: `Plano vs ${opp}`,
        coreActors: core,
        messages: msgs,
        choices
      });
    }

    // 13. NOVO: Reencontro com ex-escola ou velhos companheiros da mesma escola!
    if (kind === "PROC_EX_CLUB_REUNION") {
      if (exClubActor) {
        const buddy = pickOther([exClubActor.id], (a) => a.isCaptain || a.role === "MF");
        const tact = pickOther([exClubActor.id, buddy.id]);
        const core = [exClubActor, buddy, tact].filter((v, i, arr) => v && arr.findIndex((x) => x.id === v.id) === i);
        const star = ctx.rivalStar?.name || `os caras de ${opp}`;
        const msgs = [
          makeProcMsg(core, 0, `Jogar contra ${opp} vai ser estranho demais... passei anos treinando lá e conheço cada atalho do jogo de ${star}.`, "idea"),
          makeProcMsg(core, 1, `Sério mesmo?! Então já entrega o mapa das jogadas ensaiadas deles antes do apito!`, "hype"),
          ...(core[2] ? [makeProcMsg(core, 2, `Se você conhece o tempo de reação do goleiro e dos zagueiros deles, vale ouro agora!`, "calm")] : [])
        ];
        const choices = shuffleChoices([
          {
            label: `Usar a leitura de ${shortFirstName(exClubActor)} para montar uma emboscada tática contra ${opp}!`,
            approachTag: "Raio-X do Rival",
            quality: "GREAT",
            tacticsPatch: { aceActorIdx: 0 },
            coachLine: `Agora você defende o ${teamName}, ${shortFirstName(exClubActor)}! Usa tudo que sabe sobre ${opp} pra guiar nosso ataque!`,
            customEffects: { affPts: 18, chemDelta: 2, buffType: "RIVAL_READ", respectDelta: 1 },
            reactions: [
              makeProcMsg(core, 0, `Pode deixar! Eu sei exatamente onde o goleiro deles costuma soltar rebote.`, "hype"),
              makeProcMsg(core, 1, `Informação privilegiada antes da decisão! Agora ${opp} tá em maus lençóis!`, "hype")
            ]
          },
          {
            label: `Agradecer as dicas, mas manter o foco no nosso próprio estilo de jogo`,
            approachTag: "Jogo Limpo",
            quality: "GOOD",
            coachLine: `Sem pressão emocional contra ex-companheiros, ${shortFirstName(exClubActor)}. Confia no que construímos no ${teamName}!`,
            customEffects: { affPts: 14, energyDelta: 3 },
            reactions: [
              makeProcMsg(core, 0, `Valeu, professor. Vai ser bonito mostrar em campo o quanto evoluí aqui.`, "calm")
            ]
          }
        ]);
        return baseResult({
          id: "proc_ex_club_reunion",
          category: "TATICA_RIVAL",
          categoryLabel: "Reencontro",
          categoryIcon: "🏫",
          badgeClass: "cat-tactic",
          title: `Ex-Clube: ${shortFirstName(exClubActor)}`,
          coreActors: core,
          messages: msgs,
          choices
        });
      }
      if (sharedSchoolPair) {
        const [s0, s1] = sharedSchoolPair;
        const med = pickOther([s0.id, s1.id]);
        const core = [s0, s1, med].filter((v, i, arr) => v && arr.findIndex((x) => x.id === v.id) === i);
        const origTeam = s0.teamName || "nossa antiga escola";
        const msgs = [
          makeProcMsg(core, 0, `Lembra quando a gente treinava aquele passe de primeira lá no ${origTeam}, ${shortFirstName(s1)}? Até hoje o timing bate de olhos fechados.`, "praise"),
          makeProcMsg(core, 1, `Demais! Agora juntando aquilo com o ritmo do ${teamName}, vai dar trabalho dobrado pra ${opp}!`, "hype")
        ];
        const choices = shuffleChoices([
          {
            label: "Liberar os ex-companheiros para liderarem uma jogada combinada no treino!",
            approachTag: "Combo Clássico",
            quality: "GREAT",
            coachLine: `Química que vem de longe não se desperdiça! Quero ver vocês puxando essa memória do ${origTeam} contra ${opp}!`,
            customEffects: { affPts: 20, chemDelta: 2, grantCoopAttempt: true, buffType: "COOP_SYNC" },
            reactions: [
              makeProcMsg(core, 0, `Pode contar com a gente, professor! Tá no sangue já.`, "hype"),
              makeProcMsg(core, 1, `Bora mostrar pra turma inteira como funcionava nossa dupla!`, "hype")
            ]
          },
          {
            label: "Pedir pra espalharem essa sintonia pro resto do elenco no coletivo",
            approachTag: "Integrar Grupo",
            quality: "GOOD",
            coachLine: `Ensinem esse atalho de passe pros outros setores também, assim o ${teamName} inteiro sobe de nível!`,
            customEffects: { affPts: 14, pwrDelta: 6 },
            reactions: [
              makeProcMsg(core, 0, `Boa ideia! Já já todo mundo aqui tá no mesmo ritmo.`, "calm")
            ]
          }
        ]);
        return baseResult({
          id: "proc_ex_school_bond",
          category: "ELOGIO",
          categoryLabel: "Velha Dupla",
          categoryIcon: "🤝",
          badgeClass: "cat-chem",
          title: `Conexão ${origTeam}`,
          coreActors: core,
          messages: msgs,
          choices
        });
      }
    }

    // 14. NOVO: Vantagem Elemental Real contra o Goleiro Rival
    if (kind === "PROC_ELEMENTAL_MATCHUP" && elemEdgeActor && oppGkElem) {
      const a0 = elemEdgeActor;
      const partner = pickOther([a0.id], (a) => a.role === "MF" || a.role === "FW");
      const cap = pickOther([a0.id, partner.id], (a) => a.isCaptain);
      const core = [a0, partner, cap].filter((v, i, arr) => v && arr.findIndex((x) => x.id === v.id) === i);
      const mvArt = moveWithArticle(a0.shMove || a0.sigMove);
      const msgs = [
        makeProcMsg(core, 0, `Repararam no goleiro de ${opp}? Elemento ${oppGkElem}... pra minha afinidade de ${a0.element}, isso é um convite aberto pra testar ${mvArt}!`, "idea"),
        makeProcMsg(core, 1, `Real!! Quando a bola cair na sua área com vantagem de ${a0.element} contra ${oppGkElem}, a chance de furar o bloqueio dispara!`, "hype")
      ];
      const choices = shuffleChoices([
        {
          label: `Centralizar as finalizações em ${shortFirstName(a0)} (${a0.element} vs ${oppGkElem})!`,
          approachTag: "Vantagem Elemental",
          quality: "GREAT",
          tacticsPatch: a0.role !== "GK" ? { aceActorIdx: 0, style: "vertical" } : { style: "vertical" },
          coachLine: `Olho clínico! Contra goleiro ${oppGkElem}, cada bola limpa pro ${shortFirstName(a0)} vale ouro!`,
          customEffects: { affPts: 14, buffType: "ELEMENTAL_EDGE" },
          reactions: [
            makeProcMsg(core, 0, `Só deixar chegar limpa na entrada da área que ${mvArt} resolve!`, "hype"),
            makeProcMsg(core, 1, `Já sei exatamente pra quem vou enfiar a bola na área!`, "hype")
          ]
        },
        {
          label: "Explorar essa vantagem, mas variar as opções pra não ficar previsível",
          approachTag: "Ataque Variado",
          quality: "GOOD",
          tacticsPatch: { lane: "balanced" },
          coachLine: `Boa arma sim, só não forcem toda bola num lado só senão ${opp} dobra a marcação.`,
          customEffects: { affPts: 10, chemDelta: 2 },
          reactions: [
            makeProcMsg(core, 0, `Verdade, professor. Se marcarem dobrado em mim, sobra pro lado oposto.`, "calm")
          ]
        }
      ]);
      return baseResult({
        id: "proc_elemental_edge",
        category: "TATICA_RIVAL",
        categoryLabel: "Leitura Elemental",
        categoryIcon: "⚡",
        badgeClass: "cat-tactic",
        title: `${a0.element} vs Goleiro ${oppGkElem}`,
        coreActors: core,
        messages: msgs,
        choices
      });
    }

    // 15. NOVO: Pressão na Braçadeira de Capitão / Liderança
    if (kind === "PROC_CAPTAINCY_PRESSURE") {
      const cap = actors.find((a) => a.isCaptain) || pickFairActor((a) => resolveInazumaPersona(a).voice === "CAPTAIN_FIRE");
      const vice = pickOther([cap.id], (a) => resolveInazumaPersona(a).voice === "TACTICIAN" || resolveInazumaPersona(a).voice === "STOIC_WALL" || a.ovr >= 85);
      const third = pickOther([cap.id, vice.id]);
      const core = [cap, vice, third].filter((v, i, arr) => v && arr.findIndex((x) => x.id === v.id) === i);
      const msgs = [
        makeProcMsg(core, 0, `Vou ser sincero com o grupo: carregar a braçadeira contra ${opp} em ${stageName} pesa bastante... às vezes fico me cobrando se tô cobrando certo.`, "tense"),
        makeProcMsg(core, 1, `Você segura essa bronca todo jogo, ${shortFirstName(cap)}. Mas se precisar dividir a voz dentro de campo, tô aqui do teu lado.`, "calm")
      ];
      const choices = shuffleChoices([
        {
          label: `Reafirmar confiança total em ${shortFirstName(cap)} como nosso capitão!`,
          approachTag: "Banco o Capitão",
          quality: "GREAT",
          coachLine: `A braçadeira é tua porque o elenco confia no teu coração, ${shortFirstName(cap)}! Lidera o ${teamName} sem medo contra ${opp}!`,
          customEffects: { affPts: 20, chemDelta: 2, respectDelta: 3, buffType: "MORALE_BOOST" },
          reactions: [
            makeProcMsg(core, 0, `Obrigado pela confiança, professor!! Não vou deixar esse grupo cair nunca!`, "hype"),
            makeProcMsg(core, 1, `Capitão fechado e todo mundo junto atrás!`, "hype")
          ]
        },
        {
          label: `Dividir a comunicação: ${shortFirstName(cap)} puxa a garra e ${shortFirstName(vice)} organiza os setores`,
          approachTag: "Liderança Dupla",
          quality: "GOOD",
          coachLine: `Capitão não precisa carregar tudo sozinho! ${shortFirstName(cap)} incendeia o time e ${shortFirstName(vice)} orienta a marcação!`,
          customEffects: { affPts: 16, chemDelta: 3 },
          reactions: [
            makeProcMsg(core, 0, `Aliviou muito ouvir isso, ${shortFirstName(vice)}. Vamos dividir o campo!`, "calm"),
            makeProcMsg(core, 1, `Conta comigo pra segurar a organização lá dentro!`, "calm")
          ]
        },
        {
          label: `Passar a braçadeira para ${shortFirstName(vice)} tirar o peso das costas de ${shortFirstName(cap)}`,
          approachTag: "Trocar Capitão",
          quality: "TRADEOFF",
          tacticsPatch: { captainActorIdx: 1 },
          coachLine: `Às vezes ficar livre pra jogar seu melhor futebol ajuda mais o time. Vamos testar ${shortFirstName(vice)} com a faixa contra ${opp}.`,
          customEffects: { respectDelta: -1, pwrDelta: 6, buffType: "RIVALRY_SPARK", note: "Novo capitão escolhido para aliviar pressão" },
          reactions: [
            makeProcMsg(core, 1, `Assumo essa responsabilidade de frente. Vamos organizar o ${teamName}.`, "normal"),
            makeProcMsg(core, 0, `Se for pro time render mais leve... vou correr o dobro sem a faixa mesmo.`, "tense")
          ]
        }
      ]);
      return baseResult({
        id: "proc_captaincy_pressure",
        category: "ELOGIO",
        categoryLabel: "Liderança",
        categoryIcon: "🏅",
        badgeClass: "cat-chem",
        title: `Peso da Braçadeira`,
        coreActors: core,
        messages: msgs,
        choices
      });
    }

    // 16. NOVO: Laboratório de Tabela e Entrosamento (chance real de técnica combinada!)
    if (kind === "PROC_CHEMISTRY_DUO_LAB") {
      const a0 = pickFairActor((a) => a.role === "MF" || a.role === "FW");
      const a1 = pickOther([a0.id], (a) => a.role === "FW" || a.role === "MF");
      const a2 = pickOther([a0.id, a1.id]);
      const core = [a0, a1, a2].filter((v, i, arr) => v && arr.findIndex((x) => x.id === v.id) === i);
      const msgs = [
        makeProcMsg(core, 0, `Ei ${shortFirstName(a1)}, percebi um padrão legal no coletivo: se eu atrair dois zagueiros de ${opp} e soltar de primeira nas costas, você sai cara a cara!`, "idea"),
        makeProcMsg(core, 1, `Se a gente acertar essa tabela em velocidade máxima hoje, dá até pra nascer uma jogada combinada nossa!`, "hype")
      ];
      const choices = shuffleChoices([
        {
          label: "Liberar sessão extra no campo pros dois lapidarem a jogada combinada!",
          approachTag: "Laboratório Co-op",
          quality: "GREAT",
          tacticsPatch: { style: "possession" },
          coachLine: `Adoro iniciativa de campo! Testem essa tabela até sair automática, pode virar nossa arma secreta contra ${opp}!`,
          customEffects: { affPts: 22, xpAmt: 24, grantCoopAttempt: true, buffType: "COOP_SYNC" },
          reactions: [
            makeProcMsg(core, 0, `Bora pro campo agora mesmo, ${shortFirstName(a1)}! Vamos acertar esse último toque!`, "hype"),
            makeProcMsg(core, 1, `Quero ver a zaga de ${opp} entender quando essa bola passar!`, "hype")
          ]
        },
        {
          label: "Trabalhar a troca de passes sem forçar risco de desgaste",
          approachTag: "Ritmo Controlado",
          quality: "GOOD",
          coachLine: `Treinem o timing sem forçar demais as pernas, amanhã o simples bem feito resolve!`,
          customEffects: { affPts: 14, energyDelta: 3 },
          reactions: [
            makeProcMsg(core, 0, `Certo, professor! Foco no toque limpo.`, "calm")
          ]
        }
      ]);
      return baseResult({
        id: "proc_chem_duo_lab",
        category: "CRIAR_TECNICA",
        categoryLabel: "Sintonia de Ataque",
        categoryIcon: "⚡",
        badgeClass: "cat-tech",
        title: `Tabela: ${shortFirstName(a0)} & ${shortFirstName(a1)}`,
        coreActors: core,
        messages: msgs,
        choices
      });
    }

    // 17. NOVO: Clima de Mata-Mata / Fase do Torneio
    if (kind === "PROC_TOURNAMENT_FEVER") {
      const a0 = pickFairActor((a) => a.isCaptain || resolveInazumaPersona(a).voice === "HOTHEAD" || resolveInazumaPersona(a).voice === "CAPTAIN_FIRE");
      const a1 = pickOther([a0.id], (a) => resolveInazumaPersona(a).voice === "TACTICIAN" || resolveInazumaPersona(a).voice === "STOIC_WALL");
      const a2 = pickOther([a0.id, a1.id]);
      const core = [a0, a1, a2].filter((v, i, arr) => v && arr.findIndex((x) => x.id === v.id) === i);
      const isFinalish = /final|semi/i.test(stageName);
      const msgs = [
        makeProcMsg(core, 0, isFinalish
          ? `Chegamos em ${stageName}!! Um erro contra ${opp} agora e acabou... dá até frio na barriga só de olhar a chave!`
          : `Clima de ${stageName} bateu pesado hoje no ônibus! Todo mundo sabe que contra ${opp} é vencer ou ir pra casa.`, "tense"),
        makeProcMsg(core, 1, `O segredo em ${stageName} é não deixar a ansiedade apressar o passe nos primeiros dez minutos.`, "calm")
      ];
      const choices = shuffleChoices([
        {
          label: `Entrar em ${stageName} com postura ofensiva total para sufocar ${opp} logo no início!`,
          approachTag: "Fogo no Mata-Mata",
          quality: "TRADEOFF",
          tacticsPatch: { posture: "offensive", intensity: "high" },
          coachLine: `Quem quer taça em ${stageName} não espera o adversário gostar do jogo! Vamos sufocar ${opp} desde o primeiro segundo!`,
          customEffects: { affPts: 12, pwrDelta: 8, energyDelta: -4, buffType: "BLOOD_FOCUS", note: "Pressão inicial máxima no mata-mata" },
          reactions: [
            makeProcMsg(core, 0, `Agora sim!! Vambora atropelar desde o apito!`, "hype"),
            makeProcMsg(core, 1, `Cuidado só com a volta atrás se não sair gol cedo.`, "tense")
          ]
        },
        {
          label: "Manter postura equilibrada e controlar os nervos com cabeça fria!",
          approachTag: "Controle Emocional",
          quality: "GREAT",
          tacticsPatch: { posture: "balanced", intensity: "medium" },
          coachLine: `Pressão de ${stageName} se vence com inteligência. Respirem fundo e joguem o futebol que trouxe o ${teamName} até aqui!`,
          customEffects: { affPts: 16, chemDelta: 3, respectDelta: 2, buffType: "RIVAL_READ" },
          reactions: [
            makeProcMsg(core, 1, `Leitura madura de treinador campeão!`, "calm"),
            makeProcMsg(core, 0, `Respirando fundo... vamo com calma mas sem tirar o pé!`, "calm")
          ]
        }
      ]);
      return baseResult({
        id: "proc_tournament_fever",
        category: "TATICA_RIVAL",
        categoryLabel: stageName,
        categoryIcon: "🏆",
        badgeClass: "cat-tactic",
        title: `Clima de ${stageName}`,
        coreActors: core,
        messages: msgs,
        choices
      });
    }

    // 18. NOVO: Jogada Ensaiada de Escanteio / Bola Parada
    if (kind === "PROC_SET_PIECE_CHOREOGRAPHY") {
      const df = pickFairActor((a) => a.role === "DF");
      const mf = pickOther([df.id], (a) => a.role === "MF");
      const fw = pickOther([df.id, mf.id], (a) => a.role === "FW");
      const core = [mf, df, fw].filter((v, i, arr) => v && arr.findIndex((x) => x.id === v.id) === i);
      const msgs = [
        makeProcMsg(core, 0, `Tava desenhando aqui: contra ${opp}, se eu bater a falta ou escanteio fechado no primeiro pau, ${shortFirstName(df)} desvia e ${shortFirstName(fw)} fecha livre atrás!`, "idea"),
        makeProcMsg(core, 1, `Pior que na hora de bola parada eles costumam olhar só pro centroavante! Eu entro fácil de surpresa pelo alto.`, "hype")
      ];
      const choices = shuffleChoices([
        {
          label: "Treinar o cruzamento pelas pontas e ensaiar o desvio no primeiro pau!",
          approachTag: "Bola Parada Ensaiada",
          quality: "GREAT",
          tacticsPatch: { lane: "wings" },
          coachLine: `Jogo duro muitas vezes se decide numa bola parada! Caprichem nesse ensaio de escanteio pra castigar ${opp}!`,
          customEffects: { affPts: 16, pwrDelta: 7, buffType: "FIRST_HALF_BLITZ" },
          reactions: [
            makeProcMsg(core, 0, `Já tô separando as bolas no canto do campo pra gente repetir dez vezes!`, "hype"),
            makeProcMsg(core, 1, `Na primeira que pingar lá dentro eu subo no terceiro andar!`, "hype")
          ]
        },
        {
          label: "Variar com cobrança curta pra segurar posse e não expor contra-ataque",
          approachTag: "Cobrança Curta",
          quality: "GOOD",
          tacticsPatch: { style: "possession" },
          coachLine: `Escanteio curto mantém a posse e evita contra-ataque mortal se ${opp} afastar!`,
          customEffects: { affPts: 12, chemDelta: 2 },
          reactions: [
            makeProcMsg(core, 0, `Seguro demais, dá pra confundir a marcação deles assim também!`, "calm")
          ]
        }
      ]);
      return baseResult({
        id: "proc_set_piece",
        category: "TATICA_RIVAL",
        categoryLabel: "Bola Parada",
        categoryIcon: "🚩",
        badgeClass: "cat-tactic",
        title: `Ensaio de Bola Parada`,
        coreActors: core,
        messages: msgs,
        choices
      });
    }

    // 19. NOVO: Gestão de Fôlego e Rotação de Ritmo
    if (kind === "PROC_BENCH_FATIGUE_ROTATION") {
      const spk = pickFairActor((a) => resolveInazumaPersona(a).voice === "SPEED_SPARK" || a.role === "MF");
      const wall = pickOther([spk.id], (a) => resolveInazumaPersona(a).voice === "STOIC_WALL" || a.role === "DF");
      const med = pickOther([spk.id, wall.id]);
      const core = [spk, wall, med].filter((v, i, arr) => v && arr.findIndex((x) => x.id === v.id) === i);
      const lowEnergy = teamEnergy < 70;
      const msgs = [
        makeProcMsg(core, 0, lowEnergy
          ? `Vou mandar a real: com as pernas já pesando no elenco, sair correndo feito louco contra ${opp} pode quebrar todo mundo aos 60'!`
          : `Mesmo com o grupo bem fisicamente agora, ${opp} costuma acelerar muito no segundo tempo. A gente aperta tudo no início ou dosa?`, "tense"),
        makeProcMsg(core, 1, `Se cansarmos cedo demais, a recomposição atrás abre buraco fácil. O ritmo do técnico vai fazer toda diferença.`, "calm")
      ];
      const choices = shuffleChoices([
        {
          label: "Dosar o esforço em ritmo cadenciado e guardar fôlego para decidir no final!",
          approachTag: "Poupar Fôlego",
          quality: lowEnergy ? "GREAT" : "GOOD",
          tacticsPatch: { intensity: "low" },
          coachLine: `Inteligência física ganha campeonato! Cadência controlada na bola e pulmão sobrando quando ${opp} cansar!`,
          customEffects: { energyDelta: 6, chemDelta: 2, affPts: 12 },
          reactions: [
            makeProcMsg(core, 0, `Respiro aliviado aqui! No finalzinho a gente ainda vai ter arranque sobrando.`, "calm"),
            makeProcMsg(core, 1, `Linha descansada fecha qualquer espaço atrás.`, "calm")
          ]
        },
        {
          label: "Botar intensidade máxima desde o início mesmo gastando mais energia!",
          approachTag: "Blitz Física",
          quality: "TRADEOFF",
          tacticsPatch: { intensity: "high" },
          coachLine: `Não vim segurar empate! Quero intensidade alta em cima de ${opp} até matar o jogo!`,
          customEffects: { pwrDelta: 8, energyDelta: -4, buffType: "BLOOD_FOCUS", note: "Esforço alto aumenta desgaste físico" },
          reactions: [
            makeProcMsg(core, 0, `Beleza! Se é pra correr no limite, eu topo o desafio!`, "hype"),
            makeProcMsg(core, 1, `Vou hidratar dobrado hoje pra aguentar o segundo tempo.`, "tense")
          ]
        }
      ]);
      return baseResult({
        id: "proc_fatigue_rotation",
        category: "TATICA_RIVAL",
        categoryLabel: "Ritmo Físico",
        categoryIcon: "🔋",
        badgeClass: "cat-tactic",
        title: `Ritmo vs ${opp}`,
        coreActors: core,
        messages: msgs,
        choices
      });
    }

    // 20. NOVO: Provocação do Craque Rival antes da partida
    if (kind === "PROC_RIVAL_TRASH_TALK") {
      const hot = pickFairActor((a) => resolveInazumaPersona(a).voice === "HOTHEAD" || resolveInazumaPersona(a).voice === "REBEL_TROLL" || a.role === "FW");
      const tact = pickOther([hot.id], (a) => resolveInazumaPersona(a).voice === "TACTICIAN" || resolveInazumaPersona(a).voice === "COLD_ACE");
      const cap = pickOther([hot.id, tact.id], (a) => a.isCaptain);
      const core = [hot, tact, cap].filter((v, i, arr) => v && arr.findIndex((x) => x.id === v.id) === i);
      const star = ctx.rivalStar?.name || `o craque de ${opp}`;
      const msgs = [
        makeProcMsg(core, 0, pickVariant([
          `Viram a entrevista de ${star} hoje?! Falou que o ${teamName} só chegou até aqui na sorte e que passa fácil pela gente!!`,
          `Não acredito no que ${star} soltou pra imprensa! Disse que o nosso estilo é previsível e que o jogo já tá resolvido!`,
          `Olha o recado que ${star} deixou falando do ${teamName}: prometeu placar largo antes mesmo da bola rolar!!`,
          `A coletiva de ${star} só falou bobagem! Provocou o elenco inteiro dizendo que a gente não aguenta a pressão!`
        ]), "tense"),
        makeProcMsg(core, 1, pickVariant([
          `Ele falou isso justamente pra fazer a gente perder a cabeça e correr errado amanhã. Não caiam na pilha fácil.`,
          `Provocação antes do apito é truque velho. Quem responde de verdade é o placar.`,
          `Deixa ${star} falar pro microfone. Em campo ele vai ter que mostrar se sustenta esse discurso.`,
          `Respirar fundo e usar isso como combustível. Sem perder o controle na hora de dividir.`
        ]), "calm")
      ];
      const choices = shuffleChoices([
        {
          label: "Responder em campo: transformar a raiva em pressão agressiva e sede de vitória!",
          approachTag: "Resposta em Campo",
          quality: "GREAT",
          tacticsPatch: { intensity: "high", posture: "offensive" },
          coachLine: `Não respondam no microfone, deixem o placar responder no campo contra ${star} e ${opp}!`,
          customEffects: { affPts: 16, buffType: "BLOOD_FOCUS", respectDelta: 2 },
          reactions: [
            makeProcMsg(core, 0, `Agora sim!! Quando soar o apito ele vai engolir cada palavra!`, "hype"),
            makeProcMsg(core, 1, `Raiva canalizada no jogo certo faz estrago.`, "hype")
          ]
        },
        {
          label: "Ignorar totalmente o barulho externo e travar a mente no nosso plano tático!",
          approachTag: "Mente Blindada",
          quality: "GOOD",
          tacticsPatch: { style: "possession" },
          coachLine: `Falatório de fora não faz gol! Cabeça fria, marcação inteligente e futebol limpo contra ${opp}.`,
          customEffects: { chemDelta: 3, affPts: 12, buffType: "RIVAL_READ" },
          reactions: [
            makeProcMsg(core, 1, `Exatamente. Controle frio desmonta qualquer provocação.`, "calm"),
            makeProcMsg(core, 0, `Beleza... vou guardar minha resposta só pro placar final.`, "calm")
          ]
        }
      ]);
      return baseResult({
        id: "proc_rival_trash_talk",
        category: "RAIVA",
        categoryLabel: "Provocação Rival",
        categoryIcon: "🔥",
        badgeClass: "cat-tension",
        title: `Recado de ${star}`,
        coreActors: core,
        messages: msgs,
        choices
      });
    }

    // 20b. Intriga / Comparação de Equipamentos na Cidade
    if (kind === "PROC_ITEM_ENVY") {
      const envied =
        actors.find((a) => (Array.isArray(a.equipTitles) && a.equipTitles.length > 0) || Boolean(a.equipTitle)) ||
        pickFairActor();
      const envious =
        pickOther([envied.id], (a) => (!a.equipTitles || a.equipTitles.length === 0) && !a.equipTitle) ||
        pickOther([envied.id]);
      const peacemaker = pickOther([envied.id, envious.id], (a) => resolveInazumaPersona(a).voice !== "COLD_ACE");
      const core = [envious, envied, peacemaker].filter((v, i, arr) => v && arr.findIndex((x) => x.id === v.id) === i);
      if (core.length < 2) return null;
      const itemTitle = (envied.equipTitles && envied.equipTitles[0]) || envied.equipTitle || "as chuteiras especiais da loja";
      const msgs = [
        makeProcMsg(core, 0, `Nada contra você, ${shortFirstName(envied)}, mas todo mundo viu ${itemTitle} indo direto pro teu armário enquanto eu sigo com o básico.`, "tense"),
        makeProcMsg(core, 1, `Eu nem pedi tratamento diferente, ${shortFirstName(envious)}. Só vesti o que o técnico separou pro jogo contra ${opp}.`, "calm"),
        ...(core[2] ? [makeProcMsg(core, 2, `Gente, comparar equipamento agora só divide o grupo. Professor, resolve isso antes do treino.`, "tense", { quote: { speakerName: core[0].name, text: itemTitle } })] : [])
      ];
      const choices = shuffleChoices([
        {
          label: `Garantir que a próxima parada nas Lojas de Inazuma prioriza ${shortFirstName(envious)}!`,
          approachTag: "Equilibrar Lojas / +Moral",
          quality: "GREAT",
          coachLine: `Anotado, ${shortFirstName(envious)}. Na próxima ida às Lojas de Inazuma você passa na frente pra equipar o time de igual pra igual.`,
          customEffects: { affPts: 14, respectDelta: 3, indivRespectDelta: 4, xpAmt: 25, buffType: "MORALE_BOOST" },
          reactions: [
            makeProcMsg(core, 0, `Assim sim, professor! Agora entro bem mais leve pra buscar a titularidade contra ${opp}.`, "hype"),
            makeProcMsg(core, 1, `Fechado demais, quanto mais gente equipada aqui, mais forte o time fica.`, "praise")
          ]
        },
        {
          label: `Explicar que ${itemTitle} fortalece o setor inteiro e cobrar resposta em campo.`,
          approachTag: "+União / +Foco",
          quality: "GOOD",
          coachLine: `Cada item equipado fortalece o conjunto todo, inclusive quem dá cobertura no setor. Quero todo mundo focado no jogo!`,
          customEffects: { chemDelta: 2, pwrDelta: 8, affPts: 10, respectDelta: 1 },
          reactions: [
            makeProcMsg(core, 1, `Verdade, quando o setor sobe de patamar o grupo inteiro ganha confiança.`, "calm"),
            makeProcMsg(core, 0, `Entendido, professor. Vou fazer por merecer o próximo equipamento em campo.`, "calm")
          ]
        },
        {
          label: `Dizer que quem reclama pouco antes do jogo ainda precisa provar mais em campo.`,
          approachTag: "-Clima / Abre Trama nas Lojas",
          quality: "POOR",
          coachLine: `Equipamento se conquista nos 90 minutos contra ${opp}, não cobrando no grupo.`,
          customEffects: {
            affPts: -6,
            respectDelta: -3,
            indivRespectDelta: -5,
            indivRespectIdxs: [0],
            setArc: "TRETA_ABERTA",
            cityPlotLoc: "town",
            note: `Atrito por ${itemTitle} (resolver nas Lojas de Inazuma)`
          },
          reactions: [
            makeProcMsg(core, 0, `Beleza... então vou ficar quieto no meu canto e resolver tudo sozinho.`, "toxic"),
            ...(core[2] ? [makeProcMsg(core, 2, `Pesou o clima... isso ainda vai dar conversa lá nas Lojas de Inazuma.`, "tense")] : [])
          ]
        }
      ]);
      return baseResult({
        id: "proc_item_envy",
        category: "RAIVA",
        categoryLabel: "Clima & Itens",
        categoryIcon: "🛍️",
        badgeClass: "cat-tension",
        title: `Disputa por ${itemTitle}`,
        coreActors: core,
        messages: msgs,
        choices
      });
    }

    // 20c. Plano de Combo / Pedido de Equipamento na Loja
    if (kind === "PROC_ITEM_WISHLIST") {
      const ownedSet = new Set(actors.flatMap((a) => (Array.isArray(a.equipIds) ? a.equipIds : [])));
      let wish = null;
      if (ownedSet.has("glove_legend") && !ownedSet.has("shoes_legend")) {
        wish = { itemTitle: "Chuteiras Lendárias", targetRoles: ["FW", "MF"], combo: "Combo Lendário" };
      } else if (ownedSet.has("shoes_legend") && !ownedSet.has("glove_legend")) {
        wish = { itemTitle: "Luvas Lendárias", targetRoles: ["GK"], combo: "Combo Lendário" };
      } else if (ownedSet.has("tactical_visor") && !ownedSet.has("captain_armband")) {
        wish = { itemTitle: "Braçadeira Dourada do Capitão", targetRoles: ["MF", "DF"], combo: "Cérebro do Time" };
      } else if (ownedSet.has("captain_armband") && !ownedSet.has("tactical_visor")) {
        wish = { itemTitle: "Óculos Táticos do Estrategista", targetRoles: ["MF", "DF"], combo: "Cérebro do Time" };
      } else if (ownedSet.has("raimon_keeper_gloves") && !ownedSet.has("spike_block")) {
        wish = { itemTitle: "Travas de Bloqueio", targetRoles: ["DF"], combo: "Guardião da Torre" };
      } else if (ownedSet.has("misanga_friend") && !ownedSet.has("lucky_amulet")) {
        wish = { itemTitle: "Talismã da Fortuna de Inazuma", targetRoles: ["MF", "FW", "DF"], combo: "Vínculo Inazuma" };
      } else {
        const defaultWishes = [
          { itemTitle: "Óculos Táticos do Estrategista", targetRoles: ["MF", "DF"], combo: "Cérebro do Time" },
          { itemTitle: "Luvas da Torre de Aço", targetRoles: ["GK"], combo: "Guardião da Torre" },
          { itemTitle: "Amuleto da Incorporação", targetRoles: ["FW", "MF", "DF"], combo: "Guardião da Torre" },
          { itemTitle: "Talismã da Fortuna de Inazuma", targetRoles: ["MF", "FW"], combo: "Vínculo Inazuma" }
        ];
        wish = defaultWishes[Math.floor(Math.random() * defaultWishes.length)];
      }
      const requester = pickFairActor((a) => wish.targetRoles.includes(a.role)) || pickFairActor();
      const tact = pickOther([requester.id], (a) => resolveInazumaPersona(a).voice === "TACTICIAN" || a.role === "MF");
      const third = pickOther([requester.id, tact.id]);
      const core = [requester, tact, third].filter((v, i, arr) => v && arr.findIndex((x) => x.id === v.id) === i);
      if (core.length < 2) return null;
      const msgs = [
        makeProcMsg(core, 0, `Professor, passei pela vitrine das Lojas de Inazuma e vi ${wish.itemTitle}. Se encaixar no nosso setor, deixa o time ainda mais forte!`, "idea"),
        makeProcMsg(core, 1, `Também reparei nisso, com esse tipo de ajuste o nosso entrosamento contra ${opp} sobe rápido nos duelos.`, "praise"),
        ...(core[2] ? [makeProcMsg(core, 2, `Vale a pena guardar uma visita na cidade só pra buscar isso.`, "calm")] : [])
      ];
      const choices = shuffleChoices([
        {
          label: `Mirar ${wish.itemTitle} nas Lojas e já ensaiar a conexão do setor hoje!`,
          approachTag: `Plano ${wish.combo}`,
          quality: "GREAT",
          coachLine: `Gostei da visão de elenco, ${shortFirstName(requester)}. Vamos buscar ${wish.itemTitle} e já sincronizar vocês em campo!`,
          customEffects: { affPts: 18, xpAmt: 24, chemDelta: 2, buffType: "COOP_SYNC" },
          reactions: [
            makeProcMsg(core, 0, `Fechado! Quando pintar nas Lojas de Inazuma a gente já sabe quem equipa.`, "hype"),
            makeProcMsg(core, 1, `Com o setor bem equipado o time ganha outro padrão contra ${opp}.`, "praise")
          ]
        },
        {
          label: `Focar primeiro na preparação tática para ${opp} e avaliar a compra depois.`,
          approachTag: "Pragmático / +Foco",
          quality: "GOOD",
          coachLine: `Boa dica no radar! Primeiro fechamos o plano tático contra ${opp} e vemos o que aparece na loja.`,
          customEffects: { affPts: 12, respectDelta: 2, pwrDelta: 6 },
          reactions: [
            makeProcMsg(core, 0, `Justo, professor! Se sobrar fôlego a gente dá um pulo lá.`, "calm"),
            makeProcMsg(core, 1, `Sensato. Prioridade total na vitória agora.`, "calm")
          ]
        }
      ]);
      return baseResult({
        id: "proc_item_wishlist",
        category: "TATICA_RIVAL",
        categoryLabel: "Mercado & Combos",
        categoryIcon: "🧠",
        badgeClass: "cat-tactic",
        title: `Meta: ${wish.itemTitle}`,
        coreActors: core,
        messages: msgs,
        choices
      });
    }

    // 20d. Resenha no Lámen do Mestre Hibiki (Rairaiken)
    if (kind === "PROC_RAIRAIKEN_RAMEN") {
      const lead = pickFairActor((a) => resolveInazumaPersona(a).voice !== "COLD_ACE") || pickFairActor();
      const buddy = pickOther([lead.id], (a) => resolveInazumaPersona(a).voice === "CHILL_JOKER" || resolveInazumaPersona(a).voice === "CAPTAIN_FIRE") || pickOther([lead.id]);
      const third = pickOther([lead.id, buddy.id]);
      const core = [lead, buddy, third].filter((v, i, arr) => v && arr.findIndex((x) => x.id === v.id) === i);
      if (core.length < 2) return null;
      const msgs = [
        makeProcMsg(core, 0, `Passamos perto da barraca do Mestre Hibiki agora e ele reservou o balcão pro time fechar no Lámen Especial do Rairaiken!`, "hype"),
        makeProcMsg(core, 1, `Esse lámen salva qualquer perna pesada depois dos treinos. Dá até um ânimo novo antes de encarar ${opp}.`, "praise"),
        ...(core[2] ? [makeProcMsg(core, 2, `Sem contar que todo mundo sentado na mesma mesa limpa qualquer tensão do vestiário.`, "calm")] : [])
      ];
      const choices = shuffleChoices([
        {
          label: `Liberar a parada no Rairaiken pro grupo recarregar energia e entrosamento!`,
          approachTag: "+Energia / +Química",
          quality: "GREAT",
          coachLine: `Podem ir sim! Elenco inteiro no Rairaiken pra recuperar o fôlego e entrar unido contra ${opp}.`,
          customEffects: { energyDelta: 10, affPts: 18, chemDelta: 3, buffType: "MORALE_BOOST" },
          reactions: [
            makeProcMsg(core, 0, `Boa, professor!! O Mestre Hibiki já mandou preparar as tigelas reforçadas!`, "hype"),
            makeProcMsg(core, 1, `Amanhã o fôlego vai sobrar no segundo tempo.`, "praise")
          ]
        },
        {
          label: `Fazer um lanche rápido lá e voltar cedo pro estudo tático de ${opp}.`,
          approachTag: "Equilíbrio / +XP",
          quality: "GOOD",
          coachLine: `Boa iniciativa! Comam bem no Rairaiken e já voltem focados na leitura do jogo contra ${opp}.`,
          customEffects: { energyDelta: 5, xpAmt: 25, affPts: 12, buffType: "RIVAL_READ" },
          reactions: [
            makeProcMsg(core, 1, `Combinado, professor! Tigela rápida e olho no vídeo do rival.`, "calm"),
            makeProcMsg(core, core[2] ? 2 : 0, `Fôlego em dia e plano na cabeça.`, "calm")
          ]
        }
      ]);
      return baseResult({
        id: "proc_rairaiken_ramen",
        category: "ELOGIO",
        categoryLabel: "Lámen Rairaiken",
        categoryIcon: "🍜",
        badgeClass: "cat-chem",
        title: `Convite do Rairaiken`,
        coreActors: core,
        messages: msgs,
        choices
      });
    }

    // 20e. Moral pelos Equipamentos & Combos Ativos
    if (kind === "PROC_GEAR_COMBO_HYPE") {
      const gHolders = actors.filter((a) => (Array.isArray(a.equipTitles) && a.equipTitles.length > 0) || Boolean(a.equipTitle));
      const g0 = gHolders[0] || pickFairActor();
      const g1 = gHolders.find((a) => a.id !== g0.id) || pickOther([g0.id]);
      const g2 = pickOther([g0.id, g1.id]);
      const core = [g0, g1, g2].filter((v, i, arr) => v && arr.findIndex((x) => x.id === v.id) === i);
      if (core.length < 2) return null;
      const item0 = (g0.equipTitles && g0.equipTitles[0]) || g0.equipTitle || "os equipamentos novos";
      const item1 = (g1.equipTitles && g1.equipTitles[0]) || g1.equipTitle || "os ajustes do clube";
      const msgs = [
        makeProcMsg(core, 0, `Testei ${item0} no coletivo agora e a diferença na resposta em campo tá absurda!`, "hype"),
        makeProcMsg(core, 1, `Aqui também encaixou demais com ${item1}. Parece que o setor inteiro ganhou outra velocidade contra ${opp}.`, "praise"),
        ...(core[2] ? [makeProcMsg(core, 2, `Se a gente juntar esse ganho com disciplina tática, ninguém segura nossa transição.`, "idea")] : [])
      ];
      const choices = shuffleChoices([
        {
          label: `Pressionar ${opp} em ritmo alto aproveitando o embalo dos equipamentos!`,
          approachTag: "+Pressão / +Ritmo",
          quality: "GREAT",
          tacticsPatch: { intensity: "high" },
          coachLine: `Então coloquem essa confiança pra correr! Contra ${opp} vamos subir a intensidade desde o apito inicial!`,
          customEffects: { pwrDelta: 8, affPts: 16, buffType: "BLOOD_FOCUS" },
          reactions: [
            makeProcMsg(core, 0, `Pode deixar! Vamos pra cima desde o primeiro minuto.`, "hype"),
            makeProcMsg(core, 1, `Ritmo forte pra não deixar ${opp} respirar.`, "hype")
          ]
        },
        {
          label: `Converter essa vantagem técnica em controle frio e passes seguros.`,
          approachTag: "+Química / +Sintonia",
          quality: "GOOD",
          coachLine: `Boa leitura de vocês. Usem essa confiança pra trocar passes com calma e controlar o jogo.`,
          customEffects: { chemDelta: 2, affPts: 14, xpAmt: 24, buffType: "COOP_SYNC" },
          reactions: [
            makeProcMsg(core, 1, `Fechado, controle limpo da bola até abrir a zaga deles.`, "calm"),
            makeProcMsg(core, 0, `Sincronia lá em cima pro jogo.`, "calm")
          ]
        }
      ]);
      return baseResult({
        id: "proc_gear_combo_hype",
        category: "ELOGIO",
        categoryLabel: "Arsenal do Time",
        categoryIcon: "⚡",
        badgeClass: "cat-chem",
        title: `Sintonia de Arsenal`,
        coreActors: core,
        messages: msgs,
        choices
      });
    }

    // 20e. Pós-desafio de recrutamento no Campinho (2x1 / 1x2 / 5x5)
    if (kind === "POST_CAMPINHO_DUEL") {
      const won = Boolean(ctx.duelWon);
      const targetName = shortFirstName(ctx.targetName || "o alvo");
      const challengeTitle = cleanInaZapLabel(ctx.challengeTitle || "desafio no Campinho");
      const a0 = pickFairActor((a) => a.role === "FW" || a.role === "MF");
      const a1 = pickOther([a0.id], (a) => a.role === "DF" || a.role === "MF" || a.isCaptain);
      const a2 = pickOther([a0.id, a1?.id]);
      const core = [a0, a1, a2].filter((v, i, arr) => v && arr.findIndex((x) => x.id === v.id) === i);
      if (core.length < 2) return null;
      const scenarios = won ? [
        {
          id: "camp_win_1",
          title: `Duelo no Campinho vs ${targetName}`,
          lines: [
            { idx: 0, tone: "hype", text: `Que pressão foi aquele ${challengeTitle} contra ${targetName} no Campinho! Conseguimos fechar o desafio na raça!` },
            { idx: 1, tone: "praise", text: `Senti que ${targetName} respeitou demais o nível de ${teamG.subj}. Se fechar com a gente vai somar muito!` },
            ...(core[2] ? [{ idx: 2, tone: "banter", text: `Quero ver se ele aguenta o treino de todo dia depois dessa canseira kkk` }] : [])
          ],
          choices: [
            {
              label: `Usar a empolgação do desafio pra acelerar o entrosamento`,
              approachTag: "Embalados",
              quality: "GREAT",
              coachLine: `Ganhar no Campinho prova personalidade! Agora levem essa confiança pra cima de ${oppG.subj}!`,
              customEffects: { affPts: 18, chemDelta: 2, xpAmt: 25, buffType: "FIRST_HALF_BLITZ" },
              reactions: [{ idx: 0, tone: "hype", text: `Vamos entrar voando desde o apito!` }, { idx: 1, tone: "calm", text: `Moral altíssima no grupo.` }]
            },
            {
              label: `Pedir foco na recuperação depois do pega`,
              approachTag: "Fôlego",
              quality: "GOOD",
              coachLine: `Bom duelo! Soltem a musculatura agora pra chegarem inteiros contra ${oppG.subj}.`,
              customEffects: { affPts: 12, energyDelta: 4, buffType: "LIGHT_LOCKER" },
              reactions: [{ idx: 1, tone: "calm", text: `Boa gestão, professor.` }]
            }
          ]
        },
        {
          id: "camp_win_2",
          title: `Vitória no X1 do Campinho`,
          lines: [
            { idx: 1, tone: "idea", text: `Aquele ${challengeTitle} deixou claro como nossa cobertura tá afiada! ${targetName} mal achou espaço!` },
            { idx: 0, tone: "fire", text: `Eu falei que ninguém passava fácil ali hoje! Esse grupo tá mordendo em todas!` }
          ],
          choices: [
            {
              label: `Transformar a vitória na rua em vantagem tática`,
              approachTag: "Leitura Fria",
              quality: "GREAT",
              coachLine: `Repetir essa concentração de hoje contra ${oppG.subj} vai dificultar demais o jogo deles!`,
              customEffects: { affPts: 16, chemDelta: 2, buffType: "RIVAL_READ" },
              reactions: [{ idx: 1, tone: "calm", text: `Já decorei o tempo de bote!` }, { idx: 0, tone: "hype", text: `Que venha o próximo!` }]
            },
            {
              label: `Dar mérito coletivo e manter pés no chão`,
              approachTag: "Equilíbrio",
              quality: "GOOD",
              coachLine: `Grande resultado no Campinho, mas o jogo oficial é outra parada. Segue o foco!`,
              customEffects: { affPts: 14, xpAmt: 20 },
              reactions: [{ idx: 0, tone: "calm", text: `Anotado, professor.` }]
            }
          ]
        }
      ] : [
        {
          id: "camp_loss_1",
          title: `Tropeço no Campinho vs ${targetName}`,
          lines: [
            { idx: 0, tone: "tense", text: `Ficou entalado perder aquele ${challengeTitle} pra ${targetName}... ele encaixou bem no lance decisivo.` },
            { idx: 1, tone: "calm", text: `Dói perder até na rua, mas melhor errar agora no Campinho do que contra ${oppG.subj}.` }
          ],
          choices: [
            {
              label: `Transformar o tropeço em combustível de revanche no treino!`,
              approachTag: "Orgulho Ferido",
              quality: "TRADEOFF",
              coachLine: `Não abaixa a cabeça! Usa esse gosto amargo pra entrar mordendo contra ${oppG.subj}!`,
              customEffects: { affPts: 10, xpAmt: 30, buffType: "BLOOD_FOCUS", note: "Sede de resposta nos treinos" },
              reactions: [{ idx: 0, tone: "fire", text: `Da próxima vez não escapa!` }, { idx: 1, tone: "calm", text: `Vamos ajustar esse detalhe.` }]
            },
            {
              label: `Analisar com calma onde falhamos no duelo`,
              approachTag: "Ajuste Frio",
              quality: "GOOD",
              coachLine: `Sem desespero. Revejam o posicionamento que a gente melhora rápido.`,
              customEffects: { affPts: 14, buffType: "RIVAL_READ" },
              reactions: [{ idx: 1, tone: "calm", text: `Boa leitura, professor.` }]
            }
          ]
        },
        {
          id: "camp_loss_2",
          title: `Lição de Rua (${targetName})`,
          lines: [
            { idx: 1, tone: "tense", text: `Pior que ${targetName} jogou bola demais no ${challengeTitle}. Fiquei querendo revanche na hora!` },
            { idx: 0, tone: "fire", text: `Se a gente deixar a marcação aberta assim contra ${oppG.subj}, vai passar aperto igual.` }
          ],
          choices: [
            {
              label: `Acertar o tempo de marcação e fechar o setor`,
              approachTag: "Segurança",
              quality: "GREAT",
              coachLine: `Boa auto-crítica! Ajustando a dobra agora, ${oppG.subj} não vai repetir esse lance!`,
              customEffects: { affPts: 16, chemDelta: 2, buffType: "KEEPER_WALL_AURA" },
              reactions: [{ idx: 0, tone: "calm", text: `A partir de amanhã ninguém passa fácil.` }]
            },
            {
              label: `Soltar o clima e virar a página rápido`,
              approachTag: "Cabeça Leve",
              quality: "GOOD",
              coachLine: `Faz parte perder um mano a mano. Descansa a mente que vem jogo grande!`,
              customEffects: { affPts: 14, energyDelta: 4, buffType: "LIGHT_LOCKER" },
              reactions: [{ idx: 1, tone: "calm", text: `Valeu, professor.` }]
            }
          ]
        }
      ];
      return buildPoolScenarioChat(
        "post_campinho_duel",
        {
          contextTrigger: "POST_CAMPINHO_DUEL",
          noCoopLearn: true,
          category: won ? "ELOGIO" : "RAIVA",
          categoryLabel: "Campinho",
          categoryIcon: "⚽",
          badgeClass: won ? "cat-chem" : "cat-tension",
          title: `Campinho vs ${targetName}`
        },
        core,
        scenarios
      );
    }

    // 20f. Babaquices, Pegadinhas & Caos no Vestiário (5 cenários)
    if (kind === "PROC_PRANK_CHAOS") {
      const prankster = pickFairActor((a) => {
        const v = resolveInazumaPersona(a).voice;
        return v === "REBEL_TROLL" || v === "CHILL_JOKER";
      }) || pickFairActor();
      const victim = pickOther([prankster.id], (a) => {
        const v = resolveInazumaPersona(a).voice;
        return v === "HOTHEAD" || v === "COLD_ACE" || v === "DIVINE_PRIDE" || v === "STOIC_WALL";
      }) || pickOther([prankster.id]);
      const third = pickOther([prankster.id, victim.id]);
      const core = [prankster, victim, third].filter((v, i, arr) => v && arr.findIndex((x) => x.id === v.id) === i);
      if (core.length < 2) return null;
      const pN = shortFirstName(core[0]);
      const vN = shortFirstName(core[1]);
      const vArt = playerArt(core[1]);
      const vDe = playerArt(core[1], "de");
      const scenarios = [
        {
          id: "prank_boots",
          title: `Sumiram as Chuteiras de ${vN}`,
          lines: [
            { idx: 1, tone: "angry", text: `Quem amarrou minhas chuteiras lá no alto da trave antes do treino?! Tô falando sério, ${pN}, foi você?` },
            { idx: 0, tone: "banter", text: `Eu? Imagina kkk só achei que elas combinavam com a paisagem do gol hoje!` },
            ...(core[2] ? [{ idx: 2, tone: "banter", text: `Pior que ${vArt} ${vN} quase escalou a rede pra buscar kkk o grupo inteiro filmou!` }] : [])
          ],
          choices: [
            {
              label: `Rir junto na medida certa e transformar em desafio de precisão`,
              approachTag: "Leveza & Humor",
              quality: "GREAT",
              coachLine: `Haha já devolvam logo as chuteiras! E ${pN}, se acertar o travessão de primeira paga o suco de ${vN}!`,
              customEffects: { affPts: 16, chemDelta: 2, energyDelta: 3, buffType: "LIGHT_LOCKER", setArc: "PARCERIA_EM_ALTA" },
              reactions: [{ idx: 0, tone: "banter", text: `Aí sim professor kkk desafio aceito!` }, { idx: 1, tone: "calm", text: `Certo, mas da próxima vez paga dobrado.` }]
            },
            {
              label: `Punir ${pN} com corrida extra e exigir respeito ao material`,
              approachTag: "Disciplina",
              quality: "TRADEOFF",
              coachLine: `Brincadeira tem limite, ${pN}. Mais cinco voltas no campo pra aprender a respeitar o material do grupo.`,
              customEffects: { affPts: -4, respectDelta: 3, xpAmt: 24, buffType: "BLOOD_FOCUS", setArc: "RIVALIDADE_FRIA", note: "Disciplina reforçada, clima ficou seco" },
              reactions: [{ idx: 0, tone: "tense", text: `Anotado professor, sem graça mais hoje.` }, { idx: 1, tone: "calm", text: `Obrigado pela postura, técnico.` }]
            },
            {
              label: `Achar graça e zoar ${vN} junto com o grupo`,
              approachTag: "Zoeira Demais",
              quality: "POOR",
              coachLine: `Relaxa, ${vN}, deixa o pessoal brincar um pouco. Precisava perder essa marra mesmo kkk`,
              customEffects: { affPts: -12, chemDelta: -2, respectDelta: -4, indivRespectDelta: -8, indivRespectIdxs: [1], setArc: "TRETA_ABERTA", cityPlotLoc: "riverbank", buffType: "LOCKER_TENSION", note: `${vN} ficou pistola com a falta de apoio` },
              reactions: [{ idx: 1, tone: "angry", text: `Beleza então. Depois não cobra confiança no vestiário.` }, { idx: 0, tone: "tense", text: `Eita, agora azedou de vez.` }]
            }
          ]
        },
        {
          id: "prank_salt_bottle",
          title: `Sabotagem na Garrafinha`,
          lines: [
            { idx: 1, tone: "angry", text: `Pessoal, alguém botou sal na minha garrafinha no fim do coletivo! Tô olhando direto pra você, ${pN}!` },
            { idx: 0, tone: "banter", text: `Calma ${vN}, era só isotônico caseiro versão turbo kkk não gostou da receita?` },
            ...(core[2] ? [{ idx: 2, tone: "tense", text: `Ok, dessa vez você passou do ponto, ${pN}. Olha a cara ${vDe} ${vN}!` }] : [])
          ],
          choices: [
            {
              label: `Mandar ${pN} pedir desculpa na hora e repor o lanche do time`,
              approachTag: "Limite Claro",
              quality: "GREAT",
              coachLine: `Saúde e hidratação não são brincadeira, ${pN}. Pede desculpa pra ${vN} agora e já traz água gelada pra todo mundo.`,
              customEffects: { affPts: 14, chemDelta: 2, respectDelta: 4, buffType: "LIGHT_LOCKER" },
              reactions: [{ idx: 0, tone: "calm", text: `Foi mal mesmo, ${vN}, exagerei dessa vez.` }, { idx: 1, tone: "calm", text: `Aceito, mas nunca mais faz isso.` }]
            },
            {
              label: `Transformar a irritação em disputa acesa no treino de amanhã`,
              approachTag: "Faísca no Campo",
              quality: "TRADEOFF",
              coachLine: `Já que vocês dois têm tanta energia sobrando, descontam amanhã no mano a mano do treino!`,
              customEffects: { affPts: -4, xpAmt: 32, setArc: "RIVALIDADE_FRIA", buffType: "RIVALRY_SPARK", note: "Tensão virou entrega física" },
              reactions: [{ idx: 1, tone: "fire", text: `Não vou aliviar nenhuma dividida em você, ${pN}!` }, { idx: 0, tone: "fire", text: `Traz que eu aguento kkk` }]
            },
            {
              label: `Fazer de conta que não viu nada`,
              approachTag: "Omissão",
              quality: "POOR",
              coachLine: `Ah, isso é coisa pequena entre vocês. Sigam o treino.`,
              customEffects: { affPts: -10, chemDelta: -2, respectDelta: -3, setArc: "TRETA_ABERTA", buffType: "LOCKER_TENSION", note: "Briga virou rancor aberto" },
              reactions: [{ idx: 1, tone: "angry", text: `Ótimo saber que vale qualquer coisa aqui.` }, { idx: 0, tone: "tense", text: `Clima pesou bonito agora.` }]
            }
          ]
        },
        {
          id: "prank_nickname",
          title: `Apelido Novo no Grupo`,
          lines: [
            { idx: 0, tone: "banter", text: `Mudei o nome do grupo pra "Fã-clube do Furão" em homenagem àquela tentativa de letra ${vDe} ${vN} ontem kkk` },
            { idx: 1, tone: "angry", text: `Apaga isso agora, ${pN}! Eu só escorreguei na grama molhada e você tá tirando sarro desde ontem!` }
          ],
          choices: [
            {
              label: `Propor um apelido épico pra todo mundo e quebrar o climão`,
              approachTag: "Resenha Certa",
              quality: "GREAT",
              coachLine: `Só vale zoar se tiver gol pra provar! Mudem o nome do grupo pro objetivo contra ${oppG.subj} e fechou a paz.`,
              customEffects: { affPts: 16, chemDelta: 2, energyDelta: 3, buffType: "MORALE_BOOST" },
              reactions: [{ idx: 0, tone: "happy", text: `Fechou! Nome atualizado: Foco Total!` }, { idx: 1, tone: "calm", text: `Agora sim dá pra conversar.` }]
            },
            {
              label: `Deixar a provocação virar aposta de gols contra ${oppG.subj}`,
              approachTag: "Aposta Quente",
              quality: "TRADEOFF",
              coachLine: `Se ${vN} deixar um gol contra ${oppG.subj}, ${pN} troca a foto do perfil por uma semana!`,
              customEffects: { affPts: 8, pwrDelta: 8, setArc: "RIVALIDADE_FRIA", buffType: "FIRST_HALF_BLITZ", note: "Aposta acendeu a vontade de decidir" },
              reactions: [{ idx: 1, tone: "fire", text: `Prepara a foto nova, ${pN}!` }, { idx: 0, tone: "banter", text: `Duvidooo kkk quero só ver!` }]
            }
          ]
        },
        {
          id: "prank_video_leak",
          title: `Figurinha da Careta`,
          lines: [
            { idx: 0, tone: "banter", text: `Alguém viu a figurinha nova que eu fiz com a cara ${vDe} ${vN} perdendo o equilíbrio no aquecimento? Obra-prima kkk` },
            { idx: 1, tone: "angry", text: `Sério mesmo, ${pN}? Fica zoando todo mundo e quando é pra voltar na marcação some!` }
          ],
          choices: [
            {
              label: `Fechar a paz com respeito e foco no jogo`,
              approachTag: "Maturidade",
              quality: "GREAT",
              coachLine: `Chega de figurinha por hoje, ${pN}. Pede desculpa e transforma essa energia em passe limpo pro ataque!`,
              customEffects: { affPts: 15, chemDelta: 2, respectDelta: 3, buffType: "RIVAL_READ" },
              reactions: [{ idx: 0, tone: "calm", text: `Tranquilo, apaguei já. Foi mal ${vN}.` }, { idx: 1, tone: "calm", text: `Agora sim voltamos pro foco.` }]
            },
            {
              label: `Cobrar ${pN} publicamente na frente de todos`,
              approachTag: "Tensão no Ar",
              quality: "POOR",
              coachLine: `Se eu pegar mais uma babaquice dessas no grupo, vai aquecer banco contra ${oppG.subj}!`,
              customEffects: { affPts: -8, respectDelta: 1, indivRespectDelta: -7, indivRespectIdxs: [0], setArc: "TRETA_ABERTA", buffType: "LOCKER_TENSION", note: "Bronca dura deixou o grupo dividido" },
              reactions: [{ idx: 0, tone: "tense", text: `Tá bom, então fico quieto no meu canto.` }, { idx: 1, tone: "tense", text: `O clima aqui pesou demais.` }]
            }
          ]
        },
        {
          id: "prank_crossbar_bet",
          title: `Aposta Boba no Travessão`,
          lines: [
            { idx: 0, tone: "banter", text: `Apostei minha sobremesa que ${vN} não acerta o travessão de trivela... já perdi a conta das bolas lá no telhado kkk` },
            { idx: 1, tone: "fire", text: `Você também não para de falar atrás da linha, ${pN}! Vem tentar acertar então!` }
          ],
          choices: [
            {
              label: `Entrar na aposta e premiar quem acertar no fim do treino`,
              approachTag: "Sintonia Leve",
              quality: "GREAT",
              coachLine: `Dez minutos de desafio no travessão no final! Quem perder recolhe as bolas e paga o suco!`,
              customEffects: { affPts: 18, chemDelta: 2, xpAmt: 22, buffType: "LIGHT_LOCKER", setArc: "PARCERIA_EM_ALTA" },
              reactions: [{ idx: 1, tone: "hype", text: `Agora vou cravar essa bola!` }, { idx: 0, tone: "happy", text: `Prepara a carteira kkk` }]
            },
            {
              label: `Encerrar a bagunça e mandar revisar jogadas de área`,
              approachTag: "Foco Sério",
              quality: "GOOD",
              coachLine: `Derrubar telhado não ganha jogo contra ${oppG.subj}. Bora calibrar finalização no canto!`,
              customEffects: { affPts: 10, xpAmt: 26, buffType: "RIVAL_READ" },
              reactions: [{ idx: 0, tone: "calm", text: `Justo, foco na rede.` }]
            }
          ]
        }
      ];
      return buildPoolScenarioChat(
        "proc_prank_chaos",
        {
          contextTrigger: null,
          noCoopLearn: true,
          category: "RESENHA",
          categoryLabel: "Caos no Vestiário",
          categoryIcon: "😈",
          badgeClass: "cat-tension",
          title: `Pegadinha no Vestiário`
        },
        core,
        scenarios
      );
    }

    // 20g. Panelinhas & Desconfiança entre Ex-Rivais (4 cenários)
    if (kind === "PROC_PANELINHA_CLIQUE") {
      const pair = canonTension || { a: pickFairActor(), b: pickOther([]), topic: "panelinha e falta de passe" };
      const a0 = pair.a;
      const a1 = pair.b && pair.b.id !== a0.id ? pair.b : pickOther([a0.id]);
      const med = pickOther([a0.id, a1.id], (a) => a.isCaptain || resolveInazumaPersona(a).voice === "HEART_TEAM" || resolveInazumaPersona(a).voice === "TACTICIAN");
      const core = [a0, a1, med].filter((v, i, arr) => v && arr.findIndex((x) => x.id === v.id) === i);
      if (core.length < 2) return null;
      const n0 = shortFirstName(core[0]);
      const n1 = shortFirstName(core[1]);
      const topicTxt = pair.topic || "falta de passe entre setores";
      const scenarios = [
        {
          id: "clique_old_grudge",
          title: `Clima de Panelinha: ${n0} vs ${n1}`,
          lines: [
            { idx: 0, tone: "angry", text: `Todo mundo percebeu, ${n1}. Você só toca pros seus chegados antigos e me ignora mesmo quando eu saio livre!` },
            { idx: 1, tone: "toxic", text: `Se você se posicionasse certo em vez de ficar reclamando do meu passado, a bola chegava, ${n0}.` },
            ...(core[2] ? [{ idx: 2, tone: "tense", text: `Gente, para! Essa briga de ${topicTxt} tá rachando o vestiário inteiro antes de pegar ${oppG.subj}!` }] : [])
          ],
          choices: [
            {
              label: `Juntar os dois no mesmo lado do coletivo pra quebrar a desconfiança!`,
              approachTag: "Quebrar Panelinha",
              quality: "GREAT",
              coachLine: `Aqui não existe clube antigo nem panelinha, só ${teamG.subj}! Vocês dois vão treinar juntos até lerem o passe de olho fechado!`,
              customEffects: { affPts: 26, chemDelta: 4, respectDelta: 4, setArc: "RECONCILIADOS", grantCoopAttempt: true, buffType: "COOP_SYNC" },
              reactions: [{ idx: 0, tone: "calm", text: `Certo... vou cobrar menos e aparecer mais pro jogo dele.` }, { idx: 1, tone: "calm", text: `Justo. Prometo soltar a bola mais rápido.` }]
            },
            {
              label: `Manter a disputa aberta como combustível individual`,
              approachTag: "Rixa Fria",
              quality: "TRADEOFF",
              coachLine: `Não precisam ser melhores amigos fora de campo, mas quero essa competitividade rendendo gols contra ${oppG.subj}!`,
              customEffects: { affPts: -6, pwrDelta: 12, setArc: "RIVALIDADE_FRIA", buffType: "RIVALRY_SPARK", note: "Tensão elevada virou disputa feroz" },
              reactions: [{ idx: 1, tone: "fire", text: `Por mim ótimo. O campo mostra quem decide.` }, { idx: 0, tone: "fire", text: `Combinado.` }]
            },
            {
              label: `Escolher um lado e calar o outro no grupo`,
              approachTag: "Rachar Grupo",
              quality: "POOR",
              coachLine: `${n0}, para de drama e faz o que ${n1} manda no meio.`,
              customEffects: { affPts: -14, chemDelta: -3, respectDelta: -5, indivRespectDelta: -9, indivRespectIdxs: [0], setArc: "TRETA_ABERTA", cityPlotLoc: "riverbank", buffType: "LOCKER_TENSION", note: "Vestiário dividido em panelinhas" },
              reactions: [{ idx: 0, tone: "angry", text: `Valeu por deixar claro quem tem moral aqui.` }, { idx: 1, tone: "tense", text: `Assim não dá pra jogar leve.` }]
            }
          ]
        },
        {
          id: "clique_table_split",
          title: `Mesas Separadas no Jantar`,
          lines: [
            { idx: 1, tone: "tense", text: `Até na hora de comer tá todo mundo separado em grupinho! Não tá dando pra negar que o elenco ficou dividido.` },
            { idx: 0, tone: "angry", text: `Também pudera, ${n1}! Cada vez que eu tento dar ideia nova o pessoal da sua turma vira a cara.` }
          ],
          choices: [
            {
              label: `Misturar todo mundo no próximo treino e jantar coletivo`,
              approachTag: "União Total",
              quality: "GREAT",
              coachLine: `Acabou mesa dividida! Hoje todo mundo senta junto e amanhã treina em duplas misturadas pra enfrentar ${oppG.subj}!`,
              customEffects: { affPts: 22, chemDelta: 3, energyDelta: 4, setArc: "RECONCILIADOS", buffType: "LIGHT_LOCKER" },
              reactions: [{ idx: 0, tone: "calm", text: `Beleza, vamos dar o braço a torcer.` }, { idx: 1, tone: "happy", text: `É disso que esse vestiário precisava!` }]
            },
            {
              label: `Ignorar a vida fora de campo e focar só no esquema tático`,
              approachTag: "Profissionalismo",
              quality: "GOOD",
              coachLine: `Respeito no treino e eficiência na partida. O resto vocês acertam com o tempo.`,
              customEffects: { affPts: 8, buffType: "RIVAL_READ", setArc: "RIVALIDADE_FRIA" },
              reactions: [{ idx: 1, tone: "calm", text: `Certo, foco na bola.` }]
            }
          ]
        }
      ];
      return buildPoolScenarioChat(
        "proc_panelinha_clique",
        {
          contextTrigger: null,
          category: "RAIVA",
          categoryLabel: "Rixa Interna",
          categoryIcon: "⚔️",
          badgeClass: "cat-tension",
          title: `Panelinha no Vestiário`
        },
        core,
        scenarios
      );
    }

    // 20h. Briga de Ego, Camisa 10 e Bola Parada (4 cenários)
    if (kind === "PROC_EGO_SPOTLIGHT") {
      const ego = pickFairActor((a) => {
        const v = resolveInazumaPersona(a).voice;
        return v === "DIVINE_PRIDE" || v === "HOTHEAD" || v === "COLD_ACE";
      }) || pickFairActor((a) => a.role === "FW");
      const rival = pickOther([ego.id], (a) => a.isAce || a.isCaptain || a.role === "FW" || a.role === "MF") || pickOther([ego.id]);
      const third = pickOther([ego.id, rival.id]);
      const core = [ego, rival, third].filter((v, i, arr) => v && arr.findIndex((x) => x.id === v.id) === i);
      if (core.length < 2) return null;
      const eN = shortFirstName(core[0]);
      const rN = shortFirstName(core[1]);
      const scenarios = [
        {
          id: "ego_free_kick",
          title: `Quem Bate a Falta?`,
          lines: [
            { idx: 0, tone: "angry", text: `Falta na meia-lua contra ${oppG.subj} é minha, ${rN}. Não adianta pegar a bola antes do apito.` },
            { idx: 1, tone: "fire", text: `Você errou duas seguidas semana passada, ${eN}! Quem estiver com o pé mais calibrado bate!` },
            ...(core[2] ? [{ idx: 2, tone: "tense", text: `Se continuarem disputando a bola parada assim na frente do rival, quem comemora é o goleiro deles.` }] : [])
          ],
          choices: [
            {
              label: `Dar a cobrança pra ${eN} assumir a responsabilidade no 1º tempo!`,
              approachTag: `Apostar em ${eN}`,
              quality: "TRADEOFF",
              coachLine: `Falta frontal fica com ${eN}. Mas quero bola na rede, sem desculpa! ${rN}, pega o rebote com fome!`,
              tacticsPatch: core[0].role !== "GK" ? { acePlayerId: core[0].id } : undefined,
              customEffects: { affPts: -6, pwrDelta: 12, setArc: "RIVALIDADE_FRIA", buffType: "FIRST_HALF_BLITZ", note: `${eN} assume o protagonismo na bola parada` },
              reactions: [{ idx: 0, tone: "fire", text: `Pode deixar que ela morre no ângulo.` }, { idx: 1, tone: "tense", text: `Beleza, mas vou cobrar se isolar.` }]
            },
            {
              label: `Criar jogada ensaiada envolvendo ${eN} e ${rN} juntos!`,
              approachTag: "Bola Ensaiada",
              quality: "GREAT",
              coachLine: `Por que só um se os dois confundem a barreira de ${oppG.subj}? Quero finta dupla e chute limpo!`,
              customEffects: { affPts: 20, chemDelta: 3, respectDelta: 3, grantCoopAttempt: true, buffType: "COOP_SYNC" },
              reactions: [{ idx: 0, tone: "idea", text: `Gostei da ideia. O goleiro nem sabe quem vai bater.` }, { idx: 1, tone: "hype", text: `Vamos ensaiar isso agora!` }]
            },
            {
              label: `Mandar decidir no cara ou coroa`,
              approachTag: "Sem Comando",
              quality: "POOR",
              coachLine: `Tirem na moeda na hora da falta, não quero perder tempo com isso.`,
              customEffects: { affPts: -8, chemDelta: -2, respectDelta: -4, setArc: "TRETA_ABERTA", buffType: "LOCKER_TENSION", note: "Falta de critério gerou insegurança" },
              reactions: [{ idx: 0, tone: "angry", text: `Falar sério, professor...` }, { idx: 1, tone: "tense", text: `Que desorganização.` }]
            }
          ]
        },
        {
          id: "ego_penalty_order",
          title: `Hierarquia do Pênalti`,
          lines: [
            { idx: 0, tone: "fire", text: `Se pintar pênalti decisivo no fim contra ${oppG.subj}, eu quero assumir. Nasci pra lances assim.` },
            { idx: 1, tone: "calm", text: `Todo mundo quer aparecer na foto, ${eN}. Mas pênalti decide campeonato e precisa de cabeça gelada.` }
          ],
          choices: [
            {
              label: `Treinar pressão máxima e definir ordem por mérito`,
              approachTag: "Frieza Decisiva",
              quality: "GREAT",
              coachLine: `Os dois batem forte, mas a pressão do 2º tempo exige calma! Vamos treinar pênalti depois do coletivo e definir o nº 1.`,
              customEffects: { affPts: 16, chemDelta: 2, respectDelta: 3, buffType: "SECOND_HALF_SURGE" },
              reactions: [{ idx: 0, tone: "calm", text: `Justo. Vou provar nas cobranças.` }, { idx: 1, tone: "praise", text: `Critério limpo assim eu respeito.` }]
            },
            {
              label: `Garantir protagonismo total pro mais agressivo`,
              approachTag: "Ego Inflado",
              quality: "TRADEOFF",
              coachLine: `Quem chama a responsabilidade primeiro merece a chance. Vai firme, ${eN}!`,
              customEffects: { affPts: -6, pwrDelta: 10, setArc: "RIVALIDADE_FRIA", buffType: "RIVALRY_SPARK", note: "Pressão toda em um único batedor" },
              reactions: [{ idx: 0, tone: "fire", text: `Não vou decepcionar.` }, { idx: 1, tone: "tense", text: `Tomara que aguente o peso.` }]
            }
          ]
        }
      ];
      return buildPoolScenarioChat(
        "proc_ego_spotlight",
        {
          contextTrigger: null,
          category: "RAIVA",
          categoryLabel: "Ego & Protagonismo",
          categoryIcon: "👑",
          badgeClass: "cat-tension",
          title: `Disputa de Protagonismo`
        },
        core,
        scenarios
      );
    }

    // 20i. Pressão do Banco / Ciúme de Titularidade (só quando há reservas)
    if (kind === "PROC_BENCH_REVOLT" && benchListNow.length > 0) {
      const bp = benchListNow[Math.floor(Math.random() * benchListNow.length)];
      const starter = pickFairActor((a) => a.role === (bp.pos || "MF")) || pickFairActor();
      const cap = pickOther([starter.id], (a) => a.isCaptain || resolveInazumaPersona(a).voice === "CAPTAIN_FIRE");
      const bActor = {
        id: bp.id || `bench_${bp.name}`,
        name: bp.name || "Reserva",
        fullName: bp.fullName || bp.name || "Reserva",
        slotId: null,
        role: bp.pos || "MF",
        roleLabel: `RES · ${bp.pos || "MF"}`,
        archetypeLabel: "Reserva",
        sprite: typeof getPlayerFormSprite === "function" ? getPlayerFormSprite(bp, bp.pos || "MF") : (bp.sprite || ""),
        ovr: Number(bp.ovr) || 78,
        pos: bp.pos || "MF",
        element: bp.element || "Vento"
      };
      const core = [bActor, starter, cap].filter((v, i, arr) => v && arr.findIndex((x) => x.id === v.id) === i);
      if (core.length < 2) return null;
      const bN = shortFirstName(bActor);
      const sN = shortFirstName(starter);
      const sVoice = resolveInazumaPersona(starter).voice;
      const starterReply = ["HOTHEAD", "DIVINE_PRIDE", "REBEL_TROLL"].includes(sVoice)
        ? `Quer minha vaga, ${bN}? Então corre mais que eu no treino antes de ficar reclamando no grupo!`
        : `Relaxa, ${bN}. Sua hora vai chegar contra ${oppG.subj}, só não podemos deixar a disputa virar intriga.`;
      const scenarios = [
        {
          id: "bench_rev_1",
          title: `${bN} Cobra Espaço`,
          lines: [
            { idx: 0, tone: "angry", text: `Professor, tô voando nos treinos e não saio do banco! Preciso de uma chance real nem que seja entrando no 2º tempo!` },
            { idx: 1, tone: sVoice === "HOTHEAD" ? "angry" : "calm", text: starterReply },
            ...(core[2] ? [{ idx: 2, tone: "calm", text: `Elenco forte precisa de banco faminto. Mas vamos resolver isso com respeito!` }] : [])
          ],
          choices: [
            {
              label: `Prometer minutos a ${bN} e acender a energia do banco!`,
              approachTag: "Força do Banco",
              quality: "GREAT",
              coachLine: `Gosto dessa fome, ${bN}! Continua treinando forte que vou te acionar no momento decisivo contra ${oppG.subj}!`,
              customEffects: { affPts: 14, chemDelta: 2, respectDelta: 3, buffType: "SECOND_HALF_SURGE" },
              reactions: [{ idx: 0, tone: "fire", text: `É só me chamar que eu incendeio o 2º tempo!` }, { idx: 1, tone: "praise", text: `Assim o nível sobe pra todo mundo!` }]
            },
            {
              label: `Defender ${sN} e pedir paciência ao reserva`,
              approachTag: "Titularidade Firme",
              quality: "TRADEOFF",
              coachLine: `A camisa titular hoje é de ${sN}, ${bN}. Aceita o processo e espera tua oportunidade.`,
              customEffects: { affPts: -4, indivRespectDelta: -6, indivRespectIdxs: [0], buffType: "BLOOD_FOCUS", setArc: "RIVALIDADE_FRIA", note: "Titular blindado, reserva ficou mordido" },
              reactions: [{ idx: 0, tone: "tense", text: `Certo... vou ficar observando.` }, { idx: 1, tone: "calm", text: `Valeu pela confiança, professor.` }]
            }
          ]
        }
      ];
      return buildPoolScenarioChat(
        "proc_bench_revolt",
        {
          contextTrigger: null,
          noCoopLearn: true,
          category: "RAIVA",
          categoryLabel: "Pressão do Banco",
          categoryIcon: "🔥",
          badgeClass: "cat-tension",
          title: `Pressão por Minutos: ${bN}`
        },
        core,
        scenarios
      );
    }

    // 20j. Escalada ou Virada de Treta Ativa (quando há TRETA_ABERTA ou RIVALIDADE_FRIA)
    if (kind === "PROC_FEUD_FOLLOWUP" && activeFeudArcs.length > 0) {
      const arc = activeFeudArcs[Math.floor(Math.random() * activeFeudArcs.length)];
      const p0 = actors.find((a) => a.id === arc.aId) || pickFairActor();
      const p1 = actors.find((a) => a.id === arc.bId && a.id !== p0.id) || pickOther([p0.id]);
      const p2 = pickOther([p0.id, p1.id], (a) => a.isCaptain || resolveInazumaPersona(a).voice === "CAPTAIN_FIRE" || resolveInazumaPersona(a).voice === "REBEL_TROLL");
      const core = [p0, p1, p2].filter((v, i, arr) => v && arr.findIndex((x) => x.id === v.id) === i);
      if (core.length < 2) return null;
      const n0 = shortFirstName(core[0]);
      const n1 = shortFirstName(core[1]);
      const topicTxt = arc.topic || "o último atrito";
      const isOpenFeud = arc.state === "TRETA_ABERTA";
      const scenarios = [
        {
          id: "feud_fu_turnaround",
          title: isOpenFeud ? `Acerto Final: ${n0} & ${n1}` : `Faísca Acesa: ${n0} & ${n1}`,
          lines: [
            { idx: 0, tone: "tense", text: `Desde aquele assunto de ${topicTxt}, a gente mal troca palavra fora do campo, ${n1}.` },
            { idx: 1, tone: "angry", text: `E você acha que eu curti ficar nessa situação? ${oppG.Subj} não vai aliviar só porque a gente tá emburrado!` },
            ...(core[2] ? [{ idx: 2, tone: "calm", text: `Já passou da hora de resolver isso como parceiros, ou então admitir que a rixa ficou séria demais.` }] : [])
          ],
          choices: [
            {
              label: `Forçar uma conversa franca e selar a paz com jogada combinada!`,
              approachTag: "Reconciliação Épica",
              quality: "GREAT",
              coachLine: `Rivais que viram parceiros são os mais difíceis de parar! Apertem a mão e mostrem essa química contra ${oppG.subj}!`,
              customEffects: { affPts: 30, chemDelta: 4, respectDelta: 5, setArc: "RECONCILIADOS", grantCoopAttempt: true, forceCoopByFriendship: true, buffType: "COOP_SYNC" },
              reactions: [{ idx: 0, tone: "calm", text: `Foi mal pelo excesso, ${n1}. Agora vamos ganhar juntos.` }, { idx: 1, tone: "fire", text: `Fechou, parceiro! Quero ver segurarem a gente agora!` }]
            },
            {
              label: `Manter a rivalidade produtiva sem cruzar a linha`,
              approachTag: "Tensão Produtiva",
              quality: "TRADEOFF",
              coachLine: `Se essa faísca faz vocês treinarem dobrado, usem em campo contra ${oppG.subj}. Só não ignorem passe livre!`,
              customEffects: { affPts: 4, pwrDelta: 14, setArc: "RIVALIDADE_FRIA", buffType: "RIVALRY_SPARK", note: "Faísca controlada gerou explosão em duelo" },
              reactions: [{ idx: 0, tone: "fire", text: `O passe sai se você acompanhar.` }, { idx: 1, tone: "fire", text: `Combinado.` }]
            },
            {
              label: `Mandar engolir o orgulho sem ouvir ninguém`,
              approachTag: "Clima Racha",
              quality: "POOR",
              coachLine: `Não quero mais ouvir uma linha sobre isso. Apenas obedeçam.`,
              customEffects: { affPts: -10, chemDelta: -3, respectDelta: -4, setArc: "TRETA_ABERTA", buffType: "LOCKER_TENSION", note: "Treta ficou ainda mais funda" },
              reactions: [{ idx: 0, tone: "angry", text: `Perfeito, então cada um por si.` }, { idx: 1, tone: "tense", text: `Não esperava resolver assim...` }]
            }
          ]
        }
      ];
      return buildPoolScenarioChat(
        "proc_feud_followup",
        {
          contextTrigger: null,
          category: "RAIVA",
          categoryLabel: isOpenFeud ? "Treta Ativa" : "Rivalidade Interna",
          categoryIcon: "💢",
          badgeClass: "cat-tension",
          title: `Acerto: ${n0} & ${n1}`
        },
        core,
        scenarios
      );
    }

    // 20k. Amizade, Resenha & Laço Forte (6 cenários)
    if (kind === "PROC_FRIENDSHIP_BOND_CHAT") {
      const bondPair = canonBond || (sharedSchoolPair ? { a: sharedSchoolPair[0], b: sharedSchoolPair[1], topic: "velhos tempos juntos" } : null);
      const a0 = bondPair ? bondPair.a : pickFairActor();
      const a1 = bondPair && bondPair.b && bondPair.b.id !== a0.id ? bondPair.b : pickOther([a0.id]);
      const third = pickOther([a0.id, a1.id]);
      const core = [a0, a1, third].filter((v, i, arr) => v && arr.findIndex((x) => x.id === v.id) === i);
      if (core.length < 2) return null;
      const n0 = shortFirstName(core[0]);
      const n1 = shortFirstName(core[1]);
      const topicHint = bondPair?.topic || "sintonia de campo";
      const bondScenarios = [
        {
          id: "bond_sunset_drill",
          title: `Pôr do Sol: ${n0} & ${n1}`,
          lines: [
            { idx: 0, tone: "happy", text: `Eu e ${n1} ficamos mais uma hora depois do treino só batendo bola no pôr do sol... lembrou por que a gente ama futebol!` },
            { idx: 1, tone: "praise", text: `Com ${topicHint}, parece que eu já sei pra onde ${n0} vai correr antes mesmo de levantar a cabeça.` },
            ...(core[2] ? [{ idx: 2, tone: "warm", text: `Que inveja boa dessa dupla! Dá até mais confiança entrar em campo com vocês.` }] : [])
          ],
          choices: [
            {
              label: `Valorizar essa amizade e dar liberdade pra dupla criar!`,
              approachTag: "Laço Forte",
              quality: "GREAT",
              coachLine: `Amizade assim ganha jogo duro! Quero vocês dois puxando o ritmo e inspirando o time contra ${oppG.subj}!`,
              customEffects: { affPts: 26, chemDelta: 3, respectDelta: 3, setArc: "MELHORES_AMIGOS", buffType: "COOP_SYNC" },
              reactions: [{ idx: 0, tone: "hype", text: `Pode deixar, professor! Ninguém segura a gente!` }, { idx: 1, tone: "happy", text: `Sempre cobrindo as costas um do outro!` }]
            },
            {
              label: `Transformar o embalo em gás extra pro 2º tempo`,
              approachTag: "Fôlego & União",
              quality: "GOOD",
              coachLine: `Cuidado pra não gastar perna demais no treino extra, guardem energia pro fim do jogo contra ${oppG.subj}!`,
              customEffects: { affPts: 20, energyDelta: 5, buffType: "SECOND_HALF_SURGE" },
              reactions: [{ idx: 1, tone: "calm", text: `Anotado, professor!` }]
            }
          ]
        },
        {
          id: "bond_hibiki_promise",
          title: `Pacto no Rairaiken`,
          lines: [
            { idx: 0, tone: "warm", text: `Tava conversando com ${n1} na barraca do Mestre Hibiki: prometemos não baixar a guarda nenhum segundo contra ${oppG.subj}!` },
            { idx: 1, tone: "hype", text: `É isso aí! Se um errar o domínio, o outro já tá ali pronto pra recuperar!` }
          ],
          choices: [
            {
              label: `Transformar esse pacto em exemplo pra todo o elenco!`,
              approachTag: "Irmandade",
              quality: "GREAT",
              coachLine: `Esse é o espírito ${teamG.de}! Quando um corre pelo outro, nenhum rival consegue quebrar nossa linha!`,
              customEffects: { affPts: 24, chemDelta: 3, energyDelta: 4, setArc: "MELHORES_AMIGOS", buffType: "LIGHT_LOCKER" },
              reactions: [{ idx: 0, tone: "happy", text: `Tamo fechado até o fim!` }, { idx: 1, tone: "hype", text: `Bora com tudo!` }]
            },
            {
              label: `Manter foco silencioso até o jogo`,
              approachTag: "Foco",
              quality: "GOOD",
              coachLine: `Ótimo compromisso. Agora descanso e cabeça fria.`,
              customEffects: { affPts: 16, buffType: "MORALE_BOOST" },
              reactions: [{ idx: 1, tone: "calm", text: `Certo, professor.` }]
            }
          ]
        },
        {
          id: "bond_celebration_dance",
          title: `Comemoração Ensaiada`,
          lines: [
            { idx: 0, tone: "banter", text: `Tamo ensaiando uma comemoração em dupla pra quando sair gol contra ${oppG.subj}! Quer ver, professor? kkk` },
            { idx: 1, tone: "happy", text: `Primeiro a gente faz a tabela perfeita, depois a arquibancada vem abaixo com a nossa comemoração!` }
          ],
          choices: [
            {
              label: `Liberar a comemoração e incendiar o astral do vestiário!`,
              approachTag: "Alto Astral",
              quality: "GREAT",
              coachLine: `Futebol também é alegria! Mas só vale comemorar bonito depois de empurrar a bola pra rede!`,
              customEffects: { affPts: 22, chemDelta: 2, energyDelta: 5, setArc: "PARCERIA_EM_ALTA", buffType: "MORALE_BOOST" },
              reactions: [{ idx: 0, tone: "hype", text: `Combinado, gol garantido!` }]
            },
            {
              label: `Focar primeiro na finalização e depois na festa`,
              approachTag: "Pé no Chão",
              quality: "GOOD",
              coachLine: `A comemoração vem natural se vocês capricharem no último toque!`,
              customEffects: { affPts: 16, xpAmt: 26, buffType: "FIRST_HALF_BLITZ" },
              reactions: [{ idx: 1, tone: "calm", text: `Justo, primeiro a rede balança!` }]
            }
          ]
        },
        {
          id: "bond_cover_promise",
          title: `Confiança Cega: ${n0} & ${n1}`,
          lines: [
            { idx: 1, tone: "calm", text: `Queria agradecer publicamente ao ${n0}. Sempre que eu subo pro ataque ele cobre meu espaço sem nem eu precisar pedir.` },
            { idx: 0, tone: "praise", text: `É recíproco, ${n1}! Saber que posso confiar em quem tá do lado muda tudo em campo.` }
          ],
          choices: [
            {
              label: `Consolidar esse eixo de confiança no time inteiro!`,
              approachTag: "Elo Inquebrável",
              quality: "GREAT",
              coachLine: `Duplas assim sustentam campanhas inteiras. Quero essa cobertura firme contra ${oppG.subj}!`,
              customEffects: { affPts: 28, chemDelta: 3, respectDelta: 3, setArc: "MELHORES_AMIGOS", buffType: "KEEPER_WALL_AURA" },
              reactions: [{ idx: 0, tone: "hype", text: `Pode contar com a gente!` }, { idx: 1, tone: "hype", text: `Parceria eterna!` }]
            },
            {
              label: `Testar uma técnica combinada a partir dessa confiança!`,
              approachTag: "Evoluir Juntos",
              quality: "GREAT",
              coachLine: `Com tanta confiança assim, já tá na hora de vocês criarem uma jogada só de vocês!`,
              customEffects: { affPts: 22, chemDelta: 2, grantCoopAttempt: true, buffType: "COOP_SYNC" },
              reactions: [{ idx: 1, tone: "idea", text: `Boa ideia! Já tenho um movimento na cabeça!` }]
            }
          ]
        }
      ];
      return buildPoolScenarioChat(
        "proc_friendship_bond",
        {
          contextTrigger: null,
          category: "ELOGIO",
          categoryLabel: "Laço de Amizade",
          categoryIcon: "💛",
          badgeClass: "cat-chem",
          title: `Amizade: ${n0} & ${n1}`
        },
        core,
        bondScenarios
      );
    }

    // 20l. Desbloqueio de Técnica Combinada por Amizade! (5 cenários)
    if (kind === "PROC_FRIENDSHIP_COOP_UNLOCK") {
      const pairIds = Array.isArray(opts.exactActorIds) ? opts.exactActorIds : [];
      let a0 = pairIds[0] ? actors.find((a) => a.id === pairIds[0]) : null;
      let a1 = pairIds[1] ? actors.find((a) => a.id === pairIds[1] && a.id !== a0?.id) : null;
      if (!a0 || !a1) {
        const cb = canonBond || { a: pickFairActor(), b: pickOther([]) };
        a0 = a0 || cb.a;
        a1 = a1 || (cb.b && cb.b.id !== a0.id ? cb.b : pickOther([a0.id]));
      }
      const a2 = pairIds[2] ? actors.find((a) => a.id === pairIds[2] && a.id !== a0.id && a.id !== a1.id) : null;
      const core = [a0, a1, a2].filter((v, i, arr) => v && arr.findIndex((x) => x.id === v.id) === i);
      if (core.length < 2) return null;
      const n0 = shortFirstName(core[0]);
      const n1 = shortFirstName(core[1]);
      const isDefPair = core.every((a) => a.role === "DF" || a.role === "GK");
      const smartCat = isDefPair ? (core.some((a) => a.role === "GK") ? "GK" : "DF") : core.some((a) => a.role === "MF") ? "OF" : "SH";
      const smartLabel = smartCat === "GK" ? "Defesa de Gol" : smartCat === "DF" ? "Bloqueio Defensivo" : smartCat === "OF" ? "Drible / Tabela" : "Chute Combinado";
      const scenarios = [
        {
          id: "fcoop_1",
          title: `Técnica de Amizade: ${n0} & ${n1}`,
          lines: [
            { idx: 0, tone: "idea", text: `Professor, depois de tanto tempo treinando junto com ${n1}, a gente sentiu que dá pra fundir nossos estilos numa técnica combinada nova!` },
            { idx: 1, tone: "hype", text: `Nossa sincronia tá em outro patamar! Só falta você dizer em que setor quer que a gente foque pra estrear contra ${oppG.subj}!` }
          ],
          choices: [
            {
              label: `Forjar uma Técnica Combinada de Ataque (SH)!`,
              approachTag: "Laço Ofensivo",
              quality: "GREAT",
              coachLine: `Quero um chute combinado de tirar o fôlego! Juntem a força de vocês dois pra rasgar a rede de ${oppG.subj}!`,
              customEffects: { affPts: 26, chemDelta: 3, respectDelta: 3, setArc: "MELHORES_AMIGOS", grantCoopAttempt: true, forceCoopByFriendship: true, preferredCoopCat: "SH", buffType: "COOP_SYNC" },
              reactions: [{ idx: 0, tone: "fire", text: `Bora fundir tudo num disparo imparável!` }, { idx: 1, tone: "hype", text: `Nenhuma defesa vai segurar isso!` }]
            },
            {
              label: `Forjar uma Técnica de ${smartLabel} (${smartCat})!`,
              approachTag: `Laço (${smartCat})`,
              quality: "GREAT",
              coachLine: `Aposte na inteligência de vocês! Uma técnica combinada de ${smartLabel} vai surpreender ${oppG.subj}!`,
              customEffects: { affPts: 26, chemDelta: 3, respectDelta: 3, setArc: "MELHORES_AMIGOS", grantCoopAttempt: true, forceCoopByFriendship: true, preferredCoopCat: smartCat, buffType: "COOP_SYNC" },
              reactions: [{ idx: 1, tone: "hype", text: `Sincronia perfeita pro nosso setor!` }, { idx: 0, tone: "hype", text: `Vai ficar lindo em campo!` }]
            },
            {
              label: `Guardar energia e fortalecer a amizade pro 2º tempo`,
              approachTag: "Virada no 2ºT",
              quality: "GOOD",
              coachLine: `Sem forçar demais hoje. Continuem cultivando essa confiança que no 2º tempo vocês decidem!`,
              customEffects: { affPts: 30, xpAmt: 35, setArc: "MELHORES_AMIGOS", buffType: "SECOND_HALF_SURGE" },
              reactions: [{ idx: 0, tone: "calm", text: `Fechado! A hora certa vai chegar.` }]
            }
          ]
        },
        {
          id: "fcoop_2",
          title: `Sintonia Suprema: ${n0} & ${n1}`,
          lines: [
            { idx: 1, tone: "hype", text: `Aconteceu uma coisa absurda no aquecimento agora! Quando eu e ${n0} cruzamos no meio da corrida, saiu uma aura combinada!` },
            { idx: 0, tone: "fire", text: `Foi instinto puro! A amizade que a gente construiu tá pronta pra virar nossa arma secreta contra ${oppG.subj}!` }
          ],
          choices: [
            {
              label: `Finalizar o golpe como Chute Especial (SH)!`,
              approachTag: "Chute de Laço",
              quality: "GREAT",
              coachLine: `Não desperdicem esse momento! Polam o chute combinado agora mesmo!`,
              customEffects: { affPts: 28, chemDelta: 3, respectDelta: 3, setArc: "MELHORES_AMIGOS", grantCoopAttempt: true, forceCoopByFriendship: true, preferredCoopCat: "SH", buffType: "COOP_SYNC" },
              reactions: [{ idx: 0, tone: "fire", text: `Agora sim o placar vai ferver!` }]
            },
            {
              label: `Moldar a aura em jogada de ${smartLabel} (${smartCat})!`,
              approachTag: `Foco ${smartCat}`,
              quality: "GREAT",
              coachLine: `Usem essa conexão pra dominar os duelos decisivos com uma técnica de ${smartLabel}!`,
              customEffects: { affPts: 28, chemDelta: 3, respectDelta: 3, setArc: "MELHORES_AMIGOS", grantCoopAttempt: true, forceCoopByFriendship: true, preferredCoopCat: smartCat, buffType: "COOP_SYNC" },
              reactions: [{ idx: 1, tone: "hype", text: `Perfeito pro estilo da nossa dupla!` }]
            }
          ]
        }
      ];
      return buildPoolScenarioChat(
        "proc_friendship_coop_unlock",
        {
          contextTrigger: "FRIENDSHIP_COOP_UNLOCK",
          category: "CRIAR_TECNICA",
          categoryLabel: "Técnica de Amizade",
          categoryIcon: "✨",
          badgeClass: "cat-tech",
          title: `Laço: ${n0} & ${n1}`
        },
        core,
        scenarios
      );
    }

    // 21. Resenha leve aleatória de vestiário (12 temas variados sem repetição!)
    const joker = pickFairActor((a) => {
      const v = resolveInazumaPersona(a).voice;
      return v === "CHILL_JOKER" || v === "REBEL_TROLL" || v === "CAPTAIN_FIRE";
    }) || pickFairActor((a) => resolveInazumaPersona(a).voice !== "COLD_ACE");
    const buddy = pickOther([joker.id], (a) => resolveInazumaPersona(a).voice !== "COLD_ACE");
    const third = pickOther([joker.id, buddy.id]);
    const core = [joker, buddy, third].filter((v, i, arr) => v && arr.findIndex((x) => x.id === v.id) === i);
    const topics = [
      {
        id: "bn_boots",
        title: "Superstição de Chuteira",
        m0: `Confessem aí no grupo: quem mais amarra a chuteira direita antes da esquerda antes de pegar ${opp}? kkk`,
        m1: `Haha eu tenho minha meia da sorte lavada desde ontem! Sem julgar ninguém aqui hein!`,
        c0: `Cada um tem sua mania kkk mas amanhã o que ganha jogo é estar ligado na bola!`,
        goodLine: `Superstição vale se o time entrar concentrado e leve!`,
        chemLine: `Sem neura com ritual, o importante é o treino que a gente já fez junto.`
      },
      {
        id: "bn_ramen",
        title: "Lámen Pós-Jogo",
        m0: `Se a gente vencer ${opp} hoje sem susto, quem vai puxar o bonde pro lámen gigante depois do jogo? kkk`,
        m1: `Opa, se tiver comemoração eu já tô garantido! Só precisa fazer o dever em campo antes!`,
        c0: `Haha ganhem de ${opp} jogando bonito que eu mesmo pago a primeira rodada pra todo mundo!`,
        goodLine: `Podem sonhar com o lámen sim, grupo unido rende o dobro em campo!`,
        chemLine: `Primeiro a vitória contra ${opp}, depois a gente fecha o restaurante.`
      },
      {
        id: "bn_playlist",
        title: "Playlist do Vestiário",
        m0: `Quem mexeu na caixinha de som do vestiário hoje?! Colocaram uma música calma demais antes de encarar ${opp} kkk`,
        m1: `Foi mal haha achei que ia ajudar o pessoal a respirar fundo antes do aquecimento!`,
        c0: `Cada jogo pede um clima diferente, então soltem um som animado aí pra acordar a perna antes do apito!`,
        goodLine: `Vestiário vivo desse jeito dá prazer de treinar!`,
        chemLine: `Equilíbrio entre concentração e alegria é o ponto certo desse time.`
      },
      {
        id: "bn_juggle",
        title: "Desafio das Embaixadinhas",
        m0: `Pessoal tá apostando aqui no fundo quem faz mais embaixadinhas de calcanhar antes do ônibus chegar kkk`,
        m1: `Eu já passei de quarenta ontem! Só quero ver o equilíbrio da galera quando o campo molhar.`,
        c0: `Haha gosto de ver o controle de bola afiado até na brincadeira! Só guardem magia pros 90 minutos contra ${opp}!`,
        goodLine: `Controle de bola em dia até no intervalo do vestiário!`,
        chemLine: `Show de técnica na resenha, agora vamo descansar pra amanhã.`
      },
      {
        id: "bn_movie",
        title: "Filme na Concentração",
        m0: `Que filme vocês vão colocar na TV do alojamento hoje antes de enfrentar ${opp}? Nada de terror antes de dormir hein kkk`,
        m1: `Se deixarem na mão dos atacantes só sai filme de ação explodindo tudo haha`,
        c0: `Escolham algo que deixe o elenco tranquilo pra dormir bem, quero perna fresca contra ${opp}!`,
        goodLine: `Noite tranquila em equipe recarrega mais que treino extra!`,
        chemLine: `Boa noite de descanso é metade da vitória amanhã.`
      },
      {
        id: "bn_photo",
        title: "Foto Oficial do Elenco",
        m0: `O fotógrafo do campeonato pediu uma pose nova pro ${teamName} antes do jogo contra ${opp}! Quem vai puxar a careta no fundo? kkk`,
        m1: `Haha eu juro que tentei ficar sério na última, mas sempre tem alguém piscando na hora!`,
        c0: `Haha podem caprichar na foto de equipe unida, só quero esse mesmo sorriso depois dos três apitos contra ${opp}!`,
        goodLine: `Essa foto vai entrar pra história da campanha!`,
        chemLine: `Foco e união na medida certa!`
      },
      {
        id: "bn_rain",
        title: "Treino na Chuva",
        m0: `Começou a cair aquela garoa no campo bem na hora do rachão kkk alguém trouxe chuteira de trava alta?`,
        m1: `Campo molhado deixa o passe ainda mais rápido! Se acertarmos a tabela hoje, contra ${opp} vai deslizar bonito!`,
        c0: `Chuva é teste bom de controle de bola! Quero ver vocês rindo assim e vencendo cada dividida.`,
        goodLine: `Clima raiz de futebol! Até deu vontade de jogar mais!`,
        chemLine: `Anotado, professor, foco na precisão mesmo com gramado rápido.`
      },
      {
        id: "bn_crossbar",
        title: "Desafio do Travessão",
        m0: `Fim de treino teve desafio do travessão lá no Campinho e ninguém acertou três seguidas ainda kkk quem vai encarar amanhã?`,
        m1: `O vento tava contra, pô haha amanhã eu cravo duas seguidas fácil antes do aquecimento!`,
        c0: `Haha capricho na mira nunca é demais! Só não quero ninguém acertando o travessão na cara do gol contra ${opp} hein!`,
        goodLine: `Boaaa!! Contra ${opp} vai ser tudo lá dentro da rede!`,
        chemLine: `Pontaria afiada pra decidir quando aparecer a chance.`
      },
      {
        id: "bn_nicknames",
        title: "Apelido Novo no Grupo",
        m0: `Galera inventou um apelido novo pra todo mundo no vestiário depois da última corrida kkk se eu falar aqui vão querer me pegar!`,
        m1: `Conta logo agora que já jogou a isca no grupo haha quem sofreu mais?`,
        c0: `Haha vestiário leve assim mostra o quanto vocês confiam uns nos outros. Só mantenham esse espírito no campo!`,
        goodLine: `O grupo tá fechado demais!! Ninguém quebra esse elenco.`,
        chemLine: `Respeito e alegria sempre andam juntos por aqui.`
      },
      {
        id: "bn_fans",
        title: "Torcida no Portão",
        m0: `Vocês viram a molecada da escola esperando no portão do CT pra pedir foto hoje? O pessoal tá acreditando demais no ${teamName}!`,
        m1: `Vi sim! Dá um arrepio bom saber que tem torcida empurrando a gente antes mesmo de pegar ${opp}.`,
        c0: `Isso mostra o tamanho do que vocês estão construindo aqui. Joguem com o coração por cada pessoa que acredita no time!`,
        goodLine: `Vamos fazer a torcida voltar pra casa sorrindo!!`,
        chemLine: `Orgulho de defender essa camisa todos os dias.`
      },
      {
        id: "bn_busnap",
        title: "Cochilo no Ônibus",
        m0: `Tiraram foto minha roncando no fundo do ônibus depois do último treino kkk apaga isso antes que vire figurinha do grupo!!`,
        m1: `Já foi tarde haha o grupo todo salvou pra mandar depois da vitória contra ${opp}!`,
        c0: `Haha dormir bem mostra que vocês se entregam de corpo e alma no treino! Só acordem ligados pro jogo!`,
        goodLine: `Descanso garantido e humor lá em cima kkk`,
        chemLine: `Prometo que em campo não vou cochilar nem um segundo!`
      },
      {
        id: "bn_refectory",
        title: "Prato Favorito do CT",
        m0: `Quem mais repetiu três vezes o arroz com curry do refeitório hoje? Depois reclama que a barriga pesou no aquecimento kkk`,
        m1: `Comida daqui recarrega qualquer tanque vazio haha ainda mais em semana puxada!`,
        c0: `Haha podem comer bem pra segurar o ritmo pesado, só respeitando a hora antes do jogo contra ${opp}!`,
        goodLine: `Comida boa e vestiário feliz, receita de vitória!`,
        chemLine: `Combustível em dia pro elenco correr os 90 minutos.`
      }
    ];
    const tp = pickNonRepeatingPostMatchVariant("locker_banter", topics) || topics[0];
    const banterMsgs = [
      makeProcMsg(core, 0, tp.m0, "banter"),
      makeProcMsg(core, 1, tp.m1, "normal")
    ];
    const banterChoices = shuffleChoices([
      {
        label: "Entrar na resenha leve e puxar o astral do grupo lá pro alto!",
        approachTag: "Moral Alta",
        quality: "GREAT",
        coachLine: tp.c0,
        customEffects: { affPts: 16, energyDelta: 4, chemDelta: 2, buffType: "LIGHT_LOCKER" },
        reactions: [
          makeProcMsg(core, 0, `Aeeee!! Agora sim o melhor técnico do campeonato kkk`, "hype"),
          makeProcMsg(core, 1, tp.goodLine, "hype")
        ]
      },
      {
        label: "Manter o bom humor dosado com foco na preparação",
        approachTag: "Foco Leve",
        quality: "GOOD",
        coachLine: tp.chemLine,
        customEffects: { affPts: 10, chemDelta: 1 },
        reactions: [
          makeProcMsg(core, 0, `Fechado professor, concentração ligada!`, "calm")
        ]
      }
    ]);
    return baseResult({
      id: tp.id || ("proc_locker_banter_" + topics.indexOf(tp)),
      noCoopLearn: true,
      category: "RESENHA",
      categoryLabel: "Vestiário",
      categoryIcon: "😄",
      badgeClass: "cat-banter",
      title: tp.title,
      coreActors: core,
      messages: banterMsgs,
      choices: banterChoices
    });
  }

  function buildHalftimeLockerTalk(st) {
    if (!st) return null;
    const uScore = Number(st.userScore) || 0;
    const oScore = Number(st.oppScore) || 0;
    const diff = uScore - oScore;
    const oppG = formatClubGrammarPT(st.oppTeam?.name || "o adversário");
    const oppName = oppG.raw;
    const tourney = typeof state !== "undefined" && state?.tournament ? state.tournament : null;
    const squadObj = typeof state !== "undefined" && state?.squad ? state.squad : {};
    const slots = typeof getSlots === "function" ? getSlots() : [];
    const tac = typeof getTactics === "function" ? getTactics() : {};
    const fieldPlayers = slots
      .map((s) => ({ slot: s, p: squadObj[s.id] }))
      .filter((e) => e.p);
    if (fieldPlayers.length === 0) return null;

    const pitchStats = st.pitch?.stats || {};
    const uShots = Number(pitchStats.userShots) || 0;
    const oShots = Number(pitchStats.oppShots) || 0;
    const userNodes = Array.isArray(st.pitch?.userNodes) ? st.pitch.userNodes : [];
    const outfieldNodes = userNodes.filter((n) => n.role !== "GK");
    const avgOutfieldStam = outfieldNodes.length > 0
      ? outfieldNodes.reduce((acc, n) => acc + (Number(n.stamina) || 80), 0) / outfieldNodes.length
      : 82;
    let lowestStamEntry = null;
    if (outfieldNodes.length > 0) {
      const sortedByStam = outfieldNodes.slice().sort((a, b) => (a.stamina || 80) - (b.stamina || 80));
      const lowNode = sortedByStam[0];
      if (lowNode && (lowNode.stamina || 80) < 70) {
        lowestStamEntry = fieldPlayers.find((e) => e.p.id === lowNode.player?.id) || null;
      }
    }

    const cap = fieldPlayers.find((e) => e.p.id === tac.captainPlayerId)
      || fieldPlayers.find((e) => resolveInazumaPersona(e.p).voice === "CAPTAIN_FIRE")
      || fieldPlayers[0];
    const fwStar = fieldPlayers.find((e) => e.slot.role === "FW") || cap;
    const mfStar = fieldPlayers.find((e) => e.p.id !== fwStar.p.id && (e.slot.role === "MF" || resolveInazumaPersona(e.p).voice === "TACTICIAN"))
      || fieldPlayers.find((e) => e.slot.role === "MF")
      || fieldPlayers.find((e) => e.p.id !== cap.p.id)
      || cap;
    const dfStar = fieldPlayers.find((e) => e.slot.role === "DF" && resolveInazumaPersona(e.p).voice === "STOIC_WALL")
      || fieldPlayers.find((e) => e.slot.role === "DF")
      || fieldPlayers.find((e) => e.slot.role === "GK")
      || cap;
    const gk = fieldPlayers.find((e) => e.slot.role === "GK") || dfStar;

    const spriteFor = (entry) =>
      typeof getPlayerFormSprite === "function" ? getPlayerFormSprite(entry.p, entry.slot.role) : (entry.p.sprite || "");

    const goalNames = Array.isArray(st.goalsUser) ? st.goalsUser.map((g) => g?.name).filter(Boolean) : [];
    const lastGoalName = goalNames.length > 0 ? goalNames[goalNames.length - 1] : null;
    const scorerEntry = lastGoalName ? fieldPlayers.find((e) => e.p.name === lastGoalName) : null;

    const isWinning = diff > 0;
    const isLosing = diff < 0;
    const branchKey = diff >= 2
      ? "WIN_BIG"
      : diff === 1
      ? "WIN"
      : diff === 0
      ? "DRAW"
      : diff === -1
      ? "LOSS"
      : "LOSS_BIG";

    const statusKind = isLosing ? "LOSE" : isWinning ? "WIN" : "DRAW";
    const statusTag = branchKey === "LOSS_BIG"
      ? "VIRADA HISTÓRICA!"
      : branchKey === "LOSS"
      ? "VIRADA NO 2º TEMPO!"
      : branchKey === "WIN_BIG"
      ? "VANTAGEM SÓLIDA!"
      : branchKey === "WIN"
      ? "SEGURE A VANTAGEM!"
      : "TUDO EM ABERTO!";

    const lead1 = isLosing
      ? (fwStar.p.id !== gk.p.id ? fwStar : cap)
      : isWinning
      ? (scorerEntry && scorerEntry.p.id !== gk.p.id ? scorerEntry : (fwStar.p.id !== gk.p.id ? fwStar : cap))
      : (mfStar.p.id !== gk.p.id ? mfStar : cap);

    const lead2Candidates = isWinning
      ? [lowestStamEntry, dfStar, gk, mfStar, cap]
      : isLosing && oShots > uShots + 2
      ? [dfStar, gk, mfStar, cap]
      : [dfStar, gk, mfStar, fwStar, cap];
    const lead2 = lead2Candidates.find((c) => c && c.p.id !== lead1.p.id)
      || fieldPlayers.find((e) => e.p.id !== lead1.p.id)
      || lead1;

    const pLead1 = resolveInazumaPersona(lead1.p);
    const pLead2 = resolveInazumaPersona(lead2.p);
    const n1 = shortFirstName(lead1.p);
    const n2 = shortFirstName(lead2.p);
    const gkFirst = lead2.p.id === gk.p.id ? "a defesa" : shortFirstName(gk.p);
    const fwFirst = lead2.p.id === fwStar.p.id ? "o nosso ataque" : shortFirstName(fwStar.p);
    const mfFirst = lead2.p.id === mfStar.p.id ? "o nosso meio" : shortFirstName(mfStar.p);
    const placar = `${uScore} x ${oScore}`;
    const scorerHint = scorerEntry ? (scorerEntry.p.id === lead1.p.id ? `a gente acertou o pé lá na frente` : `${shortFirstName(scorerEntry.p)} acertou o pé lá na frente`) : (fwStar.p.id === lead1.p.id ? `nosso ataque tá achando espaço na zaga deles` : `${fwFirst} tá achando espaço na zaga deles`);
    const stamHint = avgOutfieldStam < 68
      ? `o ritmo do 1º tempo cobrou fôlego das pernas`
      : `o time ainda tá com tanque cheio pra correr`;

    const htBanks = {
      WIN_BIG: {
        p1: [
          { key: "ht_wb_1a", text: `Que 1º tempo absurdo nesse ${placar}, galera!! ${scorerHint} e a marcação de ${oppName} não achou a cor da bola!` },
          { key: "ht_wb_1b", text: `Olha esse ${placar} em cima de ${oppName}! Quando a gente troca passe rápido pelo meio eles ficam completamente perdidos!` },
          { key: "ht_wb_1c", text: `Boa demais, ${n2}! Senti a defesa de ${oppName} batendo cabeça nos últimos dez minutos. Dá pra ampliar ainda mais na volta!` },
          { key: "ht_wb_1d", text: `Cada dividida ganha no ataque virou chance clara nesse ${placar}! Mantendo essa fome no 2º tempo a vitória sai gigante.` },
          { key: "ht_wb_1e", text: `Show coletivo nesse primeiro tempo contra ${oppName}! Todo mundo se olhou na hora certa pra construir esse ${placar}.` }
        ],
        p2: [
          { key: "ht_wb_2a", text: `Boa, ${n1}, mas olho aberto lá atrás! ${stamHint}, e um gol bobo de ${oppName} logo na volta acende o jogo de novo.` },
          { key: "ht_wb_2b", text: `Concordo com você, ${n1}! Só não podemos baixar a guarda agora: manter a linha compacta protege o ${gkFirst} até o apito final.` },
          { key: "ht_wb_2c", text: `Vantagem linda de ${placar}, pessoal! Se a gente girar a bola com calma no meio, ${oppName} vai cansar correndo atrás.` },
          { key: "ht_wb_2d", text: `Ninguém tira o pé não, hein ${n1}! Faltam 45 minutos pra fechar a tampa contra ${oppName} sem passar nenhum susto.` },
          { key: "ht_wb_2e", text: `Lá atrás tá tudo ligado aqui com o ${gkFirst}, ${n1}. Continuem mordendo na frente que a cobertura tá garantida!` }
        ]
      },
      WIN: {
        p1: [
          { key: "ht_w_1a", text: `${placar} suado até aqui contra ${oppName}! A vantagem é nossa, mas um gol de diferença deixa tudo aberto pro 2º tempo.` },
          { key: "ht_w_1b", text: `O lado direito de ${oppName} tá dando brecha toda hora, ${n2}! Se encaixarmos mais uma tabela ali o segundo gol sai!` },
          { key: "ht_w_1c", text: `Valeu pela entrega no 1º tempo, rapaziada! Segurar esse ${placar} agora é questão de cabeça fria e mais capricho na área.` },
          { key: "ht_w_1d", text: `Senti os zagueiros de ${oppName} cansando no fim do 1º tempo, ${n2}. No próximo contra-ataque rápido a bola entra!` },
          { key: "ht_w_1e", text: `Gol importante pra ir pro intervalo na frente com ${placar}! Agora é voltar ligados desde o primeiro segundo contra ${oppName}.` }
        ],
        p2: [
          { key: "ht_w_2a", text: `Verdade, ${n1}! ${oppName} vai voltar apertando tudo atrás do empate, então ninguém pode soltar o marcador no meio.` },
          { key: "ht_w_2b", text: `${stamHint}, ${n1}! Se a gente controlar o compasso com o ${mfFirst} no meio, tira o ímpeto de ${oppName} rapidinho.` },
          { key: "ht_w_2c", text: `Tô de olho neles aqui atrás com o ${gkFirst}, ${n1}. Se fecharmos a entrada da área, eles não empatam esse ${placar} nunca!` },
          { key: "ht_w_2d", text: `Boa leitura, ${n1}! Um gol de frente exige concentração dobrada na recomposição antes de pensar no segundo.` },
          { key: "ht_w_2e", text: `Fechado, ${n1}! Vamos segurar os primeiros dez minutos da volta sem dar espaço e matar o jogo na boa.` }
        ]
      },
      DRAW: {
        p1: [
          { key: "ht_d_1a", text: `${placar} travado contra ${oppName}! Falta só um passe mais limpo no último terço pra gente quebrar essa marcação.` },
          { key: "ht_d_1b", text: `Jogo parelho demais nesse ${placar}, ${n2}! Quem errar menos na saída de bola agora leva os três pontos.` },
          { key: "ht_d_1c", text: `A zaga de ${oppName} tá fechando o centro com tudo, galera. Se abrirmos o jogo pelos lados, o espaço aparece pro ${fwFirst}!` },
          { key: "ht_d_1d", text: `${uShots <= 1 && oShots <= 1 ? `Poucas chances limpas nesse ${placar}, mas o jogo tá na mão de quem acelerar primeiro.` : `Esse ${placar} lá e cá contra ${oppName} tá pegando fogo! Só falta calibrar a mira na área.`}` },
          { key: "ht_d_1e", text: `Respira fundo todo mundo! Primeiro tempo de ${placar} mostrou que dá pra ganhar de ${oppName} se a gente acreditar até o fim.` }
        ],
        p2: [
          { key: "ht_d_2a", text: `Exato, ${n1}! Se não dermos contra-ataque bobo pro ${oppName}, uma hora a bola limpa sobra pra gente decidir.` },
          { key: "ht_d_2b", text: `Olho na volta defensiva, ${n1}! Num ${placar} fechado assim, qualquer vacilo na frente do ${gkFirst} custa caro.` },
          { key: "ht_d_2c", text: `${stamHint}, pessoal. Conversa rápida no meio com o ${mfFirst} e já entramos ligados pra destravar ${oppName}!` },
          { key: "ht_d_2d", text: `Tamo muito vivos nesse jogo, ${n1}! Atrás a linha tá firme, na frente é só caprichar no último toque.` },
          { key: "ht_d_2e", text: `Combinado, ${n1}! Comunicação alta entre os setores que o gol da vitória sai nesse segundo tempo!` }
        ]
      },
      LOSS: {
        p1: [
          { key: "ht_l_1a", text: `Um gol atrás nesse ${placar} contra ${oppName} não é nada pra esse time!! É só ajustar a mira que a virada vem!` },
          { key: "ht_l_1b", text: `Senti a defesa de ${oppName} dando espaço quando a gente acelera, ${n2}! Se chegarmos com mais gente na área a bola entra!` },
          { key: "ht_l_1c", text: `Cabeça erguida, galera! Tomamos um golpe nesse ${placar}, mas ainda tem 45 minutos inteiros pra virar em cima de ${oppName}!` },
          { key: "ht_l_1d", text: `A bola já passou raspando duas vezes, ${n2}. Na próxima chance limpa contra ${oppName} a rede vai balançar!` },
          { key: "ht_l_1e", text: `Ninguém baixa a cabeça no vestiário não! Esse ${placar} contra ${oppName} tá totalmente ao nosso alcance no 2º tempo.` }
        ],
        p2: [
          { key: "ht_l_2a", text: `Isso mesmo, ${n1}! Só não podemos sair desesperados deixando a zaga exposta pros contra-ataques de ${oppName}.` },
          { key: "ht_l_2b", text: `${oShots > uShots + 2 ? `Eles finalizaram demais no 1º tempo, ${n1}! Vamos fechar o meio primeiro pra ajudar o ${gkFirst} e aí sim virar!` : `Concordo, ${n1}! Ajeitando o passe pelo meio com o ${mfFirst}, a virada vem naturalmente.`}` },
          { key: "ht_l_2c", text: `Lá atrás a gente segura a barra com o ${gkFirst}, ${n1}! Podem ir pra cima buscar o empate sem se desligar da marcação.` },
          { key: "ht_l_2d", text: `Respira, ${n1}, e joga simples nos primeiros minutos da volta! Empatando cedo o estádio vira todo a nosso favor!` },
          { key: "ht_l_2e", text: `Tamo fechado com você, ${n1}! Garra lá na frente e cobertura firme atrás pra virar esse ${placar}!` }
        ]
      },
      LOSS_BIG: {
        p1: [
          { key: "ht_lb_1a", text: `Esse ${placar} contra ${oppName} tá entalado na garganta, galera! Ainda tem um tempo inteiro pra mostrar orgulho e buscar uma virada histórica!` },
          { key: "ht_lb_1b", text: `Não acabou nada ainda!! Já viramos jogos piores que esse ${placar}, se sair um gol logo no começo, ${oppName} sente a pressão!` },
          { key: "ht_lb_1c", text: `Todo mundo olhando no olho aqui agora: ninguém desiste no intervalo! Vamos pra cima de ${oppName} morder cada bola!` },
          { key: "ht_lb_1d", text: `Erramos muito na transição nesse 1º tempo de ${placar}, ${n2}. Se a gente acertar o primeiro passe, o ataque decola!` },
          { key: "ht_lb_1e", text: `Esquece o tamanho desse ${placar} agora, rapaziada! Fazendo o primeiro gol nos primeiros dez minutos o jogo contra ${oppName} muda inteiro!` }
        ],
        p2: [
          { key: "ht_lb_2a", text: `Bora pra cima com tudo, ${n1}, mas sem esquecer a cobertura! Se levarmos mais um de ${oppName} fica impossível.` },
          { key: "ht_lb_2b", text: `É hora de fechar os dentes e lutar até o último segundo, ${n1}! Lá atrás ninguém passa fácil pelo ${gkFirst} no 2º tempo!` },
          { key: "ht_lb_2c", text: `Calma na hora de construir, ${n1}! Se jogarmos juntos e pararmos de rifar bola, a reação contra ${oppName} começa agora.` },
          { key: "ht_lb_2d", text: `Ninguém solta a mão de ninguém aqui dentro, ${n1}! O 2º tempo é nosso pra lavar a alma contra ${oppName}!` },
          { key: "ht_lb_2e", text: `Foco total na primeira bola da volta, ${n1}! Recuperar no meio e servir o ${fwFirst} rápido é o caminho pra buscar esse ${placar}!` }
        ]
      }
    };

    const bank = htBanks[branchKey] || htBanks.DRAW;
    const threadUsed = new Set();
    const picked1 = pickFreshWeighted(tourney, bank.p1, threadUsed);
    if (picked1?.text) threadUsed.add(String(picked1.text).trim().toLowerCase());
    const picked2 = pickFreshWeighted(tourney, bank.p2, threadUsed);

    const voiceLead1Prefix = isLosing
      ? ({ COLD_ACE: "Sem pânico. ", HOTHEAD: "Chega de aceitar isso! ", TACTICIAN: "Calma na leitura: ", REBEL_TROLL: "Olha a chance de virada épica: ", DIVINE_PRIDE: "Isso não combina com o nosso nível. ", STOIC_WALL: "Segura firme atrás primeiro. " }[pLead1.voice] || "")
      : isWinning
      ? ({ COLD_ACE: "Boa vantagem. ", HOTHEAD: "Segura essa pressão! ", TACTICIAN: "O plano entrou: ", REBEL_TROLL: "Eita que eles tão perdidos kkk ", DIVINE_PRIDE: "O palco é nosso. ", STOIC_WALL: "Linha firme até o fim. " }[pLead1.voice] || "")
      : "";
    const rawT1 = picked1?.text || bank.p1[0].text;
    const text1 = humanizeInaZapText(voiceLead1Prefix && !rawT1.toLowerCase().startsWith(voiceLead1Prefix.trim().toLowerCase().slice(0, 6)) ? voiceLead1Prefix + rawT1.charAt(0).toLowerCase() + rawT1.slice(1) : rawT1, lead1.p);
    const text2 = humanizeInaZapText(picked2?.text || bank.p2[0].text, lead2.p);

    const bubbles = [
      {
        name: lead1.p.name,
        roleLabel: lead1.p.id === cap.p.id ? "Capitão" : lead1.slot.role,
        role: lead1.slot.role,
        voiceLabel: pLead1.meta?.label || pLead1.label || "Líder",
        element: lead1.p.element || "Vento",
        sprite: spriteFor(lead1),
        tone: isLosing ? "tense" : isWinning ? "hype" : "idea",
        text: text1
      },
      {
        name: lead2.p.name,
        roleLabel: lead2.p.id === gk.p.id ? "Goleiro" : (lowestStamEntry && lead2.p.id === lowestStamEntry.p.id ? "Desgaste" : lead2.slot.role),
        role: lead2.slot.role,
        voiceLabel: pLead2.meta?.label || pLead2.label || "Titular",
        element: lead2.p.element || "Vento",
        sprite: spriteFor(lead2),
        tone: isWinning ? "calm" : "tense",
        text: text2
      }
    ];

    let rivalTaunt = null;
    try {
      const oppNodes = Array.isArray(st.pitch?.oppNodes) ? st.pitch.oppNodes : [];
      const oppRoster = Array.isArray(st.oppTeam?.players) ? st.oppTeam.players : [];
      let rivalActor = null;
      if (oppNodes.length > 0) {
        const oppSavesCount = Number(pitchStats.oppSaves) || 0;
        if (oppSavesCount >= 2 && uScore <= 1) {
          rivalActor = oppNodes.find((n) => n.role === "GK") || oppNodes[0];
        } else {
          rivalActor = oppNodes.slice().sort((a, b) => ((b.role === "GK" ? -10 : 12) + (b.power || 75)) - ((a.role === "GK" ? -10 : 12) + (a.power || 75)))[0];
        }
      } else if (oppRoster.length > 0) {
        rivalActor = oppRoster.find((p) => p && p.role !== "GK") || oppRoster[0];
      }
      if (rivalActor || st.oppTeam) {
        const rPlayer = rivalActor?.player || rivalActor || { id: st.oppTeam?.id || "opp", name: `Capitão de ${oppName}`, element: "Fogo" };
        const rName = rivalActor?.name || rPlayer.name || `Capitão de ${oppName}`;
        const rRole = rivalActor?.role || rPlayer.role || "FW";
        const rSprite = rivalActor?.sprite || (typeof getPlayerFormSprite === "function" ? getPlayerFormSprite(rPlayer, rRole) : "");
        const rPersona = resolveInazumaPersona({ ...rPlayer, name: rName, role: rRole });
        const rVoice = rPersona?.voice || "HOTHEAD";
        const rVoiceLabel = rPersona?.meta?.label || "Rival";
        const rivInfo = typeof getStoryRivalryInfo === "function" && st.oppTeam?.id ? getStoryRivalryInfo(st.oppTeam.id) : null;
        const heat = rivInfo?.heat || 0;
        const oppSaves = Number(pitchStats.oppSaves) || 0;
        const uG = Number(st.userScore ?? (Array.isArray(st.goalsUser) ? st.goalsUser.length : st.goalsUser)) || 0;
        const oG = Number(st.oppScore ?? (Array.isArray(st.goalsOpp) ? st.goalsOpp.length : st.goalsOpp)) || 0;
        const uName = typeof getActiveTeamName === "function" ? getActiveTeamName() : "seu time";
        const tauntCtx = oG > uG
          ? "AHEAD"
          : uG > oG
          ? "BEHIND"
          : "TIED";

        const oppAheadByVoice = {
          CAPTAIN_FIRE: [
            { key: "rv_a_cf1", text: `É isso, ${oppName}! Esse ${oG}×${uG} prova que o nosso time tem fogo de sobra! No 2º tempo vamos dobrar a entrega!` },
            { key: "rv_a_cf2", text: `Sentiu o peso da camisa de ${oppName}? Segurem o fôlego no intervalo porque o segundo tempo vai ser ainda mais intenso!` },
            { key: "rv_a_cf3", text: `Cada dividida ganha valeu demais nesse ${oG}×${uG}! Vamos voltar pro gramado com o mesmo coração!` },
            { key: "rv_a_cf4", text: `Boa vantagem, mas ninguém relaxa ainda! A torcida de ${oppName} quer ver a gente lutar até o apito final!` }
          ],
          COLD_ACE: [
            { key: "rv_a_ca1", text: `${oG}×${uG} é só o começo. Se deixarem a mesma brecha na volta do intervalo, ${oppName} liquida o placar.` },
            { key: "rv_a_ca2", text: `Vocês correm muito, mas não seguram nossa definição. Foco total pra fechar o jogo nos próximos minutos.` },
            { key: "rv_a_ca3", text: `Vantagem justa. Sem emoção desnecessária: mais dois lances limpos e o confronto acaba.` },
            { key: "rv_a_ca4", text: `A linha de vocês já cedeu espaço demais. Na volta, não vamos perdoar.` }
          ],
          TACTICIAN: [
            { key: "rv_a_tc1", text: `Nosso desenho tático travou a saída de vocês em ${oG}×${uG}. Vamos ajustar a linha pro 2º tempo não ter surpresa.` },
            { key: "rv_a_tc2", text: `Cada corredor que vocês deixaram aberto virou chance nossa. Boa sorte tentando decifrar no segundo tempo.` },
            { key: "rv_a_tc3", text: `Lemos o meio de campo inteiro até aqui. Se não mudarem a estrutura no vestiário, o placar só aumenta.` },
            { key: "rv_a_tc4", text: `${oG}×${uG} saiu exatamente do plano. Agora é controlar o relógio e fechar os espaços.` }
          ],
          HOTHEAD: [
            { key: "rv_a_hh1", text: `Hah! Cadê toda aquela marra agora, ${uName}? Tá ${oG}×${uG} pra ${oppName} e vamos atropelar ainda mais na volta!` },
            { key: "rv_a_hh2", text: `Achei que iam dar mais trabalho! Nossa equipe já pegou o ritmo de vocês e ninguém para a gente agora!` },
            { key: "rv_a_hh3", text: `É só isso que têm? Na segunda etapa vou passar correndo por cima da marcação de novo!` },
            { key: "rv_a_hh4", text: `Adrenalina lá em cima! ${oG}×${uG} ainda tá barato, quero mais gols no 2º tempo!` }
          ],
          REBEL_TROLL: [
            { key: "rv_a_rt1", text: `Olha só, ${oG}×${uG} antes mesmo do café ficar frio kkk! Querem que a gente tire o pé no 2º tempo ou aguenta mais?` },
            { key: "rv_a_rt2", text: `Vestiário de vocês deve estar uma alegria só agora, né? No segundo tempo a gente vai se divertir ainda mais.` },
            { key: "rv_a_rt3", text: `Já cansaram de correr atrás da sombra? Espera só o que eu guardei pros últimos minutos kkk!` },
            { key: "rv_a_rt4", text: `Tá fácil demais driblar por aqui... só cuidado pra não escorregar na volta do intervalo!` }
          ],
          DIVINE_PRIDE: [
            { key: "rv_a_dp1", text: `Previsível demais. ${oppName} domina o palco em ${oG}×${uG} e o segundo tempo será apenas a coroação.` },
            { key: "rv_a_dp2", text: `Tentaram acompanhar nosso brilho, mas falta classe pra segurar esse ritmo no segundo tempo.` },
            { key: "rv_a_dp3", text: `Há níveis diferentes em campo, e ${oG}×${uG} deixa isso cristalino.` },
            { key: "rv_a_dp4", text: `Descansem bastante no vestiário. A diferença técnica ainda vai aparecer muito mais.` }
          ],
          STOIC_WALL: [
            { key: "rv_a_sw1", text: `${oppSaves >= 2 ? `Já parei tudo até aqui (${oppSaves} defesas) e` : "Nossa defesa fechou a porta e"} o placar já mostra ${oG}×${uG}. No 2º tempo ninguém passa!` },
            { key: "rv_a_sw2", text: `Podem chutar de qualquer ângulo na segunda etapa. Nossa meta continua trancada hoje.` },
            { key: "rv_a_sw3", text: `Disciplina lá atrás é o que segura esse ${oG}×${uG}. Não vamos dar uma bola fácil.` },
            { key: "rv_a_sw4", text: `Nossa área está fechada. Qualquer tentativa de vocês vai parar no nosso muro.` }
          ],
          SPEED_SPARK: [
            { key: "rv_a_ss1", text: `Vocês ainda tão tentando ver a placa nesse ${oG}×${uG}! No 2º tempo vamos acelerar ainda mais!` },
            { key: "rv_a_ss2", text: `Se já estão sem perna agora, imagina quando eu arrancar de novo na volta do intervalo!` },
            { key: "rv_a_ss3", text: `Velocidade pura desmontou a marcação de ${uName}. Próxima etapa é pisar fundo!` },
            { key: "rv_a_ss4", text: `Nem deu tempo de respirar, né? Prepara o fôlego que eu nem comecei!` }
          ],
          HEART_TEAM: [
            { key: "rv_a_ht1", text: `O placar em ${oG}×${uG} veio porque todo mundo aqui se ajudou em campo. Vamos seguir unidos!` },
            { key: "rv_a_ht2", text: `Respeitamos muito ${uName}, mas nosso grupo tá jogando com a alma hoje!` },
            { key: "rv_a_ht3", text: `Cada passe bem dado mostrou a força do coletivo. Foco total pra fechar bem o jogo!` },
            { key: "rv_a_ht4", text: `Ninguém largou a mão de ninguém no 1º tempo, é assim que seguramos essa vantagem!` }
          ],
          CHILL_JOKER: [
            { key: "rv_a_cj1", text: `Eita, ${oG}×${uG} já? Nem suei direito ainda! Bora ver se o 2º tempo esquenta!` },
            { key: "rv_a_cj2", text: `Dá tempo de tomar uma água tranquila no vestiário enquanto a bola gira a nosso favor kkk!` },
            { key: "rv_a_cj3", text: `Clima ótimo desse lado da arquibancada! Mas ó, na volta não vamos bobear não!` },
            { key: "rv_a_cj4", text: `Jogando leve desse jeito até a bola entra mais fácil. Quero ver o que vocês inventam na volta!` }
          ]
        };

        const oppBehindByVoice = {
          CAPTAIN_FIRE: [
            { key: "rv_b_cf1", text: `Ainda estamos atrás no ${oG}×${uG}, mas ninguém em ${oppName} abaixa a cabeça! O 2º tempo vai pegar fogo!` },
            { key: "rv_b_cf2", text: `Não comemorem antes da hora, ${uName}! Já viramos jogos piores e vamos buscar cada bola!` },
            { key: "rv_b_cf3", text: `O jogo só acaba no apito final! Na volta vamos lutar com o dobro de garra!` },
            { key: "rv_b_cf4", text: `Dói estar em desvantagem, mas é agora que o caráter do nosso time aparece!` }
          ],
          COLD_ACE: [
            { key: "rv_b_ca1", text: `Vocês acham que ${uG}×${oG} garante vitória? Um vacilo na saída de bola e empatamos em dois lances.` },
            { key: "rv_b_ca2", text: `Primeiro tempo de vocês acabou. Agora começa a parte em que nossa mira não perdoa.` },
            { key: "rv_b_ca3", text: `A vantagem de ${uG}×${oG} é mínima. Basta uma brecha no segundo tempo.` },
            { key: "rv_b_ca4", text: `Não estamos preocupados. Agora que entendemos o ritmo de vocês, a virada é questão de tempo.` }
          ],
          TACTICIAN: [
            { key: "rv_b_tc1", text: `Já mapeamos o ponto fraco desse ${uG}×${oG}. Na volta do intervalo mudamos a marcação e viramos a chave.` },
            { key: "rv_b_tc2", text: `Aproveitaram o primeiro tempo, mas deixaram pistas demais de cansaço. O segundo tempo é xadrez nosso.` },
            { key: "rv_b_tc3", text: `Dois ajustes na saída de bola e esse bloco de ${uName} desmonta sozinho.` },
            { key: "rv_b_tc4", text: `O placar momentâneo em ${uG}×${oG} não reflete o que ajustamos para os próximos 45 minutos.` }
          ],
          HOTHEAD: [
            { key: "rv_b_hh1", text: `Tsc, essa vantagem de ${uG}×${oG} não vai durar dez minutos da segunda etapa! Vem pro choque se tiver coragem!` },
            { key: "rv_b_hh2", text: `Me irritaram nesse 1º tempo! Agora vamos voltar mordendo cada dividida até virar!` },
            { key: "rv_b_hh3", text: `Nem pisca! No primeiro chute limpo que eu achar na volta, eu rasgo essa rede!` },
            { key: "rv_b_hh4", text: `Aproveita o intervalo porque a pressão que vem agora vai sufocar vocês!` }
          ],
          REBEL_TROLL: [
            { key: "rv_b_rt1", text: `Bonitinho esse ${uG}×${oG} aí no placar, pena que tem 2º tempo pra estragar a festa de vocês kkk.` },
            { key: "rv_b_rt2", text: `Gastar toda a bateria no 1º tempo é clássico de novato. Quero só ver na reta final!` },
            { key: "rv_b_rt3", text: `Deram sorte na primeira metade, agora deixa eu mostrar o truque que eu guardei!` },
            { key: "rv_b_rt4", text: `Calma que eu só tava aquecendo a perna. Agora começa a parte divertida kkk!` }
          ],
          DIVINE_PRIDE: [
            { key: "rv_b_dp1", text: `Um tropeço momentâneo em ${uG}×${oG} não muda o desfecho. Quando acelerarmos de verdade, acabou o show.` },
            { key: "rv_b_dp2", text: `Apreciem essa vantagem temporária no intervalo. O 2º tempo pertence inteiramente a ${oppName}.` },
            { key: "rv_b_dp3", text: `A sorte sorriu para vocês uma vez. Não espere o mesmo milagre no segundo tempo.` },
            { key: "rv_b_dp4", text: `Já viramos páginas muito mais difíceis que esse ${uG}×${oG}. Preparem-se.` }
          ],
          STOIC_WALL: [
            { key: "rv_b_sw1", text: `Não entra mais nenhuma bola nas nossas redes hoje! Agora nosso ataque vai buscar esse ${uG}×${oG}!` },
            { key: "rv_b_sw2", text: `Fechei o cadeado pra segunda etapa. Podem segurar lá atrás que a reação começa no apito!` },
            { key: "rv_b_sw3", text: `Um erro atrás não se repete duas vezes. Na volta, nossa defesa vira fortaleza.` },
            { key: "rv_b_sw4", text: `Podem tentar ampliar, daqui pra frente não passa nem vento pela nossa área.` }
          ],
          SPEED_SPARK: [
            { key: "rv_b_ss1", text: `A vantagem de ${uG}×${oG} tá de pé só até eu ligar o turbo no 2º tempo!` },
            { key: "rv_b_ss2", text: `Quero ver a zaga de ${uName} acompanhar nosso ritmo na segunda etapa!` },
            { key: "rv_b_ss3", text: `Um lance de velocidade vira esse placar em segundos. Espera pra ver!` },
            { key: "rv_b_ss4", text: `Agora que sabemos o tempo de vocês, vou passar rasgando pelas pontas!` }
          ],
          HEART_TEAM: [
            { key: "rv_b_ht1", text: `Mesmo atrás em ${uG}×${oG}, ninguém solta a mão aqui! Vamos correr uns pelos outros na volta!` },
            { key: "rv_b_ht2", text: `É na dificuldade que a gente cresce. Segundo tempo vai ser de união total!` },
            { key: "rv_b_ht3", text: `Respeitamos o 1º tempo de vocês, mas não vamos entregar esse jogo sem lutar até o fim!` },
            { key: "rv_b_ht4", text: `Acreditamos até o último segundo, um gol de cada vez que a virada vem!` }
          ],
          CHILL_JOKER: [
            { key: "rv_b_cj1", text: `Ah, que susto nada! ${uG}×${oG} só deixa a virada mais emocionante kkk!` },
            { key: "rv_b_cj2", text: `Tava só dando uma colher de chá no 1º tempo. Agora bora jogar sério!` },
            { key: "rv_b_cj3", text: `Sem estresse do nosso lado, ainda tem um tempo inteiro pra virar esse placar!` },
            { key: "rv_b_cj4", text: `Adoro jogo com reviravolta! Segura firme na volta aí, ${uName}!` }
          ]
        };

        const oppTiedByVoice = {
          CAPTAIN_FIRE: [
            { key: "rv_t_cf1", text: `Empate em ${oG}×${uG} digno de decisão! Quem tiver mais coração no 2º tempo leva essa!` },
            { key: "rv_t_cf2", text: `Tá um jogaço contra ${uName}! Vamos voltar com tudo pra fazer nossa torcida explodir!` },
            { key: "rv_t_cf3", text: `Duelo parelho do jeito que a gente gosta! Que o 2º tempo pegue fogo!` },
            { key: "rv_t_cf4", text: `Zero espaço pra desistir nesse ${oG}×${uG}! Vamos decidir na garra!` }
          ],
          COLD_ACE: [
            { key: "rv_t_ca1", text: `Empate em ${oG}×${uG} no intervalo. A primeira bola limpa do 2º tempo decide o vencedor.` },
            { key: "rv_t_ca2", text: `Ninguém pisca agora. Quem errar o próximo passe perde pra ${oppName}.` },
            { key: "rv_t_ca3", text: `Equilíbrio absoluto até aqui. Na segunda etapa, a eficiência vai decidir.` },
            { key: "rv_t_ca4", text: `Tensão alta em ${oG}×${uG}. Vamos buscar uma única falha e encerrar a partida.` }
          ],
          TACTICIAN: [
            { key: "rv_t_tc1", text: `${oG}×${uG} equilibrado no papel, mas já vimos onde furar o bloqueio de ${uName} na volta.` },
            { key: "rv_t_tc2", text: `Primeiro tempo de estudo completo. No segundo, nosso ajuste vai pesar.` },
            { key: "rv_t_tc3", text: `Partida de xadrez puro. Quem errar o primeiro movimento perde o meio-campo.` },
            { key: "rv_t_tc4", text: `Cada setor se anulou até aqui. Na volta, vamos atacar o lado mais fraco.` }
          ],
          HOTHEAD: [
            { key: "rv_t_hh1", text: `${oG}×${uG} é pouco! Quero arrancar a vitória na raça e calar o vestiário de ${uName} no 2º tempo!` },
            { key: "rv_t_hh2", text: `Até que estão aguentando a pressão, mas no segundo tempo quebramos esse empate na força!` },
            { key: "rv_t_hh3", text: `Empate não serve pra ninguém aqui! Na volta é tudo ou nada!` },
            { key: "rv_t_hh4", text: `Tô fervendo pra voltar pro campo logo! Alguém vai ter que cair nesse 2º tempo!` }
          ],
          REBEL_TROLL: [
            { key: "rv_t_rt1", text: `${oG}×${uG} bem travado, hein? Quero ver quem tem perna sobrando aos 80 minutos, kkk!` },
            { key: "rv_t_rt2", text: `Empate no intervalo com cheiro de treta no 2º tempo! Do jeito que a gente gosta.` },
            { key: "rv_t_rt3", text: `Até que vocês não correram da briga... agora quero ver segurar o meu segundo tempo kkk!` },
            { key: "rv_t_rt4", text: `Esse placar tá pedindo um lance maluco pra decidir. Pode deixar comigo!` }
          ],
          DIVINE_PRIDE: [
            { key: "rv_t_dp1", text: `Um empate em ${oG}×${uG} apenas adia o inevitável. Na volta mostramos a diferença técnica.` },
            { key: "rv_t_dp2", text: `Parabéns por resistirem um tempo inteiro. No segundo o nível sobe.` },
            { key: "rv_t_dp3", text: `Segurar o placar por 45 minutos é um mérito, mas não basta para nos parar.` },
            { key: "rv_t_dp4", text: `O roteiro da segunda etapa já está escrito a nosso favor.` }
          ],
          STOIC_WALL: [
            { key: "rv_t_sw1", text: `${oppSaves >= 2 ? `${oppSaves} defesas e contando!` : "Linha fechada!"} Nesse ${oG}×${uG}, nosso gol não abre pra ${uName} nem a pau.` },
            { key: "rv_t_sw2", text: `Empate sólido até aqui. Seguramos atrás e decidimos lá na frente.` },
            { key: "rv_t_sw3", text: `Cada duelo no limite. Nossa linha não vai rachar nesse segundo tempo.` },
            { key: "rv_t_sw4", text: `Tranca passada na área. Quem tiver paciência leva esse ${oG}×${uG}.` }
          ],
          SPEED_SPARK: [
            { key: "rv_t_ss1", text: `Empate quente em ${oG}×${uG}! Agora quero ver quem aguenta correr nos contra-ataques!` },
            { key: "rv_t_ss2", text: `O primeiro espaço livre na segunda etapa eu transformo em gol na velocidade!` },
            { key: "rv_t_ss3", text: `Boa correria de vocês até aqui. Na volta eu aumento o ritmo em dois níveis!` },
            { key: "rv_t_ss4", text: `Jogo aberto demais pro empate durar! Prepara as pernas!` }
          ],
          HEART_TEAM: [
            { key: "rv_t_ht1", text: `Que jogaço! ${oG}×${uG} mostra o quanto os dois times querem vencer!` },
            { key: "rv_t_ht2", text: `Muito respeito por ${uName}! Vamos decidir no esforço coletivo até o final!` },
            { key: "rv_t_ht3", text: `União e foco total agora, cada bola dividida vai fazer a diferença!` },
            { key: "rv_t_ht4", text: `Tudo em aberto! Quem jogar mais junto sai com a vitória hoje!` }
          ],
          CHILL_JOKER: [
            { key: "rv_t_cj1", text: `Clássico equilibrado em ${oG}×${uG}! Assim que é bom assistir, ou jogar kkk!` },
            { key: "rv_t_cj2", text: `Bora desempatar logo isso no 2º tempo pra ninguém ficar roendo unha!` },
            { key: "rv_t_cj3", text: `Olha só que jogo tenso! Respira fundo aí porque na volta vai ter emoção!` },
            { key: "rv_t_cj4", text: `Empate honesto até aqui, mas agora alguém vai ter que levar a melhor!` }
          ]
        };

        const table = tauntCtx === "AHEAD" ? oppAheadByVoice : tauntCtx === "BEHIND" ? oppBehindByVoice : oppTiedByVoice;
        const voiceGroup = table[rVoice] || table.HOTHEAD;
        const pickedTaunt = pickFreshWeighted(tourney, voiceGroup, threadUsed);
        const rawText = humanizeInaZapText(pickedTaunt?.text || voiceGroup[0].text, rPlayer);
        const cleanText = String(rawText || "").replace(/—|--/g, ", ");
        rivalTaunt = {
          speakerName: rName,
          speakerSprite: rSprite,
          speakerRole: rRole,
          clubName: oppName,
          voice: rVoice,
          voiceLabel: rVoiceLabel,
          heat,
          isHotRivalry: heat >= 45,
          text: cleanText
        };
      }
    } catch (_err) {
      rivalTaunt = null;
    }

    return { statusKind, statusTag, oppEmblem: st.oppTeam?.emblem || "", bubbles, rivalTaunt };
  }

  function generateRelampagoChampionChats(t, isWorldTitle = false) {
    if (!t || (typeof isStoryMode === "function" && isStoryMode())) return [];
    if (Array.isArray(t.championChats) && t.championChats.length > 0 && Boolean(t._championChatsWorld) === Boolean(isWorldTitle)) {
      return t.championChats;
    }
    const slots = typeof getSlots === "function" ? getSlots() : [];
    const tac = typeof getTactics === "function" ? getTactics() : {};
    const squadEntries = slots
      .map((s) => ({ slot: s, p: state?.squad?.[s.id] }))
      .filter((x) => x.p);
    if (squadEntries.length < 2) return [];

    const teamName = typeof getActiveTeamName === "function" ? getActiveTeamName() : "Dream Team";
    const lm = t.lastMatchMemory || {};
    const scoreTxt = lm.scoreText || `${t.stages?.[t.stageIndex]?.userScore || 2}×${t.stages?.[t.stageIndex]?.oppScore || 1}`;
    const oppName = lm.oppName || t.stages?.[t.stageIndex]?.oppTeam?.name || (isWorldTitle ? "Seleção Mundial" : "Instituto Imperial");
    const capEntry = squadEntries.find((x) => x.p.id === tac.captainPlayerId) || squadEntries[0];
    const heroEntry =
      squadEntries.find((x) => lm.heroId && String(x.p.id) === String(lm.heroId)) ||
      squadEntries.find((x) => x.slot.role === "FW" && x.p.id !== capEntry.p.id) ||
      squadEntries[1];
    const jokerEntry =
      squadEntries.find((x) => {
        if (x.p.id === capEntry.p.id || x.p.id === heroEntry.p.id) return false;
        const v = resolveInazumaPersona(x.p).voice;
        return v === "CHILL_JOKER" || v === "REBEL_TROLL" || v === "SPEED_SPARK";
      }) ||
      squadEntries.find((x) => x.p.id !== capEntry.p.id && x.p.id !== heroEntry.p.id) ||
      heroEntry;
    const gkEntry = squadEntries.find((x) => x.slot.role === "GK") || squadEntries[0];
    const tactEntry =
      squadEntries.find((x) => {
        if (x.p.id === capEntry.p.id || x.p.id === heroEntry.p.id || x.p.id === jokerEntry.p.id) return false;
        const v = resolveInazumaPersona(x.p).voice;
        return v === "TACTICIAN" || v === "STOIC_WALL" || v === "HEART_TEAM";
      }) ||
      squadEntries.find((x) => x.p.id !== capEntry.p.id && x.p.id !== jokerEntry.p.id) ||
      squadEntries.find((x) => x.p.id !== capEntry.p.id) ||
      gkEntry;

    const spr = (entry) =>
      typeof getPlayerFormSprite === "function"
        ? getPlayerFormSprite(entry.p, entry.slot.role)
        : entry.p.sprite || "";

    const titleScope = isWorldTitle ? "Mundial FFI" : "Futebol Fronteira";
    const pCap = resolveInazumaPersona(capEntry.p);
    const pHero = resolveInazumaPersona(heroEntry.p);
    const pJoker = resolveInazumaPersona(jokerEntry.p);
    const pTact = resolveInazumaPersona(tactEntry.p);

    const mkMsg = (idx, entry, pInfo, text, tone = "hype", minOffset = 0) => ({
      senderIdx: idx,
      speakerRole: "PLAYER",
      speakerName: entry.p.name,
      speakerSprite: spr(entry),
      roleTag: entry.slot.role,
      voiceLabel: pInfo.meta?.label || pInfo.label || "Titular",
      tone,
      time: `22:${String(10 + minOffset * 2).padStart(2, "0")}`,
      text: humanizeInaZapText(text, entry.p)
    });

    const openerCap = pCap.voice === "COLD_ACE"
      ? `${scoreTxt} contra ${oppName}. O troféu do ${titleScope} é nosso, trabalho limpo.`
      : pCap.voice === "TACTICIAN"
      ? `Missão cumprida no ${titleScope}! Fechamos ${scoreTxt} sobre ${oppName} com o plano encaixado do começo ao fim.`
      : `CAMPEÕES DO ${titleScope.toUpperCase()}!! Vencemos ${oppName} por ${scoreTxt}, ${formatClubGrammarPT(teamName).Subj} entrou para a história!`;

    const replyHero = pHero.voice === "COLD_ACE"
      ? (isWorldTitle ? `Demorou, mas levantamos a taça do mundo. Valeu pelo passe e pela confiança.` : `O Fronteira já é nosso. Agora quero ver quem segura a gente no Mundial.`)
      : pHero.voice === "DIVINE_PRIDE"
      ? `Um palco digno do ${teamName}! Cada jogada contra ${oppName} foi uma obra-prima.`
      : `A torcida não parou um segundo! Esse título do ${titleScope} é de cada um que correu até o apito final!`;

    const replyJoker = pJoker.voice === "REBEL_TROLL"
      ? `Falei ou não falei que ${oppName} não aguentava a pressão? Foto do troféu já vai pro mural kkk`
      : pJoker.voice === "COLD_ACE"
      ? `Comemorem hoje. Amanhã a régua sobe ainda mais.`
      : `Que campanha absurda! Já pode emoldurar a foto oficial de campeão ${formatClubGrammarPT(teamName).de}!`;

    const threads = [
      {
        id: `champ_locker_${isWorldTitle ? "world" : "ff"}`,
        category: "ELOGIO",
        topicTitle: isWorldTitle ? "🏆 Campeões do Mundo (FFI)!" : "🏆 Campeões do Futebol Fronteira!",
        resolved: false,
        baseTimeMin: 1330,
        interactionMode: "CLASSIC",
        participants: [
          { id: capEntry.p.id, name: capEntry.p.name, sprite: spr(capEntry), role: capEntry.slot.role, roleLabel: capEntry.slot.role, player: capEntry.p },
          { id: heroEntry.p.id, name: heroEntry.p.name, sprite: spr(heroEntry), role: heroEntry.slot.role, roleLabel: heroEntry.slot.role, player: heroEntry.p },
          { id: jokerEntry.p.id, name: jokerEntry.p.name, sprite: spr(jokerEntry), role: jokerEntry.slot.role, roleLabel: jokerEntry.slot.role, player: jokerEntry.p }
        ],
        messages: [
          mkMsg(0, capEntry, pCap, openerCap, "hype", 0),
          mkMsg(1, heroEntry, pHero, replyHero, "warm", 1),
          mkMsg(2, jokerEntry, pJoker, replyJoker, "hype", 2)
        ],
        choices: [
          {
            label: isWorldTitle ? "Comemorar a conquista eterna do elenco" : "Exaltar o título e mirar o Mundial",
            coachLine: isWorldTitle
              ? `Parabéns, campeões do mundo! Esse vestiário escreveu a maior campanha do ${teamName}!`
              : `Orgulho gigante dessa taça! Comemorem hoje, porque o mundo inteiro espera o ${teamName}!`,
            quality: "GREAT",
            reactions: [
              mkMsg(0, capEntry, pCap, isWorldTitle ? `Obrigado por acreditar na equipe do início ao fim, professor!` : `Pode contar com a gente no Mundial, professor, vamos com tudo!`, "hype", 4),
              mkMsg(1, heroEntry, pHero, `Bora eternizar essa foto de campeão do ${teamName}!`, "warm", 5)
            ]
          },
          {
            label: "Dedicar a taça ao trabalho tático e coletivo",
            coachLine: `Ninguém ganha um ${titleScope} sozinho. Cada ajuste de posição e treino na cidade trouxe essa taça!`,
            quality: "GOOD",
            reactions: [
              mkMsg(2, jokerEntry, pJoker, `Até quem ficou cansado correu dobrado hoje. Vestiário nota 10!`, "warm", 4),
              mkMsg(0, capEntry, pCap, `União total do elenco. Esse grupo merece!`, "hype", 5)
            ]
          }
        ]
      },
      {
        id: `champ_tribute_${isWorldTitle ? "world" : "ff"}`,
        category: "RESENHA",
        topicTitle: "📸 Bastidores & Mural de Campeão",
        resolved: false,
        baseTimeMin: 1345,
        interactionMode: "CLASSIC",
        participants: [
          { id: tactEntry.p.id, name: tactEntry.p.name, sprite: spr(tactEntry), role: tactEntry.slot.role, roleLabel: tactEntry.slot.role, player: tactEntry.p },
          { id: capEntry.p.id, name: capEntry.p.name, sprite: spr(capEntry), role: capEntry.slot.role, roleLabel: capEntry.slot.role, player: capEntry.p }
        ],
        messages: [
          mkMsg(0, tactEntry, pTact, `Professor, o quadro oficial de campeões ${formatClubGrammarPT(teamName).de} já tá sendo montado com nossas notas e artilharia! Quer deixar uma última palavra pra foto da campanha?`, "calm", 0),
          mkMsg(1, capEntry, pCap, `A gente tá esperando sua assinatura no vestiário antes de pendurar a foto campeã!`, "warm", 1)
        ],
        choices: [
          {
            label: "Assinar a foto oficial de Campeão",
            coachLine: `Assinado! ${teamName} campeão do ${titleScope}, pode eternizar o quadro!`,
            quality: "GREAT",
            reactions: [
              mkMsg(0, tactEntry, pTact, `Fechou! Mural atualizado com sucesso. Agora essa conquista fica marcada na história do clube!`, "hype", 3)
            ]
          },
          {
            label: "Elogiar a entrega silenciosa de todos os setores",
            coachLine: `Do goleiro ao camisa 9, cada setor brilhou na hora decisiva. Obrigado pela entrega!`,
            quality: "GOOD",
            reactions: [
              mkMsg(1, capEntry, pCap, `Essa mensagem fecha a campanha com chave de ouro, professor!`, "warm", 3)
            ]
          }
        ]
      }
    ];

    t.championChats = threads;
    t._championChatsWorld = Boolean(isWorldTitle);
    t.championChatActiveId = threads[0]?.id || null;
    if (typeof t.championInaZapOpen !== "boolean") {
      t.championInaZapOpen = false;
    }
    return threads;
  }

  const g = typeof window !== "undefined" ? window : globalThis;
  g.resolveInazumaPersona = resolveInazumaPersona;
  g.humanizeInaZapText = humanizeInaZapText;
  g.humanizeTacticalChangeForChat = humanizeTacticalChangeForChat;
  g.moveWithArticle = moveWithArticle;
  g.describeActorMoveAction = describeActorMoveAction;
  g.buildDynamicGroupChimeIns = buildDynamicGroupChimeIns;
  g.buildDynamicSilentResolution = buildDynamicSilentResolution;
  g.buildDynamicPostDecisionWrapUp = buildDynamicPostDecisionWrapUp;
  g.attachDynamicEmojiReactions = attachDynamicEmojiReactions;
  g.generateProceduralBetaChat = generateProceduralBetaChat;
  g.buildHalftimeLockerTalk = buildHalftimeLockerTalk;
  g.generateRelampagoChampionChats = generateRelampagoChampionChats;
  g.cleanInaZapLabel = cleanInaZapLabel;
  g.cleanSpokenClubName = cleanSpokenClubName;
  g.formatClubGrammarPT = formatClubGrammarPT;
  g.getPlayerGrammaticalGender = getPlayerGrammaticalGender;
  g.playerArt = playerArt;
  g.playerPron = playerPron;
  g.shortFirstName = shortFirstName;
  g.findSquadCanonicalTensionPair = findSquadCanonicalTensionPair;
  g.findSquadCanonicalBondPair = findSquadCanonicalBondPair;
})();
