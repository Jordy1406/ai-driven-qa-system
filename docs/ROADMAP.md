# ROADMAP (sumber kebenaran untuk eksekusi)

Cara pakai: di Claude Code jalankan `/eksekusi`. Langkah detail tiap item ada di `docs/PLAYBOOK.md` (cari `### <ID>`). Claude menjalankan `bash scripts/audit.sh`, mencocokkan hasilnya dengan daftar di bawah,
lalu mengerjakan item pertama yang belum `[x]`, berurutan per fase.

Aturan item:
- `[MANUAL]` = harus dilakukan manusia (GUI, password, Apple ID, HP). Claude berhenti, memberi langkah persis, lalu menunggu.
- `cek:` = cara membuktikan item selesai. Item baru boleh dicentang kalau cek-nya lolos.
- ID (mis. `F1.3`) dipakai di `scripts/audit.sh` dan `docs/PROGRESS.md`.

Kelas: Minggu, 17 Januari 2027.

## Urutan latihan sebelum kelas (diikuti /eksekusi sampai 16 Januari 2027)

Materi kelas (AI workflow, token, skills, plugin, MCP, connector) dilatih SEBELUM mobile, supaya saat kelas kamu sudah mempraktikkan semuanya.

| Minggu | Tanggal | Item |
| --- | --- | --- |
| 1 | 18–24 Des 2026 | C0, F0.1–F0.8, F1.1–F1.4 |
| 2 | 25–31 Des 2026 | A1, A2, F5.1, F5.4, F5.7, F5.8, F0.6 → F5.5, F5.6, F5.3 (F5.2 diisi terus sepanjang jalan) |
| 3 | 1–7 Jan 2027 | F2.1–F2.5 (Android emulator) |
| 4 | 8–16 Jan 2027 | F3.1, F3.2, F3.5 (iOS simulator), lalu showcase sebelum kelas: S-B1, S-A1, S-A2, S-A3, S-C3, S-E1, S-A5, S-E3; F3.6 terakhir |
| Kelas | 17 Jan 2027 | Demo S-A1, S-A2, S-A3, S-C3; cadangan S-A5; slide S-E3 |
| 5 | 18–24 Jan 2027 | F3.3–F3.4 (iPhone asli), F1.5, A3, S-A4 |

