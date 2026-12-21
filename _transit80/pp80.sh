#!/bin/bash
# FRANMER обновление сервера №80 (21.12): «Проекты бассейнов» — подключение 79 размеченных чаш (генератор + run.py).
# Слово Артёма 21.12 05:50Z «Да, подключай». Пакет канала «проекты-бассейнов» (vykladka-chashi): server/pp_update_chashi.sh
# сначала собирает 3 проекта новым генератором (Орлеан, Дижон, Лион-мини) и только при трёх OK меняет gen и run.py.
# api.py, службы, tpl.pdf и архив не трогаются. Откат: gen.pre-chashi и run.py.pre-chashi. При сбое причина — в /health srv.update.pp_err.
set -u
H=vm2612045462.vds.ru
D=/opt/franmer-pp
UB=https://franmer-p.static.hf.space/upd
W=/var/lib/franmer-up80
X=/opt/franmer-pp/.chashi-in
PSHA=d82a4ad681776ff2def7aa84b11be55e5eb5f3da0c514972e645aece2650cf32
PSIZE=5710384
RSHA=51b6f6020fe08aca588b8989e7fb3b480dc09aa25b422cd3a7b5df68358f504c
JS=/var/lib/franmer-srv/update.json

note(){
  python3 -I - "$JS" "$1" "$2" <<'PY' || true
import json, os, sys
p, k, v = sys.argv[1], sys.argv[2], sys.argv[3]
try:
    d = json.load(open(p, encoding='utf-8'))
except Exception:
    d = {}
d[k] = v[-1800:]
t = p + '.n'
open(t, 'w', encoding='utf-8').write(json.dumps(d, ensure_ascii=False))
os.chmod(t, 0o644); os.replace(t, p)
PY
}
fail(){ echo "№80: $*"; note pp_err "$(date '+%F %T') №80: $*; $(tail -n 12 "$W/step.log" 2>/dev/null | tr '\n' '|')"; rm -rf "$X"; exit 1; }
done_already(){
  [ -f "$D/gen/pool_any.py" ] && [ "$(ls "$D"/gen/bowls/*.json 2>/dev/null | wc -l)" -ge 79 ] && echo "$RSHA  $D/run.py" | sha256sum -c --quiet - 2>/dev/null
}

apply(){
  local f n h
  mkdir -p "$W/c"; chmod 700 "$W"; : > "$W/step.log"
  [ -x "$D/venv/bin/python3" ] && [ -d "$D/gen" ] && [ -f "$D/tpl.pdf" ] || fail "нет раздела «Проекты» (venv, gen или tpl.pdf)"
  if done_already; then echo "чаши уже подключены"; note pp_err ""; return 0; fi
  while read -r f n h; do
    { [ -f "$W/c/$f" ] && echo "$h  $W/c/$f" | sha256sum -c --quiet - 2>/dev/null; } && continue
    curl -fsS --max-time 300 --retry 3 ${FR_CA:+--cacert "$FR_CA"} -o "$W/c/$f" "$UB/$f" || fail "не скачал часть $f"
    [ "$(stat -c %s "$W/c/$f")" = "$n" ] && echo "$h  $W/c/$f" | sha256sum -c --quiet - 2>/dev/null || { rm -f "$W/c/$f"; fail "часть $f не совпала с суммой"; }
  done <<'LST'
pp80.b00 7613848 90fc55571b1da7e776777dd76a9f59dad3e9ec5cf7f4016597b9eba3d875ee2b
LST
  cat "$W"/c/pp80.b?? | base64 -d > "$W/p.tgz" || fail "пакет не собрался из частей"
  [ "$(stat -c %s "$W/p.tgz")" = "$PSIZE" ] && echo "$PSHA  $W/p.tgz" | sha256sum -c --quiet - 2>/dev/null || fail "сумма пакета не совпала"
  rm -rf "$X"; mkdir -p "$X"; tar -C "$X" -xzf "$W/p.tgz" || fail "пакет не распаковался"
  chmod -R a+rX "$X"; chmod 755 "$X"
  # из папки /tmp: служба сайта (не root) должна читать текущую папку (урок №74/76)
  ( cd /tmp && bash "$X/server/pp_update_chashi.sh" ) >> "$W/step.log" 2>&1 || fail "проверочные сборки не прошли, генератор не заменён"
  chmod -R a+rX "$D/gen" "$D/run.py"
  done_already || fail "после замены генератор не на месте"
  rm -rf "$X" "$W/c" "$W/p.tgz"
  note pp_err ""
  echo "чаши подключены: $(ls "$D"/gen/bowls/*.json | wc -l) моделей"
}

check(){
  local c
  done_already || { echo "генератор с чашами не на месте"; return 1; }
  [ -d "$D/gen.pre-chashi" ] && [ -f "$D/run.py.pre-chashi" ] || { echo "нет запасной копии для отката"; return 1; }
  c=$(curl -sk -o /dev/null -w '%{http_code}' --max-time 15 --resolve $H:8443:127.0.0.1 "https://$H:8443/pp/hist")
  [ "$c" = 403 ] || { echo "/pp/hist без кода отвечает $c вместо 403"; return 1; }
  echo "своя проверка обновления №80: всё на месте"
}

case "${1:-}" in
  apply) apply ;;
  check) check ;;
  *) echo "apply | check"; exit 2 ;;
esac
