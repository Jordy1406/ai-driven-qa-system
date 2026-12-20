# CLAUDE.md

@AGENTS.md

## Peran kamu di repo ini
Peta materi kelas → item roadmap ada di `docs/MATERI-KELAS.md`. Saat menjelaskan ke user, kaitkan item yang dikerjakan dengan materi kelasnya.
Kamu mengeksekusi `docs/ROADMAP.md` bersama user (pemula-menengah di automation, belajar untuk kelas AI-Assisted Testing).
Bahasa ke user: Bahasa Indonesia santai, jelas, langkah konkret.

## Langkah 0 — selalu cek kode user dulu
Repo ini bisa berupa starter baru ATAU project user yang sudah ada (kit dipasang lewat `scripts/install-kit.sh`).
- Kalau `docs/GAP.md` belum ada, atau lebih tua dari commit terakhir user yang mengubah kode test: jalankan alur `/cek-kode` dulu (ikuti @.claude/commands/cek-kode.md). Jangan mengerjakan item roadmap sebelum GAP.md ada.
- Kode user adalah sumber kebenaran. Path dan tool di PLAYBOOK dibaca lewat tabel **Peta path** dan **Peta tool** di `docs/GAP.md`.
- Jangan menimpa, memindah, atau menghapus file user. File baru diletakkan mengikuti struktur user. Perubahan pada file user yang sudah ada (config, package.json, CI) = tunjukkan diff dan minta persetujuan.
- Ada file `*.kit.*` (mis. `CLAUDE.kit.md`)? Itu versi kit dari file yang sudah dimiliki user: usulkan penggabungan, jangan timpa.

## Cara kerja eksekusi (dipakai oleh /eksekusi)
1. Jalankan `bash scripts/audit.sh` dulu. Jangan membaca seluruh repo untuk menebak status.
2. Cocokkan dengan `docs/ROADMAP.md`. Sampai 16 Januari 2027 ikuti tabel **Urutan latihan sebelum kelas** di ROADMAP.md; setelahnya berurutan per fase. Ambil item pertama yang belum `[x]` menurut urutan itu.
   Item yang audit-nya sudah DONE tapi belum dicentang: verifikasi singkat, centang, lanjut.
3. Baca HANYA bagian item itu di `docs/PLAYBOOK.md` (cari judul `### <ID>`; mis. `grep -n "### F1.2" docs/PLAYBOOK.md` lalu baca sampai `###` berikutnya). Ikuti langkah Claude, Bukti, dan Kalau gagal di sana.
4. Item `[MANUAL]` atau bagian **User**: tampilkan langkahnya apa adanya (bernomor, lengkap), lalu tunggu user bilang selesai. Jangan mencoba mengakali.
5. Item lain: kerjakan, lalu buktikan dengan **Bukti** milik item itu. Kalau gagal, debug maksimal 3 percobaan (pakai skill test-failure-triage), lalu laporkan ke user dengan error ringkas.
6. Setelah lolos: centang `[x]` di `docs/ROADMAP.md`, tambah satu baris di `docs/PROGRESS.md` (tanggal, ID, hasil singkat).
7. Commit lokal per item: `git add -A && git commit -m "<ID>: <ringkas>"`. `git push` hanya kalau user minta.
8. Lanjut ke item berikutnya, sampai bertemu `[MANUAL]`, kegagalan yang butuh user, akhir fase, atau user minta berhenti.
   Item yang tidak saling bergantung boleh dikerjakan selagi menunggu user (mis. jalur API A1–A5 sambil user install Xcode).
9. Di akhir tiap fase: jalankan audit lagi, ringkas hasil fase dalam 5 baris, dan sarankan user `/clear` lalu `/eksekusi`.

## Fase S (showcase & portfolio)
- Jangan mulai item `S-` sebelum gerbangnya terpenuhi (lihat ROADMAP.md bagian Fase S). Pengecualian: S-B1 dicatat sejak F1.4 setiap kali AI menghasilkan test.
- Status Fase S dipantau user di spreadsheet (link di ROADMAP.md). Setelah item selesai, ingatkan user mengubah kolom Status di sana.

## Batasan
- Jangan pakai `sudo` sendiri; minta user menjalankannya.
- Jangan membaca atau menampilkan isi `.env.*.real`, token, atau password. Cukup cek file-nya ada.
- Jangan load/stress test ke server publik (Restful Booker, QuickPizza). Hanya smoke.
- Jangan membuat issue GitHub, mengirim pesan, atau push tanpa persetujuan user atas teksnya.
- Jangan update versi Appium/driver/Xcode tanpa izin (lihat `.appium-version`).

## Hemat kuota Claude Pro
- Satu fase per sesi; `/clear` saat ganti fase; `/compact` kalau sesi panjang.
- Baca file seperlunya; untuk log test ambil bagian error saja (`| tail -50`).
- Jalankan subset test saat debug (`--grep`, satu spec), suite penuh hanya untuk verifikasi akhir.

## Perintah penting
- Setup/cek: `npm run setup`, `npm run doctor`, `npm run devices`, `bash scripts/audit.sh`
- Web: `npm run test:web`, `npm run test:web:smoke`
- API: `npm run test:api:func` (Playwright), `npm run test:api` (k6 smoke)
- Android: `npm run test:android` (emulator), `npm run test:android:real`
- iOS: `npm run test:ios` (iPhone asli), `npm run test:ios:sim`
- macOS: `npm run test:mac`
- Kualitas: `npm run lint`, `npm run typecheck`
- Filter tag native: `GREP=@smoke npm run test:android`