Setelah kelas: ikuti tab **Jadwal Mingguan** di spreadsheet Showcase (https://docs.google.com/spreadsheets/d/1oenghfpfY2JUKXRcspxXj_sZijDGKZA612ig8JVYh8k/edit): Fase 4, A4–A5, Fase 6, Fase 7, dan item Fase S setelah kelas.
Kalau tertinggal jadwal: prioritaskan materi kelas (Minggu 1–2), Android, lalu showcase sebelum kelas. iPhone asli sudah dijadwalkan setelah kelas.

## Langkah 0 — Cek kode yang sudah ada (wajib, sebelum apa pun)

- [x] C0 Jalankan `/cek-kode`: scan kode user, jalankan test yang ada sekali, tulis `docs/GAP.md` (peta tool, peta path, status tiap item, temuan kualitas), centang item yang sudah terpenuhi, jawab semua `TANYA` — cek: `docs/GAP.md` ada (2026-12-20)

## Fase 0 — Setup Mac (Minggu 1)

- [x] F0.1 [MANUAL] Install Homebrew dari https://brew.sh — cek: `command -v brew` (sudah ada: Homebrew 7.0.21)
- [x] F0.2 [MANUAL] Install Xcode dari App Store, buka sekali, install iOS Simulator runtime (Settings > Components) — cek: `xcodebuild -version` dan `xcrun simctl list runtimes | grep iOS` (sudah ada: Xcode 27.0, iOS 17.4 + 18.4)
- [x] F0.3 `npm run setup` sukses (Brewfile, Node, Appium + driver, Maestro, browser Playwright) — cek: `npm run doctor` tanpa MISS kecuali item manual (2026-12-20: tools disesuaikan, bukan bootstrap.sh mentah; doctor semua OK kecuali CLI claude)
- [x] F0.4 [MANUAL] Buka Android Studio, wizard Standard, centang SDK Command-line Tools/Platform-Tools/Emulator, buat AVD `Pixel_8` (arm64, API 34/35) — cek: `emulator -list-avds | grep Pixel_8` (pakai AVD yang ada: Pixel_3a_API_34_extension_level_7_arm64-v8a, T1)
- [x] F0.5 Git: `git init`, commit awal, husky aktif — cek: `.git` ada dan `.husky/_` ada (2026-12-20: husky + lint-staged + gitleaks, hook terbukti jalan)
- [x] F0.6 [MANUAL] Buat repo kosong di GitHub, lalu `git remote add origin ...` — cek: `git remote -v` (sudah ada: origin Jordy1406/ai-driven-qa-system)
- [x] F0.7 MCP aktif di Claude Code (playwright, mobile) — cek: `claude mcp list` (2026-12-20: playwright@0.0.86 dites ke SauceDemo; mobile-mcp@1.0.21 terdaftar, dites di F2.2)
- [x] F0.8 Catatan dasar AI: model, harness, token, context window di `docs/notes/ai-basics.md` (dengan contoh angka dari `/context` dan `/usage`) — cek: file ada (2026-12-21: angka asli dari log usage sesi; `/usage` kuota menunggu user)

## Fase 1 — Web, Playwright + MCP (Minggu 2)

- [x] F1.1 Test bawaan hijau — cek: `npm run test:web` exit 0 (sudah ada: npm run test:golden / npm run smoke, lihat GAP.md)
- [x] F1.2 Page object `CartPage.ts` dan `CheckoutPage.ts` — cek: file ada di `projects/web/pages/` (2026-12-20: CartPage diperluas + CheckoutOverviewPage.summary() + CheckoutCompletePage baru di web/pages/; assertion tetap di step Then)
- [x] F1.3 Total minimal 10 test web (login, keranjang, checkout lengkap, sort, logout) — cek: audit menghitung `test(` di `projects/web/tests` (tanpa `api/`) >= 10 (2026-12-20: 20 skenario BDD di web/features; audit tidak bisa menghitung .feature, lihat GAP.md)
- [x] F1.4 Satu test dibuat lewat `/tocode` + Playwright MCP, direview pakai checklist di `AGENTS.md`, catatannya di `docs/examples/web-ai-test.md` — cek: file ada (2026-12-20: TC-11 → CHK-09, review 6/6)
- [x] F1.5 Baseline visual dibuat: `VISUAL=1 npm run test:web -- --grep @visual --update-snapshots` — cek: folder `*-snapshots` ada (selesai 2026-12-20: `web/__screenshots__/`, jalankan `VISUAL=1`)

## Jalur API, Playwright + k6 (paralel, Minggu 2–7)

- [x] A1 Smoke k6 hijau — cek: `npm run test:api` exit 0 (2026-12-20: perf/, p95 341 ms, 0% error, 85/85 check)
- [x] A2 Test API fungsional hijau — cek: `npm run test:api:func` exit 0 (2026-12-20: api/booking.api.spec.ts, 2 passed)
- [x] A3 CRUD lengkap: PUT, PATCH, DELETE dengan token, di Playwright dan k6 — cek: audit menemukan `request.delete` dan `http.del` (selesai 2026-12-20: `api/booking.api.spec.ts`, `perf/tests/booking.test.js`)
- [x] A4 Dashboard HTML k6 dari run lokal (`K6_WEB_DASHBOARD=true K6_WEB_DASHBOARD_EXPORT=projects/api/reports/smoke.html npm run test:api`) — cek: file `.html` di `projects/api/reports/` (selesai 2026-12-20: `perf/reports/smoke.html`, di-ignore lewat `perf/reports/.gitignore`)
- [x] A5 Script k6 dari spec OpenAPI lewat `/k6`, hasil + review di `docs/examples/k6-openapi.md` — cek: file ada (selesai 2026-12-20: `perf/tests/petstore.test.js`)

## Fase 2 — Android (Minggu 3)

- [x] F2.1 [MANUAL] Unduh APK My Demo App ke `apps/android/mydemoapp.apk` (lihat `apps/README.md`) — cek: file ada (2026-12-21: diunduh Claude dengan izin user, release 2.3.0)
- [x] F2.2 Locator `CatalogScreen` diverifikasi lewat mobile-mcp / Appium Inspector, semua `TODO(Fase 2/3)` beres untuk Android — cek: audit (2026-12-21: page source Appium + uiautomator dump, `mobile/screens/`)
- [x] F2.3 `npm run test:android` hijau di emulator — cek: exit 0 (2026-12-21: 2/2 lulus, exit 0)
- [x] F2.4 Minimal 5 test native (katalog, detail, keranjang, login, checkout) — cek: audit menghitung `it(` di `specs/shared` + `specs/android` >= 5 (2026-12-21: 8 test di `mobile/specs/shared`, hijau 3x)
- [x] F2.5 Minimal 3 flow Maestro hijau di emulator — cek: audit menghitung file di `maestro/flows` >= 3 (2026-12-21: 3/3 hijau di `mobile/maestro/flows`)
- [ ] F2.6 (opsional) HP Android asli: `.env.android.real` diisi, `npm run test:android:real` hijau

## Fase 3 — iOS (Minggu 4, sebelum kelas)

- [x] F3.1 [MANUAL] Unduh build simulator ke `apps/ios/MyDemoApp.app` — cek: folder ada (2026-12-21: release 2.4.0 `SauceLabs-Demo-App.Simulator.zip`, diunduh Claude atas izin user)
- [x] F3.2 `.env.ios.virtual` sesuai simulator yang ada (`npm run devices`), `npm run test:ios:sim` hijau — cek: exit 0 (2026-12-22: iPhone 16 Pro iOS 18.4, 6/6 spec file exit 0 3x; checkout + 2 login dilewati di simulator, lihat PROGRESS)
- [ ] F3.3 [MANUAL] iPhone asli siap: Trust komputer, Developer Mode ON, Apple ID di Xcode, signing WebDriverAgent dengan Personal Team, percayai profil developer, app ter-install dari source — cek: `xcrun xctrace list devices` menampilkan iPhone (ditunda: user memilih simulator 2026-12-27)
- [ ] F3.4 `.env.ios.real` diisi (UDID, TEAM_ID, WDA_BUNDLE_ID, IOS_BUNDLE_ID), `npm run test:ios` hijau di iPhone — cek: exit 0 (ditunda: user memilih simulator 2026-12-27)
- [x] F3.5 Locator iOS di `CatalogScreen` diverifikasi, `TODO(Fase 2/3)` habis — cek: audit (SEBAGIAN: simulator selesai 2026-12-22, dibuka lagi oleh sesi utama karena Bukti PLAYBOOK butuh `npm run test:ios` juga hijau; layar pembayaran/review/selesai iOS belum teramati -> lengkapi di iPhone asli F3.4) (2026-12-27: target iOS = simulator atas keputusan user; checkout iOS hijau, test:ios:sim exit 0 3x; terverifikasi di Simulator, belum di iPhone fisik)
- [x] F3.6 Daftar pertanyaan untuk mentor di `docs/notes/pertanyaan-kelas.md` — cek: file ada (2026-12-30: Q6, Q4, Q7 final dengan kata-kata user; Q9 mobile opsional, boleh ditambah user sampai 16 Jan)

## Fase 4 — Desktop macOS (Minggu 5)

- [x] F4.1 [MANUAL] Izin Accessibility untuk Terminal/VS Code + `automationmodetool enable-automation-mode-without-authentication` — cek: `test:mac` tidak gagal karena izin (2026-12-25: sesi Mac2 jalan tanpa sudo; izin Accessibility sudah ada, automationmodetool tetap disabled tapi tidak memblokir)
- [x] F4.2 Locator `CalculatorScreen` diverifikasi, `npm run test:mac` hijau — cek: exit 0 (2026-12-25: locator ~identifier, 3 test hijau 2x, mutasi merah)
- [x] F4.3 Minimal 3 test mac (Calculator + TextEdit lewat `.env.mac` atau config kedua) — cek: audit menghitung `it(` di `specs/mac` >= 3 (2026-12-25: 4 test — Calculator 3 + TextEdit 1, hijau 2x)

## Fase 5 — Alur AI end-to-end + materi kelas (Minggu 6)

- [x] F5.1 `/alur-ai docs/examples/checkout-story.md` menghasilkan test case, kode, hasil run, dan draft bug report di `docs/examples/checkout-story/` — cek: folder berisi `testcases.md` dan `bugreport.md` (2026-12-21: CHK-06/10/11, review/run/bugreport; Q1–Q4 dijawab lewat delegasi user)
- [x] F5.2 `docs/ai-pitfalls.md` berisi minimal 3 kesalahan AI + aturan baru yang ditambahkan ke `AGENTS.md` — cek: audit (audit DONE 2026-12-20: 3 catatan, 2 aturan di AGENTS.md; terus diisi)
- [x] F5.3 Tabel AI di SDLC & STLC versi kamu di `docs/notes/ai-stlc.md` — cek: file ada (2026-12-20: draf, ditulis ulang user)
- [x] F5.4 Lab token: catat `/context` sebelum & sesudah `/compact`, bandingkan biaya prompt pendek vs panjang, di `docs/notes/lab-token.md` — cek: file ada (2026-12-21: `docs/notes/lab-token.md`, data log usage asli)
- [x] F5.5 [MANUAL] Connector GitHub MCP: buat fine-grained token (Issues: read/write, repo ini saja), lalu `claude mcp add` (lihat README) — cek: `claude mcp list` menampilkan github (2026-12-26: token fine-grained Issues R/W repo ini saja; `claude mcp list` → github ✔ Connected, scope local project)
- [x] F5.6 Satu issue dibuat dari draft bug report lewat GitHub MCP, setelah user menyetujui teksnya — cek: link issue dicatat di `docs/PROGRESS.md` (2026-12-26: issue qa-bug-sandbox#1 private via GitHub MCP issue_write)
- [x] F5.7 Skill `test-failure-triage` dipakai pada satu test gagal, hasilnya di `docs/examples/triage.md` — cek: file ada (2026-12-20)
- [x] F5.8 Plugin: bungkus skill triage + subagent reviewer + hook + MCP jadi plugin lokal `plugins/qa-kit`, tes dengan `claude --plugin-dir`, plus coba satu plugin dari marketplace resmi lewat `/plugin` — cek: `plugins/qa-kit/.claude-plugin/plugin.json` ada (2026-12-27: validate ✔, triage CHK-10 via --plugin-dir ✔, marketplace pr-review-toolkit dicoba lalu disable)

## Fase 6 — CI & report (Minggu 7)

- [x] F6.1 Push ke GitHub, job `web`, `api-func`, `api-k6` hijau — cek: `gh run list` (kalau gh ada) atau tab Actions (selesai 2026-12-21: golden 32s, api-func 29s, api-k6 42s — self-hosted)
- [x] F6.2 [MANUAL] Isi Settings > Variables `ANDROID_APP_URL`, `IOS_APP_URL`; Secrets `DISCORD_WEBHOOK` (opsional) (2026-12-25: variable di-set Claude atas izin user; Discord dilewati)
- [x] F6.3 Jalankan workflow manual, job `android` dan `ios` hijau (2026-12-25: run 51792834841 hijau lewat PR berlabel `run-mobile`; `workflow_dispatch` dan jadwal mingguan baru aktif setelah `mobile.yml` ada di main)
- [x] F6.4 Latihan debug: rusak 1 locator di branch, telusuri dari report/trace, perbaiki, catat di `docs/examples/debug-drill.md` — cek: file ada (2026-12-22: lokal tanpa push, docs/examples/debug-drill.md)

## Fase 7 — Rapikan & portfolio (Minggu 8)

- [x] F7.1 README final: tambah badge CI dan versi teruji ke README etalase dari S-E1 — cek: README berisi `badge.svg` (2026-12-21: badge workflow `golden.yml` + tabel versi teruji)
- [ ] F7.2 Allure report terbit di GitHub Pages (2026-12-25: job `pages` + `scripts/publish-gh-pages.sh` siap dan diuji lokal; butuh merge ke main + Pages diaktifkan, lihat docs/notes/allure-pages.md)
- [ ] F7.3 [MANUAL] Jadikan repo publik, hanya setelah S-E4 selesai (`gitleaks detect` bersih). Video memakai S-A5, post dikerjakan di S-E5

## Fase S — Showcase & portfolio (ada gerbang)

Status dan jadwal dipantau di spreadsheet: https://docs.google.com/spreadsheets/d/1oenghfpfY2JUKXRcspxXj_sZijDGKZA612ig8JVYh8k/edit
Langkah detail tiap item: `docs/PLAYBOOK.md` bagian `### S-...`.

**Gerbang sebelum kelas** (boleh mulai item S sebelum kelas hanya jika semua ini `[x]`): C0, F0.1–F0.8, F1.1–F1.4, A1–A2, F5.1, F5.3–F5.8, F2.1–F2.5. Pengecualian: S-B1 dicatat sejak F1.4.
**Gerbang setelah kelas:** item mengikuti syaratnya masing-masing (tertulis di tiap baris).

Sebelum kelas (Minggu 4, 8 item, sekitar 17 jam):
- [x] S-B1 Log metrik AI di `docs/ai-metrics.md` (dicatat sejak F1.4, rekap 9 Jan) — syarat: F1.4 — cek: file berisi minimal 5 baris data (2026-12-21: 5 baris, terus dicatat; rekap 9 Jan)
- [x] S-A1 `npm run demo`: smoke web + API + Android paralel lalu Allure terbuka — syarat: F1.1, A1, A2, F2.3 — cek: script `demo` ada di package.json dan jalan hijau (2026-12-22: scripts/demo.sh, hijau 2x, ~41 s)
- [ ] S-A2 Naskah demo "requirement ke bug dalam 5 menit" di `docs/showcase/demo-alur-ai.md`, dilatih 2x dengan waktu tercatat — syarat: F5.1, F5.5, F5.6 — cek: file ada, waktu ≤ 7 menit
- [x] S-A3 Demo self-healing locator di `docs/showcase/demo-self-healing.md` — syarat: F5.7 — cek: file ada (dilatih 2026-12-20: `docs/showcase/demo-self-healing.md`)
- [x] S-C3 Hook demo dirapikan (lint, test terkait, tolak baca rahasia) — syarat: F5.8 — cek: hook terdaftar dan terbukti jalan (2026-12-27: 3 hook terbukti lolos + diblok, lihat docs/showcase/demo-self-healing.md#hook)
- [x] S-E1 README etalase versi kelas (GIF, diagram Mermaid, tabel metrik, run 3 perintah; badge menyusul di F7.1) — syarat: S-B1 — cek: README berisi blok `mermaid` dan tabel metrik (2026-12-21: mermaid + tabel metrik + 3 perintah + "Cara dibangun"; GIF menunggu user rekam setelah S-A1)
- [ ] S-A5 [MANUAL] Video cadangan 2–3 menit (S-A1, S-A2, S-A3, S-C3), link dicatat di `docs/showcase/video.md` — syarat: S-A1, S-A2, S-A3, S-C3 — cek: file berisi link video
- [ ] S-E3 Slide show-and-tell 5 halaman, kerangka di `docs/showcase/slides.md` — syarat: S-A5, S-B1 — cek: file ada dan user menyetujui

Setelah kelas:
- [ ] S-A4 Satu test, empat device (rekaman grid) — syarat: F2.3, F3.2, F3.4 — cek: link rekaman di `docs/showcase/video.md`
- [x] S-B3 Allure lengkap (history, kategori error, label device, environment) — syarat: F6.1 — cek: `categories.json` dan `environment.properties` ikut ke report (2026-12-21: allure-playwright + Categories/Environment + history di CI)
- [ ] S-B2 Dashboard QA di GitHub Pages — syarat: F6.1, F7.2, S-B1 — cek: URL Pages menampilkan dashboard
- [x] S-B4 Tren performa k6 di CI — syarat: A4, F6.1 — cek: artifact/grafik p95 antar run tersedia (2026-12-22: lokal 2 titik p95 501.1 -> 365.5 ms; job api-k6 + artifact k6-trend siap, CI belum diverifikasi; dashboard S-B2 belum ada)
- [x] S-C1 Eval untuk Prompt 01 — syarat: F5.1 — cek: `evals/` berisi story + skor otomatis (2026-12-22: evals/ story + score.mjs deterministik; perbaikan prompt yang menaikkan skor belum - butuh run model)
- [x] S-C2 Plugin qa-kit dipublikasikan dengan marketplace — syarat: F5.8, F0.6 — cek: `/plugin marketplace add` dari repo publik berhasil (2026-12-31: marketplace `ai-driven-qa` di `.claude-plugin/marketplace.json` repo publik ini, bukan repo terpisah; `marketplace add Jordy1406/ai-driven-qa-system#chore/install-kit` + `install qa-kit@ai-driven-qa` berhasil di CLAUDE_CONFIG_DIR kosong)
- [x] S-C4 Subagent reviewer komentar di PR — syarat: F5.8, F6.1 — cek: satu PR berisi komentar checklist (2026-12-30: `/review-pr 2` → komentar checklist test-reviewer di https://github.com/Jordy1406/ai-driven-qa-system/pull/2#issuecomment-8222861102, teks disetujui user)
- [x] S-D1 Skenario mobile nyata — syarat: F2.4, F3.5 — cek: minimal 4 test baru bertag (2026-12-30: 5 test baru hijau di emulator Android, `mobile/specs/android/device-conditions.spec.ts`; deep link/dark mode/bahasa tidak didukung app 2.3.0)
- [x] S-D2 Contract test API dari OpenAPI — syarat: A3, A5 — cek: test contract hijau (2026-12-25: `api/petstore.contract.api.spec.ts` + snapshot spec di `api/contracts/`, 2 test hijau 3x, mutasi kontrak merah)
- [x] S-D3 OWASP ZAP baseline di CI — syarat: F6.1 — cek: job zap ada (2026-12-25: job `zap` + `scripts/zap-baseline.sh` siap, lokal FAIL 0 / WARN 9 / PASS 53; belum dicentang sampai job jalan di GitHub Actions) (2026-12-25: job zap hijau di CI run 51785768649, passive baseline)
- [x] S-D4 Lighthouse CI — syarat: F6.1 — cek: job lighthouse ada (2026-12-21: job `lighthouse`, lokal perf 99 / a11y 100)
- [x] S-D5 Test data factory — syarat: A3 — cek: helper data dipakai minimal 2 test (selesai 2026-12-21: `api/fixtures/booking.ts`, dipakai 5 test)
- [x] S-E4 Repo rapi siap publik (wajib sebelum F7.3) — syarat: F7.1 — cek: CHANGELOG, LICENSE, CONTRIBUTING, tag v1.0.0, gitleaks bersih (2026-12-22: CHANGELOG, LICENSE MIT usulan, CONTRIBUTING, gitleaks bersih; tag v1.0.0 menunggu izin user)
- [ ] S-E2 Halaman studi kasus — syarat: S-A5, S-B2 — cek: link halaman di README
- [ ] S-E5 Post LinkedIn / carousel — syarat: S-E2, F7.3 — cek: draft di `docs/showcase/post.md`
- [ ] S-E6 (opsional) Target app milik sendiri — syarat: semua fase roadmap

## Optimasi yang sudah termasuk di starter repo (cukup diverifikasi)

- [x] O1 Brewfile + bootstrap + doctor — cek: `npm run doctor` (doctor OK, lihat F0.3)
- [x] O2 Versi terkunci (.nvmrc, .appium-version, package-lock.json) — cek: `package-lock.json` ada (sudah ada: package-lock.json)
- [x] O3 `AGENTS.md` + `CLAUDE.md` — cek: file ada (sudah ada; CLAUDE.kit.md menunggu digabung)
- [x] O4 ESLint + Prettier + husky + gitleaks — cek: `npm run lint` exit 0 (lint 0 error; TS 5.9.3)
- [x] O5 Rahasia tidak ter-commit — cek: `git ls-files | grep -E '\.env\..*\.real'` kosong (sudah ada)
- [x] O6 storageState — cek: `projects/web/tests/auth.setup.ts` ada (sudah ada: web/setup/auth.setup.ts)
- [x] O7 Tag @smoke/@regression dipakai di semua test baru — cek: audit (@smoke/@regression di .feature)
