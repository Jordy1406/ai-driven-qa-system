# Review hasil AI — F5.1 `/alur-ai` checkout (langkah 3)

Kode yang direview: CHK-06 (diubah), CHK-10, CHK-11 (`web/features/checkout-story.feature`, `web/steps/checkout-story.steps.ts`,
`CheckoutOverviewPage.itemPriceValues()`, `test-data/checkout.ts`). Dibuat Claude 2026-12-21. Checklist = AGENTS.md.

| # | Poin checklist | Hasil | Bukti |
| --- | --- | --- | --- |
| 1 | Menguji acceptance criteria | ✅ | CHK-10 → AC2 (wajib diisi), CHK-11 → AC3 (total = subtotal + pajak, 2 barang), CHK-06 → AC2 edge (Q3) |
| 2 | Assertion bermakna, gagal kalau fitur rusak | ✅ | Mutasi: harga barang +1 → CHK-11 merah (Expected 40.98, Received 39.98); postal kosong → CHK-06 merah (`toHaveURL`). CHK-10 memang merah karena bug nyata |
| 3 | Locator stabil (`getByTestId`) | ✅ | `inventory-item-price` (data-test), sama dengan halaman inventory |
| 4 | Tanpa sleep, tanpa data karangan | ✅ | Data di `test-data/checkout.ts`; produk dari slug SauceDemo yang ada |
| 5 | Lint + typecheck | ✅ | `npm run lint` 0 error, `npx tsc --noEmit` OK |
| 6 | 3x berturut-turut hijau | ✅ | `--repeat-each=3`: 64 passed, 3 skipped (LGN-06), 0 flaky |

Keputusan desain yang perlu dilihat QA:
- **CHK-10 pakai `@fail`**, bukan `@skip`: assertion tetap ketat, test tercatat "diharapkan gagal" selama bug ada, dan otomatis merah saat bug diperbaiki (pengingat hapus `@fail`). Tidak melemahkan assertion (guardrail #5).
- Step `I am on the checkout information page` mengharuskan tepat 1 barang, jadi CHK-11 memakai step baru `I check out the cart with valid information` (cek 2 barang), bukan melonggarkan step lama.

Lolos review pertama: **ya** (0 baris diubah manual oleh user sampai saat ini). Confidence: tinggi.
