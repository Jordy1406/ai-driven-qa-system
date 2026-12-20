# SCAN — kondisi kode saat ini

Dibuat: 2026-12-20 18:35 oleh scripts/scan.sh

## Git
- Branch: chore/install-kit
- Jumlah commit: 11
- Remote: git@github.com:Jordy1406/ai-driven-qa-system.git
- File belum di-commit: 1

## Bahasa (jumlah file)
- .ts: 31
- .js: 5
- .mjs: 1
- .yaml: 2
- .yml: 2
- .feature: 2

## Project Node (package.json) dan dependensi testing
- `ai-testing-framework/projects/native/package.json`: @wdio/allure-reporter @wdio/appium-service @wdio/cli @wdio/globals @wdio/local-runner @wdio/mocha-framework @wdio/spec-reporter 
  - scripts: wdio
- `ai-testing-framework/projects/web/package.json`: @axe-core/playwright @playwright/test allure-playwright zod 
  - scripts: test codegen report
- `ai-testing-framework/package.json`: (tidak ada dependensi testing)
  - scripts: setup doctor devices cleanup test:web test:web:smoke test:web:ui test:api:func test:api test:api:load test:android test:android:real test:ios test:ios:sim test:mac test:maestro report lint format typecheck prepare
- `package.json`: @playwright/test 
  - scripts: bddgen test test:golden smoke report typecheck ci:local

## Python / Java / lainnya

## Config framework yang ditemukan
- ai-testing-framework/projects/native/wdio.ios.conf.ts
- ai-testing-framework/projects/native/wdio.android.conf.ts
- ai-testing-framework/projects/native/wdio.shared.conf.ts
- ai-testing-framework/projects/native/tsconfig.json
- ai-testing-framework/projects/native/wdio.mac.conf.ts
- ai-testing-framework/projects/web/tsconfig.json
- ai-testing-framework/projects/web/playwright.config.ts
- ai-testing-framework/.prettierrc
- ai-testing-framework/eslint.config.mjs
- tsconfig.json
- playwright.config.ts

## File test
| Pola | Jumlah | Contoh |
| --- | --- | --- |
| `*.spec.ts` | 6 | ai-testing-framework/projects/native/specs/shared/catalog.spec.ts ai-testing-framework/projects/native/specs/mac/calculator.spec.ts ai-testing-framework/projects/web/tests/inventory.spec.ts  |
| `*.spec.js` | 2 | .features-gen/login.feature.spec.js .features-gen/checkout.feature.spec.js  |
| `*.test.js` | 1 | ai-testing-framework/projects/api/tests/booking.test.js  |
| `*.feature` | 2 | web/features/checkout.feature web/features/login.feature  |
| script k6 | 2 | ./ai-testing-framework/projects/api/tests/booking.test.js ./ai-testing-framework/projects/api/lib/client.js  |
| flow Maestro | 1 | ./ai-testing-framework/maestro/flows/smoke_catalog.yaml  |

## Page / screen object
- web/pages
- ai-testing-framework/projects/native/screens
- ai-testing-framework/projects/web/pages

## CI/CD
- .github/workflows/golden.yml

## File AI / Claude
- CLAUDE.md
- AGENTS.md
- .mcp.json
- .claude/settings.kit.json (versi kit, perlu digabung)
- docs/PROGRESS.kit.md (versi kit, perlu digabung)
- .mcp.kit.json (versi kit, perlu digabung)
- CLAUDE.kit.md (versi kit, perlu digabung)
- .claude/commands: alur-ai.md bugreport.md cek-kode.md eksekusi.md k6.md status.md testcase.md tocode.md 
- .claude/skills: qa-flow test-failure-triage 

## Env & rahasia (nama file saja, isi TIDAK dibaca)
- ai-testing-framework/projects/native/.env.ios.virtual
- ai-testing-framework/projects/native/.env.mac
- ai-testing-framework/projects/native/.env.android.virtual
- ai-testing-framework/projects/native/.env.example
- .env.example

## Aplikasi yang dites

## Penanda pekerjaan
- TODO/FIXME di kode test: 3
- Pemakaian sleep/pause/waitForTimeout: 0
- Locator XPath: 1
