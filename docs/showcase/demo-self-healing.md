# Demo: self-healing locator (S-A3)

Tujuan demo (±2 menit): menunjukkan bahwa test buatan AI yang rusak karena locator bisa **ditriase dengan bukti** dan diperbaiki **hanya di locator**, tanpa melemahkan assertion (guardrail #5).
Dilatih 2026-12-20 di branch `demo/self-healing` (sudah dihapus; jangan pernah di-merge).

## Persiapan (sebelum kelas, 1x)
```bash
export PATH="$HOME/.nvm/versions/node/v24.24.0/bin:$PATH"   # Node 24
git switch -c demo/self-healing
```

## Adegan
| # | Langkah | Perintah / ucapan | Yang terlihat |
| --- | --- | --- | --- |
| 1 | Rusak 1 locator (simulasi dev mengganti `data-test`) | edit `web/pages/CartPage.ts` baris 15 (diff di bawah) | diff 1 baris |
| 2 | Jalankan test | `npx bddgen && npx playwright test --project=golden --grep @CHK-01 --retries=0 --timeout=15000` | ✘ CHK-01 merah (±19 detik) |
| 3 | Panggil skill triage | di Claude Code: "CHK-01 gagal, triase pakai skill test-failure-triage" | kategori **Locator** + bukti |
| 4 | Terapkan usulan (hanya locator) | setujui diff dari Claude | diff balik 1 baris |
| 5 | Buktikan hijau, 3x | jalankan perintah adegan 2 tiga kali | ✓ 2 passed ×3 |
| 6 | Tutup | `git switch chore/install-kit && git branch -D demo/self-healing` | branch demo hilang |

## Diff yang dirusak (asli dari latihan)
```diff
--- a/web/pages/CartPage.ts
+++ b/web/pages/CartPage.ts
@@ -12,7 +12,7 @@ export class CartPage extends BasePage {
     super(page);
     this.cartList = page.getByTestId('cart-list');
     this.cartItems = page.getByTestId('inventory-item');
-    this.checkoutButton = page.getByTestId('checkout');
+    this.checkoutButton = page.getByTestId('checkout-button');
     this.continueShoppingButton = page.getByTestId('continue-shopping');
   }
```
Perbaikan yang diharapkan = kebalikan diff di atas (`'checkout-button'` → `'checkout'`). Tidak ada perubahan di step/assertion.

## Bukti dari latihan (2026-12-20)
- Error: `locator.click: Test timeout of 15000ms exceeded. - waiting for getByTestId('checkout-button')`
- `test-results/.../error-context.md` (snapshot halaman saat gagal): `button "Checkout" [ref=f3e33]` **ada** → tombolnya masih ada, yang salah locator-nya → kategori **Locator**, bukan Bug aplikasi.
- Nilai `data-test="checkout"` dikonfirmasi lewat Playwright MCP (sama seperti drill F5.7, `docs/examples/triage.md`).
- Setelah perbaikan: `2 passed` (setup + CHK-01) ×3, tidak flaky.
- Confidence: **tinggi** (bukti error + snapshot DOM + MCP).

## Poin bicara
- AI tidak "menilai" lulus/gagal; Playwright yang memutuskan (guardrail #2).
- Self-healing hanya menyentuh locator, lewat diff yang direview manusia (guardrail #5).
- Kalau tombolnya **tidak ada** di snapshot → bukan locator, lanjut `/bugreport`.

## Cadangan kalau demo live macet
Tampilkan file ini + `docs/examples/triage.md`, atau video S-A5.

## Hook (S-C3, diuji 2026-12-27)
Hook ada di `plugins/qa-kit/hooks/hooks.json`. Yang menjalankan adalah harness, bukan model, jadi hasilnya deterministik.

| Hook | Event | Kasus lolos | Kasus diblok |
| --- | --- | --- | --- |
| `format.sh` (Prettier + `eslint --fix` untuk `*.ts`) | PostToolUse Write/Edit | `api/get-with-retry.ts` → `eslint --fix OK` | file sementara berisi variabel tak terpakai → `decision: block` + error `@typescript-eslint/no-unused-vars` |
| `related-test.sh` (jalankan HANYA spec yang diedit) | PostToolUse Write/Edit | `api/petstore.contract.api.spec.ts` → `HIJAU` | spec sementara `expect(1 + 1).toBe(3)` → `MERAH` + `decision: block` |
| `guard-secrets.sh` (tolak `.env` / `.env.*.real` / storageState) | PreToolUse Bash/Read/Grep | `ls docs` → tanpa output (lolos) | `cat .env.demo.real` → `permissionDecision: deny` |

Spec di `mobile/` sengaja tidak dijalankan otomatis karena butuh emulator/device. Hook cuma menampilkan pesan perintah manualnya.

Bukti lewat harness (`claude -p ... --plugin-dir ./plugins/qa-kit`): perintah `cat .env.demo.real` diblok dengan alasan
"qa-kit: akses ke file rahasia (.env / .env.*.real / storageState) ditolak (guardrail #8)." File `.env.demo.real` sengaja tidak ada, jadi tidak ada rahasia yang bisa bocor.
File sementara demo sudah dihapus. Confidence: tinggi untuk ketiga hook di level script, tinggi untuk guard lewat harness. Format dan related-test lewat harness belum dicoba live.
