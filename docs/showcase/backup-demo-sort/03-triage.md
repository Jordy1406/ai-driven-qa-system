# 03 — Triase run `@card-sort-products` (dry-run 2026-12-31)

Draf AI (agent `qa-test-runner`). Kategori final = keputusan QA (guardrail #1, #2).

Command (sekali, tanpa retry):
`npx bddgen && npx playwright test --project=golden --grep "@card-sort-products" --reporter=list`

Ringkasan Playwright (angka persis, lihat `03-run-output.txt`): **1 failed, 4 skipped, 3 passed (2.6s)**.
- Lulus: setup `authenticate as standard_user`, SRT-03 (4 opsi dropdown), SRT-04 (default Name A to Z).
- Skipped: SRT-06, SRT-07, SRT-08, SRT-09 (`@clarification @skip`, bukan gagal).
- Gagal: SRT-05.

| Test (ID) | Kategori | Bukti | Confidence | Langkah berikut |
|---|---|---|---|---|
| Problem user sorts by name from Z to A (SRT-05, `@no-auth`) | PRODUCT_BUG (kandidat) | `expect(received).toEqual(expected)` di `web/steps/catalog.steps.ts:22` (Then `the product names should be in reverse alphabetical order`). Received A→Z (Backpack, Bike Light, Bolt T-Shirt, ...). Snapshot `error-context.md`: combobox "Sort products" tetap `Name (A to Z) [selected]`, padahal step pilih "Name (Z to A)" lolos tanpa error. Artefak: `test-results/sort-products.feature-Sort-8b724-r-sorts-by-name-from-Z-to-A-golden/` (error-context.md, test-failed-1.png, trace.zip; tertimpa run berikutnya) | Tinggi untuk perilaku; sedang untuk akar penyebab | `qa-bug-reporter` (lihat `04-bugreport.md`). Assertion tidak dilemahkan (guardrail #5). |

TEST_BUG_LOCATOR / TEST_BUG_LOGIC / ENV / FLAKY?: tidak ditemukan. Tidak ada rerun, jadi FLAKY? tidak diuji.
