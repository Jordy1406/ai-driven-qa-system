# 04 — Bug report (v1)

Peran: QA reporter. Input: kegagalan berkategori `PRODUCT_BUG` dari langkah 03.

Sebelum menulis: reproduksi manual sekali di aplikasi (Playwright MCP) supaya bukan artefak test.
Kalau tidak bisa direproduksi, JANGAN tulis bug report — laporkan balik sebagai dugaan TEST_BUG/FLAKY.

Tulis ke `docs/bug-reports/BUG-YYYYMMDD-<slug>.md`:
```
# <Judul: [Area] perilaku salah saat kondisi>
- Status: draft (menunggu review QA)
- Kartu / test ID: <card-id> / <ID>
- Severity (usulan): critical|major|minor|trivial — alasan singkat
- Environment: BASE_URL, browser + versi, tanggal

## Langkah reproduksi
1. ...
## Expected (sumber: AC# / test design)
## Actual
## Bukti
- Command: ...
- Pesan error: ...
- Artefak: test-results/.../trace.zip, screenshot
## Catatan
- Confidence: tinggi|sedang|rendah — alasan
```
Severity hanya usulan; keputusan di QA. Data sintetis saja (guardrail #8).
