# F7.2 Allure di GitHub Pages (persiapan)

Tidak memakai `upload-pages-artifact` (kuota artifact penuh). Alurnya, hanya untuk push ke `main`:

1. Job `golden` membuat Allure report (dengan history) lalu menitipkannya di disk runner.
2. Job `pages` menjalankan `scripts/publish-gh-pages.sh`: commit ke branch `gh-pages`, folder `allure/`, tanpa force push.

## Langkah manual (User)

1. Baca dulu soal akses: GitHub Pages di akun gratis butuh repo **publik** (F7.3, setelah `gitleaks detect` bersih).
   Report yang terbit bisa dibaca siapa saja, termasuk screenshot/trace test gagal dan teks step
   (termasuk password demo publik SauceDemo).
2. Review lalu merge `chore/install-kit` ke `main` (keputusan kamu).
3. Pastikan runner self-hosted menyala, tunggu job `golden` dan `pages` selesai (branch `gh-pages` terbentuk).
4. GitHub: Settings -> Pages -> Source: **Deploy from a branch** -> `gh-pages` / `(root)` -> Save.
5. Buka `https://jordy1406.github.io/ai-driven-qa-system/allure/`. Kalau tampil, F7.2 boleh dicentang.

Kalau job `pages` gagal dengan error 403 saat push: cek Settings -> Actions -> General -> Workflow permissions.
Kalau Pages tidak ter-build karena akun masih billing-locked, itu di luar repo: selesaikan billing dulu.

## Bukti lokal 2026-12-25 (remote = bare repo lokal, bukan GitHub)

- Golden 22 passed, 1 skipped; report: 23 test (22 passed, 1 skipped), 2,4 MB.
- Run kedua: trend history 2 titik; file lain di `gh-pages` tetap ada setelah publish.
- Folder tanpa `index.html` -> exit 1; remote salah -> exit 128.
- Belum diverifikasi: job di GitHub Actions dan tampilan di URL Pages.

## Lihat situs secara lokal (tanpa GitHub)

```bash
npm run test:web            # hasil test -> allure-results/
npm run report:pages:local  # bangun situs + sajikan di http://127.0.0.1:8088/allure/ (Ctrl-C berhenti)
```

- `scripts/pages-local.sh` menjalankan `allure-report.sh`, lalu `publish-gh-pages.sh` ke bare repo lokal
  `reports/pages-local/remote.git`, lalu mengekstrak branch `gh-pages` ke `reports/pages-local/site/`.
  `SERVE=0` = hanya bangun; `PORT=...` ganti port. Tidak ada push ke GitHub.
- Buka lewat server, bukan klik ganda `index.html` (Allure memuat data lewat HTTP).
- `allure-results/` tidak dibersihkan otomatis; hapus sebelum test kalau mau report satu run saja.
- Trend bertambah satu titik tiap kali report dibuat, jadi jalankan sekali per run test.

Bukti 2026-12-25: golden 22 passed 1 skipped 2x; `/allure/index.html` 200; `history-trend.json` 7 titik
(2 run terbaru + history lama); tanpa `allure-results/` script gagal (exit 1).
F7.2 belum dicentang: butuh Pages asli.
