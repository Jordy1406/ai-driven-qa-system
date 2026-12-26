# F5.7 — Latihan skill `test-failure-triage`

Tanggal: 2026-12-20 · Branch sementara `drill/triage` (sudah dihapus) · Materi kelas: **Debug kalau hasilnya ngaco**, **skills**.
Skenario latihan: locator tombol Checkout di `web/pages/CartPage.ts` sengaja dirusak `getByTestId('checkout')` → `getByTestId('checkout-btn')` (seolah developer mengganti atribut).

## Ringkasan 5 baris (format skill)
1. **Test:** CHK-01 "All fields filled continues to the overview" (`--grep @CHK-01`), gagal di Background `web/steps/checkout.steps.ts:25` → `CartPage.checkout()`.
2. **Kategori:** Locator.
3. **Bukti:** `Error: locator.click: Test timeout of 30000ms exceeded — waiting for getByTestId('checkout-btn')`; `error-context.md` menunjukkan `button "Checkout"` ada di halaman "Your Cart" (jadi halaman benar, hanya locator yang salah); `data-test="checkout"` terverifikasi lewat Playwright MCP (F1.2). Reproduksi `--repeat-each=3`: **3 failed** (konsisten, bukan flaky).
4. **Perbaikan:** satu baris di page object, `getByTestId('checkout-btn')` → `getByTestId('checkout')`. Tidak ada assertion/timeout yang disentuh (guardrail #5).
5. **Status:** hijau lagi, `--repeat-each=3`: 4 passed (3 + setup).

## Kenapa bukan kategori lain
- Bukan Timing: elemen dengan `data-test` itu tidak pernah ada (bukan lambat muncul); menaikkan timeout tidak akan menolong.
- Bukan Bug aplikasi: tombol Checkout tetap ada dan bisa dipakai (terlihat di snapshot).
- Bukan Environment: setup login dan halaman keranjang berhasil dimuat.

## Catatan untuk demo S-A3 (self-healing)
Alur ini = bahan demo S-A3: rusak locator → merah → skill triage → diff 1 baris → hijau. Waktu nyata latihan ini < 3 menit (tanpa menghitung timeout 30 s; pakai `--timeout=8000` saat demo).
