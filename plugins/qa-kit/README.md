# qa-kit (plugin Claude Code lokal)

| Komponen | File | Dipanggil sebagai |
| --- | --- | --- |
| Skill triage test gagal | `skills/test-failure-triage/SKILL.md` | `/qa-kit:test-failure-triage` |
| Subagent reviewer (read-only) | `agents/test-reviewer.md` | `@agent-qa-kit:test-reviewer` |
| Hook format + lint | `hooks/hooks.json` → `scripts/format.sh` | otomatis setelah Write/Edit file kode (Prettier proyek + `eslint --fix` untuk `*.ts`) |
| Hook test terkait | `hooks/hooks.json` → `scripts/related-test.sh` | otomatis setelah edit `api/*.spec.ts`: jalankan spec itu saja (spec mobile hanya diberi pesan) |
| Hook penjaga rahasia | `hooks/hooks.json` → `scripts/guard-secrets.sh` | otomatis sebelum Bash/Read/Grep; tolak `.env`, `.env.*.real`, `playwright/.auth` |
| MCP | `.mcp.json` | `plugin:qa-kit:playwright` (@playwright/mcp 0.0.86) |

Butuh `jq` (ada di macOS) dan dependensi proyek (`npm ci`) untuk Prettier.

## Coba lokal
```bash
claude plugin validate ./plugins/qa-kit
claude --plugin-dir ./plugins/qa-kit
# di dalam sesi: /qa-kit:test-failure-triage, /agents, /mcp; setelah mengubah plugin: /reload-plugins
```

## Pasang dari marketplace (GitHub)
```bash
claude plugin marketplace add Jordy1406/ai-driven-qa-system --sparse .claude-plugin plugins
claude plugin install qa-kit@ai-driven-qa
```
Selama PR #2 belum di-merge ke `main`, tambahkan nama branch: `Jordy1406/ai-driven-qa-system#chore/install-kit`.
Di dalam sesi Claude Code bisa juga: `/plugin marketplace add Jordy1406/ai-driven-qa-system` lalu `/plugin install qa-kit@ai-driven-qa`.

Hook dan skill mengasumsikan struktur repo seperti repo ini (`api/`, `mobile/`, Prettier/ESLint terpasang lewat `npm ci`).
Di repo lain, hook tetap aman: kalau tool proyek tidak ada, hook diam saja (exit 0).
