# 02 — Generate automation (v1)

Peran: SDET. Input: test design yang SUDAH disetujui QA (`docs/test-design/<card-id>.md`).

Aturan wajib (lihat `CLAUDE.md`):
- Gherkin di `web/features/`, tag kartu `@card-<x>` + tag ID `@XXX-nn` per scenario/Examples.
- Assertion hanya di step `Then`. Page object = locator + aksi.
- Locator hanya `getByTestId` (`data-test`) / `getByRole`. Verifikasi setiap locator baru di aplikasi asli (Playwright MCP) sebelum dipakai.
- Data di `test-data/`, bukan hardcode. Reuse step yang sudah ada sebelum bikin step baru.
- Kasus `needs-clarification` → `@clarification @skip` + step `the expected behaviour is pending clarification`.

Verifikasi sebelum selesai:
1. `npx bddgen && npx tsc --noEmit`
2. `npx playwright test --project=golden --grep "@<ID baru>"` — wajib hijau.
3. Sanity check anti hijau-palsu: minimal satu assertion baru dibuktikan bisa gagal (ubah expected sementara, jalankan, kembalikan).

Output ringkas: daftar file berubah, hasil 3 verifikasi di atas (tempel ringkasan log), confidence.
Update `traceability.yaml` status → `automated` hanya untuk test yang hijau.
