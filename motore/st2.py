# python3 st.py NOME voice|s [frazioni]|make
import sys,re
sys.path.insert(0,'/home/claude/v3d'); from r3 import *
import types; mx=types.ModuleType('mix'); exec(open('/home/claude/v/mix.py').read().replace('/tmp/',f'/tmp/st{os.getpid()}'),mx.__dict__); sys.modules['mix']=mx
from nuovo import S as ST_,MOD,TIT,TAG; import r3; W3=r3.W3=int(os.environ.get('RIS','1080'))
n=sys.argv[1]
def par(r):
    sp=re.sub(r'\[([^~\]]*)~[^\]]*\]',r'\1',r).replace('|',' ').replace('*','')
    cp=re.sub(r'\[[^~\]]*~([^\]]*)\]',r'\1',r); P=[]
    for p in cp.split('|'):
        hi=p.strip().startswith('*'); q=re.sub(r'[:;]+(?=\s|$)','',p.replace('*','')).strip(); q=re.sub(r'\bcip\b','chip',q)
        w=q.split(); h='*' if hi else ''
        if len(q)>19 and len(w)>2:
            BAD={'il','la','le','lo','gli','i','di','da','a','e','un','una','si','che','non','nel','nella','nello','del','della','sul','sulla','per','più','tu','ti','in','su','ci','ne','è','quasi','mai','dalle','alle','al','quella','quel'}
            z=min(range(1,len(w)),key=lambda z:abs(len(' '.join(w[:z]))-len(' '.join(w[z:])))+(7 if w[z-1].lower() in BAD else 0)); P+= [h+' '.join(w[:z]),h+' '.join(w[z:])]
        else: P.append(h+q)
    return re.sub(r'\s+',' ',sp).strip(),'|'.join(P)
