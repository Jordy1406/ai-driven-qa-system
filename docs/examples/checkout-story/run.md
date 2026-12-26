# Hasil run — F5.1 `/alur-ai` checkout (langkah 4)

Mesin: Mac M2 lokal, Node 24.24.0, Playwright 1.66.0, project `golden` (storageState `standard_user`). Tanggal 2026-12-21.

| Run | Perintah | Hasil |
| --- | --- | --- |
| Test baru | `npx playwright test --project=golden --grep "@CHK-06\|@CHK-10\|@CHK-11" --retries=0` | 4 passed (setup + CHK-06 ✓ + CHK-11 ✓ + CHK-10 ✘ *expected to fail*) |
| Suite penuh 3x | `npx playwright test --project=golden --retries=0 --repeat-each=3` | **64 passed, 3 skipped**, 0 flaky, 28.0 s |
| Mutasi CHK-11 | harga barang pertama +1 di `itemPriceValues()` | merah: Expected 40.98, Received 39.98 → dikembalikan |
| Mutasi CHK-06 | `postalWithLetters.postalCode = ''` | merah: `toHaveURL` gagal (tetap di form) → dikembalikan |

Yang menentukan lulus/gagal = output Playwright (guardrail #2).
Kegagalan CHK-10 → `bugreport.md`.
