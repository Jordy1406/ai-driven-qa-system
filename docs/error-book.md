# Buku Error (Error Book)

Catat setiap kesalahan AI / tooling agar pola berulang bisa dicegah. Satu entri per kejadian.

## Kategori (tetap — jangan tambah tanpa keputusan tim)
| Kode | Kategori | Contoh |
|---|---|---|
| KK | **Konteks kurang** | AI tidak tahu struktur repo / aturan bisnis yang relevan |
| IA | **Instruksi ambigu** | Prompt/kartu bisa ditafsirkan lebih dari satu cara |
| SH | **Selector halusinasi** | AI memakai `data-test` / role yang tidak ada di aplikasi |
| AL | **Assertion lemah** | Test bisa hijau walau perilaku salah |
| TC | **Tool/connector gagal** | MCP/CLI/browser tool error, timeout, tidak tersedia |
| EN | **Environment** | Versi Node/TS/browser, path, network, config |

## Template entri
```
### [YYYY-MM-DD] <judul singkat>
- Kategori: <KK|IA|SH|AL|TC|EN>
- Tugas / kartu:
- Gejala (pesan error / bukti):
- Akar masalah:
- Perbaikan:
- Pencegahan (aturan/guardrail baru?):
- Ditemukan oleh: <AI|QA>   Confidence perbaikan: <tinggi|sedang|rendah>
```

## Entri

### [2026-12-16] TypeScript 7 menolak `moduleResolution: node10`
- Kategori: EN
- Tugas / kartu: setup repo awal
- Gejala: `tsc --noEmit` -> `error TS5108: Option 'moduleResolution=node10' has been removed.`
- Akar masalah: `typescript@latest` = 7.x (compiler native) sudah menghapus `node10`/`node`; template tsconfig lama masih memakainya.
- Perbaikan: `tsconfig.json` -> `"module": "preserve"`, `"moduleResolution": "bundler"` (Playwright tetap mentranspile sendiri).
- Pencegahan: cek major version TS sebelum menyalin tsconfig lama.
- Ditemukan oleh: AI   Confidence perbaikan: tinggi

### [2026-12-16] Risiko "hijau palsu": scenario login bisa lulus walau storageState bocor
- Kategori: AL
- Tugas / kartu: card-login (LGN-01..07)
- Gejala: Halaman `/` SauceDemo tetap menampilkan form login walau cookie `session-username` ada, sehingga test login tidak membuktikan context benar-benar bersih.
- Akar masalah: syarat "login tanpa storageState" tidak punya assertion.
- Perbaikan: step Background `Given I have no active session` meng-assert tidak ada cookie `session-username`. Diverifikasi negatif: tanpa tag `@no-auth`, LGN-01 GAGAL (cookie terdeteksi).
- Pencegahan: setiap precondition lingkungan harus punya assertion eksplisit.
- Ditemukan oleh: AI   Confidence perbaikan: tinggi

### [2026-12-16] CI GitHub Actions tidak jalan: akun terkunci billing
- Kategori: EN
- Tugas / kartu: setup CI (backlog #8)
- Gejala: run `startup_failure` (workflow `path: BuildFailed`); setelah repo public: "The job was not started because your account is locked due to a billing issue."; upload report: "Artifact storage quota has been hit".
- Akar masalah: akun GitHub terkunci billing → repo private tidak bisa menjalankan Actions sama sekali (termasuk self-hosted), GitHub-hosted runner diblok, kuota artifact habis.
- Perbaikan: repo public + self-hosted runner di Mac (`runs-on: [self-hosted, macOS, qa-mac]`), job di-skip untuk PR fork, upload artifact `continue-on-error`. Cadangan: `npm run ci:local`.
- Pencegahan: cek status billing akun sebelum debug file workflow; baca annotation run dulu, bukan menebak dari YAML (2 commit pertama salah arah: versi action).
- Ditemukan oleh: AI   Confidence perbaikan: tinggi (run 49819313102 pass)

### [2026-12-20] ESLint tidak bisa jalan dengan TypeScript 7
- Kategori: EN
- Tugas / kartu: roadmap F0.5/O4 (lint)
- Gejala: `npx eslint .` → `Error: typescript-eslint does not support TS 7.0.` (peer dep `typescript >=4.8.4 <6.1.0`).
- Akar masalah: repo memakai `typescript@latest` (7.x, compiler native); ekosistem lint belum mengejar.
- Perbaikan: turunkan ke `typescript@5.9.3` (sama dengan starter kit). `tsconfig` (`module: preserve`, `bundler`) tetap valid; golden hijau 3x.
- Pencegahan: sebelum menaikkan major TypeScript, cek `npm view typescript-eslint peerDependencies`.
- Ditemukan oleh: AI   Confidence perbaikan: tinggi
