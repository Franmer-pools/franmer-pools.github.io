#!/bin/bash
# FRANMER обновление сервера №73 (20.12): вкладка «Звонки» в КП офиса — все звонки клиента за всё время (/clcalls, только владелец).
# Сервер при полном чтении папок записей сохраняет список всех записей; /health → b49.c73 — сколько записей не расшифровано (только числа).
# Если №72 ещё не стоит — сначала ставит его. Меняет только /opt/franmer-api/api.py. Расшифровку не запускает. Повтор безопасен.
set -u
H=vm2612045462.vds.ru
A=/opt/franmer-api/api.py
W=/var/lib/franmer-up73; mkdir -p $W; chmod 700 $W
P72=H4sICHSfJ2sCA3BhdGNoNzIucHkApVZdb9NWGL73r3gHaMcWqZV0H2VBYSq0IMSgEtO4WIkskzitaWIbx2mpEFI/+BhirEPapl1NQ5t2s5u2a2hGm1TiFxz/BX7JnvfYTmLaXUxzJafnnPfjed6v49P07tFPU5OkTxbN0qRRJrkbP5YDuYd/5IHclnuyKw/ib+Mncpve/il/loeyF2/IbWz04i2SbyCzI3uyL7u8TfLXeFMexluyD4kujAzeHtC7tR8ofiHfxGuQ7hNsdFkBxl9DbY3VBvEjGFznf3dwsk/yCAc9wNmS+/DSgyvC+SDeiNfgYg8GerC4SSX5ytROk/we+xvxS3lIikuZ4bKNQbwOZIPjyLYLxCjynoCPZfuJQzgeQGfz3dofBJcHzHiI1KR8OGQPVM+yW7DG3078DNYV73V5lOBgPPLvtwcK8StFfpffBDPPOIRD+ydG6Yix/Q63vxAO/uIVI9xTYH6DL2aa7Kd5ZK1UoZ/Y3+WIFZStVB4Ex9zusDMVR1Da54MNhZGze8X3F5oOU3yjYpoYAG2dzaFguuQ3DCaXSiptgIhfwrXfIOUP9cSws4ieiPo8Mag+NFX24i2Epxc/Ph6VAQhBbT1+mRQjkrYTPweUgSq7Ea9R7EzNbQV+GFF7ta0FVOFf0w4XludLVS3C2g8cTw8K5Hg1v+56CxXRiRoT54Rhho5d1w3NbZC4ODVp3YLw1KQg16OorBGeIHS9SBdJV6HgXnMJKApcKMI4r5w5991IL2Z2SomdkiDPj47bAkE7cM1gNUshGy/lTJUM7fr01Ruwcuq2B6OW5dktx7KoUiFhWS3b9SxLlG97p7TpEkut4PVArCz6okztKNRXzAUHrnjDID8kIYwCiTB/GqZnHRyeYuyRWfM7gMi+DfqgQiU+z3anS8lenkxahUijCsv2sK+O1HTY5V5/nxvnJELsg6Zdc2C3kBHwG3mEWGfw58vnilVw+D8cDe3iF3OXrsFVKIRAVU/gSSZmeayy/q1NMmZjrZjMtuNzDGfoSmVfGxWWNncZVcREI6AsAm0Lvw8ePtQ0re400FAQbdmBjsFNdFr1C2bYrppiPTXa2LEK7H4yylX38OSeuMD9chB/Fz8l/ZId2U1/wZKvUlho73gTen20Ulf+CN2e0nsSP0fQcPwi/gbZjp+q3Ho+pyNyW47JLzQI76JA+GCCmMU8KFTpAn30abHIAeZKT/ZboppUCD/+UoHq3IH3rNBe0Tths+neMQM7bDvmvY4fObr4L1hFgdp2w6nMXba+nL48a80aGNDic8HvD4V513c9feibnxMcLqU2xBmhtCusfYLc8nu+bhnUAFGoL3NP5/3wo4szDbcZOSFQihmn6USu7123wyVy7lHDbrYdLlBItXFWi1jqptOwrjmrhRmnXQvdgBVSmcgPWOCTYjHdgO+WrZTutlkKzxCBykyEYGeZcNuu145sD91VRwLcWmSUc3hDJ+qEHkpvuNviuhwtmWrIPOtJHy3bzY6T9NJ8NW/L4/w2LA8A9TCRzvExctKMtXwsdq15r8ptmainYYE7ls6maIscxBBtnvTGHvcFqUbsqUbhm3M3fs6XSq5v0Bzq5lDfBhDg7xvVQl15OAQyrN3CWHlXqFXgmtfGQjYURM+Ctd9ouDVnqpTEIFkNuzld63YafX9caqqE/ayx/Cxz9mjwjaKUuvbVxpIykg0KJZ5Ff0w5jXqqucQ+lsj26nhjhqOmv569Oac28P+Vr67OmKiu2qK+ZCRRvuF7zCMKrUXHbkaLU6U7PBKyZUpxuNZTtOG4EHTS0RGFq+Xxah2rzzTldz7+jAv9pFKdV4dVsxPUbfTlA7GMK7pMaqw+HBUXwz6myaKcRyWsDp37NSeIaFb9oD5HKoHdbo8HLdQ0viXylxVfjQVKrpGzpC5KLfu8ECvipG+MldAF7MjQct8S2RekuiPVGBeG9g/ZDPcEvwsAAA==
P73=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

