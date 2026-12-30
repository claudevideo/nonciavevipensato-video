import {THREE,cl,ss,lerp,back,L3,mat,add,box,cyl,sph,tor,tube,ext,circP,grp,man} from './lib.js';
export function build(K){
 const web=(()=>{const c=document.createElement('canvas');c.width=64;c.height=128;const x=c.getContext('2d');x.fillStyle='#b9202f';x.fillRect(0,0,64,128);for(let j=0;j<128;j+=8){x.fillStyle=j%16?'#cf3342':'#9d1826';x.fillRect(0,j,64,4)}x.fillStyle='#e9e0d8';x.fillRect(4,0,3,128);x.fillRect(57,0,3,128);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;return t})();
 const wm=r=>{const t=web.clone();t.repeat.set(1,r);t.needsUpdate=true;const m=new THREE.MeshStandardMaterial({map:t,roughness:.75});m.tex=t;return m};
 // abitacolo
 const A=grp(K.S);box(A,16,.2,10,'black',0,-1.75,0);box(A,16,12,.2,new THREE.MeshStandardMaterial({color:'#2a3654',roughness:.9}),0,3,-2.6,0);
 const seat=grp(A);const sm=new THREE.MeshStandardMaterial({color:'#4a5266',roughness:.8});box(seat,1.9,.5,1.8,sm,0,-1.0,.2,.2);box(seat,1.8,2.5,.45,sm,0,.35,-.72,.22);box(seat,.9,.65,.34,sm,0,1.95,-.75,.15);for(const d of[-1,1]){box(seat,.28,.42,1.7,'dark',d*.9,-.85,.25,.12);box(seat,.24,2.1,.35,'dark',d*.86,.3,-.58,.12)}box(seat,1.5,.5,1.4,'dark',0,-1.45,.1,.05);
 box(A,.5,6,.6,'dark',1.55,1,-1.0,.15);box(A,.34,.5,.2,'black',1.4,1.75,-.62,.05);
 const m=man(A,0,-1.35,.05,1.25);m.lL.rotation.x=m.lR.rotation.x=-1.45;
 const st1m=wm(9),st2m=wm(6),st3m=wm(5);const strip=(mm)=>add(A,new THREE.BoxGeometry(.2,1,.03),mm);const s1=strip(st1m),s2=strip(st2m),s3=strip(st3m);
 const put=(s,a,b)=>{const p=new THREE.Vector3(...a),q=new THREE.Vector3(...b),d=q.clone().sub(p),L=d.length();s.scale.y=L;s.position.copy(p).add(q).multiplyScalar(.5);d.normalize();const z=new THREE.Vector3(0,.15,1);const x=d.clone().cross(z).normalize();const zz=x.clone().cross(d).normalize();s.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,d,zz))};
 box(A,.24,.4,.14,'black',-.62,-.62,.45,.04);box(A,.16,.12,.16,'red',-.62,-.45,.47,.02);
 // arrotolatore
 const B=grp(K.S,60,0,0);box(B,40,40,.2,new THREE.MeshStandardMaterial({color:'#263150',roughness:.9}),0,0,-4,0);
 box(B,3.4,4.4,.14,'steel',0,-.35,-1.25,.05);box(B,3.4,.16,1.5,'steel',0,-2.5,-.55,.03);for(const d of[-1,1])box(B,.14,4.4,.5,'steel',d*1.68,-.35,-1.0,.03);for(const[x,y]of[[-1.4,1.6],[1.4,1.6],[-1.4,-2.2],[1.4,-2.2]])cyl(B,.1,.08,'chrome',x,y,-1.15,Math.PI/2);
 const C=[0,.3,0];const wh=grp(B,...C);const NT=24,rp=[];for(let k=0;k<NT;k++){const a=k*2*Math.PI/NT,b=(k+.82)*2*Math.PI/NT;rp.push([1.16*Math.cos(a),1.16*Math.sin(a)]);rp.push([.98*Math.cos(b),.98*Math.sin(b)])}
 ext(wh,rp,.2,'chrome',0,0,0,[0,1,2,3,4].map(k=>circP(.15,20,.62*Math.cos(k*1.2566+.5),.62*Math.sin(k*1.2566+.5))));cyl(wh,.2,.7,'brass',0,0,.1,Math.PI/2);cyl(wh,.62,.85,wm(20),0,0,-.65,Math.PI/2);
 const bm=wm(10);const belt=add(B,new THREE.BoxGeometry(.05,8,.8),bm,-.63,4.3,-.65);
 const R=tor(B,1.5,.07,'yellow',0,.3,.34,0,0,.0,Math.PI*1.08);R.rotation.z=-.1;for(let k=0;k<13;k++){const a=-.05+k*.27;ext(B,[[1.5*Math.cos(a-.05),1.5*Math.sin(a-.05)],[1.28*Math.cos(a+.05),1.28*Math.sin(a+.05)],[1.5*Math.cos(a+.1),1.5*Math.sin(a+.1)]],.12,'yellow',0,.3,.34,[],.005)}
 const arm=grp(wh,.45,-.1,.34);ext(arm,[[-.12,-.12],[.12,-.12],[.17,.3],[.3,.72],[.16,.8],[-.1,.45]],.12,'red');cyl(arm,.08,.24,'chrome',0,0,0,Math.PI/2);arm.scale.set(1.35,1.35,1);
 // sensore a pallina
 const S=grp(B,0,-1.75,.05);add(S,new THREE.LatheGeometry([[0,-.2],[.5,-.2],[.56,.1],[.5,.12],[.36,-.02],[.2,-.09],[0,-.11]].map(v=>new THREE.Vector2(...v)),40),'dark');cyl(S,.14,.5,'dark',0,-.42,0);const ball=sph(S,.23,'chrome',0,.12,0);
 const lev=grp(B,-.85,-1.42,.05);ext(lev,[[-.1,-.08],[1.25,.0],[1.28,.36],[1.16,.42],[1.06,.1],[-.1,.08]],.2,'red');cyl(lev,.09,.34,'chrome',0,0,0,Math.PI/2);box(B,.24,1.1,.2,'dark',-.85,-1.95,.05,.03);cyl(lev,.24,.05,'red',.85,-.06,0,0,0,0,.2);
 const str=[...Array(18)].map((_,k)=>box(B,1.4,.025,.025,new THREE.MeshBasicMaterial({color:'#9fc4ff',transparent:true,opacity:.5}),0,((k*.618)%1)*6-3.4,-1.0+((k*.37)%1)*2.4-1.6,0));
 let rot=0;
 return(i,u,e,t)=>{const o={labels:[]};const a=i===0||i===6||i===7||(i===5&&u>.52);A.visible=a;B.visible=!a;
  if(a){let lean=0,sc=0;
   if(i===0){if(u<.5){lean=.42*ss(.05,.45,u);sc=lean*2}else{const q=(u-.5)*2;lean=.42*(1-ss(0,.25,q));if(q>.42){const z=(q-.42)*e/u;lean=.2*ss(0,.06,q-.42)+.03*Math.sin(z*30)*Math.exp(-z*6)}sc=lean*2}}
   if(i===5){const q=(u-.52)/.48;lean=.24*Math.min(1,q*8)*(1)+.03*Math.sin(q*30)*Math.exp(-q*5)}
   if(i===6)lean=.24*(1-ss(.1,.6,u));
   m.rotation.x=lean;m.position.y=-1.35;m.h.rotation.x=(i===5?.35:0);m.lL.rotation.x=m.lR.rotation.x=-1.45-lean;m.aL.rotation.set(-.5-(i===5?.9:0),0,-.25);m.aR.rotation.set(i===7?0:-.5-(i===5?.9:0),0,i===7?2.5+.3*Math.sin(t*9):.25);m.m.scale.setScalar(i===5||(i===0&&u>.7)?1.5:.8);
   const c=(x,y,z)=>{const Y=y*Math.cos(lean)-z*Math.sin(lean),Z=y*Math.sin(lean)+z*Math.cos(lean);return[x,Y-1.35,Z+.05]};
   const sh=c(.34,1.72,.0),ch=c(.02,1.25,.32),hp=c(-.36,.7,.32),b=[-.6,-.5,.5];put(s1,[1.4,1.75,-.5],c(.36,1.68,.16));put(s2,c(.36,1.68,.16),hp);put(s3,hp,b);st1m.tex.offset.y=sc*2;
   if(i===0){o.pos=L3([3.0,1.3,6.6],[1.8,.9,5.6],ss(0,1,u));o.look=[.15,.35,0];o.labels.push(['SCORRE',[1.0,1.55,-.2],-60,-190,cl((u-.18)*7)*(u<.5)],['BLOCCATA',[1.0,1.55,-.2],-60,-190,cl((u-.74)*9)])}
   else if(i===5){o.pos=L3([2.6,1.0,6],[2.0,.9,5.2],(u-.52)/.48);o.look=[.1,.35,0]}
   else if(i===6){o.pos=L3([2.6,1.1,6],[1.2,.9,6],ss(0,1,u));o.look=[.1,.35,0]}
   else{o.pos=L3([1.2,.9,6],[.4,.8,5.2],ss(0,1,u));o.look=[.05,.4,0]}
   return o}
  let r=0,op=0,bx=0,lv=0,sp=0;
  if(i===1){r=-e*1.6}
  if(i===2){const k=.6,D=e/Math.max(u,.001);const f=x=>x<.35?x*D*1.6:.35*D*1.6+(x-.35)*D*7;r=.55+f(k)-f(Math.min(u,k));op=ss(.38,k-.02,u);if(u>k)r+=.05*Math.sin((u-k)*90)*Math.exp(-(u-k)*25)}
  if(i===3){r=-e*1.2}
  if(i===4){sp=u<.32?1:0;r=-Math.min(e,.32*e/Math.max(u,.001))*1.2;bx=back(cl((u-.36)*4));lv=ss(.42,.62,u)}
  if(i===5){bx=1;lv=1;r=-.9-(u<.2?e*.6:.2*e/Math.max(u,.001)*.6)}
  // aggancio: allinea i denti a fine corsa
  const q=2*Math.PI/NT;if((i===4&&lv>.0)||i===5){const tgt=Math.round(r/q)*q+.09;r=lerp(r,tgt,i===5?ss(.1,.2,u):0)}
  wh.rotation.z=r;bm.tex.offset.y=r*.63*1.25;arm.rotation.z=-.0-.62*op+ (op?0:.12);ball.position.set(.2*bx,.12+.07*bx,0);lev.rotation.z=.015+.17*lv;
  str.forEach((s,k)=>{s.visible=sp>0;s.position.x=((k*1.7-t*22)%12+12)%12-6});
  if(i===1){o.pos=L3([64.2,2.2,6.6],[61.6,1.0,7.2],ss(0,1,u));o.look=[60,-.05,-.3];o.labels.push(['ROCCHETTO',[60.3,.9,.2],100,-330,cl((u-.3)*7)])}
  if(i===2){o.pos=L3([61.4,1.0,6.6],[60.5,.7,4.9],ss(0,.6,u));o.look=L3([60,.2,0],[60,.55,.2],ss(0,.6,u));const w=new THREE.Vector3();wh.updateWorldMatrix(true,true);arm.localToWorld(w.set(.2,.65,.1));if(u>.6)o.labels.push(['INCASTRATO',[w.x,w.y,w.z],0,-230,cl((u-.64)*9)])}
  if(i===3){o.pos=L3([60.9,.4,6.8],[60.7,-1.1,3.4],ss(.2,.9,u));o.look=L3([60,.0,0],[59.95,-1.45,0],ss(.2,.9,u));o.labels.push(['PALLINA',[60.1,-1.6,.28],200,-220,cl((u-.6)*7)])}
  if(i===4){o.pos=L3([60.7,-1.1,3.6],[60.4,-.9,3.9],ss(0,1,u));o.look=L3([59.95,-1.4,0],[60,-1.15,0],ss(0,1,u));o.labels.push(['FRENATA!',[60.0,-1.4,.28],-120,-330,cl((u-.3)*9)*(u<.55)],['LEVETTA',[60.1,-1.33,.16],210,-330,cl((u-.6)*7)])}
  if(i===5){o.pos=L3([60.5,-.6,4.4],[60.6,-.2,5],u*2);o.look=[60,-.75,0];o.labels.push(['BLOCCATA',[60.36,-.84,.12],150,-300,cl((u-.2)*9)])}
  return o}}
