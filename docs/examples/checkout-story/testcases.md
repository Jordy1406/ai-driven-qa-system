# Test case — checkout Swag Labs

Sumber: `docs/examples/checkout-story.md` · Template: `prompts/01-requirement-to-testcase.md` · Dibuat: 2026-12-20 (`/testcase`, claude-opus-5-5)
Kolom tambahan **Otomasi** = skenario BDD yang sudah ada di repo ini (lihat `traceability.yaml`).

| ID | Judul | Prasyarat | Langkah | Data | Hasil yang diharapkan | Tipe | Prioritas | Tag | Layer | Otomasi |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TC-01 | Checkout dari keranjang membuka form | Login, 1 barang di keranjang | Buka keranjang → Checkout | Backpack | Form informasi pembeli tampil | positif | P1 | @smoke | UI | Background `checkout.feature` |
| TC-02 | Semua field terisi lanjut ke Overview | TC-01 | Isi 3 field → Continue | Budi / Santoso / 12345 | Halaman "Checkout: Overview" | positif | P1 | @smoke | UI | CHK-01 |
| TC-03 | First Name kosong ditolak | TC-01 | Kosongkan First Name → Continue | — | Pesan error tampil, tetap di form | negatif | P1 | @regression | UI | CHK-02 |
| TC-04 | Last Name kosong ditolak | TC-01 | Kosongkan Last Name → Continue | — | Pesan error tampil, tetap di form | negatif | P1 | @regression | UI | CHK-03 |
| TC-05 | Postal Code kosong ditolak | TC-01 | Kosongkan Postal Code → Continue | — | Pesan error tampil, tetap di form | negatif | P1 | @regression | UI | CHK-04 |
| TC-06 | First Name hanya spasi | TC-01 | Isi First Name "   " → Continue | spasi | Error "First Name is required", tetap di form (Q2) | edge | P3 | @regression | UI | CHK-10 (`@fail`, bug diketahui) |
| TC-07 | Postal Code berisi huruf | TC-01 | Isi Postal Code "ABC12" → Continue | ABC12 | Lanjut ke Overview (Q3) | edge | P3 | @regression | UI | CHK-06 |
| TC-08 | Overview menampilkan barang, subtotal, pajak, total | TC-02 | Lihat halaman Overview | Backpack | Barang, subtotal, pajak, total tampil | positif | P1 | @regression | UI | CHK-08 (sebagian) |
| TC-09 | Total 2 barang = subtotal + pajak | Login, 2 barang | Checkout 2 barang → Overview | Backpack + Bike Light | Subtotal = jumlah harga barang; total = subtotal + pajak | positif | P2 | @regression | UI | CHK-11 |
| TC-10 | Finish menampilkan konfirmasi, keranjang kosong | TC-02 | Overview → Finish | — | "Thank you for your order!", badge keranjang hilang | positif | P1 | @smoke | UI | CHK-07 |
| TC-11 | Cancel di form kembali ke keranjang, isi tetap | TC-01 | Cancel di form | Backpack | Halaman keranjang, barang Backpack masih ada (badge = 1) | positif | P1 | @regression | UI | CHK-05 (sebagian: hanya cek halaman) |
| TC-12 | Cancel tidak menghapus isi keranjang (negatif AC5) | TC-01 | Cancel di form | Backpack | Keranjang **tidak** kosong | negatif | P2 | @regression | UI | sama dengan TC-11 |

AC3 negatif (mis. total salah) tidak bisa dipicu dari UI: tidak ada input yang mengubah harga. Diuji lewat uji mutasi assertion (lihat PROGRESS F1.3).
Layer API: tidak ada — SauceDemo tidak punya API publik untuk keranjang/checkout.

## Jumlah per tipe
- positif: 6 (TC-01, 02, 08, 09, 10, 11)
- negatif: 4 (TC-03, 04, 05, 12)
- edge: 2 (TC-06, 07)

## Pertanyaan terbuka
- **Q1** Checkout dengan keranjang kosong: boleh atau ditolak? (AC1 tidak menyebut; SauceDemo mengizinkan)
- **Q2** First Name berisi spasi saja dianggap terisi atau kosong?
- **Q3** Postal Code berisi huruf valid atau tidak? (sama dengan CHK-06 yang sudah menunggu klarifikasi)
- **Q4** Teks pesan error persis tidak disebut di AC; repo memakai teks dari aplikasi (`test-data/checkout.ts`). Dikonfirmasi?

## Jawaban (2026-12-21)
Diputuskan oleh **user yang mendelegasikan ke Claude** ("kl ada data yg perlu konfirm langsung saja kamu bantu isi", 2026-12-21).
Dasar: perilaku aplikasi yang diamati langsung (Playwright, 2026-12-21) + praktik validasi umum. QA/PO boleh membalik keputusan ini kapan saja.

| Q | Jawaban | Dasar | Perilaku aplikasi teramati | Dampak | Keyakinan |
| --- | --- | --- | --- | --- | --- |
| Q1 | **Boleh** checkout dengan keranjang kosong | AC tidak melarang | Boleh, sampai "Thank you for your order!" dengan Item total $0 | Tidak ada test baru; order $0 dicatat sebagai **risiko** di `bugreport.md` | sedang |
| Q2 | First Name spasi saja = **kosong** → harus error | AC2 "wajib diisi"; spasi bukan isi bermakna (validasi umum: trim) | Diterima, lanjut ke Overview | TC-06 → CHK-10 `@fail` + **bug report** | sedang |
| Q3 | Postal Code berhuruf **valid** | Kode pos internasional bisa berhuruf (UK, Kanada, Belanda) | Diterima, lanjut ke Overview | CHK-06 tidak lagi `@clarification @skip`, jadi test biasa | sedang |
| Q4 | **Ya**, teks error dari aplikasi dipakai | AC tidak menyebut teks; aplikasi = sumber kebenaran tampilan | "Error: First Name is required", dst. | Tetap `test-data/checkout.ts` | tinggi |

Catatan: LGN-06 tetap `@clarification @skip` sebagai contoh guardrail #6 untuk kelas.
