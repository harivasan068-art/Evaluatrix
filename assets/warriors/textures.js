import * as T from 'three';

// Deterministic hash & smooth value noise for offline tileable PBR maps.
function hash(x, y, seed) {
  let n = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(seed, 1442695041);
  n = (n ^ (n >>> 13)) | 0;
  n = Math.imul(n, 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
}

function tileNoise(u, v, period, seed) {
  const x = u * period, y = v * period;
  const x0 = Math.floor(x), y0 = Math.floor(y);
  const fx = x - x0, fy = y - y0;
  const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
  const ix0 = ((x0 % period) + period) % period;
  const iy0 = ((y0 % period) + period) % period;
  const ix1 = (ix0 + 1) % period, iy1 = (iy0 + 1) % period;
  const a = hash(ix0, iy0, seed), b = hash(ix1, iy0, seed);
  const c = hash(ix0, iy1, seed), d = hash(ix1, iy1, seed);
  return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
}

function fbm(u, v, basePeriod, seed, octaves = 4) {
  let sum = 0, amp = 0.5, norm = 0, p = basePeriod;
  for (let i = 0; i < octaves; i++) {
    sum += tileNoise(u, v, p, seed + i * 31) * amp;
    norm += amp;
    amp *= 0.5;
    p *= 2;
  }
  return sum / norm;
}

function heightToNormal(height, size, strength = 2.4) {
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const xm = (x - 1 + size) % size, xp = (x + 1) % size;
      const ym = (y - 1 + size) % size, yp = (y + 1) % size;
      const dx = (height[y * size + xp] - height[y * size + xm]) * strength;
      const dy = (height[yp * size + x] - height[ym * size + x]) * strength;
      const nx = -dx, ny = -dy, nz = 1.0;
      const len = Math.hypot(nx, ny, nz) || 1;
      const idx = (y * size + x) * 4;
      data[idx] = Math.round(((nx / len) * 0.5 + 0.5) * 255);
      data[idx + 1] = Math.round(((ny / len) * 0.5 + 0.5) * 255);
      data[idx + 2] = Math.round(((nz / len) * 0.5 + 0.5) * 255);
      data[idx + 3] = 255;
    }
  }
  const tex = new T.DataTexture(data, size, size, T.RGBAFormat);
  tex.wrapS = tex.wrapT = T.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

