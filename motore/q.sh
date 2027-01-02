while pgrep -f "ascensore.py" >/dev/null; do sleep 1; done
python3 pompa.py make > pom.log 2>&1; python3 serratura.py make > ser.log 2>&1
