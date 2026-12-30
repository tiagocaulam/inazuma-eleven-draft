const DB = window.INAZUMA_DB;
const UI = window.INAZUMA_UI || {};
const STORY_MAX_BENCH = 6;

function posIconHTML(role, small = false) {
  const src = UI["pos" + role];
  if (!src) return `<span>${role}</span>`;
  return `<img class="${small ? "pos-icon-sm" : "pos-icon-img"}" src="${src}" alt="${role}" title="${role}" />`;
}

function elemIconHTML(elemName, cls = "elem-icon-img") {
  const map = { Fogo: "elemFire", Vento: "elemWind", Floresta: "elemForest", Montanha: "elemMountain" };
  const src = UI[map[elemName]];
  if (!src) return `<span>${DB.elements[elemName]?.icon || "⚡"}</span>`;
  return `<img class="${cls}" src="${src}" alt="${elemName}" title="${elemName}" />`;
}

function moveIconHTML(cat, extraCls = "") {
  const src = UI["move" + cat];
  if (!src) return "";
  const cls = extraCls ? `move-icon-img ${extraCls}` : "move-icon-img";
  return `<img class="${cls}" src="${src}" alt="${cat}" />`;
}

function captainIconHTML(extraCls = "") {
  if (!UI.captain) return "";
  const cls = extraCls ? `captain-icon-img ${extraCls}` : "captain-icon-img";
  return `<img class="${cls}" src="${UI.captain}" alt="Capitão" title="Capitão" />`;
}

function formationIconHTML(extraCls = "") {
  if (!UI.formation) return "";
  const cls = extraCls ? `form-icon-img ${extraCls}` : "form-icon-img";
  return `<img class="${cls}" src="${UI.formation}" alt="" />`;
}

function ffLogoIconHTML(extraCls = "") {
  const src = UI.ffLogo || UI.raimonEmblem;
  if (!src) return "";
  const cls = extraCls ? `ff-mini-img ${extraCls}` : "ff-mini-img";
  return `<img class="${cls}" src="${src}" alt="FF" />`;
}

function buildMiniBallSVG(cls = "mini-ball-svg") {
  return `<svg class="${cls}" viewBox="0 0 28 28" aria-hidden="true"><defs><radialGradient id="ieBall3d" cx="34%" cy="28%" r="72%"><stop offset="0%" stop-color="#ffffff"/><stop offset="48%" stop-color="#f1f5f9"/><stop offset="80%" stop-color="#cbd5e1"/><stop offset="100%" stop-color="#64748b"/></radialGradient></defs><circle cx="14" cy="14" r="12.2" fill="url(#ieBall3d)" stroke="#0f172a" stroke-width="1.8"/><polygon points="14,8.6 18.6,12 16.8,17.4 11.2,17.4 9.4,12" fill="#0f172a"/><path d="M14 8.6 L14 2.2 M18.6 12 L24.8 9.6 M9.4 12 L3.2 9.6 M16.8 17.4 L21.4 23.8 M11.2 17.4 L6.6 23.8" stroke="#0f172a" stroke-width="1.4" stroke-linecap="round"/><ellipse cx="9.6" cy="8.2" rx="3.4" ry="1.9" transform="rotate(-28 9.6 8.2)" fill="rgba(255,255,255,0.72)"/></svg>`;
}

function hashTeamKitKey(str) {
  let h = 2166136261;
  const s = String(str || "rival");
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

const EMBLEM_KIT_CACHE = new Map();
const EMBLEM_KIT_PENDING = new Map();
const TEAM_EMBLEM_LOCAL_KEY = "inazuma_user_emblem_id_v1";

function rgbToHsl(r, g, b) {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const d = max - min;
  let h = 0;
  const l = (max + min) / 2;
  const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
  if (d !== 0) {
    if (max === rn) h = ((gn - bn) / d) % 6;
    else if (max === gn) h = (bn - rn) / d + 2;
    else h = (rn - gn) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  return { h, s, l };
}

function hslToHex(h, s, l) {
  const hn = ((h % 360) + 360) % 360;
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((hn / 60) % 2) - 1));
  const m = l - c / 2;
  let r = 0, g = 0, b = 0;
  if (hn < 60) { r = c; g = x; }
  else if (hn < 120) { r = x; g = c; }
  else if (hn < 180) { g = c; b = x; }
  else if (hn < 240) { g = x; b = c; }
  else if (hn < 300) { r = x; b = c; }
  else { r = c; b = x; }
  const toHex = (v) => Math.max(0, Math.min(255, Math.round((v + m) * 255))).toString(16).padStart(2, "0");
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function hexLuminance(hex) {
  const h = String(hex || "").replace("#", "");
  if (h.length !== 6) return 0.5;
  const r = parseInt(h.slice(0, 2), 16) / 255;
  const g = parseInt(h.slice(2, 4), 16) / 255;
  const b = parseInt(h.slice(4, 6), 16) / 255;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function darkenHex(hex, factor = 0.72) {
  const h = String(hex || "").replace("#", "");
  if (h.length !== 6) return "#0f172a";
  const r = Math.max(0, Math.min(255, Math.round(parseInt(h.slice(0, 2), 16) * factor)));
  const g = Math.max(0, Math.min(255, Math.round(parseInt(h.slice(2, 4), 16) * factor)));
  const b = Math.max(0, Math.min(255, Math.round(parseInt(h.slice(4, 6), 16) * factor)));
  return `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b.toString(16).padStart(2, "0")}`;
}

function extractEmblemKitFromImage(img, seedKey = "") {
  try {
    const size = 32;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return null;
    ctx.clearRect(0, 0, size, size);
    ctx.drawImage(img, 0, 0, size, size);
    const data = ctx.getImageData(0, 0, size, size).data;

    const buckets = Array.from({ length: 24 }, () => ({ w: 0, hSin: 0, hCos: 0, sSum: 0, lSum: 0 }));
    let whiteCount = 0;
    let darkCount = 0;
    let totalOpaque = 0;

    for (let i = 0; i < data.length; i += 4) {
      const a = data[i + 3];
      if (a <= 140) continue;
      totalOpaque++;
      const { h, s, l } = rgbToHsl(data[i], data[i + 1], data[i + 2]);
      if (l > 0.86 && s < 0.14) {
        whiteCount++;
      } else if (l < 0.18) {
        darkCount++;
      } else if (s >= 0.16 && l >= 0.08 && l <= 0.93) {
        const bi = Math.floor(h / 15) % 24;
        const w = 0.35 + s * 1.6;
        const rad = (h * Math.PI) / 180;
        buckets[bi].w += w;
        buckets[bi].hSin += Math.sin(rad) * w;
        buckets[bi].hCos += Math.cos(rad) * w;
        buckets[bi].sSum += s * w;
        buckets[bi].lSum += l * w;
      }
    }
    if (totalOpaque < 10) return null;

    const ranked = buckets
      .map((b, idx) => ({ idx, ...b }))
      .filter((b) => b.w > 0)
      .sort((a, b) => b.w - a.w);

    const bucketToColor = (b) => {
      const hue = ((Math.atan2(b.hSin, b.hCos) * 180) / Math.PI + 360) % 360;
      const sat = Math.max(0.45, Math.min(0.92, b.sSum / b.w));
      const lum = Math.max(0.28, Math.min(0.68, b.lSum / b.w));
      return { hex: hslToHex(hue, sat, lum), hue, sat, lum };
    };

    let primaryHex = whiteCount > darkCount * 1.3 ? "#f8fafc" : "#1e293b";
    let primaryHue = 215;
    if (ranked.length > 0) {
      const pCol = bucketToColor(ranked[0]);
      primaryHex = pCol.hex;
      primaryHue = pCol.hue;
    }

    let accentHex = hexLuminance(primaryHex) < 0.45 ? "#f8fafc" : "#0f172a";
    if (ranked.length > 1) {
      const minAccentWeight = ranked[0].w * 0.18;
      const second = ranked.slice(1).find((b) => {
        if (b.w < minAccentWeight) return false;
        const bHue = ((Math.atan2(b.hSin, b.hCos) * 180) / Math.PI + 360) % 360;
        const diff = Math.abs(bHue - primaryHue);
        return Math.min(diff, 360 - diff) >= 40;
      });
      if (second) accentHex = bucketToColor(second).hex;
    }

    const patterns = ["center", "sash", "stripes", "chevron"];
    const pattern = patterns[hashTeamKitKey(seedKey || primaryHex) % patterns.length];
    const pLum = hexLuminance(primaryHex);
    const aLum = hexLuminance(accentHex);

    const field = {
      main: primaryHex,
      mainShade: darkenHex(primaryHex, 0.72),
      accent: accentHex,
      accent2: pLum < 0.45 ? "#f8fafc" : "#0f172a",
      short: aLum < 0.35 ? accentHex : "#0f172a",
      shortShade: "#020617",
      sock: primaryHex,
      sockStripe: accentHex,
      boot: accentHex,
      bootAccent: "#ffffff",
      pattern
    };

    const gkMain = hslToHex((primaryHue + 155) % 360, 0.78, 0.48);
    const gk = {
      main: gkMain,
      mainShade: darkenHex(gkMain, 0.70),
      accent: "#0f172a",
      accent2: "#fef08a",
      short: "#0f172a",
      shortShade: "#020617",
      sock: gkMain,
      sockStripe: "#f8fafc",
      boot: "#facc15",
      bootAccent: "#0f172a",
      glove: "#fde047",
      gloveShade: "#ca8a04",
      pattern: "gk"
    };

    return { field, gk };
  } catch {
    return null;
  }
}

function warmEmblemKitCache(emblemSrc, seedKey = "", onReady = null) {
  if (!emblemSrc || typeof Image === "undefined" || typeof document === "undefined") return;
  if (EMBLEM_KIT_CACHE.has(emblemSrc)) {
    if (typeof onReady === "function") onReady(EMBLEM_KIT_CACHE.get(emblemSrc));
    return;
  }
  if (EMBLEM_KIT_PENDING.has(emblemSrc)) {
    if (typeof onReady === "function") EMBLEM_KIT_PENDING.get(emblemSrc).push(onReady);
    return;
  }
  const waiters = typeof onReady === "function" ? [onReady] : [];
  EMBLEM_KIT_PENDING.set(emblemSrc, waiters);
  const img = new Image();
  img.onload = () => {
    const kit = extractEmblemKitFromImage(img, seedKey);
    if (kit) EMBLEM_KIT_CACHE.set(emblemSrc, kit);
    const list = EMBLEM_KIT_PENDING.get(emblemSrc) || [];
    EMBLEM_KIT_PENDING.delete(emblemSrc);
    if (kit) list.forEach((fn) => { try { fn(kit); } catch {} });
  };
  img.onerror = () => {
    EMBLEM_KIT_PENDING.delete(emblemSrc);
  };
  img.src = emblemSrc;
}

const HEAD_NORM_CACHE = new Map();
const HEAD_NORM_PENDING = new Map();

function isHeadSkinPixel(r, g, b, a) {
  return (
    a > 140 &&
    r > 88 &&
    g > 52 &&
    b > 32 &&
    r > g &&
    g >= b * 0.78 &&
    (r - b) >= 10 &&
    (r - b) <= 108 &&
    (r - g) <= 78 &&
    (g - b) <= 55
  );
}

function cropHeadOnlyDataUrl(img) {
  try {
    const size = 64;
    const srcCanvas = document.createElement("canvas");
    srcCanvas.width = size;
    srcCanvas.height = size;
    const sCtx = srcCanvas.getContext("2d", { willReadFrequently: true });
    if (!sCtx) return null;
    sCtx.clearRect(0, 0, size, size);
    const natW = img.naturalWidth || img.width || size;
    const natH = img.naturalHeight || img.height || size;
    const fitScale = Math.min(size / natW, size / natH);
    const fitW = natW * fitScale;
    const fitH = natH * fitScale;
    sCtx.drawImage(img, (size - fitW) / 2, (size - fitH) / 2, fitW, fitH);
    const imgData = sCtx.getImageData(0, 0, size, size);
    const data = imgData.data;

    let topY = size;
    let botY = -1;
    let midSum = 0;
    let midCnt = 0;
    let opaqueW = 0;
    const rowMinX = new Int16Array(size).fill(size);
    const rowMaxX = new Int16Array(size).fill(-1);

    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        if (data[(y * size + x) * 4 + 3] > 110) {
          if (x < rowMinX[y]) rowMinX[y] = x;
          if (x > rowMaxX[y]) rowMaxX[y] = x;
          if (y < topY) topY = y;
          if (y > botY) botY = y;
        }
      }
    }
    if (botY <= topY) return null;

    const opaqueH = botY - topY + 1;
    const upperEnd = Math.min(size - 1, Math.floor(topY + opaqueH * 0.65));
    for (let y = topY; y <= upperEnd; y++) {
      if (rowMaxX[y] >= rowMinX[y]) {
        const w = rowMaxX[y] - rowMinX[y] + 1;
        if (w > opaqueW) opaqueW = w;
        midSum += (rowMinX[y] + rowMaxX[y]) / 2;
        midCnt++;
      }
    }
    const roughCenterX = midCnt > 0 ? midSum / midCnt : size / 2;

    // 1) Calcula centro real da pele do rosto e largura do maxilar na faixa facial
    const faceBandStart = Math.max(0, Math.floor(topY + opaqueH * 0.30));
    const faceBandEnd = Math.min(size - 1, Math.floor(topY + opaqueH * 0.72));
    let faceXSum = 0;
    let faceXCnt = 0;
    let maxRowSkinW = 0;
    for (let y = faceBandStart; y <= faceBandEnd; y++) {
      let rMin = size;
      let rMax = -1;
      let rCnt = 0;
      const sx0 = Math.max(0, Math.floor(roughCenterX - 18));
      const sx1 = Math.min(size - 1, Math.ceil(roughCenterX + 18));
      for (let x = sx0; x <= sx1; x++) {
        const i = (y * size + x) * 4;
        if (isHeadSkinPixel(data[i], data[i + 1], data[i + 2], data[i + 3])) {
          faceXSum += x;
          faceXCnt++;
          if (x < rMin) rMin = x;
          if (x > rMax) rMax = x;
          rCnt++;
        }
      }
      if (rCnt >= 3 && rMax >= rMin) {
        const rw = rMax - rMin + 1;
        if (rw > maxRowSkinW && rw <= 34) maxRowSkinW = rw;
      }
    }
    const faceCenterX = faceXCnt >= 10 ? faceXSum / faceXCnt : roughCenterX;
    const faceSkinHalf = maxRowSkinW >= 8 ? Math.round(maxRowSkinW * 0.5) : Math.max(9, Math.round(opaqueW * 0.24));
    const chinScanHalf = Math.min(11, Math.max(8, faceSkinHalf - 1));
    const chinTipHalf = Math.max(7, Math.min(12, Math.round(faceSkinHalf * 0.85)));

    // 2) Detecta o limite exato do queixo pela pele, ignorando pixels escuros de boca/contorno
    const skinStart = Math.max(0, Math.floor(topY + opaqueH * 0.36));
    const skinEnd = Math.min(62, Math.floor(topY + opaqueH * 0.88));
    let lastSkinRow = -1;
    let nonSkinGap = 0;
    for (let y = skinStart; y <= skinEnd; y++) {
      let skinCount = 0;
      let darkOutlineCount = 0;
      const x0 = Math.max(0, Math.floor(faceCenterX - chinScanHalf));
      const x1 = Math.min(size - 1, Math.ceil(faceCenterX + chinScanHalf));
      for (let x = x0; x <= x1; x++) {
        const i = (y * size + x) * 4;
        const r = data[i], g = data[i + 1], b = data[i + 2], a = data[i + 3];
        if (isHeadSkinPixel(r, g, b, a)) skinCount++;
        else if (a > 110 && r < 55 && g < 55 && b < 55) darkOutlineCount++;
      }
      if (skinCount >= 2) {
        lastSkinRow = y;
        nonSkinGap = 0;
      } else if (lastSkinRow >= 0) {
        if (darkOutlineCount === 0) nonSkinGap++;
        else nonSkinGap += 0.5;
        if (nonSkinGap >= 3) break;
      }
    }
    const chinY =
      lastSkinRow >= 0
        ? Math.min(62, Math.max(Math.floor(topY + opaqueH * 0.66), lastSkinRow + 1))
        : Math.min(62, Math.round(topY + opaqueH * 0.82));

    // 3) Amostra cores do tronco/ombros estritamente abaixo do queixo (buckets RGB 16)
    const torsoBuckets = new Set();
    const qKey = (r, g, b) => `${r >> 4},${g >> 4},${b >> 4}`;
    const isTorsoColor = (r, g, b) => {
      const qr = r >> 4, qg = g >> 4, qb = b >> 4;
      for (let dr = -1; dr <= 1; dr++) {
        for (let dg = -1; dg <= 1; dg++) {
          for (let db = -1; db <= 1; db++) {
            if (torsoBuckets.has(`${qr + dr},${qg + dg},${qb + db}`)) return true;
          }
        }
      }
      return false;
    };
    for (let y = Math.min(size - 1, chinY + 2); y <= botY; y++) {
      for (let x = 0; x < size; x++) {
        const i = (y * size + x) * 4;
        const r = data[i], g = data[i + 1], b = data[i + 2], a = data[i + 3];
        if (a > 120 && !isHeadSkinPixel(r, g, b, a) && !(r < 42 && g < 42 && b < 42)) {
          torsoBuckets.add(qKey(r, g, b));
        }
      }
    }

    // 4) Remove ombros baixos abaixo do queixo E ombros/golas erguidos ao lado do rosto sem cortar pele
    for (let y = chinY + 2; y < size; y++) {
      for (let x = 0; x < size; x++) data[(y * size + x) * 4 + 3] = 0;
    }
    if (chinY + 1 < size) {
      const y = chinY + 1;
      for (let x = 0; x < size; x++) {
        const i = (y * size + x) * 4;
        if (Math.abs(x - faceCenterX) > chinTipHalf) data[i + 3] = 0;
        else data[i + 3] = Math.round(data[i + 3] * 0.45);
      }
    }
    const sideStart = Math.max(Math.floor(topY + opaqueH * 0.56), chinY - 8);
    if (torsoBuckets.size > 0) {
      const erased = new Uint8Array(size * size);
      for (let y = chinY; y >= sideStart; y--) {
        const lift = chinY - y;
        const sideLimit = Math.max(faceSkinHalf + 3, 12) + Math.floor(lift * 0.35);
        for (let x = 0; x < size; x++) {
          if (Math.abs(x - faceCenterX) <= sideLimit) continue;
          const idx = y * size + x;
          const i = idx * 4;
          const r = data[i], g = data[i + 1], b = data[i + 2], a = data[i + 3];
          if (a <= 40 || isHeadSkinPixel(r, g, b, a)) continue;
          const nearErased =
            (y + 1 < size && erased[(y + 1) * size + x]) ||
            (x > 0 && erased[idx - 1]) ||
            (x + 1 < size && erased[idx + 1]);
          const isDarkOutline = r < 52 && g < 52 && b < 52;
          if (isTorsoColor(r, g, b) || (isDarkOutline && nearErased)) {
            data[i + 3] = 0;
            erased[idx] = 1;
          }
        }
      }
    }
    sCtx.putImageData(imgData, 0, 0);

    let hMinX = size, hMaxX = -1, hMinY = size, hMaxY = -1;
    for (let y = 0; y <= Math.min(size - 1, chinY + 2); y++) {
      for (let x = 0; x < size; x++) {
        if (data[(y * size + x) * 4 + 3] > 45) {
          if (x < hMinX) hMinX = x;
          if (x > hMaxX) hMaxX = x;
          if (y < hMinY) hMinY = y;
          if (y > hMaxY) hMaxY = y;
        }
      }
    }
    if (hMaxX < hMinX || hMaxY < hMinY) return null;

    const hW = hMaxX - hMinX + 1;
    const hH = hMaxY - hMinY + 1;
    const outCanvas = document.createElement("canvas");
    outCanvas.width = size;
    outCanvas.height = size;
    const oCtx = outCanvas.getContext("2d");
    if (!oCtx) return null;
    oCtx.clearRect(0, 0, size, size);
    const scale = Math.min(58 / hW, 58 / hH);
    const drawW = hW * scale;
    const drawH = hH * scale;
    const drawX = (size - drawW) / 2;
    const drawY = Math.max(2, 62 - drawH);
    oCtx.imageSmoothingEnabled = true;
    oCtx.imageSmoothingQuality = "high";
    oCtx.drawImage(srcCanvas, hMinX, hMinY, hW, hH, drawX, drawY, drawW, drawH);
    return outCanvas.toDataURL("image/png");
  } catch {
    return null;
  }
}

function applyChibiHeadNormalization(imgEl, spriteSrc) {
  if (!imgEl || !spriteSrc || typeof document === "undefined" || typeof Image === "undefined") return;
  if (imgEl.dataset && imgEl.dataset.normSrc === spriteSrc) {
    if (HEAD_NORM_CACHE.has(spriteSrc)) {
      const cached = HEAD_NORM_CACHE.get(spriteSrc);
      if (cached && imgEl.src !== cached) imgEl.src = cached;
      if (imgEl.style) imgEl.style.transform = "";
    }
    return;
  }
  if (imgEl.dataset) imgEl.dataset.normSrc = spriteSrc;

  if (HEAD_NORM_CACHE.has(spriteSrc)) {
    const cropped = HEAD_NORM_CACHE.get(spriteSrc);
    if (cropped) imgEl.src = cropped;
    if (imgEl.style) imgEl.style.transform = "";
    return;
  }
  if (HEAD_NORM_PENDING.has(spriteSrc)) {
    HEAD_NORM_PENDING.get(spriteSrc).push(imgEl);
    return;
  }
  HEAD_NORM_PENDING.set(spriteSrc, [imgEl]);
  const probe = new Image();
  probe.onload = () => {
    const cropped = cropHeadOnlyDataUrl(probe);
    HEAD_NORM_CACHE.set(spriteSrc, cropped || null);
    const list = HEAD_NORM_PENDING.get(spriteSrc) || [];
    HEAD_NORM_PENDING.delete(spriteSrc);
    list.forEach((el) => {
      if (el && (!el.dataset || el.dataset.normSrc === spriteSrc)) {
        if (cropped) el.src = cropped;
        if (el.style) el.style.transform = "";
      }
    });
  };
  probe.onerror = () => {
    const list = HEAD_NORM_PENDING.get(spriteSrc) || [];
    HEAD_NORM_PENDING.delete(spriteSrc);
    list.forEach((el) => {
      if (el && el.dataset && el.dataset.normSrc === spriteSrc) delete el.dataset.normSrc;
    });
  };
  probe.src = spriteSrc;
}

