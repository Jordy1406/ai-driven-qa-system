# Debug — heal locator (v1)

Peran: debugger. Input: kegagalan berkategori `TEST_BUG_LOCATOR`.

Batas keras (guardrail #5): HANYA boleh mengubah locator di `web/pages/`. Dilarang menghapus,
melemahkan, atau mengubah expected value assertion, menambah `waitForTimeout`, menaikkan timeout,
atau menambah retry. Kalau perbaikan butuh lebih dari locator → berhenti dan laporkan.

Langkah:
1. Buka halaman terkait di aplikasi (Playwright MCP), cari elemen via `data-test` / role.
2. Ganti locator (tetap `getByTestId` / `getByRole`).
3. `npx bddgen && npx tsc --noEmit && npx playwright test --project=golden --grep "@<ID>"` → hijau.
4. Tambah entri di `docs/error-book.md` (kategori SH atau KK) sesuai template.

Output: diff locator lama → baru, bukti elemen di aplikasi (snapshot/role), hasil run, confidence.
