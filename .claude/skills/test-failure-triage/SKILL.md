---
name: test-failure-triage
description: Gunakan saat sebuah test Playwright, WebdriverIO/Appium, Maestro, atau k6 di repo ini gagal dan user ingin tahu penyebabnya atau cara memperbaikinya.
---

# Triage test gagal

Tujuan: menemukan penyebab kegagalan dengan token sesedikit mungkin, lalu mengusulkan perbaikan yang tepat.

## Langkah
1. Ambil bukti minimum:
   - Playwright: `npx playwright show-trace <trace.zip>` tidak bisa dibaca langsung; baca error di output `list` reporter dan `test-results/*/error-context.md` kalau ada.
   - WebdriverIO/Appium: 50 baris terakhir output (`| tail -50`), cari `Error:` pertama.
   - k6: baris threshold yang gagal (`✗`) dan check yang gagal.
2. Klasifikasikan ke SATU kategori:
   | Kategori | Ciri | Perbaikan khas |
   | --- | --- | --- |
   | Locator | element not found, strict mode violation | cek ulang via MCP/Inspector, update page/screen object |
   | Timing | timeout, element not interactable | pakai auto-wait / waitForDisplayed, bukan sleep |
   | Data | 401/404, data sudah berubah | siapkan data lewat API/setup, jangan bergantung data lama |
   | Environment | ECONNREFUSED 4723, device not found, WDA gagal | `npm run doctor`, `npm run devices`, cek .env device |
   | Bug aplikasi | perilaku beda dari acceptance criteria | lanjut ke `/bugreport` |
3. Reproduksi: jalankan HANYA test itu (`--grep` atau satu spec), 3x untuk cek flaky.
4. Usulkan perbaikan dengan diff kecil. Terapkan hanya kalau kategorinya Locator/Timing/Data dan user tidak keberatan.
5. Kalau flaky 3x dalam seminggu: pindahkan ke folder `quarantine/` dan catat di `docs/PROGRESS.md`.
6. Tulis ringkasan 5 baris: test, kategori, bukti, perbaikan, status.
