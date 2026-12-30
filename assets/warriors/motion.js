// Motion is driven by elapsed time, independently of question state.
export function pose(view,time,action,p,phase,reduced){
  const {mesh,bones:b,side,kind,boss}=view;
  const own=side===1;
  const attacking=own ? action==='hit'||action==='special' : action==='hurt'||action==='block';
  const defending=own ? action==='hurt'||action==='block' : action==='hit'||action==='special';
  const fall=(action==='win'&&!own || action==='lose'&&own)?Math.min(1,p*1.7):0;
  const win=(action==='win'&&own || action==='lose'&&!own)?Math.min(1,p*2):0;
  const guard=own&&action==='block';
  const wind=attacking ? Math.max(0,Math.sin(Math.PI*Math.min(1,p/.398))) : 0;
  const strike=attacking ? Math.sin(Math.PI*Math.min(1,Math.max(0,(p-.332)/.44))) : 0;
  const run=attacking&&!reduced ? Math.min(1,p*3.2,(1-p)*2.65):0;
  const recoil=defending&&p>.42 ? Math.sin(Math.PI*Math.min(1,(p-.42)*2.9)):0;
  const rage=boss&&action==='phase'?Math.sin(Math.PI*p):0;
  const idle=reduced?0:Math.sin(time*2.72+side);
  const entering=!own&&!action&&!reduced?(1-p):0;
  const step=run*Math.sin(6*Math.PI*p)+entering*.65*Math.sin(5*Math.PI*p);
  const variant=boss ? kind-6 : kind;
  const spin=variant===1&&!reduced&&attacking ? Math.PI*2*Math.min(1,p*1.98):0;
  mesh.rotation.y=side*(view.preview?-.46+idle*.12:1.016)+spin;
  const cast=kind===3 || kind===7 || kind===10;
  const dodge=guard&&!reduced?.46*recoil:0;
  mesh.position.x=side*(-view.distance+run*(cast?.12:view.distance*2-1.58)-recoil*.184-entering*1.87-dodge);
  mesh.position.y=run*(variant===4?.486:boss&&variant===0?.304:.086)*Math.abs(Math.sin(3*Math.PI*p));
  mesh.scale.setScalar((boss?1.106:1)+rage*.077);
  b.hips.position.y=1.29-.19*run-.894*fall+.023*idle;
  b.hips.rotation.x=-fall*1.18;
  b.spine.rotation.x=.053+idle*.026+.34*strike-.241*wind-(guard?.074:.384)*recoil-.25*win;
  b.spine.rotation.y=.107+.54*wind-.617*strike+dodge;
  b.spine.rotation.z=boss&&variant===2?.412*strike:0;
  b.helm.rotation.x=-.044+idle*.052-.183*recoil+.47*fall;
  b.mantle.rotation.x=.11+idle*.056+run*.431;
  for(const s of [-1,1]){
    const key=s===1?'left':'right';
    const weapon=s===-1 || kind===1 || kind===8;
    const swing=weapon ? strike : 0;
    const raise=weapon?wind+win+rage:boss&&variant===4?wind+strike:0;
    b[key+'Leg'].rotation.set(-.186+s*(.217+step*.529),s*.221,s*.167);
    b[key+'Calf'].rotation.x=.367+Math.max(0,s*step*.435);
    b[key+'Arm'].rotation.set(-.155+s*.139-raise*1.711-swing*1.26-(guard&&!weapon?.686:0),-s*.108,s*(.201+raise*.329+swing*(variant===0?.308:.091)));
    b[key+'Fore'].rotation.x=-.786+.062*idle-.221*s+.47*swing-.248*raise;
    const grip=b[key+'Grip'];
    grip.rotation.x=weapon?(cast?.947:1.21)+raise*.981+swing*(cast?1.93:2.926):.342;
    grip.rotation.y=weapon?0:-.661;
    grip.rotation.z=weapon&&view.preview?.107:0;
  }
  mesh.material.emissive.setRGB(recoil*(guard?0:.82)+rage*.45,guard?recoil:.037*phase,.054*phase);
}
