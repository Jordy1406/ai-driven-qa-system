# Berkontribusi

Repo ini adalah latihan AI-Driven QA (SauceDemo, My Demo App, Restful Booker). Kontribusi kecil dipersilakan lewat pull request.

## Sebelum membuat PR
1. `npm ci` lalu `npx playwright install chromium`.
2. `npm run lint` dan `npm run typecheck` harus bersih.
3. Test yang kamu ubah/tambah hijau 3x berturut-turut: `npm run test:web` (atau `test:api:func`, `test:android`).
4. Test baru wajib dibuktikan bisa gagal: rusak sementara fitur/expected, pastikan merah, lalu kembalikan (uji mutasi).

## Aturan penulisan test (ringkas, lengkap di AGENTS.md)
- Locator hanya `getByTestId` atau `getByRole` (mobile: accessibility id). Tanpa CSS class/XPath kecuali beralasan.
- Tanpa `waitForTimeout` / `pause` / `sleep`. Data uji dari `test-data/`, bukan hardcode.
- Satu test = satu perilaku, assertion bermakna, bertag `@smoke` / `@regression` / `@visual` / `@real-only`.
- Assertion web hanya di step `Then`. Jangan melemahkan assertion supaya hijau.

## Keamanan
- Jangan commit `.env`, `.env.*.real`, token, atau data pribadi. Hook `gitleaks` jalan saat commit.
- Output AI adalah draf: manusia yang me-review dan memutuskan sebelum merge.
