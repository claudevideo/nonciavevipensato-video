cd /home/claude/v3d
for n in "$@"; do python3 $n.py make >> make.log 2>&1 || echo "ERR $n" >> make.log; done
echo FINE "$@" >> make.log
