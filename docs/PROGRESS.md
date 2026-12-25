# Progress — Sprint Pra-Kelas (16 Des 2026 – 17 Jan 2027)

Acuan: Roadmap AI-Driven QA System (Claude Doc). Kelas: Minggu, 17 Jan 2027, 13.30–16.30 WIB.
Definisi "lancar": `npx playwright test --project=golden` hijau 3x berturut-turut tanpa retry.

## Status backlog

| # | Item | Prio | Timebox | Status |
|---|------|------|---------|--------|
| 1 | Setup Mac, Claude Code, connector Trello & GitHub | P1 | 4 j | 🟡 Mac, Claude Code, gh, k6, Appium + driver siap; GitHub login + repo ✅; sisa: connector Trello |
| 2 | Repo mini, CLAUDE.md, golden set 2 card | P1 | 4 j | ✅ 16 Des — repo + CLAUDE.md v0 + golden set Login & Checkout (script manual sebagai patokan) |
| 3 | Alur AI Web 01 → 04 untuk 2 card | P1 | 10 j | ⬜ |
| 4 | Eksperimen model × harness + log token | P1 | 4 j | ⬜ (template `docs/token-log.md` siap) |
| 5 | Buku error + prompt v2 vs golden set | P1 | 5 j | 🟡 2/10 kasus tercatat di `docs/error-book.md` |
| 6 | 1 skill buatan sendiri | P1 | 2 j | ⬜ |
| 7 | Catatan SDLC/STLC, demo 5 menit, pertanyaan | P1 | 4 j | ⬜ |
| 8 | CI GitHub Actions | P2 | 3 j | ⬜ |
| 9 | k6 smoke QuickPizza | P2 | 2 j | ⬜ (folder `perf/` siap) |
| 10 | Android smoke emulator | P2 | 5 j | ⬜ |
| 11 | iOS smoke simulator | P2 | 5 j | ⬜ |
| 12 | Desktop smoke (Electron) | P3 | 3 j | ⬜ |

## Exit criteria
- [ ] Repo mini jalan dan CI hijau — repo ✅, CI belum
- [ ] 2 card golden set lewat alur 01 → 04
- [ ] Claude terhubung ke Trello dan GitHub
- [ ] Buku error ≥ 10 kasus + tabel token terisi; prompt v2 ≥ v1

## Pertanyaan klarifikasi terbuka (human decision)
- LGN-06: username dengan spasi di awal/akhir — di-trim atau ditolak? Pesannya apa?
- CHK-06: Postal Code berisi huruf — valid atau tidak?
- LGN-02: assertion pakai teks persis "Epic sadface: Username and password do not match any user in this service" — dikonfirmasi?

## Log harian

### 2026-12-16 (Minggu A, hari 1)
- Baca roadmap, pilih folder `~/Documents/AI-Driven QA System`.
- Setup Playwright TS + playwright-bdd + POM. Versi: @playwright/test 1.66.0, playwright-bdd 9.2.1, typescript 7.0.2, Node v22.23.2.
- Golden suite: 11 skenario + 1 setup lulus, 2 skip (@clarification). Hijau 3x berturut-turut tanpa retry (≈3.5–4.5 s), diverifikasi ulang manual.
- Macet: TS 7 menghapus `moduleResolution=node10` → pakai `bundler`. Login test bisa lolos walau storageState bocor → tambah guard step "no active session".
- Commit awal `78e7c3c` di branch `main`, di-push ke repo private https://github.com/Jordy1406/ai-driven-qa-system (gh login sebagai Jordy1406, protokol SSH).
- Next: commit awal → connector Trello & GitHub (item 1) → tulis 2 card di Trello (Minggu B).
- Install tools Minggu A:
  - `gh` 2.107.0 ✅ (login sebagai Jordy1406)
  - k6 2.4.0 ✅
  - Appium 4.1.0 ✅ (latest; roadmap menyebut Appium 3), driver uiautomator2 10.8.6 + xcuitest 13.11.1 ✅
  - Appium Inspector 2024.2.2 sudah terpasang sebelumnya (cask Homebrew di-disable sejak 2026-09-01 → update manual dari GitHub Releases kalau perlu)
  - `appium driver doctor xcuitest`: 0 fix ✅
  - `appium driver doctor uiautomator2`: 0 fix wajib ✅ — `ANDROID_HOME` sudah ditambah ke `~/.zshrc` (backup: `~/.zshrc.bak-20261216`; SDK di `~/Library/Android/sdk`, 6 AVD tersedia)
  - Sisa setup: connector Trello di app Claude, Trello board percobaan.

