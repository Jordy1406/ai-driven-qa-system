#!/usr/bin/env bash
# Audit cepat kondisi repo vs docs/ROADMAP.md (tanpa menjalankan test).
# Hasil: DONE / TODO / MANUAL / RUN (perlu dijalankan untuk dibuktikan).
# Dipakai Claude Code di /eksekusi supaya hemat token: baca ringkasan ini dulu, bukan seluruh repo.
cd "$(dirname "$0")/.." || exit 1

row() { printf '%-6s %-7s %s\n' "$1" "$2" "$3"; }
has() { command -v "$1" >/dev/null 2>&1; }
exists() { [[ -e "$1" ]]; }
count() { grep -rhoE "$1" $2 2>/dev/null | wc -l | tr -d ' '; }

if [ ! -d projects/web ] && [ ! -d projects/native ]; then
  echo "CATATAN: struktur repo berbeda dari starter. Audit path di bawah bisa meleset; pakai docs/GAP.md (Peta path) sebagai acuan."
  echo
fi
echo "ID     STATUS  KETERANGAN"
echo "------ ------- ----------------------------------------------"
[ -f docs/GAP.md ] && row C0 DONE "docs/GAP.md ada" || row C0 TODO "jalankan /cek-kode dulu"

# Fase 0
has brew && row F0.1 DONE "brew ada" || row F0.1 MANUAL "install Homebrew"
has xcodebuild && xcodebuild -version >/dev/null 2>&1 && row F0.2 DONE "$(xcodebuild -version 2>/dev/null | head -1)" || row F0.2 MANUAL "install Xcode"
if has node && has appium && has k6 && has allure && exists node_modules; then row F0.3 DONE "tools inti + node_modules ada"; else row F0.3 TODO "jalankan npm run setup"; fi
has emulator && emulator -list-avds 2>/dev/null | grep -q . && row F0.4 DONE "AVD: $(emulator -list-avds 2>/dev/null | tr '\n' ' ')" || row F0.4 MANUAL "buat AVD Pixel_8 di Android Studio"
exists .git && exists .husky/_ && row F0.5 DONE "git + husky" || row F0.5 TODO "git init + npx husky"
exists .git && git remote -v 2>/dev/null | grep -q origin && row F0.6 DONE "remote origin ada" || row F0.6 MANUAL "buat repo GitHub + git remote add origin"
if has claude; then
  mcp=$(claude mcp list 2>/dev/null)
  echo "$mcp" | grep -qi playwright && echo "$mcp" | grep -qi mobile && row F0.7 DONE "MCP playwright + mobile" || row F0.7 TODO "cek .mcp.json / claude mcp list"
else row F0.7 TODO "Claude Code belum terpasang"; fi
exists docs/notes/ai-basics.md && row F0.8 DONE "catatan ada" || row F0.8 TODO "tulis docs/notes/ai-basics.md"

