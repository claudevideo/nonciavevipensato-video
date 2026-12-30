import {THREE,cl,ss,lerp,back,L3,mat,add,box,cyl,sph,tor,tube,ext,circP,grp,man,arrow} from './lib.js';
export function build(K){
 const A=grp(K.S);// pozzo
 const shaft=grp(A);for(let j=-4;j<6;j++){const g=grp(shaft,0,j*3.2,0);box(g,5,3.14,.2,'concrete',0,0,-1.75,.02);box(g,.2,3.14,3.2,'concrete',-2.35,0,-.3,.02);box(g,5,.1,.12,'dark',0,1.5,-1.6);box(g,1.1,.28,.04,'yellow',-1.0,-1.25,-1.62,.02);for(const d of[-1,1])box(g,.34,.16,.3,'dark',d*1.62,.6,-.35)}
 const rails=grp(A);for(const d of[-1,1]){box(rails,.1,40,.34,'steel',d*1.5,0,-.2,.01);box(rails,.05,40,.5,'steel',d*1.58,0,-.2,.01)}
 const cab=grp(A);const w=2.55,h=2.9;box(cab,w,.16,2,'dark',0,-h/2,0);box(cab,w,.16,2,'dark',0,h/2,0);box(cab,w-.1,h,.06,'steel',0,0,-.95,.01);for(const d of[-1,1])box(cab,.06,h,1.95,'steel',d*(w/2-.05),0,0,.01);box(cab,w-.2,.05,1.8,'wood',0,-h/2+.1,0,.01);box(cab,1.5,.04,.9,'glow',0,h/2-.1,0,.01);
 cyl(cab,.03,2.1,'chrome',0,-.25,-.85,0,0,Math.PI/2);box(cab,.3,.7,.04,'black',.9,.1,-.9,.02);for(let k=0;k<4;k++)cyl(cab,.05,.03,'glow',.9,.32-.15*k,-.87,Math.PI/2);
 box(cab,2.9,.2,.5,'red',0,h/2+.2,-.2);for(const d of[-1,1])box(cab,.12,3.5,.3,'dark',d*1.36,0,-.2);box(cab,2.9,.2,.5,'red',0,-h/2-.2,-.2);for(const d of[-1,1])box(cab,.34,.42,.5,'yellow',d*1.5,-h/2-.22,-.2);
 const lamp=new THREE.PointLight('#ffe9c0',7,6);lamp.position.set(0,1.15,.3);cab.add(lamp);
 const m=man(cab,-.1,-h/2+.12,.1,1.02);
 const ropes=[];for(let k=0;k<5;k++){const x=(k-2)*.2;const g=grp(cab,x,h/2+.3,-.2);cyl(g,.045,.22,'brass',0,.08,0);const up=cyl(g,.028,16,'steel',0,8.1,0);const lo=grp(g,0,.1,0);cyl(lo,.028,1.5,'steel',0,.75,0);const f=grp(lo,0,1.5,0);for(let q=0;q<7;q++)cyl(f,.007,.22,'steel',.02*Math.cos(q),.1,.02*Math.sin(q),.35*Math.sin(q*.9),0,.35*Math.cos(q*.9));ropes.push({g,up,lo})}
 // limitatore
 const G=grp(K.S,60,0,0);box(G,14,16,.2,'concrete',0,0,-1.1,.02);box(G,2.3,.24,1.1,'dark',0,-1.75,-.2);for(const d of[-1,1])ext(G,[[-.75,-1.7],[.75,-1.7],[.18,.25],[-.18,.25]],.09,'dark',0,0,d*.42-.2);
 const wh=grp(G,0,0,-.2);const P=circP(1.15,72);ext(wh,P,.26,'steel',0,0,0,[0,1,2,3,4].map(k=>circP(.24,24,.68*Math.cos(k*1.2566),.68*Math.sin(k*1.2566))));tor(wh,1.17,.05,'dark',0,0,.13);tor(wh,1.17,.05,'dark',0,0,-.13);cyl(wh,.16,.9,'chrome',0,0,0,Math.PI/2);
 const fl=[0,1].map(k=>{const p=grp(wh,0,0,.3);p.rotation.z=k*Math.PI;const a=grp(p,.62,-.35,0);ext(a,[[-.13,-.1],[.13,-.1],[.2,.55],[.12,.95],[-.12,.95],[-.16,.4]],.14,'red');cyl(a,.07,.24,'chrome',0,0,.02,Math.PI/2);return a});
 const rope=grp(G,0,0,-.2);for(const d of[-1,1])cyl(rope,.035,8,'steel',d*1.18,-4,0);tor(rope,1.18,.035,'steel',0,0,0,0,0,0,Math.PI);
 const stop=grp(G,1.62,.55,.12);box(stop,.5,.3,.3,'yellow',0,0,0);box(stop,.18,.5,.3,'dark',.3,-.1,0);
 // cunei
 const B=grp(K.S,120,0,0);box(B,16,20,.2,'concrete',0,0,-1.5,.02);const rail=grp(B);box(rail,.34,30,.7,'steel',0,0,0,.02);const mk=[];for(let j=-9;j<10;j++)mk.push(box(rail,.36,.05,.72,'dark',0,j*.9,0,.01));
 const hs=[],wd=[];for(const d of[-1,1]){const pg=[[.34,-1.35],[1.25,-1.35],[1.25,1.35],[.78,1.35],[1.02,-1.1],[.34,-1.1]].map(v=>[v[0]*d,v[1]]);const o=ext(B,d>0?pg:pg.slice().reverse(),.9,'yellow');hs.push(o);const q=[[.02,-.8],[.74,-.8],[.58,.8],[.02,.8]].map(v=>[v[0]*d,v[1]]);const g=grp(B);ext(g,d>0?q:q.slice().reverse(),.7,'chrome');for(let k=0;k<9;k++)box(g,.05,.05,.7,'dark',d*.03,-.7+k*.17,0,.005);cyl(g,.05,1.6,'red',d*.4,-1.4,0);wd.push(g)}
 const sp=[];const sm=new THREE.MeshBasicMaterial({color:'#ffd27a'});for(let k=0;k<46;k++)sp.push(add(B,new THREE.SphereGeometry(.03,8,6),sm));
 let fallY=0;
 return(i,u,e,t)=>{
  A.visible=i<3||i>5;G.visible=i===3;B.visible=i===4||i===5;const o={labels:[]};
  let sh=0,off=t*1.1,sad=0;
  for(const r of ropes){r.up.visible=true;r.lo.visible=false}
  const snap=(k,q)=>{const r=ropes[k];r.up.visible=false;r.lo.visible=true;r.lo.rotation.z=(k-2)*.28*back(cl(q*3))+.08*Math.sin(q*14)*Math.exp(-q*2);r.lo.rotation.x=.25*back(cl(q*3))};
  if(i===0){const q=e-1.5;if(q>0){snap(4,q);sh=.05*Math.exp(-q*4)*Math.sin(q*60)}o.pos=L3([2.6,3.4,9],[1.1,2.6,7.2],ss(0,1,u));o.look=L3([0,1.0,0],[0,1.35,0],ss(0,1,u))}
  if(i===1){snap(4,9);o.pos=L3([1.2,3.6,3.6],[-.9,3.3,3.9],ss(0,1,u));o.look=[0,2.35,-.2];if(u>.5)for(let k=0;k<3;k++)ropes[k].up.visible=true;o.labels.push(['4 CAVI ANCORA SANI',[-.4,3.1,-.2],-120,-190,cl((u-.12)*7)*(u<.5)],['NE BASTA UNO',[.2,3.1,-.2],60,-190,cl((u-.52)*7)])}
  if(i===2){snap(4,9);const q=e-.9;if(q>0){for(let k=0;k<4;k++)snap(k,q-.04*k<0?0:q-.04*k);off=t*1.1+7*q*q;sad=1;sh=.04*Math.sin(q*50)}o.pos=L3([.4,2.6,7.4],[.2,.4,8.2],ss(.2,.8,u));o.look=L3([0,1.4,0],[0,.3,0],ss(.2,.8,u))}
  if(i>5){snap(4,9);for(let k=0;k<4;k++)snap(k,9);off=0;o.pos=i===6?L3([-2.6,.3,8],[-.9,.7,8],ss(0,1,u)):L3([-.3,.5,6.4],[0,.5,5.6],ss(0,1,u));o.look=[0,.1,0];if(i===6)o.labels.push(['FERMA',[1.5,-1.65,.1],-40,-230,cl((u-.15)*6)])}
  shaft.position.y=((off%3.2)+3.2)%3.2;cab.position.set(sh,sh*.6,0);
  m.aL.rotation.z=sad?-2.6+.3*Math.sin(t*20):-.2;m.aR.rotation.z=sad?2.6-.3*Math.sin(t*21):i===7?2.5+.35*Math.sin(t*9):.2;m.position.y=-1.33+(sad?.14:0);m.m.scale.setScalar(sad?1.6:.8);m.h.rotation.x=i<2?-.3*(i===0?ss(.35,.5,u):1):0;
  if(i===3){const s=u<.55?u*1.0:.55+(u-.55)*2.6;const lock=.86;const a=u<lock?-(u<.55?u*16:.55*16+(u-.55)*46):-(.55*16+(lock-.55)*46);wh.rotation.z=a+(u>lock?.05*Math.sin((u-lock)*160)*Math.exp(-(u-lock)*40):0);const op=ss(.5,lock-.03,u);for(const f of fl)f.rotation.z=-.62*op;stop.position.x=u>lock?1.5:1.62;
   o.pos=L3([61.6,.9,6.4],[60.4,.3,5.6],ss(0,1,u));o.look=[60,-.1,0];o.labels.push(['LIMITATORE DI VELOCITÀ',[60,1.15,0],0,-150,cl((u-.05)*7)*(u<.5)],['SI BLOCCA',[61.45,.55,.2],-60,-260,cl((u-lock)*12)])}
  if(i===4||i===5){const v=i===4?u:1,g=i===4?ss(.12,.62,u):1,brk=i===4?ss(.6,1,u):1;const sl=i===4?(u<.6?e*7:0):0;const dur=e/Math.max(u,.01);let y;if(i===4){const tb=.6*dur;y=e<tb?e*7:tb*7+(d=>7*d-7*d*d/(2*.4*dur))(e-tb)}else y=0;rail.position.y=((y%.9)+.9)%.9;
   wd.forEach((q,k)=>{const d=k?1:-1;q.position.y=lerp(-.62,.0,g)+(i===5?.05*ss(.2,.8,u):0);q.position.x=d*lerp(.32,.17,g)});const jit=i===4&&u>.55?.012*(1-brk)*Math.sin(t*140):0;B.position.x=120+jit;
   sp.forEach((s,k)=>{const on=i===4&&u>.55&&u<.97;s.visible=on;if(on){const q=((t*2.6+k*.37)%1);const d=k%2?1:-1;s.position.set(d*(.18+q*(.5+(k%5)*.22)),.7-((k*.29)%1.3)+q*(1.6+(k%3)*.7)-q*q*1.2,.42+q*.8*((k%4)/4));s.scale.setScalar((1-q)*1.5)}});
   o.pos=i===4?L3([122.6,.6,7.2],[121.2,.4,6],ss(0,1,u)):L3([121.2,.4,6],[118.9,.2,5.2],ss(0,1,u));o.look=[120,-.05,0];
   if(i===4)o.labels.push(['GUIDA',[120,1.75,.36],-250,-60,cl((u-.05)*7)*(u<.55)],['CUNEO',[120.55,-.6,.36],190,-330,cl((u-.18)*7)]);else o.labels.push(['PIÙ SPINGE, PIÙ STRINGE',[120,1.2,.36],0,-190,cl((u-.5)*7)])}
  return o}}
