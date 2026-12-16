#!/bin/bash
# FRANMER обновление сервера №65 (16.12): новые звонки — на расшифровку сразу после окончания разговора.
# Раз в минуту днём (8–23 по Москве) одно подключение к АТС: список только сегодняшней папки записей.
# Есть новая законченная запись (файл минуту не менялся) — сразу обычная авторасшифровка с теми же фильтрами.
# Запись, которая ещё пишется, не берётся. Полный обход раз в 20 минут, письма раз в 30 минут, потолок 19 $ — как были.
# Меняет только /opt/franmer-api/api.py. Коннектор /mcp, сайт, окно, бот, nginx, ChatGPT — не трогает. Нужен стоящий №64.
set -u
H=vm2612045462.vds.ru
A=/opt/franmer-api/api.py
W=/var/lib/franmer-up65; mkdir -p $W; chmod 700 $W
P65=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

apply(){
  [ -f "$A" ] || { echo "нет $A"; exit 1; }
  grep -q 'B64_V = 64' "$A" || { echo "в api.py нет №64 — №65 ставится только поверх него"; exit 1; }
  echo "$P65" | base64 -d | gunzip > "$W/p65.py" || exit 1
  if ! grep -q 'B65_V = 65' "$A"; then
    cp -p "$A" "$A.old-$(date +%Y%m%d-%H%M%S)"
    python3 -I "$W/p65.py" "$A" || exit 1
    python3 -I -m py_compile "$A" || exit 1
    systemctl restart franmer-api || exit 1
    systemctl is-active --quiet franmer-api-test 2>/dev/null && systemctl restart franmer-api-test
  fi
  local i up=0; for i in $(seq 1 30); do
    curl -sk --max-time 5 --resolve $H:8443:127.0.0.1 "https://$H:8443/health" | grep -Eq '"v65": ?65' && { up=1; break; }
    sleep 2
  done
  [ $up = 1 ] || { echo "сайт не поднялся с №65"; exit 1; }
  echo "сайт поднялся, №65: новые звонки — раз в минуту"
}

check(){
  local hj c ok=1
  for m in 'B63_V = 63' 'B64_V = 64' 'B65_V = 65' 'def b65_loop(' 'def b64_watch(' 'B49_V = 49'; do
    grep -q "$m" "$A" || { echo "в api.py нет: $m"; ok=0; }
  done
  hj=$(curl -sk --max-time 15 --resolve $H:8443:127.0.0.1 "https://$H:8443/health")
  for k in '"v65": ?65' '"v64": ?64' '"v63": ?63' '"srv": ?\{'; do
    echo "$hj" | grep -Eq "$k" || { echo "в /health нет $k"; ok=0; }
  done
  c=$(curl -s -o /dev/null -w '%{http_code}' --max-time 15 --resolve $H:443:127.0.0.1 "https://$H/rectr")
  [ "$c" = 403 ] || { echo "/rectr без кода отвечает $c вместо 403"; ok=0; }
  c=$(curl -s -o /dev/null -w '%{http_code}' --max-time 15 --resolve $H:443:127.0.0.1 "https://$H/gptlink")
  [ "$c" = 200 ] || { echo "/gptlink отвечает $c вместо 200"; ok=0; }
  [ $ok = 1 ] && echo "своя проверка обновления №65: всё на месте"
  [ $ok = 1 ]
}

case "${1:-}" in
  apply) apply ;;
  check) check ;;
  *) echo "apply | check"; exit 2 ;;
esac