# Fase 1
row F1.1 RUN "npm run test:web"
exists projects/web/pages/CartPage.ts && exists projects/web/pages/CheckoutPage.ts && row F1.2 DONE "page object lengkap" || row F1.2 TODO "buat CartPage + CheckoutPage"
n=$(grep -rhoE "^\s*test\(" projects/web/tests --include=*.spec.ts --exclude-dir=api 2>/dev/null | wc -l | tr -d ' ')
[[ $n -ge 10 ]] && row F1.3 DONE "$n test web" || row F1.3 TODO "$n/10 test web"
exists docs/examples/web-ai-test.md && row F1.4 DONE "ada" || row F1.4 TODO "/tocode + review"
ls -d projects/web/tests/*-snapshots >/dev/null 2>&1 && row F1.5 DONE "baseline visual ada" || row F1.5 TODO "buat baseline visual"

# API
row A1 RUN "npm run test:api"
row A2 RUN "npm run test:api:func"
grep -rq "request.delete" projects/web/tests/api 2>/dev/null && grep -rq "http.del" projects/api 2>/dev/null && row A3 DONE "CRUD lengkap" || row A3 TODO "tambah PUT/PATCH/DELETE"
ls projects/api/reports/*.html >/dev/null 2>&1 && row A4 DONE "dashboard ada" || row A4 TODO "export dashboard k6"
exists docs/examples/k6-openapi.md && row A5 DONE "ada" || row A5 TODO "/k6 dari OpenAPI"

# Fase 2
exists apps/android/mydemoapp.apk && row F2.1 DONE "APK ada" || row F2.1 MANUAL "unduh APK (apps/README.md)"
t=$(grep -c "TODO(Fase 2/3)" projects/native/screens/CatalogScreen.ts 2>/dev/null)
[[ "${t:-0}" -eq 0 ]] && row F2.2 DONE "locator terverifikasi" || row F2.2 TODO "$t TODO locator di CatalogScreen"
row F2.3 RUN "npm run test:android"
n=$(grep -rhoE "^\s*it\(" projects/native/specs/shared projects/native/specs/android 2>/dev/null | wc -l | tr -d ' ')
[[ $n -ge 5 ]] && row F2.4 DONE "$n test native" || row F2.4 TODO "$n/5 test native"
n=$(ls maestro/flows/*.yaml 2>/dev/null | wc -l | tr -d ' ')
[[ $n -ge 3 ]] && row F2.5 DONE "$n flow" || row F2.5 TODO "$n/3 flow Maestro"
exists projects/native/.env.android.real && row F2.6 DONE "env HP Android ada" || row F2.6 OPSI "HP Android asli"

# Fase 3
exists apps/ios/MyDemoApp.app && row F3.1 DONE "build simulator ada" || row F3.1 MANUAL "unduh build simulator"
row F3.2 RUN "npm run test:ios:sim"
xcrun xctrace list devices 2>/dev/null | sed -n '/== Devices ==/,/== Simulators ==/p' | grep -qi "iphone" && row F3.3 DONE "iPhone terdeteksi" || row F3.3 MANUAL "siapkan iPhone asli"
exists projects/native/.env.ios.real && row F3.4 RUN "npm run test:ios" || row F3.4 TODO "isi .env.ios.real"
row F3.5 RUN "lihat F2.2 (TODO locator)"
exists docs/notes/pertanyaan-kelas.md && row F3.6 DONE "ada" || row F3.6 TODO "tulis pertanyaan kelas"

# Fase 4
row F4.1 MANUAL "izin Accessibility + automation mode"
grep -q "TODO(Fase 4)" projects/native/screens/CalculatorScreen.ts 2>/dev/null && row F4.2 TODO "verifikasi locator Calculator" || row F4.2 RUN "npm run test:mac"
n=$(grep -rhoE "^\s*it\(" projects/native/specs/mac 2>/dev/null | wc -l | tr -d ' ')
[[ $n -ge 3 ]] && row F4.3 DONE "$n test mac" || row F4.3 TODO "$n/3 test mac"

# Fase 5
exists docs/examples/checkout-story/testcases.md && exists docs/examples/checkout-story/bugreport.md && row F5.1 DONE "alur AI lengkap" || row F5.1 TODO "/alur-ai docs/examples/checkout-story.md"
n=$(grep -cE "^## [^<]" docs/ai-pitfalls.md 2>/dev/null)
[[ ${n:-0} -ge 3 ]] && row F5.2 DONE "$n catatan" || row F5.2 TODO "${n:-0}/3 catatan pitfalls"
exists docs/notes/ai-stlc.md && row F5.3 DONE "ada" || row F5.3 TODO "tabel AI STLC"
exists docs/notes/lab-token.md && row F5.4 DONE "ada" || row F5.4 TODO "lab token"
has claude && claude mcp list 2>/dev/null | grep -qi github && row F5.5 DONE "GitHub MCP" || row F5.5 MANUAL "token GitHub + claude mcp add"
grep -qi "issues/" docs/PROGRESS.md 2>/dev/null && row F5.6 DONE "issue tercatat" || row F5.6 TODO "buat issue dari draft"
exists docs/examples/triage.md && row F5.7 DONE "ada" || row F5.7 TODO "pakai skill triage"
exists plugins/qa-kit/.claude-plugin/plugin.json && row F5.8 DONE "plugin qa-kit" || row F5.8 TODO "buat plugin qa-kit"

# Fase 6-7
row F6.1 RUN "push + cek Actions"
row F6.2 MANUAL "Variables & Secrets GitHub"
row F6.3 RUN "workflow_dispatch android/ios"
exists docs/examples/debug-drill.md && row F6.4 DONE "ada" || row F6.4 TODO "latihan debug"
grep -q "badge.svg" README.md 2>/dev/null && row F7.1 DONE "badge ada" || row F7.1 TODO "badge CI di README"
row F7.2 TODO "Allure ke GitHub Pages"
row F7.3 MANUAL "demo, publik, post"

# Fase S (sebelum kelas)
exists docs/ai-metrics.md && row S-B1 DONE "ai-metrics ada" || row S-B1 TODO "mulai catat sejak F1.4"
grep -q '"demo"' package.json 2>/dev/null && row S-A1 RUN "npm run demo" || row S-A1 TODO "buat npm run demo"
exists docs/showcase/demo-alur-ai.md && row S-A2 DONE "naskah demo" || row S-A2 TODO "naskah demo alur AI"
exists docs/showcase/demo-self-healing.md && row S-A3 DONE "naskah self-healing" || row S-A3 TODO "demo self-healing"
grep -qi "hooks" .claude/settings.json plugins/qa-kit/hooks/hooks.json 2>/dev/null && row S-C3 RUN "cek hook jalan" || row S-C3 TODO "rapikan hook demo"
grep -q "mermaid" README.md 2>/dev/null && row S-E1 DONE "README etalase" || row S-E1 TODO "README etalase"
grep -qE "https?://" docs/showcase/video.md 2>/dev/null && row S-A5 DONE "video ada" || row S-A5 MANUAL "rekam video cadangan"
exists docs/showcase/slides.md && row S-E3 DONE "kerangka slide" || row S-E3 TODO "kerangka slide"

# Optimasi
exists package-lock.json && row O2 DONE "lockfile" || row O2 TODO "npm install untuk buat lockfile"
exists .git && { git ls-files 2>/dev/null | grep -qE '\.env\..*\.real' && row O5 TODO "ADA .env real ter-commit! hapus dari git" || row O5 DONE "rahasia aman"; }
n=$(grep -rLE "@smoke|@regression|@visual|@real-only" projects/web/tests/*.spec.ts projects/web/tests/api/*.spec.ts projects/native/specs/*/*.spec.ts 2>/dev/null | wc -l | tr -d ' ')
[[ $n -eq 0 ]] && row O7 DONE "semua file test bertag" || row O7 TODO "$n file test tanpa tag"
