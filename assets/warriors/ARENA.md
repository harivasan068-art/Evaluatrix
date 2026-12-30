# Knowledge Warriors arena

Run `npm ci` and `npm run build:arena` at the project root to regenerate
`arena.js`, `0.glb` through `10.glb`, and `THREE-LICENSE.txt`.
Commit those files for the static Pages deployment.

The original character designs in `model.mjs` use hard-surface armour
with rigid weights and named bones. Models 0–5 are heroes. Models 6–10
are opponents for the five worlds. `motion.js` drives those bones at
runtime. The GLBs contain the rig and mesh, with no baked clips.
The scene uses original procedural scenery, vertex colours and flat
shading without external textures. Three.js, GLTFLoader, GLTFExporter
and the geometry utilities are covered by the adjacent MIT license.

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
