import * as T from 'three';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {ShaderPass} from 'three/addons/postprocessing/ShaderPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';

// Per-kingdom cinematic color grading profiles (lift/gain split toning, exposure, bloom).
const grades = [
  { // Kingdom of Numbers: cool sapphire shadows + warm golden amber highlights
    skyTop: 0x071329, skyMid: 0x163d5c, skyHor: 0xffd289,
    sunCol: 0xffe4aa, rayCol: 0xffd78c, exposure: 1.04,
    bloomStr: 0.44, bloomRad: 0.46, bloomThr: 0.78,
    shadowTint: [-0.025, 0.005, 0.045], highTint: [0.055, 0.028, -0.02],
    contrast: 1.08, saturation: 1.12, vignette: 0.34
  },
  { // Forest of Logic: emerald-teal shadows + sunlit warm lime highlights
    skyTop: 0x061922, skyMid: 0x175246, skyHor: 0xf4ef93,
    sunCol: 0xf8f3a8, rayCol: 0xc8ffae, exposure: 1.06,
    bloomStr: 0.42, bloomRad: 0.5, bloomThr: 0.8,
    shadowTint: [-0.02, 0.032, 0.024], highTint: [0.036, 0.045, -0.028],
    contrast: 1.07, saturation: 1.14, vignette: 0.36
  },
  { // Code Empire: deep midnight indigo + crisp electric cyan highlights
    skyTop: 0x05091d, skyMid: 0x162f66, skyHor: 0x3ef7ff,
    sunCol: 0x62f4ff, rayCol: 0x38e5ff, exposure: 1.02,
    bloomStr: 0.36, bloomRad: 0.44, bloomThr: 0.88,
    shadowTint: [-0.02, -0.005, 0.045], highTint: [-0.02, 0.036, 0.052],
    contrast: 1.1, saturation: 1.12, vignette: 0.36
  },
  { // Kingdom of Words: plum dusk shadows + rose-gold lantern highlights
    skyTop: 0x1c1230, skyMid: 0x7a3f3a, skyHor: 0xffd782,
    sunCol: 0xffdf99, rayCol: 0xffb874, exposure: 1.03,
    bloomStr: 0.34, bloomRad: 0.44, bloomThr: 0.88,
    shadowTint: [0.028, -0.015, 0.034], highTint: [0.052, 0.02, -0.028],
    contrast: 1.09, saturation: 1.12, vignette: 0.35
  },
  { // Final Ascension: obsidian violet + magenta-gold eclipse climax
    skyTop: 0x09061a, skyMid: 0x3a1339, skyHor: 0xff6296,
    sunCol: 0xff7da8, rayCol: 0xff80b4, exposure: 1.04,
    bloomStr: 0.38, bloomRad: 0.46, bloomThr: 0.88,
    shadowTint: [-0.005, -0.018, 0.048], highTint: [0.055, -0.005, 0.03],
    contrast: 1.12, saturation: 1.12, vignette: 0.4
  }
];

export function gradeFor(world) {
  return grades[world] || grades[0];
}

// Procedural atmospheric sky dome with glowing horizon, drifting mist bands & subtle stars.
export function createSkyDome(world) {
  const g = gradeFor(world);
  const mat = new T.ShaderMaterial({
    side: T.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: {
      uTop: { value: new T.Color(g.skyTop) },
      uMid: { value: new T.Color(g.skyMid) },
      uHor: { value: new T.Color(g.skyHor) },
      uTime: { value: 0 },
      uSunDir: { value: new T.Vector3(-0.18, 0.28, -0.94).normalize() }
    },
    vertexShader: `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 uTop;
      uniform vec3 uMid;
      uniform vec3 uHor;
      uniform vec3 uSunDir;
      uniform float uTime;
      varying vec3 vDir;
      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }
      void main() {
        vec3 d = normalize(vDir);
        float h = clamp(d.y * 1.15 + 0.08, 0.0, 1.0);
        vec3 col = mix(uHor * 0.92, uMid, smoothstep(0.0, 0.36, h));
        col = mix(col, uTop, smoothstep(0.28, 0.95, h));
        // Soft atmospheric cloud wisps
        float band = sin(d.x * 5.0 + uTime * 0.04) * cos(d.z * 3.8 - uTime * 0.028);
        float cloud = smoothstep(0.1, 0.9, band * 0.5 + 0.5) * smoothstep(0.04, 0.34, h) * (1.0 - smoothstep(0.45, 0.88, h));
        col += uHor * cloud * 0.14;
        // Glowing sun / moon / portal corona
        float sunAmt = max(dot(d, uSunDir), 0.0);
        col += uHor * pow(sunAmt, 14.0) * 0.65;
        col += vec3(1.0, 0.97, 0.9) * pow(sunAmt, 180.0) * 1.5;
        // Subtle high-altitude starfield
        vec2 starUv = floor(d.xz / (max(d.y, 0.12)) * 46.0);
        float st = hash21(starUv);
        float twinkle = 0.65 + 0.35 * sin(uTime * 1.8 + st * 40.0);
        if (st > 0.992 && d.y > 0.18) col += vec3(0.9, 0.95, 1.0) * twinkle * smoothstep(0.18, 0.6, d.y) * 0.9;
        gl_FragColor = vec4(col, 1.0);
      }
    `
  });
  const mesh = new T.Mesh(new T.SphereGeometry(42, 32, 20), mat);
  mesh.frustumCulled = false;
  return {
    mesh,
    update(t) { mat.uniforms.uTime.value = t; }
  };
}