class V5(V3):
    def ctat(s): return s.T[4][0]+.1 if s.short=='cieco' else super().ctat()
    def voice(s):
        import soundfile as sf; from voce import say; from mix import load,SR
        t=.0;T=[]
        for i,(l,_) in enumerate(s.lines):
            a,sr=say(l); sf.write(f'{s.d}/l{i}.wav',a,sr); d=len(load(f'{s.d}/l{i}.wav')[0])/SR; T.append([round(t,3),round(d,3)]); t+=d+.09
        json.dump({'T':T,'D':round(t+.12,2)},open(s.d+'/t.json','w')); print(s.short,'durata',round(t+.12,1),flush=True)
    def open(s):
        o=json.load(open(s.d+'/t.json')) if not os.path.exists(f'/home/claude/v/v3d-{s.short}/t.json') else json.load(open(f'/home/claude/v/v3d-{s.short}/t.json')); OT=o['T']; O=[(OT[i+1][0] if i+1<len(OT) else o['D'])-OT[i][0] for i in range(len(OT))]
        H_=functools.partial(type('Q',(http.server.SimpleHTTPRequestHandler,),{'log_message':lambda *a:0}),directory='/home/claude/v3d')
        s.srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),H_); threading.Thread(target=s.srv.serve_forever,daemon=True).start()
        s.pw=sync_playwright().start(); s.b=s.pw.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); p=s.p=s.b.new_page(viewport={'width':W3,'height':W3*16//9})
        p.on('console',lambda m:print('JS',m.text[:300]) if m.type=='error' else 0); p.on('pageerror',lambda e:print('ERR',str(e)[:500]))
        p.goto(f'http://127.0.0.1:{s.srv.server_port}/page.html?m={s.mod}&w={W3}&T='+urllib.parse.quote(json.dumps({'T':s.T,'D':s.D,'S':s.shots,'O':O}))); p.wait_for_function('window.ready===1',timeout=60000)
    def hk(s): return s.T[1][0]-.05
    def fr(s,t):
        s.now=t; d,L=s.p.evaluate('t=>window.frame(t)',t); im=cv2.imdecode(np.frombuffer(base64.b64decode(d.split(',')[1]),np.uint8),1)
        if im.shape[1]!=W: im=cv2.resize(im,(W,H),interpolation=cv2.INTER_CUBIC)
        if not hasattr(s,'vig'):
            yy,xx=np.mgrid[0:H,0:W].astype(np.float32); r=np.sqrt(((xx-W/2)/(W*.74))**2+((yy-H*.52)/(H*.66))**2); v=1-.42*np.clip(r-.45,0,1)**1.5; v*=1-.36*np.clip(1-yy/(H*.36),0,1)**.8; s.vig=v[...,None]*np.array([.97,1.0,1.03],np.float32)
        sm=cv2.resize(im,(W//8,H//8),interpolation=cv2.INTER_AREA).astype(np.float32); gl=cv2.resize(cv2.GaussianBlur(np.clip(sm-165,0,90),(0,0),9),(W,H))
        im=np.clip((im.astype(np.float32)+.42*gl)*s.vig,0,255).astype(np.uint8); im=cv2.cvtColor(im,cv2.COLOR_BGR2BGRA)
        S=C.ImageSurface(C.FORMAT_RGB24,W,H); S.get_data()[:]=im.tobytes(); S.mark_dirty(); c=C.Context(S)
        if t<s.T[-1][0]:
            for tx,x,y,dx,dy,k in L: s.lab(c,tx,x*W,y*H,dx,dy,k)
        s.marchio(c,t); s.segui(c,t); s.tit(c,t); s.caps(c,t); return S
    def rr(s,c,x,y,w,hh,r):
        c.new_path()
        for xx,yy,a in((x+w-r,y+r,-1),(x+w-r,y+hh-r,0),(x+r,y+hh-r,1),(x+r,y+r,2)): c.arc(xx,yy,r,a*math.pi/2,(a+1)*math.pi/2)
        c.close_path()
    def mw(s,c,tx,z,f='Montserrat ExtraBold'): c.select_font_face(f,C.FONT_SLANT_NORMAL,C.FONT_WEIGHT_BOLD); c.set_font_size(z); return c.text_extents(tx)[4]
    def om(s,c,tx,x,y,z,col=(1,1,1),a=1,f='Montserrat ExtraBold'):
        for q,b in((34,.07),(24,.10),(15,.16),(8,.28)): txt2(c,tx,x,y+4,z,(0,0,0),a*b,f,q)
        txt2(c,tx,x,y,z,col,a,f,0)
    def riq(s,c,x,y,w,hh,a,k=1):
        c.set_source_rgba(*ARA,a); c.set_line_width(4); c.rectangle(x,y,w*k,hh); c.stroke()
        for px,py in((x,y),(x+w*k,y),(x,y+hh),(x+w*k,y+hh)): c.rectangle(px-7,py-7,14,14); c.set_source_rgba(1,1,1,a); c.fill_preserve(); c.set_source_rgba(*ARA,a); c.set_line_width(3); c.stroke()
    def marchio(s,c,t):
        z=31; tx='nonciavevipensato'; w=s.mw(c,tx,z); x=1080-64-w; s.om(c,tx,x,262,z,a=.9); circ(c,x-22,251,10+1.2*math.sin(t*3),ARA)
    def lab(s,c,tx,x,y,dx,dy,k):
        k=cl(k); t=s.now
        if k<=0 or t<.4: return
        X,Y=x+dx+6*math.sin(t*2.3+len(tx)),y+dy+6*math.sin(t*2.9+x*.01); z=42; w=s.mw(c,tx,z)+60; X=max(w/2+40,min(W-w/2-40,X)); Y=max(690 if t<s.hk() else 560,min(1500,Y))
        c.set_source_rgba(1,1,1,.95*k); c.set_line_width(4); c.new_path(); c.move_to(x,y); c.line_to(lerp(x,X,k),lerp(y,Y,k)); c.stroke(); circ(c,x,y,10*back(k),ARA,1,(1,1,1),4)
        c.save(); c.translate(X,Y); q=max(.02,back(k)); c.scale(q,q); s.rr(c,-w/2,-38,w,76,38); c.set_source_rgba(.07,.10,.17,.92); c.fill(); txt2(c,tx,-w/2+30,15,z,(1,1,1),1,'Montserrat ExtraBold',0); c.restore()
    def tit(s,c,t):
        e=s.hk()
        if t>=e: return
        o=cl((e-t)/.2); a=o; P=TIT[s.short].split('|'); x=72+3*math.sin(t*2.2); y0=430-60*(1-o)+4*math.sin(t*2.7); q=1+.10*math.exp(-t*9)+.008*t
        c.save(); c.translate(x,y0); c.scale(q,q); g=TAG[s.short]; w=s.mw(c,g,30)+74; s.rr(c,0,-112,w,54,27); c.set_source_rgba(.07,.10,.17,.92*a); c.fill(); circ(c,27,-85,8,ARA,a); txt2(c,g,48,-74,30,(1,1,1),a,'Montserrat ExtraBold',0)
        z=min(86*900/s.mw(c,p,86) if s.mw(c,p,86)>900 else 86 for p in P)
        s.om(c,P[0],0,32,z,a=a); s.om(c,P[1],0,32+z*1.36,z,a=a); k=ss(.12,.5,t); s.riq(c,-16,32+z*1.36-z*.92,s.mw(c,P[1],z)+32,z*1.26,a*(k>.01),k); c.restore()
    def caps(s,c,t):
        i,_,e=s.at(t)
        if i==0: return
        P=s.lines[i][1].split('|'); d=s.T[i][1]; w=[len(p)+3 for p in P]; Sg=sum(w); acc=0
        for j,(p,q) in enumerate(zip(P,w)):
            a,b=acc/Sg*d,(acc+q)/Sg*d; acc+=q
            if a<=max(e,0)<b or (p is P[-1] and e>=a):
                hi=p.startswith('*'); Wd=p.lstrip('*').split(); z=76; sp=22; ws=[s.mw(c,v,z) for v in Wd]; tw=sum(ws)+sp*(len(Wd)-1)
                if tw>920: z*=920/tw; ws=[v*920/tw for v in ws]; sp*=920/tw; tw=920
                x=540-tw/2; n=sum(len(v)+1 for v in Wd); ac=0; y=400+3*math.sin(t*2.6)
                for m,(v,wv) in enumerate(zip(Wd,ws)):
                    st=a+ac/n*(b-a)*.92; ac+=len(v)+1; g=e-st+.05
                    if g>0:
                        k=cl(g/.12); en=a+ac/n*(b-a)*.92; cur=e<en or m==len(Wd)-1; f=1 if cur else .88
                        s.om(c,v,x,y+16*(1-back(k)),z,(f,f,f),k)
                        if hi and m==len(Wd)-1: s.riq(c,x-14,y-z*.86,wv+28,z*1.18,cl((g-.06)/.1),ss(.04,.24,g))
                    x+=wv+sp
                return
    def segui(s,c,t):
        q=t-s.ctat()
        if not 0<=q<=2.7: return
        k=back(cl(q/.3))*(1-ss(2.4,2.7,q)); c.save(); c.translate(540,lerp(2100,1440,k)); c.rotate(.006*math.sin(t*3)); s.rr(c,-450,-95,900,190,44); c.set_source_rgba(.07,.10,.17,.93); c.fill_preserve(); c.set_source_rgba(1,1,1,.16); c.set_line_width(3); c.stroke()
        circ(c,-350,0,64,h('FFF3DC'),1,ARA,6); circ(c,-350,12,38,h('E8B48C')); c.new_path(); c.arc(-350,2,39,math.pi*.95,math.pi*2.05); c.close_path(); c.set_source_rgb(*h('3B2417')); c.fill(); circ(c,-363,14,5,NAVY); circ(c,-337,14,5,NAVY); c.new_path(); c.arc(-350,24,11,.2,math.pi-.2); c.set_source_rgb(*h('7A2F2A')); c.set_line_width(5); c.stroke()
        txt2(c,'nonciavevipensato',-262,-8,41,(1,1,1),1,'Montserrat ExtraBold',0); txt2(c,'una curiosità in più, ogni giorno',-262,38,27,(.78,.82,.88),1,'Montserrat',0)
        d=q>1.1; p=1-.12*math.sin(math.pi*cl((q-1.0)/.25)); c.translate(318,0); c.scale(p,p); s.rr(c,-104,-42,208,84,42); c.set_source_rgb(*(ARA if d else h('FFF3DC'))); c.fill(); tx='Fatto!' if d else 'Segui'; wv=s.mw(c,tx,36); txt2(c,tx,-wv/2,13,36,(1,1,1) if d else NAVY,1,'Montserrat ExtraBold',0); c.restore()
ARA=(1.0,.545,.10)
def txt2(c,tx,x,y,z,col,a,f,st):
    c.select_font_face(f,C.FONT_SLANT_NORMAL,C.FONT_WEIGHT_BOLD); c.set_font_size(z); c.new_path(); c.move_to(x,y); c.text_path(tx); c.set_source_rgba(*col,a)
    if st: c.set_line_width(st); c.set_line_join(C.LINE_JOIN_ROUND); c.stroke()
    else: c.fill()
shots,fx=[ [list(x) for x in a] for a,_ in ST_[n][0]],ST_[n][1]
i=list(ST_).index(n); V=V5(n,MOD.get(n,n),[par(r) for _,r in ST_[n][0]],seed=i%3,bpm=124+i%4*2); V.shots=shots; V.d=f'/home/claude/v/st-{n}'; os.makedirs(V.d,exist_ok=True)
sys.argv=[sys.argv[0]]+sys.argv[2:]
_p=subprocess.Popen
def P2(a,**k):
    if isinstance(a,list) and len(a)>2 and a[2]=='v': a=a[:2]+[n]+a[2:]
    return _p(a,**k)
subprocess.Popen=P2
V.main(lambda s:[(s.T[k][0]+u*s.T[k][1],q) for k,u,q in fx])
