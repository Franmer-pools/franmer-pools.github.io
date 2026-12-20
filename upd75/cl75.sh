#!/bin/bash
# FRANMER обновление сервера №75 (20.12) = исправленный №73: вкладка «Звонки» в КП офиса — все звонки клиента за всё время (/rectr?cl=, только владелец).
# №73 откатился: новый адрес /clcalls до программы не доходил (неизвестные адреса nginx отдаёт коннектору). Теперь через уже открытый /rectr.
# Сервер при полном чтении папок записей сохраняет список всех записей; /health → b49.c73 — сколько записей не расшифровано (только числа).
# Если №72 ещё не стоит — сначала ставит его. Меняет только /opt/franmer-api/api.py. Расшифровку не запускает. Повтор безопасен.
set -u
H=vm2612045462.vds.ru
A=/opt/franmer-api/api.py
W=/var/lib/franmer-up75; mkdir -p $W; chmod 700 $W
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
  for u in /rectr '/rectr?cl=24063'; do
    c=$(curl -s -o /dev/null -w '%{http_code}' --max-time 15 --resolve $H:443:127.0.0.1 "https://$H$u")
    [ "$c" = 403 ] || { echo "$u без кода отвечает $c вместо 403"; ok=0; }
  done
  c=$(curl -s -o /dev/null -w '%{http_code}' --max-time 15 --resolve $H:443:127.0.0.1 "https://$H/gptlink")
  [ "$c" = 200 ] || { echo "/gptlink отвечает $c вместо 200"; ok=0; }
  [ $ok = 1 ] && echo "своя проверка обновления №75: всё на месте"
  [ $ok = 1 ]
}

case "${1:-}" in
  apply) apply ;;
  check) check ;;
  *) echo "apply | check"; exit 2 ;;
esac
