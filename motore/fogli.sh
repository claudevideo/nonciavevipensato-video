# fogli.sh uscita nome1 nome2 ...
o=$1; shift; cd /home/claude/v3d; for n in "$@"; do python3 vid.py $n s ${F:-.35,.85} 2>&1 | grep -v "^s/frame"; done
python3 - $o "$@" <<'P'
import sys,cv2,numpy as np
I=[cv2.imread(f'/home/claude/v/v3d-{n}/sheet.png') for n in sys.argv[2:]]; w=max(i.shape[1] for i in I)
cv2.imwrite(f'/tmp/{sys.argv[1]}.png',np.vstack([cv2.copyMakeBorder(i,0,6,0,w-i.shape[1],cv2.BORDER_CONSTANT,value=(0,0,255)) for i in I]))
P
