# Demo satu perintah (S-A1)

`npm run demo` menjalankan paralel: web smoke (Playwright), API fungsional (Playwright), k6 smoke, dan Android `@smoke` (emulator).
Log per job di `demo-logs/<job>.log`; hasil Allure web + API + mobile digabung ke `allure-report/`.
Opsi: `DEMO_OPEN=1 npm run demo` membuka report di browser; `DEMO_SKIP_ANDROID=1` melewati Android.

## Bukti run (2026-12-22, Mac 8 GB, AVD Pixel_3a_API_34)
| Run | web-smoke | api-func | api-k6 | android | Total |
|---|---|---|---|---|---|
| 1 | PASS 4s | PASS 4s | PASS 32s | PASS 31s | 40.5 s |
| 2 | PASS 6s | PASS 6s | PASS 34s | PASS 33s | 41.4 s |

Catatan: durasi total tidak termasuk cold boot emulator (emulator sudah menyala dari run awal).
