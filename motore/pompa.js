import {THREE,cl,ss,lerp,back,L3,mat,add,box,cyl,sph,tor,tube,ext,circP,grp,man,arrow} from './lib.js';
const lathe=(p,P,m,x=0,y=0,z=0,rz=0)=>add(p,new THREE.LatheGeometry(P.map(v=>new THREE.Vector2(...v)),40),m,x,y,z,0,0,rz);
export function build(K){
 // stazione
 const A=grp(K.S);box(A,16,.3,10,'concrete',0,-1.9,0,.02);box(A,16,14,.3,new THREE.MeshStandardMaterial({color:'#1d2a4a',roughness:.8}),0,3,-3.5,0);
 box(A,3.4,.3,1.9,'concrete',.2,-1.62,-.3,.05);const col=grp(A,.55,0,-.4);box(col,1.7,3.5,1.1,'white',0,.25,0,.12);box(col,1.74,.5,1.14,'red',0,1.95,0,.1);box(col,1.74,.35,1.14,'red',0,-1.3,0,.06);box(col,1.35,.95,.1,'black',0,1.05,.54,.05);
 const cv=document.createElement('canvas');cv.width=512;cv.height=340;const cx=cv.getContext('2d');const ct=new THREE.CanvasTexture(cv);ct.colorSpace=THREE.SRGBColorSpace;const scr=add(col,new THREE.PlaneGeometry(1.2,.8),new THREE.MeshBasicMaterial({map:ct,toneMapped:false}),0,1.05,.6);
 let last='';const disp=(l)=>{const e=(l*1.75).toFixed(2).replace('.',','),q=l.toFixed(2).replace('.',',');if(e===last)return;last=e;cx.fillStyle='#0c1a12';cx.fillRect(0,0,512,340);cx.fillStyle='#7cf29a';cx.font='bold 110px monospace';cx.textAlign='right';cx.fillText(e,400,135);cx.fillText(q,400,290);cx.font='bold 40px sans-serif';cx.textAlign='left';cx.fillText('€',420,130);cx.fillText('LITRI',412,285);ct.needsUpdate=true};
 box(col,.5,.7,.16,'dark',0,-.1,.56,.05);const nz=grp(col,0,-.1,.75);cyl(nz,.09,.5,'chrome',0,-.18,.0,0,0,.25);box(nz,.24,.62,.22,'green',.06,.2,.05,.08,0,0,.25);tube(col,[[.0,.35,.8],[.35,.75,1.0],[.95,.3,.9],[1.05,-.7,.7],[.86,-1.1,.3],[.8,-.9,0]],.06,'rubber');
 const m=man(A,-1.15,-1.75,.7,1.35);m.rotation.y=.35;
 // sezione pistola + serbatoio
 const B=grp(K.S,60,0,0);box(B,30,30,.2,new THREE.MeshStandardMaterial({color:'#25304d',roughness:.9}),0,0,-3,0);
 const path=[[.62,1.62,0],[.2,1.42,0],[-.12,1.05,0],[-.27,.5,0],[-.3,-.3,0]];const cur=new THREE.CatmullRomCurve3(path.map(v=>new THREE.Vector3(...v)));
 const spG=new THREE.MeshPhysicalMaterial({color:'#dfeaf5',transparent:true,opacity:.3,roughness:.1,metalness:.3,side:THREE.DoubleSide,depthWrite:false});
 add(B,new THREE.TubeGeometry(cur,60,.23,32),spG);const flow=add(B,new THREE.TubeGeometry(cur,60,.125,20),'fuel',-.03,0,0);tor(B,.23,.025,'chrome',-.3,-.3,0,Math.PI/2);for(const f of[.3,.62]){const p=cur.getPoint(f),d=cur.getTangent(f);const o=tor(B,.235,.02,'chrome',p.x,p.y,p.z);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),d)}
 const N=grp(B,.62,1.62,0);N.rotation.z=.42;
 const cap=(h,x0,x1)=>{const P=[];for(let k=0;k<=16;k++){const a=Math.PI/2+k*Math.PI/16;P.push([x0+h*Math.cos(a),h*Math.sin(a)])}for(let k=0;k<=16;k++){const a=-Math.PI/2+k*Math.PI/16;P.push([x1+h*Math.cos(a),h*Math.sin(a)])}return P};
 ext(N,cap(.6,.15,1.75),.75,'green',0,.1,0,[cap(.5,.15,1.75)]);ext(N,cap(.55,.15,1.75),.06,'dark',0,.1,-.36);
 // tubo carburante con strozzatura
 const pg=new THREE.MeshPhysicalMaterial({color:'#cfe0f0',transparent:true,opacity:.28,roughness:.1,metalness:.2,side:THREE.DoubleSide,depthWrite:false});
 const prof=[[.2,-.35],[.2,.1],[.09,.32],[.09,.46],[.2,.72],[.2,2.3]];lathe(N,prof,pg,0,-.16,0,-Math.PI/2);const fi=lathe(N,prof.map(v=>[v[0]*.8,v[1]]),'fuel',0,-.16,0,-Math.PI/2);
 const val=grp(N,1.35,-.16,0);cyl(val,.055,.62,'chrome',0,-.28,0);const disc=cyl(val,.19,.07,'red',0,0,0,0,0,Math.PI/2);
 // camera e membrana
 const ch=grp(N,.72,.3,0);cyl(ch,.27,.3,pg,0,0,0);tor(ch,.27,.025,'chrome',0,.15,0,Math.PI/2);tor(ch,.27,.025,'chrome',0,-.15,0,Math.PI/2);const mem=grp(ch);cyl(mem,.25,.03,'copper',0,0,0);cyl(mem,.03,.42,'chrome',.0,-.0,0);
 // tubicino aria
 const ap=[[-.3+.17,-.08,.17],[-.14,.5,.17],[.0,1.02,.17],[.3,1.38,.17],[.62,1.75,.17],[.98,2.12,.1],[1.12,2.2,0]];const ac=new THREE.CatmullRomCurve3(ap.map(v=>new THREE.Vector3(...v)));add(B,new THREE.TubeGeometry(ac,80,.035,14),new THREE.MeshPhysicalMaterial({color:'#7fd4ff',transparent:true,opacity:.45,roughness:.1,emissive:'#1c6fa8',emissiveIntensity:.5}));
 const hole=grp(B,-.13,-.08,.205);tor(hole,.05,.016,'yellow',0,0,0);add(hole,new THREE.CircleGeometry(.05,24),new THREE.MeshBasicMaterial({color:'#05070c'}),0,0,.002);
 const am=new THREE.MeshBasicMaterial({color:'#aee9ff'});const air=[...Array(26)].map(()=>add(B,new THREE.SphereGeometry(.03,10,8),am));
 // grilletto
 const tr=grp(N,.35,-.52,0);ext(tr,[[-.08,-.07],[1.55,-.12],[1.62,.02],[-.08,.07]],.24,'black');cyl(tr,.08,.3,'chrome',0,0,0,Math.PI/2);tube(N,[[.2,-.45,0],[.25,-1.1,0],[1.0,-1.22,0],[1.75,-1.1,0],[2.0,-.4,0]],.05,'dark');tube(N,[[2.25,.0,0],[2.7,.1,0],[3.2,.6,0],[3.6,1.6,0]],.16,'rubber');
 // serbatoio
 const tk=grp(B,-.3,0,0);const gl=mat.glass.clone();gl.opacity=.2;box(tk,2.7,1.9,1.5,gl,0,-1.6,0,.15);cyl(tk,.42,1.0,gl,0,-.16,0,0,0,0,.42,40,true);tor(tk,.42,.03,'chrome',0,.34,0,Math.PI/2);tor(tk,.42,.03,'chrome',0,-.66,0,Math.PI/2);box(tk,2.8,.08,1.6,'dark',0,-2.6,0);
 const f1=box(tk,2.6,1,1.4,'fuel',0,0,0,0),f2=cyl(tk,.4,1,'fuel',0,0,0);const jet=cyl(B,.115,1,'fuel',-.32,0,0);const rip=[0,1,2].map(()=>tor(tk,.2,.014,new THREE.MeshBasicMaterial({color:'#ffe1a0',transparent:true}),0,0,0,Math.PI/2));
 return(i,u,e,t)=>{const o={labels:[]};A.visible=i===0||i===7;B.visible=!A.visible;
  if(A.visible){disp(i===0?18+e*3.1:32.4);m.h.rotation.y=i===0?.5:0;m.aL.rotation.z=i===7?-2.5-.3*Math.sin(t*9):-.25;m.aR.rotation.z=i===0?1.1+.15*Math.sin(t*4):.25;m.m.scale.setScalar(i===0?1.1:.8);o.pos=i===0?L3([2.4,1.7,9],[-.3,.9,6.6],ss(0,1,u)):L3([-1,1,6.6],[-.6,.8,5.6],ss(0,1,u));o.look=i===0?L3([-.1,.35,0],[0,.55,0],ss(0,1,u)):[-.45,.45,0];return o}
  // livello
  let y=i<4?lerp(-2.3,-1.35,cl((t-3)/11)):i===4?lerp(-1.35,.04,ss(0,.5,u)):.04;const snap=i===5?.84:0;const shut=i>5||(i===5&&u>snap);const cov=y>-.1;
  const h1=Math.min(y,-.67)+2.53;f1.scale.y=h1;f1.position.y=-2.53+h1/2;f2.visible=y>-.66;if(f2.visible){f2.scale.y=y+.66;f2.position.y=(y-.66)/2}
  jet.visible=!shut&&y<-.32;if(jet.visible){jet.scale.y=-.3-y;jet.position.y=(-.3+y)/2;jet.scale.x=jet.scale.z=1+.05*Math.sin(t*40)}
  flow.visible=!shut;fi.scale.y=1;rip.forEach((r,k)=>{const q=(t*1.3+k/3)%1;r.visible=!shut;r.position.y=y+.01;r.scale.setScalar(1+q*(y>-.66?.9:4));r.material.opacity=(1-q)*.7});
  disc.position.y=shut?0:-.24;const vac=i<4?0:i===4?.35*ss(.55,1,u):lerp(.35,1,ss(.15,.6,u));mem.position.y=-.06+.15*(i>5?.0:vac)+(vac>0&&i<6?.006*Math.sin(t*60):0);tr.rotation.z=shut?-.33+.1*Math.exp(-((i===5?(u-snap)*6:e+.8))*5)*Math.sin(t*50):.03;
  air.forEach((a,k)=>{const stp=cov;const q=(t*.55+k/26)%1;const p=ac.getPoint(q);a.visible=!stp&&!shut;a.position.copy(p);a.scale.setScalar(.8+.4*Math.sin(k*3))});
  hole.scale.setScalar(i===1&&u>.6||i===2?1.25+.25*Math.sin(t*9):1);
  const T=[-.25,-.1,.1],BD=[61.25,1.75,0];
  if(i===1){o.pos=L3([62.6,1.6,9.5],[60.6,.3,5.2],ss(.35,1,u));o.look=L3([60.55,.35,0],[59.9,.15,0],ss(.35,1,u));o.labels.push(['NESSUN SENSORE',[60.9,1.9,.3],-60,-250,cl((u-.08)*7)*(u<.55)])}
  if(i===2){o.pos=L3([60.6,.3,5.2],[60.3,.1,2.3],ss(0,.8,u));o.look=L3([59.9,.15,0],[59.85,.0,.1],ss(0,.8,u));o.labels.push(['IL BUCHINO',[59.87,-.08,.21],170,-230,cl((u-.15)*6)])}
  if(i===3){o.pos=L3([60.3,.1,2.3],[61.6,1.5,6.4],ss(.1,.9,u));o.look=L3([59.85,.0,.1],[60.45,.95,0],ss(.1,.9,u));o.labels.push(['ARIA',[60.02,1.02,.2],-210,-130,cl((u-.35)*6)])}
  if(i===4){o.pos=L3([61.6,1.2,6.6],[60.4,.2,3.2],ss(0,.55,u));o.look=L3([60.1,-.2,0],[59.8,-.02,0],ss(0,.55,u));o.labels.push(['BUCO COPERTO',[59.87,-.08,.21],160,-260,cl((u-.55)*7)])}
  if(i===5){o.pos=L3([61.9,2.3,4.4],[62.1,1.9,5.6],ss(.5,1,u));o.look=L3([61.2,1.95,0],[61.4,1.7,0],ss(.5,1,u));const w=new THREE.Vector3();mem.getWorldPosition(w);o.labels.push(['VUOTO',[w.x,w.y+.1,w.z],-190,-190,cl((u-.12)*7)*(u<.42)],['MEMBRANA',[w.x+.1,w.y,.2],-150,-240,cl((u-.44)*7)*(u<.78)])}
  if(i===6){o.pos=[62.2,1.6,6.6];o.look=[61.2,1.3,0];const w=new THREE.Vector3();disc.getWorldPosition(w);o.labels.push(['CHIUSA',[w.x,w.y,.2],60,-270,cl(e*6)])}
  return o}}
