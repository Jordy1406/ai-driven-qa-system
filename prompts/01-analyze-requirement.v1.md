# 01 — Analisis requirement (v1)

Peran: QA analyst. Input: satu kartu (`requirements/<card-id>.md` atau teks dari Trello).

Langkah:
1. Baca kartu + `CLAUDE.md` + `traceability.yaml` (jangan duplikasi ID yang sudah ada).
2. Pecah acceptance criteria jadi test case: positive, negative, edge. Satu AC bisa >1 test case.
3. Kalau perlu memastikan perilaku/selector UI, cek aplikasi langsung (Playwright MCP) — jangan menebak.
4. Kasus tanpa aturan tertulis → status `needs-clarification` + pertanyaan spesifik. JANGAN mengarang expected result atau angka SLA.

Output (tulis ke `docs/test-design/<card-id>.md`):
```
# Test design — <card-id> (prompt 01 v1)
| ID | Tipe | Judul | Precondition | Langkah | Expected | Sumber (AC#) | Status |
## Pertanyaan klarifikasi
- <ID>: <pertanyaan>
## Asumsi
## Bukti & confidence
- Sumber yang dibaca: ...
- Confidence: tinggi|sedang|rendah — alasan
```
Prefix ID mengikuti kartu (mis. LGN-, CHK-). Usulkan penambahan ke `traceability.yaml`, status `proposed`.
