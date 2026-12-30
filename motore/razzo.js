import {THREE,cl,ss,lerp,back,mat,add,box,cyl,sph,tor,ext,grp,man,std,bas,lathe,stanza,cam,nuovo,L,saluta} from './scena.js';
export function build(K){
 const A=grp(K.S);box(A,120,120,.2,new THREE.MeshBasicMaterial({color:'#8fbbe8'}),0,20,-40,0);box(A,120,.2,60,std('#b9a37c',{roughness:.95}),0,-.1,-12,0);box(A,120,.02,20,std('#3f86c0',{roughness:.2}),0,.02,-32,0);for(let k=0;k<9;k++){const c=grp(A,-22+k*6,13+(k*7)%9,-34);for(let j=0;j<4;j++)add(c,new THREE.SphereGeometry(1.2+.3*(j%2),16,12),new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.8}),j*1.2,.3*(j%2),0)}
 const T=grp(A,-2.3,0,-.4);for(const x of[-.55,.55])for(const z of[-.55,.55])box(T,.14,12,.14,'dark',x,6,z,.01);for(let j=0;j<12;j++){box(T,1.2,.1,1.2,'dark',0,j+.5,0,.01);box(T,.08,1.5,.08,'steel',0,j+1,.55,0,0,0,j%2?.85:-.85)}
 const AR=[-1,1].map(d=>{const g=grp(A,-1.65,7.3,-.4+d*.5);box(g,3.3,.34,.2,'yellow',1.6,0,d*.12,.03);box(g,3.0,.08,.1,'dark',1.6,-.2,d*.12,.02);return{g,d}});
 const st=std('#c9ced6',{metalness:.9,roughness:.32});
 const flame=(p)=>{const g=grp(p);g.a=add(g,new THREE.ConeGeometry(.42,2.6,24,1,true),bas('#ffb347',.75),0,-1.3,0,Math.PI);g.b=add(g,new THREE.ConeGeometry(.24,1.8,24,1,true),bas('#fff3c4',.95),0,-.9,0,Math.PI);return g};
 const Bo=grp(A);cyl(Bo,.5,7,st,0,3.5,0);for(let j=0;j<7;j++)tor(Bo,.502,.012,'dark',0,.7+j*.95,0,Math.PI/2);for(let k=0;k<7;k++)cyl(Bo,.1,.3,'dark',.3*Math.cos(k*.9),-.1,.3*Math.sin(k*.9),0,0,0,.06);const fins=[0,1,2].map(k=>{const a=k*2.094+.5;const p=grp(Bo,0,6.55,0);p.rotation.y=-a;const f=grp(p,.86,0,0);for(let j=0;j<5;j++){box(f,.6,.05,.05,'dark',0,-.26+j*.13,0,0);box(f,.05,.57,.05,'dark',-.28+j*.14,0,0,0)}return f});for(const d of[-1,1])cyl(Bo,.07,.34,'red',0,6.15,d*.62,Math.PI/2);const f1=flame(Bo);
 const Sh=grp(A);cyl(Sh,.5,4.2,st,0,2.1,0);lathe(Sh,[[.5,4.2],[.47,4.8],[.36,5.4],[.18,5.85],[0,6.0]],st);add(Sh,new THREE.CylinderGeometry(.508,.508,4.2,32,1,true,-Math.PI/2+.0,Math.PI),std('#17191f',{roughness:.7}),0,2.1,0);for(const y of[.6,4.4])for(const d of[-1,1])ext(Sh,[[0,-.6],[.55,-.45],[.55,.3],[0,.7]].map(v=>[v[0]*d,v[1]]),.07,'black',d*(y>1?.42:.48),y,0);for(const d of[-1,1])cyl(Sh,.06,.3,'red',0,3.9,d*.58,Math.PI/2);const f2=flame(Sh);
 const m=man(A,1.9,0,3.2,.62);const lg=grp(A);for(const d of[-1,1])box(lg,.12,1.6,.14,'red',d*.75,.6,0,.02,0,0,d*.5);
 const sm=[...Array(26)].map(()=>add(A,new THREE.SphereGeometry(.5,14,10),new THREE.MeshBasicMaterial({color:'#f1efe9',transparent:true,opacity:.55,depthWrite:false})));
 return(i,u,e,t)=>{const o=nuovo();let y=1.4,arm=.55,on=0,ship=i===3,tilt=0;const both=i===4;lg.visible=i===9;m.visible=i===0||i===10||i===9;
  if(i===0){y=lerp(8.5,1.4,ss(0,.7,u));arm=lerp(.55,0,ss(.6,.8,u));on=u<.82?1:0}
  if(i===1){arm=0}if(i===2){y=lerp(12,1.4,ss(0,.8,u));arm=lerp(.55,0,ss(.7,.9,u));on=u<.9?1:0;tilt=.18*(1-ss(0,.6,u))}
  if(i===3){y=lerp(11,2.4,ss(0,.75,u));arm=lerp(.55,0,ss(.65,.85,u));on=u<.87?1:0;tilt=-.25*(1-ss(0,.5,u))}
  if(i===4)arm=0;if(i===5){y=lerp(26,9,ss(0,1,u));on=u>.4?1:0}if(i===6){y=9;on=1;tilt=.1*Math.sin(t*2)}
  if(i===7){y=1.4+.12*Math.sin(t*2)*(1-ss(.6,.8,u));arm=lerp(.55,0,ss(.35,.85,u));on=u<.9?1:0}if(i===8||i===10)arm=0;if(i===9)arm=.55;if(i===9)y=1.4;
  Bo.visible=!ship;Sh.visible=ship||both;Bo.position.set(0,y,-.4);Bo.rotation.z=tilt;Sh.position.set(both?2.4:0,both?0.4:y,-.4);Sh.rotation.z=ship?tilt:0;Sh.rotation.y=.6;
  for(const[f,v]of[[f1,!ship],[f2,ship]]){f.visible=!!(on&&v);f.scale.set(1+.1*Math.sin(t*50),(1+.18*Math.sin(t*63)+.1*Math.sin(t*37))*(i===7?.8:1.15),1+.1*Math.sin(t*44))}
  AR.forEach(({g,d})=>{g.rotation.y=-d*arm;g.position.z=-.4+d*lerp(.52,.62,arm)});fins.forEach((f,k)=>{f.rotation.x=i===6?.5*Math.sin(t*3+k*2):0});
  sm.forEach((s,k)=>{const w=on&&y<3.2;s.visible=!!w;if(w){const q=(t*.8+k/26)%1;const a=k*2.4;s.position.set(Math.cos(a)*(.4+q*3.2),.2+q*.9,-.4+Math.sin(a)*(.4+q*2.2));s.scale.setScalar(.5+q*1.6);s.material.opacity=.5*(1-q)}});
  if(i===10)saluta(m,t);else{m.aL.rotation.z=-.25;m.aR.rotation.z=.25;m.h.rotation.x=-.5}
  if(i===0){cam(o,[3.6,2.2,15],[2.2,2.6,12.5],[-.4,5.6,0],[-.4,5.2,0],ss(0,1,u),1.25);L(o,'71 METRI',[.5,y+5,-.3],170,-120,cl((u-.12)*7)*(u<.6))}
  if(i===1)cam(o,[-3,8.6,8.5],[2.6,7.6,8.5],[-.6,6.0,0],[-.4,6.0,0],ss(0,1,u),1.25);
  if(i===2)cam(o,[5,3.4,14],[3.4,4.0,12],[-.3,7,0],[-.3,5.4,0],ss(0,1,u),1.25);
  if(i===3)cam(o,[3.6,3.4,13],[2.2,4.4,10.5],[-.3,7,0],[-.3,5.4,0],ss(0,1,u),1.25);
  if(i===4){cam(o,[2.6,3.4,14],[1.8,4,12.4],[.3,4.8,0],[.3,4.8,0],ss(0,1,u),1.3);L(o,'21 DICEMBRE',[0,8.2,0],-150,-150,cl((u-.12)*8));L(o,'22 DICEMBRE',[2.4,6.0,0],120,-260,cl((u-.3)*8))}
  if(i===5)cam(o,[2.4,y+1,9],[1.6,y+.5,8],[0,y+2.4,0],[0,y+1.2,0],ss(0,1,u),1.25);
  if(i===6){cam(o,[3.4,17.2,4.6],[2.4,16.6,3.6],[0,15.3,-.3],[0,15.4,-.3],ss(0,1,u));L(o,'ALETTE',[.75,15.55,.3],120,-260,cl((u-.15)*7))}
  if(i===7)cam(o,[1.2,10.4,7],[2.0,9.6,6],[-.3,6.6,-.3],[-.2,7,-.3],ss(0,1,u),1.25);
  if(i===8){cam(o,[2.6,8.6,4],[1.7,8.3,2.8],[0,7.3,0],[0,7.4,.1],ss(0,1,u));L(o,'PERNO',[0,7.55,.35],150,-250,cl((u-.12)*7))}
  if(i===9){lg.position.set(0,.9,-.3);cam(o,[2.2,2.2,8],[1.6,1.8,6.4],[.3,2.0,0],[.3,1.7,0],ss(0,1,u),1.3);L(o,'PESO IN PIÙ',[.95,.9,-.2],100,-330,cl((u-.35)*7))}
  if(i===10)cam(o,[3.2,1.0,8.6],[3.0,1.1,7.4],[1.1,2.4,0],[1.3,2.2,0],ss(0,1,u),1.25);
  return o}}
