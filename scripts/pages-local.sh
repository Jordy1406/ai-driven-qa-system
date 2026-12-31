#!/usr/bin/env bash
# F7.2 (lokal): bangun isi situs gh-pages di reports/pages-local/ lalu sajikan di 127.0.0.1.
# Tidak ada push ke GitHub: publish-gh-pages.sh diarahkan ke bare repo lokal.
# Pakai: jalankan test dulu (npm run test:web), lalu: npm run report:pages:local
# SERVE=0 = hanya bangun. PORT=8088 default.
set -euo pipefail
cd "$(dirname "$0")/.."
OUT="$PWD/reports/pages-local"

bash scripts/allure-report.sh
[ -d "$OUT/remote.git" ] || git init -q --bare "$OUT/remote.git"
PAGES_REMOTE="$OUT/remote.git" PAGES_BRANCH=gh-pages bash scripts/publish-gh-pages.sh allure-report
rm -rf "$OUT/site" && mkdir -p "$OUT/site"
git -C "$OUT/remote.git" archive gh-pages | tar -x -C "$OUT/site"
echo "Situs: $OUT/site"

if [ "${SERVE:-1}" = "0" ]; then exit 0; fi
echo "Buka http://127.0.0.1:${PORT:-8088}/allure/ (Ctrl-C untuk berhenti)"
exec python3 -m http.server "${PORT:-8088}" --bind 127.0.0.1 --directory "$OUT/site"
