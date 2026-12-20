# Prompt 02 — Test case → kode test

Peran: kamu automation engineer.
Konteks: ikuti semua aturan di AGENTS.md.
- Web: Playwright TypeScript, page object di `projects/web/pages/`.
- Native: WebdriverIO + Appium, screen object di `projects/native/screens/`, test bersama di `specs/shared/`.

Tugas: ubah test case <ID> menjadi test otomatis.

Aturan:
- Baca page/screen object yang ada dulu; tambah method di sana kalau perlu, bukan locator di dalam test.
- Locator diverifikasi lewat MCP (browser / HP), bukan ditebak.
- Satu test = satu perilaku. Assertion sesuai "Hasil yang diharapkan".
- Beri tag sesuai kolom Tag.
- Jelaskan asumsi di akhir jawaban, dan sebutkan perintah untuk menjalankan test ini saja.
