---
description: Cek kondisi repo vs docs/ROADMAP.md lalu kerjakan item yang belum selesai, berurutan, mengikuti docs/PLAYBOOK.md
argument-hint: "[opsional: ID atau fase, mis. F1, A3, F2.2]"
---

Eksekusi roadmap sesuai aturan di CLAUDE.md bagian "Cara kerja eksekusi".

0. Kalau `docs/GAP.md` belum ada: jalankan dulu alur @.claude/commands/cek-kode.md, tampilkan hasilnya, dan tunggu jawaban user untuk setiap `TANYA`. Setelah itu baru lanjut.
1. Jalankan `bash scripts/audit.sh`, baca @docs/GAP.md (Peta tool & Peta path) dan @docs/ROADMAP.md. Kalau audit tidak cocok dengan struktur user, percayai GAP.md + bukti dari file nyata.
2. Kalau ada argumen (`$ARGUMENTS`), mulai dari ID/fase itu. Kalau kosong, mulai dari item pertama yang belum `[x]` menurut tabel **Urutan latihan sebelum kelas** (sampai 16 Januari 2027) atau urutan fase (setelahnya).
3. Tampilkan ringkasan singkat:
   - fase sekarang dan progres (selesai/total),
   - 3 item berikutnya yang akan dikerjakan,
   - item `[MANUAL]` terdekat,
   - sisa hari menuju kelas (17 Januari 2027).
4. Untuk tiap item: baca bagian `### <ID>` di docs/PLAYBOOK.md saja → kerjakan → buktikan → centang di ROADMAP.md → catat di docs/PROGRESS.md → commit lokal.
5. Berhenti saat: ketemu langkah **User**/`[MANUAL]` (tampilkan langkah bernomor lengkap), gagal 3x (laporkan error ringkas + dugaan penyebab + usulan), atau satu fase selesai (ringkas hasil, sarankan `/clear` lalu `/eksekusi`).
