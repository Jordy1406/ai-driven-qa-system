---
description: WAJIB pertama kali - cek kode user yang sudah ada, bandingkan dengan roadmap, tulis docs/GAP.md
argument-hint: "[opsional: folder tertentu]"
---

Tujuan: roadmap menyesuaikan kode user, BUKAN sebaliknya. Jangan mengubah file apa pun selain `docs/SCAN.md`, `docs/GAP.md`, `docs/ROADMAP.md`, `docs/PROGRESS.md` di langkah ini.

1. Jalankan `bash scripts/scan.sh` (hasil di docs/SCAN.md). $ARGUMENTS
2. Dari SCAN, baca seperlunya saja (hemat token): config framework, 1–2 contoh test per framework, 1 page/screen object, workflow CI. Jangan membaca `.env*`.
3. Jalankan test yang sudah ada sekali, versi tercepat (smoke / satu file per framework), untuk tahu baseline: hijau, merah, atau tidak bisa jalan. Kalau perlu device/emulator yang belum siap, catat saja, jangan dipaksa.
4. Tulis `docs/GAP.md` dengan format:

   ## Ringkasan
   3–5 kalimat: apa yang sudah dimiliki user, kondisi test sekarang, keputusan utama.

   ## Peta tool
   | Peran | Di roadmap | Di kode user | Keputusan |
   (web, android, ios, desktop, api fungsional, api performa, mobile cepat, report, CI, lint, AI rules)
   Keputusan default: **pertahankan tool user** kalau perannya sama (mis. Cypress tetap Cypress, Appium Python tetap Python). Tandai `TANYA` kalau ada pilihan penting yang harus diputuskan user (mis. migrasi atau tidak).

   ## Peta path
   | Di roadmap/PLAYBOOK | Path sebenarnya di repo ini |
   (mis. `projects/web/pages` → `e2e/pageobjects`). Saat eksekusi, PLAYBOOK dibaca dengan path dari tabel ini.

   ## Status per item roadmap
   | ID | Status (ADA / SEBAGIAN / BELUM / TIDAK RELEVAN) | Bukti (path file / hasil run) | Yang kurang |
   Semua ID F0.1–F7.3 dan A1–A5.

   ## Temuan kualitas
   Sleep/pause, XPath rapuh, test tanpa assertion, rahasia di kode, test merah. Maksimal 10 poin, urut prioritas.

   ## Rencana penyesuaian
   Daftar perubahan yang diusulkan untuk menyambungkan kode user ke roadmap (script npm yang perlu ditambah, config yang perlu diubah sedikit, file kit yang perlu digabung). Setiap perubahan pada file user yang sudah ada = minta persetujuan dulu.

5. Update `docs/ROADMAP.md`: item yang statusnya ADA dicentang `[x]` dengan catatan ` (sudah ada: <path>)`; item TIDAK RELEVAN ditandai `[-]` dengan alasan. Catat di `docs/PROGRESS.md`.
6. Tampilkan ke user: ringkasan, semua baris `TANYA`, dan 3 item yang akan dikerjakan pertama. Tunggu jawaban untuk setiap `TANYA` sebelum `/eksekusi`.