### 2026-12-16 (malam) — cek kesiapan vs materi kelas
- Bandingkan repo dengan poster kelas → peta di `docs/kurikulum-map.md`.
- Tambah: 5 subagent `.claude/agents/` (01 analyst, 02 automation, 03 runner, 04 bug reporter, debugger),
  skill `/qa-flow`, prompt v1 di `prompts/`, MCP Playwright (`.mcp.json`, pin 0.0.86),
  folder `requirements/`, `docs/test-design/`, `docs/bug-reports/`, CI `.github/workflows/golden.yml` (item 8, belum di-push).
- Golden suite tetap hijau 3x berturut-turut (12 passed, 2 skipped, ≈3.5–4.5 s).
- Belum: kartu di `requirements/`, connector Trello, secret `SAUCE_PASSWORD` di GitHub (opsional, ada fallback), uji `/qa-flow` end-to-end.
- CI (item 8) ✅ hijau di PR #1 via self-hosted runner Mac (gratis; akun GitHub terkunci billing). Repo jadi public. Cadangan `npm run ci:local`.
- Next (17 Des): tes MCP Playwright → #9 k6 (threshold dari QA, atau ukur saja) → #10 Android → #11 iOS → #12 Desktop,
  masing-masing branch + PR + CI hijau. Lalu `/qa-flow` dengan 2 kartu dari QA. Tetap manual: Trello, skill sendiri, catatan SDLC/STLC, merge PR #1.

### 2026-12-20 — pasang kit roadmap (ai-testing-framework, mode B) + /cek-kode
- Kit dipasang di branch `chore/install-kit` tanpa menimpa file (bentrok → `CLAUDE.kit.md`, `.mcp.kit.json`, `docs/PROGRESS.kit.md`; `settings.json` kit → `.claude/settings.kit.json`, belum aktif).
- C0 (/cek-kode): `docs/SCAN.md` + `docs/GAP.md` ditulis; smoke 3 passed. Dicentang: F0.1, F0.2, F0.6, F1.1, O2, O3, O5, O6. TANYA dijawab ("ikut rekomendasi"): CLAUDE.kit.md digabung, tag @smoke/@regression, alias npm, kit dipindah ke ~/Projects. C0 + O7 ✅ (smoke 3 passed, web 12 passed/2 skip).
- 2026-12-20 F0.3 ✅ brew: allure 2.46.2, gitleaks 8.30.1, maestro 2.14.0 (tap resmi, bukan curl|bash); Node 24.24.0 (nvm default) + Appium 4.1.0 (versi sama) + driver mac2 5.4.0; driver lama tidak di-update. Golden di Node 24 hijau 3x (12 passed/2 skip). CI pakai `.nvmrc`.
- 2026-12-20 F0.4 ✅ AVD `Pixel_3a_API_34_extension_level_7_arm64-v8a` (pengganti Pixel_8, hemat disk 28 GB).
- 2026-12-20 F0.5 + O4 ✅ ESLint 10 + typescript-eslint + eslint-plugin-playwright (Given/When/Then dianggap blok test), Prettier, husky + lint-staged, gitleaks di pre-commit. Riwayat 14 commit discan gitleaks: no leaks. TypeScript 7.0.2 → **5.9.3** karena typescript-eslint menolak TS 7 ("does not support TS 7.0"). `npm run lint` 0 error/2 warning, golden hijau 3x. `.md` dan `traceability.yaml` tidak diformat Prettier (jaga tabel).
- 2026-12-20 F0.7 ✅ `.mcp.json`: playwright@0.0.86 + mobile-mcp@1.0.21 (di-pin, kit pakai @latest). Tes MCP: SauceDemo → `data-test` username, password, login-button (cocok dengan LoginPage). mobile-mcp perlu di-approve lewat `/mcp` di sesi berikutnya.
- 2026-12-20 F1.2 ✅ `data-test` diverifikasi lewat Playwright MCP (cart, overview, complete, sort, menu). CartPage: removeItem/continueShopping; CheckoutOverviewPage: summary() {subtotal,tax,total}; CheckoutCompletePage baru; InventoryPage: sortBy/productNames/productPrices; BasePage: logout(). Tanpa method expect* baru (konvensi repo: assertion di Then). typecheck + lint lolos, golden 12 passed.
- 2026-12-20 F1.3 ✅ +6 skenario: CHK-07 checkout sampai konfirmasi (@smoke), CHK-08 total = item total + pajak, CRT-01 hapus item, SRT-01/02 sort, LGO-01 logout (@no-auth). Uji mutasi: sort dimatikan → SRT-01/02 merah; total tanpa pajak → CHK-08 merah (29.99 vs 32.39). Suite penuh `--repeat-each=3`: 52 passed / 6 skipped. traceability.yaml +3 kartu (status draf AI, review QA).
- 2026-12-20 F1.4 ✅ `/testcase` checkout-story → 12 TC + 4 pertanyaan (`docs/examples/checkout-story/testcases.md`); `/tocode` TC-11 → CHK-09 "Cancel keeps the cart contents". Checklist AGENTS.md 6/6; simulasi bug: CHK-09 merah, **CHK-05 lama tetap hijau (assertion lemah)**. `docs/examples/web-ai-test.md`, 3 entri `docs/ai-pitfalls.md`, 2 aturan baru di AGENTS.md. S-B1 dimulai: `docs/ai-metrics.md` (3 baris).

