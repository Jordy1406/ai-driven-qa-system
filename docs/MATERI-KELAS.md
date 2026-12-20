# Peta materi kelas → item roadmap

Kelas: AI-Assisted Testing, online 3 jam, Minggu 17 Januari 2027, 13.30–16.30 WIB.
Semua item di bawah dijadwalkan SEBELUM kelas (lihat "Urutan latihan sebelum kelas" di ROADMAP.md).

## Yang dibawa pulang

| Poin poster | Item roadmap | Bukti di repo |
| --- | --- | --- |
| Bangun framework AI-Assisted Testing-mu sendiri | C0, F0.1–F0.8, F1.1–F1.4, A1–A2, F2.1–F2.5, F3.1–F3.5 | `projects/`, `docs/GAP.md`, test hijau |
| Bikin alur dari requirement sampai laporan bug | F5.1 (`/alur-ai`), `/testcase`, `/tocode`, `/bugreport` | `docs/examples/checkout-story/` |
| Jalankan dan cek hasil AI | F1.4, checklist review di AGENTS.md, subagent `test-reviewer` (F5.8) | `docs/examples/web-ai-test.md`, `review.md` |
| Debug kalau hasilnya ngaco | F5.7 (skill triage), F5.2 (ai-pitfalls), aturan "maks 3 percobaan" di CLAUDE.md | `docs/examples/triage.md`, `docs/ai-pitfalls.md` |

## Materi

| Poin poster | Item roadmap | Bukti di repo |
| --- | --- | --- |
| Model, harness & token | F0.8, F5.4 | `docs/notes/ai-basics.md`, `docs/notes/lab-token.md` |
| Plugin, skills, MCP & connector | F5.8 (plugin + hook + subagent), `.claude/commands` + `.claude/skills`, F0.7 (Playwright MCP, mobile-mcp), F5.5–F5.6 (GitHub MCP sebagai connector) | `plugins/qa-kit/`, `docs/notes/plugin.md`, URL issue di PROGRESS.md |
| AI di SDLC dan STLC | F5.3 | `docs/notes/ai-stlc.md` |
| Praktik bikin & debug workflow | F5.1 (workflow `/alur-ai`), F5.7, F5.8 (hook), CI di Fase 6 (setelah kelas) | `.claude/commands/alur-ai.md`, `docs/examples/` |

## Yang ditunjukkan saat kelas (Fase S sebelum kelas)

| Momen | Item | Materi yang dibuktikan |
| --- | --- | --- |
| Satu perintah semua platform | S-A1 | Framework sendiri |
| Requirement ke bug dalam 5 menit | S-A2 | Alur requirement → laporan bug, connector |
| Locator rusak lalu diperbaiki AI | S-A3 | Debug kalau hasilnya ngaco, skills |
| Hook bekerja saat Claude mengedit | S-C3 | Plugin & hook, harness |
| Angka akurasi AI | S-B1, S-E1 | Jalankan dan cek hasil AI, token |
| Cadangan kalau demo gagal | S-A5, S-E3 | - |

## Menjelang kelas (16 Januari 2027)

- [ ] F3.6 daftar pertanyaan untuk mentor sudah final.
- [ ] `/status` menunjukkan semua item Minggu 1–2 selesai dan 8 item Fase S sebelum kelas selesai.
- [ ] Siapkan: laptop dicas, `claude` sudah login, repo dibuka, emulator & simulator pernah dinyalakan.
- [ ] Tanyakan ke penyelenggara tools AI apa yang dipakai di kelas (kalau berbeda, catat padanannya di `docs/notes/ai-basics.md`).
