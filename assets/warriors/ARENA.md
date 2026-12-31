# Knowledge Warriors arena

Run `npm ci` and `npm run build:arena` at the project root to regenerate
`arena.js`, `0.glb` through `10.glb`, and `THREE-LICENSE.txt`.
Commit those files for the static Pages deployment.

The original character designs in `model.mjs` use hard-surface armour
with rigid weights and named bones. Models 0–5 are heroes. Models 6–10
are opponents for the five worlds. `motion.js` drives those bones at
runtime. The GLBs contain the rig and mesh, with no baked clips.
The scene uses original procedural architecture (`environment.js`), offline tileable PBR `CanvasTexture`/`DataTexture` sets (`textures.js`: stone masonry, radial rune sanctum floor, hammered armor and soft contact shadows), Image-Based Lighting (`RoomEnvironment` + `PMREMGenerator`), real-time planar floor reflections (`Reflector` beneath a semi-transparent PBR rune circle on medium/high quality), volumetric GLSL god-ray shafts with drifting bokeh motes, selective HDR emissive bloom (`EffectComposer` + `UnrealBloomPass`), and per-kingdom cinematic color grading (`postfx.js`: split toning, ACES Filmic tone mapping, vignette and dither). Zero external textures or network assets are required. Three.js, GLTFLoader, GLTFExporter, Reflector, post-processing passes and geometry utilities are covered by the adjacent MIT license.

`scene.js` requests just the visible models over HTTP. Local file pages
generate equivalent rigs in memory. A missing model falls back to this
generator. Browsers without WebGL2 draw projected triangles in 2D on a
simplified stage. That path omits particle effects, trails and the 3D
background. Low quality disables antialiasing, caps the pixel ratio at
one and targets 30 fps. Actual performance depends on hardware.
Ground shadows are flattened contact shapes. For a more realistic art
pass, replace the generated armour, add texture maps and author
character-specific clips. Preserve the bone names or update the pose code.

Run `node assets/warriors/arena.test.cjs` with Chrome and the
project's Playwright installation. Set `PLAYWRIGHT_PATH` to override
the Windows default. The test intercepts HTTP locally for GLB loading,
then forces Canvas rendering with generated meshes. Screenshots go to
the system temporary directory.
