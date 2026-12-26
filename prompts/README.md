# Prompts — alur AI Web 01 → 04

Template prompt berversi. Agent di `.claude/agents/` membaca file ini sebagai format output,
jadi eksperimen v1 vs v2 (backlog #5) cukup dengan menambah file `.v2.md` lalu membandingkan
hasilnya terhadap golden set (`web/features/`). Jangan edit v1 setelah dipakai — buat versi baru.

| Langkah | File | Agent | Input → Output | Gate manusia |
|---|---|---|---|---|
| 01 | `01-analyze-requirement.v1.md` | `qa-requirement-analyst` | kartu → test design + pertanyaan klarifikasi | QA setujui test design |
| 02 | `02-generate-automation.v1.md` | `qa-automation-engineer` | test design → `.feature` + steps + POM | QA review diff |
| 03 | `03-run-and-triage.v1.md` | `qa-test-runner` | suite → hasil run + triase kegagalan | QA cek triase |
| 04 | `04-bug-report.v1.md` | `qa-bug-reporter` | kegagalan produk → draf bug report | QA konfirmasi bug |
| debug | `debug-heal-locator.v1.md` | `qa-debugger` | kegagalan test → perbaikan locator + entri error-book | QA review PR |
