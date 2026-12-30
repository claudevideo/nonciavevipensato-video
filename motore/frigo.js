import {THREE,cl,ss,lerp,mat,box,cyl,sph,tor,grp,man,std,bas,vetro,stanza,cam,nuovo,L,saluta,targa} from './scena.js';
export function build(K){
 const R=stanza(K,0,{z:-2.2,floor:'concrete',wall:'#35507f'});const F=grp(R,0,2.45,0);const wh=std('#eef1f5',{roughness:.35});
 box(F,2.5,.14,1.9,wh,0,2.3,0);box(F,2.5,.14,1.9,wh,0,-2.3,0);for(const d of[-1,1])box(F,.14,4.7,1.9,wh,d*1.18,0,0);box(F,2.4,4.6,.1,wh,0,0,-.9);
 for(const y of[-1.1,-.05,.95]){box(F,2.2,.05,1.5,vetro(.4),0,y,-.1,.01);box(F,2.2,.06,.05,'steel',0,y,.66,.01)}
 const put=(y,a)=>a.forEach(f=>f(y));cyl(F,.17,.8,'green',-.8,.45,-.1);cyl(F,.07,.3,'green',-.8,.95,-.1);cyl(F,.2,.6,'white',-.35,.35,-.2);cyl(F,.17,.12,'blue',-.35,.7,-.2);box(F,.7,.35,.5,'yellow',.5,.15,0,.04);for(let k=0;k<5;k++)sph(F,.17,'red',-.8+k*.32,-.87,.1*(k%2));box(F,.55,.4,.5,'wood',.75,-.87,-.1,.06);cyl(F,.28,.35,'copper',-.6,1.16,-.1);cyl(F,.22,.5,'red',.1,1.25,-.1);sph(F,.24,'green',.65,1.22,0);box(F,2.1,.7,1.4,vetro(.35),0,-1.75,-.1,.05);for(let k=0;k<4;k++)sph(F,.2,k%2?'green':'yellow',-.7+k*.45,-1.8,.1);
 const lb=box(F,.8,.1,.35,bas('#fff2c4'),0,2.17,.2,.04);const lo=box(F,.8,.1,.35,std('#8b8f98'),0,2.17,.2,.04);const pl=new THREE.PointLight('#ffe3a8',18,9);pl.position.set(0,1.95,.4);F.add(pl);
 const D=grp(F,-1.25,0,.98);const dg=grp(D,1.25,0,0);box(dg,2.5,4.75,.24,wh,0,0,.02,.06);box(dg,2.2,4.4,.06,std('#c9d0da'),0,0,-.13,.03);box(dg,.09,1.4,.14,'chrome',.95,.2,.25,.04);for(const y of[-1.2,.2]){box(dg,1.9,.35,.3,vetro(.4),0,y,-.32,.03);cyl(dg,.13,.6,'red',-.5,y+.2,-.3);cyl(dg,.15,.5,'white',.2,y+.15,-.3)}
 const B=grp(F,1.16,1.2,.95);box(B,.13,.6,.02,'dark',0,0,0,.01);const pb=cyl(B,.05,.2,'yellow',0,0,.05,Math.PI/2);const mg=grp(B);box(mg,.12,.25,.05,'red',0,.13,.03,.01);box(mg,.12,.25,.05,'steel',0,-.13,.03,.01);
 const ph=grp(F,.2,-.55,.2);box(ph,.62,1.0,.08,'black',0,0,0,.06);const rec=sph(ph,.05,bas('#ff2d3f'),0,.36,.05);targa(ph,'REC',.4,.2,0,0,.045,'#ff5a6a','#0b0d12',150);ph.rotation.x=-.12;
 const m=man(R,1.9,0,1.1,1.5);
 return(i,u,e,t)=>{const o=nuovo();let a=0,near=i===2||i===3||i===4||i===5;
  if(i===0)a=lerp(1.9,0,ss(.25,.6,u));if(i===1)a=lerp(0,1.9,ss(.35,.7,u));if(i===2)a=1.9;if(i===3)a=lerp(1.0,0,ss(.05,.6,u));if(i===4)a=lerp(0,1.2,ss(.1,.55,u));if(i===5)a=1.6;if(i===6)a=lerp(1.9,0,ss(.62,.9,u));if(i===7)a=1.7;
  D.rotation.y=-a;const on=a>.07;lb.visible=on;lo.visible=!on;pl.intensity=on?18:0;pb.position.z=.05-.09*(1-cl(a/.09));mg.visible=i===5;pb.visible=i!==5;ph.visible=i===6;rec.visible=Math.sin(t*9)>-.2;m.visible=i===0||i===1||i===7;m.position.x=i===7?1.9:1.95;m.rotation.y=-.5;m.h.rotation.y=-.4;if(i===7)saluta(m,t);else{m.aL.rotation.z=-.25;m.aR.rotation.z=.25}
  const b=[1.16,3.65,1.0];
  if(i===0)cam(o,[2.8,3.4,8.6],[1.6,3.1,8.4],[.4,2.5,0],[.4,2.5,0],ss(0,1,u),1.5);
  if(i===1)cam(o,[1.6,3.1,8.4],[1.2,3,7.4],[.4,2.5,0],[.4,2.6,0],ss(0,1,u),1.5);
  if(i===2){cam(o,[1.2,3.2,7.4],[2.0,3.9,3.2],[.4,2.6,0],b,ss(.05,.75,u));L(o,'PULSANTE',[1.16,3.65,1.15],-190,-230,cl((u-.55)*7))}
  if(i===3||i===4){cam(o,[3.6,3.9,2.6],[3.5,3.9,2.9],b,b,ss(0,1,u),1.5);D.visible=true;if(i===3)L(o,'SPENTA',[.2,4.6,.6],-60,-190,cl((u-.68)*8));else L(o,'ACCESA',[.2,4.6,.6],-60,-190,cl((u-.25)*8));o.lux=on?1:.62}
  if(i===5){cam(o,[2.2,3.9,3.6],[1.9,3.8,3.0],b,b,ss(0,1,u));L(o,'CALAMITA',[1.16,3.75,1.06],-190,-230,cl((u-.4)*7))}
  if(i===6){cam(o,[1.6,2.6,6.6],[.6,2.3,5.2],[.2,2.3,0],[.2,2.1,0],ss(0,.8,u))}
  if(i===7)cam(o,[2.4,3,8],[1.7,2.8,7.2],[.6,2.3,0],[.7,2.2,0],ss(0,1,u),1.45);
  return o}}
