import {THREE,cl,ss,lerp,back,L3,mat,add,box,cyl,sph,tor,tube,ext,circP,grp,man,spring} from './lib.js';
// asse serratura = x. chiave entra da sinistra (+x). linea di taglio y=.62
const N=5,PX=k=>-.9+k*.48,KH=[.16,.34,.08,.28,.2],BAD=[.16,.2,.08,.36,.2],SH=.62,TIP=.13;
const keyP=(H)=>{const P=[[-2.0,-.34],[1.45,-.34],[1.62,-.12]];const T=[];T.push([1.42,.1]);for(let k=N-1;k>=0;k--){T.push([PX(k)+.24,.42]);T.push([PX(k)+.07,-.02+H[k]]);T.push([PX(k)-.07,-.02+H[k]])}T.push([-1.2,.42],[-2.0,.42]);return P.concat(T)};
export function build(K){
 const A=grp(K.S);box(A,16,14,.3,'wood',0,0,-.35,.02);for(const y of[-3.2,3.6])box(A,3.6,2.6,.12,'wood',0,y,-.18,.08);
 const pl=grp(A);ext(pl,(()=>{const P=[];for(let k=0;k<=24;k++){const a=k*Math.PI/24;P.push([.62*Math.cos(a),1.3+.62*Math.sin(a)])}for(let k=0;k<=24;k++){const a=Math.PI+k*Math.PI/24;P.push([.62*Math.cos(a),-1.3+.62*Math.sin(a)])}return P})(),.12,'brass',0,0,-.1);cyl(pl,.42,.2,'chrome',0,-.95,.02,Math.PI/2);const pg=grp(pl,0,-.95,.13);cyl(pg,.3,.08,'brass',0,0,0,Math.PI/2);box(pg,.09,.36,.02,'black',0,0,.045,.005);
 cyl(pl,.2,.5,'chrome',0,.95,.2,Math.PI/2);box(pl,1.7,.24,.2,'chrome',.7,.95,.5,.1);
 const mkKey=(H,m,p)=>{const g=grp(p);ext(g,keyP(H),.16,m,0,0,0,[],.012);box(g,3.2,.05,.19,'dark',-.3,-.16,0,.01);const hd=ext(g,circP(.72,48),.2,m,-2.6,.03,0,[circP(.2,24,-.3,0)],.03);cyl(g,.1,.1,m,-1.95,.04,0,0,0,Math.PI/2);return g};
 const kA=mkKey(KH,'brass',A);kA.rotation.y=-Math.PI/2;
 // spaccato
 const B=grp(K.S,60,0,0);box(B,40,40,.2,new THREE.MeshStandardMaterial({color:'#263150',roughness:.9}),0,0,-4,0);
 // corpo: metà posteriore
 const hs=grp(B);const hm=mat.steel.clone();hm.color.set('#8d95a3');box(hs,3.1,2.2,.8,hm,.05,SH+1.08,-.62,.05);add(hs,new THREE.CylinderGeometry(1.12,1.12,3.1,48,1,true,Math.PI/2,Math.PI),mat.dark,.05,0,0,0,0,Math.PI/2);
 box(hs,3.1,.3,.5,hm,.05,SH+2.05,-.0,.04);for(const x of[-1.44,1.54])box(hs,.12,1.5,.5,hm,x,SH+.8,0,.02);
 for(let k=0;k<=N;k++)box(hs,.16,1.5,.46,hm,PX(k)-.24,SH+.8,-.02,.015);
 // cilindro (rotore)
 const rt=grp(B);const cm=mat.brass.clone();cm.color.set('#e0a63a');
 const hc=add(rt,new THREE.CylinderGeometry(.62,.62,3.0,64,1,false,Math.PI/2,Math.PI),cm,.05,0,0,0,0,Math.PI/2);const cutM=cm.clone();cutM.side=THREE.DoubleSide;cutM.roughness=.5;cutM.color.set('#8a6424');hc.material=cutM;
 for(let k=0;k<=N;k++)box(rt,k===0?.42:k===N?.42:.24,.24,.3,cm,k===0?-1.28:k===N?1.4:PX(k)-.24,SH-.13,-.02,.01);box(rt,3.0,.24,.3,cm,.05,-.5,-.02,.01);cyl(rt,.66,.12,cm,-1.5,0,0,0,0,Math.PI/2);const fr=cyl(rt,.62,.02,cm,-1.57,0,0,0,0,Math.PI/2);box(rt,.03,.82,.2,'black',-1.575,.03,0,.0);
 const cam=box(rt,.3,.5,1.5,'steel',1.75,.0,0,.05);
 // perni
 const pins=[...Array(N)].map((_,k)=>{const lo=grp(rt),hi=grp(B);const L=SH-(KH[k]+0)-TIP+.02;cyl(lo,.1,L,'copper',0,TIP+L/2,0);cyl(lo,.1,TIP,'copper',0,TIP/2,0,0,0,0,.02).rotation.x=Math.PI;const Lh=.42;cyl(hi,.1,Lh,'chrome',0,Lh/2,0);const sg=spring(hi,.085,1,7,.014,mat.steel);sg.position.y=Lh;return{lo,hi,sg,L:L+TIP,Lh}});
 const k1=mkKey(KH,'brass',rt),k2=mkKey(BAD,'chrome',rt);
 const line=box(B,3.0,.018,.02,new THREE.MeshBasicMaterial({color:'#7cf29a'}),.05,SH,.3,0);const lr=line.clone();lr.material=new THREE.MeshBasicMaterial({color:'#ff4f6d'});B.add(lr);
 // omino finale
 const D=grp(K.S,120,0,0);box(D,16,.2,8,'wood',0,-1.9,0,.02);box(D,16,12,.2,new THREE.MeshStandardMaterial({color:'#27406b',roughness:.85}),0,3,-2,0);box(D,2.2,4.3,.16,'wood',.9,.3,-1.85,.03);box(D,2.5,4.6,.1,'white',.9,.35,-1.92,.03);sph(D,.1,'brass',.05,.1,-1.7);const m=man(D,-.7,-1.8,0,1.4);const kf=mkKey(KH,'brass',D);kf.scale.setScalar(.33);
 const hAt=(H,x)=>{// profilo chiave spostato di x: altezza sotto ogni perno
  return k=>{const P=PX(k)-x;if(P>1.62)return -.0;if(P>1.42)return lerp(.1,-.12,(P-1.42)/.2)-0;let best=.42;for(let j=0;j<N;j++){const d=Math.abs(P-PX(j));if(d<.24)best=d<.07?-.02+H[j]:lerp(-.02+H[j],.42,(d-.07)/.17)}if(P>PX(N-1)+.24)best=lerp(.42,.1,cl((P-PX(N-1)-.24)/(1.42-PX(N-1)-.24)));return P<-2?.42:best}};
 return(i,u,e,t)=>{const o={labels:[]};A.visible=i===0;D.visible=i===7;B.visible=i>0&&i<7;
  if(i===0){const q=ss(.1,.6,u),r=ss(.68,.9,u);kA.position.set(0,-.95,lerp(3.7,1.95,q));kA.rotation.set(0,Math.PI/2,0);kA.rotation.order='ZYX';kA.rotation.z=0;kA.children.forEach(()=>0);const w=r*.5*Math.sin(t*9)*.25;kA.rotation.z=w;pg.rotation.z=w;kA.scale.setScalar(.62);o.pos=L3([3.4,1.4,7],[2.0,.1,5.4],ss(0,1,u));o.look=L3([0,.1,.3],[0,-.4,.6],ss(0,1,u));o.z=1.25;return o}
  if(i===7){m.aL.rotation.z=-2.4-.25*Math.sin(t*8);m.aR.rotation.z=2.4+.25*Math.sin(t*8);m.h.rotation.y=.35*Math.sin(t*3);kf.position.set(-.15,1.25+.08*Math.sin(t*3),.9);kf.rotation.y=t*2.2;o.pos=L3([120.6,.8,6.2],[119.7,.6,5.4],ss(0,1,u));o.look=[119.7,.25,0];return o}
  let H=KH,x=-6,rot=0,show=0;
  if(i===3)rot=u>.45?.055*Math.sin(t*26)*(u<.95):0;
  if(i===4){x=lerp(-4.4,0,ss(.05,.8,u))}
  if(i===5){x=0;rot=1.25*ss(.52,.95,u);show=1}
  if(i===6){H=BAD;x=lerp(-4.4,0,ss(0,.38,u));rot=u>.62?.055*Math.sin(t*26):0}
  k1.visible=i===4||i===5;k2.visible=i===6;(H===KH?k1:k2).position.x=x;rt.rotation.x=rot;
  const f=hAt(H,x);pins.forEach((p,k)=>{const rest=-.05;const kh=(i===4||i===5||i===6)?Math.max(rest,PX(k)-x>1.62?rest:f(k)):rest;p.lo.position.set(PX(k),kh,.0);const top=kh+p.L;p.hi.position.set(PX(k),i===5?SH+.005:top,0);const room=SH+1.9-(p.hi.position.y+p.Lh);p.sg.scale.y=room});
  line.visible=i===5||(i===4&&u>.8);lr.visible=i===3||(i===6&&u>.4);const bl=.6+.4*Math.sin(t*12);line.scale.y=lr.scale.y=1+bl;
  o.z=1.62;
  if(i===1){o.pos=L3([56.6,2.2,8.4],[59.2,1.6,6.6],ss(0,1,u));o.look=L3([59.8,.6,0],[60,1.0,0],ss(0,1,u));o.labels.push(['PERNI',[60+PX(1),.45,.1],-120,-560,cl((u-.35)*7)*(u<.72)],['MOLLE',[60+PX(3),1.75,.1],60,-300,cl((u-.72)*7)])}
  if(i===2){o.pos=L3([59.2,1.5,5.4],[60.6,1.2,4.4],ss(0,1,u));o.look=[60.05,.7,0];o.labels.push(['TAGLIO',[60+PX(1),-.05+pins[1].L,.1],-60,-420,cl((u-.3)*7)],['TAGLIO',[60+PX(4),-.05+pins[4].L,.1],0,-330,cl((u-.5)*7)])}
  if(i===3){o.pos=L3([60.6,1.2,4.8],[58.4,1.5,6],ss(0,1,u));o.look=[60,.7,0];o.labels.push(['BLOCCATO',[60+PX(2),SH,.1],0,-430,cl((u-.6)*8)])}
  if(i===4){o.pos=L3([57.8,1.9,8.6],[59.6,1.5,5.8],ss(.1,.9,u));o.look=L3([59.3,.6,0],[60,.7,0],ss(.1,.9,u))}
  if(i===5){o.pos=L3([59.6,1.3,5.4],[57.2,2.0,6.6],ss(.35,1,u));o.look=[60,.65,0];o.labels.push(['TUTTI IN LINEA',[60+PX(2),SH,.12],0,-430,cl((u-.1)*8)*(u<.55)],['GIRA!',[59.2,.1,.6],-100,-330,cl((u-.62)*8)])}
  if(i===6){o.pos=L3([58.4,1.7,7.6],[60.5,1.2,4.6],ss(.1,.7,u));o.look=L3([59.6,.6,0],[60,.7,0],ss(.1,.7,u));o.labels.push(['TROPPO ALTO',[60+PX(3),BAD[3]-.02+pins[3].L,.1],20,-400,cl((u-.42)*8)*(u<.74)],['BLOCCATO',[60+PX(2),SH,.1],0,-430,cl((u-.76)*8)])}
  return o}}
