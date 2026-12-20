# Dasar AI: model, harness, token (F0.8)

Materi kelas: **Model, harness & token**. Draf oleh Claude 2026-12-20; bagian angka diisi dari `/context` dan `/usage` milik user.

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

## 3. Angka nyata (ISI OLEH USER)

Jalankan di Claude Code lalu tempel hasilnya:

`/context` — tanggal: _isi_
| Bagian | Token | % |
| --- | --- | --- |
| System prompt | _isi_ | _isi_ |
| System tools | _isi_ | _isi_ |
| MCP tools | _isi_ | _isi_ |
| Memory / CLAUDE.md | _isi_ | _isi_ |
| Messages (percakapan) | _isi_ | _isi_ |
| Sisa / free | _isi_ | _isi_ |

`/usage` — tanggal: _isi_
- Pemakaian sesi / 5 jam: _isi_
- Pemakaian mingguan: _isi_

Pengamatan saya: _isi (bagian mana paling besar? apa yang bisa dikurangi?)_

## 4. Kebiasaan hemat token di repo ini

1. Satu fase per sesi, lalu `/clear`; `/compact` kalau sesi sudah panjang.
2. `bash scripts/audit.sh` dulu, bukan membaca seluruh repo untuk menebak status.
3. Baca PLAYBOOK hanya bagian item yang dikerjakan (`### <ID>`).
4. Log test cukup bagian error (`| tail -50`); debug pakai subset (`--grep @LGN-01`), suite penuh hanya untuk verifikasi akhir.
5. Tugas rutin diserahkan ke subagent dengan model lebih murah (mis. `qa-test-runner` = haiku), supaya log panjang tidak masuk konteks sesi utama.
