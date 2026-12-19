#!/bin/bash
# FRANMER обновление сервера №68 (19.12): расшифровки звонков — в таблицу «Расшифровки звонков FRANMER» (Google), без писем.
# Раз в 30 минут (и через 4 мин после установки) сервер шлёт в Гугл-скрипт новые расшифровки, первый раз — все. Номер — только …4 цифры.
# Расшифровку, окно, письма не трогает (письма выключены в самом Гугл-скрипте). Меняет только /opt/franmer-api/api.py. Нужен стоящий №67.
set -u
H=vm2612045462.vds.ru
A=/opt/franmer-api/api.py
W=/var/lib/franmer-up68; mkdir -p $W; chmod 700 $W
P68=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

apply(){
  [ -f "$A" ] || { echo "нет $A"; exit 1; }
  grep -q 'B67_V = 67' "$A" || { echo "в api.py нет №67 — №68 ставится только поверх него"; exit 1; }
  echo "$P68" | base64 -d | gunzip > "$W/p68.py" || exit 1
  if ! grep -q 'B68_V = 68' "$A"; then
    cp -p "$A" "$A.old-$(date +%Y%m%d-%H%M%S)"
    python3 -I "$W/p68.py" "$A" || exit 1
    python3 -I -m py_compile "$A" || exit 1
    systemctl restart franmer-api || exit 1
    systemctl is-active --quiet franmer-api-test 2>/dev/null && systemctl restart franmer-api-test
  fi
  local i up=0; for i in $(seq 1 30); do
    curl -sk --max-time 5 --resolve $H:8443:127.0.0.1 "https://$H:8443/health" | grep -Eq '"v68": ?68' && { up=1; break; }
    sleep 2
  done
  [ $up = 1 ] || { echo "сайт не поднялся с №68"; exit 1; }
  echo "сайт поднялся, №68: расшифровки идут в таблицу"
}

check(){
  local hj c ok=1
  for m in 'B66_V = 66' 'B67_V = 67' 'B68_V = 68' 'def b68_loop(' 'def b65_loop(' 'B49_V = 49'; do
    grep -q "$m" "$A" || { echo "в api.py нет: $m"; ok=0; }
  done
  hj=$(curl -sk --max-time 15 --resolve $H:8443:127.0.0.1 "https://$H:8443/health")
  for k in '"v68": ?68' '"v66": ?66' '"oqzk": ?67' '"srv": ?\{'; do
    echo "$hj" | grep -Eq "$k" || { echo "в /health нет $k"; ok=0; }
  done
  c=$(curl -s -o /dev/null -w '%{http_code}' --max-time 15 --resolve $H:443:127.0.0.1 "https://$H/rectr")
  [ "$c" = 403 ] || { echo "/rectr без кода отвечает $c вместо 403"; ok=0; }
  c=$(curl -s -o /dev/null -w '%{http_code}' --max-time 15 --resolve $H:443:127.0.0.1 "https://$H/gptlink")
  [ "$c" = 200 ] || { echo "/gptlink отвечает $c вместо 200"; ok=0; }
  [ $ok = 1 ] && echo "своя проверка обновления №68: всё на месте"
  [ $ok = 1 ]
}

case "${1:-}" in
  apply) apply ;;
  check) check ;;
  *) echo "apply | check"; exit 2 ;;
esac
