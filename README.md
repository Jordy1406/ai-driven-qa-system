[![tests](https://github.com/Jordy1406/ai-driven-qa-system/actions/workflows/golden.yml/badge.svg)](https://github.com/Jordy1406/ai-driven-qa-system/actions/workflows/golden.yml)

# AI-Driven QA System

**Framework test otomatis web + API + performa + mobile yang dibangun bersama AI (Claude Code), dengan manusia tetap memegang keputusan.**

Playwright + TypeScript + POM + BDD (`playwright-bdd`) untuk https://www.saucedemo.com, API Restful Booker, k6, dan WebdriverIO + Appium (My Demo App).
Panduan lengkap & 8 guardrail AI: [CLAUDE.md](./CLAUDE.md) · aturan menulis test: [AGENTS.md](./AGENTS.md).

![demo](docs/showcase/demo.gif)
<!-- GIF 15 detik direkam user dari `npm run demo` (S-A1) — menyusul -->

## Jalankan dalam 3 perintah
```bash
npm install && npx playwright install chromium
npm run test:golden        # web BDD (SauceDemo)
npm run test:api:func      # API fungsional (Restful Booker)
```
Opsional: `npm run test:api` (k6 smoke), `npm run report` (HTML report).

## Arsitektur
```mermaid
flowchart LR
  REQ[Requirement / user story] -->|/testcase /alur-ai| TC[Test case<br/>docs/examples]
  TC -->|/tocode + review QA| CODE

  subgraph CODE[Kode test]
    WEB[web/<br/>Playwright BDD + POM]
    API[api/<br/>Playwright API + zod/ajv]
    PERF[perf/<br/>k6 smoke]
    MOB[mobile/<br/>WebdriverIO + Appium + Maestro]
  end

  CODE --> RUN{Runner<br/>Playwright / k6 / Appium}
  RUN -->|lulus/gagal deterministik| REP[HTML report / k6 dashboard]
  RUN --> CI[GitHub Actions<br/>self-hosted Mac]
  RUN -->|gagal| TRI[skill test-failure-triage]
  TRI -->|bug aplikasi| BUG[draf bug report<br/>disetujui manusia]
  TRI -->|locator| HEAL[self-healing locator<br/>lewat PR]

  AI[[Claude Code<br/>subagent · skill · hook · MCP]] -.draf.-> TC
  AI -.draf.-> CODE
  QA((QA / manusia)) ==>|keputusan & merge| CODE
```

## Angka (per 2026-12-21)
| Lapisan | Isi | Hasil terakhir |
| --- | --- | --- |
| Web (golden BDD) | 23 test (`playwright test --list --project=golden`), 7 feature | 3x berturut-turut: 64 passed / 3 skipped (`@clarification`), 0 flaky |
| Web visual | 1 baseline (`VISUAL=1`) | lulus, mutasi warna terdeteksi |
| API fungsional | 6 test CRUD + token, data factory | 18/18 (3x) |
| k6 smoke | 2 script (Booking, Petstore) | p95 336 ms / 627 ms (< 1500 ms server publik), 0% gagal |
| CI | job `golden`, `api-func`, `api-k6` | hijau |
| Mobile | WebdriverIO + Appium + Maestro di `mobile/` | Fase 2 sedang berjalan |

**Metrik AI** (dari [docs/ai-metrics.md](docs/ai-metrics.md), S-B1):

| Metrik | Nilai |
| --- | --- |
| Hasil AI yang dicatat | 5 (test case, kode BDD, k6 dari OpenAPI, alur requirement → bug) |
| Lolos review pertama | 5/5 (100%) |
| Baris diubah manual setelah review | 0 |
| Kesalahan AI tercatat (proses) | 3 → 2 jadi aturan baru di AGENTS.md ([ai-pitfalls](docs/ai-pitfalls.md)) |
| Bug nyata ditemukan lewat alur AI | 1 (First Name berisi spasi diterima, [draf](docs/examples/checkout-story/bugreport.md)) |
| Token konteks per sesi | biaya tetap ±36 ribu; `/compact` −81% ([lab token](docs/notes/lab-token.md)) |

## Cara dibangun
Framework ini dibangun dengan bantuan **Claude Code**: AI menulis draf test case, kode, dokumen, dan workflow CI;
saya (QA) yang mereview, menjawab pertanyaan klarifikasi, menentukan threshold, dan memutuskan merge.
Aturan mainnya tertulis di 8 guardrail [CLAUDE.md](./CLAUDE.md), antara lain:
AI tidak menilai lulus/gagal (runner yang menilai), AI tidak mengarang angka SLA,
self-healing hanya menyentuh locator, dan setiap test baru dibuktikan bisa gagal (uji mutasi).
Kesalahan AI dicatat di [docs/ai-pitfalls.md](docs/ai-pitfalls.md), progres harian di [docs/PROGRESS.md](docs/PROGRESS.md).

## Versi teruji (2026-12-21, Mac M2 / macOS)
| Tool | Versi |
| --- | --- |
| Node | v24.24.0 (`.nvmrc`) |
| Playwright | 1.66.0 |
| k6 | v2.4.0 |
| Appium | 4.1.0 (`.appium-version`) |
| Driver Appium | uiautomator2 10.8.6 · xcuitest 13.11.1 · mac2 5.4.0 |
| Maestro | 2.14.0 |
| Xcode | 27.0 (27A266a) |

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
| `npm run smoke` | Smoke: skenario bertag `@smoke` |
| `npm run test:api:func` | API fungsional (Playwright project `api`) |
| `npm run test:api` | k6 smoke Restful Booker (p95 < 1500 ms) |
| `npm run report` | Buka HTML report |
| `npm run typecheck` | bddgen + `tsc --noEmit` |
| `npm run lint` | ESLint |

Definition of done golden suite: `npx bddgen && npx playwright test --project=golden` hijau
(yang di-skip hanya kasus `@clarification @skip`).