function makeCanvasTex(size, drawFn, isColor = true) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  drawFn(ctx, size);
  const tex = new T.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = T.RepeatWrapping;
  if (isColor) tex.colorSpace = T.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function makeDataGray(values, size) {
  const data = new Uint8Array(size * size * 4);
  for (let i = 0; i < size * size; i++) {
    const v = Math.max(0, Math.min(255, Math.round(values[i] * 255)));
    const idx = i * 4;
    data[idx] = data[idx + 1] = data[idx + 2] = v;
    data[idx + 3] = 255;
  }
  const tex = new T.DataTexture(data, size, size, T.RGBAFormat);
  tex.wrapS = tex.wrapT = T.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

const stonePalettes = [
  { base: [36, 56, 80], mortar: [16, 26, 40], rune: '#ffd584', vein: [65, 118, 162] },   // Numbers
  { base: [34, 66, 56], mortar: [14, 30, 26], rune: '#a8ffbf', vein: [58, 118, 92] },    // Logic
  { base: [26, 40, 74], mortar: [11, 18, 36], rune: '#3df7ff', vein: [64, 112, 198] },   // Code
  { base: [104, 58, 52], mortar: [44, 24, 28], rune: '#ffd88a', vein: [158, 96, 78] },   // Words
  { base: [50, 28, 62], mortar: [20, 10, 28], rune: '#ff5d9e', vein: [118, 58, 134] }    // Final Ascension
];

export function createPBRLibrary(world = 0, level = 'medium') {
  const size = level === 'high' ? 512 : level === 'low' ? 128 : 256;
  const pal = stonePalettes[world] || stonePalettes[0];
  const all = [];
  const track = t => (all.push(t), t);

  // 1. Stone Masonry PBR (pillars, walls, arches, steps)
  const stoneH = new Float32Array(size * size);
  const stoneRough = new Float32Array(size * size);
  const stoneColor = makeCanvasTex(size, (ctx, s) => {
    const img = ctx.createImageData(s, s);
    const rows = 4, cols = 2;
    for (let y = 0; y < s; y++) {
      const v = y / s;
      const row = Math.floor(v * rows);
      const ry = (v * rows) % 1;
      for (let x = 0; x < s; x++) {
        const u = x / s;
        const offset = (row % 2) * 0.5;
        const rx = ((u * cols + offset) % 1);
        const edgeX = Math.min(rx, 1 - rx) * cols;
        const edgeY = Math.min(ry, 1 - ry) * rows;
        const bevel = Math.min(1, Math.min(edgeX, edgeY) / 0.14);
        const grain = fbm(u, v, 8, 11 + world * 7, 4);
        const micro = tileNoise(u, v, 24, 97 + world);
        const blockTint = 0.88 + hash(Math.floor(u * cols + offset), row, 53 + world) * 0.24;
        const h = bevel * (0.62 + grain * 0.3 + micro * 0.08);
        const i = y * s + x;
        stoneH[i] = h;
        stoneRough[i] = Math.max(0.28, Math.min(0.95, 0.72 + (1 - bevel) * 0.22 - grain * 0.18));
        const mix = bevel < 0.2 ? 0 : (bevel - 0.2) / 0.8;
        const vein = Math.pow(Math.max(0, 1 - Math.abs(fbm(u * 2, v, 6, 31 + world, 3) - 0.5) * 8), 2) * 0.38;
        const r = (pal.mortar[0] * (1 - mix) + (pal.base[0] * (0.78 + grain * 0.44) + pal.vein[0] * vein) * mix) * blockTint;
        const g = (pal.mortar[1] * (1 - mix) + (pal.base[1] * (0.78 + grain * 0.44) + pal.vein[1] * vein) * mix) * blockTint;
        const b = (pal.mortar[2] * (1 - mix) + (pal.base[2] * (0.78 + grain * 0.44) + pal.vein[2] * vein) * mix) * blockTint;
        const idx = i * 4;
        img.data[idx] = Math.max(0, Math.min(255, Math.round(r)));
        img.data[idx + 1] = Math.max(0, Math.min(255, Math.round(g)));
        img.data[idx + 2] = Math.max(0, Math.min(255, Math.round(b)));
        img.data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }, true);
  stoneColor.repeat.set(2, 2);
  const stoneNormal = track(heightToNormal(stoneH, size, 3.2));
  stoneNormal.repeat.set(2, 2);
  const stoneRoughMap = track(makeDataGray(stoneRough, size));
  stoneRoughMap.repeat.set(2, 2);
  track(stoneColor);

  // 2. Sanctum Radial Rune Floor PBR (semi-transparent over planar reflector!)
  const floorSize = level === 'high' ? 1024 : 512;
  const floorH = new Float32Array(floorSize * floorSize);
  const floorRough = new Float32Array(floorSize * floorSize);
  const floorColor = track(makeCanvasTex(floorSize, (ctx, s) => {
    const cx = s / 2, cy = s / 2;
    const img = ctx.createImageData(s, s);
    for (let y = 0; y < s; y++) {
      for (let x = 0; x < s; x++) {
        const u = x / s, v = y / s;
        const dx = (x - cx) / cx, dy = (y - cy) / cy;
        const rad = Math.hypot(dx, dy);
        const ang = Math.atan2(dy, dx);
        const ringSeam = Math.min(Math.abs(((rad * 6) % 1) - 0.5) * 2, 1);
        const segCount = Math.max(8, Math.round(rad * 16) * 2);
        const angSeam = Math.abs((((ang + Math.PI) / (Math.PI * 2) * segCount) % 1) - 0.5) * 2;
        const bevel = Math.min(1, Math.min((1 - ringSeam) * 14, (1 - angSeam) * 12));
        const n = fbm(u, v, 8, 211 + world * 13, 4);
        const puddle = fbm(u, v, 4, 307 + world, 3);
        const wetness = puddle > 0.54 ? Math.min(1, (puddle - 0.54) * 5) : 0;
        const i = y * s + x;
        floorH[i] = bevel * (0.72 + n * 0.28);
        // Polished damp marble & puddle patches catch crisp planar reflections.
        floorRough[i] = Math.max(0.05, Math.min(0.84, (0.36 + (1 - bevel) * 0.36 - n * 0.14) * (1 - wetness * 0.8)));
        const idx = i * 4;
        const shade = (0.74 + n * 0.34) * (0.7 + bevel * 0.3) * (1 - wetness * 0.2);
        img.data[idx] = Math.max(0, Math.min(255, Math.round((pal.base[0] * 0.72 + pal.vein[0] * 0.28) * shade)));
        img.data[idx + 1] = Math.max(0, Math.min(255, Math.round((pal.base[1] * 0.72 + pal.vein[1] * 0.28) * shade)));
        img.data[idx + 2] = Math.max(0, Math.min(255, Math.round((pal.base[2] * 0.72 + pal.vein[2] * 0.28) * shade)));
        img.data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    // Crisp antialiased gold filigree rings
    ctx.strokeStyle = pal.rune;
    ctx.globalAlpha = 0.34;
    ctx.lineWidth = s * 0.003;
    for (const f of [0.22, 0.38, 0.56, 0.74, 0.91]) {
      ctx.beginPath();
      ctx.arc(cx, cy, cx * f, 0, Math.PI * 2);
      ctx.stroke();
    }
  }, true));
  const floorNormal = track(heightToNormal(floorH, floorSize, 1.8));
  floorNormal.generateMipmaps = true;
  floorNormal.minFilter = T.LinearMipmapLinearFilter;
  const floorRoughMap = track(makeDataGray(floorRough, floorSize));
  const floorEmissive = track(makeCanvasTex(floorSize, (ctx, s) => {
    const cx = s / 2, cy = s / 2;
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, s, s);
    ctx.strokeStyle = pal.rune;
    ctx.lineCap = 'round';
    // Glowing concentric magic circles
    ctx.lineWidth = s * 0.0055;
    ctx.globalAlpha = 0.9;
    ctx.beginPath(); ctx.arc(cx, cy, cx * 0.56, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = s * 0.0028;
    ctx.globalAlpha = 0.52;
    ctx.beginPath(); ctx.arc(cx, cy, cx * 0.38, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, cx * 0.74, 0, Math.PI * 2); ctx.stroke();
    // Procedural rune sigil ticks around inner & outer circle
    ctx.lineWidth = s * 0.0038;
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const r0 = cx * (i % 2 === 0 ? 0.51 : 0.53);
      const r1 = cx * (i % 2 === 0 ? 0.61 : 0.59);
      ctx.globalAlpha = i % 3 === 0 ? 0.92 : 0.4;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx.stroke();
    }
    // 6-point geometric compass star
    ctx.globalAlpha = 0.45;
    ctx.lineWidth = s * 0.003;
    for (let offset = 0; offset < 2; offset++) {
      ctx.beginPath();
      for (let i = 0; i <= 3; i++) {
        const a = (i * 2 + offset) * Math.PI / 3;
        const px = cx + Math.cos(a) * cx * 0.37;
        const py = cy + Math.sin(a) * cx * 0.37;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }
  }, true));

  // 3. Hammered Armor & Brushed Metal PBR (heroes, enemies, brass/gold rings)
  const armorH = new Float32Array(size * size);
  const armorRough = new Float32Array(size * size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size, v = y / size;
      const brushed = tileNoise(u * 0.25, v * 4, 16, 409) * 0.45;
      const hammered = fbm(u, v, 10, 503, 3) * 0.55;
      const i = y * size + x;
      armorH[i] = brushed * 0.35 + hammered * 0.65;
      armorRough[i] = Math.max(0.18, Math.min(0.68, 0.3 + hammered * 0.28 - brushed * 0.1));
    }
  }
  const armorNormal = track(heightToNormal(armorH, size, 1.5));
  const armorRoughMap = track(makeDataGray(armorRough, size));

  // 4. Soft radial contact shadow decal texture
  const shadowTex = track(makeCanvasTex(128, (ctx, s) => {
    const grad = ctx.createRadialGradient(s / 2, s / 2, s * 0.04, s / 2, s / 2, s * 0.48);
    grad.addColorStop(0, 'rgba(2, 6, 14, 0.85)');
    grad.addColorStop(0.5, 'rgba(2, 6, 14, 0.42)');
    grad.addColorStop(1, 'rgba(2, 6, 14, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, s, s);
  }, true));
  shadowTex.wrapS = shadowTex.wrapT = T.ClampToEdgeWrapping;

  // 5. Soft circular spark glow texture (eliminates square pixel bloom flares!)
  const sparkTex = track(makeCanvasTex(64, (ctx, s) => {
    const grad = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s * 0.48);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.28, 'rgba(255, 240, 200, 0.85)');
    grad.addColorStop(0.65, 'rgba(255, 195, 110, 0.28)');
    grad.addColorStop(1, 'rgba(255, 180, 90, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, s, s);
  }, true));
  sparkTex.wrapS = sparkTex.wrapT = T.ClampToEdgeWrapping;

  return {
    stone: { map: stoneColor, normalMap: stoneNormal, roughnessMap: stoneRoughMap },
    floor: { map: floorColor, normalMap: floorNormal, roughnessMap: floorRoughMap, emissiveMap: floorEmissive },
    armor: { normalMap: armorNormal, roughnessMap: armorRoughMap },
    shadow: shadowTex,
    spark: sparkTex,
    runeHex: pal.rune,
    dispose() { for (const t of all) t.dispose(); }
  };
}
