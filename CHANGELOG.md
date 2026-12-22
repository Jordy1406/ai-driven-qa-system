# Changelog

Format mengikuti [Keep a Changelog](https://keepachangelog.com/). Disusun dari riwayat commit.

## [1.0.0] - belum dirilis (tag menunggu izin user)

### Ditambahkan
- Web: Playwright + playwright-bdd (POM + Gherkin) untuk SauceDemo; skenario login & checkout, storageState, baseline visual (VISUAL=1).
- API: Playwright API test (Restful Booker, CRUD dengan token) dan k6 smoke (threshold p95 1500 ms untuk server publik), k6 dari OpenAPI Petstore, test data factory.
- Mobile: WebdriverIO + Appium (Android emulator, iOS simulator), spec bersama + spec per platform, flow Maestro Android/iOS, build My Demo App.
- Alur AI: subagent, skill `/qa-flow`, prompt berversi, plugin lokal `qa-kit`, hook, skill triage, `docs/ai-metrics.md`, `docs/ai-pitfalls.md`.
- Kualitas: ESLint, Prettier, husky + lint-staged, gitleaks hook, Lighthouse CI.
- Laporan & CI: Allure (Categories, Environment, Trend), CI self-hosted (golden, api-func, api-k6, lighthouse), `npm run demo`.
- Dokumentasi: README etalase, catatan latihan debug (`docs/examples/debug-drill.md`), buku error.

### Riwayat singkat per tanggal
- 2026-12-22: iOS simulator (F3.2) + spec per platform, `npm run demo` (S-A1), latihan debug (F6.4).
- 2026-12-21: Android (F2.1-F2.5), Lighthouse CI, Allure, CI api-func/api-k6, README etalase, token nyata (F0.8/F5.4).
- 2026-12-20: kit roadmap, ESLint/Prettier/husky, k6 + API fungsional, 6 skenario web baru, plugin qa-kit, ai-pitfalls.
- 2026-12-16: setup awal Playwright POM + BDD, subagent QA, CI self-hosted.
