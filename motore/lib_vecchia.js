import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
export {THREE};
export const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)}, lerp=(a,b,k)=>a+(b-a)*k;
export const back=x=>{x=cl(x);return 1+2.7*(x-1)**3+1.7*(x-1)**2};
export const L3=(a,b,k)=>a.map((v,i)=>lerp(v,b[i],k));
const M=(o)=>new THREE.MeshStandardMaterial(o);
function noiseTex(base,amp,n=256,streak=0){const c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d'),d=x.createImageData(n,n);let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;
 for(let j=0;j<n;j++){const row=r();for(let i=0;i<n;i++){const v=base+amp*((streak?row*.7+r()*.3:r())-.5);const k=(j*n+i)*4;d.data[k]=d.data[k+1]=d.data[k+2]=v;d.data[k+3]=255}}x.putImageData(d,0,0);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t}
export let mat={};
export function init(W,H){
 const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H);R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFShadowMap;R.toneMapping=THREE.NeutralToneMapping;R.toneMappingExposure=.95;document.body.appendChild(R.domElement);
 const S=new THREE.Scene();const pm=new THREE.PMREMGenerator(R);S.environment=pm.fromScene(new RoomEnvironment(),.04).texture;S.environmentIntensity=.55;
 const bg=document.createElement('canvas');bg.width=64;bg.height=512;const g=bg.getContext('2d'),q=g.createLinearGradient(0,0,0,512);q.addColorStop(0,'#0b1020');q.addColorStop(.5,'#1a2540');q.addColorStop(1,'#080b16');g.fillStyle=q;g.fillRect(0,0,64,512);const bt=new THREE.CanvasTexture(bg);bt.colorSpace=THREE.SRGBColorSpace;S.background=bt;
 const key=new THREE.DirectionalLight('#fff1dc',2.6);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.radius=4;key.shadow.bias=-.0006;key.shadow.normalBias=.02;const sc=key.shadow.camera;sc.left=sc.bottom=-5;sc.right=sc.top=5;sc.near=.1;sc.far=30;S.add(key,key.target);
 const rim=new THREE.DirectionalLight('#5aa2ff',1.6);S.add(rim,rim.target);
 const C=new THREE.PerspectiveCamera(34,W/H,.05,200);C.setViewOffset(W,H,0,H*.11,W,H);
 const sn=noiseTex(150,60,256,1), pn=noiseTex(170,50);
 mat={steel:M({color:'#c3c8cf',metalness:1,roughness:.42,roughnessMap:sn}),chrome:M({color:'#e4e8ee',metalness:1,roughness:.14}),dark:M({color:'#3a3f48',metalness:.85,roughness:.45}),brass:M({color:'#d9a441',metalness:1,roughness:.28}),copper:M({color:'#c9703f',metalness:1,roughness:.3}),
 red:M({color:'#e0263f',metalness:.1,roughness:.35}),yellow:M({color:'#ffc21a',metalness:.05,roughness:.4}),blue:M({color:'#2f6fe0',metalness:.1,roughness:.4}),green:M({color:'#2fa35a',metalness:.1,roughness:.4}),white:M({color:'#f2f2f0',roughness:.5}),black:M({color:'#14161b',roughness:.55}),rubber:M({color:'#1b1d22',roughness:.85}),skin:M({color:'#ffd4a6',roughness:.6}),wood:M({color:'#8a5a34',roughness:.6,roughnessMap:pn}),
 concrete:M({color:'#6d7078',roughness:.95,map:noiseTex(205,60)}),glow:new THREE.MeshBasicMaterial({color:'#fff3cf'}),
 glass:new THREE.MeshPhysicalMaterial({color:'#bfe0ff',transparent:true,opacity:.16,roughness:.05,metalness:0,side:THREE.DoubleSide,depthWrite:false}),
 fuel:new THREE.MeshPhysicalMaterial({color:'#ffb21f',transparent:true,opacity:.72,roughness:.08,emissive:'#a35a00',emissiveIntensity:.25,side:THREE.DoubleSide})};