### 2026-12-20 — Minggu 2 (latihan materi kelas)
- A1 ✅ kode k6 kit → `perf/` (config, lib, tests, data). `npm run test:api` (smoke 1 VU 30 s ke Restful Booker): p95 341 ms < 800 (threshold dari ROADMAP/kit, bukan karangan AI), http_req_failed 0% (0/51), checks 85/85.
- A2 ✅ `api/booking.api.spec.ts` + project Playwright `api` (baseURL Restful Booker, `API_BASE_URL` bisa diganti) + zod 3.25.76. `npm run test:api:func`: 2 passed.
- F5.7 ✅ drill locator `checkout` → `checkout-btn` di branch sementara: CHK-01 merah 3/3 → skill triage: kategori Locator (bukti error + error-context + MCP) → perbaikan 1 baris → 4 passed. `docs/examples/triage.md`; branch `drill/triage` dihapus.
- F5.3 ✅ `docs/notes/ai-stlc.md`: 6 tahap STLC × bantuan AI/command/keputusan manusia/risiko, paragraf shift-left, contoh nyata dari repo. Draf — user menulis ulang dengan bahasa sendiri.
- F5.8 🟡 `plugins/qa-kit/` dibuat sesuai dokumentasi plugin terbaru: skill triage, subagent `test-reviewer` (read-only), hook PostToolUse format + PreToolUse penjaga rahasia (diuji 7/7 kasus via stdin), MCP playwright. `docs/notes/plugin.md`. Menunggu user: `claude --plugin-dir ./plugins/qa-kit` + coba 1 plugin marketplace.
- A3 ✅ CRUD Restful Booker: Playwright 6 passed (PUT/PATCH/DELETE dengan token + PUT tanpa token 403), mutasi PATCH → merah. k6 smoke: 10/10 check, 0% gagal; p95 run1 1.2s ✗ / run2 787ms ✓ (mepet batas 800, server publik, threshold tidak diubah — keputusan user). Data di `test-data/api.ts`.
- A4 ✅ `K6_WEB_DASHBOARD_EXPORT=perf/reports/smoke.html npm run test:api` → smoke.html 169 KB; run ke-3: 90/90 check, 0% gagal, p95 388ms. HTML tidak di-commit (`perf/reports/.gitignore`), buka lokal di browser.
- A5 ✅ `/k6` dari potongan spec Petstore (2 path) → `perf/tests/petstore.test.js` (smoke saja, profil lain ditolak). Run1 p95 858ms ✗ / run2 313ms ✓, check 100%; mutasi filter status → merah. Review di `docs/examples/k6-openapi.md`; baris S-B1 ke-4 di `docs/ai-metrics.md`.
- F5.2 ✅ audit DONE: 3 catatan di `docs/ai-pitfalls.md`, 2 aturan baru di AGENTS.md (SPA wait, uji mutasi). Tetap diisi kalau ada kejadian baru.
- S-A3 ✅ latihan demo di branch `demo/self-healing` (dihapus): locator `checkout`→`checkout-button` → CHK-01 merah 19 dtk, bukti error-context (tombol masih ada) → kategori Locator → diff balik → 2 passed ×3. Naskah + diff asli di `docs/showcase/demo-self-healing.md`. Ingat: ubah Status S-A3 di spreadsheet.
- F1.5 ✅ VIS-01 (`web/features/visual.feature`) baseline halaman produk `web/__screenshots__/visual.feature.spec.js/products-page-golden-darwin.png`; run ulang 2 passed; mutasi warna harga → 1036 piksel beda, merah. Config: `grepInvert` @visual kecuali `VISUAL=1` + `snapshotPathTemplate` (keluar dari .features-gen yang di-gitignore). Suite normal tetap 19 passed / 2 skipped.
- Keputusan threshold k6 (user, 2026-12-20, PLAYBOOK A1): server publik p95 < 1500 ms. `npm run test:api` pakai `-e P95=1500` (Restful Booker: p95 336 ms ✓, 110/110 check); default `petstore.test.js` = 1500 (p95 627 ms ✓, 90/90). `booking.test.js` tetap default 800 untuk server sendiri/staging.
- Persiapan F2 (belum dicentang): kode native kit disalin ke `mobile/` (WebdriverIO 10 + Appium, screen object, spec shared, config mac) + `mobile/maestro/flows/smoke_catalog.yaml` + `apps/README.md`. AVD = `Pixel_3a_API_34_extension_level_7_arm64-v8a` (emulator Android Studio, keputusan user 2026-12-21), iOS sim = iPhone 16 Pro / 18.4. `npm install` + `tsc` di mobile/ OK, lint root 0 error. `.env.*.real` dan file app di-ignore lewat `mobile/.gitignore` & `apps/.gitignore`. Menunggu F2.1 (APK).
- S-D5 ✅ fixture `bookingId` + `token` di `api/fixtures/booking.ts`: booking dibuat via API sebelum test, dihapus sesudahnya (201/405). Dipakai 5 test di `api/booking.api.spec.ts`; `--repeat-each=3` → 18 passed; mutasi token teardown → "cleanup booking gagal: 403" merah. Ingat: ubah Status S-D5 di spreadsheet.
- F3.6 🟡 draf 8 pertanyaan mentor di `docs/notes/pertanyaan-kelas.md` (dari kejadian nyata: SPA snapshot, CHK-05, opsi ESLint, threshold k6, @clarification). Dicentang setelah user mengedit + menambah pertanyaan mobile.
- F6.1 ✅ CI job `api-func` + `api-k6` (smoke, P95=1500) ditambah ke `.github/workflows/golden.yml`. Run pertama macet di setup-node: restore cache npm 621 MB berhenti di 15% (Environment) → `cache: npm` dihapus (runner self-hosted sudah punya ~/.npm). Run ulang: golden 32s, api-func 29s, api-k6 42s, semua hijau (run 50814811025).
- S-D2 🟡 contract test Petstore vs snapshot OpenAPI (ajv 8) di branch lokal `wip/s-d2-contract`. Validator terbukti offline (3 mutasi ditolak), tapi run live gagal: Petstore 500 di semua endpoint (Environment, bukan test). Coba lagi saat server pulih, lalu merge ke chore/install-kit.
- F0.8 ✅ bagian 3 `docs/notes/ai-basics.md` diisi angka asli dari log usage sesi (awal 36.175, puncak 364.572, sesudah compact 67.600, total output 594.711). `/usage` kuota paket tetap _isi user_.
- F5.4 ✅ `docs/notes/lab-token.md`: compact −81%, biaya per aksi (Drive spreadsheet utuh +13,1k vs baca 1 bagian +1,3k; ToolSearch 8 skema ±11,4k), 5 kesimpulan. Catatan jujur: bukan A/B identik.
- F2.1 ✅ APK My Demo App Android release 2.3.0 (`mda-2.3.0-27.apk`, 17 MB, sha256 bd3a3d6f…91ec8) diunduh Claude dengan izin user lewat `gh release download` dari repo resmi saucelabs → `apps/android/mydemoapp.apk` (tidak di-commit, di-ignore `apps/.gitignore`).
- F5.1 ✅ `/alur-ai` checkout lengkap: Q1–Q4 dijawab (delegasi user, dasar observasi aplikasi), CHK-06 bukan @clarification lagi, CHK-10 `@fail` (bug nyata: First Name spasi diterima), CHK-11 total 2 barang. Golden 3x: 64 passed / 3 skipped. Mutasi CHK-11 & CHK-06 merah. `docs/examples/checkout-story/` berisi testcases, review, run, bugreport.
- S-B1 ✅ `docs/ai-metrics.md` 5 baris, 5/5 lolos review pertama. Token per baris: lihat `docs/notes/lab-token.md`. Tetap dicatat; rekap 9 Jan. Ingat: ubah Status S-B1 di spreadsheet.
- S-E1 ✅ README etalase: diagram mermaid (requirement → AI draf → runner → triase/bug, QA merge), tabel angka per lapisan, tabel metrik AI dari S-B1, jalankan 3 perintah, bagian "Cara dibangun" (jujur dibantu Claude Code). GIF `docs/showcase/demo.gif` menunggu user (setelah S-A1). Ingat: ubah Status S-E1 di spreadsheet.
- F7.1 ✅ badge CI (`golden.yml`, nama workflow repo ini — bukan `tests.yml` kit) di baris pertama README + tabel "Versi teruji" (Node 24.24.0, Playwright 1.66.0, k6 2.4.0, Appium 4.1.0 + driver, Maestro 2.14.0, Xcode 27.0).
- F3.1 ✅ build simulator My Demo App iOS 2.4.0 (`gh release download` saucelabs/my-demo-app-ios, aset `SauceLabs-Demo-App.Simulator.zip`) → `apps/ios/MyDemoApp.app` (bundle `com.saucelabs.mydemo.app.ios`, arm64+x86_64; di-ignore `apps/.gitignore`). Diunduh Claude atas izin user 2026-12-21. F3.2 menunggu agent Android selesai (RAM 8 GB).
- S-B3 ✅ Allure: `allure-playwright` 3.16.0 di `playwright.config.ts` (environmentInfo + 6 kategori: Locator, Environment, Data, Timing, Bug aplikasi, Test rusak), `scripts/allure-report.sh` (pulihkan history → Trend; `ALLURE_HISTORY_DIR` di CI). Bukti lokal: run 2 dengan locator dirusak → kategori Locator 1 broken; Trend 2 titik; Environment 5 baris. CI golden menjalankan step "Allure report". Ingat: ubah Status S-B3 di spreadsheet.
- S-D4 ✅ Lighthouse CI: `lighthouserc.cjs` (halaman login SauceDemo, 1 run, preset desktop, Chromium Playwright) + job `lighthouse` di CI. Budget performa ≥ 0.7, aksesibilitas ≥ 0.9 = angka contoh PLAYBOOK, bukan SLA. Lokal: performa 0.99, aksesibilitas 1.0, best-practices 0.96, SEO 0.63. Mutasi budget 1.0 → gagal (found 0.99). Ingat: ubah Status S-D4 di spreadsheet.
- F2.2 ✅ locator Android My Demo App 2.3.0 diverifikasi di emulator (page source Appium + `uiautomator dump`): `~Product Title`/`~Product Price`/`~Product Image`, badge `id/cartTV`. `TODO(Fase 2/3)` di `mobile/screens/CatalogScreen.ts` = 0; cabang iOS ditandai `TODO(Fase 3)` dan helper `pick()` gagal jelas kalau locator iOS belum ada. Temuan: WDIO strict selector → produk pertama pakai `$$()[0]`, bukan XPath index.
- F2.3 ✅ script `test:android` / `test:android:real` ditambah ke root `package.json`. `UDID=emulator-5554 npm run test:android` → 2/2 lulus, exit 0 (spec katalog: tampil + badge keranjang = 1). Uji mutasi: expected badge '2' → merah (Expected "2", Received "1"), dikembalikan → hijau.
- F2.4 ✅ 8 test native di `mobile/specs/shared` (katalog 2, detail 1, keranjang 1, login 3, checkout 1) + screen object `ProductScreen`, `MenuScreen`, `LoginScreen`, `CartScreen`, `CheckoutScreen`; data di `mobile/test-data/` (akun demo dibaca dari layar Login app). `npm run test:android` hijau 3x berturut (8/8, exit 0). Uji mutasi: 6 test baru semua merah saat expected dirusak. Run pertama sempat flaky (UiAutomator2 timeout "root AccessibilityNodeInfo" setelah restart app, triase: Timing) → login spec dibuat tanpa restart app, lalu 3x hijau. Klarifikasi: app 2.3.0 MENERIMA password salah & username tak terdaftar (langsung masuk) → skenario "password salah → error" belum dibuat, diganti user terkunci + password kosong (perlu jawaban QA/mentor).
- F2.5 ✅ 3 flow Maestro di `mobile/maestro/flows` (`smoke_catalog` diperbaiki, `add_to_cart`, `login` baru). `maestro --device emulator-5554 test -e APP_ID=com.saucelabs.mydemoapp.android mobile/maestro/flows` → 3/3 Flows Passed (55 dtk; run ulang 1m53s). Uji mutasi: 3 expected dirusak → 3/3 Flows Failed, dikembalikan → hijau. Perbandingan 3 kalimat di `docs/notes/maestro-vs-appium.md` (draf, user boleh edit).
- Verifikasi Fase 2 (sesi utama, 2026-12-21): `npm run test:android` TANPA `UDID` (Appium menyalakan AVD sendiri, jalur yang belum dites agent) → 8 passing, 5/5 spec file, exit 0, 3m40s. Catatan: session pertama gagal "SplashActivity never started" saat cold boot, lalu lolos di retry otomatis (`connectionRetryCount: 1`) — kandidat flaky saat demo: nyalakan emulator dulu sebelum demo. Emulator mati setelah run. Temuan untuk QA: login password salah DITERIMA di My Demo App Android 2.3.0 (lihat komentar `mobile/specs/shared/login.spec.ts`), keputusan bug/tidak menunggu user.
- CI run 50828469751 (2026-12-21): golden 45s (+ step Allure, history tersimpan di runner `_work/allure-history/golden`), api-func 27s, api-k6 45s, lighthouse 30s — semua hijau.
- F3.2 + F3.5 ✅ (2026-12-22, simulator iPhone 16 Pro iOS 18.4, My Demo App iOS 2.4.0): script `test:ios` / `test:ios:sim` di package.json; cabang iOS terisi di screen object (Catalog, Product, Cart, Login, Menu, sebagian Checkout), `TODO(Fase 3)` habis. `npm run test:ios:sim` exit 0 sebanyak 3x berturut (6/6 spec file, ~1m12s). Uji mutasi: expected cart `'1 Items'` -> `'2 Items'` merah di iOS, dikembalikan. `tsc --noEmit` 0, `npm run lint` 0 error. Dilewati di simulator (Environment): checkout (keyboard software simulator Xcode 27 headless tidak bisa ditutup, menutupi form), login user-terkunci (iOS 2.4.0 tidak punya user terkunci), login password-kosong (butuh keyboard + teks dialog belum teramati). Perbedaan iOS: harga katalog tidak terbaca (id menimpa teks) -> cart.spec ambil harga dari layar detail (normalisasi spasi), product.spec iOS hanya cek format harga; error login = dialog alert; username demo `bob@example.com`. Pertanyaan: (1) apakah harga katalog iOS yang tak terbaca itu bug aksesibilitas app (QA)? (2) user terkunci di iOS ada? (3) teks dialog password kosong iOS. Todo F3.4 (iPhone asli): lengkapi layar pembayaran/review/selesai iOS + checkout.
- Verifikasi sesi utama (2026-12-22): `npm run test:ios:sim` sekali lagi → exit 0, 6/6 spec file, 6 passing / 3 skipped, 2m15s; simulator dimatikan. F3.5 dibuka lagi ke `[ ]` (Bukti PLAYBOOK = dua run hijau termasuk iPhone asli; checkout iOS belum teramati). Catatan review: di iOS, test product.spec berjudul "harga sama dengan di katalog" hanya mengecek format harga — judul/assertion perlu ditinjau QA. iPhone asli: WDA + app ter-install & ter-sign (Personal Team, profil s.d. 2026-12-29) tapi iPhone menolak membuka app "profile not trusted" (verifikasi developer butuh koneksi ke Apple gagal) → F3.4 diparkir.
- iOS lanjutan ✅ (2026-12-22): product.spec dipisah per platform (Android bandingkan harga katalog; iOS cek nama + format harga, uji mutasi regex merah lalu kembali); draf bug `docs/bug-reports/ios-catalog-price-a11y.md` (menunggu QA); 3 flow Maestro iOS di `mobile/maestro/flows/ios` hijau 3/3 ×3 run (±30 dtk) + mutasi '2 Items' merah; percobaan Maestro checkout: hideKeyboard bisa mengisi form tapi keyboard angka Zip tanpa Return masih menutup 'To Payment' (belum tuntas, lihat ai-pitfalls); catatan iOS di maestro-vs-appium.md (draf). `test:ios:sim` exit 0 (6/6 file), tsc 0, lint 0 error.
- Verifikasi sesi utama (2026-12-22): setelah 3b17d4b → `npm run test:ios:sim` exit 0 (6/6 spec, 1m57s) dan Maestro iOS 3/3 flow passed (34s) di simulator iPhone 16 Pro; simulator dimatikan.
- 2026-12-22 S-A1: npm run demo (web smoke + api func + k6 smoke + android) hijau 2x, ~41 s; hasil Allure digabung; bukti docs/showcase/demo-satu-perintah.md
- 2026-12-22 F6.4: latihan debug lokal (locator checkout dirusak di branch drill/f6-4, ditelusur dari error + error-context, diperbaiki, 2 passed); catatan docs/examples/debug-drill.md
- 2026-12-22 S-E4: CHANGELOG, LICENSE (MIT, usulan - user konfirmasi), CONTRIBUTING; gitleaks detect --redact 62 commit bersih; tag v1.0.0 belum dibuat (butuh izin); catatan: docs/MATERI-KELAS.md & docs/notes/pertanyaan-kelas.md = materi kelas, user putuskan tetap/dikeluarkan sebelum publik
- 2026-12-22 S-C1: evals/prompt01 (3 story, kunci, score.mjs 8 cek, results.md); checkout nyata 8/8, 2 fixture 8/8, fixture buruk 2/8 (harus gagal); mutasi: hapus baris negatif -> 6/8. Belum: perbaikan prompt (butuh run model nyata)
- 2026-12-22 S-B4: scripts/k6-trend.mjs (history p95/avg/error -> k6-trend.md + .html SVG), job api-k6 pakai --summary-export + history di runner + artifact k6-trend; bukti lokal 2 run k6 smoke: p95 501.1 ms lalu 365.5 ms (threshold 1500). Belum: 3 run di CI, integrasi dashboard S-B2
- 2026-12-23 koreksi: catatan S-A1 dipindah ke docs/showcase/demo-satu-perintah.md. File docs/showcase/demo-alur-ai.md khusus naskah S-A2 (gerbang F5.5 + F5.6 belum terpenuhi) — sebelumnya audit salah membaca S-A2 sebagai DONE.
- 2026-12-23 CI run 51183732215: 4 job hijau (golden 43s, api-func, api-k6, lighthouse 31s). S-B4 terverifikasi di CI: history k6 di runner `_work/k6-history/k6-history.json` 3 titik (p95 326 / 317 / 340 ms, error 0%, smoke, threshold 1500). Upload artifact `k6-trend` gagal "Artifact storage quota has been hit" (akun billing-locked; step continue-on-error, job tetap hijau) → tren dibaca dari history runner.
- 2026-12-23 CI run 51185682678: api-k6 sempat MERAH (p95 11,16 s; 20/20 check lolos, median 237 ms, 1 request 31 s; bersamaan network timeout di Mac) → triase Environment, rerun job hijau (p95 343 ms). Tren k6 menangkap lonjakan ini (326/317/340/11160/343 ms) — bahan demo S-B4.
- 2026-12-25 S-D2: contract test Petstore vs snapshot OpenAPI (ajv 8), masuk project `api`; suite api 8 passed 3x; mutasi kontrak (name integer, required fiktif, id string) masing-masing 2 failed. Catatan: Petstore server publik, 500 di sana akan memerahkan job api-func (kategori Environment)
- 2026-12-25 S-D3 (parsial): job CI `zap` + scripts/zap-baseline.sh (spider 1 menit + passive scan SauceDemo, image di-pin digest, WARN tidak memerahkan); lokal FAIL 0 / WARN 9 / PASS 53; mutasi aturan FAIL -> exit 1, target mati -> exit 3; catatan docs/notes/zap.md. Belum: job jalan di CI (menunggu push)
- 2026-12-25 F4.1 + F4.2 ✅ (sesi utama): izin Mac2 sudah cukup tanpa sudo (sesi Calculator jalan; automationmodetool masih disabled, tidak memblokir). Bug locator lama: predicate `elementType == 12` (bukan Button=9) → diganti accessibility id `~Two`, `~Add`, `~Equals` dst; tombol AC berubah identifier jadi `Clear` setelah ada input → predicate `identifier IN {"AllClear","Clear"}`; hasil dibaca dari StaticText di `~StandardInputView` (karakter U+200E dibuang). 3 test (2+3=5, 6×7=42, AC→0) hijau 2x (~19 s), `npm run test:mac` exit 0; mutasi 42→43 merah lalu dikembalikan. Script baru `test:mac`. Juga: perbaikan `~/.zshrc` baris 7 (`PATH = ...` → `export PATH="/usr/local/bin:$PATH"`, backup `~/.zshrc.bak-2026-12-25`).
- 2026-12-25 F7.2 (persiapan): publish Allure ke branch gh-pages (job `pages`, hanya push main, tanpa artifact); diuji ke bare repo lokal 2x (trend 2 titik). Belum dicentang: butuh merge ke main + user mengaktifkan Pages
- 2026-12-25 Environment: golden lokal sempat 2 failed `bddTestData not found` (checkout-story) karena cache transform Playwright basi di $TMPDIR; `npx playwright clear-cache` -> 22 passed, 1 skipped (2x)
- 2026-12-25 F4.3 ✅ (sesi utama): `specs/mac/textedit.spec.ts` + `screens/TextEditScreen.ts` (buka TextEdit, tutup semua dokumen tanpa simpan, Cmd+N, ketik teks sintetis, cek isi utuh, tutup tanpa simpan, quit). Total 4 test mac, `npm run test:mac` hijau 2x (~30 s). Mutasi expected teks + "x" merah lalu dikembalikan. Pelajaran: modifier Cmd XCUITest = `1 << 4` (bukan NSEvent `1 << 20`, yang membuat huruf "n" terketik); Mac2 tidak mengenal atribut `hasKeyboardFocus`; TextEdit bisa membuka dokumen kosong sendiri saat launch → `~First Text View` cocok 2 elemen (strict mode).
- 2026-12-25 CI run 51785768649 (sesi utama): 5 job hijau — golden, api-func (termasuk contract Petstore S-D2), api-k6, lighthouse, zap (baru); job `pages` skipped (hanya push ke main). S-D3 dicentang: ZAP baseline pasif di CI FAIL-NEW 0, WARN antara lain Cross-Domain Misconfiguration [10098], Modern Web Application [10109], SRI Attribute Missing [90003] — memilih aturan yang jadi FAIL = keputusan QA (`security/zap-rules.tsv`).
- 2026-12-25 S-D3 (gerbang FAIL): security/zap-rules.tsv 8 aturan FAIL dari daftar PASS (USULAN, menunggu persetujuan QA); sampel gagal 90003 -> FAIL-NEW 1 exit 1; final FAIL 0 / WARN 10 / PASS 52 exit 0; file rules hilang -> exit 3
- 2026-12-25 S-D2 (stabilitas): GET Petstore retry maks 3x hanya untuk 5xx/koneksi gagal (api/get-with-retry.ts), project + job CI `api-contract` terpisah (tetap blocking); api 6 + contract 2 passed 3x; mutasi: 500 -> 3 percobaan lalu "Environment: Petstore 5xx", 404 tanpa retry, 503x2 lalu 200 -> hijau, schema name integer -> 2 failed. Job baru belum jalan di CI
- 2026-12-25 F7.2 (lokal OK, belum dicentang): `npm run report:pages:local` (scripts/pages-local.sh) membangun situs gh-pages ke reports/pages-local/site dan menyajikannya di 127.0.0.1; /allure/index.html 200, trend 7 titik (golden 22 passed 2x). Pages asli masih menunggu
- 2026-12-25 CI run 51787524830 (sesi utama): 6 job hijau — golden, api-func, api-contract (baru, Petstore + retry 5xx), api-k6, lighthouse, zap (gerbang FAIL 8 aturan usulan aktif); pages skipped (hanya push ke main).
