#!/usr/bin/env bash
# PostToolUse (Write|Edit): rapikan file yang baru diedit Claude (Prettier), lalu `eslint --fix` untuk kode .ts.
f=$(jq -r '.tool_input.file_path // empty')
cd "${CLAUDE_PROJECT_DIR:-.}" || exit 0
case "$f" in
  *.ts|*.js|*.mjs|*.json|*.yml|*.yaml)
    npx --no-install prettier --write "$f" >/dev/null 2>&1 || true ;;
esac
case "$f" in
  */node_modules/*|*/.features-gen/*) ;;
  *.ts)
    [ -x node_modules/.bin/eslint ] || exit 0 # proyek tanpa ESLint: diam saja
    if out=$(npx --no-install eslint --fix "$f" 2>&1); then
      jq -n --arg m "qa-kit: eslint --fix OK ($(basename "$f"))" '{systemMessage: $m}'
    else
      jq -n --arg m "qa-kit: eslint menemukan error di $(basename "$f")" --arg r "$(printf '%s' "$out" | tail -15)" \
        '{systemMessage: $m, decision: "block", reason: $r}'
    fi ;;
esac
exit 0
