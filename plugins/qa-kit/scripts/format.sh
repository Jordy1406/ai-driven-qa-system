#!/usr/bin/env bash
# PostToolUse (Write|Edit): rapikan file kode yang baru diedit Claude dengan Prettier milik proyek.
f=$(jq -r '.tool_input.file_path // empty')
case "$f" in
  *.ts|*.js|*.mjs|*.json|*.yml|*.yaml)
    cd "${CLAUDE_PROJECT_DIR:-.}" && npx --no-install prettier --write "$f" >/dev/null 2>&1 || true ;;
esac
exit 0
