---
name: qa-flow
description: Jalankan alur QA AI-assisted 01→04 (requirement → test design → automation → run & triase → bug report) untuk satu kartu, dengan gate persetujuan manusia di tiap langkah. Pakai saat user bilang "/qa-flow <card-id>" atau minta memproses kartu baru end-to-end.
---

# qa-flow

Argumen: `<card-id>` (mis. `card-login`) dan opsional `--from <01|02|03|04>` untuk melanjutkan.

Orkestrasi (delegasi ke subagent di `.claude/agents/`, jangan kerjakan langsung):

1. **01** — panggil `qa-requirement-analyst` dengan `requirements/<card-id>.md`.
   Tampilkan ringkasan test design + pertanyaan klarifikasi. **STOP: minta QA setujui / jawab klarifikasi.**
2. **02** — setelah disetujui, panggil `qa-automation-engineer`. Tampilkan file berubah + hasil verifikasi.
   **STOP: minta QA review diff.**
3. **03** — panggil `qa-test-runner` untuk tag kartu (`--grep "@<card-id>"`). Tampilkan tabel triase.
4. **04** — untuk tiap `PRODUCT_BUG` panggil `qa-bug-reporter`; untuk `TEST_BUG_LOCATOR` panggil `qa-debugger`.
   Sisanya kembalikan ke QA. **STOP: QA konfirmasi bug report & perbaikan.**

Di akhir:
- Tambah satu baris di `docs/token-log.md` per langkah (model + harness diisi; kolom token & biaya
  biarkan `_isi_` — angka diisi manusia, guardrail #4).
- Tambah log harian singkat di `docs/PROGRESS.md`.

Aturan: jangan lompati gate STOP, jangan commit/push, setiap ringkasan ke user wajib membawa bukti + confidence (guardrail #7).
