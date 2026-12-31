# Portfolio (F7.3): draf naskah demo dan post

Status: **draf**, belum direkam dan belum dipublikasikan. Edit dengan gayamu sendiri.
Semua angka di bawah diambil dari `README.md` dan `docs/PROGRESS.md`; cek ulang sebelum dipakai.

## Cek sebelum publik (dicatat 2026-12-25)

- Repo sudah **PUBLIC** sejak 2026-12-16, jadi langkah "jadikan publik" sudah terlewati.
- `gitleaks detect --redact` (termasuk `--log-opts="--all"`): 81 commit, `no leaks found`.
- Riwayat semua branch lokal tidak memuat `.env.*.real`. File env yang ter-commit hanya contoh dan konfigurasi virtual/mac.
- Syarat S-E4 sudah dicentang di ROADMAP (2026-12-22); tag `v1.0.0` masih menunggu izinmu.

## Naskah demo (target 2–3 menit)

Persiapan: nyalakan emulator lebih dulu (cold boot pernah membuat sesi pertama gagal), buka terminal dan README.

| Waktu     | Layar                                                    | Ucapan                                                                                                                                                        |
| --------- | -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0:00–0:20 | README, diagram arsitektur                               | "Ini framework test otomatis web, API, performa, dan mobile. Saya bangun dibantu Claude Code, keputusannya tetap di saya sebagai QA."                         |
| 0:20–1:00 | `npm run demo`                                           | "Satu perintah menjalankan web smoke, API, k6 smoke, dan Android secara paralel. Di latihan saya sekitar 41 detik dengan emulator yang sudah menyala."        |
| 1:00–1:20 | Report Allure                                            | "Hasil web, API, dan mobile digabung. Kegagalan dikelompokkan: locator, environment, data, timing, atau bug aplikasi."                                        |
| 1:20–2:10 | Demo self-healing (`docs/showcase/demo-self-healing.md`) | "Saya rusak satu locator. Test merah, AI menriase dengan bukti, lalu hanya locator yang diperbaiki. Assertion tidak boleh dilemahkan."                        |
| 2:10–2:35 | GitHub Actions                                           | "CI jalan di runner sendiri: golden web, API, contract, k6 smoke, Lighthouse, dan ZAP baseline pasif. Test mobile jalan mingguan atau kalau PR diberi label." |
| 2:35–2:50 | `CLAUDE.md` bagian guardrail                             | "Runner yang menentukan lulus atau gagal, bukan AI. AI tidak boleh mengarang angka SLA. Setiap test baru harus terbukti bisa gagal."                          |

## Draf post singkat

> Saya membangun framework test otomatis untuk latihan: web (Playwright + BDD), API, k6 smoke, dan mobile (WebdriverIO + Appium, Maestro), dibantu Claude Code.
>
> Yang paling saya pelajari bukan soal seberapa cepat AI menulis test, tapi soal cara mengeceknya:
>
> - setiap test baru dirusak dulu sampai merah, baru dipercaya;
> - self-healing hanya boleh menyentuh locator, tidak boleh assertion;
> - lulus atau gagal ditentukan runner, bukan AI.
>
> Pernah kejadian: satu test lama tetap hijau saat bug disimulasikan, karena assertion-nya lemah. Ketahuan waktu test baru dari AI diuji mutasi.
>
> Aplikasi yang dites adalah aplikasi latihan (SauceDemo, My Demo App), bukan sistem produksi.
>
> Repo: https://github.com/Jordy1406/ai-driven-qa-system

## Angka cadangan kalau ditanya

- Web golden: 3x berturut-turut 64 passed / 3 skipped (`@clarification`), 0 flaky (README, per 2026-12-21).
- Android: 8 test native, hijau 3x berturut (2026-12-21). iOS simulator: 6/6 spec file, 6 passing / 3 skipped (2026-12-22).
- Lighthouse halaman login: performa 0,99, aksesibilitas 1,0 (lokal; budget di config adalah angka contoh, bukan SLA).
- Metrik AI: 5 hasil dicatat, 5/5 lolos review pertama (`docs/ai-metrics.md`). Sampelnya kecil, jangan digeneralisasi.

## Jangan diklaim

- iPhone asli belum hijau (F3.4); iOS baru terbukti di simulator, dan checkout iOS dilewati.
- Jadwal mingguan job mobile belum pernah jalan (aktif setelah merge ke main).
- Aturan FAIL ZAP dan threshold k6 di server publik adalah keputusan latihan, bukan SLA produk.

## Bagian user (belum dilakukan)

1. Rekam demo mengikuti tabel di atas (QuickTime: File > New Screen Recording).
2. Edit draf post, lalu publikasikan.
3. Centang F7.3 di `docs/ROADMAP.md`.
