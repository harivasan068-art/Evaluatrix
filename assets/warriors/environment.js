import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {Reflector} from 'three/addons/objects/Reflector.js';
import {gradeFor, createSkyDome, createVolumetricLights} from './postfx.js';

const skies = [
  ['#184861', '#0a1630', '#ffd996'],
  ['#206654', '#081b27', '#f8f39b'],
  ['#284f95', '#0a1028', '#3af7ff'],
  ['#ad5c42', '#271a3f', '#ffe487'],
  ['#812952', '#160c2e', '#ff6d9c']
];

export function environment(scene, canvas, world, mission, pbr, level = 'medium') {
  const [fog, sky, light] = skies[world] || skies[0];
  const g = gradeFor(world);
  // Keep CSS radial backdrop for Canvas 2D fallback / instant pre-frame paint
  canvas.style.background = 'radial-gradient(ellipse at 46% 74%,' + light + ' 0%,' + fog + ' 26%,' + sky + ' 78%)';
  scene.fog = new T.FogExp2(fog, mission === 4 ? 0.036 : 0.044);

  // Atmospheric procedural sky dome (captured by Planar Reflection, Bloom & Color Grading!)
  const skyDome = createSkyDome(world);
  scene.add(skyDome.mesh);

  // Dramatic 3-point + bounce cinematic lighting rig
  const key = new T.DirectionalLight(0xfff1d6, 2.75);
  key.position.set(-4.5, 7.5, 4.5);
  scene.add(key);
  const rim = new T.DirectionalLight(g.sunCol, 3.6);
  rim.position.set(-1.5, 5.2, -6.0);
  scene.add(rim);
  const fill = new T.DirectionalLight(0x7cc8ff, 1.45);
  fill.position.set(5.5, 3.0, 2.2);
  scene.add(fill);
  scene.add(new T.HemisphereLight(0xc8e7ff, 0x3b2c33, 1.15));

  const portalGlow = new T.PointLight(g.sunCol, 24, 16, 1.4);
  portalGlow.position.set(0, 3.4, -4.6);
  scene.add(portalGlow);

  // Seeded RNG for repeatable procedural architecture
  let seed = 71 + world * 17;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

  const stonePieces = [];
  const metalPieces = [];
  const glowPieces = [];
  const pushGeo = (bucket, geo, colHex, x, y, z, w, h, d, r = 0, rx = 0, rz = 0) => {
    if (geo.index) geo = geo.toNonIndexed();
    geo.scale(w, h, d);
    if (rx) geo.rotateX(rx);
    if (rz) geo.rotateZ(rz);
    if (r) geo.rotateY(r);
    geo.translate(x, y, z);
    const col = new T.Color(colHex);
    const count = geo.attributes.position.count;
    const rgb = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      rgb[i * 3] = col.r;
      rgb[i * 3 + 1] = col.g;
      rgb[i * 3 + 2] = col.b;
    }
    geo.setAttribute('color', new T.BufferAttribute(rgb, 3));
    // Ensure UVs exist for PBR normal/roughness mapping
    if (!geo.attributes.uv) {
      geo.setAttribute('uv', new T.BufferAttribute(new Float32Array(count * 2), 2));
    }
    bucket.push(geo);
  };

  const stoneCol = [0x33475e, 0x2c4d41, 0x253966, 0x8a4d41, 0x3b2447][world];
  const trimCol = [0xc99c52, 0x89aa70, 0x4cc4e0, 0xd49c54, 0xd26a9c][world];
  const stoneCyl = (x, y, z, w, h, t = 1, n = 12, c = stoneCol) =>
    pushGeo(stonePieces, new T.CylinderGeometry(t, 1, 1, n), c, x, y, z, w, h, w);
  const stoneBox = (x, y, z, w, h, d, r = 0, c = stoneCol) =>
    pushGeo(stonePieces, new T.BoxGeometry(), c, x, y, z, w, h, d, r);
  const metalCyl = (x, y, z, w, h, t = 1, n = 16, c = trimCol) =>
    pushGeo(metalPieces, new T.CylinderGeometry(t, 1, 1, n), c, x, y, z, w, h, w);
  const metalBox = (x, y, z, w, h, d, r = 0, c = trimCol) =>
    pushGeo(metalPieces, new T.BoxGeometry(), c, x, y, z, w, h, d, r);
  const glowMesh = (geo, x, y, z, w, h, d, r = 0, c = g.sunCol) =>
    pushGeo(glowPieces, geo, c, x, y, z, w, h, d, r);

  // Distant procedural mountains / spire skyline
  for (let i = 0; i < 42; i++) {
    const x = (rnd() - 0.5) * 58;
    const z = -11.5 - rnd() * 14;
    const h = 5.5 + rnd() * 13 + Math.abs(x) * 0.42;
    stoneCyl(x, h * 0.35 - 1.5, z, 1.8 + rnd() * 4.2, h, 0.08 + rnd() * 0.14, 6);
  }

  // Monumental procedural colonnade, arches, canopies & kingdom landmarks
  const pillarCount = 5;
  for (let i = -pillarCount; i <= pillarCount; i++) {
    const x = i * 3.75;
    const z = -5.4 - Math.abs(i) * 0.45 - rnd() * 1.4;
    const h = 2.6 + Math.min(Math.abs(i), 3) * 1.25 + rnd() * 1.6;
    const w = 0.58 + rnd() * 0.36;

    if (mission === 4) {
      // Snow-capped sanctuary peaks & timber dojo lanterns
      const peakH = 4.2 + h * 0.72;
      stoneCyl(x, peakH / 2 - 1.2, z, 3.8, peakH, 0.2, 6, 0x4f6d82);
      stoneCyl(x, peakH - 0.55, z, 1.05, 1.45, 0, 6, 0xdcebf2);
      if (Math.abs(i) <= 3 && i % 2 !== 0) {
        metalBox(x * 0.9, 1.4, -3.55, 0.18, 2.8, 0.18, 0, 0x6b4f35);
        metalCyl(x * 0.9, 2.75, -3.55, 0.42, 0.2, 0.2, 8, 0x8d683b);
        glowMesh(new T.OctahedronGeometry(), x * 0.9, 2.45, -3.55, 0.18, 0.28, 0.18);
      }
      continue;
    }

    if (mission === 5) {
      // Grand multi-tier archive library walls with glowing brass rails & crystals
      stoneBox(x, 3.4, z, 3.72, 6.8, 0.85, 0, 0x261a24);
      for (let k = 0; k < 6; k++) {
        metalBox(x, k + 0.15, z + 0.55, 3.72, 0.08, 0.52, 0, 0xb08249);
        for (let j = 0; j < 10; j++) {
          const bh = 0.38 + rnd() * 0.42;
          stoneBox(x - 1.55 + j * 0.34, k + 0.2 + bh / 2, z + 0.54, 0.24, bh, 0.3, 0,
            [0x3c688a, 0x8a6a35, 0x7a2448, 0x266f64][Math.floor(rnd() * 4)]);
        }
      }
      glowMesh(new T.OctahedronGeometry(), x, 2.3 + rnd() * 2.2, z + 2.0, 0.18, 0.38, 0.18);
      continue;
    }

    // Stepped plinth + fluted column + ornate capital
    stoneBox(x, 0.32, z, w * 2.45, 0.64, w * 2.45);
    metalBox(x, 0.68, z, w * 2.15, 0.12, w * 2.15);
    stoneCyl(x, h / 2 + 0.35, z, w, h, 0.88, 12);
    // Vertical decorative ribs on each pillar
    for (let f = 0; f < 4; f++) {
      const a = f * Math.PI / 2 + Math.PI / 4;
      metalBox(x + Math.cos(a) * w * 0.86, h / 2 + 0.35, z + Math.sin(a) * w * 0.86, 0.08, h * 0.88, 0.08, a);
    }
    metalCyl(x, h + 0.25, z, w * 1.24, 0.34, 1.12, 12);
    stoneBox(x, h + 0.52, z, w * 2.1, 0.28, w * 2.1);

    // Connecting arched lintels between adjacent pillars
    if (i < pillarCount && Math.abs(i) <= 3) {
      const nx = (i + 1) * 3.75;
      const midX = (x + nx) * 0.5;
      const archY = Math.min(h, 4.8) + 0.6;
      stoneBox(midX, archY, z - 0.15, 3.7, 0.42, 0.62);
      metalBox(midX, archY - 0.25, z + 0.18, 3.55, 0.08, 0.12);
    }

    // Kingdom-specific procedural crowns & emissive energy features
    if (world === 1) {
      for (let k = 0; k < 4; k++) {
        stoneCyl(x, h + 0.3 + k * 0.92, z, 2.1 - 0.32 * k, 3.4, 0, 7, 0x164438);
      }
      glowMesh(new T.SphereGeometry(0.14, 10, 8), x + (rnd() - 0.5) * 0.8, h - 0.4, z + 1.0, 1, 1, 1);
    } else if (world === 2) {
      for (let k = 1; k <= 5; k++) {
        glowMesh(new T.CylinderGeometry(1.03, 1.03, 0.045, 12), x, h * k / 5.5 + 0.3, z, w, 1, w);
      }
      glowMesh(new T.BoxGeometry(), x, h + 1.6, z, 0.06, 2.4, 0.06);
    } else {
      stoneCyl(x, h + 1.45, z, w * 1.38, 2.1, 0, 8, world === 3 ? 0x863531 : 0x1c2840);
      metalCyl(x, h + 0.68, z, w * 1.42, 0.12, 1.15, 8);
      if (world === 3) {
        glowMesh(new T.IcosahedronGeometry(1, 1), x, h + 0.95, z, w * 0.85, w * 0.62, w * 0.85, 0, 0xffae52);
      }
      for (let k = 0; k < 3; k++) {
        glowMesh(new T.BoxGeometry(), x, h - 0.45 - k * 1.02, z + w * 0.95, 0.11, 0.48, 0.09);
      }
      if (world === 4) {
        for (const s of [-1, 1]) {
          stoneCyl(x + s * w * 1.1, h + 1.5, z, w * 0.25, 3.0, 0, 6, 0x291325);
        }
      }
    }
  }

  // Carved low balustrade wall & 4 glowing corner braziers framing the combat stage
  for (let i = -11; i <= 11; i++) {
    const x = i * 1.28;
    stoneBox(x, 0.16, -3.25, 1.26, 0.48, 0.56);
    metalBox(x, 0.42, -3.25, 1.24, 0.06, 0.62);
    if (i % 3 === 0) {
      stoneCyl(x, 0.72, -3.25, 0.3, 1.0, 0.72, 10);
      metalCyl(x, 1.24, -3.25, 0.4, 0.18, 1.25, 12);
      glowMesh(new T.OctahedronGeometry(), x, 1.62, -3.25, 0.18, 0.42, 0.18);
    }
  }

  // Stepped circular outer Sanctum rim (sits cleanly BELOW the planar Reflector at y=-0.012!)
  stoneCyl(0, -0.46, 0, 12.6, 0.72, 1.02, 48, 0x162436);
  metalCyl(0, -0.078, 0, 7.6, 0.1, 1.0, 64);
  // 48 compass tick markers inlaid around the outer ring
  for (let i = 0; i < 48; i++) {
    const a = (i * Math.PI) / 24;
    metalBox(Math.sin(a) * 4.45, 0.015, Math.cos(a) * 4.45, 0.055, 0.022, i % 4 === 0 ? 0.42 : 0.18, a);
  }

  // Build merged PBR stone, metal & HDR emissive meshes
  const stoneMat = new T.MeshStandardMaterial({
    vertexColors: true,
    map: pbr.stone.map,
    normalMap: pbr.stone.normalMap,
    normalScale: new T.Vector2(0.85, 0.85),
    roughnessMap: pbr.stone.roughnessMap,
    roughness: 0.88,
    metalness: 0.08
  });
  const metalMat = new T.MeshStandardMaterial({
    vertexColors: true,
    normalMap: pbr.armor.normalMap,
    normalScale: new T.Vector2(0.5, 0.5),
    roughnessMap: pbr.armor.roughnessMap,
    roughness: 0.28,
    metalness: 0.88
  });
  const glowMat = new T.MeshBasicMaterial({
    vertexColors: true,
    color: new T.Color(1.9, 1.9, 1.9), // HDR multiplier drives selective UnrealBloomPass!
    toneMapped: false
  });
  if (stonePieces.length) scene.add(new T.Mesh(mergeGeometries(stonePieces), stoneMat));
  if (metalPieces.length) scene.add(new T.Mesh(mergeGeometries(metalPieces), metalMat));
  if (glowPieces.length) scene.add(new T.Mesh(mergeGeometries(glowPieces), glowMat));

  // Real-time Planar Reflection underneath the semi-transparent PBR rune floor!
  let reflector = null;
  if (level !== 'low') {
    try {
      const refSize = level === 'high' ? 1024 : 768;
      reflector = new Reflector(new T.CircleGeometry(7.55, 64), {
        clipBias: 0.004,
        textureWidth: refSize,
        textureHeight: refSize,
        color: 0xa6bbd4
      });
      reflector.rotation.x = -Math.PI / 2;
      reflector.position.y = -0.012;
      scene.add(reflector);
    } catch {
      reflector = null;
    }
  }

  // Semi-transparent PBR Flagstone & Glowing Rune Circle laid cleanly above the mirror plane
  const floorMat = new T.MeshStandardMaterial({
    map: pbr.floor.map,
    normalMap: pbr.floor.normalMap,
    normalScale: new T.Vector2(0.55, 0.55),
    roughnessMap: pbr.floor.roughnessMap,
    roughness: reflector ? 0.3 : 0.4,
    metalness: 0.38,
    emissive: new T.Color(pbr.runeHex),
    emissiveMap: pbr.floor.emissiveMap,
    emissiveIntensity: 1.45,
    transparent: !!reflector,
    opacity: reflector ? 0.46 : 1.0,
    depthWrite: !reflector
  });
  const floorDisc = new T.Mesh(new T.CircleGeometry(7.55, 64), floorMat);
  floorDisc.rotation.x = -Math.PI / 2;
  floorDisc.position.y = -0.004;
  scene.add(floorDisc);

  // Slowly rotating celestial / arcane sanctuary halo behind the fighters
  const haloGroup = new T.Group();
  haloGroup.position.set(0, 3.05, -5.2);
  const ringMat = new T.MeshBasicMaterial({
    color: new T.Color(g.sunCol).multiplyScalar(1.7),
    transparent: true,
    opacity: 0.72,
    toneMapped: false
  });
  const outerRing = new T.Mesh(new T.TorusGeometry(2.65, 0.045, 10, 72), ringMat);
  const innerRing = new T.Mesh(new T.TorusGeometry(1.95, 0.028, 10, 64), new T.MeshBasicMaterial({
    color: new T.Color(trimCol).multiplyScalar(1.3),
    transparent: true,
    opacity: 0.52
  }));
  haloGroup.add(outerRing, innerRing);
  scene.add(haloGroup);

  // Flickering corner brazier point lights illuminating both warriors & planar reflection
  const brazierLights = [];
  for (const bx of [-3.84, 3.84]) {
    const bl = new T.PointLight(g.rayCol, 9, 8.5, 1.8);
    bl.position.set(bx, 1.9, -2.6);
    scene.add(bl);
    brazierLights.push(bl);
  }

  // Volumetric God Rays & soft bokeh floating motes
  const volumetrics = createVolumetricLights(scene, world, level);

  return {
    update(t, reduced, flash = 0) {
      skyDome.update(reduced ? 0 : t);
      volumetrics.update(t, reduced);
      volumetrics.setBoost(flash);
      if (!reduced) {
        outerRing.rotation.z = t * 0.14;
        innerRing.rotation.z = -t * 0.22;
        innerRing.rotation.x = Math.sin(t * 0.35) * 0.28;
        floorMat.emissiveIntensity = 1.25 + Math.sin(t * 1.4) * 0.22 + flash * 1.6;
        brazierLights[0].intensity = 8.2 + Math.sin(t * 6.3) * 1.4 + flash * 10;
        brazierLights[1].intensity = 8.2 + Math.cos(t * 5.7) * 1.4 + flash * 10;
        portalGlow.intensity = 22 + Math.sin(t * 1.1) * 3.5 + flash * 16;
      } else {
        floorMat.emissiveIntensity = 1.35;
      }
    },
    dispose() {
      reflector?.getRenderTarget?.()?.dispose();
      reflector?.dispose?.();
    }
  };
}
