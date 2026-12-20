# User story: checkout di Swag Labs (saucedemo.com)

Sebagai pembeli yang sudah login,
saya ingin menyelesaikan pembelian barang di keranjang,
supaya pesanan saya tercatat.

## Acceptance criteria
1. Dari halaman keranjang, tombol Checkout membuka form informasi pembeli.
2. Form wajib diisi: First Name, Last Name, Postal Code. Kalau salah satu kosong, muncul pesan error dan tidak bisa lanjut.
3. Halaman ringkasan (Overview) menampilkan barang, subtotal, pajak, dan total; total = subtotal + pajak.
4. Tombol Finish menampilkan halaman konfirmasi "Thank you for your order!" dan keranjang menjadi kosong.
5. Tombol Cancel di form informasi kembali ke halaman keranjang tanpa menghapus isi keranjang.

## Data uji
- User: `standard_user` / `secret_sauce` (demo publik Swag Labs)
- Produk: Sauce Labs Backpack, Sauce Labs Bike Light

Jalankan: `/alur-ai docs/examples/checkout-story.md`
