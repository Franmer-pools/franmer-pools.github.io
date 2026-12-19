#!/bin/bash
# FRANMER обновление сервера №69 (19.12; исправленный №68 — тот сервер откатил: код стоял после запуска сервера и не исполнялся): расшифровки звонков — в таблицу «Расшифровки звонков FRANMER» (Google), без писем.
# Раз в 30 минут (и через 4 мин после установки) сервер шлёт в Гугл-скрипт новые расшифровки, первый раз — все. Номер — только …4 цифры.
# Расшифровку, окно, письма не трогает (письма выключены в самом Гугл-скрипте). Меняет только /opt/franmer-api/api.py. Нужен стоящий №67.
set -u
H=vm2612045462.vds.ru
A=/opt/franmer-api/api.py
W=/var/lib/franmer-up69; mkdir -p $W; chmod 700 $W
P69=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

apply(){
  [ -f "$A" ] || { echo "нет $A"; exit 1; }
  grep -q 'B67_V = 67' "$A" || { echo "в api.py нет №67 — №69 ставится только поверх него"; exit 1; }
  echo "$P69" | base64 -d | gunzip > "$W/p69.py" || exit 1
  if ! grep -q 'B69_V = 69' "$A"; then
    cp -p "$A" "$A.old-$(date +%Y%m%d-%H%M%S)"
    python3 -I "$W/p69.py" "$A" || exit 1
    python3 -I -m py_compile "$A" || exit 1
    systemctl restart franmer-api || exit 1
    systemctl is-active --quiet franmer-api-test 2>/dev/null && systemctl restart franmer-api-test
  fi
  local i up=0; for i in $(seq 1 30); do
    curl -sk --max-time 5 --resolve $H:8443:127.0.0.1 "https://$H:8443/health" | grep -Eq '"v69": ?69' && { up=1; break; }
    sleep 2
  done
  [ $up = 1 ] || { echo "сайт не поднялся с №69"; exit 1; }
  echo "сайт поднялся, №69: расшифровки идут в таблицу"
}

check(){
  local hj c ok=1
  for m in 'B66_V = 66' 'B67_V = 67' 'B69_V = 69' 'def b69_loop(' 'def b65_loop(' 'B49_V = 49'; do
    grep -q "$m" "$A" || { echo "в api.py нет: $m"; ok=0; }
  done
  hj=$(curl -sk --max-time 15 --resolve $H:8443:127.0.0.1 "https://$H:8443/health")
  for k in '"v69": ?69' '"v66": ?66' '"oqzk": ?67' '"srv": ?\{'; do
    echo "$hj" | grep -Eq "$k" || { echo "в /health нет $k"; ok=0; }
  done
  c=$(curl -s -o /dev/null -w '%{http_code}' --max-time 15 --resolve $H:443:127.0.0.1 "https://$H/rectr")
  [ "$c" = 403 ] || { echo "/rectr без кода отвечает $c вместо 403"; ok=0; }
  c=$(curl -s -o /dev/null -w '%{http_code}' --max-time 15 --resolve $H:443:127.0.0.1 "https://$H/gptlink")
  [ "$c" = 200 ] || { echo "/gptlink отвечает $c вместо 200"; ok=0; }
  [ $ok = 1 ] && echo "своя проверка обновления №69: всё на месте"
  [ $ok = 1 ]
}

case "${1:-}" in
  apply) apply ;;
  check) check ;;
  *) echo "apply | check"; exit 2 ;;
esac
