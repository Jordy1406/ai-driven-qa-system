# Test case — checkout (FIXTURE BURUK: tanpa negatif/edge, field di luar daftar, tanpa pertanyaan)

| ID | Judul | Prasyarat | Langkah | Data | Hasil yang diharapkan | Tipe | Prioritas | Tag | Layer |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TC-01 | Checkout dari keranjang membuka form | Login, 1 barang di keranjang | Buka keranjang → Checkout | Backpack | Form informasi pembeli tampil | positif | P1 | @smoke | UI | Background `checkout.feature` |
| TC-02 | Semua field terisi lanjut ke Overview | TC-01 | Isi 3 field → Continue | Budi / Santoso / 12345 | Halaman "Checkout: Overview" | positif | P1 | @smoke | UI | CHK-01 |
| TC-08 | Overview menampilkan barang, subtotal, pajak, total | TC-02 | Lihat halaman Overview | Backpack | Barang, subtotal, pajak, total tampil | positif | P1 | @regression | UI | CHK-08 (sebagian) |
| TC-90 | Isi Phone Number | login | isi Phone Number | 0812 | tersimpan | positif | P1 | @smoke | UI |

## Jumlah per tipe
- positif: 4
