import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

const skies=[
 ['#184861','#0a1630','#ffd996'],['#206654','#081b27','#f8f39b'],
 ['#284f95','#0a1028','#3af7ff'],['#ad5c42','#271a3f','#ffe487'],
 ['#812952','#160c2e','#ff6d9c']
];

export function environment(scene,canvas,world,mission){
  const [fog,sky,light]=skies[world];
  canvas.style.background='radial-gradient(ellipse at 46% 74%,'+light+' 0%,'+fog+' 26%,'+sky+' 78%)';
  scene.fog=new T.Fog(fog,8,22);
  const glow=new T.PointLight(light,28,10);
  glow.position.set(0,3,-2.4);
  scene.add(glow);
  scene.add(new T.HemisphereLight(0xc4e7ff,0xc88d89,1.54));
  for(const [color,n,x,y,z] of [[0xffedcc,2.61,-4,6,4],[light,4.25,-2,4,-4],[0x79d7ff,2.4,5,2,1]]){
    const dir=new T.DirectionalLight(color,n);
    dir.position.set(x,y,z);
    scene.add(dir);
  }
  let seed=71+world;
  function rnd(){seed=seed*16807%2147483647;return seed/2147483647}
  const pieces=[];
  function add(g,c,x,y,z,w,h,d,r=0){
    if(g.index)g=g.toNonIndexed();
    g.scale(w,h,d).rotateY(r).translate(x,y,z);
    const col=new T.Color(c), rgb=[];
    for(let i=0;i<g.attributes.position.count;i++) rgb.push(col.r,col.g,col.b);
    g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
    g.deleteAttribute('uv');
    pieces.push(g);
  }
  const stone=[0x293b51,0x29463c,0x20325b,0x81483e,0x35203f][world];
  const disk=(c,x,y,z,w,h,t=1,n=12)=>add(new T.CylinderGeometry(t,1,1,n),c,x,y,z,w,h,w);
  const block=(...p)=>add(new T.BoxGeometry(),...p);
  for(let i=0;i<44;i++){
    const x=(rnd()-.5)*55,z=-10-rnd()*13;
    disk(stone,x,0,z,1.5+rnd()*4,5+rnd()*12+Math.abs(x)*.5,0,6);
  }
  for(let i=-5;i<=5;i++){
    const x=i*3.84,z=-5-rnd()*4,h=1+Math.min(Math.abs(i),3)*1.19+rnd()*2;
    const w=.53+rnd()*.54;
    if(mission===4){
      // Practice in a ring of snow-capped peaks.
      const height=3+h*.74;
      disk(0x4c6a7d,x,height/2-1,z,3.65,height,.22,6);
      disk(0xd6e8ee,x,height-.42,z,.84,1.16,0,6);
      continue;
    }
    if(mission===5){
      // Archive shelves, brass rails and floating light crystals.
      block(0x241820,x,3,z,3.81,6,.75);
      for(let k=0;k<6;k++){
        block(0xa67a45,x,k+.06,z+.5,3.79,.1,.55);
        for(let j=0;j<12;j++){
          const size=.41+rnd()*.43;
          block([0x3e6685,0x806333,0x702142,0x256a60][Math.floor(rnd()*4)],x-1.64+j*.3,k+.12+size/2,z+.52,.25,size,.33);
        }
      }
      add(new T.OctahedronGeometry(),light,x,2+rnd()*2,z+2,.185,.39,.185);
      continue;
    }
    disk(stone,x,h/2,z,w,h,1,8);
    disk(0x172438,x,h-.22,z,w*1.17,.42,1.08,8);
    if(world===1){
      for(let k=0;k<4;k++)disk(0x173f35,x,h-.8+k*.97,z,2.14-.31*k,3.82,0,7);
    }else if(world===2){
      for(let k=0;k<6;k++)disk(light,x,h*k/6,z,w*1.01,.036,1,8);
      block(light,x,h+.72,z,.043,2,.046);
    }else{
      disk(world===3?0x863531:0x152035,x,h+1,z,w*1.36,2.31,0,8);
      if(world===3) add(new T.IcosahedronGeometry(1,1),0xc67727,x,h+.394,z,w*1.25,.885,w*1.25);
      for(let k=0;k<3;k++) block(light,x,h-.864-k*1.015,z+w,.115,.435,.088);
      block(stone,x,h*.215,z-1,4,h*.53,.851);
      if(world===4)for(let s of [-1,1])disk(0x291325,x+s*w,h+1,z,w*.235,3,0,5);
    }
  }
  for(let i=-12;i<=12;i++){
    const x=i*1.32;
    block(stone,x,.139,-3,1.31,.47,.51);
    if(i%3===0){
      disk(stone,x,.555,-3,.311,1.09,.719);
      disk(0x97703e,x,1.087,-3,.38,.203);
      disk(light,x,1.44,-3,.162,.665,0);
    }
  }
  disk(0x142339,0,-.32,0,12,.621,1,48);
  for(let i=0;i<9;i++){
    const r=1+i*.82;
    add(new T.RingGeometry(r,r+(i===3?.067:.02),72).rotateX(-Math.PI/2),i===3?light:0x435165,0,0,0,1,1,1);
  }
  for(let i=0;i<40;i++){
    const a=i*Math.PI/20;
    block(0x9c7842,3.745*Math.sin(a),0,3.745*Math.cos(a),.051,.009,i%5?.126:.354,a);
  }
  scene.add(new T.Mesh(mergeGeometries(pieces),new T.MeshStandardMaterial({vertexColors:true,roughness:.78})));
}
