# python3 pausa.py NOME [s]  -> finali-pausa/3d-NOME.mp4
import sys,json,subprocess,os
sys.path.insert(0,'/home/claude/v'); from kit import *; import cv2, soundfile as sf
import types; mx=types.ModuleType('mix'); exec(open('/home/claude/v/mix.py').read().replace('/tmp/',f'/tmp/mx{os.getpid()}'),mx.__dict__); sys.modules['mix']=mx
from mix import load,SR,mix
TP={k:[(x[0],'*'+x[0].lower().rstrip('.')),(x[1].replace('|',' ')+' segui la pagina.',re.sub(r'[,:.](?=\||$)','',x[1].lower())+'|*segui la pagina'),(x[2],'*'+x[2].lower().rstrip('.'))] for k,x in {
'penna':("Fermo tutto!","Prima|che finisca|l'inchiostro,","Continuiamo."),
'ascensore':("Fermi al piano!","Prima|di ripartire,","Si riparte."),
'pompa-di-benzina':("Un attimo!","Mentre|fai il pieno,","Continuiamo."),
'serratura':("Fermo tutto!","Prima|di perdere le chiavi,","Continuiamo."),
'cintura-di-sicurezza':("Freno a mano!","Allaccia la cintura,|e","Si riparte."),
'razzo':("Fermi tutti!","Prima|del decollo,","Si riparte."),
'voyager':("Pausa!","Qui basta|un secondo:","Continuiamo."),
'sale':("Fermo, si scivola!","Prima|di ripartire,","Continuiamo."),
'carta':("Fermo tutto!","È gratis,|niente carta:","Continuiamo."),
'fuochi':("Fermi tutti!","Prima|del gran finale,","Continuiamo."),
'bollicine':("Aspetta a brindare!","Prima|del cin cin,","Continuiamo."),
'tappo':("Non stappare ancora!","Prima del botto,","Continuiamo."),
'orologio':("Ferma il tempo!","Ti basta|un secondo:","Si riparte."),
'iss':("Fermi tutti!","Prima di uscire|nello spazio,","Continuiamo."),
'microonde':("Fermo tutto!","Mentre|si scalda la cena,","Continuiamo."),
'lago':("Fermo tutto!","Prima di gelare,","Continuiamo."),
'eclissi':("Fermo tutto!","Prima|che faccia buio,","Continuiamo."),
'frigo':("Chiudi il frigo!","Prima di riaprirlo,","Continuiamo."),
'lampi':("Fermo tutto!","Ci metti|un lampo:","Continuiamo."),
'termos':("Pausa caffè!","Tanto|non si raffredda:","Continuiamo."),
'zip':("Fermo tutto!","Prima di chiudere|la giacca,","Continuiamo."),
'sifone':("Chiudi il rubinetto!","Prima|di riaprirlo,","Continuiamo."),
'neve':("Silenzio un attimo!","Prima|che si sciolga,","Continuiamo."),
'aereo':("Parla il comandante!","Prima|del decollo,","Buon viaggio."),
'quadrantidi':("Fermo tutto!","Esprimi un desiderio,|e","Continuiamo."),
}.items()}
MOD={'pompa-di-benzina':'pompa','cintura-di-sicurezza':'cintura'}
n=sys.argv[1]; src=f'/home/claude/v/v3d-{n}'; T0=json.load(open(src+'/t.json')); DD=T0['D']; T0=T0['T']
ct=T0[max(1,int(len(T0)*.58))][0]+.35
E_=[a+d for a,d in T0[:-2]]; cut=round((min(E_,key=lambda e:abs(e-DD*.5))+.06)*F)   # fine della frase piu' vicina a meta' video
P=Vid('pausa-'+n,TP[n])
import voce,parselmouth as pm
def tono(a,sr): p=pm.Sound(a.astype(float),sr).to_pitch(time_step=.01,pitch_floor=60,pitch_ceiling=350).selected_array['frequency']; return float(np.median(p[p>0]))
rif=np.median([tono(*sf.read(f)) for f in __import__('glob').glob(src+'/l[0-9]*.wav')])   # tono delle frasi normali di questo video
P.T=[]; VV=[]; t=0; tn=[]
for i,x in enumerate(TP[n]):
    best=None
    for q in(45,60,75,90,105):
        w,sr=voce.k.create(x[0].replace('!','.'),voice=np.repeat(voce.V[q:q+1],510,0),speed=1.15,lang='it'); f=tono(w,sr)
        if best is None or abs(f-rif)<abs(best[0]-rif)-.5: best=(f,w,sr)
    f,w,sr=best; sf.write(f'{P.d}/l{i}.wav',w,sr); y=load(f'{P.d}/l{i}.wav')[0]; VV.append(y); P.T.append([t,len(y)/SR]); t+=len(y)/SR+.06; tn.append(round(f))
