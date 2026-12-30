import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';
import {mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js';
import {warrior,hues} from './model.mjs';
import {build} from 'esbuild';
import {writeFile,copyFile} from 'node:fs/promises';

globalThis.FileReader=class {
  async readAsArrayBuffer(blob){
    this.result=await blob.arrayBuffer();
    this.onloadend();
  }
};
const dir='assets/warriors/';
for(let id=0;id<hues.length;id++){
  const mesh=warrior(id);
  mesh.geometry=mergeVertices(mesh.geometry);
  const data=await new GLTFExporter().parseAsync(mesh,{binary:true});
  await writeFile(dir+id+'.glb',new Uint8Array(data));
}
await copyFile('node_modules/three/LICENSE',dir+'THREE-LICENSE.txt');
await build({entryPoints:[dir+'scene.js'],bundle:true,format:'iife',target:'es2020',supported:{'template-literal':false},minify:true,outfile:'arena.js'});
