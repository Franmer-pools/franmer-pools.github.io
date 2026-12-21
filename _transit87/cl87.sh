#!/bin/bash
# FRANMER обновление сервера №87 (21.12, Артём «Чини»): «Звонки клиента» в КП — менеджер у входящих
# (из соседней записи перевода на добавочный в течение звонка), пустой входящий, если разговор записан у менеджера, не дублируется,
# поле rec (в записи есть звук) для честной подписи на сайте. Меняет только /opt/franmer-api/api.py (новая c73_calls).
# Итог и счётчики (без телефонов и имён) — в /health srv.update.c86. Повтор безопасен.
set -u
H=vm2612045462.vds.ru
A=/opt/franmer-api/api.py
W=/var/lib/franmer-up87; mkdir -p $W; chmod 700 $W
JS=/var/lib/franmer-srv/update.json
PK=H4sIAAAAAAAAA+1ZS2/b2BXOWr/idrogicga0XEcVxNn0cEUKDCYRTFoFxqBoKRrm7VEEiSlyDAMOI9BWkzaNEDbRTeDYoB20Y2aJh0njh1gfgH5F/JL+p1zL1+SErRok7aALmxLPPdx3t85l+6PgsHhznYrPLryzkYbY3triz7tG1s31Of1NtPxdfO6vX3Fvn7N3ty81m7TPL5dt6+I9rsTqRyTOHEjIa4MRu5kKN+yrj/xk8n7kOi9jkbj+2IDQ7y+//udbWFu2i17synS32Sn2d3scfpSfPeX9M/pWXqRnn13bnVE+m36JL3E44v0TODPOeaepRfZ3XQu0j+kX4vXp78V6Uui4fdp+vf0WXYqsnsifZJ9iY1Ps0fZL9Oz7EuB/dkDzN7B3ot0nj0S6StagL9nID4kVnP1gKUkJGRNv1k+yPT8jZtVUW7h8VzJnD26tfH69E+33amFjeCpRYPskC+7K8DvMv0rGEEriHOBp7+ll0sapPOWSB/TNzYKJnjVWfqtgHiX+KWltOF5TW6InN0R0PAZ7cJRglm85DMviVY3oSlniYx8dwQVWDIWvyk8X5PxZDUFG+wBfu9izXPSjFiQOUk3cMl+xVMsZOkxnH/VJt1gG6tF5vwdhDwna9SMSke+yu6xa+h8s91pt4ntXJApcCIOZoudVrWdpxdalDmY0ca32kaFSpUPLVJR8IK4ZF+Bx5xM1yE7skqCQ+SMOOV6YXVzWS4+/EmdIVyx5Fg4Aa79Gp/nYB7JQUfY+ebsPjY/5wkVqCoqn2T30hetxg93tp2fil2xs934GF9/9uPP8LDdbjQaQ7knBiBFwe3YDGOr0xAY3gzzgxvXHG84c0aBOzQtptMqzHRnYi+IxAy+xtLWvkxMIzIsAVq3J7w94QeJ0PThJMSM6w+FqSnhAQjYGca0oSBu5lSrp3jJZBL5zBJBNavIOvL8Q5PoSHIhgAq3xLE/rgcGR32HgrQpMLdoc4KAMw6nzwJfWifMcST3F7VjhaGQlvJwqIQ0DQS/0RQGgl1rp1fImWH1WCq4kpz2jF3/lPNgRa5+JBhCFiOaY5GdWU0J8nUeW/nper6pIxJftfVIlWOlGKnj5uooD7OX94Rb0et7u6SPQU5xS2XK5TQGgZ94/kQWxKTdFIkNVqbek8QqENqW2BDXMLti4qrYQ1Al+cxwElWmdIAWHPoyTnA++amgkUJ9UohcVpcQSiVtcRMC9Zf4gprY9eV6CzPxYubCBujHZr9Le3tQw1XfcICawOKlueVjK8L3Gwu86qvhrK62hT+m+IH0Iy9OmFPpCpVfALeSTMvpTGXPkl416a1dwIQcxVLFei25ZJznFZJ94I5GselPxlqZ/SDRMBAeYKeaamgtaFIbrFRGH3tsBIdGR/zIBVMkyVjGsbsvQTG47qpIvWDAesoJcUkQZqd/bBkqYH13jI3hAcUwGDHtwJ1KLc4e5D4wC1EIbbD2TWJ8Hk1Iiim+Mg5S2iZyHOO528ODD0DqiPaCoN8stQwsYV6MuU4iQYG7lJ3zXPKQRI7hAghUYmZTI2oFaBXiAMk0vQS1AoucSSyH+rhp1+5x2E857LG4NXVHEziF/U/TamMSLSR+RBuSyGGdTauW/pGOosk4B996YOKwrqkXRaGKKMOwWlEcjjzQPgQG2lZ3w+5RzEa8N5gkTYgsfYLSXpOltwppZsswBHjezeGT4rmYoENa7nBo+uOSKMmQnByzpcyoqlZF7F2NbITT4KYNWFeVz8UfnESTXX/c67Z7i9Ci8my2nGQ3kWN0fLHX7i0jQo6eQtWHajux0NT8e12CMFVQcmNwR69+kT4rDUSJDeeyHlXrejRxbAwT5ACuG+Mw15VQFMhjUEJVTAsKWaEjqiYBEU7pCKq9BtoUg/qUtxmvRCjKwoTOa59UnbmAl17SmoRDN5HmseENsVqjnqckihHOBS3m2Oa4pbOD0BuUk+qxMk2s7UKpRTBdUFKrdlKaD7HfcsNQ+kPTS8qg98cokioN41aehxwE5GUEwS/gofvsuyd0W2kS9lxSaKCJ/4ouIPoGUHdnNRbQsVYNhignVARLSqK69SpCrjQfOz9XPTFyr2vKoedX/Z6s8DtBtJxRXDVXFkUa/wkn1e1PasVBlJiH8mh35I77Q1ccdcRRqUh+QiSnMorlLhWGWjl8c8FQNWIkfcb1SgVhtIPlSO9+EIxMKlOWIjkuWTJvkF0yZc0eRn8SH+X7fvLJxxpnJ75KNSoBmmlRDdCpln0wEjQpAolw5Dx7SIFDl9Uz7h/nHcGhUk4t321f8ew92qPuV0s9Kt9/F47R4KWic/HMap+66g7EF83Fjhy49U7uHgrD+0f1qriiDhE5JPJx5aLSrF1QTtDwHVMIUdtzUk+r/lELpQ6+cScjlP8mFaQ8z2a6V/H/mfuFrla9vAdrCjkOk6OmGMtonxsCoCT91Ht7HF4K9Ck1nSr03aoy1SI5qrUeXbeH5rvbL3vrT7lZpSaPTOpWdk6pBB9WT6e6XSu/U66GU5TQupWobbwKuK+ufeNlAEV1oUiTIer7F/itKrvabsW2ItthZZVfsB3nrO8wgLHR+Yn4USVTDihITuKOCCnUyZhYynTKUwdXGRV1lLEOmbq/XyTsnexB9hgZRHn3gjOM0xatZvZrkO/QW6Y8eVSy6Hv+ZfHuobwjzlVC0i2xKT48kO4oORCcizVgWH5hkd3VXeNRaTeSOy+wJc4o98rZQIaJ+IQ/vMAXbixkfWvXkFFkUEMYJ5EprW5ns41OqmDhjUPAtEgOIukOPX+fjnCSnW2epC+tz3nKTFxYN9nVhmuKoSvHga9gu0UvQ6mxXBRI8QjdGDcbdL3KFDvX+9zw6EeNocVz3hVH1UXYY1rLxplxgzTd2a5UBzwRUg+9QWKSBaxa8+LFCK/E9Qcyb6X7Wz+gZKT1C/fGqMuTvdz8s0rji/5oYfHCqtWmKMxRCf2o8d9+m/uvj/Adv/un8fb3/217c6ut3/9v3rC3sc62t+yt9fv/9zE0bMRHuE0HcSMkfDmKW8AIQv1Gn8tZgHJrBnErdJOD1s8Dr3wYehG9VSie3X5Mn6bj7Hkj6TjccvWL/zFRfkp/EBBA7RqTZG9jh+69ktuROOcUvmURMt8o37sa3ItrcIo8HyiQ3eO37PoOCOQ3rI9YJTnD3bptNfjqIFG5+I3jirc01A3n5LJbqpFVH16QKu8BKqQCBfPXfdRGEeP8DlFBEiV7eSFxQw/motNoR1WDTavhQvcPvvBxnOOQ9R2HuxvHGbsopY7R+YDMFLcGAULWdPkdpF030iO+Cp1mD0W+i/pNaj1P+d8IXMOoWkKC8iDopmpmzabXlOtiuCgcucBjtykobq4K4wvfwIdLrzMauWuN28Yq/96OYEIzthq5LVBSDev/EFHXYz3WYz3WYz3WYz3WYz3+d8c/AOo4HEsAKAAA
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
fail(){ echo "№87: $*"; note c86_err "$(date '+%F %T') №87: $*; $(tail -n 6 "$W/step.log" 2>/dev/null | cut -c1-400 | tr '\n' '|')"; exit 1; }
apply(){
  : > "$W/step.log"
  [ -f "$A" ] || fail "нет $A"
  grep -q 'def c73_calls(num):' "$A" || fail "в api.py нет «Звонков клиента» (№73)"
  rm -rf "$W/pk"; mkdir -p "$W/pk"
  echo "$PK" | base64 -d | tar xzf - -C "$W/pk" || fail "правка не распаковалась"
  if ! grep -q 'B86_V = 86' "$A"; then
    cp -p "$A" "$A.old-$(date +%Y%m%d-%H%M%S)"
    python3 -I "$W/pk/p86.py" "$A" >> "$W/step.log" 2>&1 || fail "правка api.py не легла"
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
  echo "$hj" | grep -Eq '"v86": ?86' || fail "в /health нет v86 после правки"
  note c86 "$(echo "$hj" | python3 -I -c 'import json,sys
def f(o):
    if isinstance(o,dict):
        for k,v in o.items():
            if k=="v86s": return v
            r=f(v)
            if r is not None: return r
print(json.dumps(f(json.load(sys.stdin)),ensure_ascii=False))' 2>/dev/null)"
  note c86_err ""
  echo "сайт поднялся, №87: звонки клиента — менеджер у входящих, подпись записи"
}
check(){
  local hj c ok=1
  for m in 'B86_V = 86' 'def c86_link(rows):' 'def c86_stat():' 'def c73_calls(num):'; do
    grep -qF "$m" "$A" || { echo "в api.py нет: $m"; ok=0; }
  done
  hj=$(curl -sk --max-time 15 --resolve $H:8443:127.0.0.1 "https://$H:8443/health")
  echo "$hj" | grep -Eq '"ok": ?true' || { echo "/health не отвечает"; ok=0; }
  echo "$hj" | grep -Eq '"v86": ?86' || { echo "в /health нет v86"; ok=0; }
  c=$(curl -sk -o /dev/null -w '%{http_code}' --max-time 15 --resolve $H:8443:127.0.0.1 "https://$H:8443/rectr?cl=1")
  [ "$c" = 401 ] || [ "$c" = 403 ] || { echo "/rectr?cl без кода отвечает $c"; ok=0; }
  [ $ok = 1 ] && echo "своя проверка обновления №87: всё на месте"
  [ $ok = 1 ]
}
case "${1:-}" in
  apply) apply ;;
  check) check ;;
  *) echo "apply | check"; exit 2 ;;
esac
