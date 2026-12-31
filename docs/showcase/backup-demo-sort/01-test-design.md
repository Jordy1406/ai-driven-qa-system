# Test design — card-sort-products (prompt 01 v1)

Draf AI, menunggu review QA (guardrail #1). Kartu: `requirements/card-sort-products.md`.

| ID | Tipe | Judul | Precondition | Langkah | Expected | Sumber (AC#) | Status |
|---|---|---|---|---|---|---|---|
| SRT-01 | positive | Sort by price from low to high | Sesi `standard_user`, di halaman products | Pilih "Price (low to high)" | Harga terurut naik | AC2 | covered (automated, `web/features/catalog.feature`) |
| SRT-02 | positive | Sort by name from Z to A | Sesi `standard_user`, di halaman products | Pilih "Name (Z to A)" | Nama terurut turun | AC3 | covered (automated, `web/features/catalog.feature`) |
| SRT-03 | positive | Dropdown sort punya 4 opsi | Sesi `standard_user`, di halaman products | Baca daftar opsi dropdown sort | Tepat 4 opsi: Name (A to Z), Name (Z to A), Price (low to high), Price (high to low) | AC1 | proposed |
| SRT-04 | positive | Urutan default Name (A to Z) | Sesi `standard_user` | Buka katalog tanpa memilih sort | Dropdown menunjukkan Name (A to Z) dan nama produk terurut naik | AC4 | proposed |
| SRT-05 | negative | Sort Z to A pada akun `problem` | Tanpa sesi (`@no-auth`), data `problem` dari `test-data/users.ts` | Login, lalu pilih "Name (Z to A)" | Nama terurut turun | AC3 | proposed (lihat Asumsi 2 dan 3) |
| SRT-06 | edge | Sort by price from high to low | Sesi `standard_user`, di halaman products | Pilih "Price (high to low)" | Belum ditulis di AC | AC1 (hanya nama opsi) | needs-clarification |
| SRT-07 | edge | Kembali ke Name (A to Z) setelah memilih opsi lain | Sesi `standard_user`, di halaman products | Pilih "Name (Z to A)", lalu "Name (A to Z)" | Belum ditulis di AC | AC1, AC4 (default saja) | needs-clarification |
| SRT-08 | edge | Urutan produk berharga sama | Sesi `standard_user`, di halaman products | Pilih sort berdasarkan harga, lihat produk dengan harga sama | Belum ditentukan | AC2 | needs-clarification |
| SRT-09 | edge | Sort setelah buka detail produk lalu kembali | Sesi `standard_user`, sort selain default sudah dipilih | Buka detail produk, kembali ke katalog | Belum diputuskan | Catatan kartu | needs-clarification |

## Pertanyaan klarifikasi
- SRT-06: Apakah "Price (high to low)" wajib mengurutkan harga turun? Kartu hanya menyebut nama opsinya (AC1), tidak perilakunya.
- SRT-07: Apakah memilih kembali "Name (A to Z)" wajib mengurutkan nama naik? AC4 hanya mengatur urutan default.
- SRT-08: Untuk produk berharga sama, apakah ada aturan urutan kedua (mis. berdasarkan nama)?
- SRT-09: Apakah pilihan sort tetap tersimpan setelah buka detail produk lalu kembali? Apakah aturannya sama untuk tombol back browser dan reload?
- SRT-05: Apakah AC sort berlaku untuk semua akun, termasuk akun demo `problem_user`?

## Asumsi
1. "Naik" dan "turun" pada nama berarti urutan abjad, sama dengan assertion SRT-02 (`localeCompare`).
2. SRT-05 menganggap "pembeli yang sudah login" pada user story mencakup `problem_user`. Kalau QA/PO bilang tidak, hapus kasus ini.
3. SRT-05 diperkirakan merah: verifikasi 2026-12-26 mencatat `problem_user` tidak mengubah urutan. Itu pengamatan, bukan sumber expected result. Menurut `docs/showcase/demo-alur-ai.md`, scenario ini untuk demo dan tidak di-commit ke suite.
4. `error_user` tidak dibuatkan test case karena tidak ada di `test-data/users.ts`.
5. SRT-01/SRT-02 hanya memeriksa urutan hasil, tidak diubah oleh draf ini.

## Usulan traceability (belum ditulis ke `traceability.yaml`)
SRT-01 dan SRT-02 tetap di `card-catalog`, tidak diduplikasi. `feature_file` di bawah belum ada dan dibuat di langkah 02.

```yaml
  - card: card-sort-products
    title: "Urutkan produk di katalog"
    feature_file: web/features/sort-products.feature
    feature_tag: "@card-sort-products"
    test_cases:
      - { id: SRT-03, type: positive, tag: "@SRT-03", scenario: "Sort dropdown offers four options", status: proposed }
      - { id: SRT-04, type: positive, tag: "@SRT-04", scenario: "Default order is name from A to Z", status: proposed }
      - { id: SRT-05, type: negative, tag: "@SRT-05", scenario: "Problem user sorts by name from Z to A", status: proposed }
      - { id: SRT-06, type: edge, tag: "@SRT-06", scenario: "Sort by price from high to low", status: needs-clarification }
      - { id: SRT-07, type: edge, tag: "@SRT-07", scenario: "Switch back to name from A to Z", status: needs-clarification }
      - { id: SRT-08, type: edge, tag: "@SRT-08", scenario: "Order of products with the same price", status: needs-clarification }
      - { id: SRT-09, type: edge, tag: "@SRT-09", scenario: "Sort selection after returning from product detail", status: needs-clarification }
```

## Bukti & confidence
- Sumber yang dibaca: `requirements/card-sort-products.md`, `prompts/01-analyze-requirement.v1.md`, `traceability.yaml`, `web/features/catalog.feature`, `web/steps/catalog.steps.ts`, `docs/showcase/demo-alur-ai.md`, `test-data/users.ts` (baris nama akun).
- Aplikasi tidak dibuka pada langkah ini; perilaku sort merujuk verifikasi 2026-12-26.
- Confidence: tinggi untuk SRT-01 sampai SRT-04 (langsung dari AC). Sedang untuk SRT-05 (bergantung pada Asumsi 2). SRT-06 sampai SRT-09 tidak punya expected sampai dijawab.
