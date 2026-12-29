import {THREE,cl,ss,lerp,mat,add,box,cyl,sph,tor,grp,man,std,bas,cam,nuovo,L,cielo,nuvola,casa,metro,freccia,rnd,albero} from './bello.js';
export function build(K){
 // --- torre intera (1u = 50 m)
 const A=grp(K.S);const skA=cielo(A,-24);const skB=cielo(A,-23.9,['#46586e','#7f93a3','#c9c4b4']);box(A,90,.3,40,std('#7fae72',{roughness:1}),0,-.15,-6,0);box(A,90,.02,2.4,std('#6f7680',{roughness:1}),0,.02,3.2,0);
 const r=rnd(5);for(let k=0;k<46;k++){const x=(r()-.5)*34,z=-9+r()*9;if(Math.abs(x)<1.7&&z>-4)continue;casa(A,x,0,z,.7+r()*.6,.5+r()*1.6,['#f0e2c8','#e3c09c','#d9d5cf','#c9886a','#b9cbd6'][k%5],k%3?null:'#b8543a',{d:.8})}for(let k=0;k<16;k++)albero(A,(r()-.5)*16,0,1+r()*1.6,.35);
 const gl=std('#2e8f8a',{metalness:.35,roughness:.25}),gd=std('#e0b04a',{metalness:.7,roughness:.3}),gl2=std('#1f6d6e',{metalness:.35,roughness:.25});
 const torre=(p,X)=>{const T=grp(p,X,0,0),S=[];const seg=(y,h,a,b,m)=>{const g=grp(T,0,y,0);const q=cyl(g,a,h,m,0,h/2,0,0,Math.PI/4,0,b,4);q.material=m.clone();q.material.flatShading=true;box(g,b*1.44,.05,b*1.44,gd,0,h,0,.01);for(let k=1;k<5;k++){const w=lerp(a,b,k/5)*1.425;box(g,w,.018,w,gd,0,h*k/5,0,0)}g.y0=y;S.push(g)};
  seg(0,2.2,1.05,.72,gl2);for(let k=0;k<8;k++)seg(2.25+k*.72,.68,.6,.76,k%2?gl:gl2);seg(8.02,.6,.46,.42,gl);seg(8.62,.4,.3,.26,gl2);seg(9.02,1.14,.07,.03,gd);T.S=S;T.sw=a=>S.forEach(g=>{const q=g.y0/10;g.position.x=a*q*q*1.0;g.rotation.z=-a*q*.2});return T};
 const T1=torre(A,0),T2=torre(A,-2.1),T3=torre(A,2.1);const mt=metro(A,1.75,0,10.16,.6,10,.07);
 const cl0=[...Array(9)].map((_,k)=>nuvola(A,-12+k*3.1,4+((k*7)%5)*1.7,-6-(k%3)*3,.7+.25*(k%3),k%2?'#ffffff':'#fdf3e2'));
 const wind=[...Array(26)].map((_,k)=>{const b=box(A,1.4+(k%4)*.5,.03,.03,new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.6}),0,0,1.4,0);b.k=k;return b});
 const rain=[...Array(80)].map((_,k)=>{const b=box(A,.018,.34,.018,new THREE.MeshBasicMaterial({color:'#e6f3ff',transparent:true,opacity:.55}),0,0,2,0);b.rotation.z=1.0;b.k=k;return b});
 // --- cima in sezione (1u = 3 m)
 const B=grp(K.S,60,0,0);cielo(B,-24,['#2d7fb0','#8fcbd8','#fbe3b8'],0,46);for(let k=0;k<7;k++)nuvola(B,-9+k*3.2,-4.5+(k%3)*1.2,-10-(k%2)*3,1.5);
 const C=grp(B);const fl=std('#b98f62',{roughness:.95}),ed=std('#c9a24a',{metalness:.6,roughness:.35}),wl=std('#c7a67c',{roughness:.95});
 for(let k=0;k<6;k++){const y=-3.4+k*1.5,op=k>0&&k<5;if(op){box(C,1.7,.16,3.4,fl,-2.25,y,0,.02);box(C,1.7,.16,3.4,fl,2.25,y,0,.02);box(C,1.7,.05,.06,ed,-2.25,y+.05,1.72,0);box(C,1.7,.05,.06,ed,2.25,y+.05,1.72,0)}else{box(C,6.3,.24,3.4,fl,0,y,0,.02);box(C,6.3,.07,.06,ed,0,y,1.72,0)}for(const d of[-1,1])if(op){for(let q=0;q<4;q++)cyl(C,.018,.42,ed,d*1.42,y+.28,-1.2+q*.8);box(C,.03,.03,2.6,ed,d*1.42,y+.5,0,0)}}
 for(const d of[-1,1]){box(C,.28,7.7,.28,std('#2e8f8a',{metalness:.4,roughness:.3}),d*3.1,.35,-1.5,.03);box(C,.28,7.7,.28,std('#2e8f8a',{metalness:.4,roughness:.3}),d*3.1,.35,1.5,.03);box(C,.05,7.6,2.8,new THREE.MeshPhysicalMaterial({color:'#9fd8dc',transparent:true,opacity:.28,roughness:.05,depthWrite:false}),d*3.1,.35,0,0)}
 box(C,6.2,7.7,.1,wl,0,.35,-1.75,0);for(let i=0;i<5;i++)box(C,.8,.8,.06,bas('#bfe6ee'),-2.4+i*1.2,3.2,-1.68,0);
 for(let k=0;k<3;k++){box(C,6.5-.0*k,2.6,3.5,std('#2e8f8a',{metalness:.35,roughness:.3}),0,-4.95-k*2.7,0,.03);for(let q=0;q<4;q++)box(C,6.56,.06,3.56,ed,0,-3.85-k*2.7-q*.6,0,0)}box(C,6.7,.25,3.7,ed,0,4.35,0,.03);box(C,4.2,1.1,2.6,std('#2e8f8a',{metalness:.35,roughness:.3}),0,5.0,0,.03);box(C,4.4,.12,2.8,ed,0,5.6,0,.02);const bg=grp(C,0,4.05,0),bl=grp(bg,0,-5.15,0);const pl=std('#e6b23c',{metalness:.55,roughness:.32}),pl2=std('#c58f22',{metalness:.55,roughness:.4});for(let k=0;k<21;k++){const v=(k-10)/10.6,R=Math.sqrt(1-v*v)*.93+.02;cyl(bl,R,.083,k%2?pl:pl2,0,v*.95,0)}tor(bl,.97,.05,'steel',0,-.1,0,Math.PI/2);for(const a of[.8,2.3,3.9,5.5]){const x=Math.cos(a),z=Math.sin(a);cyl(bg,.028,4.4,'steel',x*.8,-2.35,z*.8);cyl(bg,.028,4.4,'steel',x*.68,-2.35,z*.68)}
 const gh=grp(C,0,-1.1,0);tor(gh,.98,.025,bas('#ffffff',.9),0,0,1.0);const fr=freccia(C,.0,-2.35,1.1,.75,-Math.PI/2);const pist=[-1,1].map(d=>cyl(C,.06,1.5,'steel',d*1.25,-1.95,.5,0,0,d*.75));
 const pp=[man(C,-2.2,-1.82,1.1,.6),man(C,2.3,-.32,1.1,.6),man(C,2.0,-1.82,1.2,.6),man(C,-2.4,1.18,1.0,.6),man(C,-1.9,-.32,1.0,.6)];
 // --- palla e casa a confronto (1u = 1.5 m)
 const D=grp(K.S,120,0,0);cielo(D,-24);box(D,70,.3,40,std('#8fbf7a',{roughness:1}),0,-.15,-6,0);const b2=grp(D,-1.25,1.85,0);for(let k=0;k<41;k++){const v=(k-20)/20.8,R=Math.sqrt(1-v*v)*1.82+.02;cyl(b2,R,.082,k%2?pl:pl2,0,v*1.86,0)}const cs=casa(D,1.75,0,-.4,2.0,3.0,'#f3d9b0','#c4532f',{d:1.8,nx:2,ny:2,q:1.9});const om=man(D,.42,0,1.7,.68);albero(D,3.6,0,-1,1.6);albero(D,-4,0,-2,1.9);const m2=metro(D,-3.45,0,3.7,.6,5,.08);nuvola(D,-3,6,-8,1.3);nuvola(D,3,7,-9,1.6);
 return(i,u,e,t)=>{const o=nuovo();A.visible=[1,4,5,7].includes(i);B.visible=[0,3,6,8].includes(i);D.visible=i===2;
  if(B.visible){const st=i===6?1:i===8?.8:i===0?.35:.12;const s=Math.sin(t*1.7);C.rotation.z=-.05*st*s;C.position.x=.45*st*s;bg.rotation.z=.05*st*s+(i===8?-.2*Math.sin(t*1.7-1.2):-.17*st*Math.sin(t*1.7-1.3));bl.rotation.y=.1*Math.sin(t*.5);
   pp.forEach((m,k)=>{m.rotation.y=(k===0||k>2?1:-1)*.9;m.h.rotation.x=-.1+.06*Math.sin(t*2+k);m.aR.rotation.z=.3+(k===1?1.9+.3*Math.sin(t*5):.1*Math.sin(t*3+k));m.aL.rotation.z=-.25});
   if(i===0)cam(o,[60.2,.0,10.5],[60,.8,19],[60,-.8,0],[60,.2,0],ss(0,.9,u),1.0);
   if(i===3){cam(o,[61.5,1.4,21],[60,1.0,19],[60,.4,0],[60,.4,0],ss(0,1,u),1);L(o,'87° PIANO',[57.6,-3.3,1.8],90,130,cl((u-.12)*7));L(o,'92° PIANO',[62.6,4.1,1.8],-60,-120,cl((u-.5)*7))}
   if(i===6){cam(o,[60.5,1.2,20],[60,.6,17],[60,.2,0],[60,0,0],ss(0,1,u),1)}
   gh.visible=fr.visible=i===8;if(i===8){cam(o,[60.8,.0,14.5],[60.1,-.5,12.5],[60,-.9,0],[60.2,-1.0,0],ss(0,1,u),1);L(o,'1 METRO',[60.0,-2.55,1.1],0,150,cl((u-.4)*7))}return o}
  if(D.visible){b2.rotation.y=t*.4;om.aR.rotation.z=2.3+.3*Math.sin(t*6);om.h.rotation.x=-.25;om.rotation.y=-.5;cam(o,[121,1.5,17],[120,2.0,15],[119.9,2.2,0],[119.9,2.2,0],ss(0,1,u),1);L(o,'5,5 METRI',[116.75,3.7,.6],180,-150,cl((u-.15)*7));return o}
  const storm=i===5||i===7||(i===4);skB.visible=storm;skA.visible=!storm;const a=i===4?.55*Math.sin(t*1.6):i===5?.75+.35*Math.sin(t*2.1):0;T1.visible=i!==7;T2.visible=T3.visible=i===7;T1.sw(a);if(i===7){T2.sw(1.05*Math.sin(t*2));T3.sw(.63*Math.sin(t*2-.2))}mt.visible=i===1;
  cl0.forEach((c,k)=>c.position.x=((k*3.1+t*(storm?2.6:.35))%28)-14);wind.forEach(w=>{w.visible=storm;if(storm)w.position.set(((w.k*2.3+t*(13+w.k%5))%18)-9,1+(w.k*1.7)%9.6,1.2+(w.k%4)*.5)});rain.forEach(w=>{w.visible=i===5||i===7;w.position.set(((w.k*1.37+t*11)%14)-7,10.5-((w.k*.73+t*9)%10.5),1.6+(w.k%5)*.5)});o.lux=storm?.72:1;o.key=[3.5,8,7];
  if(i===1){cam(o,[2.4,1.2,9],[.4,4.4,27],[0,2.2,0],[.3,5.6,0],ss(0,.8,u),1);L(o,'508 METRI',[2.05,10.16,.6],-300,-20,cl((u-.6)*7))}
  if(i===4)cam(o,[1.5,5.2,17],[.4,5.8,14],[0,5.4,0],[0,6.2,0],ss(0,1,u),1);
  if(i===5)cam(o,[-3.4,3.2,14],[-2,5.4,13],[0,5.6,0],[.3,6.2,0],ss(0,1,u),1);
  if(i===7){cam(o,[0,5.2,20],[0,5.4,18],[0,5.2,0],[0,5.3,0],ss(0,1,u),1);L(o,'SENZA PALLA',[-2.1,.6,.9],-60,150,cl((u-.05)*7));L(o,'CON LA PALLA',[2.1,.6,.9],60,150,cl((u-.3)*7))}
  return o}}
