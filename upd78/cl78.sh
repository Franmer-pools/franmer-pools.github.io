#!/bin/bash
# FRANMER обновление сервера №78 (20.12): Артём «Подними мне лимит» — запросы к 1С (/oq) для владельца 3000 за 10 минут (было 300).
# Остальным лимиты прежние (300 за 10 минут на человека, 1500 в час на всех). Меняет только /opt/franmer-api/api.py. Повтор безопасен.
set -u
H=vm2612045462.vds.ru
A=/opt/franmer-api/api.py
W=/var/lib/franmer-up78; mkdir -p $W; chmod 700 $W
P78=H4sICHwrKGsCA3BhdGNoNzgucHkAlVRPbxJREL/vpxjp4e2LuLIQU7IGEzy1SbUxGnugpCGwrdvQXbrdit6Aao2psZoYjxrPXrbEKraFJv0E875CP4kzu1AWQaMclsz/3/zmzczB5YuP83nQsxnDzEoL8J1qqY56j2dw8RU/4wC/YR97eIY9oE8fjwFPY1l1Lk7hsvUB8AeGeK5aOFBtdQB4AiZ+Af2mty2Bwk/VIWCXokISjkl8o/YxtCCXyWSiWDAznLuHfbWnOqDjkTog9wF7SEObA/xEiTsUT7HkdEDgxiC4YgTrjJL31aF6S7o21dRzs/OTdwjqFUOh9rr0f4JhGsxb7N5lS6jasRd2VRuP1Ut5e6rJqYY4lvIdqddU6ecwTVRgQOIYb4xW7eE5SS1yGuI1NGer4fkB7Dzf0RpQ4H+j4m88LZllLSDZa9iu3kiD7Va9muNuFMRusH4jL6Th25WaLjVnHcTd+fzaY3KezwtwXAgsDejX8B030EU8ayr9nREwpQNGJKg9LmY/cwI9I7WiSQlSHEcZ61R0+cHawuKjh6XmE68s4U4BSLG0eG9tZWEZPH/kUlxaShpJtFbdlFbMcjbhbdedLWElQtNky7EtoUoEk4UGGM8lxb0FRtXbpTaKpoRrBTC59JUuO0OXi3UTFDD5PAN6LPGbunqhPNuQpnWCvQlCTBmxHxDLjXqlalP9dMyO13TJUDE2bErsCwmFAghPQMWtgesFI0u1TiaAOYh2LF44a+IBEZb9aJPowfz+XJhCmPr9dTr6kMTllfvswzDt+o6doF4yTzpjZCPj/eMMJQ+RpjDFQjY9e6pEwTZlHSsJRjrO4EQZHLdmP+PpaJsJWay6Ig3OsEzJ2oTrYJbpkxo/6VU30VkhPiD/RuzVrRmtMC/m6FLNvEH/dwclkURYg1IE2ypro2UVTTFrY5u+E9h6ILXkZloTV2L6wHATQmq/AHaVYw+0BQAA

apply(){
  [ -f "$A" ] || { echo "нет $A"; exit 1; }
  grep -q 'B73_V = 73' "$A" || { echo "в api.py нет №73/75 — №78 ставится только поверх него"; exit 1; }
  echo "$P78" | base64 -d | gunzip > "$W/p78.py" || exit 1
  if ! grep -q 'B78_V = 78' "$A"; then
    cp -p "$A" "$A.old-$(date +%Y%m%d-%H%M%S)"
    python3 -I "$W/p78.py" "$A" || exit 1
    python3 -I -m py_compile "$A" || exit 1
    systemctl restart franmer-api || exit 1
    systemctl is-active --quiet franmer-api-test 2>/dev/null && systemctl restart franmer-api-test
  fi
  local i up=0; for i in $(seq 1 30); do
    curl -sk --max-time 5 --resolve $H:8443:127.0.0.1 "https://$H:8443/health" | grep -Eq '"oqown": ?3000' && { up=1; break; }
    sleep 2
  done
  [ $up = 1 ] || { echo "сайт не поднялся с №78"; exit 1; }
  echo "сайт поднялся, №78: лимит владельца 3000"
}

check(){
  local hj c ok=1
  for m in 'B66_V = 66' 'B67_V = 67' 'B69_V = 69' 'B71_V = 71' 'B72_V = 72' 'B73_V = 73' 'def c73_calls(' 'B78_V = 78' 'OQ_LIM_OWN = 3000' 'def b69_loop(' 'def b65_loop(' 'B49_V = 49'; do
    grep -q "$m" "$A" || { echo "в api.py нет: $m"; ok=0; }
  done
  hj=$(curl -sk --max-time 15 --resolve $H:8443:127.0.0.1 "https://$H:8443/health")
  for k in '"oqown": ?3000' '"oqlim": ?300' '"v73": ?73' '"v72": ?72' '"v71": ?71' '"v69": ?69' '"v66": ?66' '"oqzk": ?67' '"sigst"' '"srv": ?\{'; do
    echo "$hj" | grep -Eq "$k" || { echo "в /health нет $k"; ok=0; }
  done
  for u in '/oq?p=x' /rectr '/rectr?cl=24063'; do
    c=$(curl -s -o /dev/null -w '%{http_code}' --max-time 15 --resolve $H:443:127.0.0.1 "https://$H$u")
    [ "$c" = 403 ] || { echo "$u без кода отвечает $c вместо 403"; ok=0; }
  done
  c=$(curl -s -o /dev/null -w '%{http_code}' --max-time 15 --resolve $H:443:127.0.0.1 "https://$H/gptlink")
  [ "$c" = 200 ] || { echo "/gptlink отвечает $c вместо 200"; ok=0; }
  [ $ok = 1 ] && echo "своя проверка обновления №78: всё на месте"
  [ $ok = 1 ]
}

case "${1:-}" in
  apply) apply ;;
  check) check ;;
  *) echo "apply | check"; exit 2 ;;
esac