function resolvePlayerChibiProfile(player, role, side, oppTeam) {
  const nameKey = `${player?.name || ""} ${player?.fullName || ""}`.toLowerCase();
  const teamKey = `${oppTeam?.id || ""} ${oppTeam?.name || ""}`.toLowerCase();
  const isGk = role === "GK";

  const build = typeof resolveCanonicalChibiBuild === "function"
    ? resolveCanonicalChibiBuild(player)
    : "normal";

  let skin = "#fcd8bf";
  let skinShade = "#dda889";
  if (/rococo|roniejo|teres|hijikata|sangoku|goujin|zanark|ozrock/.test(nameKey)) {
    skin = "#c98a5f";
    skinShade = "#9c633e";
  } else if (/kabeyama|someoka|amagi|saginuma|desarm|genda|endou|endo|domon|nishiki/.test(nameKey)) {
    skin = "#e4ab82";
    skinShade = "#be845d";
  }

  let hasCape = false;
  let capeColor = "#dc2626";
  let capeShade = "#991b1b";
  if (/kidou|jude/.test(nameKey)) {
    hasCape = true;
    capeColor = "#dc2626";
    capeShade = "#991b1b";
  } else if (/demonio/.test(nameKey)) {
    hasCape = true;
    capeColor = "#1d4ed8";
    capeShade = "#1e3a8a";
  } else if (/aphrodi|terumi/.test(nameKey)) {
    hasCape = true;
    capeColor = "#f8fafc";
    capeShade = "#cbd5e1";
  } else if (/zanark/.test(nameKey)) {
    hasCape = true;
    capeColor = "#7e22ce";
    capeShade = "#4c1d95";
  }

  const longSleeve = isGk || /fubuki|gouenji|hiroto|tsurugi|fidio|hakuryuu|nosaka|haizaki|shuu/.test(nameKey);
  const collarPop = /gouenji|tsurugi|kidou|jude|haizaki|zanark|fudou|hakuryuu/.test(nameKey);
  const isCaptain = Boolean(player?.isCaptain);
  const elemSlug = String(player?.element || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  let kit;
  const userEmblemId = typeof getActiveUserEmblemId === "function" ? getActiveUserEmblemId() : "raimon";
  const userEmblemSrc = typeof getActiveUserEmblem === "function" ? getActiveUserEmblem() : "";
  const oppEmblemSrc = oppTeam?.emblem || "";

  if (side === "user" && userEmblemId !== "raimon" && userEmblemSrc) {
    const cachedUserKit = EMBLEM_KIT_CACHE.get(userEmblemSrc);
    if (cachedUserKit) {
      kit = isGk ? { ...cachedUserKit.gk } : { ...cachedUserKit.field, glove: skin, gloveShade: skinShade };
    } else {
      warmEmblemKitCache(userEmblemSrc, userEmblemId);
    }
  } else if (side !== "user" && oppEmblemSrc) {
    const cachedOppKit = EMBLEM_KIT_CACHE.get(oppEmblemSrc);
    if (cachedOppKit) {
      kit = isGk ? { ...cachedOppKit.gk } : { ...cachedOppKit.field, glove: skin, gloveShade: skinShade };
    } else {
      warmEmblemKitCache(oppEmblemSrc, teamKey);
    }
  }

  if (kit) {
    // já preenchido dinamicamente a partir das cores do emblema
  } else if (side === "user") {
    kit = isGk
      ? {
          main: "#f97316",
          mainShade: "#c2410c",
          accent: "#1e3a8a",
          accent2: "#fef08a",
          short: "#0f172a",
          shortShade: "#020617",
          sock: "#f97316",
          sockStripe: "#1e3a8a",
          boot: "#38bdf8",
          bootAccent: "#ffffff",
          glove: "#fde047",
          gloveShade: "#ca8a04",
          pattern: "gk"
        }
      : {
          main: "#facc15",
          mainShade: "#ca8a04",
          accent: "#1d4ed8",
          accent2: "#ffffff",
          short: "#1e3a8a",
          shortShade: "#0f172a",
          sock: "#facc15",
          sockStripe: "#1d4ed8",
          boot: "#f8fafc",
          bootAccent: "#2563eb",
          glove: "#fcd8bf",
          gloveShade: "#dda889",
          pattern: "raimon"
        };
  } else if (isGk) {
    const oppGreen = /teikoku|imperial|kingdom|senbayama/.test(teamKey);
    kit = oppGreen
      ? {
          main: "#7c3aed",
          mainShade: "#5b21b6",
          accent: "#1e1b4b",
          accent2: "#fde047",
          short: "#0f172a",
          shortShade: "#020617",
          sock: "#7c3aed",
          sockStripe: "#fde047",
          boot: "#fde047",
          bootAccent: "#0f172a",
          glove: "#fde047",
          gloveShade: "#ca8a04",
          pattern: "gk"
        }
      : {
          main: "#0d9488",
          mainShade: "#115e59",
          accent: "#0f172a",
          accent2: "#5eead4",
          short: "#0f172a",
          shortShade: "#020617",
          sock: "#14b8a6",
          sockStripe: "#0f172a",
          boot: "#facc15",
          bootAccent: "#0f172a",
          glove: "#f8fafc",
          gloveShade: "#cbd5e1",
          pattern: "gk"
        };
  } else if (/teikoku|imperial/.test(teamKey)) {
    kit = {
      main: "#14532d",
      mainShade: "#0b311b",
      accent: "#f8fafc",
      accent2: "#0f172a",
      short: "#0f172a",
      shortShade: "#020617",
      sock: "#14532d",
      sockStripe: "#f8fafc",
      boot: "#ef4444",
      bootAccent: "#ffffff",
      glove: skin,
      gloveShade: skinShade,
      pattern: "center"
    };
  } else if (/zeus/.test(teamKey)) {
    kit = {
      main: "#f8fafc",
      mainShade: "#cbd5e1",
      accent: "#eab308",
      accent2: "#fef08a",
      short: "#e2e8f0",
      shortShade: "#94a3b8",
      sock: "#f8fafc",
      sockStripe: "#eab308",
      boot: "#eab308",
      bootAccent: "#ffffff",
      glove: skin,
      gloveShade: skinShade,
      pattern: "sash"
    };
  } else if (/hakuren|alpino/.test(teamKey)) {
    kit = {
      main: "#f1f5f9",
      mainShade: "#cbd5e1",
      accent: "#0284c7",
      accent2: "#7dd3fc",
      short: "#0369a1",
      shortShade: "#0c4a6e",
      sock: "#f1f5f9",
      sockStripe: "#0284c7",
      boot: "#38bdf8",
      bootAccent: "#ffffff",
      glove: skin,
      gloveShade: skinShade,
      pattern: "center"
    };
  } else if (/oumihara|mar revolto/.test(teamKey)) {
    kit = {
      main: "#06b6d4",
      mainShade: "#0e7490",
      accent: "#fde047",
      accent2: "#ecfeff",
      short: "#0f172a",
      shortShade: "#020617",
      sock: "#06b6d4",
      sockStripe: "#fde047",
      boot: "#facc15",
      bootAccent: "#0e7490",
      glove: skin,
      gloveShade: skinShade,
      pattern: "sash"
    };
  } else if (/kidokawa/.test(teamKey)) {
    kit = {
      main: "#dc2626",
      mainShade: "#991b1b",
      accent: "#f8fafc",
      accent2: "#1e293b",
      short: "#0f172a",
      shortShade: "#020617",
      sock: "#dc2626",
      sockStripe: "#f8fafc",
      boot: "#f8fafc",
      bootAccent: "#dc2626",
      glove: skin,
      gloveShade: skinShade,
      pattern: "stripes"
    };
  } else if (/occult|shadow|dark_emperors|ogre/.test(teamKey)) {
    kit = {
      main: "#312e81",
      mainShade: "#1e1b4b",
      accent: "#c084fc",
      accent2: "#f43f5e",
      short: "#0f172a",
      shortShade: "#020617",
      sock: "#312e81",
      sockStripe: "#c084fc",
      boot: "#a855f7",
      bootAccent: "#f8fafc",
      glove: skin,
      gloveShade: skinShade,
      pattern: "chevron"
    };
  } else if (/prominence|fire_dragon/.test(teamKey)) {
    kit = {
      main: "#b91c1c",
      mainShade: "#7f1d1d",
      accent: "#fb923c",
      accent2: "#fde047",
      short: "#111827",
      shortShade: "#020617",
      sock: "#b91c1c",
      sockStripe: "#fde047",
      boot: "#f97316",
      bootAccent: "#fef08a",
      glove: skin,
      gloveShade: skinShade,
      pattern: "chevron"
    };
  } else if (/diamond_dust/.test(teamKey)) {
    kit = {
      main: "#e0f2fe",
      mainShade: "#bae6fd",
      accent: "#0369a1",
      accent2: "#38bdf8",
      short: "#1e293b",
      shortShade: "#0f172a",
      sock: "#e0f2fe",
      sockStripe: "#0369a1",
      boot: "#0ea5e9",
      bootAccent: "#ffffff",
      glove: skin,
      gloveShade: skinShade,
      pattern: "chevron"
    };
  } else if (/gemini|epsilon|genesis|alius|aliea|chaos|protocol_omega|ixal|eisei/.test(teamKey)) {
    kit = {
      main: "#1e1b4b",
      mainShade: "#0f0d2a",
      accent: "#38bdf8",
      accent2: "#f43f5e",
      short: "#0f172a",
      shortShade: "#020617",
      sock: "#1d4ed8",
      sockStripe: "#38bdf8",
      boot: "#f43f5e",
      bootAccent: "#38bdf8",
      glove: skin,
      gloveShade: skinShade,
      pattern: "chevron"
    };
  } else if (/inazuma_japan|neo_japan|orpheus|unicorn/.test(teamKey)) {
    kit = {
      main: "#1d4ed8",
      mainShade: "#1e3a8a",
      accent: "#f8fafc",
      accent2: "#ef4444",
      short: "#f8fafc",
      shortShade: "#cbd5e1",
      sock: "#1d4ed8",
      sockStripe: "#f8fafc",
      boot: "#ef4444",
      bootAccent: "#ffffff",
      glove: skin,
      gloveShade: skinShade,
      pattern: "center"
    };
  } else if (/empire/.test(teamKey)) {
    kit = {
      main: "#38bdf8",
      mainShade: "#0284c7",
      accent: "#f8fafc",
      accent2: "#0f172a",
      short: "#0f172a",
      shortShade: "#020617",
      sock: "#f8fafc",
      sockStripe: "#38bdf8",
      boot: "#0f172a",
      bootAccent: "#38bdf8",
      glove: skin,
      gloveShade: skinShade,
      pattern: "stripes"
    };
  } else if (/kingdom/.test(teamKey)) {
    kit = {
      main: "#16a34a",
      mainShade: "#15803d",
      accent: "#facc15",
      accent2: "#1d4ed8",
      short: "#1d4ed8",
      shortShade: "#1e3a8a",
      sock: "#facc15",
      sockStripe: "#16a34a",
      boot: "#facc15",
      bootAccent: "#16a34a",
      glove: skin,
      gloveShade: skinShade,
      pattern: "center"
    };
  } else if (/little_gigant/.test(teamKey)) {
    kit = {
      main: "#dc2626",
      mainShade: "#991b1b",
      accent: "#facc15",
      accent2: "#ffffff",
      short: "#f8fafc",
      shortShade: "#cbd5e1",
      sock: "#dc2626",
      sockStripe: "#facc15",
      boot: "#f8fafc",
      bootAccent: "#dc2626",
      glove: skin,
      gloveShade: skinShade,
      pattern: "center"
    };
  } else if (/knights_of_queen/.test(teamKey)) {
    kit = {
      main: "#be123c",
      mainShade: "#881337",
      accent: "#facc15",
      accent2: "#f8fafc",
      short: "#f8fafc",
      shortShade: "#cbd5e1",
      sock: "#be123c",
      sockStripe: "#facc15",
      boot: "#f8fafc",
      bootAccent: "#be123c",
      glove: skin,
      gloveShade: skinShade,
      pattern: "sash"
    };
  } else if (/chrono_storm|earth_eleven|shinsei_raimon|inakuni/.test(teamKey)) {
    kit = {
      main: "#2563eb",
      mainShade: "#1e3a8a",
      accent: "#facc15",
      accent2: "#f8fafc",
      short: "#0f172a",
      shortShade: "#020617",
      sock: "#2563eb",
      sockStripe: "#facc15",
      boot: "#facc15",
      bootAccent: "#1e3a8a",
      glove: skin,
      gloveShade: skinShade,
      pattern: "sash"
    };
  } else {
    const palettes = [
      { main: "#dc2626", mainShade: "#991b1b", accent: "#f8fafc", accent2: "#1e293b", short: "#111827", shortShade: "#020617", sock: "#dc2626", sockStripe: "#f8fafc", boot: "#f8fafc", bootAccent: "#dc2626", pattern: "center" },
      { main: "#881337", mainShade: "#4c0519", accent: "#facc15", accent2: "#f8fafc", short: "#0f172a", shortShade: "#020617", sock: "#881337", sockStripe: "#facc15", boot: "#facc15", bootAccent: "#881337", pattern: "sash" },
      { main: "#6d28d9", mainShade: "#4c1d95", accent: "#e2e8f0", accent2: "#38bdf8", short: "#0f172a", shortShade: "#020617", sock: "#6d28d9", sockStripe: "#e2e8f0", boot: "#e2e8f0", bootAccent: "#6d28d9", pattern: "chevron" },
      { main: "#0f766e", mainShade: "#134e4a", accent: "#f8fafc", accent2: "#38bdf8", short: "#0f172a", shortShade: "#020617", sock: "#0f766e", sockStripe: "#f8fafc", boot: "#38bdf8", bootAccent: "#0f172a", pattern: "stripes" },
      { main: "#ea580c", mainShade: "#9a3412", accent: "#0f172a", accent2: "#f8fafc", short: "#111827", shortShade: "#020617", sock: "#ea580c", sockStripe: "#0f172a", boot: "#f8fafc", bootAccent: "#ea580c", pattern: "center" },
      { main: "#059669", mainShade: "#065f46", accent: "#f8fafc", accent2: "#0f172a", short: "#0f172a", shortShade: "#020617", sock: "#059669", sockStripe: "#f8fafc", boot: "#f8fafc", bootAccent: "#059669", pattern: "sash" }
    ];
    const picked = palettes[hashTeamKitKey(teamKey) % palettes.length];
    kit = { ...picked, glove: skin, gloveShade: skinShade };
  }

  return { build, skin, skinShade, isGk, isCaptain, hasCape, capeColor, capeShade, longSleeve, collarPop, kit, elemSlug };
}

const CHIBI_TONE_RAMP_CACHE = new Map();

function chibiHexToRgb(hex) {
  const raw = String(hex || "#888888").replace("#", "");
  const h = raw.length === 3 ? raw.split("").map((c) => c + c).join("") : raw;
  const n = parseInt(h, 16);
  if (Number.isNaN(n)) return [136, 136, 136];
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function chibiRgbToHex(r, g, b) {
  const c = (v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0");
  return `#${c(r)}${c(g)}${c(b)}`;
}

function chibiRgbToHls(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return [0, l, 0];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = 0;
  if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
  else if (max === g) h = (b - r) / d + 2;
  else h = (r - g) / d + 4;
  return [h * 60, l, s];
}

function chibiHlsToHex(hd, l, s) {
  const h = (((hd % 360) + 360) % 360) / 360;
  l = Math.max(0, Math.min(1, l));
  s = Math.max(0, Math.min(1, s));
  if (s === 0) return chibiRgbToHex(l * 255, l * 255, l * 255);
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  const hue2rgb = (t) => {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  };
  return chibiRgbToHex(hue2rgb(h + 1 / 3) * 255, hue2rgb(h) * 255, hue2rgb(h - 1 / 3) * 255);
}

function chibiMoveHue(h, target, amt) {
  const diff = ((target - h + 540) % 360) - 180;
  return (h + diff * amt + 360) % 360;
}

function chibiMakeToneRamp(baseHex) {
  const key = String(baseHex || "#888888").toLowerCase();
  const cached = CHIBI_TONE_RAMP_CACHE.get(key);
  if (cached) return cached;
  const [r, g, b] = chibiHexToRgb(key);
  const [hd, l, s] = chibiRgbToHls(r, g, b);
  let ramp;
  if (s < 0.16 && l > 0.78) {
    ramp = { hi: "#ffffff", base: key, shade: chibiHlsToHex(214, Math.max(0.58, l - 0.24), 0.18), out: chibiHlsToHex(218, 0.42, 0.22) };
  } else if (l < 0.16) {
    ramp = { hi: chibiHlsToHex(chibiMoveHue(hd, 220, 0.2), Math.min(0.32, l + 0.14), Math.max(0.12, s)), base: key, shade: chibiHlsToHex(232, Math.max(0.05, l - 0.05), Math.min(0.4, s + 0.1)), out: "#070b14" };
  } else if (hd >= 38 && hd <= 70 && s > 0.45) {
    ramp = { hi: chibiHlsToHex(chibiMoveHue(hd, 56, 0.4), Math.min(0.90, l + 0.18), Math.min(1, s)), base: key, shade: chibiHlsToHex(chibiMoveHue(hd, 32, 0.72), Math.max(0.36, l - 0.11), Math.min(1, s * 1.02)), out: chibiHlsToHex(chibiMoveHue(hd, 30, 0.85), Math.max(0.22, l - 0.30), Math.max(0.55, s * 0.85)) };
  } else if (hd >= 12 && hd < 38 && l > 0.50) {
    ramp = { hi: chibiHlsToHex(chibiMoveHue(hd, 40, 0.25), Math.min(0.92, l + 0.10), Math.min(1, s)), base: key, shade: chibiHlsToHex(chibiMoveHue(hd, 16, 0.50), Math.max(0.44, l - 0.14), Math.min(1, s * 0.92)), out: chibiHlsToHex(chibiMoveHue(hd, 6, 0.75), Math.max(0.22, l - 0.40), Math.min(0.65, s * 0.55)) };
  } else if (hd <= 18 || hd >= 342) {
    ramp = { hi: chibiHlsToHex(chibiMoveHue(hd, 16, 0.35), Math.min(0.76, l + 0.14), Math.min(1, s * 0.96)), base: key, shade: chibiHlsToHex(chibiMoveHue(hd, 352, 0.45), Math.max(0.14, l - 0.16), Math.min(1, s * 1.04)), out: chibiHlsToHex(chibiMoveHue(hd, 348, 0.55), Math.max(0.08, l - 0.32), Math.min(0.88, s * 0.85)) };
  } else {
    ramp = { hi: chibiHlsToHex(chibiMoveHue(hd, 52, 0.18), Math.min(0.88, l + 0.15), Math.max(0.1, s * 0.95)), base: key, shade: chibiHlsToHex(chibiMoveHue(hd, 236, 0.24), Math.max(0.10, l - 0.13), Math.min(1, s * 1.06)), out: chibiHlsToHex(chibiMoveHue(hd, 232, 0.36), Math.max(0.08, l - 0.26), Math.min(0.95, s * 0.90 + 0.10)) };
  }
  CHIBI_TONE_RAMP_CACHE.set(key, ramp);
  return ramp;
}

function buildChibiV2Palette(profile) {
  const { kit, skin, isGk, capeColor } = profile;
  const skinR = chibiMakeToneRamp(skin || "#febb7d");
  const mainR = chibiMakeToneRamp(kit.main || "#facc15");
  const accR = chibiMakeToneRamp(kit.accent || "#1d4ed8");
  const acc2R = chibiMakeToneRamp(kit.accent2 || "#f8fafc");
  const slvR = kit.pattern === "raimon" ? accR : mainR;
  const shR = chibiMakeToneRamp(kit.short || "#1e3a8a");
  const soR = chibiMakeToneRamp(kit.sock || kit.main || "#facc15");
  const sosR = chibiMakeToneRamp(kit.sockStripe || kit.accent || "#1d4ed8");
  const btR = chibiMakeToneRamp(kit.boot || "#f8fafc");
  const btaR = chibiMakeToneRamp(kit.bootAccent || kit.accent || "#1d4ed8");
  const glvR = chibiMakeToneRamp((isGk && kit.glove) ? kit.glove : "#fcd02d");
  const capeR = chibiMakeToneRamp(capeColor || "#dc2626");
  return {
    S: skinR.base, s: skinR.shade, t: skinR.out,
    M: mainR.base, m: mainR.shade, n: mainR.out,
    A: accR.base, a: accR.shade, q: accR.out,
    W: acc2R.base, w: acc2R.shade, u: acc2R.out,
    V: slvR.base, v: slvR.shade, z: slvR.out,
    H: shR.base, h: shR.shade, d: shR.out,
    K: soR.base, k: soR.shade, j: soR.out,
    X: sosR.base, x: sosR.shade,
    B: btR.base, b: btR.shade, o: btR.out, E: btaR.base,
    G: "#f8fafc", g: glvR.base, f: glvR.shade, e: glvR.out,
    P: capeR.base, p: capeR.shade, r: capeR.out,
    Y: "#facc15", R: "#dc2626", Q: "#450a0a"
  };
}

function renderPixelLayerPaths(layerMap, pal, extraCls = "") {
  if (!layerMap) return "";
  let out = "";
  for (const key in layerMap) {
    const d = layerMap[key];
    const fill = pal[key];
    if (!d || !fill) continue;
    out += `<path d="${d}" fill="${fill}"/>`;
  }
  return extraCls ? `<g class="${extraCls}">${out}</g>` : out;
}

function buildChibiBodySVG(profile) {
  const { kit, skin, skinShade, isGk, isCaptain, hasCape, capeColor, capeShade, longSleeve, collarPop } = profile;
  const build = profile.build || "normal";
  const o = "#0f172a";
  const m = kit.main;
  const ms = kit.mainShade;
  const a = kit.accent;
  const a2 = kit.accent2 || "#ffffff";
  const sh = kit.short;
  const shs = kit.shortShade || "#020617";
  const so = kit.sock;
  const sos = kit.sockStripe || a;
  const b = kit.boot;
  const ba = kit.bootAccent || a;
  const g = isGk ? kit.glove : skin;
  const gs = isGk ? kit.gloveShade : skinShade;

  // Sprite pixel art estilo Inazuma Eleven DS com base corporal e uniforme montado por cima
  const pixelAtlas = typeof window !== "undefined" ? window.CHIBI_PIXEL_SPRITES : (typeof globalThis !== "undefined" ? globalThis.CHIBI_PIXEL_SPRITES : null);
  const spriteBuild = build === "small" ? "small" : build === "tall" ? "tall" : build === "heavy" ? "heavy" : "normal";
  const spec = pixelAtlas && (pixelAtlas[spriteBuild] || pixelAtlas.normal);
  if (spec && spec.layers && spec.patterns) {
    const patKey = spec.patterns[kit.pattern] ? kit.pattern : "center";
    const L = spec.layers;
    const shd = spec.shadow || { cx: 14, cy: 36.8, rx: 10.1, ry: 2.0 };
    const svgCls = `pitch-chibi-svg is-pixel-chibi is-build-${build}${isCaptain ? " is-canon-captain" : ""}${isGk ? " is-gk-svg" : ""}`;

    if (spec.format === "v2-selout") {
      const pal = buildChibiV2Palette(profile);
      const P = spec.pivots || {};
      const originAttr = (pt) => pt ? ` style="transform-origin:${pt[0]}px ${pt[1]}px;"` : "";
      const capeHTML = hasCape ? `<g class="cb-cape"${originAttr(P.cape)}>${renderPixelLayerPaths(L.cape, pal)}</g>` : "";
      const slvBackHTML = renderPixelLayerPaths(longSleeve ? L.sleeveLongBack : L.sleeveShortBack, pal, "cb-sleeve-overlay");
      const slvFrontHTML = renderPixelLayerPaths(longSleeve ? L.sleeveLongFront : L.sleeveShortFront, pal, "cb-sleeve-overlay");
      const handBackHTML = renderPixelLayerPaths(isGk ? L.gkHandBack : L.handBack, pal);
      const handFrontHTML = renderPixelLayerPaths(isGk ? L.gkHandFront : L.handFront, pal);
      const legBackKitHTML = renderPixelLayerPaths(L.kitLegBack, pal, "cb-kit-leg-overlay");
      const legFrontKitHTML = renderPixelLayerPaths(L.kitLegFront, pal, "cb-kit-leg-overlay");
      const uniformHTML =
        renderPixelLayerPaths(spec.patterns[patKey], pal) +
        renderPixelLayerPaths(collarPop ? L.collarPop : L.collarNormal, pal) +
        renderPixelLayerPaths(L.shorts, pal);
      const armbandHTML = renderPixelLayerPaths(L.armband, pal, "cb-armband");

      const v2SvgCls = `${svgCls} is-v2-rig`;

      return `<svg class="${v2SvgCls}" viewBox="${spec.viewBox}" shape-rendering="crispEdges" aria-hidden="true">
      <ellipse class="cb-foot-shadow"${originAttr(P.shadow)} cx="${shd.cx}" cy="${shd.cy}" rx="${shd.rx}" ry="${shd.ry}" fill="rgba(2,6,23,0.46)"/>
      ${capeHTML}
      <g class="cb-arm-front"${originAttr(P.armFront)}>
        ${renderPixelLayerPaths(L.armFrontBase, pal)}
        ${slvFrontHTML}
        ${armbandHTML}
        ${handFrontHTML}
      </g>
      <g class="cb-leg-front"${originAttr(P.legFront)}>
        ${renderPixelLayerPaths(L.legFrontBase, pal)}
        ${legFrontKitHTML}
      </g>
      <g class="cb-leg-back"${originAttr(P.legBack)}>
        ${renderPixelLayerPaths(L.legBackBase, pal)}
        ${legBackKitHTML}
      </g>
      <g class="cb-torso"${originAttr(P.torso)}>
        ${renderPixelLayerPaths(L.torsoBase, pal)}
        <g class="cb-uniform-overlay">${uniformHTML}</g>
      </g>
      <g class="cb-arm-back"${originAttr(P.armBack)}>
        ${renderPixelLayerPaths(L.armBackBase, pal)}
        ${slvBackHTML}
        ${handBackHTML}
      </g>
    </svg>`;
    }

    const slvMain = kit.pattern === "raimon" ? a : m;
    const slvShade = kit.pattern === "raimon" ? a : ms;
    const pal = {
      o,
      skin,
      skinShade,
      m,
      ms,
      a,
      a2,
      sh,
      shs,
      so,
      sos,
      b,
      ba,
      g,
      gs,
      cape: capeColor || "#dc2626",
      capeShade: capeShade || "#991b1b",
      hi: "rgba(255,255,255,0.34)",
      backDim: "rgba(2,6,23,0.20)",
      y: "#facc15",
      r: "#dc2626"
    };
    const slvPal = { ...pal, m: slvMain, ms: slvShade };
    const capeHTML = hasCape ? `<g class="cb-cape">${renderPixelLayerPaths(L.cape, pal)}</g>` : "";
    const slvBackHTML = renderPixelLayerPaths(longSleeve ? L.sleeveLongBack : L.sleeveShortBack, slvPal, "cb-sleeve-overlay");
    const slvFrontHTML = renderPixelLayerPaths(longSleeve ? L.sleeveLongFront : L.sleeveShortFront, slvPal, "cb-sleeve-overlay");
    const handBackHTML = renderPixelLayerPaths(isGk ? L.gkHandBack : L.handBack, pal);
    const handFrontHTML = renderPixelLayerPaths(isGk ? L.gkHandFront : L.handFront, pal);
    const legBackKitHTML = renderPixelLayerPaths(L.kitLegBack, pal, "cb-kit-leg-overlay") + renderPixelLayerPaths(L.legBackDim, pal);
    const legFrontKitHTML = renderPixelLayerPaths(L.kitLegFront, pal, "cb-kit-leg-overlay");
    const uniformHTML =
      renderPixelLayerPaths(spec.patterns[patKey], pal) +
      renderPixelLayerPaths(collarPop ? L.collarPop : L.collarNormal, pal) +
      renderPixelLayerPaths(L.shorts, pal);
    const armbandHTML = renderPixelLayerPaths(L.armband, pal, "cb-armband");

    return `<svg class="${svgCls}" viewBox="${spec.viewBox}" shape-rendering="crispEdges" aria-hidden="true">
      <ellipse class="cb-foot-shadow" cx="${shd.cx}" cy="${shd.cy}" rx="${shd.rx}" ry="${shd.ry}" fill="rgba(2,6,23,0.46)"/>
      ${capeHTML}
      <g class="cb-arm-back">
        ${renderPixelLayerPaths(L.armBackBase, pal)}
        ${slvBackHTML}
        ${handBackHTML}
      </g>
      <g class="cb-leg-back">
        ${renderPixelLayerPaths(L.legBackBase, pal)}
        ${legBackKitHTML}
      </g>
      <g class="cb-leg-front">
        ${renderPixelLayerPaths(L.legFrontBase, pal)}
        ${legFrontKitHTML}
      </g>
      <g class="cb-torso">
        ${renderPixelLayerPaths(L.torsoBase, pal)}
        <g class="cb-uniform-overlay">${uniformHTML}</g>
      </g>
      <g class="cb-arm-front">
        ${renderPixelLayerPaths(L.armFrontBase, pal)}
        ${slvFrontHTML}
        ${armbandHTML}
        ${handFrontHTML}
      </g>
    </svg>`;
  }

  let jerseyPattern = "";
  if (kit.pattern === "raimon") {
    jerseyPattern = `
      <path d="M10.4 5.2 Q16 3.7 21.6 5.2 L20.4 8.2 Q16 9.0 11.6 8.2 Z" fill="${a}"/>
      <path d="M10.1 8.4 L12.0 8.5 L12.2 14.8 L9.8 14.5 Z" fill="${a}"/>
      <path d="M21.9 8.4 L20.0 8.5 L19.8 14.8 L22.2 14.5 Z" fill="${a}"/>
      <path d="M12.2 8.7 L13.1 8.8 L13.2 14.9 L12.2 14.8 Z" fill="${a2}" opacity="0.88"/>
      <circle cx="18.2" cy="9.9" r="1.15" fill="${a2}" stroke="${a}" stroke-width="0.55"/>
    `;
  } else if (kit.pattern === "stripes") {
    jerseyPattern = `
      <rect x="11.6" y="4.9" width="2.1" height="9.9" fill="${a}"/>
      <rect x="15.0" y="4.5" width="2.1" height="10.6" fill="${a}"/>
      <rect x="18.4" y="4.9" width="2.1" height="9.9" fill="${a}"/>
      <circle cx="18.3" cy="9.4" r="1.05" fill="${a2}" stroke="${o}" stroke-width="0.4"/>
    `;
  } else if (kit.pattern === "chevron") {
    jerseyPattern = `
      <path d="M10.3 6.8 L16 11.5 L21.7 6.8 L21.7 9.4 L16 14.1 L10.3 9.4 Z" fill="${a}"/>
      <path d="M12.2 7.2 L16 10.3 L19.8 7.2" fill="none" stroke="${a2}" stroke-width="0.9" stroke-linecap="round"/>
      <circle cx="16" cy="7.6" r="1.0" fill="${a2}"/>
    `;
  } else if (kit.pattern === "sash") {
    jerseyPattern = `
      <path d="M10.4 6.2 L13.2 4.8 L21.9 13.3 L19.2 14.9 Z" fill="${a}"/>
      <path d="M12.0 5.4 L13.1 4.9 L21.7 13.3 L20.7 13.8 Z" fill="${a2}" opacity="0.72"/>
      <circle cx="18.5" cy="8.2" r="1.05" fill="${a2}" stroke="${o}" stroke-width="0.45"/>
    `;
  } else if (kit.pattern === "gk") {
    jerseyPattern = `
      <path d="M11.6 6.8 L20.4 6.8 L19.6 13.2 L12.4 13.2 Z" fill="${a}" opacity="0.92"/>
      <path d="M12.8 8.3 L19.2 8.3" stroke="${a2}" stroke-width="1.0" stroke-linecap="round"/>
      <path d="M13.3 10.4 L18.7 10.4" stroke="${a2}" stroke-width="0.85" stroke-linecap="round" opacity="0.85"/>
    `;
  } else {
    jerseyPattern = `
      <rect x="14.2" y="4.5" width="3.6" height="10.7" fill="${a}"/>
      <path d="M10.4 6.2 L13.2 5.4 L13.2 7.0 L10.2 7.8 Z" fill="${a2}" opacity="0.65"/>
      <circle cx="18.5" cy="9.2" r="1.05" fill="${a2}" stroke="${o}" stroke-width="0.45"/>
    `;
  }

  const capeHTML = hasCape
    ? `<g class="cb-cape">
        <path d="M11.4 4.2 Q6.6 11.2 3.8 20.6 Q10.6 22.8 16.8 19.6 L19.2 4.6 Z" fill="${capeColor}" stroke="${o}" stroke-width="1.15" stroke-linejoin="round"/>
        <path d="M12.2 6.0 Q8.4 12.2 6.2 19.4 Q10.2 20.8 13.8 19.2 L15.2 6.0 Z" fill="${capeShade}" opacity="0.68"/>
      </g>`
    : "";

  const collarHTML = collarPop
    ? `<path d="M11.6 4.8 L10.4 1.6 L13.8 3.6 L16 5.2 L18.2 3.6 L21.6 1.6 L20.4 4.8 Z" fill="${a}" stroke="${o}" stroke-width="1.0" stroke-linejoin="round"/>`
    : `<path d="M12.4 4.8 Q16 7.0 19.6 4.8 L18.4 3.5 Q16 5.0 13.6 3.5 Z" fill="${a}" stroke="${o}" stroke-width="0.95" stroke-linejoin="round"/>`;

  const armBackHand = isGk
    ? `<ellipse cx="8.2" cy="14.4" rx="2.7" ry="2.6" fill="${gs}" stroke="${o}" stroke-width="1.05"/><rect x="7.1" y="12.0" width="2.4" height="1.6" rx="0.6" fill="${a}"/>`
    : `<circle cx="8.5" cy="13.9" r="1.85" fill="${gs}" stroke="${o}" stroke-width="1.05"/>`;

  const armFrontHand = isGk
    ? `<ellipse cx="23.8" cy="14.4" rx="2.8" ry="2.7" fill="${g}" stroke="${o}" stroke-width="1.05"/><ellipse cx="24.5" cy="13.7" rx="1.0" ry="0.7" fill="rgba(255,255,255,0.45)"/><rect x="22.4" y="12.0" width="2.7" height="1.7" rx="0.6" fill="${a}"/>`
    : `<circle cx="23.5" cy="13.9" r="1.85" fill="${g}" stroke="${o}" stroke-width="1.05"/>`;

  const svgCls = `pitch-chibi-svg${isCaptain ? " is-canon-captain" : ""}${isGk ? " is-gk-svg" : ""}`;

  return `<svg class="${svgCls}" viewBox="0 0 32 28" shape-rendering="geometricPrecision" aria-hidden="true">
    <ellipse class="cb-foot-shadow" cx="16" cy="26.4" rx="9.4" ry="2.0" fill="rgba(2,6,23,0.46)"/>
    ${capeHTML}
    <g class="cb-arm-back">
      <path d="M11.6 5.6 L8.6 7.4 L7.7 12.6 L10.6 12.8 L11.8 8.2 Z" fill="${longSleeve ? ms : skinShade}" stroke="${o}" stroke-width="1.05" stroke-linejoin="round"/>
      <path d="M11.8 5.2 Q9.5 5.8 8.3 8.0 L10.8 9.2 L12.3 7.1 Z" fill="${ms}" stroke="${o}" stroke-width="1.05" stroke-linejoin="round"/>
      ${armBackHand}
    </g>
    <g class="cb-leg-back">
      <path d="M11.6 15.6 Q13.5 14.3 15.3 15.6 L14.8 20.6 L11.4 20.4 Z" fill="${skinShade}" stroke="${o}" stroke-width="1.0" stroke-linejoin="round"/>
      <path d="M11.4 19.2 L14.8 19.4 L14.6 23.6 L11.2 23.4 Z" fill="${so}" stroke="${o}" stroke-width="1.0" stroke-linejoin="round"/>
      <path d="M11.4 19.2 L14.8 19.4 L14.6 23.6 L11.2 23.4 Z" fill="rgba(2,6,23,0.18)"/>
      <rect x="11.5" y="19.9" width="3.1" height="1.2" fill="${sos}" opacity="0.86"/>
      <path d="M10.8 23.0 L14.8 23.2 L17.0 25.0 Q17.3 26.2 16.0 26.5 L10.8 26.3 Q10.0 25.5 10.8 23.0 Z" fill="${b}" stroke="${o}" stroke-width="1.05" stroke-linejoin="round"/>
      <path d="M10.8 23.0 L14.8 23.2 L17.0 25.0 Q17.3 26.2 16.0 26.5 L10.8 26.3 Q10.0 25.5 10.8 23.0 Z" fill="rgba(2,6,23,0.20)"/>
      <path d="M13.6 23.8 L15.6 24.9" stroke="${ba}" stroke-width="1.0" stroke-linecap="round" opacity="0.85"/>
    </g>
    <g class="cb-leg-front">
      <path d="M16.7 15.6 Q18.6 14.3 20.5 15.6 L20.2 20.6 L16.8 20.6 Z" fill="${skin}" stroke="${o}" stroke-width="1.0" stroke-linejoin="round"/>
      <path d="M16.7 19.2 L20.3 19.2 L20.1 23.6 L16.6 23.6 Z" fill="${so}" stroke="${o}" stroke-width="1.0" stroke-linejoin="round"/>
      <rect x="16.9" y="19.9" width="3.2" height="1.2" fill="${sos}"/>
      <path d="M16.3 23.0 L20.4 23.1 L23.0 25.0 Q23.3 26.3 21.9 26.6 L16.2 26.4 Q15.5 25.6 16.3 23.0 Z" fill="${b}" stroke="${o}" stroke-width="1.05" stroke-linejoin="round"/>
      <path d="M16.4 26.1 L22.0 26.2" stroke="${o}" stroke-width="0.9" stroke-linecap="round"/>
      <path d="M19.2 23.8 L21.5 24.9" stroke="${ba}" stroke-width="1.05" stroke-linecap="round"/>
    </g>
    <g class="cb-torso">
      <path d="M13.2 0.2 L18.8 0.2 L18.8 5.4 Q16 6.6 13.2 5.4 Z" fill="${skin}" stroke="${o}" stroke-width="1.05"/>
      <path d="M13.2 0.2 L18.8 0.2 L18.8 2.4 Q16 3.5 13.2 2.4 Z" fill="${skinShade}" opacity="0.72"/>
      <path d="M10.2 5.4 Q16 3.8 21.8 5.4 L22.5 14.9 Q16 16.0 9.5 14.9 Z" fill="${m}" stroke="${o}" stroke-width="1.15" stroke-linejoin="round"/>
      ${jerseyPattern}
      <path d="M10.2 5.4 L12.5 5.0 L12.1 14.8 L9.6 14.8 Z" fill="${ms}" opacity="0.34"/>
      <path d="M12.2 6.0 Q16 5.0 19.8 6.0" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="0.85" stroke-linecap="round"/>
      <path d="M19.8 5.3 Q21.1 5.6 21.6 7.0" fill="none" stroke="rgba(255,255,255,0.42)" stroke-width="1.0" stroke-linecap="round"/>
      ${collarHTML}
      <path d="M9.5 13.8 L22.5 13.8 L23.0 18.6 L17.3 18.7 L16 16.9 L14.7 18.7 L9.0 18.6 Z" fill="${sh}" stroke="${o}" stroke-width="1.15" stroke-linejoin="round"/>
      <path d="M9.5 14.0 L12.3 14.0 L11.9 18.4 L9.2 18.4 Z" fill="${shs}" opacity="0.40"/>
      <path d="M9.2 17.5 L14.7 17.6 M17.3 17.6 L22.8 17.5" stroke="${shs}" stroke-width="0.75" stroke-linecap="round" opacity="0.58"/>
      <path d="M21.0 14.2 L21.8 18.2" stroke="${a}" stroke-width="0.95" stroke-linecap="round" opacity="0.8"/>
    </g>
    <g class="cb-arm-front">
      <path d="M20.4 5.6 L23.5 7.4 L24.5 12.6 L21.4 12.8 L20.2 8.2 Z" fill="${longSleeve ? m : skin}" stroke="${o}" stroke-width="1.05" stroke-linejoin="round"/>
      <path d="M20.2 5.2 Q22.5 5.8 23.8 8.0 L21.2 9.2 L19.7 7.1 Z" fill="${m}" stroke="${o}" stroke-width="1.05" stroke-linejoin="round"/>
      <rect class="cb-armband" x="20.4" y="7.5" width="3.0" height="1.45" rx="0.4" fill="#facc15" stroke="#dc2626" stroke-width="0.55"/>
      ${armFrontHand}
    </g>
  </svg>`;
}

const NODE_ANIM_PRIORITY = {
  kick_windup: 1,
  kick: 1,
  steal_stand: 2,
  body_check: 2,
  tackle: 2,
  slide: 3,
  dive: 3,
  flip: 4,
  clash: 4,
  knockdown: 5,
  celebrate: 5
};

function triggerNodeAnim(node, animName, durationMs = 420) {
  if (!node || !animName) return;
  const now = performance.now();
  const curActive = node._animState && now < (node._animUntil || 0) ? node._animState : "";
  const curPrio = NODE_ANIM_PRIORITY[curActive] || 0;
  const nextPrio = NODE_ANIM_PRIORITY[animName] || 1;
  if (curActive && nextPrio < curPrio) return;
  node._animState = animName;
  node._animUntil = now + durationMs;
}

function buildClipboardIconSVG(cls = "tactics-clip-svg") {
  return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="18" rx="2.5" fill="rgba(15,23,42,0.55)"/><path d="M9 4.5h6a1 1 0 0 0 1-1V2.8a.8.8 0 0 0-.8-.8H8.8a.8.8 0 0 0-.8.8v.7a1 1 0 0 0 1 1z" fill="currentColor"/><path d="M8.5 10.5l2 2m0-2l-2 2"/><circle cx="15.2" cy="11.5" r="1.35"/><path d="M8.5 16.8c2-1.8 4.4-1.8 6.5-.2"/><path d="M13.5 17.2l2-.4-.4-2"/></svg>`;
}

/** Retorna imagem de um asset oficial de ui_assets.js para uso inline em botões, badges e barras. */
function uiAssetIconHTML(assetKey, alt = "", cls = "inline-ui-icon") {
  const src = UI?.[assetKey];
  if (!src) return "";
  return `<img class="${cls}" src="${src}" alt="${alt}" />`;
}

function buildInazumaBoltSVG(cls = "inline-svg-icon") {
  return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M13.8 1.8L4.2 13.5h6.1l-1.9 8.7 11.4-12.1h-6.3L13.8 1.8z" fill="#fde047" stroke="#b45309" stroke-width="1.3" stroke-linejoin="round"/></svg>`;
}

function buildPowerBoltSVG(cls = "inline-svg-icon") {
  return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 2l2.6 5.2 5.6.9-4 4 .9 5.7-5.1-2.6-5.1 2.6.9-5.7-4-4 5.6-.9L12 2z" fill="#fb923c" stroke="#fff7ed" stroke-width="1.2" stroke-linejoin="round"/><path d="M12.7 6.2L9.2 12h3l-.8 5.2 3.8-5.9h-2.9l.4-5.1z" fill="#fef08a"/></svg>`;
}

function buildInazumaSoundSVG(enabled = true, cls = "inline-svg-icon") {
  if (!enabled) {
    return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" fill-opacity="0.22"/><line x1="22" y1="9" x2="16" y2="15" stroke="#f87171"/><line x1="16" y1="9" x2="22" y2="15" stroke="#f87171"/></svg>`;
  }
  return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" fill-opacity="0.25"/><path d="M15.5 8.5a5 5 0 0 1 0 7" stroke="#fde047"/><path d="M18.8 5.8a9 9 0 0 1 0 12.4" stroke="#38bdf8"/></svg>`;
}

function buildInazumaGearSVG(cls = "inline-svg-icon") {
  return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3" fill="#fde047" stroke="#fde047"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`;
}

function buildInazumaLockSVG(cls = "inline-svg-icon") {
  return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2.2" fill="rgba(250,204,21,0.22)" stroke="#fde047"/><path d="M8 11V7a4 4 0 0 1 8 0v4" stroke="#fde047"/><circle cx="12" cy="16" r="1.4" fill="#fde047" stroke="none"/></svg>`;
}

function buildInazumaHomeSVG(cls = "inline-svg-icon") {
  return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5" /><path d="M5 9.5V20a1 1 0 0 0 1 1h4.5v-5.5h3V21H18a1 1 0 0 0 1-1V9.5" fill="currentColor" fill-opacity="0.18"/></svg>`;
}

function buildInazumaChatSVG(cls = "inline-svg-icon") {
  return `<svg class="${cls}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-3 9H7V9h10v2zm-4 4H7v-2h6v2zm4-8H7V5h10v2z"/></svg>`;
}

function buildGoalTopDownSVG(side = "left") {
  const isLeft = side === "left";
  return `
    <div class="goal-3d-wrap side-${isLeft ? "left" : "right"}" aria-hidden="true">
      <div class="goal-3d-shadow"></div>
      <div class="goal-3d-back goal-net-mesh"></div>
      <div class="goal-3d-side-top goal-net-mesh"></div>
      <div class="goal-3d-side-bot goal-net-mesh"></div>
      <div class="goal-3d-roof goal-net-mesh"></div>
      <div class="goal-3d-post-top"></div>
      <div class="goal-3d-post-bot"></div>
      <div class="goal-3d-crossbar"></div>
    </div>
  `;
}

function buildRefereeGraphicSVG(soundText, isFulltime) {
  return `
    <svg class="referee-vector-svg" viewBox="0 0 120 120" preserveAspectRatio="xMidYMid meet">
      <defs>
        <radialGradient id="refGlow" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stop-color="#1e3a8a"/>
          <stop offset="60%" stop-color="#0f172a"/>
          <stop offset="100%" stop-color="#020617"/>
        </radialGradient>
        <linearGradient id="refJerseyGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="50%" stop-color="#f8fafc"/>
          <stop offset="100%" stop-color="#e2e8f0"/>
        </linearGradient>
        <linearGradient id="refGoldWhistle" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="50%" stop-color="#facc15"/>
          <stop offset="100%" stop-color="#ca8a04"/>
        </linearGradient>
      </defs>

      <!-- Fundo de estádio noturno com holofote -->
      <rect width="120" height="120" rx="8" fill="url(#refGlow)"/>

      <!-- Feixes de luz anime ao fundo -->
      <path d="M 0,0 L 50,120 L 70,120 L 120,0 Z" fill="rgba(56, 189, 248, 0.08)"/>
      <path d="M 60,0 L 40,120 L 80,120 Z" fill="rgba(250, 204, 21, 0.09)"/>

      <!-- Uniforme oficial de árbitro (Camisa listrada preta e branca) -->
      <path d="M 28,76 L 16,120 L 104,120 L 92,76 Z" fill="url(#refJerseyGrad)"/>
      <!-- Listras verticais pretas -->
      <path d="M 38,76 L 30,120 L 40,120 L 46,76 Z" fill="#0f172a"/>
      <path d="M 56,76 L 53,120 L 63,120 L 64,76 Z" fill="#0f172a"/>
      <path d="M 74,76 L 76,120 L 86,120 L 82,76 Z" fill="#0f172a"/>

      <!-- Bolso com cartões (Amarelo e Vermelho) visíveis -->
      <rect x="76" y="86" width="7" height="13" rx="1.2" fill="#facc15" stroke="#ca8a04" stroke-width="0.5" transform="rotate(6 76 86)"/>
      <rect x="80" y="87" width="7" height="13" rx="1.2" fill="#ef4444" stroke="#991b1b" stroke-width="0.5" transform="rotate(18 80 87)"/>

      <!-- Gola da camisa -->
      <polygon points="50,76 60,88 70,76" fill="#0f172a"/>

      <!-- Pescoço -->
      <rect x="53" y="62" width="14" height="16" rx="2" fill="#fed7aa"/>

      <!-- Cabeça / Rosto estilo anime -->
      <polygon points="46,42 60,70 74,42" fill="#ffedd5"/>
      <circle cx="45" cy="48" r="4" fill="#fed7aa"/>
      <circle cx="75" cy="48" r="4" fill="#fed7aa"/>

      <!-- Cabelo preto espetado estilo anime -->
      <path d="M 40,42 Q 60,16 80,42 Q 88,30 76,20 Q 60,12 44,20 Q 32,30 40,42 Z" fill="#1e293b"/>
      <path d="M 46,24 L 52,14 L 56,22 L 64,12 L 68,22 L 76,16 L 74,26" stroke="#0f172a" stroke-width="2" stroke-linecap="round" fill="#1e293b"/>

      <!-- Olhos focados e determinados -->
      <path d="M 48,45 L 56,47" stroke="#0f172a" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M 72,45 L 64,47" stroke="#0f172a" stroke-width="2.4" stroke-linecap="round"/>
      <!-- Sobrancelhas inclinadas -->
      <path d="M 46,42 L 56,44" stroke="#020617" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M 74,42 L 64,44" stroke="#020617" stroke-width="2.2" stroke-linecap="round"/>

      <!-- Cordão do apito no pescoço -->
      <path d="M 52,70 Q 60,78 68,70" stroke="#475569" stroke-width="1.4" fill="none"/>

      <!-- Apito dourado na boca do árbitro -->
      <path d="M 58,56 L 66,56 L 68,53 L 73,53 L 73,59 L 68,59 L 66,62 L 58,60 Z" fill="url(#refGoldWhistle)" stroke="#854d0e" stroke-width="0.8"/>
      <circle cx="71" cy="56" r="3.2" fill="#fef08a" stroke="#ca8a04" stroke-width="0.6"/>

      <!-- Ondas sonoras radiantes do apito (pulsantes via CSS) -->
      <path class="ref-whistle-wave wave-a" d="M 77,50 A 8 8 0 0 1 77,62" stroke="#facc15" stroke-width="2.4" stroke-linecap="round" fill="none"/>
      <path class="ref-whistle-wave wave-b" d="M 83,45 A 15 15 0 0 1 83,67" stroke="#fde047" stroke-width="2.2" stroke-linecap="round" fill="none"/>
      <path class="ref-whistle-wave wave-c" d="M 89,40 A 22 22 0 0 1 89,72" stroke="#fef08a" stroke-width="1.8" stroke-dasharray="3 2" stroke-linecap="round" fill="none"/>

      <!-- Balão do som do apito na base -->
      <rect x="8" y="96" width="104" height="18" rx="9" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" stroke-width="1.2"/>
      <text x="60" y="109" text-anchor="middle" font-size="8.5" font-weight="900" fill="#fde047" letter-spacing="0.5">${soundText}</text>
    </svg>
  `;
}

function renderPitchIconTag(iconCat, extraCls = "badge-move-icon") {
  if (!iconCat) return "";
  if (iconCat === "BALL") return buildMiniBallSVG(extraCls);
  if (iconCat === "FF") return ffLogoIconHTML(extraCls);
  return moveIconHTML(iconCat, extraCls);
}

const NORMAL_SHOT_DESCRIPTIONS = [
  "Chute colocado no ângulo",
  "Bomba de fora da área",
  "Finalização cruzada rasteira",
  "Chute de primeira na gaveta",
  "Cabeçada certeira após cruzamento",
  "Toque sutil na saída do goleiro"
];

// Grupos de Amizade / Afinidade Canônica do Anime (funcionam mesmo se tirados de times diferentes!)
const FRIENDSHIP_BONDS = [
  {
    id: "trio_raimon",
    name: "Trio Lendário",
    members: ["Endou Mamoru", "Gouenji Shuuya", "Kidou Yuuto"],
    minCount: 2,
    chemPerMatch: 14
  },
  {
    id: "fogo_gelo",
    name: "Fogo Cruzado",
    members: ["Gouenji Shuuya", "Fubuki Shirou"],
    minCount: 2,
    chemPerMatch: 16
  },
  {
    id: "irmaos_fubuki",
    name: "Irmãos Fubuki",
    members: ["Fubuki Shirou", "Fubuki Atsuya"],
    minCount: 2,
    chemPerMatch: 18
  },
  {
    id: "a_fenix",
    name: "A Fênix",
    members: ["Endou Mamoru", "Ichinose Kazuya", "Domon Asuka"],
    minCount: 2,
    chemPerMatch: 14
  },
  {
    id: "laco_unicorn",
    name: "Unicórnio (EUA)",
    members: ["Ichinose Kazuya", "Domon Asuka", "Mark Krueger", "Dylan Keith"],
    minCount: 2,
    chemPerMatch: 13
  },
  {
    id: "laco_imperial",
    name: "Irmandade Imperial",
    members: ["Kidou Yuuto", "Sakuma Jirou", "Genda Koujirou", "Fudou Akio"],
    minCount: 2,
    chemPerMatch: 12
  },
  {
    id: "trio_caos",
    name: "Ataque Caos",
    members: ["Afuro Terumi", "Nagumo Haruya", "Suzuno Fuusuke", "Netsuha Natsuhiko"],
    minCount: 2,
    chemPerMatch: 13
  },
  {
    id: "dragao_fogo",
    name: "Dragão de Fogo",
    members: ["Afuro Terumi", "Nagumo Haruya", "Suzuno Fuusuke", "Choi Chang-soo"],
    minCount: 2,
    chemPerMatch: 14
  },
  {
    id: "laco_aliea",
    name: "Instituto Alien",
    members: ["Kiyama Hiroto", "Kiyama Tatsuya", "Midorikawa Ryuuji", "Saginuma Osamu", "Yagami Reina", "Nagumo Haruya", "Suzuno Fuusuke"],
    minCount: 2,
    chemPerMatch: 12
  },
  {
    id: "caravana_inazuma",
    name: "Caravana Inazuma",
    members: [
      "Kazemaru Ichirouta",
      "Kabeyama Heigorou",
      "Someoka Ryuugo",
      "Tsunami Jousuke",
      "Tachimukai Yuuki",
      "Kogure Yuuya"
    ],
    minCount: 2,
    chemPerMatch: 10
  },
  {
    id: "inazuma_japan_ffi",
    name: "Seleção Inazuma Japan",
    members: [
      "Utsunomiya Toramaru",
      "Tobitaka Seiya",
      "Hijikata Raiden",
      "Kiyama Hiroto",
      "Kazemaru Ichirouta",
      "Kabeyama Heigorou",
      "Fudou Akio",
      "Tachimukai Yuuki",
      "Tsunami Jousuke",
      "Someoka Ryuugo"
    ],
    minCount: 2,
    chemPerMatch: 10
  },
  {
    id: "laco_orfeu",
    name: "Mestres da Orfeu",
    members: ["Fidio Aldena", "Nakata Hidetoshi", "Gigi Blasi"],
    minCount: 2,
    chemPerMatch: 15
  },
  {
    id: "rivais_ffi",
    name: "Rivais do Mundial (FFI)",
    members: ["Edgar Valtinas", "Teles Torrue", "Fidio Aldena", "Mack Ronijo", "Rococo Ulpa", "Mark Krueger"],
    minCount: 2,
    chemPerMatch: 12
  },
  {
    id: "legado_daisuke",
    name: "Legado de Daisuke",
    members: ["Endou Mamoru", "Rococo Ulpa"],
    minCount: 2,
    chemPerMatch: 16
  },
  {
    id: "geracao_go",
    name: "Chrono Storm / GO",
    members: [
      "Matsukaze Tenma",
      "Tsurugi Kyousuke",
      "Shindou Takuto",
      "Kirino Ranmaru",
      "Nishizono Shinsuke",
      "Fei Rune",
      "Nanobana Kinako",
      "Zanark Avalonic",
      "Nishiki Ryouma",
      "Amemiya Taiyou",
      "Hakuryuu",
      "Torb"
    ],
    minCount: 2,
    chemPerMatch: 12
  },
  {
    id: "quinto_setor_go",
    name: "Elite Quinto Setor",
    members: [
      "Senguuji Yamato",
      "Kurosaki Makoto",
      "Amemiya Taiyou",
      "Mahoro Tadashi",
      "Namikawa Rensuke",
      "Yukimura Hyouga",
      "Hyoudou Tsukasa",
      "Minamisawa Atsushi"
    ],
    minCount: 2,
    chemPerMatch: 13
  },
  {
    id: "dupla_zero",
    name: "Luz & Escuridão",
    members: ["Hakuryuu", "Shuu"],
    minCount: 2,
    chemPerMatch: 18
  },
  {
    id: "protocolo_omega",
    name: "Protocolo Ômega",
    members: ["Alpha", "Beta", "Gamma"],
    minCount: 2,
    chemPerMatch: 16
  },
  {
    id: "earth_eleven_galaxy",
    name: "Earth Eleven (Galaxy)",
    members: [
      "Ibuki Munemasa",
      "Matatagi Hayato",
      "Morimura Konoha",
      "Minaho Kazuto",
      "Manabe Jinichirou",
      "Tetsukado Shin",
      "Kusaka Ryuuji",
      "Nozaki Sakura",
      "Ichikawa Zanakurou",
      "Matsukaze Tenma",
      "Tsurugi Kyousuke",
      "Shindou Takuto"
    ],
    minCount: 2,
    chemPerMatch: 12
  },
  {
    id: "estrelas_galaxia",
    name: "Confronto Galáctico",
    members: [
      "Bitway Ozrock",
      "Tsurugi Kyousuke",
      "Argo Burgess",
      "Rodan Gasgus",
      "Ryugel Baran",
      "Gandares Baran",
      "Alvega Gordon",
      "Stag Kuwatta"
    ],
    minCount: 2,
    chemPerMatch: 12
  },
  {
    id: "inakuni_raimon_bond",
    name: "Raimon Inakuni (Ares)",
    members: [
      "Inamori Asuto",
      "Kozoumaru Sasuke",
      "Hiura Kirina",
      "Umihara Norika",
      "Goujin Tetsunosuke",
      "Mansaku Yuuichirou",
      "Iwato Takashi"
    ],
    minCount: 2,
    chemPerMatch: 12
  },
  {
    id: "trio_ares_orion",
    name: "Trindade Ares/Orion",
    members: ["Inamori Asuto", "Haizaki Ryouhei", "Nosaka Yuuma"],
    minCount: 2,
    chemPerMatch: 15
  },
  {
    id: "laco_outei_seishou",
    name: "Rivais Ares/Orion",
    members: ["Nosaka Yuuma", "Nishikage Seiya", "Haizaki Ryouhei", "Mizukamiya Seiryuu", "Kira Hiroto"],
    minCount: 2,
    chemPerMatch: 12
  },
  {
    id: "laco_orion_amigos",
    name: "Estrelas de Orion",
    members: ["Ichihoshi Mitsuru", "Ichihoshi Hikaru", "Froy Girikanan", "Malik Kuabel", "Inamori Asuto", "Clario Orvan"],
    minCount: 2,
    chemPerMatch: 13
  },
  {
    id: "ameaca_suprema",
    name: "Chefe Supremo",
    members: ["Baddap Sleed", "Saryuu Evan", "Zanark Avalonic", "Yurika Beor", "Bitway Ozrock"],
    minCount: 2,
    chemPerMatch: 14
  }
];

const WORLD_TEAM_IDS = new Set([
  "star_unicorn",
  "navy_invader",
  "knights_of_queen",
  "muteki_no_giant",
  "the_empire",
  "perfect_spark",
  "unicorn",
  "earth_eleven",
  "fire_dragon",
  "ixal_fleet",
  "orpheus",
  "the_kingdom",
  "inazuma_japan__orion_",
  "shadow_of_orion",
  "inazuma_japan",
  "little_gigant"
]);

function createFreshPrepBonuses() {
  return {
    xp: 0,
    chem: 0,
    power: 0,
    staminaMul: 1,
    lateMatchNoStaminaLoss: false,
    permanentDoublePrep: false,
    elemResonance: false,
    boostedElement: null,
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
    pressStealLvl: 0,
    chainCoopLvl: 0,
    gkReflexLvl: 0,
    keshinSurgeLvl: 0,
    log: []
  };
}

function hasPlayerEquippedItem(player, itemId) {
  return Boolean(itemId && Array.isArray(player?.equippedItems) && player.equippedItems.some((it) => it && it.id === itemId));
}

const EQUIPMENT_SLOT_META = {
  boots: { id: "boots", label: "Chuteiras", icon: "👟" },
  gloves: { id: "gloves", label: "Luvas", icon: "🧤" },
  cape: { id: "cape", label: "Capa / Manto", icon: "🦸" },
  head: { id: "head", label: "Óculos / Faixa", icon: "🥽" },
  armband: { id: "armband", label: "Braçadeira", icon: "🎖️" },
  accessory: { id: "accessory", label: "Acessório", icon: "✨" },
  crest: { id: "crest", label: "Insígnia Elemental", icon: "💠" },
  manual: { id: "manual", label: "Manual de Técnica", icon: "📘", consumable: true }
};

const EQUIPMENT_ITEM_SLOTS = {
  // Chuteiras & travas
  shoes_legend: "boots",
  shoes_thunder: "boots",
  spike_block: "boots",
  shoes_fire_striker: "boots",
  shoes_wind_phantom: "boots",
  shoes_royal_maestro: "boots",
  // Luvas de goleiro
  glove_legend: "gloves",
  raimon_keeper_gloves: "gloves",
  glove_god_hand: "gloves",
  glove_iron_wall: "gloves",
  glove_flame_guard: "gloves",
  // Capas / Mantos
  cape_imperial: "cape",
  cape_zeus: "cape",
  cape_shadow_guardian: "cape",
  // Cabeça (óculos / faixa)
  tactical_visor: "head",
  headband_fire_spirit: "head",
  // Braçadeira / Munhequeira
  captain_armband: "armband",
  wristband_gale: "armband",
  // Acessórios (pingentes / amuletos / pulseira)
  keshin_charm: "accessory",
  misanga_friend: "accessory",
  lucky_amulet: "accessory",
  pendant_stamina_core: "accessory",
  // Insígnia elemental
  elem_crest_boost: "crest"
};

function getEquipmentItemSlot(itemOrId) {
  let id = "";
  let hint = "";
  if (itemOrId && typeof itemOrId === "object") {
    if (itemOrId.kind === "TECH_MANUAL" || itemOrId.teachMove) return "manual";
    if (itemOrId.slot && EQUIPMENT_SLOT_META[itemOrId.slot]) return itemOrId.slot;
    id = String(itemOrId.id || "");
    hint = String(itemOrId.title || "");
  } else {
    id = String(itemOrId || "");
  }
  const lowId = id.toLowerCase();
  if (lowId.startsWith("manual_move_")) return "manual";
  if (EQUIPMENT_ITEM_SLOTS[id]) return EQUIPMENT_ITEM_SLOTS[id];
  const probe = `${lowId} ${hint.toLowerCase()}`;
  if (/shoes|spike|boot|chuteira|trava/.test(probe)) return "boots";
  if (/glove|luva/.test(probe)) return "gloves";
  if (/cape|cloak|manto|capa/.test(probe)) return "cape";
  if (/visor|headband|óculos|oculos|faixa/.test(probe)) return "head";
  if (/armband|wristband|braçadeira|bracadeira|munhequeira/.test(probe)) return "armband";
  if (/elem_crest/.test(probe)) return "crest";
  return "accessory";
}

function getEquipmentSlotLabel(slot) {
  return EQUIPMENT_SLOT_META[slot]?.label || "Equipamento";
}

function getEquipmentSlotIcon(slot) {
  return EQUIPMENT_SLOT_META[slot]?.icon || "🎒";
}

function findPlayerEquippedInSlot(player, itemOrSlot) {
  const slot = EQUIPMENT_SLOT_META[itemOrSlot] ? itemOrSlot : getEquipmentItemSlot(itemOrSlot);
  if (!slot || slot === "manual") return null;
  const list = Array.isArray(player?.equippedItems) ? player.equippedItems : [];
  return list.find((it) => it && getEquipmentItemSlot(it) === slot) || null;
}

function playerAlreadyKnowsMove(player, moveName) {
  if (!player || !moveName) return false;
  const norm = typeof normalizeTechKey === "function"
    ? normalizeTechKey
    : (s) => String(s || "").trim().toLowerCase();
  const target = norm(moveName);
  if (!target) return false;
  const moves = player.moves;
  if (moves && typeof moves === "object") {
    for (const cat of ["SH", "OF", "DF", "GK"]) {
      const arr = moves[cat];
      if (Array.isArray(arr) && arr.some((m) => norm(m) === target)) {
        return true;
      }
    }
  }
  if (Array.isArray(player.knownMoves)) {
    if (player.knownMoves.some((x) => x && x.move && norm(x.move) === target)) {
      return true;
    }
  }
  return false;
}

function canPlayerEquipItem(player, itemDef) {
  if (!player || !itemDef) return { ok: false, reason: "Inválido", conflictItem: null, slot: "" };
  const slot = getEquipmentItemSlot(itemDef);
  if (slot === "manual" || itemDef.kind === "TECH_MANUAL" || itemDef.teachMove) {
    if (itemDef.teachMove && playerAlreadyKnowsMove(player, itemDef.teachMove)) {
      return { ok: false, reason: `Já domina ${itemDef.teachMove} ✓`, conflictItem: null, slot: "manual" };
    }
    return { ok: true, reason: "", conflictItem: null, slot: "manual" };
  }
  const list = Array.isArray(player.equippedItems) ? player.equippedItems : [];
  const exact = list.find((it) => it && it.id === itemDef.id);
  if (exact) {
    return { ok: false, reason: "Já equipado ✓", conflictItem: exact, slot };
  }
  const conflict = findPlayerEquippedInSlot(player, slot);
  if (conflict) {
    return {
      ok: false,
      reason: `Já usa ${getEquipmentSlotLabel(slot)} (${conflict.title})`,
      conflictItem: conflict,
      slot
    };
  }
  return { ok: true, reason: "", conflictItem: null, slot };
}

const RANKING_LOCAL_KEY = "ie_dream_team_rankings_v2";
const TEAM_NAME_LOCAL_KEY = "ie_dream_team_nickname_v1";
const ACTIVE_RUN_SAVE_KEY = "ie_dream_team_active_run_v1";
const ACTIVE_RUN_SAVE_KEYS = {
  relampago: "ie_dream_team_active_run_relampago_v1",
  historia: "ie_dream_team_active_run_historia_v1",
  historia_beta: "ie_dream_team_active_run_historia_beta_v1"
};

function normalizeSaveGameMode(mode) {
  if (mode === "historia_beta") return "historia_beta";
  return mode === "historia" ? "historia" : "relampago";
}

function getActiveRunSaveKey(mode) {
  const resolved = mode
    ? normalizeSaveGameMode(mode)
    : (typeof isStoryBetaMode === "function" && isStoryBetaMode()
        ? "historia_beta"
        : typeof isStoryMode === "function" && isStoryMode()
        ? "historia"
        : "relampago");
  return ACTIVE_RUN_SAVE_KEYS[resolved];
}
const VALID_RANKING_ROLES = new Set(["FW", "MF", "DF", "GK"]);
const VALID_RANKING_ELEMENTS = new Set(["Fogo", "Floresta", "Vento", "Montanha"]);

function isPermanentRunEnd(t = state.tournament) {
  if (!t || !Array.isArray(t.stages) || t.stages.length === 0) return false;
  if (typeof isStoryMode === "function" && isStoryMode()) return false;
  const st = t.stages[t.stageIndex];
  if (!st || !st.finished) return false;
  if (st.isStoryFriendly || st.isStoryLeague || st.isStoryCwc || st.isStoryCup || st.isStoryPlayoff) return false;
  const isWorldFinalWin = Boolean(st.won && t.worldUnlocked && t.stageIndex === t.stages.length - 1);
  const isGroupElim = Boolean(st.isGroupStage && st.groupRoundIdx === 2 && getUserGroupRank(t.worldGroup) > 2);
  const isKnockoutLoss = Boolean(!st.isGroupStage && !st.won);
  return isWorldFinalWin || isGroupElim || isKnockoutLoss;
}

function escapeHtml(str) {
  return String(str == null ? "" : str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeTeamName(raw) {
  const cleaned = String(raw || "")
    .replace(/[\u0000-\u001F\u007F]/g, "")
    .trim()
    .slice(0, 28);
  return cleaned || "Dream Team";
}

function getSavedTeamName() {
  try {
    const val = window.localStorage?.getItem(TEAM_NAME_LOCAL_KEY);
    if (!val) return "";
    const cleaned = sanitizeTeamName(val);
    return cleaned === "Dream Team" ? "" : cleaned;
  } catch {
    return "";
  }
}

function setSavedTeamName(name) {
  const clean = sanitizeTeamName(name);
  try {
    window.localStorage?.setItem(TEAM_NAME_LOCAL_KEY, clean);
  } catch {
    // ignora erro de armazenamento privado
  }
  return clean;
}

function getActiveTeamName() {
  const tourName = state?.tournament?.rankingTeamName;
  if (tourName && sanitizeTeamName(tourName) !== "Dream Team") {
    return sanitizeTeamName(tourName);
  }
  const draftRaw = state?.draftTeamName;
  if (draftRaw && String(draftRaw).trim()) {
    return sanitizeTeamName(draftRaw);
  }
  const saved = getSavedTeamName();
  return saved ? sanitizeTeamName(saved) : "Dream Team";
}

function getAvailableUserEmblems() {
  const teams = (typeof window !== "undefined" && window.INAZUMA_DB?.teams) || [];
  const seen = new Set();
  const list = [];
  teams.forEach((t) => {
    if (!t || !t.id || !t.emblem || seen.has(t.id)) return;
    seen.add(t.id);
    list.push({ id: t.id, name: t.name || t.id, emblem: t.emblem });
  });
  list.sort((a, b) => {
    if (a.id === "raimon") return -1;
    if (b.id === "raimon") return 1;
    return a.name.localeCompare(b.name, "pt-BR");
  });
  return list;
}

function getSavedUserEmblemId() {
  try {
    return window.localStorage?.getItem(TEAM_EMBLEM_LOCAL_KEY) || "";
  } catch {
    return "";
  }
}

function setSavedUserEmblemId(teamId) {
  try {
    window.localStorage?.setItem(TEAM_EMBLEM_LOCAL_KEY, String(teamId || "raimon"));
  } catch {
    // ignora erro de armazenamento privado
  }
}

function getActiveUserEmblemId() {
  return state?.userEmblemId || state?.storyRun?.userEmblemId || getSavedUserEmblemId() || "raimon";
}

function getActiveUserEmblem() {
  const id = getActiveUserEmblemId();
  const teams = (typeof window !== "undefined" && window.INAZUMA_DB?.teams) || [];
  const found = teams.find((t) => t && t.id === id && t.emblem);
  if (found) return found.emblem;
  return (typeof UI !== "undefined" && UI?.raimonEmblem) ? UI.raimonEmblem : "";
}

function setActiveUserEmblem(teamId) {
  const available = getAvailableUserEmblems();
  const match = available.find((t) => t.id === teamId) || available.find((t) => t.id === "raimon");
  const nextId = match ? match.id : "raimon";
  if (typeof state !== "undefined" && state) {
    state.userEmblemId = nextId;
    if (state.storyRun) state.storyRun.userEmblemId = nextId;
  }
  setSavedUserEmblemId(nextId);
  const nextSrc = match?.emblem || getActiveUserEmblem();
  if (typeof state !== "undefined" && state?.storyRun) {
    state.storyRun.userEmblem = nextSrc;
    const syncList = (arr) => {
      if (!Array.isArray(arr)) return;
      arr.forEach((tm) => {
        if (tm && tm.isUser) tm.emblem = nextSrc;
      });
    };
    syncList(state.storyRun.league?.teams);
    syncList(state.storyRun.livingTeams);
    syncList(state.storyRun.leagueB?.teams);
    syncList(state.storyRun.leagueA?.teams);
    if (state.storyRun.league?.playerStats && typeof state.storyRun.league.playerStats === "object") {
      Object.values(state.storyRun.league.playerStats).forEach((ps) => {
        if (ps && ps.isUser) ps.teamEmblem = nextSrc;
      });
    }
  }
  if (typeof document !== "undefined") {
    const topEmb = document.getElementById("topbar-emblem");
    if (topEmb && topEmb.tagName === "IMG" && nextSrc) topEmb.src = nextSrc;
  }
  if (nextSrc && typeof warmEmblemKitCache === "function") {
    warmEmblemKitCache(nextSrc, nextId);
  }
  if (typeof saveActiveRunProgress === "function") {
    try { saveActiveRunProgress(); } catch {}
  }
  return nextId;
}

function buildUserEmblemPickerHTML(pickerId = "user-emblem-picker") {
  const available = getAvailableUserEmblems();
  if (!available.length) return "";
  const curId = getActiveUserEmblemId();
  const curItem = available.find((t) => t.id === curId) || available[0];
  const esc = typeof escapeHtml === "function" ? escapeHtml : (v) => String(v || "").replace(/[&<>"']/g, "");
  return `
    <div class="user-emblem-picker" id="${pickerId}">
      <div class="uep-header">
        <img class="uep-preview-img" src="${curItem.emblem}" alt="${esc(curItem.name)}" />
        <div class="uep-header-text">
          <span class="uep-label">Emblema do Clube</span>
          <strong class="uep-selected-name">${esc(curItem.name)}</strong>
        </div>
      </div>
      <div class="uep-grid" role="listbox" aria-label="Escolha o emblema do clube">
        ${available
          .map(
            (t) => `<button type="button" class="uep-item${t.id === curItem.id ? " is-selected" : ""}" data-pick-emblem="${esc(t.id)}" title="${esc(t.name)}" aria-selected="${t.id === curItem.id ? "true" : "false"}"><img src="${t.emblem}" alt="${esc(t.name)}" loading="lazy" /></button>`
          )
          .join("")}
      </div>
    </div>
  `;
}

function bindUserEmblemPicker(rootEl, onChange) {
  if (!rootEl) return;
  const available = getAvailableUserEmblems();
  rootEl.querySelectorAll("[data-pick-emblem]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-pick-emblem");
      const nextId = setActiveUserEmblem(id);
      const chosen = available.find((t) => t.id === nextId);
      const nextSrc = chosen?.emblem || getActiveUserEmblem();
      rootEl.querySelectorAll("[data-pick-emblem]").forEach((el) => {
        const isSel = el.getAttribute("data-pick-emblem") === nextId;
        el.classList.toggle("is-selected", isSel);
        el.setAttribute("aria-selected", isSel ? "true" : "false");
      });
      const prevImg = rootEl.querySelector(".uep-preview-img");
      if (prevImg && nextSrc) prevImg.src = nextSrc;
      const selName = rootEl.querySelector(".uep-selected-name");
      if (selName && chosen) selName.textContent = chosen.name;
      rootEl.querySelectorAll("[data-user-emblem-icon]").forEach((imgEl) => {
        if (nextSrc) imgEl.src = nextSrc;
      });
      if (typeof onChange === "function") onChange(nextId);
    });
  });
}

function generateRandomToken(prefix = "id") {
  try {
    if (window.crypto && typeof window.crypto.randomUUID === "function") {
      return `${prefix}_${window.crypto.randomUUID().replace(/-/g, "").slice(0, 24)}`;
    }
  } catch {
    // fallback abaixo
  }
  const rnd = Math.random().toString(36).slice(2, 12);
  const rnd2 = Math.random().toString(36).slice(2, 10);
  return `${prefix}_${Date.now().toString(36)}_${rnd}${rnd2}`;
}

function createFreshTournamentState() {
  const rememberedTeamName = getSavedTeamName();
  return {
    runId: generateRandomToken("run"),
    runEditToken: generateRandomToken("tok"),
    rankingSavedSignature: null,
    rankingStatus: null,
    rankingTeamName: rememberedTeamName || "Dream Team",
    stageIndex: 0,
    stages: [],
    worldUnlocked: false,
    worldGroup: null,
    ffBracket: null,
    worldBracket: null,
    timerId: null,
    pitchRafId: null,
    clashTimer1: null,
    clashTimer2: null,
    pendingClashFinish: null,
    shotFlightTimer: null,
    pendingShotFlightFinish: null,
    netFlightTimer: null,
    pendingNetFlightFinish: null,
    actionBeatTimer: null,
    pendingBeatFinish: null,
    whistleKeyHandler: null,
    penTimerId: null,
    prepTimerId: null,
    prepMatchTimerId: null,
    prep: null,
    prepBonuses: createFreshPrepBonuses(),
    playerSuggestedFormation: null,
    pairAffinity: {},
    pendingMatchQuests: [],
    activeCityPlots: [],
    teamEnergy: 100,
    tactics: {
      lane: "balanced", // "wings" | "balanced" | "center"
      posture: "balanced", // "defensive" | "balanced" | "offensive"
      intensity: "medium", // "low" | "medium" | "high"
      style: "free", // "possession" | "free" | "vertical"
      hissatsuTactic: "route_of_sky", // "route_of_sky" | "catenaccio" | "lightning_press" | "raimon_harmony"
      captainPlayerId: null,
      acePlayerId: null,
      markedOppId: null
    },
    showRunSummary: false
  };
}

function normalizePlayerFullName(name) {
  const raw = String(name || "").trim();
  if (raw === "Kazuya Ichinose") return "Ichinose Kazuya";
  if (raw === "Asuka Domon") return "Domon Asuka";
  return raw;
}

function getPairAffinityKey(idA, idB) {
  const a = String(idA || "").trim();
  const b = String(idB || "").trim();
  if (!a || !b || a === b) return null;
  return a < b ? `${a}::${b}` : `${b}::${a}`;
}

function calcPairAffinityLevel(points) {
  const p = Number(points) || 0;
  if (p >= 100) return 3;
  if (p >= 60) return 2;
  if (p >= 25) return 1;
  return 0;
}

function getPairAffinityEntry(pA, pB, t = state.tournament) {
  if (typeof isBetaMode === "function" && !isBetaMode()) {
    return { points: 0, level: 0, tables: 0, assists: 0, chains: 0, coopMoves: 0 };
  }
  const idA = pA?.id || pA?.fullName || pA?.name;
  const idB = pB?.id || pB?.fullName || pB?.name;
  const key = getPairAffinityKey(idA, idB);
  const stored = key && t?.pairAffinity ? t.pairAffinity[key] : null;
  if (stored) return stored;
  return { points: 0, level: 0, tables: 0, assists: 0, chains: 0, coopMoves: 0 };
}

function addPairAffinityPoints(pA, pB, delta, statField = null, t = state.tournament) {
  if (typeof isBetaMode === "function" && !isBetaMode()) return null;
  if (!t || !pA || !pB) return null;
  const rawIdA = String(pA.id || pA.fullName || pA.name || "").trim();
  const rawIdB = String(pB.id || pB.fullName || pB.name || "").trim();
  const key = getPairAffinityKey(rawIdA, rawIdB);
  if (!key) return null;
  if (!t.pairAffinity || typeof t.pairAffinity !== "object") t.pairAffinity = {};
  const firstIsA = rawIdA < rawIdB;
  const existing = t.pairAffinity[key] || {
    aId: firstIsA ? rawIdA : rawIdB,
    bId: firstIsA ? rawIdB : rawIdA,
    aName: firstIsA ? (pA.name || pA.fullName || rawIdA) : (pB.name || pB.fullName || rawIdB),
    bName: firstIsA ? (pB.name || pB.fullName || rawIdB) : (pA.name || pA.fullName || rawIdA),
    points: 0,
    level: 0,
    tables: 0,
    assists: 0,
    chains: 0,
    coopMoves: 0
  };
  const prevLevel = existing.level || 0;
  existing.points = Math.max(0, Math.min(120, Math.round((existing.points || 0) + (delta || 0))));
  existing.level = calcPairAffinityLevel(existing.points);
  if (statField && typeof existing[statField] === "number") {
    existing[statField] += 1;
  } else if (statField) {
    existing[statField] = 1;
  }
  t.pairAffinity[key] = existing;
  return {
    entry: existing,
    prevLevel,
    newLevel: existing.level,
    leveledUp: existing.level > prevLevel
  };
}

// =========================================================================
// TESTE BETA: SISTEMA DE RESPEITO AO TÉCNICO, PROMESSAS TÁTICAS & MICRO-ARCOS
// =========================================================================
function ensureBetaDynamicsState(t = state.tournament) {
  if (!t || typeof t !== "object") return null;
  if (typeof t.coachRespect !== "number" || !Number.isFinite(t.coachRespect)) t.coachRespect = 66;
  if (!t.playerRespect || typeof t.playerRespect !== "object") t.playerRespect = {};
  if (!Array.isArray(t.chatPromises)) t.chatPromises = [];
  if (t.pendingBrokenPromise === undefined) t.pendingBrokenPromise = null;
  if (!t.chatArcs || typeof t.chatArcs !== "object") t.chatArcs = {};
  if (!Array.isArray(t.pendingMatchQuests)) t.pendingMatchQuests = [];
  if (!Array.isArray(t.activeCityPlots)) t.activeCityPlots = [];
  if (t.lastMatchMemory === undefined) t.lastMatchMemory = null;
  if (t.last5v5Memory === undefined) t.last5v5Memory = null;
  if (!t.prepFavoritismCounts || typeof t.prepFavoritismCounts !== "object") t.prepFavoritismCounts = {};
  return t;
}

function adjustCoachRespect(delta = 0, playerIds = [], indivDelta = 0, t = state.tournament) {
  if (typeof isBetaMode === "function" && !isBetaMode()) return null;
  if (!ensureBetaDynamicsState(t)) return null;
  const prev = t.coachRespect;
  const next = Math.max(0, Math.min(100, Math.round(prev + (Number(delta) || 0))));
  t.coachRespect = next;
  const ids = Array.isArray(playerIds) ? playerIds : [];
  const iDelta = Number(indivDelta) || 0;
  if (iDelta !== 0 && ids.length > 0) {
    ids.forEach((pid) => {
      if (!pid) return;
      const cur = Number(t.playerRespect[pid]) || 0;
      t.playerRespect[pid] = Math.max(-30, Math.min(30, Math.round(cur + iDelta)));
    });
  }
  return { prev, next, delta: next - prev };
}

function getCoachRespectInfo(t = state.tournament) {
  ensureBetaDynamicsState(t);
  const val = t && typeof t.coachRespect === "number" ? Math.max(0, Math.min(100, Math.round(t.coachRespect))) : 66;
  if (val >= 75) {
    return {
      value: val,
      tier: "HIGH",
      label: "Elenco Fechado",
      icon: "🫡",
      iconHTML: captainIconHTML("inline-ui-icon"),
      color: "#4ade80"
    };
  }
  if (val >= 45) {
    return {
      value: val,
      tier: "MID",
      label: "Profissional",
      icon: "⚖️",
      iconHTML: formationIconHTML("inline-ui-icon"),
      color: "#93c5fd"
    };
  }
  return {
    value: val,
    tier: "LOW",
    label: "Vestiário Rachado",
    icon: "⚠️",
    iconHTML: uiAssetIconHTML("whistleIcon", "", "inline-ui-icon") || uiAssetIconHTML("refereeWhistle", "", "inline-ui-icon"),
    color: "#f87171"
  };
}

function getPlayerRespectStatus(playerId, t = state.tournament) {
  ensureBetaDynamicsState(t);
  const score = playerId && t?.playerRespect ? (Number(t.playerRespect[playerId]) || 0) : 0;
  if (score >= 10) return { score, mood: "LOYAL", label: "Fechado" };
  if (score <= -10) return { score, mood: "UNHAPPY", label: "Insatisfeito" };
  return { score, mood: "NEUTRAL", label: "Neutro" };
}

function recordBetaChatPromise(t, key, expectedValue, label, actorId = null, actorName = "") {
  if (typeof isBetaMode === "function" && !isBetaMode()) return;
  if (!ensureBetaDynamicsState(t) || !key || expectedValue === undefined || expectedValue === null) return;
  t.chatPromises = t.chatPromises.filter((pr) => pr.key !== key);
  t.chatPromises.push({
    key,
    expectedValue,
    label: label || key,
    actorId: actorId || null,
    actorName: actorName || "",
    stageIdx: t?.prep?.nextStageIdx ?? t?.stageIndex ?? 0
  });
}

function checkAndConsumeChatPromisesBeforeMatch(t = state.tournament) {
  if (typeof isBetaMode === "function" && !isBetaMode()) return { honored: [], broken: [] };
  if (!ensureBetaDynamicsState(t)) return { honored: [], broken: [] };
  const list = Array.isArray(t.chatPromises) ? [...t.chatPromises] : [];
  t.chatPromises = [];
  if (list.length === 0) return { honored: [], broken: [] };

  const tac = typeof getTactics === "function" ? getTactics() : (t.tactics || {});
  const honored = [];
  const broken = [];
  list.forEach((pr) => {
    const actualVal = pr.key === "formation" ? state.formation : tac?.[pr.key];
    if (actualVal === pr.expectedValue) {
      honored.push(pr);
    } else {
      broken.push({ ...pr, actualValue: actualVal });
    }
  });

  if (honored.length > 0) {
    adjustCoachRespect(Math.min(6, honored.length * 3), honored.map((p) => p.actorId).filter(Boolean), 3, t);
  }
  if (broken.length > 0) {
    adjustCoachRespect(-Math.min(14, broken.length * 8), broken.map((p) => p.actorId).filter(Boolean), -10, t);
    t.pendingBrokenPromise = broken[0];
  }
  return { honored, broken };
}

function setBetaPairArc(pA, pB, arcState, topic = "", t = state.tournament) {
  if (typeof isBetaMode === "function" && !isBetaMode()) return null;
  if (!ensureBetaDynamicsState(t) || !pA || !pB) return null;
  const rawIdA = String(pA.id || pA.fullName || pA.name || "").trim();
  const rawIdB = String(pB.id || pB.fullName || pB.name || "").trim();
  const key = getPairAffinityKey(rawIdA, rawIdB);
  if (!key) return null;
  const prev = t.chatArcs[key];
  const firstIsA = rawIdA < rawIdB;
  const entry = {
    key,
    aId: firstIsA ? rawIdA : rawIdB,
    bId: firstIsA ? rawIdB : rawIdA,
    aName: firstIsA ? (pA.name || rawIdA) : (pB.name || rawIdB),
    bName: firstIsA ? (pB.name || rawIdB) : (pA.name || rawIdA),
    state: arcState,
    topic: topic || prev?.topic || "vestiário",
    startedStage: prev?.startedStage ?? (t?.prep?.nextStageIdx ?? t?.stageIndex ?? 0),
    updatedStage: t?.prep?.nextStageIdx ?? t?.stageIndex ?? 0,
    chapter: prev && prev.state !== arcState ? (prev.chapter || 1) + 1 : (prev?.chapter || 1)
  };
  t.chatArcs[key] = entry;
  if (arcState !== "TRETA_ABERTA" && Array.isArray(t.activeCityPlots)) {
    t.activeCityPlots.forEach((pl) => {
      if (pl && !pl.resolved && pl.arcKey === key) {
        pl.resolved = true;
        pl.resolvedBy = arcState;
      }
    });
  }
  return entry;
}

function getBetaPairArc(pAOrId, pBOrId, t = state.tournament) {
  if (typeof isBetaMode === "function" && !isBetaMode()) return null;
  if (!t?.chatArcs || !pAOrId || !pBOrId) return null;
  const idA = typeof pAOrId === "string" ? pAOrId : (pAOrId.id || pAOrId.fullName || pAOrId.name || "");
  const idB = typeof pBOrId === "string" ? pBOrId : (pBOrId.id || pBOrId.fullName || pBOrId.name || "");
  const key = getPairAffinityKey(idA, idB);
  return key ? (t.chatArcs[key] || null) : null;
}

function getActiveBetaArcsByState(arcState, t = state.tournament) {
  if (!t?.chatArcs || typeof t.chatArcs !== "object") return [];
  return Object.values(t.chatArcs).filter((arc) => arc && arc.state === arcState);
}

function recordBetaPostMatchMemory(st, t = state.tournament) {
  if (typeof isBetaMode === "function" && !isBetaMode()) return;
  if (!st || st.isStoryFriendly || st.isGoldenGoal5v5 || st._betaMemoryRecorded || !ensureBetaDynamicsState(t)) return;
  st._betaMemoryRecorded = true;

  const goalsByName = {};
  (st.goalsUser || []).forEach((g) => {
    const nm = g?.name || "";
    if (nm) goalsByName[nm] = (goalsByName[nm] || 0) + 1;
  });
  let topScorerName = null;
  let topScorerGoals = 0;
  Object.entries(goalsByName).forEach(([nm, cnt]) => {
    if (cnt > topScorerGoals) {
      topScorerName = nm;
      topScorerGoals = cnt;
    }
  });
  const slots = typeof getSlots === "function" ? getSlots() : [];
  const findPlayerByName = (nm) => {
    if (!nm) return null;
    for (const sl of slots) {
      const p = state.squad?.[sl.id];
      if (p && p.name === nm) return p;
    }
    return null;
  };
  const topScorerPlayer = findPlayerByName(topScorerName);
  const gkSlot = slots.find((s) => s.role === "GK");
  const gkPlayer = gkSlot ? state.squad?.[gkSlot.id] : null;
  const viaPenalties = Boolean(st.penalties && st.penalties.phase === "DONE");
  const bStats = st.betaMatchStats || {};

  t.lastMatchMemory = {
    stageIdx: t.stageIndex || 0,
    oppName: st.oppTeam?.name || "Rival",
    won: Boolean(st.won),
    isDraw: Boolean(st.isDraw),
    userScore: Number(st.userScore) || 0,
    oppScore: Number(st.oppScore) || 0,
    viaPenalties,
    topScorerId: topScorerPlayer?.id || null,
    topScorerName: topScorerName || null,
    topScorerGoals,
    gkHeroId: gkPlayer?.id || null,
    gkHeroName: gkPlayer?.name || null,
    cleanSheet: (Number(st.oppScore) || 0) === 0,
    disobediences: Number(bStats.disobediences) || 0,
    feudSnubs: Number(bStats.feudSnubs) || 0,
    brokenPromises: Number(bStats.brokenPromises) || 0,
    ballHogIncident: bStats.ballHogIncident || null,
    breakthroughs: Array.isArray(bStats.breakthroughs) ? bStats.breakthroughs : [],
    wasComeback: Boolean(st.won && (bStats.trailedAtHalftime || ((Number(st.oppScore) || 0) >= 2 && (Number(st.userScore) || 0) > (Number(st.oppScore) || 0)))),
    goalDiff: (Number(st.userScore) || 0) - (Number(st.oppScore) || 0)
  };

  // Ajusta Respeito ao Técnico conforme o resultado em campo
  if (st.won) {
    adjustCoachRespect(viaPenalties ? 5 : 3, topScorerPlayer?.id ? [topScorerPlayer.id] : [], 2, t);
  } else if (!st.isDraw) {
    adjustCoachRespect(-4, [], 0, t);
  }
}

const COOP_LEARNABLE_MOVES = {
  DUO_SH: [
    "Relâmpago Nº 1",
    "Furacão Dragão",
    "Fogo Cruzado (Crossfire)",
    "Impacto Wyvern",
    "Impulso Duplo",
    "A Origem (The Birth)",
    "Lenda Suprema (Prime Legend)",
    "Alvorecer Negro",
    "Zero Magnum",
    "Tempestade do Tigre",
    "Tormenta Gêmea",
    "Bomba Relâmpago",
    "Explosão Glacial",
    "Disparo Estelar Duplo",
    "Impacto Solar Gêmeo",
    "Chute Furacão Duplo",
    "Fúria do Trovão",
    "Meteoro Cruzado",
    "Sombra Gêmea",
    "Cometa Dual"
  ],
  TRIO_SH: [
    "Tempestade Relâmpago (Inazuma Break)",
    "Tri-Pégaso",
    "A Fênix",
    "Fênix Negra",
    "Pinguins Imperiais Nº 2",
    "Zona Mortal",
    "Grande Fogo",
    "Big Bang",
    "A Terra (The Earth)",
    "Corrente de Jato (Jet Stream)",
    "Trindade Cósmica",
    "Triângulo Mortal",
    "Pinguins Imperiais Nº 3",
    "Supernova Tripla",
    "Chama do Sol Nascente",
    "Lança da Tempestade",
    "Alvorada Absoluta",
    "Coroa Celestial"
  ],
  DUO_OF: [
    "Campo Assassino",
    "Corrida em Dupla",
    "Passe Duplo",
    "Cruz Britânica",
    "Harmonia Olímpica",
    "Tabela Relâmpago",
    "Espiral Cruzada",
    "Corte Sincronizado",
    "Miragem em Dupla",
    "Finta Celestial",
    "Dança de Dois Ventos",
    "Rota Fantasma",
    "Passo do Trovão",
    "Slalom Sônico"
  ],
  TRIO_OF: [
    "Disparada Tripla",
    "Roda da Tempestade",
    "Triângulo Dourado",
    "Carrossel Relâmpago",
    "Órbita Sincronizada",
    "Vórtice em Trio",
    "Sinfonia de Passes",
    "Avanço Dimensional",
    "Flecha em Formação",
    "Labirinto Ilusório",
    "Brisa Cortante Tripla",
    "Maré Crescente"
  ],
  DUO_DF: [
    "Ciclone Duplo",
    "Tempestade Dupla",
    "Ponte Relâmpago",
    "Muralha de Ferro",
    "Jogada Ensaiada",
    "Equação Defensiva",
    "Pressão Gêmea",
    "Cadeado Tático",
    "Escudo Cruzado",
    "Cerco da Montanha",
    "Pinça de Aço",
    "Corte em Tesoura",
    "Barreira Dupla",
    "Redemoinho Protetor"
  ],
  TRIO_DF: [
    "Selva Profunda",
    "Zona Sigma",
    "Zona do Pentagrama",
    "Muralha Tripla",
    "Fortaleza de Ferro",
    "Triângulo Defensivo",
    "Círculo Sagrado",
    "Rede Absoluta",
    "Blindagem Sonora",
    "Prisão da Tempestade"
  ],
  DUO_GK: [
    "Mão Dupla Celestial",
    "Barreira Gêmea",
    "Defesa Sincronizada",
    "Muralha Cruzada",
    "Vórtice Guardião",
    "Escudo Duplo"
  ],
  TRIO_GK: [
    "Muralha Infinita Tripla",
    "Santuário dos Três",
    "Barreira Relâmpago",
    "Fortaleza Suprema",
    "Vórtice Absoluto",
    "Mão dos Guardiões"
  ]
};

function normalizeLearnableCoopName(moveName) {
  return String(moveName || "")
    .split("➔")
    .pop()
    .replace(/\s*\(enfraquecido\)\s*/gi, "")
    .replace(/(?:\s*(?:g[2-5]|shin|kai|v[2-4]|\+|★))+$/gi, "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/º/g, "o")
    .trim()
    .toLowerCase();
}

function teachCoopMoveToGroup(groupEntries, minAffinityLvl = 1, preferredCat = null) {
  const allowMode = (typeof isBetaMode === "function" && isBetaMode()) || (typeof isStoryMode === "function" && isStoryMode());
  if (!allowMode) {
    return { learned: false, move: null, cat: null, tier: null, recipientNames: [], newlyAddedNames: [] };
  }
  if (!Array.isArray(groupEntries) || groupEntries.length < 2) {
    return { learned: false, move: null, cat: null, tier: null, recipientNames: [], newlyAddedNames: [] };
  }

  const seenKeys = new Set();
  const valid = [];
  groupEntries.forEach((item) => {
    const p = item?.player || item;
    if (!p || typeof p !== "object") return;
    const key = String(p.id || p.fullName || p.name || "").trim().toLowerCase();
    if (!key || seenKeys.has(key)) return;
    seenKeys.add(key);
    valid.push({
      player: p,
      role: String(item?.role || p.pos || "MF").toUpperCase()
    });
  });

  if (valid.length < 2) {
    return { learned: false, move: null, cat: null, tier: null, recipientNames: [], newlyAddedNames: [] };
  }

  const counts = { FW: 0, MF: 0, DF: 0, GK: 0 };
  valid.forEach((e) => {
    if (counts[e.role] !== undefined) counts[e.role] += 1;
    else counts.MF += 1;
  });

  let catOrder = ["OF", "SH", "DF"];
  if (preferredCat && ["SH", "OF", "DF", "GK"].includes(preferredCat)) {
    catOrder = [preferredCat, ...["SH", "OF", "DF", "GK"].filter((c) => c !== preferredCat)];
  } else if (counts.FW > 0 && counts.FW >= counts.DF) {
    catOrder = ["SH", "OF", "DF"];
  } else if (counts.MF >= counts.DF && counts.MF >= counts.FW) {
    catOrder = Math.random() < 0.56 ? ["OF", "SH", "DF"] : ["SH", "OF", "DF"];
  } else if (counts.DF > 0) {
    catOrder = ["DF", "OF", "SH"];
  } else {
    catOrder = ["DF", "SH", "OF"];
  }

  const tierPrefixes = valid.length >= 3
    ? (minAffinityLvl >= 1 ? ["TRIO", "DUO"] : ["DUO", "TRIO"])
    : ["DUO"];

  const usedCoopSet = new Set(
    (Array.isArray(state.tournament?._usedCoopMoves) ? state.tournament._usedCoopMoves : []).map((x) => normalizeLearnableCoopName(x))
  );
  const squadOwnedMoves = new Set();
  Object.values(state.squad || {}).forEach((sp) => {
    if (!sp?.moves) return;
    ["SH", "OF", "DF", "GK"].forEach((c) => {
      (sp.moves[c] || []).forEach((m) => squadOwnedMoves.add(normalizeLearnableCoopName(m)));
    });
  });

  const CANONICAL_COOP_SIGNATURE_PAIRS = [
    { move: "Tempestade Relâmpago", cat: "SH", tier: "TRIO", groups: [["endou", "mark evans", "satoru"], ["gouenji", "axel"], ["kidou", "jude"]] },
    { move: "Pinguins Imperiais Nº 3", cat: "SH", tier: "TRIO", groups: [["kidou", "jude"], ["sakuma", "david"], ["fudou", "caleb"]] },
    { move: "A Fênix", cat: "SH", tier: "TRIO", groups: [["endou", "mark evans", "satoru"], ["ichinose", "erik"], ["domon", "bobby"]] },
    { move: "Relâmpago Nº 1", cat: "SH", tier: "DUO", groups: [["endou", "mark evans", "satoru"], ["gouenji", "axel"]] },
    { move: "Furacão Dragão", cat: "SH", tier: "DUO", groups: [["gouenji", "axel"], ["someoka", "kevin"]] },
    { move: "Fogo Cruzado", cat: "SH", tier: "DUO", groups: [["gouenji", "axel"], ["fubuki", "shawn"]] },
    { move: "Pinguins Imperiais Nº 2", cat: "SH", tier: "DUO", groups: [["kidou", "jude"], ["sakuma", "david"]] },
    { move: "Explosão Glacial", cat: "SH", tier: "DUO", groups: [["burn", "nagumo", "torch"], ["gazel", "suzuno", "gazelle"]] },
    { move: "A Origem", cat: "SH", tier: "DUO", groups: [["kiyama hiroto", "kiyama tatsuya", "xavier", "gran"], ["fubuki", "shawn"]] },
    { move: "Lenda Suprema", cat: "SH", tier: "DUO", groups: [["gouenji", "axel"], ["kidou", "jude"]] },
    { move: "Tempestade do Tigre", cat: "SH", tier: "DUO", groups: [["gouenji", "axel"], ["toramaru", "austin"]] },
    { move: "Zero Magnum", cat: "SH", tier: "DUO", groups: [["tsurugi", "victor"], ["hakuryuu", "bailong"]] },
    { move: "Muralha de Ferro", cat: "DF", tier: "DUO", groups: [["endou", "mark evans", "satoru"], ["kabeyama", "jack"]] },
    { move: "Ciclone Duplo", cat: "OF", tier: "DUO", groups: [["kazemaru", "nathan"], ["fubuki", "shawn"]] },
    { move: "Impulso Duplo", cat: "SH", tier: "DUO", groups: [["tenma", "arion"], ["tsurugi", "victor"]] },
    { move: "Harmonia Olímpica", cat: "OF", tier: "DUO", groups: [["shindou", "riccardo"], ["kirino", "gabriel"]] }
  ];
  const actorHasToken = (p, tokens) => {
    const raw = `${p?.name || ""} ${p?.fullName || ""}`
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
    return tokens.some((tok) => new RegExp(`\\b${tok}\\b`, "i").test(raw));
  };
  let chosen = null;
  for (const sig of CANONICAL_COOP_SIGNATURE_PAIRS) {
    if (valid.length < sig.groups.length) continue;
    const allMatched = sig.groups.every((grp) => valid.some((e) => actorHasToken(e.player, grp)));
    if (!allMatched) continue;
    const sigKey = normalizeLearnableCoopName(sig.move);
    if (usedCoopSet.has(sigKey)) continue;
    const missingAny = valid.some((e) => {
      const list = Array.isArray(e.player?.moves?.[sig.cat]) ? e.player.moves[sig.cat] : [];
      return !list.some((m) => normalizeLearnableCoopName(m).startsWith(sigKey));
    });
    if (missingAny) {
      chosen = { move: sig.move, cat: sig.cat, tier: sig.tier, canonicalSignature: true };
      break;
    }
  }

  for (const prefix of tierPrefixes) {
    if (chosen) break;
    for (const cat of catOrder) {
      const pool = COOP_LEARNABLE_MOVES[`${prefix}_${cat}`] || [];
      if (!pool.length) continue;

      const neverUsedRun = [];
      const fullyUnknown = [];
      const partiallyUnknown = [];
      pool.forEach((mv) => {
        const mvKey = normalizeLearnableCoopName(mv);
        const missingCount = valid.reduce((acc, entry) => {
          const list = Array.isArray(entry.player?.moves?.[cat]) ? entry.player.moves[cat] : [];
          const hasIt = list.some((m) => normalizeLearnableCoopName(m) === mvKey);
          return acc + (hasIt ? 0 : 1);
        }, 0);
        if (missingCount === valid.length && !usedCoopSet.has(mvKey) && !squadOwnedMoves.has(mvKey)) {
          neverUsedRun.push(mv);
        } else if (missingCount === valid.length && !usedCoopSet.has(mvKey)) {
          fullyUnknown.push(mv);
        } else if (missingCount === valid.length) {
          partiallyUnknown.push(mv);
        } else if (missingCount > 0) {
          partiallyUnknown.push(mv);
        }
      });

      const candidates = neverUsedRun.length > 0 ? neverUsedRun : fullyUnknown.length > 0 ? fullyUnknown : partiallyUnknown;
      if (candidates.length > 0) {
        chosen = {
          move: candidates[Math.floor(Math.random() * candidates.length)],
          cat,
          tier: prefix
        };
        break;
      }
    }
    if (chosen) break;
  }

  if (!chosen) {
    return { learned: false, move: null, cat: null, tier: null, recipientNames: [], newlyAddedNames: [] };
  }

  const chosenKey = normalizeLearnableCoopName(chosen.move);
  if (state.tournament) {
    if (!Array.isArray(state.tournament._usedCoopMoves)) state.tournament._usedCoopMoves = [];
    if (!state.tournament._usedCoopMoves.includes(chosenKey)) {
      state.tournament._usedCoopMoves.push(chosenKey);
    }
  }
  const newlyAddedNames = [];
  valid.forEach(({ player }) => {
    const partnerIds = valid
      .filter((v) => String(v.player.id) !== String(player.id))
      .map((v) => String(v.player.id));
    const partnerNames = valid
      .filter((v) => String(v.player.id) !== String(player.id))
      .map((v) => v.player.name || v.player.fullName || "Jogador");

    if (typeof learnPlayerMove === "function") {
      const res = learnPlayerMove(player, chosen.move, chosen.cat, {
        source: "coop",
        coopTier: chosen.tier,
        partnerIds,
        partnerNames,
        role: player.pos
      });
      if (res?.added) {
        newlyAddedNames.push(player.name || player.fullName || "Jogador");
      }
      return;
    }

    if (!player.moves || typeof player.moves !== "object") {
      player.moves = { SH: [], OF: [], DF: [], GK: [] };
    }
    if (!Array.isArray(player.moves[chosen.cat])) {
      player.moves[chosen.cat] = [];
    }
    const already = player.moves[chosen.cat].some((m) => normalizeLearnableCoopName(m) === chosenKey);
    if (!already) {
      const insertAt = Math.min(1, player.moves[chosen.cat].length);
      player.moves[chosen.cat].splice(insertAt, 0, chosen.move);
      newlyAddedNames.push(player.name || player.fullName || "Jogador");
    }
    if (!Array.isArray(player.learnedCoopMoves)) {
      player.learnedCoopMoves = [];
    }
    const existingCoop = player.learnedCoopMoves.find((x) => normalizeLearnableCoopName(x?.move) === chosenKey);
    if (!existingCoop) {
      player.learnedCoopMoves.push({ move: chosen.move, cat: chosen.cat, tier: chosen.tier, partnerIds, partnerNames });
    } else if (!Array.isArray(existingCoop.partnerIds) || existingCoop.partnerIds.length === 0) {
      existingCoop.partnerIds = partnerIds;
      existingCoop.partnerNames = partnerNames;
    }
  });

  return {
    learned: newlyAddedNames.length > 0,
    move: chosen.move,
    cat: chosen.cat,
    tier: chosen.tier,
    recipientNames: valid.map((v) => v.player.name || v.player.fullName || "Jogador"),
    newlyAddedNames
  };
}

function cloneFreshPlayerForSquad(player, teamInfo = null, forcedLevel = 1) {
  if (!player) return null;
  const rawMoves = player.moves || {};
  const clonedMoves = {};
  Object.keys(rawMoves).forEach((cat) => {
    clonedMoves[cat] = Array.isArray(rawMoves[cat]) ? [...rawMoves[cat]] : rawMoves[cat];
  });
  const cloned = {
    ...player,
    moves: clonedMoves,
    knownMoves: Array.isArray(player.knownMoves) ? player.knownMoves.map((x) => ({ ...x })) : [],
    learnedCoopMoves: Array.isArray(player.learnedCoopMoves) ? player.learnedCoopMoves.map((x) => ({ ...x })) : [],
    careerStats: player.careerStats ? JSON.parse(JSON.stringify(player.careerStats)) : null,
    level: forcedLevel,
    xp: 0,
    condition: typeof player.condition === "number" ? Math.max(0, Math.min(100, player.condition)) : 100,
    fatigueLoad: Number(player.fatigueLoad) || 0,
    canonicalMoveTree: Array.isArray(player.canonicalMoveTree) ? player.canonicalMoveTree.map((x) => ({ ...x })) : null,
    bonusStats: { for: 0, tec: 0, def: 0, vel: 0, fis: 0 },
    bonusPower: 0,
    bonusSpd: 0,
    equippedItems: [],
    keshin: null,
    moveEvoCount: 0,
    learnedSecretManual: false,
    learnedLvlMilestones: [],
    teamId: teamInfo?.id ?? player.teamId,
    teamName: teamInfo?.name ?? player.teamName,
    teamEmblem: teamInfo?.emblem ?? player.teamEmblem
  };
  if (typeof ensurePlayerMoveLoadout === "function") {
    ensurePlayerMoveLoadout(cloned, cloned.pos);
  }
  return cloned;
}

let _cachedGlobalElemMoves = null;
function buildGlobalElementalMoveIndex() {
  if (_cachedGlobalElemMoves) return _cachedGlobalElemMoves;
  const cats = ["SH", "OF", "DF", "GK"];
  const elems = ["Fogo", "Vento", "Floresta", "Montanha"];
  const out = {};
  cats.forEach((c) => {
    out[c] = { all: [] };
    elems.forEach((e) => { out[c][e] = { basic: [], mid: [], heavy: [] }; });
  });
  const seenPerBucket = new Set();
  (typeof DB !== "undefined" && Array.isArray(DB?.teams) ? DB.teams : []).forEach((tm) => {
    (tm.players || []).forEach((pl) => {
      const el = elems.includes(pl.element) ? pl.element : "Vento";
      cats.forEach((cat) => {
        (pl.moves?.[cat] || []).forEach((mv) => {
          const clean = String(mv || "").trim();
          if (!clean) return;
          const bKey = `${cat}::${el}::${clean.toLowerCase()}`;
          if (seenPerBucket.has(bKey)) return;
          seenPerBucket.add(bKey);
          const spec = typeof getTechniqueSpec === "function" ? getTechniqueSpec(clean, cat, el) : null;
          const heavy = spec ? spec.tier === "HIGH" : (typeof isHeavyHissatsu === "function" ? isHeavyHissatsu(clean, [clean], 0) : false);
          const tierBucket = spec ? (spec.tier === "LOW" ? "basic" : spec.tier === "MID" ? "mid" : "heavy") : (heavy ? "heavy" : "basic");
          out[cat][el][tierBucket].push(clean);
          out[cat].all.push({ move: clean, element: el, heavy, tier: spec?.tier || (heavy ? "HIGH" : "LOW") });
        });
      });
    });
  });
  _cachedGlobalElemMoves = out;
  return out;
}

function buildPlayerCanonicalMoveTree(player, role = null) {
  if (!player) return [];
  if (Array.isArray(player.canonicalMoveTree) && player.canonicalMoveTree.length > 0) {
    return player.canonicalMoveTree;
  }
  const r = role || player.pos || "MF";
  const order =
    r === "GK"
      ? ["GK", "DF", "OF", "SH"]
      : r === "DF"
      ? ["DF", "OF", "SH", "GK"]
      : r === "MF"
      ? ["OF", "SH", "DF", "GK"]
      : ["SH", "OF", "DF", "GK"];
  const primaryCat = order[0];
  const tierRank = { LOW: 0, MID: 1, HIGH: 2 };
  const srcMoves = player._baseMovesSnapshot || player.moves || {};
  const list = [];
  const seen = new Set();
  order.forEach((cat) => {
    const arr = Array.isArray(srcMoves[cat]) ? [...srcMoves[cat]] : [];
    // Ordena do econômico (LOW) pro médio (MID) e supremo (HIGH) dentro de cada categoria
    arr.sort((a, b) => {
      const sa = typeof getTechniqueSpec === "function" ? getTechniqueSpec(a, cat, player.element, player) : null;
      const sb = typeof getTechniqueSpec === "function" ? getTechniqueSpec(b, cat, player.element, player) : null;
      if (sa && sb) {
        return (tierRank[sa.tier] - tierRank[sb.tier]) || (sa.power - sb.power);
      }
      const ha = typeof isHeavyHissatsu === "function" && isHeavyHissatsu(a, arr, arr.indexOf(a)) ? 1 : 0;
      const hb = typeof isHeavyHissatsu === "function" && isHeavyHissatsu(b, arr, arr.indexOf(b)) ? 1 : 0;
      return ha - hb;
    });
    arr.forEach((mv, idx) => {
      const norm = String(mv || "").trim().toLowerCase();
      if (!norm || seen.has(norm)) return;
      seen.add(norm);
      const spec = typeof getTechniqueSpec === "function" ? getTechniqueSpec(mv, cat, player.element, player) : null;
      const isHeavy = spec ? spec.tier === "HIGH" : (typeof isHeavyHissatsu === "function" ? isHeavyHissatsu(mv, arr, idx) : false);
      list.push({ move: mv, cat, tier: spec?.tier || (isHeavy ? "HIGH" : "LOW"), heavy: isHeavy, isPrimaryCat: cat === primaryCat });
    });
  });

  // Garante cobertura das 3 faixas (LOW, MID, HIGH) na categoria principal
  const gIdx = buildGlobalElementalMoveIndex();
  const el = ["Fogo", "Vento", "Floresta", "Montanha"].includes(player.element) ? player.element : "Vento";
  const bucketMap = { LOW: "basic", MID: "mid", HIGH: "heavy" };
  ["LOW", "MID", "HIGH"].forEach((tKey) => {
    if (list.some((x) => x.cat === primaryCat && x.tier === tKey)) return;
    const bName = bucketMap[tKey];
    const cands = (gIdx[primaryCat]?.[el]?.[bName] || []).filter((m) => !seen.has(m.toLowerCase()));
    if (cands.length > 0) {
      const pick = cands[Math.floor(Math.random() * Math.min(cands.length, 8))];
      seen.add(pick.toLowerCase());
      list.push({ move: pick, cat: primaryCat, tier: tKey, heavy: tKey === "HIGH", isPrimaryCat: true });
    }
  });

  // Completa até 6 técnicas na árvore usando o mesmo elemento caso o jogador tenha poucas técnicas no data.js
  if (list.length < 6) {
    const fillCats = [order[1], order[0], order[2] || order[1], order[0]];
    for (const fc of fillCats) {
      if (list.length >= 6) break;
      const bucket = gIdx[fc]?.[el];
      const cands = [...(bucket?.basic || []), ...(bucket?.mid || []), ...(bucket?.heavy || [])].filter((m) => !seen.has(m.toLowerCase()));
      if (cands.length > 0) {
        const pick = cands[Math.floor(Math.random() * Math.min(cands.length, 8))];
        seen.add(pick.toLowerCase());
        const spec = typeof getTechniqueSpec === "function" ? getTechniqueSpec(pick, fc, el) : null;
        const isHeavy = spec ? spec.tier === "HIGH" : (typeof isHeavyHissatsu === "function" ? isHeavyHissatsu(pick, [pick], 0) : false);
        list.push({ move: pick, cat: fc, tier: spec?.tier || (isHeavy ? "HIGH" : "MID"), heavy: isHeavy, isPrimaryCat: fc === primaryCat });
      }
    }
  }
  return list;
}

function applyStoryStarterMoveProgression(player, role = null, startLevel = 1) {
  if (!player) return player;
  const r = role || player.pos || "MF";
  const primaryCat = r === "GK" ? "GK" : r === "DF" ? "DF" : r === "MF" ? "OF" : "SH";
  const secondaryCat = r === "GK" ? "DF" : r === "DF" ? "OF" : r === "MF" ? "SH" : "OF";
  if (!player._baseMovesSnapshot) {
    player._baseMovesSnapshot = JSON.parse(JSON.stringify(player.moves || { SH: [], OF: [], DF: [], GK: [] }));
  }
  if (player._baseHissatsuSnapshot === undefined) {
    player._baseHissatsuSnapshot = player.hissatsu || "";
  }
  const tree = buildPlayerCanonicalMoveTree(player, r);
  player.canonicalMoveTree = tree;

  // Começa com 2 técnicas canônicas: 1 econômica (LOW) na função principal + 1 secundária (LOW ou MID principal para GK)
  const nextMoves = { SH: [], OF: [], DF: [], GK: [] };
  const primaryLow =
    tree.find((x) => x.cat === primaryCat && x.tier === "LOW") ||
    tree.find((x) => x.cat === primaryCat && !x.heavy) ||
    tree.find((x) => x.cat === primaryCat) ||
    tree[0];
  if (primaryLow) {
    nextMoves[primaryLow.cat].push(primaryLow.move);
  } else {
    const gIdx = buildGlobalElementalMoveIndex();
    const el = ["Fogo", "Vento", "Floresta", "Montanha"].includes(player.element) ? player.element : "Vento";
    const fb = gIdx[primaryCat]?.[el]?.basic?.[0] || gIdx[primaryCat]?.[el]?.mid?.[0];
    if (fb) nextMoves[primaryCat].push(fb);
  }
  if (r === "GK") {
    const gkMid = tree.find((x) => x.cat === "GK" && x.tier === "MID" && x.move !== primaryLow?.move);
    if (gkMid) nextMoves.GK.push(gkMid.move);
  } else {
    const secLow =
      tree.find((x) => x.cat === secondaryCat && x.tier === "LOW" && x.move !== primaryLow?.move) ||
      tree.find((x) => x.cat === secondaryCat && !x.heavy && x.move !== primaryLow?.move);
    if (secLow) nextMoves[secLow.cat].push(secLow.move);
  }

  player.moves = nextMoves;
  player.knownMoves = [];
  if (typeof ensurePlayerMoveLoadout === "function") {
    ensurePlayerMoveLoadout(player, r);
  }
  player.learnedLvlMilestones = [];
  player.hissatsu = [
    ...(player.moves[primaryCat] || []),
    ...(player.moves[secondaryCat] || [])
  ].slice(0, 2).join(" / ");

  if (startLevel > 1 && typeof checkAndLearnLevelMoves === "function") {
    player.level = startLevel;
    checkAndLearnLevelMoves(player, r);
  }
  return player;
}

function getPlayerCondition(player) {
  if (!player) return 100;
  if (typeof player.condition === "number" && !Number.isNaN(player.condition)) {
    return Math.max(0, Math.min(100, Math.round(player.condition)));
  }
  return 100;
}

function adjustPlayerCondition(player, delta = 0) {
  if (!player) return 100;
  const cur = getPlayerCondition(player);
  const next = Math.max(0, Math.min(100, Math.round((cur + Number(delta || 0)) * 10) / 10));
  player.condition = next;
  return next;
}

function syncTeamEnergyFromConditions() {
  if (!state.tournament || typeof getSlots !== "function") return 100;
  const starters = getSlots().map((s) => state.squad?.[s.id]).filter(Boolean);
  if (starters.length === 0) return getTeamEnergy();
  const avg = starters.reduce((acc, p) => acc + getPlayerCondition(p), 0) / starters.length;
  const rounded = Math.max(0, Math.min(100, Math.round(avg)));
  state.tournament.teamEnergy = rounded;
  return rounded;
}

function getPlayerInjuryRiskInfo(player, intensity = null) {
  if (!player) return { key: "LOW", label: "Seguro", color: "#4ade80" };
  if (player.injury && Number(player.injury.gamesLeft) > 0) {
    return { key: "DM", label: `DM (${player.injury.gamesLeft}J)`, color: "#f87171" };
  }
  const cond = getPlayerCondition(player);
  const load = Number(player.fatigueLoad) || 0;
  const tac = typeof getTactics === "function" ? getTactics() : null;
  const highBonus = (intensity || tac?.intensity || "medium") === "high" ? 18 : 0;
  const markBonus = tac?.marking === "high" ? 12 : 0;
  const score = (100 - cond) * 0.75 + load * 0.6 + highBonus + markBonus;
  if (cond < 45 || score >= 62) return { key: "HIGH", label: "Risco Alto", color: "#ef4444" };
  if (cond < 68 || score >= 36) return { key: "MED", label: "Atenção", color: "#facc15" };
  return { key: "LOW", label: "Ok", color: "#4ade80" };
}

const state = {
  phase: "menu", // "menu" | "draft" | "tournament"
  gameMode: "relampago",
  storyLockNotice: false,
  formation: "4-3-3",
  hideOvrBeforePick: false, // Dificuldade: true = Sem Overall no sorteio, false = Com Overall visível
  squad: {}, // slotId -> player
  currentTeam: null,
  selectedPlayer: null,
  peekField: false,
  swapSlotId: null,
  swapBenchIdx: null,
  rerollsLeft: 3,
  isSpinning: false,
  spinTimerId: null,
  usedTeamIds: [],
  draftTeamName: null,
  storyRun: null,
  simSpeed: 1, // 1 = 420ms/min, 2 = 200ms/min, 4 = 80ms/min
  tournament: createFreshTournamentState()
};

function isStoryMode() {
  return state.gameMode === "historia" || state.gameMode === "historia_beta";
}

function isStoryBetaMode() {
  return state.gameMode === "historia_beta";
}

function isStoryBrasfootEnergyActive() {
  return typeof isStoryMode === "function" && isStoryMode();
}

function getStaminaBandThresholds() {
  if (isStoryBrasfootEnergyActive()) {
    return {
      green: 60,
      red: 30,
      exhausted: 14,
      chainMin: 35,
      keshinActiveMin: 22,
      keshinWakeMin: 28,
      softTired: 32
    };
  }
  return {
    green: 70,
    red: 45,
    exhausted: 22,
    chainMin: 48,
    keshinActiveMin: 35,
    keshinWakeMin: 38,
    softTired: 42
  };
}

function getIntervalRechargeConfig(kind) {
  const isStory = isStoryBrasfootEnergyActive();
  if (kind === "EXTRA_TIME") {
    return isStory ? { field: 6, gk: 5 } : { field: 30, gk: 40 };
  }
  if (kind === "ET_HALFTIME") {
    return isStory ? { field: 4, gk: 3 } : { field: 18, gk: 25 };
  }
  return isStory ? { field: 6, gk: 4 } : { field: 35, gk: 45 };
}

function isBetaMode() {
  return true;
}

function getTeamEnergy() {
  const val = state.tournament?.teamEnergy;
  return typeof val === "number" && !Number.isNaN(val) ? Math.max(0, Math.min(100, val)) : 100;
}

function getTeamEnergyBand(energy = getTeamEnergy()) {
  const e = Math.max(0, Math.min(100, Number(energy) || 0));
  if (e >= 70) {
    return {
      key: "GREEN",
      label: "Descansado",
      color: "#4ade80",
      bg: "rgba(21, 128, 61, 0.28)",
      border: "rgba(74, 222, 128, 0.55)",
      duelPenalty: 0,
      startStamina: 100,
      desc: "100% nos duelos · Início 100% fôlego",
      liveDesc: "100% nos duelos"
    };
  }
  if (e >= 35) {
    const tYellow = (70 - e) / 35;
    const duelPenalty = Number((-0.3 - tYellow * 1.2).toFixed(2));
    const penaltyPct = Math.max(1, Math.round(Math.abs(duelPenalty) * 3));
    const startStamina = Math.round(88 + ((e - 35) / 35) * 8);
    return {
      key: "YELLOW",
      label: "Cansado",
      color: "#facc15",
      bg: "rgba(161, 98, 7, 0.3)",
      border: "rgba(250, 204, 21, 0.6)",
      duelPenalty,
      startStamina,
      desc: `-${penaltyPct}% nos duelos · Início ${startStamina}% fôlego`,
      liveDesc: `-${penaltyPct}% nos duelos (time cansado)`
    };
  }
  const tRed = (35 - e) / 35;
  const duelPenalty = Number((-4.0 - tRed * 3.0).toFixed(2));
  const penaltyPct = Math.max(12, Math.round(Math.abs(duelPenalty) * 3));
  const startStamina = Math.round(55 + (e / 35) * 15);
  return {
    key: "RED",
    label: "Exausto",
    color: "#ef4444",
    bg: "rgba(153, 27, 27, 0.35)",
    border: "rgba(248, 113, 113, 0.65)",
    duelPenalty,
    startStamina,
    desc: `Exausto (-${penaltyPct}% duelos) · Início ${startStamina}% fôlego`,
    liveDesc: `Exausto (-${penaltyPct}% nos duelos)`
  };
}

function adjustTeamEnergy(delta) {
  if (!state.tournament) return 100;
  const prev = getTeamEnergy();
  const next = Math.max(0, Math.min(100, Math.round((prev + delta) * 10) / 10));
  state.tournament.teamEnergy = next;
  return next;
}

function isFourthActionHalfCostActive(t = state.tournament) {
  if (typeof isStoryMode === "function" && isStoryMode()) return false;
  return Boolean(
    t?.prepBonuses?.permanentDoublePrep &&
    t?.prep &&
    (t.prep.eventsTotal || 0) >= 4 &&
    (t.prep.eventsRemaining || 0) === 1
  );
}

function getPrepLocationCost(loc, t = state.tournament) {
  const baseCost = loc?.energyCost || 0;
  if (baseCost <= 0) return 0;
  const bonuses = (typeof isStoryMode === "function" && isStoryMode()) ? {} : (t?.prepBonuses || {});
  const passDiscount = bonuses.permanentDoublePrep ? 3 : 0;
  const effDiscount = [0, 4, 7, 10][Math.min(3, bonuses.efficiencyLvl || 0)] || 0;
  const flatCost = Math.max(5, baseCost - passDiscount - effDiscount);
  return isFourthActionHalfCostActive(t) ? Math.max(4, Math.round(flatCost * 0.5)) : flatCost;
}

function getRestEnergyGain(t = state.tournament) {
  const restLvl = (typeof isStoryMode === "function" && isStoryMode()) ? 0 : (t?.prepBonuses?.restLvl || 0);
  return 35 + restLvl * 7;
}

const HISSATSU_TACTICS_CATALOG = {
  route_of_sky: {
    id: "route_of_sky",
    name: "Rota do Céu",
    tag: "Ofensiva",
    durationSec: 10.5,
    shortEffect: "-55% interceptações • +12% velocidade no ataque",
    desc: "Por ~15' de jogo, seus passes rasgam a marcação quase sem interceptações e atacantes/pontas disparam nas costas da zaga."
  },
  catenaccio: {
    id: "catenaccio",
    name: "Contra-Ataque Catenaccio",
    tag: "Defesa & Transição",
    durationSec: 10.5,
    shortEffect: "+5% chance defensiva • Contra-ataque letal após roubo",
    desc: "Por ~15' de jogo, fortalece desarmes/defesas e transforma cada roubo em contra-ataque fulminante (+5% chance de gol)."
  },
  lightning_press: {
    id: "lightning_press",
    name: "Pressão Relâmpago",
    tag: "Pressão Alta",
    durationSec: 10.0,
    shortEffect: "+16% velocidade de marcação • +4% chance de roubo",
    desc: "Por ~15' de jogo, sufoca a saída de bola adversária com marcação intensa para forçar erros (+20% gasto de fôlego)."
  },
  raimon_harmony: {
    id: "raimon_harmony",
    name: "Harmonia da Raimon",
    tag: "Coletiva",
    durationSec: 10.5,
    shortEffect: "+10% fôlego na hora • +4% chance nos duelos • Tabelas+",
    desc: "Por ~15' de jogo, recupera fôlego dos titulares na hora, ativa tabelas rápidas (1-2) e eleva os duelos do elenco inteiro."
  }
};

function getTactics() {
  if (!state.tournament.tactics) {
    state.tournament.tactics = {
      lane: "balanced",
      posture: "balanced",
      intensity: "medium",
      marking: "medium",
      style: "free",
      hissatsuTactic: "route_of_sky",
      captainPlayerId: null,
      acePlayerId: null,
      markedOppId: null
    };
  }
  const tac = state.tournament.tactics;
  if (!tac.style) tac.style = "free";
  if (!["low", "medium", "high"].includes(tac.marking)) tac.marking = "medium";
  if (!tac.hissatsuTactic || !HISSATSU_TACTICS_CATALOG[tac.hissatsuTactic]) {
    tac.hissatsuTactic = "route_of_sky";
  }
  return tac;
}

function getActiveTeamCaptain() {
  const tac = getTactics();
  const slots = typeof getSlots === "function" ? getSlots() : [];
  let chosen = null;
  let chosenRole = "MF";
  let captainInBench = false;
  if (tac.captainPlayerId) {
    for (const s of slots) {
      const p = state.squad?.[s.id];
      if (p && p.id === tac.captainPlayerId) {
        chosen = p;
        chosenRole = s.role;
        break;
      }
    }
    if (!chosen && Array.isArray(state.storyRun?.bench)) {
      captainInBench = state.storyRun.bench.some((bp) => bp && bp.id === tac.captainPlayerId);
    }
  }
  if (!chosen) {
    let bestScore = -1;
    for (const s of slots) {
      const p = state.squad?.[s.id];
      if (!p) continue;
      const sc = (p.ovr || 70) + (p.isCaptain ? 12 : 0) + (s.role === "GK" || s.role === "MF" ? 3 : 0);
      if (sc > bestScore) {
        bestScore = sc;
        chosen = p;
        chosenRole = s.role;
      }
    }
    const isLive = Boolean(state.tournament?.stages?.[state.tournament?.stageIndex]?.running);
    if (chosen && !captainInBench && !isLive) tac.captainPlayerId = chosen.id;
  }
  return chosen ? { player: chosen, role: chosenRole } : null;
}

function capturePreMatchConfigSnapshot(t = state.tournament) {
  if (!t || t._preMatchConfigSnapshot) return;
  const squadSlotIds = {};
  Object.keys(state.squad || {}).forEach((slotId) => {
    const p = state.squad[slotId];
    squadSlotIds[slotId] = p ? String(p.id) : null;
  });
  const benchIds = Array.isArray(state.storyRun?.bench)
    ? state.storyRun.bench.map((bp) => (bp ? String(bp.id) : null))
    : null;
  t._preMatchConfigSnapshot = {
    formation: state.formation,
    squadSlotIds,
    benchIds,
    tactics: JSON.parse(JSON.stringify(getTactics()))
  };
}

function restorePreMatchConfigSnapshot(t = state.tournament) {
  if (!t || !t._preMatchConfigSnapshot) return false;
  const snap = t._preMatchConfigSnapshot;
  const byId = new Map();
  Object.values(state.squad || {}).forEach((p) => {
    if (p && p.id != null) byId.set(String(p.id), p);
  });
  if (Array.isArray(state.storyRun?.bench)) {
    state.storyRun.bench.forEach((bp) => {
      if (bp && bp.id != null) byId.set(String(bp.id), bp);
    });
  }

  // Restaura formação pré-jogo se ainda válida
  if (snap.formation && typeof FORMATIONS !== "undefined" && FORMATIONS[snap.formation]) {
    state.formation = snap.formation;
  }

  // Restaura titulares mantendo os objetos vivos (preserva XP, condição, fadiga, lesões, técnicas e Incorporação)
  if (snap.squadSlotIds && typeof snap.squadSlotIds === "object") {
    const restoredSquad = {};
    let allResolved = true;
    Object.entries(snap.squadSlotIds).forEach(([slotId, pid]) => {
      if (!pid) {
        restoredSquad[slotId] = null;
        return;
      }
      const liveP = byId.get(String(pid));
      if (!liveP) {
        allResolved = false;
        return;
      }
      restoredSquad[slotId] = liveP;
    });
    if (allResolved && Object.keys(restoredSquad).length > 0) {
      state.squad = restoredSquad;
    }
  }

  // Restaura banco mantendo os objetos vivos
  if (Array.isArray(snap.benchIds) && Array.isArray(state.storyRun?.bench)) {
    const restoredBench = [];
    let allBenchOk = true;
    snap.benchIds.forEach((pid) => {
      if (!pid) return;
      const liveP = byId.get(String(pid));
      if (!liveP) {
        allBenchOk = false;
        return;
      }
      restoredBench.push(liveP);
    });
    if (allBenchOk) {
      const seenIds = new Set(restoredBench.map((p) => String(p.id)));
      Object.values(state.squad || {}).forEach((p) => {
        if (p && p.id != null) seenIds.add(String(p.id));
      });
      state.storyRun.bench.forEach((bp) => {
        if (bp && bp.id != null && !seenIds.has(String(bp.id))) {
          restoredBench.push(bp);
        }
      });
      state.storyRun.bench = restoredBench;
    }
  }

  // Restaura táticas/ritmo/capitão/artilheiro pré-jogo
  if (snap.tactics && typeof snap.tactics === "object") {
    const curTac = getTactics();
    const cloned = JSON.parse(JSON.stringify(snap.tactics));
    Object.keys(curTac).forEach((k) => {
      if (!(k in cloned)) delete curTac[k];
    });
    Object.assign(curTac, cloned);
  }

  t._preMatchConfigSnapshot = null;
  if (typeof saveActiveRunProgress === "function") saveActiveRunProgress();
  return true;
}

function computePlayerArchetype(player, role = "MF", tacticalRole = "NONE") {
  if (!player) return "COLLECTIVE";
  const attrs = typeof calcPlayerAttributes === "function"
    ? calcPlayerAttributes(player, role, getPlayerLevel(player))
    : { for: 75, tec: 75, def: 75, vel: 75, fis: 75 };

  if (role === "GK") return "KEEPER_WALL";
  if (role === "FW" && (attrs.for >= attrs.tec + 3 || attrs.for >= 82)) return "EGO_STRIKER";
  if (tacticalRole === "CAMISA_10" || attrs.tec >= Math.max(attrs.for, attrs.vel) + 2) return "STRATEGIST";
  if (attrs.vel >= attrs.tec + 3 && attrs.vel >= attrs.for) return "PACE_LEADER";
  if (role === "DF" || attrs.def + attrs.fis >= attrs.for + attrs.tec + 6) return "WARRIOR";
  return "COLLECTIVE";
}

function getCaptainAuraInfo(player, role = "MF", tacticalRole = "NONE") {
  if (!player) {
    return {
      type: "COLLECTIVE",
      archetype: "COLLECTIVE",
      archetypeLabel: "Colaborativo",
      name: "Alma Colaborativa",
      shortEffect: "Raio (24u): +5% tabela e fôlego • Passe: +5% sinergia em duelo",
      desc: "Eleva a sintonia coletiva ao redor e fortalece quem recebe seu passe."
    };
  }
  const archetype = computePlayerArchetype(player, role, tacticalRole);
  if (archetype === "KEEPER_WALL") {
    return {
      type: "KEEPER_WALL",
      archetype: "KEEPER_WALL",
      archetypeLabel: "Protetor",
      name: "Muralha Inabalável",
      shortEffect: "Raio (24u): +5% defesa e reação • Passe: +4% contenção e -12% gasto",
      desc: "Comanda a linha defensiva de trás: reforça a marcação próxima e dá segurança extra a quem recebe sua reposição."
    };
  }
  if (archetype === "EGO_STRIKER") {
    return {
      type: "EGO_STRIKER",
      archetype: "EGO_STRIKER",
      archetypeLabel: "Egoísta",
      name: "Artilheiro Egoísta",
      shortEffect: "Raio (24u): +6% chute & drible • Passe: +6% potência de finalização",
      desc: "Pressiona a defesa adversária com ambição máxima: contagia atacantes próximos e transforma passes em assistências letais."
    };
  }
  if (archetype === "STRATEGIST") {
    return {
      type: "STRATEGIST",
      archetype: "STRATEGIST",
      archetypeLabel: "Estrategista",
      name: "Estrategista Camisa 10",
      shortEffect: "Raio (24u): -15% interceptações • Passe: +7% precisão & enfiadas",
      desc: "Organiza as linhas ao seu redor: aliados próximos furam a marcação e quem recebe do Capitão ganha passe cirúrgico."
    };
  }
  if (archetype === "PACE_LEADER") {
    return {
      type: "PACE_LEADER",
      archetype: "PACE_LEADER",
      archetypeLabel: "Velocista",
      name: "Velocista Relâmpago",
      shortEffect: "Raio (24u): +8% arrancada e avanço • Passe: +6% velocidade no domínio",
      desc: "Puxa o ritmo pelas pontas e acelera quem joga ao seu lado ou recebe suas inversões em velocidade."
    };
  }
  if (archetype === "WARRIOR") {
    return {
      type: "WARRIOR",
      archetype: "WARRIOR",
      archetypeLabel: "Combativo",
      name: "Guardião de Ferro",
      shortEffect: "Raio (24u): +5% desarme & físico • Passe: -15% desgaste & +4% reação",
      desc: "Inspira raça nos companheiros ao redor para fechar espaços e reduz o desgaste após seus passes."
    };
  }
  return {
    type: "COLLECTIVE",
    archetype: "COLLECTIVE",
    archetypeLabel: "Colaborativo",
    name: "Alma Colaborativa",
    shortEffect: "Raio (24u): +12% tabelas (1-2) • Passe: +5% força no próximo duelo",
    desc: "Deixa o time conectado com tabelas rápidas ao seu redor e buff direto em todo aliado que recebe seu passe."
  };
}

function getOpponentDynamicPosture() {
  const st = state.tournament?.stages?.[state.tournament.stageIndex];
  if (!st || st.isGoldenGoal5v5 || st.finished) return "balanced";
  const m = st.minute || 0;
  if (st.oppScore < st.userScore && m >= 50) return "offensive";
  if (st.oppScore === st.userScore + 1 && m >= 70) return "defensive";
  return "balanced";
}

function switchTeamFormation(newFormationKey) {
  if (!DB.formations[newFormationKey] || state.formation === newFormationKey) return false;
  const oldSlots = getSlots();
  const byRole = { GK: [], DF: [], MF: [], FW: [] };
  oldSlots.forEach((s) => {
    const p = state.squad[s.id];
    if (p) {
      const bucket = byRole[s.role] || byRole.MF;
      bucket.push(p);
    }
  });
  const leftover = [];
  const newSlots = DB.formations[newFormationKey].slots;
  const nextSquad = {};
  // 1ª passada: encaixa na mesma função (GK, DF, MF, FW)
  newSlots.forEach((s) => {
    const pool = byRole[s.role];
    if (pool && pool.length > 0) {
      nextSquad[s.id] = pool.shift();
    }
  });
  Object.values(byRole).forEach((arr) => leftover.push(...arr));
  // 2ª passada: preenche slots restantes com quem sobrou
  newSlots.forEach((s) => {
    if (!nextSquad[s.id] && leftover.length > 0) {
      nextSquad[s.id] = leftover.shift();
    }
  });
  state.formation = newFormationKey;
  state.squad = nextSquad;
  return true;
}

function getSlots() {
  return DB.formations[state.formation].slots;
}

function getPickedCount() {
  return Object.values(state.squad).filter(Boolean).length;
}

function getPickedPlayerIds() {
  return new Set(Object.values(state.squad).filter(Boolean).map((p) => p.id));
}

function getPickedFullNames() {
  return new Set(
    Object.values(state.squad)
      .filter(Boolean)
      .map((p) => (p.fullName || p.name || "").trim().toLowerCase())
      .filter(Boolean)
  );
}

function getOpenSlots() {
  return getSlots().filter((s) => !state.squad[s.id]);
}

function getPlayerPositionsList(player) {
  if (!player) return [];
  const list = [player.pos];
  if (Array.isArray(player.altPositions)) {
    player.altPositions.forEach((r) => {
      if (r && !list.includes(r)) list.push(r);
    });
  }
  return list;
}

function playerMatchesRole(player, role) {
  return Boolean(player && role && getPlayerPositionsList(player).includes(role));
}

function getPlayerFormSprite(player, roleOrMode) {
  if (!player) return "";
  const fs = player.formSprites;
  if (fs) {
    if (roleOrMode && fs[roleOrMode]) return fs[roleOrMode];
    if ((roleOrMode === "MF" || roleOrMode === "FW" || roleOrMode === "DF") && fs.FIELD) {
      return fs.FIELD;
    }
  }
  return player.sprite || player.spriteUrl || "";
}

function hasHalfOutOfPosPenalty(player, isOpponent = false) {
  if (isOpponent || !player || player._isOpponent) return false;
  const suggested = state.tournament?.playerSuggestedFormation;
  if (!suggested || state.formation !== suggested) return false;
  return Object.values(state.squad || {}).some((sp) => sp && sp.id === player.id);
}

function isStoryStatOvrMode() {
  return typeof isStoryMode === "function" && isStoryMode();
}

function calcPlayerBaseStatMap(player, role = null) {
  const natPos = player?.pos || role || "MF";
  const baseOvr = Math.max(45, Math.min(99, Math.round(Number(player?.ovr) || 75)));
  const fullNameStr = `${player?.name || ""} ${player?.fullName || ""}`;

  let dFor = 0, dTec = 0, dDef = 0, dVel = 0, dFis = 0;
  const matchedArch = CANONICAL_PLAYER_ARCHETYPES.find((a) => a.rx.test(fullNameStr));
  if (matchedArch) {
    [dFor, dTec, dDef, dVel, dFis] = matchedArch.d;
  } else {
    if (natPos === "FW") {
      dFor = 6; dTec = 1; dDef = -8; dVel = 2; dFis = -1;
    } else if (natPos === "MF") {
      dFor = 0; dTec = 5; dDef = -2; dVel = 2; dFis = -5;
    } else if (natPos === "DF") {
      dFor = -5; dTec = -2; dDef = 6; dVel = -1; dFis = 2;
    } else {
      dFor = -4; dTec = -2; dDef = 7; dVel = -4; dFis = 3;
    }

    const elem = player?.element || "";
    if (elem === "Fogo") { dFor += 2; dDef -= 1; dTec -= 1; }
    else if (elem === "Vento") { dVel += 3; dFis -= 2; dFor -= 1; }
    else if (elem === "Floresta") { dTec += 2; dVel += 1; dFor -= 2; dFis -= 1; }
    else if (elem === "Montanha") { dDef += 2; dFis += 2; dVel -= 3; dTec -= 1; }

    const idStr = String(player?.id || player?.name || "p");
    let hash = 0;
    for (let i = 0; i < idStr.length; i++) hash = (hash * 31 + idStr.charCodeAt(i)) & 0xffff;
    if (hash % 3 === 0) { dFor += 1; dFis -= 1; }
    else if (hash % 3 === 1) { dTec += 1; dDef -= 1; }
  }

  const baseMap = {
    for: Math.max(40, Math.min(99, baseOvr + dFor)),
    tec: Math.max(40, Math.min(99, baseOvr + dTec)),
    def: Math.max(40, Math.min(99, baseOvr + dDef)),
    vel: Math.max(40, Math.min(99, baseOvr + dVel)),
    fis: Math.max(40, Math.min(99, baseOvr + dFis))
  };

  const targetSum = baseOvr * 5;
  let curSum = baseMap.for + baseMap.tec + baseMap.def + baseMap.vel + baseMap.fis;
  let diff = targetSum - curSum;
  const adjustOrder =
    natPos === "FW"
      ? ["fis", "tec", "vel", "for", "def"]
      : natPos === "MF"
      ? ["for", "fis", "def", "vel", "tec"]
      : ["tec", "for", "vel", "fis", "def"];
  let guard = 0;
  while (diff !== 0 && guard < 25) {
    guard++;
    for (const k of adjustOrder) {
      if (diff === 0) break;
      if (diff > 0 && baseMap[k] < 99) { baseMap[k]++; diff--; }
      else if (diff < 0 && baseMap[k] > 40) { baseMap[k]--; diff++; }
    }
  }
  return baseMap;
}

function calcStoryPermanentStats(player, slotRole = null) {
  if (!player) {
    return { for: 75, tec: 75, def: 75, vel: 75, fis: 75, naturalOvr: 75 };
  }
  const baseMap = calcPlayerBaseStatMap(player, slotRole || player.pos || "MF");
  const bStats = player.bonusStats || {};
  const clampStat = (v) => Math.max(40, Math.min(99, Math.round(v)));
  const sFor = clampStat(baseMap.for + (Number(bStats.for) || 0));
  const sTec = clampStat(baseMap.tec + (Number(bStats.tec) || 0));
  const sDef = clampStat(baseMap.def + (Number(bStats.def) || 0));
  const sVel = clampStat(baseMap.vel + (Number(bStats.vel) || 0));
  const sFis = clampStat(baseMap.fis + (Number(bStats.fis) || 0));
  const naturalOvr = Math.max(45, Math.min(99, Math.round((sFor + sTec + sDef + sVel + sFis) / 5)));
  return { for: sFor, tec: sTec, def: sDef, vel: sVel, fis: sFis, naturalOvr };
}

function getStoryOvrGrowthFactor(currentOvr, currentStatVal) {
  const ovr = Math.max(45, Math.min(99, Number(currentOvr) || 75));
  const statV = Math.max(40, Math.min(99, Number(currentStatVal) || 75));
  if (ovr >= 99 || statV >= 99) return 0;
  let ovrMul = 0.95;
  if (ovr >= 97) ovrMul = 0.03;
  else if (ovr >= 95) ovrMul = 0.06;
  else if (ovr >= 93) ovrMul = 0.11;
  else if (ovr >= 91) ovrMul = 0.17;
  else if (ovr >= 89) ovrMul = 0.26;
  else if (ovr >= 86) ovrMul = 0.40;
  else if (ovr >= 83) ovrMul = 0.58;
  else if (ovr >= 79) ovrMul = 0.78;
  else if (ovr >= 75) ovrMul = 0.95;
  else if (ovr >= 70) ovrMul = 1.10;
  else if (ovr >= 65) ovrMul = 1.22;
  else ovrMul = 1.35;
  const statMul =
    statV >= 97 ? 0.30
    : statV >= 94 ? 0.52
    : statV >= 90 ? 0.72
    : statV >= 86 ? 0.88
    : 1.0;
  return ovrMul * statMul;
}

function getStoryPlayerDevProgressPct(player, role = null) {
  if (!player) return 0;
  const r = role || player.pos || "MF";
  const primKey = r === "FW" ? "for" : r === "MF" ? "tec" : "def";
  const prog = player.statProg || {};
  const perm = calcStoryPermanentStats(player, r);
  if (perm.naturalOvr >= 99) return 100;
  if (perm[primKey] < 99) {
    return Math.max(0, Math.min(99, Math.round(Number(prog[primKey]) || 0)));
  }
  const openKeys = ["for", "tec", "def", "vel", "fis"].filter((k) => perm[k] < 99);
  if (openKeys.length === 0) return 100;
  const avgP = openKeys.reduce((acc, k) => acc + (Number(prog[k]) || 0), 0) / openKeys.length;
  return Math.max(0, Math.min(99, Math.round(avgP)));
}

function distributeStoryXpAsDevPoints(role = "MF", amount = 0) {
  const scaled = Math.max(0, Number(amount) || 0) * 0.42;
  if (scaled <= 0) return {};
  const r = role || "MF";
  if (r === "FW") {
    return { for: scaled * 0.46, vel: scaled * 0.24, tec: scaled * 0.18, fis: scaled * 0.12 };
  }
  if (r === "MF") {
    return { tec: scaled * 0.46, vel: scaled * 0.24, for: scaled * 0.16, def: scaled * 0.14 };
  }
  if (r === "DF") {
    return { def: scaled * 0.46, fis: scaled * 0.26, vel: scaled * 0.16, tec: scaled * 0.12 };
  }
  return { def: scaled * 0.52, fis: scaled * 0.26, tec: scaled * 0.14, vel: scaled * 0.08 };
}

function applyStoryStatDevelopment(player, role = null, rawPointsByStat = {}, opts = {}) {
  const r = role || player?.pos || "MF";
  if (!player) {
    return { ovrBefore: 75, ovrAfter: 75, ovrGained: 0, statUps: {}, devPointsGained: 0, progBefore: 0, progAfter: 0, learnedMoves: [] };
  }
  if (!player.bonusStats || typeof player.bonusStats !== "object") {
    player.bonusStats = { for: 0, tec: 0, def: 0, vel: 0, fis: 0 };
  }
  if (!player.statProg || typeof player.statProg !== "object") {
    player.statProg = { for: 0, tec: 0, def: 0, vel: 0, fis: 0 };
  }
  const statKeys = ["for", "tec", "def", "vel", "fis"];
  const prioOrder =
    r === "FW" ? ["for", "vel", "tec", "fis", "def"]
    : r === "MF" ? ["tec", "vel", "for", "def", "fis"]
    : r === "DF" ? ["def", "fis", "vel", "tec", "for"]
    : ["def", "fis", "tec", "vel", "for"];

  const ovrBefore = getEffectiveOvr(player, r, Boolean(player._isOpponent));
  const progBefore = getStoryPlayerDevProgressPct(player, r);
  const statUps = {};
  let totalEffPts = 0;

  statKeys.forEach((origK) => {
    const raw = Number(rawPointsByStat?.[origK]) || 0;
    if (raw <= 0) return;
    let perm = calcStoryPermanentStats(player, r);
    let targetK = origK;
    let effRaw = raw;
    if (perm[origK] >= 99) {
      const altK = prioOrder.find((cand) => perm[cand] < 99);
      if (!altK) {
        player.statProg[origK] = 0;
        return;
      }
      targetK = altK;
      effRaw = raw * 0.5;
    }
    const curVal = perm[targetK];
    const curOvr = perm.naturalOvr;
    const factor = getStoryOvrGrowthFactor(curOvr, curVal);
    if (factor <= 0) return;
    const effPts = Math.round(effRaw * factor * 100) / 100;
    if (effPts <= 0) return;
    totalEffPts += effPts;
    player.statProg[targetK] = Math.round(((Number(player.statProg[targetK]) || 0) + effPts) * 100) / 100;

    let guard = 0;
    while (player.statProg[targetK] >= 99.999 && guard < 15) {
      guard++;
      perm = calcStoryPermanentStats(player, r);
      if (perm[targetK] >= 99) {
        player.statProg[targetK] = 0;
        break;
      }
      player.statProg[targetK] = Math.max(0, Math.round((player.statProg[targetK] - 100) * 100) / 100);
      player.bonusStats[targetK] = (Number(player.bonusStats[targetK]) || 0) + 1;
      statUps[targetK] = (statUps[targetK] || 0) + 1;
      const afterPerm = calcStoryPermanentStats(player, r);
      if (afterPerm[targetK] >= 99) {
        player.statProg[targetK] = 0;
        break;
      }
    }
  });

  const roundedEffPts = Math.round(totalEffPts);
  if (totalEffPts > 0) {
    player.storyDevPoints = Math.round(((Number(player.storyDevPoints) || 0) + totalEffPts) * 100) / 100;
  }
  const ovrAfter = getEffectiveOvr(player, r, Boolean(player._isOpponent));
  const progAfter = getStoryPlayerDevProgressPct(player, r);
  const learnedMoves =
    !opts.skipMoveCheck && totalEffPts > 0 && typeof checkAndLearnLevelMoves === "function"
      ? checkAndLearnLevelMoves(player, r)
      : [];

  return {
    ovrBefore,
    ovrAfter,
    ovrGained: Math.max(0, ovrAfter - ovrBefore),
    statUps,
    devPointsGained: roundedEffPts,
    progBefore,
    progAfter,
    learnedMoves
  };
}

function grantPlayerStatXp(player, role = null, xpSpec = {}, opts = {}) {
  const r = role || player?.pos || "MF";
  const STAT_KEYS = ["for", "tec", "def", "vel", "fis"];
  const STAT_LBL = { for: "FOR", tec: "TEC", def: "DEF", vel: "VEL", fis: "FIS" };
  if (!player || !xpSpec || typeof xpSpec !== "object") {
    return {
      ovrBefore: 75, ovrAfter: 75, ovrGained: 0, statUps: {},
      devPointsGained: 0, progBefore: 0, progAfter: 0, learnedMoves: [],
      xpAddedByStat: {}, pickedStat: null, summaryParts: []
    };
  }
  const rawPointsByStat = {};
  const addRaw = (k, amt) => {
    const v = Number(amt) || 0;
    if (v > 0 && STAT_KEYS.includes(k)) {
      rawPointsByStat[k] = (rawPointsByStat[k] || 0) + v;
    }
  };
  let pickedStat = null;

  STAT_KEYS.forEach((k) => {
    if (Number(xpSpec[k]) > 0) addRaw(k, Number(xpSpec[k]));
  });

  if (Number(xpSpec.general) > 0) {
    const gAmt = Number(xpSpec.general);
    if (opts.mode === "role") {
      const dist = distributeStoryXpAsDevPoints(r, gAmt / 0.55);
      STAT_KEYS.forEach((k) => addRaw(k, dist[k] || 0));
    } else {
      const perStat = gAmt / STAT_KEYS.length;
      STAT_KEYS.forEach((k) => addRaw(k, perStat));
    }
  }

  if (Number(xpSpec.random) > 0) {
    const randAmt = Number(xpSpec.random);
    const perm = calcStoryPermanentStats(player, r);
    const open = STAT_KEYS.filter((k) => perm[k] < 99);
    const pool = open.length > 0 ? open : STAT_KEYS;
    const roleWeights =
      r === "FW" ? { for: 3, vel: 2, tec: 1.5, fis: 1, def: 0.7 }
      : r === "MF" ? { tec: 3, vel: 2, for: 1.2, def: 1.2, fis: 1 }
      : r === "DF" ? { def: 3, fis: 2, vel: 1.2, tec: 1, for: 0.7 }
      : { def: 3.2, fis: 2, tec: 1, vel: 0.8, for: 0.6 };
    const totalW = pool.reduce((sum, k) => sum + (roleWeights[k] || 1), 0);
    let pick = Math.random() * totalW;
    pickedStat = pool[0];
    for (const k of pool) {
      pick -= roleWeights[k] || 1;
      if (pick <= 0) { pickedStat = k; break; }
    }
    addRaw(pickedStat, randAmt);
  }

  const devRes = applyStoryStatDevelopment(player, r, rawPointsByStat, opts);
  const xpAddedByStat = {};
  const summaryParts = [];
  STAT_KEYS.forEach((k) => {
    const added = Math.round(rawPointsByStat[k] || 0);
    if (added > 0) {
      xpAddedByStat[k] = added;
      if (!(Number(xpSpec.general) > 0 && !Number(xpSpec[k]))) {
        summaryParts.push(`+${added} XP ${STAT_LBL[k]}${pickedStat === k ? " (aleat.)" : ""}`);
      }
    }
    if ((devRes.statUps?.[k] || 0) > 0) {
      summaryParts.push(`↑ +${devRes.statUps[k]} ${STAT_LBL[k]}!`);
    }
  });
  if (Number(xpSpec.general) > 0) {
    summaryParts.unshift(`+${Math.round(Number(xpSpec.general))} XP Geral`);
  }

  return { ...devRes, xpAddedByStat, pickedStat, summaryParts };
}

function getEffectiveOvrPenalty(player, slotRole, isOpponent = false) {
  if (!player || !slotRole || playerMatchesRole(player, slotRole)) return 0;
  const validPos = getPlayerPositionsList(player);
  const adj = validPos.some(
    (pos) =>
      (pos === "DF" && slotRole === "MF") ||
      (pos === "MF" && (slotRole === "DF" || slotRole === "FW")) ||
      (pos === "FW" && slotRole === "MF")
  );
  const basePenalty = adj ? 6 : 14;
  return hasHalfOutOfPosPenalty(player, isOpponent) ? Math.round(basePenalty / 2) : basePenalty;
}

function getEffectiveOvr(player, slotRole, isOpponent = false) {
  if (!player) return 0;
  const baseVal = isStoryStatOvrMode()
    ? calcStoryPermanentStats(player, slotRole || player.pos || "MF").naturalOvr
    : (player.ovr || 75);
  const penalty = getEffectiveOvrPenalty(player, slotRole, isOpponent);
  if (penalty <= 0) return Math.max(45, Math.min(99, baseVal));
  return Math.max(45, Math.min(99, baseVal - penalty));
}

function getPlayerLevel(player) {
  if (!player) return 1;
  return Math.max(1, Math.min(30, Math.round(player.level || 1)));
}

// Perfis de Status Base inspirados na Wiki/Jogos de Inazuma Eleven:
// FOR (Força/Chute), TEC (Técnica/Controle), DEF (Defesa/Guarda), VEL (Velocidade), FIS (Físico/Vigor)
// A soma dos desvios é 0 para que a média exata dos 5 atributos no Nv. 1 seja igual ao OVERALL (OVR)!
const CANONICAL_PLAYER_ARCHETYPES = [
  { rx: /endou|satoru endo/i, d: [0, -1, 4, -5, 2] },
  { rx: /gouenji|goenji/i, d: [4, 0, -6, 1, 1] },
  { rx: /kidou|yuto kido/i, d: [-1, 5, -2, 0, -2] },
  { rx: /kazemaru/i, d: [-3, 1, 0, 7, -5] },
  { rx: /kabeyama/i, d: [-4, -4, 8, -8, 8] },
  { rx: /someoka/i, d: [5, -2, -5, -1, 3] },
  { rx: /fubuki|shirou/i, d: [3, 1, 1, 4, -9] },
  { rx: /hiroto|kiyama|gran/i, d: [4, 2, -6, 1, -1] },
  { rx: /toramaru/i, d: [3, 3, -7, 3, -2] },
  { rx: /tobitaka/i, d: [1, -6, 7, 0, -2] },
  { rx: /tsunami/i, d: [4, -4, 2, -1, -1] },
  { rx: /fudou|caleb/i, d: [1, 5, -1, 1, -6] },
  { rx: /sakuma/i, d: [2, 3, -4, 1, -2] },
  { rx: /genda/i, d: [-2, -2, 6, -4, 2] },
  { rx: /ichinose/i, d: [0, 6, -3, 2, -5] },
  { rx: /domon/i, d: [-4, 0, 5, 0, -1] },
  { rx: /aphrodi|afuro|byron/i, d: [3, 4, -6, 1, -2] },
  { rx: /burn|nagumo/i, d: [4, 0, -6, 3, -1] },
  { rx: /gazel|suzuno/i, d: [2, 3, -4, 2, -3] },
  { rx: /desarm|saginuma/i, d: [3, 0, 3, -5, -1] },
  { rx: /midorikawa|reize/i, d: [0, 3, -4, 4, -3] },
  { rx: /rococo|hector/i, d: [3, -1, 4, -5, -1] },
  { rx: /fideo|paolo/i, d: [3, 4, -5, 1, -3] },
  { rx: /teres|thiago/i, d: [-2, -2, 7, -7, 4] },
  { rx: /edgar/i, d: [5, 1, -5, -1, 0] },
  { rx: /roniejo|robinson/i, d: [4, 3, -6, 2, -3] },
  { rx: /tenma|arion/i, d: [-1, 4, 0, 3, -6] },
  { rx: /tsurugi|victor/i, d: [5, 1, -6, 2, -2] },
  { rx: /shindou|riccardo/i, d: [-1, 6, -1, -1, -3] },
  { rx: /kirino|gabriel/i, d: [-5, 2, 6, 1, -4] },
  { rx: /shinsuke|jp/i, d: [-4, 0, 5, 3, -4] },
  { rx: /kariya|aitor/i, d: [-5, 1, 6, 2, -4] },
  { rx: /sangoku|sam/i, d: [-3, -2, 6, -5, 4] },
  { rx: /nishiki|roma/i, d: [3, 1, -3, 1, -2] },
  { rx: /hakuryuu|bailong/i, d: [5, 0, -7, 3, -1] },
  { rx: /taiyou|sol/i, d: [2, 5, -6, 2, -3] },
  { rx: /yukimura/i, d: [3, 1, -6, 4, -2] },
  { rx: /alpha/i, d: [4, 2, -6, 2, -2] },
  { rx: /beta/i, d: [5, 2, -6, 2, -3] },
  { rx: /gamma/i, d: [4, 3, -6, 1, -2] },
  { rx: /zanark/i, d: [6, -2, -6, 0, 2] },
  { rx: /saru|simeon/i, d: [4, 2, -6, 2, -2] },
  { rx: /fei/i, d: [2, 3, -5, 4, -4] },
  { rx: /kinako|goldie/i, d: [0, 0, 6, -2, -4] },
  { rx: /matatagi|falco/i, d: [2, 0, -7, 8, -3] },
  { rx: /ibuki|terry/i, d: [0, -3, 5, -3, 1] },
  { rx: /ozrock/i, d: [5, 0, -6, 0, 1] },
  { rx: /baddap|bash/i, d: [5, 0, -6, 1, 0] }
];

function calcPlayerAttributes(player, slotRole = null, forcedLevel = null) {
  if (!player) {
    return { for: 75, tec: 75, def: 75, vel: 75, fis: 75, baseAvg: 75, primaryKey: "tec" };
  }
  const role = slotRole || player.pos || "MF";
  const bStats = player.bonusStats || {};
  const isSquadMember = state.phase === "tournament" && Object.values(state.squad).some((sp) => sp && sp.id === player.id);
  const storyModeOn = isStoryStatOvrMode();
  const primaryKey = role === "FW" ? "for" : role === "MF" ? "tec" : "def";

  if (storyModeOn) {
    const baseMap = calcPlayerBaseStatMap(player, role);
    const perm = calcStoryPermanentStats(player, role);
    const posPenalty = getEffectiveOvrPenalty(player, slotRole, Boolean(player._isOpponent));
    const storySingleMatchBonus = isSquadMember ? (state.tournament?.storyNextMatchPrepBonus || null) : null;
    const wingStat = (role === "FW" || role === "MF") ? (storySingleMatchBonus?.atq || 0) : 0;
    const midStat = role === "MF" ? (storySingleMatchBonus?.mei || 0) : 0;
    const defStat = (role === "GK" || role === "DF") ? (storySingleMatchBonus?.def || 0) : 0;
    const evoBonus = player.moveEvoCount ? Math.min(3, player.moveEvoCount) : 0;
    const manualBonus = player.learnedSecretManual ? 2 : 0;
    const clamp40_99 = (v) => Math.max(40, Math.min(99, Math.round(v)));

    const finalFor = clamp40_99(perm.for - posPenalty + wingStat + (role === "FW" ? evoBonus + manualBonus : 0));
    const finalTec = clamp40_99(perm.tec - posPenalty + midStat + (role === "MF" ? evoBonus + manualBonus : 0));
    const finalDef = clamp40_99(perm.def - posPenalty + defStat + (role === "DF" || role === "GK" ? evoBonus + manualBonus : 0));
    const finalVel = clamp40_99(perm.vel - posPenalty + wingStat + (player.bonusSpd || 0));
    const finalFis = clamp40_99(perm.fis - posPenalty + defStat + Math.floor(evoBonus / 2));
    const baseAvg = Math.round((finalFor + finalTec + finalDef + finalVel + finalFis) / 5);

    return {
      for: finalFor,
      tec: finalTec,
      def: finalDef,
      vel: finalVel,
      fis: finalFis,
      baseFor: baseMap.for,
      baseTec: baseMap.tec,
      baseDef: baseMap.def,
      baseVel: baseMap.vel,
      baseFis: baseMap.fis,
      baseAvg,
      primaryKey
    };
  }

  const effOvr = getEffectiveOvr(player, slotRole);
  const lvl = forcedLevel != null ? Math.max(1, forcedLevel) : getPlayerLevel(player);
  const baseMap = calcPlayerBaseStatMap({ ...player, ovr: effOvr }, role);

  // 2. Crescimento por Nível (Draft/Relâmpago: escala pelo OVR base e pela função do atleta!)
  const lvlSteps = Math.max(0, lvl - 1);
  const ovrGrowthScale = 0.82 + Math.pow(Math.max(0, effOvr - 60) / 22, 1.20);
  const roleWeights =
    role === "FW"
      ? { for: 1.20, tec: 0.95, def: 0.60, vel: 1.05, fis: 0.85 }
      : role === "MF"
      ? { for: 0.85, tec: 1.20, def: 0.78, vel: 1.05, fis: 0.88 }
      : role === "DF"
      ? { for: 0.65, tec: 0.82, def: 1.20, vel: 0.88, fis: 1.10 }
      : { for: 0.68, tec: 0.85, def: 1.25, vel: 0.70, fis: 1.12 };

  const keshinBonus = 0;
  const evoBonus = (player.moveEvoCount || 0) * 2;
  const manualBonus = player.learnedSecretManual ? 3 : 0;

  const pb = isSquadMember ? (state.tournament?.prepBonuses || {}) : {};
  const wingStat = (role === "FW" || role === "MF") ? ((pb.wingExplosionLvl || 0) * 2) : 0;
  const midStat = role === "MF" ? ((pb.midSynergyLvl || 0) * 2) : 0;
  const defStat = (role === "GK" || role === "DF") ? ((pb.defBlockLvl || 0) * 2) : 0;

  const finalFor = Math.round(
    baseMap.for + lvlSteps * ovrGrowthScale * roleWeights.for + (bStats.for || 0) + wingStat + (role === "FW" ? keshinBonus + evoBonus + manualBonus : Math.floor(keshinBonus / 2))
  );
  const finalTec = Math.round(
    baseMap.tec + lvlSteps * ovrGrowthScale * roleWeights.tec + (bStats.tec || 0) + midStat + (role === "MF" ? keshinBonus + evoBonus + manualBonus : Math.floor(keshinBonus / 2))
  );
  const finalDef = Math.round(
    baseMap.def + lvlSteps * ovrGrowthScale * roleWeights.def + (bStats.def || 0) + defStat + (role === "DF" || role === "GK" ? keshinBonus + evoBonus + manualBonus : Math.floor(keshinBonus / 2))
  );
  const finalVel = Math.round(
    baseMap.vel + lvlSteps * ovrGrowthScale * roleWeights.vel + (bStats.vel || 0) + wingStat + (player.bonusSpd || 0)
  );
  const finalFis = Math.round(
    baseMap.fis + lvlSteps * ovrGrowthScale * roleWeights.fis + (bStats.fis || 0) + defStat + Math.floor((keshinBonus + evoBonus) / 2)
  );

  return {
    for: finalFor,
    tec: finalTec,
    def: finalDef,
    vel: finalVel,
    fis: finalFis,
    baseFor: baseMap.for,
    baseTec: baseMap.tec,
    baseDef: baseMap.def,
    baseVel: baseMap.vel,
    baseFis: baseMap.fis,
    baseAvg: effOvr,
    primaryKey
  };
}

function formatPlayerStatsStripHTML(player, slotRole = null, forcedLevel = null, maskStats = false) {
  if (maskStats) {
    return `
      <div class="roster-stats-strip">
        <span class="stat-mini-chip">FOR <strong>??</strong></span>
        <span class="stat-mini-chip">TEC <strong>??</strong></span>
        <span class="stat-mini-chip">DEF <strong>??</strong></span>
        <span class="stat-mini-chip">VEL <strong>??</strong></span>
        <span class="stat-mini-chip">FIS <strong>??</strong></span>
      </div>
    `;
  }
  const st = calcPlayerAttributes(player, slotRole, forcedLevel);
  const pKey = st.primaryKey;
  const tipTitle = isStoryStatOvrMode()
    ? `Status do Atleta (Média = OVR ${st.baseAvg} • Evoluem com treinos e partidas!)`
    : `Status do Atleta (Média Base = OVR ${st.baseAvg} • Crescem a cada Nível!)`;
  return `
    <div class="roster-stats-strip" title="${tipTitle}">
      <span class="stat-mini-chip ${pKey === "for" ? "is-primary" : ""}">FOR <strong>${st.for}</strong></span>
      <span class="stat-mini-chip ${pKey === "tec" ? "is-primary" : ""}">TEC <strong>${st.tec}</strong></span>
      <span class="stat-mini-chip ${pKey === "def" ? "is-primary" : ""}">DEF <strong>${st.def}</strong></span>
      <span class="stat-mini-chip ${pKey === "vel" ? "is-primary" : ""}">VEL <strong>${st.vel}</strong></span>
      <span class="stat-mini-chip ${pKey === "fis" ? "is-primary" : ""}">FIS <strong>${st.fis}</strong></span>
    </div>
  `;
}

// Quanto maior o OVR do jogador, MAIS PODER ele recebe a cada Nível (curva calibrada contra bola de neve)!
function calcPowerPerLevel(effOvr) {
  const clamped = Math.max(55, Math.min(99, effOvr || 75));
  return Math.max(5, Math.round(5 + Math.pow((clamped - 60) / 11, 1.62) * 0.95));
}

function calcBasePlayerPowerAtLevel1(effOvr) {
  const clamped = Math.max(45, Math.min(99, effOvr || 75));
  return Math.round(Math.pow(clamped / 84, 2.85) * 95);
}

function calcIndividualPlayerPower(player, slotRole = null, forcedLevel = null, extraComboPower = 0) {
  if (!player) return 60;
  const role = slotRole || player.pos || "MF";
  const effOvr = getEffectiveOvr(player, role, Boolean(player._isOpponent));
  const lvl = forcedLevel != null ? Math.max(1, forcedLevel) : getPlayerLevel(player);
  const basePwr = calcBasePlayerPowerAtLevel1(effOvr);
  const pwrPerLvl = calcPowerPerLevel(effOvr);
  const levelPwr = (lvl - 1) * pwrPerLvl;
  const itemPwr = player.bonusPower || 0;
  const keshinPwr = 0;
  const evoPwr = (player.moveEvoCount || 0) * 13;
  const manualPwr = player.learnedSecretManual ? 18 : 0;
  const isSquadMember = state.phase === "tournament" && Object.values(state.squad).some((sp) => sp && sp.id === player.id);
  const storySingleMatchBonus = (typeof isStoryMode === "function" && isStoryMode() && isSquadMember) ? (state.tournament?.storyNextMatchPrepBonus || null) : null;
  const pb = (!(typeof isStoryMode === "function" && isStoryMode()) && isSquadMember) ? (state.tournament?.prepBonuses || {}) : {};
  let roleScalablePwr = 0;
  if (role === "FW" || role === "MF") roleScalablePwr += (pb.wingExplosionLvl || 0) * 4 + (storySingleMatchBonus?.atq || 0) * 2;
  if (role === "MF") roleScalablePwr += (pb.midSynergyLvl || 0) * 4 + (storySingleMatchBonus?.mei || 0) * 2;
  if (role === "GK" || role === "DF") roleScalablePwr += (pb.defBlockLvl || 0) * 4 + (storySingleMatchBonus?.def || 0) * 2;
  return Math.round(basePwr + levelPwr + itemPwr + keshinPwr + evoPwr + manualPwr + roleScalablePwr + (extraComboPower || 0));
}

const HEAVY_MOVE_RX =
  /(ômega|omega|the earth|a terra|god catch|maou|rei demônio|captura|dimensional|martelo da ira|grand fire|grande fogo|fogo máximo|maximum|a explosão|explosão cósmica|explosão do caos|explosão universo|explosão diabólica|tenkuu|queda celestial|chaos|big bang|god break|impacto divino|impacto x|x blast|último recurso|last resort|zero magnum|infinity|asura|saikyou|onda dos onze|mão da alma|alma suprema|god hand x|god hand v|god hand w|super mão fantasma|mão fantasma da amizade|lenda suprema|prime legend|ruptura mortal|death break|supernova|chama do rei|presas de fera suprema|a galáxia|neo galáxia|pinguins deus|kamakura|tempestade tornado|\b(g2|g3|v2|v3|shin)\b|★)/i;

const LONG_SHOT_RX =
  /(impulso tsunami|o tufão|excalibur|meteoro cortante|supernova|lança de odin|gungnir|observador das estrelas|chute balista|ballista shot|canhão carronade|carronade hou|canhão do dragão|dragon cannon|serpente letal|sidewinder|controle remoto|chuva da morte|death rain|chute astro|impulso torre eiffel|eiffel drive|espada crisântemo|kiku ichimonji|explosão de concha|shellbit burst|chute torre de osaka|tsuutenkaku|chute bolha arco-íris|rainbow bubble|raio de diamante|diamond ray|estilingue|slingshot|disparo de canhão|gunshot|mil flechas|chute eletromagnético|gauss shot|explosão cósmica|cosmic blaster|orbe de perseu|perseus orb|onda cintilante|pinguins imperiais nº 3|pinguins espaciais|pinguins imperiais nº 7|koutei penguin 7|lança glacial|tempestade tornado furacão|the earth|a terra|queda de meteoro|overcyclone|desastre total|explosão universo|próton de ganimedes|cabeçada megaton|megaton head|cabeçada gigaton|gigaton head|bola de terra|alvorecer negro)/i;

const COUNTER_SHOT_RX =
  /(excalibur|cabeçada megaton|megaton head|cabeçada gigaton|gigaton head|flecha refletora|o tufão|impulso tsunami|lança de odin|gungnir|cabeçada foguete|rocket head|cabeçada bazuca|head bazooka|cabeçada brutal|kyoubou head|retorno da andorinha|tsubame gaeshi|ignição reversa|backdraft|overcyclone|furacão invertido|queda do tornado|tatsumaki otoshi|canhão do dragão|dragon cannon|pinguins imperiais nº 3|a galáxia|the galaxy|the earth|a terra|lança glacial)/i;

const COUNTER_DF_RX =
  /(falcão voador|shinkuuma|corte giratório|estrela cadente|giro espiral|muralha de ferro|terremoto mega|muralha infinita)/i;

const CHAIN_SHOT_RX =
  /(furacão de fogo|fire tornado|tempestade explosiva|parafuso explosivo|super relâmpago|relâmpago nº 1|tempestade relâmpago|inazuma break|impacto dragão|furacão dragão|impacto wyvern|vendaval wyvern|matador de dragões|explosão do dragão|vendaval eterno|lobo lendário|vendaval de fogo|impacto do norte|erupção atômica|grande fogo|fogo máximo|fogo do inferno|fogo cruzado|crossfire|pinguins imperiais|pinguins perfeitos|pinguins aéreos|pinguins deus|tubarão das profundezas|bicicleta espada|espada da morte|impulso tigre|tempestade do tigre|arco gladiador|queda celestial|tenkuu otoshi|lâmina de diamante|asas celestiais|god knows|impacto divino|god break|explosão do caos|chaos break|big bang|a origem|the birth|the earth|a terra|lenda suprema|prime legend|chute duplo|golpe duplo|impulso duplo|impulso triplo|twin boost|lança dupla|twin lancer|dual strike|zona mortal|última zona mortal|triângulo z|triangle zz|last death zone|lança da escuridão|death spear|ruptura mortal|death break|zero magnum|último recurso|last resort|impulso instantâneo|setsuna boost|fortíssimo|blitz do amanhecer|alvorecer negro|black dawn|impacto x|x blast|mandíbula dupla|neo galáxia|neo galaxy|grande fenrir|impulso unicórnio|nevasca da pantera|panther blizzard|fera do trovão|thunder beast|fênix negra|a fênix|chute pégaso|impulso cruzado|cross drive|estrada glacial|grande explosão|ataque ômega)/i;

function isHeavyHissatsu(move, list = null, idx = -1) {
  if (!move) return false;
  if (HEAVY_MOVE_RX.test(move)) return true;
  return Boolean(Array.isArray(list) && list.length >= 3 && idx >= 2);
}

function getEligibleMovesFromList(list, stamina, cat = "SH", elemHint = null, playerCtx = null) {
  const th = getStaminaBandThresholds();
  const exMin = typeof th.exhausted === "number" ? th.exhausted : (isStoryBrasfootEnergyActive() ? 14 : 22);
  if (!Array.isArray(list) || list.length === 0 || stamina < exMin) return [];
  const usable = [];
  list.forEach((m, idx) => {
    const spec = typeof getTechniqueSpec === "function"
      ? getTechniqueSpec(m, cat, elemHint, playerCtx)
      : null;
    const tier = spec ? spec.tier : (isHeavyHissatsu(m, list, idx) ? "HIGH" : "LOW");
    const isSup = tier === "HIGH";
    if (tier === "HIGH" && stamina < th.green) return;
    if (tier === "MID" && stamina < th.red) return;
    if (stamina >= exMin) {
      usable.push({ move: m, isHeavy: isSup, tier, spec });
    }
  });
  return usable;
}

function getNodeLongShotMove(node) {
  const isStory = isStoryBrasfootEnergyActive();
  const shList = node?.player?.moves?.SH || [];
  const usable = getEligibleMovesFromList(shList, node?.stamina ?? 0, "SH", node?.player?.element, node?.player).filter((e) =>
    e.spec ? e.spec.isLongShot : LONG_SHOT_RX.test(e.move)
  );
  if (usable.length === 0) return null;
  const picked = usable[Math.floor(Math.random() * usable.length)];
  const cost = picked.spec && typeof getEffectiveTechMatchCost === "function"
    ? getEffectiveTechMatchCost(picked.spec, isStory)
    : (isStory ? (picked.isHeavy ? 13 : 9) : (picked.isHeavy ? 24 : 16));
  const duelBonus = picked.spec && typeof getTechniqueDuelBonus === "function"
    ? getTechniqueDuelBonus(picked.spec)
    : (picked.isHeavy ? 1.6 : 0.4);
  return {
    move: picked.move,
    spec: picked.spec,
    isHeavy: picked.isHeavy,
    cost,
    duelBonus
  };
}

function getNodeCounterShotMove(node) {
  const isStory = isStoryBrasfootEnergyActive();
  const th = getStaminaBandThresholds();
  const exMin = typeof th.exhausted === "number" ? th.exhausted : (isStory ? 14 : 22);
  const stamina = node?.stamina ?? 0;
  if (stamina < exMin) return null;
  const shUsable = getEligibleMovesFromList(node?.player?.moves?.SH || [], stamina, "SH", node?.player?.element, node?.player).filter((e) =>
    e.spec ? e.spec.canCounter : COUNTER_SHOT_RX.test(e.move)
  );
  if (shUsable.length > 0) {
    const picked = shUsable[Math.floor(Math.random() * shUsable.length)];
    const cost = picked.spec && typeof getEffectiveTechMatchCost === "function"
      ? getEffectiveTechMatchCost(picked.spec, isStory)
      : (isStory ? (picked.isHeavy ? 12 : 8) : (picked.isHeavy ? 22 : 15));
    const baseBonus = picked.spec && typeof getTechniqueDuelBonus === "function"
      ? getTechniqueDuelBonus(picked.spec) + 1.1
      : (picked.isHeavy ? 2.8 : 1.9);
    return {
      move: picked.move,
      spec: picked.spec,
      isShCounter: true,
      isHeavy: picked.isHeavy,
      cost,
      bonus: baseBonus
    };
  }
  const dfUsable = getEligibleMovesFromList(node?.player?.moves?.DF || [], stamina, "DF", node?.player?.element, node?.player).filter((e) =>
    e.spec ? e.spec.canCounter : COUNTER_DF_RX.test(e.move)
  );
  if (dfUsable.length > 0) {
    const picked = dfUsable[Math.floor(Math.random() * dfUsable.length)];
    const cost = picked.spec && typeof getEffectiveTechMatchCost === "function"
      ? getEffectiveTechMatchCost(picked.spec, isStory)
      : (isStory ? (picked.isHeavy ? 10 : 7) : (picked.isHeavy ? 18 : 13));
    const baseBonus = picked.spec && typeof getTechniqueDuelBonus === "function"
      ? getTechniqueDuelBonus(picked.spec) + 0.35
      : (picked.isHeavy ? 1.5 : 0.8);
    return {
      move: picked.move,
      spec: picked.spec,
      isShCounter: false,
      isHeavy: picked.isHeavy,
      cost,
      bonus: baseBonus
    };
  }
  return null;
}

function getNodeChainShotMove(node) {
  const isStory = isStoryBrasfootEnergyActive();
  const th = getStaminaBandThresholds();
  const stamina = node?.stamina ?? 0;
  if (stamina < th.chainMin) return null;
  const usable = getEligibleMovesFromList(node?.player?.moves?.SH || [], stamina, "SH", node?.player?.element, node?.player);
  if (usable.length === 0) return null;
  const canonical = usable.filter((e) => (e.spec ? e.spec.canChain : CHAIN_SHOT_RX.test(e.move)));
  // Respeita estritamente a flag canChain das técnicas equipadas
  if (canonical.length === 0) return null;
  const picked = canonical[Math.floor(Math.random() * canonical.length)];
  const baseCost = picked.spec && typeof getEffectiveTechMatchCost === "function"
    ? getEffectiveTechMatchCost(picked.spec, isStory)
    : (isStory ? (picked.isHeavy ? 12 : 8) : (picked.isHeavy ? 22 : 15));
  const baseBonus = picked.spec && typeof getTechniqueDuelBonus === "function"
    ? getTechniqueDuelBonus(picked.spec)
    : (picked.isHeavy ? 1.4 : 0);
  return {
    move: picked.move,
    spec: picked.spec,
    isCanonicalChain: true,
    isHeavy: picked.isHeavy,
    // Chain shot cansa um pouco mais o 2º jogador (+3 no História / +6 no Draft)
    cost: baseCost + (isStory ? 3 : 6),
    bonus: baseBonus + 1.4
  };
}

function pickPlayerMove(player, category) {
  if (!player || !player.moves || !Array.isArray(player.moves[category])) return null;
  const list = player.moves[category];
  if (list.length === 0) return null;
  const pool = list.slice(0, Math.min(4, list.length));
  return pool[Math.floor(Math.random() * pool.length)];
}

// Sistema de Energia em 3 faixas de técnica (LOW / MID / HIGH) + Exaustão:
// Verde (>= th.green): libera LOW, MID e HIGH
// Amarela (th.red .. th.green - 1): bloqueia HIGH, libera LOW e MID
// Laranja/Vermelha (th.exhausted .. th.red - 1): libera apenas LOW
// Abaixo de th.exhausted: exausto (sem técnica)
function pickStaminaGatedMove(node, category) {
  const isStory = isStoryBrasfootEnergyActive();
  const th = getStaminaBandThresholds();
  const exMin = typeof th.exhausted === "number" ? th.exhausted : (isStory ? 14 : 22);
  const stamina = node ? node.stamina : 100;
  const list = node?.player?.moves?.[category] || [];
  const userIntensity = node?.side === "user" ? getTactics().intensity : "medium";
  const allowScalable = !(typeof isStoryMode === "function" && isStoryMode());
  const masteryLvl = (node?.side === "user" && allowScalable) ? (state.tournament?.prepBonuses?.hissatsuMasteryLvl || 0) : 0;
  const masteryBonus = [0, 0.6, 1.2, 1.8][masteryLvl] || 0;
  const keshinSurgeLvl = (node?.side === "user" && allowScalable) ? (state.tournament?.prepBonuses?.keshinSurgeLvl || 0) : 0;
  const hasKeshinCharm = typeof hasPlayerEquippedItem === "function" && hasPlayerEquippedItem(node?.player, "keshin_charm");
  const hasTowerGloves = category === "GK" && typeof hasPlayerEquippedItem === "function" && hasPlayerEquippedItem(node?.player, "raimon_keeper_gloves");
  const hasIronWallGloves = category === "GK" && typeof hasPlayerEquippedItem === "function" && hasPlayerEquippedItem(node?.player, "glove_iron_wall");
  const hasFlameGuardGloves = category === "GK" && typeof hasPlayerEquippedItem === "function" && hasPlayerEquippedItem(node?.player, "glove_flame_guard");
  const gkGloveCostMul = (hasTowerGloves ? 0.85 : 1.0) * (hasIronWallGloves ? 0.82 : 1.0) * (hasFlameGuardGloves ? 0.92 : 1.0);

  // Técnica exclusiva de Keshin (quando invocada, exige pelo menos th.keshinActiveMin de fôlego para sustentar a aura)
  const keshin = node?.player?.keshin;
  if (
    node?.keshinState === "ACTIVE" &&
    keshin?.move &&
    stamina >= th.keshinActiveMin &&
    (keshin.moveCat === category || (!keshin.moveCat && (category === "SH" || category === "GK")))
  ) {
    const kSurgeDuel = [0, 0.6, 1.2, 1.8][keshinSurgeLvl] || 0;
    const kSurgeCostMul = ([1, 0.85, 0.72, 0.60][keshinSurgeLvl] || 0.60) * (hasKeshinCharm ? 0.80 : 1.0) * gkGloveCostMul;
    const keshinBaseCost = isStory
      ? (category === "GK" || category === "SH" ? 10 : 8)
      : (category === "GK" || category === "SH" ? 18 : 15);
    return {
      move: `Keshin: ${keshin.move}`,
      rawMove: keshin.move,
      isHeavy: true,
      isKeshinMove: true,
      exhausted: false,
      gatedReason: null,
      cost: Math.max(isStory ? 4 : 6, Math.round(keshinBaseCost * kSurgeCostMul)),
      duelBonus: 2.35 + masteryBonus + kSurgeDuel
    };
  }

  if (stamina < exMin) {
    return {
      move: null,
      isHeavy: false,
      exhausted: true,
      gatedReason: "RED",
      cost: isStory ? 2 : 5,
      duelBonus: -2.2
    };
  }

  if (list.length === 0) {
    return {
      move: null,
      isHeavy: false,
      exhausted: false,
      gatedReason: null,
      cost: isStory ? 2 : 6,
      duelBonus: -0.6
    };
  }

  // Técnicas em dupla/trio aprendidas com parceiros fixos só podem ser usadas se todos os parceiros estiverem em campo
  const learnedCoopList = Array.isArray(node?.player?.learnedCoopMoves) ? node.player.learnedCoopMoves : [];
  let filteredList = list;
  if (learnedCoopList.length > 0 && typeof normalizeLearnableCoopName === "function") {
    const active5v5 = state.tournament?.prep?.clash5v5?.miniSt;
    const isIn5v5 = Boolean(active5v5 && active5v5.running && !active5v5.finished);
    const activePitch = isIn5v5
      ? active5v5.pitch
      : state.tournament?.stages?.[state.tournament?.stageIndex]?.pitch;
    const teamNodes = activePitch
      ? (node?.side === "opp" ? activePitch.oppNodes : activePitch.userNodes) || []
      : null;
    if (Array.isArray(teamNodes) && teamNodes.length > 0) {
      const onPitchIds = new Set(
        teamNodes
          .filter((n) => n && !n.sentOff && n.player?.id != null)
          .map((n) => String(n.player.id))
      );
      filteredList = list.filter((m) => {
        const mKey = normalizeLearnableCoopName(m);
        const rec = learnedCoopList.find((x) => normalizeLearnableCoopName(x?.move) === mKey);
        if (!rec || !Array.isArray(rec.partnerIds) || rec.partnerIds.length === 0) return true;
        return rec.partnerIds.every((pid) => onPitchIds.has(String(pid)));
      });
    }
  }

  const lowMoves = [];
  const midMoves = [];
  const highMoves = [];
  filteredList.forEach((m, idx) => {
    const spec = typeof getTechniqueSpec === "function"
      ? getTechniqueSpec(m, category, node?.player?.element, node?.player)
      : null;
    const tier = spec ? spec.tier : (isHeavyHissatsu(m, filteredList, idx) ? "HIGH" : "MID");
    const entry = { move: m, spec, tier };
    if (tier === "LOW") lowMoves.push(entry);
    else if (tier === "MID") midMoves.push(entry);
    else highMoves.push(entry);
  });

  const scaleMoveCost = (rawCost, isHeavyFlag) => {
    let c = rawCost;
    if (isHeavyFlag && keshinSurgeLvl > 0) {
      c *= [1, 0.94, 0.88, 0.82][keshinSurgeLvl] || 0.82;
    }
    if (gkGloveCostMul < 1.0) {
      c *= gkGloveCostMul;
    }
    return Math.max(3, Math.round(c));
  };

  const buildPick = (entry, extraDuel = 0, costMul = 1.0, gatedReason = null) => {
    const spec = entry.spec;
    const isHeavy = entry.tier === "HIGH";
    const baseCost = spec && typeof getEffectiveTechMatchCost === "function"
      ? getEffectiveTechMatchCost(spec, isStory)
      : (isStory ? (isHeavy ? 14 : entry.tier === "MID" ? 10 : 6) : (isHeavy ? 21 : entry.tier === "MID" ? 15 : 9));
    const baseBonus = spec && typeof getTechniqueDuelBonus === "function"
      ? getTechniqueDuelBonus(spec)
      : (isHeavy ? 1.5 : entry.tier === "MID" ? 0.7 : 0.1);
    return {
      move: entry.move,
      spec,
      tier: entry.tier,
      isHeavy,
      exhausted: false,
      gatedReason,
      cost: scaleMoveCost(Math.round(baseCost * costMul), isHeavy),
      duelBonus: baseBonus + extraDuel + masteryBonus
    };
  };

  const pickRand = (arr) => arr[Math.floor(Math.random() * arr.length)];

  // Faixa Laranja/Vermelha (th.exhausted .. th.red - 1): apenas técnicas econômicas (LOW)
  if (stamina < th.red) {
    if (lowMoves.length > 0) {
      return buildPick(pickRand(lowMoves), -0.15, 0.95, (midMoves.length > 0 || highMoves.length > 0) ? "ORANGE_LOW_ONLY" : null);
    }
    if (category === "GK" && (midMoves.length > 0 || highMoves.length > 0)) {
      const fbPool = (midMoves.length > 0 ? midMoves : highMoves).slice().sort((a, b) => (a.spec?.cost || 10) - (b.spec?.cost || 10));
      return buildPick(fbPool[0], -0.65, 1.05, "LOW_STAMINA_GK");
    }
    return {
      move: null,
      isHeavy: false,
      exhausted: false,
      gatedReason: "LOW_STAMINA",
      cost: isStory ? 2 : 5,
      duelBonus: -1.35
    };
  }

  // Uso de Técnicas BAIXO ("Poupar / Básicas"): prioriza LOW, às vezes MID e nunca vaza HIGH
  if (userIntensity === "low") {
    const skipProb = category === "GK" ? 0 : category === "SH" ? (stamina < th.green + 5 ? 0.35 : 0.15) : 0.62;
    if (skipProb > 0 && Math.random() < skipProb) {
      return {
        move: null,
        isHeavy: false,
        exhausted: false,
        gatedReason: null,
        cost: isStory ? 1.5 : 4,
        duelBonus: 0
      };
    }
    if (lowMoves.length > 0 && (midMoves.length === 0 || Math.random() < 0.75)) {
      return buildPick(pickRand(lowMoves), 0, 0.85, null);
    }
    if (midMoves.length > 0) {
      return buildPick(pickRand(midMoves), 0, 0.90, highMoves.length > 0 ? "LOW_ECONOMY" : null);
    }
    if (category === "GK" && highMoves.length > 0) {
      const fb = highMoves.slice().sort((a, b) => (a.spec?.cost || 14) - (b.spec?.cost || 14))[0];
      return buildPick(fb, -0.4, 0.85, "LOW_ECONOMY");
    }
    return {
      move: null,
      isHeavy: false,
      exhausted: false,
      gatedReason: "LOW_ECONOMY",
      cost: isStory ? 2 : 5,
      duelBonus: -0.4
    };
  }

  // Faixa Verde (>= th.green): libera LOW, MID e HIGH ponderado pela intensidade
  if (stamina >= th.green) {
    const extraBonus = userIntensity === "high" ? 0.75 : 0;
    const weights = userIntensity === "high"
      ? { HIGH: 0.68, MID: 0.25, LOW: 0.07 }
      : { HIGH: 0.40, MID: 0.42, LOW: 0.18 };
    const candidates = [];
    if (highMoves.length > 0) candidates.push({ arr: highMoves, w: weights.HIGH });
    if (midMoves.length > 0) candidates.push({ arr: midMoves, w: weights.MID });
    if (lowMoves.length > 0) candidates.push({ arr: lowMoves, w: weights.LOW });
    if (candidates.length === 0) {
      return { move: null, isHeavy: false, exhausted: false, gatedReason: null, cost: isStory ? 2 : 6, duelBonus: -0.6 };
    }
    const totalW = candidates.reduce((acc, c) => acc + c.w, 0);
    let roll = Math.random() * totalW;
    let chosenPool = candidates[0].arr;
    for (const c of candidates) {
      roll -= c.w;
      if (roll <= 0) { chosenPool = c.arr; break; }
    }
    return buildPick(pickRand(chosenPool), extraBonus, 1.0, null);
  }

  // Faixa Amarela (th.red .. th.green - 1): técnicas HIGH bloqueadas; escolhe entre MID e LOW!
  const highYellowBonus = userIntensity === "high" ? 0.45 : 0;
  if (midMoves.length > 0 || lowMoves.length > 0) {
    const midChance = userIntensity === "high" ? 0.75 : 0.58;
    const pool = (midMoves.length > 0 && (lowMoves.length === 0 || Math.random() < midChance)) ? midMoves : lowMoves;
    return buildPick(pickRand(pool), highYellowBonus - 0.1, 1.0, highMoves.length > 0 ? "YELLOW" : null);
  }

  // Se todas forem HIGH e o jogador está na amarela: GK ainda tenta sua mais barata
  if (category === "GK" && highMoves.length > 0) {
    const fb = highMoves.slice().sort((a, b) => (a.spec?.cost || 14) - (b.spec?.cost || 14))[0];
    return buildPick(fb, -0.55 + highYellowBonus, 0.95, "YELLOW");
  }

  return {
    move: null,
    isHeavy: false,
    exhausted: false,
    gatedReason: "YELLOW_ONLY_HEAVY",
    cost: isStory ? 2 : 6,
    duelBonus: -1.25
  };
}

function buildShotInfoForNode(shooterNode, forceLongShot = false) {
  if (forceLongShot) {
    const longPick = getNodeLongShotMove(shooterNode);
    if (longPick) {
      return {
        isHissatsu: true,
        isLongShotMove: true,
        label: longPick.move,
        isHeavy: longPick.isHeavy,
        exhausted: false,
        gatedReason: null,
        cost: longPick.cost,
        duelBonus: longPick.duelBonus
      };
    }
  }
  const pick = pickStaminaGatedMove(shooterNode, "SH");
  const userInt = shooterNode?.side === "user" ? getTactics().intensity : "medium";
  const shotHissatsuProb = userInt === "low" ? 0.48 : userInt === "high" ? 0.95 : 0.80;
  if (pick.move && (pick.isKeshinMove || Math.random() < shotHissatsuProb)) {
    return {
      isHissatsu: true,
      isKeshinMove: Boolean(pick.isKeshinMove),
      isLongShotMove: !pick.isKeshinMove && LONG_SHOT_RX.test(pick.move),
      label: pick.move,
      isHeavy: pick.isHeavy,
      exhausted: false,
      gatedReason: pick.gatedReason,
      cost: pick.cost,
      duelBonus: pick.duelBonus
    };
  }
  const normalDesc = pick.exhausted
    ? "Chute sem técnica (sem energia)"
    : pick.gatedReason === "YELLOW_ONLY_HEAVY"
    ? "Chute sem técnica (pouca energia)"
    : NORMAL_SHOT_DESCRIPTIONS[Math.floor(Math.random() * NORMAL_SHOT_DESCRIPTIONS.length)];
  return {
    isHissatsu: false,
    isLongShotMove: false,
    label: normalDesc,
    isHeavy: false,
    exhausted: pick.exhausted,
    gatedReason: pick.gatedReason,
    cost: Math.min(9, pick.cost),
    duelBonus: pick.exhausted ? -2.0 : pick.gatedReason === "YELLOW_ONLY_HEAVY" ? -1.1 : -0.4
  };
}

function formatPlayerMovesSummary(p) {
  if (!p || !p.moves) return p.hissatsu || "";
  const tagDesc = { L: "Chute Longo", CT: "Contra-Chute / Bloqueio", CH: "Chute em Cadeia" };
  const tagFor = (m, cat) => {
    const tags = [];
    if (cat === "SH" && LONG_SHOT_RX.test(m)) tags.push("L");
    if ((cat === "SH" && COUNTER_SHOT_RX.test(m)) || (cat === "DF" && COUNTER_DF_RX.test(m))) tags.push("CT");
    if (cat === "SH" && CHAIN_SHOT_RX.test(m)) tags.push("CH");
    if (!tags.length) return "";
    const tip = tags.map((t) => `${t}: ${tagDesc[t]}`).join(" • ");
    return ` <em title="${tip}" style="color:#fde047; font-style:normal; font-size:0.68em; font-weight:900;">[${tags.join("/")}]</em>`;
  };
  const parts = [];
  if (p.pos === "GK" && p.moves.GK?.length) parts.push(`${moveIconHTML("GK")} <span>${p.moves.GK[0]}</span>`);
  if (p.moves.SH?.length) parts.push(`${moveIconHTML("SH")} <span>${p.moves.SH[0]}${tagFor(p.moves.SH[0], "SH")}</span>`);
  if (p.moves.OF?.length && parts.length < 2) parts.push(`${moveIconHTML("OF")} <span>${p.moves.OF[0]}</span>`);
  if (p.moves.DF?.length && parts.length < 2) parts.push(`${moveIconHTML("DF")} <span>${p.moves.DF[0]}${tagFor(p.moves.DF[0], "DF")}</span>`);
  if (p.moves.GK?.length && parts.length === 0) parts.push(`${moveIconHTML("GK")} <span>${p.moves.GK[0]}</span>`);
  return parts.slice(0, 2).join(" ") || `<span>${p.hissatsu}</span>`;
}

// Verifica se um jogador do sorteio atual teria link de amizade/mesmo time com alguém já escalado!
function hasAffinityWithCurrentSquad(candidate) {
  const currentPlayers = Object.values(state.squad).filter(Boolean);
  if (currentPlayers.length === 0) return false;

  // 1. Mesmo time?
  if (currentPlayers.some((p) => p.teamId === candidate.teamId)) return true;

  // 2. Laço de amizade canônico?
  const candFull = candidate.fullName;
  const squadFulls = new Set(currentPlayers.map((p) => p.fullName));
  for (const bond of FRIENDSHIP_BONDS) {
    if (bond.members.includes(candFull)) {
      if (bond.members.some((m) => m !== candFull && squadFulls.has(m))) {
        return true;
      }
    }
  }
  return false;
}

function getAdjacentSlotPairs(slots) {
  const pairs = [];
  for (let i = 0; i < slots.length; i++) {
    for (let j = i + 1; j < slots.length; j++) {
      const d = Math.hypot(slots[i].x - slots[j].x, slots[i].y - slots[j].y);
      if (d <= 34) {
        pairs.push([slots[i], slots[j]]);
      }
    }
  }
  return pairs;
}

function calcPlayerPowerContribution(effOvr, level = 1, player = null, slotRole = null) {
  if (player) {
    return calcIndividualPlayerPower(player, slotRole, level);
  }
  return calcBasePlayerPowerAtLevel1(effOvr) + Math.max(0, level - 1) * calcPowerPerLevel(effOvr);
}

// Status de Velocidade (VEL) individual do atleta: vem diretamente dos Status Base do jogador (que crescem com o Nível!)
function calcPlayerSpeedStat(player, effOvr = null) {
  if (!player) return 70;
  const attrs = calcPlayerAttributes(player);
  return Math.min(125, Math.max(50, attrs.vel || effOvr || player.ovr || 75));
}

// Cálculo unificado de OVR Fixo, Nível, Poder Escalar por OVR, Combos de Itens e Sinergias (Dream Team & Adversário)
function evaluateTeamStats(slots, getPlayerForSlot, options = {}) {
  const { isOpponent = false, clubIdHint = null, oppStageIdx = 0, oppBuffPct = 0, oppLevel = 1, isFriendly = false, oppTier = "", oppDivision = "" } = options;
  let sumOvr = 0;
  let sumLevel = 0;
  let sumBasePwr = 0;
  let sumAttr = 0;
  let count = 0;
  let atkSum = 0, atkCnt = 0;
  let midSum = 0, midCnt = 0;
  let defSum = 0, defCnt = 0;

  const teamsCount = {};
  const teamNames = {};
  const teamEmblems = {};
  const clubPlayersMap = {};
  const fullNamesInSquad = new Set();
  const fullToShortName = {};
  const elemCountsByLink = {};
  const elemTotalsInSquad = {};
  const elemPlayersMap = {};
  const activeElemPairs = [];
  const slotPlayerMap = {};
  const equippedItemIds = new Set();
  const itemHoldersMap = {};
  const equippedPlayersList = [];
  const trainedPlayersList = [];
  const improvisedPlayers = [];
  let totalEquippedItemsCount = 0;
  let correctPosCount = 0;

  slots.forEach((s) => {
    const p = getPlayerForSlot(s);
    if (!p) return;
    count++;
    slotPlayerMap[s.id] = p;
    const dispName = p.name || p.fullName || "";
    if (playerMatchesRole(p, s.role)) {
      correctPosCount++;
    } else if (dispName) {
      improvisedPlayers.push(dispName);
    }
    const eff = getEffectiveOvr(p, s.role, isOpponent);
    const pLvl = isOpponent ? Math.max(1, p._storyLiving ? (Number(p.level) || 1) : oppLevel) : getPlayerLevel(p);
    const pPwr = isOpponent
      ? calcIndividualPlayerPower({ ...p, level: pLvl, _isOpponent: true }, s.role, pLvl)
      : calcIndividualPlayerPower(p, s.role, pLvl);
    const pAttrs = calcPlayerAttributes(p, s.role, pLvl);
    const pAttrAvg = ((pAttrs.for || 75) + (pAttrs.tec || 75) + (pAttrs.def || 75) + (pAttrs.vel || 75) + (pAttrs.fis || 75)) / 5;

    sumOvr += eff;
    sumLevel += pLvl;
    sumBasePwr += pPwr;
    sumAttr += pAttrAvg;

    if (p.element) {
      elemTotalsInSquad[p.element] = (elemTotalsInSquad[p.element] || 0) + 1;
      if (!elemPlayersMap[p.element]) elemPlayersMap[p.element] = [];
      if (dispName) elemPlayersMap[p.element].push(dispName);
    }
    if (!isOpponent && Array.isArray(p.equippedItems) && p.equippedItems.length > 0) {
      if (dispName) equippedPlayersList.push(dispName);
      p.equippedItems.forEach((it) => {
        totalEquippedItemsCount++;
        if (it.id) {
          equippedItemIds.add(it.id);
          if (!itemHoldersMap[it.id]) itemHoldersMap[it.id] = [];
          if (dispName && !itemHoldersMap[it.id].includes(dispName)) itemHoldersMap[it.id].push(dispName);
        }
      });
    }
    if (!isOpponent && (pLvl > 1 || (p.bonusPower || 0) > 0 || p.keshin || (p.moveEvoCount || 0) > 0 || p.learnedSecretManual)) {
      if (dispName) trainedPlayersList.push(dispName);
    }

    const tId = p.teamId || clubIdHint || "club";
    teamsCount[tId] = (teamsCount[tId] || 0) + 1;
    teamNames[tId] = p.teamName || clubIdHint || "Clube";
    if (!clubPlayersMap[tId]) clubPlayersMap[tId] = [];
    if (dispName) clubPlayersMap[tId].push(dispName);
    if (p.teamEmblem) teamEmblems[tId] = p.teamEmblem;
    if (p.fullName) {
      const normFull = normalizePlayerFullName(p.fullName);
      fullNamesInSquad.add(normFull);
      fullToShortName[normFull] = dispName || normFull;
    }

    if (s.role === "FW") { atkSum += eff; atkCnt++; }
    else if (s.role === "MF") { midSum += eff; midCnt++; }
    else { defSum += eff; defCnt++; }
  });

  const avgRawOvr = count > 0 ? sumOvr / count : 80;
  const avgLevel = count > 0 ? Number((sumLevel / count).toFixed(1)) : 1;
  // OVR é 100% FIXO: reflete exatamente a média real dos OVRs escalados!
  const ovr = count > 0 ? Math.round(avgRawOvr) : 0;
  const avgAttr = count > 0 ? Math.round(sumAttr / count) : 80;
  // Escala pelo talento do elenco (elencos de OVR alto aproveitam melhor os bônus táticos)
  const tierScale = Math.max(0.60, Math.min(1.25, Math.pow(avgRawOvr / 88, 1.55)));

  let chem = 0;
  let bondsPower = 0;
  const activeBonds = [];

  // Parâmetros de Sinergia Elemental em PROXIMIDADE (jogadores colados ao lado, acima ou abaixo)
  const adjPairs = getAdjacentSlotPairs(slots);
  adjPairs.forEach(([sA, sB]) => {
    const pA = slotPlayerMap[sA.id];
    const pB = slotPlayerMap[sB.id];
    if (pA && pB && pA.element && pA.element === pB.element) {
      activeElemPairs.push({ a: sA, b: sB, element: pA.element });
      elemCountsByLink[pA.element] = (elemCountsByLink[pA.element] || 0) + 1;
    }
  });

  if (isOpponent) {
    const isStoryOpp = typeof isStoryMode === "function" && isStoryMode();
    if (count > 0 && correctPosCount < count) {
      const improvisedOpp = count - correctPosCount;
      activeBonds.push({
        type: "warn-pos",
        label: `${formationIconHTML("inline-ui-icon")} Posições: ${improvisedOpp} improvisado(s) (-OVR)`
      });
    }

    if (activeElemPairs.length > 0) {
      const linkChem = isStoryOpp ? Math.min(20, activeElemPairs.length * 3) : Math.min(35, activeElemPairs.length * 5);
      const rawLinkPwr =
        activeElemPairs.length <= 4
          ? activeElemPairs.length * 16
          : 64 + (activeElemPairs.length - 4) * 8;
      const linkPwr = Math.min(Math.round(110 * tierScale), Math.round(rawLinkPwr * tierScale));
      chem += linkChem;
      bondsPower += linkPwr;
      const summaryParts = Object.keys(elemCountsByLink)
        .map((el) => `${elemIconHTML(el, "inline-elem-icon")}×${elemCountsByLink[el]}`)
        .join(" ");
      activeBonds.push({
        type: "element",
        label: `${activeElemPairs.length}x Links Elementais <span class="bond-nowrap">(${summaryParts})</span> ${isStoryOpp ? `(+${linkChem}% Quím)` : `(+${linkChem}% • +${linkPwr} Poder)`}`
      });
    }

    const maxClub = Math.max(0, ...Object.values(teamsCount));
    if (maxClub >= 2) {
      const clubChem = isStoryOpp ? Math.min(18, Math.round(8 + maxClub * 1.5)) : Math.min(28, Math.round(12 + maxClub * 1.5));
      const clubPwr = Math.round(Math.min(86, maxClub * 7.6) * tierScale);
      chem += clubChem;
      bondsPower += clubPwr;
      activeBonds.push({
        type: "team",
        label: `${ffLogoIconHTML("inline-ui-icon")} Entrosamento de Elenco ${isStoryOpp ? `(+${clubChem}% Quím)` : `(+${clubChem}% • +${clubPwr} Poder)`}`
      });
    }

    const skipStageFlatBoost = Boolean(
      isFriendly ||
      (oppStageIdx >= 9 && isStoryOpp && state.storyRun?.phase === "PRESEASON")
    );
    if (isStoryOpp && isStoryStatOvrMode()) {
      if (!skipStageFlatBoost) {
        const tierKey = String(oppTier || "").toUpperCase();
        const divKey = String(oppDivision || "").toUpperCase();
        let storyChemBase = 22;
        if (tierKey === "CWC_ELITE") storyChemBase = 44;
        else if (tierKey === "CWC_CONTENDER") storyChemBase = 38;
        else if (divKey === "SERIE_A") {
          storyChemBase = tierKey === "TITLE" ? 36 : tierKey === "CONTENDER" ? 32 : 26;
        } else if (divKey === "SERIE_B") {
          storyChemBase = tierKey === "TITLE" ? 26 : tierKey === "CONTENDER" ? 22 : 18;
        }
        chem += storyChemBase;
      }
    } else if (oppLevel > 1 || (!skipStageFlatBoost && oppStageIdx > 0)) {
      const stagePwrBoost = skipStageFlatBoost ? 0 : Math.max(0, oppStageIdx) * 30;
      bondsPower += Math.round(Math.max(0, oppLevel - 1) * 20 + stagePwrBoost);
      if (!skipStageFlatBoost) {
        chem += isStoryOpp
          ? Math.min(54, 18 + Math.round(oppStageIdx * 4.2 + oppLevel * 2.6))
          : Math.min(34, Math.round(Math.max(0, oppStageIdx) * 3.2));
      }
    } else if (isStoryOpp && !isFriendly) {
      chem += 20;
    }

    chem = Math.min(100, Math.max(0, chem));
    const chemPower = Math.round(chem * 1.05 * tierScale);
    const basePower = Math.round(sumBasePwr);
    const power = count > 0 ? Math.round((basePower + chemPower + bondsPower) * 1.04) : 0;

    return {
      count,
      correctPosCount,
      ovr,
      avgAttr,
      avgLevel,
      oppLevel: Math.max(1, oppLevel),
      power,
      basePower,
      chemPower,
      bondsPower,
      buffPct: oppBuffPct,
      elemLinksCount: activeElemPairs.length,
      activeElemPairs,
      atk: atkCnt > 0 ? Math.round(atkSum / atkCnt) : 0,
      mid: midCnt > 0 ? Math.round(midSum / midCnt) : 0,
      def: defCnt > 0 ? Math.round(defSum / defCnt) : 0,
      chem,
      activeBonds
    };
  }

  // 0. Debuff apenas quando há jogador fora de posição (11/11 é o padrão sem bônus extra!)
  if (count > 0 && correctPosCount < count) {
    const improvised = count - correctPosCount;
    const isHalfDebuff = Boolean(
      state.tournament?.playerSuggestedFormation &&
      state.formation === state.tournament.playerSuggestedFormation
    );
    activeBonds.push({
      type: "warn-pos",
      label: `${formationIconHTML("inline-ui-icon")} ${improvised} fora de pos. (${isHalfDebuff ? "-50% debuff · Ideia do Elenco" : "-OVR"})`,
      players: improvisedPlayers
    });
  }

  // 1. Química & Poder por Sinergia Elemental em PROXIMIDADE (Dream Team)
  const isStory = typeof isStoryMode === "function" && isStoryMode();
  const fmtBondStat = (chemB, pwrB, extra = "") =>
    isStory ? `(+${chemB}% Entros.${extra})` : `(+${chemB}% • +${pwrB}${extra})`;
  const prepB = (!isOpponent && !isStory && state.phase === "tournament") ? (state.tournament?.prepBonuses || null) : null;
  const storyPrepB = (!isOpponent && isStory && state.phase === "tournament") ? (state.tournament?.prepBonuses || null) : null;
  const elemResonanceActive = Boolean(prepB?.elemResonance);
  if (activeElemPairs.length > 0) {
    const linkChem = isStory ? Math.min(20, activeElemPairs.length * 3) : Math.min(35, activeElemPairs.length * 5);
    const perLinkBase = elemResonanceActive ? 35 : 21;
    const rawLinkPwr =
      activeElemPairs.length <= 6
        ? activeElemPairs.length * perLinkBase
        : 6 * perLinkBase + (activeElemPairs.length - 6) * (elemResonanceActive ? 18 : 10);
    const maxCap = elemResonanceActive ? 260 : 150;
    const linkPwr = Math.min(Math.round(maxCap * tierScale), Math.round(rawLinkPwr * tierScale));
    chem += linkChem;
    bondsPower += linkPwr;
    const elemLinkPlayers = [];
    activeElemPairs.forEach(({ a, b }) => {
      const nA = slotPlayerMap[a.id]?.name;
      const nB = slotPlayerMap[b.id]?.name;
      if (nA && !elemLinkPlayers.includes(nA)) elemLinkPlayers.push(nA);
      if (nB && !elemLinkPlayers.includes(nB)) elemLinkPlayers.push(nB);
    });
    const summaryParts = Object.keys(elemCountsByLink)
      .map((el) => `${elemIconHTML(el, "inline-elem-icon")}×${elemCountsByLink[el]}`)
      .join(" ");
    activeBonds.push({
      type: "element",
      label: `${activeElemPairs.length}x Links <span class="bond-nowrap">(${summaryParts})</span> ${fmtBondStat(linkChem, linkPwr, elemResonanceActive ? " · Ressonância" : "")}`,
      players: elemLinkPlayers
    });
  }

  // 2. Química & Poder por Mesmo Clube/Escola
  Object.keys(teamsCount).forEach((tId) => {
    const c = teamsCount[tId];
    if (c >= 2) {
      const chemBonus = isStory
        ? Math.min(18, (c - 1) * 5)
        : (c <= 4 ? (c - 1) * 9 : Math.min(38, 27 + Math.round((c - 4) * 2)));
      const rawPwr = c <= 4 ? (c - 1) * 26 : Math.min(110, 78 + (c - 4) * 4);
      const pwrBonus = Math.round(rawPwr * tierScale);
      chem += chemBonus;
      bondsPower += pwrBonus;
      const emblemTag = teamEmblems[tId]
        ? `<img class="inline-ui-icon" src="${teamEmblems[tId]}" alt="" />`
        : ffLogoIconHTML("inline-ui-icon");
      activeBonds.push({
        type: "team",
        label: `${emblemTag} ${c}x ${teamNames[tId]} ${fmtBondStat(chemBonus, pwrBonus)}`,
        players: clubPlayersMap[tId] || []
      });
    }
  });

  // 3. Química & Poder por Laços de Amizade
  const matchedBonds = [];
  FRIENDSHIP_BONDS.forEach((bond) => {
    const matched = bond.members.filter((m) => fullNamesInSquad.has(m));
    if (matched.length >= bond.minCount) {
      matchedBonds.push({
        bond,
        matchedCount: matched.length,
        matchedPlayers: matched.map((m) => fullToShortName[m] || m),
        extraCount: matched.length - 1,
        rawChem: (matched.length - 1) * bond.chemPerMatch,
        rawPwr: (matched.length - 1) * 44
      });
    }
  });
  matchedBonds.sort((a, b) => b.rawPwr - a.rawPwr);

  const decayWeights = [1.0, 0.55, 0.30, 0.15];
  let friendChemTotal = 0;
  let friendPwrTotal = 0;
  const maxFriendPwr = Math.round(145 * tierScale);
  const maxFriendChem = isStory ? 18 : 999;

  matchedBonds.forEach((entry, idx) => {
    const w = decayWeights[Math.min(idx, decayWeights.length - 1)];
    let chemBonus = isStory
      ? Math.max(1, Math.round(entry.rawChem * w * 0.52))
      : Math.max(2, Math.round(entry.rawChem * w));
    if (friendChemTotal + chemBonus > maxFriendChem) {
      chemBonus = Math.max(0, maxFriendChem - friendChemTotal);
    }
    let pwrBonus = Math.round(entry.rawPwr * w * tierScale);
    if (friendPwrTotal + pwrBonus > maxFriendPwr) {
      pwrBonus = Math.max(0, maxFriendPwr - friendPwrTotal);
    }
    friendChemTotal += chemBonus;
    friendPwrTotal += pwrBonus;
    chem += chemBonus;
    bondsPower += pwrBonus;
    if (chemBonus > 0 || (!isStory && (pwrBonus > 0 || idx < 3))) {
      activeBonds.push({
        type: "friendship",
        label: `${entry.matchedCount}x ${entry.bond.name} ${fmtBondStat(chemBonus, pwrBonus)}`,
        players: entry.matchedPlayers
      });
    }
  });

  // 3b. Sintonia Dinâmica em Campo (Afinidade acumulada entre duplas/trios titulares)
  if (!isOpponent && isBetaMode() && state.phase === "tournament" && state.tournament?.pairAffinity) {
    const starterList = Object.values(slotPlayerMap).filter(Boolean);
    const activePairs = [];
    for (let i = 0; i < starterList.length; i++) {
      for (let j = i + 1; j < starterList.length; j++) {
        const pA = starterList[i];
        const pB = starterList[j];
        const aff = getPairAffinityEntry(pA, pB, state.tournament);
        if ((aff?.level || 0) >= 1) {
          activePairs.push({
            aName: pA.name || pA.fullName,
            bName: pB.name || pB.fullName,
            level: aff.level,
            points: aff.points || 0
          });
        }
      }
    }
    if (activePairs.length > 0) {
      let rawSynChem = 0;
      let rawSynPwr = 0;
      activePairs.forEach((ap) => {
        rawSynChem += isStory ? ([0, 1, 2, 4][ap.level] || 4) : ([0, 2, 4, 7][ap.level] || 7);
        rawSynPwr += [0, 10, 22, 38][ap.level] || 38;
      });
      const synChem = Math.min(isStory ? 15 : 20, rawSynChem);
      const synPwr = Math.min(Math.round(115 * tierScale), Math.round(rawSynPwr * tierScale));
      chem += synChem;
      bondsPower += synPwr;
      activePairs.sort((a, b) => b.level - a.level || b.points - a.points);
      activeBonds.push({
        type: "friendship",
        label: `${activePairs.length}x Sintonia de Campo ${fmtBondStat(synChem, synPwr)}`,
        players: activePairs.map((ap) => `${ap.aName} & ${ap.bName} (Nv.${ap.level})`)
      });
    }
  }

  // 3c. Arcos de Vestiário entre titulares (MELHORES_AMIGOS, RECONCILIADOS, TRETA_ABERTA)
  if (!isOpponent && isBetaMode() && state.phase === "tournament" && state.tournament?.chatArcs) {
    const starterList = Object.values(slotPlayerMap).filter(Boolean);
    const bestFriends = [];
    const reconciled = [];
    const openFeuds = [];
    for (let i = 0; i < starterList.length; i++) {
      for (let j = i + 1; j < starterList.length; j++) {
        const pA = starterList[i];
        const pB = starterList[j];
        const arc = getBetaPairArc(pA, pB, state.tournament);
        if (!arc?.state) continue;
        const pairLabel = `${pA.name || pA.fullName} & ${pB.name || pB.fullName}`;
        if (arc.state === "MELHORES_AMIGOS") bestFriends.push(pairLabel);
        else if (arc.state === "RECONCILIADOS") reconciled.push(pairLabel);
        else if (arc.state === "TRETA_ABERTA") openFeuds.push(pairLabel);
      }
    }
    const bondPairs = [...bestFriends, ...reconciled];
    if (bondPairs.length > 0) {
      const arcChem = Math.min(6, bondPairs.length * 2);
      const arcPwr = Math.min(Math.round(40 * tierScale), Math.round(bondPairs.length * 14 * tierScale));
      chem += arcChem;
      bondsPower += arcPwr;
      const bfChem = Math.min(arcChem, bestFriends.length * 2);
      const recChem = Math.max(0, arcChem - bfChem);
      const bfPwr = Math.min(arcPwr, Math.round(bestFriends.length * 14 * tierScale));
      const recPwr = Math.max(0, arcPwr - bfPwr);
      if (bestFriends.length > 0) {
        activeBonds.push({
          type: "friendship",
          label: `💛 Laço Inquebrável ${fmtBondStat(bfChem, bfPwr)}`,
          players: bestFriends
        });
      }
      if (reconciled.length > 0) {
        activeBonds.push({
          type: "friendship",
          label: `✨ Reconciliados ${fmtBondStat(recChem, recPwr)}`,
          players: reconciled
        });
      }
    }
    if (openFeuds.length > 0) {
      const feudPen = Math.min(6, openFeuds.length * 2);
      chem = Math.max(0, chem - feudPen);
      activeBonds.push({
        type: "warn-pos",
        label: `💢 Treta Aberta (-${feudPen}%)`,
        players: openFeuds
      });
    }
  }

  // 4. COMBOS DE ITENS & SINERGIAS DE TREINO (exclusivos do Modo Relâmpago)
  const activeCombos = [];
  const mergeUnique = (...lists) => [...new Set(lists.flat().filter(Boolean))];
  if (!isStory) {
  // Combo 1: Conjunto Lendário da Raimon (Luvas Lendárias + Chuteiras Lendárias)
  if (equippedItemIds.has("glove_legend") && equippedItemIds.has("shoes_legend")) {
    const cPwr = 65;
    chem += 8;
    bondsPower += cPwr;
    activeCombos.push({
      label: `${uiAssetIconHTML("itemShoesLegend", "", "inline-ui-icon")} Combo Lendário (+${cPwr} • +8%)`,
      players: mergeUnique(itemHoldersMap["glove_legend"], itemHoldersMap["shoes_legend"])
    });
  }
  // Combo 2: Muralha Impenetrável (Luvas Lendárias + Travas de Bloqueio)
  if (equippedItemIds.has("glove_legend") && equippedItemIds.has("spike_block")) {
    const cPwr = 55;
    chem += 6;
    bondsPower += cPwr;
    activeCombos.push({
      label: `${uiAssetIconHTML("itemSpikeBlock", "", "inline-ui-icon")} Muralha Impenetrável (+${cPwr} • +6%)`,
      players: mergeUnique(itemHoldersMap["glove_legend"], itemHoldersMap["spike_block"])
    });
  }
  // Combo 3: Tempestade Relâmpago (Chuteiras do Trovão + Braçadeira do Capitão ou Amuleto Elemental)
  if (equippedItemIds.has("shoes_thunder") && (equippedItemIds.has("captain_armband") || equippedItemIds.has("elem_crest_boost"))) {
    const cPwr = 50;
    chem += 6;
    bondsPower += cPwr;
    activeCombos.push({
      label: `${uiAssetIconHTML("itemShoesThunder", "", "inline-ui-icon")} Tempestade Relâmpago (+${cPwr} • +6%)`,
      players: mergeUnique(itemHoldersMap["shoes_thunder"], itemHoldersMap["captain_armband"], itemHoldersMap["elem_crest_boost"])
    });
  }
  // Combo 4: Esquadrão Equipado (3 ou mais jogadores distintos equipados com itens — com teto equilibrado)
  const uniqueEquippedPlayers = mergeUnique(equippedPlayersList);
  if (uniqueEquippedPlayers.length >= 3) {
    const cPwr = Math.min(140, uniqueEquippedPlayers.length * 14);
    bondsPower += cPwr;
    activeCombos.push({
      label: `${uiAssetIconHTML("iconShopBag", "", "inline-ui-icon")} Arsenal (${uniqueEquippedPlayers.length}x: +${cPwr})`,
      players: uniqueEquippedPlayers
    });
  }
  // Combo 5: Domínio Elemental (3+ titulares do mesmo elemento quando Insígnia Elemental foi ativada)
  const boostedElemsList = Array.isArray(prepB?.boostedElements) && prepB.boostedElements.length > 0
    ? prepB.boostedElements
    : prepB?.boostedElement
    ? [prepB.boostedElement]
    : [];
  boostedElemsList.forEach((bEl) => {
    const elCnt = elemTotalsInSquad[bEl] || 0;
    if (elCnt >= 3) {
      const cPwr = elCnt * 14;
      chem += 6;
      bondsPower += cPwr;
      activeCombos.push({
        label: `${elemIconHTML(bEl, "inline-ui-icon")} Domínio ${bEl} (${elCnt}x: +${cPwr} • +6%)`,
        players: elemPlayersMap[bEl] || []
      });
    }
  });
  // Combo 6: Cérebro do Time (Óculos Táticos + Braçadeira Dourada ou Chuteiras do Trovão)
  if (equippedItemIds.has("tactical_visor") && (equippedItemIds.has("captain_armband") || equippedItemIds.has("shoes_thunder"))) {
    const cPwr = 55;
    chem += 7;
    bondsPower += cPwr;
    activeCombos.push({
      label: `${uiAssetIconHTML("manualSkill", "", "inline-ui-icon")} Cérebro do Time (+${cPwr} • +7%)`,
      players: mergeUnique(itemHoldersMap["tactical_visor"], itemHoldersMap["captain_armband"], itemHoldersMap["shoes_thunder"])
    });
  }
  // Combo 7: Guardião da Torre (Luvas da Torre de Aço + Travas de Bloqueio ou Amuleto Keshin)
  if (equippedItemIds.has("raimon_keeper_gloves") && (equippedItemIds.has("spike_block") || equippedItemIds.has("keshin_charm"))) {
    const cPwr = 55;
    chem += 6;
    bondsPower += cPwr;
    activeCombos.push({
      label: `${uiAssetIconHTML("steelTowerIcon", "", "inline-ui-icon")} Guardião da Torre (+${cPwr} • +6%)`,
      players: mergeUnique(itemHoldersMap["raimon_keeper_gloves"], itemHoldersMap["spike_block"], itemHoldersMap["keshin_charm"])
    });
  }
  // Combo 8: Vínculo Inazuma (Pulseira da Amizade + Talismã da Fortuna)
  if (!isStory && equippedItemIds.has("misanga_friend") && equippedItemIds.has("lucky_amulet")) {
    const cPwr = 50;
    chem += 8;
    bondsPower += cPwr;
    activeCombos.push({
      label: `${uiAssetIconHTML("itemMisangaFriend", "", "inline-ui-icon")} Vínculo Inazuma (+${cPwr} • +8%)`,
      players: mergeUnique(itemHoldersMap["misanga_friend"], itemHoldersMap["lucky_amulet"])
    });
  }
  }

  activeCombos.forEach((cb) => {
    activeBonds.push({
      type: "friendship",
      label: cb.label,
      players: cb.players
    });
  });

  const chemPrepSrc = prepB || storyPrepB;
  if (chemPrepSrc && (chemPrepSrc.chem > 0 || (!isStory && chemPrepSrc.power > 0) || (!isStory && chemPrepSrc.log && chemPrepSrc.log.length > 0))) {
    const prepChemAdd = isStory ? Math.min(25, chemPrepSrc.chem || 0) : (chemPrepSrc.chem || 0);
    chem += prepChemAdd;
    if (!isStory) bondsPower += chemPrepSrc.power || 0;
    const evtCnt = chemPrepSrc.log ? chemPrepSrc.log.length : 0;
    const prepIcon = UI.steelTowerIcon
      ? `<img class="inline-ui-icon" src="${UI.steelTowerIcon}" alt="" />`
      : "";
    if (prepChemAdd > 0 || !isStory) {
      const labelTitle = isStory
        ? (evtCnt > 0 ? `Treinos &amp; Ações (${evtCnt}x)` : `Treinos &amp; Elenco`)
        : `Treinos &amp; Itens (${evtCnt}x)`;
      activeBonds.push({
        type: "friendship",
        label: `${prepIcon} ${labelTitle} ${isStory ? `(+${prepChemAdd}% Entros.)` : `(+${prepChemAdd}% • +${chemPrepSrc.power || 0})`}`,
        players: trainedPlayersList.length > 0 ? mergeUnique(trainedPlayersList) : ["Elenco completo"]
      });
    }
  }

  chem = Math.min(100, Math.max(0, chem));

  // Poder Final Total = Soma do Poder Individual (OVR × Nível) + Química + Sinergias & Combos
  const chemPower = Math.round(chem * 1.15 * tierScale);
  const basePower = Math.round(sumBasePwr);
  const power = count > 0 ? basePower + chemPower + bondsPower : 0;

  return {
    count,
    correctPosCount,
    ovr,
    avgAttr,
    avgLevel,
    power,
    basePower,
    chemPower,
    bondsPower,
    elemLinksCount: activeElemPairs.length,
    activeElemPairs,
    atk: atkCnt > 0 ? Math.round(atkSum / atkCnt) : 0,
    mid: midCnt > 0 ? Math.round(midSum / midCnt) : 0,
    def: defCnt > 0 ? Math.round(defSum / defCnt) : 0,
    chem,
    activeBonds
  };
}

function calcSquadStats() {
  return evaluateTeamStats(getSlots(), (s) => state.squad[s.id], { isOpponent: false });
}

function getOpponentSlotAssignments(oppTeam) {
  const raw = (oppTeam.players || []).slice();
  const formOrder = ["4-4-2", "4-3-3", "3-4-3", "3-5-2"];
  let best = null;

  formOrder.forEach((fKey) => {
    const formSlots = DB.formations[fKey].slots;
    const usedIds = new Set();
    const assignments = {};
    let correct = 0;
    const pickByRole = (role) => {
      let idx = raw.findIndex((p) => !usedIds.has(p.id) && p.pos === role);
      if (idx < 0) {
        idx = raw.findIndex((p) => !usedIds.has(p.id) && playerMatchesRole(p, role));
      }
      if (idx >= 0) {
        usedIds.add(raw[idx].id);
        return raw[idx];
      }
      const fallback = raw.find((p) => !usedIds.has(p.id));
      if (fallback) {
        usedIds.add(fallback.id);
        return fallback;
      }
      return oppTeam.players[0];
    };
    formSlots.forEach((slot) => {
      const chosen = pickByRole(slot.role);
      assignments[slot.id] = chosen;
      if (chosen && playerMatchesRole(chosen, slot.role)) correct++;
    });
    if (!best || correct > best.correct) {
      best = { formSlots, assignments, correct };
    }
  });

  return { formSlots: best.formSlots, assignments: best.assignments };
}

// Tabela de Nível dos Times Adversários por Fase (Grupos próximos 6-6-7, Mata-Mata Mundial 8-9-11-12!)
const STAGE_OPPONENT_LEVELS = [2, 3, 4, 5, 6, 6, 7, 8, 9, 11, 12];

function getStageOpponentBuff(stageIdx) {
  const idx = Math.max(0, stageIdx || 0);
  const st = state.tournament?.stages?.[idx];
  const tableLvl = STAGE_OPPONENT_LEVELS[Math.min(idx, STAGE_OPPONENT_LEVELS.length - 1)] || (1 + idx * 2);
  const oppLevel = typeof st?.oppLevel === "number" ? Math.max(st.oppLevel, tableLvl) : tableLvl;
  const pct = typeof st?.oppBuffPct === "number" ? st.oppBuffPct : idx * 5;
  return {
    pct,
    oppLevel,
    ovrBoost: 0, // OVR é fixo! A progressão agora é por Nível!
    powerMultiplier: 1,
    badgeText: `Nv. ${oppLevel}`
  };
}

function getStageOvrBoost(stageIdx) {
  return 0;
}

const CANONICAL_KESHINS = {
  GK: [
    { name: "Majin Great", iconKey: "keshinMajin", move: "Great The Hand", moveCat: "GK" },
    { name: "Goseishin Titania", iconKey: "keshinIcon", move: "Majin The Wave", moveCat: "GK" },
    { name: "Kenja no Ou Kingburn W", iconKey: "keshinCoin", move: "King's Fire", moveCat: "GK" },
    { name: "Kougaishin Poseidon", iconKey: "keshinIcon", move: "Heavy Aqua Lance", moveCat: "GK" },
    { name: "Goujin Tekki Atlas", iconKey: "keshinCoin", move: "Giga Wheel", moveCat: "GK" },
    { name: "Teppeki Gigadon", iconKey: "keshinCoin", move: "Gigaton Barrier", moveCat: "GK" },
    { name: "Gouma-ou Jashin", iconKey: "keshinMajin", move: "Demon Wall", moveCat: "GK" }
  ],
  DF: [
    { name: "Senkishi Brynhildr", iconKey: "keshinPegasus", move: "Valkyrie Flag", moveCat: "DF" },
    { name: "Akatsuki no Miko Amaterasu", iconKey: "keshinPegasus", move: "Kourin no Ya", moveCat: "DF" },
    { name: "Juuou Leon", iconKey: "keshinMajin", move: "King's Roar", moveCat: "DF" },
    { name: "Juukishi Kingburn", iconKey: "keshinCoin", move: "King's Crush", moveCat: "DF" },
    { name: "Kuroki Tsubasa Raven", iconKey: "keshinIcon", move: "Black Feather", moveCat: "DF" },
    { name: "Ryuukishi Tedis", iconKey: "keshinIcon", move: "Dragon Shield", moveCat: "DF" },
    { name: "Hakugin no Kishi", iconKey: "keshinCoin", move: "Silver Bastion", moveCat: "DF" }
  ],
  MF: [
    { name: "Majin Pegasus Arc", iconKey: "keshinPegasus", move: "Justice Wing", moveCat: "SH" },
    { name: "Sousha Maestro", iconKey: "keshinIcon", move: "Harmonics", moveCat: "OF" },
    { name: "Sengoku Bushin Musashi", iconKey: "keshinCoin", move: "Bushin Renzan", moveCat: "OF" },
    { name: "Taiyoushin Apollo", iconKey: "keshinPegasus", move: "Sunshine Force", moveCat: "SH" },
    { name: "Gouen no Gazard", iconKey: "keshinIcon", move: "Bakunetsu Bomber", moveCat: "SH" },
    { name: "Genei no Dullahan", iconKey: "keshinMajin", move: "Maboroshi Shot", moveCat: "SH" },
    { name: "Kikou-tei Pendragon", iconKey: "keshinCoin", move: "Imperial Order", moveCat: "OF" }
  ],
  FW: [
    { name: "Kensei Lancelot", iconKey: "keshinIcon", move: "Lost Angel", moveCat: "SH" },
    { name: "Seijuu Shining Dragon", iconKey: "keshinPegasus", move: "Shining Breath", moveCat: "SH" },
    { name: "Ankokushin Dark Exodus", iconKey: "keshinMajin", move: "Maou no Ono", moveCat: "SH" },
    { name: "Gouetsu no Saia", iconKey: "keshinIcon", move: "Icicle Road", moveCat: "SH" },
    { name: "Kokuu no Megami Athena", iconKey: "keshinPegasus", move: "Athena Assault", moveCat: "SH" },
    { name: "Makaiou Zodiac", iconKey: "keshinMajin", move: "Disaster Break", moveCat: "SH" },
    { name: "Chou Majin Evarth", iconKey: "keshinMajin", move: "Shellbit Burst", moveCat: "SH" }
  ]
};

const CHARACTER_CANONICAL_KESHINS = [
  { match: "endou", name: "Majin Great", iconKey: "keshinMajin", move: "Great The Hand", moveCat: "GK" },
  { match: "shinsuke", name: "Goseishin Titania", iconKey: "keshinIcon", move: "Majin The Wave", moveCat: "GK" },
  { match: "senguuji", name: "Kenja no Ou Kingburn W", iconKey: "keshinCoin", move: "King's Fire", moveCat: "GK" },
  { match: "genda", name: "Kougaishin Poseidon", iconKey: "keshinIcon", move: "Heavy Aqua Lance", moveCat: "GK" },
  { match: "hyoudou", name: "Teppeki Gigadon", iconKey: "keshinCoin", move: "Gigaton Barrier", moveCat: "GK" },
  { match: "tenma", name: "Majin Pegasus Arc", iconKey: "keshinPegasus", move: "Justice Wing", moveCat: "SH" },
  { match: "shindou", name: "Sousha Maestro", iconKey: "keshinIcon", move: "Harmonics", moveCat: "OF" },
  { match: "tsurugi", name: "Kensei Lancelot", iconKey: "keshinIcon", move: "Lost Angel", moveCat: "SH" },
  { match: "kirino", name: "Senkishi Brynhildr", iconKey: "keshinPegasus", move: "Valkyrie Flag", moveCat: "DF" },
  { match: "kinako", name: "Akatsuki no Miko Amaterasu", iconKey: "keshinPegasus", move: "Kourin no Ya", moveCat: "DF" },
  { match: "hakuryuu", name: "Seijuu Shining Dragon", iconKey: "keshinPegasus", move: "Shining Breath", moveCat: "SH" },
  { match: "shuu", name: "Ankokushin Dark Exodus", iconKey: "keshinMajin", move: "Maou no Ono", moveCat: "SH" },
  { match: "taiyou", name: "Taiyoushin Apollo", iconKey: "keshinPegasus", move: "Sunshine Force", moveCat: "SH" },
  { match: "yukimura", name: "Gouetsu no Saia", iconKey: "keshinIcon", move: "Icicle Road", moveCat: "SH" },
  { match: "kurosaki", name: "Gouen no Gazard", iconKey: "keshinIcon", move: "Bakunetsu Bomber", moveCat: "SH" },
  { match: "mahoro", name: "Genei no Dullahan", iconKey: "keshinMajin", move: "Maboroshi Shot", moveCat: "SH" },
  { match: "namikawa", name: "Kaitei Nepten", iconKey: "keshinIcon", move: "Kaiou no Harpoon", moveCat: "SH" },
  { match: "nishiki", name: "Sengoku Bushin Musashi", iconKey: "keshinCoin", move: "Bushin Renzan", moveCat: "OF" },
  { match: "fei rune", name: "Kousoku Toushi Robin", iconKey: "keshinPegasus", move: "Manganji Spark", moveCat: "SH" },
  { match: "zanark", name: "Makaiou Zodiac", iconKey: "keshinMajin", move: "Disaster Break", moveCat: "SH" },
  { match: "alpha", name: "Tenkuu no Shisha Gain", iconKey: "keshinIcon", move: "Command Shoot 07", moveCat: "SH" },
  { match: "beta", name: "Kokuu no Megami Athena", iconKey: "keshinPegasus", move: "Athena Assault", moveCat: "SH" },
  { match: "gamma", name: "Kyokusei no Ou Lykaon", iconKey: "keshinMajin", move: "Omega Attack", moveCat: "SH" },
  { match: "saru", name: "Chou Majin Evarth", iconKey: "keshinMajin", move: "Shellbit Burst", moveCat: "SH" },
  { match: "saryuu", name: "Chou Majin Evarth", iconKey: "keshinMajin", move: "Shellbit Burst", moveCat: "SH" },
  { match: "gouenji", name: "Honoo no Majin Gazard", iconKey: "keshinIcon", move: "Bakunetsu Storm Kai", moveCat: "SH" },
  { match: "kidou", name: "Sousha Maestro", iconKey: "keshinIcon", move: "Emperor Tact", moveCat: "OF" }
];

function pickCanonicalKeshinForPlayer(player, role = "MF", excludedNames = null, seed = null) {
  const excluded = excludedNames instanceof Set ? excludedNames : new Set();
  const full = String(player?.fullName || player?.name || "").toLowerCase();
  const charMatch = CHARACTER_CANONICAL_KESHINS.find((c) => full.includes(c.match));
  if (charMatch && !excluded.has(charMatch.name)) {
    return {
      name: charMatch.name,
      iconKey: charMatch.iconKey,
      icon: UI[charMatch.iconKey] || UI.keshinIcon,
      move: charMatch.move,
      moveCat: charMatch.moveCat
    };
  }
  const rolePool = CANONICAL_KESHINS[role] || CANONICAL_KESHINS.MF;
  const freshRole = rolePool.filter((k) => !excluded.has(k.name));
  const allPools = [
    ...(CANONICAL_KESHINS.FW || []),
    ...(CANONICAL_KESHINS.MF || []),
    ...(CANONICAL_KESHINS.DF || []),
    ...(CANONICAL_KESHINS.GK || [])
  ];
  const freshAny = allPools.filter((k) => !excluded.has(k.name));
  const pool = freshRole.length > 0 ? freshRole : freshAny.length > 0 ? freshAny : rolePool;
  const pickIdx = seed === null || seed === undefined
    ? Math.floor(Math.random() * pool.length)
    : Math.abs(seed) % pool.length;
  const chosen = pool[pickIdx];
  return {
    name: chosen.name,
    iconKey: chosen.iconKey,
    icon: UI[chosen.iconKey] || UI.keshinIcon,
    move: chosen.move,
    moveCat: chosen.moveCat
  };
}

// Sistema de Aprendizado de Técnicas por Nível (usado tanto pelo usuário quanto pelos rivais)
const LEVEL_MOVE_CATALOG = {
  3: {
    FW: { cat: "SH", Fogo: "Chute Ardente", Vento: "Vendaval Cortante", Floresta: "Disparo Espiral", Montanha: "Impacto Rochoso" },
    MF: { cat: "OF", Fogo: "Avanço Flamejante", Vento: "Drible Sônico", Floresta: "Passo Ilusório", Montanha: "Arrancada Sísmica" },
    DF: { cat: "DF", Fogo: "Corte Vulcânico", Vento: "Vórtice Defensivo", Floresta: "Teia de Espinhos", Montanha: "Muralha de Pedra" },
    GK: { cat: "GK", Fogo: "Punho Flamejante", Vento: "Barreira Eólica", Floresta: "Escudo da Floresta", Montanha: "Defesa Rochosa" }
  },
  6: {
    FW: { cat: "SH", Fogo: "Tormenta de Fogo", Vento: "Tufão Celeste", Floresta: "Lança Botânica", Montanha: "Meteoro de Rocha" },
    MF: { cat: "OF", Fogo: "Roda de Fogo", Vento: "Dança do Deus do Vento", Floresta: "Bola Ilusão", Montanha: "Terremoto Ofensivo" },
    DF: { cat: "DF", Fogo: "Bloqueio Explosivo", Vento: "Furacão Giratório", Floresta: "Corte da Floresta", Montanha: "A Montanha" },
    GK: { cat: "GK", Fogo: "Mão Explosiva", Vento: "Vórtice do Guardião", Floresta: "Mão Infinita", Montanha: "Mão Demoníaca" }
  },
  10: {
    FW: { cat: "SH", Fogo: "Grande Fogo G2", Vento: "O Tufão V2", Floresta: "Explosão do Caos", Montanha: "Bola de Terra G2" },
    MF: { cat: "OF", Fogo: "Campo Assassino G2", Vento: "Aikidou G2", Floresta: "Dobra Espacial G2", Montanha: "Quebra-Rochas G2" },
    DF: { cat: "DF", Fogo: "Muralha de Ferro V2", Vento: "Falcão Voador V2", Floresta: "Armadilha Dimensional V2", Montanha: "Terremoto Mega V2" },
    GK: { cat: "GK", Fogo: "Martelo da Ira Shin", Vento: "Mão Dimensional Shin", Floresta: "Rei Demônio (Maou)", Montanha: "Captura Ômega" }
  },
  15: {
    FW: { cat: "SH", Fogo: "Fogo Máximo ★", Vento: "Prime Legend ★", Floresta: "Big Bang ★", Montanha: "A Terra ★" },
    MF: { cat: "OF", Fogo: "Sobrecarga Solar ★", Vento: "Domínio Celestial ★", Floresta: "Ilusão Suprema ★", Montanha: "Força Tectônica ★" },
    DF: { cat: "DF", Fogo: "Escudo Vulcânico ★", Vento: "Tempestade Defensiva ★", Floresta: "Prisão da Floresta ★", Montanha: "A Montanha ★" },
    GK: { cat: "GK", Fogo: "Mão Ômega ★", Vento: "Mão Celestial W ★", Floresta: "Alma Suprema ★", Montanha: "Captura Ômega ★" }
  }
};

function getPrimaryMoveForRole(player, role) {
  if (!player?.moves) return player?.hissatsu || "Jogada Direta";
  const ord =
    role === "GK"
      ? ["GK", "DF", "SH", "OF"]
      : role === "DF"
      ? ["DF", "OF", "SH", "GK"]
      : role === "MF"
      ? ["OF", "SH", "DF", "GK"]
      : ["SH", "OF", "DF", "GK"];
  for (const cat of ord) {
    if (Array.isArray(player.moves[cat]) && player.moves[cat].length > 0) {
      return player.moves[cat][0];
    }
  }
  return player.hissatsu || "Jogada Direta";
}

function getEvolvedOpponentRoster(oppTeam, stageIdx) {
  const { formSlots, assignments } = getOpponentSlotAssignments(oppTeam);
  const buff = getStageOpponentBuff(stageIdx);
  const isStoryLiving = Boolean(oppTeam && oppTeam._storyLivingRoster);
  let oppLevel = buff.oppLevel || 1;
  const sIdx = Math.max(0, stageIdx || 0);

  const cloned = {};
  const ranked = [];
  let sumLivingLvl = 0;

  formSlots.forEach((slot) => {
    const raw = assignments[slot.id];
    const pLvl = isStoryLiving ? Math.max(1, Number(raw?.level) || 1) : oppLevel;
    sumLivingLvl += pLvl;
    const copy = {
      ...raw,
      _isOpponent: true,
      _storyLiving: isStoryLiving,
      level: pLvl,
      moves: JSON.parse(JSON.stringify(raw.moves || { SH: [], OF: [], DF: [], GK: [] })),
      bonusStats: { ...(raw.bonusStats || { for: 0, tec: 0, def: 0, vel: 0, fis: 0 }) },
      bonusPower: isStoryLiving ? 0 : (raw.bonusPower || 0),
      moveEvoCount: raw.moveEvoCount || 0,
      keshin: raw.keshin ? { ...raw.keshin } : null,
      learnedSecretManual: Boolean(raw.learnedSecretManual),
      learnedLvlMilestones: isStoryLiving && Array.isArray(raw.learnedLvlMilestones) ? [...raw.learnedLvlMilestones] : []
    };
    // Rivals também aprendem técnicas conforme sobem de nível!
    checkAndLearnLevelMoves(copy, slot.role);
    cloned[slot.id] = copy;

    const roleWeight = slot.role === "FW" ? 6 : slot.role === "GK" ? 5 : slot.role === "MF" ? 3 : 1;
    const starScore = (copy.isCaptain ? 1000 : 0) + (copy.ovr || 75) + roleWeight;
    ranked.push({ slot, player: copy, starScore });
  });

  if (isStoryLiving && formSlots.length > 0) {
    oppLevel = Math.max(1, Math.round((sumLivingLvl / formSlots.length) * 10) / 10);
  }

  ranked.sort((a, b) => b.starScore - a.starScore);

  if (!isStoryLiving) {
    // Quantos craques rivais têm Keshin, Manual Secreto, técnicas evoluídas e bônus de item (FF / Mundial clássico)
    const keshinCount = sIdx <= 1 ? 1 : sIdx <= 5 ? 2 : sIdx <= 8 ? 3 : 4;
    const evoCount = sIdx === 0 ? 1 : sIdx <= 2 ? 2 : sIdx <= 5 ? 3 : sIdx <= 7 ? 5 : sIdx <= 9 ? 7 : 8;
    const equipCount = sIdx === 0 ? 1 : sIdx <= 2 ? 3 : sIdx <= 5 ? 4 : sIdx <= 8 ? 6 : 8;
    const manualCount = sIdx >= 9 ? 3 : sIdx >= 7 ? 2 : sIdx >= 4 ? 1 : 0;

    const idSeed = String(oppTeam?.id || oppTeam?.name || "opp")
      .split("")
      .reduce((acc, ch) => acc + ch.charCodeAt(0), 0);

    const usedKeshinNames = new Set();
    ranked.forEach((entry, idx) => {
      const p = entry.player;
      const role = entry.slot.role;
      if (idx < keshinCount) {
        const k = pickCanonicalKeshinForPlayer(p, role, usedKeshinNames, idSeed + idx + sIdx);
        usedKeshinNames.add(k.name);
        p.keshin = k;
      }
      if (idx < manualCount) {
        applySecretManualMastery(p, role);
      } else if (idx < evoCount) {
        evolvePlayerPrimaryMove(p, role);
      }
      if (sIdx >= 5 && idx < (sIdx >= 8 ? 4 : 2)) {
        evolvePlayerPrimaryMove(p, role);
      }
      if (idx < equipCount) {
        p.bonusPower = (p.bonusPower || 0) + 12 + sIdx * 5;
        const statBoost = 2 + Math.floor(sIdx * 0.85);
        if (role === "FW") { p.bonusStats.for += statBoost; p.bonusStats.vel += statBoost; }
        else if (role === "MF") { p.bonusStats.tec += statBoost; p.bonusStats.vel += statBoost; }
        else { p.bonusStats.def += statBoost; p.bonusStats.fis += statBoost; }
      }
    });
  }

  const highlights = formSlots
    .map((slot) => {
      const p = cloned[slot.id];
      const pLvl = isStoryLiving ? Math.max(1, Number(p.level) || 1) : oppLevel;
      const effOvr = getEffectiveOvr(p, slot.role);
      const indivPower = calcIndividualPlayerPower(p, slot.role, pLvl);
      const st = calcPlayerAttributes(p, slot.role, pLvl);
      const attrAvg = Math.round(((st.for || 75) + (st.tec || 75) + (st.def || 75) + (st.vel || 75) + (st.fis || 75)) / 5);
      return {
        slot,
        role: slot.role,
        player: p,
        effOvr,
        indivPower,
        attrAvg,
        primaryMove: getPrimaryMoveForRole(p, slot.role),
        keshin: p.keshin || null
      };
    })
    .sort((a, b) => (isStoryLiving ? (b.attrAvg - a.attrAvg || b.effOvr - a.effOvr) : (b.indivPower - a.indivPower)))
    .slice(0, 4);

  return { formSlots, assignments: cloned, oppLevel, buff, highlights };
}

function calcOpponentStats(oppTeam, stageIdx) {
  const { formSlots, assignments, oppLevel, buff, highlights } = getEvolvedOpponentRoster(oppTeam, stageIdx);
  const stageObj = state.tournament?.stages?.[stageIdx];
  const isFriendly = Boolean(stageObj?.isStoryFriendly || String(oppTeam?.id || "").startsWith("story_friendly_"));
  const res = evaluateTeamStats(formSlots, (s) => assignments[s.id], {
    isOpponent: true,
    clubIdHint: oppTeam.name || oppTeam.id,
    oppStageIdx: stageIdx,
    oppBuffPct: buff.pct,
    oppLevel: oppTeam._storyLivingRoster ? oppLevel : buff.oppLevel,
    isFriendly,
    oppTier: oppTeam?.tier || "",
    oppDivision: oppTeam?.division || ""
  });
  res.oppLevel = oppTeam._storyLivingRoster ? Math.max(1, Math.round(oppLevel * 10) / 10) : buff.oppLevel;
  res.highlights = highlights;
  return res;
}

function getGameTopTabIconHTML(tabKey) {
  const escAttr = typeof escapeHtmlAttr === "function" ? escapeHtmlAttr : (s) => String(s || "").replace(/"/g, "&quot;");
  if (tabKey === "chat" && typeof buildInazumaChatSVG === "function") {
    return buildInazumaChatSVG("gtab-svg-ico");
  }
  if (tabKey === "players") {
    return `<svg class="gtab-svg-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.4" fill="currentColor" fill-opacity="0.22"/><path d="M2.8 19.2c0-3.2 2.8-5.4 6.2-5.4s6.2 2.2 6.2 5.4" fill="currentColor" fill-opacity="0.16"/><circle cx="17.2" cy="9.2" r="2.5" stroke="#fde047"/><path d="M15.6 19.2c.2-2.2 1.8-3.8 4.2-4.1" stroke="#38bdf8"/></svg>`;
  }
  const u = typeof UI !== "undefined" && UI ? UI : {};
  const map = {
    city: u.iconDestVR || u.locTown || u.ffLogo,
    calendar: u.iconCalendarVR || u.steelTowerIcon || u.ffLogo,
    preseason: u.iconDestVR || u.locTown || u.ffLogo,
    team: u.formation || u.raimonEmblem,
    squad: u.formation || u.raimonEmblem,
    field: u.formation || u.raimonEmblem,
    tactics: u.manualSkill || u.manualInazuma,
    market: u.iconShopBag || u.iconBattleVR || u.ffLogo,
    squad_hub: u.formation || u.raimonEmblem,
    comp_hub: u.ffLogo || u.raimonEmblem,
    scout: u.iconBattleVR || u.ffLogo,
    comp: u.ffLogo || u.raimonEmblem,
    table: u.ffLogo || u.raimonEmblem,
    stats: u.iconSpecialTrainVR || u.keshinCoin || u.ffLogo,
    news: u.manualInazuma || u.ffLogo,
    chat: u.iconDestVR || u.ffLogo,
    draft: u.raimonEmblem || u.ffLogo,
    subs: u.iconCampinho || u.sportsDrink || u.formation,
    awards: u.captain || u.ffLogo
  };
  const src = map[tabKey] || "";
  return src ? `<img class="gtab-ico" src="${escAttr(src)}" alt="" />` : "";
}

function buildGameTopTabsBarHTML(tabs, activeKey, opts = {}) {
  const { wrapperClass = "", rightHTML = "", barId = "" } = opts;
  const esc = typeof escapeHtml === "function" ? escapeHtml : (s) => String(s || "");
  const escAttr = typeof escapeHtmlAttr === "function" ? escapeHtmlAttr : (s) => String(s || "").replace(/"/g, "&quot;");
  const tabsHTML = (tabs || [])
    .map((tb) => {
      const isActive = tb.key === activeKey;
      const icoHTML = tb.iconHTML !== undefined ? tb.iconHTML : getGameTopTabIconHTML(tb.key);
      const cleanLabel = String(tb.label || "").replace(/^📰\s*/, "").trim();
      const badgeHTML = tb.badge ? `<span class="gtab-badge">${esc(String(tb.badge))}</span>` : "";
      const idAttr = tb.id ? ` id="${escAttr(tb.id)}"` : "";
      return `<button type="button" role="tab" aria-selected="${isActive ? "true" : "false"}" class="game-top-tab ${isActive ? "is-active" : ""}" data-game-tab="${escAttr(tb.key)}"${idAttr}><span class="gtab-inner">${icoHTML}<span class="gtab-label">${esc(cleanLabel)}</span>${badgeHTML}</span></button>`;
    })
    .join("");
  return `
    <div class="game-top-tabs-bar ${wrapperClass}" data-tab-count="${(tabs || []).length}"${barId ? ` id="${escAttr(barId)}"` : ""}>
      <div class="game-top-tabs-viewport">
        <button type="button" class="gtab-scroll-btn is-left" aria-label="Rolar abas à esquerda">‹</button>
        <div class="game-top-tabs-scroll" role="tablist">
          ${tabsHTML}
        </div>
        <button type="button" class="gtab-scroll-btn is-right" aria-label="Rolar abas à direita">›</button>
      </div>
      ${rightHTML ? `<div class="game-top-tabs-right">${rightHTML}</div>` : ""}
    </div>
  `;
}

let _gtabWindowResizeBound = false;

function syncGameTopTabsBars(rootEl = typeof document !== "undefined" ? document : null, opts = {}) {
  if (
    typeof document !== "undefined" &&
    document.documentElement &&
    document.documentElement.style &&
    typeof document.documentElement.style.setProperty === "function" &&
    document.documentElement.clientWidth > 0
  ) {
    document.documentElement.style.setProperty("--vw-full", `${document.documentElement.clientWidth}px`);
  }
  if (!rootEl || typeof rootEl.querySelectorAll !== "function") return;
  const centerActive = opts?.centerActive !== false;
  const viewports = rootEl.querySelectorAll(".game-top-tabs-viewport");
  if (!viewports || !viewports.length) return;

  for (let i = 0; i < viewports.length; i++) {
    const viewport = viewports[i];
    if (!viewport || typeof viewport.querySelector !== "function") continue;
    const scrollEl = viewport.querySelector(".game-top-tabs-scroll");
    if (!scrollEl) continue;
    const leftBtn = viewport.querySelector(".gtab-scroll-btn.is-left");
    const rightBtn = viewport.querySelector(".gtab-scroll-btn.is-right");

    const updateControls = () => {
      const sw = Number(scrollEl.scrollWidth) || 0;
      const cw = Number(scrollEl.clientWidth) || 0;
      const sl = Number(scrollEl.scrollLeft) || 0;
      const canLeft = sl > 2;
      const canRight = sl + cw < sw - 2;
      if (viewport.classList && typeof viewport.classList.toggle === "function") {
        viewport.classList.toggle("can-scroll-left", canLeft);
        viewport.classList.toggle("can-scroll-right", canRight);
      }
      if (leftBtn) leftBtn.disabled = !canLeft;
      if (rightBtn) rightBtn.disabled = !canRight;
    };

    const alignActiveAndControls = () => {
      if (centerActive && typeof scrollEl.querySelector === "function") {
        const activeBtn = scrollEl.querySelector(".game-top-tab.is-active");
        const sw = Number(scrollEl.scrollWidth) || 0;
        const cw = Number(scrollEl.clientWidth) || 0;
        if (activeBtn && sw > cw + 2) {
          const relLeft = activeBtn.offsetParent && scrollEl.offsetParent && activeBtn.offsetParent === scrollEl.offsetParent
            ? (Number(activeBtn.offsetLeft) || 0) - (Number(scrollEl.offsetLeft) || 0)
            : (Number(activeBtn.offsetLeft) || 0);
          const target = relLeft - (cw - (Number(activeBtn.offsetWidth) || 0)) / 2;
          scrollEl.scrollLeft = Math.max(0, Math.min(sw - cw, target));
        }
      }
      updateControls();
    };

    alignActiveAndControls();
    if (typeof requestAnimationFrame === "function") {
      requestAnimationFrame(() => alignActiveAndControls());
    }

    const alreadyBound = scrollEl.dataset ? Boolean(scrollEl.dataset.gtabBound) : Boolean(scrollEl._gtabBound);
    if (!alreadyBound) {
      if (scrollEl.dataset) scrollEl.dataset.gtabBound = "1";
      else scrollEl._gtabBound = true;

      if (typeof scrollEl.addEventListener === "function") {
        scrollEl.addEventListener("scroll", updateControls, { passive: true });
        scrollEl.addEventListener(
          "wheel",
          (e) => {
            const sw = Number(scrollEl.scrollWidth) || 0;
            const cw = Number(scrollEl.clientWidth) || 0;
            if (sw <= cw + 2) return;
            const dy = Number(e.deltaY) || 0;
            const dx = Number(e.deltaX) || 0;
            if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 0) {
              if (typeof e.preventDefault === "function") e.preventDefault();
              scrollEl.scrollLeft = Math.max(0, Math.min(sw - cw, (Number(scrollEl.scrollLeft) || 0) + dy));
              updateControls();
            }
          },
          { passive: false }
        );
      }

      const scrollByStep = (delta) => {
        if (typeof scrollEl.scrollBy === "function") {
          scrollEl.scrollBy({ left: delta, behavior: "smooth" });
        } else {
          const sw = Number(scrollEl.scrollWidth) || 0;
          const cw = Number(scrollEl.clientWidth) || 0;
          scrollEl.scrollLeft = Math.max(0, Math.min(Math.max(0, sw - cw), (Number(scrollEl.scrollLeft) || 0) + delta));
        }
        updateControls();
      };
      if (leftBtn && typeof leftBtn.addEventListener === "function") {
        leftBtn.addEventListener("click", () => scrollByStep(-180));
      }
      if (rightBtn && typeof rightBtn.addEventListener === "function") {
        rightBtn.addEventListener("click", () => scrollByStep(180));
      }
    }
  }

  if (!_gtabWindowResizeBound && typeof window !== "undefined" && typeof window.addEventListener === "function") {
    _gtabWindowResizeBound = true;
    window.addEventListener("resize", () => {
      if (typeof document !== "undefined") {
        syncGameTopTabsBars(document, { centerActive: false });
      }
    });
  }
}
