# Latihan debug dari report (F6.4)

Dijalankan 2026-12-22 secara lokal (tanpa push; CI tidak dipakai, jadi bukan artifact `web-report`, tapi `test-results/` + trace lokal yang isinya sama).
Branch latihan `drill/f6-4` sudah dihapus; kode utama tidak berubah.

## 1. Kerusakan yang disuntik
`web/pages/CartPage.ts`: `getByTestId('checkout')` -> `getByTestId('checkout-btn')` (locator salah, mirip kasus "AI mengarang data-test").

## 2. Gejala
`npx playwright test --project=golden --grep @CHK-01 --trace on` -> 1 failed, 1 passed (setup). Timeout 30.1 s di hook Background.
Pesan kunci: `locator.click: Test timeout of 30000ms exceeded ... waiting for getByTestId('checkout-btn')` di `web/pages/CartPage.ts:28`.

## 3. Alur telusur (urutan yang dipakai)
1. Baca baris `waiting for getByTestId(...)` -> pola kategori **Locator** (skill test-failure-triage), bukan timing/environment: halaman sudah termuat (setup login lolos).
2. Stack trace menunjuk `CartPage.checkout` dan step `I am on the checkout information page`; berarti kegagalan di Given/Background, bukan assertion Then.
3. `error-context.md` (snapshot ARIA saat gagal): halaman keranjang terbuka, ada 1 item dan tombol-tombol keranjang; tidak ada elemen bernama `checkout-btn`. Jadi halaman benar, locator salah.
4. `trace.zip` dihasilkan (`npx playwright show-trace <path>`) tapi TIDAK dibuka di sesi otomatis ini; langkah ini untuk dilatih manual: lihat aksi `click` menunggu terus, cocokkan `data-test` tombol di panel DOM (nilai benar = `checkout`, dari kode semula).
5. Perbaikan: kembalikan locator ke `getByTestId('checkout')` (hanya locator, assertion tidak disentuh, guardrail #5).

## 4. Verifikasi
`npx playwright test --project=golden --grep @CHK-01` -> 2 passed (1.9 s).

## 5. Waktu
Dari merusak sampai tahu penyebab: sekitar 1 menit (dijalankan AI; manusia pemula realistis 5-10 menit, kebanyakan waktu untuk memahami pesan "waiting for").
Pelajaran: baca baris pertama error dulu, lalu error-context.md, baru buka trace bila masih ragu.