P.D=99; print(n,'tono video',round(rif),'pausa',tn,'durata',round(t,1),flush=True)
off=.2; P.T=[[a+off,d] for a,d in P.T]; Dp=P.T[-1][0]+P.T[-1][1]+.04; N=round(Dp*F); Dp=N/F
full=f'/home/claude/v3d/finali/3d-{n}.mp4'
subprocess.run(f'ffmpeg -y -loglevel error -ss {(cut-.5)/F} -i {full} -frames:v 1 {P.d}/f.png',shell=True,check=True)
p0,p1=int(ct*F),int((ct+2.6)*F)+2
open(P.d+'/r.py','w').write(f"""
import sys,os; sys.path.insert(0,'/home/claude/v3d'); n='{n}'
if os.path.exists('/home/claude/v3d/{MOD.get(n,n)}.py'): V=__import__('{MOD.get(n,n)}').V
else:
    sys.argv=['x',n]; exec(open('/home/claude/v3d/vid.py').read().split('def fx')[0])
import numpy as np
V.load(); V.cta=lambda *a:0; V.open(); V.d='/tmp'; cp=V.caps; V.caps=lambda *a:0; V.fr({cut/F}).write_to_png('{P.d}/c.png'); V.caps=cp
if {len(sys.argv)}<3:
    with open('{P.d}/r.raw','wb') as o:
        for i in range({p0},{p1}): o.write(bytes(V.fr(i/30).get_data()))
os._exit(0)
""")
subprocess.run([sys.executable,P.d+'/r.py'],check=True,cwd='/home/claude/v3d')
A=cv2.imread(P.d+'/c.png'); g=cv2.resize(cv2.GaussianBlur(cv2.resize(A,(270,480),interpolation=cv2.INTER_AREA),(0,0),5),(W,H),interpolation=cv2.INTER_CUBIC)
gr=cv2.cvtColor(cv2.cvtColor(g,cv2.COLOR_BGR2GRAY),cv2.COLOR_GRAY2BGR); B=cv2.addWeighted(cv2.addWeighted(g,.45,gr,.55,0),.42,np.full_like(g,(52,26,24)),.35,0)
tap=P.T[1][0]+P.T[1][1]*.78; res=P.T[2][0]
def rr(c,x,y,w,hh,r):
    c.new_path()
    for xx,yy,a in((x+w-r,y+r,-1),(x+w-r,y+hh-r,0),(x+r,y+hh-r,1),(x+r,y+r,2)): c.arc(xx,yy,r,a*math.pi/2,(a+1)*math.pi/2)
    c.close_path()
def hand(c,x,y,s):
    c.save(); c.translate(x,y); c.rotate(-.25); c.scale(s,s); c.new_path(); c.move_to(-16,0); c.arc(0,0,16,math.pi,0); c.line_to(16,62); c.curve_to(30,52,72,62,76,82); c.line_to(76,130); c.curve_to(76,168,50,180,20,180); c.curve_to(-20,180,-34,160,-62,112); c.curve_to(-70,92,-46,80,-16,108); c.close_path(); c.set_source_rgb(1,1,1); c.fill_preserve(); c.set_source_rgb(*NAVY); c.set_line_width(9); c.set_line_join(C.LINE_JOIN_ROUND); c.stroke(); c.restore()
