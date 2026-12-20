#!/usr/bin/env bash
# PreToolUse (Bash|Read|Grep): tolak akses ke file rahasia (.env, .env.*.real, storageState login).
in=$(cat)
target=$(printf '%s' "$in" | jq -r '[.tool_input.command, .tool_input.file_path, .tool_input.path, .tool_input.pattern] | map(select(. != null)) | join(" ")')
if printf '%s' "$target" | grep -Eq '(^|[/ ])\.env(\.[A-Za-z0-9_-]+)*\.real\b|(^|[/ ])\.env([ "]|$)|playwright/\.auth|\.auth/'; then
  jq -n '{hookSpecificOutput: {hookEventName: "PreToolUse", permissionDecision: "deny",
    permissionDecisionReason: "qa-kit: akses ke file rahasia (.env / .env.*.real / storageState) ditolak (guardrail #8)."}}'
fi
exit 0
