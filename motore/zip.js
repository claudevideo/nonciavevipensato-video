import {THREE,cl,ss,lerp,mat,box,cyl,sph,tor,ext,grp,man,std,bas,vetro,stanza,fondo,cam,nuovo,L,saluta} from './scena.js';
const N=46,PI=.3;
export function build(K){
 const A=fondo(K,0,-2.5,'#2a3b6b');const cl_=std('#26407a',{roughness:.95,map:mat.concrete.map});
 const tp=[-1,1].map(d=>{const g=grp(A);return{d,seg:[...Array(N)].map((_,k)=>{const s=grp(g);box(s,1.5,PI*1.02,.07,cl_,d*.98,0,0,0);box(s,.1,PI*1.02,.12,std('#e8c14a'),d*.32,0,0,0);const T=grp(s);const P=[[0,-.075],[.34,-.075],[.34,.075],[0,.075],[-.1,.05],[-.1,-.05]].map(v=>[v[0]*d,v[1]]);ext(T,d>0?P:P.slice().reverse(),.3,'brass',0,0,0,[],.012);sph(T,.045,'brass',d*-.02,.085,0);return s})}});
 const S=grp(A);const top=ext(S,[[-.62,-.75],[.62,-.75],[.7,-.1],[1.0,.75],[-1.0,.75],[-.7,-.1]],.08,vetro(.38,'#ffe9b0'),0,0,.3);ext(S,[[-.62,-.75],[.62,-.75],[.7,-.1],[1.0,.75],[-1.0,.75],[-.7,-.1]],.08,'steel',0,0,-.3);const wd=ext(S,[[0,.02],[.3,.8],[-.3,.8]],.5,'red');for(const d of[-1,1]){const P=[[.42,-.75],[.62,-.75],[.7,-.1],[1.0,.75],[.82,.75],[.5,-.1]].map(v=>[v[0]*d,v[1]]);ext(S,d>0?P:P.slice().reverse(),.6,'steel',0,0,0)}
 const tab=grp(S,0,.2,.42);tor(tab,.16,.05,'chrome',0,0,0,0,0,0);ext(tab,[[-.16,-.1],[.16,-.1],[.24,-1.3],[-.24,-1.3]],.08,'chrome',0,-.05,.08);
 const pc=grp(A);cyl(pc,.16,2.6,'yellow',0,1.75,0,0,0,0,.16,6);cyl(pc,.16,.4,'wood',0,.25,0,0,0,0,0,24).rotation.x=Math.PI;cyl(pc,.06,.14,'black',0,.1,0,0,0,0,0).rotation.x=Math.PI;
 const D=stanza(K,60);const m=man(D,0,0,0,1.5);
 return(i,u,e,t)=>{const o=nuovo();A.visible=i<7;D.visible=i===7;
  if(i===7){m.aL.rotation.z=-.3;m.aR.rotation.z=.8+.1*Math.sin(t*6);m.aR.rotation.x=-1.2;m.h.rotation.x=.25;m.h.rotation.y=.3*Math.sin(t*2);cam(o,[61.2,2.6,6.6],[60.3,2.4,5.6],[60,1.7,0],[60,1.7,0],ss(0,1,u));return o}
  let s=0,open=.5,tilt=1;S.visible=i===0||i>=4;pc.visible=i===6;
  if(i===0)s=lerp(-3.2,1.2,ss(.05,.95,u));if(i===4)s=0;if(i===5)s=u<.5?lerp(-1.3,1.1,ss(0,.46,u)):lerp(1.1,-1.3,ss(.54,1,u));if(i===6)s=1.6;
  top.visible=true;top.material.opacity=i===0?.9:.3;tab.visible=i===0||i===5;
  tp.forEach(({d,seg})=>seg.forEach((g,k)=>{const y=(k-N/2)*PI+(d>0?PI/2:0);let x=0,r=0,yy=y;
   if(i===1){x=d*.62;}else if(i===2){const q=ss(.15,.55,u);const b=u>.55?.03*Math.sin(t*40)*(u<.9):0;x=d*(lerp(.62,.2,q)+b);yy=y-(d>0?PI/2:0)}
   else if(i===3){const f=lerp(-1.6,1.6,u);const q=cl((y-f)*.9+.0);x=d*q*.75;r=d*-.55*Math.min(1,q*2)}
   else{const q=Math.max(0,y-s+.05);const c=Math.min(q,.9);x=d*(c*.42+Math.max(0,q-.9)*.34);r=q>0?-d*Math.min(.42,q*.8):0}
   g.position.set(x,yy,0);g.rotation.z=r}));
  S.position.set(0,s,0);pc.position.set(.1+.25*Math.sin(t*7),-.3+.7*Math.sin(t*2.2),.2);pc.rotation.set(.9,0,-.5);
  if(i===0)cam(o,[1.8,.2,8],[.6,.9,5.6],[0,0,0],[0,.7,0],ss(0,1,u));
  if(i===1){cam(o,[1.6,.8,4],[.9,.5,2.7],[0,.1,0],[0,.1,0],ss(0,1,u));L(o,'PUNTA',[-.6,.09,.15],-150,-300,cl((u-.3)*7));L(o,'INCAVO',[.62,.08,.15],170,-300,cl((u-.62)*7))}
  if(i===2){cam(o,[.6,.4,3.4],[.3,.3,2.9],[0,.1,0],[0,.1,0],ss(0,1,u));L(o,'NON ENTRANO',[0,0,.15],0,-430,cl((u-.6)*8))}
  if(i===3){cam(o,[-.9,.2,4.2],[.7,.5,4.4],[0,.1,0],[0,.3,0],ss(0,1,u))}
  if(i===4){cam(o,[1.8,1.0,5.6],[.4,.4,3.9],[0,.1,0],[0,.05,0],ss(0,.8,u));L(o,'CUNEO',[0,.6,.3],0,-330,cl((u-.6)*7))}
  if(i===5){cam(o,[.4,.4,4.6],[-.8,.4,5.0],[0,0,0],[0,0,0],ss(0,1,u));L(o,u<.5?'CHIUDE':'APRE',[.65,s-.2,.3],190,-260,u<.5?cl((u-.1)*8):cl((u-.55)*8))}
  if(i===6)cam(o,[1.6,1.2,5.4],[.6,.8,4.4],[0,.2,0],[0,.2,0],ss(0,1,u));
  return o}}
