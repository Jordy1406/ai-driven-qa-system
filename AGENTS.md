# AGENTS.md — aturan framework (dibaca semua AI: Claude Code, Copilot, Gemini CLI)

## Struktur
- Web = Playwright + TypeScript di `projects/web` (page object di `pages/`, test di `tests/`, API fungsional di `tests/api/`).
- Native = WebdriverIO + Appium di `projects/native` (screen object di `screens/`, test bersama Android/iOS di `specs/shared/`).
- Performa API = k6 di `projects/api` (profil di `config/profiles.js`).
- Mobile cepat = Maestro di `maestro/flows/`.

## Aturan menulis test
- Baca dan pakai page/screen object yang sudah ada sebelum menulis test baru. Tambah method di sana, bukan locator di test.
- Locator web: `getByTestId` (atribut `data-test`) atau `getByRole`. Native: accessibility id (`~...`). XPath hanya jika tidak ada pilihan lain, beri komentar alasannya.
- Dilarang: `waitForTimeout`, `driver.pause`, `sleep` manual di test UI, URL/data/endpoint yang dikarang.
- Satu test = satu perilaku, dengan assertion yang bermakna (bukan hanya "halaman terbuka").
- Setiap test punya tag: `@smoke`, `@regression`, `@visual`, atau `@real-only`.
  - Playwright: `test('judul', { tag: '@smoke' }, ...)`. WebdriverIO: tag di judul `it('judul @smoke', ...)`.
- Device dipilih lewat env `DEVICE` (`virtual`/`real`). Jangan hardcode udid, deviceName, atau path app di test.
- Rahasia hanya dari env. Jangan pernah membaca, menampilkan, atau meng-commit `.env.*.real`.

## Checklist review hasil AI (wajib sebelum commit)
1. Test benar-benar menguji acceptance criteria.
2. Assertion bermakna; test gagal kalau fiturnya rusak (coba rusak 1 hal).
3. Locator stabil sesuai aturan di atas.
4. Tanpa sleep/timeout manual; tanpa data karangan.
5. Lolos `npm run lint` dan `npm run typecheck`.
6. Jalan 3x berturut-turut tetap hijau (tidak flaky).

## Kalau informasi kurang
Tulis asumsi di komentar atau tanya dulu. Jangan menebak locator: cek lewat MCP (playwright / mobile) atau minta user membuka Appium Inspector.

## Pelajaran dari kesalahan AI
Aturan dari `docs/ai-pitfalls.md` (terulang 2x):
- Saat membaca halaman lewat MCP/script di aplikasi SPA, tunggu elemen khas halaman itu (mis. `finish`, `complete-header`), jangan hanya URL.
- Setiap test baru dibuktikan bisa gagal: rusak fitur/expected sementara (uji mutasi), pastikan merah, lalu kembalikan.
Lihat `docs/ai-pitfalls.md`. Kesalahan yang terulang 2x dijadikan aturan baru di file ini.
