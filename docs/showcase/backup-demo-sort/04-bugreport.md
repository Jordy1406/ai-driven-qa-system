# [Katalog] Memilih "Name (Z to A)" tidak mengurutkan produk saat login sebagai `problem_user`
- Status: draft (menunggu review QA)
- Kartu / test ID: card-sort-products / SRT-05
- Severity (usulan): major. Fitur sort nama tidak berfungsi sama sekali pada alur yang diuji. Katalog tetap tampil, tetapi dampak ke keranjang/checkout tidak diperiksa. `problem_user` adalah akun demo, jadi QA boleh menurunkan severity.
- Environment: https://www.saucedemo.com; run test: project `golden` (Desktop Chrome), Playwright 1.66.0, Chromium bawaan 160.0.8195.19; reproduksi manual: browser Playwright MCP (versi tidak dicatat); tanggal 2026-12-31; HEAD `89ef34c` dengan perubahan belum di-commit (termasuk `web/features/sort-products.feature`)

## Langkah reproduksi
1. Buka https://www.saucedemo.com tanpa sesi login.
2. Login sebagai `problem_user` (password dari `test-data/users.ts`).
3. Tunggu daftar produk (`inventory-list`) tampil.
4. Pada dropdown sort, pilih "Name (Z to A)".

## Expected (sumber: AC3 `requirements/card-sort-products.md`, test design SRT-05)
Produk terurut menurut nama dari Z ke A:
1. Test.allTheThings() T-Shirt (Red)
2. Sauce Labs Onesie
3. Sauce Labs Fleece Jacket
4. Sauce Labs Bolt T-Shirt
5. Sauce Labs Bike Light
6. Sauce Labs Backpack

Catatan sumber: AC3 tidak menyebut akun. Berlakunya untuk `problem_user` adalah asumsi test design (Asumsi 2) yang perlu dikonfirmasi QA/PO.

## Actual
- Urutan nama tetap A ke Z (Backpack, Bike Light, Bolt T-Shirt, Fleece Jacket, Onesie, T-Shirt Red).
- Dropdown tetap menunjukkan "Name (A to Z)" (`[selected]`).
- Tidak ada pesan error di halaman yang terlihat pada screenshot. Console tidak mencatat error baru saat opsi dipilih.

## Bukti
- Command: run langkah 03 pada project `golden` (hasil: 3 passed, 4 skipped, 1 failed). Baris command persisnya tidak tercatat di output run.
- Pesan error: `expect(received).toEqual(expected) // deep equality` di `web/steps/catalog.steps.ts:22` (step `Then the product names should be in reverse alphabetical order`).
- Artefak run:
  - `test-results/sort-products.feature-Sort-8b724-r-sorts-by-name-from-Z-to-A-golden/trace.zip`
  - `test-results/sort-products.feature-Sort-8b724-r-sorts-by-name-from-Z-to-A-golden/test-failed-1.png`
  - `test-results/sort-products.feature-Sort-8b724-r-sorts-by-name-from-Z-to-A-golden/error-context.md`
- Screenshot reproduksi manual (setelah memilih Z to A): `docs/bug-reports/BUG-2026-12-31-problem-user-sort-z-a.png`
- `test-results/` dapat tertimpa oleh run berikutnya; lampirkan trace ke tiket bila disetujui.

## Catatan
- Confidence: tinggi untuk perilaku (gagal di run otomatis dan terulang pada satu reproduksi manual). Sedang untuk statusnya sebagai bug terhadap AC3, karena cakupan akun `problem_user` belum dikonfirmasi.
- Akar masalah tidak diselidiki.
- Pembanding `standard_user` (SRT-02) tidak dijalankan ulang dalam sesi reproduksi ini.
- Pengamatan lain, di luar bug ini dan belum diverifikasi: pada screenshot, gambar produk yang terlihat untuk `problem_user` semuanya sama (foto anjing). Perlu laporan terpisah bila QA menganggap relevan.
