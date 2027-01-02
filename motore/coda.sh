cd /home/claude/v3d; touch coda.txt fatti.txt
while true; do n=$(grep -vxFf fatti.txt coda.txt | head -1); [ -z "$n" ] && { sleep 3; continue; }; [ "$n" = STOP ] && break
python3 vid.py $n make > log_$n.txt 2>&1 && cp /home/claude/v/v3d-$n/$n.mp4 finali/3d-$n.mp4 || echo "ERR $n" >> errori.txt; echo $n >> fatti.txt; done
