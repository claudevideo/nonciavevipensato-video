import re,sys
b=open('kit.js').read()+open('bello.js').read()+open('scena.js').read()+open('lib.js').read()
n=sorted((set(re.findall(r'export (?:const|function|let) ([A-Za-z0-9_]+)',b))|{'ss','lerp','cl'})-{'init','scia'})
H="import {THREE,"+','.join(n)+"} from './kit.js';\n"
for f in sys.argv[1:]:
    for p in open(f).read().split('//// ')[1:]:
        k,c=p.split('\n',1); open(k.strip()+'.js','w').write(H+c); print(k.strip(),end=' ')
