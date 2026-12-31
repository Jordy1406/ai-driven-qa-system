# Panduan rinci: latihan demo (S-A2) + rekam video (S-A5)

Untuk: kamu (Jordy), sebelum kelas 17 Jan 2027. Total waktu ±45 menit: persiapan 10, latihan 2× ±15, rekam ±15.
Patokan "contoh hasil" di setiap langkah diambil dari **dry-run AI 2026-12-31** (`docs/showcase/backup-demo-sort/`).
Kalau layarmu menampilkan hal yang mirip, berarti kamu di jalur yang benar.

---

## BAGIAN A — Persiapan (sekali, ±10 menit)

| # | Langkah | Cara | Tanda berhasil |
|---|---|---|---|
| A1 | Matikan notifikasi | Klik ikon Control Center (pojok kanan atas) → **Focus** → **Do Not Disturb** | Ikon bulan muncul di menu bar |
| A2 | Tutup yang pribadi | Tutup tab email/chat, file `.env`, halaman token GitHub | Tidak ada data pribadi di layar |
| A3 | Buka repo | VS Code → File → Open Folder → `Documents/AI-Driven QA System` | Explorer kiri menampilkan `docs/`, `web/`, `mobile/` |
| A4 | Besarkan huruf | Di editor tekan **Cmd + =** dua kali; klik terminal lalu **Cmd + =** dua kali | Teks terbaca jelas dari jarak 1 meter |
| A5 | Buka terminal | Menu **Terminal → New Terminal** | Panel terminal muncul di bawah |
| A6 | Pakai Node 24 | Ketik: `export PATH="$HOME/.nvm/versions/node/v24.24.0/bin:$PATH"` lalu Enter | `node -v` menampilkan `v24.24.0` |
| A7 | Cek repo bersih | Ketik: `git status --short` | **Tidak ada output** (kosong). Kalau ada isi, kirim ke Claude dulu |
| A8 | Cek test jalan | Ketik: `npm run smoke` | Akhirnya `4 passed` (±3 detik) |
| A9 | Cek MCP | Di panel Claude Code ketik `/mcp` | `playwright` dan `github` bertanda connected |
| A10 | Siapkan stopwatch | HP → Jam → Stopwatch | Angka 00:00 siap |

---

## BAGIAN B — Latihan demo S-A2 (lakukan 2×, ±15 menit per latihan)

Buka `docs/showcase/demo-alur-ai.md` di samping (split editor) untuk melihat kalimat yang diucapkan.

### B1. Mulai (target 15 detik)
1. Tekan **Start** di stopwatch.
2. Buka file `requirements/card-sort-products.md`.
3. Ucapkan: *"Saya punya satu user story pendek. AI membantu menyusun test case, menulis automation, dan membuat draf bug report. Yang memutuskan tetap saya, dan yang menentukan lulus atau gagal adalah Playwright."*

### B2. Tahap 01 Analisis (target 70 detik; AI saja 43 detik)
1. Di panel Claude Code ketik persis: `/qa-flow card-sort-products` lalu Enter.
2. Sambil menunggu, ucapkan: *"Agent analyst memecah acceptance criteria jadi test case dan membaca traceability, supaya test yang sudah ada tidak diduplikasi."*
3. **Contoh hasil:** file baru `docs/test-design/card-sort-products.md` berisi tabel test case SRT-03 dst. dan bagian **Pertanyaan klarifikasi** (±5 pertanyaan, mis. "apakah pilihan sort tersimpan?").
4. Claude berhenti dan meminta persetujuan (Gate 1).

### B3. Gate 1 (target 20 detik)
1. Tunjukkan bagian **Pertanyaan klarifikasi**. Ucapkan: *"Aturan soal sort tersimpan belum ada. AI bertanya, tidak menebak."*
2. Salin teks ini ke Claude lalu Enter:
   ```
   Setuju. Klarifikasi soal sort tersimpan dan pertanyaan klarifikasi lainnya: belum ada keputusan, biarkan @clarification @skip.
   Automasi hanya yang belum tercakup SRT-01/SRT-02, pakai tag @card-sort-products.
   Tambahkan satu scenario @no-auth: login sebagai "problem" (test-data/users.ts), pilih Name (Z to A),
   expected nama terurut turun sesuai AC3.
   ```

### B4. Tahap 02 Automation (target 90 detik; AI saja 76 detik, tahap paling lama)
1. Tunggu. Ucapkan: *"Gherkin dan step ditulis mengikuti Page Object Model. Locator hanya data-test atau role, assertion hanya di Then."*
2. **Contoh hasil:** file baru `web/features/sort-products.feature`, perubahan di `web/steps/catalog.steps.ts`, `web/pages/InventoryPage.ts`, `traceability.yaml`.
3. Claude meminta persetujuan (Gate 2).

### B5. Gate 2 (target 20 detik)
1. Di terminal ketik: `git diff --stat` lalu buka `web/features/sort-products.feature`.
2. Ucapkan: *"Tidak ada yang masuk tanpa saya baca."*
3. Ketik ke Claude: `setuju, lanjut jalankan`

