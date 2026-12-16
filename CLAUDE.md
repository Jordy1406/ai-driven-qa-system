# CLAUDE.md (v0) — AI-Driven QA System

## Ringkasan proyek
Repo automation test untuk aplikasi latihan **SauceDemo** (https://www.saucedemo.com) dengan
**Playwright + TypeScript**, pola **Page Object Model (POM)**, dan **BDD (Gherkin)** via
`playwright-bdd` yang berjalan di atas runner native Playwright (fixtures, projects, storageState).

Struktur utama:
- `web/features/` — file `.feature` (Gherkin). Tag kartu: `@card-login`, `@card-checkout`; tag ID test: `@LGN-xx`, `@CHK-xx`.
- `web/steps/` — step definitions. **Assertion hanya di sini (Then)**.
- `web/pages/` — page objects (aksi + locator saja; `expectLoaded()` sederhana boleh).
- `web/fixtures/fixtures.ts` — `test` yang di-extend dengan page objects + precondition `cartWithItem`.
- `web/setup/auth.setup.ts` — login `standard_user` sekali, simpan storageState ke `playwright/.auth/standard_user.json`.
- `test-data/` — data user & form (sintetis). Jangan hardcode data di step/test.
- `traceability.yaml` — kartu -> ID test case -> feature/tag.
- `docs/error-book.md` (buku error), `docs/token-log.md` (log pemakaian token AI).
- `api/`, `prompts/`, `perf/`, `mobile/`, `desktop/` — placeholder roadmap.

## Konvensi
- Locator **hanya** via `getByTestId(...)` (atribut `data-test`) atau `getByRole(...)`. Tidak boleh CSS class / XPath.
- Scenario login jalan **tanpa** sesi (tag feature `@no-auth` -> fixture `storageState` dikosongkan; dijaga step `I have no active session`).
- Scenario checkout jalan **dengan** storageState `standard_user`; precondition keranjang lewat fixture `cartWithItem` (selalu mulai dari keranjang bersih).
- Kasus tanpa aturan tertulis diberi tag `@clarification @skip` + komentar berisi pertanyaan klarifikasi.
- Kode/identifier dalam bahasa Inggris; komentar & dokumentasi boleh bahasa Indonesia.

## 8 Guardrail (WAJIB dipatuhi AI)
1. **AI membuat draf, manusia yang memutuskan.** Tidak ada output AI yang masuk regression suite atau branch `main` tanpa persetujuan QA.
2. **Eksekusi deterministik.** Yang menjalankan test di CI adalah runner (Playwright), bukan AI. AI tidak "menilai" lulus/gagal.
3. **Traceability eksplisit di repo.** Hubungan kartu ↔ test case dicatat lewat tag Gherkin + `traceability.yaml`, bukan mengandalkan ingatan model.
4. **AI tidak boleh mengarang angka SLA** (waktu respons, threshold performa, dll). Angka harus berasal dari dokumen/keputusan manusia.
5. **Self-healing hanya menyentuh locator.** Tidak boleh melemahkan atau menghapus assertion; perubahan lewat PR yang di-review.
6. **AI wajib bertanya saat ragu.** Jika aturan tidak tertulis, tulis pertanyaan klarifikasi (lihat scenario `@clarification`), jangan menebak expected result.
7. **Setiap output AI menyertakan bukti + tingkat keyakinan** (mis. log run, screenshot/trace, link baris kode; confidence tinggi/sedang/rendah).
8. **Tidak ada data produksi / kredensial / PII ke AI.** Gunakan data sintetis (`test-data/`) dan rahasia lewat `.env` (lihat `.env.example`).

## Cara menjalankan
```bash
npm install
npx playwright install chromium
cp .env.example .env          # opsional; fallback BASE_URL & password demo ada di config/test-data
npx bddgen                    # generate spec dari .feature ke .features-gen/
npx tsc --noEmit              # type check
npx playwright test --project=golden   # golden suite (otomatis menjalankan project `setup` dulu)
npm run test:golden           # = bddgen + golden
npm run smoke                 # LGN-01 + CHK-01 saja
npm run report                # buka HTML report
```
Catatan: setelah mengubah `.feature` atau steps, jalankan `npx bddgen` sebelum `npx playwright test`
(script npm sudah melakukannya otomatis).

## Alur AI 01 → 04 (agent, skill, MCP)
- Subagent di `.claude/agents/`: `qa-requirement-analyst` (01), `qa-automation-engineer` (02),
  `qa-test-runner` (03), `qa-bug-reporter` (04), `qa-debugger` (heal locator + diagnosa output AI ngaco).
- Skill `/qa-flow <card-id>` (`.claude/skills/qa-flow/`) mengorkestrasi 01→04 dengan gate persetujuan QA.
- Template prompt berversi di `prompts/` (v1). Eksperimen = tambah `.v2.md`, bandingkan dengan golden set.
- MCP `playwright` (`.mcp.json`, versi di-pin) dipakai agent untuk melihat aplikasi asli sebelum menulis locator / expected.
- Input kartu: `requirements/<card-id>.md`. Output: `docs/test-design/`, `docs/bug-reports/`.
