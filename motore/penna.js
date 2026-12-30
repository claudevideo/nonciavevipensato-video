import {THREE,cl,ss,lerp,back,L3,mat,add,box,cyl,sph,tor,tube,ext,grp,man} from './lib.js';
export function build(K){
 const ink=new THREE.MeshPhysicalMaterial({color:'#1638c9',roughness:.12,clearcoat:1}),inkF=new THREE.MeshStandardMaterial({color:'#1638c9',roughness:.5});
 const paper=(()=>{const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');x.fillStyle='#fbfaf4';x.fillRect(0,0,512,512);x.strokeStyle='#b9d2ef';x.lineWidth=3;for(let j=32;j<512;j+=64){x.beginPath();x.moveTo(0,j);x.lineTo(512,j);x.stroke()}const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;return t})();
 // penna intera
 const A=grp(K.S);box(A,40,.2,40,'wood',0,-.12,0,0);const pt=paper.clone();pt.repeat.set(1.6,1.6);pt.needsUpdate=true;box(A,7,.04,8,new THREE.MeshStandardMaterial({map:pt,roughness:.9}),0,0,0,0);
 const mkPen=(p)=>{const g=grp(p);const gm=new THREE.MeshPhysicalMaterial({color:'#e8f2ff',transparent:true,opacity:.32,roughness:.08,side:THREE.DoubleSide,depthWrite:false});add(g,new THREE.CylinderGeometry(.27,.27,4.4,6,1,true),gm,0,3.05,0);cyl(g,.11,4.0,ink,0,2.75,0);cyl(g,.13,4.3,gm,0,2.9,0);cyl(g,.24,.3,gm,0,.72,0,0,0,0,.27,6);add(g,new THREE.CylinderGeometry(.17,.07,.5,32),'brass',0,.38,0);add(g,new THREE.CylinderGeometry(.07,.035,.14,32),'brass',0,.09,0);sph(g,.032,'chrome',0,.03,0);cyl(g,.25,.24,inkF,0,5.32,0);const h=grp(g,0,3.2,.236);add(h,new THREE.CircleGeometry(.05,24),new THREE.MeshBasicMaterial({color:'#05070c'}));tor(h,.055,.014,'yellow',0,0,0);g.hole=h;return g};
 const pen=mkPen(A);const curve=new THREE.CatmullRomCurve3([...Array(60)].map((_,k)=>{const a=k*.42;return new THREE.Vector3(-1.7+k*.055,.04,.25*Math.sin(a)+.1+.12*Math.sin(a*.5))}));const lg=new THREE.TubeGeometry(curve,400,.028,8);const ln=add(A,lg,inkF);const tot=lg.index.count;
 // sezione punta
 const B=grp(K.S,60,0,0);const bk=box(B,60,60,.2,new THREE.MeshStandardMaterial({color:'#263150',roughness:.9}),0,0,-9,0);const Q=grp(B);const pb=paper.clone();pb.repeat.set(5,1.6);pb.needsUpdate=true;const pap=box(Q,24,.2,7,[new THREE.MeshStandardMaterial({map:pb,roughness:.95})][0],0,-.1,0,0);
 const T=grp(Q,0,0,0);T.rotation.z=-.3;const prof=[[.4,.42],[.62,.5],[1.25,2.1],[1.25,6.5],[.72,6.5],[.72,2.3],[.24,1.45],[.24,1.12],[.5,.95],[.53,.62]];const bm=mat.brass.clone();bm.side=THREE.DoubleSide;const LP=prof.concat([prof[0]]).map(v=>new THREE.Vector2(...v));add(T,new THREE.LatheGeometry(LP,48,Math.PI/2,Math.PI),bm);
 const cm=new THREE.MeshStandardMaterial({color:'#f0c25e',metalness:.6,roughness:.45,side:THREE.DoubleSide});for(const d of[1,-1])add(T,new THREE.ShapeGeometry(new THREE.Shape(prof.map(v=>new THREE.Vector2(v[0]*d,v[1])))),cm,0,0,.002);
 const c1=cyl(T,.71,1,ink,0,0,0),c2=cyl(T,.71,.8,ink,0,1.88,0,Math.PI,0,0,.24),c3=cyl(T,.23,.5,ink,0,1.25,0);const pool=add(T,new THREE.SphereGeometry(.5,32,16,0,Math.PI*2,0,Math.PI*.42),ink,0,.6,0);
 const bt=(()=>{const c=document.createElement('canvas');c.width=512;c.height=256;const x=c.getContext('2d');x.fillStyle='#e6ebf3';x.fillRect(0,0,512,256);x.fillStyle='#1638c9';for(let k=0;k<26;k++){x.beginPath();x.ellipse((k*197)%512,(k*83)%256,34+(k*13)%26,12+(k*7)%14,(k%6)*.5,0,7);x.fill()}const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t})();
 const ball=add(Q,new THREE.SphereGeometry(.5,48,32),new THREE.MeshStandardMaterial({map:bt,metalness:.75,roughness:.18}),.0,.5,0);
 const st=box(Q,12,.03,.42,ink,-6,.012,0,.01);const dr=[...Array(14)].map(()=>sph(T,.05,new THREE.MeshBasicMaterial({color:'#6f8cff'}),0,0,.72));
 const mm=grp(Q,0,0,1.1);for(const d of[-1,1])box(mm,.03,.5,.03,'glow',d*.5,.5,0,0);box(mm,1,.03,.03,'glow',0,.5,0,0);
 // aria
 const air=[...Array(12)].map(()=>add(A,new THREE.SphereGeometry(.035,12,8),new THREE.MeshBasicMaterial({color:'#aee9ff'})));
 const D=grp(K.S,120,0,0);box(D,20,.2,12,'wood',0,-1.9,0,0);box(D,20,12,.2,new THREE.MeshStandardMaterial({color:'#2b3a63',roughness:.9}),0,3,-3,0);const m=man(D,0,-1.8,0,1.4);const ps=[...Array(7)].map((_,k)=>{const p=mkPen(D);p.scale.setScalar(.24);return p});
 return(i,u,e,t)=>{const o={labels:[]};A.visible=i===0||i===4;D.visible=i===6;B.visible=!A.visible&&!D.visible;
  if(D.visible){m.aL.rotation.z=-2.3-.2*Math.sin(t*6);m.aR.rotation.z=2.3+.2*Math.sin(t*6);m.h.rotation.x=-.2;ps.forEach((p,k)=>{const a=k/7*6.283+t*.9;p.position.set(1.5*Math.cos(a),1.35+.25*Math.sin(t*2+k),.2+1.0*Math.sin(a));p.rotation.set(t+k,k,t*1.3)});o.pos=L3([121,.9,6.6],[120,.8,5.8],ss(0,1,u));o.look=[120,.4,0];return o}
  if(A.visible){const f=i===0?ss(0,.95,u)*.8+.1:.9;const p=curve.getPoint(f);lg.setDrawRange(0,Math.floor(tot*f/6)*6);pen.position.set(p.x,.04,p.z);pen.rotation.set(.25,0,-.42);A.updateMatrixWorld(true);
   air.forEach((a,k)=>{a.visible=i===4&&u>.35;if(a.visible){const q=(t*.9+k/12)%1;const w=pen.hole.localToWorld(new THREE.Vector3((1-q)*1.0,.15*Math.sin(k*2)*(1-q),(1-q)*.7-q*.2));a.position.copy(w)}});
   if(i===0){o.pos=L3([p.x+2.2,3.2,6.4],[p.x+.5,.55,1.7],ss(.1,.95,u));o.look=L3([p.x+.4,1.7,0],[p.x+.02,.14,p.z],ss(.1,.95,u))}
   else{const w=pen.hole.getWorldPosition(new THREE.Vector3());pen.hole.scale.setScalar(1.2+.25*Math.sin(t*8));o.pos=L3([w.x+1.2,w.y+1,w.z+6],[w.x+.3,w.y+.3,w.z+2.6],ss(0,.55,u));o.look=L3([w.x-.2,w.y-.4,0],[w.x,w.y,w.z],ss(0,.55,u));o.labels.push(['ARIA',[w.x,w.y,w.z],190,-230,cl((u-.42)*7)])}
   return o}
  let v=i===1?.9:i===2?1.9:0;let d=0;if(i===1)d=t*v;if(i===2)d=t*1.9;if(i===3)d=60+(u<.3?e*1.9:.3*e/Math.max(u,.001)*1.9);if(i===5)d=80+Math.min(e*1.5,e/Math.max(u,.001)*.5*1.5);
  pb.offset.x=d/24*5;ball.rotation.set(0,0,-d/.5);ball.rotation.order='YXZ';const up=i===5;Q.rotation.z=up?Math.PI:0;Q.position.y=up?1.6:0;const dry=up?ss(.2,.5,u):0;
  c1.position.y=lerp(4.4,5.3,dry);c1.scale.y=lerp(4.2,2.4,dry);c2.visible=c3.visible=dry<.12;pool.visible=dry<.3;st.position.x=up&&u>.5?-6-.0-(0):-6.05;if(up)st.position.x=-6.05-(u>.5?(e-.5*e/u)*1.5:0);if(up&&u>.5)pb.offset.x=(80+e*1.5)/24*5;
  dr.forEach((s,k)=>{s.visible=i===2;const q=(t*.7+k/14)%1;const y=lerp(6,1.2,q);const w=y>2.3?.45:lerp(.1,.45,cl((y-1.4)/.9));s.position.set(Math.sin(k*2.3)*w,y,y>2.3?.72:lerp(.25,.72,cl((y-1.4)/.9)))});
  mm.visible=i===1&&u>.25;mm.position.z=.75;
  if(i===1){o.pos=L3([61.8,2.4,7.5],[60.8,1.2,5],ss(0,1,u));o.look=L3([60.2,1.6,0],[60,.85,0],ss(0,1,u));o.labels.push(['1 MILLIMETRO',[60,.5,.75],220,-330,cl((u-.35)*7)])}
  if(i===2){o.pos=L3([61.2,1.8,8.4],[59.0,1.7,6],ss(0,1,u));o.look=L3([60.3,2.0,0],[59.8,.8,0],ss(0,1,u));o.labels.push(['INCHIOSTRO',[60.55,2.4,.7],140,-280,cl((u-.35)*7)*(u<.66)],['RIGA',[59.0,.03,.1],-120,-330,cl((u-.72)*7)])}
  if(i===3){o.pos=L3([59.2,1.5,6],[60.4,1.2,4.6],ss(0,1,u));o.look=[60.05,.95,0];o.labels.push(['TAPPO',[60,.75,.45],-210,-280,cl((u-.5)*8)])}
  if(i===5){o.pos=L3([61.4,-1.2,9.5],[60.6,-.2,8.0],ss(0,1,u));o.look=L3([60,-.6,0],[60,.1,0],ss(0,1,u));o.labels.push(['VUOTO',[59.72,.1,.3],-190,-200,cl((u-.5)*7)])}
  return o}}
