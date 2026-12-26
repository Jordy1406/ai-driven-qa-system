#!/usr/bin/env bash
# Pasang "kit roadmap" ke project yang SUDAH ADA tanpa menimpa file apa pun.
# Pakai: bash scripts/install-kit.sh /path/ke/project-kamu
# File yang bentrok disimpan dengan akhiran .kit (mis. CLAUDE.kit.md) untuk digabung oleh Claude Code (/cek-kode).
set -euo pipefail
SRC="$(cd "$(dirname "$0")/.." && pwd)"
DST="${1:-}"
[ -z "$DST" ] && { echo "Pakai: bash scripts/install-kit.sh /path/ke/project"; exit 1; }
[ -d "$DST" ] || { echo "Folder tidak ada: $DST"; exit 1; }
DST="$(cd "$DST" && pwd)"
[ "$SRC" = "$DST" ] && { echo "Tujuan sama dengan sumber."; exit 1; }

# File kit (tidak termasuk kode contoh projects/, karena kode user yang dipakai)
KIT="CLAUDE.md AGENTS.md START-HERE.md .mcp.json .claude docs/ROADMAP.md docs/PLAYBOOK.md docs/MATERI-KELAS.md docs/PROGRESS.md docs/ai-pitfalls.md docs/examples/checkout-story.md docs/notes/README.md prompts scripts Brewfile .nvmrc .appium-version .github/ISSUE_TEMPLATE/bug.md"

added=0; conflict=0
copy_one() { # src_rel
  local rel="$1" s="$SRC/$1" d="$DST/$1"
  mkdir -p "$(dirname "$d")"
  if [ ! -e "$d" ]; then cp "$s" "$d"; echo "  + $rel"; added=$((added+1))
  elif cmp -s "$s" "$d"; then :
  else
    local base="${rel%.*}" ext="${rel##*.}"
    [ "$base" = "$rel" ] && k="$rel.kit" || k="$base.kit.$ext"
    cp "$s" "$DST/$k"; echo "  ! $rel sudah ada -> disimpan sebagai $k"; conflict=$((conflict+1))
  fi
}

echo "Memasang kit ke: $DST"
for item in $KIT; do
  if [ -d "$SRC/$item" ]; then
    (cd "$SRC" && find "$item" -type f) | while read -r f; do copy_one "$f"; done
  elif [ -e "$SRC/$item" ]; then copy_one "$item"; fi
done
chmod +x "$DST"/scripts/*.sh 2>/dev/null || true

echo
echo "Selesai. File .kit (kalau ada) = versi kit dari file yang sudah kamu punya; TIDAK ada file kamu yang ditimpa."
echo "Langkah berikut:"
echo "  cd \"$DST\" && claude"
echo "  lalu ketik: /cek-kode"
