import * as T from 'three';

export const hues = [0x23f1e8,0xbd89ff,0xffb347,0x60caff,0xff463c,0x38ffcd,0xff5d25,0x9bff63,0xff245b,0xffb453,0xf960ff];

// Rigid plate armour. Each vertex belongs to the joint under its plate.
export function warrior(kind) {
  const enemy=kind>=6, heavy=kind===2 || kind===6;
  const gold=enemy ? 0xb5804c : 0xffc460, dark=0x101828, leather=0x361f21;
  const plate=[0x9badc5,0x534b76,0xb6aa84,0x43447f,0x842e36,0xa0bfcd,0x775647,0x455756,0x47516e,0x90382e,0x432e67][kind];
  const cloth=[0x006779,0x48246b,0x721f2a,0x264086,0x301734,0x173452][kind] || 0x41132a;
  const gem=hues[kind], bones=[], pos=[], rgb=[], joints=[], weights=[];
  function bone(name,parent,x,y,z){
    const b=new T.Bone();
    b.name=name;
    b.position.set(x,y,z);
    parent?.add(b);
    bones.push(b);
    return b;
  }
  function part(b,g,c,x,y,z,w,h,d,rx=0,ry=0,rz=0){
    if(g.index) g=g.toNonIndexed();
    const col=new T.Color(c), origin=b.getWorldPosition(new T.Vector3());
    g.scale(w,h,d).rotateX(rx).rotateY(ry).rotateZ(rz).translate(x+origin.x,y+origin.y,z+origin.z);
    pos.push(...g.attributes.position.array);
    for(let i=0;i<g.attributes.position.count;i++){
      rgb.push(col.r,col.g,col.b);
      joints.push(bones.indexOf(b),0,0,0);
      weights.push(1,0,0,0);
    }
  }
  const band=(b,c,x,y,z,w,h,d,t=1,...r)=>part(b,new T.CylinderGeometry(t,1,1,10),c,x,y,z,w,h,d,...r);
  const cut=(b,c,...v)=>part(b,new T.OctahedronGeometry(),c,...v);
  const orb=(b,c,...v)=>part(b,new T.IcosahedronGeometry(1,1),c,...v);
  const root=bone('hips',null,0,1.29,0);
  const body=bone('spine',root,0,.10,0);
  const head=bone('helm',body,0,.94,0);
  const cape=bone('mantle',body,0,.88,-.22);
  band(cape,cloth,0,-.98,-.33,.79,1.97,.115,.48,.36);
  band(cape,gold,0,-1.91,-.67,.79,.05,.12,1,.36);
  band(root,cloth,0,-.16,0,.435,kind===3?1.38:.49,.305,.65);
  band(root,leather,0,.10,0,.34,.154,.257);
  cut(root,gold,0,.10,.266,.115,.1,.04);
  band(body,dark,0,.42,0,.265,.74,.199,1.53);
  for(let j=0;j<3;j++) band(body,plate,0,.17+j*.11,0,.277+j*.022,.093,.222,1.09);
  band(body,plate,0,.58,0,.335,.36,.269,1.34);
  band(body,gold,0,.754,0,.446,.042,.35);
  band(body,cloth,0,.891,0,.316,.209,.269,1.14);
  cut(body,gold,0,.622,.335,.112,.184,.049);
  cut(body,gem,0,.631,.371,.071,.116,.03);
  orb(head,kind===1?cloth:plate,0,.219,0,.296,.367,.297);
  band(head,dark,0,.21,0,.29,.143,.332);
  band(head,gold,0,.298,0,.32,.039,.355,.93);
  band(head,plate,0,.064,.055,.215,.218,.244,1.33);
  cut(head,gold,0,.181,.34,.035,.201,.035);
  if([0,2,6].includes(kind)){
    orb(head,cloth,0,.57,-.193,.09,.15,.372,.22);
    cut(head,cloth,0,.368,-.452,.109,.38,.118,.317);
  }
  if(kind===3 || kind===7){
    band(head,cloth,0,.361,0,.488,.075,.471,.93);
    band(head,plate,0,.602,0,.315,.50,.292,.04,-.18);
  }
  for(const s of [-1,1]){
    const x=s*.21;
    cut(head,gem,s*.123,.211,.323,.101,.033,.022,0,s*.36,s*.14);
    for(let j=0;j<3;j++) band(head,dark,s*(.056+.05*j),.064,.306-.018*j,.009,.098,.012);
    if(kind===4 || enemy || kind===5) {
      cut(head,kind===5?gem:gold,s*.324,.531,.14,.063,.342,.092,0,0,-s*.39);
      cut(head,gold,s*.209,.348,.209,.074,.215,.063,0,0,-s*1.19);
    }
    if(kind===4)for(let j=0;j<3;j++)band(head,plate,0,.188-j*.124,-.151,.399,.113,.185,.849);
    const leg=bone(s===1?'leftLeg':'rightLeg',root,x,-.048,0);
    const calf=bone(s===1?'leftCalf':'rightCalf',leg,0,-.586,0);
    band(leg,dark,0,-.289,0,.149,.581,.151,1.17);
    band(leg,plate,0,-.167,.029,.207,.392,.218,.816);
    band(leg,gold,0,-.35,.033,.209,.031,.223);
    orb(calf,plate,0,0,.053,.165,.164,.178);
    cut(calf,gold,0,.008,.208,.066,.099,.039);
    band(calf,plate,0,-.319,0,.116,.468,.126,1.321);
    band(calf,gold,0,-.498,0,.131,.054,.146);
    band(calf,dark,0,-.57,.077,.16,.172,.251,.844);
    orb(calf,plate,0,-.548,.174,.157,.10,.198);
    const arm=bone(s===1?'leftArm':'rightArm',body,.456*s,.659,0);
    const fore=bone(s===1?'leftFore':'rightFore',arm,0,-.435,0);
    const fist=bone(s===1?'leftGrip':'rightGrip',fore,0,-.416,0);
    band(arm,dark,0,-.248,0,.125,.486,.132,1.158);
    const size=heavy?.33:.253;
    orb(arm,plate,0,.039,0,size,size*.952,size*1.153);
    band(arm,gold,0,-.06,0,size,.053,size*1.17,1.063,0,0,s*.231);
    if(heavy || enemy)cut(arm,gold,s*.172,.202,0,.084,.236,.10,0,0,-s*.59);
    cut(arm,gem,0,.044,size*1.13,.059,.074,.026);
    band(fore,plate,0,-.191,0,.098,.342,.101,1.582);
    band(fore,gold,0,-.324,0,.113,.055,.114);
    orb(fist,dark,0,0,0,.132,.134,.123);
    if(s===1 && [0,2,6,9].includes(kind)){
      const radius=heavy?.555:.461;
      for(const [offset,color,mul] of [[.16,gold,1],[.19,cloth,.915],[.22,gold,.337],[.24,gem,.228]]){
        band(fist,color,offset,.04,0,radius*mul,.075,radius*mul,1,0,0,Math.PI/2);
      }
      for(let j=0;j<8;j++)cut(fist,gold,.245,.04+radius*.77*Math.cos(j*.785),radius*.77*Math.sin(j*.785),.04,.036,.033);
    }else if(s===-1 || kind===1 || kind===8){
      const mage=kind===3 || kind===7 || kind===10;
      const long=kind===1?.61:kind===4?1.43:1.198;
      band(fist,leather,0,mage?.083:0,0,.04,mage?2.14:.57,.041);
      cut(fist,gold,0,mage?-.966:-.293,0,.07,.117,.068);
      if(mage){
        cut(fist,gem,0,1.316,0,.137,.256,.133);
        for(const sign of [-1,1])cut(fist,gold,sign*.123,1.172,0,.061,.285,.06,.0,0,-sign*.44);
      }else{
        cut(fist,gold,0,.215,0,.104,.084,kind===4?.14:.318);
        cut(fist,gem,-.076,.215,0,.037,.058,.068);
        cut(fist,kind===5?gem:0xe3f0ff,0,.219+long*.455,0,.044,long*.55,heavy?.201:.117);
        cut(fist,enemy?gem:0x7ba6be,0,.401,0,.049,.223,.095);
      }
    }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
  g.setAttribute('skinIndex',new T.Uint16BufferAttribute(joints,4));
  g.setAttribute('skinWeight',new T.Float32BufferAttribute(weights,4));
  g.computeVertexNormals();
  const mesh=new T.SkinnedMesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.45,metalness:.44}));
  mesh.add(root);
  mesh.bind(new T.Skeleton(bones));
  return mesh;
}
