# OWASP ZAP baseline (S-D3)

Jalankan lokal (Docker Desktop menyala, jangan bersamaan dengan emulator/simulator di Mac 8 GB):

```bash
bash scripts/zap-baseline.sh    # hasil di reports/zap/ (report.html, report.md, summary.md)
```

- Cakupan: spider 1 menit + **passive scan**. Tidak ada active scan/attack. Target hanya `BASE_URL` (SauceDemo).
- Image di-pin ke digest (ZAP 2.17.1).
- Exit code script: 0 = bersih/WARN saja, 1 = ada FAIL, 3 = scan/target/laporan/file rules gagal. Kode 2
  (hanya WARN) tidak muncul karena `-I`. Step CI `zap` memanggil script langsung (tanpa `|| true` /
  `continue-on-error`), jadi exit non-zero memerahkan job.
- Aturan FAIL ada di `security/zap-rules.tsv`.

## Aturan FAIL (USULAN, menunggu persetujuan QA)

Dipilih dari daftar PASS scan 2026-12-25, sebagai gerbang regresi. Yang sekarang WARN tetap WARN.

| ID    | Aturan                          | Alasan                                          |
| ----- | ------------------------------- | ----------------------------------------------- |
| 2     | Private IP Disclosure           | info infrastruktur internal bocor               |
| 10003 | Vulnerable JS Library           | deploy membawa library berkerentanan diketahui  |
| 10023 | Debug Error Messages            | pesan debug/stack bocor                         |
| 10024 | Sensitive Information in URL    | kredensial/token tersimpan di log dan history   |
| 10037 | X-Powered-By leak               | teknologi/versi server terbuka                  |
| 10040 | Mixed Content                   | aset HTTP di halaman HTTPS                      |
| 10062 | PII Disclosure                  | data pribadi muncul di response                 |
| 90022 | Application Error Disclosure    | detail internal di halaman error                |

Risiko: SauceDemo milik pihak ketiga, perubahan di sisi mereka bisa memerahkan job `zap`.

## Bukti lokal 2026-12-25

| Run                                 | FAIL | WARN | PASS | exit |
| ----------------------------------- | ---- | ---- | ---- | ---- |
| baseline 1                          | 0    | 9    | 53   | 0    |
| baseline 2                          | 0    | 10   | 52   | 0    |
| mutasi: aturan 10038 dijadikan FAIL | 1    | 9    | 52   | 1    |
| mutasi: target tidak bisa diakses   | -    | -    | -    | 3    |
| sampel gagal: 90003 dijadikan FAIL  | 1    | 9    | 52   | 1    |
| final: security/zap-rules.tsv       | 0    | 10   | 52   | 0    |
| rules.tsv + 90003 FAIL (`bash -e`)  | 1    | 9    | 52   | 1    |
| mutasi: file rules tidak ada        | -    | -    | -    | 3    |

Jumlah WARN bisa beda antar run: run 2 memunculkan `Missing Anti-clickjacking Header [10020]` yang tidak muncul di run 1.

WARN yang muncul (run 1): 10015 Cache-control, 10021 X-Content-Type-Options, 10027 komentar mencurigakan,
10035 HSTS, 10038 CSP, 10050 cache, 10098 CORS, 10109 aplikasi web modern, 90003 Sub Resource Integrity.
Temuan ini milik situs demo pihak ketiga: catatan belajar, bukan untuk dilaporkan tanpa keputusan QA.

Job `zap` sudah hijau di GitHub Actions (run 51785768649, sebelum ada file rules). Versi dengan file rules
belum jalan di CI (belum di-push).
