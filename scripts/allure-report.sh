#!/usr/bin/env bash
# S-B3: generate Allure report dengan Trend (history antar run).
# Pakai: jalankan test dulu (npm run test:golden / test:api:func), lalu: bash scripts/allure-report.sh [--open]
set -euo pipefail
RESULTS=allure-results
REPORT=allure-report
[ -d "$RESULTS" ] || { echo "Belum ada $RESULTS/. Jalankan test dulu."; exit 1; }
# Pulihkan history run sebelumnya supaya grafik Trend terisi.
# ALLURE_HISTORY_DIR (opsional, dipakai CI self-hosted) = folder di luar workspace yang tidak ikut dibersihkan checkout.
HISTORY_SRC="${ALLURE_HISTORY_DIR:-$REPORT/history}"
if [ -d "$HISTORY_SRC" ]; then
  mkdir -p "$RESULTS/history" && cp -R "$HISTORY_SRC/." "$RESULTS/history/"
fi
allure generate "$RESULTS" -o "$REPORT" --clean
if [ -n "${ALLURE_HISTORY_DIR:-}" ]; then
  mkdir -p "$ALLURE_HISTORY_DIR" && cp -R "$REPORT/history/." "$ALLURE_HISTORY_DIR/"
fi
echo "Report: $REPORT/index.html"
if [ "${1:-}" = "--open" ]; then allure open "$REPORT"; fi
