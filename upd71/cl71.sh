#!/bin/bash
# FRANMER обновление сервера №71 (19.12): в таблице звонков — добавочный (менеджер) и у звонков, расшифрованных днём (из имени файла записи).
# Один раз дошлёт в таблицу менеджера к уже отправленным звонкам без добавочного. Нужно окну «Спросить 1С»: каждый офис видит свои звонки.
# Расшифровку, письма, сайт не трогает. Меняет только /opt/franmer-api/api.py. Нужен стоящий №69.
set -u
H=vm2612045462.vds.ru
A=/opt/franmer-api/api.py
W=/var/lib/franmer-up71; mkdir -p $W; chmod 700 $W
P71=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

apply(){
  [ -f "$A" ] || { echo "нет $A"; exit 1; }
  grep -q 'B69_V = 69' "$A" || { echo "в api.py нет №69 — №71 ставится только поверх него"; exit 1; }
  echo "$P71" | base64 -d | gunzip > "$W/p71.py" || exit 1
  if ! grep -q 'B71_V = 71' "$A"; then
    cp -p "$A" "$A.old-$(date +%Y%m%d-%H%M%S)"
    python3 -I "$W/p71.py" "$A" || exit 1
    python3 -I -m py_compile "$A" || exit 1
    systemctl restart franmer-api || exit 1
    systemctl is-active --quiet franmer-api-test 2>/dev/null && systemctl restart franmer-api-test
  fi
  local i up=0; for i in $(seq 1 30); do
    curl -sk --max-time 5 --resolve $H:8443:127.0.0.1 "https://$H:8443/health" | grep -Eq '"v71": ?71' && { up=1; break; }
    sleep 2
  done
  [ $up = 1 ] || { echo "сайт не поднялся с №71"; exit 1; }
  echo "сайт поднялся, №71: менеджеры в таблице звонков"
}

check(){
  local hj c ok=1
  for m in 'B66_V = 66' 'B67_V = 67' 'B69_V = 69' "'saved', 'opened')" 'B71_V = 71' 'def b71_fix(' 'def b69_loop(' 'def b65_loop(' 'B49_V = 49'; do
    grep -q "$m" "$A" || { echo "в api.py нет: $m"; ok=0; }
  done
  hj=$(curl -sk --max-time 15 --resolve $H:8443:127.0.0.1 "https://$H:8443/health")
  for k in '"v71": ?71' '"v69": ?69' '"v66": ?66' '"oqzk": ?67' '"sigst"' '"srv": ?\{'; do
    echo "$hj" | grep -Eq "$k" || { echo "в /health нет $k"; ok=0; }
  done
  c=$(curl -s -o /dev/null -w '%{http_code}' --max-time 15 --resolve $H:443:127.0.0.1 "https://$H/rectr")
  [ "$c" = 403 ] || { echo "/rectr без кода отвечает $c вместо 403"; ok=0; }
  c=$(curl -s -o /dev/null -w '%{http_code}' --max-time 15 --resolve $H:443:127.0.0.1 "https://$H/gptlink")
  [ "$c" = 200 ] || { echo "/gptlink отвечает $c вместо 200"; ok=0; }
  [ $ok = 1 ] && echo "своя проверка обновления №71: всё на месте"
  [ $ok = 1 ]
}

case "${1:-}" in
  apply) apply ;;
  check) check ;;
  *) echo "apply | check"; exit 2 ;;
esac
