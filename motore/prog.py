import json,os
R=json.load(open('/home/claude/v3d/programma.json'));f='/home/claude/nonciavevipensato-video/programma-tiktok.txt';o=[];m=[]
for l in open(f).read().strip().split('\n'):
    d,p,t=[x.strip() for x in l.split(' | ')]
    if d in R:
        n,c=R[d]
        if os.path.exists(f'/home/claude/nonciavevipensato-video/3d/3d-{n}.mp4'): p,t=f'3d/3d-{n}.mp4',c
        else: m.append(n)
    o.append(f'{d} | {p} | {t}')
open(f,'w').write('\n'.join(o)+'\n');print('mancano',m)
