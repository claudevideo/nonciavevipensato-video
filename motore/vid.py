import re,sys
from r3 import *
from testi import TESTI
n=sys.argv[1]; sys.argv=[sys.argv[0]]+sys.argv[2:]
def par(r):
    sp=re.sub(r'\[([^~\]]*)~[^\]]*\]',r'\1',r).replace('|',' ').replace('*','')
    cp=re.sub(r'\[[^~\]]*~([^\]]*)\]',r'\1',r); P=[]
    for p in cp.split('|'):
        hi=p.strip().startswith('*'); q=re.sub(r'[.,:;]+(?=\s|$)','',p.replace('*','')).strip(); q=re.sub(r'\bcip\b','chip',q); P.append(('*' if hi else '')+q)
    return re.sub(r'\s+',' ',sp).strip(),'|'.join(P)
i=list(TESTI).index(n); T=TESTI[n]; V=V3(n,n,[par(l) for l in T['r']],seed=i%3,bpm=120+i%4*2)
def fx(s):
    o=[]
    for f in T.get('fx',[]): k,u,q=f; o.append((s.T[k][0]+u*s.T[k][1],q))
    return o
_p=subprocess.Popen
def P2(a,**k): 
    if isinstance(a,list) and a[1]==sys.argv[0] and a[2]=='v': a=a[:2]+[n]+a[2:]
    return _p(a,**k)
subprocess.Popen=P2
V.main(fx)
# 'cip'
