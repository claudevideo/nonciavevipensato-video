import {THREE,cl,ss,lerp,mat,box,cyl,sph,tor,grp,man,std,bas,vetro,stanza,cam,nuovo,L,saluta,targa} from './scena.js';
export function build(K){
 const R=stanza(K,0,{z:-3.2,wall:'#33497a'});box(R,14,1.2,4,'white',0,.55,0,.06);const M=grp(R,0,2.55,0);const st=std('#d5d9e0',{metalness:.7,roughness:.35});
 box(M,5.2,.14,3,st,0,1.35,0);box(M,5.2,.14,3,st,0,-1.35,0);box(M,.14,2.8,3,st,-2.53,0,0);box(M,.14,2.8,3,st,1.65,0,0);box(M,5.2,2.8,.12,st,0,0,-1.45);const pn=box(M,1.0,2.8,2.95,'black',2.12,0,.02,.04);targa(M,'1:30',.8,.36,2.12,.95,1.51,'#7cf29a','#07130c',150);for(let r=0;r<3;r++)for(let c=0;c<3;c++)box(M,.2,.16,.06,'dark',1.86+c*.26,.45-r*.26,1.5,.02);cyl(M,.2,.1,'steel',2.12,-.75,1.52,Math.PI/2);
 const dr=grp(M,-2.5,0,1.5);const dg=grp(dr,2.05,0,0);box(dg,4.1,2.75,.1,vetro(.18,'#0b0f1a'),0,0,.03,.04);for(const y of[-1.28,1.28])box(dg,4.1,.22,.14,'black',0,y,.03,.03);for(const x of[-1.95,1.95])box(dg,.22,2.75,.14,'black',x,0,.03,.03);
 const pl=new THREE.PointLight('#ffdf9a',10,7);pl.position.set(-.4,1,.3);M.add(pl);const P=grp(M,-.43,-1.08,0);cyl(P,1.32,.06,vetro(.5),0,0,0);cyl(P,.12,.16,'dark',0,-.1,0);tor(P,1.3,.03,vetro(.7),0,.04,0,Math.PI/2);
 const pz=[...Array(12)].map((_,k)=>{const a=k*Math.PI/6;const mm=std('#d99a3c');const g=new THREE.Mesh(new THREE.CylinderGeometry(1.08,1.08,.14,8,1,false,a,Math.PI/6*.96),mm);g.position.y=.11;g.castShadow=true;P.add(g);g.a=a+Math.PI/12;return g});for(let k=0;k<9;k++)cyl(P,.12,.03,'red',.72*Math.cos(k*2.4)*((k%3+1)/3),.195,.72*Math.sin(k*2.4)*((k%3+1)/3));
 const cup=grp(M,0,-1.0,0);cyl(cup,.32,.55,'white',0,.3,0,0,0,0,.36);cyl(cup,.32,.02,'wood',0,.57,0);tor(cup,.17,.05,'white',.4,.3,0);
 const wv=[...Array(3)].map((_,j)=>[...Array(60)].map(()=>sph(M,.035,bas('#6fd0ff'),0,0,0)));
 const HX=[-1.55,-.43,.69],HZ=[-.75,.55];const hot=[];for(const x of HX)for(const z of HZ){const g=grp(M,x,-.82,z);g.c=sph(g,.2,bas('#ff4a1c',.55),0,0,0);g.d=sph(g,.32,bas('#ff8a2a',.25),0,0,0);hot.push(g)}
 const ln=box(M,1.12,.03,.03,bas('#ffffff'),-.99,-.35,.55,0);const la=[-1.55,-.43].map(x=>box(M,.03,.3,.03,bas('#ffffff'),x,-.35,.55,0));
 const m=man(R,-3.2,1.15,.6,1.25);
 return(i,u,e,t)=>{const o=nuovo();const spin=i===0||i>=4;const ang=(i===3?4:0)+(spin?t*(i===4?1.6:.9):0);P.rotation.y=ang;const off=i===6?ss(.45,.8,u):0;cup.visible=i>=6;pz.forEach(p=>p.visible=i<6);P.children.forEach(c=>{if(c.material===mat.red)c.visible=i<6});
  const r=.88*off;cup.position.set(-.43+r*Math.cos(-ang),-1.05,r*Math.sin(-ang));if(i===7)cup.position.set(-.43,-1.05,0);
  dr.rotation.y=i>=1&&i<=5?-1.95:0;dr.visible=true;
  const h=i===2?ss(.3,.55,u):(i>=3&&i<=6)?1:0;hot.forEach((g,k)=>{g.visible=h>0;g.scale.setScalar(h*(1+.12*Math.sin(t*8+k)))});
  wv.forEach((w,j)=>w.forEach((s,k)=>{const on=(i===1&&u>j*.12)||i===2;s.visible=on;if(!on)return;const x=lerp(-2.4,1.5,k/59);const ph=2*Math.PI*(x+1.55)/2.24;const y=i===1?.55*Math.sin(ph*1-t*9*(j%2?1:-1)):.55*Math.cos(ph)*Math.cos(t*9);s.position.set(x,(j-1)*.05+y*.9-.05,-.75+j*.65)}));
  pz.forEach((p,k)=>{let q=0;if(i===2||i===3){const a=p.a+ang;const x=-.43+.75*Math.sin(a),z=.75*Math.cos(a);let d=9;hot.forEach(g=>{d=Math.min(d,Math.hypot(g.position.x-x,g.position.z-z))});q=(d<.42?1:0)*(i===2?ss(.5,.8,u):1);p.material.color.set('#d99a3c').lerp(new THREE.Color(q?'#ff3a14':'#6fa8e8'),(i===2?ss(.5,.8,u):1)*.8)}else if(i>=4)p.material.color.set('#6fa8e8').lerp(new THREE.Color('#ff8a2a'),i===4?ss(.1,.9,u):1);else p.material.color.set('#d99a3c')});
  ln.visible=i===5;la.forEach(x=>x.visible=i===5);m.visible=i===0||i===7;if(i===7)saluta(m,t);m.h.rotation.y=i===0?.7:.3;
  const c=[-.4,2.3,0];
  if(i===0)cam(o,[-1.5,3.6,9.4],[-.2,3.2,7],[-.6,2.6,0],[-.4,2.3,0],ss(0,1,u),1.5);
  if(i===1)cam(o,[.2,3.6,7],[-.9,3.6,6.4],c,c,ss(0,1,u),1.5);
  if(i===2){cam(o,[-.9,3.6,6.4],[-.3,4.6,5.2],c,[-.4,1.8,0],ss(0,1,u),1.45);L(o,'CALDO',[-1.55,1.75,.55],-110,-420,cl((u-.5)*7));L(o,'FREDDO',[.15,1.6,.75],190,-470,cl((u-.75)*7))}
  if(i===3)cam(o,[-.3,4.6,5.2],[-1.0,4.2,4.6],[-.4,1.8,0],[-.4,1.7,0],ss(0,1,u),1.45);
  if(i===4)cam(o,[-1.0,4.2,4.8],[.6,4.6,5],[-.4,1.7,0],[-.4,1.7,0],ss(0,1,u),1.45);
  if(i===5){cam(o,[-.6,3.6,4.6],[-.8,3.4,3.9],[-.8,1.95,0],[-.95,1.95,0],ss(0,1,u),1.4);L(o,'6 CM',[-.99,2.2,.57],0,-330,cl((u-.4)*7))}
  if(i===6){cam(o,[.6,4.2,6],[-.4,3.9,5.4],c,[-.4,1.8,0],ss(0,1,u),1.45)}
  if(i===7)cam(o,[-1.8,3.4,8.6],[-1.4,3.2,7.8],[-1.2,2.5,0],[-1.2,2.5,0],ss(0,1,u),1.5);
  return o}}
