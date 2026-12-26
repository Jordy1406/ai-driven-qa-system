# Dasar AI: model, harness, token (F0.8)

Materi kelas: **Model, harness & token**. Draf oleh Claude 2026-12-20; angka bagian 3 dari log usage asli sesi (2026-12-21). Tulis ulang dengan bahasamu sendiri.

## 1. Definisi singkat

| Istilah | Artinya (versi sederhana) |
| --- | --- |
| **Model** | "Otak" yang membaca teks lalu menebak teks berikutnya. Beda model = beda kepintaran, kecepatan, dan harga (mis. Opus paling pintar tapi mahal, Haiku cepat dan murah). |
| **Harness** | Program yang membungkus model supaya bisa bekerja: memberi instruksi sistem, membaca file, menjalankan perintah, meminta izin. Model sama + harness beda = hasil bisa beda jauh. |
| **Tool / MCP** | Tangan si model. Tool bawaan (baca file, Bash) dan tool dari server MCP (mis. membuka browser). MCP = standar colokan supaya tool dari pihak lain bisa dipasang ke harness mana saja. |
| **Token** | Potongan teks (kira-kira ¾ kata Inggris; bahasa Indonesia biasanya lebih banyak token per kata). Semua yang dibaca dan ditulis model dihitung dalam token, dan biaya dihitung dari token. |
| **Context window** | Batas berapa token yang bisa "diingat" model dalam satu percakapan: instruksi sistem + CLAUDE.md + daftar tool + seluruh obrolan + isi file yang dibaca. Kalau penuh, isi lama diringkas (`/compact`) atau dibuang (`/clear`). |
| **Kuota** | Batas pemakaian dari paket langganan (mis. per 5 jam / per minggu). Setiap token yang dibaca ulang tiap giliran ikut memakan kuota. |

## 2. Komponen di setup ini

| Komponen | Di repo ini |
| --- | --- |
| Model | `claude-opus-5-5` (sesi utama); subagent memakai `sonnet` / `haiku` (`.claude/agents/`) |
| Harness | Claude Code (extension VS Code) |
| Instruksi proyek | `CLAUDE.md` (8 guardrail + aturan kit), `AGENTS.md` |
| MCP | `playwright` (@playwright/mcp 0.0.86), `mobile` (@mobilenext/mobile-mcp 1.0.21) — `.mcp.json` |
| Skill / command | `.claude/skills/` (qa-flow, test-failure-triage), `.claude/commands/` (cek-kode, eksekusi, …) |
| Subagent | 5 agent QA di `.claude/agents/` |
| Runner (bukan AI) | Playwright, CI di self-hosted runner (guardrail #2) |

## 3. Angka nyata

Sumber: **log usage asli** sesi Claude Code `bba6c255…` (file transcript `~/.claude/projects/<repo>/<sesi>.jsonl`, field `usage` tiap respons model),
diambil Claude 2026-12-21 atas izin user. Context per giliran = `input_tokens + cache_read_input_tokens + cache_creation_input_tokens`.
Ini angka terukur, bukan perkiraan. Rincian per kategori (system prompt / tools / MCP / memory) **hanya** ada di layar `/context` — tempel kalau mau melengkapi.

| Momen (sesi 16–21 Des 2026, model `claude-opus-5-5`) | Context (token) | Catatan |
| --- | --- | --- |
| Giliran pertama sesi | 36.175 | "biaya tetap": system prompt + tools + MCP + CLAUDE.md/AGENTS.md + memory, sebelum ada obrolan |
| Puncak sebelum `/compact` | 364.572 | setelah 2 hari kerja (install kit, F0–F1, A1–A2, F5.x) |
| Tepat setelah `/compact` (20 Des 19.08 WIB) | 67.600 | turun **81%** |
| Saat catatan ini ditulis (21 Des) | 206.727 | naik lagi ±139 ribu dalam ±1,5 hari kerja |
| Total token output model (637 respons) | 594.711 | yang ditulis model: kode, dokumen, perintah |

`/usage` — tanggal: _isi user (Claude tidak bisa membaca kuota paket langganan)_
- Pemakaian sesi / 5 jam: _isi_
- Pemakaian mingguan: _isi_

Pengamatan (dari angka di atas):
- Biaya tetap ±36 ribu token sudah terpakai sebelum mengetik apa pun; tiap MCP/skill/agent baru menambah angka ini.
- Yang membuat context membengkak adalah **percakapan + hasil tool** (isi file, log, output MCP), bukan instruksinya.
- `/compact` sangat efektif (−81%), tapi ringkasan bisa kehilangan detail → simpan keputusan penting di repo (`docs/PROGRESS.md`), bukan hanya di obrolan.

## 4. Kebiasaan hemat token di repo ini

1. Satu fase per sesi, lalu `/clear`; `/compact` kalau sesi sudah panjang.
2. `bash scripts/audit.sh` dulu, bukan membaca seluruh repo untuk menebak status.
3. Baca PLAYBOOK hanya bagian item yang dikerjakan (`### <ID>`).
4. Log test cukup bagian error (`| tail -50`); debug pakai subset (`--grep @LGN-01`), suite penuh hanya untuk verifikasi akhir.
5. Tugas rutin diserahkan ke subagent dengan model lebih murah (mis. `qa-test-runner` = haiku), supaya log panjang tidak masuk konteks sesi utama.
