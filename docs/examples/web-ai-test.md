# F1.4 — Satu test lewat /testcase + /tocode, lalu direview

Tanggal: 2026-12-20 · Model: claude-opus-5-5 · Harness: Claude Code (VS Code) · MCP: Playwright 0.0.86
Materi kelas: **Jalankan dan cek hasil AI**, **Bikin alur dari requirement sampai laporan bug**.

## 1. Test case sumber
`docs/examples/checkout-story/testcases.md` → **TC-11** "Cancel di form kembali ke keranjang, isi tetap" (AC5).
Dipilih karena CHK-05 yang sudah ada hanya mengecek *halaman* keranjang, bukan *isi* keranjang.

## 2. Kode yang dihasilkan (commit `93c8301`, draf AI)
`web/features/checkout.feature`:
```gherkin
@CHK-09 @positive
Scenario: Cancel keeps the cart contents
  When I cancel the checkout
  Then I should be back on the cart page
  And my cart should still contain the item
```
`web/steps/cart.steps.ts`:
```ts
Then('my cart should still contain the item', async ({ cartPage, inventoryPage, cartWithItem }) => {
  await expect(cartPage.cartItems).toHaveCount(1);
  await expect(cartPage.removeButton(cartWithItem.productSlug)).toBeVisible();
  await expect(inventoryPage.cartBadge).toHaveText('1');
});
```
Locator `remove-sauce-labs-backpack`, `inventory-item`, `shopping-cart-badge` diverifikasi lewat Playwright MCP di halaman keranjang sebelum ditulis.

## 3. Checklist review AGENTS.md
| # | Poin | Hasil | Bukti / alasan |
| --- | --- | --- | --- |
| 1 | Menguji acceptance criteria | ✅ lolos | AC5 "tanpa menghapus isi keranjang" → cek jumlah item, item spesifik, badge |
| 2 | Assertion bermakna (gagal kalau fitur rusak) | ✅ lolos | Simulasi bug "Cancel mengosongkan keranjang": **CHK-09 merah** (`toHaveCount` gagal). Catatan: **CHK-05 lama tetap hijau** → assertion lemah, lihat `docs/ai-pitfalls.md` |
| 3 | Locator stabil | ✅ lolos | hanya `getByTestId`, diverifikasi MCP |
| 4 | Tanpa sleep/timeout, tanpa data karangan | ✅ lolos | slug produk dari fixture `cartWithItem` / `test-data` |
| 5 | Lolos lint + typecheck | ✅ lolos | `eslint .` exit 0, `tsc --noEmit` exit 0 |
| 6 | 3x hijau | ✅ lolos | `--grep @CHK-09 --repeat-each=3`: 4 passed (3 + setup) |

## 4. Perbaikan manual
Tidak ada: draf lolos review pertama (0 baris diubah setelah commit AI).
Usulan untuk QA (belum dikerjakan, butuh keputusan karena CHK-05 bagian golden set): perkuat CHK-05 atau gabungkan dengan CHK-09.

## 5. Hasil run
- Sendiri: `npx playwright test --project=golden --grep @CHK-09` → 2 passed (setup + CHK-09)
- 3x: 4 passed