for(const k of['red','yellow','blue','green','white','skin','wood'])mat[k].envMapIntensity=.7;
 mat.brass.envMapIntensity=1.7;mat.brass.color.set('#e8b04a');return {R,S,C,key,rim,W,H}}
export function add(p,geo,m,x=0,y=0,z=0,rx=0,ry=0,rz=0){const o=new THREE.Mesh(geo,typeof m==='string'?mat[m]:m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.castShadow=!o.material.transparent&&!o.material.isMeshBasicMaterial;o.receiveShadow=!o.material.transparent;p.add(o);return o}
export const box=(p,w,h,d,m,x,y,z,r=.04,rx,ry,rz)=>add(p,r?new RoundedBoxGeometry(w,h,d,3,Math.min(r,w/2.01,h/2.01,d/2.01)):new THREE.BoxGeometry(w,h,d),m,x,y,z,rx,ry,rz);
export const cyl=(p,r,h,m,x,y,z,rx,ry,rz,r2=r,n=48,open=false,ts=0,tl=Math.PI*2)=>add(p,new THREE.CylinderGeometry(r2,r,h,n,1,open,ts,tl),m,x,y,z,rx,ry,rz);
export const sph=(p,r,m,x,y,z)=>add(p,new THREE.SphereGeometry(r,40,28),m,x,y,z);
export const tor=(p,r,q,m,x,y,z,rx,ry,rz,arc=Math.PI*2)=>add(p,new THREE.TorusGeometry(r,q,20,64,arc),m,x,y,z,rx,ry,rz);
export const tube=(p,P,r,m,n=80)=>add(p,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P.map(v=>new THREE.Vector3(...v))),n,r,20),m);
export function ext(p,P,d,m,x=0,y=0,z=0,holes=[],bev=.015){const s=new THREE.Shape(P.map(v=>new THREE.Vector2(...v)));for(const h of holes)s.holes.push(new THREE.Path(h.map(v=>new THREE.Vector2(...v))));const g=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:bev>0,bevelSize:bev,bevelThickness:bev,bevelSegments:2,curveSegments:24});g.translate(0,0,-d/2);return add(p,g,m,x,y,z)}
export const circP=(r,n=40,x=0,y=0)=>[...Array(n)].map((_,i)=>[x+r*Math.cos(i*2*Math.PI/n),y+r*Math.sin(i*2*Math.PI/n)]);
export function grp(p,x=0,y=0,z=0){const g=new THREE.Group();g.position.set(x,y,z);p.add(g);return g}
export function man(p,x,y,z,s=1){const g=grp(p,x,y,z);g.scale.setScalar(s);const b=add(g,new THREE.CapsuleGeometry(.2,.42,8,24),'white',0,.95,0);const mk=(a,yy,l,r)=>{const j=grp(g,a,yy,0);add(j,new THREE.CapsuleGeometry(r,l,6,16),'white',0,-l/2,0);return j};g.aL=mk(-.27,1.22,.42,.07);g.aR=mk(.27,1.22,.42,.07);g.lL=mk(-.1,.66,.5,.085);g.lR=mk(.1,.66,.5,.085);g.aL.rotation.z=-.2;g.aR.rotation.z=.2;const h=grp(g,0,1.62,0);g.h=h;sph(h,.25,'skin',0,0,0);const c=add(h,new THREE.SphereGeometry(.262,32,16,0,Math.PI*2,0,Math.PI/2),'red',0,.04,0);cyl(h,.17,.03,'red',0,.06,.2);for(const d of[-1,1]){sph(h,.055,'white',d*.09,.0,.215);sph(h,.027,'black',d*.09,0,.262)}g.m=sph(h,.05,'black',0,-.12,.215);return g}
export function spring(p,r,h,n,q,m){const P=[];for(let i=0;i<=n*16;i++){const a=i/16*2*Math.PI;P.push(new THREE.Vector3(r*Math.cos(a),i/(n*16)*h,r*Math.sin(a)))}return add(p,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P),n*18,q,8),m)}
export function arrow(p,m,l=1,r=.06){const g=grp(p);cyl(g,r,l,m,0,l/2,0);cyl(g,r*2.4,r*4.5,m,0,l+r*2,0,0,0,0,.001);return g}
