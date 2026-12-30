import {THREE,cl,ss,lerp,mat,add,box,cyl,sph,tor,tube,grp,man,std,bas,vetro,liquid,lathe,stanza,cam,nuovo,L,saluta} from './scena.js';
export function build(K){
 const R=stanza(K,0,{z:-1.6,floor:'concrete',wall:'#3f6c86'});for(let k=-4;k<5;k++)for(let j=0;j<9;j++)box(R,1.12,1.12,.05,std((k+j)%2?'#4a7c98':'#457590',{roughness:.3}),k*1.18,.6+j*1.18,-1.48,.02);
 const por=std('#f6f7f8',{roughness:.18});por.side=THREE.DoubleSide;const B=grp(R,0,4.0,.1);lathe(B,[[.16,-.75],[.7,-.62],[1.35,-.1],[1.55,.35],[1.62,.35],[1.62,.42],[1.42,.42],[1.25,-.05],[.65,-.5],[.16,-.62]],por);cyl(B,.16,.04,'chrome',0,-.6,0);
 const fc=grp(B,0,.35,-1.15);cyl(fc,.12,1.0,'chrome',0,.5,0);tube(fc,[[0,.95,0],[0,1.25,.15],[0,1.25,.7],[0,1.0,.85]],.1,'chrome');box(fc,.5,.08,.12,'chrome',.25,1.3,0,.03);
 const path=[[0,3.3,.1],[0,2.5,.1],[0,1.75,.1],[.12,1.2,.1],[.55,.95,.1],[.98,1.2,.1],[1.1,1.75,.1],[1.22,2.25,.05],[1.55,2.5,-.3],[1.7,2.55,-1.4]];const V=v=>new THREE.Vector3(...v);const cur=new THREE.CatmullRomCurve3(path.map(V));add(R,new THREE.TubeGeometry(cur,140,.27,28),vetro(.28));for(const f of[.02,.27,.66,.9]){const p=cur.getPoint(f),d=cur.getTangent(f);const q=tor(R,.29,.05,'chrome',p.x,p.y,p.z);q.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),d)}
 const wa=liquid('#4bb8ff',.75);const F0=.26,F1=.665;const seg=[...Array(60)].map((_,k)=>{const f=lerp(F0,F1,k/59),p=cur.getPoint(f),d=cur.getTangent(f);const c=cyl(R,.22,.085,wa,p.x,p.y,p.z);c.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d);c.y0=p.y;return c});
 const js=cyl(R,.08,1,wa,0,4.6,-.2);const dr=[...Array(40)].map(()=>sph(R,.09,wa,0,0,0));
 const gm=bas('#8fce3a',.55);const pf=[...Array(16)].map((_,k)=>{const g=grp(R);for(let j=0;j<4;j++)sph(g,.1+.03*(j%3),gm,.09*Math.cos(j*1.7),.08*Math.sin(j*2.3),.07*Math.cos(j*2.9));return g});
 const m=man(R,-1.9,0,.7,1.75);
 return(i,u,e,t)=>{const o=nuovo();const flow=i===4||(i===6&&u>.15);let lev=1.95;if(i===5)lev=lerp(1.95,.6,ss(.1,.55,u));if(i===6)lev=lerp(.6,1.95,ss(.25,.7,u));
  seg.forEach(c=>{c.visible=c.y0<lev});js.visible=flow;if(flow){js.position.y=4.45;js.scale.y=2.0}
  dr.forEach((s,k)=>{s.visible=flow;const q=(t*.75+k/40)%1;const f=lerp(.0,1,q);s.position.copy(cur.getPoint(f));s.position.x+=.1*Math.sin(k*3);s.position.z+=.1*Math.cos(k*5)});
  const sm=i===2||i===3||i===5;const pass=i===5&&u>.6;pf.forEach((g,k)=>{g.visible=sm;if(!sm)return;let f;const q=(t*.32+k/16)%1;if(pass&&k%2){f=lerp(.98,.01,q)}else if(i===2)f=lerp(1,.72,q*ss(0,.5,u)+0);else f=lerp(1,.69,q);const p=cur.getPoint(cl(f));g.position.copy(p);if(pass&&k%2&&q>.8){g.position.set(.25*Math.sin(k),3.3+(q-.8)*9,.1)}g.scale.setScalar(pass&&q>.8?1+(q-.8)*5:.85+.15*Math.sin(t*5+k));g.rotation.z=t+k});
  m.visible=i===0||i===7||i===5;m.h.rotation.y=.5;if(i===7)saluta(m,t);else if(i===5){const b=ss(.62,.72,u);m.aL.rotation.z=-.25-2.2*b;m.aR.rotation.z=.25+2.2*b;m.h.rotation.z=.12*Math.sin(t*20)*b}else{m.aL.rotation.z=-.25;m.aR.rotation.z=.25}
  const c=[.6,1.9,0];
  if(i===0)cam(o,[1.4,3.6,10],[.9,2.4,6.4],[-.3,2.9,0],[.45,2.0,0],ss(.1,1,u),1.4);
  if(i===1){cam(o,[1.6,2.2,5.6],[.4,1.8,4.8],c,[.55,1.6,0],ss(0,1,u));L(o,"ACQUA",[.55,1.0,.35],-150,-560,cl((u-.4)*7))}
  if(i===2){cam(o,[.4,1.8,5],[2.4,2.6,5.2],[.55,1.6,0],[1.1,2.2,-.3],ss(0,.8,u));L(o,'FOGNE',[1.65,2.55,-.9],-60,-300,cl((u-.35)*7))}
  if(i===3){cam(o,[2.4,2.6,5.2],[1.4,2.0,4.6],[1.1,2.2,-.3],[.85,1.75,0],ss(0,1,u));L(o,'BLOCCATA',[1.12,1.95,.3],-240,-280,cl((u-.6)*8))}
  if(i===4)cam(o,[1.6,4.2,9],[1.0,2.6,7],[.3,3.2,0],[.4,2.4,0],ss(0,1,u));
  if(i===5){cam(o,[.8,2.0,5.4],[.9,3.6,9.6],[.55,1.7,0],[.0,2.9,0],ss(.35,.8,u));L(o,'VUOTO',[.55,1.0,.35],230,-330,cl((u-.4)*7)*(u<.6))}
  if(i===6){cam(o,[1.6,3.8,9],[.9,2.4,6.8],[.3,3,0],[.45,2.1,0],ss(0,1,u))}
  if(i===7)cam(o,[.6,3.6,9.6],[-.2,3.4,8.8],[-.4,2.8,0],[-.6,2.8,0],ss(0,1,u));
  return o}}
