# Bug report (draf AI) — F5.1 `/alur-ai` checkout (langkah 5)

> Draf dari Claude (`prompts/03-failure-to-bugreport.md`), 2026-12-21. Severity = usulan; keputusan akhir QA.
> **Status 2026-12-26:** dikirim sebagai issue #1 di repo private https://github.com/Jordy1406/qa-bug-sandbox/issues/1 lewat GitHub MCP (teks disetujui user; repo private atas pilihan user, bukan repo publik utama).

## Klasifikasi
**Bug aplikasi** (bukan test salah, bukan environment). Alasan dari bukti:
- Test lain di halaman yang sama hijau (CHK-02..04: field kosong → error muncul), jadi locator `error` dan alur test benar.
- Snapshot halaman saat gagal (`error-context.md`) menunjukkan judul **"Checkout: Overview"**: aplikasi benar-benar lanjut, bukan test yang lambat.
- Reproduksi konsisten 3/3 (`--repeat-each=3`) dan juga lewat script observasi terpisah (Q2, 2026-12-21).

---

## Ringkasan
Form "Checkout: Your Information" menerima First Name yang hanya berisi spasi dan melanjutkan ke Overview, padahal First Name wajib diisi (AC2).

## Lingkungan
- Platform: web
- Device: Desktop Chrome (Playwright 1.66.0 Chromium), macOS (Apple M2)
- Versi app / build: https://www.saucedemo.com (produksi demo publik, 2026-12-21)
- Commit test: `chore/install-kit` (CHK-10, `web/features/checkout-story.feature`)

## Langkah reproduksi
1. Login sebagai `standard_user`.
2. Tambah "Sauce Labs Backpack" ke keranjang, buka keranjang, klik **Checkout**.
3. Isi First Name dengan 3 spasi `"   "`, Last Name `Santoso`, Postal Code `12345`.
4. Klik **Continue**.

## Hasil aktual
Pindah ke halaman "Checkout: Overview" tanpa pesan error.

## Hasil yang diharapkan
Tetap di form dan muncul pesan "Error: First Name is required" (sama seperti saat First Name dikosongkan), sesuai AC2 dan jawaban Q2 (`testcases.md`).

## Severity
- [ ] Critical  - [ ] Major  - [x] Minor  - [ ] Trivial

Usulan Minor: data pesanan bisa tersimpan tanpa nama pembeli yang bermakna, tapi tidak memblokir checkout dan ada workaround (pengguna normal mengisi nama).

## Lampiran
- `test-results/checkout-story.feature-…-ith-only-spaces-is-rejected-golden/error-context.md` (lokal; dibuat ulang dengan `npx playwright test --project=golden --grep @CHK-10`)
- Potongan error: `expect(locator).toBeVisible() failed — Locator: getByTestId('error') — element(s) not found`; snapshot: `text: "Checkout: Overview"`

## Catatan AI
- Confidence: **sedang**. Bukti teknis kuat (tinggi), tetapi status "bug" bergantung pada jawaban Q2 yang diputuskan lewat delegasi user, bukan PO.
- Field lain (Last Name, Postal Code) kemungkinan punya perilaku sama — **belum diuji**, jangan dianggap fakta.

---

## Observasi lain (bukan bug report)
- **Q1 / risiko:** checkout dengan keranjang kosong bisa sampai "Thank you for your order!" dengan Item total $0. Tidak melanggar AC tertulis, jadi tidak dilaporkan sebagai bug; layak ditanyakan ke PO.
