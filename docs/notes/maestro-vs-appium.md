# Maestro vs Appium (WebdriverIO) — catatan F2.5

Dibuat 2026-12-21 dari pengalaman nyata di repo ini (My Demo App Android 2.3.0, emulator Pixel 3a API 34, Mac RAM 8 GB).
Draf dari Claude; silakan diedit pakai kata-katamu sendiri sebelum kelas.

1. **Waktu bikin:** 3 flow Maestro (`mobile/maestro/flows/`) jadi dan hijau di percobaan pertama, cukup YAML + teks/ID dari layar; versi Appium (8 test di `mobile/specs/shared`) butuh 6 screen object + test-data + beberapa kali eksplorasi page source, jadi jauh lebih lama dibuat.
2. **Stabilitas:** Maestro otomatis menunggu elemen dan 3/3 flow hijau di dua kali run; Appium lebih "jujur" tapi lebih sensitif ke timing — 1 dari 4 run penuh pertama sempat merah karena UiAutomator2 timeout setelah app di-restart (triase: Timing), baru stabil 3x setelah alurnya dirapikan.
3. **Kapan pakai yang mana:** Maestro untuk smoke cepat, demo, dan cek alur utama yang bisa ditulis siapa saja; Appium/WebdriverIO untuk suite regression yang butuh logika (bandingkan nilai katalog vs detail, data dari file, satu kode untuk Android & iOS, report Allure, CI).

Angka: Maestro 3 flow ±55 detik–1m53s; Appium 8 test ±2m43s–3m03s per run (5 spec file, sesi baru per file).

## Tambahan iOS (2026-12-22) — DRAF, tulis ulang pakai kata-katamu
- 3 flow iOS di `mobile/maestro/flows/ios/` (katalog, tambah ke keranjang, login bob) hijau 3/3 dalam ±30 detik di iPhone 16 Pro simulator; Maestro iOS memakai driver sendiri, tanpa build WDA.
- Maestro menyelesaikan satu hal yang gagal di Appium/WDA: `hideKeyboard` dan `inputText` berhasil mengisi field yang tertutup keyboard di simulator. Tapi field Zip memakai keyboard angka tanpa tombol Return, jadi `hideKeyboard` gagal di sana dan tombol "To Payment" tetap tertutup (1 percobaan, belum tuntas).
- Selector beda dari Android: `id:` = accessibility id iOS ("Product Image", "AddToCart", "Cart-tab-item"), tapi nama user di daftar login hanya cocok lewat teks, bukan `id:`. Test Appium yang sama (8 test shared) di iOS: 5 file spec hijau, 3 test dilewati.
