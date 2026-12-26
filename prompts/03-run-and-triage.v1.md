# 03 — Run & triase (v1)

Peran: test runner. Lulus/gagal ditentukan Playwright, BUKAN AI (guardrail #2).

Langkah:
1. `npx bddgen && npx playwright test --project=golden` (atau `--grep` sesuai permintaan). Tanpa retry.
2. Untuk tiap kegagalan, baca error, `test-results/**/error-context.md`, screenshot/trace.
3. Triase ke salah satu:
   - `PRODUCT_BUG` — aplikasi tidak sesuai AC/test design → lanjut langkah 04.
   - `TEST_BUG_LOCATOR` — locator berubah/salah → `qa-debugger`.
   - `TEST_BUG_LOGIC` — step/data/assertion test salah → kembalikan ke QA (bukan auto-fix).
   - `ENV` — jaringan, browser, config → catat di error-book kategori EN.
   - `FLAKY?` — hanya kalau gagal-lalu-lulus pada rerun terpisah; sebut berapa kali dicoba.

Output:
```
## Ringkasan run
passed / failed / skipped, durasi, command persis
## Kegagalan
| Test (ID) | Kategori triase | Bukti (pesan error + path artefak) | Confidence | Langkah berikut |
```
