# OWASP ZAP baseline (S-D3)

Jalankan lokal (Docker Desktop menyala, jangan bersamaan dengan emulator/simulator di Mac 8 GB):

```bash
bash scripts/zap-baseline.sh    # hasil di reports/zap/ (report.html, report.md, summary.md)
```

- Cakupan: spider 1 menit + **passive scan**. Tidak ada active scan/attack. Target hanya `BASE_URL` (SauceDemo).
- Image di-pin ke digest (ZAP 2.17.1).
- WARN tidak memerahkan job. Exit 1 kalau ada aturan FAIL, exit 3 kalau scan/laporan gagal.
- Belum ada aturan FAIL. Kalau QA mau menetapkannya, buat `security/zap-rules.tsv` (`<id><TAB>FAIL<TAB>catatan`).

## Bukti lokal 2026-12-25

| Run                                 | FAIL | WARN | PASS | exit |
| ----------------------------------- | ---- | ---- | ---- | ---- |
| baseline 1                          | 0    | 9    | 53   | 0    |
| baseline 2                          | 0    | 10   | 52   | 0    |
| mutasi: aturan 10038 dijadikan FAIL | 1    | 9    | 52   | 1    |
| mutasi: target tidak bisa diakses   | -    | -    | -    | 3    |

Jumlah WARN bisa beda antar run: run 2 memunculkan `Missing Anti-clickjacking Header [10020]` yang tidak muncul di run 1.

WARN yang muncul (run 1): 10015 Cache-control, 10021 X-Content-Type-Options, 10027 komentar mencurigakan,
10035 HSTS, 10038 CSP, 10050 cache, 10098 CORS, 10109 aplikasi web modern, 90003 Sub Resource Integrity.
Temuan ini milik situs demo pihak ketiga: catatan belajar, bukan untuk dilaporkan tanpa keputusan QA.

Belum diverifikasi: job `zap` belum pernah jalan di GitHub Actions (belum di-push).
