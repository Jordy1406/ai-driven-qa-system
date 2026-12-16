# AI-Driven QA System

Playwright + TypeScript + POM + BDD (`playwright-bdd`) untuk https://www.saucedemo.com.
Panduan lengkap & guardrail AI: lihat [CLAUDE.md](./CLAUDE.md).

## Setup
```bash
npm install
npx playwright install chromium
cp .env.example .env   # opsional
```

## Perintah
| Perintah | Fungsi |
|---|---|
| `npm run bddgen` | Generate test dari file `.feature` |
| `npm test` | bddgen + semua project |
| `npm run test:golden` | bddgen + `playwright test --project=golden` |
| `npm run smoke` | Smoke: `@LGN-01` dan `@CHK-01` |
| `npm run report` | Buka HTML report |
| `npm run typecheck` | bddgen + `tsc --noEmit` |

Definition of done golden suite: `npx bddgen && npx playwright test --project=golden` hijau
(yang di-skip hanya kasus `@clarification @skip`).
