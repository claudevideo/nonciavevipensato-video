// aiuti comuni per le scene
import {THREE,cl,ss,lerp,back,L3,mat,add,box,cyl,sph,tor,tube,ext,circP,grp,man,spring,arrow} from './lib.js';
export * from './lib.js';
export const std=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.6,...o});
export const bas=(c,op=1)=>new THREE.MeshBasicMaterial({color:c,transparent:op<1,opacity:op,depthWrite:op>=1});
export const vetro=(op=.22,c='#cfe4ff')=>new THREE.MeshPhysicalMaterial({color:c,transparent:true,opacity:op,roughness:.06,metalness:.1,side:THREE.DoubleSide,depthWrite:false});
export const liquid=(c,op=.75)=>new THREE.MeshPhysicalMaterial({color:c,transparent:true,opacity:op,roughness:.08,side:THREE.DoubleSide});
export const lathe=(p,P,m,x=0,y=0,z=0,ps=0,pl=Math.PI*2,rz=0)=>add(p,new THREE.LatheGeometry(P.map(v=>new THREE.Vector2(...v)),56,ps,pl),m,x,y,z,0,0,rz);
// solido di rotazione tagliato a meta' (si vede l'interno), profilo chiuso [r,y]
export const spaccato=(p,P,m,mt)=>{const g=grp(p);const a=m.clone();a.side=THREE.DoubleSide;const b=(mt||m).clone();b.side=THREE.DoubleSide;lathe(g,P.concat([P[0]]),a,0,0,0,Math.PI/2,Math.PI);for(const d of[1,-1])add(g,new THREE.ShapeGeometry(new THREE.Shape(P.map(v=>new THREE.Vector2(v[0]*d,v[1])))),b,0,0,.002);return g};
export const stanza=(K,x,o={})=>{const g=grp(K.S,x,0,0);box(g,40,.2,30,o.floor||'wood',0,-.1,0,0);box(g,40,30,.2,std(o.wall||'#2b3a63',{roughness:.9}),0,14,o.z||-5,0);return g};
export const fondo=(K,x,z=-4,c='#263150')=>{const g=grp(K.S,x,0,0);box(g,60,60,.2,std(c,{roughness:.9}),0,0,z,0);return g};
export const testo=(s,c='#ffd23f',bg=null,w=512,h=256,f=120)=>{const k=document.createElement('canvas');k.width=w;k.height=h;const x=k.getContext('2d');if(bg){x.fillStyle=bg;x.fillRect(0,0,w,h)}x.fillStyle=c;x.font=`bold ${f}px sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(s,w/2,h/2);const t=new THREE.CanvasTexture(k);t.colorSpace=THREE.SRGBColorSpace;return t};
export const targa=(p,s,w,h,x,y,z,c,bg,f)=>add(p,new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:testo(s,c,bg,512,Math.round(512*h/w),f),transparent:!bg,toneMapped:false}),x,y,z);
export const W3=(o,x=0,y=0,z=0)=>{o.updateWorldMatrix(true,false);const v=o.localToWorld(new THREE.Vector3(x,y,z));return[v.x,v.y,v.z]};
export const saluta=(m,t)=>{m.aL.rotation.z=-2.4-.25*Math.sin(t*7);m.aR.rotation.z=2.4+.25*Math.sin(t*7);m.h.rotation.y=.25*Math.sin(t*2.5)};
export const cam=(o,a,b,la,lb,k,z)=>{o.pos=L3(a,b,k);o.look=L3(la,lb,k);if(z)o.z=z;return o};
export const nuovo=()=>({labels:[]});
export const L=(o,s,p,dx,dy,k)=>o.labels.push([s,p,dx,dy,k]);

export const spazio=(K,x,n=260,R=40)=>{const g=grp(K.S,x,0,0);box(g,240,240,.2,new THREE.MeshBasicMaterial({color:'#070a1c'}),0,0,-R-6,0);const P=[];let s=11;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let k=0;k<n;k++)P.push((r()-.5)*70,(r()-.5)*90,-R+r()*12);const b=new THREE.BufferGeometry();b.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.add(new THREE.Points(b,new THREE.PointsMaterial({color:'#ffffff',size:.22})));return g};
export const terra=(p,r,x=0,y=0,z=0)=>{const c=document.createElement('canvas');c.width=1024;c.height=512;const q=c.getContext('2d');q.fillStyle='#1f6fc4';q.fillRect(0,0,1024,512);q.fillStyle='#4a9a4f';[[520,150,70,45],[560,260,60,80],[640,140,140,60],[760,190,60,40],[250,150,80,60],[320,310,45,85],[820,350,50,30],[480,110,30,18]].forEach(a=>{q.beginPath();q.ellipse(...a,.3,0,7);q.fill()});q.fillStyle='rgba(255,255,255,.75)';for(let k=0;k<34;k++){q.beginPath();q.ellipse((k*271)%1024,40+(k*97)%430,40+(k*13)%50,7+(k*5)%8,0,0,7);q.fill()}q.fillStyle='#fff';q.fillRect(0,0,1024,26);q.fillRect(0,488,1024,24);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const e=add(p,new THREE.SphereGeometry(r,48,32),new THREE.MeshStandardMaterial({map:t,roughness:.7}),x,y,z);add(e,new THREE.SphereGeometry(r*1.04,48,32),new THREE.MeshBasicMaterial({color:'#7fc4ff',transparent:true,opacity:.14,depthWrite:false}));return e};

export const luna=(p,r,x=0,y=0,z=0)=>{const c=document.createElement('canvas');c.width=1024;c.height=512;const q=c.getContext('2d');q.fillStyle='#c9c6bd';q.fillRect(0,0,1024,512);q.fillStyle='rgba(120,118,112,.6)';[[300,200,90,60],[420,170,70,50],[380,280,60,40],[700,220,80,50],[820,300,50,36],[120,260,60,50]].forEach(a=>{q.beginPath();q.ellipse(...a,.4,0,7);q.fill()});for(let k=0;k<150;k++){const a=(k*389)%1024,b=30+(k*211)%450,s=4+(k*17)%17;q.fillStyle='rgba(95,93,88,.55)';q.beginPath();q.arc(a,b,s,0,7);q.fill();q.fillStyle='rgba(232,229,220,.6)';q.beginPath();q.arc(a+s*.22,b+s*.22,s*.72,0,7);q.fill()}const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return add(p,new THREE.SphereGeometry(r,56,40),new THREE.MeshStandardMaterial({map:t,roughness:1,bumpMap:t,bumpScale:1.5}),x,y,z)};
export const sole=(p,r,x=0,y=0,z=0)=>{const g=grp(p,x,y,z);sph(g,r,new THREE.MeshBasicMaterial({color:'#ffd75e'}),0,0,0);for(const[k,o]of[[1.12,.35],[1.35,.2],[1.8,.1]])sph(g,r*k,new THREE.MeshBasicMaterial({color:'#ffae3b',transparent:true,opacity:o,depthWrite:false}),0,0,0);return g};
export const scia=(p,a,b,q,c='#ffffff',w=.05)=>{};
