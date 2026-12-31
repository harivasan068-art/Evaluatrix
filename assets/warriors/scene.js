import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {warrior, hues} from './model.mjs';
import {pose} from './motion.js';
import {environment} from './environment.js';
import {paint} from './canvas.js';
import {createPBRLibrary} from './textures.js';
import {createPostFX} from './postfx.js';

function release(root) {
  root.traverse(node => {
    node.geometry?.dispose();
    if (Array.isArray(node.material)) node.material.forEach(m => m.dispose());
    else node.material?.dispose();
    node.skeleton?.dispose();
  });
}

window.createArena = function (container, {hero = 0, world = 0, mission = -1, enemy = 0, preview = false, quality = 'auto', reduced = false, skin = false} = {}) {
  const level = quality === 'auto' ? (innerWidth < 760 || navigator.hardwareConcurrency <= 4 ? 'low' : 'medium') : quality;
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = 'width:100%;height:100%;display:block';
  container.prepend(canvas);

  const gl = canvas.getContext('webgl2', {alpha: true, antialias: level !== 'low', powerPreference: 'high-performance'});
  const renderer = gl && new T.WebGLRenderer({canvas, context: gl, alpha: true});
  const ctx = !renderer && canvas.getContext('2d');
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(30, 1, 0.05, 80);

  // Offline procedural PBR textures & Image-Based Lighting (IBL) for realistic metallic sheen
  let pbr = null, env = null, postfx = null, envRT = null;
  if (renderer) {
    renderer.outputColorSpace = T.SRGBColorSpace;
    try {
      const pmrem = new T.PMREMGenerator(renderer);
      const room = new RoomEnvironment();
      envRT = pmrem.fromScene(room, 0.04);
      scene.environment = envRT.texture;
      scene.environmentIntensity = 0.72;
      room.dispose();
      pmrem.dispose();
    } catch {
      envRT = null;
    }
    pbr = createPBRLibrary(world, level);
    env = environment(scene, canvas, world, mission, pbr, level);
    postfx = createPostFX(renderer, scene, camera, world, level);
  } else {
    const bg=[['#184861','#0a1630','#ffd996'],['#206654','#081b27','#f8f39b'],['#284f95','#0a1028','#3af7ff'],['#ad5c42','#271a3f','#ffe487'],['#812952','#160c2e','#ff6d9c']][world]||['#184861','#0a1630','#ffd996'];
    canvas.style.background='radial-gradient(ellipse at 46% 74%,'+bg[2]+' 0%,'+bg[0]+' 26%,'+bg[1]+' 78%)';
  }

  const actors = [];
  let stopped = false, frame, last = -1000, action = '', phase = 1, start = performance.now(), W, H;
  const density = Math.min(devicePixelRatio, level === 'high' ? 2 : level === 'low' ? 1 : 1.35);

  const resize = () => {
    W = Math.max(1, container.clientWidth);
    H = Math.max(1, container.clientHeight);
    canvas.width = Math.round(W * density);
    canvas.height = Math.round(H * density);
    renderer?.setSize(canvas.width, canvas.height, false);
    postfx?.resize(canvas.width, canvas.height);
    camera.aspect = W / H;
    camera.updateProjectionMatrix();
    last = -1000;
  };
  const observer = new ResizeObserver(resize);
  observer.observe(container);
  resize();

  function add(kind, side) {
    // Soft radial contact shadow decal instead of flat harsh black ellipse
    const shadowMat = pbr
      ? new T.MeshBasicMaterial({map: pbr.shadow, transparent: true, opacity: 0.78, depthWrite: false})
      : new T.MeshBasicMaterial({color: 0x050810, transparent: true, opacity: 0.63});
    const shadow = new T.Mesh(new T.PlaneGeometry(2.1, 1.15), shadowMat);
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = 0.012;
    scene.add(shadow);
    const view = {side, kind, boss: side === -1 && enemy === 3, preview, shadow};
    actors.push(view);

    function attach(mesh) {
      if (stopped) { release(mesh); return; }
      if (view.mesh) { scene.remove(view.mesh); release(view.mesh); }
      view.mesh = mesh;
      mesh.material.fog = false;
      // Upgrade armor surface with procedural hammered metal PBR maps & IBL sheen
      if (pbr && mesh.material.isMeshStandardMaterial) {
        mesh.material.normalMap = pbr.armor.normalMap;
        mesh.material.normalScale = new T.Vector2(0.28, 0.28);
        mesh.material.roughnessMap = pbr.armor.roughnessMap;
        mesh.material.roughness = 0.42;
        mesh.material.metalness = 0.56;
        mesh.material.envMapIntensity = 0.85;
        mesh.material.needsUpdate = true;
      }
      if (side === 1 && skin) mesh.material.color.setHex(0xf998bf);
      if (side === -1 && enemy === 1) mesh.material.color.setHex(0xffaea6);
      if (side === -1 && enemy === 2) mesh.material.color.setHex(0xb7b2ff);
      view.bones = Object.fromEntries(mesh.skeleton.bones.map(b => [b.name, b]));
      mesh.frustumCulled = false;
      scene.add(mesh);
      last = -1000;
    }

    if (location.protocol.startsWith('http')) {
      new GLTFLoader().load(
        'assets/warriors/' + kind + '.glb',
        g => attach(g.scene.children[0]),
        undefined,
        () => { if (!stopped) attach(warrior(kind)); }
      );
    } else attach(warrior(kind));
  }
  add(hero, 1);
  if (!preview) add(6 + world, -1);

  // HDR emissive combat VFX (bloom beautifully under UnrealBloomPass!)
  const trail = new T.Mesh(
    new T.RingGeometry(1.32, 1.54, 42, 1, -1.25, 2.5),
    new T.MeshBasicMaterial({transparent: true, side: T.DoubleSide, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false})
  );
  const shield = new T.Mesh(
    new T.SphereGeometry(1.02, 24, 16),
    new T.MeshBasicMaterial({color: new T.Color(0x29ffd4).multiplyScalar(1.65), wireframe: true, transparent: true, opacity: 0.48, toneMapped: false})
  );
  const orb = new T.Mesh(
    new T.IcosahedronGeometry(0.22, 2),
    new T.MeshBasicMaterial({toneMapped: false})
  );
  const orbHalo = new T.Mesh(
    new T.SphereGeometry(0.42, 16, 12),
    new T.MeshBasicMaterial({transparent: true, opacity: 0.36, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false})
  );
  orb.add(orbHalo);

  // Dynamic combat impact light that splashes fighters & planar floor reflection!
  const impactLight = new T.PointLight(0xffe19c, 0, 12, 1.5);
  impactLight.position.set(0, 1.8, 0.8);
  scene.add(impactLight, trail, shield, orb);

  // Combat burst sparks (soft HDR points)
  const n = level === 'low' || innerWidth < 640 ? 28 : 96;
  const dots = new T.BufferGeometry();
  const coords = new T.Float32BufferAttribute(new Float32Array(n * 3), 3);
  dots.setAttribute('position', coords);
  const sparks = new T.Points(
    dots,
    new T.PointsMaterial({
      color: new T.Color(0xffd788).multiplyScalar(1.65),
      map: pbr?.spark || null,
      size: 0.14,
      transparent: true,
      alphaTest: 0.01,
      blending: T.AdditiveBlending,
      depthWrite: false,
      toneMapped: false
    })
  );
  sparks.frustumCulled = false;
  scene.add(sparks);

  function tick(now) {
    if (stopped) return;
    frame = requestAnimationFrame(tick);
    const idle = now - start > 980;
    if (document.hidden || (reduced && idle && last > start + 970) ||
        now - last < (reduced ? 95 : ctx ? (idle ? 128 : 66) : (idle || level === 'low' ? 32 : 16))) return;
    last = now;

    const p = Math.min(1, Math.max(0, (now - start) / 950));
    const t = reduced ? 0 : now * 0.001;
    const enemyTurn = action === 'hurt' || action === 'block';
    const impact = (enemyTurn || action === 'hit' || action === 'special') && p > 0.36 && p < 0.83;
    const burst = impact && !reduced ? (p - 0.36) / 0.47 : 0;
    const flash = burst ? Math.pow(1 - burst, 2) * (action === 'special' ? 1.0 : 0.65) : 0;

    const zoom = preview ? Math.max(3.85, 2.61 / camera.aspect) : Math.max(4.46, 6.18 / camera.aspect);
    const dist = preview ? 0 : Math.min(4.8, zoom * camera.aspect * 0.253);
    const shake = burst ? 0.062 * Math.sin(t * 81) * (1 - burst) : 0;
    camera.position.set(
      shake,
      2.02 + shake + (reduced ? 0 : Math.sin(t * 0.62) * 0.11),
      zoom * 1.87 - (action === 'phase' && !reduced ? Math.sin(p * Math.PI) * 0.65 : burst * 0.36)
    );
    camera.lookAt(0, 1.54, 0);

    for (const actor of actors) {
      if (!actor.mesh) continue;
      actor.distance = dist;
      pose(actor, t, action, p, phase, reduced);
      actor.shadow.position.x = actor.mesh.position.x;
    }

    const dir = enemyTurn ? -1 : 1;
    const kind = enemyTurn ? 6 + world : hero;
    const accent = new T.Color(hues[kind]);
    orb.visible = !reduced && p > 0.12 && p < 0.5 &&
      (action === 'special' || ((enemyTurn || action === 'hit') && [3, 7, 10].includes(kind)));
    orb.material.color.copy(accent).multiplyScalar(2.4);
    orbHalo.material.color.copy(accent).multiplyScalar(1.8);
    orb.position.set(dir * dist * ((p - 0.12) * 5.26 - 1), 1.56 + Math.sin((p - 0.12) * 8.28) * 0.72, 0.54);
    orb.scale.setScalar(phase === 3 ? 1.72 : 1.18);

    trail.visible = !!burst && burst < 0.78;
    trail.rotation.set(0.37, enemyTurn ? Math.PI : 0, 0.835 - burst * 1.78);
    trail.position.set(dir * (dist - 1.62), 1.55, 0.33);
    trail.material.color.copy(accent).multiplyScalar(2.2);
    trail.material.opacity = 1 - burst;
    trail.scale.setScalar(action === 'special' ? 1.32 : 1);

    shield.visible = action === 'block' && p < 0.763;
    shield.position.set(-dist, 1.46, 0);
    shield.rotation.y = t * 0.9;

    impactLight.position.set(dir * dist, 1.7, 0.85);
    impactLight.color.copy(accent);
    impactLight.intensity = flash * 32;

    for (let i = 0; i < n; i++) {
      const angle = i * 2.398, r = (i % 9 + 2) * 0.22;
      if (burst) {
        coords.setXYZ(i, dir * dist + burst * r * Math.cos(angle), 1.54 + burst * r * Math.sin(angle) - burst * burst, 0.51 + burst * r);
      } else {
        coords.setXYZ(i, Math.cos(angle + t * 0.056) * r * 5.5, (i * 0.48 + t * 0.14) % 4.6, -0.8 + Math.sin(i) * 2.7);
      }
    }
    coords.needsUpdate = true;
    sparks.material.size = burst ? 0.24 : 0.11;
    sparks.material.opacity = burst ? 1 - burst : 0.6;

    if (ctx) {
      paint(ctx, actors, camera, canvas.width, canvas.height);
    } else {
      env?.update(t, reduced, flash);
      postfx?.update(t);
      postfx?.setFlash(flash);
      postfx?.render();
    }
  }
  tick(performance.now());

  return {
    play(name, next = phase) { action = name; phase = next; start = performance.now(); },
    dispose() {
      if (stopped) return;
      stopped = true;
      observer.disconnect();
      cancelAnimationFrame(frame);
      env?.dispose();
      postfx?.dispose();
      pbr?.dispose();
      envRT?.dispose();
      release(scene);
      renderer?.dispose();
      renderer?.forceContextLoss();
      canvas.remove();
    }
  };
};
