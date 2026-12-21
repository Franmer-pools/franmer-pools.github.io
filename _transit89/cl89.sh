#!/bin/bash
# FRANMER обновление сервера №89 (21.12, Артём «Да, делай»): приём журнала звонков АТС (POST /atc, только с адреса АТС).
# «Звонки клиента» берут менеджера у входящих из журнала, список записей обновляется сразу после звонка.
# Меняет только /opt/franmer-api/api.py (блок в конец). Повтор безопасен. В /health (rec.tr.b49.atc) только числа.
set -u
H=vm2612045462.vds.ru
A=/opt/franmer-api/api.py
W=/var/lib/franmer-up89; mkdir -p $W; chmod 700 $W
JS=/var/lib/franmer-srv/update.json
NG=/etc/nginx/sites-available/franmer-front
nginx_atc(){   # пропустить /atc через «вахтёра» (как /n1c в №44)
  [ -f "$NG" ] || { echo "нет $NG"; return 1; }
  python3 -I - "$NG" <<'PY' || return 1
import re, sys
p = sys.argv[1]; t = open(p, encoding='utf-8').read()
m = re.search(r'location ~ \^/\(health\|[^)\n]*\)\$ \{', t)
if not m:
    print('в nginx нет строки адресов сайта'); sys.exit(1)
line = m.group(0)
if '|atc)' in line or '|atc|' in line:
    print('atc у nginx уже есть'); sys.exit(0)
t = t.replace(line, line.replace(')$ {', '|atc)$ {'), 1)
open(p, 'w', encoding='utf-8').write(t)
print('atc добавлен в nginx')
PY
  nginx -t >/dev/null 2>&1 || { echo "nginx -t не прошёл"; return 1; }
  systemctl reload nginx || return 1
  sleep 2
}
PK=H4sIAAAAAAAAA+1Zb2/bxhnPa32KW7uCZCsxkq3IijZ3y78h3bImaLquhawJtHi2WFMUS1K2jNRA6gxtgRbIChTby2EDtjd742Zx69ZJCvQTkF+hn2S/53gkj5Tjpi/a7oUPkMi7e+75d889f47r7nS01b1o+rvnfrDWROu02/RsrbRX0ueFphjHa/vC8sq51oXl1tJSu9XsLJ9r4q3TOseaPxxLRZuFkRUwdm7kWjObnwK3PvOi2Y/B0Y/aas+zBhr79s9/7V5k+lLLbC3VWfyX5G6yn3wSP2Lf/Cf+ND7A0MP4MD6OD+Ivvzk2eiz+OrkbHwmI+PPkHjqPMYd5Fn8RP4ifoPsV/h8AVfzP+B8seQ8gB/EXyT0sjZ8k7wH2UIU9MMFKBixAGa1+FB/Fj4F/HwuTD+Pj5JNkn926eft1dt6KRuzbu58S6n2seAIkR+gIjIfxf+Mn38GZfuXqawYNHigsQczHIHmoUv4I0oPB+CtwlHwkcDyE7Ptsshu+47LGZXCuJ/uA+Cy5BxbvJ+9j+n6d0B6C/oP4ILmvsnkg+BZ8EUsHRFJCYP4YaN4nDg2TxX8nNQuWHgHuEOpOYZKPSQosYRh+CKBD8H8gFYh1/xI6FOtYp8mEWIfxl+DpMzy/EBJDGuASPD0g7WOr/5Zr6IhkPiZVQAuQ7ZtjsRR2AZWQdg4Fxofx50LGA0Y7C10C8RFYwfIjIlPeAT3+ikgyUN0HpUP8H8XHBrgSO5cufUKKLjCBa8CD9mPik9RL66Cr+4pRmbXL3YvDN9gq616sXcLrK7duo3PntWtXhtdhLXti8Oqlt27XGb39/tKb6cvlm1ffAmCnWWetJXJHeHbYi6zVXGrLBy0lXFow3Qm1Hnt16vE607yhPw0j9Jui4/Ed+e5aYljT8L5u2UPHlxNpZ6jO8yDIXrec0RYBms2U2Rs3r/wOZKNxwC3b8TbNG/DUuiHmrty8QeLp2shyXduKOCEIgxE9bGCnh2PTY+TNJuI5tjyPuxJA6RE3lu+nS0KI5ETO1NPqNaY0zZ4FVjoOMRzXDbmgNfOcd2Y8peQ63haXVAM+mgbE9Ibjck3yfB0cB9wcTSc+RvVA+5P+q96t395+5da79Hvl0ptL70JGyzXO62v2naX6hT2j3/j1AOtrNZtvMAtY3Kll60ZPcOds0Bb2030ZMCcUW9PLOY+C3V5JDBV6lb0dTj1T4Jv63NPB89C3orGuwbEgItK0BtPk3mhKoqxqs2ij0dUMw9zkka4FmsGmAesPchJ8PuJ+xK6JB5R1GnG5LODRLPDUOUVW3wpCrkd8HkmBoWIe0uI52wDpOXM8JuaJEU0zzID7rjXiurYW0DZgJPRdB8yuQRTS19wMo8DxdWOQadCbRineglvJlGRxDPMjmuNsKXS2wwPdEDyMiQexvt8c5NQirSBQGImgBXCBkTjOrVedUfiwnJCzNyx3xq8FwTTQNXI58D5VR8kyEudzjIbAMp1Fha6JXdcr+G31BgWtbcC5nipAPkXS39nLu4TGqaeCc5wujpPBdeLcKG84ZBdA+YG1PJs57JfMhbVtV4CpzUFou+8MMkUvANj9MdmOpomtZKt4ffUPN25ojONAsnm/Bw9WmCNg7NRU8x2oEIV6TJx97tm6baj2iAnFDrf4rp4JJwG0dzXz7anj6XqVhDC7eka57GuUCdVxleHTEUM99JZt63Q6JA87TjRmmYssJBrNAiincBL5xNja5pgJQSATZ24UJwjrCli48coBI8KkS2VpZq3AW1I3FpcVDNQmjicpGHPlDXWdCbl3Z8JpvzfoRddeeKvxwqTxAqlRzLjkD8WU6Io3gzVYFs0QorqddrNpGFW6/d6gIgjpB0zq88oOGNJ7sJdXialBvyEjZG9QQkoOcidwYOyqh6wjMG4jbon4S64f76C0VzAknJuMlgP20iprVacodooZOhklRQkAETBJGkSqia9qwqj6rBxBYTzQvz4aS9PZBJY0GJkTCDHGjJRete5NczOYzny9JXzmZnq8NE1B6ng2nyMOYc3zufcp5z+NlynrosTlgJKq5APkUR8hlxGuC9kpJZUnJEPIkb4WiR2ys/sC4WOR+TxK8yuZniX3JMNknAtGv747pGhc+K2SMfdUk5XGoIZ+QziWS6/e/uO1165d1VK35UWZ3WThX5hNE1bDmmWj55IhUvx8wQ0Y0tyqrpIv+kMphomDC71bMzfHl+caAtm86uXqcPlG5tn0p/OO4G6ogeJ0bbmk0GdjQNUwlgGVlGVRUxNrrsvJvrs1MPqtQdVH9xfw02Hg5cO5QfmgBKykX3l2IKPbeRzaFlKrCiXwGmws7gIxoG30NPYSpgvCJ0aKmQNHN5HHwvEa3979d6O10ukso7hfbpvt5c6SuWNt09moDAucYcTJJwLFd7AMVgnWxP6GFA10jdCq4U2ioke/12iXsi2xNMPcKDDXaqOV5SH5xbDbxeK8JyXM+zrCfhYPVbhuV8yIiVLyKfOsIN0euNBJmG4LjVbT2nxLU26DAos9l0dLup9iZi7ZAEg1+q3vnpDACPN25pVMtkwfC9WjlzpfuSQC/+VjJie8iaZ45c0pHatmOXcSsTPoSzUMFpImJ0pR8Xk1X6E2mnqR483K1k94YTTinKWZRIbEjqQ7WMREpw/6SuFSAz/V8oSSsgWKtS/maSe7MzGDswS5RGjmgxNBSGelIFnaExSDW0XQ61MkFtiwSgw/vQbxrTBUT0GgVhqIzXoWIx0f+MbmKE9BaU/8LOmRxXWBV4RoWeeeFN7VqneQloDhbB3l35q5Zr8k/n5OOZ/5ovkino6/ENRReZCFtZvLlGxMqUr+jQU/LnMMj/YRPn5sUhLOgzDd0SswFO5FjRvc24zGmcvPyx72SximOIKIYNlNwEINlJNulkmD3wkPQ2uTU/kef53cS2sSuvU4Ti8z8Eg+FFdNj+i65HEa9bW9E9yDEsXTmm9sBuS6TSr9dc8wbTh0G3lXWoGKAlsUeupZSzPXUrp8okUwK1StU+wRXUPQ3kS7Pte5YQ6HnjXhwyGOBMmHB1JUTPR7XaXA+D46KsjsFXsAjim5WEht++llyAA702kKEMo9U78muqJYD3iYjWEb7+zJuhxmZrCfIYOxZtj2iqAS76pK8+n3BUSFrocjkKCIll5BIYs7LKd64jbvQfkGq7ibqtM6rPgc6eBBsp98zJabyvXiM14fVI+v1PqSovXXgxkpHa4AHcqEhRHQ7ZS4m8L/HiXG2YFvQg3XTXs6pOtUxRlgRPiDkLsbxU3LLHBdZ90U9mmik7pHgjHp1sQQ/yJzpItZRe8naFUIkPsdQecZtZBFcCIr5L9Qtbq9Uiafyyqp1Gq5xPKwSGlrtSgYwn+40bjbXScDybpSM3lfVyK/ukY//WBXovJc3Chudy8qpZPQG0a9yvYRf2F2hrJCKt9WtYYqbh+Vwql8lfeUVtxUlvz5wq3lokvPbzGLI/5sFMExFzgpBdZ3T65KRWjfzZJxuihI05FVxOi9IqehEBU6Hg6rN+K6zLPW2xfF1YIziqqpVV9MDsyZT8RQ0xf2BxuqAFegvk+I/ak/73xn83/gb3/UTv/+12wtL7ez73/NlQ7mW6320srZ978fozkTfxpELNwN62wa1ij1w7tpBZvbVImui6JX3I9PQ+Hi02u/rGM7AWUKed9aD8Ud+nBI+ctwSEWCtp5/Yz7xPj3NcoxamFHyTwGiC+XiU49GjkGW6H5ASaCW3KMvUtkV8VGyrxm/ECLxOeIVEkBRK3Bui8tz7YS6TnwKkcNFPVUaRvHlKZAIA6KY0UtDebjIxpR0QozB5MKQXdfp/XK3m8rUTXudtNfRiggsmJZZuHItIeWWV+NIQyzfgaqJAq1QpV8yahawPrfmAV2e41HMHg4nluMNh1rvOVJxaI6mMHfdEplUq6zg+5TUJneRx2Sr6Lto+nXzMPmAPlOm3+fAQYEIUqUJUWk/ltNtD/MvF1adkc0h71zzKO+0qPqqZWah7Wgn2UZ6K4l8N9MFEjDN+P93vmftrJ21s3bWztpP1P4HHbZQ4AAoAAA=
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
fail(){ echo "№89: $*"; note a89_err "$(date '+%F %T') №89: $*; $(tail -n 6 "$W/step.log" 2>/dev/null | cut -c1-400 | tr '\n' '|')"; exit 1; }
apply(){
  : > "$W/step.log"
  [ -f "$A" ] || fail "нет $A"
  grep -q 'def c73_calls(num):' "$A" || fail "в api.py нет «Звонков клиента» (№73)"
  rm -rf "$W/pk"; mkdir -p "$W/pk"
  echo "$PK" | base64 -d | tar xzf - -C "$W/pk" || fail "правка не распаковалась"
  if ! grep -q 'B89_V = 89' "$A"; then
    cp -p "$A" "$A.old-$(date +%Y%m%d-%H%M%S)"
    python3 -I "$W/pk/p89.py" "$A" >> "$W/step.log" 2>&1 || fail "правка api.py не легла"
    python3 -I -m py_compile "$A" >> "$W/step.log" 2>&1 || fail "api.py после правки не читается"
    systemctl restart franmer-api || fail "franmer-api не перезапустился"
    systemctl is-active --quiet franmer-api-test 2>/dev/null && systemctl restart franmer-api-test
  fi
  nginx_atc >> "$W/step.log" 2>&1 || fail "nginx не пропустил /atc"
  local i up=0; for i in $(seq 1 45); do
    curl -sk --max-time 5 --resolve $H:8443:127.0.0.1 "https://$H:8443/health" | grep -Eq '"ok": ?true' && { up=1; break; }
    sleep 2
  done
  [ $up = 1 ] || fail "сайт не поднялся после правки"
  local c; c=$(curl -sk -o /dev/null -w '%{http_code}' --max-time 15 --resolve $H:8443:127.0.0.1 "https://$H:8443/rectr?cl=1")
  [ "$c" = 401 ] || [ "$c" = 403 ] || fail "/rectr?cl без кода отвечает $c вместо 401/403"
  # счётчики по всем записям (только числа) — из /health, его считает новая часть сервера
  local hj; hj=$(curl -sk --max-time 60 --resolve $H:8443:127.0.0.1 "https://$H:8443/health")
  echo "$hj" | grep -Eq '"v89": ?89' || fail "в /health нет v89 после правки"
  note a89 "$(echo "$hj" | python3 -I -c 'import json,sys
def f(o):
    if isinstance(o,dict):
        for k,v in o.items():
            if k=="atc": return v
            r=f(v)
            if r is not None: return r
print(json.dumps(f(json.load(sys.stdin)),ensure_ascii=False))' 2>/dev/null)"
  local c2; c2=$(curl -sk -o /dev/null -w '%{http_code}' --max-time 15 -X POST --data-binary "x" --resolve $H:8443:127.0.0.1 "https://$H:8443/atc")
  [ "$c2" = 403 ] || fail "/atc с чужого адреса отвечает $c2 вместо 403"
  note a89_err ""
  echo "сайт поднялся, №89: приём журнала звонков АТС на /atc"
}
check(){
  local hj c ok=1
  for m in 'B89_V = 89' 'def a89_post(h):' 'B88_V = 88'; do
    grep -qF "$m" "$A" || { echo "в api.py нет: $m"; ok=0; }
  done
  hj=$(curl -sk --max-time 15 --resolve $H:8443:127.0.0.1 "https://$H:8443/health")
  echo "$hj" | grep -Eq '"ok": ?true' || { echo "/health не отвечает"; ok=0; }
  echo "$hj" | grep -Eq '"v89": ?89' || { echo "в /health нет v89"; ok=0; }
  c=$(curl -sk -o /dev/null -w '%{http_code}' --max-time 15 --resolve $H:8443:127.0.0.1 "https://$H:8443/rectr?cl=1")
  [ "$c" = 401 ] || [ "$c" = 403 ] || { echo "/rectr?cl без кода отвечает $c"; ok=0; }
  [ $ok = 1 ] && echo "своя проверка обновления №89: всё на месте"
  [ $ok = 1 ]
}
case "${1:-}" in
  apply) apply ;;
  check) check ;;
  *) echo "apply | check"; exit 2 ;;
esac
