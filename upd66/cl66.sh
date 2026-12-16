#!/bin/bash
# FRANMER обновление сервера №66 (16.12): звонки следим только днём, 10:00–21:00 по Москве.
# В это окно: авторасшифровка новых звонков, проверка раз в минуту (№65), письма о ходе и тревоги (№64).
# С 21:00 до 10:00 — ни подключений к АТС, ни расшифровки, ни писем. Ночные записи — первыми проходами после 10:00.
# Меняет только /opt/franmer-api/api.py. Коннектор /mcp, сайт, окно, бот, nginx, ChatGPT — не трогает. Нужен стоящий №65.
set -u
H=vm2612045462.vds.ru
A=/opt/franmer-api/api.py
W=/var/lib/franmer-up66; mkdir -p $W; chmod 700 $W
P66=H4sIAAAAAAACA31V3W4bRRS+36c4NKpmV2wW201Wxa0vAIG4IZEqBBIhijbxJl4R7y7rcUPu8tOqoFQtERLcIHgAbpa0Jm4TO1KfYOYV+iR8Z2btOElVX+zMnDlzzvm+OfN5jt4++j0Mya2HQb3hNUmdqhM1ViP1Wg1J76szNVAv1VCdkz6A/Uw/xc6YYBvpY1jrtWat9nbvt0YdI6kL3vtTjXHyNQINyDUxxpiXpH7Ve/qAj2FRD5uN8Dt684/627gjETVqJsiQ4H7Bx+D9lHONnTlkIn0Iwx5HOjc1DrkmGIbWb7Z0DAP+lHz6zZkXkPoLGyOu7xyYRvq5GuDYvn4OmBxUnepDznXGFqTRx/oxFzLQv8D/Fagp1UmVsMSRn5H2EeaMrcqIqT7iU5eVwEQu0wI4I32kXgEJFv/qx/i+JJsYaYCdCxvCCSA9H1RWsQcYzWVMXS/9ULHLF7joGdYuUNI+ij1HCrIZwMJHBg7MXNMLe2CBCTm2FwokhqqhfgKnF8yQIW+GpoCr/gP5bYahz62B2ABVwpmBmRBj/QTxnvl0kyO4oAf0s4pzRGJgbD43pbNXVXJZmaZ9YZoscJJunhWSsp5Pvd2ek1OLxyAqth6u1FcdiXWWx6mb+xSnG1k7Sbdaoi835+8KLyjiqO16TrJJ4tMwXPsGzmEoKElJNh3CLy+SVLrCvgd9qP5DYpTKXY/+Et49kyz+KZFubRJn0cZZFJRm8mYs3FWUJ0G+axjVB+axLV4JVfecT5Y++3L5AeK4t6j6FStifeFjsRr083YkY/dhuNgy2Xz60U5XRNFPe2LVGCJpTZGsDJ2ksmAycdqOepWRZ5UxLgprw0Sset+ntxya/kw5RSz7RUoFtgxqGWxkfYCzVXv0QYvqV0FbqNw+hr5y8qjMHZfVa3HNIzhmQcC6tMx416lZ+vxb8FIR9CEVQgjHubw+M/3iwfJXPvHs62VY6zWfGnXHcdrxJq2HC2vtaNdNs53WUpbGEDiiOat5TTIdPGLluCFbV2XNRalHrEd0l2137mHfbNqTE4lj/ZiROM+w0uGLlUk3Dra6PHAtlBVkTMbgeYHsrnWyfgGIdzy6TY0FZ4b6CUi630K0+xVUIJTFWtSX2ZpMNn4Iw3UkmrVUFMya3Gv4T8xDt1jeJd7vVbzyPYpnBeSUBQMyxeHKidoaZOgjfjCT6/Ga066rMIs02epIMUvDNbR4y4aBThxty84Uvl1eYrfrSYZi1skGqcpJeknak1G6EbtFsBWjj/kBQofbyYacre/GywxbpiHhGe1iIW7XGu15/gjcpHu9Qz1vFlPhcEezcEkIVL4dIb3tdp/Q+z7hDcguC12O3hDBZhGl3biYT+Md4Ritw65PYke8S/J2igQVSs/JetPoxj/3nCtqZ/5uWdgh5sJz/gcmbwo7FQgAAA==

apply(){
  [ -f "$A" ] || { echo "нет $A"; exit 1; }
  grep -q 'B65_V = 65' "$A" || { echo "в api.py нет №65 — №66 ставится только поверх него"; exit 1; }
  echo "$P66" | base64 -d | gunzip > "$W/p66.py" || exit 1
  if ! grep -q 'B66_V = 66' "$A"; then
    cp -p "$A" "$A.old-$(date +%Y%m%d-%H%M%S)"
    python3 -I "$W/p66.py" "$A" || exit 1
    python3 -I -m py_compile "$A" || exit 1
    systemctl restart franmer-api || exit 1
    systemctl is-active --quiet franmer-api-test 2>/dev/null && systemctl restart franmer-api-test
  fi
  local i up=0; for i in $(seq 1 30); do
    curl -sk --max-time 5 --resolve $H:8443:127.0.0.1 "https://$H:8443/health" | grep -Eq '"v66": ?66' && { up=1; break; }
    sleep 2
  done
  [ $up = 1 ] || { echo "сайт не поднялся с №66"; exit 1; }
  echo "сайт поднялся, №66: звонки только 10–21 по Москве"
}

check(){
  local hj c ok=1
  for m in 'B64_V = 64' 'B65_V = 65' 'B66_V = 66' 'B66_FROM, B66_TO = 10, 21' 'def b65_loop(' 'def b64_watch(' 'B49_V = 49'; do
    grep -q "$m" "$A" || { echo "в api.py нет: $m"; ok=0; }
  done
  hj=$(curl -sk --max-time 15 --resolve $H:8443:127.0.0.1 "https://$H:8443/health")
  for k in '"v66": ?66' '"day66": ?"10-21"' '"v65": ?65' '"v64": ?64' '"srv": ?\{'; do
    echo "$hj" | grep -Eq "$k" || { echo "в /health нет $k"; ok=0; }
  done
  c=$(curl -s -o /dev/null -w '%{http_code}' --max-time 15 --resolve $H:443:127.0.0.1 "https://$H/rectr")
  [ "$c" = 403 ] || { echo "/rectr без кода отвечает $c вместо 403"; ok=0; }
  c=$(curl -s -o /dev/null -w '%{http_code}' --max-time 15 --resolve $H:443:127.0.0.1 "https://$H/gptlink")
  [ "$c" = 200 ] || { echo "/gptlink отвечает $c вместо 200"; ok=0; }
  [ $ok = 1 ] && echo "своя проверка обновления №66: всё на месте"
  [ $ok = 1 ]
}

case "${1:-}" in
  apply) apply ;;
  check) check ;;
  *) echo "apply | check"; exit 2 ;;
esac