def fr(t):
    k=ss(0,.16,t)*(1-ss(Dp-.22,Dp,t)); im=cv2.addWeighted(B,k,A,1-k,0); im=cv2.cvtColor(im,cv2.COLOR_BGR2BGRA)
    S=C.ImageSurface(C.FORMAT_RGB24,W,H); S.get_data()[:]=im.tobytes(); S.mark_dirty(); c=C.Context(S); out=1-ss(Dp-.25,Dp-.05,t)
    c.translate(0,-80); c.scale(1.08,1.08)
    # simbolo pausa / play
    q=back(cl((t-.05)/.25))*out
    if q>.01:
        c.save(); c.translate(500,520); z=q*(1+.03*math.sin(t*7)); c.scale(z,z); circ(c,0,0,140,YEL,1,NAVY,12); c.set_source_rgb(*NAVY)
        if t<res: rr(c,-55,-65,38,130,12); c.fill(); rr(c,17,-65,38,130,12); c.fill()
        else: c.new_path(); c.move_to(-38,-68); c.line_to(76,0); c.line_to(-38,68); c.close_path(); c.set_line_join(C.LINE_JOIN_ROUND); c.set_line_width(16); c.stroke_preserve(); c.fill()
        c.restore()
    # scheda del profilo
    q=back(cl((t-P.T[1][0]+.12)/.3))*out
    if q>.01:
        c.save(); c.translate(500,930); c.scale(q,q); rr(c,-390,-170,780,350,56); c.set_source_rgb(1,1,1); c.fill_preserve(); c.set_source_rgb(*NAVY); c.set_line_width(10); c.stroke()
        c.save(); c.translate(-285,-70); c.scale(1.45,1.45); circ(c,0,0,46,YEL,1,NAVY,6); circ(c,0,10,27,h('FFD4A6'),1,NAVY,4); c.new_path(); c.arc(2,-4,26,math.pi,0); c.close_path(); c.set_source_rgb(*RED); c.fill(); circ(c,-9,10,4,NAVY); circ(c,9,10,4,NAVY); circ(c,0,22,5,h('7A1F3D')); c.restore()
        txt(c,'nonciavevipensato',-195,-68,56,NAVY,'l'); txt(c,'4 curiosità nuove ogni giorno',-195,-18,33,h('6B6F8A'),'l')
        d=t>=tap; p=1-.1*math.sin(math.pi*cl((t-tap+.08)/.2)); c.save(); c.translate(0,92); c.scale(p,p); rr(c,-330,-56,660,112,56); c.set_source_rgb(*(h('2FB56A') if d else RED)); c.fill(); txt(c,'FATTO!' if d else 'SEGUI',0,20,56,WHT); c.restore()
        if d and t-tap<.8:
            u=t-tap; random.seed(3)
            for i in range(26): a=random.random()*6.28; v=300+random.random()*420; circ(c,math.cos(a)*v*u*1.2,92+math.sin(a)*v*u+500*u*u,random.uniform(8,15),random.choice([YEL,RED,SKYB,h('2FB56A')]),1-u/.8)
        m=ss(tap-.5,tap-.08,t); 
        if t>tap-.5: hand(c,lerp(330,150,m),lerp(420,95,m)+(ss(tap+.35,tap+.6,t)*400),1.15*(1-.1*math.sin(math.pi*cl((t-tap+.08)/.2)))) if t<tap+.6 else 0
        c.restore()
    P.caps(c,t); return S
