python3 - "$@" <<'P'
import sys
from PIL import Image
I=[Image.open(f'/home/claude/v/st-{n}/sheet.png') for n in sys.argv[1:]];I=[i.resize((1600,int(i.height*.8))) for i in I]
o=Image.new('RGB',(1600,sum(i.height for i in I)));y=0
for i in I:o.paste(i,(0,y));y+=i.height
o.save('/tmp/m.png');print(o.size)
P