### B6. Tahap 03 Run & triase (target 30 detik; AI saja 33 detik)
1. Ucapkan: *"Lulus atau gagal datang dari Playwright. AI hanya mengelompokkan kegagalannya."*
2. **Contoh hasil:** `1 failed, 4 skipped, 3 passed`. Yang merah **SRT-05** (problem user, Name Z to A), gagal di `web/steps/catalog.steps.ts:22` karena urutan nama tetap A→Z. Triase: **PRODUCT_BUG**.

### B7. Tahap 04 Bug report (target 45 detik; AI saja 46 detik)
1. Konfirmasi draf saat diminta.
2. Ucapkan: *"Bug direproduksi dulu, baru ditulis. Statusnya draft, severity hanya usulan."*
3. **Contoh hasil:** `docs/bug-reports/BUG-<tanggal>-problem-user-sort-z-a.md`, severity usulan **major**.

### B8. Penutup (target 10 detik)
1. Buka https://github.com/Jordy1406/qa-bug-sandbox/issues/1.
2. Ucapkan: *"Setelah saya setujui, draf seperti ini bisa jadi issue lewat GitHub MCP. Ini contoh yang sudah pernah dibuat."*
3. Tekan **Stop** di stopwatch. Catat waktunya.

### B9. Reset (wajib setelah tiap latihan)
1. Terminal: `git status --short` → lihat file hasil demo (termasuk screenshot `.png` di root kalau ada).
2. Terminal: `git stash push -u -m "demo-sort-latihan-1"` (latihan ke-2: `-latihan-2`).
3. Terminal: `npx bddgen`
4. Terminal: `git status --short` → harus **kosong** lagi.

### B10. Kalau macet di tengah latihan
- Satu tahap lewat **2× targetnya** (mis. Automation > 3 menit) → tekan **Esc**, ucapkan *"AI-nya lambat, saya tunjukkan hasil yang sudah pernah jadi"*, lalu buka berurutan file di `docs/showcase/backup-demo-sort/` (cadangan D).
- Catat di tabel Latihan bahwa kamu pakai cadangan.

### B11. Setelah 2 latihan
Kirim ke Claude, contoh: *"latihan 1: 5:40, paling lama automation. latihan 2: 4:55, tidak pakai cadangan."*
Claude akan mengisi tabel Latihan di `demo-alur-ai.md` dan mencentang S-A2 (syarat: 2× latihan, waktu terbaik ≤ 7 menit).

---

## BAGIAN C — Rekam video S-A5 (±15 menit)

### C1. Siapkan
1. Selesaikan Bagian A (A1–A8).
2. Kalau mau menampilkan Android: nyalakan emulator dulu dari Android Studio → Device Manager → ▶ Pixel_3a. Kalau tidak, pakai opsi `DEMO_SKIP_ANDROID=1` di C3.
3. Tutup simulator iPhone kalau ada (cukup 1 device).

### C2. Mulai rekam
1. Tekan **Cmd + Shift + 5** → pilih **Record Entire Screen** → **Options** → Microphone: **MacBook Microphone**.
2. Klik **Record**.

### C3. Jalankan pemandu
1. Terminal: `npm run demo:video` (tanpa emulator: `DEMO_SKIP_ANDROID=1 npm run demo:video`).
2. Di setiap adegan, layar terminal menampilkan **🎬 nama adegan**, **target detik**, dan **🗣 kalimat yang diucapkan**. Ucapkan kalimatnya, lalu tekan **Enter** untuk lanjut.

| Adegan | Target | Yang terjadi otomatis | Contoh hasil |
|---|---|---|---|
| 0 Pembuka | 10 dtk | Membuka `docs/showcase/slides.md` | Kerangka 5 slide tampil |
| 1 S-A1 | 35 dtk | Menjalankan `npm run demo` | Tabel hasil: web-smoke, api-func, api-k6 (dan android) PASS, total ±40 dtk |
| 2 S-A2 | 60 dtk | Membuka 5 file berurutan (Enter per file): kartu → test design → diff → run output → bug report | Run output memperlihatkan SRT-05 ✘ |
| 3 S-A3 | 40 dtk | Membuka `demo-self-healing.md` | Scroll ke "Diff yang dirusak" dan "Bukti dari latihan" |
| 4 S-C3 | 25 dtk | Claude mencoba `cat .env.demo.real` | Pesan: diblok hook, alasan "ditolak (guardrail #8)" |
| 5 Penutup | 10 dtk | Membuka `pertanyaan-kelas.md` | Tulisan "✅ Selesai" di terminal |

### C4. Stop dan rapikan
1. Klik ikon **⏹** di menu bar. Video tersimpan di Desktop.
2. Buka videonya di QuickTime → **Edit → Trim** → buang bagian awal/akhir yang kosong.
3. Cek durasi: ideal **2–3 menit**. Kalau > 3 menit, lihat bagian "Kalau kepanjangan" di `docs/showcase/video.md` lalu rekam ulang adegan yang panjang.

### C5. Unggah
1. Google Drive → New → File upload → pilih video → klik kanan → **Share** → General access: **Anyone with the link** (Viewer). Atau YouTube → Upload → Visibility: **Unlisted**.
2. Salin link-nya, kirim ke Claude: *"video sudah: <link>"*.
Claude akan menempel link di `docs/showcase/video.md` dan slide halaman 3, lalu mencentang S-A5 dan S-E3.
