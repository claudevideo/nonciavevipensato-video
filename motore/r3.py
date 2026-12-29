import sys,os,json,base64,subprocess,http.server,threading,functools,time,urllib.parse
sys.path.insert(0,'/home/claude/v'); from kit import *; import cv2
from playwright.sync_api import sync_playwright
W3=720
class V3(Vid):
    def __init__(s,name,mod,lines,**k): super().__init__('v3d-'+name,lines,**k); s.mod=mod; s.short=name
    def open(s):
        H_=functools.partial(type('Q',(http.server.SimpleHTTPRequestHandler,),{'log_message':lambda *a:0}),directory='/home/claude/v3d')
        s.srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),H_); threading.Thread(target=s.srv.serve_forever,daemon=True).start()
        s.pw=sync_playwright().start(); s.b=s.pw.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); p=s.p=s.b.new_page(viewport={'width':W3,'height':W3*16//9})
        p.on('console',lambda m:print('JS',m.text[:300]) if m.type=='error' else 0); p.on('pageerror',lambda e:print('ERR',str(e)[:500]))
        p.goto(f'http://127.0.0.1:{s.srv.server_port}/page.html?m={s.mod}&w={W3}&T='+urllib.parse.quote(json.dumps({'T':s.T,'D':s.D}))); p.wait_for_function('window.ready===1',timeout=60000)
    def fr(s,t):
        d,L=s.p.evaluate('t=>window.frame(t)',t); im=cv2.imdecode(np.frombuffer(base64.b64decode(d.split(',')[1]),np.uint8),1); im=cv2.resize(im,(W,H),interpolation=cv2.INTER_CUBIC); im=cv2.cvtColor(im,cv2.COLOR_BGR2BGRA)
        S=C.ImageSurface(C.FORMAT_RGB24,W,H); st=S.get_stride(); S.get_data()[:]=im.tobytes() if st==W*4 else b''; S.mark_dirty(); c=C.Context(S)
        for tx,x,y,dx,dy,k in L: s.lab(c,tx,x*W,y*H,dx,dy,k)
        c.translate(0,-80); c.scale(1.08,1.08); s.cta(c,t); s.caps(c,t); return S
    def lab(s,c,tx,x,y,dx,dy,k):
        c.save(); X,Y=x+dx,y+dy; c.select_font_face('Poppins',C.FONT_SLANT_NORMAL,C.FONT_WEIGHT_BOLD); c.set_font_size(40); w=c.text_extents(tx)[4]+56; X=max(w/2+30,min(W-w/2-30,X)); Y=max(200,Y)
        k=cl(k); c.set_source_rgba(1,1,1,k); c.set_line_width(5); c.new_path(); c.move_to(x,y); c.line_to(X,Y); c.stroke(); circ(c,x,y,11*back(k),YEL,1,NAVY,4)
        c.translate(X,Y); q=max(.02,back(k)); c.scale(q,q); c.new_path()
        for xx,yy,a in((w/2-34,-2,-1),(w/2-34,2,0),(-w/2+34,2,1),(-w/2+34,-2,2)): c.arc(xx,yy,34,a*math.pi/2,(a+1)*math.pi/2)
        c.close_path(); c.set_source_rgb(1,1,1); c.fill(); txt(c,tx,0,14,40,NAVY); c.restore()
    def main(s,fx=lambda s:()):
        m=sys.argv[1]
        if m=='voice': s.voice(); return
        s.load()
        if m=='s':
            s.open(); fs=[float(x) for x in sys.argv[2].split(',')] if len(sys.argv)>2 else (.3,.8); TS=[a+((s.T[i+1][0] if i+1<len(s.T) else s.D)-a)*f for i,(a,d) in enumerate(s.T) for f in fs]; K=8; R=-(-len(TS)//K); M=C.ImageSurface(C.FORMAT_RGB24,K*250,R*444); mc=C.Context(M); t0=time.time()
            for j,t in enumerate(TS): mc.save(); mc.translate(j%K*250,j//K*444); mc.scale(250/W,250/W); mc.set_source_surface(s.fr(t),0,0); mc.paint(); mc.restore()
            print('s/frame',(time.time()-t0)/len(TS)); M.write_to_png(s.d+'/sheet.png')
        elif m=='v':
            a,b=int(sys.argv[2]),int(sys.argv[3]); s.open(); P=subprocess.Popen(f'ffmpeg -y -loglevel error -f rawvideo -pix_fmt bgra -s {W}x{H} -r {F} -i - -c:v libx264 -crf 21 -preset veryfast -threads 1 -pix_fmt yuv420p {s.d}/p{a}.mp4',shell=True,stdin=subprocess.PIPE)
            for i in range(a,b): P.stdin.write(bytes(s.fr(i/F).get_data()))
            P.stdin.close(); sys.stdout.flush(); os._exit(P.wait())
        elif m=='make':
            s.audio(fx(s)); N=int(s.D*F); q=N//2; me=sys.argv[0]; t0=time.time()
            ps=[subprocess.Popen([sys.executable,me,'v',str(a),str(b)]) for a,b in((0,q),(q,N))]; assert all(p.wait()==0 for p in ps)
            open(s.d+'/l.txt','w').write(f'file p0.mp4\nfile p{q}.mp4\n')
            subprocess.run(f'ffmpeg -y -loglevel error -f concat -i {s.d}/l.txt -i {s.d}/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 160k -shortest -movflags +faststart {s.d}/{s.short}.mp4',shell=True,check=True); print('ok',s.name,s.D,round(time.time()-t0),'s')
        os._exit(0)
