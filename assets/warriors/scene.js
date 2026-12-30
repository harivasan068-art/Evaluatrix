import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {warrior,hues} from './model.mjs';
import {pose} from './motion.js';
import {environment} from './environment.js';
import {paint} from './canvas.js';

function release(root){
  root.traverse(node=>{
    node.geometry?.dispose();
    node.material?.dispose();
    node.skeleton?.dispose();
  });
}

window.createArena=function(container,{hero=0,world=0,mission=-1,enemy=0,preview=false,quality='auto',reduced=false,skin=false}={}){
  const level=quality==='auto'?(innerWidth<760 || navigator.hardwareConcurrency<=4?'low':'medium'):quality;
  const canvas=document.createElement('canvas');
  canvas.setAttribute('aria-hidden','true');
  canvas.style.cssText='width:100%;height:100%;display:block';
  container.prepend(canvas);
  const gl=canvas.getContext('webgl2',{alpha:true,antialias:level!=='low'});
  const renderer=gl&&new T.WebGLRenderer({canvas,context:gl,alpha:true});
  const ctx=!renderer&&canvas.getContext('2d');
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(30,1,.05,60);
  environment(scene,canvas,world,mission);
  const actors=[];
  let stopped=false,frame,last=-1000,action='',phase=1,start=performance.now(),W,H;
  const density=Math.min(devicePixelRatio,level==='high'?2:level==='low'?1:1.35);
  const resize=()=>{
    W=Math.max(1,container.clientWidth); H=Math.max(1,container.clientHeight);
    canvas.width=Math.round(W*density);canvas.height=Math.round(H*density);
    renderer?.setSize(canvas.width,canvas.height,false);
    camera.aspect=W/H;
    camera.updateProjectionMatrix();
    last=-1000;
  };
  const observer=new ResizeObserver(resize);
  observer.observe(container);
  resize();

  function add(kind,side){
    const shadow=new T.Mesh(new T.CircleGeometry(1,32),new T.MeshBasicMaterial({color:0x050810,transparent:true,opacity:.63}));
    shadow.rotation.x=-Math.PI/2;
    shadow.scale.set(.81,.432,1);
    shadow.position.y=.014;
    scene.add(shadow);
    const view={side,kind,boss:side===-1&&enemy===3,preview,shadow};
    actors.push(view);
    function attach(mesh){
      if(stopped){release(mesh);return}
      if(view.mesh){scene.remove(view.mesh);release(view.mesh)}
      view.mesh=mesh;
      mesh.material.fog=false;
      if(side===1&&skin)mesh.material.color.setHex(0xf998bf);
      if(side===-1&&enemy===1)mesh.material.color.setHex(0xffaea6);
      if(side===-1&&enemy===2)mesh.material.color.setHex(0xb7b2ff);
      view.bones=Object.fromEntries(mesh.skeleton.bones.map(b=>[b.name,b]));
      mesh.frustumCulled=false;
      scene.add(mesh);
      last=-1000;
    }
    if(location.protocol.startsWith('http')){
      new GLTFLoader().load('assets/warriors/'+kind+'.glb',g=>attach(g.scene.children[0]),undefined,()=>{if(!stopped)attach(warrior(kind))});
    }else attach(warrior(kind));
  }
  add(hero,1);
  if(!preview)add(6+world,-1);

  const trail=new T.Mesh(new T.RingGeometry(1.36,1.484,34,1,-1.22,2.44),new T.MeshBasicMaterial({transparent:true,side:T.DoubleSide}));
  const shield=new T.Mesh(new T.SphereGeometry(.98,20,12),new T.MeshBasicMaterial({color:0x29ffd4,wireframe:true,transparent:true,opacity:.365}));
  const n=level==='low'||innerWidth<640?24:82;
  const dots=new T.BufferGeometry(), coords=new T.Float32BufferAttribute(new Float32Array(n*3),3);
  dots.setAttribute('position',coords);
  const sparks=new T.Points(dots,new T.PointsMaterial({color:0xffcf81,size:.03,transparent:true}));
  sparks.frustumCulled=false;
  const orb=new T.Mesh(new T.IcosahedronGeometry(.21,1),new T.MeshBasicMaterial());
  scene.add(sparks,trail,shield,orb);
  function tick(now){
    if(stopped)return;
    frame=requestAnimationFrame(tick);
    const idle=now-start>980;
    if(document.hidden || (reduced&&idle&&last>start+970) ||
       now-last<(reduced?95:ctx?idle?128:66:idle||level==='low'?32:15))return;
    last=now;
    const p=Math.min(1,Math.max(0,(now-start)/950)),t=reduced?0:now*.001;
    const enemyTurn=action==='hurt'||action==='block';
    const impact=(enemyTurn||action==='hit'||action==='special')&&p>.36&&p<.83;
    const burst=impact&&!reduced?(p-.36)/.47:0;
    const zoom=preview?Math.max(3.85,2.61/camera.aspect):Math.max(4.46,6.18/camera.aspect);
    const dist=preview?0:Math.min(4.8,zoom*camera.aspect*.253);
    const shake=burst?.056*Math.sin(t*81)*(1-burst):0;
    camera.position.set(shake,2.055+shake+(reduced?0:Math.sin(t*.66)*.119),zoom*1.87-(action==='phase'&&!reduced?Math.sin(p*Math.PI)*.658:burst*.38));
    camera.lookAt(0,1.546,0);
    for(const actor of actors){
      if(!actor.mesh)continue;
      actor.distance=dist;
      pose(actor,t,action,p,phase,reduced);
      actor.shadow.position.x=actor.mesh.position.x;
    }
    const dir=enemyTurn?-1:1;
    const kind=enemyTurn?6+world:hero;
    orb.visible=!reduced&&p>.12&&p<.50&&
      (action==='special'||((enemyTurn||action==='hit')&&[3,7,10].includes(kind)));
    orb.material.color.setHex(hues[kind]);
    orb.position.set(dir*dist*((p-.12)*5.26-1),1.56+Math.sin((p-.12)*8.28)*.72,.54);
    orb.scale.setScalar(phase===3?1.69:1.16);
    trail.visible=!!burst&&burst<.78;
    trail.rotation.set(.37,enemyTurn?Math.PI:0,.835-burst*1.78);
    trail.position.set(dir*(dist-1.626),1.556,.326);
    trail.material.color.setHex(hues[kind]);
    trail.material.opacity=1-burst;
    trail.scale.setScalar(action==='special'?1.284:1);
    shield.visible=action==='block'&&p<.763;
    shield.position.set(-dist,1.464,0);
    for(let i=0;i<n;i++){
      const angle=i*2.398, r=(i%9+2)*.221;
      if(burst)coords.setXYZ(i,dir*dist+burst*r*Math.cos(angle),1.54+burst*r*Math.sin(angle)-burst*burst,.514+burst*r);
      else coords.setXYZ(i,Math.cos(angle+t*.056)*r*6,(i*.485+t*.133)%4.56,-.81+Math.sin(i)*2.77);
    }
    coords.needsUpdate=true;
    sparks.material.size=burst?.075:.024;
    sparks.material.opacity=burst?1-burst:.63;
    if(ctx)paint(ctx,actors,camera,canvas.width,canvas.height);
    else renderer.render(scene,camera);
  }
  tick(performance.now());
  return {
    play(name,next=phase){action=name;phase=next;start=performance.now()},
    dispose(){
      if(stopped)return;
      stopped=true;
      observer.disconnect();
      cancelAnimationFrame(frame);
      release(scene);
      renderer?.dispose();
      renderer?.forceContextLoss();
      canvas.remove();
    }
  };
};
