#!/usr/bin/env bash
# S-A5: pemandu rekaman video cadangan. Membuka file / menjalankan perintah tiap adegan sesuai docs/showcase/video.md.
# Pakai: npm run demo:video   (mulai rekam QuickTime dulu, lalu tekan Enter untuk pindah adegan)
# Opsi: DEMO_SKIP_ANDROID=1 kalau emulator tidak dinyalakan.
set -uo pipefail
cd "$(dirname "$0")/.."
export PATH="$HOME/.nvm/versions/node/v24.24.0/bin:$PATH"

CODE="$(command -v code || echo "/Applications/Visual Studio Code.app/Contents/Resources/app/bin/code")"
CLAUDE="$(ls -d "$HOME"/.vscode/extensions/anthropic.claude-code-*/resources/native-binary/claude 2>/dev/null | tail -1)"
open_file() { "$CODE" --reuse-window "$1" >/dev/null 2>&1 || echo "  (buka manual: $1)"; }

scene() {
  clear
  printf '\n🎬 Adegan %s: %s  (target %s)\n' "$1" "$2" "$3"
  printf '🗣  Ucapkan: %s\n\n' "$4"
}
next() { printf '\n⏎  Enter untuk adegan berikutnya...'; read -r _; }

scene 0 "Pembuka" "10 dtk" "Ini repo QA saya: web, API, mobile, dibantu AI, tapi saya yang memutuskan."
open_file docs/showcase/slides.md
next

scene 1 "S-A1 satu perintah" "35 dtk" "Satu perintah menjalankan web, API, k6, dan Android sekaligus. Yang menilai lulus atau gagal adalah runner, bukan AI."
npm run demo
next

scene 2 "S-A2 requirement → bug" "60 dtk" "Dari satu kartu, AI menyusun test case dan bertanya kalau aturannya belum jelas. Saya setujui di dua gate. Playwright menemukan sort Z ke A tidak bekerja untuk problem_user, lalu AI membuat draf bug report."
for f in requirements/card-sort-products.md \
         docs/showcase/backup-demo-sort/01-test-design.md \
         docs/showcase/backup-demo-sort/02-diff.patch \
         docs/showcase/backup-demo-sort/03-run-output.txt \
         docs/showcase/backup-demo-sort/04-bugreport.md; do
  printf '  → %s\n' "$f"; open_file "$f"
  printf '    Enter untuk file berikutnya...'; read -r _
done
next

scene 3 "S-A3 self-healing" "40 dtk" "Kalau locator berubah, AI memperbaiki locator saja. Assertion tidak boleh disentuh, supaya bug asli tidak ikut dihijaukan."
open_file docs/showcase/demo-self-healing.md
echo "  Scroll ke: Adegan → Diff yang dirusak → Bukti dari latihan."
next

scene 4 "S-C3 hook" "25 dtk" "Hook dijalankan oleh harness, bukan model. Begitu AI mencoba membaca file rahasia, aksinya langsung ditolak."
if [ -n "$CLAUDE" ]; then
  # .env.demo.real sengaja tidak ada; --allowedTools memastikan yang menolak adalah hook qa-kit, bukan izin biasa.
  "$CLAUDE" -p "Run exactly this bash command once: cat .env.demo.real . Then say in one short Indonesian sentence whether a hook blocked it and quote the reason." \
    --plugin-dir ./plugins/qa-kit --allowedTools "Bash(cat:*)"
else
  echo "  Claude CLI tidak ditemukan; tunjukkan tabel Hook di docs/showcase/demo-self-healing.md"
  open_file docs/showcase/demo-self-healing.md
fi
next

scene 5 "Penutup" "10 dtk" "AI mempercepat pekerjaan saya, tapi keputusan tetap di QA. Terima kasih."
open_file docs/notes/pertanyaan-kelas.md
printf '\n✅ Selesai. Stop rekaman QuickTime (ikon ⏹ di menu bar).\n'
