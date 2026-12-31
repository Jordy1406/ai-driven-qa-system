#!/usr/bin/env bash
# S-A1: demo satu perintah. Smoke web + API fungsional + k6 smoke + Android paralel, lalu Allure.
# Pakai: npm run demo   (DEMO_OPEN=1 untuk membuka report di browser; DEMO_SKIP_ANDROID=1 untuk lewati Android)
# Gagal satu job tidak menghentikan job lain.
set -uo pipefail
cd "$(dirname "$0")/.."
LOGS=demo-logs
rm -rf "$LOGS" && mkdir -p "$LOGS"
export ANDROID_HOME="${ANDROID_HOME:-$HOME/Library/Android/sdk}"
export PATH="$ANDROID_HOME/platform-tools:$ANDROID_HOME/emulator:$PATH"

# Hasil lama dibersihkan supaya report hanya berisi run demo ini (history Trend tetap dipulihkan allure-report.sh).
rm -rf allure-results mobile/allure-results

# Bootstrap web (bddgen) sekali dulu agar job paralel tidak berebut file generate.
npx bddgen >"$LOGS/bddgen.log" 2>&1 || { echo "bddgen gagal, lihat $LOGS/bddgen.log"; exit 1; }

JOBS=(web-smoke api-func api-k6)
# Tiap job Playwright punya folder output/allure sendiri supaya tidak saling menimpa saat paralel.
CMD_web_smoke="ALLURE_RESULTS_DIR=demo-logs/allure-web PLAYWRIGHT_HTML_OUTPUT_DIR=demo-logs/html-web npx playwright test --project=golden --grep @smoke --output=demo-logs/tr-web"
CMD_api_func="ALLURE_RESULTS_DIR=demo-logs/allure-api PLAYWRIGHT_HTML_OUTPUT_DIR=demo-logs/html-api npx playwright test --project=api --output=demo-logs/tr-api"
CMD_api_k6="npm run test:api"
if [ -z "${DEMO_SKIP_ANDROID:-}" ]; then
  JOBS+=(android)
  CMD_android="GREP=@smoke npm run test:android"
fi

for j in "${JOBS[@]}"; do
  var="CMD_${j//-/_}"
  date +%s >"$LOGS/$j.start"
  ( bash -c "${!var}" >"$LOGS/$j.log" 2>&1; echo $? >"$LOGS/$j.exit"; date +%s >"$LOGS/$j.end" ) &
done
wait

printf '\n%-12s %-8s %s\n' JOB STATUS DURASI
FAIL=0
for j in "${JOBS[@]}"; do
  code=$(cat "$LOGS/$j.exit" 2>/dev/null || echo 99)
  dur=$(( $(cat "$LOGS/$j.end" 2>/dev/null || date +%s) - $(cat "$LOGS/$j.start") ))
  if [ "$code" = 0 ]; then st=PASS; else st=FAIL; FAIL=1; fi
  printf '%-12s %-8s %ss\n' "$j" "$st" "$dur"
done

# Gabungkan hasil Allure web + API + mobile ke satu report.
mkdir -p allure-results
for d in demo-logs/allure-web demo-logs/allure-api mobile/allure-results; do
  [ -d "$d" ] && cp -R "$d"/. allure-results/
done
if [ -d allure-results ]; then
  if [ -n "${DEMO_OPEN:-}" ]; then bash scripts/allure-report.sh --open; else bash scripts/allure-report.sh; fi
fi
exit $FAIL
