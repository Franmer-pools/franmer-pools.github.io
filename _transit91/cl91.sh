#!/bin/bash
# FRANMER обновление сервера №91 (21.12): только чтение — примеры звонков для вопросов телефонисту.
# В /health (rec.tr.b49.d91): дата, время, линия, последние 4 цифры номера, что АТС сделала со звонком. Полных номеров нет.
# Меняет только /opt/franmer-api/api.py (блок в конец). Повтор безопасен.
set -u
H=vm2612045462.vds.ru
A=/opt/franmer-api/api.py
W=/var/lib/franmer-up91; mkdir -p $W; chmod 700 $W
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
fail(){ echo "№91: $*"; note d91_err "$(date '+%F %T') №91: $*; $(tail -n 6 "$W/step.log" 2>/dev/null | cut -c1-400 | tr '\n' '|')"; exit 1; }
apply(){
  : > "$W/step.log"
  [ -f "$A" ] || fail "нет $A"
  grep -q 'def c73_calls(num):' "$A" || fail "в api.py нет «Звонков клиента» (№73)"
  rm -rf "$W/pk"; mkdir -p "$W/pk"
  echo "$PK" | base64 -d | tar xzf - -C "$W/pk" || fail "правка не распаковалась"
  if ! grep -q 'B91_V = 91' "$A"; then
    cp -p "$A" "$A.old-$(date +%Y%m%d-%H%M%S)"
    python3 -I "$W/pk/p91.py" "$A" >> "$W/step.log" 2>&1 || fail "правка api.py не легла"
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
  echo "$hj" | grep -Eq '"v91": ?91' || fail "в /health нет v91 после правки"
  note d91 "$(echo "$hj" | python3 -I -c 'import json,sys
def f(o):
    if isinstance(o,dict):
        for k,v in o.items():
            if k=="v91": return v
            r=f(v)
            if r is not None: return r
print(json.dumps(f(json.load(sys.stdin)),ensure_ascii=False))' 2>/dev/null)"
  note d91_err ""
  echo "сайт поднялся, №91: примеры звонков для телефониста (только чтение)"
}
check(){
  local hj c ok=1
  for m in 'B91_V = 91' 'def d91_run():' 'B90_V = 90'; do
    grep -qF "$m" "$A" || { echo "в api.py нет: $m"; ok=0; }
  done
  hj=$(curl -sk --max-time 15 --resolve $H:8443:127.0.0.1 "https://$H:8443/health")
  echo "$hj" | grep -Eq '"ok": ?true' || { echo "/health не отвечает"; ok=0; }
  echo "$hj" | grep -Eq '"v91": ?91' || { echo "в /health нет v91"; ok=0; }
  c=$(curl -sk -o /dev/null -w '%{http_code}' --max-time 15 --resolve $H:8443:127.0.0.1 "https://$H:8443/rectr?cl=1")
  [ "$c" = 401 ] || [ "$c" = 403 ] || { echo "/rectr?cl без кода отвечает $c"; ok=0; }
  [ $ok = 1 ] && echo "своя проверка обновления №91: всё на месте"
  [ $ok = 1 ]
}
case "${1:-}" in
  apply) apply ;;
  check) check ;;
  *) echo "apply | check"; exit 2 ;;
esac
