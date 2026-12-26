# Plugin, skill, command, subagent, hook, MCP (F5.8)

Materi kelas: **Plugin, skills, MCP & connector**. Draf Claude 2026-12-20 — tulis ulang dengan bahasamu sendiri.

| Istilah | Satu kalimat | Contoh di repo ini |
| --- | --- | --- |
| Command | Prompt tersimpan yang dipanggil manual dengan `/nama`. | `.claude/commands/eksekusi.md` (`/eksekusi`) |
| Skill | Instruksi + file pendukung yang bisa dipanggil manual **atau** dipilih otomatis oleh Claude dari deskripsinya. | `test-failure-triage`, `qa-flow` |
| Subagent | Claude terpisah dengan konteks sendiri, tool & model terbatas; hasilnya saja yang kembali ke sesi utama. | `qa-test-runner` (haiku), `test-reviewer` |
| Hook | Perintah shell yang dijalankan **harness** (bukan model) pada event tertentu; bisa menolak aksi. | `guard-secrets.sh` (tolak baca `.env`), `format.sh` |
| MCP | Server yang menambah tool baru ke Claude lewat protokol standar. | `playwright`, `mobile` di `.mcp.json` |
| Connector | MCP yang di-host & dihubungkan dari akun Claude (Drive, Gmail, GitHub, Trello). | Google Drive (baca spreadsheet showcase) |
| Plugin | Satu paket yang membungkus skill, subagent, hook, dan MCP supaya bisa dipasang/dibagikan sekaligus. | `plugins/qa-kit/` |

## Dampak ke konteks / token
- Nama + deskripsi setiap skill dan subagent **selalu** masuk konteks; isi lengkapnya baru dimuat saat dipakai. Deskripsi pendek = hemat.
- Setiap MCP server menambah daftar tool ke konteks (bisa ribuan token) — angka nyata: lihat `/context` di `docs/notes/ai-basics.md`.
- Hook tidak memakan token model kecuali outputnya dikirim balik ke Claude (mis. alasan `deny`).
- Subagent menghemat konteks sesi utama: log panjang tetap di konteks subagent.
