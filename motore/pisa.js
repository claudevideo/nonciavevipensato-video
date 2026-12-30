import {THREE,cl,ss,lerp,back,add,box,cyl,sph,tor,grp,man,std,bas,cam,nuovo,L,cielo,nuvola,strato,albero,pino,rnd,freccia} from './bello.js';
const torre=p=>{const g=grp(p),W=std('#f3ead6',{roughness:.7}),D=std('#d8c9a8',{roughness:.8}),N=std('#8f7f66');cyl(g,1.25,.9,std('#b8a888',{roughness:1}),0,-.45,0);cyl(g,1.0,1.15,W,0,.57,0);tor(g,1.02,.06,D,0,1.15,0,Math.PI/2);const cg=new THREE.CylinderGeometry(.045,.05,.62,10);const n=24;for(let f=0;f<6;f++){const y=1.2+f*.82;cyl(g,.78,.82,N,0,y+.41,0);cyl(g,1.05,.09,W,0,y+.03,0);const I=new THREE.InstancedMesh(cg,W,n),M=new THREE.Matrix4();for(let k=0;k<n;k++){const a=k/n*Math.PI*2;M.makeTranslation(.97*Math.cos(a),y+.38,.97*Math.sin(a));I.setMatrixAt(k,M)}I.castShadow=true;g.add(I);cyl(g,1.03,.12,W,0,y+.74,0)}for(let k=0;k<12;k++){const a=k/12*Math.PI*2;box(g,.16,.5,.06,'dark',1.0*Math.cos(a),.5,1.0*Math.sin(a),.02).rotation.y=-a+Math.PI/2}cyl(g,1.05,.09,W,0,6.13,0);cyl(g,.72,1.0,W,0,6.65,0);for(let k=0;k<8;k++){const a=k/8*Math.PI*2+.2;box(g,.24,.55,.08,'dark',.7*Math.cos(a),6.6,.7*Math.sin(a),.02).rotation.y=-a+Math.PI/2}cyl(g,.8,.1,D,0,7.2,0);return g};
export function build(K){
 const A=grp(K.S);cielo(A,-26,['#3b9fc4','#a5dfe2','#ffe0a8'],3,56);nuvola(A,-5,10,-22,2);nuvola(A,5.5,7.5,-22,1.6);nuvola(A,-6,4.5,-22,1.3);
 box(A,60,.3,16,std('#7fc25e',{roughness:1}),0,-.16,-8.2,.0);strato(A,60,1.5,5,'#c79a63','#a97b48',0,-1.05,-2.4,3,.18);strato(A,60,4.4,5,'#8fa7a0','#7a948f',0,-4.0,-2.4,7,.12);
 for(let k=0;k<9;k++)albero(A,-9+k*2.3,0,-9-(k%3),1.1+.3*(k%2),['#4fa35a','#6bb85c','#3f9558'][k%3]);
 const TT=grp(A,0,0,0),T=torre(TT);const ANG=.105;
 const gm=[...Array(5)].map((_,k)=>man(A,[-2.4,-3.0,2.5,3.1,-1.9][k],-.0,[.0,-.8,.0,-.6,-1.2][k],.55));
 const pb=[...Array(12)].map((_,k)=>{const g=box(A,.62,.26,.5,std('#5b6472',{metalness:.5,roughness:.45}),0,0,0,.03);return g});
 const tub=[0,1,2,3].map(k=>{const g=grp(A,0,0,.25);const c=cyl(g,.09,5.2,std('#ff8a1f',{metalness:.2,roughness:.4}),0,0,0);const v=new THREE.ConeGeometry(.15,.5,16);const p=add(g,v,std('#3b4250',{metalness:.6}),0,-2.75,0);p.rotation.x=Math.PI;return g});
 const buc=[0,1,2,3].map(k=>{const m=sph(A,.3,std('#5e4326',{roughness:1}),0,0,.08);return m});const zol=[...Array(16)].map((_,k)=>sph(A,.12+.03*(k%3),std('#a97b48',{roughness:1}),0,0,.4));
 const fi=cyl(A,.03,6.6,bas('#ffffff'),0,3.3,1.3);const fr=[0,1].map(()=>freccia(A,0,0,1.2,1.2,Math.PI/2,'#ff8a1f'));const tr=[...Array(9)].map((_,k)=>cyl(A,.035,.9,std('#e2574c'),-3.4+k*.85,.45,1.7));const na=[0,1].map(k=>box(A,7,.07,.03,std('#ffffff'),0,.45+k*.3,1.7,.01));
 // foto con le mani
 const F=grp(K.S,60,0,0);cielo(F,-26,['#3b9fc4','#a5dfe2','#ffe0a8'],3,56);nuvola(F,-5,9,-22,2);nuvola(F,5,6.5,-22,1.6);box(F,60,.3,34,std('#7fc25e',{roughness:1}),0,-.16,-8,.0);for(let k=0;k<9;k++)albero(F,-9+k*2.3,0,-13-(k%3),1.4,['#4fa35a','#6bb85c'][k%2]);const t2=torre(grp(F,-.6,0,-7));t2.parent.rotation.z=-.075;t2.parent.scale.setScalar(.95);const mf=man(F,1.35,0,1.2,1.55),mx=man(F,-1.55,0,3.2,1.2);const tel=box(F,.25,.42,.05,'black',-1.2,1.75,3.0,.03);
 return(i,u,e,t)=>{const o=nuovo();const f=i===9;A.visible=!f;F.visible=f;
  if(f){mf.rotation.y=-.95;mf.aL.rotation.set(-1.5,0,.1);mf.aR.rotation.set(-1.5,0,-.1);mx.rotation.y=Math.PI-.35;mx.aR.rotation.z=2.2;mx.aL.rotation.set(-1.6,0,0);tel.rotation.y=.1;cam(o,[60.6,2.0,17],[60.1,2.2,15.5],[60,2.7,0],[60,2.9,0],ss(0,1,u),1);return o}
  let an=ANG;if(i===0)an=ANG+.05*ss(.1,1,u)+.012*Math.sin(t*9);if(i===1||i===2)an=ANG+.006*Math.sin(t*5);if(i===6)an=lerp(ANG,.075,ss(.15,.85,u));if(i===7)an=.075;if(i===8)an=lerp(.075,0,back(cl((u-.1)*3)));
  TT.rotation.z=-an;TT.position.set(0,-.05-(i<6?.06:0),-.35);
  gm.forEach((m,k)=>{const c=i===0?1:0;m.visible=i===0||i===8||i===7;const s=k<2||k===4?-1:1;m.position.x=[-2.0,-2.5,1.9,2.5,-1.5][k]+(c?s*u*1.3:0);m.position.y=c?.08*Math.abs(Math.sin(t*11+k)):0;m.rotation.y=c?s*1.4:-s*.9;m.aL.rotation.z=c?-2.6+.4*Math.sin(t*10+k):-.3;m.aR.rotation.z=c?2.6-.4*Math.sin(t*10+k):i===8&&u>.4?.3:.3;m.h.rotation.x=c?0:-.35;m.h.rotation.z=i===8&&u>.4?.35*Math.sin(t*2+k):0});
  pb.forEach((b,k)=>{b.visible=i===3;const q=cl(u*2.6-k*.13);b.position.set(-2.55+(k%4)*.42-.1,.14+Math.floor(k/4)*.28+(1-ss(0,1,q))*5,.3+.25*((k*7)%2));});
  const dr=i===4?ss(.1,.8,u):i===5?1:0;tub.forEach((g,k)=>{g.visible=i===4||i===5;const a=-.62;const dx=Math.sin(-a),dy=-Math.cos(a);const L0=lerp(1.4,3.6+.0*k,dr)-(i===5?.5*Math.abs(Math.sin(t*2+k)):0);const ox=-3.3+k*.36,oy=.55;g.position.set(ox+dx*(L0-2.75),oy+dy*(L0-2.75),.28+.02*k);g.rotation.set(0,0,-a);g.children[0].rotation.y=t*8});
  buc.forEach((b,k)=>{b.visible=i===5||i===6;const s=i===5?ss(0,.8,u):lerp(1,.15,ss(.1,.8,u));b.position.set(-1.25+k*.36,-2.35,.1);b.scale.set(1.1*s+.01,.8*s+.01,.35)});
  zol.forEach((z,k)=>{z.visible=i===5;const q=(k/16+t*.45)%1;const x=lerp(-1.2+(k%4)*.36,-3.2+(k%4)*.36,q),y=lerp(-2.3,.7,q);z.position.set(x,y,.55)});
  fi.visible=i===2||i===7;const top=new THREE.Vector3(Math.sin(an)*7.1,7.1*Math.cos(an),0);fi.position.set(top.x+.85,3.4,.6);fr.forEach((q,k)=>{q.visible=i===6;q.position.set(1.6-1.1*((t*.7+k*.5)%1),4.2+k*1.5,1.4)});tr.forEach(q=>q.visible=i===2);na.forEach(q=>q.visible=i===2);
  const kk=ss(0,1,u);if(i===0)cam(o,[1.2,2.0,15.5],[0,2.4,17.5],[0,2.9,0],[.1,2.9,0],kk,1);
  else if(i===1){cam(o,[.4,.6,15],[0,-.2,12.5],[0,1.2,0],[0,.0,0],kk,1);L(o,'14.500 TONNELLATE',[0,1.6,.9],0,-250,cl((u-.12)*7));L(o,'ARGILLA MOLLE',[.4,-3.2,.2],0,150,cl((u-.5)*7))}
  else if(i===2){cam(o,[0,3.2,18],[0,3.6,16.5],[.1,3.4,0],[.2,3.6,0],kk,1);L(o,'STORTA DI 4,5 METRI',[top.x+.85,1.4,.6],-60,250,cl((u-.35)*7))}
  else if(i===3){cam(o,[-.8,2.2,14],[-.9,1.6,11.5],[-.6,1.6,0],[-.9,1.2,0],kk,1);L(o,'600 TONNELLATE DI PIOMBO',[-1.9,.6,.8],120,260,cl((u-.4)*7))}
  else if(i===4){cam(o,[-.8,.4,13],[-.9,-.4,11.5],[-.9,.3,0],[-.9,-.3,0],kk,1);L(o,'TRIVELLE',[-2.6,-.2,.5],60,-200,cl((u-.3)*7))}
  else if(i===5){cam(o,[-.9,-.8,9.5],[-1.0,-1.1,8.6],[-.9,-.6,0],[-1.0,-.9,0],kk,1);L(o,'TERRA TOLTA',[-.7,-2.35,.3],60,200,cl((u-.2)*7))}
  else if(i===6)cam(o,[.4,1.8,18],[0,2.6,17],[0,2.2,0],[0,3.0,0],kk,1);
  else if(i===7){cam(o,[0,3.8,16.5],[.2,4.8,12],[.1,3.6,0],[.5,5.0,0],kk,1);L(o,'- 45 CENTIMETRI',[top.x+.45,6.3,.6],-90,260,cl((u-.25)*7))}
  else cam(o,[0,2.4,17],[0,2.6,15.5],[0,3.0,0],[0,3.0,0],kk,1);
  return o}}