// Soft diagonal volumetric light shafts (god rays) + warm haze cones.
export function createVolumetricLights(scene, world, level) {
  const g = gradeFor(world);
  const rayMat = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    side: T.DoubleSide,
    uniforms: {
      uColor: { value: new T.Color(g.rayCol) },
      uTime: { value: 0 },
      uStrength: { value: level === 'high' ? 0.22 : level === 'low' ? 0.13 : 0.18 }
    },
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewPos;
      void main() {
        vUv = uv;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mv.xyz;
        vNormalView = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uTime;
      uniform float uStrength;
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewPos;
      void main() {
        // Ultra-smooth Fresnel softening so god-ray cones vanish seamlessly at edges
        float fresnel = pow(abs(dot(vNormalView, normalize(vViewPos))), 2.85);
        float vertical = smoothstep(0.0, 0.35, vUv.y) * (1.0 - smoothstep(0.55, 1.0, vUv.y));
        float streak = 0.74 + 0.26 * sin(vUv.x * 18.84 + uTime * 0.45);
        float alpha = fresnel * vertical * streak * uStrength;
        gl_FragColor = vec4(uColor * alpha * 1.5, alpha);
      }
    `
  });

  const group = new T.Group();
  const rayCount = level === 'low' ? 2 : 4;
  const specs = [
    [-2.8, 5.4, -3.9, 0.65, 3.6, 13, 0.36, 0.16],
    [2.6, 5.6, -4.1, 0.65, 3.4, 13, -0.32, 0.18],
    [0.0, 6.2, -4.8, 0.9, 4.6, 14, 0.06, 0.2],
    [-4.8, 5.0, -5.2, 0.55, 3.2, 12.5, 0.38, 0.14]
  ];
  for (let i = 0; i < rayCount; i++) {
    const [x, y, z, rTop, rBot, h, rz, rx] = specs[i];
    const cone = new T.Mesh(new T.CylinderGeometry(rTop, rBot, h, 18, 1, true), rayMat);
    cone.position.set(x, y, z);
    cone.rotation.set(rx, 0, rz);
    cone.frustumCulled = false;
    group.add(cone);
  }
  scene.add(group);

  // Soft glowing bokeh dust / ember motes drifting through the volumetric shafts
  const moteCount = level === 'low' ? 32 : level === 'high' ? 110 : 72;
  const moteGeo = new T.BufferGeometry();
  const pos = new Float32Array(moteCount * 3);
  const seed = new Float32Array(moteCount);
  for (let i = 0; i < moteCount; i++) {
    pos[i * 3] = ((i * 73) % 100 / 100 - 0.5) * 16;
    pos[i * 3 + 1] = ((i * 41) % 100 / 100) * 6.5;
    pos[i * 3 + 2] = -6 + ((i * 59) % 100 / 100) * 10;
    seed[i] = i * 1.618;
  }
  moteGeo.setAttribute('position', new T.BufferAttribute(pos, 3));
  moteGeo.setAttribute('aSeed', new T.BufferAttribute(seed, 1));
  const moteMat = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new T.Color(g.rayCol) }
    },
    vertexShader: `
      attribute float aSeed;
      uniform float uTime;
      varying float vAlpha;
      void main() {
        vec3 p = position;
        p.x += sin(uTime * 0.25 + aSeed) * 0.45;
        p.y = mod(p.y + uTime * (0.14 + fract(aSeed) * 0.14), 6.5);
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = clamp((18.0 + fract(aSeed * 3.1) * 20.0) / max(-mv.z, 1.0), 1.5, 9.0);
        vAlpha = 0.28 + 0.52 * sin(uTime * 1.4 + aSeed * 5.0);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      varying float vAlpha;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        float glow = smoothstep(0.5, 0.0, d);
        gl_FragColor = vec4(uColor * 1.6, glow * glow * max(vAlpha, 0.08));
      }
    `
  });
  const motes = new T.Points(moteGeo, moteMat);
  motes.frustumCulled = false;
  scene.add(motes);

  return {
    update(t, reduced) {
      if (reduced) return;
      rayMat.uniforms.uTime.value = t;
      moteMat.uniforms.uTime.value = t;
    },
    setBoost(boost) {
      const base = level === 'high' ? 0.22 : level === 'low' ? 0.13 : 0.18;
      rayMat.uniforms.uStrength.value = base + boost * 0.16;
    }
  };
}

const ColorGradeShader = {
  uniforms: {
    tDiffuse: { value: null },
    uShadowTint: { value: new T.Vector3() },
    uHighTint: { value: new T.Vector3() },
    uContrast: { value: 1.08 },
    uSaturation: { value: 1.12 },
    uVignette: { value: 0.34 },
    uTime: { value: 0 }
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform vec3 uShadowTint;
    uniform vec3 uHighTint;
    uniform float uContrast;
    uniform float uSaturation;
    uniform float uVignette;
    uniform float uTime;
    varying vec2 vUv;
    void main() {
      vec4 tex = texture2D(tDiffuse, vUv);
      vec3 c = max(tex.rgb, vec3(0.0));
      // Split toning (shadows & highlights)
      float luma = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c += uShadowTint * (1.0 - smoothstep(0.0, 0.52, luma));
      c += uHighTint * smoothstep(0.38, 1.0, luma);
      // Contrast around mid-grey pivot
      c = max((c - 0.5) * uContrast + 0.5, vec3(0.0));
      // Vibrance / Saturation
      float g = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c = mix(vec3(g), c, uSaturation);
      // Gentle cinematic vignette framing the fighters
      vec2 d = (vUv - 0.5) * vec2(1.18, 1.05);
      float vig = 1.0 - dot(d, d) * uVignette * 1.45;
      c *= clamp(vig, 0.58, 1.0);
      // Subtle anti-banding film dither
      float grain = (fract(sin(dot(vUv * 512.0 + fract(uTime) * 19.0, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 0.008;
      gl_FragColor = vec4(max(c + grain, vec3(0.0)), tex.a);
    }
  `
};

// Creates selective HDR Emissive Bloom + Color Grading composer with safe fallback.
export function createPostFX(renderer, scene, camera, world, level) {
  const g = gradeFor(world);
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = g.exposure;

  if (level === 'low') {
    return {
      render() { renderer.render(scene, camera); },
      resize() {},
      update() {},
      setFlash() {},
      dispose() {}
    };
  }

  let composer = null, bloom = null, grade = null, rt = null;
  try {
    const size = new T.Vector2();
    renderer.getSize(size);
    rt = new T.WebGLRenderTarget(Math.max(1, size.x), Math.max(1, size.y), {
      type: T.HalfFloatType,
      format: T.RGBAFormat
    });
    composer = new EffectComposer(renderer, rt);
    composer.addPass(new RenderPass(scene, camera));
    bloom = new UnrealBloomPass(new T.Vector2(Math.max(1, size.x), Math.max(1, size.y)), g.bloomStr, g.bloomRad, g.bloomThr);
    composer.addPass(bloom);
    grade = new ShaderPass(ColorGradeShader);
    grade.uniforms.uShadowTint.value.set(...g.shadowTint);
    grade.uniforms.uHighTint.value.set(...g.highTint);
    grade.uniforms.uContrast.value = g.contrast;
    grade.uniforms.uSaturation.value = g.saturation;
    grade.uniforms.uVignette.value = g.vignette;
    composer.addPass(grade);
    composer.addPass(new OutputPass());
  } catch {
    rt?.dispose();
    composer = null;
  }

  return {
    render() {
      if (composer) composer.render();
      else renderer.render(scene, camera);
    },
    resize(w, h) {
      if (composer) {
        composer.setSize(w, h);
        bloom?.setSize(Math.max(1, Math.round(w * 0.5)), Math.max(1, Math.round(h * 0.5)));
      }
    },
    update(t) {
      if (grade) grade.uniforms.uTime.value = t;
    },
    setFlash(amount) {
      if (bloom) bloom.strength = g.bloomStr + amount * 0.42;
      renderer.toneMappingExposure = g.exposure + amount * 0.14;
    },
    dispose() {
      composer?.dispose();
      bloom?.dispose();
      rt?.dispose();
    }
  };
}
