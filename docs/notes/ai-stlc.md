# AI di SDLC & STLC (F5.3)

Materi kelas: **AI di SDLC dan STLC**. Draf Claude 2026-12-20 dari isi repo ini — **tulis ulang dengan bahasamu sendiri** sebelum kelas (catatan portfolio #2 "Kuasai setiap bagian").

## Posisi testing di SDLC (shift-left)
Di repo ini testing mulai **sebelum kode test ditulis**: user story/kartu (`requirements/`, `docs/examples/checkout-story.md`) langsung dipecah jadi test case (`/testcase`), lengkap dengan pertanyaan klarifikasi untuk PO. Celah requirement ketahuan di tahap analisis (mis. LGN-06, CHK-06, Q1–Q4 di `testcases.md`), bukan saat test gagal di CI. AI mempercepat tiap tahap, tapi runner yang memutuskan lulus/gagal dan manusia yang memutuskan apa yang masuk `main`.

## 6 tahap STLC × AI

| Tahap STLC | Bantuan AI di repo ini | Command / file | Tetap keputusan manusia | Risiko kalau AI dibiarkan sendiri |
| --- | --- | --- | --- | --- |
| 1. Analisis requirement | Pecah AC jadi daftar yang bisa dites, cari celah, tulis pertanyaan klarifikasi | `/testcase`, `qa-requirement-analyst`, `prompts/01-*` | Jawaban klarifikasi (perilaku yang benar), prioritas | Mengarang expected result / pesan error (guardrail #6) |
| 2. Perencanaan test | Usul cakupan per layer (UI/API/perf), peta tool & path, urutan kerja | `/cek-kode` → `docs/GAP.md`, `docs/ROADMAP.md` | Scope, jadwal, threshold & SLA (guardrail #4) | Mengarang angka SLA; memilih tool yang tidak cocok dengan tim |
| 3. Desain test case | Tabel TC positif/negatif/edge, data uji sintetis | `docs/examples/checkout-story/testcases.md`, `test-data/` | Persetujuan TC sebelum dikode (gate `/alur-ai` langkah 1) | Test case tidak menutup AC; data mirip produksi/PII (guardrail #8) |
| 4. Setup environment | Install & cek tools, MCP, CI runner, diagnosa error env | `npm run doctor`, `.mcp.json`, `golden.yml` | Izin sistem (sudo, Accessibility), akun & billing, secrets | Update versi diam-diam; menyentuh kredensial |
| 5. Eksekusi test | Menulis kode test, menjalankan, mentriase kegagalan | `/tocode`, `qa-test-runner`, skill `test-failure-triage` | Lulus/gagal = Playwright/k6 (guardrail #2); review checklist AGENTS.md | Hijau palsu (assertion lemah, mis. CHK-05); "memperbaiki" test dengan melemahkan assertion (guardrail #5) |
| 6. Penutupan & laporan | Draf bug report, ringkasan run, metrik AI, pelajaran | `/bugreport`, `docs/bug-reports/`, `docs/ai-metrics.md`, `docs/ai-pitfalls.md` | Severity final, kirim issue (setelah teks disetujui), merge | Bug report berisi fakta yang tidak ada di bukti; issue terkirim tanpa izin |

## Pelajaran nyata dari repo ini
- Uji mutasi menemukan assertion lemah di golden set (CHK-05) — AI bisa menghasilkan test hijau yang tidak membuktikan apa-apa (tahap 5).
- AI salah membaca halaman SPA dua kali (snapshot terlalu cepat) — bukti tetap harus dicek manusia/aturan (tahap 3–5).
- Keputusan billing/akun GitHub dan izin sistem tidak bisa (dan tidak boleh) diambil AI (tahap 4).