if len(sys.argv)>2:
    TS=[.1,.6,P.T[1][0]+.1,tap-.25,tap+.05,tap+.3,res+.3,Dp-.1]; M=C.ImageSurface(C.FORMAT_RGB24,8*250,444); c=C.Context(M)
    for j,t in enumerate(TS): c.save(); c.translate(j*250,0); c.scale(250/W,250/W); c.set_source_surface(fr(t),0,0); c.paint(); c.restore()
    M.write_to_png(f'/tmp/pausa-{n}.png'); print('taglio',cut/F,'pausa',Dp); sys.exit()
# audio: la musica si spegne come un giradischi, poi solo voce, poi si riparte
nn=int(Dp*SR); bed=np.zeros(nn); y=np.arange(int(.38*SR))/SR; f=520*np.exp(-y*7)+35
def add(a,x): i=int(a*SR); x=x[:nn-i]; bed[i:i+len(x)]+=x
add(0,.75*np.sin(2*np.pi*np.cumsum(f)/SR)*(1-y/.38))
z=np.arange(int(.05*SR))/SR
t=.55
while t<res: add(t,.22*np.exp(-z/.008)*np.sin(2*np.pi*1500*z)); t+=.5
y=np.arange(int(1*SR))/SR; add(tap,.4*np.exp(-y/.25)*(np.sin(2*np.pi*1046*y)+.5*np.sin(2*np.pi*1568*y)))
y=np.arange(int(.35*SR))/SR; ns=np.convolve(np.random.default_rng(1).standard_normal(len(y)),np.ones(12)/12,'same'); add(Dp-.35,.6*ns*(y/.35)**2)
gm=.8/max(np.abs(load(f)[0]).max() for f in __import__('glob').glob(src+'/l[0-9]*.wav'))   # stesso volume del resto
v=np.zeros(nn); 
for (a0,_),y in zip(P.T,VV): i=int(a0*SR); y=y[:nn-i]; v[i:i+len(y)]+=y
v*=gm
en=np.clip(np.convolve((np.abs(v)>.01).astype(float),np.ones(8000)/8000,'same')*2,0,1); sf.write(P.d+'/p.wav',np.tanh(v+np.tanh(bed)*(.42-.24*en))*.92,SR)
a,_=sf.read(src+'/mix.wav'); p,_=sf.read(P.d+'/p.wav'); i=int(cut/F*SR); r=np.linspace(0,1,300)
x,q,w=a[:i].copy(),p.copy(),a[i:].copy(); x[-300:]*=r[::-1]; q[-300:]*=r[::-1]; w[:300]*=r; sf.write(P.d+'/tot.wav',np.concatenate([x,q,w]),SR)
os.makedirs('/home/claude/v3d/finali-pausa',exist_ok=True); out=f'/home/claude/v3d/finali-pausa/3d-{n}.mp4'
raw=np.memmap(P.d+'/r.raw',np.uint8,'r').reshape(-1,H,W,4)
pr=subprocess.Popen(f'ffmpeg -y -loglevel error -f rawvideo -pix_fmt bgra -s {W}x{H} -r {F} -i - -i {P.d}/tot.wav -map 0:v -map 1:a -c:v libx264 -crf 18 -preset veryfast -threads 1 -pix_fmt yuv420p -c:a aac -b:a 160k -shortest -movflags +faststart {out}.tmp.mp4',shell=True,stdin=subprocess.PIPE)
cap=subprocess.Popen(f'ffmpeg -loglevel error -i {full} -f rawvideo -pix_fmt bgra -',shell=True,stdout=subprocess.PIPE); i=0
while True:
    b=cap.stdout.read(W*H*4)
    if len(b)<W*H*4: break
    if i==cut:
        for j in range(N): pr.stdin.write(bytes(fr(j/F).get_data()))
    pr.stdin.write(raw[i-p0].tobytes() if p0<=i<p1 and i-p0<len(raw) else b); i+=1
pr.stdin.close(); assert pr.wait()==0; os.replace(out+'.tmp.mp4',out); os.remove(P.d+'/r.raw')
print('ok',n,'taglio',round(cut/F,1),'pausa',round(Dp,1),'totale',round((i+N)/F,1),flush=True)