apply(){
  [ -f "$A" ] || { echo "нет $A"; exit 1; }
  grep -q 'B71_V = 71' "$A" || { echo "в api.py нет №71 — №73 ставится только поверх него"; exit 1; }
  echo "$P72" | base64 -d | gunzip > "$W/p72.py" || exit 1
  echo "$P73" | base64 -d | gunzip > "$W/p73.py" || exit 1
  if ! grep -q 'B73_V = 73' "$A"; then
    cp -p "$A" "$A.old-$(date +%Y%m%d-%H%M%S)"
    if ! grep -q 'B72_V = 72' "$A"; then python3 -I "$W/p72.py" "$A" || exit 1; fi
    python3 -I "$W/p73.py" "$A" || exit 1
    python3 -I -m py_compile "$A" || exit 1
    systemctl restart franmer-api || exit 1
    systemctl is-active --quiet franmer-api-test 2>/dev/null && systemctl restart franmer-api-test
  fi
  local i up=0; for i in $(seq 1 30); do
    curl -sk --max-time 5 --resolve $H:8443:127.0.0.1 "https://$H:8443/health" | grep -Eq '"v73": ?73' && { up=1; break; }
    sleep 2
  done
  [ $up = 1 ] || { echo "сайт не поднялся с №73"; exit 1; }
  echo "сайт поднялся, №73: звонки клиента КП"
}

check(){
  local hj c ok=1
  for m in 'B66_V = 66' 'B67_V = 67' 'B69_V = 69' 'B71_V = 71' 'B72_V = 72' 'def of72_map(' 'B73_V = 73' 'def c73_calls(' 'def b69_loop(' 'def b65_loop(' 'B49_V = 49'; do
    grep -q "$m" "$A" || { echo "в api.py нет: $m"; ok=0; }
  done
  hj=$(curl -sk --max-time 15 --resolve $H:8443:127.0.0.1 "https://$H:8443/health")
  for k in '"v73": ?73' '"v72": ?72' '"v71": ?71' '"v69": ?69' '"v66": ?66' '"oqzk": ?67' '"sigst"' '"srv": ?\{'; do
    echo "$hj" | grep -Eq "$k" || { echo "в /health нет $k"; ok=0; }
  done
  for u in /rectr /clcalls; do
    c=$(curl -s -o /dev/null -w '%{http_code}' --max-time 15 --resolve $H:443:127.0.0.1 "https://$H$u")
    [ "$c" = 403 ] || { echo "$u без кода отвечает $c вместо 403"; ok=0; }
  done
  c=$(curl -s -o /dev/null -w '%{http_code}' --max-time 15 --resolve $H:443:127.0.0.1 "https://$H/gptlink")
  [ "$c" = 200 ] || { echo "/gptlink отвечает $c вместо 200"; ok=0; }
  [ $ok = 1 ] && echo "своя проверка обновления №73: всё на месте"
  [ $ok = 1 ]
}

case "${1:-}" in
  apply) apply ;;
  check) check ;;
  *) echo "apply | check"; exit 2 ;;
esac
