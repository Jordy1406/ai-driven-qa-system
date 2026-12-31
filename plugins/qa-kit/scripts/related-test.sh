#!/usr/bin/env bash
# PostToolUse (Write|Edit): setelah edit *.spec.ts, jalankan HANYA test file itu.
# Spec Playwright di api/ dijalankan; spec mobile/ dilewati (butuh emulator/device, jalankan manual).
f=$(jq -r '.tool_input.file_path // empty')
case "$f" in *.spec.ts) ;; *) exit 0 ;; esac
cd "${CLAUDE_PROJECT_DIR:-.}" || exit 0
rel=${f#"$PWD"/}
case "$rel" in
  api/*.contract.api.spec.ts) project=api-contract ;;
  api/*.api.spec.ts) project=api ;;
  mobile/*) jq -n --arg m "qa-kit: $rel butuh device, jalankan manual (npm run test:android / test:ios:sim / test:mac)" '{systemMessage: $m}'; exit 0 ;;
  *) exit 0 ;;
esac
[ -x node_modules/.bin/playwright ] || exit 0 # proyek tanpa Playwright: diam saja
if out=$(npx --no-install playwright test "$rel" --project="$project" --reporter=line 2>&1); then
  jq -n --arg m "qa-kit: test $rel HIJAU" '{systemMessage: $m}'
else
  jq -n --arg m "qa-kit: test $rel MERAH" --arg r "$(printf '%s' "$out" | tail -20)" \
    '{systemMessage: $m, decision: "block", reason: $r}'
fi
exit 0
