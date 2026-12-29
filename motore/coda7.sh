cd /home/claude/v3d; mkdir -p v30; touch fatti7.txt errori7.txt
while :; do n=$(grep -vxFf <(cat fatti7.txt errori7.txt; echo _) coda7.txt | head -1); [ -z "$n" ] && { sleep 5; continue; }; [ "$n" = STOP ] && break
RIS=${RIS:-810} python3 st2.py $n make > log7_$n.txt 2>&1 && cp /home/claude/v/st-$n/$n.mp4 v30/3d-$n.mp4 && echo $n >> fatti7.txt || echo $n >> errori7.txt; done
