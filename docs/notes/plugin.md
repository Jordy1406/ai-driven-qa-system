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

## Hasil uji F5.8 (2026-12-27)
- `claude plugin validate ./plugins/qa-kit` → ✔ Validation passed (1 skill, 1 agent, 2 hook, 1 MCP).
- `claude -p "/qa-kit:test-failure-triage CHK-10 ..." --plugin-dir ./plugins/qa-kit` → exit 0, klasifikasi "Bug aplikasi yang sudah diketahui" lengkap dengan bukti, tidak ada kode yang diubah.
- Plugin marketplace resmi yang dicoba: **pr-review-toolkit** (anthropics/claude-plugins-official, v1.0.1, scope local). Agent `pr-test-analyzer` dipakai untuk mereview test Mac. Temuan paling penting: `TextEditScreen.closeAllDocuments()` bisa membuang dokumen TextEdit yang belum disimpan.
- Biaya konteks yang selalu terpakai: qa-kit ~186 token, pr-review-toolkit ~2.035 token. Karena tidak dipakai rutin, pr-review-toolkit di-**disable** (`claude plugin disable pr-review-toolkit@anthropic-plugin-directory --scope local`) dan bisa di-enable lagi saat butuh review PR.
