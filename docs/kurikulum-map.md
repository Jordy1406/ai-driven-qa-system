# Peta kelas "AI-Assisted Testing" ↔ repo ini

Kelas: Minggu, 17 Jan 2027, 13.30–16.30 WIB (Kelas Otomesyen). Dipakai untuk belajar duluan
dan menyiapkan pertanyaan. ✅ ada · 🟡 sebagian · ⬜ belum.

## Yang dibawa pulang
| Target kelas | Di repo | Status |
|---|---|---|
| Bangun framework AI-Assisted Testing sendiri | Playwright + BDD + POM, `CLAUDE.md` + 8 guardrail, agent & skill di `.claude/` | ✅ kerangka; 🟡 belum diuji end-to-end |
| Alur dari requirement sampai laporan bug | `prompts/01→04`, agent 01→04, `/qa-flow`, `requirements/`, `docs/test-design/`, `docs/bug-reports/` | 🟡 belum ada kartu di `requirements/` |
| Jalanin dan cek hasil AI | Runner deterministik (guardrail #2), `qa-test-runner`, golden set sebagai pembanding, CI `golden.yml` | 🟡 CI belum pernah jalan di GitHub |
| Debug kalau hasilnya ngaco | `qa-debugger`, `docs/error-book.md` (6 kategori) | 🟡 2/10 entri |

## Materi
| Materi | Di repo | Yang perlu dipelajari / dicoba |
|---|---|---|
| Model, harness & token | `docs/token-log.md`; agent memakai model berbeda (haiku untuk runner, sonnet untuk lainnya) | Jalankan kartu yang sama dengan 2 model/harness, isi token dari dashboard usage |
| Plugin, skills, MCP & connector | Skill `qa-flow`, 5 subagent, MCP `playwright` | Connector Trello & GitHub (dari app Claude); bikin 1 skill sendiri dari nol |
| AI di SDLC dan STLC | Guardrail + gate manusia di tiap langkah | Tulis catatan: fase STLC mana yang dibantu AI, mana yang tetap keputusan manusia |
| Praktik bikin & debug workflow | `/qa-flow` + gate STOP | Jalankan `/qa-flow card-login`, catat yang ngaco di error-book |

## Pertanyaan untuk mentor (isi sendiri)
- 
