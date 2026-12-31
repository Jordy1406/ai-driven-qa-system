<!-- FIXTURE: contoh output ditulis manual untuk menguji scorer (bukan output model nyata). -->
# Test case — login

| ID | Judul | Prasyarat | Langkah | Data | Hasil yang diharapkan | Tipe | Prioritas | Tag | Layer |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TC-01 | Login valid membuka katalog | Belum login | Isi username dan password valid, klik Login | standard_user | Halaman katalog produk tampil | positif | P1 | @smoke | UI |
| TC-02 | Password salah ditolak | Belum login | Isi password salah | standard_user / salah | Pesan error tampil, tetap di halaman login | negatif | P1 | @regression | UI |
| TC-03 | Username kosong ditolak | Belum login | Kosongkan username | - | Pesan error wajib diisi | negatif | P1 | @regression | UI |
| TC-04 | Password kosong ditolak | Belum login | Kosongkan password | standard_user | Pesan error wajib diisi | negatif | P1 | @regression | UI |
| TC-05 | Akun terkunci ditolak | Belum login | Login dengan locked_out_user | locked_out_user | Pesan error akun terkunci (locked out) | negatif | P2 | @regression | UI |
| TC-06 | Username hanya spasi | Belum login | Isi username spasi | spasi | Ditolak (Q1) | edge | P3 | @regression | UI |

## Jumlah per tipe
- positif: 1
- negatif: 4
- edge: 1

## Pertanyaan terbuka
- Q1: Apakah username berisi spasi saja dianggap kosong?
