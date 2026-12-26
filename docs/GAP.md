# GAP — kode user vs roadmap kit

Dibuat: 2026-12-20 oleh `/cek-kode` (Claude). Sumber: `docs/SCAN.md`, `bash scripts/audit.sh`, run `npm run smoke`.
Catatan: entri SCAN di bawah `ai-testing-framework/` adalah **kode contoh kit** (hasil extract zip di dalam repo, di-exclude lokal lewat `.git/info/exclude`), bukan kode user.

## Ringkasan
Repo user = Playwright + TypeScript + POM + **BDD (playwright-bdd/Gherkin)** untuk SauceDemo, dengan golden set 2 kartu
(Login LGN-01..07, Checkout CHK-01..06): 12 lulus, 2 skip `@clarification`, smoke hijau (3 passed, 6.0 s, 2026-12-20).
Sudah ada 8 guardrail di `CLAUDE.md`, 5 subagent + skill `/qa-flow`, prompt v1, Playwright MCP (pin 0.0.86), CI di self-hosted runner Mac.
Belum ada sama sekali: kode API (Playwright API + k6), native (WebdriverIO/Appium), Maestro, ESLint/Prettier/husky, Allure.
Keputusan utama: **pertahankan struktur & tool user** (BDD tetap), ambil kode contoh kit hanya untuk area yang belum ada, ditaruh di folder placeholder user.

## Peta tool
| Peran | Di roadmap | Di kode user | Keputusan |
| --- | --- | --- | --- |
| Web | Playwright TS (`projects/web`, spec biasa) | Playwright TS + playwright-bdd (Gherkin) | Pertahankan BDD user |
| Android / iOS | WebdriverIO + Appium 3/4 | — (Appium 4.1 + driver terpasang, belum ada kode) | Pakai kit (TANYA T2) |
| Desktop | Appium Mac2 (Calculator) | — (`desktop/` placeholder) | Pakai kit (TANYA T2) |
| API fungsional | Playwright + zod (`tests/api`) | — (`api/` placeholder) | Pakai kit (TANYA T2) |
| API performa | k6 (`projects/api`) | — (`perf/` placeholder, k6 2.4 terpasang) | Pakai kit (TANYA T2) |
| Mobile cepat | Maestro | — (belum terpasang) | Pakai kit saat F2.5 |
| Report | Allure | Playwright HTML report | Pertahankan HTML; Allure ditambah saat native/S-A1 butuh |
| CI | `.github/workflows/tests.yml` (GitHub-hosted) | `golden.yml` di self-hosted Mac (akun GitHub terkunci billing) | Pertahankan `golden.yml`, job baru ditambah di sana |
| Lint | ESLint + Prettier + husky + gitleaks | — (hanya `tsc --noEmit`) | Tambah saat F0.5/O4 (TANYA T9) |
| AI rules | `CLAUDE.md` kit + `AGENTS.md` | `CLAUDE.md` user (8 guardrail) + `AGENTS.md` kit | Gabung, guardrail user prioritas (TANYA T4) |
| Alur AI | `/alur-ai`, `/testcase`, `/tocode`, `/bugreport`, `prompts/01..04` | `/qa-flow` + 5 subagent, `prompts/0x-*.v1.md` | Dua-duanya dipertahankan (TANYA T7) |
| MCP | playwright@latest + mobile-mcp@latest | playwright@0.0.86 (pin) | Tambah mobile-mcp versi di-pin (TANYA T5) |

## Peta path
| Di roadmap/PLAYBOOK | Path sebenarnya di repo ini |
| --- | --- |
| `projects/web/` (config) | root: `playwright.config.ts`, `tsconfig.json` |
| `projects/web/pages/` | `web/pages/` |
| `projects/web/tests/*.spec.ts` | `web/features/*.feature` + `web/steps/*.steps.ts` (spec ter-generate di `.features-gen/`) |
| `projects/web/tests/auth.setup.ts` | `web/setup/auth.setup.ts` |
| `projects/web/tests/api/` | `api/` (project Playwright `api`) |
| `projects/api/` (k6) | `perf/` (`npm run test:api`) |
| `projects/native/` | `mobile/` (usulan, T2; config mac ikut di sini) |
| `maestro/flows/` | `mobile/maestro/flows/` (usulan) |
| `apps/` | `apps/` (baru, tidak di-commit) |
| `npm run test:web` | `npm run test:golden` |
| `npm run test:web:smoke` | `npm run smoke` (grep `@LGN-01\|@CHK-01`) |
| `npm run setup` / `doctor` / `devices` | `bash scripts/bootstrap.sh` / `doctor.sh` / `devices.sh` (atau tambah script npm, T8) |
| `npm run report` | `npm run report` (Playwright HTML) |
| `.github/workflows/tests.yml` | `.github/workflows/golden.yml` |
| `docs/ai-pitfalls.md` | `docs/ai-pitfalls.md` (kesalahan AI) + `docs/error-book.md` user (semua error, 6 kategori) |
| `docs/examples/web-ai-test.md` | sama |
| `docs/notes/*` | sama (`docs/kurikulum-map.md` user dipakai sebagai referensi tambahan) |
| tag `@smoke` / `@regression` | tag `@LGN-xx` / `@CHK-xx` + `@positive/@negative/@edge` (T6) |

