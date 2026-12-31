# Slide show-and-tell (S-E3), DRAF kerangka

> Draf dari Claude, menunggu persetujuan user. Setiap halaman: judul + maksimal 3 poin.
> Semua angka diambil dari repo (sumber ditulis di tiap poin). Tidak ada angka karangan.
> Final setelah S-A5 (video) ada: link video diisi di halaman 3.

---

## 1. Masalah: AI bisa bikin test cepat, tapi bisa dipercaya nggak?
- AI bisa menulis test dalam hitungan menit, tapi bisa salah locator, menebak expected result, atau "menghijaukan" bug.
- Target: alur requirement → test → run → bug report yang dibantu AI, tapi **manusia tetap yang memutuskan**.
- Studi kasus: SauceDemo (web), Restful Booker/Petstore (API), app demo (Android/iOS), Calculator/TextEdit (macOS).

## 2. Arsitektur: satu repo, banyak platform, 8 guardrail
```mermaid
flowchart LR
  R[requirements/*.md] --> A[Claude Code: agent 01-04 + skill + MCP]
  A -->|draf| H{Review QA}
  H -->|setuju| T[Test: Playwright BDD / WebdriverIO+Appium / k6 / ZAP]
  T --> CI[GitHub Actions, runner self-hosted Mac]
  CI --> Rep[Allure report] --> B[Bug report → GitHub issue]
```
- Runner (Playwright/Appium/k6) yang menilai lulus/gagal, bukan AI (guardrail #2).
- Traceability lewat tag Gherkin + `traceability.yaml`; hook menolak baca rahasia (guardrail #8).

## 3. Demo: requirement → bug dalam 5 menit
- Live: kartu `requirements/card-sort-products.md` → test design → test → run → bug (`problem_user` sort Z→A tidak bekerja).
- Self-healing: locator rusak diperbaiki, assertion tidak disentuh (guardrail #5).
- 🎬 **Video cadangan:** _[link diisi setelah S-A5, lihat `docs/showcase/video.md`]_

## 4. Angka (sumber: `docs/ai-metrics.md`, CI)
- Test buatan AI lolos review pertama: **5/5** (sampel kecil, rekap berikutnya 9 Jan 2027).
- Baris diubah manual: **0** di 5 baris data; 1 bug nyata ditemukan (CHK-10 → issue di repo private).
- CI terakhir: 6 job hijau (golden, api-func, api-contract, k6 smoke, lighthouse, zap); Android + iOS hijau di run mobile.

## 5. Pelajaran + pertanyaan
- AI salah dengan cara yang bisa ditebak → jadikan aturan (`docs/ai-pitfalls.md`, terulang 2x = aturan baru di `AGENTS.md`).
- Uji mutasi wajib: reviewer AI benar soal risiko data TextEdit hilang, tapi salah soal penyebabnya; mutasi yang membuktikan.
- Pertanyaan ke mentor: batas self-healing vs lapor bug (lihat `docs/notes/pertanyaan-kelas.md` no. 6).
