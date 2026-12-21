#!/bin/bash
# FRANMER обновление сервера №88 (21.12): только чтение — сверка номеров последних КП с записями АТС.
# В /health (rec.tr.b49.d88) только числа: по каждому КП сколько телефонов и записей, и общий итог за 7 дней. Номеров и имён нет.
# Меняет только /opt/franmer-api/api.py (добавляет блок в конец). Повтор безопасен.
set -u
H=vm2612045462.vds.ru
A=/opt/franmer-api/api.py
W=/var/lib/franmer-up88; mkdir -p $W; chmod 700 $W
JS=/var/lib/franmer-srv/update.json
PK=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
note(){   # ключ, текст -> поле в итоге обновления (/health srv.update); без секретов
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
fail(){ echo "№88: $*"; note d88_err "$(date '+%F %T') №88: $*; $(tail -n 6 "$W/step.log" 2>/dev/null | cut -c1-400 | tr '\n' '|')"; exit 1; }
apply(){
  : > "$W/step.log"
  [ -f "$A" ] || fail "нет $A"
  grep -q 'def c73_calls(num):' "$A" || fail "в api.py нет «Звонков клиента» (№73)"
  rm -rf "$W/pk"; mkdir -p "$W/pk"
  echo "$PK" | base64 -d | tar xzf - -C "$W/pk" || fail "правка не распаковалась"
  if ! grep -q 'B88_V = 88' "$A"; then
    cp -p "$A" "$A.old-$(date +%Y%m%d-%H%M%S)"
    python3 -I "$W/pk/p88.py" "$A" >> "$W/step.log" 2>&1 || fail "правка api.py не легла"
    python3 -I -m py_compile "$A" >> "$W/step.log" 2>&1 || fail "api.py после правки не читается"
    systemctl restart franmer-api || fail "franmer-api не перезапустился"
    systemctl is-active --quiet franmer-api-test 2>/dev/null && systemctl restart franmer-api-test
  fi
  local i up=0; for i in $(seq 1 45); do
    curl -sk --max-time 5 --resolve $H:8443:127.0.0.1 "https://$H:8443/health" | grep -Eq '"ok": ?true' && { up=1; break; }
    sleep 2
  done
  [ $up = 1 ] || fail "сайт не поднялся после правки"
  local c; c=$(curl -sk -o /dev/null -w '%{http_code}' --max-time 15 --resolve $H:8443:127.0.0.1 "https://$H:8443/rectr?cl=1")
  [ "$c" = 401 ] || [ "$c" = 403 ] || fail "/rectr?cl без кода отвечает $c вместо 401/403"
  # счётчики по всем записям (только числа) — из /health, его считает новая часть сервера
  local hj; hj=$(curl -sk --max-time 60 --resolve $H:8443:127.0.0.1 "https://$H:8443/health")
  echo "$hj" | grep -Eq '"v88": ?88' || fail "в /health нет v88 после правки"
  note d88 "$(echo "$hj" | python3 -I -c 'import json,sys
def f(o):
    if isinstance(o,dict):
        for k,v in o.items():
            if k=="d88": return v
            r=f(v)
            if r is not None: return r
print(json.dumps(f(json.load(sys.stdin)),ensure_ascii=False))' 2>/dev/null)"
  note d88_err ""
  echo "сайт поднялся, №88: сверка номеров новых клиентов с записями (только числа)"
}
check(){
  local hj c ok=1
  for m in 'B88_V = 88' 'def d88_run():' 'B86_V = 86'; do
    grep -qF "$m" "$A" || { echo "в api.py нет: $m"; ok=0; }
  done
  hj=$(curl -sk --max-time 15 --resolve $H:8443:127.0.0.1 "https://$H:8443/health")
  echo "$hj" | grep -Eq '"ok": ?true' || { echo "/health не отвечает"; ok=0; }
  echo "$hj" | grep -Eq '"v88": ?88' || { echo "в /health нет v88"; ok=0; }
  c=$(curl -sk -o /dev/null -w '%{http_code}' --max-time 15 --resolve $H:8443:127.0.0.1 "https://$H:8443/rectr?cl=1")
  [ "$c" = 401 ] || [ "$c" = 403 ] || { echo "/rectr?cl без кода отвечает $c"; ok=0; }
  [ $ok = 1 ] && echo "своя проверка обновления №88: всё на месте"
  [ $ok = 1 ]
}
case "${1:-}" in
  apply) apply ;;
  check) check ;;
  *) echo "apply | check"; exit 2 ;;
esac
