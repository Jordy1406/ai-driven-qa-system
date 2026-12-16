#!/usr/bin/env bash
# CI lokal: langkah sama dengan .github/workflows/golden.yml, jalan di mesin sendiri (gratis).
# Dipakai saat GitHub-hosted runner tidak tersedia. Hasil lulus/gagal = exit code Playwright.
set -euo pipefail
cd "$(dirname "$0")/.."
export CI=true

echo "==> npm ci";                 npm ci --no-audit --no-fund
echo "==> install chromium";       npx playwright install chromium
echo "==> typecheck";              npm run typecheck
echo "==> golden suite";           npx playwright test --project=golden
echo "==> CI lokal HIJAU ($(git rev-parse --short HEAD))"
