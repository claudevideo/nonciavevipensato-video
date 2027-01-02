cd /home/claude/v3d; touch coda5.txt fatti5.txt
while true; do n=$(grep -vxFf fatti5.txt coda5.txt | head -1); [ -z "$n" ] && { sleep 3; continue; }; [ "$n" = STOP ] && break
python3 st.py $n make > log5_$n.txt 2>&1 && cp /home/claude/v/st-$n/$n.mp4 nuovi/3d-$n.mp4 || echo "ERR $n" >> errori5.txt; echo $n >> fatti5.txt; done
