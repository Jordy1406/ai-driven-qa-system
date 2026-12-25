#!/usr/bin/env bash
# S-D3: OWASP ZAP baseline (spider singkat + PASSIVE scan). Tidak ada active scan/attack:
# jangan ganti ke zap-full-scan.py / zap-api-scan.py untuk target yang bukan milik sendiri.
# Pakai: bash scripts/zap-baseline.sh   (target dari BASE_URL, default SauceDemo)
# Hasil: reports/zap/ (di-gitignore). Ringkasan ikut ke $GITHUB_STEP_SUMMARY kalau ada.
#
# Kebijakan exit: WARN tidak memerahkan job (-I). Yang memerahkan: aturan berlevel FAIL
# (exit 1) atau scan gagal jalan / laporan tidak terbentuk. Belum ada rules file
# (security/zap-rules.tsv), jadi saat ini tidak ada aturan FAIL; memilih aturan FAIL = keputusan QA.
set -euo pipefail

TARGET="${BASE_URL:-https://www.saucedemo.com}"
# Image di-pin ke digest (ZAP 2.17.1, tag stable per 2026-12-25). Naikkan versi secara sadar.
IMAGE="${ZAP_IMAGE:-ghcr.io/zaproxy/zaproxy@sha256:d0fa70b1d435b883ed66ab97f8b50a5406dc75e9fbaeef80a8884293c8f9437c}"
OUT="$PWD/reports/zap"
rm -rf "$OUT" && mkdir -p "$OUT"

# Rules file opsional (format zap-baseline: <id><TAB>IGNORE|WARN|FAIL<TAB>catatan). Belum ada = semua WARN.
RULES="${ZAP_RULES:-security/zap-rules.tsv}"
rules_arg=()
if [ -f "$RULES" ]; then
  cp "$RULES" "$OUT/rules.tsv"
  rules_arg=(-c rules.tsv)
fi

rc=0
# -m 1: spider 1 menit; -T 5: batas tunggu ZAP/passive scan; -z -silent: tanpa update add-on saat jalan.
docker run --rm --memory=2g -v "$OUT:/zap/wrk:rw" "$IMAGE" \
  zap-baseline.py -t "$TARGET" -m 1 -T 5 -I -z "-silent" \
  -r report.html -w report.md -J report.json ${rules_arg[@]+"${rules_arg[@]}"} 2>&1 | tee "$OUT/console.log" || rc=$?

totals=$(grep -E '^FAIL-NEW: ' "$OUT/console.log" | tail -1 || true)
{
  echo "## ZAP baseline (pasif): $TARGET"
  echo
  echo "Exit code: $rc"
  echo
  echo '```'
  echo "${totals:-TIDAK ADA ringkasan: scan tidak selesai}"
  grep -E '^(WARN|FAIL)-(NEW|INPROG): .*\[[0-9]+\]' "$OUT/console.log" || true
  echo '```'
} > "$OUT/summary.md"
if [ -n "${GITHUB_STEP_SUMMARY:-}" ]; then cat "$OUT/summary.md" >> "$GITHUB_STEP_SUMMARY"; fi

if [ -z "$totals" ] || [ ! -s "$OUT/report.html" ] || [ ! -s "$OUT/report.md" ]; then
  echo "ZAP tidak menghasilkan laporan lengkap (rc=$rc)." >&2
  exit 3
fi
exit "$rc"
