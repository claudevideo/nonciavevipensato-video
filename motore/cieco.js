import {THREE,CIa,CIg,L,L3,PIA,W3,acqua,add,albero,arrow,auto,back,barra,bas,botto,box,cam,capra,casa,cielo,circP,cl,cuore,cyl,dentro,eiffel,elefante,europa,ext,festa,film,fondo,freccia,globo,grp,italia,lathe,lerp,letto,liquid,luna,man,mat,metro,moai,monte,mulo,neve,nuovo,nuvola,occhio,palma,pianeta,pino,piramide,pizza,pop,rnd,saluta,sole,spaccato,spazio,sph,spring,squalo,ss,stanza,std,stelle,strato,studio,targa,tela,terra,terraTex,testo,tor,tube,vetro,via} from './kit.js';
export const build=K=>film(K,[(g)=>{studio(g,'b','#8fc9d0');const e=occhio(g,1.35,0,2.2,0);const b=cyl(e,.2,.04,bas('#050507'),-.64,-.12,.69,Math.PI/2);tor(e,.2,.03,bas('#ff3b3b'),-.64,-.12,.72);return{e,b}},
(g)=>{box(g,40,40,.2,bas('#f7f3e8'),0,0,-1,0);const c=grp(g,-1.35,0,0);box(c,.62,.13,.05,bas('#14161b'),0,0,0,0);box(c,.13,.62,.05,bas('#14161b'),0,0,0,0);const p=sph(g,.3,bas('#ff3b2e'),1.4,0,0);return{p,c}},
(g)=>{studio(g,'b','#8fc9d0');const m=man(g,0,0,0,1.6,{top:'#ff8a1f'});const t=box(m.aR,.3,.5,.05,'black',0,-.75,.1,.05);return{m}}],
[[0,[[.5,2.3,9.5],[0,2.3,7.5],[0,2.4,0]],(h,u,t)=>{h.e.i.rotation.set(.12*Math.sin(t*3),.25*Math.sin(t*2.2),0);h.e.chiudi((t%2.2)>2.05?1:0)},[['QUI NON VEDI',[-1.0,2.1,1.1],-40,260,.4]]],
[1,[[0,0,9],[0,0,9],[0,.0,0]],(h,u,t,o)=>{o.fermo=1},[['FISSA QUESTA',[-1.35,0,0],60,-190,.3]]],
[1,[[0,0,9],[0,0,9],[0,0,0]],(h,u,t,o)=>{o.fermo=1}],
[1,[[0,0,9],[0,0,9],[0,0,0]],(h,u,t,o)=>{o.fermo=1}],
[0,[[-.4,2.3,7.5],[0,2.3,9],[0,2.4,0]],(h,u,t)=>{h.e.chiudi(0);h.e.i.rotation.set(0,0,0);h.b.scale.setScalar(1+.25*Math.sin(t*7))},[['BUCO NERO',[-1.0,2.1,1.1],-40,260,.1]]],
[2,[[.5,2.2,11.5],[0,2.3,9.8],[0,2.5,0]],(h,u,t)=>{h.m.aL.rotation.set(-2.5,0,.45);h.m.aR.rotation.set(-1.5-.3*Math.sin(t*2),0,-.5);h.m.h.rotation.z=.1*Math.sin(t*4)}]]);
