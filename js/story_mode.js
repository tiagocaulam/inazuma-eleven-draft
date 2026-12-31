// ============================================================================
// MODO HISTÓRIA (WIP, FASES 1, 2 & 3)
// Status Puros (FOR/TEC/DEF/VEL/FIS), Prancheta sem Rerolls, Pré-Temporada,
// Liga Viva + Jornal InaNews, Substituições/Lesões/Faltas & Mundial de Clubes
// ============================================================================

const STORY_CANONICAL_ALIAS_MAP = {
  "kiyama hiroto": "kiyama_hiroto_tatsuya",
  "kiyama tatsuya": "kiyama_hiroto_tatsuya",
  "ichihoshi hikaru": "ichihoshi_hikaru_mitsuru",
  "ichihoshi mitsuru": "ichihoshi_hikaru_mitsuru"
};

const STORY_GAME_SCOUTS = [
  {"id":"scout_hibiki_seigou","name":"Seigou Hibiki","fullName":"Hibiki Seigou","pos":"GK","altPositions":[],"element":"Montanha","ovr":90,"hissatsu":"Mão Fantasma (God Hand) / Mão Demoníaca","moves":{"SH":["Tempestade Relâmpago (Inazuma Break)"],"OF":[],"DF":[],"GK":["Mão Fantasma (God Hand)","Soco Explosivo","Mão Demoníaca (Majin The Hand)","Mão Fantasma Tripla"]},"spriteUrl":"https://wsrv.nl/?url=static.wikia.nocookie.net/inazuma-eleven/images/3/3a/(YI)_Hibiki_Seigou_sprite.png&w=64&output=webp","_isGameScout":true},
  {"id":"scout_master_dragon","name":"Master Dragon","fullName":"Master Dragon","pos":"GK","altPositions":["DF"],"element":"Vento","ovr":91,"hissatsu":"Muralha do Dragão / Sopro Celestial","moves":{"SH":["Sopro do Dragão"],"OF":[],"DF":["A Montanha (The Mountain)"],"GK":["Muralha Infinita","Mão Celestial V","Rei Demônio (Maou)"]},"spriteUrl":"https://wsrv.nl/?url=static.wikia.nocookie.net/inazuma-eleven/images/1/11/Master_Dragon_sprite.png&w=64&output=webp","_isGameScout":true},
  {"id":"scout_kino_aki","name":"Aki Kino","fullName":"Kino Aki","pos":"GK","altPositions":["MF"],"element":"Montanha","ovr":87,"hissatsu":"Mão Fantasma / Escudo Acolhedor","moves":{"SH":[],"OF":["Passo Suave"],"DF":["O Muro (The Wall)"],"GK":["Mão Fantasma (God Hand)","Mão Demoníaca (Majin The Hand)","Mão Celestial"]},"spriteUrl":"https://wsrv.nl/?url=static.wikia.nocookie.net/inazuma-eleven/images/0/0d/(R)_Kino_Aki_sprite_(GO).png&w=64&output=webp","_isGameScout":true},
  {"id":"scout_sorano_aoi","name":"Aoi Sorano","fullName":"Sorano Aoi","pos":"GK","altPositions":["MF"],"element":"Floresta","ovr":84,"hissatsu":"Defesa Musical / Passo da Brisa","moves":{"SH":["A Fênix"],"OF":["Passo da Brisa (Soyokaze Step)"],"DF":[],"GK":["Mão Fantasma (God Hand)","Defesa Espiral","Mão Celestial"]},"spriteUrl":"https://wsrv.nl/?url=static.wikia.nocookie.net/inazuma-eleven/images/d/d9/(SR)_Sorano_Aoi_sprite.png&w=64&output=webp","_isGameScout":true},
  {"id":"scout_tetsukabe_ken","name":"Ken Tetsukabe","fullName":"Tetsukabe Ken","pos":"GK","altPositions":["DF"],"element":"Montanha","ovr":86,"hissatsu":"Muralha de Ferro / Parede Gigante","moves":{"SH":[],"OF":[],"DF":["O Muro (The Wall)"],"GK":["Muralha de Ferro","Parede Gigante","Punho Foguete"]},"spriteUrl":"https://wsrv.nl/?url=static.wikia.nocookie.net/inazuma-eleven/images/3/3c/(SPF)_Tetsukabe_Ken_sprite.png&w=64&output=webp","_isGameScout":true},
  {"id":"scout_tamakura_geki","name":"Geki Tamakura","fullName":"Tamakura Geki","pos":"GK","altPositions":["DF"],"element":"Montanha","ovr":83,"hissatsu":"Punho Foguete / Duplo Foguete","moves":{"SH":[],"OF":[],"DF":["Giro Gigante"],"GK":["Punho Foguete","Lâmina Mortal","Muralha de Aço"]},"spriteUrl":"https://wsrv.nl/?url=static.wikia.nocookie.net/inazuma-eleven/images/c/c9/(SPF)_Tamakura_Geki_sprite.png&w=64&output=webp","_isGameScout":true},
  {"id":"scout_kira_hitomiko","name":"Hitomiko Kira","fullName":"Kira Hitomiko","pos":"DF","altPositions":["FW","MF"],"element":"Floresta","ovr":87,"hissatsu":"Pinguins Espaciais / Cinturão de Asteroides","moves":{"SH":["Pinguins Espaciais","Tiro Astral"],"OF":["Dobra Espacial"],"DF":["Cinturão de Asteroides","Zona Sigma"],"GK":[]},"spriteUrl":"https://wsrv.nl/?url=static.wikia.nocookie.net/inazuma-eleven/images/c/c5/Kira_Hitomiko_sprite_(casual)_(GO).png&w=64&output=webp","_isGameScout":true},
  {"id":"scout_kudou_michiya","name":"Michiya Kudou","fullName":"Kudou Michiya","pos":"DF","altPositions":["MF"],"element":"Floresta","ovr":86,"hissatsu":"Zona Mortal 2 / Rede de Caça","moves":{"SH":["Zona Mortal 2"],"OF":["Bola Ilusória (Illusion Ball)"],"DF":["Rede de Caça (Hunter's Net)","Corte Giratório"],"GK":[]},"spriteUrl":"https://wsrv.nl/?url=static.wikia.nocookie.net/inazuma-eleven/images/2/28/(SG)_Kudou_Michiya_sprite_(coach).png&w=64&output=webp","_isGameScout":true},
  {"id":"scout_maeda_toshiie","name":"Toshiie Maeda","fullName":"Maeda Toshiie","pos":"DF","altPositions":["MF"],"element":"Fogo","ovr":86,"hissatsu":"Corte Vulcânico / Fogo Cruzado","moves":{"SH":["Tempestade Explosiva"],"OF":["Choque Ardente"],"DF":["Corte Vulcânico","Escudo Vulcânico","Ignite Steal"],"GK":[]},"spriteUrl":"https://wsrv.nl/?url=static.wikia.nocookie.net/inazuma-eleven/images/9/94/Maeda_Toshiie_sprite.png&w=64&output=webp","_isGameScout":true},
  {"id":"scout_kudou_fuyuka","name":"Fuyuka Kudou","fullName":"Kudou Fuyuka","pos":"DF","altPositions":["MF"],"element":"Floresta","ovr":85,"hissatsu":"Brilho Angelical / Rede Protetora","moves":{"SH":["Borboleta dos Sonhos"],"OF":["Passo Celestial"],"DF":["A Névoa (The Mist)","Dança da Neve"],"GK":[]},"spriteUrl":"https://wsrv.nl/?url=static.wikia.nocookie.net/inazuma-eleven/images/3/34/(R)_Kudou_Fuyuka_sprite_(GO).png&w=64&output=webp","_isGameScout":true},
  {"id":"scout_hayate_hayato","name":"Hayato Hayate","fullName":"Hayate Hayato","pos":"DF","altPositions":["MF"],"element":"Vento","ovr":85,"hissatsu":"Deus do Vento / Roda do Inferno","moves":{"SH":[],"OF":["Deus do Vento (Shippuu Dash)","Finta Transparente"],"DF":["Defesa de Clones","Roda do Inferno","Zona Tática"],"GK":[]},"spriteUrl":"https://wsrv.nl/?url=static.wikia.nocookie.net/inazuma-eleven/images/0/0a/(SPF)_Hayate_Hayato_sprite.png&w=64&output=webp","_isGameScout":true},
  {"id":"scout_miyasaka_ryou","name":"Ryou Miyasaka","fullName":"Miyasaka Ryou","pos":"DF","altPositions":["MF"],"element":"Vento","ovr":84,"hissatsu":"Vendaval Eterno / Ciclone","moves":{"SH":["Vendaval Eterno"],"OF":["Deus do Vento (Shippuu Dash)","Finta Elétrica"],"DF":["Ciclone","Redemoinho"],"GK":[]},"spriteUrl":"https://wsrv.nl/?url=static.wikia.nocookie.net/inazuma-eleven/images/4/44/(R_IE2-IE3)_Miyasaka_Ryou_sprite.png&w=64&output=webp","_isGameScout":true},
  {"id":"scout_niwa_nagahide","name":"Nagahide Niwa","fullName":"Niwa Nagahide","pos":"DF","altPositions":["GK"],"element":"Montanha","ovr":84,"hissatsu":"A Montanha / Tremor de Pedra","moves":{"SH":[],"OF":["Giro do Tatu"],"DF":["A Montanha (The Mountain)","Terremoto Mega","Prisão de Pedra"],"GK":[]},"spriteUrl":"https://wsrv.nl/?url=static.wikia.nocookie.net/inazuma-eleven/images/4/47/Niwa_Nagahide_sprite_(uniform).png&w=64&output=webp","_isGameScout":true},
  {"id":"scout_goyou_takeshi","name":"Takeshi Goyou","fullName":"Goyou Takeshi","pos":"DF","altPositions":["MF"],"element":"Vento","ovr":84,"hissatsu":"Zona Tática / Super Varredura","moves":{"SH":[],"OF":["Super Varredura"],"DF":["Zona Tática","Zona Sigma","Martelo do Juízo"],"GK":[]},"spriteUrl":"https://wsrv.nl/?url=static.wikia.nocookie.net/inazuma-eleven/images/c/cf/(SPF)_Goyou_Takeshi_sprite.png&w=64&output=webp","_isGameScout":true},
  {"id":"scout_hiichi_mira","name":"Chura","fullName":"Hiichi Mira","pos":"DF","altPositions":["MF"],"element":"Fogo","ovr":83,"hissatsu":"Dança das Chamas / Corte Vulcânico","moves":{"SH":[],"OF":["Véu de Chamas"],"DF":["Corte Vulcânico","Ignite Steal","Bloqueio Ardente"],"GK":[]},"spriteUrl":"https://wsrv.nl/?url=static.wikia.nocookie.net/inazuma-eleven/images/9/92/Chura_sprite.png&w=64&output=webp","_isGameScout":true},
  {"id":"scout_hazekura_utsuki","name":"Hazekura","fullName":"Hazekura Utsuki","pos":"DF","altPositions":["MF"],"element":"Vento","ovr":83,"hissatsu":"Ponte Espiral / Vento Cortante","moves":{"SH":[],"OF":["Dança do Deus do Vento"],"DF":["Redemoinho","Ciclone Duplo","Espiral Cortante"],"GK":[]},"spriteUrl":"https://wsrv.nl/?url=static.wikia.nocookie.net/inazuma-eleven/images/5/5a/Hazekura_sprite_(GO).png&w=64&output=webp","_isGameScout":true},
  {"id":"scout_sakura_tamon","name":"Tamon Sakura","fullName":"Sakura Tamon","pos":"DF","altPositions":[],"element":"Floresta","ovr":82,"hissatsu":"Escudo Corporal / Circo de Bloqueio","moves":{"SH":["Cabeçada Brutal"],"OF":[],"DF":["Escudo Corporal","Circo de Bloqueio","Zona Tática"],"GK":[]},"spriteUrl":"https://wsrv.nl/?url=static.wikia.nocookie.net/inazuma-eleven/images/4/47/(SPF)_Sakura_Tamon_sprite.png&w=64&output=webp","_isGameScout":true},
  {"id":"scout_sumisu_eiji","name":"Eiji Smith","fullName":"Sumisu Eiji","pos":"DF","altPositions":[],"element":"Floresta","ovr":82,"hissatsu":"Bloqueio Tenaz / Proteção Segura","moves":{"SH":[],"OF":[],"DF":["Escudo Corporal","Super Varredura","Barragem de Pedra"],"GK":[]},"spriteUrl":"https://wsrv.nl/?url=static.wikia.nocookie.net/inazuma-eleven/images/e/eb/(SPF)_Sumisu_Eiji_sprite.png&w=64&output=webp","_isGameScout":true},
  {"id":"scout_zaizen_touko","name":"Touko Zaizen","fullName":"Zaizen Touko","pos":"MF","altPositions":["DF"],"element":"Vento","ovr":89,"hissatsu":"A Torre (The Tower) / Torre Perfeita","moves":{"SH":["A Fênix"],"OF":["Aikido","Ciclo Arco-Íris"],"DF":["A Torre (The Tower)","Torre Perfeita","Muralha de Atlântida"],"GK":[]},"spriteUrl":"https://wsrv.nl/?url=static.wikia.nocookie.net/inazuma-eleven/images/a/aa/(R)_Zaizen_Touko_sprite_(GO).png&w=64&output=webp","_isGameScout":true},
  {"id":"scout_otonashi_haruna","name":"Haruna Otonashi","fullName":"Otonashi Haruna","pos":"MF","altPositions":["FW"],"element":"Vento","ovr":86,"hissatsu":"Bola Ilusória / Campos Assassinos / Zona Mortal 2","moves":{"SH":["Zona Mortal 2"],"OF":["Bola Ilusória (Illusion Ball)","Campos Assassinos (Killer Fields)","Dobra Espacial"],"DF":["Corte Giratório"],"GK":[]},"spriteUrl":"https://wsrv.nl/?url=static.wikia.nocookie.net/inazuma-eleven/images/3/35/(R)_Otonashi_Haruna_sprite_(GO).png&w=64&output=webp","_isGameScout":true},
  {"id":"scout_ootani_tsukushi","name":"Tsukushi Ootani","fullName":"Ootani Tsukushi","pos":"MF","altPositions":["DF"],"element":"Floresta","ovr":85,"hissatsu":"Passe Estratégico / Dança das Flores","moves":{"SH":["Fortíssimo"],"OF":["Finta de Clones","Chuva de Fitas"],"DF":["Corte Giratório"],"GK":[]},"spriteUrl":"https://wsrv.nl/?url=static.wikia.nocookie.net/inazuma-eleven/images/b/b7/(R)_Ootani_Tsukushi_sprite_(GO).png&w=64&output=webp","_isGameScout":true},
  {"id":"scout_tateno_mai","name":"Mai Tateno","fullName":"Tateno Mai","pos":"MF","altPositions":["FW"],"element":"Vento","ovr":84,"hissatsu":"Aikido / Revolução V","moves":{"SH":["Revolução V"],"OF":["Aikido","Dança do Deus do Vento"],"DF":["A Torre (The Tower)"],"GK":[]},"spriteUrl":"https://wsrv.nl/?url=static.wikia.nocookie.net/inazuma-eleven/images/b/b8/(SPF)_Tateno_Mai_sprite.png&w=64&output=webp","_isGameScout":true},
  {"id":"scout_yamana_akane","name":"Akane Yamana","fullName":"Yamana Akane","pos":"MF","altPositions":[],"element":"Vento","ovr":83,"hissatsu":"Sopro da Primavera / Passo Ágil","moves":{"SH":[],"OF":["Finta Ilusória","Brisa Estrelada"],"DF":["Rede de Caça (Hunter's Net)"],"GK":[]},"spriteUrl":"https://wsrv.nl/?url=static.wikia.nocookie.net/inazuma-eleven/images/9/9a/(SR)_Yamana_Akane_sprite.png&w=64&output=webp","_isGameScout":true},
  {"id":"scout_gokuhi_tsutomu","name":"Tsutomu Gokuhi","fullName":"Gokuhi Tsutomu","pos":"MF","altPositions":["FW"],"element":"Vento","ovr":83,"hissatsu":"Tiro Patriota / Dança das Chamas","moves":{"SH":["Chute de Assalto"],"OF":["Aikido","Dança das Chamas"],"DF":[],"GK":[]},"spriteUrl":"https://wsrv.nl/?url=static.wikia.nocookie.net/inazuma-eleven/images/f/ff/(SPF)_Gokuhi_Tsutomu_sprite.png&w=64&output=webp","_isGameScout":true},
  {"id":"scout_inomata_kouji","name":"Iroha","fullName":"Inomata Kouji","pos":"MF","altPositions":["DF"],"element":"Floresta","ovr":82,"hissatsu":"Finta da Aranha / Neblina Profunda","moves":{"SH":[],"OF":["Finta Miragem","Finta Lateral"],"DF":["Névoa Profunda","Corte Giratório"],"GK":[]},"spriteUrl":"https://wsrv.nl/?url=static.wikia.nocookie.net/inazuma-eleven/images/7/7b/Iroha_sprite_(GO).png&w=64&output=webp","_isGameScout":true},
  {"id":"scout_sakite_masaru","name":"Masaru Sakite","fullName":"Sakite Masaru","pos":"MF","altPositions":["DF"],"element":"Floresta","ovr":82,"hissatsu":"Bomba Falsa / Lua Ultra","moves":{"SH":[],"OF":["Super Varredura","Lua Ultra"],"DF":["Zona Tática","Defesa de Clones"],"GK":[]},"spriteUrl":"https://wsrv.nl/?url=static.wikia.nocookie.net/inazuma-eleven/images/6/66/(SPF)_Sakite_Masaru_sprite.png&w=64&output=webp","_isGameScout":true},
  {"id":"scout_fran","name":"Fran","fullName":"Fran Destructcher","pos":"FW","altPositions":["MF"],"element":"Vento","ovr":93,"hissatsu":"Meteoro do Caos / Desespero Floral / Tudo ao Zero","moves":{"SH":["Meteoro do Caos","Desespero Floral","Explosão do Caos"],"OF":["Dobra Espacial","Olhar Dimensional"],"DF":["Bala de Ar"],"GK":[]},"spriteUrl":"https://wsrv.nl/?url=static.wikia.nocookie.net/inazuma-eleven/images/4/45/Fran_sprite.png&w=64&output=webp","_isGameScout":true},
  {"id":"scout_vampheny_vamp","name":"Vampheny Vamp","fullName":"Vampheny Vamp","pos":"FW","altPositions":["MF"],"element":"Floresta","ovr":92,"hissatsu":"Lorde Vampiro / Os Monstros / Presa Noturna","moves":{"SH":["Lorde Vampiro","Os Monstros","Lança das Trevas (Death Spear)"],"OF":["Dobra Sombria","Passo Fantasma"],"DF":[],"GK":[]},"spriteUrl":"https://wsrv.nl/?url=static.wikia.nocookie.net/inazuma-eleven/images/c/c1/(V)_Vampheny_Vamp_sprite_(MM)_(VR).png&w=64&output=webp","_isGameScout":true},
  {"id":"scout_asta","name":"Asta","fullName":"Asta Destructcher","pos":"FW","altPositions":["DF"],"element":"Fogo","ovr":91,"hissatsu":"Tempestade Dimensional / Rocha Asterisco","moves":{"SH":["Tempestade Dimensional","Tempestade Solar","Triângulo ZZ"],"OF":["Investida Flamejante"],"DF":["Rocha Asterisco","Corte Dimensional"],"GK":[]},"spriteUrl":"https://wsrv.nl/?url=static.wikia.nocookie.net/inazuma-eleven/images/9/95/Asta_sprite.png&w=64&output=webp","_isGameScout":true},
  {"id":"scout_tsurugi_yuuichi","name":"Yuuichi Tsurugi","fullName":"Tsurugi Yuuichi","pos":"FW","altPositions":["MF"],"element":"Fogo","ovr":91,"hissatsu":"Espada da Morte / Grande Explosão / Caos Duplo","moves":{"SH":["Espada da Morte (Death Sword)","Grande Explosão","Queda Mortal (Death Drop)"],"OF":["Drible Veloz"],"DF":[],"GK":[]},"spriteUrl":"https://wsrv.nl/?url=static.wikia.nocookie.net/inazuma-eleven/images/7/73/Tsurugi_Yuuichi_sprite.png&w=64&output=webp","_isGameScout":true},
  {"id":"scout_gouenji_masato","name":"Masato Gouenji","fullName":"Gouenji Masato","pos":"FW","altPositions":["MF"],"element":"Fogo","ovr":89,"hissatsu":"Furacão de Fogo / Tempestade Explosiva / Grande Fogo","moves":{"SH":["Furacão de Fogo (Fire Tornado)","Tempestade Explosiva","Grande Fogo"],"OF":["Investida Vendaval"],"DF":[],"GK":[]},"spriteUrl":"https://wsrv.nl/?url=static.wikia.nocookie.net/inazuma-eleven/images/d/db/(R)_Gouenji_Masato_sprite.png&w=64&output=webp","_isGameScout":true},
  {"id":"scout_raimon_natsumi","name":"Natsumi Raimon","fullName":"Raimon Natsumi","pos":"FW","altPositions":["MF"],"element":"Fogo","ovr":87,"hissatsu":"A Terra (The Earth) / Chute Balista","moves":{"SH":["A Terra (The Earth)","Chute Balista","Flecha de Amor"],"OF":["Passo Elegante"],"DF":[],"GK":[]},"spriteUrl":"https://wsrv.nl/?url=static.wikia.nocookie.net/inazuma-eleven/images/e/e7/(R)_Raimon_Natsumi_sprite_(GO).png&w=64&output=webp","_isGameScout":true},
  {"id":"scout_urabe_rica","name":"Rica Urabe","fullName":"Urabe Rica","pos":"FW","altPositions":["MF"],"element":"Floresta","ovr":86,"hissatsu":"Borboleta dos Sonhos / Chute Torre de Osaka","moves":{"SH":["Borboleta dos Sonhos","Chute Torre de Osaka","Chute Bolha Arco-Íris"],"OF":["Respingo de Rosa"],"DF":[],"GK":[]},"spriteUrl":"https://wsrv.nl/?url=static.wikia.nocookie.net/inazuma-eleven/images/c/cd/(R)_Urabe_Rica_sprite_(GO).png&w=64&output=webp","_isGameScout":true},
  {"id":"scout_seto_midori","name":"Midori Seto","fullName":"Seto Midori","pos":"FW","altPositions":["MF"],"element":"Fogo","ovr":85,"hissatsu":"Furacão de Fogo / Carga de Tigre","moves":{"SH":["Furacão de Fogo (Fire Tornado)","Bomba Explosiva"],"OF":["Finta Veloz"],"DF":[],"GK":[]},"spriteUrl":"https://wsrv.nl/?url=static.wikia.nocookie.net/inazuma-eleven/images/7/7c/(SR)_Seto_Midori_sprite.png&w=64&output=webp","_isGameScout":true},
  {"id":"scout_kisaragi_mako","name":"Mako Kisaragi","fullName":"Kisaragi Mako","pos":"FW","altPositions":["MF"],"element":"Floresta","ovr":84,"hissatsu":"Chute Relâmpago Infantil / Drible Saltitante","moves":{"SH":["Chute Espiral","Borboleta dos Sonhos"],"OF":["Passo da Brisa (Soyokaze Step)"],"DF":[],"GK":[]},"spriteUrl":"https://wsrv.nl/?url=static.wikia.nocookie.net/inazuma-eleven/images/3/3e/(IKFC_(GO))_Kisaragi_Mako_sprite.png&w=64&output=webp","_isGameScout":true},
  {"id":"scout_kagami_houko","name":"Houko Kagami","fullName":"Kagami Houko","pos":"FW","altPositions":["MF"],"element":"Fogo","ovr":84,"hissatsu":"Chute Espiral / Revolução V","moves":{"SH":["Chute Espiral","Revolução V","Tiro Seguro"],"OF":["Finta Elétrica"],"DF":[],"GK":[]},"spriteUrl":"https://wsrv.nl/?url=static.wikia.nocookie.net/inazuma-eleven/images/8/8f/(SPF)_Kagami_Houko_sprite.png&w=64&output=webp","_isGameScout":true},
  {"id":"scout_opera_utako","name":"Opera","fullName":"Opera Utako","pos":"FW","altPositions":["MF"],"element":"Montanha","ovr":83,"hissatsu":"Ária de Impacto / Chute Sônico","moves":{"SH":["Melodia Dissonante","Bomba Sônica"],"OF":["Finta Melódica"],"DF":[],"GK":[]},"spriteUrl":"https://wsrv.nl/?url=static.wikia.nocookie.net/inazuma-eleven/images/c/cc/Opera_sprite_(GO).png&w=64&output=webp","_isGameScout":true},
  {"id":"scout_kisoku_jun","name":"Jun Kisoku","fullName":"Kisoku Jun","pos":"FW","altPositions":[],"element":"Floresta","ovr":83,"hissatsu":"Disparo de Canhão / Bomba Tática","moves":{"SH":["Disparo de Canhão","Bomba Dinamite"],"OF":["Bomba Falsa"],"DF":[],"GK":[]},"spriteUrl":"https://wsrv.nl/?url=static.wikia.nocookie.net/inazuma-eleven/images/9/90/(SPF)_Kisoku_Jun_sprite.png&w=64&output=webp","_isGameScout":true},
  {"id":"scout_megane_kazuto","name":"Kazuto Megane","fullName":"Megane Kazuto","pos":"FW","altPositions":["MF"],"element":"Floresta","ovr":82,"hissatsu":"Colisão Óculos / Tiro Calculado","moves":{"SH":["Colisão Óculos","Tiro Duplo"],"OF":["Bola Ilusória (Illusion Ball)"],"DF":[],"GK":[]},"spriteUrl":"https://wsrv.nl/?url=static.wikia.nocookie.net/inazuma-eleven/images/7/71/(IJ-A)_Megane_Kazuto_sprite.png&w=64&output=webp","_isGameScout":true},
  {"id":"scout_hikage_linda","name":"Linda Hikage","fullName":"Hikage Linda","pos":"FW","altPositions":[],"element":"Vento","ovr":82,"hissatsu":"Tufão Giratório / Borboleta dos Sonhos","moves":{"SH":["Chute Giratório","Borboleta dos Sonhos"],"OF":["Tufão Giratório","Aikido"],"DF":[],"GK":[]},"spriteUrl":"https://wsrv.nl/?url=static.wikia.nocookie.net/inazuma-eleven/images/b/b5/(SPF)_Hikage_Linda_sprite.png&w=64&output=webp","_isGameScout":true}
];
STORY_GAME_SCOUTS.forEach((sc, idx) => {
  if (!sc.sprite && sc.spriteUrl) sc.sprite = sc.spriteUrl;
  if (!sc.number) sc.number = 10 + (idx % 89);
});
window.STORY_GAME_SCOUTS = STORY_GAME_SCOUTS;

function normalizeStoryPlayerKey(p) {
  const raw = typeof p === "string" ? p : (p?.fullName || p?.name || "");
  const norm = typeof normalizePlayerFullName === "function"
    ? normalizePlayerFullName(raw).trim().toLowerCase()
    : String(raw || "").trim().toLowerCase();
  return STORY_CANONICAL_ALIAS_MAP[norm] || norm;
}

function getEmblemFamilyKey(teamId) {
  const id = String(teamId || "").trim().toLowerCase();
  if (!id) return "";
  if (id === "raimon" || id === "shinsei_raimon" || id === "inakuni_raimon") return "fam_raimon";
  if (id === "teikoku_gakuen" || id === "henkaku_no_teikoku") return "fam_teikoku";
  if (id.startsWith("hakuren")) return "fam_hakuren";
  if (id.startsWith("kidokawa_seishuu")) return "fam_kidokawa";
  if (id.startsWith("protocol_omega")) return "fam_protocol_omega";
  if (id.startsWith("inazuma_japan")) return "fam_inazuma_japan";
  if (id === "unicorn" || id === "star_unicorn") return "fam_unicorn";
  return id;
}

function getAllOccupiedStoryPlayerKeys(sr = state.storyRun, opts = {}) {
  const keys = new Set();
  const addP = (p) => {
    if (!p) return;
    const k = normalizeStoryPlayerKey(p);
    if (k) keys.add(k);
  };
  Object.values(state.squad || {}).forEach(addP);
  if (!sr) return keys;
  (sr.bench || []).forEach(addP);
  (sr.usedFullNames || []).forEach((fn) => {
    if (fn) keys.add(normalizeStoryPlayerKey(fn));
  });
  (sr.leagueFullNames || []).forEach((fn) => {
    if (fn) keys.add(normalizeStoryPlayerKey(fn));
  });
  const addTeamsPlayers = (teams) => {
    (teams || []).forEach((tm) => {
      if (!tm || tm.isUser) return;
      (tm.players || []).forEach(addP);
    });
  };
  addTeamsPlayers(sr.league?.teams);
  addTeamsPlayers(sr.divisions?.serieA?.teams);
  addTeamsPlayers(sr.divisions?.serieB?.teams);
  if (!opts.ignoreFriendlyClubs) {
    addTeamsPlayers(sr.friendlyClubs);
    addTeamsPlayers(sr.preseason?.friendlyClubs);
  }
  (sr.cwc?.groups || []).forEach((g) => addTeamsPlayers(g?.teams));
  if (sr.cwc?.playInOpp) addTeamsPlayers([sr.cwc.playInOpp]);
  return keys;
}

function getAllUsedStoryEmblemFamilies(sr = state.storyRun) {
  const fams = new Set(["fam_raimon"]);
  if (!sr) return fams;
  const addTeam = (tm) => {
    if (!tm || tm.isUser) return;
    const fam = getEmblemFamilyKey(tm.sourceTeamId || tm.id);
    if (fam) fams.add(fam);
  };
  (sr.usedEmblemFamilies || []).forEach((f) => { if (f) fams.add(f); });
  (sr.league?.teams || []).forEach(addTeam);
  (sr.divisions?.serieA?.teams || []).forEach(addTeam);
  (sr.divisions?.serieB?.teams || []).forEach(addTeam);
  (sr.preseason?.friendlyClubs || []).forEach(addTeam);
  (sr.cwc?.groups || []).forEach((g) => (g?.teams || []).forEach(addTeam));
  if (sr.cwc?.playInOpp) addTeam(sr.cwc.playInOpp);
  return fams;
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

function applyStoryAttrGain(player, role = null, amount = 2, opts = {}) {
  if (!player || amount <= 0) return {};
  if (!player.bonusStats || typeof player.bonusStats !== "object") {
    player.bonusStats = { for: 0, tec: 0, def: 0, vel: 0, fis: 0 };
  }
  const r = role || player.pos || "MF";
  const mainGain = Math.max(1, Math.round(amount));
  const secGain = amount >= 2 ? Math.floor(amount * 0.6) : 0;

  if (opts.direct === true || typeof applyStoryStatDevelopment !== "function" || !(typeof isStoryStatOvrMode === "function" && isStoryStatOvrMode())) {
    const baseMap = typeof calcPlayerBaseStatMap === "function" ? calcPlayerBaseStatMap(player, r) : { for: 75, tec: 75, def: 75, vel: 75, fis: 75 };
    const addClamped = (k, d) => {
      if (d <= 0) return;
      const cur = Number(player.bonusStats[k]) || 0;
      const maxAllowed = Math.max(0, 99 - (Number(baseMap[k]) || 75));
      player.bonusStats[k] = Math.min(maxAllowed, cur + d);
    };
    if (r === "FW") {
      addClamped("for", mainGain);
      if (secGain > 0) addClamped("vel", secGain);
    } else if (r === "MF") {
      addClamped("tec", mainGain);
      if (secGain > 0) addClamped("vel", secGain);
    } else {
      addClamped("def", mainGain);
      if (secGain > 0) addClamped("fis", secGain);
    }
    return {};
  }

  const rawPts = {};
  if (r === "FW") {
    rawPts.for = Math.round(amount * 18);
    rawPts.vel = Math.max(0, Math.round(amount * 10));
  } else if (r === "MF") {
    rawPts.tec = Math.round(amount * 18);
    rawPts.vel = Math.max(0, Math.round(amount * 10));
  } else {
    rawPts.def = Math.round(amount * 18);
    rawPts.fis = Math.max(0, Math.round(amount * 10));
  }
  const devRes = applyStoryStatDevelopment(player, r, rawPts, opts);
  return devRes.statUps || {};
}

function applyStorySquadAttrGain(amount = 1, opts = {}) {
  const slots = typeof getSlots === "function" ? getSlots() : [];
  slots.forEach((slot) => {
    const p = state.squad?.[slot.id];
    if (p) applyStoryAttrGain(p, slot.role, amount, opts);
  });
}

function getStoryClubOvrCeiling(tm) {
  if (!tm || typeof tm !== "object") return 84;
  const tier = String(tm.tier || "").toUpperCase();
  const div = String(tm.division || "").toUpperCase();
  if (tier === "CWC_ELITE") return 95;
  if (tier === "CWC_CONTENDER") return 91;
  if (div === "SERIE_A") {
    if (tier === "TITLE") return 93;
    if (tier === "CONTENDER") return 89;
    return 86;
  }
  if (div === "SERIE_B") {
    if (tier === "TITLE") return 85;
    if (tier === "CONTENDER") return 82;
    return 79;
  }
  if (tier === "FRIENDLY_FORTE") return 93;
  if (tier === "FRIENDLY_EQ") return 89;
  return 85;
}

function purgeCompletedKeshinProgress(sr = state.storyRun) {
  if (!sr || typeof sr !== "object") return;
  const entries = typeof getAllStoryRosterEntries === "function" ? getAllStoryRosterEntries(sr) : [];
  const validKeys = new Set();
  const keshinOwnedKeys = new Set();
  const keshinOwnedIds = new Set();
  entries.forEach((e) => {
    const p = e?.player;
    if (!p) return;
    const pid = String(p.id || p.name || "");
    const pName = String(p.name || "");
    if (pid) validKeys.add(pid);
    if (pName) validKeys.add(pName);
    if (p.keshin) {
      if (pid) keshinOwnedKeys.add(pid);
      if (pName) keshinOwnedKeys.add(pName);
      if (p.id != null) keshinOwnedIds.add(String(p.id));
    }
  });

  if (sr.trainingProgress?.keshin && typeof sr.trainingProgress.keshin === "object") {
    Object.keys(sr.trainingProgress.keshin).forEach((k) => {
      if (!validKeys.has(k) || keshinOwnedKeys.has(k)) {
        delete sr.trainingProgress.keshin[k];
      }
    });
  }

  if (Array.isArray(sr.dailyRoutine?.secretSlots)) {
    sr.dailyRoutine.secretSlots = sr.dailyRoutine.secretSlots.filter((sl) => {
      if (!sl || typeof sl !== "object") return false;
      if (sl.kind !== "keshin") return true;
      const resolved = sl.playerRef && typeof resolveStoryRosterRef === "function"
        ? resolveStoryRosterRef(sl.playerRef, sr)
        : null;
      if (resolved?.player) {
        return !resolved.player.keshin;
      }
      const fallbackKey = String(sl.playerId || sl.key || "");
      if (fallbackKey && validKeys.has(fallbackKey) && !keshinOwnedKeys.has(fallbackKey)) {
        return true;
      }
      return false;
    });
  }

  if (Array.isArray(state.tournament?.pendingMatchQuests)) {
    state.tournament.pendingMatchQuests.forEach((q) => {
      if (!q || q.completed || q.kind !== "AWAKEN_KESHIN") return;
      const qid = q.playerId != null ? String(q.playerId) : "";
      const qName = String(q.playerName || "");
      if ((qid && (keshinOwnedIds.has(qid) || keshinOwnedKeys.has(qid))) || (qName && keshinOwnedKeys.has(qName))) {
        q.completed = true;
      }
    });
  }
}

function normalizeStoryProgressionSave(sr = state.storyRun) {
  if (!sr || typeof sr !== "object") return sr;
  purgeCompletedKeshinProgress(sr);
  if (sr.progressionModel === "STAT_OVR_V1") return sr;

  const statKeys = ["for", "tec", "def", "vel", "fis"];
  const softCapUserBonus = (val) => {
    const n = Math.max(0, Math.round(Number(val) || 0));
    return n <= 6 ? n : Math.round(6 + Math.sqrt((n - 6) * 4));
  };
  const clampPlayerStatsTo99 = (pl, role, transformFn) => {
    if (!pl || typeof pl !== "object") return;
    if (!pl.bonusStats || typeof pl.bonusStats !== "object") {
      pl.bonusStats = { for: 0, tec: 0, def: 0, vel: 0, fis: 0 };
    }
    if (!pl.statProg || typeof pl.statProg !== "object") {
      pl.statProg = { for: 0, tec: 0, def: 0, vel: 0, fis: 0 };
    }
    const baseMap = typeof calcPlayerBaseStatMap === "function" ? calcPlayerBaseStatMap(pl, role || pl.pos || "MF") : { for: 75, tec: 75, def: 75, vel: 75, fis: 75 };
    statKeys.forEach((k) => {
      const nextB = transformFn(pl.bonusStats[k]);
      const maxAllowed = Math.max(0, 99 - (Number(baseMap[k]) || 75));
      pl.bonusStats[k] = Math.max(0, Math.min(maxAllowed, nextB));
      pl.statProg[k] = Math.max(0, Math.min(99, Math.round(Number(pl.statProg[k]) || 0)));
    });
  };

  // Usuário (titulares + banco): preserva progresso conquistado com soft-cap e semente de storyDevPoints
  const userList = [
    ...Object.values(state.squad || {}).filter(Boolean),
    ...(Array.isArray(sr.bench) ? sr.bench.filter(Boolean) : [])
  ];
  userList.forEach((p) => {
    const prevLvl = Math.max(1, Number(p.level) || 1);
    p.storyDevPoints = Math.max(Number(p.storyDevPoints) || 0, (prevLvl - 1) * 140);
    clampPlayerStatsTo99(p, p.pos || "MF", softCapUserBonus);
    p.level = 1;
    p.xp = 0;
  });

  // Clubes da IA: zera inflação de Nv.30 e limita bonusStats por divisão/tier
  const seenTeams = new Set();
  const normalizeAiTeam = (tm) => {
    if (!tm || tm.isUser || seenTeams.has(tm) || !Array.isArray(tm.players)) return;
    seenTeams.add(tm);
    const tier = String(tm.tier || "").toUpperCase();
    const div = String(tm.division || "").toUpperCase();
    let maxBonus = 6;
    if (tier === "CWC_ELITE" || tier === "CWC_CONTENDER") maxBonus = 10;
    else if (div === "SERIE_A") maxBonus = tier === "TITLE" ? 8 : tier === "CONTENDER" ? 6 : 4;
    else if (div === "SERIE_B") maxBonus = tier === "TITLE" ? 4 : tier === "CONTENDER" ? 3 : 2;
    tm.players.forEach((p) => {
      if (!p) return;
      p._storyLiving = true;
      const prevLvl = Math.max(1, Number(p.level) || 1);
      p.storyDevPoints = Math.max(Number(p.storyDevPoints) || 0, (prevLvl - 1) * 100);
      p.level = 1;
      clampPlayerStatsTo99(p, p.pos || "MF", (v) => Math.min(maxBonus, Math.max(0, Math.round(Number(v) || 0))));
    });
  };

  (sr.league?.teams || []).forEach(normalizeAiTeam);
  (sr.divisions?.serieA?.teams || []).forEach(normalizeAiTeam);
  (sr.divisions?.serieB?.teams || []).forEach(normalizeAiTeam);
  (sr.friendlyClubs || []).forEach(normalizeAiTeam);
  (sr.preseason?.friendlyClubs || []).forEach(normalizeAiTeam);
  if (sr.cwc) {
    if (sr.cwc.playInOpp) normalizeAiTeam(sr.cwc.playInOpp);
    (sr.cwc.groups || []).forEach((g) => (g?.teams || []).forEach(normalizeAiTeam));
    if (sr.cwc.bracket) {
      (sr.cwc.bracket.qf || []).forEach((tie) => { normalizeAiTeam(tie?.a); normalizeAiTeam(tie?.b); });
      (sr.cwc.bracket.sf || []).forEach((tie) => { normalizeAiTeam(tie?.a); normalizeAiTeam(tie?.b); });
      if (sr.cwc.bracket.final) {
        normalizeAiTeam(sr.cwc.bracket.final.a);
        normalizeAiTeam(sr.cwc.bracket.final.b);
      }
    }
  }

  sr.progressionModel = "STAT_OVR_V1";
  return sr;
}

if (typeof window !== "undefined") {
  window.getStoryClubOvrCeiling = getStoryClubOvrCeiling;
  window.purgeCompletedKeshinProgress = purgeCompletedKeshinProgress;
  window.normalizeStoryProgressionSave = normalizeStoryProgressionSave;
}

function wrapStoryClipboardHTML(innerHTML, clipTitle = "PRANCHETA TÁTICA • MODO HISTÓRIA") {
  if (typeof isStoryMode !== "function" || !isStoryMode()) return innerHTML;
  return `
    <div class="story-clipboard-frame">
      <div class="story-clipboard-header">
        <div class="story-clip-clamp" aria-hidden="true"><span></span></div>
        <div class="story-clipboard-title-row">
          <span class="story-clip-label">${escapeHtml(clipTitle)}</span>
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
// ATO I, NARRAÇÃO INTERATIVA ESTILO RPG / VISUAL NOVEL (MODO HISTÓRIA WIP)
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
      text: "Treinador! A Liga Nacional Inazuma agora tem Série B e Série A. Você assume o novo clube na Série B (Ano 1) para conquistar o acesso e brilhar no Mundial!",
      visualHTML: `
        <div class="story-vn-emblem-hero">
          ${ffSrc ? `<img class="story-vn-hero-crest" src="${ffSrc}" alt="Federação Inazuma" />` : ""}
          <div class="story-vn-eyebrow">CARREIRA DE TÉCNICO • TEMPORADAS CONTÍNUAS</div>
          <h2 class="story-vn-hero-title">PROJETO CLUBE ESPECIAL</h2>
          <p class="story-vn-hero-sub">Da Série B à Série A, Copa Inazuma e Mundial de Clubes em Status Puros</p>
        </div>
      `
    },
    {
      bg: UI.stadiumBg || "",
      chapter: "ATO I · REGULAMENTO DA TEMPORADA",
      speakerIcon: ffSrc,
      speaker: "DIRETOR DA FEDERAÇÃO",
      text: "Cada divisão tem 10 clubes em 9 rodadas, sem jogadores repetidos no país! A Copa Inazuma reúne todos os 20 clubes (Série A + B) em Fase de Grupos e mata-mata, e na Série A o Top 2 vai ao Mundial (3º-4º ao Play-In).",
      visualHTML: `
        <div class="story-vn-visual-head">
          <div class="story-vn-eyebrow">REGRAS DO CAMPEONATO</div>
          <h3 class="story-vn-stage-title">Série B → Série A &amp; Copa Inazuma</h3>
        </div>
        <div class="story-vn-rules-strip">
          <div class="story-vn-rule-tile">
            <span class="story-vn-rule-kpi">10 CLUBES / DIV</span>
            <span class="story-vn-rule-desc">Série B (1º-2º sobe, 3º-6º Playoff) → Série A</span>
          </div>
          <div class="story-vn-rule-tile">
            <span class="story-vn-rule-kpi">ZERO CLONES</span>
            <span class="story-vn-rule-desc">Nenhum atleta repetido nas 2 divisões</span>
          </div>
          <div class="story-vn-rule-tile">
            <span class="story-vn-rule-kpi">COPA &amp; MUNDIAL</span>
            <span class="story-vn-rule-desc">Copa Inazuma (20 clubes) e Mundial Top 4</span>
          </div>
        </div>
      `
    },
    {
      bg: UI.locTraining || UI.stadiumBg || "",
      chapter: "ATO I · PRANCHETA & STATUS PUROS",
      speakerIcon: raimonSrc,
      speaker: "COMISSÃO TÉCNICA",
      text: "Na Prancheta Tática você monta seus 11 titulares na roleta (sem rerolls!). Os jogos usam Status Puros (FOR/TEC/DEF/VEL/FIS), Centro Técnico com rotina diária, Amistosos, Liga Viva e o jornal InaNews!",
      visualHTML: `
        <div class="story-vn-visual-head">
          <div class="story-vn-eyebrow">SEUS INSTRUMENTOS DE TREINADOR</div>
          <h3 class="story-vn-stage-title">Prancheta, Centro Técnico &amp; InaNews</h3>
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
            <span class="story-vn-rule-desc">Centro Técnico, Mercado &amp; InaNews</span>
          </div>
        </div>
      `
    },
    {
      bg: UI.locRiverbank || UI.stadiumBg || "",
      chapter: "ATO I · PENEIRAS NO CAMPINHO",
      speakerIcon: raimonSrc,
      speaker: "COMISSÃO TÉCNICA",
      text: "Seu elenco começa sem reservas, mas scouts e agentes livres 80+ disputam rachões 5x5 no Campinho! Vença esses duelos para contratar até 5 reservas, e fique de olho, pois outros clubes também contratam sem clube no InaNews.",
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
              <label for="story-intro-team-name">${(typeof getActiveUserEmblem === "function" ? getActiveUserEmblem() : raimonSrc) ? `<img src="${typeof getActiveUserEmblem === "function" ? getActiveUserEmblem() : raimonSrc}" alt="" class="inline-ui-icon" data-user-emblem-icon />` : ""} Nome do Seu Clube:</label>
              <input
                type="text"
                id="story-intro-team-name"
                class="draft-team-name-input"
                maxlength="28"
                placeholder="Ex: Inazuma Phoenix (padrão: Dream Team)"
                value="${escapeHtml(curName || "")}"
              />
            </div>
            ${typeof buildUserEmblemPickerHTML === "function" ? buildUserEmblemPickerHTML("story-intro-emblem-picker") : ""}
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
  if (typeof bindUserEmblemPicker === "function") {
    bindUserEmblemPicker(container);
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
        <p>Seu banco começa com <strong>6 vagas abertas</strong>, vença partidas <strong>5x5 no Campinho</strong> durante a temporada para contratar reservas livres.</p>
      </div>
      <div class="story-reveal-cta-col">
        <button class="ie-cmd-btn ie-cmd-green" id="btn-start-story-league">
          <span>INICIAR SÉRIE A (10 TIMES) ▶</span>
        </button>
      </div>
    </div>

    <div class="story-reveal-controls">
      <div class="story-reveal-name-group">
        <label for="draft-team-name-input">${(typeof getActiveUserEmblem === "function" ? getActiveUserEmblem() : "") ? `<img src="${getActiveUserEmblem()}" alt="" class="inline-ui-icon" data-user-emblem-icon />` : uiAssetIconHTML("raimonEmblem", "", "inline-ui-icon")} Clube:</label>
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
    ${typeof buildUserEmblemPickerHTML === "function" ? buildUserEmblemPickerHTML("story-reveal-emblem-picker") : ""}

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
  if (typeof bindUserEmblemPicker === "function") {
    bindUserEmblemPicker(container);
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
    stars: [1],
    core: [0, -1, -1, -2, -2, -3],
    role: [-3, -4, -4, -5],
    minOvr: 72,
    maxOvr: 95,
    label: "Amistoso Equilibrado"
  },
  FRIENDLY_EQ: {
    stars: [3, 2],
    core: [1, 1, 0, 0, -1],
    role: [-1, -2, -2, -3],
    minOvr: 76,
    maxOvr: 96,
    label: "Amistoso Forte"
  },
  FRIENDLY_FORTE: {
    stars: [4, 3, 2],
    core: [2, 1, 1, 0],
    role: [0, -1, -1, -2],
    minOvr: 80,
    maxOvr: 97,
    label: "Amistoso Elite"
  }
};

function createLivingStoryRivalPlayer(rawPlayer, role = "MF") {
  const m = rawPlayer?.moves || {};
  const obj = {
    ...rawPlayer,
    pos: rawPlayer.pos || role,
    _storyLiving: true,
    _isOpponent: true,
    moves: {
      SH: Array.isArray(m.SH) ? [...m.SH] : [],
      OF: Array.isArray(m.OF) ? [...m.OF] : [],
      DF: Array.isArray(m.DF) ? [...m.DF] : [],
      GK: Array.isArray(m.GK) ? [...m.GK] : []
    },
    level: Math.max(1, Number(rawPlayer.level) || 1),
    condition: typeof rawPlayer.condition === "number" ? rawPlayer.condition : 100,
    fatigueLoad: Number(rawPlayer.fatigueLoad) || 0,
    canonicalMoveTree: Array.isArray(rawPlayer.canonicalMoveTree) ? rawPlayer.canonicalMoveTree.map((x) => ({ ...x })) : null,
    bonusStats: { for: 0, tec: 0, def: 0, vel: 0, fis: 0, ...(rawPlayer.bonusStats || {}) },
    statProg: { for: 0, tec: 0, def: 0, vel: 0, fis: 0, ...(rawPlayer.statProg || {}) },
    storyDevPoints: Number(rawPlayer.storyDevPoints) || 0,
    bonusPower: 0,
    moveEvoCount: Number(rawPlayer.moveEvoCount) || 0,
    keshin: rawPlayer.keshin ? { ...rawPlayer.keshin } : null,
    learnedSecretManual: Boolean(rawPlayer.learnedSecretManual),
    learnedLvlMilestones: Array.isArray(rawPlayer.learnedLvlMilestones) ? [...rawPlayer.learnedLvlMilestones] : []
  };
  if (!rawPlayer._storyLiving && typeof applyStoryStarterMoveProgression === "function") {
    applyStoryStarterMoveProgression(obj, role, obj.level);
  }
  return obj;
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

const STORY_INVENTED_CLUB_NAMES = [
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
  "Volt Tigers",
  "Comet Hawks",
  "Azure Dragons",
  "Phantom Lynxes",
  "Titan Mammoths",
  "Spark Jaguars",
  "Meteor Condors",
  "Apex Panthers",
  "Tempest Vipers",
  "Granite Bisons",
  "Astral Phoenix",
  "Gale Cheetahs",
  "Obsidian Ravens",
  "Prism Griffins",
  "Nova Stallions",
  "Pulse Mantas",
  "Cyclone Hornets",
  "Zenith Eagles",
  "Vanguard Boars",
  "Sonic Swallows",
  "Cobalt Wyverns",
  "Ember Scorpions",
  "Glacier Orcas",
  "Horizon Jackals",
  "Dynasty Lions",
  "Blitz Dolphins",
  "Mirage Gazelles",
  "Summit Leopards",
  "Flash Wolves",
  "Zephyr Lions",
  "Ironclad Tigers",
  "Vortex Griffins",
  "Aurora Falcons",
  "Magma Rhinos",
  "Boreal Wolves",
  "Nova Ravens",
  "Lightning Lynx",
  "Thunder Eagles",
  "Cobalt Foxes",
  "Atlas Condors",
  "Radiant Bears",
  "Phantom Stags",
  "Solar Jaguars"
];
const STORY_FRIENDLY_INVENTED_CLUB_NAMES = STORY_INVENTED_CLUB_NAMES;

function pickUniqueInventedClubNames(count, usedSet = new Set()) {
  const usedNorm = new Set();
  usedSet.forEach((n) => {
    const k = String(n || "").trim().toLowerCase();
    if (k) usedNorm.add(k);
  });
  const picked = [];
  const shuffled = shuffleStoryCopy(STORY_INVENTED_CLUB_NAMES);
  for (const cand of shuffled) {
    if (picked.length >= count) break;
    const norm = String(cand || "").trim().toLowerCase();
    if (!norm || usedNorm.has(norm)) continue;
    usedNorm.add(norm);
    usedSet.add(cand);
    picked.push(cand);
  }
  let fallbackIdx = 1;
  while (picked.length < count) {
    const fb = `Inazuma United ${fallbackIdx++}`;
    const norm = fb.toLowerCase();
    if (usedNorm.has(norm)) continue;
    usedNorm.add(norm);
    usedSet.add(fb);
    picked.push(fb);
  }
  return picked;
}

function buildStoryFriendlyClubs(buckets, baseUsedKeys, freeAgentKeys, usedClubIds = new Set(), usedClubNames = new Set(), opts = {}) {
  const friendlyUsed = new Set([...baseUsedKeys, ...freeAgentKeys]);
  const userAvgOvr = Math.max(76, Math.min(93, Math.round(Number(opts.userAvgOvr) || (typeof calcSquadStats === "function" ? calcSquadStats().ovr : 80) || 80)));
  const userAvgLvl = Math.max(1, Math.min(30, Math.round(Number(opts.userAvgLvl) || (typeof getStorySquadAvgLevel === "function" ? getStorySquadAvgLevel() : 1) || 1)));
  const seasonNum = Math.max(1, Number(opts.seasonNumber) || 1);
  const formsPool = shuffleStoryCopy(["4-3-3", "4-4-2", "3-5-2", "4-2-3-1", "3-4-3"]);

  const defs = [
    {
      id: "story_friendly_eq_1",
      difficulty: "EQUILIBRADO",
      diffLabel: "Equilibrado · Teste Tático",
      desc: "Elenco competitivo na faixa do seu time, bom para testar esquema, reservas e bola aérea.",
      name: "Big Eleven",
      tier: "FRIENDLY_LEVE",
      formKey: formsPool[0] || "4-4-2",
      baseCenter: Math.max(77, userAvgOvr - 2),
      maxCapOvr: Math.min(94, userAvgOvr + 2),
      targetLvl: Math.max(1, userAvgLvl - 1),
      attrBoost: 0,
      xpReward: 95,
      emblem: UI.ffLogo || UI.raimonEmblem || ""
    },
    {
      id: "story_friendly_forte_2",
      difficulty: "FORTE",
      diffLabel: "Forte · Duelo Direto",
      desc: "Adversário forte do mesmo nível ou acima para exigir boas escolhas táticas.",
      name: "Storm Giraffes",
      tier: "FRIENDLY_EQ",
      formKey: formsPool[1] || "4-3-3",
      baseCenter: Math.min(95, Math.max(80, userAvgOvr + 1)),
      maxCapOvr: Math.min(96, userAvgOvr + 4),
      targetLvl: userAvgLvl,
      attrBoost: 1,
      xpReward: 130,
      emblem: UI.ffLogo || UI.raimonEmblem || ""
    },
    {
      id: "story_friendly_elite_3",
      difficulty: "ELITE",
      diffLabel: "Elite · Desafio Pesado",
      desc: "Clube convidado de alto nível para testar limites do elenco (+recompensa máxima de XP).",
      name: "Thunder Foxes",
      tier: "FRIENDLY_FORTE",
      formKey: formsPool[2] || "3-5-2",
      baseCenter: Math.min(96, Math.max(83, userAvgOvr + 4)),
      maxCapOvr: 97,
      targetLvl: Math.min(30, userAvgLvl + 1),
      attrBoost: 2,
      xpReward: 170,
      emblem: UI.ffLogo || UI.raimonEmblem || ""
    }
  ];

  const avoidNames = new Set(
    [...(opts.avoidNames || [])].map((n) => String(n || "").trim().toLowerCase()).filter(Boolean)
  );
  const nameExclude = new Set([...usedClubNames]);
  avoidNames.forEach((n) => nameExclude.add(n));
  let pickedNames = pickUniqueInventedClubNames(defs.length, new Set(nameExclude));
  if (pickedNames.length < defs.length) {
    pickedNames = pickUniqueInventedClubNames(defs.length, new Set(usedClubNames));
  }

  const avoidSourceIds = new Set((opts.avoidSourceTeamIds || []).filter(Boolean));
  const usedFams = new Set(["fam_raimon"]);
  usedClubIds.forEach((cid) => {
    const f = getEmblemFamilyKey(cid);
    if (f) usedFams.add(f);
  });
  const crestPool = [];
  shuffleStoryCopy(
    (DB.teams || []).filter((tm) => tm && tm.id && tm.emblem && !usedClubIds.has(tm.id) && !avoidSourceIds.has(tm.id))
  ).forEach((tm) => {
    const fam = getEmblemFamilyKey(tm.id);
    if (usedFams.has(fam)) return;
    usedFams.add(fam);
    crestPool.push(tm);
  });
  if (crestPool.length < defs.length) {
    shuffleStoryCopy((DB.teams || []).filter((tm) => tm && tm.id && tm.emblem && !usedClubIds.has(tm.id) && !crestPool.some((c) => c.id === tm.id)))
      .forEach((tm) => {
        if (crestPool.length < defs.length) crestPool.push(tm);
      });
  }

  return defs.map((def, idx) => {
    const crestTeam = crestPool[idx] || null;
    const roster = pickTieredUniquePlayersForClub(buckets, def.formKey, friendlyUsed, def.tier, def.baseCenter, def.maxCapOvr);
    const boostedTarget = Math.min(97, def.baseCenter);
    roster.forEach((pl, pIdx) => {
      if (!pl) return;
      pl.level = 1;
      if (def.attrBoost > 0 && typeof applyStoryAttrGain === "function") {
        const shouldBoost = def.difficulty === "ELITE" ? pIdx < 7 : pIdx < 5;
        if (shouldBoost) applyStoryAttrGain(pl, pl.pos || "MF", def.attrBoost, { direct: true });
      }
      if (pl.ovr < boostedTarget - 4 && typeof applyStoryAttrGain === "function") {
        applyStoryAttrGain(pl, pl.pos || "MF", Math.min(4, Math.ceil((boostedTarget - pl.ovr) / 2)), { direct: true });
      }
    });
    if (def.difficulty === "ELITE" && (userAvgOvr >= 88 || seasonNum >= 2) && typeof pickCanonicalKeshinForPlayer === "function") {
      const kCand = roster.slice().sort((a, b) => (b.ovr || 75) - (a.ovr || 75)).find((p) => p && !p.keshin);
      if (kCand) {
        kCand.keshin = pickCanonicalKeshinForPlayer(kCand, kCand.pos || "MF", new Set(), seasonNum * 31 + idx * 7);
      }
    }
    const ovrList = roster.map((p) => p.ovr || 78);
    const avgOvr = ovrList.length > 0 ? Math.round(ovrList.reduce((a, b) => a + b, 0) / ovrList.length) : def.baseCenter;
    const minOvr = ovrList.length > 0 ? Math.min(...ovrList) : Math.max(72, def.baseCenter - 3);
    const maxOvr = ovrList.length > 0 ? Math.max(...ovrList) : Math.min(97, def.baseCenter + 3);
    return {
      id: `${def.id}_${Date.now().toString(36).slice(-4)}_${idx}`,
      sourceTeamId: crestTeam?.id || null,
      difficulty: def.difficulty,
      diffLabel: def.diffLabel,
      desc: def.desc,
      xpReward: def.xpReward,
      name: pickedNames[idx] || def.name,
      emblem: crestTeam?.emblem || def.emblem,
      formation: def.formKey,
      baseOvr: avgOvr,
      ovrRange: `${minOvr}-${maxOvr}`,
      _storyLivingRoster: true,
      players: roster
    };
  });
}

function buildStoryRemainingBuckets(occupiedKeys = new Set()) {
  const dedupMap = new Map();
  (DB.teams || []).forEach((tm) => {
    (tm.players || []).forEach((pl) => {
      const key = normalizeStoryPlayerKey(pl);
      if (!key || occupiedKeys.has(key)) return;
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
  return buckets;
}

function getStoryFriendlyCycleKey(sr = state.storyRun, t = (typeof state !== "undefined" ? state.tournament : null)) {
  const sNum = Math.max(1, Number(sr?.seasonNumber) || 1);
  const stageNum = typeof t?.prep?.nextStageIdx === "number"
    ? t.prep.nextStageIdx
    : (typeof t?.stageIndex === "number" ? t.stageIndex : (Number(sr?.league?.roundIndex) || 0));
  const nonce = Number(sr?.friendlyRefreshNonce) || 0;
  return `S${sNum}_R${stageNum}_N${nonce}`;
}

function ensureStoryFriendlyClubs(sr = state.storyRun, forceRefresh = false) {
  if (!sr) return [];
  const cycleKey = getStoryFriendlyCycleKey(sr);
  if (!forceRefresh && Array.isArray(sr.friendlyClubs) && sr.friendlyClubs.length >= 3 && sr.friendlyClubsCycleKey === cycleKey) {
    return sr.friendlyClubs;
  }
  const prevClubs = Array.isArray(sr.friendlyClubs) ? sr.friendlyClubs : [];
  const prevNames = prevClubs.map((c) => c?.name).filter(Boolean);
  const recentNames = Array.isArray(sr.recentFriendlyNames) ? sr.recentFriendlyNames : [];
  const avoidNames = [...new Set([...prevNames, ...recentNames])];
  const avoidSourceTeamIds = prevClubs.map((c) => c?.sourceTeamId).filter(Boolean);

  const occupied = getAllOccupiedStoryPlayerKeys(sr, { ignoreFriendlyClubs: true });
  const freeKeys = new Set((sr.freeAgentPool || []).map((f) => f?.key).filter(Boolean));
  const usedClubIds = new Set();
  const usedClubNames = new Set();
  [
    ...(sr.league?.teams || []),
    ...(sr.divisions?.serieA?.teams || []),
    ...(sr.divisions?.serieB?.teams || [])
  ].forEach((tm) => {
    if (!tm) return;
    if (tm.sourceTeamId) usedClubIds.add(tm.sourceTeamId);
    if (tm.id) usedClubIds.add(tm.id);
    if (tm.name) usedClubNames.add(String(tm.name).toLowerCase());
  });
  const userAvgOvr = typeof calcSquadStats === "function" ? (calcSquadStats()?.ovr || 80) : 80;
  const userAvgLvl = typeof getStorySquadAvgLevel === "function" ? (getStorySquadAvgLevel() || 1) : 1;
  const buckets = buildStoryRemainingBuckets(occupied);
  const clubs = buildStoryFriendlyClubs(buckets, occupied, freeKeys, usedClubIds, usedClubNames, {
    userAvgOvr,
    userAvgLvl,
    seasonNumber: sr.seasonNumber || 1,
    avoidNames,
    avoidSourceTeamIds
  });
  sr.friendlyClubs = clubs;
  sr.friendlyClubsCycleKey = cycleKey;
  sr.recentFriendlyNames = [...clubs.map((c) => c.name), ...recentNames].slice(0, 6);
  return clubs;
}

function getStoryActiveDivisionLabel(sr = state.storyRun) {
  return sr?.division === "SERIE_B" ? "Série B" : "Série A";
}

function getStorySeasonTag(sr = state.storyRun) {
  return `Ano ${Math.max(1, Number(sr?.seasonNumber) || 1)} · ${getStoryActiveDivisionLabel(sr)}`;
}

function buildStoryDivisionObject(teams, schedule) {
  return {
    roundIndex: 0,
    teams,
    schedule,
    playerStats: {},
    lastRoundResults: [],
    lastUserMatchRatings: [],
    activeStatsTab: "ratings"
  };
}

function buildStoryLeagueStagesFromSchedule(schedule, allTeams, divLabel = "Série B", divKey = "SERIE_B") {
  const teamsById = Object.fromEntries((allTeams || []).map((t) => [t.id, t]));
  const fallbackOpp = (allTeams || []).find((t) => t && !t.isUser) || allTeams?.[0];
  return (schedule || []).map((roundMatches, rIdx) => {
    const userMatch = roundMatches.find((m) => m.homeId === "story_user" || m.awayId === "story_user");
    const oppId = userMatch ? (userMatch.homeId === "story_user" ? userMatch.awayId : userMatch.homeId) : null;
    const oppTeam = (oppId && teamsById[oppId]) || fallbackOpp;
    return createTournamentStage({
      stageName: `Rodada ${rIdx + 1} · ${divLabel}`,
      oppTeam,
      competition: divKey,
      ovrBoost: 0,
      oppBuffPct: 0,
      oppLevel: 1,
      isStoryLeague: true,
      allowDraw: true,
      storyRoundIdx: rIdx,
      storyDivision: divKey
    });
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
  const draftSlots = typeof getSlots === "function" ? getSlots() : [];
  Object.entries(state.squad || {}).forEach(([slotId, p]) => {
    if (!p) return;
    p.injury = null;
    p.condition = 100;
    p.fatigueLoad = 0;
    const slRole = draftSlots.find((s) => s.id === slotId)?.role || p.pos || "MF";
    if (!Array.isArray(p.canonicalMoveTree) && typeof applyStoryStarterMoveProgression === "function") {
      applyStoryStarterMoveProgression(p, slRole, Math.max(1, Number(p.level) || 1));
    }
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

  // Seleciona 19 identidades distintas de clubes rivais (10 Série A + 9 Série B + Usuário na Série B Ano 1)
  const usedLeagueFamilies = new Set(["fam_raimon"]);
  const clubIdentities = [];
  shuffleStoryCopy(
    (DB.teams || []).filter((tm) => tm && tm.id && tm.name && getEmblemFamilyKey(tm.id) !== "fam_raimon")
  ).forEach((tm) => {
    if (clubIdentities.length >= 19) return;
    const fam = getEmblemFamilyKey(tm.id);
    if (usedLeagueFamilies.has(fam)) return;
    usedLeagueFamilies.add(fam);
    clubIdentities.push(tm);
  });

  const usedClubNames = new Set();
  const rivalClubNames = pickUniqueInventedClubNames(clubIdentities.length, usedClubNames);

  const formKeys = ["4-3-3", "4-4-2", "3-4-3", "3-5-2"];
  const serieATierPlan = ["TITLE", "TITLE", "TITLE", "TITLE", "TITLE", "CONTENDER", "CONTENDER", "CONTENDER", "UNDERDOG", "UNDERDOG"];
  const serieBTierPlan = ["TITLE", "CONTENDER", "CONTENDER", "CONTENDER", "UNDERDOG", "UNDERDOG", "UNDERDOG", "UNDERDOG", "UNDERDOG"];

  const makeAiClubRow = (club, idx, name, tier, divisionKey) => {
    const formKey = formKeys[idx % formKeys.length];
    const isDivA = divisionKey === "SERIE_A";
    const centerOvr = isDivA ? Math.min(94, userAvgOvr + 4) : Math.max(77, userAvgOvr - 3);
    const maxCapOvr = isDivA ? 97 : 89;
    const roster = pickTieredUniquePlayersForClub(buckets, formKey, usedKeys, tier, centerOvr, maxCapOvr);
    if (isDivA) {
      const divABoost = tier === "TITLE" ? 2 : tier === "CONTENDER" ? 1 : 0;
      if (divABoost > 0) {
        roster.forEach((rp) => applyStoryAttrGain(rp, rp.pos || "MF", divABoost, { direct: true }));
      }
    }
    const avgOvr = roster.length > 0
      ? Math.round(roster.reduce((a, p) => a + (p.ovr || 80), 0) / roster.length)
      : (isDivA ? 87 : 80);
    return {
      id: `story_${club.id}`,
      sourceTeamId: club.id,
      name: name || club.name,
      emblem: club.emblem || UI.ffLogo || "",
      formation: formKey,
      tier,
      division: divisionKey,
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
  };

  const serieAAiClubs = clubIdentities.slice(0, 10).map((club, idx) =>
    makeAiClubRow(club, idx, rivalClubNames[idx], serieATierPlan[idx] || "CONTENDER", "SERIE_A")
  );
  const serieBAiClubs = clubIdentities.slice(10, 19).map((club, idx) =>
    makeAiClubRow(club, idx, rivalClubNames[10 + idx], serieBTierPlan[idx] || "UNDERDOG", "SERIE_B")
  );

  // Agentes Livres reservados para peneiras 5x5 (80+ do DB + Scouts dos jogos, totalmente disjuntos dos 20 clubes!)
  const remainingEntries = ["GK", "DF", "MF", "FW"]
    .flatMap((r) => buckets[r])
    .filter((e) => !usedKeys.has(e.key));

  const freeAgents = [];
  const freeAgentKeys = new Set();
  const pickFreeAgentsByPos = (pos, maxCount) => {
    const posPool = remainingEntries
      .filter((e) => (e.player.pos || "MF") === pos && !usedKeys.has(e.key) && !freeAgentKeys.has(e.key))
      .sort((a, b) => (b.player.ovr || 80) - (a.player.ovr || 80));
    const elitePool = posPool.filter((e) => (e.player.ovr || 0) >= 80);
    const chosenPool = elitePool.length >= maxCount ? elitePool : posPool;
    const slice = shuffleStoryCopy(chosenPool.slice(0, Math.max(maxCount * 2, elitePool.length))).slice(0, maxCount);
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
  pickFreeAgentsByPos("DF", 24);
  pickFreeAgentsByPos("MF", 26);
  pickFreeAgentsByPos("FW", 22);
  (typeof STORY_GAME_SCOUTS !== "undefined" ? STORY_GAME_SCOUTS : []).forEach((sc) => {
    if (!sc || (sc.ovr || 0) < 80) return;
    const key = normalizeStoryPlayerKey(sc);
    if (!key || usedKeys.has(key) || freeAgentKeys.has(key)) return;
    freeAgentKeys.add(key);
    freeAgents.push({
      id: String(sc.id),
      key,
      role: sc.pos || "MF",
      isGameScout: true,
      sourceTeamId: "game_scout",
      sourceTeamName: "Scout Livre (Inazuma)"
    });
  });

  // 3 clubes convidados para Amistosos 11x11 (nomes/emblemas rotativos a cada ciclo, sem bloquear pool permanente)
  const usedLeagueClubIds = new Set(clubIdentities.map((c) => c.id));
  const friendlyClubs = buildStoryFriendlyClubs(buckets, usedKeys, freeAgentKeys, usedLeagueClubIds, usedClubNames, {
    userAvgOvr,
    userAvgLvl: 1,
    seasonNumber: 1
  });
  const usedEmblemFamilies = new Set(["fam_raimon"]);
  clubIdentities.forEach((c) => usedEmblemFamilies.add(getEmblemFamilyKey(c.id)));

  const userClubEntry = {
    id: "story_user",
    name: chosenTeamName,
    emblem: (typeof getActiveUserEmblem === "function" ? getActiveUserEmblem() : "") || UI.raimonEmblem || "",
    formation: state.formation || "4-3-3",
    division: "SERIE_B",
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

  const allSerieATeams = [...serieAAiClubs];
  const scheduleA = buildStoryRoundRobinSchedule(allSerieATeams.map((t) => t.id));
  const divisionSerieA = buildStoryDivisionObject(allSerieATeams, scheduleA);

  const allSerieBTeams = [userClubEntry, ...serieBAiClubs];
  const scheduleB = buildStoryRoundRobinSchedule(allSerieBTeams.map((t) => t.id));
  const divisionSerieB = buildStoryDivisionObject(allSerieBTeams, scheduleB);

  const stages = buildStoryLeagueStagesFromSchedule(scheduleB, allSerieBTeams, "Série B", "SERIE_B");

  if (!state.storyRun) initFreshStoryIntroState();
  state.storyRun.schemaVersion = 2;
  state.storyRun.progressionModel = "STAT_OVR_V1";
  state.storyRun.phase = "SERIE_A";
  state.storyRun.seasonNumber = 1;
  state.storyRun.division = "SERIE_B";
  state.storyRun.activeTableTab = "SERIE_B";
  state.storyRun.bench = [];
  state.storyRun.usedFullNames = [...usedKeys];
  state.storyRun.leagueFullNames = [...usedKeys];
  state.storyRun.usedEmblemFamilies = [...usedEmblemFamilies];
  state.storyRun.freeAgentPool = freeAgents;
  state.storyRun.friendlyClubs = friendlyClubs;
  state.storyRun.calendarDay = 1;
  state.storyRun.lastAnnouncedDayKey = null;
  state.storyRun._lastCwcAnnouncedStageIdx = -1;
  state.storyRun.careerHistory = [];
  state.storyRun.rivalries = {};
  state.storyRun.dailyRoutine = {
    teamFocus: "all",
    teamIntensity: "normal",
    secretSlots: [],
    coopTraining: { playerRefs: [], moveCat: "SH" },
    physioRefs: []
  };
  state.storyRun.trainingProgress = { keshin: {}, move: {}, coop: {} };
  state.storyRun.preseason = null;
  state.storyRun.newsIssues = [];
  state.storyRun.unreadNews = 0;
  state.storyRun.activeNewsIdx = 0;
  state.storyRun.cwc = null;
  state.storyRun.playoffs = null;
  state.storyRun.divisions = {
    serieA: divisionSerieA,
    serieB: divisionSerieB
  };
  state.storyRun.league = divisionSerieB;
  state.storyRun.cup = typeof buildStoryInazumaCup === "function" ? buildStoryInazumaCup(state.storyRun) : null;
  state.storyRun.calendar = typeof buildStorySeasonCalendarSchedule === "function"
    ? buildStorySeasonCalendarSchedule(state.storyRun)
    : null;

  state.phase = "tournament";
  state.tournament = {
    ...createFreshTournamentState(),
    rankingTeamName: chosenTeamName,
    storyNextMatchPrepBonus: null,
    stages
  };

  if (typeof generateStoryIntroInaNews === "function") {
    generateStoryIntroInaNews(state.storyRun);
  }
  if (typeof openBetweenMatchPrep === "function") {
    openBetweenMatchPrep(0);
    if (state.tournament?.prep) {
      state.tournament.prep.restUsedThisRound = false;
      const day1Chat = typeof buildStoryDayInaZapChat === "function"
        ? buildStoryDayInaZapChat(1, state.storyRun, state.tournament, "story_day1_intro")
        : null;
      if (day1Chat) {
        state.tournament.prep.teamChats = [day1Chat];
        state.tournament.prep.activeChatId = day1Chat.id;
      }
    }
  }
  if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
  renderMainScreen();
  const r1Opp = state.tournament?.stages?.[0]?.oppTeam?.name || "Série B";
  showStoryDaySplashModal({
    key: "SEASON_1_DAY_1",
    day: 1,
    tag: "ANO 1 · SÉRIE B · DIA 1",
    title: "Dia 1 • Centro de Inazuma",
    subtitle: `Faltam 3 dias para enfrentar ${r1Opp} na estreia (Dia 4)! Configure sua rotina no mapa e converse no InaZap.`
  });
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
  // match_physics.js already increments steals on shot blocks, so avoid double-counting blocks + steals
  score += Math.max(steals || 0, blocks || 0) * 0.34;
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
    blocks: 0,
    saves: 0,
    cleanSheets: 0,
    goalsConceded: 0,
    fouls: 0,
    yellowCards: 0,
    redCards: 0,
    ratingSum: 0,
    avgRating: 0,
    bestRating: 0,
    lastRating: 6.0
  };
  prev.matches += 1;
  prev.goals += entry.goals || 0;
  prev.assists += entry.assists || 0;
  prev.steals += Math.max(entry.steals || 0, entry.blocks || 0);
  prev.blocks = (prev.blocks || 0) + (entry.blocks || 0);
  prev.saves += entry.saves || 0;
  prev.fouls = (prev.fouls || 0) + (entry.fouls || 0);
  prev.yellowCards = (prev.yellowCards || 0) + (entry.yellowCards || 0);
  prev.redCards = (prev.redCards || 0) + (entry.redCards || 0);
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
      role,
      teamId: teamRow.id,
      teamName: teamRow.name,
      isUser: false,
      goals: g,
      assists: a,
      saves: sv,
      rating
    });
  });
}

function computeStoryAiTeamStrength(team) {
  if (Array.isArray(team?.players) && team.players.length > 0) {
    let total = 0;
    let keshinCount = 0;
    for (let i = 0; i < team.players.length; i++) {
      const p = team.players[i];
      if (!p) continue;
      const ovrVal = typeof getEffectiveOvr === "function"
        ? getEffectiveOvr(p, p.pos || "MF", true)
        : (typeof calcStoryPermanentStats === "function"
          ? calcStoryPermanentStats(p, p.pos || "MF").naturalOvr
          : (Number(p.ovr) || 82));
      total += ovrVal;
      if (p.keshin) keshinCount++;
    }
    return total / team.players.length + Math.min(2.4, keshinCount * 0.6);
  }
  return Number(team?.baseOvr) || 84;
}

function sampleStoryPoissonGoals(lambda, maxGoals = 6) {
  const safeLambda = Math.max(0.08, Math.min(4.5, Number(lambda) || 1.2));
  const L = Math.exp(-safeLambda);
  let k = 0;
  let p = 1;
  do {
    k++;
    p *= Math.random();
  } while (p > L && k <= maxGoals + 1);
  return Math.min(maxGoals, Math.max(0, k - 1));
}

function simulateStoryAiMatchScore(homeTeam, awayTeam, opts = {}) {
  const strH = computeStoryAiTeamStrength(homeTeam);
  const strA = computeStoryAiTeamStrength(awayTeam);
  const diff = strH - strA;
  const homeEdge = opts.neutralVenue ? 0 : 0.14;
  // Perfil dinâmico de ritmo (tático / movimentado / aberto estilo Inazuma Eleven)
  const rTempo = Math.random();
  const tempoMul = rTempo < 0.22 ? 0.55 : rTempo < 0.70 ? 1.08 : 1.48;
  const baseMean = (opts.isKnockout ? 1.72 : 1.85) * tempoMul;
  const swing = (Math.random() - 0.5) * 0.40;
  const lambdaH = Math.max(0.32, Math.min(4.2, baseMean + homeEdge + diff * 0.115 + swing));
  const lambdaA = Math.max(0.28, Math.min(4.0, baseMean - homeEdge * 0.55 - diff * 0.115 - swing * 0.6));
  return {
    scoreH: sampleStoryPoissonGoals(lambdaH, 7),
    scoreA: sampleStoryPoissonGoals(lambdaA, 7),
    diff
  };
}

function simulateAiLeagueDivisionRound(divLeague, rIdx) {
  if (!divLeague || !Array.isArray(divLeague.schedule) || !divLeague.schedule[rIdx]) return;
  const teamsById = Object.fromEntries((divLeague.teams || []).map((tm) => [tm.id, tm]));
  const roundMatches = divLeague.schedule[rIdx] || [];
  const roundResults = [];
  roundMatches.forEach((m) => {
    if (m.played || m.homeId === "story_user" || m.awayId === "story_user") return;
    const hTeam = teamsById[m.homeId];
    const aTeam = teamsById[m.awayId];
    if (!hTeam || !aTeam) return;
    const { scoreH, scoreA } = simulateStoryAiMatchScore(hTeam, aTeam);
    m.scoreH = scoreH;
    m.scoreA = scoreA;
    m.played = true;
    applyMatchScoreToTableRow(hTeam, scoreH, scoreA);
    applyMatchScoreToTableRow(aTeam, scoreA, scoreH);
    simulateClubPlayerStatsForAiTeam(divLeague, hTeam, scoreH, scoreA);
    simulateClubPlayerStatsForAiTeam(divLeague, aTeam, scoreA, scoreH);
    roundResults.push({
      homeId: m.homeId,
      homeName: hTeam.name,
      homeEmblem: hTeam.emblem || "",
      awayId: m.awayId,
      awayName: aTeam.name,
      awayEmblem: aTeam.emblem || "",
      scoreH,
      scoreA,
      involvesUser: false
    });
  });
  divLeague.lastRoundResults = roundResults;
  sortStoryLeagueStandings(divLeague.teams);
  divLeague.roundIndex = Math.min(9, rIdx + 1);
  if (typeof evolveStoryLivingLeagueRivals === "function") {
    evolveStoryLivingLeagueRivals(divLeague, rIdx);
  }
}

function findStoryRivalStarPlayer(oppTeam) {
  const rawList = Array.isArray(oppTeam?.players) && oppTeam.players.length > 0
    ? oppTeam.players
    : Array.isArray(oppTeam?.roster) ? oppTeam.roster : [];
  if (rawList.length === 0) return null;
  let best = null;
  let bestScore = -1;
  rawList.forEach((p, idx) => {
    if (!p) return;
    const role = p.role || (idx === 0 ? "GK" : "FW");
    const ovr = typeof getEffectiveOvr === "function" ? getEffectiveOvr(p, role, true) : (Number(p.ovr) || 75);
    const nonGkBonus = role === "GK" ? 0 : 14;
    const keshinBonus = p.keshin ? 8 : 0;
    const sc = ovr + nonGkBonus + keshinBonus;
    if (sc > bestScore) {
      bestScore = sc;
      best = { player: p, role, ovr };
    }
  });
  return best;
}

function getStoryRivalryInfo(oppId, sr = state.storyRun) {
  if (!oppId || !sr) return null;
  if (!sr.rivalries || typeof sr.rivalries !== "object") return null;
  const rec = sr.rivalries[oppId];
  if (!rec) return null;
  const heat = Math.max(0, Math.min(100, Math.round(Number(rec.heat) || 0)));
  const tierLabel = heat >= 70
    ? "Rixa Explosiva"
    : heat >= 45
    ? "Rivalidade Quente"
    : heat >= 20
    ? "Clima Tenso"
    : "Primeiro Contato";
  return {
    clubId: rec.clubId || oppId,
    clubName: rec.clubName || "Rival",
    heat,
    tierLabel,
    meetings: Number(rec.meetings) || 0,
    wins: Number(rec.wins) || 0,
    draws: Number(rec.draws) || 0,
    losses: Number(rec.losses) || 0,
    lastScore: rec.lastScore || "",
    reasons: Array.isArray(rec.reasons) ? rec.reasons.slice(0, 3) : [],
    starOppName: rec.starOppName || ""
  };
}

function updateStoryRivalryAfterMatch(st, sr = state.storyRun) {
  if (!st || !sr || !st.oppTeam?.id) return null;
  if (!sr.rivalries || typeof sr.rivalries !== "object") sr.rivalries = {};
  const opp = st.oppTeam;
  const oppId = String(opp.id);
  const uGF = Math.max(0, Number(st.userScore) || 0);
  const uGA = Math.max(0, Number(st.oppScore) || 0);
  const diff = uGF - uGA;
  const isGroupCup = Boolean(st.isStoryCup && st.cupPhase === "GROUPS");
  const isGroupCwc = Boolean(st.isStoryCwc && st.cwcPhase === "GROUPS");
  const knockout = Boolean((st.isStoryCup && !isGroupCup) || st.isStoryPlayoff || (st.isStoryCwc && !isGroupCwc));
  const isDraw = diff === 0 && !st.won && !knockout;
  const userWon = Boolean(st.won || diff > 0);

  const prev = sr.rivalries[oppId] || {
    clubId: oppId,
    clubName: opp.name || "Rival",
    heat: 0,
    meetings: 0,
    wins: 0,
    draws: 0,
    losses: 0,
    lastScore: "",
    reasons: [],
    starOppName: ""
  };

  let delta = 10;
  let reason = `Confronto em ${st.stageName || "temporada"} (${uGF}×${uGA})`;
  if (knockout) {
    delta = 28;
    reason = `Mata-mata tenso (${uGF}×${uGA})`;
  } else if (Math.abs(diff) >= 3) {
    delta = 28;
    reason = userWon ? `Goleada aplicada (${uGF}×${uGA})` : `Derrota pesada (${uGF}×${uGA})`;
  } else if (!userWon && !isDraw) {
    delta = 22;
    reason = `Revés doído para ${opp.name} (${uGF}×${uGA})`;
  } else if (Math.abs(diff) <= 1 || isDraw) {
    delta = 14;
    reason = isDraw ? `Empate brigado (${uGF}×${uGA})` : `Jogo decidido no detalhe (${uGF}×${uGA})`;
  }

  const star = findStoryRivalStarPlayer(opp);
  const nextRec = {
    clubId: oppId,
    clubName: opp.name || prev.clubName || "Rival",
    heat: Math.min(100, Math.max(0, (Number(prev.heat) || 0) + delta)),
    meetings: (Number(prev.meetings) || 0) + 1,
    wins: (Number(prev.wins) || 0) + (userWon ? 1 : 0),
    draws: (Number(prev.draws) || 0) + (isDraw ? 1 : 0),
    losses: (Number(prev.losses) || 0) + (!userWon && !isDraw ? 1 : 0),
    lastScore: `${uGF}×${uGA}`,
    reasons: [reason, ...(Array.isArray(prev.reasons) ? prev.reasons : [])].slice(0, 3),
    starOppName: star?.player?.name || prev.starOppName || ""
  };
  sr.rivalries[oppId] = nextRec;
  return nextRec;
}

function shouldShowStoryCityRivalEncounter(nextStage, mgr, sr = state.storyRun) {
  if (!nextStage?.oppTeam || !mgr || mgr.encounterDone || !sr) return false;
  const riv = getStoryRivalryInfo(nextStage.oppTeam.id, sr);
  const heat = riv?.heat || 0;
  return Boolean(
    heat >= 25
    || nextStage.oppTeam.tier === "TITLE"
    || nextStage.isStoryCup
    || nextStage.isStoryPlayoff
    || nextStage.isStoryCwc
    || (sr.seasonNumber || 1) >= 2
  );
}

function cleanSpokenClubName(rawName) {
  return String(rawName || "Rival")
    .replace(/\s*\([^)]*\)\s*$/g, "")
    .replace(/\s*\([^)]*\)/g, "")
    .replace(/\s{2,}/g, " ")
    .trim() || "Rival";
}

function formatClubGrammarPT(rawName) {
  const raw = cleanSpokenClubName(rawName);
  const leadPluralMasc = raw.match(/^Os\s+(.+)$/i);
  if (leadPluralMasc) {
    const stem = leadPluralMasc[1].trim();
    return {
      raw,
      plural: true,
      subj: `os ${stem}`,
      Subj: `Os ${stem}`,
      de: `dos ${stem}`,
      em: `nos ${stem}`,
      contra: `contra os ${stem}`,
      para: `pros ${stem}`,
      pra: `pros ${stem}`,
      por: `pelos ${stem}`,
      com: `com os ${stem}`
    };
  }
  const leadPluralFem = raw.match(/^As\s+(.+)$/i);
  if (leadPluralFem) {
    const stem = leadPluralFem[1].trim();
    return {
      raw,
      plural: true,
      subj: `as ${stem}`,
      Subj: `As ${stem}`,
      de: `das ${stem}`,
      em: `nas ${stem}`,
      contra: `contra as ${stem}`,
      para: `pras ${stem}`,
      pra: `pras ${stem}`,
      por: `pelas ${stem}`,
      com: `com as ${stem}`
    };
  }
  const leadSingFem = raw.match(/^A\s+(.+)$/i);
  if (leadSingFem) {
    const stem = leadSingFem[1].trim();
    return {
      raw,
      plural: false,
      subj: `a ${stem}`,
      Subj: `A ${stem}`,
      de: `da ${stem}`,
      em: `na ${stem}`,
      contra: `contra a ${stem}`,
      para: `pra ${stem}`,
      pra: `pra ${stem}`,
      por: `pela ${stem}`,
      com: `com a ${stem}`
    };
  }
  const leadSingMasc = raw.match(/^O\s+(.+)$/i);
  if (leadSingMasc) {
    const stem = leadSingMasc[1].trim();
    return {
      raw,
      plural: false,
      subj: `o ${stem}`,
      Subj: `O ${stem}`,
      de: `do ${stem}`,
      em: `no ${stem}`,
      contra: `contra o ${stem}`,
      para: `pro ${stem}`,
      pra: `pro ${stem}`,
      por: `pelo ${stem}`,
      com: `com o ${stem}`
    };
  }
  if (/^(Imperadores|Cavaleiros|Knights|Reis|Gigantes|Dragões|Lobos)\b/i.test(raw)) {
    return {
      raw,
      plural: true,
      subj: `os ${raw}`,
      Subj: `Os ${raw}`,
      de: `dos ${raw}`,
      em: `nos ${raw}`,
      contra: `contra os ${raw}`,
      para: `pros ${raw}`,
      pra: `pros ${raw}`,
      por: `pelos ${raw}`,
      com: `com os ${raw}`
    };
  }
  if (/^(Academia|Tempestade|Frota|Seleção|Escola|Tropa|Ordem|Equipe|Turma|Aliança|Guarda)\b/i.test(raw) || /^Raimon\b/i.test(raw)) {
    return {
      raw,
      plural: false,
      subj: `a ${raw}`,
      Subj: `A ${raw}`,
      de: `da ${raw}`,
      em: `na ${raw}`,
      contra: `contra a ${raw}`,
      para: `pra ${raw}`,
      pra: `pra ${raw}`,
      por: `pela ${raw}`,
      com: `com a ${raw}`
    };
  }
  if (/^(Colégio|Instituto|Claustro|Monte|Domínio|Protocolo|Clube|Time|Esquadrão|Unicórnio|Dragão|Pó|Caos|Super Onze|The Empire|Império)\b/i.test(raw)) {
    return {
      raw,
      plural: false,
      subj: `o ${raw}`,
      Subj: `O ${raw}`,
      de: `do ${raw}`,
      em: `no ${raw}`,
      contra: `contra o ${raw}`,
      para: `pro ${raw}`,
      pra: `pro ${raw}`,
      por: `pelo ${raw}`,
      com: `com o ${raw}`
    };
  }
  return {
    raw,
    plural: false,
    subj: raw,
    Subj: raw,
    de: `de ${raw}`,
    em: `em ${raw}`,
    contra: `contra ${raw}`,
    para: `pra ${raw}`,
    pra: `pra ${raw}`,
    por: `por ${raw}`,
    com: `com ${raw}`
  };
}

function formatCompContextPT(nextStage) {
  if (nextStage?.isStoryCwc) {
    return { inComp: "no Mundial", InComp: "No Mundial", forComp: "pro Mundial", ofComp: "do Mundial", theComp: "o Mundial", TheComp: "O Mundial" };
  }
  if (nextStage?.isStoryCup) {
    return { inComp: "na Copa Inazuma", InComp: "Na Copa Inazuma", forComp: "pra Copa Inazuma", ofComp: "da Copa Inazuma", theComp: "a Copa Inazuma", TheComp: "A Copa Inazuma" };
  }
  if (nextStage?.isStoryPlayoff) {
    return { inComp: "no Playoff", InComp: "No Playoff", forComp: "pro Playoff", ofComp: "do Playoff", theComp: "o Playoff", TheComp: "O Playoff" };
  }
  return { inComp: "no campeonato", InComp: "No campeonato", forComp: "pro campeonato", ofComp: "do campeonato", theComp: "o campeonato", TheComp: "O campeonato" };
}

function cleanSpokenMoveName(rawMove) {
  if (!rawMove) return "";
  return String(rawMove)
    .split("/")[0]
    .replace(/\s*\([^)]*\)/g, "")
    .replace(/★/g, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}

function formatEncounterMoveWithArticle(rawMove) {
  const clean = cleanSpokenMoveName(rawMove);
  if (!clean) return "";
  if (/^(o|os|a|as)\s+/i.test(clean)) return clean;
  if (typeof moveWithArticle === "function") {
    const withArt = String(moveWithArticle(clean) || clean)
      .replace(/\s*\([^)]*\)/g, "")
      .trim();
    return withArt || clean;
  }
  return clean;
}

function cleanEncounterLine(rawTxt) {
  let s = String(rawTxt || "")
    .replace(/[—-]/g, ", ")
    .replace(/;\s*/g, ". ")
    .replace(/\s*,\s*,\s*/g, ", ")
    .replace(/\s+([,.;!?])/g, "$1")
    .replace(/\s{2,}/g, " ")
    .trim();
  if (!s) return "";
  s = s.replace(/^([a-zà-ú])/, (m) => m.toUpperCase());
  s = s.replace(/([.!?]\s+)([a-zà-ú])/g, (m, sep, ch) => `${sep}${ch.toUpperCase()}`);
  return s;
}

const STORY_RIVAL_ENCOUNTER_SPOTS = [
  { id: "street", label: "Rua Comercial de Inazuma", bgKey: "locTown", banner: "⚡ Os jogadores se esbarraram na Rua Comercial de Inazuma" },
  { id: "riverbank", label: "Beira do Rio", bgKey: "locRiverbank", banner: "⚡ As duas duplas se cruzaram perto da Beira do Rio" },
  { id: "hibiki_street", label: "Rua do Restaurante do Hibiki", bgKey: "locHibiki", banner: "⚡ As duplas se encontraram passando pela rua do Hibiki" },
  { id: "station", label: "Estação de Inazuma", bgKey: "locMarket", banner: "⚡ Os jogadores deram de cara perto da Estação de Inazuma" },
  { id: "bridge", label: "Ponte do Bairro", bgKey: "locTown", banner: "⚡ As duplas pararam frente a frente na ponte da cidade" },
  { id: "square", label: "Praça Central", bgKey: "locTown", banner: "⚡ Clima quente no encontro da Praça Central de Inazuma" }
];

function registerStoryFormerPlayer(player, meta = {}, sr = state.storyRun) {
  if (!player || !sr || typeof sr !== "object") return null;
  if (!Array.isArray(sr.formerPlayers)) sr.formerPlayers = [];
  const key = normalizeStoryPlayerKey(player);
  const pid = String(player.id || "");
  if (!key && !pid) return null;

  const existing = sr.formerPlayers.find((fp) => fp && ((key && fp.key === key) || (pid && fp.id === pid)));
  const voice = typeof resolveInazumaPersona === "function" ? (resolveInazumaPersona(player)?.voice || "DEFAULT") : "DEFAULT";
  const career = typeof getPlayerCareerStats === "function" ? getPlayerCareerStats(player) : null;
  const resp = (pid && typeof getPlayerRespectStatus === "function" && typeof state !== "undefined" && state?.tournament)
    ? getPlayerRespectStatus(pid, state.tournament)
    : { score: 0 };
  const reason = String(meta.reason || "CUT");
  const isStarterCut = reason === "STARTER_REPLACED";
  const matchesPlayed = Number(career?.matches) || Number(player.careerStats?.matches) || 0;
  const goalsScored = Number(career?.goals) || Number(player.careerStats?.goals) || 0;

  let wBitter = 18;
  let wVengeful = 16;
  let wProud = 22;
  let wNostalgic = 22;
  let wCompetitive = 22;
  if (isStarterCut) { wBitter += 20; wVengeful += 22; wNostalgic -= 10; }
  if ((Number(resp?.score) || 0) < -5) { wBitter += 24; wVengeful += 18; wNostalgic -= 14; }
  if ((Number(resp?.score) || 0) >= 12 || matchesPlayed >= 8) { wNostalgic += 24; wCompetitive += 12; wBitter -= 10; }
  if (["HOTHEAD", "REBEL_TROLL"].includes(voice)) { wVengeful += 24; wBitter += 12; }
  if (["DIVINE_PRIDE", "COLD_ACE"].includes(voice)) { wProud += 28; wVengeful += 10; }
  if (["HEART_TEAM", "CAPTAIN_FIRE"].includes(voice)) { wNostalgic += 22; wCompetitive += 16; }
  if (voice === "CHILL_JOKER") { wCompetitive += 26; wNostalgic += 10; }

  const moodPool = [
    ["BITTER", Math.max(4, wBitter)],
    ["VENGEFUL", Math.max(4, wVengeful)],
    ["PROUD", Math.max(4, wProud)],
    ["NOSTALGIC", Math.max(4, wNostalgic)],
    ["COMPETITIVE", Math.max(4, wCompetitive)]
  ];
  const totalW = moodPool.reduce((s, [, w]) => s + w, 0);
  let roll = Math.random() * totalW;
  let mood = "COMPETITIVE";
  for (const [mKey, w] of moodPool) {
    roll -= w;
    if (roll <= 0) { mood = mKey; break; }
  }

  const role = meta.role || player.pos || "MF";
  const spriteUrl = typeof getPlayerFormSprite === "function" ? getPlayerFormSprite(player, role) : (player.sprite || "");
  const entry = {
    id: pid,
    key,
    name: player.name || "Ex-Jogador",
    fullName: player.fullName || player.name || "Ex-Jogador",
    pos: role,
    ovr: Math.max(68, Number(player.ovr) || 75),
    level: Math.max(1, Number(player.level) || 1),
    element: player.element || "Vento",
    sprite: spriteUrl && !String(spriteUrl).startsWith("data:") ? spriteUrl : "",
    bonusStats: player.bonusStats ? { ...player.bonusStats } : null,
    statProg: player.statProg ? { ...player.statProg } : null,
    keshin: player.keshin ? { name: player.keshin.name, iconKey: player.keshin.iconKey, move: player.keshin.move, moveCat: player.keshin.moveCat } : null,
    departedSeason: Number(sr.seasonNumber) || 1,
    departedDay: Number(sr.calendarDay) || 1,
    departedReason: reason,
    replacedByName: String(meta.replacedByName || ""),
    matchesPlayed,
    goalsScored,
    mood: existing?.mood || mood,
    signedByClubId: null,
    signedByClubName: null,
    announcedSignChat: false,
    facedCount: Number(existing?.facedCount) || 0
  };

  if (existing) {
    Object.assign(existing, entry);
  } else {
    sr.formerPlayers.unshift(entry);
    if (sr.formerPlayers.length > 18) sr.formerPlayers = sr.formerPlayers.slice(0, 18);
  }

  const stillOwned = [
    ...(typeof state !== "undefined" && state?.squad ? Object.values(state.squad) : []),
    ...(Array.isArray(sr.bench) ? sr.bench : [])
  ].filter(Boolean).some((p) => (key && normalizeStoryPlayerKey(p) === key) || (pid && String(p.id || "") === pid));

  if (!stillOwned && key) {
    if (Array.isArray(sr.usedFullNames)) {
      sr.usedFullNames = sr.usedFullNames.filter((fn) => normalizeStoryPlayerKey(fn) !== key);
    }
    if (Array.isArray(sr.leagueFullNames)) {
      sr.leagueFullNames = sr.leagueFullNames.filter((fn) => normalizeStoryPlayerKey(fn) !== key);
    }
  }
  return entry;
}

function findFormerPlayerInClub(club, sr = state.storyRun) {
  if (!club || !Array.isArray(club.players) || !sr) return null;
  const formers = Array.isArray(sr.formerPlayers) ? sr.formerPlayers : [];
  for (const p of club.players) {
    if (!p) continue;
    const pid = String(p.id || "");
    const pKey = normalizeStoryPlayerKey(p);
    const match = formers.find((fp) => fp && ((pKey && fp.key === pKey) || (pid && fp.id === pid)));
    if (match) {
      return { player: p, role: p.pos || match.pos || "MF", formerInfo: match };
    }
    if (p._isFormerUserPlayer) {
      return {
        player: p,
        role: p.pos || "MF",
        formerInfo: {
          id: pid,
          key: pKey,
          name: p.name,
          mood: p._formerMood || "COMPETITIVE",
          replacedByName: "",
          matchesPlayed: 0,
          goalsScored: 0,
          signedByClubId: club.id,
          signedByClubName: club.name
        }
      };
    }
  }
  return null;
}

function buildStoryCityRivalEncounterData(nextStage, sr = state.storyRun) {
  const opp = nextStage?.oppTeam;
  if (!opp) return null;
  const oppNameRaw = opp.name || "Rival";
  const oppClean = cleanSpokenClubName(oppNameRaw);
  const oppG = formatClubGrammarPT(oppNameRaw);
  const userTeamDispRaw = typeof getActiveTeamName === "function" ? getActiveTeamName() : "Raimon";
  const userTeamClean = cleanSpokenClubName(userTeamDispRaw);
  const userG = formatClubGrammarPT(userTeamDispRaw);
  const comp = formatCompContextPT(nextStage);

  const oppVem = oppG.plural ? "vêm" : "vem";
  const oppVai = oppG.plural ? "vão" : "vai";
  const oppEsta = oppG.plural ? "estão" : "está";
  const oppQuer = oppG.plural ? "querem" : "quer";
  const oppDeixa = oppG.plural ? "deixam" : "deixa";
  const oppAguenta = oppG.plural ? "aguentam" : "aguenta";
  const oppPrecisa = oppG.plural ? "precisam" : "precisa";
  const oppTem = oppG.plural ? "têm" : "tem";
  const oppSabe = oppG.plural ? "sabem" : "sabe";
  const userVai = userG.plural ? "vão" : "vai";
  const userVem = userG.plural ? "vêm" : "vem";
  const userEsta = userG.plural ? "estão" : "está";
  const userTem = userG.plural ? "têm" : "tem";

  const spotChoices = STORY_RIVAL_ENCOUNTER_SPOTS.filter((sp) => sp.id !== sr?._lastEncounterSpotId);
  const spotPool = spotChoices.length > 0 ? spotChoices : STORY_RIVAL_ENCOUNTER_SPOTS;
  const spot = spotPool[Math.floor(Math.random() * spotPool.length)];
  if (sr) sr._lastEncounterSpotId = spot.id;

  const formerHit = findFormerPlayerInClub(opp, sr);
  const starInfo = formerHit || findStoryRivalStarPlayer(opp);
  const isFormerRival = Boolean(formerHit);
  const formerInfo = formerHit?.formerInfo || null;
  const formerMood = formerInfo?.mood || "COMPETITIVE";
  const star = starInfo?.player || { id: opp.id, name: `Capitão ${oppG.de}`, element: "Fogo", pos: "FW" };
  const role = starInfo?.role || star.pos || "FW";
  const persona = typeof resolveInazumaPersona === "function"
    ? resolveInazumaPersona(star)
    : { voice: "HOTHEAD", meta: { label: "Sangue Quente" } };
  const voice = persona?.voice || "HOTHEAD";
  const voiceLabel = persona?.meta?.label || persona?.label || "Rival";
  const riv = getStoryRivalryInfo(opp.id, sr);
  const heat = riv?.heat || 0;

  const mkActor = (playerObj, actorRole, fallbackName, fallbackRole) => {
    if (!playerObj) {
      return {
        id: null,
        name: fallbackName,
        fullName: fallbackName,
        role: fallbackRole,
        element: "Vento",
        sprite: "",
        voice: "CAPTAIN_FIRE",
        move: "",
        moveCat: "",
        isOffensiveMove: false
      };
    }
    const r = actorRole || playerObj.pos || fallbackRole;
    const pPersona = typeof resolveInazumaPersona === "function" ? resolveInazumaPersona(playerObj) : null;
    const shArr = Array.isArray(playerObj.moves?.SH) ? playerObj.moves.SH : [];
    const ofArr = Array.isArray(playerObj.moves?.OF) ? playerObj.moves.OF : [];
    let moveCat = "";
    let rawMove = "";
    if (shArr.length > 0 && (r === "FW" || r === "MF")) {
      moveCat = "SH";
      rawMove = shArr[0];
    } else if (ofArr.length > 0 && (r === "MF" || r === "FW")) {
      moveCat = "OF";
      rawMove = ofArr[0];
    } else if (typeof getPrimaryMoveForRole === "function") {
      rawMove = getPrimaryMoveForRole(playerObj, r) || "";
      moveCat = r === "GK" ? "GK" : r === "DF" ? "DF" : r === "MF" ? "OF" : "SH";
    }
    const cleanMv = cleanSpokenMoveName(rawMove);
    const isOffensiveMove = Boolean(cleanMv && (moveCat === "SH" || moveCat === "OF"));
    return {
      id: playerObj.id ?? null,
      name: playerObj.name || fallbackName,
      fullName: playerObj.fullName || playerObj.name || fallbackName,
      role: r,
      element: playerObj.element || "Vento",
      sprite: typeof getPlayerFormSprite === "function" ? getPlayerFormSprite(playerObj, r) : (playerObj.sprite || ""),
      voice: pPersona?.voice || "CAPTAIN_FIRE",
      move: cleanMv,
      moveCat,
      isOffensiveMove
    };
  };

  const normActorName = (n) => String(n || "").trim().toLowerCase();

  // Escolha variada de 2 rivais e 2 aliados distintos (evita repetição em elencos espelhados)
  const rival1 = mkActor(star, role, `Capitão ${oppG.de}`, "FW");
  const r1Norm = normActorName(rival1.name);

  const squadEntries = typeof getAllStoryRosterEntries === "function"
    ? getAllStoryRosterEntries(sr).filter((e) => !e.isBench && e.player)
    : [];
  const shuffledAllies = typeof shuffleStoryCopy === "function"
    ? shuffleStoryCopy(squadEntries.slice())
    : squadEntries.slice().sort(() => Math.random() - 0.5);
  const nonOverlapAllies = shuffledAllies.filter((e) => normActorName(e.player?.name) !== r1Norm);
  const allyPool = nonOverlapAllies.length > 0 ? nonOverlapAllies : shuffledAllies;
  const capEntry = allyPool.find((e) => e.player?.isCaptain) || null;
  const outfielders = allyPool.filter((e) => e.role !== "GK");
  const firstPool = outfielders.length > 0 ? outfielders : allyPool;
  const ally1Entry = (capEntry && Math.random() < 0.45) ? capEntry : (firstPool[0] || capEntry || allyPool[0] || squadEntries[0] || null);
  const ally1Key = String(ally1Entry?.player?.id || ally1Entry?.player?.name || "");
  const ally1 = mkActor(ally1Entry?.player, ally1Entry?.role, "Atacante", "FW");
  const ally1Norm = normActorName(ally1.name);

  const ally2Base = shuffledAllies.filter(
    (e) => String(e.player?.id || e.player?.name || "") !== ally1Key && normActorName(e.player?.name) !== ally1Norm
  );
  const ally2NoR1 = ally2Base.filter((e) => normActorName(e.player?.name) !== r1Norm);
  const ally2Candidates = ally2NoR1.length > 0 ? ally2NoR1 : ally2Base;
  const ally2DiffRole = ally2Candidates.filter((e) => e.role !== ally1Entry?.role && e.role !== "GK");
  const ally2Outfield = ally2Candidates.filter((e) => e.role !== "GK");
  const ally2Entry = ally2DiffRole[0] || ally2Outfield[0] || ally2Candidates[0] || null;

  const ally2 = mkActor(ally2Entry?.player, ally2Entry?.role, "Capitão", "MF");
  if (!ally2Entry) {
    ally2.name = ally1.name === "Capitão" ? "Armador" : "Capitão";
    ally2.voice = ally1.voice === "TACTICIAN" ? "CAPTAIN_FIRE" : "TACTICIAN";
  }

  const allyNameSet = new Set([normActorName(ally1.name), normActorName(ally2.name)]);
  const starKey = String(star.id || star.name || "");
  const oppTeammates = (Array.isArray(opp.players) ? opp.players : []).filter(
    (p) => p && String(p.id || p.name || "") !== starKey && normActorName(p.name) !== r1Norm
  );
  const shuffledOpps = typeof shuffleStoryCopy === "function"
    ? shuffleStoryCopy(oppTeammates.slice())
    : oppTeammates.slice().sort(() => Math.random() - 0.5);
  const oppNoOverlap = shuffledOpps.filter((p) => !allyNameSet.has(normActorName(p.name)));
  const oppPickPool = oppNoOverlap.length > 0 ? oppNoOverlap : shuffledOpps;
  const oppDiffOut = oppPickPool.filter((p) => (p.pos || "MF") !== rival1.role && (p.pos || "MF") !== "GK");
  const oppOut = oppPickPool.filter((p) => (p.pos || "MF") !== "GK");
  const rival2Raw = oppDiffOut[0] || oppOut[0] || oppPickPool[0] || null;
  const rival2 = rival2Raw
    ? mkActor(rival2Raw, rival2Raw.pos || "MF", `Meia ${oppG.de}`, "MF")
    : {
        id: `${opp.id}_wing`,
        name: `Vice-Capitão`,
        fullName: `Vice-Capitão ${oppG.de}`,
        role: rival1.role === "MF" ? "FW" : "MF",
        element: star.element || "Vento",
        sprite: rival1.sprite || "",
        voice: "TACTICIAN",
        move: "",
        moveCat: "",
        isOffensiveMove: false
      };

  const rematchTxtPool = [
    `Lembra daquele ${riv?.lastScore}?`,
    `Aquele ${riv?.lastScore} ainda tá bem vivo na memória.`,
    `Depois daquele ${riv?.lastScore}, eu sabia que a gente ia se cruzar.`,
    `A gente ainda tem contas pra acertar desde aquele ${riv?.lastScore}.`,
    `Fiquei pensando naquele ${riv?.lastScore} a semana toda.`,
    `Esse reencontro depois do ${riv?.lastScore} promete demais.`,
    `Não esqueci daquele ${riv?.lastScore} nem por um segundo.`,
    `Curioso cruzar com vocês logo depois daquele ${riv?.lastScore}.`
  ];
  const useRematch = Boolean(riv?.meetings > 0 && riv.lastScore && Math.random() < 0.65);
  const rematchIntro = useRematch
    ? (typeof pickFreshStoryTemplate === "function"
      ? pickFreshStoryTemplate(sr, "city_riv_rematch", rematchTxtPool, {})
      : rematchTxtPool[Math.floor(Math.random() * rematchTxtPool.length)])
    : "";

  const quoteByVoice = {
    CAPTAIN_FIRE: [
      `Que bom cruzar com vocês por aqui, ${ally1.name}! ${comp.InComp}, ${oppG.subj} ${oppVai} entregar tudo em cada dividida!`,
      `Eu tava torcendo pra esbarrar em vocês antes do jogo! ${comp.TheComp} vai pegar fogo entre ${userG.subj} e ${oppG.subj}!`,
      `Olha só quem apareceu! Prepara o coração, ${ally1.name}, porque contra ${oppG.subj} cada lance vale ouro!`,
      `Encontrar rival assim na rua só aumenta a vontade de entrar em campo. Vamos com tudo ${comp.inComp}!`,
      `Bom demais ver vocês focados antes do duelo! Mas no estádio ${oppG.subj} ${oppQuer} os três pontos!`,
      `Que coincidência boa! Respeito muito ${userG.subj}, só que ${comp.inComp} a gente não tira o pé!`,
      `Se o treino de vocês tá pegado, o nosso tá em dobro. Prepara ${userG.subj} ${comp.forComp}!`,
      `Dá gosto enfrentar um elenco unido assim! Que vença quem deixar mais suor ${comp.inComp}!`,
      `Nosso vestiário inteiro comentou desse jogo hoje cedo. ${oppG.Subj} ${oppVai} entrar ${oppG.plural ? (/^as\s/i.test(oppG.subj) ? "ligadas" : "ligados") : (/^a\s/i.test(oppG.subj) ? "ligada" : "ligado")} desde o apito!`,
      `Pode avisar pro resto do time que não vai ter bola perdida contra ${oppG.subj}, ${ally1.name}!`,
      `Quando o rival tem garra igual à nossa, o jogo fica gigante. Bora fazer história ${comp.inComp}!`,
      `A energia aqui fora já tá absurda, imagina quando o estádio encher ${comp.forComp}!`,
      `Dei sorte de cruzar com você hoje, ${ally1.name}. Dá até mais vontade de acelerar o treino!`,
      `Não existe jogo morno entre ${userG.subj} e ${oppG.subj}. Nos vemos na linha do meio-campo!`
    ],
    COLD_ACE: [
      `Não desperdicem perna fora de campo. Contra ${oppG.subj} ${comp.inComp}, só importa quem balança a rede primeiro.`,
      `Pouca conversa na rua. Guardem energia pro que acontece quando o juiz apitar ${comp.inComp}.`,
      `Já vimos bem como ${userG.subj} ${userVai} jogar. Tentem não repetir os mesmos espaços ${comp.inComp}.`,
      `Encontro casual não muda nada. Em campo, ${oppG.subj} ${oppVai} decidir sem hesitar.`,
      `Espero que estejam inteiros ${comp.forComp}. Não gosto de vencer quando o rival procura desculpa.`,
      `Menos papo, mais futebol. Quando a bola rolar ${comp.inComp}, a gente resolve.`,
      `Não vou perder tempo provocando aqui. Nosso recado vai direto no placar ${comp.inComp}.`,
      `Interessante ver vocês tão tranquilos. Veremos se continua assim contra ${oppG.subj}.`,
      `A rua não decide nada. Guarda esse olhar firme pra quando a gente pressionar a saída de bola.`,
      `Não subestimo ${userG.subj}, mas também não vejo motivo pra rodeio. Nos vemos no gramado.`,
      `Cada chance clara que sobrar pra gente ${comp.inComp} vai virar problema pra defesa de vocês.`,
      `Aproveitem o descanso. O ritmo ${oppG.de} no jogo não costuma dar segunda chance.`,
      `Não preciso levantar a voz pra avisar o que vem por aí. Basta assistir ao primeiro tempo.`,
      `Treinaram bem essa semana? Bom. Assim o resultado ${comp.inComp} vai ter ainda mais peso.`
    ],
    TACTICIAN: [
      `Já mapeamos a saída de bola de ${ally2.name} antes mesmo do estádio. Quero ver como respondem ${comp.inComp}.`,
      `Curioso cruzar com vocês aqui. Nossa leitura sobre ${userG.subj} já está pronta ${comp.forComp}.`,
      `O meio de campo vai decidir esse duelo ${comp.inComp}. Espero que tenham estudado o ritmo ${oppG.de}.`,
      `Cada detalhe já foi analisado do nosso lado. No estádio veremos quem ajustou melhor.`,
      `Se vocês mudarem a linha de passe ${comp.inComp}, aviso logo que ${oppG.subj} ${oppEsta} ${oppG.plural ? (/^as\s/i.test(oppG.subj) ? "prontas" : "prontos") : (/^a\s/i.test(oppG.subj) ? "pronta" : "pronto")} pra ajustar.`,
      `Gosto de enfrentar quem pensa o jogo. Vai ser um xadrez interessante entre ${userG.subj} e ${oppG.subj}.`,
      `Reparei no jeito que vocês fecham o corredor. Talvez tenham uma surpresa contra ${oppG.subj}.`,
      `Nada aqui é no improviso. ${oppG.Subj} ${oppVem} com o plano todo desenhado ${comp.forComp}!`,
      `Notei que vocês aceleram bastante pelo lado oposto depois do intervalo. Já preparamos a resposta.`,
      `Bons jogadores desequilibram lances, mas quem vence ${comp.inComp} é quem controla o espaço.`,
      `Se eu fosse vocês, revisaria a bola parada antes de encarar ${oppG.subj}.`,
      `Não adianta esconder esquema na última hora, ${ally1.name}. Dá pra ler o padrão de vocês nos primeiros cinco minutos.`,
      `Um passo em falso na cobertura contra ${oppG.subj} muda o placar inteiro. Fiquem atentos.`,
      `Tenho duas variações prontas só pra testar o meio de campo ${userG.de} ${comp.inComp}.`
    ],
    HOTHEAD: [
      `Olha o pessoal ${userG.de}! Tava esperando esse encontro. Contra ${oppG.subj} ninguém vai tirar o pé!`,
      `E aí, ${ally1.name}! Já tá com as chuteiras prontas? ${comp.InComp} vai sair faísca!`,
      `Nem precisei procurar! Manda avisar seu vestiário que ${oppG.subj} ${oppVem} mordendo cada bola!`,
      `Fiquei até com vontade de jogar aqui mesmo! Segura o tranco quando a bola rolar ${comp.inComp}!`,
      `Bom dar de cara com vocês logo hoje. Não vão achar moleza contra ${oppG.subj}!`,
      `Espero que vocês não tremam quando o jogo apertar ${comp.inComp}. ${oppG.Subj} ${oppVai} pra cima!`,
      `Olhei vocês e já deu sangue no olho! Prepara a marcação porque o ritmo vai ser pesado!`,
      `Aqui na rua é só cumprimento. Lá dentro, ${oppG.subj} ${oppQuer} atropelar!`,
      `Se eu já tô pilhado aqui fora, imagina na hora que o juiz soprar o apito ${comp.inComp}!`,
      `Espero que a defesa de vocês aguente trombada limpa, porque ${oppG.subj} ${oppVai} chegar firme em todas!`,
      `Não vem com jogo morno não, ${ally1.name}! Quero ver faísca de verdade desde o início!`,
      `Faz tempo que eu queria testar a força ${userG.de} no mano a mano. Chegou a hora!`,
      `Hoje vocês ainda saem andando tranquilos. ${comp.InComp} a gente não deixa ninguém respirar!`,
      `Quero ver quem aguenta correr no nosso ritmo até o último minuto!`
    ],
    REBEL_TROLL: [
      `Passeando pela cidade, ${ally1.name}? Aproveita o sossego, porque contra ${oppG.subj} o clima fecha rapidinho.`,
      `Eita, já tão fazendo passeio de reconhecimento? Guarda o fôlego pra correr atrás da bola ${comp.inComp} kkk`,
      `Olha o pessoal ${userG.de} todo sério. Relaxa que a diversão mesmo começa quando eu driblar vocês!`,
      `Tá bonito o passeio, mas cuidado pra não escorregar antes de enfrentar ${oppG.subj} kkk`,
      `Achei que vocês iam ficar escondidos treinando! Medo ou confiança demais ${comp.forComp}?`,
      `Se eu mandar um chapéu lá no jogo, promete não ficar bravo comigo, ${ally1.name}? kkk`,
      `Curti o visual de vocês, pena que vai ficar tudo empoeirado contra ${oppG.subj}!`,
      `Calma gente, não precisa fechar a cara já! A zoeira boa fica só pra depois do primeiro gol kkk`,
      `Opa, já tão ensaiando a desculpa pro vestiário depois de encarar ${oppG.subj}? Brincadeira kkk`,
      `Só não vale pedir tempo no meio do drible quando a gente acelerar ${comp.inComp}!`,
      `Adoro encontrar o rival assim na boa. Dá até pra já ir combinando o placar kkk`,
      `Atenção dobrada na marcação, ${ally1.name}, senão vou deixar sua zaga procurando a bola!`,
      `Sério mesmo que vocês vieram passear logo antes de pegar ${oppG.subj}? Coragem!`,
      `Se a bola passar no meio das pernas, não vale levar pro coração hein kkk`
    ],
    DIVINE_PRIDE: [
      `Curioso cruzar com ${userG.subj} antes da hora. O palco ${comp.ofComp} já tem dono e veste as cores ${oppG.de}.`,
      `Aproveitem o caminho até o estádio. Poucos conseguem acompanhar a classe ${oppG.de} ${comp.inComp}.`,
      `É um privilégio dividir o mesmo gramado que a gente ${comp.inComp}. Façam ao menos um bom espetáculo.`,
      `Não se iludam com os últimos resultados. Contra ${oppG.subj}, a diferença técnica fala mais alto.`,
      `A torcida paga ingresso pra ver o brilho ${oppG.de}. Tentem não sair muito rápido do roteiro.`,
      `Vocês têm garra, reconheço. Mas talento de verdade se impõe quando ${oppG.subj} ${oppVai} a campo.`,
      `Guardem bem o rosto de quem vai comandar o jogo ${comp.inComp}. Vai ser inesquecível.`,
      `Admirem o nível ${oppG.de} de perto quando a bola rolar. Poucas equipes chegam tão longe.`,
      `Vontade é bonito, mas contra a perfeição ${oppG.de} raramente basta.`,
      `Espero que vocês aguentem o peso dos holofotes quando encararem ${oppG.subj} ${comp.inComp}.`,
      `Poucos rivais nos forçam a usar o nosso nível máximo. Mostrem que merecem essa honra.`,
      `Mesmo num dia comum, ${oppG.subj} ${oppEsta} um degrau acima. Provem que eu estou errado.`,
      `A diferença entre correr muito e dominar o campo vai ficar bem clara ${comp.inComp}.`,
      `Preparem-se pra um futebol que vocês ainda não viram de perto.`
    ],
    CHILL_JOKER: [
      `E aí, galera ${userG.de}! Relaxem enquanto podem, porque em campo a gente não alivia não!`,
      `Opa, encontro surpresa na rua! Tava pensando em jogar de boa ${comp.inComp}, mas com vocês sempre vira jogaço kkk`,
      `Clima ótimo hoje na cidade, né? Pena que no estádio o ritmo vai esquentar demais!`,
      `Se encontrarem um lámen bom por aqui me avisem. Depois do jogo a gente conversa se ganharem ${oppG.de}!`,
      `Bora combinar uma coisa: sem ficar bravo se a gente fizer gol bonitão ${comp.inComp}, fechou?`,
      `Saí só pra dar uma volta e dou logo de cara com ${ally1.name}! Esse duelo ${comp.inComp} promete.`,
      `Vocês parecem bem leves hoje, mas quando o apito soar ${oppG.subj} ${oppQuer} festa também kkk`,
      `Nada melhor que cruzar com o rival numa tarde boa dessas. Vai ser divertido enfrentar ${userG.subj}!`,
      `Quem perder paga o suco depois? Só avisando que a gente não curte pagar conta não kkk`,
      `Pelo visto tá todo mundo passeando antes do jogaço. Gostei do clima leve!`,
      `Não vai esquecer de sorrir pra câmera quando a bola balançar a rede ${comp.inComp} kkk`,
      `Prometo pegar leve só no aquecimento. Depois que começar o jogo aí é outra história!`,
      `Eita, o mundo é pequeno mesmo! Quase que a gente faz o clássico aqui na calçada.`,
      `Tô bem tranquilo hoje, mas no gramado a gente gosta mesmo é de acelerar e se divertir!`
    ],
    STOIC_WALL: [
      `Podem treinar chute a semana toda se quiserem. Contra ${oppG.subj}, nossa área vai estar trancada.`,
      `Não costumo falar muito antes do jogo. Só aviso que nossa defesa não vai ceder espaço ${comp.inComp}.`,
      `Cada bola que vier na minha direção vai voltar. Preparem-se pra uma muralha ${comp.inComp}.`,
      `Disciplina e foco vencem partidas grandes. Nos vemos na grande área.`,
      `Goleiro e zaga ${oppG.de} fecham juntos. Vai precisar de muito mais que vontade pra passar.`,
      `A rua é calma, o gramado não. Venham preparados pra trombar na nossa linha de trás.`,
      `Não prometo jogo bonito, prometo defesa firme contra ${userG.subj}.`,
      `Quem quiser fazer gol ${comp.inComp} vai ter que merecer cada centímetro.`,
      `Nossa meta é terminar ${comp.theComp} sem levar susto lá atrás. Vamos defender juntos.`,
      `Muitos ataques prometem demais fora do campo e param na nossa barreira dentro dele.`,
      `Confio no trabalho silencioso. Quando o jogo começar, vocês vão sentir o peso da nossa marcação.`,
      `Espaço fácil não existe contra ${oppG.subj}. Tragam paciência e precisão.`,
      `A linha de trás ${oppG.de} já está pronta. Quero ver o que o ataque de vocês vai inventar.`,
      `Mantenham o equilíbrio. Duelo decidido no detalhe premia quem não erra atrás.`
    ],
    SPEED_SPARK: [
      `Espero que as pernas de vocês estejam em dia! ${oppG.Subj} ${oppVai} acelerar tanto ${comp.inComp} que vai parecer relâmpago.`,
      `Quase passei direto correndo! Quero ver alguém ${userG.de} me alcançar na corrida ${comp.inComp}!`,
      `Meu conselho pra vocês: façam um bom alongamento antes de enfrentar ${oppG.subj}!`,
      `Nem vai dar tempo de piscar quando o nosso contra-ataque puxar ${comp.inComp}!`,
      `Tô com as pernas voando essa semana! Boa sorte tentando fechar os lados contra ${oppG.subj}!`,
      `Pisquei, cheguei! Na hora do apito, ${oppG.subj} ${oppVai} testar o fôlego de vocês.`,
      `Se der bobeira na recomposição, ${ally1.name}, a bola já tá lá na área antes de você virar!`,
      `Correria pura ${comp.inComp}! Espero que vocês gostem de jogo rápido!`,
      `Botei até um extra de tiro curto no treino. Vai ser bonito ver a corrida ${comp.inComp}!`,
      `Quando o jogo abrir espaço, ${oppG.subj} ${oppVai} voar do campo de defesa pro ataque em dois segundos.`,
      `Espero que a lateral de vocês tenha preparo físico em dia, porque eu não paro um minuto!`,
      `Quem demorar meio segundo pra girar o corpo vai ver só a poeira ${oppG.de}!`,
      `Não curto jogo travado não. Vou puxar a velocidade lá em cima desde a saída de bola!`,
      `Prepara o pulmão, ${ally1.name}! Vai ser um teste de fôlego do início ao fim!`
    ],
    HEART_TEAM: [
      `Respeitamos a campanha ${userG.de}, ${ally1.name}, mas ${oppG.subj} ${oppPrecisa} muito dessa vitória ${comp.inComp}!`,
      `Sempre bom encontrar um time que joga unido como vocês. Que seja um grande jogo ${comp.inComp}!`,
      `Nosso grupo tá mais fechado que nunca pra esse duelo. Vai ser emocionante!`,
      `Que vença quem correr mais pelo companheiro no gramado ${comp.inComp}!`,
      `Vi como ${userG.subj} ${userTem} brigado por cada bola. Dá prazer enfrentar um clube assim!`,
      `Fora de campo o respeito fala alto. Dentro dele, cada lado defende o próprio escudo com tudo!`,
      `Nosso vestiário inteiro tá ansioso pra esse encontro ${comp.inComp}. Vamos fazer um jogão!`,
      `Nada muda nosso respeito por vocês, mas ${oppG.subj} ${oppVai} lutar até o último segundo!`,
      `Dá orgulho dividir o torneio com equipes que valorizam a amizade e o futebol de verdade.`,
      `Cada jogador ${oppG.de} vai entrar jogando pelo colega ao lado. Vai ser duro derrubar a gente!`,
      `Gosto de ver quando o adversário olha no olho e fala com sinceridade. Que venha um baita clássico!`,
      `Treinamos juntos pensando nesse confronto. A nossa força também vem da união!`,
      `Se a torcida espera emoção ${comp.inComp}, ${userG.subj} e ${oppG.subj} vão entregar de sobra.`,
      `Que nenhum dos dois lados guarde energia no banco. Vamos dar tudo por uma grande partida!`
    ]
  };

  const repName = formerInfo?.replacedByName ? formerInfo.replacedByName : "quem trouxeram no meu lugar";
  const formerOpenByMood = {
    BITTER: [
      `Engraçado cruzar com vocês agora, ${ally1.name}... dei tudo ${userG.em} e mesmo assim me descartaram.`,
      `Me tiraram do elenco como se eu não servisse. Agora ${oppG.subj} me deu o espaço que vocês negaram.`,
      `Não esperava me importar, mas vestir outra camisa depois de sair ${userG.de} ainda pesa. E vou provar o erro de vocês.`,
      `Trocaram meu esforço por ${repName}. Espero que valha a pena quando a bola rolar ${comp.inComp}.`,
      `Aqui ${oppG.em} ninguém me empurra pro canto quando chega reforço novo. Vai ser um reencontro bem interessante.`,
      `Eu conhecia cada canto daquele vestiário ${userG.de}. Pena que esqueceram rápido de quem suou a camisa.`,
      `Pode falar o que quiser pro técnico de vocês: a mágoa não passa fácil, mas virou combustível no treino.`,
      `Hoje eu não corro mais por ${userG.subj}. Corro pra mostrar que subestimaram a pessoa errada.`
    ],
    VENGEFUL: [
      `Contei os dias no calendário pra cruzar com ${userG.subj} ${comp.inComp}. Vocês vão se arrepender de ter me dispensado!`,
      `Trouxeram ${repName}, né? Quero ver segurar meu ritmo em campo ${comp.inComp}!`,
      `Eu prometi pra mim mesmo no dia da dispensa: quando encarar ${userG.subj}, vou deixar tudo no placar!`,
      `Agradeço o corte! Sem ele, eu não teria chegado com tanta fome de gol aqui ${oppG.em}!`,
      `Me dispensar foi dar motivo extra pro meu melhor jogo da temporada. Prepara a defesa ${userG.de}!`,
      `Cada treino aqui ${oppG.em} foi pensando nesse duelo contra ${userG.subj}. Hoje a conta chega!`,
      `Quero olhar pro banco de vocês depois de balançar a rede ${comp.inComp}!`,
      `Acham que fecharam a porta? Pois eu vou arrebentar a defesa de vocês pra lembrar meu nome!`
    ],
    PROUD: [
      `Sem mágoa, ${ally1.name}, mas sair ${userG.de} foi a melhor coisa que aconteceu pra minha carreira.`,
      `Aqui ${oppG.em} eu subi de patamar. Em campo vocês vão ver o jogador que deixaram escapar.`,
      `Eu não precisava de discurso na despedida. Só precisava de um clube que entendesse meu nível.`,
      `O passado ficou pra trás. Hoje defendo ${oppG.subj} e estou bem acima da versão que vocês conheceram.`,
      `Interessante ver ${userG.subj} ainda tentando encaixar o jogo. Evoluí muito desde que saí daí.`,
      `Não levo rancor, mas também não olho pra trás. Meu futebol fala por si ${comp.inComp}.`,
      `Obrigado pelo tempo lá, de verdade. Agora vão descobrir como é me enfrentar do outro lado.`,
      `Trocar ${userG.subj} por ${oppG.subj} foi exatamente o salto que eu precisava.`
    ],
    NOSTALGIC: [
      `Bate uma saudade boa de ver vocês, ${ally1.name}! Vivi momentos grandes ${userG.em}, mas hoje defendo ${oppG.subj} com honra.`,
      `Não guardo rancor nenhum da saída. Só não espera que eu alivie quando a bola rolar ${comp.inComp}!`,
      `Que loucura esbarrar com a antiga família logo antes do duelo! Ainda torço por vocês — menos contra a gente!`,
      `Mudei de escudo, mas o respeito pelo tempo que joguei ${userG.em} continua igual.`,
      `Bom demais ver vocês bem, de verdade. No gramado a gente disputa sério, depois do apito o abraço tá garantido.`,
      `Lembro até hoje dos nossos treinos juntos, ${ally1.name}. Agora quero ver se a marcação de vocês melhorou!`,
      `O futebol tem dessas voltas... saí com o coração apertado, mas fico feliz de reencontrar amigos num jogo grande.`,
      `Prometo respeitar o escudo ${userG.de}, mas se sobrar bola na área ${comp.inComp}, vou chutar firme!`
    ],
    COMPETITIVE: [
      `Olha só meus ex-companheiros! Já contei metade das jogadas ensaiadas de vocês pro pessoal ${oppG.de}, viu? kkk`,
      `Conheço cada mania da defesa de vocês de cor. Quero ver me parar ${comp.inComp}!`,
      `Apostas abertas: quem conhece mais o jogo do outro, eu ou vocês? kkk`,
      `Ainda lembro exatamente onde o goleiro de vocês demora pra sair! Vai ser divertido ${comp.inComp}!`,
      `Pedi pro técnico ${oppG.de} deixar a marcação comigo. Quero duelo direto contra a turma antiga!`,
      `Saí do clube, mas não esqueci um detalhe do vestiário! Boa sorte tentando me surpreender!`,
      `Agora sim um teste de verdade: me enfrentar sabendo todos os segredos do elenco ${userG.de}!`,
      `Quero ver se mudaram alguma coisa no treino desde a minha saída — ou se continuo lendo tudo fácil!`
    ]
  };
  const openPool = isFormerRival
    ? (formerOpenByMood[formerMood] || formerOpenByMood.COMPETITIVE)
    : (quoteByVoice[voice] || quoteByVoice.HOTHEAD);
  const openBody = typeof pickFreshStoryTemplate === "function"
    ? pickFreshStoryTemplate(sr, isFormerRival ? `city_ex_open_${formerMood}` : `city_riv_open_${voice}`, openPool, {})
    : openPool[Math.floor(Math.random() * openPool.length)];
  const openQuote = cleanEncounterLine(rematchIntro && !isFormerRival ? `${rematchIntro} ${openBody}` : openBody);

  const formerAlly1Pool = (formerMood === "BITTER" || formerMood === "VENGEFUL") ? [
    `Futebol é assim, ${rival1.name}. Decisão de elenco não apaga respeito, mas em campo a gente vai responder forte!`,
    `Entendo a chateação, ${rival1.name}, de verdade. Só que ninguém aqui vai baixar a cabeça ${comp.inComp}.`,
    `Se quer usar isso de combustível, fica à vontade. Nosso grupo também evoluiu muito desde então!`,
    `Não foi pessoal, você sabe como o clube precisa girar o elenco. Agora é cada um por sua camisa!`,
    `Com mágoa ou sem mágoa, ${comp.inComp} quem vai ganhar as divididas somos nós!`,
    `Pode vir com vontade dobrada, ${rival1.name}. Vai precisar de tudo pra passar pela nossa defesa!`
  ] : (formerMood === "NOSTALGIC") ? [
    `Saudade demais de jogar contigo, ${rival1.name}! Mas na hora do apito não tem alívio pra ninguém!`,
    `Que bom ver você se destacando ${oppG.em}! Depois do jogo a gente bota o papo em dia!`,
    `Também tenho boas lembranças da nossa fase juntos. Agora vamos honrar esse reencontro com um jogaço!`,
    `Respeito eterno pela nossa história, ${rival1.name} — mas os pontos de hoje ficam com ${userG.subj}!`,
    `Fico feliz de te ver inteiro e jogando muito! Só tenta não acertar o ângulo justo contra a gente!`,
    `Amigo fora de campo, rival gigante lá dentro. Bora fazer uma partida inesquecível ${comp.inComp}!`
  ] : [
    `Já que você conhece o nosso plano, ${rival1.name}, prepara que a gente inventou coisa nova ${comp.forComp}!`,
    `Haha, boa sorte tentando adivinhar o que mudou no vestiário desde que você saiu!`,
    `A gente sabe exatamente como você joga também, viu? Vai ser duelo de xadrez ${comp.inComp}!`,
    `Confiança tá em dia, ${rival1.name}! Vamos ver quem evoluiu mais nesse tempo!`,
    `Pode passar a cola pro seu técnico — em campo o nosso ritmo resolve!`,
    `Bom reencontrar você no topo. Agora bora ver quem sai rindo depois dos 90 minutos!`
  ];

  const ally1MoveArt = ally1.isOffensiveMove ? formatEncounterMoveWithArticle(ally1.move) : "";
  const ally1PoolByVoice = {
    COLD_ACE: [
      ally1MoveArt
        ? `Falar na rua é fácil, ${rival1.name}. Quero ver segurar ${ally1MoveArt} quando a bola rolar de verdade.`
        : `Falar na rua é fácil, ${rival1.name}. Quero ver segurar nosso ritmo quando a bola rolar.`,
      `Menos barulho, ${rival1.name}. A resposta vem no placar ${comp.inComp}.`,
      `Não perdemos tempo com conversa fiada. Nos vemos no gramado.`,
      `Pode guardar o discurso. Só os 90 minutos importam.`,
      `Se acham que vai ser simples contra ${userG.subj}, vão ter uma surpresa.`,
      `Guarda a confiança pro apito inicial. Lá dentro não tem conversa.`
    ],
    REBEL_TROLL: [
      `Haha, tá com medo de ficar na roda contra ${userG.subj}, ${rival1.name}? Bora resolver dentro de campo!`,
      ally1MoveArt
        ? `Ui, que medo! Espera só até ver ${ally1MoveArt} passando na sua frente kkk`
        : `Ui, que medo! Espera só o primeiro drible nosso pra ver se continua rindo kkk`,
      `Falou bonito na rua, quero ver repetir isso depois de correr atrás da gente!`,
      `Anotei a marra aqui, ${rival1.name}. No jogo a gente cobra kkk`,
      `Fala bastante mesmo! Quanto mais você fala, mais divertido fica ganhar ${oppG.de}.`,
      `Relaxa que a gente não morde na rua não. Só no campo ${comp.inComp}!`
    ],
    TACTICIAN: [
      `Interessante essa confiança, ${rival1.name}. Já vimos bem os espaços que ${oppG.subj} ${oppDeixa} na transição.`,
      `Deixa falarem. Já temos o plano pronto pro duelo ${comp.inComp}.`,
      `Confiança alta às vezes cega a marcação. Vamos explorar cada brecha.`,
      `Veremos em campo se a organização ${oppG.de} aguenta nosso ritmo.`,
      `Falar antes do apito não fecha corredor nenhum. A gente se acerta na tática.`,
      `Gostei de ouvir isso. Agora sabemos exatamente o nível de pressão que vem por aí.`
    ],
    CAPTAIN_FIRE: [
      `Pode vir com tudo, ${rival1.name}! ${userG.Subj} também não recua nem um passo!`,
      `É esse clima que faz valer a pena jogar ${comp.inComp}! Nos vemos lá!`,
      `A gente respeita ${oppG.subj}, mas ninguém tira nossa vontade de vencer!`,
      `Cada dividida vai ser decidida na raça. Pode esperar um jogaço!`,
      `Tamo pronto pra qualquer pressão! Em campo a nossa camisa pesa também.`,
      `Bora então! Quem tiver mais coração ${comp.inComp} leva a melhor!`
    ],
    HOTHEAD: [
      `Não me provoca não, ${rival1.name}! Já tô louco pra começar logo esse jogo!`,
      ally1MoveArt
        ? `Quero ver você ficar falando assim depois de encarar ${ally1MoveArt}!`
        : `Quero ver você falar assim quando a gente partir pra cima desde o início!`,
      `Vem quente que a gente tá fervendo! ${comp.InComp} vai ter faísca do começo ao fim!`,
      `Não tira o olho da bola quando o jogo começar, porque ${userG.subj} ${userVai} pra cima!`,
      `Anotado, ${rival1.name}! Pode esperar pressão total em cima ${oppG.de}!`,
      `Aqui na rua eu seguro, mas no estádio ninguém me segura!`
    ],
    DIVINE_PRIDE: [
      `Cuidado com a arrogância, ${rival1.name}. A classe ${userG.de} também sabe calar estádio cheio.`,
      `Palavras não vencem nada. Só o talento dentro das quatro linhas decide ${comp.inComp}.`,
      `Você fala como se o resultado já estivesse escrito. Vai descobrir que não está.`,
      `Pode apostar alto ${oppG.em}. Vamos tornar a virada ainda mais bonita.`,
      `Eu não subestimo ninguém, mas também não abaixo a cabeça ${oppG.para}.`,
      `Nos vemos no palco ${comp.ofComp}. Aí você me diz quem merece o brilho.`
    ],
    CHILL_JOKER: [
      `Calma aí, ${rival1.name}, nem começou o jogo e já tá nesse gás? kkk`,
      `Relaxa, no campo a gente resolve tudo na bola e sem chororô!`,
      `Gostei da animação! Vai ser massa enfrentar ${oppG.subj} ${comp.inComp}!`,
      `Opa, desafio aceito! Depois não vale reclamar se a gente estragar a festa de vocês kkk`,
      `Bora fazer um jogo bonito! Só não esquece de olhar pros lados quando eu passar.`,
      `Boa, assim fica bem mais legal entrar no estádio!`
    ],
    STOIC_WALL: [
      `Fale o quanto quiser. O que importa é o que acontece quando a bola rolar ${comp.inComp}.`,
      `Não vou responder provocação na rua. Nosso trabalho aparece no gramado.`,
      `Vamos manter a cabeça fria e a linha firme contra ${oppG.subj}.`,
      `Promessa antes do jogo não marca gol. Nos vemos lá.`,
      `Cada ataque ${oppG.de} vai ter resposta à altura.`,
      `Sem pressa. A gente mostra nossa força na hora certa.`
    ],
    SPEED_SPARK: [
      `Vamos ver se você acompanha quando eu acelerar lá na frente, ${rival1.name}!`,
      `Não adianta falar grosso se ficar pra trás na corrida ${comp.inComp}!`,
      `Tô louco pra testar a velocidade da defesa ${oppG.de}!`,
      `Pisca não, viu? Porque ${userG.subj} ${userVai} em ritmo máximo!`,
      `Quero ver quem aguenta correr 90 minutos contra a gente!`,
      `Desafio aceito! Que venha um duelo rápido e pegado!`
    ],
    HEART_TEAM: [
      `A gente respeita muito ${oppG.subj}, ${rival1.name}, mas vamos lutar por cada bola!`,
      `Que seja uma partida limpa e inesquecível ${comp.inComp}!`,
      `Nosso time confia muito um no outro. Isso vai fazer diferença em campo.`,
      `Vamos dar o nosso melhor do início ao fim contra vocês!`,
      `Pode contar com um adversário firme e unido quando o apito soar.`,
      `Vai ser emocionante enfrentar ${oppG.subj}. A gente vai estar pronto!`
    ],
    DEFAULT: [
      `Pode vir com tudo! A gente também não vai recuar nem um passo contra ${oppG.subj}!`,
      `Já tamo pronto pro duelo ${comp.inComp}, ${rival1.name}. Pode esperar pressão!`,
      `Guarda essa energia pro estádio. ${userG.Subj} ${userVai} deixar tudo em campo!`,
      `Não vamos facilitar nada pra vocês. Vai ser briga boa!`,
      `Pode esperar um time ligado do primeiro ao último minuto ${comp.inComp}!`,
      `Boa, assim a gente entra ainda mais focado pro confronto!`
    ]
  };
  const ally1Pool = isFormerRival
    ? formerAlly1Pool
    : (ally1PoolByVoice[ally1.voice] || ally1PoolByVoice.DEFAULT);
  const ally1Line = cleanEncounterLine(
    typeof pickFreshStoryTemplate === "function"
      ? pickFreshStoryTemplate(sr, isFormerRival ? `city_ex_a1_${formerMood}` : `city_riv_a1_${ally1.voice}`, ally1Pool, {})
      : ally1Pool[Math.floor(Math.random() * ally1Pool.length)]
  );

  const rival2Pools = {
    hot: [
      `O clima já tá fervendo faz tempo com vocês. ${oppG.Subj} não ${oppVem} pra empatar ${comp.inComp}!`,
      `Toda vez que cruzamos com ${userG.subj} sai faísca. Agora não vai ser diferente!`,
      `Essa rixa cresceu demais entre os dois lados. Preparem a marcação!`,
      `Não tem nada de amistoso aqui. Vamos brigar por cada dividida!`,
      `No vestiário ${oppG.de} ninguém esqueceu dos últimos encontros. O jogo vai pegar fogo!`,
      `Fica tranquilo, ${rival1.name}, dessa vez a gente não dá nem meio metro pra eles!`,
      `O estádio vai tremer com esse duelo ${comp.inComp}. Podem apostar!`,
      `Quem piscar primeiro perde. Vai ser pura pressão contra ${userG.subj}!`,
      `A gente treinou pesado só esperando a hora de encarar vocês de novo!`,
      `A torcida já tá contando os dias pra ver ${userG.subj} e ${oppG.subj} se encarando outra vez.`,
      `Não espero jogo fácil contra vocês, mas garanto que vamos entrar com tudo!`,
      `Cada vez que a gente joga contra ${userG.subj}, o placar só se decide nos detalhes.`,
      `Guarda o fôlego, ${ally1.name}. Hoje eu não alivio nem na lateral!`,
      `Essa rivalidade deixou o nosso elenco inteiro ainda mais ligado pro duelo.`,
      `Podem esperar marcação alta desde a saída de bola ${comp.inComp}!`,
      `Todo mundo ${oppG.de} sabe o peso que tem vencer ${userG.subj}. Vamos com sangue no olho!`,
      `Se acham que vai sobrar espaço igual da última vez, podem esquecer!`
    ],
    mid: [
      `Pelo visto ninguém aqui quer perder o embalo ${comp.inComp}. Vai ser jogão!`,
      `Todo mundo ${oppG.de} tá falando desse duelo faz dias. Bom saber que vocês também!`,
      `Não sei quem sai na frente, mas fácil não vai ser pra nenhum dos dois lados.`,
      `Reparei que ${userG.subj} ${userEsta} bem ${userG.plural ? "firmes" : "firme"} nessa fase. Vai dar gosto de enfrentar!`,
      `A nossa defesa já pediu atenção total pro ataque de vocês. Ninguém subestima ${userG.subj}.`,
      `Vai ter disputa forte em cada setor do campo. Espero que estejam prontos!`,
      `De fora parece só conversa, mas no estádio a história muda rapidinho.`,
      `Nosso grupo tá muito unido ${comp.forComp}. A gente vai dar trabalho!`,
      `Gostei da postura de vocês. Agora é provar dentro das quatro linhas!`,
      `Esse tipo de confronto sempre puxa o melhor de quem entra focado.`,
      `Olho nos últimos resultados de vocês, dá pra ver que o ritmo subiu bastante.`,
      `Nossa equipe acertou bem a transição essa semana. Quero testar isso contra ${userG.subj}.`,
      `Pode apostar que a disputa pela posse de bola ${comp.inComp} vai ser pegada!`,
      `Respeitamos a fase ${userG.de}, mas dentro de campo a gente também impõe o jogo.`,
      `Vai ser bom ver quem aguenta manter a cabeça fria quando a pressão subir.`,
      `Nosso vestiário inteiro tá ansioso pra medir forças com vocês de perto.`,
      `A bola vai correr rápido demais nesse encontro. Espero que tenham gás pro segundo tempo!`
    ],
    fresh: [
      `Quero ver como vocês vão marcar a gente ${comp.inComp}. Boa sorte até o apito inicial!`,
      `Todo mundo do nosso elenco tá ansioso por esse jogo. Vai ser bom demais!`,
      `Bora fazer uma partida memorável pra torcida que vai lotar o estádio!`,
      `Nosso ataque tá bem afiado essa semana. Espero que a defesa de vocês aguente!`,
      `Primeira vez que esbarro com vocês tão de perto. Que seja um grande duelo!`,
      `A gente tá entrando focado e respeitando ${userG.subj}. Vai ser um ótimo teste.`,
      `O campo tá esperando a gente. Quero ver esse futebol todo de perto ${comp.inComp}!`,
      `Curti conhecer o pessoal ${userG.de}. No estádio cada um defende o seu!`,
      `Promete um jogo aberto e bonito ${comp.inComp}? A torcida merece!`,
      `Já ouvi falar muito do estilo ${userG.de}, agora quero sentir na prática em campo.`,
      `Não vai dar pra piscar na hora que o contra-ataque puxar!`,
      `Que a gente saia do gramado sabendo que deixou tudo lá dentro.`,
      `Bom ver um adversário confiante assim antes de começar o jogo.`,
      `Espero que os goleiros tenham descansado bem, porque vai chover finalização!`,
      `Vai ser uma estreia e tanto desse confronto pra quem vier assistir ${comp.inComp}.`,
      `Nossa linha de frente tá treinando bem junta. Vai ser divertido desafiar ${userG.subj}.`,
      `A gente gosta de jogo franco e corrido. Acho que esse duelo vai encaixar certinho!`
    ]
  };
  const r2Tier = heat >= 35 ? "hot" : heat >= 15 ? "mid" : "fresh";
  const r2Line = cleanEncounterLine(
    typeof pickFreshStoryTemplate === "function"
      ? pickFreshStoryTemplate(sr, `city_riv_r2_${r2Tier}`, rival2Pools[r2Tier], {})
      : rival2Pools[r2Tier][Math.floor(Math.random() * rival2Pools[r2Tier].length)]
  );

  const ally2MoveArt = ally2.isOffensiveMove ? formatEncounterMoveWithArticle(ally2.move) : "";
  const approachBanks = {
    fire: {
      tag: "🔥 FOGO NO JOGO",
      label: "Responder à Altura",
      speaker: ally2,
      effectLabel: "+3% Entrosamento · +12 Rixa",
      lines: [
        ally2MoveArt
          ? `Pode guardar essa marra pro estádio, ${rival1.name}! Com ${ally2MoveArt}, a gente vai pra cima sem medo!`
          : `Pode guardar essa marra pro estádio, ${rival1.name}! Em campo, ${userG.subj} ${userVai} pra cima sem medo!`,
        `Aceitamos o desafio na hora! Quando o apito soar ${comp.inComp}, quero ver sustentar esse ritmo!`,
        `Se queriam incendiar o jogo, conseguiram! Vamos entrar voando desde o primeiro minuto!`,
        `Pode anotar o nosso nome aí. ${comp.InComp} quem vai dar as cartas somos nós!`,
        `Boa! Agora ninguém no nosso vestiário vai tirar o pé na hora da dividida!`,
        `Pode vir com a força máxima ${oppG.de}. A gente gosta de jogo grande assim!`,
        `Ninguém aqui baixa a cabeça pra rival nenhum. Pode esperar pressão o jogo todo!`,
        `Então fechou na garra! Quando a bola rolar vocês vão sentir o ritmo ${userG.de}!`,
        `Adorei a pilha! Vai ter muito mais resposta lá dentro do gramado!`,
        `Se o clima já tá assim na rua, imagina quando soar o apito ${comp.inComp}!`
      ],
      rivalReplies: [
        `Gostei da coragem, ${ally2.name}! Quero ver sustentar isso os 90 minutos!`,
        `É assim que se fala! Vai sair faísca do gramado ${comp.inComp}!`,
        `Perfeito. Quanto mais fogo no jogo, mais gostosa fica a vitória!`,
        `Boa! Não tira o pé quando a dividida apertar lá dentro!`,
        `Adoro rival que encara de frente! Nos vemos no apito inicial!`,
        `Fechou então! Prepara o coração porque o duelo vai ser insano!`,
        `Resposta forte! Agora deu ainda mais vontade de entrar em campo logo!`,
        `É disso que o futebol precisa. Ninguém vai se esconder ${comp.inComp}!`,
        `Ótimo! Vamos ver quem aguenta a pressão até o último minuto!`,
        `Assim dá gosto! Guarda esse gás pro gramado porque vai precisar!`
      ]
    },
    cold: {
      tag: "🧠 FRIEZA TÁTICA",
      label: "Análise Fria em Campo",
      speaker: ally2,
      effectLabel: "+26 XP TEC (2 titulares) · +6 Rixa",
      lines: [
        `Provocação não ganha jogo, ${rival1.name}. Já vimos os espaços que ${oppG.subj} ${oppDeixa} na transição.`,
        `Podem falar à vontade agora. Na hora do apito, o nosso posicionamento responde por nós.`,
        `Vocês confiam no barulho. Nós confiamos na leitura de jogo. Veremos o que pesa mais ${comp.inComp}.`,
        `Respira fundo e guarda essa energia pro campo. A bola pune quem perde o foco.`,
        `Enquanto vocês tentam esquentar o clima, a gente já tá pensando na próxima jogada.`,
        `Não entramos nessa pilha. O placar sempre fala mais alto que qualquer discurso na rua.`,
        `Sem pressa, ${ally1.name}. Deixa eles falarem à vontade. A gente ajusta tudo no detalhe antes de entrar.`,
        `Jogo grande se vence com cabeça fria e passe certo. Estamos prontos pra isso.`,
        `Interessante como vocês revelam o próprio plano quando falam demais. Obrigado pela dica.`,
        `Vamos manter a serenidade. No estádio a gente controla o ritmo e decide com precisão.`
      ],
      rivalReplies: [
        `Tática no papel não aguenta pressão real em campo, ${ally2.name}. Vamos testar isso no jogo!`,
        `Frieza demais às vezes vira receio. Quero ver como reagem quando a gente acelerar.`,
        `Estudem à vontade. ${oppG.Subj} sempre ${oppTem} uma carta na manga ${comp.forComp}.`,
        `Interessante essa postura. Veremos quem lê melhor os lances no estádio!`,
        `Cabeça fria é bom, mas não adianta nada se a perna não acompanhar a velocidade!`,
        `Pode anotar no caderninho. Em campo a gente muda o ritmo na hora que quiser!`,
        `Admiro a calma, mesmo achando que vai durar pouco depois do primeiro ataque nosso.`,
        `Beleza, vamos ver se a teoria segura o impacto da realidade ${comp.inComp}!`,
        `Sem problemas. Quem sabe jogar de verdade não precisa só de discurso mesmo.`,
        `Justo! O duelo tático ${comp.inComp} vai ser bom demais de disputar.`
      ]
    },
    respect: {
      tag: "🤝 RESPEITO",
      label: "Manter Clima Leve",
      speaker: ally2,
      effectLabel: "+6% Energia · +4 Rixa",
      lines: [
        `A gente respeita a camisa ${oppG.de}, ${rival1.name}. Que seja uma baita partida ${comp.inComp}, sem jogo sujo!`,
        `Boa energia pra vocês até o jogo! Na hora do apito, cada um defende o seu escudo com garra.`,
        `Duelo bom é aquele em que os dois times saem orgulhosos do futebol apresentado. Nos vemos lá!`,
        `Sem rancor na rua. Guardamos toda a disputa pra quando a bola rolar ${comp.inComp}!`,
        `Bom encontrar gente que ama jogar bola de verdade. Vai ser um prazer enfrentar vocês!`,
        `Descansem bem até o duelo ${comp.inComp}. Quero pegar ${oppG.subj} no melhor nível possível!`,
        `O respeito vem antes de tudo. Mas dentro de campo a nossa entrega vai ser de 100%!`,
        `Que seja um espetáculo pra torcida inteira! Até o apito inicial, pessoal.`,
        `É legal poder conversar de boa antes de uma decisão assim. Nos vemos no estádio!`,
        `Que vença quem jogar o futebol mais bonito e unido ${comp.inComp}!`
      ],
      rivalReplies: [
        `Fechado, ${ally2.name}. Que vença quem jogar mais bola no gramado!`,
        `Respeito reconhecido. Mas dentro de campo ninguém vai aliviar um centímetro!`,
        `Assim dá gosto enfrentar ${userG.subj}. Vai ser um clássico inesquecível!`,
        `Combinado. Até o estádio, e boa sorte até lá!`,
        `Gostei da postura de vocês. Vamos honrar esse duelo com tudo que temos!`,
        `Pode deixar que a gente entra pra dar o máximo também. Vai ser jogaço!`,
        `Assim o futebol fica gigante! Desejo um bom treino pra vocês até a hora do jogo.`,
        `É sempre bom respeitar quem corre pelo escudo do outro lado. Até logo!`,
        `Beleza, apertamos a mão hoje e disputamos cada centímetro quando a bola rolar!`,
        `Boa! A torcida vai sair feliz vendo dois times jogando com alma ${comp.inComp}.`
      ]
    }
  };

  let wFire = heat >= 40 ? 45 : 28;
  let wCold = 25;
  let wRespect = heat < 30 ? 32 : 18;
  if (["HOTHEAD", "REBEL_TROLL", "DIVINE_PRIDE"].includes(ally2.voice)) wFire += 25;
  if (ally2.voice === "CAPTAIN_FIRE") wFire += 12;
  if (["TACTICIAN", "COLD_ACE", "STOIC_WALL"].includes(ally2.voice)) wCold += 25;
  if (["HEART_TEAM", "CHILL_JOKER"].includes(ally2.voice)) wRespect += 25;
  if (ally2.voice === "CAPTAIN_FIRE") wRespect += 10;

  const totalW = wFire + wCold + wRespect;
  const roll = Math.random() * totalW;
  const chosenKey = roll < wFire ? "fire" : roll < wFire + wCold ? "cold" : "respect";
  const bank = approachBanks[chosenKey];

  const allyClosing = cleanEncounterLine(
    typeof pickFreshStoryTemplate === "function"
      ? pickFreshStoryTemplate(sr, `city_riv_close_${chosenKey}`, bank.lines, {})
      : bank.lines[Math.floor(Math.random() * bank.lines.length)]
  );
  const rivalClosingRaw = typeof pickFreshStoryTemplate === "function"
    ? pickFreshStoryTemplate(sr, `city_riv_reply_${chosenKey}`, bank.rivalReplies, {})
    : bank.rivalReplies[Math.floor(Math.random() * bank.rivalReplies.length)];
  const rivalClosing = cleanEncounterLine(rivalClosingRaw);
  const rivalCloser = Math.random() < 0.30 ? rival2 : rival1;

  const messages = [
    {
      side: "rival",
      speakerName: rival1.name,
      roleTag: `${oppClean} · ${rival1.role}`,
      sprite: rival1.sprite,
      text: openQuote,
      time: "14:12"
    },
    {
      side: "ally",
      speakerName: ally1.name,
      roleTag: `${userTeamClean} · ${ally1.role}`,
      sprite: ally1.sprite,
      text: ally1Line,
      time: "14:13"
    },
    {
      side: "rival",
      speakerName: rival2.name,
      roleTag: `${oppClean} · ${rival2.role}`,
      sprite: rival2.sprite,
      text: r2Line,
      time: "14:14"
    },
    {
      side: "ally",
      speakerName: ally2.name,
      roleTag: `${userTeamClean} · ${ally2.role}`,
      sprite: ally2.sprite,
      text: allyClosing,
      time: "14:15"
    },
    {
      side: "rival",
      speakerName: rivalCloser.name,
      roleTag: `${oppClean} · ${rivalCloser.role}`,
      sprite: rivalCloser.sprite,
      text: rivalClosing,
      time: "14:16"
    }
  ];

  return {
    oppId: opp.id,
    oppName: oppNameRaw,
    oppEmblem: opp.emblem || "",
    starName: rival1.name,
    starRole: rival1.role,
    starSprite: rival1.sprite,
    voice,
    voiceLabel,
    heat,
    tierLabel: riv?.tierLabel || (nextStage.oppTeam.tier === "TITLE" ? "Clube de Elite" : "Confronto Direto"),
    quote: openQuote,
    spotId: spot.id,
    spotLabel: spot.label,
    spotBanner: spot.banner,
    spotBgKey: spot.bgKey,
    alliesPair: [ally1, ally2],
    rivalsPair: [rival1, rival2],
    allies: [ally1, ally2],
    messages,
    choices: [],
    resolved: false,
    chosenKey,
    chosenApproachTag: bank.tag,
    outcomeText: ""
  };
}

function applyStoryCityRivalEncounterOutcome(enc, nextStage, sr, t, mgr, opts = {}) {
  if (!enc || enc.resolved) return;
  const oppId = enc?.oppId || nextStage?.oppTeam?.id;
  const oppName = enc?.oppName || "Rival";
  const starName = enc?.starName || "Capitão rival";
  if (!sr.rivalries || typeof sr.rivalries !== "object") sr.rivalries = {};
  if (oppId && !sr.rivalries[oppId]) {
    sr.rivalries[oppId] = { clubId: oppId, clubName: oppName, heat: 10, meetings: 0, wins: 0, draws: 0, losses: 0, lastScore: "", reasons: [], starOppName: starName };
  }
  const rec = oppId ? sr.rivalries[oppId] : null;
  const resp = ["fire", "cold", "respect"].includes(enc.chosenKey) ? enc.chosenKey : "fire";
  let msg = "";
  const encAllies = Array.isArray(enc.allies) ? enc.allies.slice(0, 2) : [];
  const allRosterEnc = getAllStoryRosterEntries(sr);
  const encAllyEntries = encAllies
    .map((al) => allRosterEnc.find((e) => e.player?.id === al?.id || e.player?.name === al?.name))
    .filter(Boolean);
  const encAllyPids = encAllyEntries.map((e) => e.player?.id).filter(Boolean);
  if (encAllyEntries.length >= 2 && typeof addPairAffinityPoints === "function") {
    addPairAffinityPoints(encAllyEntries[0].player, encAllyEntries[1].player, 10, null, t);
  }
  const grantEncBuff = (bType) => {
    if (typeof makeChatBuffByType === "function" && typeof pushNextMatchChatBuff === "function") {
      const bf = makeChatBuffByType(bType, encAllyPids);
      if (bf) pushNextMatchChatBuff(t, bf);
    }
  };
  if (resp === "fire") {
    if (rec) {
      rec.heat = Math.min(100, (Number(rec.heat) || 0) + 12);
      rec.reasons = [`Farpas na cidade com ${starName}`, ...(rec.reasons || [])].slice(0, 3);
    }
    t.prepBonuses.chem = Math.min(25, (t.prepBonuses.chem || 0) + 3);
    grantEncBuff("RIVALRY_SPARK");
    msg = `${enc.chosenApproachTag || "Fogo no Jogo"} · +3% Entrosamento · Faísca Rival · +10 Sintonia · Rixa +12 Calor!`;
  } else if (resp === "cold") {
    if (rec) {
      rec.heat = Math.min(100, (Number(rec.heat) || 0) + 6);
      rec.reasons = [`Leitura fria contra ${starName}`, ...(rec.reasons || [])].slice(0, 3);
    }
    const focusList = encAllyEntries.length >= 2
      ? encAllyEntries
      : allRosterEnc.filter((e) => !e.isBench && (e.role === "MF" || e.role === "FW")).slice(0, 2);
    const encUps = [];
    focusList.forEach((e) => {
      if (typeof grantPlayerStatXp === "function") {
        const res = grantPlayerStatXp(e.player, e.role, { tec: 26 });
        if ((res?.statUps?.tec || 0) > 0) encUps.push(e.player.name);
      } else {
        applyStoryTargetedAttrGain(e.player, { tec: 26 }, { rawXp: true });
      }
      if (typeof gainPlayerXp === "function") gainPlayerXp(e.player, 20, e.role);
    });
    grantEncBuff("RIVAL_READ");
    msg = `${enc.chosenApproachTag || "Frieza Tática"} · +26 XP TEC na dupla${encUps.length ? ` (↑ +1 TEC: ${encUps.join(", ")})` : ""} · Leitura do Rival · +10 Sintonia · Rixa +6 Calor!`;
  } else {
    if (rec) {
      rec.heat = Math.min(100, (Number(rec.heat) || 0) + 4);
      rec.reasons = [`Respeito mútuo com ${starName}`, ...(rec.reasons || [])].slice(0, 3);
    }
    getAllStoryRosterEntries(sr).forEach((e) => {
      if (typeof adjustPlayerCondition === "function") adjustPlayerCondition(e.player, 6);
    });
    if (typeof syncTeamEnergyFromConditions === "function") syncTeamEnergyFromConditions();
    grantEncBuff("LIGHT_LOCKER");
    msg = `${enc.chosenApproachTag || "Respeito"} · +6% Energia · Vestiário Leve · +10 Sintonia · Rixa +4 Calor!`;
  }

  if (!Array.isArray(enc.messages)) enc.messages = [];
  enc.messages.push({
    side: "system",
    speakerName: "Resumo",
    roleTag: "",
    sprite: "",
    text: `${msg}${rec ? ` (Calor ${rec.heat}/100)` : ""}`,
    time: ""
  });
  enc.heat = rec ? rec.heat : enc.heat;
  enc.resolved = true;
  enc.outcomeText = msg;

  mgr.encounterData = enc;
  mgr.encounterDone = true;
  mgr.lastResultMsg = `Encontro em Inazuma (${oppName}): ${msg}`;
  mgr.log.unshift(mgr.lastResultMsg);
  if (mgr.log.length > 8) mgr.log = mgr.log.slice(0, 8);
  if (!opts.silent) {
    if (typeof playSfx === "function") playSfx("prep_reward");
    if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
  }
}

function finalizeStoryLeagueRound(st) {
  if (!st || !st.isStoryLeague || st._storyRecorded) return;
  const sr = state.storyRun;
  const league = sr?.league;
  if (!sr || !league) return;

  if (state.tournament) state.tournament.storyNextMatchPrepBonus = null;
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
      teamEmblem: (typeof getActiveUserEmblem === "function" ? getActiveUserEmblem() : "") || UI.raimonEmblem || "",
      isUser: true,
      goals: ps.goals || 0,
      assists: ps.assists || 0,
      steals: ps.steals || 0,
      blocks: ps.blocks || 0,
      saves,
      dribblesOk: ps.dribblesOk || 0,
      fouls: ps.fouls || 0,
      yellowCards: ps.yellowCards || 0,
      redCards: ps.redCards || 0,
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
        homeId: m.homeId,
        homeName: hTeam?.name || userTeamDisp,
        homeEmblem: hTeam?.emblem || "",
        awayId: m.awayId,
        awayName: aTeam?.name || st.oppTeam?.name || "Rival",
        awayEmblem: aTeam?.emblem || "",
        scoreH: m.scoreH,
        scoreA: m.scoreA,
        involvesUser: true
      });
    } else if (!m.played) {
      const hTeam = teamsById[m.homeId];
      const aTeam = teamsById[m.awayId];
      const { scoreH, scoreA } = simulateStoryAiMatchScore(hTeam, aTeam);
      m.scoreH = scoreH;
      m.scoreA = scoreA;
      m.played = true;
      applyMatchScoreToTableRow(hTeam, scoreH, scoreA);
      applyMatchScoreToTableRow(aTeam, scoreA, scoreH);
      simulateClubPlayerStatsForAiTeam(league, hTeam, scoreH, scoreA);
      simulateClubPlayerStatsForAiTeam(league, aTeam, scoreA, scoreH);
      roundResults.push({
        homeId: m.homeId,
        homeName: hTeam?.name || "Clube",
        homeEmblem: hTeam?.emblem || "",
        awayId: m.awayId,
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

  // Simula a outra divisão em paralelo (Série A quando o jogador está na Série B e vice-versa!)
  const otherDiv = sr.division === "SERIE_B" ? sr.divisions?.serieA : sr.divisions?.serieB;
  if (otherDiv && otherDiv !== league) {
    simulateAiLeagueDivisionRound(otherDiv, rIdx);
    if (typeof evolveStoryLivingLeagueRivals === "function") {
      evolveStoryLivingLeagueRivals(otherDiv, rIdx);
    }
  }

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
  const marketHighlights = typeof simulateStoryAiFreeAgentMarket === "function"
    ? simulateStoryAiFreeAgentMarket(sr, rIdx)
    : [];
  const combinedHighlights = [...marketHighlights, ...rivalHighlights];

  if (typeof tickStoryInjuriesAfterMatch === "function") {
    tickStoryInjuriesAfterMatch(st);
  }
  updateStoryRivalryAfterMatch(st, sr);
  if (sr) {
    sr.weeklyPlan = null;
    sr.weeklyPlanCycleKey = null;
  }
  if (typeof isStoryBetaMode === "function" && isStoryBetaMode() && typeof applyStoryBetaMatchFinances === "function") {
    applyStoryBetaMatchFinances(st, sr);
  }
  const divLabel = getStoryActiveDivisionLabel(sr);
  if (typeof generateStoryInaNewsIssue === "function") {
    generateStoryInaNewsIssue(sr, {
      editionLabel: `Rodada ${rIdx + 1} · ${divLabel}`,
      roundResults,
      rivalHighlights: combinedHighlights,
      roundRatings,
      league
    });
  }

  // Intercala rodadas da Copa Inazuma (Grupo R1/R2/R3 + Quartas/Semi/Final no formato 20 clubes)
  const cupTriggers = sr.cup?.hasGroupStage ? [0, 1, 3, 4, 6, 7] : [1, 3, 5, 7];
  if (cupTriggers.includes(rIdx) && typeof maybeScheduleOrSimulateCopaRound === "function") {
    maybeScheduleOrSimulateCopaRound(sr, state.tournament);
  }

  if (rIdx >= 8) {
    if (sr.division === "SERIE_B" && typeof maybeStartSerieBPlayoffsAfterRound9 === "function") {
      const userNeedsPlayoffs = maybeStartSerieBPlayoffsAfterRound9(sr, state.tournament);
      if (!userNeedsPlayoffs) {
        sr.phase = "SERIE_A_DONE";
      }
    } else {
      if (typeof simulateAiSerieBPlayoffsIfNeeded === "function") {
        simulateAiSerieBPlayoffsIfNeeded(sr);
      }
      sr.phase = "SERIE_A_DONE";
    }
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

function syncStoryConditionsAfterMatch(st) {
  if (typeof isStoryMode !== "function" || !isStoryMode() || !state.storyRun) return;
  const sr = state.storyRun;
  const bench = Array.isArray(sr.bench) ? sr.bench : [];
  const tac = typeof getTactics === "function" ? getTactics() : {};
  const intensity = tac?.intensity || "medium";
  const marking = tac?.marking || "medium";
  const userNodes = st?.pitch?.userNodes || [];
  const subbedOutList = Array.isArray(st?.storySubbedOut) ? st.storySubbedOut : [];
  const playedIds = new Set();

  const applyPostMatchToPlayer = (player, role, rawEndStam) => {
    if (!player) return;
    const pid = String(player.id);
    if (playedIds.has(pid)) return;
    playedIds.add(pid);
    const endStam = Math.max(0, Math.min(100, Number(rawEndStam ?? 75)));
    const preCond = typeof getPlayerCondition === "function" ? getPlayerCondition(player) : 100;
    const roleMul = role === "GK" ? 0.55 : 1.0;
    const nextCond = Math.max(15, Math.min(96, Math.round(endStam)));
    player.condition = nextCond;
    const curLoad = Number(player.fatigueLoad) || 0;
    const loadDelta = endStam < 30 ? 28 : endStam < 50 ? 16 : (intensity === "low" && marking === "low" && endStam >= 72) ? -6 : 6;
    player.fatigueLoad = Math.max(0, Math.min(100, curLoad + Math.round(loadDelta * roleMul)));
    player._lastEndStamina = Math.round(endStam);
    player._lastPreCondition = Math.round(preCond);
  };

  userNodes.forEach((n) => {
    if (!n?.player) return;
    applyPostMatchToPlayer(n.player, n.role, n.stamina);
  });

  subbedOutList.forEach((entry) => {
    if (!entry?.player) return;
    applyPostMatchToPlayer(entry.player, entry.role, entry.endStam);
  });

  // Reservas que não jogaram recuperam condição individual e aliviam sobrecarga!
  bench.forEach((bp) => {
    if (!bp || playedIds.has(String(bp.id))) return;
    if (typeof adjustPlayerCondition === "function") adjustPlayerCondition(bp, 24);
    bp.fatigueLoad = Math.max(0, (Number(bp.fatigueLoad) || 0) - 25);
  });

  if (typeof syncTeamEnergyFromConditions === "function") {
    syncTeamEnergyFromConditions();
  }
}

function tickStoryInjuriesAfterMatch(st) {
  if (typeof isStoryMode !== "function" || !isStoryMode() || !state.storyRun) return;
  syncStoryConditionsAfterMatch(st);
  const healed = healStoryInjuriesBy(1);
  const newlyInjured = [];
  const tac = typeof getTactics === "function" ? getTactics() : {};
  const intensity = tac?.intensity || "medium";
  const marking = tac?.marking || "medium";
  const userNodes = st?.pitch?.userNodes || [];

  // Avalia CADA jogador individualmente (condição prévia, fôlego final, carga acumulada e atributo FIS)
  const candidates = userNodes
    .filter((n) => n && !n.sentOff && n.player && !n.player.injury)
    .map((n) => {
      const p = n.player;
      const preCond = n.player._lastPreCondition ?? (typeof getPlayerCondition === "function" ? getPlayerCondition(p) : 100);
      const endStam = Math.max(0, Math.min(100, Number(n.stamina ?? 100)));
      const load = Number(p.fatigueLoad) || 0;
      const fisStat = n.attrs?.fis || 75;
      const fisResist = Math.max(0.65, Math.min(1.25, 1.0 - (fisStat - 80) * 0.01));
      let risk = 0;
      if (preCond < 45 || endStam < 25 || load >= 55) {
        risk = 0.08;
        if (preCond < 45) risk += 0.14;
        if (endStam < 25) risk += 0.12;
        if (endStam < 16) risk += 0.12;
        if (load >= 55) risk += 0.10;
        if (intensity === "high") risk += 0.06;
        if (marking === "high") risk += 0.05;
        if (n.role === "GK") risk *= 0.45;
        risk *= fisResist;
      }
      return { node: n, risk };
    })
    .filter((x) => x.risk > 0)
    .sort((a, b) => b.risk - a.risk);

  for (const cand of candidates) {
    if (countStoryInjuredPlayers() >= 2) break;
    if (Math.random() < cand.risk) {
      const p = cand.node.player;
      const games = cand.node.stamina < 16 || (Number(p.fatigueLoad) || 0) >= 75 ? 2 : 1;
      const reason = (p._lastPreCondition || 100) < 45
        ? "Sobrecarga individual (entrou desgastado)"
        : "Estiramento muscular em campo";
      if (applyStoryInjury(p, games, reason)) {
        newlyInjured.push({ name: p.name, games, reason });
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

function getStoryInjuryBannerHTML() {
  if (typeof isStoryMode !== "function" || !isStoryMode() || !state.storyRun) return "";
  const tiredStarters = Object.values(state.squad || {})
    .filter((p) => p && (!p.injury || !p.injury.gamesLeft) && getPlayerCondition(p) < 55)
    .sort((a, b) => getPlayerCondition(a) - getPlayerCondition(b));
  const injuredList = [
    ...Object.values(state.squad || {}).map((p) => ({ p, loc: "Titular" })),
    ...(state.storyRun.bench || []).map((p) => ({ p, loc: "Banco" }))
  ].filter((x) => x.p?.injury && Number(x.p.injury.gamesLeft) > 0);

  const parts = [];
  if (tiredStarters.length > 0) {
    const namesCond = tiredStarters.slice(0, 4).map((p) => `${escapeHtml(p.name)} (${getPlayerCondition(p)}%)`).join(", ");
    parts.push(`<div class="prep-banner-notice is-warn">⚠️ <strong>Desgaste Individual:</strong> ${namesCond}${tiredStarters.length > 4 ? ` e +${tiredStarters.length - 4}` : ""}, risco de queda física/lesão. Rode reservas ou recupere no Hibiki/Fisio!</div>`);
  }
  if (injuredList.length > 0) {
    const namesTxt = injuredList.map((x) => `${escapeHtml(x.p.name)} (${x.p.injury.gamesLeft}J)`).join(", ");
    parts.push(`<div class="prep-banner-notice is-warn">🏥 <strong>Departamento Médico (${injuredList.length}/2):</strong> ${namesTxt}, Descanso no Dormitório ou Fisioterapia reduz o tempo no DM.</div>`);
  }
  return parts.join("");
}

function getStorySubbedOutIdSet(st) {
  const set = new Set();
  const list = Array.isArray(st?.storySubbedOut) ? st.storySubbedOut : [];
  list.forEach((e) => {
    if (e?.player?.id != null) set.add(String(e.player.id));
  });
  return set;
}

function getStorySubbedOutMinute(st, playerId) {
  if (playerId == null) return null;
  const list = Array.isArray(st?.storySubbedOut) ? st.storySubbedOut : [];
  const found = list.find((e) => e?.player?.id != null && String(e.player.id) === String(playerId));
  return found && Number.isFinite(found.minute) ? found.minute : null;
}

function queueStoryInMatchSub(st, slotId, benchIdx) {
  if (typeof isStoryMode !== "function" || !isStoryMode()) return false;
  const sr = state.storyRun;
  const pitch = st?.pitch;
  if (!sr || !st || !pitch || st.finished) return false;
  const maxSubs = st.storyMaxSubs || 5;
  st.pendingSubs = Array.isArray(st.pendingSubs) ? st.pendingSubs : [];
  if ((st.storySubsUsed || 0) + st.pendingSubs.length >= maxSubs) return false;

  const starter = state.squad?.[slotId];
  const benchP = sr.bench?.[benchIdx];
  if (!starter || !benchP) return false;
  if (benchP.injury && Number(benchP.injury.gamesLeft) > 0) return false;
  const subbedOutIds = getStorySubbedOutIdSet(st);
  if (subbedOutIds.has(String(benchP.id))) return false;

  const node = (pitch.userNodes || []).find((n) => n.slotId === slotId);
  if (!node || node.sentOff) return false;

  if (st.pendingSubs.some((q) => q.slotId === slotId || String(q.inId) === String(benchP.id))) {
    return false;
  }

  st.pendingSubs.push({
    id: `${Date.now()}_${slotId}_${benchIdx}`,
    slotId,
    benchIdx,
    outId: String(starter.id),
    outName: starter.name,
    inId: String(benchP.id),
    inName: benchP.name,
    inPos: benchP.pos || node.role,
    queuedAtMin: st.minute || 0
  });
  if (typeof syncLivePitchDOM === "function") syncLivePitchDOM(st);
  if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
  return true;
}

function cancelQueuedStorySub(st, slotIdOrBenchId) {
  if (!st || !Array.isArray(st.pendingSubs)) return false;
  const key = String(slotIdOrBenchId);
  const before = st.pendingSubs.length;
  st.pendingSubs = st.pendingSubs.filter((q) => q.slotId !== key && String(q.inId) !== key && String(q.id) !== key);
  if (st.pendingSubs.length !== before) {
    if (typeof syncLivePitchDOM === "function") syncLivePitchDOM(st);
    if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
    return true;
  }
  return false;
}

function flushPendingStorySubs(st, reasonLabel = "Parada") {
  if (!st || !Array.isArray(st.pendingSubs) || st.pendingSubs.length === 0) return 0;
  const sr = state.storyRun;
  if (!sr || !Array.isArray(sr.bench)) {
    st.pendingSubs = [];
    return 0;
  }
  const queue = st.pendingSubs.slice();
  st.pendingSubs = [];
  let executed = 0;
  queue.forEach((item) => {
    const curBenchIdx = sr.bench.findIndex((bp) => bp && String(bp.id) === String(item.inId));
    if (curBenchIdx < 0) return;
    if (performStoryInMatchSub(st, item.slotId, curBenchIdx, { showBoard: true, reasonLabel })) {
      executed++;
    }
  });
  if (executed > 0 && typeof syncLivePitchDOM === "function") {
    syncLivePitchDOM(st);
  }
  return executed;
}

function performStoryInMatchSub(st, slotId, benchIdx, opts = {}) {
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
  if (getStorySubbedOutIdSet(st).has(String(benchP.id))) return false;

  const node = (pitch.userNodes || []).find((n) => n.slotId === slotId);
  if (!node || node.sentOff) return false;

  st.storySubbedOut = Array.isArray(st.storySubbedOut) ? st.storySubbedOut : [];
  st.storySubbedOut.push({
    player: starter,
    role: node.role,
    minute: st.minute || 0,
    endStam: Math.max(0, Math.min(100, Number(node.stamina ?? 75)))
  });

  // Troca no squad e banco (preserva capitão e artilheiro configurados fora da partida)
  state.squad[slotId] = benchP;
  sr.bench[benchIdx] = starter;

  st.storySubsUsed = (st.storySubsUsed || 0) + 1;
  node.player = benchP;
  node.aiProfile = null;
  node.effOvr = getEffectiveOvr(benchP, node.role);
  node.level = getPlayerLevel(benchP);
  node.indivPower = calcIndividualPlayerPower(benchP, node.role, node.level);
  node.attrs = calcPlayerAttributes(benchP, node.role, node.level);
  node.spd = node.attrs.vel;
  node.maxSpeed = calcNodeBaseSpeed(node.tacticalRole, node.effOvr, benchP);
  const benchCond = typeof getPlayerCondition === "function" ? getPlayerCondition(benchP) : 100;
  node.stamina = Math.max(15, Math.min(100, benchCond));
  node.keshinUsed = false;
  node.keshinState = null;
  node.keshinTimer = 0;
  node.yellowCards = 0;
  node.sentOff = false;
  node.subbedInMinute = st.minute || 0;

  // Garante histórico separado nas notas 0 a 10 para quem saiu e quem entrou!
  const prevStatKey = node.statKey || node.uid;
  if (pitch.stats?.playerStats?.[prevStatKey]) {
    pitch.stats.playerStats[prevStatKey].subbedOutMinute = st.minute || 0;
  }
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
      isSubIn: true,
      subbedInMinute: st.minute || 0,
      goals: 0, assists: 0, passesOk: 0, passesTry: 0, gkReleases: 0,
      dribblesOk: 0, dribblesTry: 0, steals: 0, blocks: 0, shots: 0, saves: 0,
      fouls: 0, yellowCards: 0, redCards: 0
    };
  }

  if (typeof refreshPitchTokenChibiDOM === "function") {
    refreshPitchTokenChibiDOM(node, pitch, st.oppTeam);
  } else if (typeof resolveDynamicNodeSprite === "function") {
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
    const reasonTag = opts?.reasonLabel ? ` (${opts.reasonLabel})` : "";
    prependNarrationLine(
      st,
      "nar-pass",
      `${st.minute}' 🔄 [Substituição ${st.storySubsUsed}/${maxSubs}${reasonTag}] Sai ${starter.name} e entra ${benchP.name} (${benchP.pos || node.role})!`,
      { name: benchP.name, sprite: getPlayerFormSprite(benchP, node.role), side: "user" },
      null,
      "FF"
    );
  }
  if (opts?.showBoard !== false && typeof showMatchSubBoard === "function") {
    const activeTeam = typeof getActiveTeamName === "function" ? getActiveTeamName() : "Time";
    showMatchSubBoard(pitch, "user", benchP, starter, st.minute || 0, activeTeam);
  }
  if (typeof syncLivePitchDOM === "function") syncLivePitchDOM(st);
  if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
  return true;
}

function buildLiveBenchStripHTML(st, mode = "queue") {
  if (typeof isStoryMode !== "function" || !isStoryMode() || !state.storyRun) return "";
  const bench = Array.isArray(state.storyRun.bench) ? state.storyRun.bench : [];
  const used = st?.storySubsUsed || 0;
  const maxSubs = st?.storyMaxSubs || 5;
  const pending = Array.isArray(st?.pendingSubs) ? st.pendingSubs : [];
  const remaining = Math.max(0, maxSubs - used - (mode === "queue" ? pending.length : 0));
  const subbedOutIds = getStorySubbedOutIdSet(st);
  const selIdx = typeof state.storySubPickIdx === "number" ? state.storySubPickIdx : null;
  const selStarterSlot = typeof state.swapSlotId === "string" ? state.swapSlotId : null;

  if (bench.length === 0) {
    return `
      <div class="live-bench-strip is-empty">
        <div class="live-bench-head">
          <strong>Banco de Reservas (${used}/${maxSubs})</strong>
          <small>Contrate reservas no Campinho (5x5) ou no Olheiro para substituir em jogo.</small>
        </div>
      </div>
    `;
  }

  const pendingBarHTML =
    mode === "queue" && pending.length > 0
      ? `<div class="live-pending-subs-bar">
          ${pending
            .map(
              (q) => `
              <div class="live-pending-sub-chip">
                <span>⏳ Sai <strong>${escapeHtml(q.outName)}</strong> ➔ Entra <strong>${escapeHtml(q.inName)}</strong></span>
                <button type="button" class="live-pending-cancel-btn" data-cancel-queued-sub="${q.id}" title="Cancelar substituição">✕</button>
              </div>
            `
            )
            .join("")}
        </div>`
      : "";

  const cardsHTML = bench
    .map((bp, i) => {
      if (!bp) return "";
      const inj = bp.injury && Number(bp.injury.gamesLeft) > 0;
      const wasSubbedOut = subbedOutIds.has(String(bp.id));
      const outMin = wasSubbedOut ? getStorySubbedOutMinute(st, bp.id) : null;
      const isQueued = pending.some((q) => String(q.inId) === String(bp.id));
      const isPicked = selIdx === i;
      const cond = typeof getPlayerCondition === "function" ? getPlayerCondition(bp) : 100;
      const condColor = cond >= 70 ? "#4ade80" : cond >= 45 ? "#facc15" : "#ef4444";
      const disabled = inj || wasSubbedOut || isQueued || (remaining <= 0 && !isPicked);
      const statusTag = inj
        ? `<span class="lbc-tag is-inj">🏥 ${bp.injury.gamesLeft}J</span>`
        : wasSubbedOut
        ? `<span class="lbc-tag is-out">▼ Saiu${outMin !== null ? ` ${outMin}'` : ""}</span>`
        : isQueued
        ? `<span class="lbc-tag is-queued">⏳ Entra</span>`
        : `<span class="lbc-tag is-cond" style="color:${condColor};">⚡${cond}%</span>`;
      const cls = [
        "live-bench-card",
        isPicked ? "is-picked" : "",
        wasSubbedOut ? "is-subbed-out" : "",
        isQueued ? "is-queued" : "",
        inj ? "is-injured" : ""
      ]
        .filter(Boolean)
        .join(" ");
      return `
        <button type="button" class="${cls}" data-story-live-bench="${i}" ${disabled ? "disabled" : ""}>
          <img src="${getPlayerFormSprite(bp, bp.pos || "MF")}" alt="${escapeHtml(bp.name)}" />
          <div class="lbc-info">
            <div class="lbc-name">${posIconHTML(bp.pos || "MF", true)} <span>${escapeHtml(bp.name)}</span></div>
            <div class="lbc-meta">OVR ${bp.ovr} · ${statusTag}</div>
          </div>
        </button>
      `;
    })
    .join("");

  let hintTxt = mode === "queue"
    ? "A substituição acontece na próxima parada do jogo (gol, falta, impedimento, escanteio ou reposição)."
    : "No intervalo, as substituições entram em vigor imediatamente.";
  if (remaining <= 0 && selIdx === null) {
    hintTxt = pending.length > 0 ? "Limite atingido (aguardando parada)." : "Todas as substituições utilizadas.";
  } else if (selIdx !== null && bench[selIdx]) {
    hintTxt = mode === "queue"
      ? `Toque em um titular na formação acima para agendar a entrada de ${escapeHtml(bench[selIdx].name)}.`
      : `Toque em um titular na formação acima para colocar ${escapeHtml(bench[selIdx].name)} agora.`;
  } else if (selStarterSlot && state.squad?.[selStarterSlot]) {
    hintTxt = `Toque em outro titular para inverter ou em um reserva abaixo para substituir ${escapeHtml(state.squad[selStarterSlot].name)}.`;
  }

  return `
    <div class="live-bench-strip" id="live-bench-strip-${mode}">
      <div class="live-bench-head">
        <strong>Banco de Reservas (${used}/${maxSubs}${mode === "queue" && pending.length > 0 ? ` · +${pending.length}⏳` : ""})</strong>
        <small>${hintTxt}</small>
      </div>
      ${pendingBarHTML}
      <div class="live-bench-grid">${cardsHTML}</div>
    </div>
  `;
}

function bindLiveBenchStrip(rootEl, st, mode = "queue", onChange = null) {
  if (!rootEl || !st) return;
  rootEl.querySelectorAll("[data-story-live-bench]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-story-live-bench"));
      if (!Number.isFinite(idx)) return;
      if (state.swapSlotId) {
        const ok =
          mode === "instant"
            ? performStoryInMatchSub(st, state.swapSlotId, idx, { showBoard: false, reasonLabel: "Intervalo" })
            : queueStoryInMatchSub(st, state.swapSlotId, idx);
        if (ok) {
          state.swapSlotId = null;
          state.storySubPickIdx = null;
          if (typeof playSfx === "function") playSfx("prep_reward");
          if (typeof onChange === "function") onChange(true);
          return;
        }
      }
      state.storySubPickIdx = state.storySubPickIdx === idx ? null : idx;
      if (typeof onChange === "function") onChange(false);
    });
  });
  rootEl.querySelectorAll("[data-cancel-queued-sub]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const qId = btn.getAttribute("data-cancel-queued-sub");
      if (qId && cancelQueuedStorySub(st, qId)) {
        if (typeof onChange === "function") onChange(false);
      }
    });
  });
}

function buildStoryHalftimeSquadAndBenchHTML(st) {
  if (typeof isStoryMode !== "function" || !isStoryMode() || !state.storyRun) return "";
  const stamMap = typeof getLiveStaminaMapForStage === "function" ? getLiveStaminaMapForStage(st) : null;
  const liveMeta = typeof getLivePitchMetaForStage === "function" ? getLivePitchMetaForStage(st) : null;
  return `
    <div class="ht-squad-bench-wrap">
      <div class="ht-pitch-compact">${typeof buildPitchHTML === "function" ? buildPitchHTML(true, stamMap, liveMeta) : ""}</div>
      ${buildLiveBenchStripHTML(st, "instant")}
    </div>
  `;
}

function bindStoryHalftimeSquadAndBench(rootEl, st, onRefresh) {
  if (!rootEl || !st) return;
  rootEl.querySelectorAll("[data-slot]").forEach((nodeEl) => {
    nodeEl.addEventListener("click", () => {
      const slotId = nodeEl.getAttribute("data-slot");
      if (!slotId || !state.squad[slotId]) return;
      if (typeof state.storySubPickIdx === "number") {
        if (performStoryInMatchSub(st, slotId, state.storySubPickIdx, { showBoard: false, reasonLabel: "Intervalo" })) {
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
          const nodes = st.pitch?.userNodes || [];
          nodes.forEach((n) => {
            if (n.slotId === slotId || n.slotId === state.swapSlotId) {
              const p = state.squad[n.slotId];
              if (p) {
                n.player = p;
                n.effOvr = getEffectiveOvr(p, n.role);
                if (typeof refreshPitchTokenChibiDOM === "function") refreshPitchTokenChibiDOM(n, st.pitch, st.oppTeam);
              }
            }
          });
          if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
        }
        state.swapSlotId = null;
      }
      if (typeof onRefresh === "function") onRefresh();
    });
  });
  bindLiveBenchStrip(rootEl, st, "instant", () => {
    if (typeof onRefresh === "function") onRefresh();
  });
}

function buildStoryInMatchSubPanelHTML(st, contextId = "tac") {
  return buildLiveBenchStripHTML(st, contextId === "ht" ? "instant" : "queue");
}

function bindStoryInMatchSubPanel(rootEl, st, onAfterSub) {
  return bindLiveBenchStrip(rootEl, st, "queue", onAfterSub);
}

// ============================================================================
// FASE 2, LIGA VIVA (EVOLUÇÃO DOS RIVAIS) & JORNAL INANEWS
// ============================================================================
function evolveStoryLivingLeagueRivals(league, rIdx) {
  const teams = Array.isArray(league?.teams) ? league.teams : [];
  const highlights = [];

  teams.forEach((tm) => {
    if (!tm || tm.isUser || !Array.isArray(tm.players)) return;
    tm._storyLivingRoster = true;
    const isTop = tm.tier === "TITLE" || tm.tier === "CWC_ELITE";
    const isMid = tm.tier === "CONTENDER" || tm.tier === "CWC_CONTENDER";
    const isSerieA = tm.division === "SERIE_A" || tm.tier === "CWC_ELITE" || tm.tier === "CWC_CONTENDER";
    const ceiling = typeof getStoryClubOvrCeiling === "function" ? getStoryClubOvrCeiling(tm) : 85;
    const teamAvgOvr = tm.players.length > 0
      ? tm.players.reduce((acc, pl) => acc + (typeof getEffectiveOvr === "function" ? getEffectiveOvr(pl, pl.pos || "MF", true) : (Number(pl.ovr) || 80)), 0) / tm.players.length
      : 80;
    const shuffled = shuffleStoryCopy(tm.players);
    tm.players.forEach((p) => {
      p._storyLiving = true;
      p.level = 1;
    });

    if (teamAvgOvr < ceiling) {
      const growCount = Math.min(tm.players.length, isTop ? 4 : isMid ? 3 : 2);
      const growAmt = isTop ? 1.0 : 0.7;
      shuffled.slice(0, growCount).forEach((p) => {
        if (!p) return;
        const pOvr = typeof getEffectiveOvr === "function" ? getEffectiveOvr(p, p.pos || "MF", true) : (Number(p.ovr) || 80);
        if (pOvr < ceiling + 2) {
          applyStoryAttrGain(p, p.pos || "MF", growAmt);
        }
      });
    }

    // Evolução de técnica assinatura nos destaques
    const evoCandidate = shuffled.find((p) => (p.moveEvoCount || 0) < (isTop ? 4 : 3));
    if (evoCandidate && (rIdx % 2 === 0 || isTop || isMid || isSerieA) && typeof evolvePlayerPrimaryMove === "function") {
      const evo = evolvePlayerPrimaryMove(evoCandidate, evoCandidate.pos || "MF");
      if (evo && highlights.length < 6) {
        highlights.push({
          kind: "EVO",
          clubId: tm.id,
          clubName: tm.name,
          playerId: String(evoCandidate.id || ""),
          playerName: evoCandidate.name,
          role: evoCandidate.pos || "MF",
          detail: `evoluiu técnica para ${evo.nextName}`,
          keshinIconKey: null
        });
      }
    }

    // Despertar de Espírito Guerreiro (Keshin) gradual por tier e divisão
    const maxKeshins = isSerieA ? (isTop ? 5 : isMid ? 3 : 2) : (isTop ? 3 : isMid ? 2 : 1);
    const curKeshins = tm.players.filter((p) => p.keshin).length;
    if (curKeshins < maxKeshins && rIdx >= 1 && (rIdx % 2 === 1 || isTop)) {
      const kCand = tm.players.slice().sort((a, b) => (b.ovr || 75) - (a.ovr || 75)).find((p) => !p.keshin);
      if (kCand && typeof pickCanonicalKeshinForPlayer === "function") {
        const usedK = new Set(tm.players.map((p) => p.keshin?.name).filter(Boolean));
        const k = pickCanonicalKeshinForPlayer(kCand, kCand.pos || "MF", usedK, (rIdx + 1) * 19 + curKeshins);
        kCand.keshin = k;
        highlights.push({
          kind: "KESHIN",
          clubId: tm.id,
          clubName: tm.name,
          playerId: String(kCand.id || ""),
          playerName: kCand.name,
          role: kCand.pos || "MF",
          detail: `despertou a Incorporação 【${k.name}】`,
          keshinIconKey: k.iconKey || null
        });
      }
    }

    if (tm.players.length > 0) {
      tm.baseOvr = Math.round(
        tm.players.reduce((sum, pl) => sum + (Number(pl?.ovr) || 80), 0) / tm.players.length
      );
    }
  });

  return highlights.slice(0, 6);
}

function simulateStoryAiFreeAgentMarket(sr, roundIdx) {
  if (!sr || !sr.divisions || typeof roundIdx !== "number" || roundIdx < 0 || roundIdx > 7) return [];
  const allAiClubs = [
    ...(sr.divisions.serieA?.teams || []),
    ...(sr.divisions.serieB?.teams || [])
  ].filter((tm) => tm && !tm.isUser && Array.isArray(tm.players) && tm.players.length > 0);
  if (allAiClubs.length === 0) return [];

  const occupiedKeys = getAllOccupiedStoryPlayerKeys(sr);
  const candidateMap = new Map();
  const pushCandidate = (rawPlayer, sourceLabel, meta = null) => {
    const minOvr = meta?.isFormer ? 68 : 80;
    if (!rawPlayer || (Number(rawPlayer.ovr) || 0) < minOvr) return;
    const key = meta?.key || normalizeStoryPlayerKey(rawPlayer);
    if (!key || occupiedKeys.has(key)) return;
    const prev = candidateMap.get(key);
    if (!prev || meta?.isFormer || (!prev.isFormer && (rawPlayer.ovr || 0) > (prev.player.ovr || 0))) {
      candidateMap.set(key, { key, player: rawPlayer, sourceLabel, isFormer: Boolean(meta?.isFormer), formerEntry: meta?.formerEntry || null });
    }
  };
  const unsignedFormers = (Array.isArray(sr.formerPlayers) ? sr.formerPlayers : []).filter((fp) => fp && !fp.signedByClubId && fp.key && !occupiedKeys.has(fp.key));
  const pIdx = typeof buildPlayerLookupIndex === "function" ? buildPlayerLookupIndex() : null;
  unsignedFormers.forEach((fp) => {
    const base = (pIdx && fp.id && pIdx.byId.get(String(fp.id))) || (pIdx && fp.name && pIdx.byName.get(String(fp.name).trim().toLowerCase())) || fp;
    pushCandidate({ ...base, id: fp.id || base.id, name: fp.name || base.name, pos: fp.pos || base.pos, ovr: Math.max(Number(base.ovr) || 70, Number(fp.ovr) || 70), element: fp.element || base.element }, "Ex-Jogador Livre", { isFormer: true, key: fp.key, formerEntry: fp });
  });
  (typeof STORY_GAME_SCOUTS !== "undefined" ? STORY_GAME_SCOUTS : []).forEach((sc) => pushCandidate(sc, "Scout Livre"));
  (DB.teams || []).forEach((tm) => {
    (tm?.players || []).forEach((pl) => pushCandidate(pl, "Agente Livre"));
  });

  const available = [...candidateMap.values()];
  if (available.length === 0) return [];

  const targetSignings = roundIdx === 0 || roundIdx === 4 ? 3 : 2;
  const userDiv = sr.division === "SERIE_B" ? "SERIE_B" : "SERIE_A";
  const pickedClubs = unsignedFormers.length > 0
    ? [
        ...shuffleStoryCopy(allAiClubs.filter((c) => c.division === userDiv)),
        ...shuffleStoryCopy(allAiClubs.filter((c) => c.division !== userDiv))
      ].slice(0, Math.max(targetSignings, Math.min(3, unsignedFormers.length + 1)))
    : shuffleStoryCopy(allAiClubs).slice(0, targetSignings);
  const highlights = [];
  const userTeamName = typeof getActiveTeamName === "function" ? getActiveTeamName() : "Raimon";

  pickedClubs.forEach((club) => {
    const isSerieA = club.division === "SERIE_A";
    const capOvr = isSerieA ? 95 : 91;
    const avgLvl = Math.max(
      1,
      Math.round(club.players.reduce((sum, p) => sum + (Number(p?.level) || 1), 0) / Math.max(1, club.players.length))
    );
    const rankedSlots = club.players
      .map((p, idx) => ({ p, idx }))
      .filter((x) => Boolean(x.p))
      .sort((a, b) => (a.p.ovr || 75) - (b.p.ovr || 75));

    let pickedSlotAndCand = null;
    for (const slot of rankedSlots) {
      const slotRole = slot.p.pos || "MF";
      const curOvr = Number(slot.p.ovr) || 75;
      const formerMatches = available.filter((cand) => {
        if (!cand.isFormer || occupiedKeys.has(cand.key) || cand.formerEntry?.signedByClubId) return false;
        const covr = Number(cand.player.ovr) || 0;
        if (covr < 68 || covr < curOvr - 3 || covr > capOvr + 2) return false;
        const alts = Array.isArray(cand.player.altPositions) ? cand.player.altPositions : [];
        return cand.player.pos === slotRole || alts.includes(slotRole);
      });
      if (formerMatches.length > 0) {
        pickedSlotAndCand = { slot, chosen: formerMatches[Math.floor(Math.random() * formerMatches.length)] };
        break;
      }
    }
    if (!pickedSlotAndCand) {
      for (const slot of rankedSlots) {
        const slotRole = slot.p.pos || "MF";
        const curOvr = Number(slot.p.ovr) || 75;
        const matches = available
          .filter((cand) => {
            if (occupiedKeys.has(cand.key)) return false;
            const covr = Number(cand.player.ovr) || 0;
            if (covr < 80 || covr < curOvr + 1 || covr > capOvr) return false;
            const alts = Array.isArray(cand.player.altPositions) ? cand.player.altPositions : [];
            return cand.player.pos === slotRole || alts.includes(slotRole);
          })
          .sort((a, b) => (b.player.ovr || 80) - (a.player.ovr || 80));
        if (matches.length > 0) {
          pickedSlotAndCand = { slot, chosen: matches[Math.floor(Math.random() * Math.min(3, matches.length))] };
          break;
        }
      }
    }

    if (pickedSlotAndCand) {
      const { slot, chosen } = pickedSlotAndCand;
      const slotRole = slot.p.pos || "MF";
      const oldPlayer = slot.p;
      const signed = createLivingStoryRivalPlayer({ ...chosen.player, level: avgLvl }, slotRole);
      signed._storyLiving = true;
      signed._isOpponent = true;
      if (chosen.isFormer && chosen.formerEntry) {
        const fp = chosen.formerEntry;
        if (fp.bonusStats) signed.bonusStats = { ...signed.bonusStats, ...fp.bonusStats };
        if (fp.keshin) {
          signed.keshin = { ...fp.keshin, icon: (fp.keshin.iconKey && UI[fp.keshin.iconKey]) || UI.keshinIcon || "" };
        }
        signed._isFormerUserPlayer = true;
        signed._formerMood = fp.mood || "COMPETITIVE";
        fp.signedByClubId = club.id;
        fp.signedByClubName = club.name;
        fp.announcedSignChat = false;
      }
      club.players[slot.idx] = signed;

      const avgAfter = Math.round(
        club.players.reduce((sum, pl) => sum + (Number(pl?.ovr) || 80), 0) / Math.max(1, club.players.length)
      );
      club.baseOvr = avgAfter;
      club._storyLivingRoster = true;

      occupiedKeys.add(chosen.key);
      if (!Array.isArray(sr.usedFullNames)) sr.usedFullNames = [];
      if (!Array.isArray(sr.leagueFullNames)) sr.leagueFullNames = [];
      if (!sr.usedFullNames.some((fn) => normalizeStoryPlayerKey(fn) === chosen.key)) {
        sr.usedFullNames.push(chosen.key);
      }
      if (!sr.leagueFullNames.some((fn) => normalizeStoryPlayerKey(fn) === chosen.key)) {
        sr.leagueFullNames.push(chosen.key);
      }
      if (Array.isArray(sr.freeAgentPool)) {
        sr.freeAgentPool = sr.freeAgentPool.filter(
          (fa) => fa && fa.key !== chosen.key && String(fa.id) !== String(chosen.player.id)
        );
      }
      const oldKey = normalizeStoryPlayerKey(oldPlayer);
      if (oldKey) {
        sr.usedFullNames = sr.usedFullNames.filter((fn) => normalizeStoryPlayerKey(fn) !== oldKey);
        sr.leagueFullNames = sr.leagueFullNames.filter((fn) => normalizeStoryPlayerKey(fn) !== oldKey);
      }

      const spriteUrl = typeof getPlayerFormSprite === "function"
        ? getPlayerFormSprite(signed, slotRole)
        : (signed.sprite || signed.spriteUrl || "");

      highlights.push({
        kind: "TRANSFER",
        clubId: club.id,
        clubName: club.name,
        playerId: String(signed.id || ""),
        playerName: signed.name,
        role: slotRole,
        playerSprite: spriteUrl,
        detail: chosen.isFormer
          ? `ex-${userTeamName}, assinou com ${club.name} (${slotRole} · OVR ${signed.ovr}) e promete mostrar serviço contra o antigo clube!`
          : `assinou sem clube (OVR ${signed.ovr} · ${slotRole}) e reforça a ${isSerieA ? "Série A" : "Série B"}!`,
        keshinIconKey: null
      });
    }
  });

  return highlights;
}

function pickBestXIFromRatings(ratingsList) {
  const list = Array.isArray(ratingsList) ? ratingsList.slice().sort((a, b) => (b.rating || 6) - (a.rating || 6)) : [];
  const used = new Set();
  const pickRole = (role, count) => {
    const out = [];
    for (const item of list) {
      if (out.length >= count) break;
      if (!item || used.has(String(item.id)) || item.role !== role) continue;
      used.add(String(item.id));
      out.push({
        id: String(item.id),
        name: item.name,
        role: item.role || "MF",
        teamId: item.teamId || "",
        teamName: item.teamName || "",
        isUser: Boolean(item.isUser),
        rating: Number((Number(item.rating) || 6.0).toFixed(1))
      });
    }
    return out;
  };
  const gks = pickRole("GK", 1);
  const dfs = pickRole("DF", 4);
  const mfs = pickRole("MF", 3);
  const fws = pickRole("FW", 3);
  return [...gks, ...dfs, ...mfs, ...fws];
}

function analyzeStorySquadNarrativeContext(sr = state.storyRun) {
  const slots = typeof getSlots === "function" ? getSlots() : [];
  const entries = slots.map((s) => ({ slot: s, player: state.squad?.[s.id] })).filter((e) => Boolean(e.player));
  const bonds = [];
  const reunions = [];
  const elemCounts = {};
  entries.forEach((e) => {
    const el = e.player.element || "Vento";
    elemCounts[el] = (elemCounts[el] || 0) + 1;
  });
  for (let i = 0; i < entries.length; i++) {
    for (let j = i + 1; j < entries.length; j++) {
      const a = entries[i].player;
      const b = entries[j].player;
      if (typeof hasFriendshipLinkBetween === "function" && hasFriendshipLinkBetween(a, b)) {
        bonds.push({ a, b, label: `${a.name} & ${b.name}` });
      }
      if (a.teamId && b.teamId && a.teamId === b.teamId && a.teamId !== "free_agent") {
        const tmName = typeof findTeamById === "function" ? (findTeamById(a.teamId)?.name || "antigo clube") : "antigo clube";
        reunions.push({ a, b, clubName: tmName });
      }
    }
  }
  const effSr = (sr && (sr.seasonNumber || sr.league || sr.division)) ? sr : (typeof state !== "undefined" ? state.storyRun : sr);
  const domElemEntry = Object.entries(elemCounts).sort((a, b) => b[1] - a[1])[0] || ["Vento", 0];
  const divLabel = getStoryActiveDivisionLabel(effSr);
  const yearNum = Math.max(1, Number(effSr?.seasonNumber) || 1);
  const lastHistory = Array.isArray(effSr?.careerHistory) && effSr.careerHistory.length > 0
    ? effSr.careerHistory[effSr.careerHistory.length - 1]
    : null;
  const stats = typeof calcSquadStats === "function" ? calcSquadStats() : { ovr: 82, chem: 45 };
  return {
    entries,
    bond: bonds[0] || null,
    bondCount: bonds.length,
    reunion: reunions[0] || null,
    reunionCount: reunions.length,
    domElem: domElemEntry[0],
    domElemCount: domElemEntry[1],
    divLabel,
    yearNum,
    lastHistory,
    stats
  };
}

function generateStoryIntroInaNews(sr) {
  if (!sr) return;
  const teamName = typeof getActiveTeamName === "function" ? getActiveTeamName() : "Dream Team";
  const topRivalTeams = (sr.league?.teams || []).filter((tm) => !tm.isUser && tm.tier === "TITLE").slice(0, 3);
  const topRivals = topRivalTeams.map((tm) => tm.name);
  const ctx = analyzeStorySquadNarrativeContext(sr);

  const slots = typeof getSlots === "function" ? getSlots() : [];
  const capObj = typeof getActiveTeamCaptain === "function" ? getActiveTeamCaptain() : null;
  const firstEntry = capObj?.player
    ? { player: capObj.player, role: slots.find((s) => state.squad?.[s.id]?.id === capObj.player.id)?.role || capObj.player.pos || "MF" }
    : slots.map((s) => (state.squad?.[s.id] ? { player: state.squad[s.id], role: s.role } : null)).find(Boolean) || null;
  const spotlight = firstEntry
    ? {
        label: ctx.yearNum > 1 ? `Referência do Ano ${ctx.yearNum}` : "Craque da Estreia",
        playerId: String(firstEntry.player.id || ""),
        name: firstEntry.player.name || "Capitão",
        role: firstEntry.role || "MF",
        teamId: "story_user",
        teamName,
        statText: `Status ${getPlayerAttrAvg(firstEntry.player, firstEntry.role)} · Pronto p/ ${ctx.divLabel}`,
        rating: null
      }
    : null;

  let narrativeAngle = ctx.yearNum > 1
    ? `No Ano ${ctx.yearNum}, ${teamName} retorna à ${ctx.divLabel} com núcleo experiente de ${ctx.domElem} (${ctx.domElemCount} atletas).`
    : `Novo projeto aposta em Status Puros e núcleo de ${ctx.domElem} (${ctx.domElemCount} atletas) na ${ctx.divLabel}.`;
  if (ctx.lastHistory?.promoted) {
    narrativeAngle = `Recém-promovido à elite, ${teamName} chega embalado no Ano ${ctx.yearNum} após subir da ${ctx.lastHistory.divisionLabel}!`;
  } else if (ctx.lastHistory?.cupWon) {
    narrativeAngle = `Campeão da Copa Inazuma no ano passado, ${teamName} inicia o Ano ${ctx.yearNum} sob forte expectativa na ${ctx.divLabel}.`;
  } else if (ctx.bond && ctx.reunion) {
    narrativeAngle = `O reencontro de ${ctx.bond.a.name} e ${ctx.bond.b.name} (laço de ${ctx.reunion.clubName}) promete acelerar o entrosamento de ${teamName}!`;
  } else if (ctx.bond) {
    narrativeAngle = `A sintonia natural entre ${ctx.bond.a.name} e ${ctx.bond.b.name} é apontada como trunfo do elenco na ${ctx.divLabel}.`;
  } else if (ctx.reunion) {
    narrativeAngle = `Velhos conhecidos de ${ctx.reunion.clubName} (${ctx.reunion.a.name} e ${ctx.reunion.b.name}) lideram a adaptação do elenco.`;
  }

  const issue = {
    id: `news_pre_${Date.now()}`,
    edition: `Ano ${ctx.yearNum} · Abertura (${ctx.divLabel})`,
    headline: ctx.yearNum > 1
      ? `${teamName} abre o Ano ${ctx.yearNum} mirando o topo da ${ctx.divLabel} e a Copa de 20 clubes!`
      : `${teamName} inicia a temporada na ${ctx.divLabel} com elenco inédito!`,
    subhead: `${narrativeAngle} Rivais tradicionais e mercado aberto para agentes livres 80+ aquecem a janela; destaques iniciais: ${topRivals.join(", ") || "adversários da divisão"}.`,
    featuredMatch: null,
    scores: [],
    spotlight,
    radar: topRivalTeams.map((tm) => {
      const star = (tm.players || []).slice().sort((a, b) => (b.ovr || 80) - (a.ovr || 80))[0];
      return {
        kind: "CONTENDER",
        clubId: tm.id,
        clubName: tm.name,
        playerId: star ? String(star.id) : "",
        playerName: star ? star.name : "Elenco Principal",
        role: star?.pos || "FW",
        detail: `chega forte na briga da ${ctx.divLabel} e da Copa Inazuma (20 clubes)`,
        keshinIconKey: null
      };
    }),
    bestXI: []
  };
  sr.newsIssues = [issue];
  sr.unreadNews = 1;
  sr.activeNewsIdx = 0;
}

function generateStoryInaNewsIssue(sr, { editionLabel = "Série A", roundResults = [], rivalHighlights = [], roundRatings = [], league = null }) {
  if (!sr) return;
  const structuredScores = (roundResults || []).slice(0, 6).map((r) => ({
    homeId: r.homeId || "",
    homeName: r.homeName || "Clube",
    awayId: r.awayId || "",
    awayName: r.awayName || "Clube",
    scoreH: Number(r.scoreH) || 0,
    scoreA: Number(r.scoreA) || 0,
    involvesUser: Boolean(r.involvesUser)
  }));
  const featuredMatch = structuredScores.find((r) => r.involvesUser) || structuredScores[0] || null;

  const userRes = structuredScores.find((r) => r.involvesUser);
  const userName = typeof getActiveTeamName === "function" ? getActiveTeamName() : "Dream Team";
  let headline = `${editionLabel}: Disputa acirrada na temporada!`;
  if (userRes) {
    const userIsHome = userRes.homeId === "story_user" || userRes.homeName === userName;
    const uScore = userIsHome ? userRes.scoreH : userRes.scoreA;
    const oScore = userIsHome ? userRes.scoreA : userRes.scoreH;
    const opp = userIsHome ? userRes.awayName : userRes.homeName;
    if (uScore > oScore) headline = `${userName} supera ${opp} por ${uScore}×${oScore} em duelo eletrizante!`;
    else if (uScore === oScore) {
      const edPrep = /(playoff|mundial|torneio|campeonato)/i.test(editionLabel) ? "no" : "na";
      headline = `${userName} e ${opp} empatam em ${uScore}×${oScore} ${edPrep} ${editionLabel}!`;
    }
    else headline = `${opp} vence ${userName} (${oScore}×${uScore}) e acirra a disputa!`;
  }

  const allStats = Object.values(league?.playerStats || {});
  const leaderGoal = allStats.slice().sort((a, b) => b.goals - a.goals || b.avgRating - a.avgRating)[0];
  const roundSorted = Array.isArray(roundRatings)
    ? roundRatings
        .slice()
        .sort(
          (a, b) =>
            (b.rating || 6) - (a.rating || 6) ||
            (b.goals || 0) - (a.goals || 0) ||
            (b.assists || 0) - (a.assists || 0) ||
            (b.isUser ? 1 : 0) - (a.isUser ? 1 : 0)
        )
    : [];
  const roundMvp = roundSorted[0] || null;
  const roundTopScorer = roundSorted.slice().sort((a, b) => (b.goals || 0) - (a.goals || 0) || (b.rating || 6) - (a.rating || 6))[0] || null;
  const spotSrc = roundTopScorer && (roundTopScorer.goals || 0) >= 2 ? roundTopScorer : roundMvp;

  let spotlight = null;
  if (spotSrc) {
    const bits = [];
    if ((spotSrc.goals || 0) > 0) bits.push(`${spotSrc.goals} ${spotSrc.goals === 1 ? "gol" : "gols"}`);
    if ((spotSrc.assists || 0) > 0) bits.push(`${spotSrc.assists} assist.`);
    if ((spotSrc.saves || 0) > 0 && spotSrc.role === "GK") bits.push(`${spotSrc.saves} defesas`);
    if (bits.length === 0) bits.push("Craque da Rodada");
    spotlight = {
      label: (spotSrc.goals || 0) >= 2 ? "Artilheiro da Rodada" : "MVP da Rodada",
      playerId: String(spotSrc.id || ""),
      name: spotSrc.name,
      role: spotSrc.role || "MF",
      teamId: spotSrc.teamId || "",
      teamName: spotSrc.teamName || "",
      statText: bits.join(" · "),
      rating: Number((Number(spotSrc.rating) || 6.5).toFixed(1))
    };
  } else if (leaderGoal && leaderGoal.goals > 0) {
    spotlight = {
      label: "Artilheiro da Liga",
      playerId: String(leaderGoal.id || ""),
      name: leaderGoal.name,
      role: leaderGoal.role || "FW",
      teamId: leaderGoal.teamId || "",
      teamName: leaderGoal.teamName || "",
      statText: `${leaderGoal.goals} ${leaderGoal.goals === 1 ? "gol" : "gols"} na competição`,
      rating: Number((Number(leaderGoal.avgRating) || 7.0).toFixed(1))
    };
  }

  const subhead = leaderGoal && leaderGoal.goals > 0
    ? `Artilheiro do momento: ${leaderGoal.name} (${leaderGoal.teamName}) com ${leaderGoal.goals} gols.`
    : "Confira os destaques da Seleção da Rodada e a movimentação dos clubes no mercado!";

  const orderedHighlights = (rivalHighlights || []).slice().sort((a, b) => (a?.kind === "TRANSFER" ? -1 : 0) - (b?.kind === "TRANSFER" ? -1 : 0));
  const lightRadar = orderedHighlights.slice(0, 7).map((r) => ({
    kind: r.kind || (String(r.detail || "").includes("Incorpora") ? "KESHIN" : String(r.detail || "").includes("evoluiu") ? "EVO" : String(r.detail || "").includes("assinou") ? "TRANSFER" : "CONTENDER"),
    clubId: r.clubId || "",
    clubName: r.clubName || "",
    playerId: r.playerId ? String(r.playerId) : "",
    playerName: r.playerName || "",
    role: r.role || "MF",
    playerSprite: r.playerSprite || "",
    detail: r.detail || "",
    keshinIconKey: r.keshinIconKey || null
  }));

  const issue = {
    id: `news_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
    edition: editionLabel,
    headline,
    subhead,
    featuredMatch,
    scores: structuredScores.slice(0, 5),
    spotlight,
    radar: lightRadar,
    bestXI: pickBestXIFromRatings(roundRatings)
  };
  if (!Array.isArray(sr.newsIssues)) sr.newsIssues = [];
  sr.newsIssues.unshift(issue);
  if (sr.newsIssues.length > 16) sr.newsIssues = sr.newsIssues.slice(0, 16);
  sr.unreadNews = (sr.unreadNews || 0) + 1;
  sr.activeNewsIdx = 0;
}

// ============================================================================
// CALENDÁRIO MENSAL (30 DIAS/MÊS), COPA INAZUMA, PLAYOFFS & CENTRO DO TÉCNICO
// ============================================================================
const STORY_SEASON_MONTH_NAMES = [
  "Mês 1 · Primavera",
  "Mês 2 · Campeonato",
  "Mês 3 · Decisões",
  "Mês 4 · Mundial",
  "Mês 5 · Intertemporada",
  "Mês 6 · Preparação",
  "Mês 7 · Revisão"
];

function absDayToStoryMonthDay(absDay) {
  const safeAbs = Math.max(1, Math.min(210, Math.round(Number(absDay) || 1)));
  return {
    month: Math.floor((safeAbs - 1) / 30) + 1,
    day: ((safeAbs - 1) % 30) + 1,
    absDay: safeAbs
  };
}

function storyMonthDayToAbsDay(month, day) {
  return (Math.max(1, Number(month) || 1) - 1) * 30 + Math.max(1, Math.min(30, Number(day) || 1));
}

function buildStorySeasonCalendarSchedule(sr = state.storyRun) {
  const divLabel = getStoryActiveDivisionLabel(sr);
  const useLegacy4DateCup = Boolean(sr?.cup && !sr.cup.hasGroupStage);
  const events = useLegacy4DateCup
    ? [
        { absDay: 4, month: 1, day: 4, kind: "LEAGUE", roundIdx: 0, label: `R1 · ${divLabel}`, badge: "LIGA" },
        { absDay: 8, month: 1, day: 8, kind: "LEAGUE", roundIdx: 1, label: `R2 · ${divLabel}`, badge: "LIGA" },
        { absDay: 14, month: 1, day: 14, kind: "CUP", cupRoundIdx: 0, label: "Copa · Oitavas", badge: "COPA" },
        { absDay: 18, month: 1, day: 18, kind: "LEAGUE", roundIdx: 2, label: `R3 · ${divLabel}`, badge: "LIGA" },
        { absDay: 22, month: 1, day: 22, kind: "LEAGUE", roundIdx: 3, label: `R4 · ${divLabel}`, badge: "LIGA" },
        { absDay: 26, month: 1, day: 26, kind: "CUP", cupRoundIdx: 1, label: "Copa · Quartas", badge: "COPA" },
        { absDay: 30, month: 1, day: 30, kind: "LEAGUE", roundIdx: 4, label: `R5 · ${divLabel}`, badge: "LIGA" },
        { absDay: 34, month: 2, day: 4, kind: "LEAGUE", roundIdx: 5, label: `R6 · ${divLabel}`, badge: "LIGA" },
        { absDay: 38, month: 2, day: 8, kind: "CUP", cupRoundIdx: 2, label: "Copa · Semifinal", badge: "COPA" },
        { absDay: 42, month: 2, day: 12, kind: "LEAGUE", roundIdx: 6, label: `R7 · ${divLabel}`, badge: "LIGA" },
        { absDay: 46, month: 2, day: 16, kind: "LEAGUE", roundIdx: 7, label: `R8 · ${divLabel}`, badge: "LIGA" },
        { absDay: 50, month: 2, day: 20, kind: "CUP", cupRoundIdx: 3, label: "Copa · Final", badge: "FINAL" },
        { absDay: 54, month: 2, day: 24, kind: "LEAGUE", roundIdx: 8, label: `R9 · ${divLabel}`, badge: "LIGA" },
        { absDay: 58, month: 2, day: 28, kind: "PLAYOFF", poRoundIdx: 0, label: "Playoff · Semi", badge: "PLAYOFF" },
        { absDay: 62, month: 3, day: 2, kind: "PLAYOFF", poRoundIdx: 1, label: "Playoff · Final", badge: "PLAYOFF" },
        { absDay: 68, month: 3, day: 8, kind: "CWC", cwcStage: "PLAY_IN", label: "Mundial Play-In", badge: "MUNDIAL" },
        { absDay: 72, month: 3, day: 12, kind: "CWC", cwcStage: "GROUPS_0", label: "Mundial · Gr. 1", badge: "MUNDIAL" },
        { absDay: 76, month: 3, day: 16, kind: "CWC", cwcStage: "GROUPS_1", label: "Mundial · Gr. 2", badge: "MUNDIAL" },
        { absDay: 80, month: 3, day: 20, kind: "CWC", cwcStage: "GROUPS_2", label: "Mundial · Gr. 3", badge: "MUNDIAL" },
        { absDay: 84, month: 3, day: 24, kind: "CWC", cwcStage: "QF_0", label: "Mundial · QFs Ida", badge: "MUNDIAL" },
        { absDay: 88, month: 3, day: 28, kind: "CWC", cwcStage: "QF_1", label: "Mundial · QFs Volta", badge: "MUNDIAL" },
        { absDay: 92, month: 4, day: 2, kind: "CWC", cwcStage: "SF_0", label: "Mundial · Semi Ida", badge: "MUNDIAL" },
        { absDay: 96, month: 4, day: 6, kind: "CWC", cwcStage: "SF_1", label: "Mundial · Semi Volta", badge: "MUNDIAL" },
        { absDay: 102, month: 4, day: 12, kind: "CWC", cwcStage: "FINAL", label: "Mundial · Final", badge: "FINAL" }
      ]
    : [
        { absDay: 4, month: 1, day: 4, kind: "LEAGUE", roundIdx: 0, label: `R1 · ${divLabel}`, badge: "LIGA" },
        { absDay: 8, month: 1, day: 8, kind: "CUP", cupRoundIdx: 0, label: "Copa · Gr. 1", badge: "COPA" },
        { absDay: 12, month: 1, day: 12, kind: "LEAGUE", roundIdx: 1, label: `R2 · ${divLabel}`, badge: "LIGA" },
        { absDay: 16, month: 1, day: 16, kind: "CUP", cupRoundIdx: 1, label: "Copa · Gr. 2", badge: "COPA" },
        { absDay: 20, month: 1, day: 20, kind: "LEAGUE", roundIdx: 2, label: `R3 · ${divLabel}`, badge: "LIGA" },
        { absDay: 24, month: 1, day: 24, kind: "LEAGUE", roundIdx: 3, label: `R4 · ${divLabel}`, badge: "LIGA" },
        { absDay: 28, month: 1, day: 28, kind: "CUP", cupRoundIdx: 2, label: "Copa · Gr. 3", badge: "COPA" },
        { absDay: 32, month: 2, day: 2, kind: "LEAGUE", roundIdx: 4, label: `R5 · ${divLabel}`, badge: "LIGA" },
        { absDay: 36, month: 2, day: 6, kind: "CUP", cupRoundIdx: 3, label: "Copa · Quartas", badge: "COPA" },
        { absDay: 40, month: 2, day: 10, kind: "LEAGUE", roundIdx: 5, label: `R6 · ${divLabel}`, badge: "LIGA" },
        { absDay: 44, month: 2, day: 14, kind: "LEAGUE", roundIdx: 6, label: `R7 · ${divLabel}`, badge: "LIGA" },
        { absDay: 48, month: 2, day: 18, kind: "CUP", cupRoundIdx: 4, label: "Copa · Semifinal", badge: "COPA" },
        { absDay: 52, month: 2, day: 22, kind: "LEAGUE", roundIdx: 7, label: `R8 · ${divLabel}`, badge: "LIGA" },
        { absDay: 56, month: 2, day: 26, kind: "CUP", cupRoundIdx: 5, label: "Copa · Final", badge: "FINAL" },
        { absDay: 60, month: 2, day: 30, kind: "LEAGUE", roundIdx: 8, label: `R9 · ${divLabel}`, badge: "LIGA" },
        { absDay: 64, month: 3, day: 4, kind: "PLAYOFF", poRoundIdx: 0, label: "Playoff · Semi", badge: "PLAYOFF" },
        { absDay: 68, month: 3, day: 8, kind: "PLAYOFF", poRoundIdx: 1, label: "Playoff · Final", badge: "PLAYOFF" },
        { absDay: 74, month: 3, day: 14, kind: "CWC", cwcStage: "PLAY_IN", label: "Mundial Play-In", badge: "MUNDIAL" },
        { absDay: 78, month: 3, day: 18, kind: "CWC", cwcStage: "GROUPS_0", label: "Mundial · Gr. 1", badge: "MUNDIAL" },
        { absDay: 82, month: 3, day: 22, kind: "CWC", cwcStage: "GROUPS_1", label: "Mundial · Gr. 2", badge: "MUNDIAL" },
        { absDay: 86, month: 3, day: 26, kind: "CWC", cwcStage: "GROUPS_2", label: "Mundial · Gr. 3", badge: "MUNDIAL" },
        { absDay: 90, month: 3, day: 30, kind: "CWC", cwcStage: "QF_0", label: "Mundial · QFs Ida", badge: "MUNDIAL" },
        { absDay: 94, month: 4, day: 4, kind: "CWC", cwcStage: "QF_1", label: "Mundial · QFs Volta", badge: "MUNDIAL" },
        { absDay: 98, month: 4, day: 8, kind: "CWC", cwcStage: "SF_0", label: "Mundial · Semi Ida", badge: "MUNDIAL" },
        { absDay: 102, month: 4, day: 12, kind: "CWC", cwcStage: "SF_1", label: "Mundial · Semi Volta", badge: "MUNDIAL" },
        { absDay: 108, month: 4, day: 18, kind: "CWC", cwcStage: "FINAL", label: "Mundial · Final", badge: "FINAL" }
      ];
  return {
    daysPerMonth: 30,
    totalMonths: 7,
    curMonth: 1,
    curDay: 1,
    curAbsDay: 1,
    viewMonth: 1,
    events
  };
}

function ensureStoryCalendarState(sr = state.storyRun) {
  if (!sr) return null;
  if (!sr.calendar || !Array.isArray(sr.calendar.events)) {
    const built = buildStorySeasonCalendarSchedule(sr);
    if (Number.isFinite(Number(sr.calendarDay)) && Number(sr.calendarDay) >= 1) {
      const md = absDayToStoryMonthDay(sr.calendarDay);
      built.curAbsDay = md.absDay;
      built.curMonth = md.month;
      built.curDay = md.day;
      built.viewMonth = md.month;
    }
    sr.calendar = built;
  }
  return sr.calendar;
}

function getStoryStageTargetAbsDay(stageObj, sr = state.storyRun) {
  const cal = ensureStoryCalendarState(sr);
  if (!cal || !stageObj) return Math.max(4, Number(sr?.calendarDay) || 6);
  const ev = cal.events.find((e) => {
    if (stageObj.isStoryLeague && e.kind === "LEAGUE") return e.roundIdx === (stageObj.storyRoundIdx ?? 0);
    if (stageObj.isStoryCup && e.kind === "CUP") return e.cupRoundIdx === (stageObj.cupRoundIdx ?? 0);
    if (stageObj.isStoryPlayoff && e.kind === "PLAYOFF") return e.poRoundIdx === (stageObj.playoffRoundIdx ?? 0);
    if (stageObj.isStoryCwc && e.kind === "CWC") {
      if (stageObj.cwcPhase === "PLAY_IN") return e.cwcStage === "PLAY_IN";
      if (stageObj.cwcPhase === "GROUPS") return e.cwcStage === `GROUPS_${stageObj.cwcGroupRoundIdx || 0}`;
      if (stageObj.cwcPhase === "QF") return e.cwcStage === (stageObj.isCwcTwoLegSecond ? "QF_1" : "QF_0");
      if (stageObj.cwcPhase === "SF") return e.cwcStage === (stageObj.isCwcTwoLegSecond ? "SF_1" : "SF_0");
      if (stageObj.cwcPhase === "FINAL") return e.cwcStage === "FINAL";
    }
    return false;
  });
  return ev ? ev.absDay : Math.max((cal.curAbsDay || 4) + 3, 6);
}

function setStoryCalendarAbsDay(absDay, sr = state.storyRun) {
  const cal = ensureStoryCalendarState(sr);
  const md = absDayToStoryMonthDay(absDay);
  if (cal) {
    cal.curAbsDay = md.absDay;
    cal.curMonth = md.month;
    cal.curDay = md.day;
    cal.viewMonth = md.month;
  }
  if (sr) sr.calendarDay = md.absDay;
  return md;
}

function getStoryCurrentCalendarDay(sr = state.storyRun) {
  if (!sr) return 1;
  if (sr.phase === "PRESEASON" && sr.preseason) {
    const preDay = (Number(sr.preseason.dayIndex) || 0) + 1;
    sr.calendarDay = preDay;
    if (sr.calendar) {
      sr.calendar.curAbsDay = preDay;
      sr.calendar.curMonth = 1;
      sr.calendar.curDay = preDay;
    }
    return preDay;
  }
  const cal = ensureStoryCalendarState(sr);
  if (cal && Number.isFinite(Number(cal.curAbsDay))) {
    sr.calendarDay = Math.max(1, Math.round(Number(cal.curAbsDay)));
    return sr.calendarDay;
  }
  if (Number.isFinite(Number(sr.calendarDay)) && Number(sr.calendarDay) >= 1) {
    return Math.round(Number(sr.calendarDay));
  }
  sr.calendarDay = sr.phase === "CWC" ? 68 : 6;
  return sr.calendarDay;
}

function buildStoryCalendarTimelineHTML(sr = state.storyRun, t = state.tournament) {
  if (!sr || typeof isStoryMode !== "function" || !isStoryMode()) return "";
  const curDay = getStoryCurrentCalendarDay(sr);
  const md = absDayToStoryMonthDay(curDay);
  const cal = ensureStoryCalendarState(sr);
  const stages = Array.isArray(t?.stages) ? t.stages : [];
  const stageIdx = t?.prep?.nextStageIdx ?? t?.stageIndex ?? 0;
  const curStage = stages[stageIdx] || {};
  const divLbl = getStoryActiveDivisionLabel(sr);
  const items = [];

  if (sr.phase === "PRESEASON" && sr.preseason) {
    const preDay = Math.min(3, (Number(sr.preseason.dayIndex) || 0) + 1);
    for (let d = 1; d <= 3; d++) {
      items.push({
        dayTxt: `M1·D${d}`,
        label: "Pré-Temporada",
        cls: d < preDay ? "is-done" : d === preDay ? "is-current" : ""
      });
    }
    const r1Opp = stages.find((s) => s && !s.isStoryFriendly)?.oppTeam?.name || divLbl;
    items.push({
      dayTxt: "M1·D6",
      label: `Estreia ${divLbl}: ${r1Opp}`,
      cls: "is-matchday"
    });
  } else {
    const targetAbs = getStoryStageTargetAbsDay(curStage, sr);
    const futureEvs = (cal?.events || []).filter((e) => e.absDay > targetAbs && e.kind !== "PRESEASON");
    if (curDay < targetAbs) {
      items.push({
        dayTxt: `M${md.month}·D${md.day}`,
        label: `Hoje · Centro Técnico (${targetAbs - curDay}d p/ jogo)`,
        cls: "is-current"
      });
    }
    const tMd = absDayToStoryMonthDay(targetAbs);
    items.push({
      dayTxt: `M${tMd.month}·D${tMd.day}`,
      label: `${curStage.stageName || divLbl}: ${curStage.oppTeam?.name || "Rival"}`,
      cls: `${curDay >= targetAbs ? "is-current " : ""}is-matchday`
    });
    futureEvs.slice(0, 2).forEach((fe) => {
      items.push({
        dayTxt: `M${fe.month}·D${fe.day}`,
        label: fe.label,
        cls: fe.kind === "CUP" || fe.kind === "FINAL" ? "is-cup" : ""
      });
    });
  }

  return `
    <div class="story-calendar-strip" aria-label="Calendário da Temporada">
      ${items
        .map(
          (it, idx) => `
            ${idx > 0 ? `<span class="scs-arrow" aria-hidden="true">›</span>` : ""}
            <div class="scs-item ${it.cls || ""}">
              <span class="scs-day">${escapeHtml(it.dayTxt)}</span>
              <span class="scs-label">${escapeHtml(it.label)}</span>
            </div>
          `
        )
        .join("")}
    </div>
  `;
}

function buildStoryCalendarTabHTML(sr = state.storyRun, t = state.tournament) {
  if (!sr) return "";
  const cal = ensureStoryCalendarState(sr);
  const viewMonth = Math.max(1, Math.min(cal.totalMonths || 7, Number(cal.viewMonth) || cal.curMonth || 1));
  cal.viewMonth = viewMonth;
  const curAbs = getStoryCurrentCalendarDay(sr);
  const curMd = absDayToStoryMonthDay(curAbs);
  const monthLabel = STORY_SEASON_MONTH_NAMES[viewMonth - 1] || `Mês ${viewMonth}`;
  const stages = Array.isArray(t?.stages) ? t.stages : [];
  const nextStageIdx = t?.prep?.nextStageIdx ?? t?.stageIndex ?? 0;
  const nextStage = stages[nextStageIdx] || null;
  const nextTargetAbs = nextStage ? getStoryStageTargetAbsDay(nextStage, sr) : curAbs;

  const findPlayedStageResult = (ev) => {
    const match = stages.find((s) => {
      if (!s || !s.finished) return false;
      if (ev.kind === "LEAGUE" && s.isStoryLeague) return s.storyRoundIdx === ev.roundIdx;
      if (ev.kind === "CUP" && s.isStoryCup) return s.cupRoundIdx === ev.cupRoundIdx;
      if (ev.kind === "PLAYOFF" && s.isStoryPlayoff) return s.playoffRoundIdx === ev.poRoundIdx;
      if (ev.kind === "CWC" && s.isStoryCwc) return getStoryStageTargetAbsDay(s, sr) === ev.absDay;
      return false;
    });
    return match ? `${match.userScore || 0}×${match.oppScore || 0}` : "";
  };

  const monthEvents = (cal.events || []).filter((e) => e.month === viewMonth);
  const byDay = new Map();
  monthEvents.forEach((e) => byDay.set(e.day, e));

  let cellsHTML = "";
  for (let d = 1; d <= 30; d++) {
    const abs = storyMonthDayToAbsDay(viewMonth, d);
    const ev = byDay.get(d) || null;
    const isToday = abs === curAbs;
    const isPast = abs < curAbs;
    const scoreTxt = ev ? findPlayedStageResult(ev) : "";
    const kindCls = ev ? `is-ev-${String(ev.kind || "").toLowerCase()}` : "is-training-day";
    cellsHTML += `
      <div class="story-cal-cell ${kindCls} ${isToday ? "is-today" : ""} ${isPast ? "is-past" : ""}">
        <div class="scc-head">
          <span class="scc-num">${d}</span>
          ${ev ? `<span class="scc-badge">${escapeHtml(ev.badge)}</span>` : isToday ? `<span class="scc-badge is-ct">HOJE</span>` : ""}
        </div>
        <div class="scc-body">
          ${ev ? `<div class="scc-ev-label">${escapeHtml(ev.label)}</div>` : `<div class="scc-idle-label">${isPast ? "Concluído" : "Dia de Treino"}</div>`}
          ${scoreTxt ? `<div class="scc-score">${escapeHtml(scoreTxt)}</div>` : ""}
        </div>
      </div>
    `;
  }

  return `
    <div class="story-cal-wrap">
      <div class="story-cal-header">
        <div>
          <div class="story-cal-eyebrow">${escapeHtml(getStorySeasonTag(sr))} • Hoje: Mês ${curMd.month}, Dia ${curMd.day}</div>
          <h3>📅 Calendário Oficial · ${escapeHtml(monthLabel)}</h3>
        </div>
        <div class="story-cal-nav">
          <button type="button" class="ie-cmd-btn story-cal-nav-btn" data-story-cal-month="prev" ${viewMonth <= 1 ? "disabled" : ""}><span>◀ Mês Ant.</span></button>
          <span class="story-cal-month-pill">${viewMonth} / ${cal.totalMonths || 7}</span>
          <button type="button" class="ie-cmd-btn story-cal-nav-btn" data-story-cal-month="next" ${viewMonth >= (cal.totalMonths || 7) ? "disabled" : ""}><span>Próx. Mês ▶</span></button>
        </div>
      </div>
      ${nextStage ? `
        <div class="story-cal-next-banner">
          <span>Próximo compromisso: <strong>${escapeHtml(nextStage.stageName || "Partida")}</strong> vs <strong>${escapeHtml(nextStage.oppTeam?.name || "Adversário")}</strong></span>
          <small>${nextTargetAbs > curAbs ? `Faltam ${nextTargetAbs - curAbs} dia(s) de preparo` : "HOJE (Dia de Jogo)"}</small>
        </div>
      ` : ""}
      <div class="story-cal-grid">${cellsHTML}</div>
      <div class="story-cal-legend">
        <span><i class="dot-cal-today"></i> Hoje</span>
        <span><i class="dot-cal-league"></i> Liga (${escapeHtml(getStoryActiveDivisionLabel(sr))})</span>
        <span><i class="dot-cal-cup"></i> Copa Inazuma (A+B)</span>
        <span><i class="dot-cal-cwc"></i> Mundial / Playoffs</span>
      </div>
    </div>
  `;
}

// ============================================================================
// COPA INAZUMA (20 CLUBES: 10 SÉRIE A + 10 SÉRIE B, GRUPOS + MATA-MATA)
// ============================================================================
function buildStoryInazumaCup(sr = state.storyRun) {
  const serieA = shuffleStoryCopy((sr?.divisions?.serieA?.teams || []).filter(Boolean));
  const serieB = shuffleStoryCopy((sr?.divisions?.serieB?.teams || []).filter(Boolean));
  const toGroupRow = (tm) => tm ? {
    id: tm.id,
    name: tm.name,
    emblem: tm.emblem || "",
    isUser: Boolean(tm.isUser),
    division: tm.division || (tm.isUser ? (sr?.division || "SERIE_B") : "SERIE_A"),
    pts: 0,
    p: 0,
    w: 0,
    d: 0,
    l: 0,
    gf: 0,
    ga: 0,
    gd: 0
  } : null;

  const groupNames = ["A", "B", "C", "D", "E"];
  const rawBuckets = [[], [], [], [], []];
  serieA.forEach((tm, idx) => rawBuckets[idx % 5].push(tm));
  serieB.forEach((tm, idx) => rawBuckets[(idx + 2) % 5].push(tm));

  // Se houver menos clubes que 20 (fallback), garante distribuição equilibrada sem duplicatas
  const seenIds = new Set();
  rawBuckets.forEach((b) => b.forEach((tm) => { if (tm?.id) seenIds.add(String(tm.id)); }));
  [...serieA, ...serieB].forEach((tm) => {
    if (!tm?.id || seenIds.has(String(tm.id))) return;
    seenIds.add(String(tm.id));
    const smallest = rawBuckets.slice().sort((a, b) => a.length - b.length)[0];
    smallest.push(tm);
  });

  const rrPairs = [
    [[0, 1], [2, 3]],
    [[0, 2], [1, 3]],
    [[0, 3], [1, 2]]
  ];

  const groups = groupNames.map((gName, gIdx) => {
    const teams = shuffleStoryCopy(rawBuckets[gIdx]).map(toGroupRow).filter(Boolean);
    const schedule = rrPairs.map((roundPairs, rIdx) => {
      const roundMatches = [];
      roundPairs.forEach(([ia, ib], mIdx) => {
        const ta = teams[ia];
        const tb = teams[ib];
        if (!ta || !tb) return;
        roundMatches.push({
          tieId: `cup_g${gIdx}_r${rIdx}_m${mIdx}`,
          aId: ta.id,
          bId: tb.id,
          played: false,
          scoreA: 0,
          scoreB: 0
        });
      });
      return roundMatches;
    });
    return { name: gName, teams, schedule };
  });

  return {
    hasGroupStage: true,
    phase: "GROUPS",
    active: true,
    userEliminated: false,
    userChampion: false,
    roundIdx: 0, // 0..2: Fase de Grupos, 3: Quartas, 4: Semifinal, 5: Grande Final
    roundNames: ["Grupos · Rodada 1", "Grupos · Rodada 2", "Grupos · Rodada 3", "Quartas de Final", "Semifinal", "Grande Final"],
    groups,
    rounds: [[], [], []], // [Quartas (4), Semifinal (2), Final (1)]
    qualifiedIds: [],
    playerStats: {},
    _lastAiRatingsForRound: [],
    champion: null
  };
}

function findFullStoryClubById(sr, clubId) {
  if (!sr || !clubId) return null;
  if (clubId === "story_user") {
    return (sr.league?.teams || []).find((x) => x.isUser) || { id: "story_user", name: getActiveTeamName(), isUser: true };
  }
  const all = [
    ...(sr.league?.teams || []),
    ...(sr.divisions?.serieA?.teams || []),
    ...(sr.divisions?.serieB?.teams || [])
  ];
  return all.find((x) => x && String(x.id) === String(clubId)) || null;
}

function sortStoryCupGroupRows(teams = []) {
  return teams.slice().sort(
    (a, b) =>
      (Number(b?.pts) || 0) - (Number(a?.pts) || 0) ||
      (Number(b?.gd) || 0) - (Number(a?.gd) || 0) ||
      (Number(b?.gf) || 0) - (Number(a?.gf) || 0) ||
      (Number(b?.w) || 0) - (Number(a?.w) || 0) ||
      String(a?.name || "").localeCompare(String(b?.name || ""))
  );
}

function applyStoryCupGroupScore(rowA, rowB, scoreA, scoreB) {
  const applyOne = (row, gf, ga) => {
    if (!row) return;
    row.p = (Number(row.p) || 0) + 1;
    row.gf = (Number(row.gf) || 0) + gf;
    row.ga = (Number(row.ga) || 0) + ga;
    row.gd = row.gf - row.ga;
    if (gf > ga) {
      row.w = (Number(row.w) || 0) + 1;
      row.pts = (Number(row.pts) || 0) + 3;
    } else if (gf === ga) {
      row.d = (Number(row.d) || 0) + 1;
      row.pts = (Number(row.pts) || 0) + 1;
    } else {
      row.l = (Number(row.l) || 0) + 1;
    }
  };
  applyOne(rowA, scoreA, scoreB);
  applyOne(rowB, scoreB, scoreA);
}

function computeStoryCupBestRunnersUp(cup) {
  const runners = [];
  (cup?.groups || []).forEach((g) => {
    const sorted = sortStoryCupGroupRows(g?.teams || []);
    if (sorted[1]) {
      runners.push({ ...sorted[1], _groupName: g.name });
    }
  });
  const sortedRunners = sortStoryCupGroupRows(runners);
  const top3Ids = new Set(sortedRunners.slice(0, 3).map((r) => String(r.id)));
  return { allRunners: sortedRunners, top3Ids };
}

function simulateCupGroupAiMatch(sr, group, m) {
  if (!m || m.played || !group) return null;
  const rowA = (group.teams || []).find((t) => String(t.id) === String(m.aId));
  const rowB = (group.teams || []).find((t) => String(t.id) === String(m.bId));
  if (!rowA || !rowB) return null;
  const clubA = findFullStoryClubById(sr, rowA.id) || rowA;
  const clubB = findFullStoryClubById(sr, rowB.id) || rowB;
  const sim = simulateStoryAiMatchScore(clubA, clubB, { isKnockout: false, neutralVenue: true });
  m.scoreA = sim.scoreH;
  m.scoreB = sim.scoreA;
  m.played = true;
  applyStoryCupGroupScore(rowA, rowB, m.scoreA, m.scoreB);
  if (sr?.cup) {
    if (!sr.cup.playerStats) sr.cup.playerStats = {};
    if (!Array.isArray(sr.cup._lastAiRatingsForRound)) sr.cup._lastAiRatingsForRound = [];
    simulateClubPlayerStatsForAiTeam(sr.cup, clubA, m.scoreA, m.scoreB);
    simulateClubPlayerStatsForAiTeam(sr.cup, clubB, m.scoreB, m.scoreA);
  }
  return { rowA, rowB, scoreH: m.scoreA, scoreA: m.scoreB };
}

function buildStoryCupQuarterfinalsFromGroups(cup, sr) {
  if (!cup || !Array.isArray(cup.groups)) return;
  const winners = [];
  const runners = [];
  cup.groups.forEach((g) => {
    const sorted = sortStoryCupGroupRows(g?.teams || []);
    if (sorted[0]) winners.push({ ...sorted[0], _groupName: g.name });
    if (sorted[1]) runners.push({ ...sorted[1], _groupName: g.name });
  });
  const sortedWinners = sortStoryCupGroupRows(winners).slice(0, 5);
  const sortedRunners = sortStoryCupGroupRows(runners).slice(0, 3);
  const seeds = [...sortedWinners, ...sortedRunners];
  cup.qualifiedIds = seeds.map((q) => String(q.id));
  cup.userEliminated = !cup.qualifiedIds.includes("story_user");

  // Evita confronto do mesmo grupo já nas Quartas quando possível
  if (seeds.length >= 8) {
    if (seeds[0]._groupName && seeds[0]._groupName === seeds[7]._groupName && seeds[6]) {
      const tmp = seeds[7]; seeds[7] = seeds[6]; seeds[6] = tmp;
    }
    if (seeds[1]._groupName && seeds[1]._groupName === seeds[6]._groupName && seeds[5]) {
      const tmp = seeds[6]; seeds[6] = seeds[5]; seeds[5] = tmp;
    }
  }

  const userDisp = typeof getActiveTeamName === "function" ? getActiveTeamName() : "Dream Team";
  const toCupRef = (tm) => tm ? {
    id: tm.id,
    name: tm.isUser ? userDisp : tm.name,
    emblem: tm.isUser ? ((typeof getActiveUserEmblem === "function" ? getActiveUserEmblem() : "") || sr?.userEmblem || UI.raimonEmblem || "") : (tm.emblem || ""),
    isUser: Boolean(tm.isUser),
    division: tm.division || ""
  } : null;

  const qfPairs = [[0, 7], [1, 6], [2, 5], [3, 4]];
  const qfTies = [];
  qfPairs.forEach(([ia, ib], idx) => {
    if (!seeds[ia] || !seeds[ib]) return;
    qfTies.push({
      tieId: `cup_qf_${idx}`,
      a: toCupRef(seeds[ia]),
      b: toCupRef(seeds[ib]),
      played: false,
      scoreA: 0,
      scoreB: 0,
      penText: null,
      winner: null
    });
  });

  cup.rounds = [qfTies, [], []];
  cup.phase = "KNOCKOUT";
  cup.roundIdx = 3;
}

function simulateCupAiTie(sr, tie, recordIntoCup = false) {
  if (!tie || tie.played || !tie.a || !tie.b) return;
  const clubA = findFullStoryClubById(sr, tie.a.id) || tie.a;
  const clubB = findFullStoryClubById(sr, tie.b.id) || tie.b;
  const sim = simulateStoryAiMatchScore(clubA, clubB, { isKnockout: true, neutralVenue: true });
  tie.scoreA = sim.scoreH;
  tie.scoreB = sim.scoreA;
  tie.played = true;
  if (sim.scoreH > sim.scoreA) {
    tie.winner = { ...tie.a };
  } else if (sim.scoreA > sim.scoreH) {
    tie.winner = { ...tie.b };
  } else {
    const pickA = (computeStoryAiTeamStrength(clubA) + Math.random() * 4) >= (computeStoryAiTeamStrength(clubB) + Math.random() * 4);
    tie.winner = pickA ? { ...tie.a } : { ...tie.b };
    tie.penText = pickA ? "4 a 3 pên." : "3 a 4 pên.";
  }
  if (recordIntoCup && sr?.cup) {
    if (!sr.cup.playerStats) sr.cup.playerStats = {};
    if (!Array.isArray(sr.cup._lastAiRatingsForRound)) sr.cup._lastAiRatingsForRound = [];
    simulateClubPlayerStatsForAiTeam(sr.cup, clubA, tie.scoreA, tie.scoreB);
    simulateClubPlayerStatsForAiTeam(sr.cup, clubB, tie.scoreB, tie.scoreA);
  }
}

function advanceCupRoundWinners(cup, roundIdx) {
  if (!cup) return;
  if (cup.hasGroupStage) {
    const koIdx = Math.max(0, roundIdx - 3);
    const curMatches = cup.rounds?.[koIdx] || [];
    const winners = curMatches.map((m) => m.winner).filter(Boolean);
    if (koIdx >= 2) {
      cup.champion = winners[0] || curMatches[0]?.winner || null;
      cup.active = false;
      cup.userChampion = Boolean(cup.champion?.isUser);
      return;
    }
    const nextMatches = [];
    for (let i = 0; i + 1 < winners.length; i += 2) {
      nextMatches.push({
        tieId: `cup_ko${koIdx + 1}_${i / 2}`,
        a: { ...winners[i] },
        b: { ...winners[i + 1] },
        played: false,
        scoreA: 0,
        scoreB: 0,
        penText: null,
        winner: null
      });
    }
    cup.rounds[koIdx + 1] = nextMatches;
    cup.roundIdx = roundIdx + 1;
    return;
  }

  // Fallback legado 16 clubes (4 rodadas mata-mata direto)
  const curMatches = cup.rounds?.[roundIdx] || [];
  const winners = curMatches.map((m) => m.winner).filter(Boolean);
  if (roundIdx >= 3) {
    cup.champion = winners[0] || curMatches[0]?.winner || null;
    cup.active = false;
    cup.userChampion = Boolean(cup.champion?.isUser);
    return;
  }
  const nextMatches = [];
  for (let i = 0; i + 1 < winners.length; i += 2) {
    nextMatches.push({
      tieId: `cup_r${roundIdx + 1}_${i / 2}`,
      a: { ...winners[i] },
      b: { ...winners[i + 1] },
      played: false,
      scoreA: 0,
      scoreB: 0,
      penText: null,
      winner: null
    });
  }
  cup.rounds[roundIdx + 1] = nextMatches;
  cup.roundIdx = roundIdx + 1;
}

function maybeScheduleOrSimulateCopaRound(sr = state.storyRun, t = state.tournament) {
  const cup = sr?.cup;
  if (!cup || !cup.active) return false;
  const rIdx = cup.roundIdx || 0;

  if (cup.hasGroupStage) {
    if (rIdx < 3) {
      const groups = cup.groups || [];
      let userGroupIdx = -1;
      let userMatch = null;
      if (!cup.userEliminated) {
        groups.forEach((g, gi) => {
          if (userMatch) return;
          const rnd = g?.schedule?.[rIdx] || [];
          const hit = rnd.find((m) => m && !m.played && (m.aId === "story_user" || m.bId === "story_user"));
          if (hit) {
            userGroupIdx = gi;
            userMatch = hit;
          }
        });
      }
      if (userMatch && t) {
        const alreadyQueued = (t.stages || []).some((s) => s && s.isStoryCup && s.cupPhase === "GROUPS" && s.cupGroupRoundIdx === rIdx);
        if (!alreadyQueued) {
          const oppId = userMatch.aId === "story_user" ? userMatch.bId : userMatch.aId;
          const oppRow = (groups[userGroupIdx]?.teams || []).find((tm) => String(tm.id) === String(oppId));
          const oppFull = findFullStoryClubById(sr, oppId) || oppRow;
          const cupStage = createTournamentStage({
            stageName: `Copa Inazuma · Grupo ${groups[userGroupIdx]?.name || "A"} (R${rIdx + 1}/3)`,
            oppTeam: oppFull,
            competition: "CUP",
            ovrBoost: 0,
            oppBuffPct: 0,
            oppLevel: Math.round(oppFull?.players?.[0]?.level || 2),
            isStoryCup: true,
            allowDraw: true,
            cupRoundIdx: rIdx,
            cupPhase: "GROUPS",
            cupGroupIdx: userGroupIdx,
            cupGroupRoundIdx: rIdx,
            cupTieId: userMatch.tieId
          });
          const insertAt = Math.min((t.stages || []).length, (t.stageIndex || 0) + 1);
          t.stages.splice(insertAt, 0, cupStage);
          return true;
        }
        return false;
      }

      // Simulação silenciosa se o usuário não jogar a rodada de grupos
      if (!cup.playerStats) cup.playerStats = {};
      cup._lastAiRatingsForRound = [];
      groups.forEach((g) => {
        (g?.schedule?.[rIdx] || []).forEach((m) => simulateCupGroupAiMatch(sr, g, m));
      });
      if (rIdx < 2) cup.roundIdx = rIdx + 1;
      else buildStoryCupQuarterfinalsFromGroups(cup, sr);
      return false;
    }

    const koIdx = rIdx - 3;
    const matches = cup.rounds?.[koIdx] || [];
    if (matches.length === 0) return false;
    const userTie = !cup.userEliminated ? matches.find((m) => m && (m.a?.isUser || m.b?.isUser)) : null;
    if (userTie && !userTie.played && t) {
      const alreadyQueued = (t.stages || []).some((s) => s && s.isStoryCup && s.cupPhase !== "GROUPS" && s.cupRoundIdx === rIdx);
      if (!alreadyQueued) {
        const oppRef = userTie.a?.isUser ? userTie.b : userTie.a;
        const oppFull = findFullStoryClubById(sr, oppRef?.id) || oppRef;
        const rName = cup.roundNames?.[rIdx] || "Mata-Mata";
        const cupStage = createTournamentStage({
          stageName: `Copa Inazuma · ${rName}`,
          oppTeam: oppFull,
          competition: "CUP",
          ovrBoost: 0,
          oppBuffPct: 0,
          oppLevel: Math.round(oppFull?.players?.[0]?.level || 2),
          isStoryCup: true,
          allowDraw: false,
          cupRoundIdx: rIdx,
          cupPhase: "KNOCKOUT",
          cupTieId: userTie.tieId
        });
        const insertAt = Math.min((t.stages || []).length, (t.stageIndex || 0) + 1);
        t.stages.splice(insertAt, 0, cupStage);
        return true;
      }
      return false;
    }

    if (!cup.playerStats) cup.playerStats = {};
    cup._lastAiRatingsForRound = [];
    matches.forEach((m) => simulateCupAiTie(sr, m, true));
    advanceCupRoundWinners(cup, rIdx);
    return false;
  }

  // Fallback legado 16 clubes
  const matches = cup.rounds?.[rIdx] || [];
  if (matches.length === 0) return false;

  const userTie = matches.find((m) => m && (m.a?.isUser || m.b?.isUser));
  if (userTie && !userTie.played && t) {
    const alreadyQueued = (t.stages || []).some((s) => s && s.isStoryCup && s.cupRoundIdx === rIdx);
    if (!alreadyQueued) {
      const oppRef = userTie.a?.isUser ? userTie.b : userTie.a;
      const oppFull = findFullStoryClubById(sr, oppRef?.id) || oppRef;
      const rName = cup.roundNames?.[rIdx] || "Copa Inazuma";
      const cupStage = createTournamentStage({
        stageName: `Copa Inazuma · ${rName}`,
        oppTeam: oppFull,
        competition: "CUP",
        ovrBoost: 0,
        oppBuffPct: 0,
        oppLevel: Math.round(oppFull?.players?.[0]?.level || 2),
        isStoryCup: true,
        allowDraw: false,
        cupRoundIdx: rIdx,
        cupTieId: userTie.tieId
      });
      const insertAt = Math.min((t.stages || []).length, (t.stageIndex || 0) + 1);
      t.stages.splice(insertAt, 0, cupStage);
      return true;
    }
    return false;
  }

  if (!cup.playerStats) cup.playerStats = {};
  cup._lastAiRatingsForRound = [];
  matches.forEach((m) => simulateCupAiTie(sr, m, true));
  advanceCupRoundWinners(cup, rIdx);
  return false;
}

function finalizeStoryCupMatch(st) {
  if (!st || !st.isStoryCup || st._cupRecorded) return;
  st._cupRecorded = true;
  if (state.tournament) state.tournament.storyNextMatchPrepBonus = null;
  const sr = state.storyRun;
  const cup = sr?.cup;
  if (!sr || !cup) return;
  if (!cup.playerStats) cup.playerStats = {};
  cup._lastAiRatingsForRound = [];

  const userTeamDisp = typeof getActiveTeamName === "function" ? getActiveTeamName() : "Dream Team";
  const uGF = Number(st.userScore) || 0;
  const uGA = Number(st.oppScore) || 0;
  const rawPlayerStats = Object.values(st.pitch?.stats?.playerStats || {});
  const gkSavesFallback = Number(st.pitch?.stats?.userSaves) || 0;
  const ratings = rawPlayerStats.map((ps) => {
    const role = ps.role || "MF";
    const saves = role === "GK" ? Math.max(ps.saves || 0, gkSavesFallback) : (ps.saves || 0);
    const entry = {
      id: ps.id,
      name: ps.name,
      sprite: ps.sprite || getPlayerFormSprite(ps, role),
      role,
      teamId: "story_user",
      teamName: userTeamDisp,
      teamEmblem: (typeof getActiveUserEmblem === "function" ? getActiveUserEmblem() : "") || sr.userEmblem || UI.raimonEmblem || "",
      isUser: true,
      goals: ps.goals || 0,
      assists: ps.assists || 0,
      steals: ps.steals || 0,
      blocks: ps.blocks || 0,
      dribblesOk: ps.dribblesOk || 0,
      saves,
      fouls: ps.fouls || 0,
      yellowCards: ps.yellowCards || 0,
      redCards: ps.redCards || 0,
      teamGF: uGF,
      teamGA: uGA,
      rating: computePlayerMatchRating({
        role, goals: ps.goals || 0, assists: ps.assists || 0,
        passesOk: ps.passesOk || 0, passesTry: ps.passesTry || 0,
        dribblesOk: ps.dribblesOk || 0, steals: ps.steals || 0, blocks: ps.blocks || 0,
        saves, teamGF: uGF, teamGA: uGA
      })
    };
    recordPlayerLeagueStats(cup, entry);
    return entry;
  }).sort((a, b) => b.rating - a.rating);
  st.storyPlayerRatings = ratings;
  tickStoryInjuriesAfterMatch(st);
  updateStoryRivalryAfterMatch(st, sr);
  if (sr) {
    sr.weeklyPlan = null;
    sr.weeklyPlanCycleKey = null;
  }
  if (typeof isStoryBetaMode === "function" && isStoryBetaMode() && typeof applyStoryBetaMatchFinances === "function") {
    applyStoryBetaMatchFinances(st, sr);
  }

  const userOppFull = findFullStoryClubById(sr, st.oppTeam?.id) || st.oppTeam;
  if (userOppFull) {
    simulateClubPlayerStatsForAiTeam(cup, userOppFull, uGA, uGF);
  }

  if (cup.hasGroupStage && st.cupPhase === "GROUPS") {
    const gRoundIdx = typeof st.cupGroupRoundIdx === "number" ? st.cupGroupRoundIdx : (cup.roundIdx || 0);
    const groupResults = [];
    (cup.groups || []).forEach((g) => {
      (g?.schedule?.[gRoundIdx] || []).forEach((m) => {
        if (!m || m.played) return;
        const involvesUser = m.aId === "story_user" || m.bId === "story_user";
        if (involvesUser) {
          const userIsA = m.aId === "story_user";
          m.scoreA = userIsA ? uGF : uGA;
          m.scoreB = userIsA ? uGA : uGF;
          m.played = true;
          const rowA = (g.teams || []).find((t) => String(t.id) === String(m.aId));
          const rowB = (g.teams || []).find((t) => String(t.id) === String(m.bId));
          if (rowA && rowA.isUser) rowA.name = userTeamDisp;
          if (rowB && rowB.isUser) rowB.name = userTeamDisp;
          applyStoryCupGroupScore(rowA, rowB, m.scoreA, m.scoreB);
          groupResults.unshift({
            homeId: rowA?.id || "",
            homeName: rowA?.isUser ? userTeamDisp : (rowA?.name || "Clube"),
            homeEmblem: rowA?.emblem || "",
            awayId: rowB?.id || "",
            awayName: rowB?.isUser ? userTeamDisp : (rowB?.name || "Clube"),
            awayEmblem: rowB?.emblem || "",
            scoreH: m.scoreA,
            scoreA: m.scoreB,
            involvesUser: true
          });
        } else {
          const simRes = simulateCupGroupAiMatch(sr, g, m);
          if (simRes) {
            groupResults.push({
              homeId: simRes.rowA?.id || "",
              homeName: simRes.rowA?.name || "Clube",
              homeEmblem: simRes.rowA?.emblem || "",
              awayId: simRes.rowB?.id || "",
              awayName: simRes.rowB?.name || "Clube",
              awayEmblem: simRes.rowB?.emblem || "",
              scoreH: simRes.scoreH,
              scoreA: simRes.scoreA,
              involvesUser: false
            });
          }
        }
      });
    });

    const allCupRoundRatings = [...ratings, ...(cup._lastAiRatingsForRound || [])];
    cup._lastAiRatingsForRound = [];
    if (typeof generateStoryInaNewsIssue === "function") {
      generateStoryInaNewsIssue(sr, {
        editionLabel: `Copa Inazuma · Grupos (R${gRoundIdx + 1}/3)`,
        roundResults: groupResults.slice(0, 6),
        rivalHighlights: [],
        roundRatings: allCupRoundRatings,
        league: sr.league
      });
    }

    if (gRoundIdx < 2) {
      cup.roundIdx = gRoundIdx + 1;
    } else {
      buildStoryCupQuarterfinalsFromGroups(cup, sr);
      st._cupQualified = !cup.userEliminated;
    }
    return;
  }

  const rIdx = typeof st.cupRoundIdx === "number" ? st.cupRoundIdx : (cup.roundIdx || 0);
  const arrIdx = cup.hasGroupStage ? Math.max(0, rIdx - 3) : rIdx;
  const matches = cup.rounds?.[arrIdx] || [];
  const roundResults = [];
  matches.forEach((m) => {
    if (m.a?.isUser || m.b?.isUser) {
      const userIsA = Boolean(m.a?.isUser);
      m.scoreA = userIsA ? uGF : uGA;
      m.scoreB = userIsA ? uGA : uGF;
      m.played = true;
      if (m.penText || st.penaltiesText) m.penText = st.penaltiesText || null;
      const userRef = userIsA ? { ...m.a, name: userTeamDisp } : { ...m.b, name: userTeamDisp };
      const oppRef = userIsA ? { ...m.b } : { ...m.a };
      m.winner = st.won ? userRef : oppRef;
      if (!st.won) cup.userEliminated = true;
    } else {
      simulateCupAiTie(sr, m, true);
    }
    roundResults.push({
      homeId: m.a?.id || "",
      homeName: m.a?.isUser ? userTeamDisp : (m.a?.name || "Clube"),
      homeEmblem: m.a?.emblem || "",
      awayId: m.b?.id || "",
      awayName: m.b?.isUser ? userTeamDisp : (m.b?.name || "Clube"),
      awayEmblem: m.b?.emblem || "",
      scoreH: m.scoreA || 0,
      scoreA: m.scoreB || 0,
      involvesUser: Boolean(m.a?.isUser || m.b?.isUser)
    });
  });

  const allCupRoundRatings = [...ratings, ...(cup._lastAiRatingsForRound || [])];
  cup._lastAiRatingsForRound = [];

  if (typeof generateStoryInaNewsIssue === "function") {
    generateStoryInaNewsIssue(sr, {
      editionLabel: `Copa Inazuma · ${cup.roundNames?.[rIdx] || "Mata-Mata"}`,
      roundResults: roundResults.slice(0, 5),
      rivalHighlights: [],
      roundRatings: allCupRoundRatings,
      league: sr.league
    });
  }

  advanceCupRoundWinners(cup, rIdx);
}

function buildStoryCupBracketHTML(sr = state.storyRun) {
  const cup = sr?.cup;
  if (!cup) return `<div class="story-empty-stats">Copa Inazuma ainda não iniciada.</div>`;
  const userDisp = typeof getActiveTeamName === "function" ? getActiveTeamName() : "Seu Clube";

  if (!cup.hasGroupStage) {
    const roundCols = (cup.rounds || []).map((matches, rIdx) => {
      const title = cup.roundNames?.[rIdx] || `Fase ${rIdx + 1}`;
      const cards = (matches || []).map((m) => {
        const aName = m.a?.isUser ? userDisp : (m.a?.name || "A definir");
        const bName = m.b?.isUser ? userDisp : (m.b?.name || "A definir");
        return `
          <div class="scb-match ${(m.a?.isUser || m.b?.isUser) ? "is-user" : ""}">
            <div class="scb-row ${m.winner?.id === m.a?.id ? "is-win" : ""}">
              <span>${m.a?.emblem ? `<img src="${m.a.emblem}" alt="" />` : ""}${escapeHtml(aName)}</span>
              <strong>${m.played ? m.scoreA : "—"}</strong>
            </div>
            <div class="scb-row ${m.winner?.id === m.b?.id ? "is-win" : ""}">
              <span>${m.b?.emblem ? `<img src="${m.b.emblem}" alt="" />` : ""}${escapeHtml(bName)}</span>
              <strong>${m.played ? m.scoreB : "—"}</strong>
            </div>
            ${m.penText ? `<small class="scb-pen">${escapeHtml(m.penText)}</small>` : ""}
          </div>
        `;
      }).join("");
      return `
        <div class="scb-col">
          <div class="scb-col-head">${escapeHtml(title)}</div>
          ${cards || `<div class="scb-empty">Aguardando chave anterior</div>`}
        </div>
      `;
    }).join("");

    return `
      <div class="story-cup-wrap">
        <div class="story-zone-legend">
          <span><strong>Copa Inazuma (16 Clubes: 10 Série A + 6 Série B)</strong></span>
          ${cup.champion ? `<span>🏆 Campeão: <strong>${escapeHtml(cup.champion.isUser ? userDisp : cup.champion.name)}</strong></span>` : `<span>Campeão garante vaga no Play-In do Mundial!</span>`}
        </div>
        <div class="story-cup-bracket">${roundCols}</div>
      </div>
    `;
  }

  const { top3Ids } = computeStoryCupBestRunnersUp(cup);
  const groupsHTML = (cup.groups || []).map((g) => {
    const sorted = sortStoryCupGroupRows(g?.teams || []);
    const hasUser = sorted.some((tm) => tm.isUser);
    const playedAny = sorted.some((tm) => (tm.p || 0) > 0);
    const rowsHTML = sorted.map((tm, idx) => {
      const disp = tm.isUser ? userDisp : tm.name;
      const isQual = idx === 0 || (idx === 1 && top3Ids.has(String(tm.id)));
      const cls = [
        "scg-row",
        idx === 0 && playedAny ? "is-qual" : (idx === 1 && top3Ids.has(String(tm.id)) && playedAny ? "is-playoff-2nd" : ""),
        tm.isUser ? "is-user" : ""
      ].filter(Boolean).join(" ");
      const divLbl = tm.division === "SERIE_B" ? "B" : "A";
      const divCls = tm.division === "SERIE_B" ? "is-b" : "is-a";
      const sg = Number(tm.gd) || 0;
      return `
        <tr class="${cls}">
          <td class="is-team">
            <div class="scg-team-cell" title="${escapeHtmlAttr(disp)}">
              ${tm.emblem ? `<img src="${tm.emblem}" alt="" />` : ""}
              <span>${escapeHtml(disp)}</span>
              <span class="scg-div-pill ${divCls}">${divLbl}</span>
              ${playedAny && isQual ? `<span style="color:#4ade80;font-size:0.6rem;font-weight:900;">✓</span>` : ""}
            </div>
          </td>
          <td>${tm.p || 0}</td>
          <td><strong>${tm.pts || 0}</strong></td>
          <td>${sg > 0 ? `+${sg}` : sg}</td>
        </tr>
      `;
    }).join("");

    return `
      <div class="story-cup-group-card ${hasUser ? "has-user" : ""}">
        <div class="scg-head">
          <span>Grupo ${escapeHtml(g.name)}</span>
          <span class="scg-sub">${hasUser ? "Seu Grupo" : "2 Série A · 2 Série B"}</span>
        </div>
        <table class="scg-table">
          <thead>
            <tr>
              <th class="is-team">Clube</th>
              <th>J</th>
              <th>P</th>
              <th>SG</th>
            </tr>
          </thead>
          <tbody>${rowsHTML}</tbody>
        </table>
      </div>
    `;
  }).join("");

  const koNames = (cup.roundNames || []).slice(3);
  const koCols = (cup.rounds || []).map((matches, kIdx) => {
    const title = koNames[kIdx] || ["Quartas de Final", "Semifinal", "Grande Final"][kIdx] || `Fase ${kIdx + 1}`;
    const cards = (matches || []).map((m) => {
      const aName = m.a?.isUser ? userDisp : (m.a?.name || "A definir");
      const bName = m.b?.isUser ? userDisp : (m.b?.name || "A definir");
      return `
        <div class="scb-match ${(m.a?.isUser || m.b?.isUser) ? "is-user" : ""}">
          <div class="scb-row ${m.winner?.id === m.a?.id ? "is-win" : ""}">
            <span>${m.a?.emblem ? `<img src="${m.a.emblem}" alt="" />` : ""}${escapeHtml(aName)}</span>
            <strong>${m.played ? m.scoreA : "—"}</strong>
          </div>
          <div class="scb-row ${m.winner?.id === m.b?.id ? "is-win" : ""}">
            <span>${m.b?.emblem ? `<img src="${m.b.emblem}" alt="" />` : ""}${escapeHtml(bName)}</span>
            <strong>${m.played ? m.scoreB : "—"}</strong>
          </div>
          ${m.penText ? `<small class="scb-pen">${escapeHtml(m.penText)}</small>` : ""}
        </div>
      `;
    }).join("");
    return `
      <div class="scb-col">
        <div class="scb-col-head">${escapeHtml(title)}</div>
        ${cards || `<div class="scb-empty">Classificados após R3 dos grupos</div>`}
      </div>
    `;
  }).join("");

  return `
    <div class="story-cup-wrap">
      <div class="story-zone-legend">
        <span><strong>Copa Inazuma (20 Clubes: 10 Série A + 10 Série B)</strong></span>
        ${cup.champion ? `<span>🏆 Campeão: <strong>${escapeHtml(cup.champion.isUser ? userDisp : cup.champion.name)}</strong></span>` : `<span>5 Grupos de 4 → 5 líderes + 3 melhores 2ºs avançam às Quartas!</span>`}
      </div>
      <div class="story-cup-phase-title">
        <span>Fase de Grupos (✓ Zona de Classificação)</span>
        <span>${cup.phase === "GROUPS" ? `Rodada ${Math.min(3, (cup.roundIdx || 0) + 1)}/3` : "Grupos Concluídos"}</span>
      </div>
      <div class="story-cup-groups-grid">${groupsHTML}</div>
      <div class="story-cup-phase-title">
        <span>Mata-Mata (Quartas · Semifinal · Grande Final)</span>
        <span>Campeão vai ao Play-In do Mundial</span>
      </div>
      <div class="story-cup-bracket">${koCols}</div>
    </div>
  `;
}

function buildStoryPromotionPlayoffs(sr = state.storyRun) {
  const leagueB = sr?.divisions?.serieB || (sr?.division === "SERIE_B" ? sr.league : null);
  if (!leagueB) return null;
  const sorted = sortStoryLeagueStandings([...(leagueB.teams || [])]);
  const seeds = sorted.slice(2, 6);
  if (seeds.length < 4) return null;
  const toRef = (tm, seedNum) => ({ id: tm.id, name: tm.name, emblem: tm.emblem || "", isUser: Boolean(tm.isUser), seed: seedNum });
  return {
    active: true,
    roundIdx: 0,
    semis: [
      { tieId: "po_sf_0", a: toRef(seeds[0], 3), b: toRef(seeds[3], 6), played: false, scoreA: 0, scoreB: 0, winner: null },
      { tieId: "po_sf_1", a: toRef(seeds[1], 4), b: toRef(seeds[2], 5), played: false, scoreA: 0, scoreB: 0, winner: null }
    ],
    final: null,
    winner: null
  };
}

function simulateAiSerieBPlayoffsIfNeeded(sr = state.storyRun) {
  if (!sr) return null;
  if (!sr.playoffs) sr.playoffs = buildStoryPromotionPlayoffs(sr);
  const po = sr.playoffs;
  if (!po || po.winner) return po;
  (po.semis || []).forEach((tie) => simulateCupAiTie(sr, tie));
  const w0 = po.semis?.[0]?.winner;
  const w1 = po.semis?.[1]?.winner;
  if (w0 && w1) {
    po.final = { tieId: "po_final", a: { ...w0 }, b: { ...w1 }, played: false, scoreA: 0, scoreB: 0, winner: null };
    simulateCupAiTie(sr, po.final);
    po.winner = po.final.winner;
    po.active = false;
  }
  return po;
}

function maybeStartSerieBPlayoffsAfterRound9(sr = state.storyRun, t = state.tournament) {
  if (!sr || sr.division !== "SERIE_B") return false;
  const leagueB = sr.divisions?.serieB || sr.league;
  if (leagueB?.teams) sortStoryLeagueStandings(leagueB.teams);
  const rank = getUserStoryRank(leagueB);
  if (rank >= 3 && rank <= 6) {
    sr.playoffs = buildStoryPromotionPlayoffs(sr);
    const po = sr.playoffs;
    const userSemi = po?.semis?.find((m) => m.a?.isUser || m.b?.isUser);
    if (po && userSemi && t) {
      const oppRef = userSemi.a?.isUser ? userSemi.b : userSemi.a;
      const oppFull = findFullStoryClubById(sr, oppRef?.id) || oppRef;
      t.stages.push(createTournamentStage({
        stageName: "Playoff de Acesso · Semifinal",
        oppTeam: oppFull,
        competition: "PLAYOFF",
        ovrBoost: 0,
        oppBuffPct: 0,
        oppLevel: Math.round(oppFull?.players?.[0]?.level || 4),
        isStoryPlayoff: true,
        allowDraw: false,
        playoffRoundIdx: 0
      }));
      return true;
    }
  }
  simulateAiSerieBPlayoffsIfNeeded(sr);
  return false;
}

function finalizeStoryPlayoffMatch(st) {
  if (!st || !st.isStoryPlayoff || st._poRecorded) return;
  st._poRecorded = true;
  if (state.tournament) state.tournament.storyNextMatchPrepBonus = null;
  const sr = state.storyRun;
  const po = sr?.playoffs;
  const t = state.tournament;
  if (!sr || !po) return;

  const userTeamDisp = typeof getActiveTeamName === "function" ? getActiveTeamName() : "Dream Team";
  const rawPlayerStats = Object.values(st.pitch?.stats?.playerStats || {});
  const gkSavesFallback = Number(st.pitch?.stats?.userSaves) || 0;
  st.storyPlayerRatings = rawPlayerStats.map((ps) => ({
    id: ps.id, name: ps.name, sprite: ps.sprite || getPlayerFormSprite(ps, ps.role || "MF"),
    role: ps.role || "MF", teamId: "story_user", teamName: userTeamDisp, isUser: true,
    goals: ps.goals || 0, assists: ps.assists || 0,
    saves: (ps.role || "MF") === "GK" ? Math.max(ps.saves || 0, gkSavesFallback) : (ps.saves || 0),
    rating: computePlayerMatchRating({
      role: ps.role || "MF", goals: ps.goals || 0, assists: ps.assists || 0,
      passesOk: ps.passesOk || 0, passesTry: ps.passesTry || 0,
      dribblesOk: ps.dribblesOk || 0, steals: ps.steals || 0, blocks: ps.blocks || 0,
      saves: (ps.role || "MF") === "GK" ? Math.max(ps.saves || 0, gkSavesFallback) : (ps.saves || 0),
      teamGF: st.userScore || 0, teamGA: st.oppScore || 0
    })
  })).sort((a, b) => b.rating - a.rating);
  tickStoryInjuriesAfterMatch(st);
  updateStoryRivalryAfterMatch(st, sr);
  if (sr) {
    sr.weeklyPlan = null;
    sr.weeklyPlanCycleKey = null;
  }
  if (typeof isStoryBetaMode === "function" && isStoryBetaMode() && typeof applyStoryBetaMatchFinances === "function") {
    applyStoryBetaMatchFinances(st, sr);
  }

  if (st.playoffRoundIdx === 0) {
    (po.semis || []).forEach((m) => {
      if (m.a?.isUser || m.b?.isUser) {
        const userIsA = Boolean(m.a?.isUser);
        m.scoreA = userIsA ? (st.userScore || 0) : (st.oppScore || 0);
        m.scoreB = userIsA ? (st.oppScore || 0) : (st.userScore || 0);
        m.played = true;
        m.winner = st.won
          ? (userIsA ? { ...m.a, name: userTeamDisp } : { ...m.b, name: userTeamDisp })
          : (userIsA ? { ...m.b } : { ...m.a });
      } else {
        simulateCupAiTie(sr, m);
      }
    });
    const w0 = po.semis?.[0]?.winner;
    const w1 = po.semis?.[1]?.winner;
    if (w0 && w1) {
      po.final = { tieId: "po_final", a: { ...w0 }, b: { ...w1 }, played: false, scoreA: 0, scoreB: 0, winner: null };
      po.roundIdx = 1;
      if (st.won && t) {
        const oppRef = w0.isUser ? w1 : w0;
        const oppFull = findFullStoryClubById(sr, oppRef?.id) || oppRef;
        t.stages.push(createTournamentStage({
          stageName: "Playoff de Acesso · Final Única",
          oppTeam: oppFull,
          competition: "PLAYOFF",
          ovrBoost: 0,
          oppBuffPct: 0,
          oppLevel: Math.round(oppFull?.players?.[0]?.level || 5),
          isStoryPlayoff: true,
          allowDraw: false,
          playoffRoundIdx: 1
        }));
        return;
      }
      simulateCupAiTie(sr, po.final);
      po.winner = po.final.winner;
    }
    po.active = false;
    sr.phase = "SERIE_A_DONE";
  } else {
    if (po.final) {
      const userIsA = Boolean(po.final.a?.isUser);
      po.final.scoreA = userIsA ? (st.userScore || 0) : (st.oppScore || 0);
      po.final.scoreB = userIsA ? (st.oppScore || 0) : (st.userScore || 0);
      po.final.played = true;
      po.final.winner = st.won
        ? (userIsA ? { ...po.final.a, name: userTeamDisp } : { ...po.final.b, name: userTeamDisp })
        : (userIsA ? { ...po.final.b } : { ...po.final.a });
      po.winner = po.final.winner;
    }
    po.active = false;
    sr.phase = "SERIE_A_DONE";
  }
}

function buildStoryPlayoffBracketHTML(sr = state.storyRun) {
  const po = sr?.playoffs;
  if (!po) return `<div class="story-empty-stats">Playoffs de Acesso (3º-6º da Série B) iniciam ao término das 9 rodadas.</div>`;
  const userDisp = typeof getActiveTeamName === "function" ? getActiveTeamName() : "Seu Clube";
  const renderTie = (m) => {
    if (!m) return "";
    const aName = m.a?.isUser ? userDisp : (m.a?.name || "A definir");
    const bName = m.b?.isUser ? userDisp : (m.b?.name || "A definir");
    return `
      <div class="scb-match ${(m.a?.isUser || m.b?.isUser) ? "is-user" : ""}">
        <div class="scb-row ${m.winner?.id === m.a?.id ? "is-win" : ""}"><span>${escapeHtml(aName)}</span><strong>${m.played ? m.scoreA : "—"}</strong></div>
        <div class="scb-row ${m.winner?.id === m.b?.id ? "is-win" : ""}"><span>${escapeHtml(bName)}</span><strong>${m.played ? m.scoreB : "—"}</strong></div>
      </div>
    `;
  };
  return `
    <div class="story-cup-wrap">
      <div class="story-zone-legend">
        <span><strong>Playoffs de Acesso à Série A (3º-6º da Série B)</strong></span>
        ${po.winner ? `<span>🎟️ Promovido: <strong>${escapeHtml(po.winner.isUser ? userDisp : po.winner.name)}</strong></span>` : ""}
      </div>
      <div class="story-cup-bracket">
        <div class="scb-col"><div class="scb-col-head">Semifinais</div>${(po.semis || []).map(renderTie).join("")}</div>
        <div class="scb-col"><div class="scb-col-head">Final (Acesso)</div>${renderTie(po.final) || `<div class="scb-empty">Aguardando Semifinais</div>`}</div>
      </div>
    </div>
  `;
}

// ============================================================================
// CENTRO DE TREINO DO TÉCNICO ENTRE JOGOS (SEM COMBOS / COM CALENDÁRIO REAL)
// ============================================================================
function getStoryShopItemIcon(itemDef) {
  if (!itemDef) return (typeof UI === "object" && UI?.itemShoesLegend) || "";
  if (itemDef.iconKey && typeof UI === "object" && UI && UI[itemDef.iconKey]) {
    return UI[itemDef.iconKey];
  }
  return (typeof UI === "object" && UI?.itemShoesLegend) || "";
}

const STORY_MGR_EQUIPMENT = [
  // Chuteiras & Travas (slot: boots)
  { id: "shoes_legend", slot: "boots", title: "Chuteiras Lendárias", desc: "+1 FOR e +2 VEL permanentes + bônus de impacto em chutes (SH)", roles: ["FW", "MF"], stats: { for: 1, vel: 2 }, iconKey: "itemShoesLegend" },
  { id: "shoes_thunder", slot: "boots", title: "Chuteiras do Trovão", desc: "+2 VEL e +1 TEC permanentes + bônus de drible em campo (OF)", roles: ["FW", "MF", "DF"], stats: { tec: 1, vel: 2 }, iconKey: "itemShoesThunder" },
  { id: "spike_block", slot: "boots", title: "Travas de Bloqueio", desc: "+2 DEF e +1 FIS permanentes + bônus em desarmes e bloqueios (DF)", roles: ["DF"], stats: { def: 2, fis: 1 }, iconKey: "itemSpikeBlock" },
  { id: "shoes_fire_striker", slot: "boots", title: "Chuteiras Chama Escarlate", desc: "+2 FOR e +1 VEL permanentes + forte impacto em chutes (SH)", roles: ["FW", "MF"], stats: { for: 2, vel: 1 }, iconKey: "itemShoesFire" },
  { id: "shoes_wind_phantom", slot: "boots", title: "Chuteiras Vento Fantasma", desc: "+3 VEL permanentes + bônus em dribles (OF) e -8% desgaste em campo", roles: ["FW", "MF", "DF"], stats: { vel: 3 }, iconKey: "itemShoesWind" },
  { id: "shoes_royal_maestro", slot: "boots", title: "Chuteiras Maestro Imperial", desc: "+2 TEC e +1 FOR permanentes + -10% chance de interceptação nos passes", roles: ["MF", "FW"], stats: { tec: 2, for: 1 }, iconKey: "itemShoesRoyal" },
  // Luvas de Goleiro (slot: gloves)
  { id: "glove_legend", slot: "gloves", title: "Luvas Lendárias", desc: "+2 DEF e +1 FIS permanentes + bônus de defesa sob as traves (GK)", roles: ["GK"], stats: { def: 2, fis: 1 }, iconKey: "itemGloveLegend" },
  { id: "raimon_keeper_gloves", slot: "gloves", title: "Luvas Torre de Aço", desc: "+2 DEF e +1 FIS permanentes + 15% menos desgaste de fôlego no gol", roles: ["GK"], stats: { def: 2, fis: 1 }, iconKey: "itemGloveRaimon" },
  { id: "glove_god_hand", slot: "gloves", title: "Luvas Mão Celestial", desc: "+3 DEF permanentes + alto poder de defesa contra chutes especiais (GK)", roles: ["GK"], stats: { def: 3 }, iconKey: "itemGloveGodHand" },
  { id: "glove_iron_wall", slot: "gloves", title: "Luvas Muralha de Titânio", desc: "+1 DEF e +2 FIS permanentes + 18% menos desgaste de fôlego no gol", roles: ["GK"], stats: { def: 1, fis: 2 }, iconKey: "itemGloveIronWall" },
  { id: "glove_flame_guard", slot: "gloves", title: "Luvas Punho Flamejante", desc: "+2 DEF e +1 FOR permanentes + bônus de defesa (GK) e -8% custo de técnicas", roles: ["GK"], stats: { def: 2, for: 1 }, iconKey: "itemGloveFlame" },
  // Capas / Mantos (slot: cape)
  { id: "cape_imperial", slot: "cape", title: "Capa da Academia Imperial", desc: "+2 TEC e +1 VEL permanentes + -14% interceptação nos passes e bônus em dribles", roles: ["MF", "FW", "DF"], stats: { tec: 2, vel: 1 }, iconKey: "itemCapeImperial" },
  { id: "cape_zeus", slot: "cape", title: "Manto Dourado de Zeus", desc: "+2 FOR e +1 TEC permanentes + bônus em chutes (SH) e dribles (OF)", roles: ["FW", "MF"], stats: { for: 2, tec: 1 }, iconKey: "itemCapeZeus" },
  { id: "cape_shadow_guardian", slot: "cape", title: "Capa da Muralha Sombria", desc: "+2 DEF e +1 FIS permanentes + bônus em bloqueios/defesas e -8% desgaste", roles: ["DF", "GK"], stats: { def: 2, fis: 1 }, iconKey: "itemCapeShadow" },
  // Cabeça (slot: head)
  { id: "tactical_visor", slot: "head", title: "Óculos Táticos", desc: "+2 TEC e +1 DEF permanentes + -16% interceptação nos passes", roles: ["MF", "DF"], stats: { tec: 2, def: 1 }, iconKey: "itemGogglesTactical" },
  { id: "headband_fire_spirit", slot: "head", title: "Faixa do Espírito Inazuma", desc: "+1 DEF e +2 FIS permanentes + -10% gasto de fôlego na partida", roles: ["GK", "DF", "MF", "FW"], stats: { def: 1, fis: 2 }, iconKey: "itemHeadbandFire" },
  // Braçadeira / Munhequeira (slot: armband)
  { id: "captain_armband", slot: "armband", title: "Braçadeira do Líder", desc: "+1 TEC/+2 FIS permanentes e +2% Entrosamento do elenco", roles: ["GK", "DF", "MF", "FW"], stats: { tec: 1, fis: 2 }, chemBonus: 2, iconKey: "captain" },
  { id: "wristband_gale", slot: "armband", title: "Munhequeira do Furacão", desc: "+2 TEC e +1 VEL permanentes + bônus de agilidade em dribles (OF)", roles: ["FW", "MF", "DF"], stats: { tec: 2, vel: 1 }, iconKey: "itemWristbandGale" },
  // Acessórios (slot: accessory)
  { id: "keshin_charm", slot: "accessory", title: "Amuleto da Incorporação", desc: "+1 FOR/+1 TEC/+1 FIS + -20% custo e +45% despertar de Incorporação", roles: ["GK", "DF", "MF", "FW"], stats: { for: 1, tec: 1, fis: 1 }, iconKey: "keshinCoin" },
  { id: "pendant_stamina_core", slot: "accessory", title: "Pingente Fôlego Inabalável", desc: "+2 FIS e +1 VEL permanentes + -12% gasto de energia em campo", roles: ["GK", "DF", "MF", "FW"], stats: { fis: 2, vel: 1 }, iconKey: "itemPendantLightning" },
  { id: "misanga_friend", slot: "accessory", title: "Pulseira da Amizade", desc: "+1 TEC/+1 VEL/+1 FIS permanentes e +3% Entrosamento do elenco", roles: ["GK", "DF", "MF", "FW"], stats: { tec: 1, vel: 1, fis: 1 }, chemBonus: 3, iconKey: "itemMisangaFriend" }
];

const STORY_MGR_TECH_MANUALS = [
  { id: "manual_move_fire_tornado", kind: "TECH_MANUAL", slot: "manual", moveCat: "SH", teachMove: "Furacão de Fogo", title: "Manual: Furacão de Fogo", desc: "Ensina a técnica de chute 【Furacão de Fogo】 + +1 FOR permanente", roles: ["FW", "MF"], stats: { for: 1 }, iconKey: "moveSH" },
  { id: "manual_move_eternal_blizzard", kind: "TECH_MANUAL", slot: "manual", moveCat: "SH", teachMove: "Vendaval Eterno", title: "Manual: Vendaval Eterno", desc: "Ensina a técnica de chute 【Vendaval Eterno】 + +1 VEL permanente", roles: ["FW", "MF"], stats: { vel: 1 }, iconKey: "moveSH" },
  { id: "manual_move_astro_break", kind: "TECH_MANUAL", slot: "manual", moveCat: "SH", teachMove: "Chute Astro", title: "Manual: Chute Astro", desc: "Ensina a técnica de chute 【Chute Astro】 + +1 FOR permanente", roles: ["FW", "MF"], stats: { for: 1 }, iconKey: "moveSH" },
  { id: "manual_move_emperor_penguin_2", kind: "TECH_MANUAL", slot: "manual", moveCat: "SH", teachMove: "Pinguins Imperiais Nº 2", title: "Manual: Pinguins Imperiais Nº 2", desc: "Ensina a técnica de chute 【Pinguins Imperiais Nº 2】 + +1 TEC permanente", roles: ["FW", "MF"], stats: { tec: 1 }, iconKey: "moveSH" },
  { id: "manual_move_illusion_ball", kind: "TECH_MANUAL", slot: "manual", moveCat: "OF", teachMove: "Bola Ilusão", title: "Manual: Bola Ilusão", desc: "Ensina a técnica de drible 【Bola Ilusão】 + +1 TEC permanente", roles: ["MF", "FW"], stats: { tec: 1 }, iconKey: "moveOF" },
  { id: "manual_move_heavens_time", kind: "TECH_MANUAL", slot: "manual", moveCat: "OF", teachMove: "Tempo Celestial (Heaven's Time)", title: "Manual: Tempo Celestial", desc: "Ensina a técnica de drible 【Tempo Celestial (Heaven's Time)】 + +1 TEC permanente", roles: ["MF", "FW"], stats: { tec: 1 }, iconKey: "moveOF" },
  { id: "manual_move_wind_god_dance", kind: "TECH_MANUAL", slot: "manual", moveCat: "OF", teachMove: "Dança do Deus do Vento", title: "Manual: Dança do Deus do Vento", desc: "Ensina a técnica de drible 【Dança do Deus do Vento】 + +1 VEL permanente", roles: ["MF", "DF", "FW"], stats: { vel: 1 }, iconKey: "moveOF" },
  { id: "manual_move_the_wall", kind: "TECH_MANUAL", slot: "manual", moveCat: "DF", teachMove: "O Muro (The Wall)", title: "Manual: O Muro", desc: "Ensina a técnica defensiva 【O Muro (The Wall)】 + +1 DEF permanente", roles: ["DF", "MF"], stats: { def: 1 }, iconKey: "moveDF" },
  { id: "manual_move_spinning_cut", kind: "TECH_MANUAL", slot: "manual", moveCat: "DF", teachMove: "Corte Giratório", title: "Manual: Corte Giratório", desc: "Ensina a técnica defensiva 【Corte Giratório】 + +1 DEF permanente", roles: ["DF", "MF"], stats: { def: 1 }, iconKey: "moveDF" },
  { id: "manual_move_ice_ground", kind: "TECH_MANUAL", slot: "manual", moveCat: "DF", teachMove: "Chão de Gelo", title: "Manual: Chão de Gelo", desc: "Ensina a técnica defensiva 【Chão de Gelo】 + +1 TEC permanente", roles: ["DF", "MF"], stats: { tec: 1 }, iconKey: "moveDF" },
  { id: "manual_move_god_hand", kind: "TECH_MANUAL", slot: "manual", moveCat: "GK", teachMove: "Mão Fantasma (God Hand)", title: "Manual: Mão Fantasma", desc: "Ensina a técnica de goleiro 【Mão Fantasma (God Hand)】 + +1 DEF permanente", roles: ["GK"], stats: { def: 1 }, iconKey: "moveGK" },
  { id: "manual_move_majin_hand", kind: "TECH_MANUAL", slot: "manual", moveCat: "GK", teachMove: "Mão Demoníaca (Majin The Hand)", title: "Manual: Mão Demoníaca", desc: "Ensina a técnica de goleiro 【Mão Demoníaca (Majin The Hand)】 + +1 FIS permanente", roles: ["GK"], stats: { fis: 1 }, iconKey: "moveGK" }
];

function findStoryShopItemById(itemId) {
  if (!itemId) return null;
  return STORY_MGR_EQUIPMENT.find((x) => x.id === itemId)
    || STORY_MGR_TECH_MANUALS.find((x) => x.id === itemId)
    || null;
}

function getStoryRoutineMoveCatRole(cat) {
  return cat === "SH" ? "FW" : cat === "OF" ? "MF" : cat === "DF" ? "DF" : "GK";
}

function getStoryDefaultMoveCatForRole(role) {
  return role === "GK" ? "GK" : role === "DF" ? "DF" : role === "MF" ? "OF" : "SH";
}

function ensureStoryDailyRoutine(sr = state.storyRun) {
  if (!sr || typeof sr !== "object") return null;
  if (!sr.dailyRoutine || typeof sr.dailyRoutine !== "object") {
    sr.dailyRoutine = {};
  }
  const rt = sr.dailyRoutine;
  if (!["geral", "for", "tec", "def", "vel", "fis", "all", "attack", "midfield", "defense", "gk"].includes(rt.teamFocus)) rt.teamFocus = "geral";
  if (!["light", "normal", "heavy"].includes(rt.teamIntensity)) rt.teamIntensity = "normal";
  if (!Array.isArray(rt.secretSlots)) rt.secretSlots = [];
  if (!rt.coopTraining || typeof rt.coopTraining !== "object") rt.coopTraining = { playerRefs: [], moveCat: "SH", active: false };
  if (!Array.isArray(rt.coopTraining.playerRefs)) rt.coopTraining.playerRefs = [];
  if (!["SH", "OF", "DF", "GK"].includes(rt.coopTraining.moveCat)) rt.coopTraining.moveCat = "SH";
  if (typeof rt.coopTraining.active !== "boolean") rt.coopTraining.active = false;
  if (!Array.isArray(rt.physioRefs)) rt.physioRefs = [];

  if (!sr.trainingProgress || typeof sr.trainingProgress !== "object") {
    sr.trainingProgress = { keshin: {}, move: {}, coop: {} };
  }
  if (!sr.trainingProgress.keshin || typeof sr.trainingProgress.keshin !== "object") sr.trainingProgress.keshin = {};
  if (!sr.trainingProgress.move || typeof sr.trainingProgress.move !== "object") sr.trainingProgress.move = {};
  if (!sr.trainingProgress.coop || typeof sr.trainingProgress.coop !== "object") sr.trainingProgress.coop = {};

  const validSet = new Set(getAllStoryRosterEntries(sr).map((e) => e.refKey));
  const usedInSecret = new Set();
  const cleanSecret = [];
  let keshinUsed = 0;
  let moveUsed = 0;
  rt.secretSlots.forEach((sl) => {
    if (!sl || !sl.playerRef || !validSet.has(sl.playerRef) || usedInSecret.has(sl.playerRef) || cleanSecret.length >= 3) return;
    const resolved = resolveStoryRosterRef(sl.playerRef, sr);
    const kind = ["keshin", "move", "stat"].includes(sl.kind) ? sl.kind : (resolved?.player?.keshin ? "move" : "keshin");
    if (kind === "keshin") {
      if (keshinUsed >= 1 || resolved?.player?.keshin) return;
      keshinUsed++;
    } else if (kind === "move") {
      if (moveUsed >= 2) return;
      moveUsed++;
    }
    const moveCat = ["SH", "OF", "DF", "GK"].includes(sl.moveCat) ? sl.moveCat : getStoryDefaultMoveCatForRole(resolved?.role);
    usedInSecret.add(sl.playerRef);
    cleanSecret.push({ playerRef: sl.playerRef, kind, moveCat });
  });
  rt.secretSlots = cleanSecret;

  const usedInCoop = new Set();
  const cleanCoop = [];
  rt.coopTraining.playerRefs.forEach((ref) => {
    if (!ref || !validSet.has(ref) || usedInSecret.has(ref) || usedInCoop.has(ref) || cleanCoop.length >= 3) return;
    usedInCoop.add(ref);
    cleanCoop.push(ref);
  });
  rt.coopTraining.playerRefs = cleanCoop;
  if (cleanCoop.length < 2) rt.coopTraining.active = false;

  const usedPhysio = new Set();
  const cleanPhysio = [];
  rt.physioRefs.forEach((ref) => {
    if (!ref || !validSet.has(ref) || usedInSecret.has(ref) || usedInCoop.has(ref) || usedPhysio.has(ref) || cleanPhysio.length >= 2) return;
    usedPhysio.add(ref);
    cleanPhysio.push(ref);
  });
  rt.physioRefs = cleanPhysio;

  return rt;
}

function buildStoryShopPromoOffer(sr = state.storyRun) {
  const roster = getAllStoryRosterEntries(sr);
  const ownedCounts = new Map();
  roster.forEach((e) => {
    (e.player?.equippedItems || []).forEach((it) => {
      if (it?.id) ownedCounts.set(it.id, (ownedCounts.get(it.id) || 0) + 1);
    });
  });

  const canAnyoneEquip = (itemDef) => {
    if (roster.length === 0) return true;
    return roster.some((e) => {
      if (!e?.player) return false;
      return typeof canPlayerEquipItem === "function" ? canPlayerEquipItem(e.player, itemDef).ok : true;
    });
  };

  const wearablePool = shuffleStoryCopy(
    STORY_MGR_EQUIPMENT.map((x) => ({ ...x, roles: [...x.roles], stats: { ...(x.stats || {}) } }))
  ).sort((a, b) => {
    const aEq = canAnyoneEquip(a) ? 0 : 1;
    const bEq = canAnyoneEquip(b) ? 0 : 1;
    if (aEq !== bEq) return aEq - bEq;
    return (ownedCounts.get(a.id) || 0) - (ownedCounts.get(b.id) || 0);
  });

  const pickedWearables = [];
  const usedSlots = new Set();
  for (const item of wearablePool) {
    if (pickedWearables.length >= 3) break;
    const sl = typeof getEquipmentItemSlot === "function" ? getEquipmentItemSlot(item) : (item.slot || "accessory");
    if (usedSlots.has(sl)) continue;
    usedSlots.add(sl);
    pickedWearables.push(item);
  }
  if (pickedWearables.length < 3) {
    for (const item of wearablePool) {
      if (pickedWearables.length >= 3) break;
      if (pickedWearables.some((p) => p.id === item.id)) continue;
      pickedWearables.push(item);
    }
  }

  const manualPool = shuffleStoryCopy(
    STORY_MGR_TECH_MANUALS.map((x) => ({ ...x, roles: [...x.roles], stats: { ...(x.stats || {}) } }))
  );
  const canRoleLearnManual = (m) => {
    if (roster.length === 0) return true;
    return roster.some((e) => {
      if (!e?.player || !m.roles.includes(e.role)) return false;
      return typeof playerAlreadyKnowsMove === "function" ? !playerAlreadyKnowsMove(e.player, m.teachMove) : true;
    });
  };
  const pickedManual = manualPool.find(canRoleLearnManual)
    || manualPool.find(canAnyoneEquip)
    || manualPool[0]
    || null;

  return {
    items: [...pickedWearables, ...(pickedManual ? [pickedManual] : [])],
    claimed: false,
    claimedBy: null,
    claimedItemTitle: null
  };
}

function applyStoryEquipmentItem(player, itemDef) {
  if (!player || !itemDef) return false;
  const def = findStoryShopItemById(itemDef.id) || itemDef;
  const check = typeof canPlayerEquipItem === "function" ? canPlayerEquipItem(player, def) : { ok: true };
  if (!check.ok) return false;

  if (def.kind === "TECH_MANUAL" || def.teachMove) {
    const cat = ["SH", "OF", "DF", "GK"].includes(def.moveCat) ? def.moveCat : "SH";
    if (def.teachMove) {
      if (typeof learnPlayerMove === "function") {
        learnPlayerMove(player, def.teachMove, cat, { source: "shop", role: player.pos, front: true });
      } else {
        if (!player.moves) player.moves = { SH: [], OF: [], DF: [], GK: [] };
        if (!Array.isArray(player.moves[cat])) player.moves[cat] = [];
        player.moves[cat].unshift(def.teachMove);
        if (!player.hissatsu) player.hissatsu = def.teachMove;
      }
    }
    if (def.stats && typeof applyStoryTargetedAttrGain === "function") {
      applyStoryTargetedAttrGain(player, def.stats, { direct: true });
    }
    return true;
  }

  if (!Array.isArray(player.equippedItems)) player.equippedItems = [];
  const slot = typeof getEquipmentItemSlot === "function" ? getEquipmentItemSlot(def) : (def.slot || "accessory");
  player.equippedItems.push({
    id: def.id,
    title: def.title,
    slot,
    icon: getStoryShopItemIcon(def)
  });

  if (def.stats && typeof applyStoryTargetedAttrGain === "function") {
    applyStoryTargetedAttrGain(player, def.stats, { direct: true });
  } else if (def.id === "shoes_legend") {
    applyStoryTargetedAttrGain(player, { for: 1, vel: 2 }, { direct: true });
  } else if (def.id === "shoes_thunder") {
    applyStoryTargetedAttrGain(player, { tec: 1, vel: 2 }, { direct: true });
  } else if (def.id === "tactical_visor") {
    applyStoryTargetedAttrGain(player, { tec: 2, def: 1 }, { direct: true });
  } else if (def.id === "spike_block" || def.id === "glove_legend" || def.id === "raimon_keeper_gloves") {
    applyStoryTargetedAttrGain(player, { def: 2, fis: 1 }, { direct: true });
  } else if (def.id === "captain_armband") {
    applyStoryTargetedAttrGain(player, { tec: 1, fis: 2 }, { direct: true });
  } else {
    applyStoryTargetedAttrGain(player, { for: 1, tec: 1, fis: 1 }, { direct: true });
  }

  if (def.chemBonus && state.tournament?.prepBonuses) {
    state.tournament.prepBonuses.chem = Math.min(25, (state.tournament.prepBonuses.chem || 0) + Number(def.chemBonus));
  }
  return true;
}

function pickStoryMoveForCategory(player, cat = "SH", role = "MF") {
  if (!player) return null;
  if (!player.moves) player.moves = { SH: [], OF: [], DF: [], GK: [] };
  const safeCat = ["SH", "OF", "DF", "GK"].includes(cat) ? cat : getStoryDefaultMoveCatForRole(role);
  const catArr = Array.isArray(player.moves[safeCat]) ? player.moves[safeCat] : (player.moves[safeCat] = []);
  const normKey = typeof normalizeTechKey === "function" ? normalizeTechKey : (s) => String(s || "").trim().toLowerCase();
  const ownLow = new Set(catArr.map((m) => normKey(m)));
  if (Array.isArray(player.knownMoves)) {
    player.knownMoves.forEach((km) => {
      if (km && km.cat === safeCat && km.move) ownLow.add(normKey(km.move));
    });
  }

  if (Array.isArray(player.canonicalMoveTree)) {
    const node = player.canonicalMoveTree.find((n) => n && !n.unlocked && n.cat === safeCat && !ownLow.has(normKey(n.move)));
    if (node) {
      node.unlocked = true;
      if (typeof learnPlayerMove === "function") {
        learnPlayerMove(player, node.move, safeCat, { source: "training", role, front: true });
      } else {
        catArr.unshift(node.move);
      }
      return { move: node.move, cat: safeCat, isCanonical: true };
    }
  }

  const targetRole = getStoryRoutineMoveCatRole(safeCat);
  const elem = ["Fogo", "Vento", "Floresta", "Montanha"].includes(player.element) ? player.element : "Vento";
  const supByRole = typeof SECRET_SUPREME_MOVES === "object" && SECRET_SUPREME_MOVES ? SECRET_SUPREME_MOVES[targetRole] : null;
  const elemPool = supByRole?.[elem] || [];
  const rolePool = supByRole ? Object.values(supByRole).flat() : [];
  const usedSecret = new Set(Array.isArray(state.tournament?._usedSecretMoves) ? state.tournament._usedSecretMoves : []);

  let chosen = elemPool.find((m) => !usedSecret.has(m) && !ownLow.has(normKey(m)))
    || rolePool.find((m) => !usedSecret.has(m) && !ownLow.has(normKey(m)))
    || rolePool.find((m) => !ownLow.has(normKey(m)));

  if (!chosen) {
    const lvPool = typeof LEVEL_UP_LEARN_POOLS === "object" && LEVEL_UP_LEARN_POOLS ? (LEVEL_UP_LEARN_POOLS[safeCat] || []) : [];
    chosen = lvPool.find((m) => !ownLow.has(normKey(m))) || `Técnica Secreta ${safeCat} (${elem})`;
  }
  if (typeof learnPlayerMove === "function") {
    learnPlayerMove(player, chosen, safeCat, { source: "training", role, front: true });
  } else if (!catArr.some((m) => normKey(m) === normKey(chosen))) {
    catArr.unshift(chosen);
  }
  if (state.tournament) {
    if (!Array.isArray(state.tournament._usedSecretMoves)) state.tournament._usedSecretMoves = [];
    if (!state.tournament._usedSecretMoves.includes(chosen)) state.tournament._usedSecretMoves.push(chosen);
  }
  return { move: chosen, cat: safeCat, isCanonical: false };
}

function getStoryCoopProgressKey(entries, moveCat = "SH") {
  const ids = (entries || [])
    .map((e) => String(e?.player?.id || e?.player?.name || ""))
    .filter(Boolean)
    .sort();
  return `${ids.join("|")}:${moveCat}`;
}

function estimateStoryCoopSuccessChance(entries, t = state.tournament) {
  if (!Array.isArray(entries) || entries.length < 2) {
    return { chance: 0.35, pct: 35, avgCond: 100, linkCount: 0 };
  }
  let condSum = 0;
  entries.forEach((e) => {
    condSum += typeof getPlayerCondition === "function" ? getPlayerCondition(e.player) : 100;
  });
  const avgCond = condSum / entries.length;
  let pairCount = 0;
  let affSum = 0;
  let linkCount = 0;
  for (let i = 0; i < entries.length; i++) {
    for (let j = i + 1; j < entries.length; j++) {
      const a = entries[i].player;
      const b = entries[j].player;
      pairCount++;
      const ent = typeof getPairAffinityEntry === "function" ? getPairAffinityEntry(a, b, t) : { points: 0 };
      affSum += Number(ent?.points) || 0;
      if (typeof hasFriendshipLinkBetween === "function" && hasFriendshipLinkBetween(a, b)) linkCount += 1;
      else if (a.teamId && a.teamId === b.teamId) linkCount += 0.5;
    }
  }
  const avgAff = pairCount > 0 ? affSum / pairCount : 0;
  const raw = 0.38 + (avgCond - 55) * 0.0045 + Math.min(0.24, linkCount * 0.1) + Math.min(0.18, avgAff * 0.004);
  const chance = Math.max(0.22, Math.min(0.86, raw));
  return {
    chance,
    pct: Math.round(chance * 100),
    avgCond: Math.round(avgCond),
    linkCount
  };
}

function canSpendStoryDayAction(mgr, cost = 1) {
  if (!mgr) return true;
  const left = typeof mgr.actionsLeft === "number" ? mgr.actionsLeft : (mgr.maxActions || 3);
  return left >= cost;
}

function getStoryTimeOfDayFromActions(actionsLeft) {
  const n = typeof actionsLeft === "number" ? actionsLeft : 3;
  if (n >= 3) return "morning";
  if (n === 2) return "sunset";
  return "night";
}

function buildStoryTimeOfDaySvg(period = "morning") {
  if (period === "sunset") {
    return `<svg class="ie-tod-svg is-sunset" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17h18" stroke="#fb923c" stroke-width="2" stroke-linecap="round"/><path d="M5 17a7 7 0 0 1 14 0z" fill="#fb923c"/><path d="M12 4v3M5.6 7.6l2.1 2.1M18.4 7.6l-2.1 2.1" stroke="#fdba74" stroke-width="1.8" stroke-linecap="round"/></svg>`;
  }
  if (period === "night") {
    return `<svg class="ie-tod-svg is-night" viewBox="0 0 24 24" aria-hidden="true"><path d="M19.5 14.5A8 8 0 0 1 9.5 4.5a7 7 0 1 0 10 10z" fill="#93c5fd"/><circle cx="17" cy="6" r="1.2" fill="#e0f2fe"/><circle cx="14.2" cy="9.2" r="0.8" fill="#bae6fd"/></svg>`;
  }
  return `<svg class="ie-tod-svg is-morning" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.8" fill="#facc15"/><path d="M12 2.5v2.6M12 18.9v2.6M2.5 12h2.6M18.9 12h2.6M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M18.7 5.3l-1.8 1.8M7.1 16.9l-1.8 1.8" stroke="#fde047" stroke-width="1.8" stroke-linecap="round"/></svg>`;
}

function consumeStoryDayAction(mgr, cost = 1) {
  if (!mgr) return true;
  if (typeof mgr.maxActions !== "number" || mgr.maxActions < 3) mgr.maxActions = 3;
  if (typeof mgr.actionsLeft !== "number") mgr.actionsLeft = mgr.maxActions;
  if (mgr.actionsLeft < cost) return false;
  const before = mgr.actionsLeft;
  mgr.actionsLeft = Math.max(0, before - cost);
  mgr.pendingActionCutscene = { from: before, to: mgr.actionsLeft, max: mgr.maxActions || 3 };
  return true;
}

function ensureStoryManagerDayState(t = state.tournament, sr = state.storyRun) {
  if (!t?.prep || !sr) return null;
  ensureStoryDailyRoutine(sr);
  if (!t.prep.storyMgr || typeof t.prep.storyMgr !== "object") {
    const nextStage = t.stages?.[t.prep.nextStageIdx ?? t.stageIndex ?? 0];
    const targetAbs = getStoryStageTargetAbsDay(nextStage, sr);
    t.prep.storyMgr = {
      dayMatchTargetAbs: targetAbs,
      actionsLeft: 3,
      maxActions: 3,
      activeLoc: null,
      subLoc: null,
      activePickSlot: null,
      pickMode: null,
      targetPlayerRef: null,
      secretEditSlotIdx: null,
      secretTempPlayerRef: null,
      shopSelectedItemId: null,
      shopOffer: buildStoryShopPromoOffer(sr),
      scrim5v5DoneToday: false,
      freeAgent5v5DoneThisCycle: false,
      friendlyDoneThisCycle: false,
      hibikiUsedThisCycle: false,
      hibikiPickedRefs: [],
      inabikariMoveCat: "SH",
      inabikariMoveCats: ["SH", "OF"],
      tacticChemGranted: false,
      encounterDone: false,
      encounterData: null,
      lastDayReport: null,
      lastActionResult: null,
      lastResultMsg: null,
      trainsDoneToday: 0,
      lastTrainReport: null,
      betaAgendaLeft: 3,
      betaAgendaMax: 3,
      log: []
    };
  } else {
    const m = t.prep.storyMgr;
    if (!m.shopOffer || !Array.isArray(m.shopOffer.items) || (!m.shopOffer.claimed && m.shopOffer.items.length < 4)) m.shopOffer = buildStoryShopPromoOffer(sr);
    if (m.activeLoc === undefined) m.activeLoc = null;
    if (m.subLoc === undefined) m.subLoc = null;
    if (m.activePickSlot === undefined) m.activePickSlot = null;
    if (typeof m.friendlyDoneThisCycle !== "boolean") m.friendlyDoneThisCycle = false;
    if (typeof m.betaAgendaLeft !== "number") m.betaAgendaLeft = 3;
    if (typeof m.betaAgendaMax !== "number") m.betaAgendaMax = 3;
    if (typeof m.maxActions !== "number" || m.maxActions < 3) m.maxActions = 3;
    if (typeof m.actionsLeft !== "number") m.actionsLeft = m.maxActions;
    if (typeof m.trainsDoneToday !== "number") m.trainsDoneToday = 0;
    if (m.lastTrainReport === undefined) m.lastTrainReport = null;
    if (!Array.isArray(m.hibikiPickedRefs)) m.hibikiPickedRefs = [];
    if (!Array.isArray(m.inabikariMoveCats) || m.inabikariMoveCats.length < 2) {
      const def0 = ["SH", "OF", "DF", "GK"].includes(m.inabikariMoveCat) ? m.inabikariMoveCat : "SH";
      m.inabikariMoveCats = [m.inabikariMoveCats?.[0] || def0, m.inabikariMoveCats?.[1] || (def0 === "OF" ? "SH" : "OF")];
    }
  }
  return t.prep.storyMgr;
}

function isStoryManagerMatchDay(t = state.tournament, sr = state.storyRun) {
  if (!t?.prep) return true;
  if (t.prep.restUsedThisRound) return true;
  if (!sr) return Boolean(t.prep.restUsedThisRound);
  const mgr = ensureStoryManagerDayState(t, sr);
  const curAbs = getStoryCurrentCalendarDay(sr);
  const targetAbs = mgr?.dayMatchTargetAbs || curAbs;
  if (curAbs >= targetAbs) {
    t.prep.restUsedThisRound = true;
    return true;
  }
  return false;
}

function getAllStoryRosterEntries(sr = state.storyRun) {
  const slots = typeof getSlots === "function" ? getSlots() : [];
  const entries = [];
  slots.forEach((sl) => {
    const p = state.squad?.[sl.id];
    if (p) entries.push({ refKey: `slot:${sl.id}`, isBench: false, slotId: sl.id, benchIdx: -1, role: sl.role, player: p });
  });
  (sr?.bench || []).forEach((bp, idx) => {
    if (bp) entries.push({ refKey: `bench:${idx}`, isBench: true, slotId: null, benchIdx: idx, role: bp.pos || "MF", player: bp });
  });
  return entries;
}

function resolveStoryRosterRef(refKey, sr = state.storyRun) {
  if (!refKey) return null;
  return getAllStoryRosterEntries(sr).find((e) => e.refKey === refKey) || null;
}

function getStoryPlayerActivityLock(refKey, targetActivity, sr = state.storyRun) {
  const rt = ensureStoryDailyRoutine(sr);
  const entry = resolveStoryRosterRef(refKey, sr);
  if (!rt || !refKey || !entry) return { locked: false, bucket: null, reason: "" };

  const secSlot = (rt.secretSlots || []).find((s) => s && s.playerRef === refKey);
  if (secSlot) {
    if (secSlot.kind === "keshin" && targetActivity !== "keshin") {
      return { locked: true, bucket: "keshin", reason: "Alocado em Incorporação (Inabikari)" };
    }
    if (secSlot.kind === "move" && targetActivity !== "move") {
      return { locked: true, bucket: "move", reason: `Alocado em Técnica ${secSlot.moveCat || "SH"} (Inabikari)` };
    }
  }
  if ((rt.coopTraining?.playerRefs || []).includes(refKey) && targetActivity !== "coop") {
    return {
      locked: true,
      bucket: "coop",
      reason: rt.coopTraining.active
        ? `Em treino conjunto ativo (${rt.coopTraining?.moveCat || "SH"}) · cancele na Conjunta`
        : `Alocado em Conjunta (${rt.coopTraining?.moveCat || "SH"})`
    };
  }
  if ((rt.physioRefs || []).includes(refKey) && targetActivity !== "physio") {
    return { locked: true, bucket: "physio", reason: "Alocado em Fisioterapia & DM" };
  }
  if (targetActivity === "keshin" && entry.player?.keshin) {
    return { locked: true, bucket: "has_keshin", reason: `Já despertou ${entry.player.keshin.name}` };
  }
  if (["keshin", "move", "coop"].includes(targetActivity) && entry.player?.injury && Number(entry.player.injury.gamesLeft) > 0) {
    return { locked: true, bucket: "injured", reason: `Lesionado (${entry.player.injury.gamesLeft}J DM) · envie à Fisio` };
  }
  return { locked: false, bucket: null, reason: "" };
}

function assignPlayerToRoutineBucket(sr, refKey, bucket) {
  const rt = ensureStoryDailyRoutine(sr);
  if (!rt || !refKey) return;
  if (bucket !== "secret") {
    rt.secretSlots = rt.secretSlots.filter((s) => s.playerRef !== refKey);
  }
  if (bucket !== "coop") {
    rt.coopTraining.playerRefs = rt.coopTraining.playerRefs.filter((r) => r !== refKey);
  }
  if (bucket !== "physio") {
    rt.physioRefs = rt.physioRefs.filter((r) => r !== refKey);
  }
}

function analyzeStoryOpponentPlayStyle(oppTeam, stageIdx = 0) {
  if (!oppTeam) return null;
  const evolved = typeof getEvolvedOpponentRoster === "function" ? getEvolvedOpponentRoster(oppTeam, stageIdx) : null;
  const roster = evolved?.players || oppTeam.players || [];
  if (!roster.length) return null;
  const sums = { for: 0, tec: 0, vel: 0, def: 0, fis: 0, gkDef: 0 };
  let star = null;
  let bestOvr = -1;
  let keshinStar = null;
  roster.forEach((p) => {
    const ovr = Number(p.ovr || p.baseOvr || 75);
    const role = p.pos || "MF";
    const attrs = typeof calcPlayerAttributes === "function" ? calcPlayerAttributes(p, role, p.level || 1) : { for: 75, tec: 75, vel: 75, def: 75, fis: 75 };
    sums.for += attrs.for || 75;
    sums.tec += attrs.tec || 75;
    sums.vel += attrs.vel || 75;
    sums.def += attrs.def || 75;
    sums.fis += attrs.fis || 75;
    if (role === "GK") sums.gkDef = Math.max(sums.gkDef, attrs.def || 75);
    if (ovr > bestOvr && role !== "GK") {
      bestOvr = ovr;
      star = p;
    }
    if (p.keshin && !keshinStar) keshinStar = p;
  });
  const n = roster.length;
  const avg = {
    for: Math.round(sums.for / n),
    tec: Math.round(sums.tec / n),
    vel: Math.round(sums.vel / n),
    def: Math.round(sums.def / n),
    gk: Math.round(sums.gkDef || sums.def / n)
  };
  let styleKey = "BALANCED";
  let styleDesc = `jogo equilibrado e disciplinado`;
  let counterStat = "tec";
  let counterPatch = { intensity: "medium", style: "possession" };
  let patchLabel = "Esforço Médio · Posse de Bola";
  if (avg.vel >= avg.for + 3 && avg.vel >= avg.def + 3) {
    styleKey = "SPEED";
    styleDesc = `contra-ataque em alta velocidade pelas pontas (VEL média ${avg.vel})`;
    counterStat = "vel";
    counterPatch = { intensity: "low", lane: "wings", style: "vertical" };
    patchLabel = "Esforço Baixo · Pontas · Vertical";
  } else if (avg.for >= avg.def + 3) {
    styleKey = "POWER_SHOT";
    styleDesc = `chutes pesados de média distância e pressão física (FOR média ${avg.for})`;
    counterStat = "def";
    counterPatch = { intensity: "high", posture: "balanced", markRival: true };
    patchLabel = "Esforço Alto · Postura Equilibrada · Marcar 10";
  } else if (avg.def >= avg.for + 3 || avg.gk >= 88) {
    styleKey = "WALL";
    styleDesc = `retranca compacta e defesa pesada na área (DEF média ${avg.def})`;
    counterStat = "tec";
    counterPatch = { posture: "offensive", style: "possession" };
    patchLabel = "Postura Avançada · Posse de Bola";
  } else if (avg.tec >= avg.for + 2) {
    styleKey = "TECH";
    styleDesc = `troca de passes rápida pelo meio-campo (TEC média ${avg.tec})`;
    counterStat = "def";
    counterPatch = { intensity: "high", style: "vertical" };
    patchLabel = "Esforço Alto · Jogo Vertical";
  }
  const starMove = star && typeof getPrimaryMoveForRole === "function" ? getPrimaryMoveForRole(star, star.pos || "FW") : (star?.hissatsu || "jogada de assinatura");
  return {
    oppName: oppTeam.name || "Rival",
    oppId: oppTeam.id || "",
    styleKey,
    styleDesc,
    counterStat,
    counterPatch,
    patchLabel,
    starName: star?.name || oppTeam.name,
    starMove,
    keshinHolder: keshinStar ? `${keshinStar.name} (${keshinStar.keshin.name})` : null
  };
}

function getStoryChatVoiceTone(player) {
  const pers = typeof resolveInazumaPersona === "function" && player ? resolveInazumaPersona(player) : null;
  return pers?.voice || "CAPTAIN_FIRE";
}

function interpolateStoryLine(tpl, vars = {}) {
  return String(tpl || "").replace(/\{([a-zA-Z0-9_]+)\}/g, (_, k) => (vars[k] !== undefined && vars[k] !== null ? String(vars[k]) : ""));
}

function pickFreshStoryTemplate(sr, bankKey, list, vars = {}) {
  const arr = Array.isArray(list) ? list.filter(Boolean) : [];
  if (arr.length === 0) return "";
  if (sr && !Array.isArray(sr._usedStoryLineKeys)) sr._usedStoryLineKeys = [];
  if (sr && !Array.isArray(sr._usedStoryTexts)) sr._usedStoryTexts = [];
  if (sr && (!sr._lastBankChoice || typeof sr._lastBankChoice !== "object")) sr._lastBankChoice = {};
  const items = arr.map((it, i) => (typeof it === "object" && it.k ? it : { k: `${bankKey}:${i}`, txt: it }));
  const usedList = sr ? sr._usedStoryLineKeys : [];
  const usedSet = new Set(usedList);
  const usedTxtSet = new Set(sr ? sr._usedStoryTexts : []);
  const lastKey = sr ? sr._lastBankChoice[bankKey] : null;
  let avail = items.filter((it) => !usedSet.has(it.k) && !usedTxtSet.has(interpolateStoryLine(it.txt, vars)) && (items.length <= 1 || it.k !== lastKey));
  if (avail.length === 0) {
    avail = items.filter((it) => !usedSet.has(it.k) && (items.length <= 1 || it.k !== lastKey));
  }
  if (avail.length === 0) {
    if (sr) sr._usedStoryLineKeys = usedList.filter((k) => !String(k).startsWith(`${bankKey}:`) && !String(k).startsWith(`${bankKey}_`));
    avail = items.filter((it) => items.length <= 1 || it.k !== lastKey);
    if (avail.length === 0) avail = [items[0]];
  }
  const chosen = avail[Math.floor(Math.random() * avail.length)];
  const rendered = interpolateStoryLine(chosen.txt, vars);
  if (sr) {
    sr._lastBankChoice[bankKey] = chosen.k;
    sr._usedStoryLineKeys.push(chosen.k);
    if (sr._usedStoryLineKeys.length > 180) sr._usedStoryLineKeys = sr._usedStoryLineKeys.slice(-180);
    sr._usedStoryTexts.push(rendered);
    if (sr._usedStoryTexts.length > 80) sr._usedStoryTexts = sr._usedStoryTexts.slice(-80);
  }
  return rendered;
}

function pickFreshStoryPersonaLine(sr, bankKey, entry, voiceMap, vars = {}) {
  const voice = getStoryChatVoiceTone(entry?.player);
  const specific = (Array.isArray(voiceMap?.[voice]) ? voiceMap[voice] : (voiceMap?.[voice] ? [voiceMap[voice]] : []))
    .map((txt, i) => ({ k: `${bankKey}_${voice}:${i}`, txt }));
  const def = (Array.isArray(voiceMap?.DEFAULT) ? voiceMap.DEFAULT : (voiceMap?.DEFAULT ? [voiceMap.DEFAULT] : []))
    .map((txt, i) => ({ k: `${bankKey}_DEF:${i}`, txt }));
  const useSpecific = specific.length > 0 && (def.length === 0 || Math.random() < 0.85);
  const pool = useSpecific ? specific : (def.length > 0 ? def : Object.values(voiceMap || {}).flat().map((txt, i) => ({ k: `${bankKey}_ANY:${i}`, txt })));
  const raw = pickFreshStoryTemplate(sr, bankKey, pool, vars);
  return typeof humanizeInaZapText === "function" ? humanizeInaZapText(raw, entry?.player || null) : raw;
}

function formatStoryVoiceLine(entry, variants) {
  const voice = getStoryChatVoiceTone(entry?.player);
  const picked = Array.isArray(variants[voice])
    ? variants[voice][Math.floor(Math.random() * variants[voice].length)]
    : (variants[voice] || variants.DEFAULT || Object.values(variants)[0] || "");
  return typeof humanizeInaZapText === "function" ? humanizeInaZapText(picked, entry?.player || null) : picked;
}

function getStoryNarrativeContextVars(t, sr, extra = {}) {
  const team = typeof getActiveTeamName === "function" ? getActiveTeamName() : "Nosso Clube";
  const div = typeof getStoryActiveDivisionLabel === "function" ? getStoryActiveDivisionLabel(sr) : "Liga";
  const nextStageIdx = t?.prep?.nextStageIdx ?? t?.stageIndex ?? 0;
  const nextStage = t?.stages?.[nextStageIdx];
  const oppTeam = nextStage?.oppTeam || null;
  const opp = oppTeam?.name || "o adversário";
  const stage = nextStage?.stageName || div;
  const rank = sr?.league && typeof getUserStoryRank === "function" ? getUserStoryRank(sr.league) : 4;
  let rankLine = `disputando ${stage}`;
  if (nextStage?.isStoryCup) rankLine = nextStage?.cupPhase === "GROUPS" ? "na fase de grupos da Copa Inazuma" : "no mata-mata da Copa Inazuma";
  else if (nextStage?.isStoryCwc) rankLine = "contra a elite do Mundial de Clubes";
  else if (nextStage?.isStoryPlayoff) rankLine = "valendo acesso na decisão de Playoff";
  else if (rank === 1) rankLine = `defendendo a liderança da ${div}`;
  else if (rank <= 2) rankLine = `na cola do topo na ${div}`;
  else if (rank >= 7) rankLine = `precisando reagir na tabela da ${div}`;
  else rankLine = `em meio à briga direta na ${div}`;
  const riv = oppTeam?.id ? sr?.rivalries?.[oppTeam.id] : null;
  const lastScoreNote = riv && riv.meetings > 0 && riv.lastScore ? ` (no último encontro deu ${riv.lastScore})` : "";
  const rolePtMap = { GK: "goleiro", DF: "zagueiro", MF: "meia", FW: "atacante" };
  const elemFlavorMap = {
    Fogo: "chama pura",
    Vento: "rajada cortante",
    Floresta: "técnica cirúrgica",
    Montanha: "peso de rocha"
  };
  const heroP = extra.heroEntry?.player;
  return {
    team,
    div,
    opp,
    stage,
    rankLine,
    lastScoreNote,
    hero: heroP?.name || "craque",
    posPt: rolePtMap[extra.heroEntry?.role || heroP?.pos || "MF"] || "jogador",
    elemFlavor: elemFlavorMap[heroP?.element || "Vento"] || "energia pura",
    ally: extra.allyEntry?.player?.name || "companheiro",
    ally2: extra.ally2Entry?.player?.name || "parceiro",
    ...extra
  };
}

function buildStoryEventChatObj({ t, sr, idSuffix, category, categoryLabel, categoryIcon, badgeClass, title, oppName, speakers, lines, choices, ctx = {}, noCoopLearn = false }) {
  const prep = t?.prep;
  if (!prep) return null;
  if (!Array.isArray(prep.teamChats)) prep.teamChats = [];
  const baseMin = 600 + ((getStoryCurrentCalendarDay(sr) % 6) * 85) + prep.teamChats.length * 19;
  const participants = [];
  const participantPlayers = [];
  const selectedIds = [];
  const usedKeys = new Set();
  speakers.forEach((sp) => {
    const p = sp?.player;
    if (!p) return;
    const k = String(p.id || p.name);
    if (usedKeys.has(k)) return;
    usedKeys.add(k);
    if (sp.slotId && !selectedIds.includes(sp.slotId) && (!sp.isBench || /bench|fatigue|bnc_|fat_/i.test(String(idSuffix || "")))) {
      selectedIds.push(sp.slotId);
    }
    const spRole = sp.role || p.pos || "MF";
    const slotArg = { id: sp.isBench ? null : (sp.slotId || null), role: spRole };
    const baseActor = typeof buildChatActorProfile === "function"
      ? buildChatActorProfile(slotArg, p, t)
      : {
          slotId: slotArg.id,
          id: p.id,
          name: p.name,
          fullName: p.fullName || "",
          role: spRole,
          element: p.element || "Vento",
          sprite: typeof getPlayerFormSprite === "function" ? getPlayerFormSprite(p, spRole) : ""
        };
    participantPlayers.push(p);
    participants.push({
      ...baseActor,
      slotId: sp.isBench ? null : (sp.slotId || null),
      role: spRole,
      pos: p.pos || spRole,
      roleLabel: sp.isBench ? `RES · ${sp.role}` : sp.role,
      sprite: typeof getPlayerFormSprite === "function" ? getPlayerFormSprite(p, spRole) : (baseActor.sprite || "")
    });
  });
  if (participants.length < 2) return null;
  // Garante ao menos 2 titulares no selectedIds para aplicar efeitos individuais caso só 1 titular + 1 reserva falem
  if (selectedIds.length < 2) {
    getAllStoryRosterEntries(sr).filter((e) => !e.isBench).forEach((e) => {
      if (selectedIds.length < 2 && e.slotId && !selectedIds.includes(e.slotId)) selectedIds.push(e.slotId);
    });
  }

  let prevLineIdx = -1;
  const msgs = lines.map((ln, idx) => {
    const rawIdx = Math.max(0, Number(ln.senderIdx) || 0);
    let pIdx = rawIdx % participants.length;
    if (pIdx === prevLineIdx && participants.length > 1) {
      pIdx = (pIdx + 1) % participants.length;
    }
    prevLineIdx = pIdx;
    const part = participants[pIdx];
    const cleanTxt = typeof humanizeInaZapText === "function" ? humanizeInaZapText(ln.text, participantPlayers[pIdx] || null) : ln.text;
    return {
      senderIdx: pIdx,
      speakerRole: "PLAYER",
      speakerName: part.name,
      speakerSprite: part.sprite,
      roleTag: part.roleLabel,
      tone: ln.tone || "calm",
      time: typeof formatPreseasonChatTime === "function" ? formatPreseasonChatTime(baseMin, idx) : "14:10",
      text: cleanTxt
    };
  });

  const cleanChoices = (choices || []).map((c) => {
    let prevReactIdx = -1;
    return {
      ...c,
      customEffects: c.customEffects ? { explicitEffects: true, ...c.customEffects } : c.customEffects,
      approachTag: c.approachTag || c.hint || "Orientar",
      coachLine: typeof humanizeInaZapText === "function" ? humanizeInaZapText(c.coachLine, null) : c.coachLine,
      reactions: (c.reactions || []).map((r) => {
        const rawIdx = Math.max(0, Number(r.senderIdx) || 0);
        let pIdx = rawIdx % participants.length;
        if (pIdx === prevReactIdx && participants.length > 1) {
          pIdx = (pIdx + 1) % participants.length;
        }
        prevReactIdx = pIdx;
        const part = participants[pIdx];
        return {
          senderIdx: pIdx,
          speakerRole: "PLAYER",
          speakerName: part.name,
          speakerSprite: part.sprite,
          roleTag: part.roleLabel,
          tone: r.tone || "fire",
          text: typeof humanizeInaZapText === "function" ? humanizeInaZapText(r.text, participantPlayers[pIdx] || null) : r.text
        };
      })
    };
  });

  if (typeof attachDynamicEmojiReactions === "function") {
    attachDynamicEmojiReactions(msgs, participants, category || "RESENHA", "GOOD", 0);
  }

  const chatObj = {
    id: `story_ev_${idSuffix || Date.now()}_${Math.floor(Math.random() * 10000)}`,
    isStoryEvent: true,
    templateId: idSuffix || category,
    category: category || "RESENHA",
    categoryLabel: categoryLabel || "Centro Técnico",
    categoryIcon: categoryIcon || "⚡",
    badgeClass: badgeClass || "cat-banter",
    title,
    oppName: oppName || "Liga Inazuma",
    ctx,
    baseTimeMin: baseMin,
    coreCount: Math.min(3, participants.length),
    participants,
    selectedIds,
    messages: msgs,
    choices: cleanChoices,
    resolved: false,
    chosenIdx: null,
    outcomeQuality: null,
    outcomeSummary: "",
    learnedCoop: null,
    grantedBuff: null,
    foundItem: null,
    appliedConfigChanges: [],
    noCoopLearn: Boolean(noCoopLearn)
  };

  prep.teamChats.push(chatObj);
  if (!prep.activeChatId) prep.activeChatId = chatObj.id;
  if (!Array.isArray(sr._recentStoryChatKinds)) sr._recentStoryChatKinds = [];
  sr._recentStoryChatKinds.push(String(idSuffix || category));
  if (sr._recentStoryChatKinds.length > 12) sr._recentStoryChatKinds = sr._recentStoryChatKinds.slice(-12);
  return chatObj;
}

function pickStoryDistinctAllies(entries, excludeRefKeys = [], count = 2, preferRoles = []) {
  const ex = new Set(excludeRefKeys);
  const avail = entries.filter((e) => e?.player && !ex.has(e.refKey));
  avail.sort((a, b) => {
    const aPref = preferRoles.includes(a.role) ? 0 : 1;
    const bPref = preferRoles.includes(b.role) ? 0 : 1;
    if (aPref !== bPref) return aPref - bPref;
    return (!a.isBench ? 0 : 1) - (!b.isBench ? 0 : 1);
  });
  const picked = [];
  // Embaralha levemente entre os elegíveis mantendo preferidos na frente
  const pool = [...avail.filter((e) => preferRoles.includes(e.role)), ...shuffleStoryCopy(avail.filter((e) => !preferRoles.includes(e.role)))];
  for (const cand of pool) {
    if (picked.length >= count) break;
    if (!picked.some((x) => x.refKey === cand.refKey)) picked.push(cand);
  }
  return picked;
}

function spawnStoryScrimInaZapEvent(t, sr, mgr, scrim) {
  if (!t?.prep || !sr || !scrim) return null;
  const unread = (t.prep.teamChats || []).filter((c) => c && !c.resolved).length;
  if (unread >= 3) return null;
  const allEntries = getAllStoryRosterEntries(sr);
  const mvpEntry = allEntries.find((e) => e.player?.name === scrim.mvpName) || allEntries[0];
  const allies = pickStoryDistinctAllies(allEntries, [mvpEntry?.refKey], 2);
  if (!mvpEntry || allies.length < 1) return null;
  if (typeof addPairAffinityPoints === "function") {
    const scrimStarters = allEntries.filter((e) => !e.isBench).slice(0, 5);
    for (let i = 0; i < scrimStarters.length; i++) {
      for (let j = i + 1; j < scrimStarters.length; j++) {
        addPairAffinityPoints(scrimStarters[i].player, scrimStarters[j].player, 4, null, t);
      }
    }
  }
  const speakers = [mvpEntry, ...allies];
  const benchMates = allEntries.filter((e) => e.isBench);
  const vars = getStoryNarrativeContextVars(t, sr, {
    heroEntry: mvpEntry,
    allyEntry: allies[0],
    ally2Entry: allies[1],
    score: `${scrim.scoreA}×${scrim.scoreB}`
  });
  const title = pickFreshStoryTemplate(sr, "scrim_title", [
    `Resenha do 5×5 · {score}`,
    `Pós-Coletivo: {hero} em alta`,
    `Clima após o {score} no Campinho`,
    `Faísca no Campinho ({score})`,
    `Coletivo pegado no CT de {team}`
  ], vars);
  const opener = pickFreshStoryPersonaLine(sr, "scrim_open", mvpEntry, {
    COLD_ACE: [
      `Coletivo {score} serviu pra calibrar o pé. Quando o jogo vale, esse detalhe decide.`,
      `No 5×5 de hoje ({score}) ninguém tirou o pé. É nesse nível que se ganha de {opp}.`
    ],
    REBEL_TROLL: [
      `Esse 5×5 ({score}) teve mais dividida que final de campeonato kkk quero ver segurar assim.`,
      `Dei trabalho no campinho hoje ({score}), hein? Quem pagou o lanche depois?`
    ],
    CAPTAIN_FIRE: [
      `Saímos encharcados do 5×5 ({score})! Que entrega absurda do elenco {rankLine}!`,
      `Esse coletivo de {score} mostrou que cada um aqui quer espaço pra jogar contra {opp}!`
    ],
    DEFAULT: [
      `Coletivo pesado no Campinho ({score})! Deu pra testar tabelas novas na marra.`,
      `O 5×5 de hoje acabou {score}, mas o ritmo de disputa parecia jogo oficial contra {opp}.`
    ]
  }, vars);
  const allyLine = pickFreshStoryPersonaLine(sr, "scrim_ally", allies[0], {
    REBEL_TROLL: [
      `{hero} voou hoje kkk quero ver repetir isso valendo contra {opp}!`,
      `Se {hero} continuar nessa pilha, o vestiário de {opp} vai suar frio.`
    ],
    COLD_ACE: [
      `{hero} resolveu nos centímetros no 5×5. Mantendo essa frieza, o time engrena.`,
      `Gostei da cobertura no 5×5, especialmente com {hero} puxando o ritmo.`
    ],
    TACTICIAN: [
      `O encaixe posicional no 1-2-1-1 com {hero} gerou vantagem limpa no meio.`,
      `Deu pra ver que nossa saída no 5×5 fica muito mais rápida quando {hero} recebe livre.`
    ],
    STOIC_WALL: [
      `Atrás a linha fechou bem duro no 5×5, e {hero} castigou nas sobras.`,
      `Treino forte assim prepara a defesa pra pressão real de {opp}.`
    ],
    DEFAULT: [
      `{hero} brilhou demais hoje no campinho! A confiança do grupo deu um salto!`,
      `Esse {score} teve cara de decisão, {hero} puxou o nível de todo mundo pra cima.`
    ]
  }, vars);
  const thirdLine = speakers[2] ? pickFreshStoryTemplate(sr, "scrim_third", [
    `Professor, depois dessa pegada no 5×5, seguimos forçando ou seguramos a perna?`,
    `Com o time pilhado assim, qual a prioridade até encarar {opp}?`,
    `{ally} e {hero} quase saíram na mão pela bola do último gol kkk tá bom demais o clima!`
  ], vars) : null;

  return buildStoryEventChatObj({
    t,
    sr,
    idSuffix: `scrim_${sr.calendarDay || 1}_${Math.floor(Math.random() * 999)}`,
    category: "RESENHA",
    categoryLabel: "Resenha 5×5",
    categoryIcon: "⚽",
    badgeClass: "cat-banter",
    title,
    oppName: vars.opp,
    speakers,
    lines: [
      { senderIdx: 0, tone: "fire", text: opener },
      { senderIdx: 1, tone: "happy", text: allyLine },
      ...(thirdLine ? [{ senderIdx: 2, tone: "calm", text: thirdLine }] : [])
    ],
    choices: [
      {
        label: "Manter ritmo alto nos treinos!",
        hint: "+22 XP para o grupo e +12 Sintonia",
        quality: "GREAT",
        coachLine: pickFreshStoryTemplate(sr, "scrim_c1", [
          `Gostei da entrega no 5×5! Transformem essa fome em evolução até pegar {opp}.`,
          `Quem treina nessa intensidade não treme em jogo grande. Sigam firme!`
        ], vars),
        customEffects: { xpAmt: 22, affPts: 12, pwrDelta: 0 },
        reactions: [
          { senderIdx: 0, tone: "fire", text: pickFreshStoryTemplate(sr, "scrim_r1", ["Fechado, professor! Vamos pra cima!", "Assim que o grupo fica imbatível!"], vars) }
        ]
      },
      {
        label: "Soltar a musculatura e recuperar fôlego",
        hint: "+9% Fôlego individual nos participantes",
        quality: "GOOD",
        coachLine: pickFreshStoryTemplate(sr, "scrim_c2", [
          `Ótimo coletivo! Agora cuidem da recuperação pra ninguém chegar pesado contra {opp}.`,
          `Valeu a entrega, mas quero todo mundo de perna leve no dia do jogo.`
        ], vars),
        customEffects: { condDelta: 9, fatigueDelta: -8, affPts: 10, pwrDelta: 0, ...(benchMates[0] ? { benchIdx: benchMates[0].benchIdx, benchXp: 25 } : {}) },
        reactions: [
          { senderIdx: 0, tone: "calm", text: pickFreshStoryTemplate(sr, "scrim_r2", ["Boa gestão, professor. Perna leve rende o dobro.", "Beleza, vamos alongar e descansar certo."], vars) }
        ]
      }
    ]
  });
}

function spawnStoryDailyInaZapEvents(t, sr, rep, opts = {}) {
  if (!t?.prep || !sr || !rep) return [];
  const mgr = ensureStoryManagerDayState(t, sr);
  const rt = ensureStoryDailyRoutine(sr);
  const allEntries = getAllStoryRosterEntries(sr);
  const starters = allEntries.filter((e) => !e.isBench);
  const benchList = allEntries.filter((e) => e.isBench);
  if (starters.length < 2) return [];

  if (!Array.isArray(mgr.firedChatKindsThisCycle)) mgr.firedChatKindsThisCycle = [];
  const firedCycle = new Set(mgr.firedChatKindsThisCycle);
  const recent = new Set(Array.isArray(sr._recentStoryChatKinds) ? sr._recentStoryChatKinds.slice(-4) : []);
  const curChats = Array.isArray(t.prep.teamChats) ? t.prep.teamChats : [];
  let unread = curChats.filter((c) => c && !c.resolved).length;

  const nextStageIdx = t.prep?.nextStageIdx ?? t.stageIndex ?? 0;
  const nextStage = t.stages?.[nextStageIdx];
  const oppTeam = nextStage?.oppTeam || null;
  const spawned = [];

  const markFired = (kindTag) => {
    mgr.firedChatKindsThisCycle.push(kindTag);
    firedCycle.add(kindTag);
  };

  // 1) Marco Real: Incorporação (Keshin) despertada hoje!
  const keshDone = (rep.secretOutcomes || []).find((o) => o.kind === "keshin" && o.status === "CONCLUIDO" && o.keshinName);
  if (keshDone && unread < 5) {
    const hero = allEntries.find((e) => e.refKey === keshDone.playerRef || e.player.name === keshDone.name) || starters[0];
    const allies = pickStoryDistinctAllies(allEntries, [hero.refKey], 2, ["MF", "FW"]);
    if (allies.length >= 1) {
      const vars = getStoryNarrativeContextVars(t, sr, {
        heroEntry: hero,
        allyEntry: allies[0],
        ally2Entry: allies[1],
        keshin: keshDone.keshinName
      });
      const ch = buildStoryEventChatObj({
        t,
        sr,
        idSuffix: `keshin_${hero.player.id || "p"}_${rep.toAbs}`,
        noCoopLearn: true,
        category: "INCORPORACAO",
        categoryLabel: "Incorporação Desperta",
        categoryIcon: "⚡",
        badgeClass: "cat-tech",
        title: pickFreshStoryTemplate(sr, "kesh_title", [
          `Despertar de 【{keshin}】!`,
          `{hero} invocou 【{keshin}】!`,
          `Aura nova no clube: 【{keshin}】`,
          `Incorporação: {hero} × 【{keshin}】`,
          `O Inabikari tremeu: 【{keshin}】!`
        ], vars),
        oppName: vars.opp,
        speakers: [hero, ...allies],
        lines: [
          {
            senderIdx: 0,
            tone: "fire",
            text: pickFreshStoryPersonaLine(sr, "kesh_open", hero, {
              COLD_ACE: [
                `Finalmente silenciei a dúvida no Inabikari. 【{keshin}】 atendeu ao meu comando.`,
                `A pressão do treino quebrou a última barreira, 【{keshin}】 agora é arma real para {rankLine}.`,
                `Disciplina diária deu resultado. 【{keshin}】 está pronta para o próximo duelo.`
              ],
              DIVINE_PRIDE: [
                `Contemplem: minha essência se materializou como 【{keshin}】. O palco de {div} ficou pequeno.`,
                `Não foi sorte. 【{keshin}】 despertou porque recusei me contentar com o comum.`,
                `O brilho de 【{keshin}】 é apenas o reflexo natural do que eu vim fazer aqui.`
              ],
              REBEL_TROLL: [
                `Mano... achei que era miragem, mas saiu logo 【{keshin}】 das minhas costas kkk`,
                `Se o pessoal de {opp} pensou que já tinha visto tudo, espera eu soltar 【{keshin}】!`,
                `Desbloqueei 【{keshin}】 sem nem avisar o professor kkk agora vai ficar feio pro rival!`
              ],
              STOIC_WALL: [
                `Aguentei cada série pesada no Inabikari até erguer 【{keshin}】 para proteger o time.`,
                `Agora quando o jogo apertar na {div}, 【{keshin}】 segura a linha com força total.`,
                `Nenhuma bola atravessa a defesa quando 【{keshin}】 entra em campo.`
              ],
              DEFAULT: [
                `Galera... senti minha {elemFlavor} explodir no Inabikari! Consegui despertar 【{keshin}】!`,
                `Depois de dias no limite, 【{keshin}】 respondeu! Tamo muito mais forte para enfrentar {opp}{lastScoreNote}!`,
                `Não tô nem acreditando ainda... 【{keshin}】 apareceu diante de mim no treino!!`,
                `Valeu por acreditarem em mim até aqui! Agora temos 【{keshin}】 do nosso lado!`
              ]
            }, vars)
          },
          {
            senderIdx: 1,
            tone: "shocked",
            text: pickFreshStoryPersonaLine(sr, "kesh_ally", allies[0], {
              DIVINE_PRIDE: [
                `Majestoso! Com 【{keshin}】 no nosso lado, até o favorito de {div} vai hesitar.`,
                `Essa presença de 【{keshin}】 eleva o patamar inteiro de {team}.`
              ],
              COLD_ACE: [
                `Aura absurda, {hero}. Quero ver a linha defensiva de {opp} tentar brecar 【{keshin}】.`,
                `Você ganhou outro peso em campo com 【{keshin}】. Vou aproveitar o espaço que isso abre.`
              ],
              REBEL_TROLL: [
                `Eitaaa!! Puxou logo 【{keshin}】?! O próximo marcador vai pedir pra sair kkk`,
                `Olha o tamanho dessa incorporação! Tá doido, {hero}, apelou bonito!`
              ],
              TACTICIAN: [
                `Com 【{keshin}】 atraindo marcação dupla, nossas linhas livres vão multiplicar contra {opp}.`,
                `Mudou o tabuleiro inteiro para {stage}: {hero} com 【{keshin}】 muda nosso plano tático.`
              ],
              DEFAULT: [
                `Incrível, {hero}!! O brilho de 【{keshin}】 sacudiu o centro de treino inteiro!`,
                `Caramba, ver 【{keshin}】 nascer ao vivo deu até arrepio no vestiário!`,
                `Com 【{keshin}】 em campo, ninguém segura mais a nossa equipe!`,
                `Que momento histórico pro clube, {hero}! Parabéns demais!`
              ]
            }, vars)
          },
          ...(allies[1] ? [{
            senderIdx: 2,
            tone: "happy",
            text: pickFreshStoryTemplate(sr, "kesh_third", [
              `Professor, vamos encaixar 【{keshin}】 nas jogadas de equipe ou soltar só nos momentos-chave?`,
              `{hero} tá voando baixo! Como ajustamos o time pra tirar o máximo de 【{keshin}】?`,
              `Só lembra de cuidar do fôlego quando chamar 【{keshin}】 contra {opp}!`
            ], vars)
          }] : [])
        ],
        choices: [
          {
            label: `Construir jogadas ao redor de ${vars.keshin}`,
            hint: "+2% Química · +20 Sintonia · +30 XP",
            quality: "GREAT",
            coachLine: pickFreshStoryTemplate(sr, "kesh_c1", [
              `Sincronizem a aproximação sempre que {hero} invocar 【{keshin}】 para ninguém marcar sozinho!`,
              `Vamos desenhar o ataque usando 【{keshin}】 como ímã contra {opp}!`
            ], vars),
            customEffects: { affPts: 20, chemDelta: 2, xpAmt: 30, pwrDelta: 0 },
            reactions: [{ senderIdx: 0, tone: "fire", text: pickFreshStoryTemplate(sr, "kesh_r1", [`Vamos mostrar a força de 【{keshin}】 contra {opp}!`, `Fechado! Quando eu invocar 【{keshin}】, já sabem onde aparecer.`], vars) }]
          },
          {
            label: "Dosar energia pra usar na hora decisiva",
            hint: "+12% Fôlego individual · -12 desgaste",
            quality: "GOOD",
            coachLine: pickFreshStoryTemplate(sr, "kesh_c2", [
              `Incorporação cobra caro do fôlego. Guardem 【{keshin}】 pros duelos que definem o placar!`,
              `Sem desespero: usem 【{keshin}】 com inteligência para não esvaziar antes dos 90 minutos.`
            ], vars),
            customEffects: { condDelta: 12, fatigueDelta: -12, affPts: 12, pwrDelta: 0 },
            reactions: [{ senderIdx: 0, tone: "calm", text: pickFreshStoryTemplate(sr, "kesh_r2", [`Certo, professor. Vou ativar no instante exato.`, `Anotado, precisão antes de força bruta.`], vars) }]
          },
          {
            label: "Treinar duelos diretos com a aura ligada",
            hint: "+18 XP FOR nos participantes · +22 XP",
            quality: "GREAT",
            coachLine: pickFreshStoryTemplate(sr, "kesh_c3", [
              `Testem a pressão física de 【{keshin}】 nos duelos hoje mesmo para entrar voando na {div}!`,
              `Quero ver vocês se acostumando ao impacto real de 【{keshin}】 antes de pegar {opp}!`
            ], vars),
            customEffects: { statXp: { stat: "for", xp: 18 }, xpAmt: 22, pwrDelta: 0 },
            reactions: [{ senderIdx: 1, tone: "fire", text: pickFreshStoryTemplate(sr, "kesh_r3", [`Bora testar esse impacto agora mesmo!`, `Quem encarar a gente nos duelos vai sentir o peso!`], vars) }]
          }
        ]
      });
      if (ch) { spawned.push(ch); unread++; }
    }
  }

  // 2) Marco Real: Nova Técnica Especial (Individual ou Conjunta) dominada hoje!
  const moveDone = (rep.secretOutcomes || []).find((o) => o.kind === "move" && o.status === "CONCLUIDO" && o.moveName);
  const coopDone = rep.coopOutcome && rep.coopOutcome.status === "CONCLUIDO" && rep.coopOutcome.moveName ? rep.coopOutcome : null;
  const doneItems = [];
  if (coopDone) doneItems.push({ isCoop: true, mvName: coopDone.moveName, mvCat: coopDone.cat, heroNames: coopDone.names });
  if (moveDone) doneItems.push({ isCoop: false, mvName: moveDone.moveName, mvCat: moveDone.cat || "SH", heroNames: [moveDone.name] });
  for (const dItem of doneItems) {
    if (unread >= 5 || spawned.length >= 2) break;
    const { isCoop, mvName, mvCat, heroNames } = dItem;
    const catLabelPt = { SH: "Chute", OF: "Drible", DF: "Bloqueio", GK: "Defesa" }[mvCat] || mvCat;
    const heroEntries = heroNames.map((nm) => allEntries.find((e) => e.player.name === nm)).filter(Boolean);
    const primary = heroEntries[0] || starters[0];
    const extraAllies = pickStoryDistinctAllies(allEntries, heroEntries.map((h) => h.refKey), Math.max(1, 3 - heroEntries.length));
    const speakers = [...heroEntries, ...extraAllies].slice(0, 3);
    if (speakers.length >= 2) {
      const vars = getStoryNarrativeContextVars(t, sr, {
        heroEntry: primary,
        allyEntry: speakers[1],
        ally2Entry: speakers[2],
        move: mvName,
        cat: catLabelPt
      });
      const openList = isCoop ? [
        `FECHOU!! Depois de muita sintonia errada, encaixamos 【{move}】 (${mvCat}) de primeira hoje!`,
        `A bola obedeceu ao milímetro! 【{move}】 (${mvCat}) tá pronta no repertório de {team}!`,
        `Valeu cada treino suado, 【{move}】 saiu limpa e letal contra qualquer linha de {opp}!`
      ] : mvCat === "GK" ? [
        `Podem mandar o chute que for! Fechei o reflexo de 【{move}】 debaixo das traves!`,
        `Com 【{move}】 dominada no gol, nenhum atacante de {opp} vai ter vida fácil{lastScoreNote}!`
      ] : mvCat === "DF" ? [
        `Corte seco, tempo perfeito, 【{move}】 tá travando tudo ali atrás!`,
        `Fechei o cadeado defensivo com 【{move}】 no Inabikari. Pode mandar o contra-ataque de {opp}!`
      ] : mvCat === "OF" ? [
        `Os marcadores nem viram a sombra da bola, aperfeiçoei 【{move}】 para quebrar linhas!`,
        `Ganhei um drible novo em 【{move}】! Vai ser lindo deixar a zaga de {opp} no chão.`
      ] : [
        `Consegui!! A finalização de 【{move}】 rasgou a rede do Inabikari hoje!`,
        `Depois de dezenas de repetições, 【{move}】 saiu com a curva e a força que eu queria!`,
        `O goleiro nem conseguiu reagir na simulação, 【{move}】 encaixou limpo!`,
        `Mais uma arma pro nosso ataque! Dominei 【{move}】 pra usar já contra {opp}!`,
        `Quando juntei minha {elemFlavor} no último passo, 【{move}】 explodiu bonito demais!`
      ];
      const ch = buildStoryEventChatObj({
        t,
        sr,
        idSuffix: `move_${isCoop ? "coop" : "ind"}_${rep.toAbs}`,
        noCoopLearn: true,
        category: "CRIAR_TECNICA",
        categoryLabel: isCoop ? "Técnica Conjunta" : `Super Técnica de ${vars.cat}`,
        categoryIcon: isCoop ? "🤝" : "🔥",
        badgeClass: "cat-tech",
        title: pickFreshStoryTemplate(sr, "mv_title", [
          `Dominada: 【{move}】 (${mvCat})!`,
          isCoop ? `Sincronia perfeita: 【{move}】!` : `{hero} aprendeu 【{move}】!`,
          `Nova arma de {cat}: 【{move}】`,
          `Arsenal reforçado: 【{move}】 pronta`
        ], vars),
        oppName: vars.opp,
        speakers,
        lines: [
          { senderIdx: 0, tone: "fire", text: pickFreshStoryTemplate(sr, isCoop ? "mv_open_coop" : `mv_open_${mvCat}`, openList, vars) },
          {
            senderIdx: 1,
            tone: "happy",
            text: pickFreshStoryPersonaLine(sr, "mv_ally", speakers[1], {
              COLD_ACE: [
                isCoop ? `Sincronia cirúrgica em 【{move}】. Quero ver {opp} ler essa tabela.` : `Bela execução, {hero}. 【{move}】 muda nossa força de {cat} para {stage}.`,
                `Técnica limpa, sem desperdício. 【{move}】 vai decidir lance grande.`
              ],
              CAPTAIN_FIRE: [
                `ISSOOO!! 【{move}】 tá na mão! {opp} nem imagina o que preparamos{lastScoreNote}!`,
                `É esse tipo de conquista que faz {team} crescer de verdade na {div}!`
              ],
              REBEL_TROLL: [
                `Olha o nível do golpe, 【{move}】 tá absurda demais kkk quero ver segurar!`,
                `Ficou apelão hein?! Só não gasta todo o fôlego no primeiro tempo!`
              ],
              TACTICIAN: [
                `Encaixando 【{move}】 no momento certo de {stage}, ganhamos vantagem imediata no duelo.`,
                `A variação que 【{move}】 traz pro setor muda o cálculo todo contra {opp}.`
              ],
              DEFAULT: [
                `Que golaço de evolução! 【{move}】 saiu limpa demais hoje!`,
                `Treinar duro no Inabikari compensa demais, 【{move}】 vai ser decisiva!`
              ]
            }, vars)
          },
          ...(speakers[2] ? [{
            senderIdx: 2,
            tone: "calm",
            text: pickFreshStoryTemplate(sr, "mv_third", [
              `Já tô anotando onde me posicionar pra dar apoio quando puxarem 【{move}】!`,
              `Professor, liberamos 【{move}】 de cara contra {opp} ou guardamos como carta na manga?`
            ], vars)
          }] : [])
        ],
        choices: [
          {
            label: `Lapidar 【${mvName}】 como trunfo contra ${vars.opp}`,
            hint: "+18 XP TEC · +2% Química",
            quality: "GREAT",
            coachLine: pickFreshStoryTemplate(sr, "mv_c1", [
              `Excelente! Vamos armar a jogada pro time abrir brecha e vocês cravarem 【{move}】 em {opp}!`,
              `Usem 【{move}】 com leitura de espaço, surpresa tática vence jogo duro!`
            ], vars),
            customEffects: { statXp: { stat: "tec", xp: 18 }, chemDelta: 2, pwrDelta: 0 },
            reactions: [{ senderIdx: 0, tone: "fire", text: pickFreshStoryTemplate(sr, "mv_r1", [`Pode contar com 【{move}】 quando o jogo apertar!`, `Contra {opp}, 【{move}】 vai deixar marca!`], vars) }]
          },
          {
            label: "Fortalecer sintonia e moral do grupo",
            hint: "+14 Sintonia · +22 XP",
            quality: "GREAT",
            coachLine: pickFreshStoryTemplate(sr, "mv_c2", [
              `Parabéns pelo empenho! Esse salto inspira o elenco todo para continuar brigando na {div}.`,
              `Ótima evolução! Aproveitem essa confiança para puxar o nível de quem ainda tá lapidando técnica.`
            ], vars),
            customEffects: { affPts: 14, xpAmt: 22, pwrDelta: 0 },
            reactions: [{ senderIdx: 1, tone: "happy", text: pickFreshStoryTemplate(sr, "mv_r2", [`Valeu, professor! O vestiário tá voando!`, `Ninguém segura {team} nessa pegada!`], vars) }]
          }
        ]
      });
      if (ch) { spawned.push(ch); unread++; }
    }
  }

  // Função auxiliar para eventos contextuais orgânicos (máximo 1 por dia, só se fizer sentido e sem poluir)
  const buildEligibleContextualChat = () => {
    const candidates = [];
    const daysToMatch = Math.max(0, (mgr.dayMatchTargetAbs || rep.toAbs) - rep.toAbs);

    // 0A) Ex-jogador contratado por clube rival!
    const unannouncedFormer = (Array.isArray(sr.formerPlayers) ? sr.formerPlayers : [])
      .find((fp) => fp && fp.signedByClubId && fp.signedByClubName && !fp.announcedSignChat);
    if (unannouncedFormer && !firedCycle.has("FORMER_SIGNED")) {
      candidates.push({
        weight: 6.5,
        kindKey: "FORMER_SIGNED",
        fn: () => {
          const fp = unannouncedFormer;
          const speakers = pickStoryDistinctAllies(starters, [], 2, ["FW", "MF"]);
          if (speakers.length < 2) return null;
          fp.announcedSignChat = true;
          markFired("FORMER_SIGNED");
          const mood = fp.mood || "COMPETITIVE";
          const clubName = fp.signedByClubName || "clube rival";
          const repTxt = fp.replacedByName ? fp.replacedByName : "o novo reforço";
          const vars = getStoryNarrativeContextVars(t, sr, {
            heroEntry: speakers[0],
            allyEntry: speakers[1],
            exName: fp.name,
            exClub: clubName,
            repBy: repTxt
          });
          const pressQuotes = {
            BITTER: [
              `"Dei meu máximo lá e saí pela porta dos fundos. No {exClub} finalmente valorizam meu futebol."`,
              `"Não foi fácil ser trocado por {repBy}, mas agora defendo {exClub} e vou mostrar o que perdi."`,
              `"A gente aprende rápido quem confia de verdade. Chego focado pra fazer história no {exClub}."`,
              `"Saí magoado, sim. Só que transformei isso em entrega máxima pelo {exClub}."`,
              `"Fui descartado sem muita cerimônia. No campo eu respondo vestindo a camisa do {exClub}."`
            ],
            VENGEFUL: [
              `"Já marquei no calendário o dia de encarar {team}! Quero decidir pelo {exClub}!"`,
              `"Eles me dispensaram pra trazer {repBy}? Obrigado pela motivação extra aqui no {exClub}!"`,
              `"Quando o {exClub} cruzar com {team}, não vou tirar o pé de uma bola sequer!"`,
              `"Chego no {exClub} com sede de revanche. Que {team} prepare a zaga!"`,
              `"Fecharam a porta pra mim lá, agora vão me enfrentar voando pelo {exClub}!"`
            ],
            PROUD: [
              `"O ciclo em {team} encerrou. No {exClub} dei o salto que minha carreira precisava."`,
              `"Sem mágoa, mas o projeto do {exClub} fala mais alto agora. Meu jogo vai responder."`,
              `"Evoluí bastante desde a saída. Quero ver como {team} reage me encarando pelo {exClub}."`,
              `"Não guardo rancor, mas sei do meu valor. Chego pra liderar no {exClub}."`,
              `"Trocar de ares me deixou ainda mais afiado. Obrigado pela etapa anterior, agora é {exClub}!"`
            ],
            NOSTALGIC: [
              `"Guardo carinho enorme por {team} e pelos amigos de vestiário, mas agora honro {exClub}."`,
              `"Aprendi muito em {team}! Vai dar frio na barriga encarar vocês vestindo {exClub}."`,
              `"Desejo tudo de bom pra {team}, só não posso aliviar quando enfrentar vocês pelo {exClub}!"`,
              `"Vivi dias marcantes lá. Obrigado pela torcida — agora começo um capítulo novo no {exClub}."`,
              `"Respeito eterno ao antigo clube, mas cada gol meu agora é pelo {exClub}."`
            ],
            COMPETITIVE: [
              `"O pessoal de {team} que se prepare: já conheço todos os atalhos deles kkk agora defendo {exClub}!"`,
              `"Avisei que não ia demorar pra achar clube! Nos vemos no clássico pelo {exClub}!"`,
              `"Quero duelo direto contra os meus ex-companheiros! Vai ser divertido encarar {team} pelo {exClub}!"`,
              `"Aposte alto nesse reencontro: chego inteiro no {exClub} pra testar a defesa antiga!"`,
              `"Mudei de lado, mas a vontade de ganhar continua igual — agora com a camisa do {exClub}!"`
            ]
          };
          const quoteStr = pickFreshStoryTemplate(sr, `ex_news_q_${mood}`, pressQuotes[mood] || pressQuotes.COMPETITIVE, vars);
          const clubObj = (sr.divisions?.serieA?.teams || []).concat(sr.divisions?.serieB?.teams || []).find((c) => c && c.id === fp.signedByClubId) || null;
          const rivClubId = clubObj?.id || fp.signedByClubId;
          return buildStoryEventChatObj({
            t,
            sr,
            idSuffix: `ex_signed_${fp.id || fp.key}_${rep.toAbs}`,
            category: "RIVALIDADE",
            categoryLabel: "Mercado & Ex-Elenco",
            categoryIcon: "📰",
            badgeClass: "cat-rivalry",
            title: pickFreshStoryTemplate(sr, "ex_news_title", [
              `Ex-companheiro no {exClub}: {exName}`,
              `{exName} assinou com o {exClub}!`,
              `Reencontro à vista: {exName} no {exClub}`
            ], vars),
            oppName: clubName,
            speakers,
            lines: [
              {
                senderIdx: 0,
                tone: mood === "BITTER" || mood === "VENGEFUL" ? "serious" : "idea",
                text: pickFreshStoryTemplate(sr, `ex_news_l1_${mood}`, [
                  `Viram a entrevista do {exName} depois de fechar com o {exClub}? Olha o que ele soltou: ${quoteStr}`,
                  `Acabou de sair no InaNews: {exName} assinou com o {exClub} e já falou de {team}: ${quoteStr}`,
                  `O grupo inteiro comentou da ida do {exName} pro {exClub}! Ele mandou essa: ${quoteStr}`
                ], vars)
              },
              {
                senderIdx: 1,
                tone: mood === "NOSTALGIC" ? "happy" : "calm",
                text: pickFreshStoryTemplate(sr, `ex_news_l2_${mood}`, [
                  mood === "NOSTALGIC"
                    ? `Gente boa demais o {exName}... mas quando cruzar com o {exClub} tem que jogar sério!`
                    : mood === "BITTER" || mood === "VENGEFUL"
                    ? `Pelo visto a saída mexeu com o {exName}. Ele vai vir com sangue no olho pelo {exClub}!`
                    : `Ele conhece nossas manias de treino, professor. Bom ficar ligado no {exClub}!`,
                  `Quando encontrarmos o {exClub}, vai ter clima de final com o {exName} do outro lado!`
                ], vars)
              }
            ],
            choices: [
              {
                label: "Desejar sorte com respeito ao ex-atleta",
                hint: "+2% Química · +16 Sintonia",
                quality: "GOOD",
                coachLine: pickFreshStoryTemplate(sr, "ex_news_c1", [
                  `Todo respeito à história do {exName} aqui. Desejamos saúde e sucesso — mas contra nós jogamos pra vencer.`,
                  `Fica o agradecimento pelo tempo dele em {team}. Em campo, foco total no nosso escudo!`
                ], vars),
                customEffects: { chemDelta: 2, affPts: 16, pwrDelta: 0 },
                reactions: [{ senderIdx: 0, tone: "happy", text: pickFreshStoryTemplate(sr, "ex_news_r1", [`Postura de clube gigante, professor.`, `Clima maduro aqui dentro! Seguimos focados.`], vars) }]
              },
              {
                label: "Estudar como o ex-companheiro pode nos ler",
                hint: "+16 XP TEC · +6 Calor Rixa",
                quality: "GREAT",
                coachLine: pickFreshStoryTemplate(sr, "ex_news_c2", [
                  `O {exName} conhece nossas jogadas antigas — ótimo motivo pra evoluirmos nossa técnica e variar o ataque!`,
                  `Usamos isso como estímulo tático pra surpreender o {exClub} quando o jogo chegar.`
                ], vars),
                customEffects: { statXp: { stat: "tec", xp: 16 }, rivalryHeat: { clubId: rivClubId, clubName, delta: 6 }, pwrDelta: 0 },
                reactions: [{ senderIdx: 1, tone: "idea", text: pickFreshStoryTemplate(sr, "ex_news_r2", [`Boa! Quero ver ele ler as jogadas novas!`, `Partiu aprimorar a técnica no treino!`], vars) }]
              },
              {
                label: "Aceitar o desafio e inflamar o elenco!",
                hint: "+10 Calor Rixa · +18 XP",
                quality: "GREAT",
                coachLine: pickFreshStoryTemplate(sr, "ex_news_c3", [
                  `Que o {exClub} venha com o {exName} motivado! A gente responde dentro das quatro linhas.`,
                  `Esse reencontro vai ser elétrico. Guardem essa energia pro duelo!`
                ], vars),
                customEffects: { rivalryHeat: { clubId: rivClubId, clubName, delta: 10 }, xpAmt: 18, pwrDelta: 0 },
                reactions: [{ senderIdx: 0, tone: "fire", text: pickFreshStoryTemplate(sr, "ex_news_r3", [`Vai sair faísca contra o {exClub}!`, `Ninguém aqui foge de clássico!`], vars) }]
              }
            ]
          });
        }
      });
    }

    // 0B) Pré-jogo contra ex-jogador no elenco rival (Lei do Ex!)
    const formerInOpp = (oppTeam && daysToMatch >= 1 && daysToMatch <= 3) ? findFormerPlayerInClub(oppTeam, sr) : null;
    if (formerInOpp && !firedCycle.has("FORMER_REUNION")) {
      candidates.push({
        weight: 6.0,
        kindKey: "FORMER_REUNION",
        fn: () => {
          const fp = formerInOpp.formerInfo;
          const speakers = pickStoryDistinctAllies(starters, [], 2, ["DF", "MF"]);
          if (speakers.length < 2) return null;
          markFired("FORMER_REUNION");
          fp.facedCount = (Number(fp.facedCount) || 0) + 1;
          const mood = fp.mood || "COMPETITIVE";
          const repTxt = fp.replacedByName ? ` (ele ainda olha atravessado pra ${fp.replacedByName})` : "";
          const vars = getStoryNarrativeContextVars(t, sr, {
            heroEntry: speakers[0],
            allyEntry: speakers[1],
            exName: fp.name,
            opp: oppTeam.name
          });
          const openLine = pickFreshStoryTemplate(sr, `ex_pre_l1_${mood}`, [
            `Atenção pro jogo contra {opp}: o {exName} conhece cada mania da nossa saída de bola${repTxt}!`,
            `Vai ser reencontro pesado em {stage}! O {exName} conhece o vestiário de {team} de trás pra frente.`,
            `Se o {exName} tiver espaço contra {team}, vai tentar provar serviço o jogo inteiro${repTxt}!`,
            `Lembram do tempo do {exName} aqui? Agora ele vai ser titular pelo {opp} em {stage}!`
          ], vars);
          return buildStoryEventChatObj({
            t,
            sr,
            idSuffix: `ex_reunion_${fp.id || fp.key}_${rep.toAbs}`,
            category: "TATICA_RIVAL",
            categoryLabel: "Lei do Ex",
            categoryIcon: "⚔️",
            badgeClass: "cat-rivalry",
            title: pickFreshStoryTemplate(sr, "ex_pre_title", [
              `Lei do Ex: {exName} vs {team}`,
              `Reencontro com {exName} em {stage}`,
              `Cuidado com o ex-atleta {exName}`
            ], vars),
            oppName: oppTeam.name,
            speakers,
            lines: [
              { senderIdx: 0, tone: "serious", text: openLine },
              {
                senderIdx: 1,
                tone: mood === "NOSTALGIC" ? "happy" : "fire",
                text: pickFreshStoryTemplate(sr, `ex_pre_l2_${mood}`, [
                  mood === "NOSTALGIC"
                    ? `Vai ser legal rever o {exName}, mas nossa defesa não pode dar mole pra ele!`
                    : mood === "BITTER" || mood === "VENGEFUL"
                    ? `Ele tá vindo com vontade dobrada contra a gente. Melhor ajustar a marcação já!`
                    : `Bora mostrar que {team} também evoluiu muito desde a saída dele!`,
                  `Não tem segredo: precisamos mudar o padrão pra não cair na leitura do {exName}.`
                ], vars)
              }
            ],
            choices: [
              {
                label: "Manter respeito e foco no nosso jogo",
                hint: "+2% Química · +14 Sintonia",
                quality: "GOOD",
                coachLine: "Respeitamos o {exName}, mas não entramos na pilha. Joguem juntos e confiem no grupo!",
                customEffects: { chemDelta: 2, affPts: 14, pwrDelta: 0 },
                reactions: [{ senderIdx: 0, tone: "calm", text: "Cabeça fria contra {opp}. Vamos resolver na bola!" }]
              },
              {
                label: "Mudar padrões e reforçar a defesa contra ele",
                hint: "+18 XP DEF · +6 Calor Rixa",
                quality: "GREAT",
                coachLine: "Quero cobertura dobrada no corredor do {exName}! Vamos anular o que ele acha que sabe.",
                customEffects: { statXp: { stat: "def", xp: 18 }, rivalryHeat: { clubId: oppTeam.id, clubName: oppTeam.name, delta: 6 }, pwrDelta: 0 },
                reactions: [{ senderIdx: 1, tone: "idea", text: "Cadeado armado! Ele não vai achar o espaço antigo." }]
              },
              {
                label: "Transformar o reencontro em combustível!",
                hint: "+12 Calor Rixa · +1% Química · +16 XP",
                quality: "GREAT",
                coachLine: "Jogo de Lei do Ex exige coração quente! Entrem voando desde o primeiro minuto em {stage}!",
                customEffects: { rivalryHeat: { clubId: oppTeam.id, clubName: oppTeam.name, delta: 12 }, chemDelta: 1, xpAmt: 16, pwrDelta: 0 },
                reactions: [{ senderIdx: 1, tone: "fire", text: "Vestiário aceso! Vamos pra cima de {opp}!" }]
              }
            ]
          });
        }
      });
    }

    // A) Alerta Real de Cansaço Individual / DM
    const tiredEntries = starters
      .filter((e) => {
        const c = typeof getPlayerCondition === "function" ? getPlayerCondition(e.player) : 100;
        const inj = e.player?.injury && Number(e.player.injury.gamesLeft) > 0;
        return !inj && (c < 56 || (Number(e.player.fatigueLoad) || 0) >= 34);
      })
      .sort((a, b) => (getPlayerCondition(a.player) || 100) - (getPlayerCondition(b.player) || 100));
    if (tiredEntries.length > 0 && !firedCycle.has("FATIGUE") && !recent.has("fatigue_alert")) {
      candidates.push({
        weight: getPlayerCondition(tiredEntries[0].player) < 48 ? 4.5 : 2.8,
        kindKey: "FATIGUE",
        fn: () => {
          const tired = tiredEntries[0];
          const tiredCond = Math.round(getPlayerCondition(tired.player));
          const allies = pickStoryDistinctAllies(allEntries, [tired.refKey], 2);
          if (!allies.length) return null;
          const benchHelper = benchList.find((b) => !b.player?.injury && getPlayerCondition(b.player) >= 70) || benchList[0] || null;
          const thirdSpeaker = benchHelper && !allies.some((a) => a.refKey === benchHelper.refKey) ? benchHelper : allies[1];
          const speakers = thirdSpeaker ? [tired, allies[0], thirdSpeaker] : [tired, allies[0]];
          markFired("FATIGUE");
          const vars = getStoryNarrativeContextVars(t, sr, {
            heroEntry: tired,
            allyEntry: allies[0],
            ally2Entry: thirdSpeaker,
            cond: tiredCond,
            bench: benchHelper?.player?.name || "reserva"
          });
          return buildStoryEventChatObj({
            t,
            sr,
            idSuffix: `fatigue_${rep.toAbs}`,
            category: "RESENHA",
            categoryLabel: "Fôlego & Gestão",
            categoryIcon: "🩹",
            badgeClass: "cat-warning",
            title: pickFreshStoryTemplate(sr, "fat_title", [
              `{hero} no limite físico`,
              `Perna pesada: {hero}`,
              `Gestão de fôlego · {hero}`,
              `Desgaste pesando em {hero}`,
              `{hero} pedindo uma pausa`,
              `Cuidado físico com {hero}`
            ], vars),
            oppName: vars.opp,
            speakers,
            lines: [
              {
                senderIdx: 0,
                tone: "tired",
                text: pickFreshStoryPersonaLine(sr, "fat_open", tired, {
                  COLD_ACE: [
                    `Não gosto de dar desculpa, mas minha perna tá travando depois dos treinos. Se forçar demais antes de {opp}, posso estourar.`,
                    `O fôlego caiu bem. Consigo jogar no sacrifício, mas minha explosão já não responde igual.`
                  ],
                  CAPTAIN_FIRE: [
                    `Tô tentando puxar o grupo na garra, só que senti o músculo pesar bastante. Preciso ser sincero contigo, professor.`,
                    `Não quero virar desfalque no DM, mas a sequência pesou forte nas pernas.`
                  ],
                  STOIC_WALL: [
                    `Senti fisgada leve depois do treino. Dá pra recuperar bem se dosarmos antes de {stage}.`,
                    `Minha musculatura tá cobrando a sequência de jogos. Melhor avisar cedo do que quebrar em campo.`
                  ],
                  REBEL_TROLL: [
                    `Pô professor, até eu tô pedindo água aqui kkk hoje a perna virou chumbo.`,
                    `Se eu tentar puxar uma arrancada forte sem descansar antes vou sair carregado do campo kkk`
                  ],
                  SPEED_SPARK: [
                    `Perdi um pouco do arranque nas últimas corridas. Sem recuperar a perna, não ganho na corrida contra {opp}.`,
                    `Minha perna tá pedindo um respiro antes de {stage} pra não perder velocidade.`
                  ],
                  DEFAULT: [
                    `Professor, sendo franco: minhas pernas estão bem pesadas. A sequência {rankLine} tá cobrando o preço.`,
                    `Tô sentindo o desgaste muscular bater forte. Hoje custou mais caro completar os piques.`,
                    `Acordei com o corpo bem travado. Se não segurar um pouco, corro risco de ir pro DM.`,
                    `Senti o peso acumulado dos últimos jogos. Vale pensar em recuperação ou rodízio para {stage}.`,
                    `Sendo sincero com o elenco: tô jogando no limite físico e sem perna limpa pras jogadas mais pesadas.`,
                    `Depois do treino pesado, meu músculo fechou travado. Preciso de atenção médica ou descanso.`,
                    `Não vou esconder, nesse desgaste, se tiver duelo forte contra {opp}, vou perder na explosão.`,
                    `Sentindo a panturrilha pesada hoje. Talvez o Lámen do Hibiki ou a Fisio ajude a virar a chave.`,
                    `O ritmo da {div} acumulou nas minhas pernas. Melhor planejar o rodízio antes de {stage}.`,
                    `Tô no vermelho fisicamente. Posso até ir pro sacrifício, mas rendo metade do normal.`,
                    `Se eu entrar sem descansar desse jeito, qualquer dividida dura de {opp} pode me tirar de combate.`
                  ]
                }, vars)
              },
              {
                senderIdx: 1,
                tone: "calm",
                text: pickFreshStoryPersonaLine(sr, "fat_ally", allies[0], {
                  STOIC_WALL: [
                    `Melhor segurar a carga agora do que perder {hero} por duas rodadas no Departamento Médico.`,
                    `Se perdermos {hero} por lesão contra {opp}, vai pesar muito mais depois.`
                  ],
                  TACTICIAN: [
                    `Sem perna inteira ele trava na hora de decidir as jogadas mais difíceis. Vale rodar o elenco ou poupar no CT.`,
                    `Fisio ou um lámen no Hibiki recupera {hero} a tempo de {stage}.`
                  ],
                  CHILL_JOKER: [
                    `Ô professor, manda o {hero} pro Hibiki tomar um lámen reforçado que ele volta zero bala!`,
                    `Calma {hero}, descansa hoje que o time segura as pontas até você voltar 100%!`
                  ],
                  DEFAULT: [
                    `Pega leve com ele hoje, professor! Uma passada na Fisio ou rodar o elenco evita perder {hero} de vez.`,
                    `Com a carga dos últimos dias, proteger {hero} agora pode salvar nosso fôlego para {stage}.`
                  ]
                }, vars)
              },
              ...(benchHelper && thirdSpeaker === benchHelper ? [{
                senderIdx: 2,
                tone: "fire",
                text: pickFreshStoryTemplate(sr, "fat_bench", [
                  `Se precisar segurar a bronca contra {opp}, tô inteiro no banco e pronto pra entrar de titular!`,
                  `Pode contar comigo pra cobrir {hero} nessa rodada, tô descansado e faminto por jogo!`
                ], vars)
              }] : [])
            ],
            choices: [
              {
                label: "Aliviar treino de hoje e soltar a perna",
                hint: "+14% Fôlego · -18 desgaste muscular",
                quality: "GREAT",
                coachLine: pickFreshStoryTemplate(sr, "fat_c1", [
                  `Boa leitura, {hero}. Segura o ritmo hoje, passa na fisioterapia e volta inteiro contra {opp}!`,
                  `Saúde física vem antes de qualquer ego. Recuperem o músculo pra ninguém entrar no DM.`
                ], vars),
                customEffects: { condDelta: 14, fatigueDelta: -18, affPts: 14, pwrDelta: 0 },
                reactions: [{ senderIdx: 0, tone: "happy", text: pickFreshStoryTemplate(sr, "fat_r1", [`Valeu por ouvir, professor! Já sinto o músculo soltar.`, `Boa! Assim dá pra chegar inteiro em {stage}.`], vars) }]
              },
              ...(benchHelper ? [{
                label: `Preparar ${vars.bench} para rodar no time`,
                hint: `+10% Fôlego · +45 XP para ${vars.bench}`,
                quality: "GREAT",
                coachLine: pickFreshStoryTemplate(sr, "fat_c2", [
                  `{bench}, aquece firme porque vamos usar a força do elenco contra {opp}!`,
                  `Futebol de temporada longa se ganha com grupo! {bench} ganha espaço e {hero} respira.`
                ], vars),
                customEffects: { condDelta: 10, affPts: 14, benchIdx: benchHelper.benchIdx, benchXp: 45, pwrDelta: 0 },
                reactions: [{ senderIdx: 2, tone: "fire", text: pickFreshStoryTemplate(sr, "fat_r2", [`Pode chamar que eu entro voando!`, `Tava esperando exatamente essa chance!`], vars) }]
              }] : [{
                label: "Foco na resistência e superação",
                hint: "+18 XP FIS · +1% Química · -4% Fôlego",
                quality: "GOOD",
                coachLine: "No sufoco também se ganha jogo, mas controla o fôlego e evita divididas inúteis!",
                customEffects: { statXp: { stat: "fis", xp: 18 }, chemDelta: 1, condDelta: -4, pwrDelta: 0 },
                reactions: [{ senderIdx: 0, tone: "calm", text: "Vou cerrar os dentes e dosar o ritmo em campo." }]
              }])
            ]
          });
        }
      });
    }

    // B) Dossiê do Estilo de Jogo do Adversário (só perto do jogo: 1 a 3 dias restantes!)
    const scoutInfo = oppTeam && daysToMatch >= 1 && daysToMatch <= 3 ? analyzeStoryOpponentPlayStyle(oppTeam, nextStageIdx) : null;
    if (scoutInfo && !firedCycle.has("RIVAL_STYLE") && !recent.has("rival_style")) {
      candidates.push({
        weight: daysToMatch <= 2 ? 4.0 : 2.5,
        kindKey: "RIVAL_STYLE",
        fn: () => {
          const scouts = pickStoryDistinctAllies(starters, [], 3, ["MF", "DF"]);
          if (scouts.length < 2) return null;
          markFired("RIVAL_STYLE");
          const vars = getStoryNarrativeContextVars(t, sr, {
            heroEntry: scouts[0],
            allyEntry: scouts[1],
            ally2Entry: scouts[2],
            style: scoutInfo.styleDesc,
            star: scoutInfo.starName,
            starMove: scoutInfo.starMove,
            keshinThreat: scoutInfo.keshinHolder ? ` e ainda têm ${scoutInfo.keshinHolder} puxando Incorporação` : ""
          });
          return buildStoryEventChatObj({
            t,
            sr,
            idSuffix: `scout_${nextStageIdx}_${rep.toAbs}`,
            category: "TATICA_RIVAL",
            categoryLabel: "Análise do Rival",
            categoryIcon: "📋",
            badgeClass: "cat-tactic",
            title: pickFreshStoryTemplate(sr, "sct_title", [
              `Estilo de Jogo: {opp}`,
              `Dossiê {opp} · Como jogam`,
              `Olho tático em {opp}`,
              `Ponto forte de {opp}: {star}`,
              `Plano para neutralizar {opp}`,
              `Raio-X tático: {opp}`,
              `Como travar o {opp} em {stage}`
            ], vars),
            oppName: scoutInfo.oppName,
            speakers: scouts,
            lines: [
              {
                senderIdx: 0,
                tone: "calm",
                text: pickFreshStoryPersonaLine(sr, "sct_open", scouts[0], {
                  TACTICIAN: [
                    `Revisei os últimos jogos do {opp}{lastScoreNote}: o motor tático deles é {style}.`,
                    `Mapeamos o padrão do {opp} pra {stage}: eles sempre empurram por {style}.`
                  ],
                  STOIC_WALL: [
                    `Fiquei vendo os cortes defensivos do {opp}: se não fecharmos a segunda bola, eles castigam com {style}.`,
                    `Contra {opp}, o perigo não é um lance isolado, é {style} repetido o jogo inteiro.`
                  ],
                  COLD_ACE: [
                    `Olhei a forma de {opp} atuar{lastScoreNote}: tudo gira em torno de {style}.`,
                    `Se neutralizarmos {style} do {opp}, o jogo abre inteiro pra nossa linha de frente.`
                  ],
                  CAPTAIN_FIRE: [
                    `Tamo estudando firme o {opp} pra {stage}: eles vêm pesados em {style}!`,
                    `Não podemos entrar no piloto automático contra {opp}, o forte deles tá em {style}.`
                  ],
                  DEFAULT: [
                    `Pessoal, analisei como o {opp} atua nessa temporada: a marca deles é {style}.`,
                    `Dando um toque pra {stage}: o {opp}{lastScoreNote} aposta tudo em {style}.`,
                    `Os lances recentes do {opp} deixam claro: o perigo mora em {style}.`,
                    `Conversei com o pessoal da análise sobre {opp}, o caminho perigoso deles é {style}.`,
                    `Se a gente não ajustar pra conter {style}, o {opp} cresce muito durante o jogo.`,
                    `Olho vivo no {opp} nessa rodada: o esquema inteiro deles favorece {style}.`,
                    `Reparei nos treinos abertos do {opp}: eles ensaiam muito {style} para abrir o placar cedo.`,
                    `Quem acha que o {opp} vai só se defender em {stage} se engana, eles aceleram com {style}.`,
                    `Antes do apito contra {opp}, vale reforçar a cobertura porque {style} já derrubou muita gente na {div}.`
                  ]
                }, vars)
              },
              {
                senderIdx: 1,
                tone: "serious",
                text: pickFreshStoryPersonaLine(sr, "sct_ally", scouts[1], {
                  COLD_ACE: [
                    `{star} concentra as bolas decisivas com 【{starMove}】{keshinThreat}. Se cortarmos essa ligação, o time deles trava.`,
                    `Tirando o espaço de {star} (【{starMove}】), a criação do {opp} cai pela metade.`
                  ],
                  REBEL_TROLL: [
                    `Esse {star} acha que 【{starMove}】 passa fácil? Quero ver bater de frente com a gente{keshinThreat}!`,
                    `Se a gente travar o {star} logo nos primeiros 15 minutos, {opp} fica perdido em campo!`
                  ],
                  DEFAULT: [
                    `Atenção dobrada em {star}, ele sempre chama 【{starMove}】{keshinThreat}.`,
                    `Quando {opp} aperta no placar, tudo passa pelos pés de {star} usando 【{starMove}】.`
                  ]
                }, vars)
              },
              ...(scouts[2] ? [{
                senderIdx: 2,
                tone: "happy",
                text: pickFreshStoryTemplate(sr, "sct_third", [
                  `Qual o ajuste ideal pra desmontar esse jeito de jogar do {opp}, professor?`,
                  `Com esse mapa na mão, vale mexer na marcação ou treinar em cima da fraqueza deles?`,
                  `Bora aproveitar essa info agora antes do apito em {stage}!`
                ], vars)
              }] : [])
            ],
            choices: [
              {
                label: `Ajustar tática (${scoutInfo.patchLabel})`,
                hint: `Aplica ${scoutInfo.patchLabel} · +2% Química`,
                quality: "GREAT",
                coachLine: pickFreshStoryTemplate(sr, "sct_c1", [
                  `Leitura cirúrgica! Vamos fechar já em ${scoutInfo.patchLabel} para quebrar o plano do {opp}.`,
                  `Tática ajustada! Quero vocês sufocando o ponto forte deles desde o minuto 1.`
                ], vars),
                tacticsPatch: { ...scoutInfo.counterPatch },
                customEffects: { chemDelta: 2, affPts: 14, pwrDelta: 0 },
                reactions: [{ senderIdx: 0, tone: "fire", text: pickFreshStoryTemplate(sr, "sct_r1", [`Tática cravada! Vamos anular o {star}!`, `Assim {opp} não cria do jeito que gosta!`], vars) }]
              },
              {
                label: `Focar atributo ${scoutInfo.counterStat.toUpperCase()} pro duelo`,
                hint: `+18 XP ${scoutInfo.counterStat.toUpperCase()} nos participantes · +14 XP`,
                quality: "GREAT",
                coachLine: pickFreshStoryTemplate(sr, "sct_c2", [
                  `Quero vantagem individual em ${scoutInfo.counterStat.toUpperCase()} em cima dos marcadores do {opp}!`,
                  `Vamos lapidar exatamente o fundamento que desmonta {style}.`
                ], vars),
                customEffects: { statXp: { stat: scoutInfo.counterStat, xp: 18 }, xpAmt: 14, pwrDelta: 0 },
                reactions: [{ senderIdx: 1, tone: "fire", text: pickFreshStoryTemplate(sr, "sct_r2", [`Partiu ganhar cada dividida contra {opp}!`, `Anotado, foco total nisso até o jogo.`], vars) }]
              },
              {
                label: "Impor nosso estilo sem mudar a identidade",
                hint: "+18 Sintonia · +2% Química",
                quality: "GOOD",
                coachLine: pickFreshStoryTemplate(sr, "sct_c3", [
                  `Bom saber como {opp} joga, mas quem manda no ritmo dessa partida somos nós!`,
                  `Respeitamos {star}, porém não abrimos mão da nossa forma de jogar.`
                ], vars),
                customEffects: { affPts: 18, chemDelta: 2, pwrDelta: 0 },
                reactions: [{ senderIdx: 0, tone: "happy", text: pickFreshStoryTemplate(sr, "sct_r3", [`Moral lá em cima! Vamos impor o futebol de {team}!`, `Isso aí! Eles que se adaptem à gente!`], vars) }]
              }
            ]
          });
        }
      });
    }

    // C) Treino em Progresso real (Inabikari >= 25% ou CT carga pesada)
    if (typeof purgeCompletedKeshinProgress === "function") purgeCompletedKeshinProgress(sr);
    const activeKeshEntries = Object.entries(sr.trainingProgress?.keshin || {}).filter(([pid, v]) => {
      if (!(v >= 25 && v < 100)) return false;
      const ent = allEntries.find((e) => String(e.player.id || e.player.name) === pid);
      return Boolean(ent?.player && !ent.player.keshin);
    });
    const activeMoveEntries = Object.entries(sr.trainingProgress?.move || {}).filter(([, v]) => v >= 25 && v < 100);
    const activeCoopEntries = Object.entries(sr.trainingProgress?.coop || {}).filter(([, v]) => v >= 25 && v < 100);
    if ((activeKeshEntries.length || activeMoveEntries.length || activeCoopEntries.length || rt.teamIntensity === "heavy") && !firedCycle.has("TRAIN_GRIND") && !recent.has("train_grind")) {
      candidates.push({
        weight: 2.3,
        kindKey: "TRAIN_GRIND",
        fn: () => {
          let trainKind = "general";
          let trainLabel = "nosso trabalho pesado no CT";
          let trainBoost = null;
          let focusHero = null;
          let latentKeshin = null;
          if (activeKeshEntries.length > 0) {
            const [pid] = activeKeshEntries[0];
            focusHero = allEntries.find((e) => String(e.player.id || e.player.name) === pid);
            trainKind = "keshin";
            trainLabel = "minha Incorporação";
            trainBoost = { kind: "keshin", key: pid, amt: 18 };
            if (focusHero?.player && !focusHero.player.keshin && typeof pickCanonicalKeshinForPlayer === "function") {
              const usedK = new Set(allEntries.map((e) => e.player?.keshin?.name).filter(Boolean));
              latentKeshin = pickCanonicalKeshinForPlayer(focusHero.player, focusHero.role || "MF", usedK, null);
            }
          } else if (activeMoveEntries.length > 0) {
            const [mKey] = activeMoveEntries[0];
            const [pid, cat] = mKey.split(":");
            focusHero = allEntries.find((e) => String(e.player.id || e.player.name) === pid);
            trainKind = "move";
            trainLabel = ({
              SH: "meu novo chute especial",
              OF: "minha nova finta",
              DF: "meu novo corte defensivo",
              GK: "minha nova defesa especial"
            }[cat || "SH"] || "minha nova Super Técnica");
            trainBoost = { kind: "move", key: mKey, amt: 16 };
          } else if (activeCoopEntries.length > 0) {
            const [cKey] = activeCoopEntries[0];
            trainKind = "coop";
            trainLabel = "nossa jogada combinada";
            trainBoost = { kind: "coop", key: cKey, amt: 16 };
          }
          if (!focusHero) focusHero = starters[0];
          const allies = pickStoryDistinctAllies(allEntries, [focusHero.refKey], 2);
          if (!allies.length) return null;
          markFired("TRAIN_GRIND");
          const vars = getStoryNarrativeContextVars(t, sr, {
            heroEntry: focusHero,
            allyEntry: allies[0],
            ally2Entry: allies[1],
            trainLabel
          });

          const isKeshTrain = trainKind === "keshin";
          const trnTitles = isKeshTrain
            ? [
                `{hero} quase despertando a Incorporação`,
                `Aura pulsando em {hero}`,
                `Incorporação batendo na porta`,
                `Chamado interior de {hero}`
              ]
            : trainKind === "move"
            ? [
                `{hero} lapidando técnica nova`,
                `Reta final: {hero} no Inabikari`,
                `Ajuste fino antes de {stage}`,
                `Nova arma chegando pro elenco`
              ]
            : [
                `Reta final em equipe`,
                `Sintonia alta no CT`,
                `Bastidores: treino forte`,
                `Preparação de alto nível`
              ];

          const trnChoices = isKeshTrain
            ? [
                ...(latentKeshin ? [{
                  label: `Incentivar ${focusHero.player.name} a despertar sua Incorporação no próximo jogo ou amistoso!`,
                  hint: `+10% Progresso · Tenta despertar em campo`,
                  quality: "GREAT",
                  questSpec: {
                    kind: "AWAKEN_KESHIN",
                    playerId: focusHero.player.id,
                    playerName: focusHero.player.name,
                    keshin: latentKeshin
                  },
                  coachLine: pickFreshStoryTemplate(sr, "trn_k_match", [
                    `Não segura mais essa aura, {hero}! No próximo jogo, ou num amistoso pra testar no fogo real, libera sua Incorporação de vez!`,
                    `Você já chegou no limite do treino, {hero}. Agora falta o calor de campo, contra {opp} ou em um amistoso, para sua Incorporação despertar!`,
                    `Confia nessa pressão que tá sentindo, {hero}! Deixa ela romper quando o jogo apertar!`
                  ], vars),
                  customEffects: { trainingBoost: { kind: "keshin", key: trainBoost.key, amt: 10 }, affPts: 16, pwrDelta: 0, noCoopLearn: true },
                  reactions: [{
                    senderIdx: 0,
                    tone: "fire",
                    text: pickFreshStoryTemplate(sr, "trn_kr1", [
                      `Fechado, professor! No próximo jogo ou num amistoso eu vou romper esse limite e despertar minha Incorporação no gramado!`,
                      `Era esse empurrão que faltava! Quando o duelo apertar em campo eu liberto essa aura!`,
                      `Pode deixar comigo, professor! Não vou segurar mais!`
                    ], vars)
                  }]
                }] : []),
                {
                  label: "Ajustar concentração no treino até romper o limite",
                  hint: "+18% Progresso na Incorporação · +25 XP",
                  quality: "GREAT",
                  coachLine: pickFreshStoryTemplate(sr, "trn_k_drill", [
                    `Concentra a respiração no impacto e para de hesitar no último passo. Deixa a aura responder no seu ritmo!`,
                    `Quando você parar de pensar no erro e confiar na tua força, a Incorporação aparece inteira!`,
                    `Mantém a mente firme no impacto, falta muito pouco pra ela tomar forma!`
                  ], vars),
                  customEffects: { trainingBoost: trainBoost, xpAmt: 25, affPts: 14, pwrDelta: 0, noCoopLearn: true },
                  reactions: [{
                    senderIdx: 0,
                    tone: "fire",
                    text: pickFreshStoryTemplate(sr, "trn_kr2", [
                      `Sentiu a pressão subir agora?! Tá quase rompendo de vez!!`,
                      `Anotado, professor! Mais uma arrancada no foco certo e sai!`,
                      `Agora encaixou a respiração! Nunca estive tão perto!`
                    ], vars)
                  }]
                },
                {
                  label: "Cuidar do fôlego sem forçar além do limite hoje",
                  hint: "+10% Fôlego individual · -10 desgaste",
                  quality: "GOOD",
                  coachLine: pickFreshStoryTemplate(sr, "trn_k_rest", [
                    `Aura pesada cobra caro do corpo. Descansem bem pra estar inteiros quando o jogo pedir.`,
                    `Sem pressa: corpo descansado desperta com muito mais controle.`,
                    `Ótimo trabalho hoje. Recupera o fôlego pra voltar inteiro amanhã!`
                  ], vars),
                  customEffects: { condDelta: 10, fatigueDelta: -10, affPts: 10, pwrDelta: 0, noCoopLearn: true },
                  reactions: [{
                    senderIdx: 1,
                    tone: "happy",
                    text: pickFreshStoryTemplate(sr, "trn_k_restr", [
                      `Boa gestão, cabeça tranquila faz despertar mais rápido.`,
                      `Cuidar do corpo faz parte da evolução. Fechou!`,
                      `Amanhã a energia volta no topo!`
                    ], vars)
                  }]
                }
              ]
            : [
                ...(trainBoost ? [{
                  label: "Passar orientação técnica avançada",
                  hint: `+${trainBoost.amt}% Progresso · +25 XP`,
                  quality: "GREAT",
                  coachLine: pickFreshStoryTemplate(sr, "trn_c1", [
                    `Solta o quadril no giro final e acelera o último passo antes da execução. Agora encaixa!`,
                    `Não antecipa o movimento, espera o defensor piscar e aplica a força toda de uma vez.`,
                    `Ajusta o pé de apoio um palmo à frente e solta com convicção!`
                  ], vars),
                  customEffects: { trainingBoost: trainBoost, xpAmt: 25, affPts: 14, pwrDelta: 0, ...(trainKind === "move" ? { noCoopLearn: true } : {}) },
                  reactions: [{ senderIdx: 0, tone: "fire", text: pickFreshStoryTemplate(sr, "trn_r1", [`Caramba, clareou tudo! Subiu muito o rendimento!`, `Era exatamente esse detalhe que faltava!`, `Agora saiu com muito mais potência!`], vars) }]
                }] : [{
                  label: "Puxar desafio tático em equipe",
                  hint: "+22 XP · +12 Sintonia",
                  quality: "GREAT",
                  coachLine: pickFreshStoryTemplate(sr, "trn_c_team", [
                    `Excelente dedicação nessa semana pesada! Agora transformem isso em movimentação coletiva.`,
                    `Ritmo ótimo do grupo inteiro. Continuem se cobrando em cada repetição!`
                  ], vars),
                  customEffects: { xpAmt: 22, affPts: 12, pwrDelta: 0 },
                  reactions: [{ senderIdx: 0, tone: "fire", text: pickFreshStoryTemplate(sr, "trn_r_team", [`Valeu professor! Ninguém tá aliviando!`, `Grupo fechado e voando baixo!`], vars) }]
                }]),
                {
                  label: "Garantir que recuperem o fôlego depois",
                  hint: "+10% Fôlego individual · -10 desgaste",
                  quality: "GOOD",
                  coachLine: pickFreshStoryTemplate(sr, "trn_c_rest", [
                    `Progresso consistente pede descanso certo. Fechem bem e poupem a perna!`,
                    `Hoje já rendeu o suficiente. Descanso bem feito também é treino!`
                  ], vars),
                  customEffects: { condDelta: 10, fatigueDelta: -10, affPts: 10, pwrDelta: 0, ...(trainKind === "move" ? { noCoopLearn: true } : {}) },
                  reactions: [{ senderIdx: 1, tone: "happy", text: pickFreshStoryTemplate(sr, "trn_r_rest", [`Fechou! Amanhã o time volta ainda mais inteiro.`, `Obrigado professor, as pernas agradeceram!`], vars) }]
                }
              ];

          return buildStoryEventChatObj({
            t,
            sr,
            idSuffix: `train_${trainKind}_${rep.toAbs}`,
            noCoopLearn: trainKind === "keshin" || trainKind === "move",
            category: trainKind === "keshin" ? "INCORPORACAO" : "CRIAR_TECNICA",
            categoryLabel: trainKind === "keshin" ? "Despertar Incorporação" : "Bastidores do Treino",
            categoryIcon: trainKind === "keshin" ? "🔥" : "🏋️",
            badgeClass: "cat-tech",
            title: pickFreshStoryTemplate(sr, `trn_title_${trainKind}`, trnTitles, vars),
            oppName: vars.opp,
            speakers: [focusHero, ...allies],
            lines: [
              {
                senderIdx: 0,
                tone: "fire",
                text: isKeshTrain
                  ? pickFreshStoryPersonaLine(sr, "trn_k_open", focusHero, {
                      COLD_ACE: [
                        `Toda dividida pesada agora faz minha aura vibrar nas costas. Falta só o instante certo, no treino ou em campo, pra romper de vez.`,
                        `Sinto minha Incorporação batendo na porta. Se eu soltar num jogo de verdade ou num amistoso, ela sai.`,
                        `O controle tá quase pronto. Só preciso de um empurrão final para materializar minha Incorporação.`
                      ],
                      CAPTAIN_FIRE: [
                        `Tô sentindo o fogo da minha Incorporação subindo cada vez mais forte! Mais um empurrão e levo essa força pra dentro de campo!`,
                        `Professor, parece que minha Incorporação quer despertar logo, seja no próximo confronto ou testando num amistoso!`,
                        `Meu peito tá queimando em cada arrancada! A hora da minha Incorporação tá chegando!`
                      ],
                      DEFAULT: [
                        `Professor, senti uma pressão absurda crescendo dentro de mim nos treinos! Acho que tô bem perto de despertar minha Incorporação!`,
                        `Cada disputa forte hoje fez minha aura pulsar mais perto de sair! Falta muito pouco pra eu conseguir controlar isso.`,
                        `Sinto que só preciso romper uma última trava pra invocar minha Incorporação em campo, talvez já no próximo jogo ou num amistoso!`,
                        `O ar ao meu redor ficou pesado no fim do treino... minha Incorporação tá quase saindo!`
                      ]
                    }, vars)
                  : pickFreshStoryPersonaLine(sr, "trn_open", focusHero, {
                      COLD_ACE: [
                        `Os movimentos em {trainLabel} tão quase automáticos. Falta só refinar o último toque.`,
                        `Hoje senti o encaixe em {trainLabel} chegando no ponto certo.`
                      ],
                      CAPTAIN_FIRE: [
                        `Tô ralando no talo com {trainLabel}! Mais um pouco e levo isso pra dentro de {stage}!`,
                        `Dá pra sentir a evolução batendo na porta com {trainLabel}!`
                      ],
                      DEFAULT: [
                        `Tô sentindo que {trainLabel} tá bem perto de encaixar de vez!`,
                        `Cada repetição hoje deixou a execução de {trainLabel} mais firme!`,
                        `Começou travado, mas agora {trainLabel} já tá saindo quase no reflexo!`,
                        `Quase cravei {trainLabel} sem erro hoje, só falta aquele último ajuste fino.`,
                        `Mais um pouco de foco em {trainLabel} e levo essa carta na manga para {stage}!`,
                        `O treino tá pesado, mas já vejo o resultado de {trainLabel} aparecendo.`
                      ]
                    }, vars)
              },
              {
                senderIdx: 1,
                tone: "calm",
                text: isKeshTrain
                  ? pickFreshStoryPersonaLine(sr, "trn_k_ally", allies[0], {
                      TACTICIAN: [
                        `Quando a Incorporação chega perto assim, {hero}, às vezes basta a pressão de um jogo real pra destravar tudo.`,
                        `Dá pra ver a aura rondando o treino todo, falta só um estímulo certeiro do técnico.`,
                        `O ritmo de evolução tá alto demais, {hero}. Essa Incorporação vai mudar nosso nível.`
                      ],
                      REBEL_TROLL: [
                        `Tão perto de despertar e ainda tá segurando?! Solta logo no próximo jogo kkk`,
                        `Quero ver quando você puxar sua Incorporação no meio do campo, vai assustar todo mundo!`,
                        `Deu até arrepio aqui do lado, {hero}! Solta essa aura de uma vez!`
                      ],
                      DEFAULT: [
                        `O ar até pesou quando você forçou a jogada hoje, {hero}! Falta só um passo pra incorporar de verdade.`,
                        `Aposto que num duelo quente contra {opp} ou num amistoso forte essa aura explode de vez!`,
                        `Todo mundo no CT sentiu a pressão subindo, {hero}! Continua nessa pegada!`
                      ]
                    }, vars)
                  : pickFreshStoryPersonaLine(sr, "trn_ally", allies[0], {
                      TACTICIAN: [
                        `Se ajustar o apoio no último segundo, {trainLabel} fecha logo.`,
                        `A diferença de ontem pra hoje já é visível, só falta o ajuste fino do técnico.`
                      ],
                      REBEL_TROLL: [
                        `Tão perto assim e você ainda tá segurando?! Puxa logo o máximo desse treino kkk`,
                        `Só falta uma dica do professor pra esse golpe sair rasgando tudo!`
                      ],
                      DEFAULT: [
                        `Tá ficando bonito de ver! Mais um detalhe técnico e já vira arma real contra {opp}.`,
                        `Vi seu treino hoje, {hero}, tá muito perto de destravar!`
                      ]
                    }, vars)
              }
            ],
            choices: trnChoices
          });
        }
      });
    }

    // D) Provocação / Clima de Rixa real (heat >= 24, mata-mata, ou ~25% chance)
    const rivEntry = oppTeam?.id ? sr.rivalries?.[oppTeam.id] : null;
    const isKnockout = Boolean((nextStage?.isStoryCup && nextStage?.cupPhase !== "GROUPS") || nextStage?.isStoryPlayoff || (nextStage?.isStoryCwc && nextStage?.cwcPhase !== "GROUPS"));
    if (oppTeam && !firedCycle.has("RIVAL_TAUNT") && ((rivEntry?.heat || 0) >= 24 || isKnockout || Math.random() < 0.25)) {
      candidates.push({
        weight: (rivEntry?.heat || 0) >= 40 ? 2.9 : 1.7,
        kindKey: "RIVAL_TAUNT",
        fn: () => {
          const oppStar = (oppTeam.players || []).find((p) => p && p.pos !== "GK") || oppTeam.players?.[0];
          const group = pickStoryDistinctAllies(starters, [], 3, ["FW", "MF"]);
          if (group.length < 2) return null;
          markFired("RIVAL_TAUNT");
          const vars = getStoryNarrativeContextVars(t, sr, {
            heroEntry: group[0],
            allyEntry: group[1],
            ally2Entry: group[2],
            star: oppStar?.name || oppTeam.name
          });
          const tauntQuotes = [
            `“Se {team} entrar no nosso gramado achando que é amistoso, vai sentir pressão os 90 minutos.”`,
            `“Vimos o ritmo deles{lastScoreNote}, não seguram nossa troca de passes quando o jogo acelera.”`,
            `“Tragam suas melhores técnicas porque contra {opp} ninguém ganha só no nome.”`,
            `“A tabela de {div} mostra quem tá pronto de verdade, quero ver eles encararem nossa marcação.”`,
            `“Se {team} bobeia um segundo no meio, a gente resolve antes do intervalo.”`,
            `“Eles correram bem até aqui, mas ainda não enfrentaram a nossa intensidade em {stage}.”`,
            `“Podem treinar a semana inteira, contra {opp}, o campo fica pequeno pra quem hesita.”`,
            `“Não vai ter bola fácil dessa vez. Quem quiser vencer {opp} vai ter que deixar tudo em campo!”`
          ];
          const pickedQuote = pickFreshStoryTemplate(sr, "riv_quotes", tauntQuotes, vars);
          return buildStoryEventChatObj({
            t,
            sr,
            idSuffix: `rivzap_${oppTeam.id}_${rep.toAbs}`,
            category: "RAIVA",
            categoryLabel: "Clima de Rivalidade",
            categoryIcon: "⚔️",
            badgeClass: "cat-warning",
            title: pickFreshStoryTemplate(sr, "riv_title", [
              `Recado de {opp}`,
              `{star} provocou {team}!`,
              `Clima esquentando vs {opp}`,
              `Farpas antes de {stage}`,
              `Declaração polêmica no {opp}`,
              `Resposta direta ao {opp}`
            ], vars),
            oppName: vars.opp,
            speakers: group,
            lines: [
              {
                senderIdx: 0,
                tone: "angry",
                text: pickFreshStoryTemplate(sr, "riv_open", [
                  `Viram a declaração de {star} ({opp})? Ele soltou: ${pickedQuote}`,
                  `Acabou de sair no noticiário da {div}, {star} do {opp} falou: ${pickedQuote}`,
                  `Um pessoal da rua veio me contar que {star} ({opp}) mandou essa: ${pickedQuote}`,
                  `Olha o recado atravessado que {star} deu pros jornalistas antes de {stage}: ${pickedQuote}`,
                  `O pessoal do {opp} tá cantando vitória cedo demais, {star} soltou: ${pickedQuote}`,
                  `Chegou print no grupo do que {star} ({opp}) falou hoje: ${pickedQuote}`,
                  `Alguém mandou o vídeo da coletiva de {star} ({opp}) falando de {team}: ${pickedQuote}`,
                  `O clima pra {stage} esquentou de vez depois que {star} lançou essa: ${pickedQuote}`,
                  `Repassaram na porta do CT a fala de {star} do {opp}: ${pickedQuote}`
                ], vars)
              },
              {
                senderIdx: 1,
                tone: "fire",
                text: pickFreshStoryPersonaLine(sr, "riv_ally", group[1], {
                  COLD_ACE: [
                    `Falar antes do apito é fácil. Prefiro calar {star} quando a bola rolar.`,
                    `Deixa falarem. A melhor resposta pra {opp} vai ser no placar.`
                  ],
                  CAPTAIN_FIRE: [
                    `Ninguém desmerece o {team} assim! O vestiário inteiro pegou fogo depois dessa!`,
                    `Se {opp} queria acender nossa vontade antes de {stage}, conseguiu!`
                  ],
                  REBEL_TROLL: [
                    `Eita, jogou gasolina na fogueira kkk agora sim esse jogo vai ter graça!`,
                    `{star} falando tudo isso? Mal sabe ele o que espera na marcação kkk`
                  ],
                  DIVINE_PRIDE: [
                    `Pequenos precisam gritar pra parecer grandes. Dentro de campo não vai sobrar fôlego pro {opp}.`,
                    `Que ousadia de {star}... vamos lembrá-lo do lugar dele em campo.`
                  ],
                  DEFAULT: [
                    `Todo mundo leu isso no vestiário e o sangue já ferveu pra enfrentar {opp}!`,
                    `Falta pouco pro duelo contra {opp}, ninguém vai entrar dormindo depois dessa!`
                  ]
                }, vars)
              }
            ],
            choices: [
              {
                label: "Aceitar o desafio e incendiar o vestiário!",
                hint: "+2% Química · +10 Calor na rixa",
                quality: "GREAT",
                coachLine: pickFreshStoryTemplate(sr, "riv_c1", [
                  `Não baixamos a cabeça pra ninguém! Mostrem ao {opp} dentro de campo quem manda em {stage}.`,
                  `Transformem cada palavra de {star} em combustível nos duelos desde o primeiro minuto!`
                ], vars),
                customEffects: { chemDelta: 2, rivalryHeat: { clubId: oppTeam.id, clubName: oppTeam.name, delta: 10 }, xpAmt: 20, pwrDelta: 0 },
                reactions: [{ senderIdx: 0, tone: "fire", text: pickFreshStoryTemplate(sr, "riv_r1", [`É isso que eu queria ouvir, professor! Vai sair faísca!`, `Agora sim! Vamos engolir {opp} em campo!`], vars) }]
              },
              {
                label: "Responder com frieza tática e concentração",
                hint: "+18 XP TEC · +12 Sintonia",
                quality: "GOOD",
                coachLine: pickFreshStoryTemplate(sr, "riv_c2", [
                  `Deixa o barulho com eles. Cabeça fria, passe cirúrgico e placar a nosso favor!`,
                  `Quem perde a cabeça cai na armadilha rival. Joguem com inteligência e vençam na bola.`
                ], vars),
                customEffects: { statXp: { stat: "tec", xp: 18 }, affPts: 12, pwrDelta: 0 },
                reactions: [{ senderIdx: 1, tone: "calm", text: pickFreshStoryTemplate(sr, "riv_r2", [`Frieza total. O placar vai falar por nós.`, `Pode deixar, professor, foco só no jogo.`], vars) }]
              }
            ]
          });
        }
      });
    }

    // E) Fome de Jogo dos Reservas (quando há reservas saudáveis >= 70%)
    const readyBench = benchList.filter((b) => !b.player?.injury && (typeof getPlayerCondition !== "function" || getPlayerCondition(b.player) >= 70));
    if (readyBench.length > 0 && !firedCycle.has("BENCH_HUNGER")) {
      candidates.push({
        weight: 1.6,
        kindKey: "BENCH_HUNGER",
        fn: () => {
          const benchP = readyBench[Math.floor(Math.random() * readyBench.length)];
          const ally = pickStoryDistinctAllies(starters, [], 1, ["MF", "FW"])[0];
          if (!benchP || !ally) return null;
          markFired("BENCH_HUNGER");
          const vars = getStoryNarrativeContextVars(t, sr, {
            heroEntry: benchP,
            allyEntry: ally,
            bench: benchP.player.name
          });
          return buildStoryEventChatObj({
            t,
            sr,
            idSuffix: `bench_${benchP.benchIdx}_${rep.toAbs}`,
            category: "ELOGIO",
            categoryLabel: "Banco & Disputa",
            categoryIcon: "🔥",
            badgeClass: "cat-banter",
            title: pickFreshStoryTemplate(sr, "bnc_title", [
              `{bench} pedindo passagem`,
              `Força do banco: {bench}`,
              `{bench} voando nos treinos`
            ], vars),
            oppName: vars.opp,
            speakers: [benchP, ally],
            lines: [
              {
                senderIdx: 0,
                tone: "fire",
                text: pickFreshStoryPersonaLine(sr, "bnc_open", benchP, {
                  COLD_ACE: [
                    `Tô inteiro fisicamente e afiado nas finalizações. Se aparecer janela em {stage}, entro pra decidir.`,
                    `Fiquei após o CT ajustando meu tempo de bola. Quando precisar contra {opp}, pode me soltar.`
                  ],
                  REBEL_TROLL: [
                    `Professor, tô zerado de cansaço aqui no banco só olhando kkk me coloca no segundo tempo pra incendiar {opp}!`,
                    `Minha perna tá coçando pra entrar e dar trabalho nessa zaga de {opp}!`
                  ],
                  DEFAULT: [
                    `Professor, tenho ficado até mais tarde treinando depois do CT. Se sobrar minuto contra {opp}, tô pronto pra fazer a diferença!`,
                    `Sinto que evoluí muito nessa semana, se precisar de perna fresca na {div}, pode contar comigo!`,
                    `Tô estudando os jogos de {opp} da arquibancada e pronto pra entrar se alguém cansar!`,
                    `Quando o segundo tempo apertar contra {opp}, minha energia tá intacta pra mudar o ritmo do time!`,
                    `Não importa se começar no banco, quero minutos em {stage} pra provar meu valor em campo!`,
                    `Venho voando nos coletivos 5×5! Se abrir espaço na escalação, tô preparado.`
                  ]
                }, vars)
              },
              {
                senderIdx: 1,
                tone: "happy",
                text: pickFreshStoryPersonaLine(sr, "bnc_ally", ally, {
                  CAPTAIN_FIRE: [
                    `Essa fome de jogo do {bench} empurra o time titular inteiro pra não acomodar!`,
                    `Temporada forte se ganha assim: todo mundo no banco pronto pra entrar decidindo!`
                  ],
                  DEFAULT: [
                    `Tenho visto o {bench} sobrar nos coletivos, tá pedindo passagem mesmo!`,
                    `Com {bench} nessa pilha no banco, quem cansar tem substituto à altura contra {opp}.`
                  ]
                }, vars)
              }
            ],
            choices: [
              {
                label: `Valorizar e dar treino extra ao ${benchP.player.name}`,
                hint: `+55 XP para ${benchP.player.name} · +16 Sintonia`,
                quality: "GREAT",
                coachLine: pickFreshStoryTemplate(sr, "bnc_c1", [
                  `Tô de olho em cada minuto seu, {bench}! Continua nesse nível que você vai entrar em campo.`,
                  `Postura exemplar, {bench}! Treina assim porque logo a oportunidade aparece na {div}.`
                ], vars),
                customEffects: { benchIdx: benchP.benchIdx, benchXp: 55, affPts: 16, chemDelta: 1, pwrDelta: 0 },
                reactions: [{ senderIdx: 0, tone: "fire", text: pickFreshStoryTemplate(sr, "bnc_r1", [`Pode deixar comigo, professor! Não vou desperdiçar!`, `Valeu pela confiança! Vou corresponder em campo!`], vars) }]
              },
              {
                label: "Manter disputa sadia no elenco todo",
                hint: "+35 XP no banco · +30 XP titulares · +1% Entrosamento",
                quality: "GOOD",
                coachLine: "Aqui ninguém tem vaga cativa. Quem entregar mais nos treinos e nos jogos conquista o espaço!",
                customEffects: { xpAmt: 30, benchIdx: benchP.benchIdx, benchXp: 35, chemDelta: 1, pwrDelta: 0 },
                reactions: [{ senderIdx: 1, tone: "fire", text: "Competitividade sadia é o que faz campeão!" }]
              }
            ]
          });
        }
      });
    }

    // F) Faíscas e Brigas Orgânicas no Vestiário
    if (!firedCycle.has("LOCKER_FRICTION") && typeof spawnProceduralBetaChat === "function") {
      const prevLm = t.lastMatchMemory;
      const postLossBoost = prevLm && !prevLm.won;
      const fricWeight = rt.teamIntensity === "heavy" || postLossBoost ? 1.85 : 1.05;
      candidates.push({
        weight: fricWeight,
        kindKey: "LOCKER_FRICTION",
        fn: () => {
          const ch = spawnProceduralBetaChat(t, "PROC_SQUAD_FRICTION", { allowBonusCap: true, forceSpawn: true });
          if (ch) markFired("LOCKER_FRICTION");
          return ch;
        }
      });
    }

    if (candidates.length > 0) {
      const totalW = candidates.reduce((s, c) => s + c.weight, 0);
      let roll = Math.random() * totalW;
      for (const cand of candidates) {
        roll -= cand.weight;
        if (roll <= 0) return cand.fn();
      }
      return candidates[candidates.length - 1].fn();
    }
    return null;
  };

  // Cadência orgânica sem poluir: no máximo 1 conversa contextual/espontânea por dia (e nunca se já houver >= 3 pendentes!)
  if (!opts.autoProtect) {
    if (spawned.length === 0 && unread < 3) {
      const ctxChat = buildEligibleContextualChat();
      if (ctxChat) {
        spawned.push(ctxChat);
        unread++;
      } else if (Math.random() < 0.55) {
        let sp = null;
        if (typeof spawnProceduralBetaChat === "function" && Math.random() < 0.65) {
          const storyProcPool = [
            "PROC_PRANK_CHAOS",
            "PROC_PANELINHA_CLIQUE",
            "PROC_EGO_SPOTLIGHT",
            "PROC_BENCH_REVOLT",
            "PROC_FRIENDSHIP_BOND_CHAT"
          ];
          const hasOpenFeud = typeof getActiveBetaArcsByState === "function" && getActiveBetaArcsByState("TRETA_ABERTA", t).length > 0;
          if (hasOpenFeud) storyProcPool.push("PROC_FEUD_FOLLOWUP", "PROC_FEUD_FOLLOWUP");
          const pickKind = storyProcPool[Math.floor(Math.random() * storyProcPool.length)];
          sp = spawnProceduralBetaChat(t, pickKind, { allowBonusCap: true });
        }
        if (!sp && typeof spawnSpontaneousTeamChat === "function") {
          sp = spawnSpontaneousTeamChat(t, null, { allowBonusCap: true });
        }
        if (sp) {
          spawned.push(sp);
          unread++;
        }
      }
    }
  } else {
    // Pulando dias ("Simular até o Jogo"): no máximo 1 evento contextual se houver espaço tranquilo
    if (spawned.length === 0 && unread < 2) {
      const ctxChat = buildEligibleContextualChat();
      if (ctxChat) {
        spawned.push(ctxChat);
        unread++;
      }
    }
  }

  return spawned;
}

const STORY_ACTIVE_TRAINING_TYPES = [
  {
    key: "geral",
    tag: "GERAL",
    title: "Treino Geral",
    shortLabel: "Geral",
    desc: "Equilibrado p/ todos · Foco natural por posição",
    baseXp: 38,
    focusXp: 38,
    focusRoles: ["GK", "DF", "MF", "FW"],
    primary: null,
    secondary: null,
    byRole: {
      FW: ["for", "vel"],
      MF: ["tec", "vel"],
      DF: ["def", "fis"],
      GK: ["def", "fis"]
    },
    iconKey: "formation"
  },
  {
    key: "for",
    tag: "FOR",
    title: "Finalização & Força",
    shortLabel: "Força",
    desc: "+FOR / +VEL · Destaque p/ Atacantes (FW)",
    baseXp: 35,
    focusXp: 44,
    focusRoles: ["FW"],
    primary: "for",
    secondary: "vel",
    iconKey: "iconShoesShoot"
  },
  {
    key: "tec",
    tag: "TEC",
    title: "Técnica & Controle",
    shortLabel: "Técnica",
    desc: "+TEC / +VEL · Destaque p/ Meias (MF)",
    baseXp: 35,
    focusXp: 44,
    focusRoles: ["MF"],
    primary: "tec",
    secondary: "vel",
    iconKey: "manualSkill"
  },
  {
    key: "def",
    tag: "DEF",
    title: "Defesa & Marcação",
    shortLabel: "Defesa",
    desc: "+DEF / +FIS · Destaque p/ Zaga e Goleiro (DF/GK)",
    baseXp: 35,
    focusXp: 44,
    focusRoles: ["DF", "GK"],
    primary: "def",
    secondary: "fis",
    iconKey: "itemSpikeBlock"
  },
  {
    key: "vel",
    tag: "VEL",
    title: "Velocidade & Arranque",
    shortLabel: "Velocidade",
    desc: "+VEL / +TEC · Destaque p/ FW e MF",
    baseXp: 36,
    focusXp: 42,
    focusRoles: ["FW", "MF"],
    primary: "vel",
    secondary: "tec",
    iconKey: "itemShoesThunder"
  },
  {
    key: "fis",
    tag: "FIS",
    title: "Físico & Resistência",
    shortLabel: "Físico",
    desc: "+FIS / +DEF · Destaque p/ DF, GK e MF",
    baseXp: 36,
    focusXp: 42,
    focusRoles: ["DF", "GK", "MF"],
    primary: "fis",
    secondary: "def",
    iconKey: "tpPendant"
  }
];

const STORY_TRAINING_INTENSITIES = {
  light: { key: "light", label: "Leve", xpMul: 0.72, condCost: 6, loadAdd: 3, statBonus: 0, desc: "0.72× XP · -6% ⚡" },
  normal: { key: "normal", label: "Padrão", xpMul: 1.0, condCost: 10, loadAdd: 6, statBonus: 0, desc: "1.0× XP · -10% ⚡" },
  heavy: { key: "heavy", label: "Pesada", xpMul: 1.25, condCost: 16, loadAdd: 10, statBonus: 0.30, desc: "1.25× XP · +XP extra de atributo (Bem+) · -16% ⚡" }
};

const STORY_TRAINING_TIERS = [
  { key: "poor", label: "Treinou Mal", short: "MAL", xpMul: 0.45, prim: 0, sec: 0, rank: 0 },
  { key: "normal", label: "Regular", short: "REGULAR", xpMul: 0.95, prim: 0.55, sec: 0, rank: 1 },
  { key: "good", label: "Treinou Bem", short: "BEM", xpMul: 1.22, prim: 0.8, sec: 0.35, rank: 2 },
  { key: "great", label: "Excelente!", short: "EXCELENTE", xpMul: 1.50, prim: 1.15, sec: 0.55, rank: 3 },
  { key: "perfect", label: "PERFEITO! ★", short: "PERFEITO ★", xpMul: 1.95, prim: 1.5, sec: 0.85, rank: 4 }
];

function computeStoryPlayerTrainingFactors(entry, t = state.tournament, sr = state.storyRun, squadChem = null) {
  const p = entry?.player || entry;
  const cond = p && typeof getPlayerCondition === "function" ? getPlayerCondition(p) : 100;
  const pResp = p?.id && typeof getPlayerRespectStatus === "function"
    ? getPlayerRespectStatus(p.id, t)
    : { score: 0, mood: "NEUTRAL", label: "Neutro" };
  const cResp = typeof getCoachRespectInfo === "function"
    ? getCoachRespectInfo(t)
    : { value: 66, tier: "MID" };
  const userRow = (sr?.league?.teams || []).find((tm) => tm && tm.isUser);
  const recentForm = Array.isArray(userRow?.form) ? userRow.form.slice(-3) : [];
  let formDelta = 0;
  recentForm.forEach((res) => {
    const ch = String(res || "").toUpperCase();
    if (ch === "W" || ch === "V") formDelta += 0.14;
    else if (ch === "L") formDelta -= 0.10;
  });

  const respNorm = Math.max(-0.55, Math.min(0.55, (Number(pResp.score) || 0) / 40));
  const teamNorm = ((Number(cResp.value) || 66) - 60) / 85;
  const condNorm = cond >= 78 ? 0.22 : cond < 48 ? -0.35 : cond < 62 ? -0.14 : 0.04;
  const moodScore = Math.max(-1, Math.min(1, respNorm + teamNorm * 0.55 + formDelta + condNorm));

  const effChem = typeof squadChem === "number"
    ? squadChem
    : (typeof calcSquadStats === "function" ? (calcSquadStats()?.chem || 50) : 50);
  const roster = getAllStoryRosterEntries(sr).map((e) => e.player).filter(Boolean);
  let linkPoints = 0;
  let linkCount = 0;
  if (p) {
    roster.forEach((other) => {
      if (!other || other === p || (other.id && p.id && other.id === p.id)) return;
      if (typeof hasFriendshipLinkBetween === "function" && hasFriendshipLinkBetween(p, other)) {
        linkPoints += 0.28;
        linkCount++;
      } else if (p.teamId && other.teamId && p.teamId === other.teamId) {
        linkPoints += 0.14;
        linkCount++;
      }
      if (typeof getPairAffinityEntry === "function") {
        const aff = getPairAffinityEntry(p, other, t);
        if ((aff?.points || 0) > 0) linkPoints += Math.min(0.20, (aff.points || 0) / 220);
      }
    });
  }
  const rosterSynergy = Math.min(1, linkPoints / 1.45);
  const synergyScore = Math.max(0, Math.min(1, (effChem / 100) * 0.55 + rosterSynergy * 0.45));

  const moodLabel = moodScore >= 0.4 ? "Ótimo Humor" : moodScore >= 0.1 ? "Animado" : moodScore <= -0.35 ? "Desanimado" : "Normal";
  const synergyLabel = synergyScore >= 0.72 ? "Alta Sinergia" : synergyScore >= 0.46 ? "Boa Sinergia" : "Baixa Sinergia";
  return { moodScore, synergyScore, cond, moodLabel, synergyLabel, linkCount };
}

function rollStoryTrainingOutcome(factors) {
  const f = factors || { moodScore: 0, synergyScore: 0.45, cond: 100 };
  const fatiguePen = (Number(f.cond) || 100) < 48 ? -0.35 : 0;
  const pos = (Number(f.moodScore) || 0) * 0.55 + ((Number(f.synergyScore) || 0) - 0.35) * 0.70 + fatiguePen;

  let pPerfect = Math.max(0.008, Math.min(0.07, 0.02 + Math.max(0, pos) * 0.042 + ((Number(f.cond) || 100) < 48 ? -0.01 : 0)));
  let pGreat = Math.max(0.04, Math.min(0.25, 0.105 + pos * 0.10));
  let pGood = Math.max(0.14, Math.min(0.44, 0.28 + pos * 0.13));
  let pPoor = Math.max(0.03, Math.min(0.36, 0.15 - pos * 0.12 + ((Number(f.cond) || 100) < 48 ? 0.12 : 0)));
  let pNormal = Math.max(0.12, 1 - (pPerfect + pGreat + pGood + pPoor));

  const total = pPerfect + pGreat + pGood + pNormal + pPoor;
  pPerfect /= total;
  pGreat /= total;
  pGood /= total;
  pNormal /= total;
  pPoor /= total;

  const r = Math.random();
  let acc = 0;
  let pickedKey = "normal";
  if (r < (acc += pPerfect)) pickedKey = "perfect";
  else if (r < (acc += pGreat)) pickedKey = "great";
  else if (r < (acc += pGood)) pickedKey = "good";
  else if (r < (acc += pNormal)) pickedKey = "normal";
  else pickedKey = "poor";

  const tier = STORY_TRAINING_TIERS.find((x) => x.key === pickedKey) || STORY_TRAINING_TIERS[1];
  return {
    ...tier,
    probs: { perfect: pPerfect, great: pGreat, good: pGood, normal: pNormal, poor: pPoor }
  };
}

function executeStoryActiveTraining(typeKey = "geral") {
  const t = state.tournament;
  const sr = state.storyRun;
  if (!t?.prep || !sr) return null;
  const mgr = ensureStoryManagerDayState(t, sr);
  const rt = ensureStoryDailyRoutine(sr);
  if (!canSpendStoryDayAction(mgr, 1)) {
    mgr.lastResultMsg = "Sem ações restantes hoje (3/3 usadas), durma no Dormitório para renovar.";
    renderTournamentScreen();
    return null;
  }
  if (typeof isStoryBetaMode === "function" && isStoryBetaMode() && typeof canSpendStoryBetaAgenda === "function") {
    if (!canSpendStoryBetaAgenda(1, mgr)) {
      mgr.lastResultMsg = "Sem turnos de Agenda restantes neste ciclo, durma ou avance para o Dia de Jogo.";
      renderTournamentScreen();
      return null;
    }
    consumeStoryBetaAgenda(1, mgr);
  }
  consumeStoryDayAction(mgr, 1);

  const tCfg = STORY_ACTIVE_TRAINING_TYPES.find((x) => x.key === typeKey) || STORY_ACTIVE_TRAINING_TYPES[0];
  const intKey = STORY_TRAINING_INTENSITIES[rt.teamIntensity] ? rt.teamIntensity : "normal";
  const intCfg = STORY_TRAINING_INTENSITIES[intKey];
  rt.teamFocus = tCfg.key;
  mgr.trainsDoneToday = (Number(mgr.trainsDoneToday) || 0) + 1;

  const squadChem = Math.round(typeof calcSquadStats === "function" ? (calcSquadStats()?.chem || 50) : 50);
  const allEntries = getAllStoryRosterEntries(sr);
  const counts = { perfect: 0, great: 0, good: 0, normal: 0, poor: 0, dm: 0 };
  const levelUps = [];
  const cards = [];
  const perfectPlayers = [];
  const poorPlayers = [];
  let moodSum = 0;
  let healthyCnt = 0;

  allEntries.forEach((e) => {
    const p = e.player;
    if (!p) return;
    const sprite = typeof getPlayerFormSprite === "function" ? getPlayerFormSprite(p, e.role) : (p.sprite || p.spriteUrl || "");
    if (p.injury && Number(p.injury.gamesLeft) > 0) {
      counts.dm++;
      cards.push({
        isInjured: true,
        name: p.name,
        role: e.role,
        isBench: Boolean(e.isBench),
        sprite,
        gamesLeft: Number(p.injury.gamesLeft) || 1
      });
      return;
    }

    const factors = computeStoryPlayerTrainingFactors(e, t, sr, squadChem);
    moodSum += factors.moodScore;
    healthyCnt++;
    const outcome = rollStoryTrainingOutcome(factors);
    counts[outcome.key] = (counts[outcome.key] || 0) + 1;
    if (outcome.key === "perfect") perfectPlayers.push(p);
    else if (outcome.key === "poor") poorPlayers.push(p);

    const isFocus = tCfg.focusRoles.includes(e.role);
    const baseXp = isFocus ? tCfg.focusXp : tCfg.baseXp;
    const xpGain = Math.max(10, Math.round(baseXp * intCfg.xpMul * outcome.xpMul));
    const isStoryOvr = typeof isStoryStatOvrMode === "function" && isStoryStatOvrMode();

    const ovrBefore = typeof getEffectiveOvr === "function" ? getEffectiveOvr(p, e.role) : (p.ovr || 75);
    const levelBefore = isStoryOvr ? ovrBefore : (typeof getPlayerLevel === "function" ? getPlayerLevel(p) : (Number(p.level) || 1));
    const xpBefore = Number(p.xp) || 0;
    const xpNeedBefore = typeof getXpForNextLevel === "function" ? Math.max(1, getXpForNextLevel(levelBefore)) : 185;
    const xpPctBefore = isStoryOvr && typeof getStoryPlayerDevProgressPct === "function"
      ? getStoryPlayerDevProgressPct(p, e.role)
      : (levelBefore >= 30 ? 100 : Math.max(2, Math.min(99, Math.round((xpBefore / xpNeedBefore) * 100))));

    const primKey = tCfg.primary || (tCfg.byRole?.[e.role]?.[0] || "tec");
    const secKey = tCfg.secondary || (tCfg.byRole?.[e.role]?.[1] || "vel");
    const appliedDeltas = {};
    const heavyBonus = outcome.rank >= 2 ? (intCfg.statBonus || 0) : 0;
    const primGain = outcome.prim + heavyBonus;
    const secGain = outcome.sec;
    if (primGain > 0) appliedDeltas[primKey] = (appliedDeltas[primKey] || 0) + primGain;
    if (secGain > 0) appliedDeltas[secKey] = (appliedDeltas[secKey] || 0) + secGain;
    let actualDeltas = {};
    if (Object.keys(appliedDeltas).length > 0) {
      const gainedList = applyStoryTargetedAttrGain(p, appliedDeltas, { role: e.role });
      if (isStoryOvr) {
        (Array.isArray(gainedList) ? gainedList : []).forEach((g) => {
          if (g && g.delta > 0) actualDeltas[g.key] = (actualDeltas[g.key] || 0) + g.delta;
        });
      } else {
        actualDeltas = { ...appliedDeltas };
      }
    }

    const condBefore = typeof getPlayerCondition === "function" ? getPlayerCondition(p) : 100;
    const drain = Math.max(3, intCfg.condCost + (isFocus && intKey === "heavy" ? 2 : 0) + (outcome.key === "perfect" ? -1 : 0));
    if (typeof adjustPlayerCondition === "function") adjustPlayerCondition(p, -drain);
    p.fatigueLoad = (Number(p.fatigueLoad) || 0) + intCfg.loadAdd;
    const condAfter = typeof getPlayerCondition === "function" ? getPlayerCondition(p) : condBefore;

    let xpRes = null;
    const effXpCall = isStoryOvr ? Math.max(8, Math.round(xpGain * 0.5)) : xpGain;
    if (typeof gainPlayerXp === "function") {
      xpRes = gainPlayerXp(p, effXpCall, e.role);
      if (isStoryOvr && xpRes?.statUps) {
        Object.entries(xpRes.statUps).forEach(([k, v]) => {
          if (v > 0) actualDeltas[k] = (actualDeltas[k] || 0) + v;
        });
      }
      if ((xpRes?.levelsGained || 0) > 0) {
        levelUps.push({ name: p.name, toLvl: isStoryOvr ? getEffectiveOvr(p, e.role) : getPlayerLevel(p) });
      }
    }
    const ovrAfter = typeof getEffectiveOvr === "function" ? getEffectiveOvr(p, e.role) : ovrBefore;
    const levelAfter = isStoryOvr ? ovrAfter : (typeof getPlayerLevel === "function" ? getPlayerLevel(p) : levelBefore);
    const curXp = Number(xpRes?.currentXp ?? p.xp ?? 0);
    const xpNeedAfter = typeof getXpForNextLevel === "function" ? Math.max(1, getXpForNextLevel(levelAfter)) : 185;
    const xpPctAfter = isStoryOvr && typeof getStoryPlayerDevProgressPct === "function"
      ? getStoryPlayerDevProgressPct(p, e.role)
      : (levelAfter >= 30 ? 100 : Math.max(6, Math.min(100, Math.round((curXp / xpNeedAfter) * 100))));
    const learnedMoves = Array.isArray(xpRes?.learnedMoves) ? [...xpRes.learnedMoves] : [];
    const totalDevShown = isStoryOvr
      ? Math.round(Math.max(xpRes?.xpGained || 0, Math.round(effXpCall * 0.55) + (primGain + secGain) * 12))
      : Math.round(xpRes?.xpGained || xpGain);

    cards.push({
      isInjured: false,
      name: p.name,
      role: e.role,
      isBench: Boolean(e.isBench),
      sprite,
      ovrBefore,
      ovrAfter,
      levelBefore,
      levelAfter,
      leveledUp: isStoryOvr ? ovrAfter > ovrBefore : levelAfter > levelBefore,
      xpGained: totalDevShown,
      xpPctBefore,
      xpPctAfter,
      deltas: actualDeltas,
      tier: { key: outcome.key, label: outcome.label, short: outcome.short, rank: outcome.rank },
      condBefore,
      condAfter,
      moodLabel: factors.moodLabel,
      synergyLabel: factors.synergyLabel,
      learnedMoves,
      isFocus
    });
  });

  if (typeof syncTeamEnergyFromConditions === "function") syncTeamEnergyFromConditions();
  if (perfectPlayers.length > 0 && typeof adjustCoachRespect === "function") {
    adjustCoachRespect(0, perfectPlayers.map((pl) => pl.id).filter(Boolean), 1, t);
  }
  if (perfectPlayers.length >= 2 && typeof addPairAffinityPoints === "function") {
    for (let i = 0; i < Math.min(perfectPlayers.length, 3); i++) {
      for (let j = i + 1; j < Math.min(perfectPlayers.length, 3); j++) {
        addPairAffinityPoints(perfectPlayers[i], perfectPlayers[j], 4, null, t);
      }
    }
  }
  if (poorPlayers.length > 0 && typeof adjustCoachRespect === "function") {
    adjustCoachRespect(0, poorPlayers.map((pl) => pl.id).filter(Boolean), -1, t);
  }

  cards.sort((a, b) => {
    if (Boolean(a.isInjured) !== Boolean(b.isInjured)) return a.isInjured ? 1 : -1;
    if (Boolean(b.leveledUp) !== Boolean(a.leveledUp)) return b.leveledUp ? 1 : -1;
    const rDiff = (b.tier?.rank ?? -1) - (a.tier?.rank ?? -1);
    if (rDiff !== 0) return rDiff;
    return (b.xpGained || 0) - (a.xpGained || 0);
  });

  const avgMood = healthyCnt > 0 ? moodSum / healthyCnt : 0;
  const teamMoodLabel = avgMood >= 0.35 ? "Ótimo Humor" : avgMood >= 0.08 ? "Clima Positivo" : avgMood <= -0.25 ? "Clima Tenso" : "Equilibrado";

  mgr.lastTrainReport = {
    typeKey: tCfg.key,
    typeLabel: tCfg.title,
    typeTag: tCfg.tag,
    intensityKey: intCfg.key,
    intensityLabel: intCfg.label,
    squadChem,
    teamMoodLabel,
    counts,
    levelUps,
    cards
  };
  mgr.activeLoc = "train_result";
  mgr.subLoc = null;
  mgr.activePickSlot = null;
  mgr.pickMode = "LOC";
  t.prep.phase = "STORY_MGR_PICK";
  mgr.lastResultMsg = `Treino ${tCfg.title} (${intCfg.label}) concluído! ${counts.perfect > 0 ? `★ ${counts.perfect} Perfeito! · ` : ""}${counts.great > 0 ? `${counts.great} Excelente · ` : ""}${levelUps.length > 0 ? `${levelUps.length} subida(s) de nível` : "Energia individual gasta."}`;
  mgr.log.unshift(mgr.lastResultMsg);
  if (mgr.log.length > 8) mgr.log = mgr.log.slice(0, 8);
  if (typeof playSfx === "function") playSfx(levelUps.length > 0 || counts.perfect > 0 ? "level_up" : "prep_reward");
  if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
  renderTournamentScreen();
  return mgr.lastTrainReport;
}

function runOneStoryRoutineDay(t, sr, mgr, opts = {}) {
  const rt = ensureStoryDailyRoutine(sr);
  const fromAbs = getStoryCurrentCalendarDay(sr);
  const fromMd = absDayToStoryMonthDay(fromAbs);
  const energyBefore = Math.round(typeof getTeamEnergy === "function" ? getTeamEnergy() : 100);
  const allEntries = getAllStoryRosterEntries(sr);
  const inSecretOrCoop = new Set();
  const levelUps = [];
  const playerTrainCards = [];
  const fCfg = { label: "Opcional no CT" };
  const iCfg = { label: "Descanso Noturno" };

  // 2) Centro Inabikari, Até 2 vagas individuais (Incorporação OU Técnica Especial OU Intensivo)
  const secretOutcomes = [];
  const nextSecretSlots = [];
  const existingKeshinSet = new Set();
  allEntries.forEach((e) => {
    if (e.player?.keshin?.name) existingKeshinSet.add(e.player.keshin.name);
  });

  rt.secretSlots.forEach((slot) => {
    const entry = resolveStoryRosterRef(slot.playerRef, sr);
    if (!entry) return;
    const pl = entry.player;
    const pid = String(pl.id || pl.name);
    const cond = typeof getPlayerCondition === "function" ? getPlayerCondition(pl) : 100;

    if (pl.injury && Number(pl.injury.gamesLeft) > 0) {
      secretOutcomes.push({ name: pl.name, kind: slot.kind, status: "DM", detail: "Em recuperação no Departamento Médico." });
      nextSecretSlots.push(slot);
      return;
    }
    if (opts.autoProtect && cond < 42) {
      secretOutcomes.push({ name: pl.name, kind: slot.kind, status: "POUPADO", detail: `Poupado automaticamente (energia baixa: ${cond}%).` });
      nextSecretSlots.push(slot);
      return;
    }

    inSecretOrCoop.add(slot.playerRef);
    if (typeof adjustPlayerCondition === "function") adjustPlayerCondition(pl, -17);
    pl.fatigueLoad = (Number(pl.fatigueLoad) || 0) + 14;

    if (slot.kind === "keshin" && pl.keshin) {
      if (sr.trainingProgress?.keshin && pid in sr.trainingProgress.keshin) {
        delete sr.trainingProgress.keshin[pid];
      }
      return;
    }

    if (slot.kind === "keshin" && !pl.keshin) {
      const gain = cond >= 65 ? (36 + Math.floor(Math.random() * 13)) : cond >= 45 ? (24 + Math.floor(Math.random() * 11)) : (10 + Math.floor(Math.random() * 9));
      const curProg = Number(sr.trainingProgress.keshin[pid]) || 0;
      const nextProg = Math.min(100, curProg + gain);
      if (nextProg >= 100) {
        const kesh = typeof pickCanonicalKeshinForPlayer === "function"
          ? pickCanonicalKeshinForPlayer(pl, entry.role, existingKeshinSet, Math.floor(Math.random() * 9999))
          : null;
        if (kesh) {
          pl.keshin = kesh;
          existingKeshinSet.add(kesh.name);
          delete sr.trainingProgress.keshin[pid];
          if (typeof purgeCompletedKeshinProgress === "function") purgeCompletedKeshinProgress(sr);
          secretOutcomes.push({ name: pl.name, playerRef: slot.playerRef, kind: "keshin", status: "CONCLUIDO", keshinName: kesh.name, detail: `Despertou Incorporação: ${kesh.name}!` });
        } else {
          sr.trainingProgress.keshin[pid] = 100;
          nextSecretSlots.push(slot);
          secretOutcomes.push({ name: pl.name, kind: "keshin", status: "PROGRESSO", detail: `Sintonia Keshin em 100% (+${gain}%).` });
        }
      } else {
        sr.trainingProgress.keshin[pid] = nextProg;
        nextSecretSlots.push(slot);
        secretOutcomes.push({ name: pl.name, kind: "keshin", status: "PROGRESSO", detail: `Incorporação: +${gain}% (total ${nextProg}%)` });
      }
    } else if (slot.kind === "move") {
      const cat = ["SH", "OF", "DF", "GK"].includes(slot.moveCat) ? slot.moveCat : getStoryDefaultMoveCatForRole(entry.role);
      const mKey = `${pid}:${cat}`;
      const gain = cond >= 65 ? (48 + Math.floor(Math.random() * 21)) : cond >= 45 ? (30 + Math.floor(Math.random() * 15)) : (12 + Math.floor(Math.random() * 11));
      const curProg = Number(sr.trainingProgress.move[mKey]) || 0;
      const nextProg = Math.min(100, curProg + gain);
      if (nextProg >= 100) {
        const learned = pickStoryMoveForCategory(pl, cat, entry.role);
        delete sr.trainingProgress.move[mKey];
        secretOutcomes.push({ name: pl.name, playerRef: slot.playerRef, kind: "move", cat, status: "CONCLUIDO", moveName: learned?.move || "Nova Técnica", detail: `Aprendeu ${learned?.move || "Nova Técnica"} (${cat})!` });
      } else {
        sr.trainingProgress.move[mKey] = nextProg;
        nextSecretSlots.push(slot);
        secretOutcomes.push({ name: pl.name, kind: "move", status: "PROGRESSO", detail: `Técnica ${cat}: +${gain}% (total ${nextProg}%)` });
      }
    } else {
      const statXpAmt = cond >= 45 ? 28 : 16;
      const xpAmt = cond >= 45 ? 40 : 22;
      let upNote = "";
      if (typeof grantPlayerStatXp === "function") {
        const gRes = grantPlayerStatXp(pl, entry.role, { [entry.role === "FW" ? "for" : entry.role === "MF" ? "tec" : "def"]: statXpAmt });
        const upList = Object.entries(gRes?.statUps || {}).filter(([, v]) => v > 0).map(([k, v]) => `↑ +${v} ${k.toUpperCase()}!`);
        if (upList.length) upNote = ` (${upList.join(", ")})`;
      } else {
        applyStoryAttrGain(pl, entry.role, cond >= 45 ? 1.2 : 0.7);
      }
      if (typeof gainPlayerXp === "function") {
        const xr = gainPlayerXp(pl, xpAmt, entry.role);
        if ((xr?.levelsGained || 0) > 0) levelUps.push({ name: pl.name, toLvl: getPlayerLevel(pl) });
      }
      nextSecretSlots.push(slot);
      secretOutcomes.push({ name: pl.name, kind: "stat", status: "PROGRESSO", detail: `Intensivo Individual: +${statXpAmt} XP de Atributo${upNote} · +${xpAmt} XP` });
    }
  });
  rt.secretSlots = nextSecretSlots;

  // 3) Laboratório de Técnica Conjunta (só executa quando "Começar Treino" estiver ativo!)
  let coopOutcome = null;
  if (rt.coopTraining.active && rt.coopTraining.playerRefs.length >= 2) {
    const coopEntries = rt.coopTraining.playerRefs.map((ref) => resolveStoryRosterRef(ref, sr)).filter(Boolean);
    const cat = ["SH", "OF", "DF", "GK"].includes(rt.coopTraining.moveCat) ? rt.coopTraining.moveCat : "SH";
    if (coopEntries.length >= 2) {
      const est = estimateStoryCoopSuccessChance(coopEntries, t);
      const anyInjured = coopEntries.some((e) => e.player?.injury && Number(e.player.injury.gamesLeft) > 0);
      if (anyInjured || (opts.autoProtect && est.avgCond < 42)) {
        coopOutcome = {
          status: "POUPADO",
          names: coopEntries.map((e) => e.player.name),
          cat,
          detail: anyInjured ? "Grupo aguardando liberação do DM para treinar junto." : `Poupados na simulação (energia média baixa: ${est.avgCond}%).`
        };
      } else {
        coopEntries.forEach((e) => {
          inSecretOrCoop.add(e.refKey);
          if (typeof adjustPlayerCondition === "function") adjustPlayerCondition(e.player, -15);
          e.player.fatigueLoad = (Number(e.player.fatigueLoad) || 0) + 11;
        });
        const cKey = getStoryCoopProgressKey(coopEntries, cat);
        const curProg = Number(sr.trainingProgress.coop[cKey]) || 0;
        const roll = Math.random();
        let gain = 6;
        let statusTag = "FALHOU";
        let note = "Sincronia não encaixou hoje (desgaste sem avanço limpo).";
        if (roll < est.chance) {
          gain = 48 + Math.floor(Math.random() * 19);
          statusTag = "SUCESSO";
          note = `Encaixe excelente! +${gain}% na sintonia conjunta (${cat}).`;
        } else if (roll < est.chance + 0.22) {
          gain = 18 + Math.floor(Math.random() * 9);
          statusTag = "PARCIAL";
          note = `Ritmo quase encaixou: +${gain}% de progresso (${cat}).`;
        } else {
          gain = 4 + Math.floor(Math.random() * 7);
        }
        const affAdd = statusTag === "SUCESSO" ? 10 : statusTag === "PARCIAL" ? 4 : 1;
        if (typeof addPairAffinityPoints === "function") {
          for (let i = 0; i < coopEntries.length; i++) {
            for (let j = i + 1; j < coopEntries.length; j++) {
              addPairAffinityPoints(coopEntries[i].player, coopEntries[j].player, affAdd, "coopMoves", t);
            }
          }
        }
        const nextProg = Math.min(100, curProg + gain);
        if (nextProg >= 100) {
          let taught = typeof teachCoopMoveToGroup === "function" ? teachCoopMoveToGroup(coopEntries, 1, cat) : { learned: false };
          if (!taught?.learned) {
            const prefix = coopEntries.length >= 3 ? "TRIO" : "DUO";
            const pool = (typeof COOP_LEARNABLE_MOVES === "object" && COOP_LEARNABLE_MOVES[`${prefix}_${cat}`]) || ["Sincronia Inazuma"];
            const mv = pool[Math.floor(Math.random() * pool.length)];
            coopEntries.forEach((e) => {
              const partnerIds = coopEntries.filter((x) => x.player.id !== e.player.id).map((x) => String(x.player.id));
              const partnerNames = coopEntries.filter((x) => x.player.id !== e.player.id).map((x) => x.player.name);
              if (typeof learnPlayerMove === "function") {
                learnPlayerMove(e.player, mv, cat, {
                  source: "coop",
                  coopTier: prefix,
                  partnerIds,
                  partnerNames,
                  role: e.role || e.player.pos,
                  front: true
                });
              } else {
                if (!e.player.moves) e.player.moves = { SH: [], OF: [], DF: [], GK: [] };
                if (!Array.isArray(e.player.moves[cat])) e.player.moves[cat] = [];
                if (!e.player.moves[cat].includes(mv)) e.player.moves[cat].unshift(mv);
                if (!Array.isArray(e.player.learnedCoopMoves)) e.player.learnedCoopMoves = [];
                if (!e.player.learnedCoopMoves.some((m) => m?.move === mv)) {
                  e.player.learnedCoopMoves.push({ move: mv, cat, tier: prefix, partnerIds, partnerNames });
                }
              }
            });
            taught = { learned: true, move: mv, cat, tier: prefix };
          }
          delete sr.trainingProgress.coop[cKey];
          rt.coopTraining.playerRefs = [];
          rt.coopTraining.active = false;
          coopOutcome = {
            status: "CONCLUIDO",
            names: coopEntries.map((e) => e.player.name),
            cat,
            moveName: taught.move,
            progress: 100,
            detail: `Nova Técnica Conjunta (${cat}) dominada: ${taught.move}!`
          };
        } else {
          sr.trainingProgress.coop[cKey] = nextProg;
          coopOutcome = {
            status: statusTag,
            names: coopEntries.map((e) => e.player.name),
            cat,
            progress: nextProg,
            detail: `${note} (${nextProg}%)`
          };
        }
      }
    }
  }

  // 4) Descanso Noturno + Fisioterapia
  const physioSet = new Set(rt.physioRefs);
  const physioNotes = [];
  allEntries.forEach((e) => {
    const isHeavy = inSecretOrCoop.has(e.refKey);
    const nightGain = isHeavy ? 8 : 22;
    const loadDrop = isHeavy ? 5 : 14;
    if (typeof adjustPlayerCondition === "function") adjustPlayerCondition(e.player, nightGain);
    e.player.fatigueLoad = Math.max(0, (Number(e.player.fatigueLoad) || 0) - loadDrop);
    if (physioSet.has(e.refKey)) {
      if (typeof adjustPlayerCondition === "function") adjustPlayerCondition(e.player, 18);
      e.player.fatigueLoad = Math.max(0, (Number(e.player.fatigueLoad) || 0) - 24);
      let clearedByPhysio = false;
      if (e.player.injury && Number(e.player.injury.gamesLeft) > 0) {
        e.player.injury.gamesLeft = Math.max(0, Number(e.player.injury.gamesLeft) - 1);
        if (e.player.injury.gamesLeft <= 0) {
          e.player.injury = null;
          clearedByPhysio = true;
        }
      }
      physioNotes.push(`${e.player.name} (+18% Fisio${clearedByPhysio ? " · Alta!" : ""})`);
      if (clearedByPhysio) (e._physioHealedName = e.player.name);
    }
  });
  const physioHealed = allEntries.filter((e) => e._physioHealedName).map((e) => { const nm = e._physioHealedName; delete e._physioHealedName; return nm; });
  const healedDm = [...physioHealed, ...(typeof healStoryInjuriesBy === "function" ? healStoryInjuriesBy(1) : [])];
  rt.physioRefs = (rt.physioRefs || []).filter((ref) => {
    const ent = resolveStoryRosterRef(ref, sr);
    return Boolean(ent?.player?.injury && Number(ent.player.injury.gamesLeft) > 0);
  });
  if (typeof syncTeamEnergyFromConditions === "function") syncTeamEnergyFromConditions();

  const targetAbs = mgr.dayMatchTargetAbs || 210;
  const toAbs = Math.min(targetAbs, fromAbs + 1);
  const toMd = setStoryCalendarAbsDay(toAbs, sr);
  const energyAfter = Math.round(typeof getTeamEnergy === "function" ? getTeamEnergy() : 100);
  mgr.scrim5v5DoneToday = false;
  mgr.trainsDoneToday = 0;
  mgr.hibikiUsedThisCycle = false;
  mgr.hibikiPickedRefs = [];
  mgr.actionsLeft = mgr.maxActions || 3;
  ensureStoryDailyRoutine(sr);

  const repObj = {
    fromAbs,
    fromDay: fromMd.day,
    fromMonth: fromMd.month,
    toAbs,
    toDay: toMd.day,
    toMonth: toMd.month,
    focusLabel: fCfg.label,
    intensityLabel: iCfg.label,
    energyBefore,
    energyAfter,
    levelUps,
    playerTrainCards,
    secretOutcomes,
    coopOutcome,
    physioNotes,
    healedDm,
    newChats: []
  };
  repObj.newChats = typeof spawnStoryDailyInaZapEvents === "function"
    ? spawnStoryDailyInaZapEvents(t, sr, repObj, opts)
    : [];
  return repObj;
}

function executeStoryManagerAction(actionKey, subKey = null) {
  const t = state.tournament;
  const sr = state.storyRun;
  if (!t?.prep || !sr) return;
  const mgr = ensureStoryManagerDayState(t, sr);
  const rt = ensureStoryDailyRoutine(sr);

  if (actionKey === "open_loc") {
    const loc = subKey || "ct";
    if (loc === "shop" && mgr.shopOffer?.claimed) {
      mgr.lastResultMsg = "Loja de Inazuma: promoção já resgatada neste ciclo.";
      renderTournamentScreen();
      return;
    }
    const hasPendingCampinho = typeof getPendingCampinhoRecruitTarget === "function" && Boolean(getPendingCampinhoRecruitTarget(sr));
    if (loc === "riverbank" && !hasPendingCampinho && mgr.scrim5v5DoneToday && mgr.freeAgent5v5DoneThisCycle && mgr.friendlyDoneThisCycle) {
      mgr.lastResultMsg = "Campinho concluído por hoje!";
      renderTournamentScreen();
      return;
    }
    if (loc === "rival") {
      const nextStage = t.stages?.[t.prep?.nextStageIdx ?? t.stageIndex ?? 0];
      if (!nextStage?.oppTeam || mgr.encounterDone) {
        mgr.activeLoc = null;
        mgr.pickMode = null;
        t.prep.phase = "CHOOSE_LOC";
        renderTournamentScreen();
        return;
      }
      mgr.encounterData = buildStoryCityRivalEncounterData(nextStage, sr);
      applyStoryCityRivalEncounterOutcome(mgr.encounterData, nextStage, sr, t, mgr);
    }
    mgr.activeLoc = loc;
    mgr.subLoc = null;
    mgr.activePickSlot = null;
    mgr.lastActionResult = null;
    mgr.pickMode = "LOC";
    mgr.secretEditSlotIdx = null;
    mgr.secretTempPlayerRef = null;
    mgr.shopSelectedItemId = null;
    t.prep.phase = "STORY_MGR_PICK";
    renderTournamentScreen();
    return;
  }

  if (actionKey === "open_subloc") {
    mgr.subLoc = subKey || null;
    mgr.activePickSlot = null;
    if (mgr.activeLoc === "inabikari" && mgr.subLoc === "move" && !["SH", "OF", "DF", "GK"].includes(mgr.inabikariMoveCat)) {
      mgr.inabikariMoveCat = "SH";
    }
    renderTournamentScreen();
    return;
  }

  if (actionKey === "back_subloc") {
    mgr.subLoc = null;
    mgr.activePickSlot = null;
    mgr.shopSelectedItemId = null;
    renderTournamentScreen();
    return;
  }

  if (actionKey === "pick_slot") {
    const [bucket, idxRaw] = String(subKey || "").split(":");
    const idx = Math.max(0, Number(idxRaw) || 0);
    if (["keshin", "move", "coop", "physio"].includes(bucket)) {
      const same = mgr.activePickSlot && mgr.activePickSlot.bucket === bucket && mgr.activePickSlot.slotIdx === idx;
      mgr.activePickSlot = same ? null : { bucket, slotIdx: idx };
      renderTournamentScreen();
    }
    return;
  }

  if (actionKey === "close_pick_slot") {
    mgr.activePickSlot = null;
    renderTournamentScreen();
    return;
  }

  if (actionKey === "slot_clear") {
    const [bucket, idxRaw] = String(subKey || "").split(":");
    const idx = Number(idxRaw);
    if (Number.isFinite(idx) && idx >= 0) {
      if (bucket === "keshin" || bucket === "move") {
        const matchIndices = [];
        rt.secretSlots.forEach((sl, rawI) => { if (sl?.kind === bucket) matchIndices.push(rawI); });
        if (idx < matchIndices.length) rt.secretSlots.splice(matchIndices[idx], 1);
      } else if (bucket === "secret" && idx < rt.secretSlots.length) {
        rt.secretSlots.splice(idx, 1);
      } else if (bucket === "coop") {
        if (rt.coopTraining.active) {
          mgr.lastResultMsg = "Treino conjunto ativo! Clique em Cancelar Treino para alterar.";
          renderTournamentScreen();
          return;
        }
        if (idx < rt.coopTraining.playerRefs.length) rt.coopTraining.playerRefs.splice(idx, 1);
      } else if (bucket === "physio" && idx < rt.physioRefs.length) {
        rt.physioRefs.splice(idx, 1);
      }
      mgr.activePickSlot = null;
      if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
      renderTournamentScreen();
    }
    return;
  }

  if (actionKey === "action_result_close" || actionKey === "day_report_close") {
    const wasMatchDayReport = Boolean(actionKey === "day_report_close" && mgr.lastDayReport?.isMatchDayArrival);
    mgr.activeLoc = null;
    mgr.subLoc = null;
    mgr.activePickSlot = null;
    mgr.lastActionResult = null;
    mgr.pickMode = null;
    t.prep.phase = "CHOOSE_LOC";
    if (wasMatchDayReport && typeof window !== "undefined") {
      window._pmdAnimatedStageKey = null;
    }
    renderTournamentScreen();
    return;
  }

  if (actionKey === "secret_assign_keshin" || actionKey === "secret_assign_move") {
    const ref = subKey;
    const targetKind = actionKey === "secret_assign_keshin" ? "keshin" : "move";
    const resolved = resolveStoryRosterRef(ref, sr);
    if (!resolved) return;

    const lock = getStoryPlayerActivityLock(ref, targetKind, sr);
    if (lock.locked) {
      mgr.lastResultMsg = `🔒 ${lock.reason}`;
      renderTournamentScreen();
      return;
    }

    const pickSlotIdx = mgr.activePickSlot?.bucket === targetKind ? mgr.activePickSlot.slotIdx : null;
    const sameKindRawIndices = [];
    rt.secretSlots.forEach((s, rawI) => { if (s?.kind === targetKind) sameKindRawIndices.push(rawI); });
    const existingKindSlotPos = sameKindRawIndices.findIndex((rawI) => rt.secretSlots[rawI]?.playerRef === ref);
    const slotIdxForCat = pickSlotIdx !== null
      ? Math.max(0, Math.min(1, Number(pickSlotIdx) || 0))
      : Math.min(1, sameKindRawIndices.length);
    const moveCat = (Array.isArray(mgr.inabikariMoveCats) && ["SH", "OF", "DF", "GK"].includes(mgr.inabikariMoveCats[slotIdxForCat]))
      ? mgr.inabikariMoveCats[slotIdxForCat]
      : (mgr.inabikariMoveCat || (slotIdxForCat === 1 ? "OF" : "SH"));

    if (targetKind === "keshin") {
      if (pickSlotIdx !== null) {
        if (sameKindRawIndices.length > 0) {
          rt.secretSlots[sameKindRawIndices[0]] = { playerRef: ref, kind: "keshin", moveCat: "SH" };
        } else {
          rt.secretSlots.push({ playerRef: ref, kind: "keshin", moveCat: "SH" });
        }
        mgr.activePickSlot = null;
      } else if (existingKindSlotPos >= 0) {
        rt.secretSlots.splice(sameKindRawIndices[existingKindSlotPos], 1);
      } else if (sameKindRawIndices.length >= 1) {
        rt.secretSlots[sameKindRawIndices[0]] = { playerRef: ref, kind: "keshin", moveCat: "SH" };
      } else {
        rt.secretSlots.push({ playerRef: ref, kind: "keshin", moveCat: "SH" });
      }
    } else {
      if (pickSlotIdx !== null) {
        if (existingKindSlotPos >= 0 && existingKindSlotPos !== pickSlotIdx) {
          mgr.lastResultMsg = `${resolved.player.name} já está na outra vaga de Técnica Especial!`;
          renderTournamentScreen();
          return;
        }
        if (pickSlotIdx < sameKindRawIndices.length) {
          rt.secretSlots[sameKindRawIndices[pickSlotIdx]] = { playerRef: ref, kind: "move", moveCat };
        } else if (sameKindRawIndices.length < 2) {
          rt.secretSlots.push({ playerRef: ref, kind: "move", moveCat });
        }
        mgr.activePickSlot = null;
      } else if (existingKindSlotPos >= 0) {
        const curRaw = rt.secretSlots[sameKindRawIndices[existingKindSlotPos]];
        if (curRaw.moveCat === moveCat) {
          rt.secretSlots.splice(sameKindRawIndices[existingKindSlotPos], 1);
        } else {
          curRaw.moveCat = moveCat;
        }
      } else if (sameKindRawIndices.length >= 2) {
        mgr.lastResultMsg = "As 2 vagas de Técnica Especial já estão ocupadas! Remova uma para trocar.";
        renderTournamentScreen();
        return;
      } else {
        rt.secretSlots.push({ playerRef: ref, kind: "move", moveCat });
      }
    }
    if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
    renderTournamentScreen();
    return;
  }

  if (actionKey === "train_run") {
    executeStoryActiveTraining(subKey || "geral");
    return;
  }

  if (actionKey === "ct_focus") {
    if (["geral", "for", "tec", "def", "vel", "fis", "all", "attack", "midfield", "defense", "gk"].includes(subKey)) {
      rt.teamFocus = subKey;
      const tObj = typeof STORY_ACTIVE_TRAINING_TYPES !== "undefined" ? STORY_ACTIVE_TRAINING_TYPES.find((x) => x.key === subKey) : null;
      mgr.lastResultMsg = `Tipo de treino selecionado: ${tObj?.title || subKey}.`;
    }
    if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
    renderTournamentScreen();
    return;
  }

  if (actionKey === "ct_int") {
    if (["light", "normal", "heavy"].includes(subKey)) {
      rt.teamIntensity = subKey;
      mgr.lastResultMsg = `Intensidade do CT ajustada para ${subKey === "light" ? "Leve" : subKey === "heavy" ? "Pesada" : "Padrão"}.`;
    }
    if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
    renderTournamentScreen();
    return;
  }

  if (actionKey === "secret_open") {
    const idx = Math.max(0, Math.min(1, Number(subKey) || 0));
    mgr.secretEditSlotIdx = idx;
    mgr.secretTempPlayerRef = rt.secretSlots[idx]?.playerRef || null;
    renderTournamentScreen();
    return;
  }

  if (actionKey === "secret_player") {
    mgr.secretTempPlayerRef = subKey;
    const resolved = resolveStoryRosterRef(subKey, sr);
    const idx = Math.max(0, Math.min(1, Number(mgr.secretEditSlotIdx ?? rt.secretSlots.length)));
    if (resolved) {
      assignPlayerToRoutineBucket(sr, subKey, "secret");
      const existing = rt.secretSlots[idx] || {};
      const defaultKind = resolved.player?.keshin ? "move" : (existing.kind || "keshin");
      const defCat = getStoryDefaultMoveCatForRole(resolved.role);
      const entry = {
        playerRef: subKey,
        kind: defaultKind === "keshin" && resolved.player?.keshin ? "move" : defaultKind,
        moveCat: existing.moveCat || defCat
      };
      if (idx < rt.secretSlots.length) rt.secretSlots[idx] = entry;
      else if (rt.secretSlots.length < 2) rt.secretSlots.push(entry);
      mgr.secretEditSlotIdx = Math.min(idx, rt.secretSlots.length - 1);
      mgr.lastResultMsg = `Inabikari Vaga ${mgr.secretEditSlotIdx + 1}: ${resolved.player.name} escalado!`;
    }
    if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
    renderTournamentScreen();
    return;
  }

  if (actionKey === "secret_goal") {
    const idx = Math.max(0, Math.min(1, Number(mgr.secretEditSlotIdx ?? 0)));
    const slot = rt.secretSlots[idx];
    if (slot && ["keshin", "move", "stat"].includes(subKey)) {
      const resolved = resolveStoryRosterRef(slot.playerRef, sr);
      if (subKey === "keshin" && resolved?.player?.keshin) {
        mgr.lastResultMsg = `${resolved.player.name} já possui Incorporação (${resolved.player.keshin.name})!`;
      } else {
        slot.kind = subKey;
        mgr.lastResultMsg = `Meta da Vaga ${idx + 1} atualizada para ${subKey === "keshin" ? "Despertar Incorporação" : subKey === "move" ? "Aprender Técnica Especial" : "Treino Intensivo (+Status)"}.`;
      }
    }
    if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
    renderTournamentScreen();
    return;
  }

  if (actionKey === "move_slot_cat") {
    const [idxRaw, cat] = String(subKey || "").split(":");
    const slotIdx = Math.max(0, Math.min(1, Number(idxRaw) || 0));
    if (["SH", "OF", "DF", "GK"].includes(cat)) {
      if (!Array.isArray(mgr.inabikariMoveCats) || mgr.inabikariMoveCats.length < 2) {
        mgr.inabikariMoveCats = ["SH", "OF"];
      }
      mgr.inabikariMoveCats[slotIdx] = cat;
      mgr.inabikariMoveCat = cat;
      const moveSlotsOnly = rt.secretSlots.filter((sl) => sl?.kind === "move");
      if (moveSlotsOnly[slotIdx]) {
        moveSlotsOnly[slotIdx].moveCat = cat;
      }
    }
    if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
    renderTournamentScreen();
    return;
  }

  if (actionKey === "secret_cat") {
    if (["SH", "OF", "DF", "GK"].includes(subKey)) {
      if (!Array.isArray(mgr.inabikariMoveCats) || mgr.inabikariMoveCats.length < 2) {
        mgr.inabikariMoveCats = ["SH", "OF"];
      }
      const targetMoveIdx = mgr.activePickSlot?.bucket === "move"
        ? Math.max(0, Math.min(1, Number(mgr.activePickSlot.slotIdx) || 0))
        : 0;
      mgr.inabikariMoveCats[targetMoveIdx] = subKey;
      mgr.inabikariMoveCat = subKey;
      if (mgr.subLoc === "move") {
        const moveSlotsOnly = rt.secretSlots.filter((sl) => sl?.kind === "move");
        if (moveSlotsOnly[targetMoveIdx]) moveSlotsOnly[targetMoveIdx].moveCat = subKey;
      } else {
        const idx = Math.max(0, Math.min(1, Number(mgr.secretEditSlotIdx ?? 0)));
        const slot = rt.secretSlots[idx];
        if (slot) {
          slot.moveCat = subKey;
          slot.kind = "move";
        }
      }
    }
    if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
    renderTournamentScreen();
    return;
  }

  if (actionKey === "secret_clear") {
    const idx = Math.max(0, Math.min(1, Number(subKey)));
    if (Number.isFinite(idx) && idx >= 0 && idx < rt.secretSlots.length) {
      rt.secretSlots.splice(idx, 1);
    }
    mgr.secretEditSlotIdx = null;
    mgr.secretTempPlayerRef = null;
    if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
    renderTournamentScreen();
    return;
  }

  if (actionKey === "coop_cat") {
    if (rt.coopTraining.active) {
      mgr.lastResultMsg = "Treino conjunto em andamento! Cancele para mudar o tipo.";
      renderTournamentScreen();
      return;
    }
    if (["SH", "OF", "DF", "GK"].includes(subKey)) {
      rt.coopTraining.moveCat = subKey;
    }
    if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
    renderTournamentScreen();
    return;
  }

  if (actionKey === "coop_player") {
    if (rt.coopTraining.active) {
      mgr.lastResultMsg = "Treino conjunto em andamento! Cancele o treino para trocar jogadores.";
      renderTournamentScreen();
      return;
    }
    const ref = subKey;
    const lock = getStoryPlayerActivityLock(ref, "coop", sr);
    if (lock.locked) {
      mgr.lastResultMsg = `🔒 ${lock.reason}`;
      renderTournamentScreen();
      return;
    }
    const existingIdx = rt.coopTraining.playerRefs.indexOf(ref);
    const pickSlotIdx = mgr.activePickSlot?.bucket === "coop" ? mgr.activePickSlot.slotIdx : null;
    if (pickSlotIdx !== null) {
      if (existingIdx >= 0 && existingIdx !== pickSlotIdx) {
        mgr.lastResultMsg = "Atleta já escalado em outro espaço da Conjunta!";
        renderTournamentScreen();
        return;
      }
      if (pickSlotIdx < rt.coopTraining.playerRefs.length) {
        rt.coopTraining.playerRefs[pickSlotIdx] = ref;
      } else if (rt.coopTraining.playerRefs.length < 3 && resolveStoryRosterRef(ref, sr)) {
        rt.coopTraining.playerRefs.push(ref);
      }
      mgr.activePickSlot = null;
    } else if (existingIdx >= 0) {
      rt.coopTraining.playerRefs.splice(existingIdx, 1);
    } else if (rt.coopTraining.playerRefs.length < 3 && resolveStoryRosterRef(ref, sr)) {
      rt.coopTraining.playerRefs.push(ref);
    }
    if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
    renderTournamentScreen();
    return;
  }

  if (actionKey === "coop_clear") {
    if (rt.coopTraining.active) {
      mgr.lastResultMsg = "Cancele o treino conjunto antes de limpar.";
      renderTournamentScreen();
      return;
    }
    rt.coopTraining.playerRefs = [];
    mgr.activePickSlot = null;
    if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
    renderTournamentScreen();
    return;
  }

  if (actionKey === "coop_start") {
    if ((rt.coopTraining.playerRefs || []).length < 2) {
      mgr.lastResultMsg = "Selecione pelo menos 2 jogadores para começar o Treino Conjunto.";
      renderTournamentScreen();
      return;
    }
    rt.coopTraining.active = true;
    mgr.activePickSlot = null;
    mgr.lastResultMsg = `Treino Conjunto (${rt.coopTraining.moveCat}) iniciado! Eles seguirão treinando até concluir ou você cancelar.`;
    if (typeof playSfx === "function") playSfx("prep_reward");
    if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
    renderTournamentScreen();
    return;
  }

  if (actionKey === "coop_cancel") {
    rt.coopTraining.active = false;
    rt.coopTraining.playerRefs = [];
    mgr.activePickSlot = null;
    mgr.lastResultMsg = "Treino Conjunto cancelado, vagas liberadas!";
    if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
    renderTournamentScreen();
    return;
  }

  if (actionKey === "shop_item") {
    if (mgr.shopOffer?.claimed) return;
    mgr.shopSelectedItemId = subKey;
    mgr.subLoc = "shop_player";
    renderTournamentScreen();
    return;
  }

  if (actionKey === "shop_player") {
    if (mgr.shopOffer?.claimed || !mgr.shopSelectedItemId) return;
    const rawItemDef = (mgr.shopOffer.items || []).find((x) => x.id === mgr.shopSelectedItemId)
      || findStoryShopItemById(mgr.shopSelectedItemId);
    const itemDef = rawItemDef ? (findStoryShopItemById(rawItemDef.id) || rawItemDef) : null;
    const target = resolveStoryRosterRef(subKey, sr);
    if (!itemDef || !target) return;
    const isManual = itemDef.kind === "TECH_MANUAL" || Boolean(itemDef.teachMove);
    const preCheck = typeof canPlayerEquipItem === "function"
      ? canPlayerEquipItem(target.player, itemDef)
      : { ok: true, reason: "" };
    if (!preCheck.ok) {
      mgr.lastResultMsg = `${target.player.name}: ${preCheck.reason || "não pode receber este item."}`;
      renderTournamentScreen();
      return;
    }
    const isBetaShop = typeof isStoryBetaMode === "function" && isStoryBetaMode();
    const betaItemPrice = isBetaShop && typeof getStoryBetaShopItemPrice === "function"
      ? getStoryBetaShopItemPrice(itemDef)
      : 0;
    if (isBetaShop) {
      const bs = ensureStoryBetaState(sr);
      if (bs && bs.budget < betaItemPrice) {
        mgr.lastResultMsg = `Verba insuficiente para ${itemDef.title} (${formatBetaYen(betaItemPrice)}).`;
        renderTournamentScreen();
        return;
      }
      if (bs) {
        bs.budget -= betaItemPrice;
        pushBetaBudgetLog(bs, -betaItemPrice, `Loja: ${itemDef.title}`);
      }
    }
    if (!isBetaShop && !canSpendStoryDayAction(mgr, 1)) {
      mgr.lastResultMsg = "Sem ações restantes hoje (3/3 usadas), durma no Dormitório para renovar.";
      renderTournamentScreen();
      return;
    }
    const applied = applyStoryEquipmentItem(target.player, itemDef);
    if (!applied) {
      if (isBetaShop && sr.betaMgr) sr.betaMgr.budget += betaItemPrice;
      mgr.lastResultMsg = `${target.player.name}: ${preCheck.reason || "não pode equipar este item!"}`;
      renderTournamentScreen();
      return;
    }
    if (!isBetaShop) {
      consumeStoryDayAction(mgr, 1);
      mgr.shopOffer.claimed = true;
      mgr.shopOffer.claimedBy = target.player.name;
      mgr.shopOffer.claimedItemTitle = itemDef.title;
    }
    mgr.shopSelectedItemId = null;
    mgr.subLoc = null;
    mgr.activeLoc = "action_result";
    mgr.pickMode = "LOC";
    t.prep.phase = "STORY_MGR_PICK";
    mgr.lastActionResult = {
      tag: "LOJA DE INAZUMA",
      title: isManual ? "Técnica Aprendida!" : `${itemDef.title} Equipado!`,
      icon: getStoryShopItemIcon(itemDef),
      subtitle: `${target.player.name}: ${itemDef.desc}`,
      players: [{
        name: target.player.name,
        role: target.role,
        sprite: getPlayerFormSprite(target.player, target.role),
        badge: isManual ? `${itemDef.moveCat} · ${itemDef.teachMove}` : itemDef.title,
        sub: itemDef.desc
      }]
    };
    mgr.lastResultMsg = isManual
      ? `Loja: ${target.player.name} aprendeu ${itemDef.teachMove}.`
      : `Loja: ${target.player.name} equipou ${itemDef.title}.`;
    mgr.log.unshift(mgr.lastResultMsg);
    if (mgr.log.length > 8) mgr.log = mgr.log.slice(0, 8);
    if (typeof playSfx === "function") playSfx("prep_reward");
    if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
    renderTournamentScreen();
    return;
  }

  if (actionKey === "physio_player") {
    const lock = getStoryPlayerActivityLock(subKey, "physio", sr);
    if (lock.locked) {
      mgr.lastResultMsg = `🔒 ${lock.reason}`;
      renderTournamentScreen();
      return;
    }
    const idx = rt.physioRefs.indexOf(subKey);
    const pickSlotIdx = mgr.activePickSlot?.bucket === "physio" ? mgr.activePickSlot.slotIdx : null;
    if (pickSlotIdx !== null) {
      if (idx >= 0 && idx !== pickSlotIdx) {
        mgr.lastResultMsg = "Atleta já está na outra maca!";
        renderTournamentScreen();
        return;
      }
      if (pickSlotIdx < rt.physioRefs.length) {
        rt.physioRefs[pickSlotIdx] = subKey;
      } else if (rt.physioRefs.length < 2 && resolveStoryRosterRef(subKey, sr)) {
        rt.physioRefs.push(subKey);
      }
      mgr.activePickSlot = null;
    } else if (idx >= 0) {
      rt.physioRefs.splice(idx, 1);
    } else if (rt.physioRefs.length < 2 && resolveStoryRosterRef(subKey, sr)) {
      rt.physioRefs.push(subKey);
    }
    if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
    renderTournamentScreen();
    return;
  }

  // Atalhos compatíveis com versões anteriores / chamadas diretas
  if (actionKey === "sector_menu") { executeStoryManagerAction("open_loc", "ct"); return; }
  if (actionKey === "individual_menu") { executeStoryManagerAction("open_loc", "inabikari"); return; }
  if (actionKey === "scrim5v5_menu") { executeStoryManagerAction("open_loc", "riverbank"); return; }
  if (actionKey === "tactics_menu") { executeStoryManagerAction("open_loc", "ct"); return; }
  if (actionKey === "sleep") { advanceStoryManagerDay(1); return; }
  if (actionKey === "skip_matchday") { skipStoryManagerToMatchDay(); return; }
  if (actionKey === "rival_encounter") { executeStoryManagerAction("open_loc", "rival"); return; }

  if (actionKey === "rival_resp") {
    const nextStage = t.stages?.[t.prep?.nextStageIdx ?? t.stageIndex ?? 0];
    const enc = mgr.encounterData || buildStoryCityRivalEncounterData(nextStage, sr);
    if (!enc) return;
    if (!enc.resolved) {
      enc.chosenKey = ["fire", "cold", "respect"].includes(subKey) ? subKey : "fire";
      applyStoryCityRivalEncounterOutcome(enc, nextStage, sr, t, mgr);
    }
    mgr.activeLoc = "rival";
    mgr.pickMode = "STORY_MGR_PICK";
    t.prep.phase = "STORY_MGR_PICK";
    renderTournamentScreen();
    return;
  }
  if (false) {

    const userTeamDisp = typeof getActiveTeamName === "function" ? getActiveTeamName() : "Seu Clube";
    if (!Array.isArray(enc.messages)) enc.messages = [];
    if (chosenChoice?.speaker) {
      enc.messages.push({
        side: "ally",
        speakerName: chosenChoice.speaker.name,
        roleTag: `${userTeamDisp} · ${chosenChoice.speaker.role}`,
        sprite: chosenChoice.speaker.sprite || "",
        text: chosenChoice.line,
        time: "14:15"
      });
    }
    if (chosenChoice?.rivalReply) {
      enc.messages.push({
        side: "rival",
        speakerName: starName,
        roleTag: `${oppName} · ${enc.starRole || "FW"}`,
        sprite: enc.starSprite || "",
        text: chosenChoice.rivalReply,
        time: "14:16"
      });
    }
    enc.messages.push({
      side: "system",
      speakerName: "Resumo",
      roleTag: "",
      sprite: "",
      text: `${msg}${rec ? ` (Calor ${rec.heat}/100)` : ""}`,
      time: ""
    });
    enc.heat = rec ? rec.heat : enc.heat;
    enc.resolved = true;
    enc.chosenKey = resp;
    enc.outcomeText = msg;

    mgr.encounterData = enc;
    mgr.encounterDone = true;
    mgr.activeLoc = "rival";
    mgr.pickMode = "STORY_MGR_PICK";
    t.prep.phase = "STORY_MGR_PICK";
    mgr.lastResultMsg = msg;
    mgr.log.unshift(msg);
    if (mgr.log.length > 8) mgr.log = mgr.log.slice(0, 8);
  }

  if (actionKey === "sector_do") {
    if (["all", "attack", "midfield", "defense", "gk"].includes(subKey)) rt.teamFocus = subKey;
    else if (subKey === "fitness") rt.teamFocus = "all";
    mgr.activeLoc = null;
    mgr.pickMode = null;
    t.prep.phase = "CHOOSE_LOC";
    mgr.lastResultMsg = `Foco do CT definido para ${rt.teamFocus}. Será executado ao dormir no Dormitório.`;
    if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
    renderTournamentScreen();
    return;
  }

  if (actionKey === "indiv_select_player") {
    mgr.targetPlayerRef = subKey;
    executeStoryManagerAction("secret_player", subKey);
    return;
  }

  if (actionKey === "indiv_do") {
    const target = resolveStoryRosterRef(mgr.targetPlayerRef || rt.secretSlots[0]?.playerRef, sr);
    if (!target) return;
    const pl = target.player;
    let summary = "";
    if (subKey === "stat") {
      let upNote = "";
      if (typeof grantPlayerStatXp === "function") {
        const focusK = target.role === "FW" ? "for" : target.role === "MF" ? "tec" : "def";
        const gRes = grantPlayerStatXp(pl, target.role, { [focusK]: 30 });
        const ups = Object.entries(gRes?.statUps || {}).filter(([, v]) => v > 0).map(([k, v]) => `↑ +${v} ${k.toUpperCase()}!`);
        if (ups.length) upNote = ` (${ups.join(", ")})`;
      } else {
        applyStoryAttrGain(pl, target.role, 1.25);
      }
      if (typeof gainPlayerXp === "function") gainPlayerXp(pl, 32, target.role);
      summary = `${pl.name} recebeu Treino Individual (+30 XP Focado${upNote} e +32 XP).`;
    } else if (subKey === "move") {
      const learned = pickStoryMoveForCategory(pl, getStoryDefaultMoveCatForRole(target.role), target.role);
      summary = `${pl.name} dominou ${learned?.move || "nova técnica"}!`;
    } else if (String(subKey || "").startsWith("equip:")) {
      const itemId = String(subKey).split(":")[1];
      const itemDef = findStoryShopItemById(itemId) || STORY_MGR_EQUIPMENT[0];
      const ok = applyStoryEquipmentItem(pl, itemDef);
      summary = ok
        ? `${pl.name} equipou ${itemDef.title} (${itemDef.desc})!`
        : `${pl.name} não pôde equipar ${itemDef.title} (slot ocupado ou item já equipado).`;
    }
    if (typeof adjustPlayerCondition === "function") adjustPlayerCondition(pl, -8);
    if (typeof syncTeamEnergyFromConditions === "function") syncTeamEnergyFromConditions();
    mgr.activeLoc = null;
    mgr.pickMode = null;
    mgr.targetPlayerRef = null;
    t.prep.phase = "CHOOSE_LOC";
    mgr.lastResultMsg = summary;
    mgr.log.unshift(summary);
  } else if (actionKey === "scrim_do") {
    if (subKey === "freeagent") {
      if (mgr.freeAgent5v5DoneThisCycle) {
        mgr.lastResultMsg = "Peneira 5x5 já disputada neste ciclo entre jogos! Voltará na próxima rodada.";
        renderTournamentScreen();
        return;
      }
      mgr.freeAgent5v5DoneThisCycle = true;
      mgr.activeLoc = null;
      mgr.pickMode = null;
      t.prep.locId = "riverbank";
      t.prep.event = {
        id: "story_street_5v5",
        kind: "STREET_5V5",
        title: "Peneira 5×5 · Agentes Livres",
        icon: UI.ffLogo || UI.stadiumBg || ""
      };
      t.prep.appliedMsg = null;
      t.prep.clash5v5 = typeof buildStreet5v5Matchup === "function" ? buildStreet5v5Matchup() : null;
      t.prep.phase = "RESULT";
      if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
      renderTournamentScreen();
      return;
    }
    if (mgr.scrim5v5DoneToday) {
      mgr.lastResultMsg = "Coletivo 5x5 Interno já realizado hoje! Vire o dia no Dormitório para fazer outro.";
      renderTournamentScreen();
      return;
    }
    if (!canSpendStoryDayAction(mgr, 1)) {
      mgr.lastResultMsg = "Sem ações restantes hoje (3/3 usadas), durma no Dormitório para renovar.";
      renderTournamentScreen();
      return;
    }
    if (typeof isStoryBetaMode === "function" && isStoryBetaMode() && typeof canSpendStoryBetaAgenda === "function") {
      if (!canSpendStoryBetaAgenda(1, mgr)) {
        mgr.lastResultMsg = "Sem turnos de Agenda restantes neste ciclo, durma ou avance para o Dia de Jogo.";
        renderTournamentScreen();
        return;
      }
      consumeStoryBetaAgenda(1, mgr);
    }
    consumeStoryDayAction(mgr, 1);
    const allRoster = allEntriesOrFresh(sr);
    const benchEntries = allRoster.filter((e) => e.isBench);
    const starterShuffled = shuffleStoryCopy(allRoster.filter((e) => !e.isBench));
    // Garante até 10 participantes priorizando reservas e incluindo os Goleiros naturais disponíveis
    const gkEntries = allRoster.filter((e) => e.role === "GK");
    const chosenSet = new Set();
    const participants = [];
    const pushPart = (e) => {
      if (!e || chosenSet.has(e.refKey) || participants.length >= 10) return;
      chosenSet.add(e.refKey);
      participants.push(e);
    };
    benchEntries.forEach(pushPart);
    gkEntries.forEach(pushPart);
    starterShuffled.forEach(pushPart);

    const remaining = [...participants];
    const takeBestForRole = (targetRole, altRoles = []) => {
      let idx = remaining.findIndex((e) => e.role === targetRole);
      if (idx < 0 && altRoles.length > 0) {
        idx = remaining.findIndex((e) => altRoles.includes(e.role));
      }
      if (idx < 0) idx = 0;
      if (idx < 0 || idx >= remaining.length) return null;
      return remaining.splice(idx, 1)[0];
    };

    const teamAEntries = [];
    const teamBEntries = [];
    const assignPosSlot = (teamArr, targetRole, lblPt, altRoles) => {
      const picked = takeBestForRole(targetRole, altRoles);
      if (!picked) return;
      const isNatural = picked.role === targetRole;
      teamArr.push({
        ...picked,
        scrimPosKey: targetRole,
        scrimPosLabel: isNatural ? lblPt : `${lblPt} (Imp.)`
      });
    };

    // Escalação posicional 1-2-1-1 em ambos os times: 1 GOL, 2 DEF, 1 MEI, 1 ATA
    assignPosSlot(teamAEntries, "GK", "GOL", ["DF", "MF", "FW"]);
    assignPosSlot(teamBEntries, "GK", "GOL", ["DF", "MF", "FW"]);
    assignPosSlot(teamAEntries, "DF", "DEF", ["MF", "FW", "GK"]);
    assignPosSlot(teamBEntries, "DF", "DEF", ["MF", "FW", "GK"]);
    assignPosSlot(teamBEntries, "DF", "DEF", ["MF", "FW", "GK"]);
    assignPosSlot(teamAEntries, "DF", "DEF", ["MF", "FW", "GK"]);
    assignPosSlot(teamAEntries, "MF", "MEI", ["FW", "DF", "GK"]);
    assignPosSlot(teamBEntries, "MF", "MEI", ["FW", "DF", "GK"]);
    assignPosSlot(teamAEntries, "FW", "ATA", ["MF", "DF", "GK"]);
    assignPosSlot(teamBEntries, "FW", "ATA", ["MF", "DF", "GK"]);

    const teamRating = (arr) => {
      if (!arr.length) return 80;
      const tot = arr.reduce((sum, e) => {
        const cond = typeof getPlayerCondition === "function" ? getPlayerCondition(e.player) : 100;
        return sum + (e.player?.ovr || 80) + cond * 0.08;
      }, 0);
      return tot / arr.length;
    };
    const rA = teamRating(teamAEntries);
    const rB = teamRating(teamBEntries);
    const edgeA = Math.max(-1.2, Math.min(1.2, (rA - rB) * 0.14));
    let scoreA = Math.max(1, Math.min(5, Math.round(1 + Math.random() * 2.8 + Math.max(0, edgeA))));
    let scoreB = Math.max(1, Math.min(5, Math.round(1 + Math.random() * 2.8 + Math.max(0, -edgeA))));
    const winner = scoreA > scoreB ? "A" : scoreB > scoreA ? "B" : "DRAW";

    const pickScorers = (entries, goals) => {
      const weights = entries.map((e) => e.scrimPosKey === "FW" ? 4.2 : e.scrimPosKey === "MF" ? 2.5 : e.scrimPosKey === "DF" ? 0.9 : 0.15);
      const totalW = weights.reduce((a, b) => a + b, 0) || 1;
      const counts = new Map();
      for (let g = 0; g < goals; g++) {
        let roll = Math.random() * totalW;
        let chosen = entries[0];
        for (let i = 0; i < entries.length; i++) {
          roll -= weights[i];
          if (roll <= 0) { chosen = entries[i]; break; }
        }
        if (chosen) counts.set(chosen.refKey, (counts.get(chosen.refKey) || 0) + 1);
      }
      return counts;
    };
    const scorersMapA = pickScorers(teamAEntries, scoreA);
    const scorersMapB = pickScorers(teamBEntries, scoreB);

    const winPool = winner === "B" ? teamBEntries : winner === "A" ? teamAEntries : [...teamAEntries, ...teamBEntries];
    const mvpEntry = [...winPool].sort((a, b) => {
      const gDiff = ((scorersMapA.get(b.refKey) || scorersMapB.get(b.refKey) || 0) - (scorersMapA.get(a.refKey) || scorersMapB.get(a.refKey) || 0));
      if (gDiff !== 0) return gDiff;
      return (b.player?.ovr || 80) - (a.player?.ovr || 80);
    })[0] || participants[0];

    let lvlUps = 0;
    const awardSide = (entries, sideWin, scorersMap) => entries.map((e) => {
      const isMvp = mvpEntry && e.refKey === mvpEntry.refKey;
      const baseXp = e.isBench ? 125 : sideWin ? 100 : 80;
      const xpAdd = baseXp + (isMvp ? 25 : 0);
      const condBefore = typeof getPlayerCondition === "function" ? getPlayerCondition(e.player) : 100;
      const oldLvl = typeof getPlayerLevel === "function" ? getPlayerLevel(e.player) : (e.player?.level || 1);
      let xpRes = { xpGained: xpAdd, levelsGained: 0, levelBefore: oldLvl, levelAfter: oldLvl, xpPctBefore: 0, xpPctAfter: 25, learnedMoves: [] };
      if (typeof gainPlayerXp === "function") {
        xpRes = gainPlayerXp(e.player, xpAdd, e.role) || xpRes;
        lvlUps += xpRes.levelsGained || 0;
      }
      const newLvl = typeof getPlayerLevel === "function" ? getPlayerLevel(e.player) : (xpRes.levelAfter ?? oldLvl);
      const leveledUp = (xpRes.levelsGained || 0) > 0;
      if (typeof adjustPlayerCondition === "function") adjustPlayerCondition(e.player, -10);
      const condAfter = typeof getPlayerCondition === "function" ? getPlayerCondition(e.player) : condBefore;
      const gCnt = scorersMap.get(e.refKey) || 0;
      return {
        name: e.player.name,
        role: e.scrimPosLabel || e.role,
        natRole: e.role,
        scrimPos: e.scrimPosLabel || e.role,
        isBench: Boolean(e.isBench),
        isSubIn: false,
        isMvp,
        goals: gCnt,
        sprite: getPlayerFormSprite(e.player, e.role),
        xpGained: xpRes.xpGained ?? xpAdd,
        levelsGained: xpRes.levelsGained || 0,
        leveledUp,
        levelBefore: xpRes.levelBefore ?? oldLvl,
        levelAfter: xpRes.levelAfter ?? newLvl,
        xpPctBefore: typeof xpRes.xpPctBefore === "number" ? xpRes.xpPctBefore : 0,
        xpPctAfter: typeof xpRes.xpPctAfter === "number" ? xpRes.xpPctAfter : 25,
        tierKey: (isMvp || leveledUp) ? "perfect" : sideWin ? "great" : "good",
        tierShort: leveledUp ? "LEVEL UP!" : isMvp ? "MVP 5×5" : sideWin ? "VENCEU" : "5×5",
        statTags: gCnt > 0 ? [`⚽ ${gCnt}G`] : [],
        rightPill: `⚡${condAfter}%`,
        learnedMoves: Array.isArray(xpRes.learnedMoves) ? xpRes.learnedMoves : [],
        badge: `+${xpAdd} XP${leveledUp ? ` · Nv.${newLvl}!` : ""}`,
        sub: `${e.isBench ? "[RES] " : ""}Energia ${condBefore}% → ${condAfter}%${gCnt > 0 ? ` · ⚽${gCnt}` : ""}`
      };
    });

    const teamACards = awardSide(teamAEntries, winner === "A", scorersMapA);
    const teamBCards = awardSide(teamBEntries, winner === "B", scorersMapB);
    const formatScorerList = (entries, sMap) => entries
      .filter((e) => (sMap.get(e.refKey) || 0) > 0)
      .map((e) => `${e.player.name}${(sMap.get(e.refKey) || 0) > 1 ? ` (${sMap.get(e.refKey)}×)` : ""}`);
    const scorersA = formatScorerList(teamAEntries, scorersMapA);
    const scorersB = formatScorerList(teamBEntries, scorersMapB);

    t.prepBonuses.chem = Math.min(25, (t.prepBonuses.chem || 0) + 2);
    if (typeof syncTeamEnergyFromConditions === "function") syncTeamEnergyFromConditions();
    mgr.scrim5v5DoneToday = true;
    mgr.activeLoc = "action_result";
    mgr.subLoc = null;
    mgr.activePickSlot = null;
    mgr.pickMode = "LOC";
    t.prep.phase = "STORY_MGR_PICK";
    const winHeadline = winner === "A"
      ? `Vitória do Time Azul (${scoreA}×${scoreB})`
      : winner === "B"
      ? `Vitória do Time Dourado (${scoreA}×${scoreB})`
      : `Empate Movimentado (${scoreA}×${scoreB})`;
    mgr.lastActionResult = {
      kind: "SCRIM_5V5",
      tag: "CAMPINHO 5×5 INTERNO",
      title: `${winHeadline} · +2% Química${lvlUps > 0 ? ` · ${lvlUps} Evolução` : ""}`,
      icon: UI.locRiverbank || UI.ffLogo || "",
      subtitle: "Cada equipe com 1 Goleiro, 2 Defensores, 1 Meia e 1 Atacante.",
      scrim: {
        scoreA,
        scoreB,
        winner,
        teamAName: "Time Azul",
        teamBName: "Time Dourado",
        scorersA,
        scorersB,
        mvpName: mvpEntry?.player?.name || "",
        mvpRole: mvpEntry?.scrimPosLabel || mvpEntry?.role || "",
        mvpSprite: mvpEntry ? getPlayerFormSprite(mvpEntry.player, mvpEntry.role) : "",
        teamA: teamACards,
        teamB: teamBCards
      },
      players: [...teamACards, ...teamBCards]
    };
    mgr.lastResultMsg = `Coletivo 5×5: Time Azul ${scoreA}×${scoreB} Time Dourado (+2% Química).`;
    mgr.log.unshift(mgr.lastResultMsg);
    const maxScrimGoals = Math.max(0, ...scorersMapA.values(), ...scorersMapB.values());
    const scrimNotable = Boolean(mvpEntry?.isBench || maxScrimGoals >= 2 || Math.abs(scoreA - scoreB) <= 1);
    if (scrimNotable && Math.random() < 0.45 && typeof spawnStoryScrimInaZapEvent === "function") {
      spawnStoryScrimInaZapEvent(t, sr, mgr, mgr.lastActionResult.scrim);
    }
  } else if (actionKey === "tactic_do") {
    const tacMap = {
      atq: { atq: 3, mei: 0, def: 0, label: "Plano Ofensivo (+3 ATQ próximo jogo)" },
      mei: { atq: 0, mei: 3, def: 0, label: "Controle de Meio (+3 MEI próximo jogo)" },
      def: { atq: 0, mei: 0, def: 3, label: "Ferrolho Defensivo (+3 DEF próximo jogo)" },
      all: { atq: 1, mei: 1, def: 1, label: "Equilíbrio Total (+1 ATQ/MEI/DEF + Química)" }
    };
    const bonus = tacMap[subKey] || tacMap.all;
    t.storyNextMatchPrepBonus = { ...bonus };
    if (!mgr.tacticChemGranted) {
      t.prepBonuses.chem = Math.min(25, (t.prepBonuses.chem || 0) + 1);
      mgr.tacticChemGranted = true;
    }
    mgr.activeLoc = "ct";
    mgr.subLoc = "tactics";
    mgr.pickMode = "LOC";
    t.prep.phase = "STORY_MGR_PICK";
    mgr.lastResultMsg = `Sala Tática: ${bonus.label} ativado!`;
    mgr.log.unshift(mgr.lastResultMsg);
  } else if (actionKey === "hibiki_toggle") {
    if (mgr.hibikiUsedThisCycle) return;
    if (!Array.isArray(mgr.hibikiPickedRefs)) mgr.hibikiPickedRefs = [];
    const ref = subKey;
    const idx = mgr.hibikiPickedRefs.indexOf(ref);
    if (idx >= 0) {
      mgr.hibikiPickedRefs.splice(idx, 1);
    } else if (mgr.hibikiPickedRefs.length < 3 && resolveStoryRosterRef(ref, sr)) {
      mgr.hibikiPickedRefs.push(ref);
    }
    renderTournamentScreen();
    return;
  } else if (actionKey === "hibiki_serve" || actionKey === "rairaiken") {
    if (mgr.hibikiUsedThisCycle) {
      mgr.lastResultMsg = "Recuperação do Mestre Hibiki já usada hoje, volta amanhã!";
      renderTournamentScreen();
      return;
    }
    if (!canSpendStoryDayAction(mgr, 1)) {
      mgr.lastResultMsg = "Sem ações restantes hoje (3/3 usadas), durma no Dormitório para renovar.";
      renderTournamentScreen();
      return;
    }
    if (typeof isStoryBetaMode === "function" && isStoryBetaMode() && typeof canSpendStoryBetaAgenda === "function") {
      if (!canSpendStoryBetaAgenda(1, mgr)) {
        mgr.lastResultMsg = "Sem turnos de Agenda restantes neste ciclo para ir ao Hibiki.";
        renderTournamentScreen();
        return;
      }
      consumeStoryBetaAgenda(1, mgr);
    }
    consumeStoryDayAction(mgr, 1);
    let targetRefs = Array.isArray(mgr.hibikiPickedRefs) && mgr.hibikiPickedRefs.length > 0
      ? mgr.hibikiPickedRefs.slice(0, 3)
      : allEntriesOrFresh(sr)
          .slice()
          .sort((a, b) => (typeof getPlayerCondition === "function" ? getPlayerCondition(a.player) : 100) - (typeof getPlayerCondition === "function" ? getPlayerCondition(b.player) : 100))
          .slice(0, 3)
          .map((e) => e.refKey);
    const chosenEntries = targetRefs.map((ref) => resolveStoryRosterRef(ref, sr)).filter(Boolean);
    if (chosenEntries.length === 0) return;

    const recoveredCards = chosenEntries.map((e) => {
      const cBefore = typeof getPlayerCondition === "function" ? getPlayerCondition(e.player) : 100;
      if (typeof adjustPlayerCondition === "function") adjustPlayerCondition(e.player, 26);
      e.player.fatigueLoad = Math.max(0, (Number(e.player.fatigueLoad) || 0) - 22);
      const cAfter = typeof getPlayerCondition === "function" ? getPlayerCondition(e.player) : cBefore;
      return {
        name: e.player.name,
        role: e.role,
        sprite: getPlayerFormSprite(e.player, e.role),
        badge: `+${Math.max(0, cAfter - cBefore)}% GP`,
        sub: `${e.isBench ? "[RES] " : ""}${cBefore}% → ${cAfter}%`,
        condBefore: Math.max(0, Math.min(100, Math.round(cBefore))),
        condAfter: Math.max(0, Math.min(100, Math.round(cAfter))),
        condDelta: Math.max(0, Math.round(cAfter - cBefore)),
        isBench: Boolean(e.isBench)
      };
    });
    if (typeof syncTeamEnergyFromConditions === "function") syncTeamEnergyFromConditions();
    if (typeof addPairAffinityPoints === "function" && chosenEntries.length >= 2) {
      for (let i = 0; i < chosenEntries.length; i++) {
        for (let j = i + 1; j < chosenEntries.length; j++) {
          addPairAffinityPoints(chosenEntries[i].player, chosenEntries[j].player, 8, null, t);
        }
      }
    }
    if (typeof adjustCoachRespect === "function") {
      adjustCoachRespect(2, chosenEntries.map((e) => e.player?.id).filter(Boolean), 2, t);
    }
    mgr.hibikiUsedThisCycle = true;
    mgr.hibikiPickedRefs = [];
    mgr.activeLoc = "action_result";
    mgr.subLoc = null;
    mgr.pickMode = "LOC";
    t.prep.phase = "STORY_MGR_PICK";
    mgr.lastActionResult = {
      tag: "LANCHONETE DO HIBIKI",
      title: "Recuperação Individual Concluída!",
      icon: UI.sportsDrink || UI.tpPendant || "",
      subtitle: `${recoveredCards.length} atleta(s) descansaram e recuperaram energia na barraca do Mestre Hibiki.`,
      players: recoveredCards
    };
    mgr.lastResultMsg = `Hibiki: ${recoveredCards.map((c) => `${c.name} (${c.sub})`).join(", ")}.`;
    mgr.log.unshift(mgr.lastResultMsg);
  } else if (actionKey === "physio") {
    const healed = typeof healStoryInjuriesBy === "function" ? healStoryInjuriesBy(1) : [];
    getAllStoryRosterEntries(sr).forEach((e) => {
      if (typeof adjustPlayerCondition === "function") adjustPlayerCondition(e.player, 15);
      e.player.fatigueLoad = Math.max(0, (Number(e.player.fatigueLoad) || 0) - 22);
    });
    if (typeof syncTeamEnergyFromConditions === "function") syncTeamEnergyFromConditions();
    mgr.lastResultMsg = `Fisioterapia & DM: +15% Energia${healed.length > 0 ? ` · Liberou do DM: ${healed.join(", ")}` : ""}.`;
    mgr.log.unshift(mgr.lastResultMsg);
  }

  if (mgr.log.length > 8) mgr.log = mgr.log.slice(0, 8);
  if (typeof playSfx === "function") playSfx("prep_reward");
  if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
  renderTournamentScreen();
}

function allEntriesOrFresh(sr) {
  return getAllStoryRosterEntries(sr);
}

function advanceStoryManagerDay(days = 1) {
  const t = state.tournament;
  const sr = state.storyRun;
  if (!t?.prep || !sr) return;
  const mgr = ensureStoryManagerDayState(t, sr);
  const step = Math.max(1, Number(days) || 1);
  const curAbs = getStoryCurrentCalendarDay(sr);
  const targetAbs = mgr.dayMatchTargetAbs || curAbs;
  const actualDays = Math.max(1, Math.min(step, Math.max(1, targetAbs - curAbs)));
  let finalReport = null;

  for (let d = 0; d < actualDays; d++) {
    finalReport = runOneStoryRoutineDay(t, sr, mgr, { autoProtect: actualDays > 1 });
  }
  mgr.lastDayReport = finalReport;

  const endAbs = getStoryCurrentCalendarDay(sr);
  const md = absDayToStoryMonthDay(endAbs);
  const summaryBits = [];
  if (finalReport?.levelUps?.length) summaryBits.push(`${finalReport.levelUps.length} subida(s) de nível`);
  const doneSec = (finalReport?.secretOutcomes || []).filter((o) => o.status === "CONCLUIDO");
  if (doneSec.length) summaryBits.push(doneSec.map((d) => d.detail).join(" · "));
  if (finalReport?.coopOutcome?.status === "CONCLUIDO") summaryBits.push(finalReport.coopOutcome.detail);

  if (endAbs >= (mgr.dayMatchTargetAbs || endAbs)) {
    t.prep.restUsedThisRound = true;
    t.prep.activeTab = "city";
    if (finalReport && typeof finalReport === "object") {
      finalReport.isMatchDayArrival = true;
      mgr.activeLoc = "day_report";
      mgr.pickMode = "LOC";
      t.prep.phase = "STORY_MGR_PICK";
    } else {
      mgr.activeLoc = null;
      mgr.subLoc = null;
      mgr.pickMode = null;
      t.prep.phase = "CHOOSE_LOC";
    }
    mgr.lastResultMsg = `Chegou o Dia de Jogo (Mês ${md.month}, Dia ${md.day})!${summaryBits.length ? ` · ${summaryBits.join(" · ")}` : ""}`;
  } else {
    mgr.activeLoc = "day_report";
    mgr.pickMode = "LOC";
    t.prep.phase = "STORY_MGR_PICK";
    mgr.lastResultMsg = `Mês ${md.month} · Dia ${md.day}: Rotina executada com sucesso!`;
    if (typeof isStoryBetaMode === "function" && isStoryBetaMode() && typeof maybeGenerateStoryBetaDilemma === "function") {
      maybeGenerateStoryBetaDilemma(sr, t);
    }
  }
  if (mgr.lastResultMsg) {
    mgr.log.unshift(mgr.lastResultMsg);
    if (mgr.log.length > 8) mgr.log = mgr.log.slice(0, 8);
  }
  if (typeof playSfx === "function") playSfx("prep_reward");
  if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
  renderTournamentScreen();
}

function skipStoryManagerToMatchDay() {
  const t = state.tournament;
  const sr = state.storyRun;
  if (!t?.prep || !sr) return;
  const mgr = ensureStoryManagerDayState(t, sr);
  const curAbs = getStoryCurrentCalendarDay(sr);
  const diff = Math.max(1, (mgr.dayMatchTargetAbs || curAbs) - curAbs);
  advanceStoryManagerDay(diff);
}

function buildStoryManagerCityHTML(t = state.tournament, stats = calcSquadStats()) {
  const sr = state.storyRun;
  const mgr = ensureStoryManagerDayState(t, sr);
  const rt = ensureStoryDailyRoutine(sr);
  const curAbs = getStoryCurrentCalendarDay(sr);
  const md = absDayToStoryMonthDay(curAbs);
  const nextStage = t.stages?.[t.prep?.nextStageIdx ?? t.stageIndex ?? 0];
  const daysToGame = Math.max(1, (mgr?.dayMatchTargetAbs || curAbs) - curAbs);
  const injCnt = typeof countStoryInjuredPlayers === "function" ? countStoryInjuredPlayers() : 0;
  const mgrChats = Array.isArray(t.prep?.teamChats) ? t.prep.teamChats : [];
  const unreadMgrChats = mgrChats.filter((c) => c && !c.resolved).length;
  const showRivalEncounter = shouldShowStoryCityRivalEncounter(nextStage, mgr, sr);
  const encStar = showRivalEncounter ? findStoryRivalStarPlayer(nextStage?.oppTeam) : null;
  const encRiv = showRivalEncounter ? getStoryRivalryInfo(nextStage?.oppTeam?.id, sr) : null;

  const focusShort = { all: "Geral", attack: "Ataque", midfield: "Meio", defense: "Defesa", gk: "Goleiro" }[rt.teamFocus] || "Geral";
  const coopN = (rt.coopTraining.playerRefs || []).length;
  const coopActive = Boolean(rt.coopTraining?.active && coopN >= 2);
  const keshinCnt = rt.secretSlots.filter((s) => s.kind === "keshin").length;
  const moveCnt = rt.secretSlots.filter((s) => s.kind === "move").length;
  const tiredStartersCnt = Object.values(state.squad || {}).filter((p) => {
    if (!p) return false;
    if (p.injury && Number(p.injury.gamesLeft) > 0) return false;
    const cond = typeof getPlayerCondition === "function" ? getPlayerCondition(p) : 100;
    return cond < 60;
  }).length;

  const pendingCamp = typeof getPendingCampinhoRecruitTarget === "function"
    ? getPendingCampinhoRecruitTarget(sr)
    : null;
  const actLeftEarly = typeof mgr?.actionsLeft === "number" ? mgr.actionsLeft : 3;
  const campAllDone = !pendingCamp && Boolean(mgr.scrim5v5DoneToday && mgr.friendlyDoneThisCycle);
  const trainsToday = Number(mgr?.trainsDoneToday) || 0;

  const mapPins = [
    {
      id: "dorm",
      label: "Dormitório",
      mapX: 17,
      mapY: 25,
      badgeIcon: (typeof getActiveUserEmblem === "function" ? getActiveUserEmblem() : "") || UI.raimonEmblem || UI.iconDestVR || "",
      subIcon: UI.tpPendant || "",
      tag: `→D${md.day + 1}`,
      tagCls: "is-gain",
      extraCls: "is-rest-pin is-rest-open",
      title: `Executar rotina e dormir para Dia ${md.day + 1}`
    },
    {
      id: "hibiki",
      label: "Hibiki & DM",
      mapX: 48,
      mapY: 23,
      badgeIcon: UI.tpPendant || UI.sportsDrink || "",
      subIcon: UI.sportsDrink || "",
      tag: injCnt > 0 ? `DM ${injCnt}` : (mgr.hibikiUsedThisCycle ? `Fisio ${rt.physioRefs.length}/2` : "Lámen +26%"),
      tagCls: injCnt > 0 ? "is-cost" : "is-gain",
      title: "Restaurante do Hibiki (até 3 atletas) & Fisioterapia / DM"
    },
    {
      id: "inabikari",
      label: "Inabikari",
      mapX: 77,
      mapY: 36,
      badgeIcon: UI.iconSecretTrain || UI.keshinPegasus || UI.keshinIcon || "",
      subIcon: UI.keshinCoin || UI.manualInazuma || "",
      tag: `⚡${keshinCnt}/1 · T${moveCnt}/2${coopActive ? ` · 🔥${coopN}J` : ""}`,
      tagCls: (rt.secretSlots.length > 0 || coopActive) ? "is-cost" : "is-gain",
      title: "Centro Inabikari: 1 Incorporação, 2 Técnicas Especiais e Dupla/Trio"
    },
    {
      id: "riverbank",
      label: "Campinho",
      mapX: 19,
      mapY: 73,
      badgeIcon: UI.locRiverbank || UI.ffLogo || "",
      subIcon: UI.iconBattleVR || "",
      tag: (() => {
        if (pendingCamp) return "⭐ Recruta";
        if (campAllDone) return "Feito ✓";
        if (!mgr.friendlyDoneThisCycle) return "Amistoso · Coletivo";
        if (mgr.scrim5v5DoneToday) return "Feito ✓";
        return "Coletivo";
      })(),
      tagCls: pendingCamp ? "is-cost" : campAllDone ? "is-done" : "is-gain",
      disabled: campAllDone,
      extraCls: campAllDone ? "is-disabled" : pendingCamp ? "has-city-plot" : "",
      title: pendingCamp
        ? `${pendingCamp.target.player.name} espera você no Campinho (${pendingCamp.meta.title})`
        : "Coletivo 5×5 Interno, Amistoso 11×11 e Desafios de Recrutamento (1 Ação cada)."
    },
    {
      id: "shop",
      label: "Loja",
      mapX: 50,
      mapY: 73,
      badgeIcon: UI.iconShopBag || UI.itemShoesLegend || "",
      subIcon: UI.iconShopBoots || UI.itemShoesThunder || "",
      tag: mgr.shopOffer?.claimed ? "Esgotada" : "Promo",
      tagCls: mgr.shopOffer?.claimed ? "is-done" : "is-gain",
      disabled: Boolean(mgr.shopOffer?.claimed),
      extraCls: mgr.shopOffer?.claimed ? "is-disabled" : "",
      title: mgr.shopOffer?.claimed
        ? "Promoção já resgatada neste ciclo, novos itens na próxima rodada"
        : "Equipamentos em promoção"
    },
    {
      id: "ct",
      label: "Treino",
      mapX: 81,
      mapY: 73,
      badgeIcon: UI.iconSpecialTrainVR || UI.formation || "",
      subIcon: UI.manualSkill || "",
      tag: actLeftEarly < 1 ? "0 Ações" : (trainsToday > 0 ? `${trainsToday}× Hoje` : "1 Ação"),
      tagCls: actLeftEarly < 1 ? "is-done" : "is-gain",
      disabled: actLeftEarly < 1,
      extraCls: actLeftEarly < 1 ? "is-disabled" : "",
      title: "Treino do Elenco (1 Ação · XP, Status e desgaste individual)"
    }
  ];

  if (showRivalEncounter) {
    mapPins.push({
      id: "rival",
      label: encStar?.player?.name || "Rival",
      mapX: 50,
      mapY: 48,
      badgeIcon: encStar?.player ? getPlayerFormSprite(encStar.player, encStar.role || "FW") : (nextStage?.oppTeam?.emblem || ""),
      subIcon: nextStage?.oppTeam?.emblem || "",
      tag: encRiv && encRiv.heat > 0 ? `⚔️ ${encRiv.heat}` : "⚔️",
      tagCls: "is-cost",
      extraCls: "has-city-plot",
      title: `Encontro na Cidade com ${nextStage.oppTeam.name}`
    });
  }

  const isBetaSim = typeof isStoryBetaMode === "function" && isStoryBetaMode();
  const betaSpot = isBetaSim && typeof ensureStoryBetaSpotEvent === "function"
    ? ensureStoryBetaSpotEvent(sr, t)
    : null;

  const mapImgSrc = UI.inazumaMap || UI.locTown || UI.stadiumBg;
  const actLeft = typeof mgr?.actionsLeft === "number" ? mgr.actionsLeft : 3;
  const actMax = mgr?.maxActions || 3;
  const isDayOver = actLeft <= 0;
  const tod = getStoryTimeOfDayFromActions(actLeft);
  const todSvg = buildStoryTimeOfDaySvg(tod);
  const cut = mgr?.pendingActionCutscene || null;
  let actionCutsceneHTML = "";
  if (cut && typeof cut.from === "number" && typeof cut.to === "number") {
    const fromTod = getStoryTimeOfDayFromActions(cut.from);
    const toTod = getStoryTimeOfDayFromActions(cut.to);
    const headline = cut.to === 2
      ? "Fim de Tarde em Inazuma"
      : cut.to === 1
      ? "Noite em Inazuma"
      : "Dia Encerrado, Avance para o Próximo Dia";
    const pipsHTML = Array.from({ length: cut.max || actMax }, (_, idx) => {
      const pipNum = idx + 1;
      const cls = pipNum <= cut.to ? "is-on" : pipNum <= cut.from ? "is-spent" : "is-off";
      return `<span class="sam-pip ${cls}"></span>`;
    }).join("");
    actionCutsceneHTML = `
      <div class="story-action-modal-backdrop" id="story-action-transition-modal" data-story-action-modal-close="1" role="dialog" aria-modal="true" aria-label="${escapeHtmlAttr(headline)}">
        <div class="story-action-modal-card is-tod-${toTod}">
          <div class="sam-sky-row">
            <span class="sam-sky-ico">${buildStoryTimeOfDaySvg(fromTod)}</span>
            <span class="sam-sky-arrow">→</span>
            <span class="sam-sky-ico is-new">${buildStoryTimeOfDaySvg(toTod)}</span>
          </div>
          <div class="sam-title">${escapeHtml(headline)}</div>
          <div class="sam-counter">
            <span class="sam-cnt-from">${cut.from}</span>
            <span class="sam-cnt-arrow">→</span>
            <span class="sam-cnt-to">${cut.to}</span>
            <span class="sam-cnt-label">${cut.to === 1 ? "ação restante hoje" : "ações restantes hoje"}</span>
          </div>
          <div class="sam-pips-row">${pipsHTML}</div>
          <button type="button" class="ie-cmd-btn ie-cmd-gold sam-close-btn" data-story-action-modal-close="1">
            <span>Continuar</span>
          </button>
        </div>
      </div>
    `;
  }

  return `
    <div class="story-mgr-hub">
      <div class="story-compact-daybar ${isDayOver ? "is-day-over" : ""}">
        <div class="scd-top">
          <div class="scd-when">
            <span class="story-wip-pill">MÊS ${md.month} · DIA ${md.day}</span>
            <span class="story-wip-pill is-actions-pill is-tod-${tod}" title="Ações disponíveis hoje (reiniciam ao dormir)">${todSvg} Ações: ${actLeft}/${actMax}</span>
            <span class="scd-next-opp">${nextStage?.oppTeam?.emblem ? `<img src="${nextStage.oppTeam.emblem}" alt="" />` : ""}${escapeHtml(nextStage?.oppTeam?.name || "Rival")} <strong>(${daysToGame}d)</strong></span>
          </div>
          <span class="scd-fitness-pill ${injCnt > 0 ? "is-danger" : tiredStartersCnt > 0 ? "is-warn" : "is-ok"}" title="Condição Individual dos Titulares">${injCnt > 0 ? `🏥 ${injCnt} DM` : tiredStartersCnt > 0 ? `⚠️ ${tiredStartersCnt} Cansado(s)` : "✓ Elenco em Forma"}</span>
        </div>
        <div class="scd-actions">
          <button type="button" class="ie-cmd-btn ie-cmd-gold scd-btn ${isDayOver ? "is-advance-cta-pulse" : ""}" data-story-mgr-action="sleep">
            <span>${isDayOver ? `🌙 Avançar para o Dia ${md.day + 1} →` : `🌙 Dormir (Dia ${md.day + 1})`}</span>
          </button>
          <button type="button" class="ie-cmd-btn ie-cmd-slate ie-cmd-secondary scd-btn" id="btn-story-mgr-skip-matchday">
            <span>⏭ Simular p/ Jogo</span>
          </button>
        </div>
      </div>

      ${mapImgSrc ? `
        <div class="prep-inazuma-map-stage has-beta-chat-fab is-story-clean-map is-tod-${tod} ${isDayOver ? "is-day-over" : ""}">
          <img class="prep-inazuma-map-img" src="${mapImgSrc}" alt="Mapa de Inazuma" />
          <div class="prep-inazuma-map-shade"></div>
          ${isDayOver ? `
            <div class="story-city-dayover-overlay" role="status" aria-live="polite">
              <div class="scdo-arrow-up" aria-hidden="true">↑</div>
              <div class="scdo-icon">${buildStoryTimeOfDaySvg("night")}</div>
              <strong class="scdo-title">Ações do Dia ${md.day} Encerradas</strong>
              <p class="scdo-desc">Todas as ${actMax} ações de hoje foram concluídas. Clique no botão <strong>"Avançar para o Dia ${md.day + 1}"</strong> acima para dormir e seguir para o próximo dia.</p>
            </div>
          ` : `
            ${mapPins.map((pin) => `
              <div class="prep-map-pin ${pin.extraCls || ""}" data-story-mgr-loc="${pin.id}" ${pin.disabled ? 'data-pin-disabled="1" aria-disabled="true"' : ""} style="left:${pin.mapX}%; top:${pin.mapY}%;" title="${escapeHtmlAttr(pin.title)}" data-tip="${escapeHtmlAttr(pin.title)}">
                <div class="prep-map-pin-orb">
                  ${pin.badgeIcon ? `<img class="pin-main-icon" src="${pin.badgeIcon}" alt="" />` : ""}
                  ${pin.subIcon ? `<span class="prep-map-pin-sub"><img src="${pin.subIcon}" alt="" /></span>` : ""}
                  <span class="pin-energy-tag ${pin.tagCls}">${escapeHtml(pin.tag)}</span>
                </div>
                <span class="prep-map-pin-label">${escapeHtml(pin.label)}</span>
              </div>
            `).join("")}
            ${pendingCamp && pendingCamp.target?.player ? (() => {
              const pTarget = pendingCamp.target;
              const rawSp = typeof getPlayerFormSprite === "function" ? getPlayerFormSprite(pTarget.player, pTarget.role || "MF") : (pTarget.player.spriteUrl || pTarget.player.sprite || "");
              const normSp = typeof HEAD_NORM_CACHE !== "undefined" && HEAD_NORM_CACHE.get(rawSp) ? HEAD_NORM_CACHE.get(rawSp) : rawSp;
              const shortNm = String(pTarget.player.name || "").split(" ").slice(-1)[0];
              return `
                <button type="button" class="prep-map-pin is-recruit-mini-pin" data-beta-launch-campinho-trial="${pendingCamp.idx}" style="left:29.5%; top:70%;" title="${escapeHtmlAttr(`${pTarget.player.name} (${pendingCamp.meta.title}), Clique para iniciar o desafio!`)}" data-tip="${escapeHtmlAttr(`${pTarget.player.name} · ${pendingCamp.meta.ruleLine}`)}">
                  <div class="prep-map-pin-orb is-recruit-mini-orb">
                    <img class="pin-main-icon is-recruit-face" src="${normSp}" data-raw-sprite="${escapeHtmlAttr(rawSp)}" alt="${escapeHtmlAttr(pTarget.player.name)}" />
                    <span class="pin-energy-tag is-cost is-recruit-tag">${escapeHtml(pendingCamp.meta.mapBadge)}</span>
                  </div>
                  <span class="prep-map-pin-label is-recruit-mini-label">${escapeHtml(shortNm)}</span>
                </button>
              `;
            })() : ""}
            ${betaSpot && !betaSpot.done ? `
              <button type="button" class="prep-map-pin beta-spot-pin" data-beta-spot-event="1" style="left:${betaSpot.mapX}%; top:${betaSpot.mapY}%;" title="${escapeHtmlAttr(betaSpot.desc)}" data-tip="${escapeHtmlAttr(betaSpot.desc)}">
                <div class="prep-map-pin-orb is-spot-orb">
                  <span class="beta-spot-star">★</span>
                  <span class="pin-energy-tag is-gain">${escapeHtml(betaSpot.tag)}</span>
                </div>
                <span class="prep-map-pin-label">${escapeHtml(betaSpot.label)}</span>
              </button>
            ` : ""}
            ${typeof buildInaZapMapFabHTML === "function"
              ? buildInaZapMapFabHTML(unreadMgrChats, {
                  title: "Abrir InaZap do elenco",
                  ariaLabel: `InaZap (${unreadMgrChats} pendentes)`
                })
              : ""}
          `}
        </div>
      ` : ""}
      ${actionCutsceneHTML}
    </div>
  `;
}

function buildStoryMoveCatGridHTML(activeCat, dataAttr) {
  const cats = [
    { c: "SH", cls: "is-sh", t: "Chute", sub: "Finalização", ico: UI.iconShoesShoot || UI.itemShoesLegend || UI.iconBattleVR || "" },
    { c: "OF", cls: "is-of", t: "Drible", sub: "Finta & Avanço", ico: UI.manualInazuma || UI.manualSkill || "" },
    { c: "DF", cls: "is-df", t: "Bloqueio", sub: "Roubo & Corte", ico: UI.itemSpikeBlock || UI.steelTowerIcon || "" },
    { c: "GK", cls: "is-gk", t: "Defesa", sub: "Muralha no Gol", ico: UI.itemGloveLegend || UI.itemGloveRaimon || "" }
  ];
  return `
    <div class="story-cat-grid">
      ${cats.map((it) => `
        <button type="button" class="story-cat-card ${it.cls} ${activeCat === it.c ? "is-selected" : ""}" ${dataAttr}="${it.c}">
          ${it.ico ? `<img class="scc-ico" src="${it.ico}" alt="" />` : `<span class="scc-code-fallback">${it.c}</span>`}
          <div class="scc-body">
            <div class="scc-top">
              <span class="scc-code">${it.c}</span>
              ${activeCat === it.c ? `<span class="scc-active">✓ ATIVO</span>` : ""}
            </div>
            <strong>${it.t}</strong>
            <small>${it.sub}</small>
          </div>
        </button>
      `).join("")}
    </div>
  `;
}

function buildStorySlotPickerDrawerHTML(opts) {
  const {
    bucket,
    slotIdx,
    title,
    entries,
    actionAttr,
    sr,
    getSubText,
    sortFn
  } = opts;
  const annotated = entries.map((e) => {
    const lock = getStoryPlayerActivityLock(e.refKey, bucket, sr);
    return { entry: e, lock };
  });
  annotated.sort((a, b) => {
    if (a.lock.locked !== b.lock.locked) return a.lock.locked ? 1 : -1;
    return sortFn ? sortFn(a.entry, b.entry) : 0;
  });

  return `
    <div class="story-picker-drawer">
      <div class="spd-head">
        <div>
          <span class="story-wip-pill">SELECIONAR ATLETA · ${escapeHtml(title)} #${slotIdx + 1}</span>
        </div>
        <button type="button" class="ie-cmd-btn" style="background:#334155; padding:5px 10px; font-size:0.72rem;" data-story-close-pick-slot="1"><span>Fechar ✕</span></button>
      </div>
      <div class="prep-pick-grid">
        ${annotated.map(({ entry: e, lock }) => {
          const p = e.player;
          const isLocked = lock.locked;
          const subLine = isLocked
            ? `🔒 ${lock.reason}`
            : (typeof getSubText === "function" ? getSubText(e) : `Energia ${typeof getPlayerCondition === "function" ? getPlayerCondition(p) : 100}%`);
          return `
            <button type="button" class="prep-pick-card ${isLocked ? "is-locked" : ""}" ${isLocked ? "disabled" : ""} ${actionAttr}="${escapeHtmlAttr(e.refKey)}">
              <img class="prep-pick-sprite" src="${getPlayerFormSprite(p, e.role)}" alt="${escapeHtmlAttr(p.name)}" />
              <div style="text-align:left; min-width:0; flex:1;">
                <div style="font-size:0.76rem; font-weight:900; color:#fff;">${e.isBench ? "[RES] " : ""}${e.role} · ${escapeHtml(p.name)}</div>
                ${isLocked
                  ? `<span class="story-lock-pill">${escapeHtml(subLine)}</span>`
                  : `<div style="font-size:0.66rem; color:#93c5fd;">${escapeHtml(subLine)}</div>`}
              </div>
            </button>
          `;
        }).join("")}
      </div>
    </div>
  `;
}

function buildStoryManagerPickHTML(t = state.tournament) {
  const sr = state.storyRun;
  const mgr = ensureStoryManagerDayState(t, sr);
  const rt = ensureStoryDailyRoutine(sr);
  const curAbs = getStoryCurrentCalendarDay(sr);
  const md = absDayToStoryMonthDay(curAbs);
  const loc = mgr?.activeLoc || "ct";
  const subLoc = mgr?.subLoc || null;
  const allEntries = getAllStoryRosterEntries(sr);

  const isBetaView = typeof isStoryBetaMode === "function" && isStoryBetaMode();
  const backHead = (eyebrow, title, sub, useSubBack = false) => `
    ${!useSubBack && typeof buildStoryBetaLocationSceneHTML === "function"
      ? buildStoryBetaLocationSceneHTML(loc, sr, t, mgr)
      : ""}
    <div class="story-mgr-pick-head">
      <div>
        <span class="story-wip-pill">${escapeHtml(eyebrow)}</span>
        <h3>${escapeHtml(title)}</h3>
        ${sub ? `<p>${escapeHtml(sub)}</p>` : ""}
      </div>
      <button type="button" class="ie-cmd-btn" id="${useSubBack ? "btn-story-subloc-back" : "btn-story-mgr-back"}" style="background:#334155;"><span>${useSubBack ? "← Voltar" : "← Mapa de Inazuma"}</span></button>
    </div>
  `;

  if (loc === "action_result" && mgr.lastActionResult) {
    const res = mgr.lastActionResult;
    const scrim = res.kind === "SCRIM_5V5" ? res.scrim : null;
    const isRecovery = Boolean(Array.isArray(res.players) && res.players.some((p) => Number.isFinite(Number(p.condAfter))));
    const svgPlayArrow = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 3.5l14.5 8.5L5 20.5V3.5z"/></svg>`;
    const roleCls = (r) => {
      const up = String(r || "").toUpperCase();
      if (up === "GK") return "is-gk";
      if (up === "DF") return "is-df";
      if (up === "MF") return "is-mf";
      if (up === "FW") return "is-fw";
      return "";
    };
    const renderGpSegs = (before, after) => {
      const total = 10;
      const bSeg = Math.max(0, Math.min(total, Math.round(before / 10)));
      const aSeg = Math.max(bSeg, Math.min(total, Math.round(after / 10)));
      return Array.from({ length: total }, (_, i) => {
        if (i < bSeg) return `<span class="sar-ie-seg is-base"></span>`;
        if (i < aSeg) return `<span class="sar-ie-seg is-gain" style="animation-delay:${(0.18 + (i - bSeg) * 0.05).toFixed(2)}s;"></span>`;
        return `<span class="sar-ie-seg"></span>`;
      }).join("");
    };
    const renderPlayerRow = (pl) => {
      const hasGauge = Number.isFinite(Number(pl.condBefore)) && Number.isFinite(Number(pl.condAfter));
      if (hasGauge) {
        return `
          <div class="sar-ie-card">
            <div class="sar-ie-card-top">
              <div class="sar-ie-avatar-frame">
                <img class="sar-ie-avatar" src="${pl.sprite || ""}" alt="${escapeHtmlAttr(pl.name)}" />
              </div>
              <div class="sar-ie-ident">
                <div class="sar-ie-role-line">
                  <span class="sar-ie-role ${roleCls(pl.role)}">${escapeHtml(pl.role || "MF")}</span>
                  ${pl.isBench ? `<span class="sar-ie-res">RES</span>` : ""}
                  <span class="sar-ie-gain-tag">${escapeHtml(pl.badge || `+${pl.condDelta || 0}% GP`)}</span>
                </div>
                <strong class="sar-ie-pname">${escapeHtml(pl.name)}</strong>
              </div>
            </div>
            <div class="sar-ie-gp-bar">
              <span class="sar-ie-gp-lbl">GP</span>
              <div class="sar-ie-segs" aria-hidden="true">${renderGpSegs(pl.condBefore, pl.condAfter)}</div>
              <span class="sar-ie-gp-nums"><small>${pl.condBefore}%</small><b>→</b><strong>${pl.condAfter}%</strong></span>
            </div>
          </div>
        `;
      }
      return `
        <div class="sar-player-row ${pl.isMvp ? "is-mvp" : ""}">
          <img class="sar-p-avatar" src="${pl.sprite || ""}" alt="${escapeHtmlAttr(pl.name)}" />
          <div class="sar-p-info">
            <strong>${pl.isMvp ? "★ " : ""}${pl.scrimPos ? `<span class="sar-pos-chip">${escapeHtml(pl.scrimPos)}</span> ` : `<span class="sar-ie-role is-inline ${roleCls(pl.role)}">${escapeHtml(pl.role)}</span> `}${escapeHtml(pl.name)}</strong>
            <span>${escapeHtml(pl.sub || "")}</span>
          </div>
          <span class="sar-p-badge">${escapeHtml(pl.badge || "")}</span>
        </div>
      `;
    };
    const pCount = Array.isArray(res.players) ? res.players.length : 0;
    const toneCls = isRecovery ? "is-recovery" : scrim ? "is-scrim" : "is-shop";
    return `
      <div class="story-mgr-pick-wrap">
        <div class="story-action-result-card sar-ie ${toneCls}">
          <div class="sar-ie-top-stripe" aria-hidden="true"></div>
          <div class="sar-ie-head">
            ${res.icon ? `<div class="sar-ie-emblem"><img src="${res.icon}" alt="" /></div>` : ""}
            <div class="sar-ie-head-copy">
              <span class="sar-ie-kicker">${escapeHtml(res.tag)}</span>
              <h3>${escapeHtml(res.title)}</h3>
              ${res.subtitle ? `<p>${escapeHtml(res.subtitle)}</p>` : ""}
            </div>
          </div>
          ${scrim ? `
            <div class="sar-scrim-scoreboard">
              <div class="ssb-team is-blue ${scrim.winner === "A" ? "is-win" : ""}">
                <span>${escapeHtml(scrim.teamAName)}</span>
                <strong>${scrim.scoreA}</strong>
              </div>
              <div class="ssb-vs">
                <span>${scrim.winner === "DRAW" ? "EMPATE" : scrim.winner === "A" ? "AZUL VENCEU" : "DOURADO VENCEU"}</span>
                <small>5×5 INTERNO</small>
              </div>
              <div class="ssb-team is-gold ${scrim.winner === "B" ? "is-win" : ""}">
                <strong>${scrim.scoreB}</strong>
                <span>${escapeHtml(scrim.teamBName)}</span>
              </div>
            </div>
            <div class="ssb-meta-bar">
              ${scrim.mvpName ? `<span class="ssb-mvp-chip">★ Destaque: <strong>${escapeHtml(scrim.mvpName)}</strong> (${escapeHtml(scrim.mvpRole)})</span>` : ""}
              ${(scrim.scorersA?.length || scrim.scorersB?.length) ? `<span class="ssb-goals-line">Gols: ${[...(scrim.scorersA || []), ...(scrim.scorersB || [])].map((s) => escapeHtml(s)).join(" · ")}</span>` : ""}
            </div>
            <div class="sar-scrim-teams">
              <div class="sar-scrim-col is-blue">
                ${typeof buildUnifiedXpGainPanelHTML === "function"
                  ? buildUnifiedXpGainPanelHTML(scrim.teamA, { eyebrow: "TIME AZUL", title: `${scrim.teamAName} (${scrim.scoreA})`, grid5: true })
                  : `<div class="ssc-col-head">${escapeHtml(scrim.teamAName)} (${scrim.teamA.length})</div><div class="sar-col-list">${scrim.teamA.map(renderPlayerRow).join("")}</div>`}
              </div>
              <div class="sar-scrim-col is-gold">
                ${typeof buildUnifiedXpGainPanelHTML === "function"
                  ? buildUnifiedXpGainPanelHTML(scrim.teamB, { eyebrow: "TIME DOURADO", title: `${scrim.teamBName} (${scrim.scoreB})`, grid5: true })
                  : `<div class="ssc-col-head">${escapeHtml(scrim.teamBName)} (${scrim.teamB.length})</div><div class="sar-col-list">${scrim.teamB.map(renderPlayerRow).join("")}</div>`}
              </div>
            </div>
          ` : pCount > 0 ? `
            <div class="${isRecovery ? "sar-ie-grid" : "sar-player-grid"}" data-count="${pCount}">
              ${res.players.map(renderPlayerRow).join("")}
            </div>
          ` : ""}
          <div class="sar-ie-footer">
            <button type="button" class="ie-cmd-btn ie-cmd-green sar-ie-btn" data-story-action-result-close="1">
              <span class="sar-ie-btn-inner"><span>Continuar no Mapa</span>${svgPlayArrow}</span>
            </button>
          </div>
        </div>
      </div>
    `;
  }

  if (loc === "day_report" && mgr.lastDayReport) {
    const rep = mgr.lastDayReport;
    const allPlayers = Object.values(state.squad || {}).filter(Boolean);
    const tiredList = allPlayers.filter((p) => {
      const inj = p.injury && Number(p.injury.gamesLeft) > 0;
      const c = typeof getPlayerCondition === "function" ? getPlayerCondition(p) : 100;
      return !inj && c < 60;
    });
    const avgCond = Math.max(0, Math.min(100, Math.round(Number(rep.energyAfter) || (typeof getTeamEnergy === "function" ? getTeamEnergy() : 100))));
    const condDelta = Number.isFinite(Number(rep.energyBefore)) && Number.isFinite(Number(rep.energyAfter))
      ? Math.round(Number(rep.energyAfter) - Number(rep.energyBefore))
      : 0;
    const isMatchDay = Boolean(rep.isMatchDayArrival);
    const unreadChatsCount = Array.isArray(t.prep?.teamChats)
      ? t.prep.teamChats.filter((c) => c && !c.resolved).length
      : 0;
    const isOvrMode = typeof isStoryStatOvrMode === "function" && isStoryStatOvrMode();
    const hasTrainCards = Array.isArray(rep.playerTrainCards) && rep.playerTrainCards.length > 0;
    const hasSecret = Array.isArray(rep.secretOutcomes) && rep.secretOutcomes.length > 0;
    const hasCoop = Boolean(rep.coopOutcome);
    const hasPhysio = (Array.isArray(rep.physioNotes) && rep.physioNotes.length > 0) || (Array.isArray(rep.healedDm) && rep.healedDm.length > 0);
    const hasChats = Array.isArray(rep.newChats) && rep.newChats.length > 0;

    // Solid game-style SVG glyphs (only used as fallback or for InaZap/play arrow/lightning bolt)
    const svgBoltSolid = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.8 1.5L3.8 13.5h6.5l-1.9 9 11.8-12.5h-6.7l.3-8.5z"/></svg>`;
    const svgPlayArrow = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 3.5l14.5 8.5L5 20.5V3.5z"/></svg>`;
    const svgMedSolid = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 2.5h6v6.5h6.5v6H15v6.5H9V15H2.5V9H9V2.5z"/></svg>`;
    const svgChatSolid = typeof buildInazumaChatSVG === "function"
      ? buildInazumaChatSVG("sdr-ie-chat-svg")
      : `<svg class="sdr-ie-chat-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/></svg>`;

    const restDeltaTxt = condDelta > 0 ? `+${condDelta}%` : "+22%";
    const tiredNames = tiredList.slice(0, 3).map((p) => {
      const shortNm = String(p.name || "").split(" ").slice(-1)[0];
      return `${escapeHtml(shortNm)} ${Math.round(getPlayerCondition(p))}%`;
    }).join(" · ");

    const totalSegs = 10;
    const filledSegs = Math.max(0, Math.min(totalSegs, Math.round(avgCond / 10)));
    const isWarn = tiredList.length > 0 || avgCond < 65;
    const gaugeSegsHTML = Array.from({ length: totalSegs }, (_, i) => {
      const active = i < filledSegs;
      const delay = (0.06 + i * 0.03).toFixed(2);
      return `<span class="sdr-ie-seg ${active ? "is-on" : ""} ${isWarn && active ? "is-warn" : ""}" style="animation-delay:${delay}s;"></span>`;
    }).join("");

    const heroImg = isMatchDay
      ? (UI.iconBattleVR || UI.ffLogo || "")
      : (UI.raimonEmblem || UI.ffLogo || UI.steelTowerIcon || "");
    const restImg = UI.sportsDrink || UI.tpPendant || UI.onigiriIcon || "";
    const coopCatKey = String(rep.coopOutcome?.cat || "").toUpperCase();
    const coopImg = (coopCatKey === "SH" && UI.moveSH)
      || (coopCatKey === "OF" && UI.moveOF)
      || (coopCatKey === "DF" && UI.moveDF)
      || (coopCatKey === "GK" && UI.moveGK)
      || UI.manualSkill
      || UI.manualInazuma
      || "";

    const secondaryTiles = [];

    if (!hasTrainCards) {
      secondaryTiles.push(`
        <article class="sdr-ie-card is-rest">
          <div class="sdr-ie-plate is-emerald">
            ${restImg ? `<img src="${restImg}" alt="" />` : svgBoltSolid}
          </div>
          <div class="sdr-ie-card-body">
            <div class="sdr-ie-card-tag">Descanso Noturno</div>
            <div class="sdr-ie-big-row">
              <strong class="sdr-ie-big-num">${escapeHtml(restDeltaTxt)}</strong>
              <span class="sdr-ie-unit">GP</span>
            </div>
            <div class="sdr-ie-card-sub">Sem treino hoje · use o CT</div>
          </div>
        </article>
      `);
    }

    if (hasSecret) {
      secondaryTiles.push(`
        <article class="sdr-ie-card is-secret">
          <div class="sdr-ie-plate is-violet">
            ${UI.iconSecretTrain || UI.keshinPegasus ? `<img src="${UI.iconSecretTrain || UI.keshinPegasus}" alt="" />` : svgBoltSolid}
          </div>
          <div class="sdr-ie-card-body">
            <div class="sdr-ie-card-tag">Centro Inabikari</div>
            <div class="sdr-ie-list">
              ${rep.secretOutcomes.map((o) => `
                <div class="sdr-ie-row">
                  <strong>${escapeHtml(o.name)}</strong>
                  <span>${escapeHtml(o.detail)}</span>
                </div>
              `).join("")}
            </div>
          </div>
        </article>
      `);
    }

    if (hasCoop) {
      secondaryTiles.push(`
        <article class="sdr-ie-card is-coop">
          <div class="sdr-ie-plate is-amber">
            ${coopImg ? `<img src="${coopImg}" alt="" />` : svgBoltSolid}
          </div>
          <div class="sdr-ie-card-body">
            <div class="sdr-ie-card-tag">Técnica Conjunta · ${escapeHtml(rep.coopOutcome.cat)}</div>
            <div class="sdr-ie-row">
              <strong>${rep.coopOutcome.names.map((n) => escapeHtml(String(n || "").split(" ").slice(-1)[0])).join(" + ")}</strong>
              <span>${escapeHtml(rep.coopOutcome.detail)}</span>
            </div>
          </div>
        </article>
      `);
    }

    if (hasPhysio) {
      secondaryTiles.push(`
        <article class="sdr-ie-card is-physio">
          <div class="sdr-ie-plate is-teal">
            ${UI.tpPendant ? `<img src="${UI.tpPendant}" alt="" />` : svgMedSolid}
          </div>
          <div class="sdr-ie-card-body">
            <div class="sdr-ie-card-tag">Fisioterapia &amp; DM</div>
            <div class="sdr-ie-list">
              ${rep.physioNotes.map((x) => {
                const raw = String(x || "");
                const m = raw.match(/^([^(]+?)\s*\(([^)]+)\)$/);
                return m
                  ? `<div class="sdr-ie-row"><strong>${escapeHtml(m[1])}</strong><span>${escapeHtml(m[2])}</span></div>`
                  : `<div class="sdr-ie-row"><strong>${escapeHtml(raw)}</strong></div>`;
              }).join("")}
              ${rep.healedDm.length > 0 ? `<div class="sdr-ie-row is-alta"><strong>Alta Médica</strong><span>${rep.healedDm.map((x) => escapeHtml(x)).join(" · ")}</span></div>` : ""}
            </div>
          </div>
        </article>
      `);
    }

    if (hasChats) {
      secondaryTiles.push(`
        <article class="sdr-ie-card is-chat">
          <div class="sdr-ie-plate is-sky">
            ${svgChatSolid}
            <b class="sdr-ie-plate-count">+${rep.newChats.length}</b>
          </div>
          <div class="sdr-ie-card-body">
            <div class="sdr-ie-card-tag">InaZap do Elenco</div>
            <div class="sdr-ie-list">
              ${rep.newChats.map((nc) => `
                <div class="sdr-ie-row">
                  <strong>${escapeHtml(nc.title || "Nova conversa")}</strong>
                  <span>${escapeHtml(nc.categoryLabel || "Vestiário")}</span>
                </div>
              `).join("")}
            </div>
          </div>
        </article>
      `);
    }

    return `
      <div class="story-mgr-pick-wrap">
        <section class="story-day-report-card sdr-ie ${isMatchDay ? "is-matchday" : ""}" aria-label="Resumo do dia">
          <div class="sdr-ie-top-stripe" aria-hidden="true"></div>

          <header class="sdr-ie-header">
            <div class="sdr-ie-head-left">
              <div class="sdr-ie-emblem ${isMatchDay ? "is-matchday" : ""}">
                ${heroImg ? `<img src="${heroImg}" alt="" />` : svgBoltSolid}
              </div>
              <div class="sdr-ie-head-copy">
                <div class="sdr-ie-kicker">${isMatchDay ? `DIA DE JOGO · MÊS ${rep.toMonth}` : `VIRADA DE DIA · MÊS ${rep.toMonth}`}</div>
                <h3 class="sdr-ie-title">
                  <span class="sdr-ie-day-from">DIA ${rep.fromDay}</span>
                  <span class="sdr-ie-bolt" aria-hidden="true">${svgBoltSolid}</span>
                  <span class="sdr-ie-day-to">DIA ${rep.toDay}</span>
                </h3>
              </div>
            </div>

            <div class="sdr-ie-gauge ${isWarn ? "is-warn" : "is-ok"}">
              <div class="sdr-ie-gauge-top">
                <span class="sdr-ie-gp-tag">GP</span>
                <span class="sdr-ie-gauge-lbl">${tiredList.length > 0 ? `${tiredList.length} cansado${tiredList.length > 1 ? "s" : ""}` : "Elenco pronto"}</span>
                <strong class="sdr-ie-gauge-val">${avgCond}%</strong>
              </div>
              <div class="sdr-ie-segs" role="progressbar" aria-valuenow="${avgCond}" aria-valuemin="0" aria-valuemax="100">
                ${gaugeSegsHTML}
              </div>
              ${tiredList.length > 0 ? `<div class="sdr-ie-gauge-sub">${tiredNames}</div>` : `<div class="sdr-ie-gauge-sub">Fôlego recuperado</div>`}
            </div>
          </header>

          ${hasTrainCards ? `
            <div class="sdr-ie-train-panel">
              <div class="sdr-ie-section-head">
                <div class="sdr-ie-plate is-sm is-emerald">
                  ${UI.iconSpecialTrainVR ? `<img src="${UI.iconSpecialTrainVR}" alt="" />` : svgBoltSolid}
                </div>
                <strong>Evolução do Elenco</strong>
                <span>${escapeHtml(rep.focusLabel)} · ${escapeHtml(rep.intensityLabel)}</span>
              </div>
              <div class="sdr-players-grid">
                ${rep.playerTrainCards.map((pc, idx) => {
                  const chips = Object.entries(pc.deltas || {})
                    .filter(([, v]) => v > 0)
                    .map(([k, v]) => `<span class="sdr-stat-chip">+${v} ${k.toUpperCase()}</span>`)
                    .join("");
                  const shortNm = String(pc.name || "").split(" ").slice(-1)[0];
                  const xpFrom = pc.leveledUp ? 0 : (typeof pc.xpPctBefore === "number" ? pc.xpPctBefore : 0);
                  const xpTo = pc.xpPct || 10;
                  const xpDelay = (0.12 + idx * 0.05).toFixed(2);
                  return `
                    <div class="sdr-pcard ${pc.leveledUp ? "is-lvlup" : pc.isFocus ? "is-focus" : ""}">
                      <div class="sdr-pcard-top">
                        <img src="${pc.sprite || ""}" alt="${escapeHtmlAttr(pc.name)}" />
                        <div class="sdr-pcard-meta">
                          <strong>${escapeHtml(shortNm)}</strong>
                          <small>${escapeHtml(pc.role)} · ${isOvrMode ? `OVR ${pc.ovrAfter ?? pc.levelAfter}${pc.leveledUp ? ` <b class="sdr-lvl-up">↑</b>` : ""}` : `Nv.${pc.levelAfter}${pc.leveledUp ? ` <b class="sdr-lvl-up">↑</b>` : ""}`}</small>
                        </div>
                      </div>
                      <div class="sdr-pcard-xpbar"><span style="--xp-from:${xpFrom}%; --xp-to:${xpTo}%; width:${xpTo}%; animation-delay:${xpDelay}s;"></span></div>
                      <div class="sdr-pcard-foot">
                        <span class="sdr-xp-txt">+${Math.round(Number(pc.xpGained) || 0)} ${isOvrMode ? "EVOL" : "XP"}</span>
                        <div class="sdr-chips-row">${chips}</div>
                      </div>
                    </div>
                  `;
                }).join("")}
              </div>
            </div>
          ` : ""}

          ${secondaryTiles.length > 0 ? `
            <div class="sdr-ie-grid" data-count="${secondaryTiles.length}">
              ${secondaryTiles.join("")}
            </div>
          ` : ""}

          <footer class="sdr-ie-footer">
            ${unreadChatsCount > 0 ? `
              <button type="button" class="ie-cmd-btn ie-cmd-blue sdr-ie-btn" id="btn-open-map-chats">
                <span class="sdr-ie-btn-inner">${svgChatSolid}<span>InaZap (${unreadChatsCount})</span></span>
              </button>
            ` : ""}
            <button type="button" class="ie-cmd-btn ie-cmd-green sdr-ie-btn" data-story-day-report-close="1">
              <span class="sdr-ie-btn-inner"><span>${isMatchDay ? "Ir para o Jogo" : `Avançar · Dia ${rep.toDay}`}</span>${svgPlayArrow}</span>
            </button>
          </footer>
        </section>
      </div>
    `;
  }

  if (loc === "train_result" && mgr.lastTrainReport) {
    const tr = mgr.lastTrainReport;
    const cnt = tr.counts || {};
    const actLeftRes = typeof mgr.actionsLeft === "number" ? mgr.actionsLeft : 3;
    const actMaxRes = mgr.maxActions || 3;
    const summaryPills = [
      cnt.perfect > 0 ? `<span class="str-sum-pill is-perfect">★ ${cnt.perfect} Perfeito</span>` : "",
      cnt.great > 0 ? `<span class="str-sum-pill is-great">🔥 ${cnt.great} Excelente</span>` : "",
      cnt.good > 0 ? `<span class="str-sum-pill is-good">✓ ${cnt.good} Bem</span>` : "",
      cnt.normal > 0 ? `<span class="str-sum-pill is-normal">• ${cnt.normal} Regular</span>` : "",
      cnt.poor > 0 ? `<span class="str-sum-pill is-poor">↓ ${cnt.poor} Mal</span>` : "",
      cnt.dm > 0 ? `<span class="str-sum-pill is-dm">🏥 ${cnt.dm} DM</span>` : ""
    ].filter(Boolean).join("");
    return `
      <div class="story-mgr-pick-wrap">
        ${backHead(`TREINO · ${tr.typeTag || "CT"}`, `${tr.typeLabel} (${tr.intensityLabel})`, `Clima: ${tr.teamMoodLabel} · Sinergia/Entrosamento: ${tr.squadChem}% · Ações: ${actLeftRes}/${actMaxRes}`)}
        <div class="story-train-result-card">
          <div class="str-summary-bar">${summaryPills}</div>
          <div class="sdr-players-grid is-train-result-grid">
            ${(tr.cards || []).map((pc, idx) => {
              const shortNm = String(pc.name || "").split(" ").slice(-1)[0];
              if (pc.isInjured) {
                return `
                  <div class="sdr-pcard is-tier-dm">
                    <div class="sdr-pcard-top">
                      <img src="${pc.sprite || ""}" alt="${escapeHtmlAttr(pc.name)}" />
                      <div class="sdr-pcard-meta">
                        <strong>${pc.isBench ? "[R] " : ""}${escapeHtml(shortNm)}</strong>
                        <small>${escapeHtml(pc.role)} · DM (${pc.gamesLeft}J)</small>
                      </div>
                    </div>
                    <div class="str-dm-note">Em recuperação no Departamento Médico</div>
                  </div>
                `;
              }
              const tierKey = pc.tier?.key || "normal";
              const tierShort = pc.tier?.short || "REGULAR";
              const chips = Object.entries(pc.deltas || {})
                .filter(([, v]) => v > 0)
                .map(([k, v]) => `<span class="sdr-stat-chip">+${v} ${k.toUpperCase()}</span>`)
                .join("");
              const moveChips = (pc.learnedMoves || [])
                .map((mv) => `<span class="str-move-chip">⚡ ${escapeHtml(mv?.move || mv)}</span>`)
                .join("");
              const xpFrom = pc.leveledUp ? 0 : (typeof pc.xpPctBefore === "number" ? pc.xpPctBefore : 0);
              const xpTo = typeof pc.xpPctAfter === "number" ? pc.xpPctAfter : 10;
              const xpDelay = (0.08 + Math.min(idx, 15) * 0.045).toFixed(3);
              const tip = `${pc.name} (${pc.moodLabel} · ${pc.synergyLabel}), ${pc.tier?.label || "Regular"}`;
              return `
                <div class="sdr-pcard is-tier-${escapeHtmlAttr(tierKey)} ${pc.leveledUp ? "is-lvlup" : ""}" data-tip="${escapeHtmlAttr(tip)}">
                  <div class="str-tier-row">
                    <span class="str-tier-badge is-${escapeHtmlAttr(tierKey)}">${escapeHtml(tierShort)}</span>
                    <span class="str-energy-pill ${pc.condAfter < 50 ? "is-low" : ""}">${pc.condBefore}%→${pc.condAfter}%</span>
                  </div>
                  <div class="sdr-pcard-top">
                    <img src="${pc.sprite || ""}" alt="${escapeHtmlAttr(pc.name)}" />
                    <div class="sdr-pcard-meta">
                      <strong>${pc.isBench ? "[R] " : ""}${escapeHtml(shortNm)}</strong>
                      <small>${escapeHtml(pc.role)} · ${(typeof isStoryStatOvrMode === "function" && isStoryStatOvrMode()) ? `OVR ${pc.ovrAfter ?? pc.levelAfter}${pc.leveledUp ? ` <b class="sdr-lvl-up">↑ OVR+</b>` : ""}` : `Nv.${pc.levelAfter}${pc.leveledUp ? ` <b class="sdr-lvl-up">↑ Nv.+</b>` : ""}`}</small>
                    </div>
                  </div>
                  <div class="sdr-pcard-xpbar"><span style="--xp-from:${xpFrom}%; --xp-to:${xpTo}%; width:${xpTo}%; animation-delay:${xpDelay}s;"></span></div>
                  <div class="sdr-pcard-foot">
                    <span class="sdr-xp-txt">+${Math.round(Number(pc.xpGained) || 0)} ${(typeof isStoryStatOvrMode === "function" && isStoryStatOvrMode()) ? "EVOL" : "XP"}</span>
                    <div class="sdr-chips-row">${chips}</div>
                  </div>
                  ${moveChips ? `<div class="str-moves-row">${moveChips}</div>` : ""}
                </div>
              `;
            }).join("")}
          </div>
          <div class="sdr-footer-actions">
            ${actLeftRes >= 1 ? `
              <button type="button" class="ie-cmd-btn ie-cmd-blue" data-story-mgr-loc="ct">
                <span>🏋️ Treinar Novamente (1 Ação)</span>
              </button>
            ` : ""}
            <button type="button" class="ie-cmd-btn ie-cmd-green" data-story-action-result-close="1">
              <span>Continuar no Mapa ▶</span>
            </button>
          </div>
        </div>
      </div>
    `;
  }

  if (loc === "ct") {
    const actLeftCt = typeof mgr.actionsLeft === "number" ? mgr.actionsLeft : 3;
    const actMaxCt = mgr.maxActions || 3;
    const noActionCt = actLeftCt < 1;
    const squadChemCt = Math.round(typeof calcSquadStats === "function" ? (calcSquadStats()?.chem || 50) : 50);
    const healthyCt = allEntries.filter((e) => !(e.player?.injury && Number(e.player.injury.gamesLeft) > 0));
    const avgMoodCt = healthyCt.length > 0
      ? healthyCt.reduce((sum, e) => sum + computeStoryPlayerTrainingFactors(e, t, sr, squadChemCt).moodScore, 0) / healthyCt.length
      : 0;
    const moodTxtCt = avgMoodCt >= 0.35 ? "Ótimo Humor" : avgMoodCt >= 0.08 ? "Animado" : avgMoodCt <= -0.25 ? "Desanimado" : "Equilibrado";
    const ints = [
      STORY_TRAINING_INTENSITIES.light,
      STORY_TRAINING_INTENSITIES.normal,
      STORY_TRAINING_INTENSITIES.heavy
    ];
    const activeIntKey = STORY_TRAINING_INTENSITIES[rt.teamIntensity] ? rt.teamIntensity : "normal";
    return `
      <div class="story-mgr-pick-wrap">
        ${backHead("CENTRO DE TREINO · OPCIONAL", "Escolha o Treino Agora (1 Ação)", "Cada sessão desgasta energia individual e rola o rendimento de cada atleta.")}
        <div class="story-train-mood-strip">
          <div class="stms-pill"><span>😄 Humor do Elenco:</span> <strong>${escapeHtml(moodTxtCt)}</strong></div>
          <div class="stms-pill"><span>🤝 Sinergia / Entros.:</span> <strong>${squadChemCt}%</strong></div>
          <div class="stms-pill is-note">Bom humor e sinergia aumentam chances de Bem/Excelente. <strong>Perfeito ★</strong> é raro!</div>
        </div>
        ${noActionCt ? `<div class="beta-inline-notice">⚠️ Sem ações restantes hoje (${actLeftCt}/${actMaxCt}), durma no Dormitório para renovar.</div>` : ""}
        <div class="story-ct-int-row" style="margin-bottom:12px;">
          ${ints.map((it) => `
            <button type="button" class="story-ct-int-btn ${activeIntKey === it.key ? "is-selected" : ""}" data-story-ct-int="${it.key}">
              <div class="scc-top">
                <strong>Carga ${escapeHtml(it.label)}</strong>
                <span class="sci-cost-pill">-${it.condCost}% ⚡${activeIntKey === it.key ? " ✓" : ""}</span>
              </div>
              <small>${escapeHtml(it.desc)}</small>
            </button>
          `).join("")}
        </div>
        <div class="story-train-types-grid">
          ${STORY_ACTIVE_TRAINING_TYPES.map((tp) => {
            const ico = (tp.iconKey && UI[tp.iconKey]) || UI.iconSpecialTrainVR || UI.formation || "";
            const isRecent = rt.teamFocus === tp.key;
            return `
              <button type="button" class="story-mgr-pick-card has-ico is-train-type-card ${isRecent ? "is-selected" : ""} ${noActionCt ? "is-disabled" : ""}" ${noActionCt ? "disabled" : ""} data-story-train-run="${tp.key}">
                ${ico ? `<img class="smp-card-ico" src="${ico}" alt="" />` : ""}
                <div class="smp-card-body">
                  <div class="scc-top">
                    <span class="smc-tag">${escapeHtml(tp.tag)}</span>
                    <span class="sci-cost-pill is-action-cost">1 Ação</span>
                  </div>
                  <strong>${escapeHtml(tp.title)}</strong>
                  <small>${escapeHtml(tp.desc)}</small>
                </div>
              </button>
            `;
          }).join("")}
        </div>
      </div>
    `;
  }

  if (loc === "inabikari") {
    const keshinSlot = rt.secretSlots.find((s) => s.kind === "keshin") || null;
    const moveSlots = rt.secretSlots.filter((s) => s.kind === "move");
    const keshinCount = keshinSlot ? 1 : 0;
    const moveCount = moveSlots.length;
    const coopRefs = rt.coopTraining.playerRefs || [];
    const coopEntries = coopRefs.map((ref) => resolveStoryRosterRef(ref, sr)).filter(Boolean);
    const coopCat = rt.coopTraining.moveCat || "SH";
    const coopActive = Boolean(rt.coopTraining?.active && coopEntries.length >= 2);
    const coopEst = coopEntries.length >= 2 ? estimateStoryCoopSuccessChance(coopEntries, t) : null;
    const coopKey = coopEntries.length >= 2 ? getStoryCoopProgressKey(coopEntries, coopCat) : "";
    const coopProg = coopKey ? (Number(sr.trainingProgress.coop[coopKey]) || 0) : 0;

    if (subLoc === "keshin") {
      const pickingIdx = mgr.activePickSlot?.bucket === "keshin" ? mgr.activePickSlot.slotIdx : -1;
      const slotsHTML = [0].map((slotIdx) => {
        const sl = keshinSlot;
        const isPick = pickingIdx === slotIdx;
        if (!sl) {
          return `
            <div class="story-slot-card is-empty ${isPick ? "is-picking" : ""}" data-story-pick-slot="keshin:0">
              <div class="ssc-empty-ico">+</div>
              <strong>Vaga Única de Incorporação</strong>
              <small>Clique para selecionar jogador</small>
            </div>
          `;
        }
        const entry = resolveStoryRosterRef(sl.playerRef, sr);
        const pl = entry?.player;
        const pid = String(pl?.id || pl?.name || "");
        const prog = Number(sr.trainingProgress.keshin[pid]) || 0;
        const cond = pl && typeof getPlayerCondition === "function" ? getPlayerCondition(pl) : 100;
        return `
          <div class="story-slot-card is-filled ${isPick ? "is-picking" : ""}">
            <div class="ssc-head">
              <span class="ssc-badge">⚡ Incorporação (1/1)</span>
              <div class="ssc-actions">
                <button type="button" class="ssc-swap-btn" data-story-pick-slot="keshin:0">Trocar</button>
                <button type="button" class="ssc-clear-btn" data-story-slot-clear="keshin:0" title="Remover">✕</button>
              </div>
            </div>
            <div class="ssc-body">
              ${pl ? `<img class="ssc-avatar" src="${getPlayerFormSprite(pl, entry.role)}" alt="" />` : ""}
              <div class="ssc-info">
                <strong>${entry?.isBench ? "[RES] " : ""}${escapeHtml(entry?.role || "")} · ${escapeHtml(pl?.name || "")}</strong>
                <small>Energia ${cond}% · Sintonia ${prog}%</small>
                <div class="sssc-prog-bar"><span style="width:${Math.min(100, prog)}%;"></span></div>
              </div>
            </div>
          </div>
        `;
      }).join("");

      const drawerHTML = pickingIdx >= 0
        ? buildStorySlotPickerDrawerHTML({
            bucket: "keshin",
            slotIdx: 0,
            title: "Despertar Incorporação (1 Vaga)",
            entries: allEntries,
            actionAttr: "data-story-secret-assign-keshin",
            sr,
            getSubText: (e) => {
              const pid = String(e.player.id || e.player.name);
              const prog = Number(sr.trainingProgress.keshin[pid]) || 0;
              const cond = typeof getPlayerCondition === "function" ? getPlayerCondition(e.player) : 100;
              return `Energia ${cond}% · Sintonia ${prog}%`;
            }
          })
        : "";

      return `
        <div class="story-mgr-pick-wrap">
          ${backHead("INABIKARI · INCORPORAÇÃO", `Despertar Incorporação (${keshinCount}/1)`, "-17% Fôlego/dia", true)}
          <div class="story-slot-strip">${slotsHTML}</div>
          ${drawerHTML}
        </div>
      `;
    }

    if (subLoc === "move") {
      const catChoices = [
        { c: "SH", lbl: "Chute", cls: "is-sh" },
        { c: "OF", lbl: "Drible", cls: "is-of" },
        { c: "DF", lbl: "Bloq.", cls: "is-df" },
        { c: "GK", lbl: "Defesa", cls: "is-gk" }
      ];
      const getSlotCat = (idx) => {
        const cur = moveSlots[idx]?.moveCat;
        if (["SH", "OF", "DF", "GK"].includes(cur)) return cur;
        const saved = Array.isArray(mgr.inabikariMoveCats) ? mgr.inabikariMoveCats[idx] : null;
        if (["SH", "OF", "DF", "GK"].includes(saved)) return saved;
        return idx === 0 ? "SH" : "OF";
      };
      const renderSlotCatBar = (idx, activeSlotCat) => `
        <div class="ssc-cat-bar" role="group" aria-label="Tipo da Vaga ${idx + 1}">
          ${catChoices.map((it) => `
            <button type="button" class="ssc-cat-btn ${it.cls} ${activeSlotCat === it.c ? "is-active" : ""}" data-story-move-slot-cat="${idx}:${it.c}" title="${it.c} · ${it.lbl}">
              <strong>${it.c}</strong>
              <span>${it.lbl}</span>
            </button>
          `).join("")}
        </div>
      `;
      const pickingIdx = mgr.activePickSlot?.bucket === "move" ? mgr.activePickSlot.slotIdx : -1;
      const slotsHTML = [0, 1].map((slotIdx) => {
        const sl = moveSlots[slotIdx] || null;
        const slotCat = getSlotCat(slotIdx);
        const isPick = pickingIdx === slotIdx;
        if (!sl) {
          return `
            <div class="story-slot-card is-empty ${isPick ? "is-picking" : ""}">
              <div class="ssc-head">
                <span class="ssc-badge">⚡ Vaga ${slotIdx + 1} · ${escapeHtml(slotCat)}</span>
              </div>
              ${renderSlotCatBar(slotIdx, slotCat)}
              <button type="button" class="ssc-empty-hit" data-story-pick-slot="move:${slotIdx}">
                <span class="ssc-empty-ico">+</span>
                <strong>Selecionar Atleta (${escapeHtml(slotCat)})</strong>
                <small>Clique para escolher quem treina nesta vaga</small>
              </button>
            </div>
          `;
        }
        const entry = resolveStoryRosterRef(sl.playerRef, sr);
        const pl = entry?.player;
        const pid = String(pl?.id || pl?.name || "");
        const prog = Number(sr.trainingProgress.move[`${pid}:${slotCat}`]) || 0;
        const cond = pl && typeof getPlayerCondition === "function" ? getPlayerCondition(pl) : 100;
        return `
          <div class="story-slot-card is-filled ${isPick ? "is-picking" : ""}">
            <div class="ssc-head">
              <span class="ssc-badge">⚡ ${escapeHtml(slotCat)} · Vaga ${slotIdx + 1}</span>
              <div class="ssc-actions">
                <button type="button" class="ssc-swap-btn" data-story-pick-slot="move:${slotIdx}">Trocar</button>
                <button type="button" class="ssc-clear-btn" data-story-slot-clear="move:${slotIdx}">✕</button>
              </div>
            </div>
            ${renderSlotCatBar(slotIdx, slotCat)}
            <div class="ssc-body">
              ${pl ? `<img class="ssc-avatar" src="${getPlayerFormSprite(pl, entry.role)}" alt="" />` : ""}
              <div class="ssc-info">
                <strong>${entry?.isBench ? "[RES] " : ""}${escapeHtml(entry?.role || "")} · ${escapeHtml(pl?.name || "")}</strong>
                <small>Energia ${cond}% · ${escapeHtml(slotCat)} ${prog}%</small>
                <div class="sssc-prog-bar"><span style="width:${Math.min(100, prog)}%;"></span></div>
              </div>
            </div>
          </div>
        `;
      }).join("");

      const pickCat = pickingIdx >= 0 ? getSlotCat(pickingIdx) : getSlotCat(0);
      const drawerHTML = pickingIdx >= 0
        ? buildStorySlotPickerDrawerHTML({
            bucket: "move",
            slotIdx: pickingIdx,
            title: `Técnica ${pickCat}`,
            entries: allEntries,
            actionAttr: "data-story-secret-assign-move",
            sr,
            getSubText: (e) => {
              const pid = String(e.player.id || e.player.name);
              const prog = Number(sr.trainingProgress.move[`${pid}:${pickCat}`]) || 0;
              const cond = typeof getPlayerCondition === "function" ? getPlayerCondition(e.player) : 100;
              return `Energia ${cond}% · ${pickCat} ${prog}%`;
            }
          })
        : "";

      return `
        <div class="story-mgr-pick-wrap">
          ${backHead("INABIKARI · TÉCNICA ESPECIAL", `Nova Super Técnica (${moveCount}/2)`, "-17% Fôlego/dia · 2 vagas", true)}
          <div class="story-slot-strip">${slotsHTML}</div>
          ${drawerHTML}
        </div>
      `;
    }

    if (subLoc === "coop") {
      const pickingIdx = !coopActive && mgr.activePickSlot?.bucket === "coop" ? mgr.activePickSlot.slotIdx : -1;
      const slotsHTML = [0, 1, 2].map((slotIdx) => {
        const ref = coopRefs[slotIdx] || null;
        const entry = ref ? resolveStoryRosterRef(ref, sr) : null;
        const isPick = pickingIdx === slotIdx;
        if (!entry) {
          return `
            <div class="story-slot-card is-empty ${isPick ? "is-picking" : ""} ${coopActive ? "is-disabled" : ""}" ${coopActive ? "" : `data-story-pick-slot="coop:${slotIdx}"`}>
              <div class="ssc-empty-ico">+</div>
              <strong>${slotIdx === 2 ? "Atleta 3 (Trio)" : `Atleta ${slotIdx + 1}`}</strong>
              <small>${coopActive ? "Treino em andamento" : slotIdx === 2 ? "Opcional · clique p/ selecionar" : "Clique para selecionar"}</small>
            </div>
          `;
        }
        const pl = entry.player;
        const cond = typeof getPlayerCondition === "function" ? getPlayerCondition(pl) : 100;
        return `
          <div class="story-slot-card is-filled ${isPick ? "is-picking" : ""}">
            <div class="ssc-head">
              <span class="ssc-badge">${coopActive ? "🔥 Em Treino" : `🤝 Atleta ${slotIdx + 1}`}</span>
              ${!coopActive ? `
                <div class="ssc-actions">
                  <button type="button" class="ssc-swap-btn" data-story-pick-slot="coop:${slotIdx}">Trocar</button>
                  <button type="button" class="ssc-clear-btn" data-story-slot-clear="coop:${slotIdx}">✕</button>
                </div>
              ` : `<span class="smc-tag">TRAVADO</span>`}
            </div>
            <div class="ssc-body">
              <img class="ssc-avatar" src="${getPlayerFormSprite(pl, entry.role)}" alt="" />
              <div class="ssc-info">
                <strong>${entry.isBench ? "[RES] " : ""}${escapeHtml(entry.role)} · ${escapeHtml(pl.name)}</strong>
                <small>Energia ${cond}% · ${escapeHtml(pl.element || "Vento")}</small>
              </div>
            </div>
          </div>
        `;
      }).join("");

      const drawerHTML = pickingIdx >= 0
        ? buildStorySlotPickerDrawerHTML({
            bucket: "coop",
            slotIdx: pickingIdx,
            title: `Conjunta ${coopCat}`,
            entries: allEntries,
            actionAttr: "data-story-coop-player",
            sr,
            getSubText: (e) => {
              const cond = typeof getPlayerCondition === "function" ? getPlayerCondition(e.player) : 100;
              return coopRefs.includes(e.refKey)
                ? `✓ Já na Conjunta · Energia ${cond}%`
                : `Energia ${cond}% · ${e.player.element || "Vento"}`;
            }
          })
        : "";

      return `
        <div class="story-mgr-pick-wrap">
          ${backHead("TÉCNICA CONJUNTA", `Técnica Conjunta (${coopRefs.length}/3)`, "", true)}
          ${coopActive ? "" : buildStoryMoveCatGridHTML(coopCat, "data-story-coop-cat")}

          <div class="story-slot-strip is-trio" style="margin-top:10px;">${slotsHTML}</div>

          ${coopEst ? `
            <div class="story-coop-meter" style="margin-top:10px;">
              <div>
                <strong>${coopEntries.map((e) => escapeHtml(e.player.name)).join(" + ")} (${coopEntries.length === 3 ? "Trio" : "Dupla"} · ${coopCat})</strong>
                <small>Chance de Encaixe Limpo Hoje: <strong>${coopEst.pct}%</strong> · Progresso: <strong>${coopProg}%</strong></small>
              </div>
              <div class="sssc-prog-bar"><span style="width:${Math.min(100, coopProg)}%;"></span></div>
              <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:4px;">
                ${coopActive ? `
                  <button type="button" class="ie-cmd-btn" style="background:#991b1b; padding:6px 14px; font-size:0.74rem;" data-story-coop-cancel="1"><span>Cancelar Treino</span></button>
                ` : `
                  <button type="button" class="ie-cmd-btn ie-cmd-green" style="padding:6px 14px; font-size:0.74rem;" data-story-coop-start="1"><span>▶ Começar Treino Conjunto</span></button>
                  <button type="button" class="ie-cmd-btn" style="background:#475569; padding:6px 12px; font-size:0.72rem;" data-story-coop-clear="1"><span>Limpar</span></button>
                `}
              </div>
            </div>
          ` : `<div class="story-coop-meter is-empty" style="margin-top:10px;"><small>Escale pelo menos <strong>2 jogadores</strong> nos slots acima e clique em <strong>Começar Treino Conjunto</strong> (${coopCat}).</small></div>`}

          ${drawerHTML}
        </div>
      `;
    }

    return `
      <div class="story-mgr-pick-wrap">
        ${backHead("CENTRO INABIKARI", "Treino Secreto", "")}
        <div class="story-loc-menu-grid">
          <button type="button" class="story-mgr-pick-card has-ico" data-story-subloc="keshin">
            <img class="smp-card-ico" src="${UI.keshinPegasus || UI.keshinIcon || UI.iconSecretTrain || ""}" alt="" />
            <div class="smp-card-body">
              <span class="smc-tag">EXCLUSIVA · ${keshinCount}/1 VAGA</span>
              <strong>Despertar Incorporação</strong>
              <small>${keshinSlot ? `${escapeHtml(resolveStoryRosterRef(keshinSlot.playerRef, sr)?.player?.name || "Atleta")} escalado` : "1 vaga exclusiva de Incorporação"}</small>
            </div>
            <span class="smp-card-chevron">›</span>
          </button>
          <button type="button" class="story-mgr-pick-card has-ico" data-story-subloc="move">
            <img class="smp-card-ico" src="${UI.manualInazuma || UI.manualSkill || ""}" alt="" />
            <div class="smp-card-body">
              <span class="smc-tag">INDIVIDUAL · ${moveCount}/2 VAGAS</span>
              <strong>Aprender Técnica Especial</strong>
              <small>${moveCount > 0 ? `${moveCount} atleta(s) escalado(s)` : "2 vagas · SH, OF, DF ou GK"}</small>
            </div>
            <span class="smp-card-chevron">›</span>
          </button>
          <button type="button" class="story-mgr-pick-card has-ico" data-story-subloc="coop">
            <img class="smp-card-ico" src="${UI.manualSkill || UI.keshinCoin || ""}" alt="" />
            <div class="smp-card-body">
              <span class="smc-tag">${coopActive ? "🔥 TREINO EM CURSO" : `ATÉ 3 ATLETAS · ${coopEntries.length}/3`}</span>
              <strong>Técnica em Dupla / Trio</strong>
              <small>${coopActive ? `${coopEntries.length}J treinando (${coopCat} · ${coopProg}%)` : coopEntries.length >= 2 ? `${coopEntries.length}J escalados · clique Começar` : "Escolha tipo, 2 a 3 atletas e inicie"}</small>
            </div>
            <span class="smp-card-chevron">›</span>
          </button>
        </div>
      </div>
    `;
  }

  if (loc === "riverbank") {
    if (subLoc === "friendly_pick") {
      const fClubs = typeof ensureStoryFriendlyClubs === "function" ? ensureStoryFriendlyClubs(sr) : [];
      return `
        <div class="story-mgr-pick-wrap">
          ${backHead("CAMPINHO · AMISTOSO 11×11", "Escolha um Clube Convidado (1 por rodada)", "Partida completa 11×11 · +1 Status em campo, +2% Química e XP (consome fôlego de jogo)", true)}
          <div class="story-loc-menu-grid">
            ${fClubs.map((fc, idx) => `
              <button type="button" class="story-mgr-pick-card has-ico ${mgr.friendlyDoneThisCycle ? "is-disabled" : ""}" ${mgr.friendlyDoneThisCycle ? "disabled" : ""} data-story-mgr-friendly="${idx}">
                <img class="smp-card-ico" src="${fc.emblem || UI.ffLogo || ""}" alt="${escapeHtmlAttr(fc.name)}" />
                <div class="smp-card-body">
                  <span class="smc-tag">${escapeHtml(fc.diffLabel || fc.difficulty || "Amistoso")} · ${escapeHtml(fc.formation || "4-3-3")}</span>
                  <strong>${escapeHtml(fc.name)} (OVR ${escapeHtml(fc.ovrRange || String(fc.baseOvr || 78))})</strong>
                  <small>${escapeHtml(fc.desc || "Teste tático completo 11×11")} · +${fc.xpReward || 85} XP</small>
                </div>
              </button>
            `).join("")}
          </div>
        </div>
      `;
    }
    const noDayAction = (typeof mgr.actionsLeft === "number" ? mgr.actionsLeft : 3) < 1;
    const disCamp = noDayAction;
    const pendingCampLoc = typeof getPendingCampinhoRecruitTarget === "function"
      ? getPendingCampinhoRecruitTarget(sr)
      : null;
    const pendingCampCardHTML = pendingCampLoc && pendingCampLoc.target?.player
      ? `
          <button type="button" class="story-mgr-pick-card has-ico is-campinho-recruit-card ${disCamp ? "is-disabled" : ""}" ${disCamp ? "disabled" : ""} data-beta-launch-campinho-trial="${pendingCampLoc.idx}">
            <img class="smp-card-ico" src="${typeof getPlayerFormSprite === "function" ? getPlayerFormSprite(pendingCampLoc.target.player, pendingCampLoc.target.role) : ""}" alt="${escapeHtmlAttr(pendingCampLoc.target.player.name)}" />
            <div class="smp-card-body">
              <span class="smc-tag is-recruit-tag">⭐ RECRUTAMENTO · 1 AÇÃO · ${escapeHtml(pendingCampLoc.meta.shortBadge)}</span>
              <strong>Desafio vs ${escapeHtml(pendingCampLoc.target.player.name)} (${escapeHtml(pendingCampLoc.target.role)} · OVR ${pendingCampLoc.target.player.ovr})</strong>
              <small>${escapeHtml(pendingCampLoc.meta.ruleLine)}</small>
            </div>
            <span class="smp-card-chevron">›</span>
          </button>
      `
      : "";
    return `
      <div class="story-mgr-pick-wrap">
        ${backHead("CAMPINHO", "Jogos & Recrutamento no Campinho (1 Ação cada)", pendingCampLoc ? `${pendingCampLoc.target.player.name} está esperando aqui para o desafio!` : "Chame jogadores na aba Mercado para desafiá-los aqui no Campinho.")}
        <div class="story-loc-menu-grid">
          ${pendingCampCardHTML}
          <button type="button" class="story-mgr-pick-card has-ico ${mgr.scrim5v5DoneToday || disCamp ? "is-disabled" : ""}" ${mgr.scrim5v5DoneToday || disCamp ? "disabled" : ""} data-story-mgr-scrim="internal">
            <img class="smp-card-ico" src="${UI.locRiverbank || UI.ffLogo || ""}" alt="" />
            <div class="smp-card-body">
              <span class="smc-tag">${mgr.scrim5v5DoneToday ? "FEITO HOJE ✓" : "1 AÇÃO · AZUL × DOURADO"}</span>
              <strong>Coletivo 5×5 Interno</strong>
              <small>Divide 10 atletas em 2 times · Placar, MVP, XP e +2% Entrosamento</small>
            </div>
          </button>
          <button type="button" class="story-mgr-pick-card has-ico ${mgr.friendlyDoneThisCycle || disCamp ? "is-disabled" : ""}" ${mgr.friendlyDoneThisCycle || disCamp ? "disabled" : ""} data-story-subloc="friendly_pick">
            <img class="smp-card-ico" src="${UI.stadiumBg || UI.ffLogo || ""}" alt="" />
            <div class="smp-card-body">
              <span class="smc-tag">${mgr.friendlyDoneThisCycle ? "JOGADO NA RODADA ✓" : "1 AÇÃO · 11×11"}</span>
              <strong>Amistoso 11×11 (Clubes Convidados)</strong>
              <small>Ganhe +1 Status em campo, +2% Química e XP (gasta energia de jogo)</small>
            </div>
          </button>
        </div>
      </div>
    `;
  }

  if (loc === "shop") {
    const offer = mgr.shopOffer || buildStoryShopPromoOffer(sr);
    const rawSelItem = (offer.items || []).find((x) => x.id === mgr.shopSelectedItemId) || null;
    const selItem = rawSelItem ? (findStoryShopItemById(rawSelItem.id) || rawSelItem) : null;
    if (subLoc === "shop_player" && selItem && !offer.claimed) {
      const isManual = selItem.kind === "TECH_MANUAL" || Boolean(selItem.teachMove);
      const selSlot = typeof getEquipmentItemSlot === "function" ? getEquipmentItemSlot(selItem) : (selItem.slot || "accessory");
      const slotRuleTxt = isManual
        ? "📘 Manual de Técnica (não ocupa slot de equipamento)"
        : `${typeof getEquipmentSlotIcon === "function" ? getEquipmentSlotIcon(selSlot) : "🎒"} Slot: ${typeof getEquipmentSlotLabel === "function" ? getEquipmentSlotLabel(selSlot) : selSlot} (máx. 1 por jogador)`;
      return `
        <div class="story-mgr-pick-wrap">
          ${backHead(isManual ? "LOJA · ENSINAR TÉCNICA" : "LOJA · EQUIPAR ITEM", selItem.title, `${selItem.desc} · ${slotRuleTxt}`, true)}
          <div class="prep-pick-grid">
            ${allEntries.map((e) => {
              const p = e.player;
              const matchRole = selItem.roles.includes(e.role);
              const check = typeof canPlayerEquipItem === "function"
                ? canPlayerEquipItem(p, selItem)
                : { ok: !(Array.isArray(p.equippedItems) && p.equippedItems.some((it) => it && it.id === selItem.id)), reason: "Já equipado ✓" };
              const wornIcons = (p.equippedItems || [])
                .map((it) => (typeof getEquipmentItemSlot === "function" && typeof getEquipmentSlotIcon === "function" ? getEquipmentSlotIcon(getEquipmentItemSlot(it)) : "🎒"))
                .join(" ");
              const wornTxt = wornIcons ? ` · Usados: ${wornIcons}` : " · Itens: 0";
              return `
                <button type="button" class="prep-pick-card ${!check.ok ? "is-disabled" : ""}" ${!check.ok ? "disabled" : ""} data-story-shop-player="${escapeHtmlAttr(e.refKey)}">
                  <img class="prep-pick-sprite" src="${getPlayerFormSprite(p, e.role)}" alt="${escapeHtmlAttr(p.name)}" />
                  <div style="text-align:left; min-width:0; flex:1;">
                    <div style="font-size:0.76rem; font-weight:900; color:#fff;">${e.isBench ? "[RES] " : ""}${e.role} · ${escapeHtml(p.name)}</div>
                    <div style="font-size:0.66rem; color:${!check.ok ? "#fbbf24" : matchRole ? "#4ade80" : "#93c5fd"};">${!check.ok ? escapeHtml(check.reason) : (matchRole ? "✓ Ideal p/ função" : "Compatível")}${escapeHtml(wornTxt)}</div>
                  </div>
                </button>
              `;
            }).join("")}
          </div>
        </div>
      `;
    }
    return `
      <div class="story-mgr-pick-wrap">
        ${backHead("LOJA DE INAZUMA", isBetaView ? "Vitrine de Equipamentos & Manuais (Com Verba)" : "Vitrine Promocional (1 Item/Ciclo)", isBetaView ? `Verba atual: ${formatBetaYen(sr?.betaMgr?.budget || 0)}` : (offer.claimed ? `Adquirido: ${offer.claimedItemTitle} (${offer.claimedBy}).` : "3 equipamentos de slots distintos + 1 manual de técnica específica por ciclo."))}
        <div class="story-shop-grid">
          ${(offer.items || []).map((rawEq) => {
            const eq = findStoryShopItemById(rawEq.id) || rawEq;
            const ico = getStoryShopItemIcon(eq);
            const isManual = eq.kind === "TECH_MANUAL" || Boolean(eq.teachMove);
            const eqSlot = typeof getEquipmentItemSlot === "function" ? getEquipmentItemSlot(eq) : (eq.slot || "accessory");
            const price = isBetaView && typeof getStoryBetaShopItemPrice === "function" ? getStoryBetaShopItemPrice(eq) : 0;
            const cantAfford = isBetaView && ((sr?.betaMgr?.budget || 0) < price);
            const dis = isBetaView ? cantAfford : offer.claimed;
            const tagTxt = isManual
              ? (isBetaView ? `${formatBetaYen(price)} · 📘 TÉCNICA ${eq.moveCat}` : `📘 TÉCNICA ${eq.moveCat} · ${eq.roles.join("/")}`)
              : `${isBetaView ? formatBetaYen(price) : "PROMO"} · ${typeof getEquipmentSlotIcon === "function" ? getEquipmentSlotIcon(eqSlot) : "🎒"} ${typeof getEquipmentSlotLabel === "function" ? getEquipmentSlotLabel(eqSlot) : eqSlot} · ${eq.roles.join("/")}`;
            return `
              <button type="button" class="story-mgr-pick-card has-ico ${isManual ? "is-tech-manual" : ""} ${dis ? "is-disabled" : ""}" ${dis ? "disabled" : ""} data-story-shop-item="${eq.id}">
                ${ico ? `<img class="smp-card-ico" src="${ico}" alt="" />` : ""}
                <div class="smp-card-body">
                  <span class="smc-tag">${escapeHtml(tagTxt)}</span>
                  <strong>${escapeHtml(eq.title)}</strong>
                  <small>${escapeHtml(eq.desc)}</small>
                </div>
              </button>
            `;
          }).join("")}
        </div>
      </div>
    `;
  }

  if (loc === "hibiki") {
    const hibikiPicked = Array.isArray(mgr.hibikiPickedRefs) ? mgr.hibikiPickedRefs : [];
    if (subLoc === "hibiki_pick") {
      const sortedEntries = allEntries.slice().sort((a, b) => {
        const cA = typeof getPlayerCondition === "function" ? getPlayerCondition(a.player) : 100;
        const cB = typeof getPlayerCondition === "function" ? getPlayerCondition(b.player) : 100;
        return cA - cB;
      });
      return `
        <div class="story-mgr-pick-wrap">
          ${backHead("RESTAURANTE DO HIBIKI", `Escolher até 3 Atletas (${hibikiPicked.length}/3)`, "O Lámen especial recupera +26% da condição individual e reduz a fadiga.", true)}
          <div class="story-drawer-grid">
            ${sortedEntries.map((e) => {
              const picked = hibikiPicked.includes(e.refKey);
              const cond = typeof getPlayerCondition === "function" ? getPlayerCondition(e.player) : 100;
              const inj = e.player.injury && Number(e.player.injury.gamesLeft) > 0;
              return `
                <button type="button" class="story-drawer-player ${picked ? "is-picked" : ""}" data-story-hibiki-toggle="${escapeHtmlAttr(e.refKey)}" ${mgr.hibikiUsedThisCycle || inj ? "disabled" : ""}>
                  <img src="${getPlayerFormSprite(e.player, e.role)}" alt="" />
                  <div class="sdp-meta">
                    <strong>${picked ? "✓ " : ""}${e.isBench ? "[RES] " : ""}${escapeHtml(e.role)} · ${escapeHtml(e.player.name)}</strong>
                    <small style="color:${cond < 60 ? "#fca5a5" : "#93c5fd"};">Energia ${cond}%${inj ? " · DM" : ""}</small>
                  </div>
                </button>
              `;
            }).join("")}
          </div>
          <div class="story-hibiki-footer">
            <button type="button" class="ie-cmd-btn ie-cmd-green ${hibikiPicked.length === 0 || mgr.hibikiUsedThisCycle ? "is-disabled" : ""}" data-story-hibiki-serve="1" ${hibikiPicked.length === 0 || mgr.hibikiUsedThisCycle ? "disabled" : ""}>
              <span>🍜 Servir Lámen (+26% · ${hibikiPicked.length}/3)</span>
            </button>
          </div>
        </div>
      `;
    }
    if (subLoc === "physio") {
      const pickingIdx = mgr.activePickSlot?.bucket === "physio" ? mgr.activePickSlot.slotIdx : -1;
      const slotsHTML = [0, 1].map((slotIdx) => {
        const ref = rt.physioRefs[slotIdx] || null;
        const entry = ref ? resolveStoryRosterRef(ref, sr) : null;
        const isPick = pickingIdx === slotIdx;
        if (!entry) {
          return `
            <div class="story-slot-card is-empty ${isPick ? "is-picking" : ""}" data-story-pick-slot="physio:${slotIdx}">
              <div class="ssc-empty-ico">+</div>
              <strong>Maca ${slotIdx + 1} · Livre</strong>
              <small>Clique para selecionar jogador</small>
            </div>
          `;
        }
        const pl = entry.player;
        const cond = typeof getPlayerCondition === "function" ? getPlayerCondition(pl) : 100;
        const inj = pl.injury && Number(pl.injury.gamesLeft) > 0 ? ` · DM ${pl.injury.gamesLeft}J` : "";
        return `
          <div class="story-slot-card is-filled ${isPick ? "is-picking" : ""}">
            <div class="ssc-head">
              <span class="ssc-badge">🏥 Maca ${slotIdx + 1}</span>
              <div class="ssc-actions">
                <button type="button" class="ssc-swap-btn" data-story-pick-slot="physio:${slotIdx}">Trocar</button>
                <button type="button" class="ssc-clear-btn" data-story-slot-clear="physio:${slotIdx}">✕</button>
              </div>
            </div>
            <div class="ssc-body">
              <img class="ssc-avatar" src="${getPlayerFormSprite(pl, entry.role)}" alt="" />
              <div class="ssc-info">
                <strong>${entry.isBench ? "[RES] " : ""}${escapeHtml(entry.role)} · ${escapeHtml(pl.name)}</strong>
                <small style="color:${cond < 60 || inj ? "#fca5a5" : "#93c5fd"};">Energia ${cond}%${inj}</small>
              </div>
            </div>
          </div>
        `;
      }).join("");

      const injuredOnlyEntries = allEntries.filter((e) => e.player?.injury && Number(e.player.injury.gamesLeft) > 0);
      const drawerHTML = pickingIdx >= 0
        ? (injuredOnlyEntries.length > 0
            ? buildStorySlotPickerDrawerHTML({
                bucket: "physio",
                slotIdx: pickingIdx,
                title: "Departamento Médico (Somente Machucados)",
                entries: injuredOnlyEntries,
                actionAttr: "data-story-physio-player",
                sr,
                sortFn: (a, b) => (Number(b.player?.injury?.gamesLeft) || 0) - (Number(a.player?.injury?.gamesLeft) || 0),
                getSubText: (e) => `🏥 Lesionado (${e.player.injury.gamesLeft}J fora)`
              })
            : `<div class="beta-inline-notice">✓ Nenhum atleta machucado no momento, a Fisioterapia é exclusiva para recuperação de lesões (0 Ações).</div>`)
        : "";

      return `
        <div class="story-mgr-pick-wrap">
          ${backHead("FISIOTERAPIA & DM", `Somente Machucados (${rt.physioRefs.length}/2 Macas · 0 Ações)`, "Acelera -1J extra na recuperação da lesão ao dormir.", true)}
          ${injuredOnlyEntries.length === 0 ? `<div class="beta-inline-notice">✓ Departamento Médico vazio! Todos os atletas estão saudáveis.</div>` : ""}
          <div class="story-slot-strip">${slotsHTML}</div>
          ${drawerHTML}
        </div>
      `;
    }
    const injuredForExpress = isBetaView
      ? allEntries.filter((e) => e.player?.injury && Number(e.player.injury.gamesLeft) > 0)
      : [];
    const expressUsed = isBetaView && sr?.betaMgr?.expressDmUsedCycleKey === getStoryBetaCycleKey(sr, t);
    const expressDmHTML = isBetaView && injuredForExpress.length > 0
      ? `
        <div class="beta-express-dm-box">
          <div class="beta-wp-head">
            <strong>🚑 Fisioterapia Expressa (¥ 750 · 1×/ciclo)</strong>
            <small>Reduz imediatamente -1 jogo de recuperação no DM</small>
          </div>
          <div class="beta-replace-grid">
            ${injuredForExpress.map((e) => `
              <button type="button" class="beta-replace-card is-dm-express" ${expressUsed || (sr?.betaMgr?.budget || 0) < 750 ? "disabled" : ""} data-beta-express-dm="${escapeHtmlAttr(e.refKey)}">
                <img src="${getPlayerFormSprite(e.player, e.role)}" alt="" />
                <div>
                  <strong>${escapeHtml(e.player.name)}</strong>
                  <small>🏥 ${e.player.injury.gamesLeft}J fora · ${expressUsed ? "Já usado" : "Aplicar (¥ 750)"}</small>
                </div>
              </button>
            `).join("")}
          </div>
        </div>
      `
      : "";
    return `
      <div class="story-mgr-pick-wrap">
        ${backHead("HIBIKI & FISIOTERAPIA", "Recuperação Individual do Elenco", "")}
        ${expressDmHTML}
        <div class="story-loc-menu-grid">
          <button type="button" class="story-mgr-pick-card has-ico ${mgr.hibikiUsedThisCycle ? "is-disabled" : ""}" ${mgr.hibikiUsedThisCycle ? "disabled" : ""} data-story-subloc="hibiki_pick">
            <img class="smp-card-ico" src="${UI.sportsDrink || UI.tpPendant || ""}" alt="" />
            <div class="smp-card-body">
              <span class="smc-tag">${mgr.hibikiUsedThisCycle ? "SERVIDO HOJE ✓" : `${hibikiPicked.length}/3 SELECIONADOS · 1×/DIA`}</span>
              <strong>Lámen do Mestre Hibiki</strong>
              <small>${mgr.hibikiUsedThisCycle
                ? "Já servido hoje, volta amanhã"
                : "Escolha até 3 atletas para +26% energia individual (1×/dia · 1 Ação)"}</small>
            </div>
            ${mgr.hibikiUsedThisCycle ? "" : `<span class="smp-card-chevron">›</span>`}
          </button>
          <button type="button" class="story-mgr-pick-card has-ico" data-story-subloc="physio">
            <img class="smp-card-ico" src="${UI.tpPendant || UI.sportsDrink || ""}" alt="" />
            <div class="smp-card-body">
              <span class="smc-tag">${rt.physioRefs.length}/2 MACAS</span>
              <strong>Fisioterapia &amp; DM</strong>
              <small>Escale até 2 atletas cansados ou lesionados</small>
            </div>
            <span class="smp-card-chevron">›</span>
          </button>
        </div>
      </div>
    `;
  }

  if (loc === "dorm") {
    const coopCount = rt.coopTraining.playerRefs.length;
    const coopOn = Boolean(rt.coopTraining?.active && coopCount >= 2);
    const keshinCntDorm = rt.secretSlots.filter((s) => s.kind === "keshin").length;
    const moveCntDorm = rt.secretSlots.filter((s) => s.kind === "move").length;
    const focusPt = { all: "Time Todo (Geral)", attack: "Ataque (FW)", midfield: "Meio-Campo (MF)", defense: "Defesa (DF)", gk: "Goleiro (GK)" }[rt.teamFocus] || "Time Todo";
    const intPt = { light: "Carga Leve", normal: "Carga Padrão", heavy: "Carga Pesada" }[rt.teamIntensity] || "Carga Padrão";
    const secTxt = rt.secretSlots.length > 0
      ? rt.secretSlots.map((s) => `${escapeHtml(resolveStoryRosterRef(s.playerRef, sr)?.player?.name || "")} (${s.kind === "keshin" ? "Incorporação" : `Técnica ${s.moveCat || "SH"}`})`).join(", ")
      : "Nenhuma vaga preenchida";
    const physTxt = rt.physioRefs.length > 0
      ? rt.physioRefs.map((r) => escapeHtml(resolveStoryRosterRef(r, sr)?.player?.name || "")).join(", ")
      : "Ninguém escalado";
    return `
      <div class="story-mgr-pick-wrap">
        ${backHead("DORMITÓRIO DO CLUBE", `Encerrar Dia ${md.day}`, "")}
        <div class="story-dorm-grid">
          <div class="sdg-tile">
            <span class="sdg-lbl">Treinos Hoje (CT)</span>
            <strong>${Number(mgr.trainsDoneToday) || 0} sessão(ões) realizada(s)</strong>
            <small>Opcional durante o dia · Dormir recupera +22% ⚡</small>
          </div>
          <div class="sdg-tile">
            <span class="sdg-lbl">Centro Inabikari (K${keshinCntDorm}/1 · T${moveCntDorm}/2)</span>
            <strong>${secTxt}</strong>
          </div>
          <div class="sdg-tile">
            <span class="sdg-lbl">Técnica Conjunta</span>
            <strong>${coopOn ? `🔥 Em Curso · ${coopCount} atletas (${escapeHtml(rt.coopTraining.moveCat)})` : coopCount >= 2 ? `Pronta (${coopCount}J · falta Começar)` : "Desligada"}</strong>
          </div>
          <div class="sdg-tile">
            <span class="sdg-lbl">Fisioterapia &amp; DM (${rt.physioRefs.length}/2)</span>
            <strong>${physTxt}</strong>
          </div>
        </div>
        <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:12px;">
          <button type="button" class="ie-cmd-btn ie-cmd-green" data-story-mgr-action="sleep"><span>🌙 Encerrar Dia ${md.day} e Dormir</span></button>
          <button type="button" class="ie-cmd-btn ie-cmd-slate ie-cmd-secondary" id="btn-story-mgr-skip-matchday"><span>⏭ Simular até o Jogo</span></button>
        </div>
      </div>
    `;
  }

  function buildStoryRivalMeetSceneHTML(enc, nextStage, srObj) {
    const oppTeam = nextStage?.oppTeam || null;
    const isHot = (enc?.heat || 0) >= 45;
    const moodCls = enc?.chosenKey === "cold"
      ? "is-mood-cold"
      : enc?.chosenKey === "respect"
      ? "is-mood-respect"
      : "is-mood-fire";
    const clashIcon = moodCls === "is-mood-cold" ? "✦" : moodCls === "is-mood-respect" ? "✨" : "⚡";
    const bg = (enc?.spotBgKey && UI[enc.spotBgKey]) || UI.locTown || UI.inazumaMap || UI.stadiumBg || "";
    const userEmblem = typeof getActiveUserEmblem === "function" ? getActiveUserEmblem() : (UI.raimonEmblem || "");
    const oppEmblem = enc?.oppEmblem || oppTeam?.emblem || "";

    const fallbackStarters = typeof getAllStoryRosterEntries === "function"
      ? getAllStoryRosterEntries(srObj).filter((e) => !e.isBench && e.player)
      : [];
    const alliesList = (Array.isArray(enc?.alliesPair) && enc.alliesPair.length >= 2
      ? enc.alliesPair
      : Array.isArray(enc?.allies) && enc.allies.length >= 2
      ? enc.allies
      : fallbackStarters.map((e) => ({ id: e.player.id, name: e.player.name, fullName: e.player.fullName, role: e.role, element: e.player.element, sprite: getPlayerFormSprite(e.player, e.role) }))
    ).slice(0, 2);

    const oppPlayers = Array.isArray(oppTeam?.players) ? oppTeam.players : [];
    const rivalsList = (Array.isArray(enc?.rivalsPair) && enc.rivalsPair.length >= 2
      ? enc.rivalsPair
      : [
          { name: enc?.starName || "Rival", role: enc?.starRole || "FW", sprite: enc?.starSprite || "" },
          ...oppPlayers.filter((p) => p && p.name !== enc?.starName).slice(0, 1).map((p) => ({ id: p.id, name: p.name, fullName: p.fullName, role: p.pos || "MF", element: p.element, sprite: getPlayerFormSprite(p, p.pos || "MF") }))
        ]
    ).slice(0, 2);

    const findLivePlayer = (actor, isOpp) => {
      if (!actor) return null;
      if (isOpp) {
        return oppPlayers.find((p) => p && ((actor.id != null && p.id === actor.id) || p.name === actor.name)) || actor;
      }
      const match = fallbackStarters.find((e) => (actor.id != null && e.player?.id === actor.id) || e.player?.name === actor.name);
      return match?.player || actor;
    };

    const shortLabel = (nm) => {
      const parts = String(nm || "Jogador").trim().split(/\s+/);
      return parts.length > 1 ? parts[parts.length - 1] : parts[0];
    };

    const renderMeetChibi = (actor, side, xPct, bottomPx, zIdx, delaySec) => {
      if (!actor) return "";
      const isOpp = side === "opp";
      const liveP = findLivePlayer(actor, isOpp);
      const role = actor.role || liveP?.pos || "MF";
      const rawSprite = actor.sprite || (typeof getPlayerFormSprite === "function" && liveP ? getPlayerFormSprite(liveP, role) : "");
      const cachedCrop = typeof HEAD_NORM_CACHE !== "undefined" ? HEAD_NORM_CACHE.get(rawSprite) : null;
      const imgSrc = cachedCrop || rawSprite;
      const bodySvg = typeof buildChibiBodySVG === "function" && typeof resolvePlayerChibiProfile === "function"
        ? buildChibiBodySVG(resolvePlayerChibiProfile(liveP, role, isOpp ? "opp" : "user", isOpp ? oppTeam : null))
        : "";
      const walkCls = isOpp ? "is-rival-chibi is-facing-left is-walk-right" : "is-ally-chibi is-walk-left";
      const talkIco = isOpp && isHot ? "💢" : "💬";
      return `
        <div class="beta-idle-chibi sre-meet-chibi ${walkCls}" data-sre-speaker="${escapeHtmlAttr(actor.name || "")}" style="left:${xPct}%; bottom:${bottomPx}px; z-index:${zIdx}; animation-delay:${delaySec}s;">
          <span class="sre-talk-pill" aria-hidden="true">${talkIco}</span>
          <div class="beta-chibi-shadow" aria-hidden="true"></div>
          <div class="beta-chibi-rig">
            ${imgSrc ? `<img class="beta-chibi-head" src="${imgSrc}" data-raw-sprite="${escapeHtmlAttr(rawSprite)}" alt="${escapeHtmlAttr(actor.name || "")}" />` : ""}
            ${bodySvg ? `<div class="beta-chibi-body">${bodySvg}</div>` : ""}
          </div>
          <span class="beta-chibi-name">${escapeHtml(shortLabel(actor.name))}</span>
        </div>
      `;
    };

    return `
      <div class="sre-meet-scene" id="sre-meet-scene" ${bg ? `style="background-image:url('${bg}')"` : ""}>
        <div class="sre-meet-shade ${moodCls}"></div>
        <div class="sre-meet-street" aria-hidden="true"></div>
        <div class="sre-meet-badge">${escapeHtml(enc?.spotLabel || "Rua de Inazuma")}</div>
        <div class="sre-meet-vs-pill" aria-hidden="true">
          ${userEmblem ? `<img src="${userEmblem}" alt="" />` : ""}
          <span>VS</span>
          ${oppEmblem ? `<img src="${oppEmblem}" alt="" />` : ""}
        </div>
        <div class="sre-meet-stage">
          ${renderMeetChibi(alliesList[1], "user", 17, 13, 2, "0.08")}
          ${renderMeetChibi(alliesList[0], "user", 34, 9, 3, "0.00")}
          <div class="sre-clash-burst" aria-hidden="true">${clashIcon}</div>
          ${renderMeetChibi(rivalsList[0], "opp", 66, 9, 3, "0.02")}
          ${renderMeetChibi(rivalsList[1], "opp", 83, 13, 2, "0.10")}
        </div>
      </div>
    `;
  }

  if (loc === "rival" || mgr.pickMode === "RIVAL_ENCOUNTER") {
    const nextStage = t.stages?.[t.prep?.nextStageIdx ?? t.stageIndex ?? 0];
    const enc = mgr.encounterData || buildStoryCityRivalEncounterData(nextStage, sr);
    if (!enc) {
      return `<div class="story-mgr-pick-wrap">${backHead("CIDADE", "Sem Encontro Ativo", "Volte ao Mapa de Inazuma.")}</div>`;
    }
    if (!enc.resolved) {
      applyStoryCityRivalEncounterOutcome(enc, nextStage, sr, t, mgr, { silent: true });
    }
    const isHot = (enc.heat || 0) >= 45;
    const msgs = Array.isArray(enc.messages) && enc.messages.length > 0
      ? enc.messages
      : [{ side: "rival", speakerName: enc.starName, roleTag: `${cleanSpokenClubName(enc.oppName)} · ${enc.starRole}`, sprite: enc.starSprite, text: enc.quote, time: "14:12" }];
    const alliesLead = (enc.allies || []).slice(0, 2);
    const fmtBubble = (txt) => (typeof formatInazapTechText === "function" ? formatInazapTechText(txt || "") : escapeHtml(txt || ""));
    const cleanOppTitle = typeof cleanSpokenClubName === "function" ? cleanSpokenClubName(enc.oppName) : enc.oppName;
    return `
      <div class="story-mgr-pick-wrap">
        <div class="wpp-shell story-rival-encounter-box ${isHot ? "is-hot" : ""}">
          <div class="wpp-main" style="width:100%;">
            <div class="wpp-topbar">
              <div class="wpp-topbar-left">
                <div class="wpp-topbar-avatars">
                  ${enc.starSprite ? `<img src="${enc.starSprite}" alt="${escapeHtmlAttr(enc.starName)}" />` : ""}
                  ${alliesLead.map((al) => al?.sprite ? `<img src="${al.sprite}" alt="${escapeHtmlAttr(al.name)}" />` : "").join("")}
                </div>
                <div style="min-width:0;">
                  <div class="wpp-topbar-title">Encontro na Cidade · vs ${escapeHtml(cleanOppTitle)}</div>
                  <div class="wpp-topbar-sub">
                    <span class="story-rivalry-badge ${isHot ? "is-hot" : ""}" style="margin-top:0;">⚔️ ${escapeHtml(enc.tierLabel)} · Calor ${enc.heat}/100</span>
                  </div>
                </div>
              </div>
              <button type="button" class="wpp-back-btn" id="btn-story-mgr-back">← Mapa</button>
            </div>

            ${buildStoryRivalMeetSceneHTML(enc, nextStage, sr)}

            <div class="wpp-feed" id="wpp-chat-feed" data-anim-from="0" data-anim-mode="RIVAL">
              <div class="wpp-sys-row"><span class="wpp-sys-pill">${escapeHtml(enc.spotBanner || "⚡ Os jogadores se cruzaram nas ruas de Inazuma")}</span></div>
              ${msgs.map((m, i) => {
                if (m.side === "system") {
                  return `<div class="wpp-sys-row is-wpp-hidden" data-msg-idx="${i}" data-msg-role="SYSTEM"><span class="wpp-sys-pill">${escapeHtml(m.text)}</span></div>`;
                }
                const isAlly = m.side === "ally";
                return `
                  <div class="wpp-row ${isAlly ? "is-out is-ally-bubble" : "is-in is-rival-bubble"} is-wpp-hidden" data-msg-idx="${i}" data-msg-role="PLAYER" data-speaker-name="${escapeHtmlAttr(m.speakerName || "")}" data-speaker-sprite="${escapeHtmlAttr(m.sprite || "")}">
                    ${!isAlly && m.sprite ? `<img class="wpp-msg-avatar" src="${m.sprite}" alt="${escapeHtmlAttr(m.speakerName || "")}" />` : ""}
                    <div class="wpp-bubble ${isAlly ? "is-out is-ally-bubble" : "is-in is-rival-bubble"}">
                      <div class="wpp-msg-head">
                        <span class="wpp-msg-author">${escapeHtml(m.speakerName || "")}</span>
                        ${m.roleTag ? `<span class="wpp-msg-role">${escapeHtml(m.roleTag)}</span>` : ""}
                      </div>
                      <div class="wpp-bubble-text">${fmtBubble(m.text || "")}</div>
                      ${m.time ? `<div class="wpp-bubble-meta"><span>${escapeHtml(m.time)}</span></div>` : ""}
                    </div>
                    ${isAlly && m.sprite ? `<img class="wpp-msg-avatar" src="${m.sprite}" alt="${escapeHtmlAttr(m.speakerName || "")}" />` : ""}
                  </div>
                `;
              }).join("")}
              <div id="wpp-typing-indicator" class="wpp-typing-row" style="display:none;">
                <img id="wpp-typing-avatar" class="wpp-typing-avatar" src="" alt="" style="display:none;" />
                <div class="wpp-typing-bubble">
                  <span id="wpp-typing-name" class="wpp-typing-name">Jogador está falando</span>
                  <span class="wpp-typing-dots"><i></i><i></i><i></i></span>
                </div>
              </div>
            </div>

            <div id="wpp-resolved-bar" class="sre-footer-panel is-wpp-hidden">
              <div class="sdr-footer-actions" style="width:100%;">
                <button type="button" class="ie-cmd-btn ie-cmd-green" data-story-action-result-close="1">
                  <span>Voltar ao Mapa de Inazuma ▶</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  return `<div class="story-mgr-pick-wrap">${backHead("INAZUMA", "Local Indisponível", "Volte ao Mapa de Inazuma.")}</div>`;
}

function buildStoryDaySplashModalHTML(opts = {}) {
  const dayNum = Math.max(1, Math.round(Number(opts.day) || 1));
  const md = absDayToStoryMonthDay(dayNum);
  const isMatch = Boolean(opts.isMatchDay);
  const tagTxt = opts.tag || (isMatch ? "DIA DE JOGO" : "CALENDÁRIO");
  const titleTxt = opts.title || `Mês ${md.month} · Dia ${md.day}`;
  const subTxt = opts.subtitle || "";
  const matchupHTML = isMatch && opts.oppName ? `
    <div class="sds-matchup">
      <div class="sds-club">
        ${opts.userEmblem ? `<img src="${opts.userEmblem}" alt="" />` : ""}
        <span>${escapeHtml(opts.userName || "Seu Clube")}</span>
      </div>
      <span class="sds-vs">VS</span>
      <div class="sds-club">
        ${opts.oppEmblem ? `<img src="${opts.oppEmblem}" alt="" />` : ""}
        <span>${escapeHtml(opts.oppName)}</span>
      </div>
    </div>
  ` : "";

  return `
    <div class="story-day-splash-card ${isMatch ? "is-matchday" : ""}">
      <span class="sds-tag">${escapeHtml(tagTxt)}</span>
      <div class="sds-day-num">MÊS ${md.month} · DIA ${md.day}</div>
      <h3 class="sds-title">${escapeHtml(titleTxt)}</h3>
      ${matchupHTML}
      ${subTxt ? `<p class="sds-sub">${escapeHtml(subTxt)}</p>` : ""}
      <button type="button" class="ie-cmd-btn ${isMatch ? "ie-cmd-gold" : "ie-cmd-green"}" id="btn-close-day-splash">
        <span>Continuar ▶</span>
      </button>
    </div>
  `;
}

let _pendingStoryDaySplashOpts = null;

function showStoryDaySplashModal(opts = {}) {
  const sr = state.storyRun;
  if (opts.key && sr && sr.lastAnnouncedDayKey === opts.key) return false;
  if (opts.key && sr) sr.lastAnnouncedDayKey = opts.key;
  if (opts.deferModal) {
    _pendingStoryDaySplashOpts = { ...opts, deferModal: false };
    return true;
  }
  if (typeof document === "undefined" || !document.body || typeof document.body.appendChild !== "function" || typeof document.createElement !== "function") {
    return false;
  }
  const old = typeof document.getElementById === "function" ? document.getElementById("story-day-splash-overlay") : null;
  if (old && typeof old.remove === "function") old.remove();

  const overlay = document.createElement("div");
  overlay.id = "story-day-splash-overlay";
  overlay.className = "story-day-splash-overlay";
  overlay.innerHTML = buildStoryDaySplashModalHTML(opts);
  document.body.appendChild(overlay);
  if (typeof playSfx === "function") playSfx("prep_reward");

  const closeSplash = () => {
    if (typeof overlay.remove === "function") overlay.remove();
    if (typeof playSfx === "function") playSfx("click");
  };
  const closeBtn = typeof document.getElementById === "function" ? document.getElementById("btn-close-day-splash") : null;
  if (closeBtn && typeof closeBtn.addEventListener === "function") {
    closeBtn.addEventListener("click", closeSplash);
  }
  if (typeof overlay.addEventListener === "function") {
    overlay.addEventListener("click", (ev) => {
      if (ev.target === overlay) closeSplash();
    });
  }
  return true;
}

function flushPendingStoryDaySplash() {
  if (!_pendingStoryDaySplashOpts) return;
  const opts = _pendingStoryDaySplashOpts;
  _pendingStoryDaySplashOpts = null;
  showStoryDaySplashModal(opts);
}

function syncAndAnnounceStoryMatchDay(stageIdx, sr = state.storyRun, t = state.tournament, opts = {}) {
  if (!sr || sr.phase === "PRESEASON") return;
  const stageObj = t?.stages?.[stageIdx] || {};
  const opp = stageObj?.oppTeam || null;
  const targetAbs = getStoryStageTargetAbsDay(stageObj, sr);
  const curAbs = getStoryCurrentCalendarDay(sr);
  // Ao iniciar a temporada ou avançar após partida oficial, abre os dias do mapa até a data do próximo jogo
  let startAbs = targetAbs;
  if (stageIdx === 0 && (sr.league?.roundIndex || 0) === 0 && curAbs < targetAbs) {
    // Início de temporada unificado: permanece no Dia 1 (ou dia atual) até o Dia 4 da Rodada 1
    startAbs = Math.max(1, curAbs);
  } else if (curAbs >= targetAbs && stageIdx === 0 && (sr.league?.roundIndex || 0) === 0) {
    startAbs = targetAbs;
  } else {
    startAbs = Math.max(curAbs + 1, Math.min(targetAbs, Math.max(4, targetAbs - 3)));
  }
  setStoryCalendarAbsDay(startAbs, sr);
  if (t?.prep) {
    t.prep.storyMgr = null;
    ensureStoryManagerDayState(t, sr);
    if (t.prep.storyMgr) t.prep.storyMgr.dayMatchTargetAbs = targetAbs;
    t.prep.restUsedThisRound = startAbs >= targetAbs;
  }
  const day = getStoryCurrentCalendarDay(sr);
  const divLbl = getStoryActiveDivisionLabel(sr);
  const rNum = (Number(sr.league?.roundIndex) || 0) + 1;
  const isCwc = Boolean(stageObj?.isStoryCwc || sr.phase === "CWC");
  const isCup = Boolean(stageObj?.isStoryCup);
  const isPo = Boolean(stageObj?.isStoryPlayoff);
  const isTrainingWindow = day < targetAbs;
  const tag = isCwc
    ? "MUNDIAL DE CLUBES"
    : isCup
    ? "COPA INAZUMA (SÉRIE A + B)"
    : isPo
    ? "PLAYOFF DE ACESSO · SÉRIE A"
    : isTrainingWindow
    ? `PREPARAÇÃO · ${divLbl.toUpperCase()}`
    : `DIA DE JOGO · ${divLbl.toUpperCase()} (${rNum}/9)`;
  const title = stageObj?.stageName || (isCwc ? "Mundial de Clubes" : `Rodada ${rNum} · ${divLbl}`);
  const subtitle = isTrainingWindow
    ? `Você tem ${targetAbs - day} dia(s) no Centro Técnico antes de encarar ${opp?.name || "o rival"}!`
    : `Tudo pronto para encarar ${opp?.name || "o rival"}!`;
  showStoryDaySplashModal({
    key: `${sr.phase}_S${stageIdx}_D${day}`,
    day,
    isMatchDay: !isTrainingWindow,
    tag,
    title,
    subtitle,
    userName: typeof getActiveTeamName === "function" ? getActiveTeamName() : "Seu Clube",
    userEmblem: (typeof getActiveUserEmblem === "function" ? getActiveUserEmblem() : "") || sr.userEmblem || UI.raimonEmblem || "",
    oppName: opp?.name || "Adversário",
    oppEmblem: opp?.emblem || "",
    deferModal: Boolean(opts.deferModal)
  });
}

// ============================================================================
// PRÉ-TEMPORADA DE 3 DIAS (TREINO vs AMISTOSO vs DESCANSO) + INAZAP
// ============================================================================
function simulateStoryRivalsPreseasonDay(sr = state.storyRun) {
  if (!sr) return;
  const targets = [
    ...(sr.league?.teams || []),
    ...(sr.divisions?.serieA?.teams || []),
    ...(sr.divisions?.serieB?.teams || [])
  ];
  const seen = new Set();
  targets.forEach((tm) => {
    if (!tm || tm.isUser || seen.has(tm.id) || !Array.isArray(tm.players)) return;
    seen.add(tm.id);
    tm._storyLivingRoster = true;
    const isTop = tm.tier === "TITLE";
    const isMid = tm.tier === "CONTENDER";
    const ceiling = typeof getStoryClubOvrCeiling === "function" ? getStoryClubOvrCeiling(tm) : 85;
    const teamAvgOvr = tm.players.length > 0
      ? tm.players.reduce((acc, pl) => acc + (typeof getEffectiveOvr === "function" ? getEffectiveOvr(pl, pl.pos || "MF", true) : (Number(pl.ovr) || 80)), 0) / tm.players.length
      : 80;
    const gainCount = isTop ? 4 : isMid ? 3 : 2;
    const shuffled = shuffleStoryCopy(tm.players);
    tm.players.forEach((p) => {
      p._storyLiving = true;
      p.level = 1;
    });
    if (teamAvgOvr < ceiling) {
      shuffled.slice(0, gainCount).forEach((p) => {
        applyStoryAttrGain(p, p.pos || "MF", isTop ? 0.9 : 0.65);
      });
    }
  });
  if (sr.preseason) {
    sr.preseason.rivalsSimulatedDays = (Number(sr.preseason.rivalsSimulatedDays) || 0) + 1;
  }
}

function beginStorySerieAFromPreseason() {
  const sr = state.storyRun;
  const t = state.tournament;
  if (!sr || !t) return;
  t.stages = (t.stages || []).filter((s) => !s.isStoryFriendly);
  t.stageIndex = 0;
  sr.phase = "SERIE_A";
  const r1Abs = getStoryStageTargetAbsDay(t.stages?.[0], sr);
  setStoryCalendarAbsDay(r1Abs, sr);
  openBetweenMatchPrep(0);
  if (t.prep) {
    t.prep.eventsRemaining = 0;
    t.prep.restUsedThisRound = true;
    renderAll();
  }
}

function ensurePreseasonDayFields(pre) {
  if (!pre || typeof pre !== "object") return;
  if (!Number.isFinite(pre.maxDays)) pre.maxDays = 3;
  if (!Number.isFinite(pre.maxActionsPerDay)) pre.maxActionsPerDay = 3;
  if (!Number.isFinite(pre.actionsLeft)) pre.actionsLeft = pre.maxActionsPerDay;
  if (typeof pre.friendlyPlayedToday !== "boolean") pre.friendlyPlayedToday = false;
  if (!pre.dayDialogueSeen || typeof pre.dayDialogueSeen !== "object") pre.dayDialogueSeen = {};
  if (!Array.isArray(pre.teamChats)) pre.teamChats = [];
  if (typeof pre.inazapOpen !== "boolean") pre.inazapOpen = false;
  if (pre.activeChatId === undefined) pre.activeChatId = null;
  if (!Array.isArray(pre.log)) pre.log = [];
  const validPhases = ["MAP", "TRAIN_PICK", "FRIENDLY_PICK", "REST_PICK", "REPORT"];
  if (!validPhases.includes(pre.viewPhase)) {
    pre.viewPhase = pre.pickingFriendly ? "FRIENDLY_PICK" : "MAP";
  }
  if (pre.viewPhase === "REPORT" && !pre.lastReport) pre.viewPhase = "MAP";
  pre.pickingFriendly = pre.viewPhase === "FRIENDLY_PICK";
  if (pre.lastReport === undefined) pre.lastReport = null;
}

const STORY_PRESEASON_ATTR_META = {
  for: "FOR",
  tec: "TEC",
  def: "DEF",
  vel: "VEL",
  fis: "FIS"
};

function applyStoryTargetedAttrGain(player, deltas = {}, opts = {}) {
  if (!player || !deltas || typeof deltas !== "object") return [];
  if (!player.bonusStats || typeof player.bonusStats !== "object") {
    player.bonusStats = { for: 0, tec: 0, def: 0, vel: 0, fis: 0 };
  }
  const role = opts.role || player.pos || "MF";
  const applied = [];

  if (opts.direct === true || typeof applyStoryStatDevelopment !== "function" || !(typeof isStoryStatOvrMode === "function" && isStoryStatOvrMode())) {
    const baseMap = typeof calcPlayerBaseStatMap === "function" ? calcPlayerBaseStatMap(player, role) : { for: 75, tec: 75, def: 75, vel: 75, fis: 75 };
    ["for", "tec", "def", "vel", "fis"].forEach((k) => {
      const val = Math.round(Number(deltas[k]) || 0);
      if (val > 0) {
        const cur = Number(player.bonusStats[k]) || 0;
        const maxAllowed = Math.max(0, 99 - (Number(baseMap[k]) || 75));
        const actual = Math.min(val, Math.max(0, maxAllowed - cur));
        if (actual > 0) {
          player.bonusStats[k] = cur + actual;
          applied.push({ key: k, label: STORY_PRESEASON_ATTR_META[k], delta: actual });
        }
      }
    });
    return applied;
  }

  const rawPts = {};
  ["for", "tec", "def", "vel", "fis"].forEach((k) => {
    const val = Number(deltas[k]) || 0;
    if (val > 0) rawPts[k] = opts.rawXp ? val : Math.round(val * 24);
  });
  if (Object.keys(rawPts).length === 0) return applied;
  const devRes = applyStoryStatDevelopment(player, role, rawPts, opts);
  ["for", "tec", "def", "vel", "fis"].forEach((k) => {
    const up = Number(devRes?.statUps?.[k]) || 0;
    if (up > 0) {
      applied.push({ key: k, label: STORY_PRESEASON_ATTR_META[k], delta: up });
    }
  });
  return applied;
}

function computeStorySectorAvg(roles = null) {
  const slots = typeof getSlots === "function" ? getSlots() : [];
  const targetSet = Array.isArray(roles) && roles.length > 0 ? new Set(roles) : null;
  let sum = 0;
  let cnt = 0;
  slots.forEach((sl) => {
    if (targetSet && !targetSet.has(sl.role)) return;
    const p = state.squad?.[sl.id];
    if (!p) return;
    sum += getPlayerAttrAvg(p, sl.role);
    cnt++;
  });
  return cnt > 0 ? Math.round((sum / cnt) * 10) / 10 : 75;
}

const STORY_PRESEASON_DRILLS = [
  {
    key: "attack",
    badge: "ATAQUE",
    rarityCls: "rarity-nv3",
    scope: "FOCO: ATAQUE (FW)",
    title: "Treino de Ataque & Finalização",
    buffPill: "+30 XP FOR · +12 XP VEL · +45 XP (FW)",
    summary: "Prioriza seus atacantes (FW) em chutes e arranques. MFs ganham +12 XP TEC (+20 XP), GKs +12 XP DEF (+18 XP) e DFs +15 XP.",
    focusSectorLabel: "Ataque (FW)",
    focusRoles: ["FW"],
    energyCost: 14,
    chemGain: 0,
    byRole: {
      FW: { attrs: { for: 30, vel: 12 }, xp: 45, rawXp: true },
      MF: { attrs: { tec: 12 }, xp: 20, rawXp: true },
      GK: { attrs: { def: 12 }, xp: 18, rawXp: true },
      DF: { attrs: {}, xp: 15, rawXp: true }
    }
  },
  {
    key: "midfield",
    badge: "MEIO-CAMPO",
    rarityCls: "rarity-nv2",
    scope: "FOCO: MEIO (MF)",
    title: "Treino de Meio-Campo & Armação",
    buffPill: "+30 XP TEC · +12 XP VEL · +45 XP (MF) · +2% Quím",
    summary: "Prioriza os meias (MF) em tabelas, visão e ritmo (+2% Química). FW e DF ganham +12 XP TEC (+18 XP), GKs +15 XP.",
    focusSectorLabel: "Meio-Campo (MF)",
    focusRoles: ["MF"],
    energyCost: 14,
    chemGain: 2,
    byRole: {
      MF: { attrs: { tec: 30, vel: 12 }, xp: 45, rawXp: true },
      FW: { attrs: { tec: 12 }, xp: 18, rawXp: true },
      DF: { attrs: { tec: 12 }, xp: 18, rawXp: true },
      GK: { attrs: {}, xp: 15, rawXp: true }
    }
  },
  {
    key: "defense",
    badge: "DEFESA & GOL",
    rarityCls: "rarity-nv1",
    scope: "FOCO: DEF & GOL",
    title: "Treino de Defesa & Goleiro",
    buffPill: "+30 XP DEF · +12 XP FIS · +45 XP (DF/GK)",
    summary: "Prioriza defensores e goleiro em desarmes, bolas aéreas e reflexo no gol. MFs ganham +12 XP FIS (+20 XP) e FWs +15 XP.",
    focusSectorLabel: "Defesa & Goleiro (DF/GK)",
    focusRoles: ["DF", "GK"],
    energyCost: 14,
    chemGain: 0,
    byRole: {
      DF: { attrs: { def: 30, fis: 12 }, xp: 45, rawXp: true },
      GK: { attrs: { def: 30, fis: 12 }, xp: 45, rawXp: true },
      MF: { attrs: { fis: 12 }, xp: 20, rawXp: true },
      FW: { attrs: {}, xp: 15, rawXp: true }
    }
  }
];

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

function executeStoryPreseasonDrill(focusKey = "attack") {
  const sr = state.storyRun;
  const pre = sr?.preseason;
  if (!sr || !pre || pre.dayIndex >= pre.maxDays) return;
  ensurePreseasonDayFields(pre);
  if (pre.actionsLeft <= 0) return;

  const drill = STORY_PRESEASON_DRILLS.find((d) => d.key === focusKey) || STORY_PRESEASON_DRILLS[0];
  const day = pre.dayIndex + 1;
  const curE = Math.round(typeof getTeamEnergy === "function" ? getTeamEnergy() : 100);
  const lowEnergy = curE < 42;
  const chemBefore = Math.round(typeof calcSquadStats === "function" ? (calcSquadStats()?.chem || 45) : 45);
  const sectorBefore = computeStorySectorAvg(drill.focusRoles);

  const playerReports = [];
  let levelUpCount = 0;
  const slots = typeof getSlots === "function" ? getSlots() : [];
  slots.forEach((s) => {
    const p = state.squad?.[s.id];
    if (!p) return;
    const cfg = drill.byRole[s.role] || { attrs: {}, xp: 15, rawXp: true };
    const oldLevel = typeof getPlayerLevel === "function" ? getPlayerLevel(p) : (p.level || 1);
    const statGains = applyStoryTargetedAttrGain(p, cfg.attrs, { rawXp: Boolean(cfg.rawXp) });
    const xpRes = typeof gainPlayerXp === "function"
      ? gainPlayerXp(p, cfg.xp || 35, s.role)
      : { xpGained: cfg.xp || 35, levelsGained: 0, learnedMoves: [] };
    const newLevel = typeof getPlayerLevel === "function" ? getPlayerLevel(p) : oldLevel + (xpRes.levelsGained || 0);
    if ((xpRes.levelsGained || 0) > 0) levelUpCount++;
    playerReports.push({
      id: p.id,
      name: p.name,
      role: s.role,
      sprite: typeof getPlayerFormSprite === "function" ? getPlayerFormSprite(p, s.role) : (p.sprite || ""),
      isFocus: drill.focusRoles.includes(s.role),
      oldLevel,
      newLevel,
      levelBefore: xpRes.levelBefore ?? oldLevel,
      levelAfter: xpRes.levelAfter ?? newLevel,
      levelsGained: xpRes.levelsGained || 0,
      leveledUp: (xpRes.levelsGained || 0) > 0,
      xpGained: xpRes.xpGained || cfg.xp || 0,
      xpPctBefore: typeof xpRes.xpPctBefore === "number" ? xpRes.xpPctBefore : 0,
      xpPctAfter: typeof xpRes.xpPctAfter === "number" ? xpRes.xpPctAfter : 20,
      statGains,
      learnedMoves: Array.isArray(xpRes.learnedMoves) ? [...xpRes.learnedMoves] : []
    });
  });

  if (drill.chemGain > 0 && state.tournament?.prepBonuses) {
    state.tournament.prepBonuses.chem = (state.tournament.prepBonuses.chem || 0) + drill.chemGain;
  }
  slots.forEach((s) => {
    const p = state.squad?.[s.id];
    if (!p) return;
    const isFocus = drill.focusRoles.includes(s.role);
    const pCost = isFocus ? (drill.energyCost + 4) : Math.max(8, drill.energyCost - 5);
    if (typeof adjustPlayerCondition === "function") adjustPlayerCondition(p, -pCost);
  });
  if (typeof syncTeamEnergyFromConditions === "function") syncTeamEnergyFromConditions();
  else if (typeof adjustTeamEnergy === "function") adjustTeamEnergy(-drill.energyCost);
  const energyAfter = Math.round(typeof getTeamEnergy === "function" ? getTeamEnergy() : Math.max(0, curE - drill.energyCost));
  const chemAfter = Math.round(typeof calcSquadStats === "function" ? (calcSquadStats()?.chem || chemBefore) : chemBefore);
  const sectorAfter = computeStorySectorAvg(drill.focusRoles);

  let injuryMsg = "";
  const tiredFieldCands = slots.filter((s) => {
    const p = state.squad?.[s.id];
    if (!p || s.role === "GK" || p.injury) return false;
    const pCond = typeof getPlayerCondition === "function" ? getPlayerCondition(p) : curE;
    return pCond < 42 || lowEnergy;
  });
  if (tiredFieldCands.length > 0 && countStoryInjuredPlayers() < 2 && Math.random() < 0.24) {
    const chSlot = tiredFieldCands[Math.floor(Math.random() * tiredFieldCands.length)];
    if (chSlot && applyStoryInjury(state.squad[chSlot.id], 1, "Excesso de treino com condição baixa")) {
      injuryMsg = `${state.squad[chSlot.id].name} sentiu fadiga muscular (1 jogo no DM).`;
    }
  }

  playerReports.sort((a, b) => {
    if (Boolean(b.levelsGained) !== Boolean(a.levelsGained)) return (b.levelsGained || 0) - (a.levelsGained || 0);
    if (Boolean(b.isFocus) !== Boolean(a.isFocus)) return (b.isFocus ? 1 : 0) - (a.isFocus ? 1 : 0);
    return (b.xpGained || 0) - (a.xpGained || 0);
  });

  const actionsAfter = Math.max(0, pre.actionsLeft - 1);
  pre.lastReport = {
    kind: "TRAIN",
    day,
    badge: `TREINO · ${drill.badge}`,
    title: drill.title,
    subtitle: `${drill.focusSectorLabel} liderou o treino de hoje.${levelUpCount > 0 ? ` ${levelUpCount} jogador(es) subiram de nível!` : ""}`,
    focusSectorLabel: drill.focusSectorLabel,
    sectorBefore,
    sectorAfter,
    energyBefore: curE,
    energyAfter,
    chemBefore,
    chemAfter,
    actionsLeftAfter: actionsAfter,
    levelUpCount,
    injuryMsg,
    healedNames: [],
    players: playerReports
  };
  pre.viewPhase = "REPORT";
  consumeStoryPreseasonAction(
    pre,
    `Dia ${day}: ${drill.title} (${sectorBefore} → ${sectorAfter} média no setor${levelUpCount > 0 ? `, ${levelUpCount} Nv.+` : ""}).${injuryMsg ? ` ⚠️ ${injuryMsg}` : ""}`,
    levelUpCount > 0 ? "level_up" : "prep_reward"
  );
}

function runStoryPreseasonTraining(focusKey = "attack") {
  executeStoryPreseasonDrill(focusKey || "attack");
}

function runStoryPreseasonCityPrep() {
  executeStoryPreseasonDrill("midfield");
}

function runStoryPreseasonScrimmage() {
  executeStoryPreseasonDrill("midfield");
}

function executeStoryPreseasonRestOption(restKey = "sleep") {
  const sr = state.storyRun;
  const pre = sr?.preseason;
  if (!sr || !pre || pre.dayIndex >= pre.maxDays) return;
  ensurePreseasonDayFields(pre);
  const curE = Math.round(typeof getTeamEnergy === "function" ? getTeamEnergy() : 100);
  const injCnt = typeof countStoryInjuredPlayers === "function" ? countStoryInjuredPlayers() : 0;
  const chemBefore = Math.round(typeof calcSquadStats === "function" ? (calcSquadStats()?.chem || 45) : 45);
  const day = pre.dayIndex + 1;

  if (restKey === "nap" || restKey === "physio") {
    if (pre.actionsLeft <= 0 || (curE >= 95 && injCnt === 0)) return;
    const isPhysio = restKey === "physio";
    const eGain = isPhysio ? 14 : 20;
    const cGain = isPhysio ? 2 : 0;
    [...Object.values(state.squad || {}), ...(sr.bench || [])].filter(Boolean).forEach((pl) => {
      if (typeof adjustPlayerCondition === "function") adjustPlayerCondition(pl, eGain);
      pl.fatigueLoad = Math.max(0, (Number(pl.fatigueLoad) || 0) - (isPhysio ? 30 : 12));
    });
    if (typeof syncTeamEnergyFromConditions === "function") syncTeamEnergyFromConditions();
    else if (typeof adjustTeamEnergy === "function") adjustTeamEnergy(eGain);
    if (cGain > 0 && state.tournament?.prepBonuses) {
      state.tournament.prepBonuses.chem = (state.tournament.prepBonuses.chem || 0) + cGain;
    }
    const healed = isPhysio ? healStoryInjuriesBy(1) : [];
    const energyAfter = Math.round(typeof getTeamEnergy === "function" ? getTeamEnergy() : Math.min(100, curE + eGain));
    const chemAfter = Math.round(typeof calcSquadStats === "function" ? (calcSquadStats()?.chem || chemBefore) : chemBefore);
    const actionsAfter = Math.max(0, pre.actionsLeft - 1);
    pre.lastReport = {
      kind: "REST",
      day,
      badge: isPhysio ? "FISIOTERAPIA & DM" : "DESCANSO CURTO",
      title: isPhysio ? "Fisioterapia & Recuperação no DM" : "Descanso Curto & Lanche no Alojamento",
      subtitle: isPhysio
        ? `Recuperou +${eGain}% Energia, +${cGain}% Química${healed.length > 0 ? ` e liberou ${healed.join(", ")} do DM` : ""}. Continua no Dia ${day}!`
        : `Recuperou +${eGain}% Energia sem encerrar o Dia ${day} (${actionsAfter} ação(ões) restante(s)).`,
      focusSectorLabel: "Energia do Elenco",
      sectorBefore: curE,
      sectorAfter: energyAfter,
      energyBefore: curE,
      energyAfter,
      chemBefore,
      chemAfter,
      actionsLeftAfter: actionsAfter,
      levelUpCount: 0,
      injuryMsg: "",
      healedNames: healed,
      players: []
    };
    pre.viewPhase = "REPORT";
    consumeStoryPreseasonAction(
      pre,
      `Dia ${day}: ${isPhysio ? "Fisioterapia & DM" : "Descanso Curto"} (+${eGain}% Energia${cGain ? `, +${cGain}% Quím` : ""}${healed.length ? `, DM: ${healed.join(", ")}` : ""}).`,
      "prep_reward"
    );
    return;
  }

  // Dormir e virar o dia (rivais também treinam na pré-temporada!)
  if (pre.actionsLeft > 0 && curE >= 95 && injCnt === 0) return;
  [...Object.values(state.squad || {}), ...(sr.bench || [])].filter(Boolean).forEach((pl) => {
    if (typeof adjustPlayerCondition === "function") adjustPlayerCondition(pl, 30);
    pl.fatigueLoad = Math.max(0, (Number(pl.fatigueLoad) || 0) - 35);
  });
  if (typeof syncTeamEnergyFromConditions === "function") syncTeamEnergyFromConditions();
  else if (typeof adjustTeamEnergy === "function") adjustTeamEnergy(30);
  if (state.tournament?.prepBonuses) {
    state.tournament.prepBonuses.chem = (state.tournament.prepBonuses.chem || 0) + 1;
  }
  simulateStoryRivalsPreseasonDay(sr);
  const healed = healStoryInjuriesBy(1);
  const dmTxt = healed.length > 0 ? ` DM liberou: ${healed.join(", ")}.` : "";
  const energyAfter = Math.round(typeof getTeamEnergy === "function" ? getTeamEnergy() : Math.min(100, curE + 30));
  const chemAfter = Math.round(typeof calcSquadStats === "function" ? (calcSquadStats()?.chem || chemBefore) : chemBefore);
  pre.log.unshift(`Dia ${day}: Dormitório, Virada de dia (+30% Energia, +3% Entrosamento).${dmTxt}`);
  if (pre.log.length > 12) pre.log = pre.log.slice(0, 12);
  pre.dayIndex++;
  pre.completedDays++;
  pre.actionsLeft = pre.maxActionsPerDay || 3;
  pre.friendlyPlayedToday = false;
  pre.lastDialogueReaction = null;
  pre.pickingFriendly = false;
  pre.inazapOpen = false;
  if (typeof playSfx === "function") playSfx("prep_reward");
  if (pre.dayIndex >= pre.maxDays) {
    pre.lastReport = null;
    pre.viewPhase = "MAP";
    beginStorySerieAFromPreseason();
  } else {
    const nextDay = pre.dayIndex + 1;
    sr.calendarDay = nextDay;
    ensureStoryPreseasonDayChat(nextDay, sr, state.tournament);
    pre.lastReport = {
      kind: "DAY_TURN",
      day,
      nextDay,
      badge: `VIRADA PARA O DIA ${nextDay}`,
      title: `Dia ${day} Encerrado • Bom Dia, Dia ${nextDay}!`,
      subtitle: `Elenco descansou no Dormitório (+30% Energia, +3% Química) e ganhou ${pre.actionsLeft} novas ações hoje.${dmTxt}`,
      focusSectorLabel: "Energia do Elenco",
      sectorBefore: curE,
      sectorAfter: energyAfter,
      energyBefore: curE,
      energyAfter,
      chemBefore,
      chemAfter,
      actionsLeftAfter: pre.actionsLeft,
      levelUpCount: 0,
      injuryMsg: "",
      healedNames: healed,
      players: []
    };
    pre.viewPhase = "REPORT";
    if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
    renderMainScreen();
    const r1Name = state.tournament?.stages?.find((s) => s && !s.isStoryFriendly)?.oppTeam?.name || "Série A";
    showStoryDaySplashModal({
      key: `PRESEASON_DAY_${nextDay}`,
      day: nextDay,
      tag: `PRÉ-TEMPORADA · DIA ${nextDay} DE ${pre.maxDays}`,
      title: `Pré-Temporada · Dia ${nextDay}`,
      subtitle: nextDay === pre.maxDays
        ? `Último dia de preparação antes da estreia na Série A contra ${r1Name} (Dia 4)!`
        : `Novo dia no CT! Você ganhou ${pre.actionsLeft} ações no mapa e uma nova conversa no InaZap.`
    });
  }
}

function runStoryPreseasonRest(restKey = "sleep") {
  executeStoryPreseasonRestOption(restKey || "sleep");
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
  pre.viewPhase = "MAP";
  pre.pickingFriendly = false;
  runLiveMatchSimulation(friendlyIdx);
}

function startStoryInSeasonFriendly(clubIdx) {
  const sr = state.storyRun;
  const t = state.tournament;
  if (!sr || !t || !t.prep) return;
  const mgr = ensureStoryManagerDayState(t, sr);
  if (!mgr || mgr.friendlyDoneThisCycle) return;
  if (!canSpendStoryDayAction(mgr, 1)) {
    mgr.lastResultMsg = "Sem ações restantes hoje (3/3 usadas), durma no Dormitório para renovar.";
    renderTournamentScreen();
    return;
  }
  if (typeof isStoryBetaMode === "function" && isStoryBetaMode() && typeof canSpendStoryBetaAgenda === "function") {
    if (!canSpendStoryBetaAgenda(1, mgr)) {
      mgr.lastResultMsg = "Sem turnos de Agenda restantes para jogar um Amistoso.";
      renderTournamentScreen();
      return;
    }
    consumeStoryBetaAgenda(1, mgr);
  }
  consumeStoryDayAction(mgr, 1);
  const clubs = typeof ensureStoryFriendlyClubs === "function" ? ensureStoryFriendlyClubs(sr) : [];
  const club = clubs[Number(clubIdx)];
  if (!club) return;
  if (typeof ensureHealthyStoryStartingXI === "function") ensureHealthyStoryStartingXI();

  mgr.friendlyDoneThisCycle = true;
  mgr.activeLoc = null;
  mgr.subLoc = null;
  mgr.lastActionResult = null;
  t.prep.phase = "CHOOSE_LOC";
  t.prep.activeTab = "city";
  t._savedPrepBeforeFriendly = t.prep;
  t._savedStageIdxBeforeFriendly = typeof t.prep?.nextStageIdx === "number"
    ? t.prep.nextStageIdx
    : (typeof t.stageIndex === "number" ? t.stageIndex : 0);

  t.stages = (t.stages || []).filter((s) => !s.isStoryFriendly);
  const clubPlayers = Array.isArray(club.players) ? club.players : [];
  const oppLvl = clubPlayers.length > 0
    ? Math.max(1, Math.round(clubPlayers.reduce((sum, p) => sum + (Number(p?.level) || 1), 0) / clubPlayers.length))
    : Math.max(1, Math.round((sr.league?.roundIndex || 0) / 2) + 1);
  const friendlyStage = createTournamentStage({
    stageName: `Amistoso 11×11 vs ${club.name}`,
    oppTeam: club,
    competition: "FRIENDLY",
    oppBuffPct: 0,
    oppLevel: oppLvl,
    isStoryFriendly: true,
    allowDraw: true
  });
  t.stages.push(friendlyStage);
  const friendlyIdx = t.stages.length - 1;
  t.prep = null;
  runLiveMatchSimulation(friendlyIdx);
  if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
}

function finalizeStoryFriendlyMatch(st) {
  if (!st || !st.isStoryFriendly || st._friendlyRecorded) return;
  st._friendlyRecorded = true;
  const sr = state.storyRun;
  if (sr) {
    sr.friendlyRefreshNonce = (Number(sr.friendlyRefreshNonce) || 0) + 1;
    if (typeof isStoryBetaMode === "function" && isStoryBetaMode() && typeof applyStoryBetaMatchFinances === "function") {
      applyStoryBetaMatchFinances(st, sr);
    }
  }
  const pre = sr?.preseason;
  if (pre && state.tournament) state.tournament.storyNextMatchPrepBonus = null;
  const rawPlayerStats = Object.values(st.pitch?.stats?.playerStats || {});
  const gkSavesFallback = Number(st.pitch?.stats?.userSaves) || 0;
  const statsByPlayerId = new Map();
  const statsByPlayerName = new Map();
  rawPlayerStats.forEach((ps) => {
    if (!ps) return;
    if (ps.id != null) statsByPlayerId.set(String(ps.id), ps);
    if (ps.name) statsByPlayerName.set(String(ps.name).toLowerCase(), ps);
  });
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
  const ratingByPlayerId = new Map();
  const ratingByPlayerName = new Map();
  ratings.forEach((rt) => {
    if (rt.id != null) ratingByPlayerId.set(String(rt.id), rt.rating);
    if (rt.name) ratingByPlayerName.set(String(rt.name).toLowerCase(), rt.rating);
  });
  st.storyPlayerRatings = ratings;

  const bonusXp = st.oppTeam?.xpReward || 85;
  const benchXpAmt = Math.round(bonusXp * 0.5);
  const energyBefore = Math.round(typeof getTeamEnergy === "function" ? getTeamEnergy() : 100);
  const chemBefore = Math.round(typeof calcSquadStats === "function" ? (calcSquadStats()?.chem || 45) : 45);
  const sectorBefore = computeStorySectorAvg(null);
  const playerReports = [];
  const benchReports = [];
  let levelUpCount = 0;
  let totalXpDistributed = 0;

  if (state.tournament?.prepBonuses) {
    state.tournament.prepBonuses.chem = (state.tournament.prepBonuses.chem || 0) + 2;
  }
  const rosterById = new Map();
  const rosterByName = new Map();
  const registerFriendlyPlayer = (pl) => {
    if (!pl) return;
    if (pl.id != null) rosterById.set(String(pl.id), pl);
    if (pl.name) rosterByName.set(String(pl.name).toLowerCase(), pl);
  };
  Object.values(state.squad || {}).forEach(registerFriendlyPlayer);
  (sr?.bench || []).forEach(registerFriendlyPlayer);
  (st.storySubbedOut || []).forEach((e) => registerFriendlyPlayer(e?.player));

  const playedIds = new Set();
  const seenFriendlyKeys = new Set();
  const statEntries = rawPlayerStats.filter(Boolean);
  const friendlyParticipants = statEntries.length > 0
    ? statEntries
    : (typeof getSlots === "function" ? getSlots() : []).map((s) => {
        const p = state.squad?.[s.id];
        if (!p) return null;
        return { slotId: s.id, role: s.role, id: p.id, name: p.name, sprite: typeof getPlayerFormSprite === "function" ? getPlayerFormSprite(p, s.role) : (p.sprite || "") };
      }).filter(Boolean);

  friendlyParticipants.forEach((ps) => {
    const dedupKey = ps.id != null ? String(ps.id) : `${ps.slotId || ""}:${ps.name || ""}`;
    if (seenFriendlyKeys.has(dedupKey)) return;
    const p = (ps.id != null && rosterById.get(String(ps.id)))
      || (ps.name && rosterByName.get(String(ps.name).toLowerCase()))
      || (ps.slotId ? state.squad?.[ps.slotId] : null);
    if (!p) return;
    seenFriendlyKeys.add(dedupKey);
    if (p.id != null) playedIds.add(String(p.id));

    const role = ps.role || p.pos || "MF";
    const oldLevel = typeof getPlayerLevel === "function" ? getPlayerLevel(p) : (p.level || 1);
    const deltaMap = role === "FW" ? { for: 1, vel: 1 } : role === "MF" ? { tec: 1, vel: 1 } : { def: 1, fis: 1 };
    const statGains = applyStoryTargetedAttrGain(p, deltaMap);
    const xpRes = typeof gainPlayerXp === "function"
      ? gainPlayerXp(p, bonusXp, role)
      : { xpGained: bonusXp, levelsGained: 0, learnedMoves: [], levelBefore: oldLevel, levelAfter: oldLevel, xpPctBefore: 0, xpPctAfter: 25 };
    const newLevel = typeof getPlayerLevel === "function" ? getPlayerLevel(p) : oldLevel + (xpRes.levelsGained || 0);
    if ((xpRes.levelsGained || 0) > 0) levelUpCount++;
    const pXpGained = xpRes.xpGained || bonusXp;
    totalXpDistributed += pXpGained;

    const goals = ps.goals || 0;
    const assists = ps.assists || 0;
    const saves = role === "GK" ? Math.max(ps.saves || 0, gkSavesFallback) : (ps.saves || 0);
    const steals = ps.steals || 0;
    const blocks = ps.blocks || 0;
    const statTags = [];
    if (goals > 0) statTags.push(`${goals}G`);
    if (assists > 0) statTags.push(`${assists}A`);
    if (saves > 0) statTags.push(`${saves} DEF`);
    if (steals > 0) statTags.push(`${steals} DES`);
    if (blocks > 0) statTags.push(`${blocks} BLQ`);
    let extraBadge = "";
    if (ps.isSubIn && ps.subbedOutMinute != null) {
      extraBadge = `▲${ps.subbedInMinute ?? 0}' ▼${ps.subbedOutMinute}'`;
    } else if (ps.isSubIn) {
      extraBadge = `▲ Entrou ${ps.subbedInMinute ?? 0}'`;
    } else if (ps.subbedOutMinute != null) {
      extraBadge = `▼ Saiu ${ps.subbedOutMinute}'`;
    }
    const ratingVal = ratingByPlayerId.get(String(p.id))
      ?? ratingByPlayerName.get(String(p.name || "").toLowerCase())
      ?? (typeof computePlayerMatchRating === "function"
        ? computePlayerMatchRating({
            role, goals, assists,
            passesOk: ps.passesOk || 0, passesTry: ps.passesTry || 0,
            dribblesOk: ps.dribblesOk || 0, steals, blocks, saves,
            teamGF: st.userScore || 0, teamGA: st.oppScore || 0
          })
        : null);
    const tierKey = (xpRes.levelsGained || 0) > 0 || (ratingVal != null && ratingVal >= 8.4)
      ? "perfect"
      : (ratingVal != null && ratingVal >= 7.4)
      ? "great"
      : (ratingVal != null && ratingVal >= 6.6)
      ? "good"
      : (ratingVal != null && ratingVal < 5.6)
      ? "poor"
      : "normal";
    const tierShort = (xpRes.levelsGained || 0) > 0
      ? "LEVEL UP!"
      : tierKey === "perfect"
      ? "CRAQUE"
      : tierKey === "great"
      ? "EXCELENTE"
      : tierKey === "good"
      ? "BEM"
      : tierKey === "poor"
      ? "ABAIXO"
      : "REGULAR";

    playerReports.push({
      id: p.id,
      name: p.name,
      role,
      isSubIn: Boolean(ps.isSubIn),
      sprite: ps.sprite || (typeof getPlayerFormSprite === "function" ? getPlayerFormSprite(p, role) : (p.sprite || "")),
      isFocus: true,
      oldLevel,
      newLevel,
      levelBefore: xpRes.levelBefore ?? oldLevel,
      levelAfter: xpRes.levelAfter ?? newLevel,
      levelsGained: xpRes.levelsGained || 0,
      leveledUp: (xpRes.levelsGained || 0) > 0,
      xpGained: pXpGained,
      xpPctBefore: typeof xpRes.xpPctBefore === "number" ? xpRes.xpPctBefore : 0,
      xpPctAfter: typeof xpRes.xpPctAfter === "number" ? xpRes.xpPctAfter : 25,
      rating: ratingVal,
      tierKey,
      tierShort,
      statTags: statTags.slice(0, 3),
      extraBadge,
      statGains,
      learnedMoves: Array.isArray(xpRes.learnedMoves) ? [...xpRes.learnedMoves] : []
    });
  });
  const friendlyStoryOvr = typeof isStoryStatOvrMode === "function" && isStoryStatOvrMode();
  (sr?.bench || []).forEach((bp) => {
    if (!bp) return;
    if (bp.id != null && playedIds.has(String(bp.id))) return;
    const bRole = bp.pos || "MF";
    const bOldLvl = friendlyStoryOvr && typeof getEffectiveOvr === "function"
      ? getEffectiveOvr(bp, bRole)
      : (typeof getPlayerLevel === "function" ? getPlayerLevel(bp) : (bp.level || 1));
    const bXp = typeof gainPlayerXp === "function"
      ? gainPlayerXp(bp, benchXpAmt, bRole)
      : { xpGained: benchXpAmt, levelsGained: 0, learnedMoves: [], levelBefore: bOldLvl, levelAfter: bOldLvl, xpPctBefore: 0, xpPctAfter: 15 };
    const bNewLvl = friendlyStoryOvr && typeof getEffectiveOvr === "function"
      ? getEffectiveOvr(bp, bRole)
      : (typeof getPlayerLevel === "function" ? getPlayerLevel(bp) : bOldLvl + (bXp.levelsGained || 0));
    if ((bXp.levelsGained || 0) > 0) levelUpCount++;
    const bGained = bXp.xpGained || benchXpAmt;
    totalXpDistributed += bGained;
    benchReports.push({
      id: bp.id,
      name: bp.name,
      role: bRole,
      isBench: true,
      sprite: typeof getPlayerFormSprite === "function" ? getPlayerFormSprite(bp, bRole) : (bp.sprite || ""),
      oldLevel: bOldLvl,
      newLevel: bNewLvl,
      ovrBefore: bXp.ovrBefore ?? bOldLvl,
      ovrAfter: bXp.ovrAfter ?? bNewLvl,
      levelBefore: bXp.levelBefore ?? bOldLvl,
      levelAfter: bXp.levelAfter ?? bNewLvl,
      levelsGained: bXp.levelsGained || 0,
      leveledUp: (bXp.levelsGained || 0) > 0,
      xpGained: bGained,
      deltas: bXp.statUps || null,
      xpPctBefore: typeof bXp.xpPctBefore === "number" ? bXp.xpPctBefore : 0,
      xpPctAfter: typeof bXp.xpPctAfter === "number" ? bXp.xpPctAfter : 15,
      tierKey: (bXp.levelsGained || 0) > 0 ? "perfect" : "normal",
      tierShort: (bXp.levelsGained || 0) > 0 ? (friendlyStoryOvr ? "OVR +1!" : "LEVEL UP!") : "BANCO",
      learnedMoves: Array.isArray(bXp.learnedMoves) ? [...bXp.learnedMoves] : []
    });
  });

  playerReports.sort((a, b) => ((b.rating || 0) - (a.rating || 0)) || ((b.levelsGained || 0) - (a.levelsGained || 0)));
  const allFriendlyCards = [...playerReports, ...benchReports];
  const mvpCard = playerReports[0];
  st.postMatchXpReport = {
    eyebrow: friendlyStoryOvr ? "NOTAS & EVOLUÇÃO · AMISTOSO 11×11" : "NOTAS & EXPERIÊNCIA · AMISTOSO 11×11",
    title: `Amistoso ${st.userScore || 0}×${st.oppScore || 0} vs ${st.oppTeam?.name || "Convidado"}`,
    subtitle: friendlyStoryOvr
      ? `Evolução de status no XI · +2% Entrosamento · +${bonusXp} base titulares (+${benchXpAmt} reservas)`
      : `+1 Status no XI · +2% Entrosamento · +${bonusXp} XP titulares (+${benchXpAmt} XP reservas)`,
    summaryPills: [
      { cls: "is-normal", text: friendlyStoryOvr ? `⚡ +${totalXpDistributed} Evolução` : `⚡ +${totalXpDistributed} XP Total` },
      ...(levelUpCount > 0 ? [{ cls: "is-perfect", text: friendlyStoryOvr ? `★ ${levelUpCount} OVR+` : `★ ${levelUpCount} Level Up` }] : []),
      ...(mvpCard && mvpCard.rating != null ? [{ cls: "is-great", text: `MVP: ${String(mvpCard.name).split(" ").slice(-1)[0]} (${mvpCard.rating.toFixed(1)})` }] : []),
      { cls: "is-good", text: "✓ +2% Entrosamento" }
    ],
    cards: allFriendlyCards
  };

  tickStoryInjuriesAfterMatch(st);
  if (typeof syncTeamEnergyFromConditions === "function") syncTeamEnergyFromConditions();
  const energyAfter = Math.round(typeof getTeamEnergy === "function" ? getTeamEnergy() : energyBefore);
  const chemAfter = Math.round(typeof calcSquadStats === "function" ? (calcSquadStats()?.chem || chemBefore) : chemBefore);
  const sectorAfter = computeStorySectorAvg(null);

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
    pre.lastReport = {
      kind: "FRIENDLY",
      day,
      badge: `AMISTOSO · ${st.userScore || 0}×${st.oppScore || 0}`,
      title: `Amistoso vs ${st.oppTeam?.name || "Convidado"} (${st.userScore || 0}×${st.oppScore || 0})`,
      subtitle: `+1 Status em todo o XI, +2% Química e +${bonusXp} XP (${benchXpAmt} XP para reservas).${levelUpCount > 0 ? ` ${levelUpCount} jogador(es) subiram de nível!` : ""}`,
      focusSectorLabel: "Média Geral do XI",
      sectorBefore,
      sectorAfter,
      energyBefore,
      energyAfter,
      chemBefore,
      chemAfter,
      actionsLeftAfter: pre.actionsLeft,
      levelUpCount,
      injuryMsg: "",
      healedNames: [],
      players: allFriendlyCards
    };
    pre.viewPhase = "REPORT";
    pre.pickingFriendly = false;
    pre.log.unshift(
      `Dia ${day}: Amistoso ${st.userScore}×${st.oppScore} ${st.oppTeam?.name} (+1 Status geral, +2% Quím, +${bonusXp} XP).`
    );
    if (pre.log.length > 12) pre.log = pre.log.slice(0, 12);
  } else {
    const mgrSaved = state.tournament?._savedPrepBeforeFriendly?.storyMgr;
    if (mgrSaved) {
      const resMsg = `Amistoso 11×11: ${st.userScore || 0}×${st.oppScore || 0} ${st.oppTeam?.name || "Convidado"} (+1 Status em campo, +2% Quím, +${bonusXp} XP${levelUpCount > 0 ? `, ${levelUpCount} lvl up` : ""}).`;
      mgrSaved.lastResultMsg = resMsg;
      if (Array.isArray(mgrSaved.log)) {
        mgrSaved.log.unshift(resMsg);
        if (mgrSaved.log.length > 8) mgrSaved.log = mgrSaved.log.slice(0, 8);
      }
    }
    if (Array.isArray(st.betaMatchStats?.breakthroughs) && st.betaMatchStats.breakthroughs.length > 0 && state.tournament) {
      state.tournament._pendingFriendlyBreakthrough = {
        ...st.betaMatchStats.breakthroughs[0],
        oppName: st.oppTeam?.name || "Convidado"
      };
    }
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

function formatPreseasonChatTime(baseMin, idx = 0) {
  if (typeof formatChatTimestamp === "function") return formatChatTimestamp(baseMin, idx);
  const tot = (Number(baseMin) || 545) + idx;
  const hh = String(Math.floor(tot / 60) % 24).padStart(2, "0");
  const mm = String(tot % 60).padStart(2, "0");
  return `${hh}:${mm}`;
}

function buildStoryPreseasonDayDialogue(day, sr, t) {
  const trio = pickPreseasonDialogueTrio();
  if (trio.length === 0) return null;
  const [cap, fw, mf] = trio;
  const teamName = typeof getActiveTeamName === "function" ? getActiveTeamName() : "Nosso Clube";
  const nextRival = t?.stages?.[0]?.oppTeam?.name || "o primeiro rival";
  const ctx = analyzeStorySquadNarrativeContext(sr);
  const fwMove = (fw.player && typeof getPrimaryMoveForRole === "function" && getPrimaryMoveForRole(fw.player, fw.slot.role))
    || fw.player?.hissatsu
    || "minha melhor técnica";
  const mfMove = (mf.player && typeof getPrimaryMoveForRole === "function" && getPrimaryMoveForRole(mf.player, mf.slot.role))
    || mf.player?.hissatsu
    || "nossa saída de bola";
  const lastFr = sr?.preseason?.lastFriendlySummary;

  const personaLine = (p, opts = {}) => {
    const voice = typeof resolveInazumaPersona === "function" ? (resolveInazumaPersona(p)?.voice || "CAPTAIN_FIRE") : "CAPTAIN_FIRE";
    if (opts[voice]) return opts[voice];
    return opts.default || "";
  };

  const mkSpeaker = (entry) => {
    const spr = getPlayerFormSprite(entry.player, entry.slot.role);
    return {
      slotId: entry.slot.id,
      id: String(entry.player.id || entry.player.name),
      name: entry.player.name,
      role: entry.slot.role,
      speakerRole: "PLAYER",
      speakerName: entry.player.name,
      speakerSprite: spr,
      roleTag: entry.slot.role,
      sprite: spr
    };
  };
  const s0 = mkSpeaker(cap);
  const s1 = mkSpeaker(fw);
  const s2 = mkSpeaker(mf);

  const isFirstSeason = ctx.yearNum <= 1;
  if (day === 1) {
    const capIntro = !isFirstSeason
      ? (ctx.lastHistory?.cwcWon
          ? `Ano ${ctx.yearNum} e somos os campeões do mundo! Todo rival vai entrar mordido contra ${teamName} na ${ctx.divLabel}, então foco máximo desde o Dia 1!`
          : ctx.lastHistory?.cupWon
          ? `Ano ${ctx.yearNum}, galera! Depois da taça da Copa no ano passado, ${teamName} volta ainda mais cobrado para dominar a ${ctx.divLabel}!`
          : ctx.lastHistory?.promoted
          ? `Ano ${ctx.yearNum}, galera! Subimos para a ${ctx.divLabel} e ninguém aqui vai passear: hora de ajustar o ritmo de ${teamName}!`
          : ctx.lastHistory?.relegated
          ? `Novo ciclo no Ano ${ctx.yearNum}! O elenco conhece bem a camisa de ${teamName}: cabeça erguida pra levar o clube de volta ao topo pela ${ctx.divLabel}!`
          : ctx.lastHistory?.titleWon
          ? `Ano ${ctx.yearNum}, campeões! Defender o título de ${teamName} na ${ctx.divLabel} é ainda mais difícil — vamos trabalhar dobrado desde hoje!`
          : `Ano ${ctx.yearNum} de ${teamName} na ${ctx.divLabel}! O núcleo já se conhece bem e sabe o peso dessa camisa — bora subir o nível!`)
      : personaLine(cap.player, {
          COLD_ACE: `${teamName} acabou de sair do papel. Não importa de qual escola cada um veio, em campo respondemos com futebol.`,
          TACTICIAN: `Analisando nosso onze inicial em ${teamName}: estilos distintos, núcleo de ${ctx.domElem} forte. Precisamos sincronizar as linhas rápido.`,
          REBEL_TROLL: `Haha olha essa mistura no vestiário de ${teamName}! Se todo mundo correr certo na ${ctx.divLabel}, vai dar caldo bom.`,
          STOIC_WALL: `Cada um carrega a história de um clube, mas aqui no vestiário de ${teamName} defendemos o mesmo escudo desde o Dia 1.`,
          HOTHEAD: `Tô pilhado desde já! Chega de papo no papel, ${teamName} precisa mostrar raça logo no começo da ${ctx.divLabel}!`,
          DIVINE_PRIDE: `Se a bola chegar limpa em mim lá na frente, ${teamName} já larga na frente na ${ctx.divLabel}. Só não atrapalhem a linha de chute.`,
          default: `Pessoal, acabamos de formar ${teamName} na ${ctx.divLabel}! Cada um veio de um canto, precisamos virar um time de verdade desde hoje.`
        });
    const secondLine = ctx.bond
      ? `${ctx.bond.a.name} e ${ctx.bond.b.name} já se conhecem de longa data: essa conexão facilita encaixar ${fwMove} perto da área!`
      : ctx.reunion
      ? `Reencontrar gente de ${ctx.reunion.clubName} aqui no CT ajuda demais! Com espaço na área eu garanto perigo usando ${fwMove}.`
      : personaLine(fw.player, {
          COLD_ACE: `Se o passe vier no tempo certo ${typeof moveWithArticle === "function" ? moveWithArticle(fwMove, "para") : `pra eu soltar ${fwMove}`}, eu resolvo na área.`,
          HOTHEAD: `Passa essa bola pra frente logo que com ${fwMove} a rede vai balançar!`,
          DIVINE_PRIDE: `Manda a bola no meu pé que com ${fwMove} o goleiro nem vê a cor!`,
          SPEED_SPARK: `Com espaço nas costas da zaga eu acelero fácil e fecho com ${fwMove}!`,
          default: `Se a tabela entrar limpa perto da área pra encaixar ${fwMove}, ninguém segura nosso ataque!`
        });
    const thirdLine = !isFirstSeason
      ? `Mantivemos a base do Ano ${ctx.yearNum - 1} e estamos afinando ${mfMove} na transição (${ctx.stats.chem}% Entrosamento). Hora de mostrar evolução logo na rodada 1!`
      : `Ainda estamos calibrando ${mfMove} na transição (${ctx.stats.chem}% Entrosamento). Um Amistoso ou treino setorial já vai mostrar o caminho!`;
    return {
      topicTag: !isFirstSeason ? `Ano ${ctx.yearNum} · CT` : "Entrosamento",
      topicTitle: !isFirstSeason
        ? `Dia 1 • Reapresentação · Ano ${ctx.yearNum} (${ctx.divLabel})`
        : (ctx.bond ? `Dia 1 • Conexão no Vestiário (${ctx.divLabel})` : `Dia 1 • Primeiro Encontro no CT (${ctx.divLabel})`),
      title: !isFirstSeason
        ? `Ano ${ctx.yearNum} · Dia 1 • Reapresentação (${ctx.divLabel})`
        : `Dia 1 • Abertura da ${ctx.divLabel}`,
      subtitle: !isFirstSeason
        ? `Elenco veterano se reapresenta para o Ano ${ctx.yearNum} na ${ctx.divLabel}`
        : (ctx.reunion ? `Reencontro de ${ctx.reunion.clubName} e adaptação do grupo` : "Jogadores de clubes distintos formando entrosamento"),
      categoryIcon: "⚡",
      badgeClass: "is-hype",
      oppName: nextRival,
      baseTimeMin: 545,
      speakers: [s0, s1, s2],
      lines: [
        { senderIdx: 0, ...s0, tone: "hype", text: capIntro },
        { senderIdx: 1, ...s1, tone: "idea", text: secondLine },
        { senderIdx: 2, ...s2, tone: "calm", text: thirdLine }
      ],
      choices: [
        {
          label: !isFirstSeason ? "Manter a química e acelerar já num Amistoso!" : "Vamos entrosar rápido e testar num Amistoso!",
          coachLine: !isFirstSeason
            ? `Vamos aproveitar a base do Ano ${ctx.yearNum - 1} e afiar o ritmo já num Amistoso!`
            : "Bora fechar a linha de passe desde hoje e testar o entrosamento num Amistoso!",
          approachTag: "+3% Entros. · +14 XP",
          configTag: "+3% Entros. · +Sintonia · +14 XP",
          quality: "GREAT",
          customEffects: { chemDelta: 3, affPts: 12, xpAmt: 14, pwrDelta: 0 },
          effect: { type: "chem", val: 3, chemBonus: 3, aff: 12, bonusType: "xp", bonusVal: 14 },
          reactions: [
            { senderIdx: 0, ...s0, tone: "hype", text: `Fechado, professor! Vamos conversar em campo e acertar o tempo das jogadas!` },
            { senderIdx: 1, ...s1, tone: "hype", text: `É isso! Já tô aquecendo pra soltar ${fwMove} na primeira oportunidade!` }
          ],
          reaction: !isFirstSeason
            ? `+3% Entrosamento, +Sintonia e +14 XP, Grupo cascudo pronto para o Ano ${ctx.yearNum}!`
            : "+3% Entrosamento, +Sintonia e +14 XP, Elenco animado para o 1º teste!"
        },
        {
          label: "Hoje é dia de puxar treino e ritmo forte.",
          coachLine: "Quero intensidade nos fundamentos hoje: ritmo de jogo alto desde o início!",
          approachTag: "+2% Entros. · +20 XP",
          configTag: "+2% Entros. · +Sintonia · +20 XP",
          quality: "GREAT",
          customEffects: { chemDelta: 2, affPts: 10, xpAmt: 20, pwrDelta: 0 },
          effect: { type: "xp", val: 20, chemBonus: 2, aff: 10, bonusType: "xp", bonusVal: 20 },
          reactions: [
            { senderIdx: 2, ...s2, tone: "idea", text: `Entendido, técnico! Vou ditar o ritmo com ${mfMove} no meio.` },
            { senderIdx: 0, ...s0, tone: "calm", text: `Grupo focado! Ninguém vai tirar o pé hoje.` }
          ],
          reaction: "+2% Entrosamento, +Sintonia e +20 XP em campo!"
        },
        {
          label: "Primeiro vamos alinhar tática e funções em campo.",
          coachLine: "Organização primeiro: cada um entendendo seu espaço para ganhar os duelos.",
          approachTag: "+2% Entros. · +16 XP TEC",
          configTag: "+2% Entros. · +Sintonia · +16 XP TEC",
          quality: "GOOD",
          customEffects: { chemDelta: 2, affPts: 11, statXp: { stat: "tec", xp: 16 }, pwrDelta: 0 },
          effect: { type: "attr", val: 16, chemBonus: 2, aff: 11, bonusType: "statXp", bonusStat: "tec", bonusVal: 16 },
          reactions: [
            { senderIdx: 2, ...s2, tone: "calm", text: `Boa, professor! Fica muito mais fácil distribuir a bola sabendo onde cada um corre.` },
            { senderIdx: 1, ...s1, tone: "idea", text: `Alinhado aqui na frente!` }
          ],
          reaction: "+2% Entrosamento, +Sintonia e +16 XP TEC em campo!"
        }
      ]
    };
  }
  if (day === 2) {
    const mfMsg = lastFr
      ? (lastFr.userScore > lastFr.oppScore
          ? `Aquela vitória de ${lastFr.userScore}×${lastFr.oppScore} sobre ${lastFr.oppName} deu moral, mas percebi brechas quando subimos demais com ${mfMove}!`
          : `O ${lastFr.userScore}×${lastFr.oppScore} contra ${lastFr.oppName} foi um alerta ótimo: precisamos compactar melhor com ${mfMove}.`)
      : ctx.domElemCount >= 4
      ? `Nosso núcleo de ${ctx.domElem} (${ctx.domElemCount} jogadores) já começa a ditar a velocidade do meio! Só falta testar contra adversário real.`
      : `Dia 1 rendeu bem no CT, agora falta calibrar o passe final pra enfrentar ${nextRival} na ${ctx.divLabel}!`;
    const fwMsg = !isFirstSeason
      ? personaLine(fw.player, {
          TACTICIAN: `Nosso entrosamento já é conhecido na liga. Precisamos variar os movimentos pra surpreender ${nextRival} neste Ano ${ctx.yearNum}.`,
          CHILL_JOKER: `O clima no vestiário segue leve igual sempre, mas no campo o nível do Ano ${ctx.yearNum} vai fazer ${nextRival} suar.`,
          COLD_ACE: `O time está bem mais maduro que no Ano ${ctx.yearNum - 1}. Mais um ajuste fino hoje e chego pronto contra ${nextRival}.`,
          default: `Com a base entrosada, o foco agora é subir ainda mais o sarrafo para dar trabalho a ${nextRival} no Ano ${ctx.yearNum}!`
        })
      : personaLine(fw.player, {
          TACTICIAN: `Se encurtarmos a distância entre os setores, ${nextRival} não consegue fechar nossa infiltração.`,
          CHILL_JOKER: `Pessoal já até zoa na mesa do Rairaiken haha! Mais um treino firme e ${nextRival} vai suar.`,
          COLD_ACE: `O tempo da enfiada já melhorou bastante. Mais um acerto hoje e entro pronto contra ${nextRival}.`,
          default: `Começando a entender o timing das jogadas! Mais um ajuste hoje e damos trabalho para ${nextRival}!`
        });
    return {
      topicTag: lastFr ? "Pós-Amistoso" : (!isFirstSeason ? `Ano ${ctx.yearNum} · Ajuste` : "Engrenagem"),
      topicTitle: !isFirstSeason ? `Dia 2 • Elevando o Nível (Ano ${ctx.yearNum})` : "Dia 2 • Ajustando a Engrenagem",
      title: !isFirstSeason ? `Ano ${ctx.yearNum} · Dia 2 • Elevando o Nível` : "Dia 2 • Ajustando a Engrenagem",
      subtitle: lastFr ? `Pós-Amistoso vs ${lastFr.oppName}` : (!isFirstSeason ? `Ajustes finais para o Ano ${ctx.yearNum} na ${ctx.divLabel}` : `Segundo dia de preparação para a ${ctx.divLabel}`),
      categoryIcon: "⚽",
      badgeClass: "is-idea",
      oppName: nextRival,
      baseTimeMin: 630,
      speakers: [s2, s1, s0],
      lines: [
        { senderIdx: 0, ...s2, tone: "idea", text: mfMsg },
        { senderIdx: 1, ...s1, tone: "hype", text: fwMsg },
        { senderIdx: 2, ...s0, tone: "calm", text: `Dia cheio pela frente no CT. Qual a prioridade de hoje, técnico?` }
      ],
      choices: [
        {
          label: "Focar na tabela rápida entre meio e ataque!",
          coachLine: "Quero vocês dois treinando tabela curta e infiltração o dia inteiro!",
          approachTag: "Tabela +3% Quím",
          configTag: "+3% Quím · +Sintonia · +16 XP",
          quality: "GREAT",
          effect: { type: "chem", val: 3, chemBonus: 3, aff: 14, bonusType: "xp", bonusVal: 16 },
          reactions: [
            { senderIdx: 0, ...s2, tone: "hype", text: `Demorou! Vou enfiar cada bola redonda pro ataque.` },
            { senderIdx: 1, ...s1, tone: "hype", text: `Essa dupla vai dar muito trabalho na ${ctx.divLabel}!` }
          ],
          reaction: "+3% Entrosamento, +Sintonia e +16 XP, Conexão meio-ataque afiada!"
        },
        {
          label: "Lapidar fundamentos e finalizações sob pressão.",
          coachLine: "Caprichem na finalização e no domínio orientado para não desperdiçar chances.",
          approachTag: "+16 XP Geral",
          configTag: "+2% Quím · +Sintonia · +16 XP Geral",
          quality: "GREAT",
          effect: { type: "attr", val: 1, chemBonus: 2, aff: 11, bonusType: "attr", bonusVal: 16 },
          reactions: [
            { senderIdx: 1, ...s1, tone: "idea", text: `Pode deixar, vou treinar precisão até cansar.` },
            { senderIdx: 2, ...s0, tone: "calm", text: `Elenco respondendo bem ao ritmo de ${ctx.divLabel}!` }
          ],
          reaction: "+2% Entrosamento, +Sintonia e +16 XP Geral em campo!"
        },
        {
          label: "Dosar o ritmo para preservar o fôlego do elenco.",
          coachLine: "Treino inteligente e recuperação ativa hoje para chegarmos inteiros na estreia.",
          approachTag: "+6% Energia",
          configTag: "+2% Quím · +Sintonia · +6% Energia",
          quality: "GOOD",
          effect: { type: "energy", val: 6, chemBonus: 2, aff: 10, bonusType: "energy", bonusVal: 6 },
          reactions: [
            { senderIdx: 2, ...s0, tone: "calm", text: `Valeu, professor! O grupo sentiu a carga e isso vai ajudar demais.` },
            { senderIdx: 0, ...s2, tone: "calm", text: `Cabeça fresca e pernas leves pro próximo teste!` }
          ],
          reaction: "+2% Entrosamento, +Sintonia e +6% Energia!"
        }
      ]
    };
  }
  const capDay3 = !isFirstSeason
    ? personaLine(cap.player, {
        COLD_ACE: `Véspera de mais uma abertura na ${ctx.divLabel}, agora no Ano ${ctx.yearNum} contra ${nextRival}. A experiência pesa: hora de impor respeito.`,
        REBEL_TROLL: `Ano ${ctx.yearNum} já batendo na porta haha! O vestiário sabe exatamente o que fazer contra ${nextRival} amanhã!`,
        default: `Último dia antes de abrir o Ano ${ctx.yearNum} na ${ctx.divLabel}! ${ctx.bond ? `Com a força de ${ctx.bond.label}, ` : ""}nosso grupo maduro está pronto pra encarar ${nextRival}!`
      })
    : personaLine(cap.player, {
        COLD_ACE: `Véspera de estreia na ${ctx.divLabel} contra ${nextRival}. Chegamos sem desculpas, hora de impor respeito em campo.`,
        REBEL_TROLL: `Quem diria que esse bando de estranhos do Dia 1 ia fechar um time desses pra pegar ${nextRival} amanhã!`,
        default: `Último dia da pré-temporada! ${ctx.bond ? `Liderados pela conexão de ${ctx.bond.label}, ` : ""}já viramos um time de verdade pra estrear na ${ctx.divLabel} contra ${nextRival}.`
      });
  return {
    topicTag: !isFirstSeason ? `Ano ${ctx.yearNum} · Véspera` : "Véspera da Liga",
    topicTitle: !isFirstSeason
      ? `Ano ${ctx.yearNum} · Dia 3 • Véspera vs ${nextRival}`
      : `Dia 3 • Véspera da ${ctx.divLabel} vs ${nextRival}`,
    title: !isFirstSeason
      ? `Ano ${ctx.yearNum} · Dia 3 • Véspera da ${ctx.divLabel} vs ${nextRival}`
      : `Dia 3 • Véspera da ${ctx.divLabel} vs ${nextRival}`,
    subtitle: !isFirstSeason
      ? `Últimos acertos para o Ano ${ctx.yearNum} na ${ctx.divLabel}`
      : "Últimos acertos antes da estreia oficial",
    categoryIcon: "🏆",
    badgeClass: "is-hype",
    oppName: nextRival,
    baseTimeMin: 940,
    speakers: [s0, s1, s2],
    lines: [
      { senderIdx: 0, ...s0, tone: "hype", text: capDay3 },
      { senderIdx: 1, ...s1, tone: "hype", text: `Se fecharmos o dia inteiros, entro amanhã pronto pra soltar ${fwMove} no primeiro espaço que abrir!` },
      { senderIdx: 2, ...s2, tone: "calm", text: `Formação, capitão e última olhada na tabela, comando é seu antes da rodada 1, professor!` }
    ],
    choices: [
      {
        label: "Fechar o vestiário unido como uma família!",
        coachLine: "Confio em cada um de vocês. Entrem ligados um no outro que a estreia é nossa!",
        approachTag: "União +3% Quím",
        configTag: "+3% Quím · +Sintonia · +18 XP",
        quality: "GREAT",
        effect: { type: "chem", val: 3, chemBonus: 3, aff: 14, bonusType: "xp", bonusVal: 18 },
        reactions: [
          { senderIdx: 0, ...s0, tone: "hype", text: `É isso, capitão na área! Vamos representar esse escudo na Rodada 1!` },
          { senderIdx: 1, ...s1, tone: "hype", text: `Time fechado! Que venha ${nextRival}!` }
        ],
        reaction: "+3% Entrosamento, +Sintonia e +18 XP, Espírito de grupo no auge!"
      },
      {
        label: "Mentalidade agressiva: ganhar duelos desde o 1º minuto!",
        coachLine: "Amanhã a gente pressiona a saída deles e vence cada dividida!",
        approachTag: "Pressão +16 XP Geral",
        configTag: "+2% Quím · +Sintonia · +16 XP Geral",
        quality: "GREAT",
        effect: { type: "attr", val: 1, chemBonus: 2, aff: 12, bonusType: "attr", bonusVal: 16 },
        reactions: [
          { senderIdx: 2, ...s2, tone: "idea", text: `Pressão alta combinada! Já ajustei a cobertura do meio.` },
          { senderIdx: 1, ...s1, tone: "hype", text: `Adversário não vai nem respirar!` }
        ],
        reaction: "+2% Entrosamento, +Sintonia e +16 XP Geral em campo!"
      },
      {
        label: "Pés leves e cabeça fria para a estreia oficial.",
        coachLine: "Descanso tático e foco mental agora: quero todo mundo 100% na hora do apito.",
        approachTag: "Foco +6% Energia",
        configTag: "+2% Quím · +Sintonia · +6% Energia",
        quality: "GOOD",
        effect: { type: "energy", val: 6, chemBonus: 2, aff: 11, bonusType: "energy", bonusVal: 6 },
        reactions: [
          { senderIdx: 0, ...s0, tone: "calm", text: `Sabedoria pura, técnico. Todo mundo descansado pra estrear voando!` },
          { senderIdx: 2, ...s2, tone: "calm", text: `Até amanhã no estádio, professor!` }
        ],
        reaction: "+2% Entrosamento, +Sintonia e +6% Energia!"
      }
    ]
  };
}

function buildStoryDayInaZapChat(day, sr = state.storyRun, t = state.tournament, threadId = null, alreadyResolved = false) {
  const safeDay = Math.max(1, Number(day) || 1);
  const dlg = buildStoryPreseasonDayDialogue(safeDay, sr, t);
  if (!dlg) return null;
  const baseMin = Number(dlg.baseTimeMin) || (545 + (safeDay - 1) * 90);
  const messages = (dlg.lines || []).map((ln, idx) => {
    const speakerObj = { name: ln.name, pos: ln.role };
    const txt = typeof humanizeInaZapText === "function" ? humanizeInaZapText(ln.text, speakerObj) : ln.text;
    return {
      senderIdx: ln.senderIdx,
      speakerRole: "PLAYER",
      speakerName: ln.name,
      speakerSprite: ln.sprite,
      roleTag: ln.role,
      tone: ln.tone || "calm",
      time: formatPreseasonChatTime(baseMin, idx),
      text: txt
    };
  });
  const selectedIds = [];
  const participants = [];
  (dlg.speakers || []).forEach((sp) => {
    if (!sp) return;
    if (sp.slotId && !selectedIds.includes(sp.slotId)) selectedIds.push(sp.slotId);
    if (!participants.some((x) => x.id === sp.id && x.name === sp.name)) {
      participants.push({
        slotId: sp.slotId,
        id: sp.id,
        name: sp.name,
        roleLabel: sp.role,
        sprite: sp.sprite
      });
    }
  });
  return {
    id: threadId || `story_day_${safeDay}`,
    day: safeDay,
    topicTag: dlg.topicTag,
    topicTitle: dlg.topicTitle,
    title: dlg.title,
    categoryIcon: dlg.categoryIcon || "⚡",
    categoryLabel: dlg.topicTag,
    badgeClass: dlg.badgeClass || "is-neutral",
    oppName: dlg.oppName || "Série B",
    baseTimeMin: baseMin,
    participants,
    selectedIds,
    messages,
    choices: dlg.choices || [],
    resolved: Boolean(alreadyResolved),
    effectAppliedText: alreadyResolved ? "Conversa concluída ✓" : null,
    outcomeSummary: alreadyResolved ? "Conversa concluída ✓" : null,
    outcomeQuality: "GREAT",
    _openedOnce: Boolean(alreadyResolved),
    _animFromIdx: alreadyResolved ? -1 : 0,
    _animMode: alreadyResolved ? "" : "OPEN"
  };
}

function ensureStoryPreseasonDayChat(day, sr = state.storyRun, t = state.tournament) {
  const pre = sr?.preseason;
  if (!pre) return null;
  ensurePreseasonDayFields(pre);
  const safeDay = Math.max(1, Math.min(pre.maxDays || 3, Number(day) || 1));
  const threadId = `pre_day_${safeDay}`;
  const existing = pre.teamChats.find((c) => c && c.id === threadId);
  if (existing) return existing;

  const alreadySeenLegacy = Boolean(pre.dayDialogueSeen?.[safeDay]);
  const chatObj = buildStoryDayInaZapChat(safeDay, sr, t, threadId, alreadySeenLegacy);
  if (!chatObj) return null;
  pre.teamChats.unshift(chatObj);
  if (!pre.inazapOpen || !pre.activeChatId) {
    pre.activeChatId = chatObj.id;
  }
  return chatObj;
}

function resolveStoryPreseasonChat(chatId, choiceIdx = 0) {
  const sr = state.storyRun;
  const pre = sr?.preseason;
  const t = state.tournament;
  if (!sr || !pre || !Array.isArray(pre.teamChats)) return;
  ensurePreseasonDayFields(pre);
  const chat = pre.teamChats.find((c) => c && c.id === (chatId || pre.activeChatId));
  if (!chat || chat.resolved) return;

  const choice = chat.choices?.[choiceIdx] || chat.choices?.[0];
  if (!choice) return;

  const baseT = chat.baseTimeMin || 545;
  const curLen = chat.messages.length;
  chat._openedOnce = true;
  chat._animFromIdx = curLen;
  chat._animMode = "REPLY";

  const coachText = typeof humanizeInaZapText === "function"
    ? humanizeInaZapText(choice.coachLine || choice.label, null)
    : (choice.coachLine || choice.label);
  chat.messages.push({
    senderIdx: -1,
    speakerRole: "COACH",
    speakerName: "Você (Técnico)",
    speakerSprite: UI.coachIcon || UI.ffLogo || "",
    roleTag: "Técnico",
    tone: "coach",
    time: formatPreseasonChatTime(baseT, curLen),
    text: coachText
  });

  (choice.reactions || []).forEach((rm) => {
    const actor = chat.participants?.[rm.senderIdx] || null;
    const rTxt = typeof humanizeInaZapText === "function" ? humanizeInaZapText(rm.text, actor) : rm.text;
    chat.messages.push({
      senderIdx: rm.senderIdx,
      speakerRole: "PLAYER",
      speakerName: rm.name || actor?.name || "Jogador",
      speakerSprite: rm.sprite || actor?.sprite || "",
      roleTag: rm.role || actor?.roleLabel || "MF",
      tone: rm.tone || "hype",
      time: formatPreseasonChatTime(baseT, chat.messages.length),
      text: rTxt
    });
  });

  const eff = choice.effect || {};
  const ce = choice.customEffects || {};
  const chemGain = Math.max(0, Math.min(3, Number(eff.chemBonus ?? ce.chemDelta ?? (eff.type === "chem" ? eff.val : 2)) || 2));
  if (t?.prepBonuses) {
    t.prepBonuses.chem = (t.prepBonuses.chem || 0) + chemGain;
  }

  const affGain = Math.max(0, Math.min(16, Number(eff.aff ?? ce.affPts) || 11));
  let affPairsApplied = 0;
  const squadPlayers = (chat.selectedIds || []).map((sid) => state.squad?.[sid]).filter(Boolean);
  if (typeof addPairAffinityPoints === "function" && squadPlayers.length >= 2) {
    for (let i = 0; i < squadPlayers.length; i++) {
      for (let j = i + 1; j < squadPlayers.length; j++) {
        if (squadPlayers[i].id !== squadPlayers[j].id) {
          addPairAffinityPoints(squadPlayers[i], squadPlayers[j], affGain, null, t);
          affPairsApplied++;
        }
      }
    }
  }

  const STAT_LBL_PRE = { for: "FOR", tec: "TEC", def: "DEF", vel: "VEL", fis: "FIS" };
  const statXpObj = ce.statXp && ce.statXp.stat && STAT_LBL_PRE[ce.statXp.stat]
    ? { stat: ce.statXp.stat, xp: Math.max(5, Math.min(22, Math.round(Number(ce.statXp.xp) || 16))) }
    : (eff.bonusType === "statXp" && eff.bonusStat && STAT_LBL_PRE[eff.bonusStat]
      ? { stat: eff.bonusStat, xp: Math.max(5, Math.min(22, Math.round(Number(eff.bonusVal) || 16))) }
      : null);
  const bType = statXpObj ? "statXp" : (eff.bonusType || (eff.type === "chem" ? "xp" : eff.type) || "xp");
  const bVal = Math.max(5, Math.min(25, Number(eff.bonusVal ?? ce.xpAmt ?? (bType === "xp" ? 16 : bType === "attr" ? 16 : 6)) || 16));
  let bonusLabel = "";
  if (bType === "statXp" && statXpObj) {
    if (typeof grantPlayerStatXp === "function") {
      (typeof getSlots === "function" ? getSlots() : []).forEach((s) => {
        const p = state.squad?.[s.id];
        if (p) grantPlayerStatXp(p, s.role, { [statXpObj.stat]: statXpObj.xp });
      });
    } else {
      applyStorySquadAttrGain(0.5);
    }
    bonusLabel = `+${statXpObj.xp} XP ${STAT_LBL_PRE[statXpObj.stat]} no elenco`;
  } else if (bType === "attr") {
    const statXpAmt = bVal >= 10 ? bVal : 16;
    if (typeof grantPlayerStatXp === "function") {
      (typeof getSlots === "function" ? getSlots() : []).forEach((s) => {
        const p = state.squad?.[s.id];
        if (p) grantPlayerStatXp(p, s.role, { general: statXpAmt });
      });
    } else {
      applyStorySquadAttrGain(0.5);
    }
    bonusLabel = `+${statXpAmt} XP Geral no elenco`;
  } else if (bType === "energy") {
    if (typeof adjustTeamEnergy === "function") adjustTeamEnergy(Math.min(8, bVal));
    bonusLabel = `+${Math.min(8, bVal)}% Energia`;
  } else {
    (typeof getSlots === "function" ? getSlots() : []).forEach((s) => {
      const p = state.squad?.[s.id];
      if (p && typeof gainPlayerXp === "function") gainPlayerXp(p, bVal, s.role);
    });
    bonusLabel = `+${bVal} XP no elenco`;
  }

  const affTxt = affPairsApplied > 0 ? ` · +${affGain} Sintonia` : "";
  const summaryTxt = `+${chemGain}% Entrosamento${affTxt} · ${bonusLabel}`;
  chat.messages.push({
    senderIdx: -2,
    speakerRole: "SYSTEM",
    speakerName: "Entrosamento",
    speakerSprite: "",
    roleTag: "CT",
    tone: "system",
    time: formatPreseasonChatTime(baseT, chat.messages.length),
    text: `⚡ ${summaryTxt}`
  });

  chat.resolved = true;
  chat.effectAppliedText = summaryTxt;
  chat.outcomeSummary = summaryTxt;
  chat.outcomeQuality = choice.quality || "GREAT";
  pre.dayDialogueSeen[chat.day || Math.min(pre.maxDays, pre.dayIndex + 1)] = true;
  pre.log.unshift(`Dia ${chat.day || (pre.dayIndex + 1)}: InaZap (${summaryTxt}).`);
  if (pre.log.length > 12) pre.log = pre.log.slice(0, 12);

  if (typeof playSfx === "function") playSfx("prep_reward");
  if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
  renderStoryPreseasonScreen();
}

function applyStoryPreseasonDialogueChoice(choiceIdx) {
  const sr = state.storyRun;
  const pre = sr?.preseason;
  if (!sr || !pre) return;
  ensurePreseasonDayFields(pre);
  const day = Math.min(pre.maxDays, pre.dayIndex + 1);
  const chat = ensureStoryPreseasonDayChat(day, sr, state.tournament);
  if (chat && !chat.resolved) {
    resolveStoryPreseasonChat(chat.id, choiceIdx);
    return;
  }
  pre.dayDialogueSeen[day] = true;
  if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
  renderMainScreen();
}

function buildStoryPreseasonDrillPickerHTML(pre, day) {
  const heroBg = UI.locTraining || UI.stadiumBg || "";
  const slots = typeof getSlots === "function" ? getSlots() : [];
  const roleCounts = { FW: 0, MF: 0, DF: 0, GK: 0 };
  slots.forEach((sl) => {
    if (state.squad?.[sl.id] && roleCounts[sl.role] !== undefined) roleCounts[sl.role]++;
  });

  const colsHTML = STORY_PRESEASON_DRILLS.map((drill) => {
    const targetCount = drill.focusRoles.reduce((sum, r) => sum + (roleCounts[r] || 0), 0);
    const curSectorAvg = computeStorySectorAvg(drill.focusRoles);
    const drillIcon =
      drill.key === "attack"
        ? (UI.moveSH || UI.iconSpecialTrainVR || "")
        : drill.key === "midfield"
        ? (UI.moveOF || UI.iconSecretTrain || "")
        : (UI.moveDF || UI.moveGK || "");
    return `
      <div class="prep-slot-col is-clickable-choice ${drill.rarityCls}" data-preseason-drill="${drill.key}">
        <div class="prep-slot-col-header">
          <span class="prep-slot-badge">${drill.badge}</span>
          <span class="prep-slot-scope">${drill.scope} (${targetCount})</span>
        </div>
        <div class="prep-choice-card-body is-revealed-choice">
          <div class="prep-choice-name">${drill.title}</div>
          <div class="prep-choice-icon-wrap">
            ${drillIcon ? `<img src="${drillIcon}" alt="" />` : ""}
          </div>
          <div class="prep-choice-buff-pill">${drill.buffPill}</div>
          <div class="prep-choice-summary">${drill.summary}</div>
          <div class="story-pre-drill-meta">Média atual do setor: <strong>${curSectorAvg}</strong> · Custo: <strong>-${drill.energyCost}% Energia</strong></div>
          <button type="button" class="ie-cmd-btn ie-cmd-gold prep-btn-pick">
            <span>ESCOLHER TREINO</span>
          </button>
        </div>
      </div>
    `;
  }).join("");

  return `
    <div class="prep-triple-slot-container">
      <div class="prep-triple-header ${heroBg ? "has-loc-hero" : ""}">
        ${heroBg ? `<img class="prep-loc-hero-bg" src="${heroBg}" alt="Centro de Treino" />` : ""}
        <div class="prep-loc-hero-shade"></div>
        <div class="prep-loc-hero-content story-pre-picker-headrow">
          <div>
            <div style="font-size:0.68rem; font-weight:900; color:#facc15; text-transform:uppercase; letter-spacing:0.4px;">PRÉ-TEMPORADA · DIA ${day} DE ${pre.maxDays}</div>
            <div style="font-size:1.15rem; font-weight:900; color:#fff; line-height:1.2; text-shadow:0 2px 6px rgba(0,0,0,0.8);">Centro de Treino • Escolha o Foco</div>
            <div class="prep-triple-choose-prompt" style="font-size:0.78rem; color:#bae6fd; font-weight:800; margin-top:2px;">
              Escolha 1 setor para priorizar (${pre.actionsLeft} ação(ões) restante(s) hoje):
            </div>
          </div>
          <button type="button" class="ie-cmd-btn story-pre-picker-back" id="btn-preseason-back-map">
            <span>← Voltar ao Mapa</span>
          </button>
        </div>
      </div>
      <div class="prep-triple-grid">${colsHTML}</div>
    </div>
  `;
}

function buildStoryPreseasonRestPickerHTML(pre, day, curE, injuredCount) {
  const heroBg = UI.locRest || UI.raimonEmblem || "";
  const isNight = (pre.actionsLeft || 0) <= 0;
  const canDayRest = !isNight && (curE < 95 || injuredCount > 0);

  const restOptions = [
    {
      key: "nap",
      badge: "RECUPERAÇÃO",
      rarityCls: "rarity-nv1",
      scope: "CONSUME 1 AÇÃO",
      title: "Descanso Curto & Lanche",
      icon: UI.onigiriIcon || UI.sportsDrink || "",
      buffPill: "+20% Energia · Continua no mesmo dia",
      summary: `Recupera fôlego rapidamente no alojamento e mantém suas ações restantes no Dia ${day} (ex.: treinar novamente ou jogar o Amistoso).`,
      cta: "DESCANSO CURTO",
      disabled: !canDayRest,
      disabledNote: isNight ? "Noite: use Encerrar Dia" : "Energia já cheia"
    },
    {
      key: "physio",
      badge: "DM & QUÍMICA",
      rarityCls: "rarity-nv2",
      scope: "CONSUME 1 AÇÃO",
      title: "Fisioterapia & Departamento Médico",
      icon: UI.tpPendant || UI.sportsDrink || "",
      buffPill: `+14% Energia · +3% Química${injuredCount > 0 ? " · -1J DM" : ""}`,
      summary: injuredCount > 0
        ? `Atende ${injuredCount} jogador(es) no DM (-1 jogo) e recupera o grupo sem encerrar o Dia ${day}.`
        : `Sessão leve de recuperação física com o grupo (+14% Energia e +3% Química) mantendo você no Dia ${day}.`,
      cta: "FAZER FISIOTERAPIA",
      disabled: !canDayRest,
      disabledNote: isNight ? "Noite: use Encerrar Dia" : "Energia e DM ok"
    },
    {
      key: "sleep",
      badge: isNight ? "VIRAR O DIA" : "ENCERRAR DIA",
      rarityCls: "rarity-nv3",
      scope: day < pre.maxDays ? `DIA ${day} → DIA ${day + 1}` : `DIA ${day} → SÉRIE A`,
      title: day < pre.maxDays ? `Dormir & Avançar ao Dia ${day + 1}` : "Dormir & Iniciar a Série A",
      icon: (typeof getActiveUserEmblem === "function" ? getActiveUserEmblem() : "") || UI.raimonEmblem || UI.iconDestVR || "",
      buffPill: `+30% Energia · +3% Química${injuredCount > 0 ? " · -1J DM" : ""}`,
      summary: day < pre.maxDays
        ? `Encerra o Dia ${day}, recupera +30% Energia${injuredCount > 0 ? ", trata 1 dia no DM" : ""} e abre o Dia ${day + 1} com ${pre.maxActionsPerDay || 3} novas ações e novo chat no InaZap.`
        : `Encerra o último dia da Pré-Temporada (+30% Energia, +3% Química) e abre a estreia da Série A (Rodada 1).`,
      cta: day < pre.maxDays ? `IR PARA O DIA ${day + 1} ▶` : "INICIAR SÉRIE A ▶",
      disabled: false
    }
  ];

  const colsHTML = restOptions.map((opt) => `
    <div class="prep-slot-col ${opt.disabled ? "is-disabled-choice" : "is-clickable-choice"} ${opt.rarityCls}" ${opt.disabled ? "" : `data-preseason-rest="${opt.key}"`}>
      <div class="prep-slot-col-header">
        <span class="prep-slot-badge">${opt.badge}</span>
        <span class="prep-slot-scope">${opt.scope}</span>
      </div>
      <div class="prep-choice-card-body is-revealed-choice">
        <div class="prep-choice-name">${opt.title}</div>
        <div class="prep-choice-icon-wrap">
          ${opt.icon ? `<img src="${opt.icon}" alt="" />` : ""}
        </div>
        <div class="prep-choice-buff-pill">${opt.buffPill}</div>
        <div class="prep-choice-summary">${opt.summary}</div>
        <button type="button" class="ie-cmd-btn ${opt.disabled ? "" : opt.key === "sleep" ? "ie-cmd-green" : "ie-cmd-gold"} prep-btn-pick" ${opt.disabled ? "disabled" : ""}>
          <span>${opt.disabled ? opt.disabledNote : opt.cta}</span>
        </button>
      </div>
    </div>
  `).join("");

  return `
    <div class="prep-triple-slot-container">
      <div class="prep-triple-header ${heroBg ? "has-loc-hero" : ""}">
        ${heroBg ? `<img class="prep-loc-hero-bg" src="${heroBg}" alt="Dormitório do Clube" />` : ""}
        <div class="prep-loc-hero-shade"></div>
        <div class="prep-loc-hero-content story-pre-picker-headrow">
          <div>
            <div style="font-size:0.68rem; font-weight:900; color:#facc15; text-transform:uppercase; letter-spacing:0.4px;">DORMITÓRIO • DIA ${day} DE ${pre.maxDays}</div>
            <div style="font-size:1.15rem; font-weight:900; color:#fff; line-height:1.2; text-shadow:0 2px 6px rgba(0,0,0,0.8);">Escolha Como Recuperar o Elenco</div>
          </div>
          <button type="button" class="ie-cmd-btn story-pre-picker-back" id="btn-preseason-back-map">
            <span>← Voltar ao Mapa</span>
          </button>
        </div>
      </div>
      <div class="prep-rest-energy-preview">
        ${buildTeamEnergyBarHTML(false)}
        ${!isNight ? `
          <div class="prep-early-rest-warn">
            ${typeof PREP_SVG_MOON === "string" ? PREP_SVG_MOON : ""} <span>Você ainda tem <strong>${pre.actionsLeft}</strong> ação(ões) hoje: escolha <strong>Descanso Curto</strong>/<strong>Fisioterapia</strong> para seguir no Dia ${day}, ou <strong>Dormir</strong> para virar o dia.</span>
          </div>
        ` : ""}
      </div>
      <div class="prep-triple-grid">${colsHTML}</div>
    </div>
  `;
}

function buildStoryPreseasonReportHTML(pre) {
  const r = pre?.lastReport;
  if (!r) return "";
  const squadById = new Map();
  Object.values(state.squad || {}).forEach((p) => {
    if (p?.id) squadById.set(String(p.id), p);
  });
  (state.storyRun?.bench || []).forEach((bp) => {
    if (bp?.id && !squadById.has(String(bp.id))) squadById.set(String(bp.id), bp);
  });

  const sectorDelta = Math.round(((r.sectorAfter || 0) - (r.sectorBefore || 0)) * 10) / 10;
  const energyDelta = (r.energyAfter || 0) - (r.energyBefore || 0);
  const chemDelta = (r.chemAfter || 0) - (r.chemBefore || 0);
  const continueLbl = r.kind === "DAY_TURN"
    ? `Começar Dia ${r.nextDay} ▶`
    : (r.actionsLeftAfter || 0) <= 0
    ? "Voltar ao Mapa (Dormitório) ▶"
    : "Continuar no Mapa ▶";

  const normalizedPlayers = (Array.isArray(r.players) ? r.players : []).map((pr) => {
    const liveP = squadById.get(String(pr.id)) || null;
    const spriteSrc = pr.sprite
      || (liveP && typeof getPlayerFormSprite === "function"
        ? getPlayerFormSprite(liveP, pr.role || liveP.pos || "MF")
        : (UI.captain || UI.ffLogo || ""));
    const lvlBefore = pr.levelBefore ?? pr.oldLevel ?? 1;
    const lvlAfter = pr.levelAfter ?? pr.newLevel ?? lvlBefore;
    const leveled = Boolean(pr.leveledUp || (pr.levelsGained || 0) > 0);
    return {
      ...pr,
      sprite: spriteSrc,
      levelBefore: lvlBefore,
      levelAfter: lvlAfter,
      leveledUp: leveled,
      tierKey: pr.tierKey || (leveled ? "perfect" : pr.isFocus ? "great" : pr.isBench ? "normal" : "good"),
      tierShort: pr.tierShort || (leveled ? "LEVEL UP!" : pr.isFocus ? "FOCO" : pr.isBench ? "BANCO" : "TREINO")
    };
  });
  const playersGridHTML = normalizedPlayers.length > 0 && typeof buildUnifiedXpGainPanelHTML === "function"
    ? buildUnifiedXpGainPanelHTML(normalizedPlayers, {
        eyebrow: "EVOLUÇÃO DA SESSÃO",
        title: r.title || "Progresso dos Jogadores"
      })
    : "";

  return `
    <div class="story-pre-report-card">
      <div class="story-pre-report-head">
        <div>
          <span class="story-wip-pill">${escapeHtml(r.badge || "RELATÓRIO")}</span>
          <h2>${escapeHtml(r.title || "Resultado da Sessão")}</h2>
          <p class="story-pre-report-sub">${escapeHtml(r.subtitle || "")}</p>
        </div>
        <button type="button" class="ie-cmd-btn ie-cmd-green" id="btn-preseason-report-continue">
          <span>${continueLbl}</span>
        </button>
      </div>
      <div class="story-pre-report-kpis">
        <div class="spr-kpi-pill">
          <small>${escapeHtml(r.focusSectorLabel || "Setor")}</small>
          <strong>${r.sectorBefore} → ${r.sectorAfter}${sectorDelta > 0 ? ` <em>(+${sectorDelta})</em>` : ""}</strong>
        </div>
        <div class="spr-kpi-pill ${energyDelta >= 0 ? "is-gain" : "is-cost"}">
          <small>Energia do Time</small>
          <strong>${r.energyBefore}% → ${r.energyAfter}% <em>(${energyDelta >= 0 ? "+" : ""}${energyDelta}%)</em></strong>
        </div>
        ${chemDelta > 0 ? `
          <div class="spr-kpi-pill is-gain">
            <small>Entrosamento</small>
            <strong>${r.chemBefore}% → ${r.chemAfter}% <em>(+${chemDelta}%)</em></strong>
          </div>
        ` : ""}
        ${(r.levelUpCount || 0) > 0 ? `
          <div class="spr-kpi-pill is-leveled">
            <small>Evolução de Nível</small>
            <strong>⬆️ ${r.levelUpCount} ${r.levelUpCount === 1 ? "jogador subiu" : "jogadores subiram"}</strong>
          </div>
        ` : ""}
        <div class="spr-kpi-pill">
          <small>Ações Restantes Hoje</small>
          <strong>${r.actionsLeftAfter ?? pre.actionsLeft}/${pre.maxActionsPerDay || 3}</strong>
        </div>
      </div>
      ${Array.isArray(r.healedNames) && r.healedNames.length > 0 ? `
        <div class="story-pre-report-alert is-heal">💚 Departamento Médico liberou: <strong>${escapeHtml(r.healedNames.join(", "))}</strong></div>
      ` : ""}
      ${r.injuryMsg ? `
        <div class="story-pre-report-alert is-warn">⚠️ ${escapeHtml(r.injuryMsg)}</div>
      ` : ""}
      ${playersGridHTML}
    </div>
  `;
}

function renderStoryPreseasonScreen() {
  if (typeof clearWppRevealTimers === "function") clearWppRevealTimers();
  const container = document.getElementById("main-screen-container");
  const sr = state.storyRun;
  const pre = sr?.preseason;
  const t = state.tournament;
  if (!container || !sr || !pre || !t) return;

  ensurePreseasonDayFields(pre);
  const day = Math.min(pre.maxDays, pre.dayIndex + 1);
  ensureStoryPreseasonDayChat(day, sr, t);
  const actionsLeft = pre.actionsLeft;
  const maxActions = pre.maxActionsPerDay || 3;
  const isNight = actionsLeft <= 0;
  const stats = calcSquadStats();
  const curE = Math.round(typeof getTeamEnergy === "function" ? getTeamEnergy() : 100);
  const unread = sr.unreadNews || 0;
  const unreadChats = (pre.teamChats || []).filter((c) => c && !c.resolved).length;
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
  const canUseRairaiken = !isNight && pre.actionsLeft > 0 && (curE < 95 || injuredCount > 0);
  const canUseSleep = isNight || curE < 95 || injuredCount > 0;
  const friendlyBlocked = isNight || pre.friendlyPlayedToday;
  const nextRivalName = t.stages?.[0]?.oppTeam?.name || "Série A";
  const boltSvg = typeof buildInazumaBoltSVG === "function" ? buildInazumaBoltSVG("inline-svg-icon") : "";

  const friendlyPickerHTML = pre.viewPhase === "FRIENDLY_PICK" ? `
    <div class="story-friendly-picker">
      <div class="story-friendly-picker-head">
        <div>
          <strong>Amistosos no Estádio • Escolha o Adversário</strong>
          <small style="display:block; font-size:0.72rem; color:#93c5fd; margin-top:2px;">Limite de 1 por dia · -24% Energia · Evolui o elenco e dá XP real de jogo.</small>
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
      locLabel: pre.friendlyPlayedToday ? "Amistoso (Feito)" : "Amistoso",
      title: isNight
        ? "Anoiteceu, use o Dormitório para virar o dia"
        : pre.friendlyPlayedToday
        ? "Amistoso de hoje já realizado (1 por dia)"
        : "Estádio • Escolha um adversário (-24% Energia, +XP real e entrosamento)",
      badgeIcon: UI.ffLogo || UI.stadiumBg || "",
      subIcon: UI.iconBattleVR || UI.ffLogo || "",
      mapX: 72,
      mapY: 26,
      tagTxt: isNight ? "Noite" : pre.friendlyPlayedToday ? "Feito" : "-24% · 1x/dia",
      tagCls: friendlyBlocked ? "is-cost" : "is-gain",
      extraCls: "is-friendly-pin",
      disabled: friendlyBlocked
    },
    {
      id: "train",
      locLabel: "Centro de Treino",
      title: isNight
        ? "Anoiteceu, use o Dormitório"
        : "Centro de Treino • Escolha o setor (Ataque, Meio-Campo ou Defesa/GOL, -14% Energia)",
      badgeIcon: UI.iconSpecialTrainVR || UI.formation || "",
      subIcon: UI.itemShoesThunder || UI.itemShoesLegend || "",
      mapX: 76,
      mapY: 64,
      tagTxt: isNight ? "Noite" : "-14% · Setores",
      tagCls: "is-cost",
      extraCls: "",
      disabled: isNight
    },
    {
      id: "rairaiken",
      locLabel: "Lanchonete (Hibiki)",
      title: isNight
        ? "Lanchonete fechada à noite, use o Dormitório"
        : canUseRairaiken
        ? "Lanchonete Rairaiken • Lanche rápido do Mestre Hibiki (+20% Energia, consome 1 ação)"
        : `Energia cheia (${curE}%), treine ou jogue antes de lanchar`,
      badgeIcon: UI.onigiriIcon || UI.locTown || UI.ffLogo || "",
      subIcon: UI.sportsDrink || UI.tpPendant || "",
      mapX: 40,
      mapY: 68,
      tagTxt: isNight ? "Fechada" : canUseRairaiken ? "+20% Lanche" : `Cheia (${curE}%)`,
      tagCls: canUseRairaiken ? "is-gain" : "is-cost",
      extraCls: "",
      disabled: !canUseRairaiken
    },
    {
      id: "rest",
      locLabel: "Dormitório",
      title: isNight
        ? `Dormitório • Dormir e avançar ao Dia ${day < pre.maxDays ? day + 1 : "da Estreia"} (+30% Energia, -1J DM)`
        : canUseSleep
        ? `Dormitório • Dormir cedo para encerrar o Dia ${day} e recuperar +30% Energia (-1J DM)`
        : `Energia cheia (${curE}%), use suas ações do dia antes de dormir`,
      badgeIcon: (typeof getActiveUserEmblem === "function" ? getActiveUserEmblem() : "") || UI.raimonEmblem || UI.iconDestVR || UI.ffLogo || "",
      subIcon: UI.tpPendant || UI.onigiriIcon || "",
      mapX: 20,
      mapY: 40,
      tagTxt: isNight ? "Virar Dia +30%" : canUseSleep ? "Dormir · Virar Dia" : `Cheia (${curE}%)`,
      tagCls: canUseSleep ? "is-gain" : "is-cost",
      extraCls: `is-rest-pin ${isNight ? "is-night-highlight" : canUseSleep ? "is-rest-open" : ""}`,
      disabled: !canUseSleep
    }
  ];

  const preMapImgSrc = UI.inazumaMap || UI.locTown || UI.stadiumBg;
  const mapTopText = isNight
    ? day < pre.maxDays
      ? `Anoiteceu no Dia ${day} • Clique no Dormitório para ir ao Dia ${day + 1}`
      : "Noite do último dia • Clique no Dormitório para iniciar a Série A!"
    : `Dia ${day}/${pre.maxDays} • ${actionsLeft}/${maxActions} ações hoje • Toque em um local no mapa`;

  const preMapHTML = preMapImgSrc ? `
    <div class="prep-inazuma-map-stage is-preseason-map has-beta-chat-fab ${isNight ? "is-night-mode" : ""}">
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
      ${typeof buildInaZapMapFabHTML === "function"
        ? buildInaZapMapFabHTML(unreadChats, {
            title: "Abrir InaZap do elenco (+Entrosamento e Sintonia, 0 ações)",
            ariaLabel: `InaZap (${unreadChats} pendentes)`
          })
        : `<button type="button" class="prep-map-chat-fab ${unreadChats > 0 ? "has-unread" : ""}" id="btn-open-map-chats" aria-label="InaZap (${unreadChats} pendentes)" title="Abrir InaZap do elenco (+Entrosamento e Sintonia, 0 ações)"><svg class="prep-map-chat-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-3 9H7V9h10v2zm-4 4H7v-2h6v2zm4-8H7V5h10v2z"/></svg>${unreadChats > 0 ? `<span class="prep-map-chat-dot" aria-hidden="true"></span><span class="prep-map-chat-badge is-alert">${unreadChats}</span>` : ""}</button>`}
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
      <span class="story-pre-step is-goal">${escapeHtml(getStoryActiveDivisionLabel(sr))}</span>
    </div>
  `;

  const preDivLabel = getStoryActiveDivisionLabel(sr);
  const preTabs = [
    { key: "preseason", label: `Cidade (Dia ${day}/${pre.maxDays})` },
    { key: "team", label: benchList.length > 0 ? `Time (${benchList.length}/${typeof STORY_MAX_BENCH === "number" ? STORY_MAX_BENCH : 6})` : "Time" },
    { key: "players", label: "Jogadores" },
    { key: "tactics", label: "Táticas" },
    { key: "table", label: "Tabela" },
    { key: "calendar", label: "Calendário" },
    { key: "news", label: "InaNews", badge: unread > 0 && pre.activeTab !== "news" ? unread : null }
  ];
  const activeTab = preTabs.some((tb) => tb.key === pre.activeTab) ? pre.activeTab : "preseason";
  pre.activeTab = activeTab;

  const skipCTA = `
    <button type="button" class="ie-cmd-btn ie-cmd-green game-tabs-cta-btn" id="btn-skip-to-serie-a">
      <span>Iniciar ${escapeHtml(preDivLabel)} (Rodada 1) ▶</span>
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
    if (pre.inazapOpen) {
      const actChatObj = (pre.teamChats || []).find((c) => c && c.id === pre.activeChatId) || pre.teamChats?.[0] || null;
      tabBodyHTML = typeof buildInaZapShellHTML === "function"
        ? buildInaZapShellHTML(pre.teamChats, pre.activeChatId, t, {
            closeLabel: "Voltar ao Mapa da Cidade",
            sidebarBrandText: "InaZap • Pré-Temporada",
            showFormationBtn: false,
            hideRespectPill: true,
            dateBanner: `PRÉ-TEMPORADA · DIA ${actChatObj?.day || day} • ESTREIA VS ${String(actChatObj?.oppName || nextRivalName || "SÉRIE A").toUpperCase()}`
          })
        : "";
    } else if (pre.viewPhase === "TRAIN_PICK") {
      tabBodyHTML = buildStoryPreseasonDrillPickerHTML(pre, day);
    } else if (pre.viewPhase === "FRIENDLY_PICK") {
      tabBodyHTML = friendlyPickerHTML;
    } else if (pre.viewPhase === "REST_PICK") {
      tabBodyHTML = buildStoryPreseasonRestPickerHTML(pre, day, curE, injuredCount);
    } else if (pre.viewPhase === "REPORT" && pre.lastReport) {
      tabBodyHTML = buildStoryPreseasonReportHTML(pre);
    } else {
      const descLine = isNight
        ? `Suas <strong>${maxActions} ações</strong> do Dia ${day} acabaram! Toque no <strong>Dormitório</strong> para descansar (+30% Energia) e ${day < pre.maxDays ? `avançar ao Dia ${day + 1}` : "abrir a temporada"}.`
        : `Antes de estrear contra <strong>${escapeHtml(nextRivalName)}</strong>, escolha no mapa: <strong>Centro de Treino</strong> por setor, <strong>Amistoso</strong>, <strong>Lanchonete do Hibiki</strong> (+20% Energia) ou <strong>Dormitório</strong> para virar o dia. O <strong>InaZap</strong> não gasta ações!`;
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
        ${buildStoryCalendarTimelineHTML(sr, t)}
        ${preMapHTML}

        ${pre.log?.length > 0 ? `
          <div class="story-preseason-log">
            <strong>Diário da Pré-Temporada</strong>
            ${pre.log.map((item) => `<div class="spl-row">• ${escapeHtml(item)}</div>`).join("")}
          </div>
        ` : ""}
      `;
    }
  } else if (activeTab === "team") {
    const formIco = typeof formationIconHTML === "function" ? formationIconHTML("inline-ui-icon") : "";
    tabBodyHTML = `
      <div class="game-tab-panel is-team-panel" id="preseason-inline-team-panel">
        <div class="game-tab-panel-head">
          <span class="btn-inline-flex">${formIco} Escalação &amp; Formação (<strong id="preseason-inline-form-val">${state.formation}</strong>)</span>
          <small>OVR Médio ${stats.ovr} • Química ${stats.chem}%</small>
        </div>
        ${typeof buildFormationSelectorStripHTML === "function" ? buildFormationSelectorStripHTML() : ""}
        <div id="preseason-inline-pitch-wrap">${buildPitchHTML(true)}</div>
        ${buildStoryBenchSectionHTML()}
      </div>
    `;
  } else if (activeTab === "players" && typeof buildPlayersTabHTML === "function") {
    tabBodyHTML = buildPlayersTabHTML();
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
  } else if (activeTab === "calendar") {
    tabBodyHTML = `<div class="game-tab-panel is-calendar-panel">${buildStoryCalendarTabHTML(sr, t)}</div>`;
  } else if (activeTab === "news") {
    sr.unreadNews = 0;
    tabBodyHTML = `<div class="game-tab-panel is-news-panel">${buildStoryNewsModalBodyHTML(sr)}</div>`;
  }

  container.innerHTML = `
    ${topTabsBarHTML}
    <div class="story-preseason-card">
      ${tabBodyHTML}
    </div>
    ${buildStoryModalsHTML(t)}
  `;

  bindStoryModalEvents(t);
  if (typeof bindPlayersTabEvents === "function") bindPlayersTabEvents(container);
  if (typeof syncGameTopTabsBars === "function") syncGameTopTabsBars(container);

  container.querySelectorAll("[data-game-tab]").forEach((tabBtn) => {
    tabBtn.addEventListener("click", () => {
      const nextTab = tabBtn.getAttribute("data-game-tab");
      if (!nextTab) return;
      if (nextTab === "players" && pre.activeTab === "players" && state.playersUi) {
        state.playersUi.selectedPlayerId = null;
        state.playersUi.selectedEquipKey = null;
        state.playersUi.selectedReserveKey = null;
      }
      pre.activeTab = nextTab;
      if (nextTab !== "preseason") pre.inazapOpen = false;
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
        headMeta.textContent = `OVR Médio ${curSt.ovr} • Química ${curSt.chem}%`;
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

  const openChatsBtn = document.getElementById("btn-open-map-chats");
  if (openChatsBtn) {
    openChatsBtn.addEventListener("click", () => {
      pre.inazapOpen = true;
      const unreadChat = (pre.teamChats || []).find((c) => c && !c.resolved);
      const targetChat = unreadChat || (pre.teamChats || []).find((c) => c && c.id === pre.activeChatId) || pre.teamChats?.[0] || null;
      if (targetChat) {
        pre.activeChatId = targetChat.id;
        if (!targetChat._openedOnce) {
          targetChat._openedOnce = true;
          targetChat._animFromIdx = 0;
          targetChat._animMode = "OPEN";
        }
      }
      if (typeof playSfx === "function") playSfx("click");
      if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
      renderStoryPreseasonScreen();
    });
  }

  ["btn-close-map-chats", "btn-close-map-chats-top", "btn-close-map-chats-footer"].forEach((closeId) => {
    const closeBtn = document.getElementById(closeId);
    if (closeBtn) {
      closeBtn.addEventListener("click", () => {
        pre.inazapOpen = false;
        if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
        renderStoryPreseasonScreen();
      });
    }
  });

  const selectPreChatThread = (tid) => {
    if (!tid) return;
    const ch = (pre.teamChats || []).find((c) => c && c.id === tid);
    if (!ch) return;
    pre.activeChatId = ch.id;
    if (!ch._openedOnce) {
      ch._openedOnce = true;
      ch._animFromIdx = 0;
      ch._animMode = "OPEN";
    }
    if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
    renderStoryPreseasonScreen();
  };

  container.querySelectorAll("[data-chat-thread-id]").forEach((rowBtn) => {
    rowBtn.addEventListener("click", () => {
      selectPreChatThread(rowBtn.getAttribute("data-chat-thread-id"));
    });
  });

  const nextUnreadBtn = document.getElementById("btn-next-unread-chat");
  if (nextUnreadBtn) {
    nextUnreadBtn.addEventListener("click", () => {
      selectPreChatThread(nextUnreadBtn.getAttribute("data-next-chat-id"));
    });
  }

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
      resolveStoryPreseasonChat(pre.activeChatId, Number.isFinite(idx) ? idx : 0);
    });
  });

  if (pre.inazapOpen && activeTab === "preseason") {
    const wppFeedEl = document.getElementById("wpp-chat-feed");
    if (wppFeedEl && typeof initWppChatSequence === "function") {
      initWppChatSequence(wppFeedEl);
    }
  }

  container.querySelectorAll("[data-preseason-loc]").forEach((locEl) => {
    locEl.addEventListener("click", () => {
      if (locEl.classList?.contains("is-disabled") || locEl.disabled) return;
      const locId = locEl.getAttribute("data-preseason-loc");
      if (locId === "friendly") {
        if (pre.actionsLeft <= 0 || pre.friendlyPlayedToday) return;
        pre.viewPhase = "FRIENDLY_PICK";
        pre.pickingFriendly = true;
        renderStoryPreseasonScreen();
      } else if (locId === "train") {
        if (pre.actionsLeft <= 0) return;
        pre.viewPhase = "TRAIN_PICK";
        pre.pickingFriendly = false;
        renderStoryPreseasonScreen();
      } else if (locId === "rairaiken") {
        if (!canUseRairaiken) return;
        executeStoryPreseasonRestOption("nap");
      } else if (locId === "rest") {
        if (!canUseSleep) return;
        executeStoryPreseasonRestOption("sleep");
      }
    });
  });
  container.querySelectorAll("[data-preseason-drill]").forEach((cardEl) => {
    cardEl.addEventListener("click", () => {
      const drillKey = cardEl.getAttribute("data-preseason-drill");
      if (drillKey) executeStoryPreseasonDrill(drillKey);
    });
  });
  container.querySelectorAll("[data-preseason-rest]").forEach((cardEl) => {
    cardEl.addEventListener("click", () => {
      if (cardEl.classList?.contains("is-disabled-choice")) return;
      const rKey = cardEl.getAttribute("data-preseason-rest");
      if (rKey) executeStoryPreseasonRestOption(rKey);
    });
  });
  ["btn-cancel-friendly-pick", "btn-preseason-back-map", "btn-preseason-report-continue"].forEach((btnId) => {
    const btnEl = document.getElementById(btnId);
    if (btnEl) {
      btnEl.addEventListener("click", () => {
        pre.viewPhase = "MAP";
        pre.pickingFriendly = false;
        if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
        renderStoryPreseasonScreen();
      });
    }
  });
  container.querySelectorAll("[data-start-friendly]").forEach((b) => {
    b.addEventListener("click", () => startStoryPreseasonFriendly(Number(b.getAttribute("data-start-friendly"))));
  });
  const skipBtn = document.getElementById("btn-skip-to-serie-a");
  if (skipBtn) skipBtn.addEventListener("click", beginStorySerieAFromPreseason);
  container.querySelectorAll("[data-story-cal-month]").forEach((mBtn) => {
    mBtn.addEventListener("click", () => {
      const dir = mBtn.getAttribute("data-story-cal-month");
      const cal = ensureStoryCalendarState(sr);
      if (!cal) return;
      if (dir === "prev") cal.viewMonth = Math.max(1, (cal.viewMonth || 1) - 1);
      else if (dir === "next") cal.viewMonth = Math.min(cal.totalMonths || 7, (cal.viewMonth || 1) + 1);
      else cal.viewMonth = Math.max(1, Math.min(cal.totalMonths || 7, Number(dir) || 1));
      saveActiveRunProgress();
      renderStoryPreseasonScreen();
    });
  });
  container.querySelectorAll("[data-story-table-tab]").forEach((tBtn) => {
    tBtn.addEventListener("click", () => {
      sr.activeTableTab = tBtn.getAttribute("data-story-table-tab") || "SERIE_B";
      saveActiveRunProgress();
      renderStoryPreseasonScreen();
    });
  });
}

// ============================================================================
// FASE 3, MUNDIAL DE CLUBES (PLAY-IN -> GRUPOS 4x4 -> IDA/VOLTA -> FINAL)
// ============================================================================
function buildStoryCwcPoolTeams(sr, countNeeded = 16, extraExcludeClubs = []) {
  const cwcUsed = getAllOccupiedStoryPlayerKeys(sr);
  (sr?.freeAgentPool || []).forEach((fa) => {
    const fk = normalizeStoryPlayerKey(fa.key || fa.fullName || fa.name || "");
    if (fk) cwcUsed.add(fk);
  });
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

  const foreignPriorityExactIds = new Set([
    "ogre", "little_gigant", "orpheus", "unicorn", "the_kingdom",
    "knights_of_queen", "the_empire", "fire_dragon", "zero",
    "protocol_omega_3_0", "chrono_storm", "zeus", "the_genesis",
    "shadow_of_orion", "muteki_no_giant", "perfect_spark"
  ]);
  const usedFams = getAllUsedStoryEmblemFamilies(sr);
  (extraExcludeClubs || []).forEach((tm) => {
    const fam = getEmblemFamilyKey(tm?.sourceTeamId || tm?.id);
    if (fam) usedFams.add(fam);
  });

  const priorityPool = [];
  const secondaryPool = [];
  shuffleStoryCopy((DB.teams || []).filter((tm) => tm && tm.id && tm.name)).forEach((tm) => {
    const fam = getEmblemFamilyKey(tm.id);
    if (usedFams.has(fam)) return;
    usedFams.add(fam);
    if (foreignPriorityExactIds.has(String(tm.id).toLowerCase()) || (tm.baseOvr || 80) >= 85) {
      priorityPool.push(tm);
    } else {
      secondaryPool.push(tm);
    }
  });
  priorityPool.sort((a, b) => (b.baseOvr || 80) - (a.baseOvr || 80));
  const selectedClubs = [...priorityPool, ...secondaryPool].slice(0, countNeeded);

  const usedClubNames = new Set();
  (sr?.league?.teams || []).forEach((tm) => {
    if (tm && !tm.isUser && tm.name) usedClubNames.add(tm.name);
  });
  (sr?.divisions?.serieA?.teams || []).forEach((tm) => {
    if (tm && !tm.isUser && tm.name) usedClubNames.add(tm.name);
  });
  (sr?.divisions?.serieB?.teams || []).forEach((tm) => {
    if (tm && !tm.isUser && tm.name) usedClubNames.add(tm.name);
  });
  (sr?.preseason?.friendlyClubs || []).forEach((fc) => {
    if (fc && fc.name) usedClubNames.add(fc.name);
  });
  const cwcClubNames = pickUniqueInventedClubNames(selectedClubs.length, usedClubNames);

  const formKeys = ["4-3-3", "4-4-2", "3-4-3", "3-5-2"];
  const userBaseOvr = Math.max(83, Math.min(93, calcSquadStats().ovr || 86));

  return selectedClubs.map((club, idx) => {
    const tier = idx < 5 ? "CWC_ELITE" : "CWC_CONTENDER";
    const formKey = formKeys[idx % formKeys.length];
    const roster = pickTieredUniquePlayersForClub(buckets, formKey, cwcUsed, tier, userBaseOvr + 1);
    roster.forEach((p, rIdx) => {
      p.level = 1;
      applyStoryAttrGain(p, p.pos || "MF", idx < 5 ? 3 : 2, { direct: true });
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
      name: cwcClubNames[idx] || club.name,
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
    oppLevel: Math.round(opp?.players?.[0]?.level || (opp?.tier === "CWC_ELITE" ? 9 : 8)),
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

function cloneDomesticClubForCwc(teamRow, cwcSuffix = "dom") {
  if (!teamRow) return null;
  const players = (teamRow.players || []).map((p) => createLivingStoryRivalPlayer(p, p.pos || "MF"));
  return {
    ...teamRow,
    id: `cwc_${cwcSuffix}_${teamRow.id}`,
    domesticSourceId: teamRow.id,
    sourceTeamId: teamRow.sourceTeamId || teamRow.id,
    tier: "CWC_CONTENDER",
    players,
    isUser: false,
    pts: 0, p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, form: []
  };
}

function startStoryClubWorldCup(withPlayIn = false) {
  const sr = state.storyRun;
  const t = state.tournament;
  if (!sr || !t) return;
  clearTournamentTimers(false);

  const topLeague = sr.divisions?.serieA || sr.league;
  const rankedTop = sortStoryLeagueStandings([...(topLeague?.teams || [])]);
  const directLeagueRivals = [];
  const playInLeagueRivals = [];
  rankedTop.slice(0, 2).forEach((tm) => {
    if (tm && !tm.isUser) directLeagueRivals.push(cloneDomesticClubForCwc(tm, "g2"));
  });
  rankedTop.slice(2, 4).forEach((tm) => {
    if (tm && !tm.isUser) playInLeagueRivals.push(cloneDomesticClubForCwc(tm, "playin"));
  });

  // Quando o usuário se classifica direto (1º ou 2º), o 3º e 4º disputam a vaga no Play-In para entrar na Fase de Grupos
  let simPlayInWinner = null;
  if (!withPlayIn && playInLeagueRivals.length >= 2) {
    const simPi = simulateStoryAiMatchScore(playInLeagueRivals[0], playInLeagueRivals[1], { isKnockout: true, neutralVenue: true });
    simPlayInWinner = simPi.scoreH >= simPi.scoreA ? playInLeagueRivals[0] : playInLeagueRivals[1];
  } else if (!withPlayIn && playInLeagueRivals.length === 1) {
    simPlayInWinner = playInLeagueRivals[0];
  }

  const domesticInGroups = [...directLeagueRivals, ...(simPlayInWinner ? [simPlayInWinner] : [])].filter(Boolean);
  const foreignNeeded = Math.max(12, 16 - domesticInGroups.length);
  const foreignTeams = buildStoryCwcPoolTeams(sr, foreignNeeded, [...domesticInGroups, ...playInLeagueRivals]);
  const userName = typeof getActiveTeamName === "function" ? getActiveTeamName() : "Dream Team";
  const userRow = {
    id: "story_user",
    name: userName,
    emblem: (typeof getActiveUserEmblem === "function" ? getActiveUserEmblem() : "") || UI.raimonEmblem || "",
    formation: state.formation || "4-3-3",
    baseOvr: calcSquadStats().ovr || 85,
    isUser: true,
    pts: 0, p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, form: []
  };

  // Distribui usuário + classificados reais da Série A + clubes estrangeiros pelos 4 grupos (4x4 = 16 times únicos)
  const domB = domesticInGroups[0] || foreignTeams.pop();
  const domC = domesticInGroups[1] || foreignTeams.pop();
  const domD = domesticInGroups[2] || foreignTeams.pop();
  const poolForGroups = [...foreignTeams];
  const takeF = () => poolForGroups.shift();

  const groupBuckets = [
    [userRow, takeF(), takeF(), takeF()],
    [domB, takeF(), takeF(), takeF()],
    [domC, takeF(), takeF(), takeF()],
    [domD, takeF(), takeF(), takeF()]
  ];
  const groups = ["Grupo A", "Grupo B", "Grupo C", "Grupo D"].map((gName, gIdx) => {
    const slice = groupBuckets[gIdx].filter(Boolean);
    const sched = buildStoryRoundRobinSchedule(slice.map((tm) => tm.id));
    return {
      name: gName,
      teams: slice.map((tm) => ({ ...tm, pts: 0, p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, form: [] })),
      schedule: sched
    };
  });

  const playInOpp = (withPlayIn && playInLeagueRivals[0])
    ? playInLeagueRivals[0]
    : (poolForGroups[0] || buildStoryCwcPoolTeams(sr, 1, domesticInGroups)[0]);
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
      oppLevel: Math.round(playInOpp?.players?.[0]?.level || 8),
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

function simulateCwcTeamRoundRatings(teamRow, gf, ga) {
  const roster = Array.isArray(teamRow?.players) ? teamRow.players : [];
  if (!teamRow || teamRow.isUser || roster.length === 0) return [];
  const fwPool = roster.filter((p) => p.pos === "FW");
  const mfPool = roster.filter((p) => p.pos === "MF");
  const dfPool = roster.filter((p) => p.pos === "DF");
  const gkPlayer = roster.find((p) => p.pos === "GK") || roster[0];
  const goalsBy = {};
  const assistsBy = {};
  const stealsBy = {};
  const savesBy = {};
  const pickRand = (arr) => (arr && arr.length ? arr[Math.floor(Math.random() * arr.length)] : roster[Math.floor(Math.random() * roster.length)]);

  for (let g = 0; g < (gf || 0); g++) {
    const sc = pickRand(fwPool.length && Math.random() < 0.72 ? fwPool : mfPool.length ? mfPool : roster);
    if (sc) goalsBy[sc.id] = (goalsBy[sc.id] || 0) + 1;
    if (Math.random() < 0.75) {
      const as = pickRand([...mfPool, ...fwPool].filter((x) => x.id !== sc?.id));
      if (as) assistsBy[as.id] = (assistsBy[as.id] || 0) + 1;
    }
  }
  const teamSteals = 4 + Math.floor(Math.random() * 5);
  for (let s = 0; s < teamSteals; s++) {
    const stP = pickRand(dfPool.length && Math.random() < 0.65 ? dfPool : mfPool);
    if (stP) stealsBy[stP.id] = (stealsBy[stP.id] || 0) + 1;
  }
  if (gkPlayer) {
    savesBy[gkPlayer.id] = Math.max(1, 2 + Math.floor(Math.random() * 5) - Math.floor((ga || 0) * 0.4));
  }

  return roster.map((p) => {
    const role = p.pos || "MF";
    const g = goalsBy[p.id] || 0;
    const a = assistsBy[p.id] || 0;
    const st = stealsBy[p.id] || 0;
    const sv = savesBy[p.id] || 0;
    const passesTry = role === "GK" ? 3 : 5 + Math.floor(Math.random() * 6);
    const passesOk = Math.round(passesTry * (0.68 + Math.random() * 0.25));
    const dribblesOk = role === "FW" || role === "MF" ? Math.floor(Math.random() * 3) : 0;
    const rating = computePlayerMatchRating({
      role, goals: g, assists: a, passesOk, passesTry, dribblesOk, steals: st, blocks: 0, saves: sv, teamGF: gf || 0, teamGA: ga || 0
    });
    return {
      id: String(p.id),
      name: p.name,
      role,
      teamId: teamRow.id,
      teamName: teamRow.name,
      isUser: false,
      goals: g,
      assists: a,
      saves: sv,
      rating
    };
  });
}

function buildCwcRoundHighlights(teamsList) {
  const out = [];
  const seenClubs = new Set();
  (teamsList || []).forEach((tm) => {
    if (!tm || tm.isUser || seenClubs.has(tm.id) || !Array.isArray(tm.players) || tm.players.length === 0) return;
    seenClubs.add(tm.id);
    const kStar = tm.players.find((p) => p && p.keshin);
    if (kStar && out.length < 4) {
      out.push({
        kind: "KESHIN",
        clubId: tm.id,
        clubName: tm.name,
        playerId: String(kStar.id),
        playerName: kStar.name,
        role: kStar.pos || "MF",
        detail: `lidera o ataque mundial com 【${kStar.keshin.name}】`,
        keshinIconKey: kStar.keshin.iconKey || null
      });
      return;
    }
    const ace = tm.players.slice().sort((a, b) => (b.ovr || 80) - (a.ovr || 80))[0];
    if (ace && out.length < 4) {
      out.push({
        kind: "CONTENDER",
        clubId: tm.id,
        clubName: tm.name,
        playerId: String(ace.id),
        playerName: ace.name,
        role: ace.pos || "FW",
        detail: `em grande fase internacional (Nv.${ace.level || 8})`,
        keshinIconKey: null
      });
    }
  });
  return out;
}

function finalizeStoryCwcMatch(st) {
  if (!st || !st.isStoryCwc || st._cwcRecorded) return;
  st._cwcRecorded = true;
  if (state.tournament) state.tournament.storyNextMatchPrepBonus = null;
  const sr = state.storyRun;
  const t = state.tournament;
  const cwc = sr?.cwc;
  if (!sr || !t || !cwc) return;

  const userTeamDisp = typeof getActiveTeamName === "function" ? getActiveTeamName() : "Dream Team";
  const rawPlayerStats = Object.values(st.pitch?.stats?.playerStats || {});
  const gkSavesFallback = Number(st.pitch?.stats?.userSaves) || 0;
  const userCwcRatings = rawPlayerStats.map((ps) => {
    const role = ps.role || "MF";
    const saves = role === "GK" ? Math.max(ps.saves || 0, gkSavesFallback) : (ps.saves || 0);
    const rating = computePlayerMatchRating({
      role, goals: ps.goals || 0, assists: ps.assists || 0,
      passesOk: ps.passesOk || 0, passesTry: ps.passesTry || 0,
      dribblesOk: ps.dribblesOk || 0, steals: ps.steals || 0, blocks: ps.blocks || 0,
      saves, teamGF: st.userScore || 0, teamGA: st.oppScore || 0
    });
    return {
      id: ps.id,
      name: ps.name,
      sprite: ps.sprite || getPlayerFormSprite(ps, role),
      role,
      teamId: "story_user",
      teamName: userTeamDisp,
      isUser: true,
      goals: ps.goals || 0,
      assists: ps.assists || 0,
      saves,
      rating
    };
  }).sort((a, b) => b.rating - a.rating);
  st.storyPlayerRatings = userCwcRatings;

  tickStoryInjuriesAfterMatch(st);
  updateStoryRivalryAfterMatch(st, sr);
  if (sr) {
    sr.weeklyPlan = null;
    sr.weeklyPlanCycleKey = null;
  }
  if (typeof isStoryBetaMode === "function" && isStoryBetaMode() && typeof applyStoryBetaMatchFinances === "function") {
    applyStoryBetaMatchFinances(st, sr);
  }
  const phase = st.cwcPhase;

  if (phase === "PLAY_IN") {
    const oppRow = cwc.playInOpp || st.oppTeam;
    const roundResults = [{
      homeId: "story_user",
      homeName: userTeamDisp,
      awayId: oppRow?.id || "",
      awayName: oppRow?.name || "Rival",
      scoreH: st.userScore || 0,
      scoreA: st.oppScore || 0,
      involvesUser: true
    }];
    const roundRatings = [
      ...userCwcRatings,
      ...simulateCwcTeamRoundRatings(oppRow, st.oppScore || 0, st.userScore || 0)
    ];
    generateStoryInaNewsIssue(sr, {
      editionLabel: "Mundial · Play-In",
      roundResults,
      rivalHighlights: buildCwcRoundHighlights([oppRow]),
      roundRatings,
      league: sr.league
    });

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
    const roundRatings = [...userCwcRatings];
    const featuredTeams = [];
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
          const oppT = isH ? aT : hT;
          roundRatings.push(...simulateCwcTeamRoundRatings(oppT, st.oppScore || 0, st.userScore || 0));
          featuredTeams.push(oppT);
          if (gIdx === 0) {
            roundResults.push({
              homeId: hT.id,
              homeName: hT.name,
              awayId: aT.id,
              awayName: aT.name,
              scoreH: m.scoreH,
              scoreA: m.scoreA,
              involvesUser: true
            });
          }
        } else {
          const simG = simulateStoryAiMatchScore(hT, aT, { neutralVenue: true });
          m.scoreH = simG.scoreH;
          m.scoreA = simG.scoreA;
          m.played = true;
          applyMatchScoreToTableRow(hT, m.scoreH, m.scoreA);
          applyMatchScoreToTableRow(aT, m.scoreA, m.scoreH);
          roundRatings.push(...simulateCwcTeamRoundRatings(hT, m.scoreH, m.scoreA));
          roundRatings.push(...simulateCwcTeamRoundRatings(aT, m.scoreA, m.scoreH));
          featuredTeams.push(hT, aT);
          if (gIdx === 0) {
            roundResults.push({
              homeId: hT.id,
              homeName: hT.name,
              awayId: aT.id,
              awayName: aT.name,
              scoreH: m.scoreH,
              scoreA: m.scoreA,
              involvesUser: false
            });
          }
        }
      });
      sortStoryLeagueStandings(grp.teams);
    });

    generateStoryInaNewsIssue(sr, {
      editionLabel: `Mundial · Grupos (${gRound + 1}/3)`,
      roundResults,
      rivalHighlights: buildCwcRoundHighlights(featuredTeams),
      roundRatings,
      league: sr.league
    });

    if (gRound >= 2) {
      const grpA = cwc.groups[0];
      const userRankA = grpA.teams.findIndex((tm) => tm.isUser) + 1;
      if (userRankA > 2) {
        sr.phase = "CWC_ENDED";
        cwc.endedReason = `Terminou em ${userRankA}º no Grupo A do Mundial (Top 2 avançavam às Quartas).`;
        return;
      }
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
      const qfTeams = cwc.bracket.qf.flatMap((x) => [x.a, x.b]).filter((tm) => tm && !tm.isUser);
      if (typeof evolveStoryLivingLeagueRivals === "function") {
        evolveStoryLivingLeagueRivals({ teams: qfTeams }, 9);
      }
      const userTie = cwc.bracket.qf.find((x) => x.a?.isUser || x.b?.isUser) || cwc.bracket.qf[0];
      const qfOpp = userTie.a?.isUser ? userTie.b : userTie.a;
      cwc.stage = "QF";
      const leg1Stage = createTournamentStage({
        stageName: `Mundial · Quartas (Jogo de Ida)`,
        oppTeam: qfOpp,
        competition: "WORLD",
        oppLevel: Math.round(qfOpp?.players?.[0]?.level || 9),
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
    const roundResults = [];
    const roundRatings = [...userCwcRatings];
    const roundTeams = [];

    arr.forEach((tie) => {
      if (tie.a?.isUser || tie.b?.isUser) {
        const uIsA = Boolean(tie.a?.isUser);
        tie.leg1A = uIsA ? st.userScore : st.oppScore;
        tie.leg1B = uIsA ? st.oppScore : st.userScore;
        const oppT = uIsA ? tie.b : tie.a;
        roundRatings.push(...simulateCwcTeamRoundRatings(oppT, st.oppScore || 0, st.userScore || 0));
        roundTeams.push(oppT);
      } else {
        const simL1 = simulateStoryAiMatchScore(tie.a, tie.b, { isKnockout: true });
        tie.leg1A = simL1.scoreH;
        tie.leg1B = simL1.scoreA;
        roundRatings.push(...simulateCwcTeamRoundRatings(tie.a, tie.leg1A, tie.leg1B));
        roundRatings.push(...simulateCwcTeamRoundRatings(tie.b, tie.leg1B, tie.leg1A));
        roundTeams.push(tie.a, tie.b);
      }
      roundResults.push({
        homeId: tie.a?.id || "",
        homeName: tie.a?.name || "Clube",
        awayId: tie.b?.id || "",
        awayName: tie.b?.name || "Clube",
        scoreH: tie.leg1A || 0,
        scoreA: tie.leg1B || 0,
        involvesUser: Boolean(tie.a?.isUser || tie.b?.isUser)
      });
    });

    generateStoryInaNewsIssue(sr, {
      editionLabel: `Mundial · ${roundLabel} (Ida)`,
      roundResults,
      rivalHighlights: buildCwcRoundHighlights(roundTeams),
      roundRatings,
      league: sr.league
    });

    const userTie = arr.find((tie) => tie.a?.isUser || tie.b?.isUser) || arr[0];
    const opp = userTie.a?.isUser ? userTie.b : userTie.a;
    const uLeg1 = userTie.a?.isUser ? userTie.leg1A : userTie.leg1B;
    const oLeg1 = userTie.a?.isUser ? userTie.leg1B : userTie.leg1A;
    const leg2Stage = createTournamentStage({
      stageName: `Mundial · ${roundLabel} (Volta · Ida ${uLeg1}×${oLeg1})`,
      oppTeam: opp,
      competition: "WORLD",
      oppLevel: phase === "QF_LEG1" ? 9 : 10,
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
    const roundLabel = isQf ? "Quartas" : "Semifinal";
    const roundResults = [];
    const roundRatings = [...userCwcRatings];
    const roundTeams = [];

    arr.forEach((tie) => {
      if (tie.a?.isUser || tie.b?.isUser) {
        const uIsA = Boolean(tie.a?.isUser);
        tie.leg2A = uIsA ? st.userScore : st.oppScore;
        tie.leg2B = uIsA ? st.oppScore : st.userScore;
        tie.aggA = (tie.leg1A || 0) + tie.leg2A;
        tie.aggB = (tie.leg1B || 0) + tie.leg2B;
        if (st.penalties) tie.penText = `${st.penalties.userGoals}×${st.penalties.oppGoals}`;
        tie.winner = st.won ? (uIsA ? tie.a : tie.b) : (uIsA ? tie.b : tie.a);
        const oppT = uIsA ? tie.b : tie.a;
        roundRatings.push(...simulateCwcTeamRoundRatings(oppT, st.oppScore || 0, st.userScore || 0));
        roundTeams.push(oppT);
      } else {
        const simL2 = simulateStoryAiMatchScore(tie.b, tie.a, { isKnockout: true });
        tie.leg2A = simL2.scoreA;
        tie.leg2B = simL2.scoreH;
        tie.aggA = (tie.leg1A || 0) + tie.leg2A;
        tie.aggB = (tie.leg1B || 0) + tie.leg2B;
        if (tie.aggA === tie.aggB) {
          const tieWinProbA = 0.5 + Math.max(-0.12, Math.min(0.12, (-simL2.diff) * 0.015));
          tie.winner = Math.random() < tieWinProbA ? tie.a : tie.b;
          tie.penText = "Pên.";
        } else {
          tie.winner = tie.aggA > tie.aggB ? tie.a : tie.b;
        }
        roundRatings.push(...simulateCwcTeamRoundRatings(tie.a, tie.leg2A, tie.leg2B));
        roundRatings.push(...simulateCwcTeamRoundRatings(tie.b, tie.leg2B, tie.leg2A));
        roundTeams.push(tie.a, tie.b);
      }
      roundResults.push({
        homeId: tie.a?.id || "",
        homeName: tie.a?.name || "Clube",
        awayId: tie.b?.id || "",
        awayName: tie.b?.name || "Clube",
        scoreH: tie.leg2A || 0,
        scoreA: tie.leg2B || 0,
        involvesUser: Boolean(tie.a?.isUser || tie.b?.isUser)
      });
    });

    let koHighlights = buildCwcRoundHighlights(roundTeams);
    if (st.won) {
      const nextTeams = arr.map((x) => x?.winner).filter((tm) => tm && !tm.isUser);
      if (typeof evolveStoryLivingLeagueRivals === "function" && nextTeams.length > 0) {
        const evoH = evolveStoryLivingLeagueRivals({ teams: nextTeams }, isQf ? 10 : 11);
        if (evoH.length > 0) koHighlights = evoH;
      }
    }

    generateStoryInaNewsIssue(sr, {
      editionLabel: `Mundial · ${roundLabel} (Volta)`,
      roundResults,
      rivalHighlights: koHighlights,
      roundRatings,
      league: sr.league
    });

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
        oppLevel: Math.round(sfOpp?.players?.[0]?.level || 10),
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
        oppLevel: Math.round(fOpp?.players?.[0]?.level || 11),
        isStoryCwc: true,
        cwcPhase: "FINAL",
        allowDraw: false
      }));
    }
    return;
  }

  if (phase === "FINAL") {
    const f = cwc.bracket?.final;
    const oppRow = (f ? (f.a?.isUser ? f.b : f.a) : null) || st.oppTeam;
    if (f) {
      const uIsA = Boolean(f.a?.isUser);
      f.scoreA = uIsA ? st.userScore : st.oppScore;
      f.scoreB = uIsA ? st.oppScore : st.userScore;
      f.winner = st.won ? (uIsA ? f.a : f.b) : (uIsA ? f.b : f.a);
      cwc.bracket.champion = f.winner;
    }
    const roundResults = [{
      homeId: f?.a?.id || "story_user",
      homeName: f?.a?.name || userTeamDisp,
      awayId: f?.b?.id || oppRow?.id || "",
      awayName: f?.b?.name || oppRow?.name || "Finalista",
      scoreH: f ? (f.scoreA || 0) : (st.userScore || 0),
      scoreA: f ? (f.scoreB || 0) : (st.oppScore || 0),
      involvesUser: true
    }];
    const roundRatings = [
      ...userCwcRatings,
      ...simulateCwcTeamRoundRatings(oppRow, st.oppScore || 0, st.userScore || 0)
    ];
    generateStoryInaNewsIssue(sr, {
      editionLabel: "Mundial · Grande Final",
      roundResults,
      rivalHighlights: buildCwcRoundHighlights([oppRow]),
      roundRatings,
      league: sr.league
    });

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

  const takenKeys = getAllOccupiedStoryPlayerKeys(sr);
  const candMap = new Map();
  const pushCand = (p, sourceLabel, isScout = false) => {
    if (!p || (Number(p.ovr) || 0) < 80) return;
    const key = normalizeStoryPlayerKey(p);
    if (!key || takenKeys.has(key)) return;
    const prev = candMap.get(key);
    if (!prev || (Number(p.ovr) || 0) > (Number(prev.player?.ovr) || 0) || (isScout && !prev.player?._isGameScout)) {
      const playerCopy = isScout && !p._isGameScout ? { ...p, _isGameScout: true } : p;
      candMap.set(key, {
        player: playerCopy,
        role: playerCopy.pos || "MF",
        teamId: "free_agent",
        teamName: isScout || playerCopy._isGameScout ? "Scout Livre (Inazuma)" : (sourceLabel || "Agente Livre (Sem Clube)"),
        emblem: UI.campinhoBg || UI.ffLogo || ""
      });
    }
  };

  (typeof STORY_GAME_SCOUTS !== "undefined" ? STORY_GAME_SCOUTS : []).forEach((sc) => {
    pushCand(sc, "Scout Livre (Inazuma)", true);
  });

  (sr.freeAgentPool || []).forEach((fa) => {
    const p = idx.byId.get(String(fa.id)) || (typeof STORY_GAME_SCOUTS !== "undefined" ? STORY_GAME_SCOUTS.find((x) => String(x.id) === String(fa.id)) : null);
    if (p) pushCand(p, fa.sourceTeamName || "Agente Livre (Sem Clube)", Boolean(fa.isGameScout || p._isGameScout));
  });

  (DB.teams || []).forEach((tm) => {
    (tm?.players || []).forEach((p) => {
      pushCand(p, "Agente Livre (Sem Clube)", false);
    });
  });

  const hydrated = [...candMap.values()];
  if (hydrated.length >= 8) return hydrated;

  // Fallback seguro apenas se restarem pouquíssimos atletas 80+ livres
  (DB.teams || []).forEach((tm) => {
    (tm.players || []).forEach((p) => {
      const key = normalizeStoryPlayerKey(p);
      if (key && !takenKeys.has(key) && !candMap.has(key)) {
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

  const candKey = normalizeStoryPlayerKey(starRecruit.player);
  const alreadyOwned = candKey && [
    ...Object.values(state.squad || {}),
    ...sr.bench
  ].filter(Boolean).some((p) => normalizeStoryPlayerKey(p) === candKey);
  if (alreadyOwned) {
    prep.phase = "DONE";
    prep.recruitCandidate = null;
    prep.appliedMsg = `${starRecruit.player?.name || "O jogador"} já faz parte do seu elenco.`;
    if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
    renderAll();
    return;
  }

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
  let replacedPlayer = null;
  const maxBenchCap = typeof STORY_MAX_BENCH === "number" ? STORY_MAX_BENCH : 6;
  if (typeof replaceBenchIdx === "number" && replaceBenchIdx >= 0 && replaceBenchIdx < sr.bench.length) {
    replacedPlayer = sr.bench[replaceBenchIdx] || null;
    replacedName = replacedPlayer?.name || "reserva";
    sr.bench[replaceBenchIdx] = newP;
  } else if (sr.bench.length < maxBenchCap) {
    sr.bench.push(newP);
  } else {
    const lastIdx = maxBenchCap - 1;
    replacedPlayer = sr.bench[lastIdx] || null;
    replacedName = replacedPlayer?.name || "reserva";
    sr.bench[lastIdx] = newP;
  }

  const rKey = normalizeStoryPlayerKey(newP);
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
  if (replacedPlayer && typeof registerStoryFormerPlayer === "function") {
    registerStoryFormerPlayer(replacedPlayer, { reason: "BENCH_CUT", replacedByName: newP.name, role: replacedPlayer.pos || targetRole }, sr);
  }
  if (Array.isArray(sr.freeAgentPool)) {
    sr.freeAgentPool = sr.freeAgentPool.filter(
      (fa) => String(fa.id) !== String(starRecruit.player?.id) && (!rKey || fa.key !== rKey)
    );
  }

  const newPwr = calcIndividualPlayerPower(newP, targetRole, recruitLvl);
  const newAttrAvg = getPlayerAttrAvg(newP, targetRole);
  if (typeof finalizeBetaMarketTargetAfterRecruitOffer === "function") {
    finalizeBetaMarketTargetAfterRecruitOffer(starRecruit, true);
  }
  prep.phase = "DONE";
  prep.recruitCandidate = null;
  prep.appliedMsg = replacedName
    ? `⭐ CONTRATAÇÃO PARA O BANCO! ${newP.name} (OVR ${newP.ovr} • Status ${newAttrAvg}) assumiu a vaga de ${replacedName} (${sr.bench.length}/${maxBenchCap})!`
    : `⭐ CONTRATAÇÃO PARA O BANCO! O agente livre ${newP.name} (OVR ${newP.ovr} • Status ${newAttrAvg}) fechou contrato e ocupa a vaga ${sr.bench.length}/${maxBenchCap} do banco!`;
  if (t.prepBonuses?.log) t.prepBonuses.log.push(`Banco 5x5: ${newP.name} (${sr.bench.length}/${maxBenchCap})`);
  if (typeof applyInitialRecruitSquadBond === "function") applyInitialRecruitSquadBond(newP, t);
  if (typeof spawnRosterChangeInaZapChats === "function") {
    spawnRosterChangeInaZapChats(t, {
      joinedPlayer: newP,
      joinedRole: targetRole,
      joinedToBench: true,
      departedPlayer: replacedPlayer,
      departedRole: replacedPlayer?.pos || targetRole,
      fromTeamName: starRecruit.teamName || "Peneira 5×5"
    });
  }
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
  state.swapSlotId = null;
  state.swapBenchIdx = null;
  if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
  return true;
}

function buildStoryBenchSectionHTML() {
  if (typeof isStoryMode !== "function" || !isStoryMode() || !state.storyRun) return "";
  const bench = Array.isArray(state.storyRun.bench) ? state.storyRun.bench : [];
  const maxBenchCap = typeof STORY_MAX_BENCH === "number" ? STORY_MAX_BENCH : 6;
  const slotsCards = [];
  for (let i = 0; i < maxBenchCap; i++) {
    const bp = bench[i];
    if (!bp) {
      slotsCards.push(`
        <div class="story-bench-card is-empty">
          <div class="story-bench-empty-idx">VAGA ${i + 1}/${maxBenchCap}</div>
          <span>Vaga livre</span>
        </div>
      `);
    } else {
      const pLvl = typeof getPlayerLevel === "function" ? getPlayerLevel(bp) : 1;
      const isSelected = state.swapBenchIdx === i;
      const moveName = typeof getPrimaryMoveForRole === "function" ? getPrimaryMoveForRole(bp, bp.pos || "MF") : (bp.hissatsu || "");
      const cond = typeof getPlayerCondition === "function" ? getPlayerCondition(bp) : 100;
      const condColor = cond >= 70 ? "#4ade80" : cond >= 45 ? "#facc15" : "#ef4444";
      const injTag = bp.injury && Number(bp.injury.gamesLeft) > 0 ? ` · 🏥 DM (${bp.injury.gamesLeft}J)` : "";
      slotsCards.push(`
        <button type="button" class="story-bench-card ${isSelected ? "is-swap-selected" : ""} ${injTag ? "is-injured" : ""}" data-story-bench-idx="${i}">
          <img class="story-bench-avatar" src="${getPlayerFormSprite(bp, bp.pos || "MF")}" alt="${escapeHtml(bp.name)}" />
          <div class="story-bench-info">
            <div class="story-bench-name">${posIconHTML(bp.pos || "MF", true)} <span>${escapeHtml(bp.name)}</span></div>
            <div class="story-bench-meta">OVR ${typeof getEffectiveOvr === "function" ? getEffectiveOvr(bp, bp.pos || "MF") : bp.ovr} • <span style="color:${condColor}; font-weight:900;">⚡${cond}%</span>${bp.keshin ? ` • ${escapeHtml(bp.keshin.name)}` : ""}${injTag}</div>
            ${moveName ? `<div class="story-bench-move">${escapeHtml(moveName)}</div>` : ""}
          </div>
        </button>
      `);
    }
  }
  return `
    <div class="story-bench-section" id="story-bench-section">
      <div class="story-bench-head">
        <span>Banco de Reservas (${bench.length}/${maxBenchCap})</span>
        <small>${bench.length > 0 ? "Clique em um reserva e depois em um titular acima para trocar" : `Vença desafios 5x5 no Campinho para preencher suas ${maxBenchCap} vagas`}</small>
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
  const maxBenchCap = typeof STORY_MAX_BENCH === "number" ? STORY_MAX_BENCH : 6;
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
          <span>Banco (${benchCount}/${maxBenchCap})</span>
        </button>
      </div>
    </div>
  `;
}

function ensureStoryInaNewsStyles() {
  if (typeof document === "undefined" || !document.head) return;
  const oldEl = document.getElementById("story-inanews-v2-styles");
  if (oldEl) oldEl.remove();
  if (document.getElementById("story-inanews-v3-styles")) return;
  const styleEl = document.createElement("style");
  styleEl.id = "story-inanews-v3-styles";
  styleEl.textContent = `
    .game-tab-panel.is-news-panel {
      padding: 0 !important;
      background: transparent !important;
      border: 0 !important;
      box-shadow: none !important;
    }
    .inanews-v2-shell {
      display: flex;
      flex-direction: column;
      gap: 0;
      border-radius: 3px;
      overflow: hidden;
      background: linear-gradient(180deg, #091636 0%, #050c1f 100%);
      border: 2px solid #2b4c8c;
      box-shadow: 0 6px 0 #020612, 0 18px 34px rgba(2, 6, 23, 0.58);
    }
    /* Unified single-bar masthead with dropdown edition selector */
    .inanews-v2-masthead {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
      padding: 12px 16px;
      background:
        repeating-linear-gradient(
          -32deg,
          rgba(56, 189, 248, 0.06) 0px,
          rgba(56, 189, 248, 0.06) 14px,
          transparent 14px,
          transparent 28px
        ),
        linear-gradient(135deg, #0e255a 0%, #081533 100%);
      border-top: 4px solid #facc15;
      border-bottom: 2px solid #1e3a8a;
    }
    .inanews-v2-brand-left {
      display: flex;
      align-items: center;
      gap: 10px;
      min-width: 0;
    }
    .inanews-v2-brand-ico {
      width: 30px;
      height: 30px;
      object-fit: contain;
      flex-shrink: 0;
      filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.65));
    }
    .inanews-v2-brand-title {
      font-size: 1rem;
      font-weight: 900;
      font-style: italic;
      letter-spacing: 0.06em;
      color: #fde047;
      line-height: 1.05;
      text-shadow: 0 2px 0 #020612;
    }
    .inanews-v2-brand-sub {
      font-size: 0.62rem;
      font-weight: 800;
      color: #93c5fd;
      text-transform: uppercase;
      letter-spacing: 0.08em;
    }
    .inanews-ed-controls {
      display: flex;
      align-items: center;
      gap: 5px;
      max-width: 100%;
    }
    .inanews-ed-select-wrap {
      position: relative;
      display: flex;
      align-items: center;
      min-width: 0;
    }
    .inanews-ed-select {
      appearance: none;
      -webkit-appearance: none;
      height: 32px;
      padding: 0 28px 0 11px;
      min-width: 185px;
      max-width: 260px;
      border-radius: 2px;
      border: 1.5px solid #38bdf8;
      background: #061029;
      color: #f8fafc;
      font-size: 0.72rem;
      font-weight: 900;
      font-style: italic;
      letter-spacing: 0.02em;
      cursor: pointer;
      outline: none;
      box-shadow: 0 2px 0 #020612;
    }
    .inanews-ed-select:focus,
    .inanews-ed-select:hover {
      border-color: #fde047;
      color: #ffffff;
    }
    .inanews-ed-select option {
      background: #071330;
      color: #f8fafc;
      font-style: normal;
      font-weight: 700;
    }
    .inanews-ed-caret {
      position: absolute;
      right: 9px;
      pointer-events: none;
      color: #facc15;
      font-size: 0.7rem;
      line-height: 1;
    }
    .inanews-ed-step {
      width: 30px;
      height: 32px;
      display: grid;
      place-items: center;
      border-radius: 2px;
      border: 1.5px solid rgba(56, 189, 248, 0.5);
      background: #0b1c44;
      color: #bae6fd;
      font-size: 0.92rem;
      font-weight: 900;
      line-height: 1;
      cursor: pointer;
      box-shadow: 0 2px 0 #020612;
      transition: border-color 0.12s ease, background 0.12s ease, color 0.12s ease;
    }
    .inanews-ed-step:hover:not(:disabled) {
      border-color: #fde047;
      background: #143272;
      color: #fff;
    }
    .inanews-ed-step:disabled {
      opacity: 0.35;
      cursor: default;
    }

    /* Main editorial flow — ZERO nested box soup */
    .inanews-v2-card {
      display: flex;
      flex-direction: column;
      gap: 0;
      padding: 0;
      background: transparent;
      border: 0;
    }
    .inanews-sec {
      padding: 15px 18px;
      border-bottom: 1px solid rgba(56, 189, 248, 0.16);
    }
    .inanews-sec:last-child {
      border-bottom: 0;
    }
    .inanews-sec.is-hero-head {
      display: flex;
      flex-direction: column;
      gap: 6px;
      background: linear-gradient(180deg, rgba(16, 38, 88, 0.42) 0%, transparent 100%);
    }
    .inanews-v2-head-badge {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }
    .inanews-v2-ed-tag {
      display: inline-flex;
      align-items: center;
      font-size: 0.66rem;
      font-weight: 900;
      font-style: italic;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #38bdf8;
    }
    .inanews-latest-tag {
      display: inline-flex;
      align-items: center;
      padding: 1px 8px;
      border-radius: 1px;
      transform: skewX(-10deg);
      background: #facc15;
      color: #170e02;
      font-size: 0.56rem;
      font-weight: 900;
      font-style: italic;
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }
    .inanews-v2-headline {
      margin: 2px 0 0;
      font-size: 1.24rem;
      font-weight: 900;
      font-style: italic;
      color: #ffffff;
      line-height: 1.2;
      text-shadow: 0 2px 0 #020612;
    }
    .inanews-v2-subhead {
      margin: 0;
      font-size: 0.8rem;
      font-weight: 600;
      color: #cbd5e1;
      line-height: 1.4;
    }
    .inanews-v2-section-title {
      display: flex;
      align-items: center;
      gap: 7px;
      margin-bottom: 10px;
      padding-left: 9px;
      border-left: 3px solid #facc15;
      font-size: 0.72rem;
      font-weight: 900;
      font-style: italic;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #fde047;
    }
    .inanews-v2-section-title img {
      width: auto;
      max-width: 22px;
      height: 15px;
      object-fit: contain;
    }

    /* Full-bleed broadcast scoreboard band */
    .inanews-v2-hero-match {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
      align-items: center;
      gap: 14px;
      padding: 16px 20px;
      background:
        repeating-linear-gradient(
          -30deg,
          rgba(255, 255, 255, 0.025) 0px,
          rgba(255, 255, 255, 0.025) 14px,
          transparent 14px,
          transparent 28px
        ),
        linear-gradient(90deg, rgba(14, 72, 148, 0.55) 0%, rgba(7, 17, 42, 0.92) 48%, rgba(122, 20, 48, 0.52) 100%);
      border-top: 2px solid rgba(250, 204, 21, 0.55);
      border-bottom: 2px solid rgba(250, 204, 21, 0.55);
    }
    .inanews-v2-hero-match.is-user {
      background:
        repeating-linear-gradient(
          -30deg,
          rgba(34, 197, 94, 0.05) 0px,
          rgba(34, 197, 94, 0.05) 14px,
          transparent 14px,
          transparent 28px
        ),
        linear-gradient(90deg, rgba(16, 108, 72, 0.45) 0%, rgba(6, 19, 36, 0.94) 50%, rgba(14, 62, 128, 0.42) 100%);
      border-top-color: #4ade80;
      border-bottom-color: #4ade80;
    }
    .inanews-v2-hm-side {
      display: flex;
      align-items: center;
      gap: 10px;
      min-width: 0;
    }
    .inanews-v2-hm-side.is-away {
      justify-content: flex-end;
      text-align: right;
    }
    .inanews-v2-hm-crest {
      width: 46px;
      height: 46px;
      object-fit: contain;
      flex-shrink: 0;
      filter: drop-shadow(0 3px 6px rgba(0, 0, 0, 0.65));
    }
    .inanews-v2-hm-name {
      font-size: 0.94rem;
      font-weight: 900;
      font-style: italic;
      color: #ffffff;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      text-shadow: 0 2px 0 #020612;
    }
    .inanews-v2-hm-center {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      flex-shrink: 0;
    }
    .inanews-v2-hm-tag {
      font-size: 0.56rem;
      font-weight: 900;
      font-style: italic;
      text-transform: uppercase;
      color: #fde047;
      letter-spacing: 0.1em;
    }
    .inanews-v2-hm-score {
      padding: 4px 16px;
      border-radius: 2px;
      transform: skewX(-10deg);
      background: linear-gradient(180deg, #0b1b42 0%, #030818 100%);
      border: 2px solid #facc15;
      box-shadow: 0 3px 0 #020612;
      font-size: 1.32rem;
      font-weight: 900;
      font-style: italic;
      color: #ffffff;
      letter-spacing: 0.08em;
      font-variant-numeric: tabular-nums;
      line-height: 1.1;
    }
    .inanews-v2-hm-score span {
      display: inline-block;
      transform: skewX(10deg);
    }

    /* Clean borderless ticker rows for round scores */
    .inanews-v2-scores-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      column-gap: 18px;
      row-gap: 0;
    }
    .inanews-v2-score-row {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
      align-items: center;
      gap: 8px;
      padding: 7px 8px;
      border-bottom: 1px solid rgba(148, 163, 184, 0.14);
      font-size: 0.74rem;
      font-weight: 800;
      color: #e2e8f0;
    }
    .inanews-v2-score-row.is-user {
      background: linear-gradient(90deg, rgba(22, 101, 52, 0.36) 0%, rgba(22, 101, 52, 0.14) 100%);
      border-left: 3px solid #4ade80;
      padding-left: 8px;
    }
    .inanews-v2-sr-team {
      display: flex;
      align-items: center;
      gap: 6px;
      min-width: 0;
    }
    .inanews-v2-sr-team.is-away {
      justify-content: flex-end;
      text-align: right;
    }
    .inanews-v2-sr-team span {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .inanews-v2-sr-crest {
      width: 19px;
      height: 19px;
      object-fit: contain;
      flex-shrink: 0;
    }
    .inanews-v2-sr-val {
      font-weight: 900;
      font-style: italic;
      font-size: 0.78rem;
      color: #fde047;
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
      min-width: 38px;
      text-align: center;
    }

    /* Elevated Spotlight banner — single sharp focal band */
    .inanews-v2-spotlight {
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 12px 14px;
      background:
        repeating-linear-gradient(
          -32deg,
          rgba(250, 204, 21, 0.06) 0px,
          rgba(250, 204, 21, 0.06) 12px,
          transparent 12px,
          transparent 24px
        ),
        linear-gradient(90deg, rgba(30, 58, 138, 0.55) 0%, rgba(12, 22, 50, 0.25) 100%);
      border-left: 4px solid #facc15;
    }
    .inanews-v2-spot-avatar-wrap {
      position: relative;
      width: 64px;
      height: 64px;
      flex-shrink: 0;
      transform: skewX(-6deg);
      overflow: hidden;
      background: linear-gradient(180deg, #1d4ed8 0%, #091533 100%);
      border: 2px solid #facc15;
      box-shadow: 0 3px 0 #020612;
    }
    .inanews-v2-spot-avatar {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center top;
      transform: skewX(6deg) scale(1.06);
      display: block;
    }
    .inanews-v2-spot-body {
      min-width: 0;
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 3px;
    }
    .inanews-v2-spot-kicker {
      font-size: 0.6rem;
      font-weight: 900;
      font-style: italic;
      text-transform: uppercase;
      color: #fde047;
      letter-spacing: 0.09em;
    }
    .inanews-v2-spot-name {
      display: flex;
      align-items: center;
      gap: 7px;
      font-size: 1.06rem;
      font-weight: 900;
      font-style: italic;
      color: #fff;
      flex-wrap: wrap;
      text-shadow: 0 2px 0 #020612;
    }
    .inanews-v2-spot-club {
      display: flex;
      align-items: center;
      gap: 7px;
      font-size: 0.74rem;
      color: #bae6fd;
      font-weight: 800;
      flex-wrap: wrap;
    }
    .inanews-v2-spot-club img {
      width: 17px;
      height: 17px;
      object-fit: contain;
    }
    .inanews-v2-spot-stat {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      color: #fef08a;
      font-size: 0.72rem;
      font-weight: 800;
    }
    .inanews-v2-spot-stat img {
      width: 13px;
      height: 13px;
      object-fit: contain;
    }
    .inanews-v2-spot-grade {
      flex-shrink: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-width: 72px;
      padding: 6px 12px;
      transform: skewX(-8deg);
      border-radius: 2px;
      background: linear-gradient(180deg, rgba(250, 204, 21, 0.2) 0%, rgba(161, 98, 7, 0.28) 100%);
      border-left: 3px solid #facc15;
    }
    .inanews-v2-spot-grade > * {
      transform: skewX(8deg);
    }
    .inanews-v2-spot-grade small {
      font-size: 0.54rem;
      font-weight: 900;
      font-style: italic;
      letter-spacing: 0.12em;
      color: #fde047;
      text-transform: uppercase;
      line-height: 1;
    }
    .inanews-v2-spot-grade strong {
      font-size: 1.4rem;
      font-weight: 900;
      font-style: italic;
      color: #ffffff;
      line-height: 1.08;
      font-variant-numeric: tabular-nums;
      text-shadow: 0 2px 0 #020612;
    }

    /* Clean borderless radar list separated by single hairlines */
    .inanews-v2-radar-list {
      display: flex;
      flex-direction: column;
      gap: 0;
    }
    .inanews-v2-radar-row {
      display: flex;
      align-items: center;
      gap: 9px;
      padding: 8px 2px;
      border-bottom: 1px solid rgba(148, 163, 184, 0.14);
      font-size: 0.76rem;
      color: #e2e8f0;
    }
    .inanews-v2-radar-row:last-child {
      border-bottom: 0;
      padding-bottom: 2px;
    }
    .inanews-v2-radar-tag {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 76px;
      gap: 4px;
      padding: 2px 7px;
      border-radius: 1px;
      transform: skewX(-10deg);
      font-size: 0.58rem;
      font-weight: 900;
      font-style: italic;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      flex-shrink: 0;
      background: #1d4ed8;
      color: #e0f2fe;
    }
    .inanews-v2-radar-tag > * {
      transform: skewX(10deg);
    }
    .inanews-v2-radar-tag.is-keshin {
      background: #b45309;
      color: #fef08a;
    }
    .inanews-v2-radar-tag.is-evo {
      background: #15803d;
      color: #dcfce7;
    }
    .inanews-v2-radar-tag.is-transfer {
      background: #0369a1;
      color: #e0f2fe;
    }
    .inanews-v2-radar-tag img {
      width: 12px;
      height: 12px;
      object-fit: contain;
    }
    .inanews-v2-radar-crest {
      width: 19px;
      height: 19px;
      object-fit: contain;
      flex-shrink: 0;
    }
    .inanews-v2-radar-avatar {
      width: 26px;
      height: 26px;
      border-radius: 2px;
      object-fit: cover;
      object-position: top center;
      flex-shrink: 0;
      background: rgba(15, 23, 42, 0.85);
    }

    @media (max-width: 640px) {
      .inanews-v2-masthead {
        padding: 11px 12px;
      }
      .inanews-ed-controls {
        width: 100%;
      }
      .inanews-ed-select-wrap {
        flex: 1;
      }
      .inanews-ed-select {
        width: 100%;
        max-width: none;
        min-width: 0;
      }
      .inanews-sec {
        padding: 13px 12px;
      }
      .inanews-v2-scores-grid {
        grid-template-columns: 1fr;
      }
      .inanews-v2-hero-match {
        padding: 13px 10px;
        gap: 8px;
      }
      .inanews-v2-hm-side,
      .inanews-v2-hm-side.is-away {
        flex-direction: column;
        justify-content: center;
        text-align: center;
        gap: 5px;
      }
      .inanews-v2-hm-side.is-away .inanews-v2-hm-crest {
        order: -1;
      }
      .inanews-v2-hm-crest {
        width: 36px;
        height: 36px;
      }
      .inanews-v2-hm-name {
        font-size: 0.74rem;
        white-space: normal;
        line-height: 1.15;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
      }
      .inanews-v2-hm-score {
        font-size: 1.08rem;
        padding: 3px 11px;
      }
      .inanews-v2-spot-grade {
        min-width: 58px;
        padding: 5px 8px;
      }
      .inanews-v2-spot-grade strong {
        font-size: 1.15rem;
      }
    }
  `;
  document.head.appendChild(styleEl);
}

function getAllStoryClubsList(sr) {
  const list = [];
  if (Array.isArray(sr?.league?.teams)) list.push(...sr.league.teams);
  if (Array.isArray(sr?.preseason?.friendlyClubs)) list.push(...sr.preseason.friendlyClubs);
  if (sr?.cwc?.playInOpp) list.push(sr.cwc.playInOpp);
  (sr?.cwc?.groups || []).forEach((g) => {
    if (Array.isArray(g?.teams)) list.push(...g.teams);
  });
  const br = sr?.cwc?.bracket;
  if (br) {
    (br.qf || []).forEach((x) => { if (x?.a) list.push(x.a); if (x?.b) list.push(x.b); });
    (br.sf || []).forEach((x) => { if (x?.a) list.push(x.a); if (x?.b) list.push(x.b); });
    if (br.final?.a) list.push(br.final.a);
    if (br.final?.b) list.push(br.final.b);
  }
  return list.filter(Boolean);
}

function resolveStoryClubCrest(teamId, teamName, sr) {
  const userName = typeof getActiveTeamName === "function" ? getActiveTeamName() : "Dream Team";
  if (teamId === "story_user" || (teamName && teamName === userName)) {
    return (typeof getActiveUserEmblem === "function" ? getActiveUserEmblem() : "") || UI.raimonEmblem || UI.ffLogo || "";
  }
  const clubs = getAllStoryClubsList(sr);
  const byId = teamId ? clubs.find((tm) => String(tm.id) === String(teamId)) : null;
  const byName = !byId && teamName ? clubs.find((tm) => String(tm.name || "").trim().toLowerCase() === String(teamName).trim().toLowerCase()) : null;
  const hit = byId || byName;
  if (hit) {
    if (hit.emblem) return hit.emblem;
    if (hit.sourceTeamId && typeof findTeamById === "function") {
      const src = findTeamById(hit.sourceTeamId);
      if (src?.emblem) return src.emblem;
    }
  }
  if (teamId && typeof findTeamById === "function") {
    const stripped = String(teamId).replace(/^(story_|cwc_)/, "");
    const src = findTeamById(stripped) || findTeamById(teamId);
    if (src?.emblem) return src.emblem;
  }
  if (teamName && Array.isArray(DB?.teams)) {
    const dbHit = DB.teams.find((tm) => tm && tm.name === teamName);
    if (dbHit?.emblem) return dbHit.emblem;
  }
  return UI.ffLogo || UI.raimonEmblem || "";
}

function resolveStoryPlayerPortrait(playerId, playerName, role, sr, playerIdx) {
  const pid = playerId ? String(playerId) : "";
  const pNorm = String(playerName || "").trim().toLowerCase();
  const squadAndBench = [
    ...Object.values(state.squad || {}),
    ...(Array.isArray(sr?.bench) ? sr.bench : [])
  ].filter(Boolean);
  let found = squadAndBench.find((p) => (pid && String(p.id) === pid) || (pNorm && String(p.name || "").trim().toLowerCase() === pNorm));
  if (!found) {
    const clubs = getAllStoryClubsList(sr);
    for (const tm of clubs) {
      if (!Array.isArray(tm?.players)) continue;
      found = tm.players.find((p) => p && ((pid && String(p.id) === pid) || (pNorm && String(p.name || "").trim().toLowerCase() === pNorm)));
      if (found) break;
    }
  }
  if (!found && playerIdx?.byId && pid) {
    found = playerIdx.byId.get(pid) || null;
  }
  if (!found && playerIdx?.byName && pNorm) {
    found = playerIdx.byName.get(pNorm) || null;
  }
  if (!found && typeof STORY_GAME_SCOUTS !== "undefined") {
    found = STORY_GAME_SCOUTS.find((sc) => (pid && String(sc.id) === pid) || (pNorm && String(sc.name || "").trim().toLowerCase() === pNorm)) || null;
  }
  if (found) {
    return typeof getPlayerFormSprite === "function" ? getPlayerFormSprite(found, role || found.pos || "MF") : (found.sprite || found.spriteUrl || "");
  }
  return UI.captain || UI.ffLogo || "";
}

function parseStoryScoreEntry(entry, sr) {
  const userName = typeof getActiveTeamName === "function" ? getActiveTeamName() : "Dream Team";
  if (entry && typeof entry === "object") {
    const invUser = Boolean(entry.involvesUser || entry.homeId === "story_user" || entry.awayId === "story_user" || entry.homeName === userName || entry.awayName === userName);
    return {
      homeId: entry.homeId || "",
      homeName: entry.homeName || "Clube",
      awayId: entry.awayId || "",
      awayName: entry.awayName || "Clube",
      scoreH: Number(entry.scoreH) || 0,
      scoreA: Number(entry.scoreA) || 0,
      involvesUser: invUser
    };
  }
  const str = String(entry || "").trim();
  const m = str.match(/^(.+?)\s+(\d+)\s*[×xX-]\s*(\d+)\s+(.+?)$/);
  if (m) {
    const hN = m[1].trim();
    const aN = m[4].trim();
    return {
      homeId: "",
      homeName: hN,
      awayId: "",
      awayName: aN,
      scoreH: Number(m[2]) || 0,
      scoreA: Number(m[3]) || 0,
      involvesUser: hN === userName || aN === userName
    };
  }
  return { rawText: str };
}

function buildStoryNewsModalBodyHTML(sr) {
  ensureStoryInaNewsStyles();
  const issues = Array.isArray(sr?.newsIssues) ? sr.newsIssues : [];
  if (issues.length === 0) {
    return `<div class="story-empty-stats">Nenhuma edição publicada ainda. Jogue ou avance um dia para receber as notícias da Liga!</div>`;
  }
  const activeIdx = Math.max(0, Math.min(issues.length - 1, Number(sr?.activeNewsIdx) || 0));
  sr.activeNewsIdx = activeIdx;
  const iss = issues[activeIdx] || issues[0];
  const playerIdx = typeof buildPlayerLookupIndex === "function" ? buildPlayerLookupIndex() : null;

  const mastIco = UI.manualInazuma || UI.ieLogo || UI.ffLogo || "";
  const editionOptionsHTML = issues.map((ed, idx) => {
    const rawEd = String(ed?.edition || `Edição ${idx + 1}`);
    const label = rawEd.replace("Edição Especial · ", "");
    const suffix = idx === 0 ? " (Atual)" : "";
    return `<option value="${idx}" ${idx === activeIdx ? "selected" : ""}>#${issues.length - idx} · ${escapeHtml(label)}${suffix}</option>`;
  }).join("");
  const edControlsHTML = issues.length > 1
    ? `
      <div class="inanews-ed-controls">
        <button type="button" class="inanews-ed-step" data-news-issue-idx="${Math.min(issues.length - 1, activeIdx + 1)}" ${activeIdx >= issues.length - 1 ? "disabled" : ""} title="Edição anterior" aria-label="Edição anterior">‹</button>
        <div class="inanews-ed-select-wrap">
          <select class="inanews-ed-select" data-news-issue-select="1" aria-label="Selecionar edição do InaNews">
            ${editionOptionsHTML}
          </select>
          <span class="inanews-ed-caret" aria-hidden="true">▾</span>
        </div>
        <button type="button" class="inanews-ed-step" data-news-issue-idx="${Math.max(0, activeIdx - 1)}" ${activeIdx <= 0 ? "disabled" : ""} title="Edição mais recente" aria-label="Edição mais recente">›</button>
      </div>
    `
    : "";

  const parsedScores = (Array.isArray(iss.scores) ? iss.scores : []).map((s) => parseStoryScoreEntry(s, sr));
  const featRaw = iss.featuredMatch ? parseStoryScoreEntry(iss.featuredMatch, sr) : (parsedScores.find((s) => !s.rawText && s.involvesUser) || parsedScores.find((s) => !s.rawText) || null);
  const featuredHTML = featRaw && !featRaw.rawText ? (() => {
    const hCrest = resolveStoryClubCrest(featRaw.homeId, featRaw.homeName, sr);
    const aCrest = resolveStoryClubCrest(featRaw.awayId, featRaw.awayName, sr);
    const oppRivId = featRaw.homeId === "story_user" ? featRaw.awayId : featRaw.awayId === "story_user" ? featRaw.homeId : null;
    const featRiv = oppRivId && typeof getStoryRivalryInfo === "function" ? getStoryRivalryInfo(oppRivId, sr) : null;
    const featRivPill = featRiv && featRiv.heat >= 25
      ? `<span class="story-rivalry-badge ${featRiv.heat >= 45 ? "is-hot" : ""}">Rixa ${featRiv.heat}/100</span>`
      : "";
    return `
      <div class="inanews-v2-hero-match ${featRaw.involvesUser ? "is-user" : ""}">
        <div class="inanews-v2-hm-side">
          ${hCrest ? `<img class="inanews-v2-hm-crest" src="${hCrest}" alt="" />` : ""}
          <span class="inanews-v2-hm-name">${escapeHtml(featRaw.homeName)}</span>
        </div>
        <div class="inanews-v2-hm-center">
          <span class="inanews-v2-hm-tag">${featRaw.involvesUser ? "SEU CONFRONTO" : "PLACAR EM DESTAQUE"}</span>
          <div class="inanews-v2-hm-score"><span>${featRaw.scoreH} × ${featRaw.scoreA}</span></div>
          ${featRivPill}
        </div>
        <div class="inanews-v2-hm-side is-away">
          <span class="inanews-v2-hm-name">${escapeHtml(featRaw.awayName)}</span>
          ${aCrest ? `<img class="inanews-v2-hm-crest" src="${aCrest}" alt="" />` : ""}
        </div>
      </div>
    `;
  })() : "";

  const scoresHTML = parsedScores.length > 0 ? `
    <div class="inanews-sec">
      <div class="inanews-v2-section-title">
        ${UI.ffLogo ? `<img src="${UI.ffLogo}" alt="" />` : ""}
        <span>Resultados da Rodada</span>
      </div>
      <div class="inanews-v2-scores-grid">
        ${parsedScores.map((s) => {
          if (s.rawText) {
            return `<div class="inanews-v2-score-row"><span>${escapeHtml(s.rawText)}</span></div>`;
          }
          const hC = resolveStoryClubCrest(s.homeId, s.homeName, sr);
          const aC = resolveStoryClubCrest(s.awayId, s.awayName, sr);
          return `
            <div class="inanews-v2-score-row ${s.involvesUser ? "is-user" : ""}">
              <div class="inanews-v2-sr-team">
                ${hC ? `<img class="inanews-v2-sr-crest" src="${hC}" alt="" />` : ""}
                <span>${escapeHtml(s.homeName)}</span>
              </div>
              <span class="inanews-v2-sr-val">${s.scoreH} × ${s.scoreA}</span>
              <div class="inanews-v2-sr-team is-away">
                <span>${escapeHtml(s.awayName)}</span>
                ${aC ? `<img class="inanews-v2-sr-crest" src="${aC}" alt="" />` : ""}
              </div>
            </div>
          `;
        }).join("")}
      </div>
    </div>
  ` : "";

  const spotObj = iss.spotlight || (Array.isArray(iss.bestXI) && iss.bestXI.length > 0
    ? (() => {
        const topBx = iss.bestXI.slice().sort((a, b) => (b.rating || 6) - (a.rating || 6))[0];
        return topBx ? {
          label: "Craque da Rodada",
          playerId: topBx.id || "",
          name: topBx.name,
          role: topBx.role || "MF",
          teamId: topBx.teamId || (topBx.isUser ? "story_user" : ""),
          teamName: topBx.teamName || (topBx.isUser ? (typeof getActiveTeamName === "function" ? getActiveTeamName() : "Dream Team") : "Clube"),
          statText: "Maior Nota da Edição",
          rating: topBx.rating
        } : null;
      })()
    : null);

  const spotlightHTML = spotObj ? (() => {
    const spr = resolveStoryPlayerPortrait(spotObj.playerId, spotObj.name, spotObj.role, sr, playerIdx);
    const crest = resolveStoryClubCrest(spotObj.teamId, spotObj.teamName, sr);
    const ico = UI.iconSpecialTrainVR || UI.captain || "";
    return `
      <div class="inanews-sec">
        <div class="inanews-v2-section-title">
          ${UI.captain ? `<img src="${UI.captain}" alt="" />` : ""}
          <span>Destaque da Semana</span>
        </div>
        <div class="inanews-v2-spotlight">
          ${spr ? `<div class="inanews-v2-spot-avatar-wrap"><img class="inanews-v2-spot-avatar" src="${spr}" alt="${escapeHtmlAttr(spotObj.name)}" /></div>` : ""}
          <div class="inanews-v2-spot-body">
            <span class="inanews-v2-spot-kicker">${escapeHtml(spotObj.label || "Destaque")}</span>
            <div class="inanews-v2-spot-name">
              ${posIconHTML(spotObj.role || "MF", true)}
              <span>${escapeHtml(spotObj.name)}</span>
            </div>
            <div class="inanews-v2-spot-club">
              ${crest ? `<img src="${crest}" alt="" />` : ""}
              <span>${escapeHtml(spotObj.teamName || "Clube")}</span>
              ${spotObj.statText ? `<span class="inanews-v2-spot-stat">${ico ? `<img src="${ico}" alt="" />` : ""}<span>${escapeHtml(spotObj.statText)}</span></span>` : ""}
            </div>
          </div>
          ${spotObj.rating !== null && spotObj.rating !== undefined ? `
            <div class="inanews-v2-spot-grade" aria-label="Nota ${Number(spotObj.rating).toFixed(1)}">
              <small>NOTA</small>
              <strong>${Number(spotObj.rating).toFixed(1)}</strong>
            </div>
          ` : ""}
        </div>
      </div>
    `;
  })() : "";

  const radarHTML = Array.isArray(iss.radar) && iss.radar.length > 0 ? `
    <div class="inanews-sec">
      <div class="inanews-v2-section-title">
        ${UI.manualSkill ? `<img src="${UI.manualSkill}" alt="" />` : ""}
        <span>Radar &amp; Mercado da Liga Viva</span>
      </div>
      <div class="inanews-v2-radar-list">
        ${iss.radar.map((r) => {
          const kind = r.kind || (String(r.detail || "").includes("Incorpora") ? "KESHIN" : String(r.detail || "").includes("evoluiu") ? "EVO" : String(r.detail || "").includes("assinou") ? "TRANSFER" : "CONTENDER");
          const badgeCls = kind === "KESHIN" ? "is-keshin" : kind === "EVO" ? "is-evo" : kind === "TRANSFER" ? "is-transfer" : "";
          const badgeIco = kind === "KESHIN"
            ? ((r.keshinIconKey && UI[r.keshinIconKey]) || UI.keshinIcon || "")
            : kind === "EVO"
            ? (UI.manualSkill || UI.iconSpecialTrainVR || "")
            : kind === "TRANSFER"
            ? (UI.iconBattleVR || UI.captain || UI.ffLogo || "")
            : (UI.captain || UI.ffLogo || "");
          const badgeLbl = kind === "KESHIN" ? "INCORP." : kind === "EVO" ? "EVO" : kind === "TRANSFER" ? "MERCADO" : "DESTAQUE";
          const cCrest = resolveStoryClubCrest(r.clubId, r.clubName, sr);
          const pSpr = kind === "TRANSFER"
            ? (r.playerSprite || resolveStoryPlayerPortrait(r.playerId, r.playerName, r.role, sr, playerIdx))
            : "";
          return `
            <div class="inanews-v2-radar-row">
              <span class="inanews-v2-radar-tag ${badgeCls}">
                ${badgeIco ? `<img src="${badgeIco}" alt="" />` : ""}
                <span>${badgeLbl}</span>
              </span>
              ${cCrest ? `<img class="inanews-v2-radar-crest" src="${cCrest}" alt="" />` : ""}
              ${pSpr ? `<img class="inanews-v2-radar-avatar" src="${pSpr}" alt="${escapeHtmlAttr(r.playerName || "")}" />` : ""}
              <div style="min-width:0; flex:1; line-height:1.35;">
                <strong>${escapeHtml(r.clubName || "Clube")}</strong> · <strong>${escapeHtml(r.playerName || "Elenco")}</strong> ${escapeHtml(r.detail || "")}
              </div>
            </div>
          `;
        }).join("")}
      </div>
    </div>
  ` : "";

  const bestXIHTML = Array.isArray(iss.bestXI) && iss.bestXI.length > 0 ? (() => {
    const gkList = iss.bestXI.filter((x) => (x.role || "MF") === "GK");
    const dfList = iss.bestXI.filter((x) => (x.role || "MF") === "DF");
    const mfList = iss.bestXI.filter((x) => (x.role || "MF") === "MF");
    const fwList = iss.bestXI.filter((x) => (x.role || "MF") === "FW");
    const rows = [
      { cls: "is-fw", list: fwList },
      { cls: "is-mf", list: mfList },
      { cls: "is-df", list: dfList },
      { cls: "is-gk", list: gkList }
    ].filter((r) => r.list.length > 0);
    const renderNode = (bx) => {
      const spr = resolveStoryPlayerPortrait(bx.id, bx.name, bx.role, sr, playerIdx);
      const cCrest = resolveStoryClubCrest(bx.teamId || (bx.isUser ? "story_user" : ""), bx.teamName, sr);
      const shortName = String(bx.name || "").split(" ")[0] || bx.name || "";
      return `
        <div class="ibp-node ${bx.isUser ? "is-user" : ""}" title="${escapeHtmlAttr(`${bx.name} (${bx.teamName || "Clube"}) · ${Number(bx.rating).toFixed(1)}`)}">
          <div class="ibp-avatar-wrap">
            ${spr ? `<img class="ibp-avatar" src="${spr}" alt="${escapeHtmlAttr(bx.name)}" />` : ""}
            ${cCrest ? `<img class="ibp-crest" src="${cCrest}" alt="" />` : ""}
            <span class="ibp-rating ${getRatingBadgeClass(bx.rating)}">${Number(bx.rating).toFixed(1)}</span>
          </div>
          <span class="ibp-name">${escapeHtml(shortName)}</span>
        </div>
      `;
    };
    return `
      <div class="inanews-sec">
        <div class="inanews-v2-section-title">
          ${UI.iconSpecialTrainVR ? `<img src="${UI.iconSpecialTrainVR}" alt="" />` : ""}
          <span>Seleção da Rodada</span>
        </div>
        <div class="inanews-v2-bestxi-grid inanews-bestxi-pitch">
          <div class="ibp-line-half"></div>
          <div class="ibp-circle"></div>
          <div class="ibp-box-top"></div>
          <div class="ibp-box-bottom"></div>
          ${rows.map((r) => `<div class="ibp-row ${r.cls}">${r.list.map(renderNode).join("")}</div>`).join("")}
        </div>
      </div>
    `;
  })() : "";

  return `
    <div class="inanews-phone-shell inanews-v2-shell">
      <div class="inanews-v2-masthead">
        <div class="inanews-v2-brand-left">
          ${mastIco ? `<img class="inanews-v2-brand-ico" src="${mastIco}" alt="" />` : ""}
          <div>
            <div class="inanews-v2-brand-title">INANEWS</div>
            <div class="inanews-v2-brand-sub">Cobertura Oficial da Liga</div>
          </div>
        </div>
        ${edControlsHTML}
      </div>

      <article class="inanews-v2-card">
        <div class="inanews-sec is-hero-head">
          <div class="inanews-v2-head-badge">
            <span class="inanews-v2-ed-tag">${escapeHtml(iss.edition || "Edição")}</span>
            ${activeIdx === 0 ? `<span class="inanews-latest-tag">MAIS RECENTE</span>` : ""}
          </div>
          <h4 class="inanews-v2-headline">${escapeHtml(iss.headline)}</h4>
          ${iss.subhead ? `<p class="inanews-v2-subhead">${escapeHtml(iss.subhead)}</p>` : ""}
        </div>
        ${featuredHTML}
        ${scoresHTML}
        ${spotlightHTML}
        ${radarHTML}
        ${bestXIHTML}
      </article>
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
  const sr = state.storyRun;
  const hasMultiDiv = Boolean(sr?.divisions?.serieA && sr?.divisions?.serieB);
  const tabDefs = [];
  if (hasMultiDiv) {
    tabDefs.push({ k: "SERIE_B", lbl: `Série B${sr?.division === "SERIE_B" ? " ★" : ""}` });
    tabDefs.push({ k: "SERIE_A", lbl: `Série A${sr?.division !== "SERIE_B" ? " ★" : ""}` });
  } else {
    tabDefs.push({ k: "SERIE_A", lbl: "Série A" });
  }
  if (sr?.cup) tabDefs.push({ k: "CUP", lbl: "Copa Inazuma (A+B)" });
  if (sr?.playoffs) tabDefs.push({ k: "PLAYOFFS", lbl: "Playoffs Série B" });

  const defaultTab = sr?.division === "SERIE_B" && hasMultiDiv ? "SERIE_B" : "SERIE_A";
  const activeTab = sr && tabDefs.some((d) => d.k === sr.activeTableTab) ? sr.activeTableTab : defaultTab;
  if (sr) sr.activeTableTab = activeTab;

  const subTabsHTML = tabDefs.length > 1 ? `
    <div class="story-table-subtabs">
      ${tabDefs.map((d) => `<button type="button" class="story-stats-tab ${activeTab === d.k ? "is-active" : ""}" data-story-table-tab="${d.k}">${escapeHtml(d.lbl)}</button>`).join("")}
    </div>
  ` : "";

  if (activeTab === "CUP" && sr?.cup) {
    return `${subTabsHTML}${buildStoryCupBracketHTML(sr)}`;
  }
  if (activeTab === "PLAYOFFS" && sr?.playoffs) {
    return `${subTabsHTML}${buildStoryPlayoffBracketHTML(sr)}`;
  }

  const targetLeague = activeTab === "SERIE_B"
    ? (sr?.divisions?.serieB || league)
    : activeTab === "SERIE_A"
    ? (sr?.divisions?.serieA || league)
    : league;
  const isSerieBView = activeTab === "SERIE_B";
  const teams = sortStoryLeagueStandings([...(targetLeague?.teams || [])]);
  const rowsHTML = teams
    .map((tm, idx) => {
      const rank = idx + 1;
      const zoneCls = isSerieBView
        ? (rank <= 2 ? "is-g2" : rank <= 6 ? "is-g4" : "is-out")
        : (rank <= 2 ? "is-g2" : rank <= 4 ? "is-g4" : rank >= 8 ? "is-releg" : "is-out");
      const cls = [tm.isUser ? "is-user-row" : "", zoneCls].filter(Boolean).join(" ");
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

  const lastRes = Array.isArray(targetLeague?.lastRoundResults) ? targetLeague.lastRoundResults : [];
  const resultsHTML = lastRes.length > 0
    ? `
      <div class="story-last-results">
        <div class="story-subhead">Resultados da Última Rodada (${isSerieBView ? "Série B" : "Série A"})</div>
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

  const legendHTML = isSerieBView
    ? `<span><i class="dot-g2"></i> 1º-2º Acesso Direto à Série A</span><span><i class="dot-g4"></i> 3º-6º Playoffs de Acesso</span>`
    : `<span><i class="dot-g2"></i> 1º-2º Direto Mundial</span><span><i class="dot-g4"></i> 3º-4º Play-In Mundial</span><span><i class="dot-releg"></i> 8º-10º Rebaixamento Série B</span>`;

  return `
    ${subTabsHTML}
    <div class="story-zone-legend">
      ${legendHTML}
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

function getStoryStatsCompOptions(sr) {
  const opts = [];
  const hasDivs = Boolean(sr?.divisions?.serieA && sr?.divisions?.serieB);
  if (hasDivs) {
    opts.push({ k: "SERIE_B", lbl: `Série B${sr?.division === "SERIE_B" ? " ★" : ""}` });
    opts.push({ k: "SERIE_A", lbl: `Série A${sr?.division !== "SERIE_B" ? " ★" : ""}` });
  } else {
    opts.push({ k: "SERIE_A", lbl: sr?.division === "SERIE_B" ? "Série B" : "Série A" });
  }
  if (sr?.cup) opts.push({ k: "CUP", lbl: "Copa Inazuma" });
  return opts;
}

function getStoryStatsTargetLeague(sr, compKey = null) {
  if (!sr) return { compKey: "SERIE_A", compLabel: "Série A", targetLeague: null };
  const opts = getStoryStatsCompOptions(sr);
  const defKey = sr.division === "SERIE_B" ? "SERIE_B" : "SERIE_A";
  let key = compKey || sr.activeStatsComp || defKey;
  if (!opts.some((o) => o.k === key)) key = opts[0]?.k || defKey;
  sr.activeStatsComp = key;
  if (key === "CUP" && sr.cup) {
    return { compKey: "CUP", compLabel: "Copa Inazuma", targetLeague: sr.cup };
  }
  if (key === "SERIE_B" && sr.divisions?.serieB) {
    return { compKey: "SERIE_B", compLabel: "Série B", targetLeague: sr.divisions.serieB };
  }
  if (key === "SERIE_A" && sr.divisions?.serieA) {
    return { compKey: "SERIE_A", compLabel: "Série A", targetLeague: sr.divisions.serieA };
  }
  const activeLbl = sr.division === "SERIE_B" ? "Série B" : "Série A";
  return { compKey: key, compLabel: activeLbl, targetLeague: sr.league || null };
}

function buildStoryStatsSectionHTML(sr, bodyId = "story-stats-modal-body") {
  if (!sr) return `<div class="story-empty-stats">Nenhuma estatística disponível.</div>`;
  const opts = getStoryStatsCompOptions(sr);
  const { compKey, compLabel, targetLeague } = getStoryStatsTargetLeague(sr);
  const sTab = sr.league?.activeStatsTab || "ratings";
  const compBarHTML = opts.length > 1 ? `
    <div class="story-stats-comp-bar">
      ${opts.map((o) => `<button type="button" class="story-stats-comp-btn ${compKey === o.k ? "is-active" : ""}" data-story-stats-comp="${o.k}">${escapeHtml(o.lbl)}</button>`).join("")}
    </div>
  ` : "";
  return `
    ${compBarHTML}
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
    <div class="story-stats-list" id="${escapeHtmlAttr(bodyId)}">${buildStoryStatsRowsHTML(targetLeague, sTab, compLabel)}</div>
  `;
}

function buildStoryStatsRowsHTML(league, tabKey, compLabel = null) {
  const all = Object.values(league?.playerStats || {});
  if (all.length === 0) {
    const lbl = compLabel || "competição";
    return `<div class="story-empty-stats">Jogue uma partida na ${escapeHtml(lbl)} para gerar as estatísticas oficiais e notas (0.0 a 10.0)!</div>`;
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
          ${tabKey === "ratings" ? "" : `<small>Média ${p.avgRating.toFixed(1)}</small>`}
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
    const tipText = `${p.name} • OVR ${effOvr} (${slot.label}) • ${moveName}${p.keshin ? ` • Incorporação: ${p.keshin.name}` : ""}`;
    return `
      <div class="field-node occupied is-scout-rival story-scout-pitch-node" style="left:${slot.x}%; top:${renderY}%;" title="${escapeHtmlAttr(tipText)}">
        ${p.keshin ? `<span class="node-keshin-dot" title="Incorporação: ${escapeHtmlAttr(p.keshin.name)}">⚡</span>` : ""}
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

  const rivInfo = typeof getStoryRivalryInfo === "function" ? getStoryRivalryInfo(oppTeam.id) : null;
  const rivScoutBadge = rivInfo && (rivInfo.heat > 0 || rivInfo.meetings > 0)
    ? `<div class="story-rivalry-badge ${rivInfo.heat >= 45 ? "is-hot" : ""}">⚔️ Rixa Ativa · ${escapeHtml(rivInfo.tierLabel)} (${rivInfo.heat}/100 · ${rivInfo.wins}V ${rivInfo.draws}E ${rivInfo.losses}D)</div>`
    : "";

  return `
    <div class="story-scout-modal-head scout-head-ie">
      <div class="scout-head-ie-stripe" aria-hidden="true"></div>
      <div class="scout-head-ie-main">
        <div class="scout-head-ie-emblem">
          ${oppTeam.emblem ? `<img src="${oppTeam.emblem}" alt="${escapeHtmlAttr(oppTeam.name)}" />` : `<span>VS</span>`}
        </div>
        <div class="scout-head-ie-info">
          <div class="scout-head-ie-tags">
            <span class="scout-head-ie-stage">${escapeHtml(nextStage.stageName)}</span>
            <span class="scout-head-ie-ovr">OVR ${oppStats.ovr || oppStats.avgAttr || 80}</span>
            <span class="scout-head-ie-form">${escapeHtml(oppTeam.formation || "4-3-3")}</span>
          </div>
          <strong class="scout-head-ie-name">${escapeHtml(oppTeam.name)}</strong>
          ${rivScoutBadge}
        </div>
      </div>
      <div class="scout-head-ie-stats">
        <div class="scout-head-ie-cell"><small>ATQ</small><strong>${oppStats.atk}</strong></div>
        <div class="scout-head-ie-cell"><small>MEI</small><strong>${oppStats.mid}</strong></div>
        <div class="scout-head-ie-cell"><small>DEF</small><strong>${oppStats.def}</strong></div>
        <div class="scout-head-ie-cell is-sts"><small>STS</small><strong>${oppStats.avgAttr || oppStats.ovr}</strong></div>
      </div>
    </div>
    ${typeof buildStoryWeeklyPlanBoxHTML === "function" ? buildStoryWeeklyPlanBoxHTML(t, state.storyRun) : ""}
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
            <div style="font-size:0.66rem; font-weight:900; color:#facc15; text-transform:uppercase;">${escapeHtml(typeof getStoryActiveDivisionLabel === "function" ? getStoryActiveDivisionLabel(state.storyRun) : "Liga Inazuma")} • Turno Único (10 Clubes)</div>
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
            <div style="font-size:0.66rem; font-weight:900; color:#facc15; text-transform:uppercase;">Central de Estatísticas • Liga &amp; Copa</div>
            <h4 style="margin:0; font-size:1rem; font-weight:900; color:#fff;">Líderes da Competição &amp; Notas 0 a 10</h4>
          </div>
          <button type="button" class="ie-cmd-btn" id="btn-close-story-stats" style="padding:5px 12px; font-size:0.74rem; background:#334155;"><span>Fechar ✕</span></button>
        </div>
        <div id="story-stats-modal-panel">${buildStoryStatsSectionHTML(sr, "story-stats-modal-body")}</div>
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
            <h4 style="margin:0; font-size:1rem; font-weight:900; color:#fff;">Jornal InaNews</h4>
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

function bindStoryNewsEvents() {
  const sr = state.storyRun;
  if (!sr || typeof document === "undefined") return;
  const applyIssueIdx = (rawIdx) => {
    const idx = Number(rawIdx);
    if (!Number.isFinite(idx)) return;
    sr.activeNewsIdx = idx;
    sr.unreadNews = 0;
    const modalBody = document.getElementById("story-news-modal-body");
    if (modalBody) modalBody.innerHTML = buildStoryNewsModalBodyHTML(sr);
    document.querySelectorAll(".is-news-panel").forEach((panel) => {
      panel.innerHTML = buildStoryNewsModalBodyHTML(sr);
    });
    bindStoryNewsEvents();
    if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
  };
  document.querySelectorAll("[data-news-issue-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.disabled) return;
      applyIssueIdx(btn.getAttribute("data-news-issue-idx"));
    });
  });
  document.querySelectorAll("[data-news-issue-select]").forEach((sel) => {
    sel.addEventListener("change", () => applyIssueIdx(sel.value));
  });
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
      state.storyRun.activeNewsIdx = 0;
      const modalBody = document.getElementById("story-news-modal-body");
      if (modalBody) {
        modalBody.innerHTML = buildStoryNewsModalBodyHTML(state.storyRun);
        bindStoryNewsEvents();
      }
      const sp = btn.querySelector("span");
      if (sp) sp.textContent = "📰 InaNews";
    }
  });
  bindBackdrop("btn-open-story-cwc", "btn-close-story-cwc", "story-cwc-modal");

  bindStoryNewsEvents();

  const statsModal = document.getElementById("story-stats-modal");
  const refreshModalStats = () => {
    const panel = document.getElementById("story-stats-modal-panel");
    if (!panel || !state.storyRun) return;
    panel.innerHTML = buildStoryStatsSectionHTML(state.storyRun, "story-stats-modal-body");
    bindStatsModalListeners();
  };
  const bindStatsModalListeners = () => {
    if (!statsModal || !state.storyRun?.league) return;
    statsModal.querySelectorAll("[data-story-stats-comp]").forEach((compBtn) => {
      compBtn.addEventListener("click", () => {
        state.storyRun.activeStatsComp = compBtn.getAttribute("data-story-stats-comp") || "SERIE_A";
        refreshModalStats();
      });
    });
    statsModal.querySelectorAll("[data-story-stats-tab]").forEach((tabBtn) => {
      tabBtn.addEventListener("click", () => {
        const key = tabBtn.getAttribute("data-story-stats-tab") || "ratings";
        state.storyRun.league.activeStatsTab = key;
        refreshModalStats();
      });
    });
  };
  bindStatsModalListeners();

  const benchOpenBtn = document.getElementById("btn-open-story-bench");
  const squadOpenBtn = document.getElementById("btn-open-squad-modal");
  if (benchOpenBtn && squadOpenBtn) {
    benchOpenBtn.addEventListener("click", () => squadOpenBtn.click());
  }

  const scoutModal = document.getElementById("story-scout-modal");
  const bindScoutPlanBtns = () => {
    if (!scoutModal) return;
    scoutModal.querySelectorAll("[data-beta-weekly-plan]").forEach((planBtn) => {
      planBtn.addEventListener("click", () => {
        if (typeof pickStoryBetaWeeklyPlan === "function") {
          pickStoryBetaWeeklyPlan(planBtn.getAttribute("data-beta-weekly-plan"));
        }
        const bodyEl = document.getElementById("story-scout-modal-body");
        if (bodyEl && typeof buildStoryFullScoutBodyHTML === "function") {
          bodyEl.innerHTML = buildStoryFullScoutBodyHTML(state.tournament || t);
          bindScoutPlanBtns();
        }
      });
    });
  };
  bindScoutPlanBtns();
}

// ============================================================================
// NOTAS PÓS-JOGO NO RECAP & RESUMO FINAL DA SÉRIE A / MUNDIAL DE CLUBES
// ============================================================================
function buildStoryRecapRatingsHTML(st) {
  if (!st) return "";
  const injLogs = Array.isArray(st.storyInjuryLog) && st.storyInjuryLog.length > 0
    ? `<div class="story-post-inj-log">${st.storyInjuryLog.map((line) => `<div>${escapeHtml(line)}</div>`).join("")}</div>`
    : "";
  if (st.postMatchXpReport && typeof buildUnifiedXpGainPanelHTML === "function") {
    return injLogs;
  }
  if (!Array.isArray(st.storyPlayerRatings) || st.storyPlayerRatings.length === 0) return injLogs;
  const mvpId = st.storyPlayerRatings[0]?.id;
  return `
    ${injLogs}
    <div class="recap-ratings-block">
      <div class="recap-ratings-head">
        <span>Notas da Partida (0.0 - 10.0)</span>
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

function startNextStorySeason(sr = state.storyRun) {
  if (!sr) return;
  clearTournamentTimers(false);
  if (sr.divisions?.serieB && !sr.playoffs?.winner) {
    simulateAiSerieBPlayoffsIfNeeded(sr);
  }

  const prevYear = Math.max(1, Number(sr.seasonNumber) || 1);
  const prevDiv = sr.division === "SERIE_B" ? "SERIE_B" : "SERIE_A";
  const prevDivLabel = prevDiv === "SERIE_B" ? "Série B" : "Série A";
  const curLeague = sr.league;
  const curTeamsSorted = sortStoryLeagueStandings([...(curLeague?.teams || [])]);
  const rankIdx = curTeamsSorted.findIndex((tm) => tm && tm.isUser);
  const rank = rankIdx >= 0 ? rankIdx + 1 : getUserStoryRank(curLeague);
  const userRow = curTeamsSorted.find((tm) => tm.isUser) || { pts: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0 };

  const serieATeams = sortStoryLeagueStandings([...(sr.divisions?.serieA?.teams || [])]);
  const serieBTeams = sortStoryLeagueStandings([...(sr.divisions?.serieB?.teams || [])]);

  let nextDivision = prevDiv;
  let promotedIds = new Set();
  let relegatedIds = new Set();

  if (serieATeams.length >= 10 && serieBTeams.length >= 10) {
    const top2B = serieBTeams.slice(0, 2);
    const poWinnerId = sr.playoffs?.winner?.id || null;
    const poWinnerTeam = (poWinnerId && serieBTeams.find((tm) => tm.id === poWinnerId && !top2B.some((x) => x.id === tm.id)))
      || serieBTeams[2];
    const promotedFromB = [...top2B, poWinnerTeam].filter(Boolean);
    promotedFromB.forEach((tm) => promotedIds.add(tm.id));

    const relegatedFromA = serieATeams.slice(-promotedFromB.length);
    relegatedFromA.forEach((tm) => relegatedIds.add(tm.id));

    const newSerieA = [
      ...serieATeams.filter((tm) => !relegatedIds.has(tm.id)),
      ...promotedFromB
    ];
    const newSerieB = [
      ...serieBTeams.filter((tm) => !promotedIds.has(tm.id)),
      ...relegatedFromA
    ];

    const resetClubSeasonRow = (tm, divKey) => {
      if (!tm) return tm;
      if (!tm.isUser && Array.isArray(tm.players)) {
        const nextCeiling = typeof getStoryClubOvrCeiling === "function"
          ? getStoryClubOvrCeiling({ ...tm, division: divKey })
          : (divKey === "SERIE_A" ? 90 : 82);
        const curAvg = tm.players.length > 0
          ? tm.players.reduce((acc, pl) => acc + (typeof getEffectiveOvr === "function" ? getEffectiveOvr(pl, pl.pos || "MF", true) : (Number(pl.ovr) || 80)), 0) / tm.players.length
          : 80;
        tm.players.forEach((p) => {
          p._storyLiving = true;
          p.condition = 100;
          p.level = 1;
          if (curAvg < nextCeiling) {
            applyStoryAttrGain(p, p.pos || "MF", divKey === "SERIE_A" ? 1.2 : 0.9);
          }
        });
      }
      return {
        ...tm,
        division: divKey,
        pts: 0, p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, form: []
      };
    };

    const nextA = newSerieA.map((tm) => resetClubSeasonRow(tm, "SERIE_A"));
    const nextB = newSerieB.map((tm) => resetClubSeasonRow(tm, "SERIE_B"));
    const schedA = buildStoryRoundRobinSchedule(nextA.map((x) => x.id));
    const schedB = buildStoryRoundRobinSchedule(nextB.map((x) => x.id));
    sr.divisions = {
      serieA: buildStoryDivisionObject(nextA, schedA),
      serieB: buildStoryDivisionObject(nextB, schedB)
    };
    nextDivision = nextA.some((tm) => tm.isUser) ? "SERIE_A" : "SERIE_B";
    sr.league = nextDivision === "SERIE_A" ? sr.divisions.serieA : sr.divisions.serieB;
  } else if (curLeague) {
    // Fallback para saves v1 migrados
    const resetTeams = (curLeague.teams || []).map((tm) => ({
      ...tm, pts: 0, p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, form: []
    }));
    const sched = buildStoryRoundRobinSchedule(resetTeams.map((x) => x.id));
    sr.league = buildStoryDivisionObject(resetTeams, sched);
  }

  const cupWon = Boolean(sr.cup?.userChampion);
  const cwcResult = sr.phase === "CWC_CHAMPION" ? "Campeão Mundial" : sr.phase === "CWC_ENDED" ? "Mundial Disputado" : null;
  if (!Array.isArray(sr.careerHistory)) sr.careerHistory = [];
  sr.careerHistory.push({
    year: prevYear,
    division: prevDiv,
    divisionLabel: prevDivLabel,
    rank,
    pts: userRow.pts || 0,
    record: `${userRow.w || 0}V ${userRow.d || 0}E ${userRow.l || 0}D`,
    cupWon,
    cwcResult,
    promoted: prevDiv === "SERIE_B" && nextDivision === "SERIE_A",
    relegated: prevDiv === "SERIE_A" && nextDivision === "SERIE_B"
  });

  // Limpa fadiga/DM do elenco do jogador para o novo ano mantendo níveis, técnicas e afinidades!
  [...Object.values(state.squad || {}), ...(sr.bench || [])].filter(Boolean).forEach((pl) => {
    pl.condition = 100;
    pl.fatigueLoad = 0;
    pl.injury = null;
  });

  sr.seasonNumber = prevYear + 1;
  sr.division = nextDivision;
  sr.activeTableTab = nextDivision;
  sr.phase = "SERIE_A";
  sr.cwc = null;
  sr.playoffs = null;
  if (typeof ensureStoryFriendlyClubs === "function") ensureStoryFriendlyClubs(sr, true);
  sr.cup = buildStoryInazumaCup(sr);
  sr.calendar = buildStorySeasonCalendarSchedule(sr);
  sr.calendarDay = 1;
  sr.lastAnnouncedDayKey = null;
  sr._lastCwcAnnouncedStageIdx = -1;
  sr.seasonEndTab = "awards";
  sr.preseason = null;

  const nextDivLabel = getStoryActiveDivisionLabel(sr);
  const nextStages = buildStoryLeagueStagesFromSchedule(
    sr.league.schedule,
    sr.league.teams,
    nextDivLabel,
    nextDivision
  );

  const prevT = state.tournament || {};
  const prevPairAff = prevT.pairAffinity || {};
  const prevCoachRespect = prevT.coachRespect;
  const prevPlayerRespect = prevT.playerRespect ? { ...prevT.playerRespect } : {};
  const prevChatArcs = prevT.chatArcs ? { ...prevT.chatArcs } : {};
  const prevUsedCoop = Array.isArray(prevT._usedCoopMoves) ? [...prevT._usedCoopMoves] : [];
  const prevUsedSecret = Array.isArray(prevT._usedSecretMoves) ? [...prevT._usedSecretMoves] : [];
  const prevFriendshipCoopDone = Array.isArray(prevT._friendshipCoopDoneKeys) ? [...prevT._friendshipCoopDoneKeys] : [];
  if (sr.betaMgr && typeof sr.betaMgr === "object") {
    sr.betaMgr.dilemmaLastRound = -3;
    sr.betaMgr.dilemmaCooldowns = {};
    sr.betaMgr.activeDilemma = null;
  }
  state.phase = "tournament";
  state.tournament = {
    ...createFreshTournamentState(),
    rankingTeamName: getActiveTeamName(),
    pairAffinity: prevPairAff,
    coachRespect: typeof prevCoachRespect === "number" ? prevCoachRespect : 66,
    playerRespect: prevPlayerRespect,
    chatArcs: prevChatArcs,
    _usedCoopMoves: prevUsedCoop,
    _usedSecretMoves: prevUsedSecret,
    _friendshipCoopDoneKeys: prevFriendshipCoopDone,
    storyNextMatchPrepBonus: null,
    teamEnergy: 100,
    stages: nextStages
  };

  if (typeof openBetweenMatchPrep === "function") {
    openBetweenMatchPrep(0);
    if (state.tournament?.prep) state.tournament.prep.restUsedThisRound = false;
  }
  if (typeof buildStoryPreseasonDayDialogue === "function" && state.tournament?.prep) {
    const yDlg = buildStoryPreseasonDayDialogue(1, sr, state.tournament);
    if (yDlg) {
      if (!Array.isArray(state.tournament.prep.teamChats)) state.tournament.prep.teamChats = [];
      state.tournament.prep.teamChats.unshift({
        id: `story_season_${sr.seasonNumber || 2}_day1`,
        isStoryEvent: true,
        templateId: "story_day1_intro",
        category: "ELOGIO",
        categoryLabel: yDlg.topicTag || "Nova Temporada",
        categoryIcon: yDlg.categoryIcon || "⚡",
        badgeClass: yDlg.badgeClass || "is-hype",
        title: yDlg.title,
        oppName: yDlg.oppName,
        baseTimeMin: yDlg.baseTimeMin || 545,
        coreCount: (yDlg.speakers || []).length,
        participants: yDlg.speakers || [],
        selectedIds: (yDlg.speakers || []).map((s) => s.slotId).filter(Boolean),
        messages: yDlg.lines || [],
        choices: yDlg.choices || [],
        resolved: false
      });
    }
  }
  if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
  renderMainScreen();
}

function buildStorySeasonEndHTML(t, stats) {
  const sr = state.storyRun;
  const league = sr?.league;
  const divKey = sr?.division === "SERIE_B" ? "SERIE_B" : "SERIE_A";
  const divLabel = getStoryActiveDivisionLabel(sr);
  const yearNum = Math.max(1, Number(sr?.seasonNumber) || 1);
  const teams = sortStoryLeagueStandings([...(league?.teams || [])]);
  const rankIdx = teams.findIndex((tm) => tm && tm.isUser);
  const rank = rankIdx >= 0 ? rankIdx + 1 : getUserStoryRank(league);
  const userRow = teams.find((tm) => tm.isUser) || { name: getActiveTeamName(), pts: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0 };
  const allStats = Object.values(league?.playerStats || {});
  const bolaDeOuro = allStats.slice().sort((a, b) => b.avgRating - a.avgRating)[0];
  const artilheiro = allStats.slice().sort((a, b) => b.goals - a.goals || b.avgRating - a.avgRating)[0];
  const garcom = allStats.slice().sort((a, b) => b.assists - a.assists || b.avgRating - a.avgRating)[0];
  const paredao = allStats.filter((p) => p.role === "GK" || p.saves > 0).sort((a, b) => (b.cleanSheets * 3 + b.saves) - (a.cleanSheets * 3 + a.saves))[0];
  const ladrao = allStats.slice().sort((a, b) => b.steals - a.steals || b.avgRating - a.avgRating)[0];

  const isCwcChamp = sr?.phase === "CWC_CHAMPION";
  const isCwcEnd = sr?.phase === "CWC_ENDED" || isCwcChamp;
  const isSerieB = divKey === "SERIE_B";
  const wonPlayoffAccess = Boolean(isSerieB && sr?.playoffs?.winner?.isUser);
  const promotedDirect = Boolean(isSerieB && rank <= 2);
  const wonCopaInazuma = Boolean(sr?.cup?.userChampion);
  const relegated = Boolean(!isSerieB && rank >= 8);

  const qualTitle = isCwcChamp
    ? `🏆 CAMPEÃO DO MUNDIAL DE CLUBES! (${getActiveTeamName()})`
    : isCwcEnd
    ? `Fim da Campanha no Mundial (${sr?.cwc?.endedReason || "Torneio encerrado"})`
    : isSerieB
    ? (rank === 1
        ? `🏆 Campeão da Série B + Acesso à Série A! (${userRow.pts} pts)`
        : promotedDirect
        ? `⬆️ Vice-Campeão da Série B, Acesso Direto à Série A! (${userRow.pts} pts)`
        : wonPlayoffAccess
        ? `🎟️ Promovido via Playoffs de Acesso à Série A!`
        : `${rank}º Lugar na Série B (${userRow.pts} pts)`)
    : (rank === 1
        ? `Campeão da Série A Inazuma! (${userRow.pts} pts)`
        : rank === 2
        ? `Vice-Campeão da Série A, Vaga Direta no Mundial! (${userRow.pts} pts)`
        : rank <= 4
        ? `${rank}º Lugar, Classificado ao Play-In do Mundial! (${userRow.pts} pts)`
        : relegated
        ? `${rank}º Lugar na Série A, Rebaixado à Série B (${userRow.pts} pts)`
        : `Fim da Série A em ${rank}º Lugar (${userRow.pts} pts)`);

  const qualSub = isCwcChamp
    ? `Temporada histórica no Ano ${yearNum}! Seu elenco segue pronto para defender os títulos no Ano ${yearNum + 1}.`
    : isCwcEnd
    ? `Confira o balanço completo do Ano ${yearNum} e avance para a próxima temporada mantendo seu elenco.`
    : isSerieB
    ? (promotedDirect || wonPlayoffAccess
        ? `Parabéns! No Ano ${yearNum + 1} seu clube disputará a elite na Série A${wonCopaInazuma ? " (e como Campeão da Copa Inazuma também tem vaga no Play-In do Mundial!)" : ""}.`
        : `Sua evolução, reservas e técnicas continuam no Ano ${yearNum + 1} para buscar o acesso à Série A!`)
    : rank <= 2
    ? "Seu clube garantiu vaga direta na Fase de Grupos do Mundial de Clubes (4 Grupos × 4 + Ida/Volta + Final Única)!"
    : rank <= 4 || wonCopaInazuma
    ? "Seu clube garantiu vaga no Play-In em jogo único pelo Mundial de Clubes!"
    : relegated
    ? `Você caiu para a Série B no Ano ${yearNum + 1}, mas todo seu elenco e evolução continuam na carreira!`
    : `Campanha encerrada na Série A. Continue para o Ano ${yearNum + 1} mantendo jogadores, técnicas e rivalidades!`;

  const canEnterGroupsDirect = !isCwcEnd && !isSerieB && rank <= 2;
  const canEnterPlayIn = !isCwcEnd && ((!isSerieB && (rank === 3 || rank === 4)) || wonCopaInazuma);
  const endTabs = [
    { key: "awards", label: "Prêmios & Carreira" },
    { key: "players", label: "Jogadores" },
    { key: "comp", label: isCwcEnd && sr?.cwc ? "Mundial de Clubes" : "Tabelas & Copa" },
    { key: "stats", label: "Estatísticas" },
    { key: "news", label: "InaNews" }
  ];
  const activeEndTab = endTabs.some((tb) => tb.key === sr.seasonEndTab) ? sr.seasonEndTab : "awards";
  sr.seasonEndTab = activeEndTab;

  const endMenuBtn = `
    <button type="button" class="ie-cmd-btn ie-cmd-green game-tabs-cta-btn" id="btn-story-back-menu">
      <span>Menu Inicial</span>
    </button>
  `;
  const endTabsBarHTML = typeof buildGameTopTabsBarHTML === "function"
    ? buildGameTopTabsBarHTML(endTabs, activeEndTab, {
        wrapperClass: "story-league-bar is-season-end-tabs",
        rightHTML: endMenuBtn
      })
    : "";

  const history = Array.isArray(sr.careerHistory) ? sr.careerHistory : [];
  const careerStripHTML = history.length > 0 ? `
    <div class="story-career-cabinet">
      <div class="story-subhead">🏆 Galeria da Carreira (${history.length} Temporada(s) Concluída(s))</div>
      <div class="story-career-grid">
        ${history.map((h) => `
          <div class="story-career-pill">
            <strong>Ano ${h.year} · ${escapeHtml(h.divisionLabel || (h.division === "SERIE_B" ? "Série B" : "Série A"))}</strong>
            <span>${h.rank}º lugar (${h.record})${h.promoted ? " · ⬆️ Acesso" : ""}${h.relegated ? " · ⬇️ Rebaixado" : ""}${h.cupWon ? " · 🏆 Copa" : ""}${h.cwcResult ? ` · 🌍 ${escapeHtml(h.cwcResult)}` : ""}</span>
          </div>
        `).join("")}
      </div>
    </div>
  ` : "";

  let endTabBodyHTML = "";
  if (activeEndTab === "awards") {
    endTabBodyHTML = `
      ${careerStripHTML}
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
  } else if (activeEndTab === "players" && typeof buildPlayersTabHTML === "function") {
    endTabBodyHTML = buildPlayersTabHTML();
  } else if (activeEndTab === "comp") {
    endTabBodyHTML = `<div class="game-tab-panel is-comp-panel">${isCwcEnd && sr?.cwc ? buildStoryCwcModalBodyHTML(sr) : buildStoryTableModalBodyHTML(league)}</div>`;
  } else if (activeEndTab === "stats") {
    endTabBodyHTML = `<div class="game-tab-panel is-stats-panel" id="story-end-stats-panel">${buildStoryStatsSectionHTML(sr, "story-end-stats-body")}</div>`;
  } else if (activeEndTab === "news") {
    sr.unreadNews = 0;
    endTabBodyHTML = `<div class="game-tab-panel is-news-panel">${buildStoryNewsModalBodyHTML(sr)}</div>`;
  }

  return `
    <div class="story-season-end-card">
      <div class="story-season-hero ${isCwcChamp || promotedDirect || wonPlayoffAccess || (!isSerieB && rank <= 2) ? "is-gold" : (!isSerieB && rank <= 4) || wonCopaInazuma ? "is-playin" : ""}">
        <span class="story-wip-pill">MODO HISTÓRIA • ANO ${yearNum} • ${isCwcEnd ? "MUNDIAL DE CLUBES" : `FIM DA ${divLabel.toUpperCase()}`}</span>
        <h2>${qualTitle}</h2>
        <p>${qualSub}</p>
        <div class="story-season-meta">
          <span>OVR Médio: <strong>${stats.ovr || stats.avgAttr || 80}</strong></span>
          <span>${divLabel}: <strong>${userRow.w}V ${userRow.d}E ${userRow.l}D</strong></span>
          <span>Gols: <strong>${userRow.gf}:${userRow.ga}</strong></span>
          ${wonCopaInazuma ? `<span>Copa Inazuma: <strong>🏆 Campeão</strong></span>` : ""}
        </div>
      </div>

      <div class="story-cwc-qual-cta" style="display:flex; gap:10px; flex-wrap:wrap; justify-content:center;">
        ${canEnterGroupsDirect ? `
          <button type="button" class="ie-cmd-btn ie-cmd-gold" id="btn-start-cwc-direct">
            <span>🌍 Avançar para o Mundial de Clubes →</span>
          </button>
        ` : canEnterPlayIn ? `
          <button type="button" class="ie-cmd-btn ie-cmd-gold" id="btn-start-cwc-playin">
            <span>🌍 Disputar Play-In do Mundial de Clubes →</span>
          </button>
        ` : ""}
        <button type="button" class="ie-cmd-btn ie-cmd-green" id="btn-story-next-season">
          <span>📅 Iniciar Ano ${yearNum + 1} (Próxima Temporada) →</span>
        </button>
      </div>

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
          _isFormerUserPlayer: Boolean(pl._isFormerUserPlayer),
          _formerMood: pl._formerMood || null,
          level: Number(pl.level) || 1,
          bonusStats: pl.bonusStats ? { ...pl.bonusStats } : null,
          statProg: pl.statProg ? { ...pl.statProg } : null,
          storyDevPoints: Number(pl.storyDevPoints) || 0,
          moveEvoCount: Number(pl.moveEvoCount) || 0,
          keshin: pl.keshin ? { name: pl.keshin.name, iconKey: pl.keshin.iconKey, move: pl.keshin.move, moveCat: pl.keshin.moveCat } : null,
          learnedSecretManual: Boolean(pl.learnedSecretManual),
          learnedLvlMilestones: Array.isArray(pl.learnedLvlMilestones) ? [...pl.learnedLvlMilestones] : [],
          canonicalMoveTree: Array.isArray(pl.canonicalMoveTree) ? pl.canonicalMoveTree.map((x) => ({ ...x })) : null,
          condition: typeof pl.condition === "number" ? pl.condition : 100
        }))
      : null
  };
}

function deserializeLivingTeamFromSave(tm, idxMap) {
  if (!tm || typeof tm !== "object") return tm;
  if (tm.isUser) return { ...tm, emblem: (typeof getActiveUserEmblem === "function" ? getActiveUserEmblem() : "") || UI.raimonEmblem || "" };
  const src = typeof findTeamById === "function" ? findTeamById(tm.sourceTeamId) : null;
  let players = src?.players || [];
  if (Array.isArray(tm.players) && idxMap) {
    players = tm.players.map((sp) => {
      const base = idxMap.byId.get(String(sp.id));
      if (!base) return null;
      const hydrated = createLivingStoryRivalPlayer(base, sp.pos || base.pos);
      if (sp._isFormerUserPlayer) hydrated._isFormerUserPlayer = true;
      if (sp._formerMood) hydrated._formerMood = sp._formerMood;
      hydrated.level = Number(sp.level) || 1;
      hydrated.condition = typeof sp.condition === "number" ? sp.condition : 100;
      if (Array.isArray(sp.canonicalMoveTree)) {
        hydrated.canonicalMoveTree = sp.canonicalMoveTree.map((x) => ({ ...x }));
      }
      hydrated.bonusStats = sp.bonusStats ? { ...hydrated.bonusStats, ...sp.bonusStats } : hydrated.bonusStats;
      hydrated.statProg = sp.statProg ? { ...hydrated.statProg, ...sp.statProg } : (hydrated.statProg || { for: 0, tec: 0, def: 0, vel: 0, fis: 0 });
      hydrated.storyDevPoints = Number(sp.storyDevPoints) || 0;
      hydrated.moveEvoCount = Number(sp.moveEvoCount) || 0;
      hydrated.learnedSecretManual = Boolean(sp.learnedSecretManual);
      hydrated.learnedLvlMilestones = Array.isArray(sp.learnedLvlMilestones) ? [...sp.learnedLvlMilestones] : [];
      if (typeof applyStoryStarterMoveProgression === "function") {
        applyStoryStarterMoveProgression(hydrated, hydrated.pos, hydrated.level);
      }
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

function serializePreseasonForSave(pre) {
  if (!pre || typeof pre !== "object") return null;
  const slimChats = Array.isArray(pre.teamChats)
    ? pre.teamChats.map((ch) => {
        if (!ch || typeof ch !== "object") return ch;
        return {
          ...ch,
          participants: Array.isArray(ch.participants)
            ? ch.participants.map((pt) => (pt ? { ...pt, sprite: pt.sprite && !String(pt.sprite).startsWith("data:") ? pt.sprite : "" } : pt))
            : [],
          messages: Array.isArray(ch.messages)
            ? ch.messages.map((m) => (m ? { ...m, speakerSprite: m.speakerSprite && !String(m.speakerSprite).startsWith("data:") ? m.speakerSprite : "" } : m))
            : [],
          choices: Array.isArray(ch.choices)
            ? ch.choices.map((c) => (c ? {
                ...c,
                reactions: Array.isArray(c.reactions)
                  ? c.reactions.map((rm) => (rm ? { ...rm, sprite: rm.sprite && !String(rm.sprite).startsWith("data:") ? rm.sprite : "" } : rm))
                  : []
              } : c))
            : []
        };
      })
    : [];
  return {
    ...pre,
    viewPhase: pre.viewPhase === "REPORT" && pre.lastReport ? "REPORT" : "MAP",
    pickingFriendly: false,
    teamChats: slimChats,
    friendlyClubs: (pre.friendlyClubs || []).map(serializeLivingTeamForSave)
  };
}

function serializeStoryLeagueForSave(lg) {
  if (!lg || typeof lg !== "object") return null;
  const slimLastUserRatings = Array.isArray(lg.lastUserMatchRatings)
    ? lg.lastUserMatchRatings.map((r) => (r ? {
        ...r,
        sprite: r.sprite && !String(r.sprite).startsWith("data:") ? r.sprite : "",
        teamEmblem: r.teamEmblem && !String(r.teamEmblem).startsWith("data:") ? r.teamEmblem : ""
      } : r))
    : [];
  return {
    roundIndex: lg.roundIndex || 0,
    activeStatsTab: lg.activeStatsTab || "ratings",
    lastRoundResults: Array.isArray(lg.lastRoundResults) ? [...lg.lastRoundResults] : [],
    lastUserMatchRatings: slimLastUserRatings,
    playerStats: lg.playerStats ? JSON.parse(JSON.stringify(lg.playerStats)) : {},
    schedule: lg.schedule ? JSON.parse(JSON.stringify(lg.schedule)) : [],
    teams: (lg.teams || []).map(serializeLivingTeamForSave)
  };
}

function serializeStoryRunForSave(sr) {
  if (!sr || typeof sr !== "object") return null;
  const benchRaw = {};
  (sr.bench || []).forEach((p, idx) => {
    if (p) benchRaw[idx] = p;
  });
  const serializedBench = typeof serializeSquadForSave === "function" ? serializeSquadForSave(benchRaw) : {};
  const serializeTeamRef = (ref) => ref ? { id: ref.id, name: ref.name, isUser: Boolean(ref.isUser), division: ref.division || "", seed: ref.seed || null } : null;
  const serializeTie = (m) => m ? { ...m, a: serializeTeamRef(m.a), b: serializeTeamRef(m.b), winner: serializeTeamRef(m.winner) } : null;
  return {
    schemaVersion: 2,
    progressionModel: sr.progressionModel || "STAT_OVR_V1",
    active: Boolean(sr.active),
    wip: true,
    userEmblemId: sr.userEmblemId || (typeof getActiveUserEmblemId === "function" ? getActiveUserEmblemId() : "raimon"),
    phase: sr.phase || "SERIE_A",
    seasonNumber: Number(sr.seasonNumber) || 1,
    division: sr.division === "SERIE_B" ? "SERIE_B" : "SERIE_A",
    activeTableTab: sr.activeTableTab || null,
    calendarDay: Number(sr.calendarDay) || 1,
    calendar: sr.calendar ? JSON.parse(JSON.stringify(sr.calendar)) : null,
    careerHistory: Array.isArray(sr.careerHistory) ? JSON.parse(JSON.stringify(sr.careerHistory)) : [],
    rivalries: sr.rivalries && typeof sr.rivalries === "object" ? JSON.parse(JSON.stringify(sr.rivalries)) : {},
    dailyRoutine: sr.dailyRoutine && typeof sr.dailyRoutine === "object" ? JSON.parse(JSON.stringify(sr.dailyRoutine)) : null,
    trainingProgress: sr.trainingProgress && typeof sr.trainingProgress === "object" ? JSON.parse(JSON.stringify(sr.trainingProgress)) : null,
    weeklyPlan: sr.weeklyPlan && typeof sr.weeklyPlan === "object" ? JSON.parse(JSON.stringify(sr.weeklyPlan)) : null,
    weeklyPlanCycleKey: sr.weeklyPlanCycleKey || null,
    lastAnnouncedDayKey: sr.lastAnnouncedDayKey || null,
    _lastCwcAnnouncedStageIdx: Number.isFinite(sr._lastCwcAnnouncedStageIdx) ? sr._lastCwcAnnouncedStageIdx : -1,
    _usedStoryLineKeys: Array.isArray(sr._usedStoryLineKeys) ? sr._usedStoryLineKeys.slice(-60) : [],
    usedFullNames: Array.isArray(sr.usedFullNames) ? [...sr.usedFullNames] : [],
    leagueFullNames: Array.isArray(sr.leagueFullNames) ? [...sr.leagueFullNames] : [],
    usedEmblemFamilies: Array.isArray(sr.usedEmblemFamilies) ? [...sr.usedEmblemFamilies] : [],
    freeAgentPool: Array.isArray(sr.freeAgentPool) ? [...sr.freeAgentPool] : [],
    formerPlayers: Array.isArray(sr.formerPlayers) ? JSON.parse(JSON.stringify(sr.formerPlayers)) : [],
    friendlyClubs: Array.isArray(sr.friendlyClubs) ? sr.friendlyClubs.map(serializeLivingTeamForSave) : [],
    friendlyClubsCycleKey: sr.friendlyClubsCycleKey || null,
    friendlyRefreshNonce: Number(sr.friendlyRefreshNonce) || 0,
    recentFriendlyNames: Array.isArray(sr.recentFriendlyNames) ? sr.recentFriendlyNames.slice(0, 6) : [],
    betaMgr: sr.betaMgr && typeof sr.betaMgr === "object" ? JSON.parse(JSON.stringify(sr.betaMgr)) : null,
    bench: serializedBench,
    newsIssues: Array.isArray(sr.newsIssues) ? sr.newsIssues.slice(0, 12) : [],
    unreadNews: Number(sr.unreadNews) || 0,
    activeNewsIdx: Number(sr.activeNewsIdx) || 0,
    preseason: serializePreseasonForSave(sr.preseason),
    cup: sr.cup
      ? {
          hasGroupStage: Boolean(sr.cup.hasGroupStage),
          phase: sr.cup.phase || (sr.cup.hasGroupStage ? ((sr.cup.roundIdx || 0) < 3 ? "GROUPS" : "KNOCKOUT") : "KNOCKOUT"),
          active: Boolean(sr.cup.active),
          userEliminated: Boolean(sr.cup.userEliminated),
          userChampion: Boolean(sr.cup.userChampion),
          roundIdx: Number(sr.cup.roundIdx) || 0,
          roundNames: Array.isArray(sr.cup.roundNames) ? [...sr.cup.roundNames] : [],
          groups: Array.isArray(sr.cup.groups)
            ? sr.cup.groups.map((g) => ({
                name: g?.name || "",
                teams: (g?.teams || []).map((tm) => ({
                  id: tm.id,
                  name: tm.name,
                  isUser: Boolean(tm.isUser),
                  division: tm.division || "",
                  pts: Number(tm.pts) || 0,
                  p: Number(tm.p) || 0,
                  w: Number(tm.w) || 0,
                  d: Number(tm.d) || 0,
                  l: Number(tm.l) || 0,
                  gf: Number(tm.gf) || 0,
                  ga: Number(tm.ga) || 0,
                  gd: Number(tm.gd) || 0
                })),
                schedule: (g?.schedule || []).map((rnd) => (rnd || []).map((m) => ({ ...m })))
              }))
            : [],
          rounds: (sr.cup.rounds || []).map((rnd) => (rnd || []).map(serializeTie)),
          qualifiedIds: Array.isArray(sr.cup.qualifiedIds) ? [...sr.cup.qualifiedIds] : [],
          champion: serializeTeamRef(sr.cup.champion)
        }
      : null,
    playoffs: sr.playoffs
      ? {
          active: Boolean(sr.playoffs.active),
          roundIdx: Number(sr.playoffs.roundIdx) || 0,
          semis: (sr.playoffs.semis || []).map(serializeTie),
          final: serializeTie(sr.playoffs.final),
          winner: serializeTeamRef(sr.playoffs.winner)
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
    divisions: sr.divisions
      ? {
          serieA: serializeStoryLeagueForSave(sr.divisions.serieA),
          serieB: serializeStoryLeagueForSave(sr.divisions.serieB)
        }
      : null,
    league: serializeStoryLeagueForSave(sr.league)
  };
}

function hashStoryStringDeterministic(str) {
  let h = 2166136261;
  const s = String(str || "story_club");
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function migrateSavedStoryClubNames(league, preseason, cwc, newsIssues) {
  const realDbNamesByLower = new Map();
  (DB.teams || []).forEach((tm) => {
    const nm = String(tm?.name || "").trim();
    if (nm) realDbNamesByLower.set(nm.toLowerCase(), nm);
  });

  const collectClubObjects = () => {
    const out = [];
    if (Array.isArray(league?.teams)) out.push(...league.teams);
    if (Array.isArray(preseason?.friendlyClubs)) out.push(...preseason.friendlyClubs);
    if (cwc?.playInOpp) out.push(cwc.playInOpp);
    (cwc?.groups || []).forEach((g) => {
      if (Array.isArray(g?.teams)) out.push(...g.teams);
    });
    const br = cwc?.bracket;
    if (br) {
      (br.qf || []).forEach((tie) => { if (tie?.a) out.push(tie.a); if (tie?.b) out.push(tie.b); });
      (br.sf || []).forEach((tie) => { if (tie?.a) out.push(tie.a); if (tie?.b) out.push(tie.b); });
      if (br.final?.a) out.push(br.final.a);
      if (br.final?.b) out.push(br.final.b);
    }
    return out.filter(Boolean);
  };

  const allClubs = collectClubObjects();
  const usedNorm = new Set();
  allClubs.forEach((tm) => {
    if (tm.isUser) return;
    const nm = String(tm.name || "").trim();
    const low = nm.toLowerCase();
    if (nm && !realDbNamesByLower.has(low)) {
      usedNorm.add(low);
    }
  });

  let fallbackSeq = 1;
  const pickDeterministicName = (seedStr) => {
    const pool = STORY_INVENTED_CLUB_NAMES;
    const h = hashStoryStringDeterministic(seedStr);
    for (let i = 0; i < pool.length; i++) {
      const cand = pool[(h + i) % pool.length];
      const low = cand.toLowerCase();
      if (!usedNorm.has(low)) {
        usedNorm.add(low);
        return cand;
      }
    }
    while (true) {
      const fb = `Inazuma United ${fallbackSeq++}`;
      const low = fb.toLowerCase();
      if (!usedNorm.has(low)) {
        usedNorm.add(low);
        return fb;
      }
    }
  };

  const migratedById = new Map();
  const renamedExactByLower = new Map(); // lower(oldRealName) -> { oldName, newName }
  const teamById = new Map();

  allClubs.forEach((tm) => {
    if (tm.isUser) {
      if (tm.id) teamById.set(String(tm.id), tm);
      return;
    }
    const oldName = String(tm.name || "").trim();
    const oldLower = oldName.toLowerCase();
    const needsMigration = !oldName || realDbNamesByLower.has(oldLower);
    if (needsMigration) {
      let newName = tm.id ? migratedById.get(String(tm.id)) : null;
      if (!newName) {
        newName = pickDeterministicName(String(tm.id || tm.sourceTeamId || oldName || "club"));
        if (tm.id) migratedById.set(String(tm.id), newName);
      }
      if (oldName) {
        renamedExactByLower.set(oldLower, {
          oldName: realDbNamesByLower.get(oldLower) || oldName,
          newName
        });
      }
      tm.name = newName;
    }
    if (tm.id) teamById.set(String(tm.id), tm);
  });

  const syncTeamRef = (refObj) => {
    if (!refObj || refObj.isUser) return;
    if (refObj.id && teamById.has(String(refObj.id))) {
      refObj.name = teamById.get(String(refObj.id)).name;
      return;
    }
    const low = String(refObj.name || "").trim().toLowerCase();
    if (low && renamedExactByLower.has(low)) {
      refObj.name = renamedExactByLower.get(low).newName;
    }
  };

  if (cwc?.bracket) {
    (cwc.bracket.qf || []).forEach((tie) => syncTeamRef(tie?.winner));
    (cwc.bracket.sf || []).forEach((tie) => syncTeamRef(tie?.winner));
    syncTeamRef(cwc.bracket.final?.winner);
    syncTeamRef(cwc.bracket.champion);
  }

  const resolveMigratedName = (teamId, curName) => {
    if (teamId && teamById.has(String(teamId))) {
      return teamById.get(String(teamId)).name;
    }
    const low = String(curName || "").trim().toLowerCase();
    if (low && renamedExactByLower.has(low)) {
      return renamedExactByLower.get(low).newName;
    }
    return curName;
  };

  if (league?.playerStats && typeof league.playerStats === "object") {
    Object.values(league.playerStats).forEach((ps) => {
      if (!ps || ps.isUser) return;
      ps.teamName = resolveMigratedName(ps.teamId, ps.teamName);
      if (!ps.teamEmblem && ps.teamId && teamById.has(String(ps.teamId))) {
        ps.teamEmblem = teamById.get(String(ps.teamId)).emblem || "";
      }
    });
  }

  if (Array.isArray(league?.lastRoundResults)) {
    league.lastRoundResults.forEach((r) => {
      if (!r || typeof r !== "object") return;
      r.homeName = resolveMigratedName(r.homeId, r.homeName);
      r.awayName = resolveMigratedName(r.awayId, r.awayName);
      if (!r.homeEmblem && r.homeId && teamById.has(String(r.homeId))) {
        r.homeEmblem = teamById.get(String(r.homeId)).emblem || "";
      }
      if (!r.awayEmblem && r.awayId && teamById.has(String(r.awayId))) {
        r.awayEmblem = teamById.get(String(r.awayId)).emblem || "";
      }
    });
  }

  if (Array.isArray(league?.lastUserMatchRatings)) {
    league.lastUserMatchRatings.forEach((r) => {
      if (!r || r.isUser) return;
      r.teamName = resolveMigratedName(r.teamId, r.teamName);
    });
  }

  const replacementsSorted = [...renamedExactByLower.values()]
    .filter((p) => p.oldName && p.newName && p.oldName !== p.newName)
    .sort((a, b) => b.oldName.length - a.oldName.length);

  const replaceClubNamesInText = (text) => {
    if (!text || replacementsSorted.length === 0) return text;
    let out = String(text);
    replacementsSorted.forEach(({ oldName, newName }) => {
      const escaped = oldName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      out = out.replace(new RegExp(escaped, "gi"), newName);
    });
    return out;
  };

  if (Array.isArray(newsIssues)) {
    newsIssues.forEach((iss) => {
      if (!iss || typeof iss !== "object") return;
      iss.headline = replaceClubNamesInText(iss.headline);
      iss.subhead = replaceClubNamesInText(iss.subhead);
      if (iss.featuredMatch && typeof iss.featuredMatch === "object") {
        iss.featuredMatch.homeName = resolveMigratedName(iss.featuredMatch.homeId, iss.featuredMatch.homeName);
        iss.featuredMatch.awayName = resolveMigratedName(iss.featuredMatch.awayId, iss.featuredMatch.awayName);
      }
      if (Array.isArray(iss.scores)) {
        iss.scores = iss.scores.map((sc) => {
          if (typeof sc === "string") return replaceClubNamesInText(sc);
          if (sc && typeof sc === "object") {
            return {
              ...sc,
              homeName: resolveMigratedName(sc.homeId, sc.homeName),
              awayName: resolveMigratedName(sc.awayId, sc.awayName)
            };
          }
          return sc;
        });
      }
      if (iss.spotlight && typeof iss.spotlight === "object") {
        iss.spotlight.teamName = resolveMigratedName(iss.spotlight.teamId, iss.spotlight.teamName);
      }
      if (Array.isArray(iss.radar)) {
        iss.radar.forEach((r) => {
          if (!r || typeof r !== "object") return;
          r.clubName = resolveMigratedName(r.clubId, r.clubName);
          r.detail = replaceClubNamesInText(r.detail);
        });
      }
      if (Array.isArray(iss.bestXI)) {
        iss.bestXI.forEach((bx) => {
          if (!bx || bx.isUser) return;
          bx.teamName = resolveMigratedName(bx.teamId, bx.teamName);
        });
      }
    });
  }
}

function deserializeStoryLeagueFromSave(rawLg, idxMap) {
  if (!rawLg) return null;
  return {
    ...rawLg,
    teams: (rawLg.teams || []).map((tm) => deserializeLivingTeamFromSave(tm, idxMap))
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

  const divSerieA = raw.divisions?.serieA ? deserializeStoryLeagueFromSave(raw.divisions.serieA, idxMap) : null;
  const divSerieB = raw.divisions?.serieB ? deserializeStoryLeagueFromSave(raw.divisions.serieB, idxMap) : null;
  // Auto-migra saves schema v1 (apenas sr.league em Série A) para schema v2 e preserva referência única sr.league === sr.divisions[ativa]
  const division = raw.division === "SERIE_B" ? "SERIE_B" : "SERIE_A";
  let league = raw.league ? deserializeStoryLeagueFromSave(raw.league, idxMap) : null;
  if (!league) league = division === "SERIE_B" ? divSerieB : divSerieA;
  const divisions = {
    serieA: division === "SERIE_A" ? league : divSerieA,
    serieB: division === "SERIE_B" ? league : divSerieB
  };

  const friendlyClubs = Array.isArray(raw.friendlyClubs)
    ? raw.friendlyClubs.map((fc) => deserializeLivingTeamFromSave(fc, idxMap)).filter(Boolean)
    : [];
  const preseason = raw.preseason
    ? {
        ...raw.preseason,
        friendlyClubs: (raw.preseason.friendlyClubs || []).map((fc) => deserializeLivingTeamFromSave(fc, idxMap))
      }
    : null;
  if (preseason) {
    ensurePreseasonDayFields(preseason);
  }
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

  const newsIssues = Array.isArray(raw.newsIssues) ? JSON.parse(JSON.stringify(raw.newsIssues)) : [];
  migrateSavedStoryClubNames(league, preseason, cwc, newsIssues);

  const restoredPhase = raw.phase === "PRESEASON" ? "SERIE_A" : (raw.phase || "SERIE_A");
  const fallbackCalDay = restoredPhase === "CWC"
    ? 68
    : 1 + (Number(league?.roundIndex) || 0) * 4;
  const calDay = Number.isFinite(Number(raw.calendarDay)) && Number(raw.calendarDay) >= 1 ? Math.round(Number(raw.calendarDay)) : fallbackCalDay;
  const out = {
    schemaVersion: 2,
    progressionModel: raw.progressionModel || null,
    active: Boolean(raw.active),
    wip: true,
    phase: restoredPhase,
    seasonNumber: Math.max(1, Number(raw.seasonNumber) || 1),
    division,
    activeTableTab: raw.activeTableTab || division,
    calendarDay: calDay,
    calendar: raw.calendar ? JSON.parse(JSON.stringify(raw.calendar)) : null,
    careerHistory: Array.isArray(raw.careerHistory) ? JSON.parse(JSON.stringify(raw.careerHistory)) : [],
    rivalries: raw.rivalries && typeof raw.rivalries === "object" ? JSON.parse(JSON.stringify(raw.rivalries)) : {},
    dailyRoutine: raw.dailyRoutine && typeof raw.dailyRoutine === "object" ? JSON.parse(JSON.stringify(raw.dailyRoutine)) : {
      teamFocus: "geral",
      teamIntensity: "normal",
      secretSlots: [],
      coopTraining: { playerRefs: [], moveCat: "SH" },
      physioRefs: []
    },
    trainingProgress: raw.trainingProgress && typeof raw.trainingProgress === "object" ? JSON.parse(JSON.stringify(raw.trainingProgress)) : { keshin: {}, move: {}, coop: {} },
    weeklyPlan: raw.weeklyPlan && typeof raw.weeklyPlan === "object" ? JSON.parse(JSON.stringify(raw.weeklyPlan)) : null,
    weeklyPlanCycleKey: raw.weeklyPlanCycleKey || null,
    lastAnnouncedDayKey: raw.lastAnnouncedDayKey || null,
    _lastCwcAnnouncedStageIdx: Number.isFinite(Number(raw._lastCwcAnnouncedStageIdx)) ? Number(raw._lastCwcAnnouncedStageIdx) : -1,
    _usedStoryLineKeys: Array.isArray(raw._usedStoryLineKeys) ? raw._usedStoryLineKeys.slice(-60) : [],
    usedFullNames: Array.isArray(raw.usedFullNames) ? [...raw.usedFullNames] : [],
    leagueFullNames: Array.isArray(raw.leagueFullNames) ? [...raw.leagueFullNames] : [],
    usedEmblemFamilies: Array.isArray(raw.usedEmblemFamilies) ? [...raw.usedEmblemFamilies] : [],
    freeAgentPool: Array.isArray(raw.freeAgentPool) ? [...raw.freeAgentPool] : [],
    formerPlayers: Array.isArray(raw.formerPlayers) ? JSON.parse(JSON.stringify(raw.formerPlayers)) : [],
    friendlyClubs,
    friendlyClubsCycleKey: raw.friendlyClubsCycleKey || null,
    friendlyRefreshNonce: Number(raw.friendlyRefreshNonce) || 0,
    recentFriendlyNames: Array.isArray(raw.recentFriendlyNames) ? raw.recentFriendlyNames.slice(0, 6) : [],
    betaMgr: raw.betaMgr && typeof raw.betaMgr === "object" ? JSON.parse(JSON.stringify(raw.betaMgr)) : null,
    bench,
    newsIssues,
    unreadNews: Number(raw.unreadNews) || 0,
    activeNewsIdx: Number(raw.activeNewsIdx) || 0,
    preseason,
    cup: raw.cup ? JSON.parse(JSON.stringify(raw.cup)) : null,
    playoffs: raw.playoffs ? JSON.parse(JSON.stringify(raw.playoffs)) : null,
    cwc,
    divisions,
    league
  };

  if (out.cup && !out.cup.playerStats) out.cup.playerStats = {};

  // Re-hidrata escudos nas refs da Copa Inazuma e Playoffs
  const rehydrateRefEmblem = (ref) => {
    if (!ref || ref.isUser) {
      if (ref?.isUser) ref.emblem = (typeof getActiveUserEmblem === "function" ? getActiveUserEmblem() : "") || UI.raimonEmblem || "";
      return;
    }
    const full = findFullStoryClubById(out, ref.id);
    if (full?.emblem) ref.emblem = full.emblem;
  };
  (out.cup?.groups || []).forEach((g) => (g?.teams || []).forEach(rehydrateRefEmblem));
  (out.cup?.rounds || []).forEach((rnd) => (rnd || []).forEach((m) => { rehydrateRefEmblem(m?.a); rehydrateRefEmblem(m?.b); rehydrateRefEmblem(m?.winner); }));
  if (out.cup?.champion) rehydrateRefEmblem(out.cup.champion);
  (out.playoffs?.semis || []).forEach((m) => { rehydrateRefEmblem(m?.a); rehydrateRefEmblem(m?.b); rehydrateRefEmblem(m?.winner); });
  if (out.playoffs?.final) { rehydrateRefEmblem(out.playoffs.final.a); rehydrateRefEmblem(out.playoffs.final.b); rehydrateRefEmblem(out.playoffs.final.winner); }

  if (!out.calendar) {
    out.calendar = buildStorySeasonCalendarSchedule(out);
    setStoryCalendarAbsDay(calDay, out);
  }
  if (typeof normalizeStoryProgressionSave === "function") {
    normalizeStoryProgressionSave(out);
  } else if (typeof purgeCompletedKeshinProgress === "function") {
    purgeCompletedKeshinProgress(out);
  }
  return out;
}
