# Metrik AI (S-B1)

Satu baris setiap kali AI menghasilkan test / test case (`/testcase`, `/tocode`, `/alur-ai`, `/k6`, atau setara).
Token diisi user dari `/context` atau `/usage` (AI tidak mengarang angka). Baris diubah manual = `git diff --stat <commit AI> <commit perbaikan>`.

## Ringkasan (rekap berikutnya: 9 Jan 2027)
- Jumlah baris: 5
- Lolos review pertama: 5/5 (100%)
- Kesalahan terbanyak: — (belum ada kesalahan di kode yang dihasilkan; kesalahan proses dicatat di `docs/ai-pitfalls.md`)

## Data
| Tanggal | ID roadmap | Command/prompt | Model | Token | Lolos review pertama | Baris diubah manual | Jenis kesalahan |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-12-20 | F1.3 | Tulis 6 skenario BDD dari ROADMAP F1.3 (setara `/tocode`, tanpa command) | claude-opus-5-5 | _isi_ | ya (semua hijau + uji mutasi merah) | 0 | — |
| 2026-12-20 | F1.4 | `/testcase docs/examples/checkout-story.md` (prompt 01) | claude-opus-5-5 | _isi_ | ya (12 TC, 4 pertanyaan terbuka) | 0 | — |
| 2026-12-20 | F1.4 | `/tocode testcases.md TC-11` → CHK-09 (prompt 02) | claude-opus-5-5 | _isi_ | ya (6/6 checklist) | 0 | — (menemukan assertion lemah di CHK-05 lama) |
| 2026-12-20 | A5 | `/k6` Petstore OpenAPI (2 path) → `perf/tests/petstore.test.js` (prompt 04) | claude-opus-5-5 | _isi_ | ya (6 check hijau, mutasi merah; threshold ditandai bukan SLA) | 0 | — (menyimpang dari template: tanpa `lib/client.js`, alasan di `docs/examples/k6-openapi.md`) |
| 2026-12-21 | F5.1 | `/alur-ai docs/examples/checkout-story.md` langkah 2–5: CHK-10, CHK-11, CHK-06 + review/run/bugreport | claude-opus-5-5 | lihat `docs/notes/lab-token.md` (per-respons tidak dipisah) | ya (6/6 checklist, 2 mutasi merah, 1 bug nyata ditemukan) | 0 | — |
