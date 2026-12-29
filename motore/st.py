# python3 st.py NOME voice|s [frazioni]|make
import sys,re
sys.path.insert(0,'/home/claude/v3d'); from r3 import *
import types; mx=types.ModuleType('mix'); exec(open('/home/claude/v/mix.py').read().replace('/tmp/',f'/tmp/st{os.getpid()}'),mx.__dict__); sys.modules['mix']=mx
from finale import S as ST_,MOD,TIT
n=sys.argv[1]
def par(r):
    sp=re.sub(r'\[([^~\]]*)~[^\]]*\]',r'\1',r).replace('|',' ').replace('*','')
    cp=re.sub(r'\[[^~\]]*~([^\]]*)\]',r'\1',r); P=[]
    for p in cp.split('|'):
        hi=p.strip().startswith('*'); q=re.sub(r'[.,:;]+(?=\s|$)','',p.replace('*','')).strip(); q=re.sub(r'\bcip\b','chip',q)
        w=q.split(); h='*' if hi else ''
        if len(q)>19 and len(w)>2:
            BAD={'il','la','le','lo','gli','i','di','da','a','e','un','una','si','che','non','nel','nella','nello','del','della','sul','sulla','per','più','tu','ti','in','su','ci','ne','è','quasi','mai','dalle','alle','al','quella','quel'}
            z=min(range(1,len(w)),key=lambda z:abs(len(' '.join(w[:z]))-len(' '.join(w[z:])))+(7 if w[z-1].lower() in BAD else 0)); P+= [h+' '.join(w[:z]),h+' '.join(w[z:])]
        else: P.append(h+q)
    return re.sub(r'\s+',' ',sp).strip(),'|'.join(P)
class V5(V3):
    def voice(s):
        import soundfile as sf; from voce import say; from mix import load,SR
        t=.0;T=[]
        for i,(l,_) in enumerate(s.lines):
            a,sr=say(l); sf.write(f'{s.d}/l{i}.wav',a,sr); d=len(load(f'{s.d}/l{i}.wav')[0])/SR; T.append([round(t,3),round(d,3)]); t+=d+.09
        json.dump({'T':T,'D':round(t+.12,2)},open(s.d+'/t.json','w')); print(s.short,'durata',round(t+.12,1),flush=True)
    def open(s):
        o=json.load(open(f'/home/claude/v/v3d-{s.short}/t.json')); OT=o['T']; O=[(OT[i+1][0] if i+1<len(OT) else o['D'])-OT[i][0] for i in range(len(OT))]
        H_=functools.partial(type('Q',(http.server.SimpleHTTPRequestHandler,),{'log_message':lambda *a:0}),directory='/home/claude/v3d')
        s.srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),H_); threading.Thread(target=s.srv.serve_forever,daemon=True).start()
        s.pw=sync_playwright().start(); s.b=s.pw.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); p=s.p=s.b.new_page(viewport={'width':W3,'height':W3*16//9})
        p.on('console',lambda m:print('JS',m.text[:300]) if m.type=='error' else 0); p.on('pageerror',lambda e:print('ERR',str(e)[:500]))
        p.goto(f'http://127.0.0.1:{s.srv.server_port}/page.html?m={s.mod}&w={W3}&T='+urllib.parse.quote(json.dumps({'T':s.T,'D':s.D,'S':s.shots,'O':O}))); p.wait_for_function('window.ready===1',timeout=60000)
    def fr(s,t): s.now=t; return super().fr(t)
    def hk(s): return min(3.0,max(2.2,s.T[1][0]-.05))
    def lab(s,c,tx,x,y,dx,dy,k):
        t=s.now
        if t<s.hk() or t>s.T[-1][0]: return
        super().lab(c,tx,x,y,dx+9*math.sin(t*3.1+len(tx)),dy+9*math.sin(t*3.9+x),k)
    def tit(s,c,t):
        e=s.hk()
        if t>=e: return
        P=TIT[s.short].split('|'); o=cl((e-t)/.18); c.save(); c.translate(500,335-420*(1-ss(0,1,o))+6*math.sin(t*4.6)); q=(1+.16*math.exp(-t*8))*(1+.012*t); c.scale(q,q); c.rotate(-.035+.012*math.sin(t*3.7))
        for j,p in enumerate(P):
            c.select_font_face('Poppins',C.FONT_SLANT_NORMAL,C.FONT_WEIGHT_BOLD); c.set_font_size(98); z=min(98,98*800/c.text_extents(p)[4]); c.set_font_size(z); w=c.text_extents(p)[4]+56; y=j*128
            c.new_path(); c.rectangle(-w/2+7,y-88+9,w,120); c.set_source_rgb(*NAVY); c.fill(); c.rectangle(-w/2,y-88,w,120); c.set_source_rgb(*(YEL if j==0 else RED)); c.fill(); txt(c,p,0,y-28+z*.36,z,NAVY if j==0 else WHT)
        c.restore()
    def caps(s,c,t,y=1310):
        s.tit(c,t)
        i,_,e=s.at(t); P=s.lines[i][1].split('|'); d=s.T[i][1]; w=[len(p)+3 for p in P]; S=sum(w); acc=0
        for j,(p,q) in enumerate(zip(P,w)):
            a,b=acc/S*d,(acc+q)/S*d; acc+=q
            if a<=max(e,0)<b or (p is P[-1] and e>=a):
                hi=p.startswith('*'); p=p.lstrip('*').upper(); g=max(0,e-a); k=cl((g+.04)/.13); base=104 if i==0 else 92
                c.select_font_face('Poppins',C.FONT_SLANT_NORMAL,C.FONT_WEIGHT_BOLD); c.set_font_size(base); z=min(base,base*860/c.text_extents(p)[4])
                sg=1 if (i+j)%2 else -1
                c.save(); c.translate(500,y+5*math.sin(t*4.2)); c.rotate(sg*(.045*math.exp(-g*7)+.010*math.sin(t*3.3))); q2=(.55+.45*back(k))*(1+.05*min(g,1.6))*(1+.05*math.exp(-g*9)); c.scale(q2,q2); txt(c,p,0,0,z,YEL if hi else WHT,stroke=26); c.restore(); return
shots,fx=[ [list(x) for x in a] for a,_ in ST_[n][0]],ST_[n][1]
i=list(ST_).index(n); V=V5(n,MOD.get(n,n),[par(r) for _,r in ST_[n][0]],seed=i%3,bpm=124+i%4*2); V.shots=shots; V.d=f'/home/claude/v/st-{n}'; os.makedirs(V.d,exist_ok=True)
sys.argv=[sys.argv[0]]+sys.argv[2:]
_p=subprocess.Popen
def P2(a,**k):
    if isinstance(a,list) and len(a)>2 and a[2]=='v': a=a[:2]+[n]+a[2:]
    return _p(a,**k)
subprocess.Popen=P2
V.main(lambda s:[(s.T[k][0]+u*s.T[k][1],q) for k,u,q in fx])
