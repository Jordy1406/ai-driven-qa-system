# qa-kit (plugin Claude Code lokal)

| Komponen | File | Dipanggil sebagai |
| --- | --- | --- |
| Skill triage test gagal | `skills/test-failure-triage/SKILL.md` | `/qa-kit:test-failure-triage` |
| Subagent reviewer (read-only) | `agents/test-reviewer.md` | `@agent-qa-kit:test-reviewer` |
| Hook format | `hooks/hooks.json` → `scripts/format.sh` | otomatis setelah Write/Edit file kode (Prettier proyek) |
| Hook penjaga rahasia | `hooks/hooks.json` → `scripts/guard-secrets.sh` | otomatis sebelum Bash/Read/Grep; tolak `.env`, `.env.*.real`, `playwright/.auth` |
| MCP | `.mcp.json` | `plugin:qa-kit:playwright` (@playwright/mcp 0.0.86) |

Butuh `jq` (ada di macOS) dan dependensi proyek (`npm ci`) untuk Prettier.

## Coba lokal
```bash
claude plugin validate ./plugins/qa-kit
claude --plugin-dir ./plugins/qa-kit
# di dalam sesi: /qa-kit:test-failure-triage, /agents, /mcp; setelah mengubah plugin: /reload-plugins
```
