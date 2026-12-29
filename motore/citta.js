import {THREE,cl,ss,lerp,mat,add,box,cyl,sph,tor,ext,grp,man,std,bas,spazio,terra,fondo,cam,nuovo,L,casa,albero,nuvola,strato,cielo} from './bello.js';
export function build(K){
 const rock=(p,s)=>{const g=new THREE.IcosahedronGeometry(1,3),a=g.attributes.position;for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i),z=a.getZ(i),f=1+.13*Math.sin(x*4+y*3)+.1*Math.sin(z*6+x*2)+.05*Math.sin(y*11);a.setXYZ(i,x*f,y*f*.88,z*f)}g.computeVertexNormals();const G=grp(p);const m=add(G,g,std('#5b4538',{roughness:1,emissive:'#ff4a10',emissiveIntensity:.35,flatShading:true}),0,0,0);m.scale.setScalar(s);G.r=m;G.f=[...Array(9)].map((_,k)=>sph(G,s*(1.12-.07*k),bas(k<3?'#ffd35c':k<6?'#ff8a1f':'#ff4a2a',.42-.035*k),0,0,0));return G};
 const fire=(R,d,t,s)=>R.f.forEach((f,k)=>f.position.set(d[0]*s*(.18+.42*k)+.05*s*Math.sin(t*19+k*2),d[1]*s*(.18+.42*k),d[2]*s*(.18+.42*k)-.1*s));
 // citta' con omino
 const A=grp(K.S);const sky=cielo(A,-24,['#c4482f','#f08a4a','#ffd9a0'],6,50);for(let k=0;k<6;k++)nuvola(A,-8+k*3.2,3+(k*5%4),-15,1.4,'#f7c9a0');box(A,90,.3,40,std('#86b06a',{roughness:1}),0,-3.2,-8,0);
 for(let k=0;k<13;k++)casa(A,-10+k*1.75,-3.05,-9-(k%2)*1.5,1.6,2.2+(k*7%5)*.85,['#f3d9b0','#e8a06a','#d9755a','#e9d3c0'][k%4],k%3?'#b8482c':null);for(let k=0;k<6;k++)albero(A,-6+k*2.4,-3.05,-6.6,.9);box(A,60,.02,3,std('#7b7f86',{roughness:1}),0,-3.03,-3.6,0);
 const m=man(A,.2,-3.05,0,1.5),RA=rock(A,2.1);
 // cartina
 const I=fondo(K,180,-1,'#2b86ad');const it=grp(I);const P=(la,lo)=>[(lo-12.4)*.41,(la-40.6)*.55];
 K.EU.forEach(f=>{if(!f.r.some(([lo,la])=>lo>4&&lo<21&&la>30&&la<49))return;const s=new THREE.Shape(f.r.map(([lo,la])=>new THREE.Vector2(...P(la,lo))));const it0=f.n==='Italy';add(it,new THREE.ExtrudeGeometry(s,{depth:it0?.28:.14,bevelEnabled:false}),std(it0?'#7cc06a':'#c9b88f',{roughness:.8}),0,0,-.85)});
 const CI={2:['NAPOLI',40.85,14.27,[['CASERTA',41.07,14.33],['SALERNO',40.68,14.77],['AVELLINO',40.91,14.79]]],3:['MILANO',45.46,9.19,[['BERGAMO',45.70,9.67],['PAVIA',45.19,9.16],['COMO',45.81,9.09]]],4:['TORINO',45.07,7.69,[['ASTI',44.90,8.21],['CUNEO',44.39,7.55]]],5:['BARI',41.12,16.87,[['MATERA',40.67,16.60],['TARANTO',40.47,17.24]]],6:['PALERMO',38.12,13.36,[['TRAPANI',38.02,12.51]]],1:['',41.9,12.5,[]]};
 const Z=-.55,cr=grp(it);const hole=cyl(cr,.4455,.03,bas('#1a0c08'),0,0,.0,Math.PI/2),lava=cyl(cr,.30,.04,bas('#ff5a1a'),0,0,.004,Math.PI/2),core=cyl(cr,.14,.05,bas('#ffd35c'),0,0,.008,Math.PI/2),rim=tor(cr,.4455,.035,std('#7a4a2a',{emissive:'#ff5a1a',emissiveIntensity:.5}),0,0,.02),wave=tor(cr,.5,.02,bas('#fff0c0',.7),0,0,.05);
 const deb=[...Array(46)].map((_,k)=>sph(cr,.018+.012*(k%3),bas(k%2?'#ff8a1f':'#6b4a38'),0,0,0));const RI=rock(it,.17);
 const pin=[0,1,2,3].map(k=>{const g=grp(it);g.c=cyl(g,k?.03:.045,.06,new THREE.MeshBasicMaterial({color:'#ffd75e'}),0,0,0,Math.PI/2);return g});
 const cloud=[...Array(70)].map((_,k)=>{const a=k*2.399,r=.32*Math.sqrt(k);const s=sph(it,.75,new THREE.MeshBasicMaterial({color:k%2?'#14131c':'#1f1c28',transparent:true,opacity:.0}),0,0,.2);s.q=[r*Math.cos(a),r*Math.sin(a),r];return s});
 // spazio
 const S=spazio(K,120),te=terra(S,1.5,0,0,0),RS=rock(S,.45);
 return(i,u,e,t)=>{const o=nuovo();A.visible=i===0;S.visible=i===8;I.visible=i>0&&i<8;
  if(A.visible){const k=u;RA.position.set(lerp(3.2,.9,k),lerp(7.2,3.1,k),lerp(-17,-9,k));RA.scale.setScalar(lerp(.8,1.35,k));RA.r.rotation.set(t*.7,t*.5,0);fire(RA,[.6,.85,-.3],t,2.1);m.h.rotation.x=-.5;m.rotation.y=Math.PI*.0;m.aL.rotation.z=-2.5+.25*Math.sin(t*13);m.aR.rotation.z=2.5-.25*Math.sin(t*13+1);sky.material.color.set('#ffffff').lerp(new THREE.Color('#ff9a7a'),k*.6);o.lux=.85;cam(o,[1.0,-1.6,10.5],[.4,-1.6,9.2],[.3,.6,-4],[.3,.8,-4],ss(0,1,u));return o}
  if(S.visible){te.position.set(0,-.4,0);te.rotation.y=t*.25;RS.position.set(lerp(-3.6,3.4,u),lerp(2.5,1.9,u),2);RS.r.rotation.set(t,t*.7,0);RS.f.forEach(f=>f.visible=false);cam(o,[120.4,1,10],[120,.6,9.2],[120,.4,0],[120,.4,0],ss(0,1,u));L(o,'STAVOLTA PASSA',RS,0,-150,cl((u-.25)*7));return o}
  const c=CI[i]||CI[1],[x,y]=P(c[1],c[2]),fall=i===7?1:cl(u/.26),h=1-fall,g=i===7?1:ss(.26,.5,u);
  RI.visible=fall<1;RI.position.set(x+h*.9,y+h*1.1,Z+h*3.0);RI.r.rotation.set(t*2,t,0);fire(RI,[.45,.55,1.4],t,.17);
  cr.visible=fall>=1;cr.position.set(x,y,Z);hole.scale.set(g||.01,1,g||.01);const pu=1+.06*Math.sin(t*9);lava.scale.set(g*pu+.01,1,g*pu+.01);core.scale.set(g*pu+.01,1,g*pu+.01);rim.scale.setScalar(Math.max(.01,g));const w=cl((u-.26)/.35);wave.visible=w>0&&w<1&&i<7;wave.scale.setScalar(.2+w*3.2);wave.material.opacity=.7*(1-w);
  deb.forEach((d,k)=>{const q=cl((u-.26)/(.35+.1*(k%4)));d.visible=q>0&&q<1&&i<7;const a=k*2.399,r=q*(.5+.45*((k*7%10)/10));d.position.set(r*Math.cos(a),r*Math.sin(a),.05+1.5*q*(1-q)*(1+.4*(k%3)))});
  pin.forEach((p,k)=>{const q=k?c[3][k-1]:c;p.visible=i>1&&i<7&&!!q&&(k>0||fall<1);if(!p.visible)return;const[a,b]=P(q[1],q[2]);p.position.set(a,b,Z+.04);p.c.material.color.set(k&&g>.6?'#ff2a3f':'#ffd75e');p.scale.setScalar(1+.18*Math.sin(t*8+k))});
  cloud.forEach(s=>{const z=i===7?ss(.05,.75,u):0;s.visible=z>0;const[a,b,r]=s.q;s.position.set(x+a*z*1.25,y+b*z*1.25,-.1+.06*Math.sin(t*2+r*5));s.material.opacity=.93*cl(z*3-.2);s.scale.setScalar(.5+.6*z)});
  const sh=fall>=1&&u<.45&&i<7?.03*(1-(u-.26)/.19):0,jx=sh*Math.sin(t*80),jy=sh*Math.sin(t*97),X=180+x+jx,Y=y+jy;
  if(i===1){cam(o,[180.4,-3.2,8.6],[X,Y-1.6,3.4],[180.1,.2,-.6],[X,Y+.1,-.6],ss(.1,.75,u),1.25);L(o,'180 KM',[180+x+.44,y,-.5],150,-190,cl((u-.55)*7));return o}
  if(i===7){cam(o,[180.6,-2.6,4.6],[180.1,-3.0,11],[180+x,y,-.6],[180.1,.2,-.6],ss(0,.85,u),1.15);o.lux=lerp(1,.45,u);return o}
  cam(o,[X+.4,Y-2.0,3.0],[X-.15,Y-1.5,2.35],[X,Y+.12,-.55],[X,Y+.1,-.55],ss(0,1,u),1.35);
  if(fall<1)L(o,c[0],[180+x,y,Z],0,170,cl(u*14+.2));
  const off=[[-190,-150],[190,-110],[170,170]];c[3].forEach((q,k)=>{const[a,b]=P(q[1],q[2]);const dn=b-y<-.2;const ox=(a-x<0?-1:1)*(dn?230:170),oy=dn?-30:b-y>0?-170:120;L(o,q[0],[180+a,b,Z+.05],k===2&&i===2?200:ox,k===2&&i===2?-40:oy,cl((u-.42-.12*k)*9))});return o}}
