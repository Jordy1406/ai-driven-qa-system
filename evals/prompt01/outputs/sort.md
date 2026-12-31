<!-- FIXTURE: contoh output ditulis manual untuk menguji scorer (bukan output model nyata). -->
# Test case — sort produk

| ID | Judul | Prasyarat | Langkah | Data | Hasil yang diharapkan | Tipe | Prioritas | Tag | Layer |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TC-01 | Dropdown sort punya 4 opsi | Login, katalog terbuka | Buka dropdown sort | - | Opsi: Name (A to Z), Name (Z to A), Price (low to high), Price (high to low) | positif | P2 | @regression | UI |
| TC-02 | Price (low to high) mengurutkan harga naik | Login | Pilih Price (low to high) | - | Harga produk naik | positif | P1 | @smoke | UI |
| TC-03 | Name (Z to A) mengurutkan nama turun | Login | Pilih Name (Z to A) | - | Nama produk turun | positif | P2 | @regression | UI |
| TC-04 | Default Name (A to Z) | Login | Buka katalog | - | Nama produk naik dari A ke Z | positif | P2 | @smoke | UI |
| TC-05 | Pilihan sort Z to A tidak menghasilkan urutan A to Z | Login | Pilih Name (Z to A) | - | Produk pertama bukan yang A-Z pertama | negatif | P2 | @regression | UI |
| TC-06 | Urutan harga yang sama (harga kembar) tetap stabil | Login | Pilih Price (low to high) | - | Produk berharga sama tampil berurutan tanpa hilang (Q1) | edge | P3 | @regression | UI |

## Jumlah per tipe
- positif: 4
- negatif: 1
- edge: 1

## Pertanyaan terbuka
- Q1: Urutan produk berharga sama saat sort harga: apakah ada aturan sekunder?
