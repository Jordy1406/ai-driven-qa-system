#!/usr/bin/env bash
# S-C1: (opsional, MEMAKAI KUOTA) jalankan Prompt 01 per story lewat `claude -p`, simpan ke evals/prompt01/outputs/<id>.new.md.
# Tidak dipanggil otomatis. Skor tanpa API: node evals/score.mjs
set -euo pipefail
cd "$(dirname "$0")/prompt01"
read -r -p "Ini memanggil 'claude -p' 3x dan memakai kuota. Lanjut? (ketik ya) " ok
[ "$ok" = "ya" ] || { echo "Dibatalkan."; exit 1; }
for id in checkout login sort; do
  claude -p "$(cat ../../prompts/01-requirement-to-testcase.md)

User story:
$(cat stories/$id.md)" > "outputs/$id.new.md"
  echo "tersimpan outputs/$id.new.md (ubah 'output' di cases.json lalu jalankan node evals/score.mjs)"
done
