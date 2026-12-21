#!/bin/bash
# FRANMER обновление сервера №90 (21.12, Артём «Ставь счётчик»): только чтение.
# Журнал АТС хранится за всё время (было 60 дней).
# В /health (rec.tr.b49.m90) только числа: входящие записи за 60 дней — с менеджером из журнала АТС и без. Пересчёт раз в 10 минут.
# Меняет только /opt/franmer-api/api.py (блок в конец). Повтор безопасен.
set -u
H=vm2612045462.vds.ru
A=/opt/franmer-api/api.py
W=/var/lib/franmer-up90; mkdir -p $W; chmod 700 $W
JS=/var/lib/franmer-srv/update.json
PK=H4sIAAAAAAAAA+1XzW7bRhD2mU8xTQ7kNjJDSf6TAhVI0B7TS4OihSMQlLiK2ZBLgqRiGUUA22kRFDXguIfe02svrhsnbuy4QJ5g+Qp9ks4sSYmyg7SXuCjA72Bx539md2fHAz8cPuxYZrS18MFgIVaWlui3ubq0mv8uW4qOaC+3mwtN/NNqLbesJtLxq91eAOvDhTTDOEmdGGBh6Dtjl79HbjAW6fgqIrpSaNdhEQF/ffdzxwKj1TSbrQbIZ9l2tpsdyDN4+6t8nu3KQ3mU7UG2kz3NDpDzVJ7I129PWReQdy5Psz35Wp4DcnflsXyD3OPGRZY8yXbkqTwEeQQ3N7jjpxsmupc/Zd+j3ItsP/uB9EC+Qm9/KukTtYAVC+QLtHos/0CHO2RvahclafFEhXRKGmcqgmPUeCmPs21yeCJfgXyJQtvIOcyDeCZ/kc/BwMTXOqxxySxayHZvgTzHLF6gNWK8Uf7QzA6W4EcK9QT1gHxgnL+j+hHKb+Pvmand6Vj2l9CDjqXdXuvYn97++osG0Nfd218hub2ybFkNWFJXAACuV4renQs2rwHWfyc7oJ9tjOYs22/k1caIjlU8exTzLC/5G0Z4iuxK8Zhm38Vd7sG3jzVNc/kIAgwyHguDdTWMAbwJMoerbdtzJ7YfOq7BcrpLDAeD94TLJwXV9wKkpl7ATfpjMFgkbx/D2gqmlSuKBEXWJzAKY5jgEl2YD3hq6LHOAGnrffBGIMIUCro7jpDjCLckPHRx3euB7gld0UcYWGoU3DTJ7VgMPulRRH3lN6YkSaMLPhcGhoFbrPMJrrHougiLj9TxH1Y+7akED6J0q/pdsB4r87NsRJJXjiCoHEVcIsjj0vUpmyMXC5nzR10dbqCGGSeR7yHhpt6AJltfbPaVXilINR97riECpuhl3hhNXr/PQ8H7bN3qT/1QIuhqrkzuOK7WqTkVjtfzGtAuKEXuJ7xMvw83qrIowmfZFtoYyAWxilkq2rss25e1iHvJOO5TRQwJTjq043AzQXJP7SzVJz+obCajuNjXg8ionM5cgG6AOfS5ExsVwjhynZQbMSvuhU0XY/CgvBfKSuJzHhktK1fb3PB8DvficSXqNN6aT2F6vWZpToY8SuEz9eOFApzkYlEpIKxrHKs00q2IG5yZti2cgNv2zNksphXLosCn7r0gCuMU0o2YO64nHpATO+3kV5I+zHuKZeDTh8ejV2TbANfhQSh6lBUz6WFMMfSLIec+IidJyKWdd/K1zoCCLZdFGafrspBxVQh1isrMFW6i7u6jjoX3TTVRvIKBWrneMDWoPOxx9VB6CV7D1BFD3MD8uA+WOjpeeJJnlw4VMfvljk/Y+07gBal3V2JaDaXC03EsINb+64f9XyL6wLMf4R/mv2bbapXzX3N1hea/5pK1XM9/V4GiVSRbSQPCRIuocW4lJvaFR+vNvjZQT0kYYacNEzNycGT7JvRmC9eLqS1N184goV/DtkfYHm2b0bM7mP6PQZeSi2FITamnj9PR4prOTNWKmJaUnqL3COF112eTlU5vcPECR7En8OpnT2jso0mVps+TbFdnt1RKfILPLPZJersF5y6p4sOIXYoGnqHj+4khxgHr4kM8Jc/moDkyjkCiIokdzUt5kBhzpGnnK2mV+UnR7uCa8ljDZlU07lEeGs1Ds8wq2eVjKU3QTuRhQckOaVRzbDHNQavX7gs0Vz4baoKy7cDxhG3r3WtUyMQchnioDYfBR/jGzpdxn8ZgHEj3oNTKR9Bdmj9x2D6kQHC9jxHMDGFW+TQ8V/V2vrkJbmLkO9imnQbQyboB+n1Bc5BDs49Wbr6+qb/rBGzGWGQjYVpZi3P5Wmf/l0Zbo0aNGjVq1KhRo0aNGjVq1KhRo0aNGjVq1KhxRfgb2OVdcQAoAAA=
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
fail(){ echo "№90: $*"; note m90_err "$(date '+%F %T') №90: $*; $(tail -n 6 "$W/step.log" 2>/dev/null | cut -c1-400 | tr '\n' '|')"; exit 1; }
apply(){
  : > "$W/step.log"
  [ -f "$A" ] || fail "нет $A"
  grep -q 'def c73_calls(num):' "$A" || fail "в api.py нет «Звонков клиента» (№73)"
  rm -rf "$W/pk"; mkdir -p "$W/pk"
  echo "$PK" | base64 -d | tar xzf - -C "$W/pk" || fail "правка не распаковалась"
  if ! grep -q 'B90_V = 90' "$A"; then
    cp -p "$A" "$A.old-$(date +%Y%m%d-%H%M%S)"
    python3 -I "$W/pk/p90.py" "$A" >> "$W/step.log" 2>&1 || fail "правка api.py не легла"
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
  echo "$hj" | grep -Eq '"v90": ?90' || fail "в /health нет v90 после правки"
  note m90 "$(echo "$hj" | python3 -I -c 'import json,sys
def f(o):
    if isinstance(o,dict):
        for k,v in o.items():
            if k=="m90": return v
            r=f(v)
            if r is not None: return r
print(json.dumps(f(json.load(sys.stdin)),ensure_ascii=False))' 2>/dev/null)"
  note m90_err ""
  echo "сайт поднялся, №90: счётчик менеджера у входящих (только числа)"
}
check(){
  local hj c ok=1
  for m in 'B90_V = 90' 'def m90_run():' 'B89_V = 89'; do
    grep -qF "$m" "$A" || { echo "в api.py нет: $m"; ok=0; }
  done
  hj=$(curl -sk --max-time 15 --resolve $H:8443:127.0.0.1 "https://$H:8443/health")
  echo "$hj" | grep -Eq '"ok": ?true' || { echo "/health не отвечает"; ok=0; }
  echo "$hj" | grep -Eq '"v90": ?90' || { echo "в /health нет v90"; ok=0; }
  c=$(curl -sk -o /dev/null -w '%{http_code}' --max-time 15 --resolve $H:8443:127.0.0.1 "https://$H:8443/rectr?cl=1")
  [ "$c" = 401 ] || [ "$c" = 403 ] || { echo "/rectr?cl без кода отвечает $c"; ok=0; }
  [ $ok = 1 ] && echo "своя проверка обновления №90: всё на месте"
  [ $ok = 1 ]
}
case "${1:-}" in
  apply) apply ;;
  check) check ;;
  *) echo "apply | check"; exit 2 ;;
esac