## Status per item roadmap
| ID | Status | Bukti | Yang kurang |
| --- | --- | --- | --- |
| C0 | SEBAGIAN | file ini | jawaban TANYA |
| F0.1 | ADA | Homebrew 7.0.21 | — |
| F0.2 | ADA | Xcode 27.0, runtime iOS 17.4 + 18.4 | — |
| F0.3 | SEBAGIAN | node 22, appium 4.1 + driver, k6 2.4, Playwright chromium | allure, maestro; Node 24 di `.nvmrc` (T3) |
| F0.4 | SEBAGIAN | 6 AVD, mis. `Pixel_3a_API_34_extension_level_7_arm64-v8a` | belum ada `Pixel_8` (T1) |
| F0.5 | SEBAGIAN | git + 13 commit | husky belum |
| F0.6 | ADA | origin `Jordy1406/ai-driven-qa-system` | — |
| F0.7 | SEBAGIAN | Playwright MCP aktif di sesi Claude | mobile-mcp |
| F0.8 | BELUM | — | `docs/notes/ai-basics.md` (angka `/context` & `/usage` dari user) |
| F1.1 | ADA | `npm run smoke` 3 passed; golden 12 passed/2 skip (CI PR #1 pass 2026-12-16) | — |
| F1.2 | SEBAGIAN | `web/pages/CartPage.ts`, `CheckoutInfoPage.ts`, `CheckoutOverviewPage.ts` | halaman checkout complete |
| F1.3 | SEBAGIAN | 14 skenario (login 7, checkout-info 6) | keranjang, checkout sampai selesai, sort, logout |
| F1.4 | SEBAGIAN | agent `qa-automation-engineer` + Playwright MCP siap | belum pernah dipakai; `docs/examples/web-ai-test.md` |
| F1.5 | BELUM | — | baseline visual (jadwal setelah kelas) |
| A1 | BELUM | — | kode k6 (T2) |
| A2 | BELUM | — | kode API fungsional (T2) |
| A3–A5 | BELUM | — | — |
| F2.1 | BELUM | — | [MANUAL] APK |
| F2.2–F2.5 | BELUM | (audit "DONE" F2.2 = salah baca, file belum ada) | kode native (T2), Maestro |
| F2.6 | TIDAK RELEVAN? | — | tergantung HP Android asli (T1) |
| F3.1–F3.5 | BELUM | Xcode + simulator iPhone 15 siap | [MANUAL] build `.app`; iPhone asli (T1) |
| F3.6 | BELUM | `docs/kurikulum-map.md` punya bagian pertanyaan (kosong) | `docs/notes/pertanyaan-kelas.md` |
| F4.1–F4.3 | BELUM | — | — |
| F5.1 | SEBAGIAN | `/qa-flow` + agent 01→04 | belum pernah dijalankan end-to-end |
| F5.2 | SEBAGIAN | `docs/error-book.md` 3 entri (1 kesalahan AI: salah arah debug CI) | ≥ 3 kesalahan AI + aturan baru di `AGENTS.md` |
| F5.3 | BELUM | — | `docs/notes/ai-stlc.md` |
| F5.4 | SEBAGIAN | `docs/token-log.md` (template, angka kosong) | `docs/notes/lab-token.md` |
| F5.5 | BELUM | `gh` CLI login (bukan MCP) | [MANUAL] token + `claude mcp add` |
| F5.6 | BELUM | — | — |
| F5.7 | SEBAGIAN | skill `test-failure-triage` + agent `qa-debugger` | dipakai di 1 test gagal |
| F5.8 | BELUM | 5 subagent + 2 skill sebagai bahan | `plugins/qa-kit` |
| F6.1 | SEBAGIAN | `golden.yml` pass di PR #1 (self-hosted) | job api-func, api-k6; runner sekarang offline |
| F6.2–F6.4 | BELUM | — | — |
| F7.1–F7.2 | BELUM | — | — |
| F7.3 | SEBAGIAN | repo sudah **publik** sejak 2026-12-16 (syarat CI gratis) | gitleaks belum pernah dijalankan |
| O1 | SEBAGIAN | Brewfile/scripts kit terpasang | `doctor` belum dijalankan |
| O2 | ADA | `package-lock.json` | — |
| O3 | ADA | `CLAUDE.md` + `AGENTS.md` | penggabungan CLAUDE.kit.md (T4) |
| O4 | BELUM | — | ESLint/Prettier/husky/gitleaks |
| O5 | ADA | tidak ada `.env.*.real` ter-commit | — |
| O6 | ADA | `web/setup/auth.setup.ts` | — |
| O7 | SEBAGIAN | semua skenario bertag ID | tag `@smoke/@regression` (T6) |

## Temuan kualitas
1. Repo sudah publik tanpa scan `gitleaks` (riwayat dicek manual 2026-12-16: hanya password demo publik `secret_sauce`). Jalankan gitleaks saat O4.
2. Runner self-hosted offline → CI PR #1 akan menunggu sampai runner hidup (`./svc.sh install` belum disetujui user).
3. Dua klarifikasi terbuka sejak 16 Des: LGN-06 (spasi username), CHK-06 (postal code huruf).
4. `CLAUDE.kit.md` belum digabung → aturan `/eksekusi` kit belum otomatis terbaca tiap sesi.
5. `.mcp.kit.json` memakai `@latest` (tidak deterministik); repo user mem-pin versi.
6. Dua set prompt dengan nomor sama (`prompts/01-requirement-to-testcase.md` vs `prompts/01-analyze-requirement.v1.md`) → rawan tertukar.
7. Folder `ai-testing-framework/` + zip ada di dalam repo (di-exclude lokal saja; di clone lain tidak ada).
8. RAM 8 GB + disk kosong 28 GB: emulator Android dan simulator iOS sebaiknya tidak jalan bersamaan.
Tidak ditemukan: sleep/`waitForTimeout`, XPath, TODO, rahasia di kode user.

## Rencana penyesuaian
Semua perubahan pada file user yang sudah ada ditunjukkan diff-nya dulu.
1. Gabung `CLAUDE.kit.md` ke `CLAUDE.md` (bagian kit ditambah di bawah, guardrail user tetap) — T4.
2. Tambah mobile-mcp (versi di-pin) ke `.mcp.json` — T5, saat F0.7.
3. Tambah script npm alias (`setup`, `doctor`, `devices`, `test:web`, `test:web:smoke`) ke `package.json` user supaya PLAYBOOK bisa dipakai apa adanya — T8.
4. Salin kode contoh kit ke folder placeholder saat item-nya dimulai: k6 → `perf/` (A1), API → `api/` (A2), native → `mobile/` (F2) — T2.
5. Tag `@smoke`/`@regression` di `.feature` — T6.
6. ESLint + Prettier + husky + gitleaks — T9, saat F0.5/O4.
7. `docs/PROGRESS.kit.md` → tidak dipakai (log tetap di `docs/PROGRESS.md` user); `.claude/settings.kit.json` → menunggu keputusan user (T10).

## TANYA
- **T1** Konteks yang belum diisi: iPhone asli (model + iOS)? HP Android asli? Jam belajar per hari? AVD: pakai `Pixel_3a_API_34...` yang sudah ada (rekomendasi, hemat disk) atau buat `Pixel_8`?
- **T2** Ambil kode contoh kit untuk API/k6/native/Maestro ke `api/`, `perf/`, `mobile/` saat item-nya dimulai? (rekomendasi: ya)
- **T3** Node: tetap 22 (golden sudah hijau) atau naik ke 24 sesuai `.nvmrc` kit? (rekomendasi: 24 saat F0.3, lalu verifikasi golden 3x)
- **T4** Gabung `CLAUDE.kit.md` ke `CLAUDE.md`? (rekomendasi: ya, diff ditunjukkan dulu)
- **T5** Tambah mobile-mcp ke `.mcp.json` dengan versi di-pin? (rekomendasi: ya)
- **T6** Tambah tag `@smoke` (LGN-01, CHK-01) dan `@regression` (sisanya) di `.feature`? (rekomendasi: ya)
- **T7** Alur AI: pakai command kit (`/alur-ai` dkk., dirujuk PLAYBOOK) untuk roadmap, dan `/qa-flow` + agent kamu sebagai pembanding di lab harness/token? (rekomendasi: ya)
- **T8** Tambah script npm alias di `package.json`? (rekomendasi: ya)
- **T9** Pasang ESLint + Prettier + husky + gitleaks (F0.5/O4)? (rekomendasi: ya)
- **T10** `.claude/settings.kit.json` (izin otomatis `npm run`, `git commit`, dll. + semua MCP proyek): kamu aktifkan sendiri (rename ke `settings.json`) atau dibiarkan? Claude tidak mengaktifkan izinnya sendiri.
- **T11** Pindahkan `ai-testing-framework/` + zip ke `~/Projects/` (sesuai START-HERE)? (rekomendasi: ya; Claude tidak memindah file tanpa izin)
- **T12** PR #1 (agent + CI) masih open. Merge dulu sebelum branch `chore/install-kit` ini? (keputusan kamu, guardrail #1)

## Jawaban TANYA (2026-12-20)
User: "ikut rekomendasi". Untuk yang tanpa rekomendasi dipakai default aman:
- T1: belum ada iPhone/HP Android asli (F2.6 opsional dilewati, F3.3–F3.4 tetap setelah kelas). AVD = `Pixel_3a_API_34_extension_level_7_arm64-v8a` (pengganti `Pixel_8`). Jam belajar: belum diisi.
- T2 ya · T3 Node 24 di F0.3 · T4 ✅ digabung ke `CLAUDE.md` · T5 ya (F0.7) · T6 ✅ `@smoke` (LGN-01, CHK-01) + `@regression` (feature) · T7 ya · T8 ✅ alias npm · T9 ya (F0.5/O4)
- T10: `.claude/settings.kit.json` tetap tidak aktif. T11 ✅ dipindah ke `~/Projects/`. T12: PR #1 tidak di-merge Claude (keputusan user).
