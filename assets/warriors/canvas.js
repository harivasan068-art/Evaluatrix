import * as T from 'three';

// Reduced frame-rate 2D painter for browsers without WebGL2.
export function paint(ctx,actors,camera,w,h) {
  ctx.clearRect(0,0,w,h);
  ctx.fillStyle='#122338';
  for(let i=0;i<15;i++){
    const top=h*(.4+.2*Math.cos(i*7.7));
    ctx.fillRect(i*w/14,top,w/22,h);
  }
  ctx.fillStyle='#22384b';
  ctx.fillRect(0,h*.69,w,h);
  camera.updateMatrixWorld();
  for(const {mesh} of actors){
    mesh.updateMatrixWorld(true);
    const {position,color,skinIndex}=mesh.geometry.attributes;
    const mats=mesh.skeleton.bones.map((bone,i)=>new T.Matrix4().multiplyMatrices(bone.matrixWorld,mesh.skeleton.boneInverses[i]));
    const points=[];
    for(let i=0;i<position.count;i++){
      const p=new T.Vector3().fromBufferAttribute(position,i).applyMatrix4(mats[skinIndex.getX(i)]).project(camera);
      points.push(p);
    }
    const faces=[], ab=new T.Vector3(), ac=new T.Vector3(), idx=mesh.geometry.index;
    for(let i=0;i<(idx?.count||points.length);i+=3){
      const n=idx?idx.getX(i):i, a=points[n], b=points[idx?idx.getX(i+1):i+1], c=points[idx?idx.getX(i+2):i+2];
      const normal=ab.subVectors(b,a).cross(ac.subVectors(c,a)).normalize();
      if(normal.z<=0)continue;
      const fill=new T.Color().fromBufferAttribute(color,n).multiplyScalar(.71+.368*normal.y-.165*normal.x).add(mesh.material.emissive);
      faces.push([a,b,c,fill.getStyle(),a.z+b.z+c.z]);
    }
    faces.sort((a,b)=>b[4]-a[4]);
    ctx.lineWidth=.54;
    for(const [a,b,c,col] of faces){
      ctx.beginPath();
      ctx.moveTo((1+a.x)*w/2,(1-a.y)*h/2);
      ctx.lineTo((1+b.x)*w/2,(1-b.y)*h/2);
      ctx.lineTo((1+c.x)*w/2,(1-c.y)*h/2);
      ctx.closePath();
      ctx.strokeStyle=ctx.fillStyle=col;
      ctx.fill();ctx.stroke();
    }
  }
}
