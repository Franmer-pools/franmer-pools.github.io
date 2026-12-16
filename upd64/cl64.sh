#!/bin/bash
# FRANMER обновление сервера №64 (16.12): тревога по звонкам каждого дня.
# Днём (8–23 по Москве) каждые 30 минут: сколько новых записей разговоров нашла авторасшифровка и сколько расшифровала.
# Новые записи есть, а расшифровок не прибавилось, или авторасшифровка 45 минут не запускалась — письмо «ТРЕВОГА».
# Обычное короткое письмо о ходе — днём раз в 30 минут; ночью писем нет. Через 3 минуты после установки — письмо «старт».
# Адрес письма выбирает Гугл-скрипт (новая почта). Без номеров телефонов и текстов разговоров.
# Меняет только /opt/franmer-api/api.py. Коннектор /mcp, сайт, окно, бот, nginx, ChatGPT — не трогает. Нужен стоящий №63.
set -u
H=vm2612045462.vds.ru
A=/opt/franmer-api/api.py
W=/var/lib/franmer-up64; mkdir -p $W; chmod 700 $W
P64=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

apply(){
  [ -f "$A" ] || { echo "нет $A"; exit 1; }
  grep -q 'B63_V = 63' "$A" || { echo "в api.py нет №63 — №64 ставится только поверх него"; exit 1; }
  echo "$P64" | base64 -d | gunzip > "$W/p64.py" || exit 1
  if ! grep -q 'B64_V = 64' "$A"; then
    cp -p "$A" "$A.old-$(date +%Y%m%d-%H%M%S)"
    python3 -I "$W/p64.py" "$A" || exit 1
    python3 -I -m py_compile "$A" || exit 1
    systemctl restart franmer-api || exit 1
    systemctl is-active --quiet franmer-api-test 2>/dev/null && systemctl restart franmer-api-test
  fi
  local i up=0; for i in $(seq 1 30); do
    curl -sk --max-time 5 --resolve $H:8443:127.0.0.1 "https://$H:8443/health" | grep -Eq '"v64": ?64' && { up=1; break; }
    sleep 2
  done
  [ $up = 1 ] || { echo "сайт не поднялся с №64"; exit 1; }
  echo "сайт поднялся, №64: тревога по звонкам дня"
}

check(){
  local hj c ok=1
  for m in 'B62_V = 62' 'B63_V = 63' 'B64_V = 64' 'def b64_watch(' 'B49_V = 49'; do
    grep -q "$m" "$A" || { echo "в api.py нет: $m"; ok=0; }
  done
  hj=$(curl -sk --max-time 15 --resolve $H:8443:127.0.0.1 "https://$H:8443/health")
  for k in '"v64": ?64' '"v63": ?63' '"v62": ?62' '"srv": ?\{'; do
    echo "$hj" | grep -Eq "$k" || { echo "в /health нет $k"; ok=0; }
  done
  c=$(curl -s -o /dev/null -w '%{http_code}' --max-time 15 --resolve $H:443:127.0.0.1 "https://$H/rectr")
  [ "$c" = 403 ] || { echo "/rectr без кода отвечает $c вместо 403"; ok=0; }
  c=$(curl -s -o /dev/null -w '%{http_code}' --max-time 15 --resolve $H:443:127.0.0.1 "https://$H/gptlink")
  [ "$c" = 200 ] || { echo "/gptlink отвечает $c вместо 200"; ok=0; }
  [ $ok = 1 ] && echo "своя проверка обновления №64: всё на месте"
  [ $ok = 1 ]
}

case "${1:-}" in
  apply) apply ;;
  check) check ;;
  *) echo "apply | check"; exit 2 ;;
esac
