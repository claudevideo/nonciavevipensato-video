import {THREE,cl,ss,lerp,back,add,box,cyl,sph,tor,grp,man,std,bas,cam,nuovo,L,cielo,nuvola,strato,albero,palma,rnd,freccia} from './bello.js';
export function build(K){
 const W=4.4,H=1.9,SO=[0,H,2*H,3*H];// livelli acqua
 const mw=(c,o)=>new THREE.MeshPhysicalMaterial({color:c,transparent:true,opacity:o,roughness:.15});
 const nave=(p)=>{const g=grp(p);const sh=new THREE.Shape();sh.moveTo(-1.75,0);sh.lineTo(1.55,0);sh.quadraticCurveTo(1.95,.4,2.0,1.0);sh.lineTo(-1.85,1.0);sh.closePath();const m=add(g,new THREE.ExtrudeGeometry(sh,{depth:1.5,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:2}),std('#e2574c',{roughness:.45}),0,-.55,-.75);box(g,3.7,.12,1.62,std('#2b3a55'),.0,.46,0,.03);const C=['#3f8fe0','#ffd35c','#59b86a','#ff8a1f','#e9edf2','#e2574c'];for(let a=0;a<6;a++)for(let b=0;b<3;b++)for(let c=0;c<2+(a%2);c++)box(g,.42,.27,.44,std(C[(a*3+b*2+c)%6],{roughness:.6}),-.72+a*.45,.66+c*.28,-.47+b*.47,.02);box(g,.5,1.3,1.4,std('#ffffff'),-1.45,1.1,0,.06);for(let k=0;k<4;k++)box(g,.05,.16,.2,'dark',-1.19,1.45,-.45+k*.3,.01);cyl(g,.13,.5,std('#ff8a1f'),-1.55,1.95,0);return g};
 const scena=x=>{const A=grp(K.S,x,0,0);cielo(A,-26,['#3b9fc4','#a5dfe2','#ffe0a8'],5,64);nuvola(A,-6,9,-22,1.8);nuvola(A,3,11,-22,2);nuvola(A,10,13,-22,1.7);const TE=std('#d8d2c4',{roughness:.95});
  // blocco di cemento a gradini, sezione
  for(let k=0;k<4;k++){const b=box(A,k===3?26:W,4+k*H,5,std(k%2?'#a3937a':'#b09f84',{roughness:1}),k===3?-W/2+3*W+13-W+W/2-0:k*W-W,-3.6+(4+k*H)/2-1.8,-2.4,0)}
  strato(A,60,2.2,5.2,'#8f6b48','#7a5a3c',0,-6.4,-2.4,5,.2);
  const mare=box(A,30,1.8,4.6,mw('#1f8fc0',.72),-W*1.5-15,-1.35+.45,-2.4,0);const fon=box(A,30,3,5,std('#d9b77a',{roughness:1}),-W*1.5-15,-3.3,-2.4,0);
  const va=[0,1,2].map(k=>{const m=box(A,W-.2,1,3.6,mw('#2aa6d0',.62),k*W-W,0,-2.2,0);return m});const lago=box(A,26,1.7,4.6,mw('#2aa6d0',.72),W*1.5+13,3*H-.75-.1,-2.4,0);
  const po=[0,1,2,3].map(k=>{const g=grp(A,-W*1.5+k*W,-1.8+k*H,-2.2);const d=box(g,.22,H*2+.55,3.7,std('#3b4a5c',{metalness:.4,roughness:.5}),0,(H*2+.55)/2-(k?H*.0:0),0,.03);for(let j=0;j<5;j++)box(g,.26,.08,3.72,std('#ff8a1f'),0,.35+j*.85,0,0);return g});
  for(let k=0;k<14;k++)albero(A,W*1.5+1+k*1.7,3*H-.1,-8-(k%3)*1.4,1.5,['#4fa35a','#6bb85c','#3f9558'][k%3]);for(let k=0;k<6;k++)palma(A,-W*1.5-1-k*2.2,-.3,-9-(k%2),1.6);box(A,30,.5,6,std('#7fc25e',{roughness:1}),W*1.5+13,3*H-.5,-9,0);box(A,34,.5,6,std('#7fc25e',{roughness:1}),-W*1.5-12,-.6,-9.5,0);
  const n=nave(A);const go=[...Array(30)].map((_,k)=>sph(A,.1,std('#e4f8ff',{roughness:.2}),0,0,.3));const tu=[1,2,3].map(k=>{const g=box(A,W*.9,.34,.12,std('#2b6f9a'),k*W-W*1.5,-1.55+(k-1)*H,.13,.05);return g});
  const li=(k,h)=>{const b=-1.7+k*H;va[k].scale.y=Math.max(.05,h-b);va[k].position.y=(h+b)/2};
  return{A,va,po,n,go,li,tu,lago}};
 const P=scena(0);const W0=-.0;
 // pompa vietata
 const Q=grp(K.S,60,0,0);cielo(Q,-14,['#6a4fb0','#c98fd0','#ffd9b0'],2,36);box(Q,40,.5,12,std('#8a5f9a',{roughness:.7}),0,-2.95,-1,.04);const pm=grp(Q,0,-.6,0);cyl(pm,1.0,1.9,std('#3f8fe0',{metalness:.2,roughness:.35}),0,0,0,0,0,Math.PI/2);cyl(pm,1.15,.35,std('#2b6fb8'),1.0,0,0,0,0,Math.PI/2);cyl(pm,.35,1.6,std('#c9ccd2',{metalness:.5}),.95,1.3,0);tor(pm,.42,.1,std('#c9ccd2',{metalness:.5}),.95,2.0,0,Math.PI/2);cyl(pm,.35,1.0,std('#c9ccd2',{metalness:.5}),1.7,0,0,0,0,Math.PI/2);box(pm,2.4,.3,1.6,'dark',0,-1.15,0,.05);box(pm,.7,.45,.8,std('#ff8a1f'),-.3,1.1,0,.06);const no=grp(Q,0,.1,1.6);tor(no,1.95,.17,std('#e23b3b',{roughness:.35}),0,0,0);const bar=box(no,3.8,.32,.2,std('#e23b3b',{roughness:.35}),0,0,0,.05);bar.rotation.z=-.78;const mq=[-1.9,1.95].map((x,k)=>man(Q,x,-2.7,1.6,1.0));
 return(i,u,e,t)=>{const o=nuovo();Q.visible=i===5;P.A.visible=i!==5;const kk=ss(0,1,u);
  if(i===5){no.scale.setScalar(Math.max(.01,back(cl((u-.35)*5))));pm.position.y=-.6+.02*Math.sin(t*30)*(u<.35?1:0);mq.forEach((m,k)=>{m.rotation.y=k?-.7:.7;m.h.rotation.y=.3*Math.sin(t*3+k)});cam(o,[60.8,.8,13.5],[60,.3,12.5],[60,.1,0],[60,.1,0],kk,1);return o}
  // stato: posizione nave in "passi": 0 mare,1..3 vasche,4 lago ; liv = altezza
  let x=-W*1.5-2.6,h=0,lv=[0,H,2*H],pa=[1,1,1,1];const basso=k=>k*H,alto=k=>(k+1)*H;lv=[basso(0),basso(1),basso(2)];
  const sale=(k,q)=>{x=(k-1)*W;h=lerp(basso(k),alto(k),q);lv[k]=h;for(let j=0;j<k;j++)lv[j]=alto(j)};
  if(i===0){sale(1,ss(.05,.95,u))}
  else if(i===1){x=-W*1.5-3.2+u*.6;h=0}
  else if(i===2){const q=ss(0,.55,u);x=lerp(-W*1.5-2.4,-W,q);h=0;pa[0]=1-ss(0,.1,u+.1)+ss(.6,.85,u)}
  else if(i===3){sale(0,ss(.12,.9,u))}
  else if(i===4){if(u<.45)sale(1,ss(.05,.42,u));else if(u<.55){x=lerp(0,W,ss(.45,.55,u));h=2*H;lv=[H,2*H,2*H];pa[2]=0}else{sale(2,ss(.57,.95,u))}}
  else if(i===6){sale(1,ss(.1,.9,u))}
  else if(i===7){x=W*1.5+3+u*1.5;h=3*H;lv=[lerp(H,0,u),lerp(2*H,H,u),lerp(3*H,2*H,u)]}
  else if(i===8){x=W*1.5+2.6;h=3*H-.0}
  else if(i===9){x=-W;h=lerp(0,H,ss(.2,.9,u));lv[0]=h}
  P.li(0,lv[0]);P.li(1,lv[1]);P.li(2,lv[2]);P.po.forEach((g,k)=>{g.scale.z=Math.max(.02,pa[k]);g.visible=pa[k]>.05});P.n.position.set(x,h+.12+.03*Math.sin(t*2.2),-1.7);P.n.rotation.z=.008*Math.sin(t*1.7);
  const cade=i===3?0:i===6||i===0?1:i===4?(u<.5?1:2):-1;P.go.forEach((g,k)=>{g.visible=(cade>=0&&(i!==3||true))||i===7;const q=(k/30+t*.45)%1;if(i===7){g.position.set(-W*1.5-.2-q*3.2,.1-.0+1.5*(1-q)*(1-q)-.2,.1+.2*Math.sin(k*2.4));g.scale.setScalar(1.8)}else{const x0=(cade+1)*W-W+W*.2,x1=cade*W-W;const y0=(cade+1)*H-.6,y1=cade*H-1.2;const a=cl(q*2),b=cl(q*2-1);g.position.set(lerp(x0,x1+W*.2*Math.sin(k),a),lerp(y0,y1,a)+b*.9,.35);g.scale.setScalar(1.15)}});P.tu.forEach((g,k)=>g.visible=false);
  const z=-1.7;
  if(i===0){cam(o,[.6,2.6,16],[0,3.8,14],[0,2.9,0],[0,4.0,0],kk,1);L(o,'SALE',[1.2,h+.3,-.6],150,40,cl((u-.35)*7))}
  else if(i===1){cam(o,[-6,3.4,24],[4,5.2,24],[-6.5,3.2,0],[3.6,4.6,0],ss(.1,.85,u),1);L(o,'MARE',[-8.5,0,0],20,140,cl((u-.05)*7)*(u<.55?1:0));L(o,'LAGO: +26 METRI',[W*1.5+.6,3*H,0],-130,190,cl((u-.62)*7))}
  else if(i===2){cam(o,[-6.4,1.6,15.5],[-4.6,1.4,14],[-6.0,1.5,0],[-4.4,1.3,0],kk,1);L(o,'PORTE',[-W*1.5,1.2,0],0,280,cl((u-.6)*7))}
  else if(i===3){cam(o,[-4.2,1.2,13.5],[-4.2,2.1,13.5],[-4.0,1.3,0],[-4.0,2.2,0],kk,1);L(o,'ACQUA DEL LAGO',[-W+1.2,-.9,.4],-60,190,cl((u-.25)*7))}
  else if(i===4){cam(o,[-.2,2.8,15.5],[W-.2,6.0,16.5],[0,3.0,0],[W,5.9,0],ss(.35,.65,u),1)}
  else if(i===6){cam(o,[.4,2.4,14.5],[0,3.2,13.5],[0,2.7,0],[0,3.4,0],kk,1);L(o,'SCENDE DA SOLA',[1.6,1.2,.5],20,250,cl((u-.3)*7))}
  else if(i===7){cam(o,[-4.4,2.4,19],[-6.4,1.8,17],[-4.4,2.6,0],[-6.2,1.7,0],kk,1);L(o,'200 MILIONI DI LITRI',[-W*1.5-1.4,.5,.2],20,270,cl((u-.25)*7))}
  else if(i===8){cam(o,[W*1.5+3,7.0,15],[W*1.5+3.4,7.0,17],[W*1.5+2.4,6.8,0],[W*1.5+2.8,7.0,0],kk,1)}
  else cam(o,[-3.8,2,15.5],[-4.2,2.2,14.5],[-4.2,1.9,0],[-4.2,2.0,0],kk,1);
  if(i===8){P.lago.scale.y=.45;P.lago.position.y=3*H-1.35;P.n.position.y=3*H-1.0;L(o,'LAGO MEZZO VUOTO',[W*1.5+1.2,3*H-1.2,0],90,200,cl((u-.2)*7))}else{P.lago.scale.y=1.7/1.7;P.lago.position.y=3*H-.85}
  return o}}
