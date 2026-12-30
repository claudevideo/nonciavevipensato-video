import {THREE,cl,ss,lerp,mat,add,box,cyl,sph,tor,tube,grp,man,std,bas,lathe,spazio,terra,stanza,fondo,cam,nuovo,L,saluta,targa,testo} from './scena.js';
export function build(K){
 const A=spazio(K,0);const E=terra(A,2.2,-9,-9,-14);const V=grp(A);const w=std('#f0f1f4',{roughness:.35});w.side=THREE.DoubleSide;
 const di=grp(V,0,.55,0);lathe(di,[[0,0],[.5,.06],[1.0,.24],[1.5,.55],[1.52,.6],[1.0,.3],[.5,.12],[0,.06]],w);for(let k=0;k<3;k++){const a=k*2.094;cyl(di,.02,1.1,'steel',.35*Math.cos(a),.75,.35*Math.sin(a),-.62*Math.sin(a),0,.62*Math.cos(a))}cyl(di,.18,.1,w,0,1.2,0);
 cyl(V,.62,.42,'dark',0,.28,0,0,0,0,.62,10);for(let k=0;k<10;k++)box(V,.32,.34,.03,k%2?'yellow':'steel',.61*Math.cos(k*.628+.31),.28,.61*Math.sin(k*.628+.31),.01,0,-(k*.628+.31)+Math.PI/2);
 cyl(V,.03,4.6,'steel',2.6,.1,0,0,0,Math.PI/2);cyl(V,.03,2.0,'steel',-1.4,-.1,0,0,0,Math.PI/2+.15);for(let k=0;k<3;k++)cyl(V,.17,.5,'dark',-1.7-k*.55,-.15-k*.08,0,0,0,Math.PI/2+.15);cyl(V,.03,1.7,'steel',.9,-.35,.4,.3,0,.9);box(V,.5,.36,.4,'steel',1.6,-.85,.65,.04);cyl(V,.1,.35,'black',1.6,-.85,.95,Math.PI/2);for(const d of[-1,1])cyl(V,.015,4,'steel',d*.6,-1.4,-.4,0,0,d*.35);
 const gd=grp(V,0,.28,.66);cyl(gd,.27,.03,std('#ffcf4a',{metalness:.7,roughness:.3,emissive:'#7a5200',emissiveIntensity:.8}),0,0,0,Math.PI/2);const lh=sph(V,.09,bas('#7cf29a'),.32,.28,.68);
 const ring=[...Array(5)].map(()=>tor(A,1,.03,bas('#7fd4ff',.8),0,0,0));
 // distanza
 const D=spazio(K,60);const e2=terra(D,1.0,-2.0,-3.4,0);const v2=V.clone();v2.scale.setScalar(.42);v2.position.set(1.4,3.4,0);D.add(v2);const ps=sph(D,.14,bas('#ffe27a'),0,0,0),ph=sph(D,.3,bas('#ffb52a',.4),0,0,0);const dots=[...Array(26)].map((_,k)=>sph(D,.035,bas('#7f8fd0'),lerp(-1.6,1.2,k/25),lerp(-2.6,2.9,k/25),0));
 // scrivania
 const F=stanza(K,120,{z:-4});box(F,7,.2,3.4,'wood',0,1.6,0,.04);const bk=grp(F,-.2,1.75,.3);bk.rotation.x=-1.15;box(bk,2.3,3.0,.28,std('#a8372f'),0,0,0,.04);box(bk,2.2,2.9,.2,'white',.06,0,-.02,.01);box(bk,2.3,3.0,.05,std('#b8433a'),0,0,.14,.02);targa(bk,'1981',1.7,.8,0,.55,.172,'#ffe9b0',null,190);targa(bk,'MANUALE',1.7,.5,0,-.35,.172,'#ffe9b0',null,95);const m=man(F,0,.35,-1.4,1.6);
 // memoria
 const G=fondo(K,180,-4);const p2=grp(G,.72,.5,0);box(p2,1.7,3.3,.2,'black',0,0,0,.16);const pc=document.createElement('canvas');pc.width=300;pc.height=600;const x=pc.getContext('2d');const g=x.createLinearGradient(0,0,0,600);g.addColorStop(0,'#ff9a5a');g.addColorStop(.5,'#ffd98a');g.addColorStop(.52,'#2f6fa8');g.addColorStop(1,'#123a5e');x.fillStyle=g;x.fillRect(0,0,300,600);x.fillStyle='#fff2c0';x.beginPath();x.arc(150,270,44,0,7);x.fill();const pt=new THREE.CanvasTexture(pc);pt.colorSpace=THREE.SRGBColorSpace;add(p2,new THREE.PlaneGeometry(1.56,3.1),new THREE.MeshBasicMaterial({map:pt}),0,0,.105);
 const b1=grp(G,-1.15,-1.15,0);box(b1,1.2,.16,.5,'red',0,.08,0,.02);const b2=grp(G,1.0,-1.15,0);
 return(i,u,e,t)=>{const o=nuovo();A.visible=[0,1,4,6,8].includes(i);D.visible=i===2||i===3;F.visible=i===5||i===9;G.visible=i===7;
  if(A.visible){V.rotation.set(-.42+.04*Math.sin(t*.7),.25*Math.sin(t*.35)+(i===8?0:.3),.2);V.position.set(0,.4,0);{const ax=new THREE.Vector3(0,1,0).applyEuler(V.rotation);E.position.copy(ax.multiplyScalar(i===6||i===0?7.2:16)).add(V.position);E.scale.setScalar(.42);E.rotation.y=t*.2}const talk=i===0||i===6;const off=i===4&&u>.45;lh.material.color.set(off?'#ff3b4e':'#7cf29a');lh.visible=!off||Math.sin(t*12)>0;
   ring.forEach((r,k)=>{r.visible=talk&&(i!==6||u>.3);const q=(t*.5+k/5)%1;const a=new THREE.Vector3(0,1.6,0).applyEuler(V.rotation).add(V.position),b=new THREE.Vector3(-9,-9,-14);r.position.copy(a.clone().lerp(b,q*.0)).add(new THREE.Vector3(0,1,0).applyEuler(V.rotation).multiplyScalar(q*5));r.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),new THREE.Vector3(0,1,0).applyEuler(V.rotation));r.scale.setScalar(.4+q*2.2);r.material.opacity=.8*(1-q)});
   if(i===0)cam(o,[3.2,2.0,11],[1.6,2.0,10],[-.4,2.8,0],[-.4,2.9,0],ss(0,1,u));
   if(i===1){cam(o,[1.6,1.8,6.8],[-2.6,1.2,6.6],[0,.6,0],[0,.5,0],ss(0,1,u));L(o,'VOYAGER 1',[0,1.0,.4],0,-430,cl((u-.12)*7))}
   if(i===4){cam(o,[2.2,1.4,4.6],[1.0,.9,3.4],[0,.6,0],[.1,.6,.3],ss(0,1,u));L(o,'SILENZIO',[.25,.8,.6],150,-330,cl((u-.5)*8))}
   if(i===6)cam(o,[1.2,.9,5],[2.4,2.2,10.6],[0,.8,0],[-.4,3.0,0],ss(0,1,u));
   if(i===8){V.rotation.set(.1,-.1+.12*Math.sin(t),.05);cam(o,[.9,1.0,3.6],[.25,.8,2.0],[0,.7,.4],[0,.68,.6],ss(0,.8,u));L(o,"DISCO D'ORO",[0,.68,.72],0,-430,cl((u-.2)*7))}
   return o}
  if(D.visible){const f=i===2?ss(.15,.9,u):(u<.5?ss(.02,.48,u):1-ss(.52,.98,u));ps.position.set(lerp(-1.6,1.2,f),lerp(-2.6,2.9,f),0);ph.position.copy(ps.position);dots.forEach((d,k)=>{d.scale.setScalar(k/25<f?1.8:1);d.material.color.set(k/25<f?'#ffe27a':'#5f6fb0')});v2.rotation.set(.4,t*.2,.3);e2.rotation.y=t*.3;cam(o,[61,.4,12.5],[60,.2,11.6],[60,0,0],[60,0,0],ss(0,1,u),1.3);
   if(i===2)L(o,'25,9 MILIARDI DI KM',[60,.15,0],0,-90,cl((u-.4)*7));else if(u<.5)L(o,'1 GIORNO',[59.8,.15,0],-160,-110,cl((u-.05)*8));else L(o,'ALTRO GIORNO',[59.8,.15,0],-160,-110,cl((u-.55)*8));return o}
  if(F.visible){bk.visible=i===5;if(i===9)saluta(m,t);else{m.aL.rotation.set(-1.1,0,-.1);m.aR.rotation.set(-1.1,0,.1);m.h.rotation.x=.45}if(i===5)cam(o,[121.2,4.6,6.4],[120.1,4.3,4.4],[120,2.4,0],[119.8,2.1,.2],ss(0,1,u));else cam(o,[121,3.2,6.6],[120.2,3,5.6],[120,2.4,-.6],[120,2.4,-.6],ss(0,1,u));return o}
  b1.scale.set(1,1+.0,1);cam(o,[180.6,.9,9.6],[180,.6,9],[179.9,.2,0],[179.9,.2,0],ss(0,1,u));L(o,'VOYAGER: 70 KB',[178.85,-.95,.2],40,-280,cl((u-.12)*7));L(o,'FOTO: 3.000 KB',[180.72,1.8,.1],-60,-160,cl((u-.45)*7));return o}}
