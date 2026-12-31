# Pertanyaan untuk mentor (F3.6) — no. 4, 6, 7 final versi user (2026-12-30)

> Draf dari Claude, disusun dari kejadian nyata di repo ini (`docs/PROGRESS.md`, `docs/ai-pitfalls.md`, `docs/error-book.md`).
> **Tugasmu:** coret yang tidak relevan, ubah ke kalimatmu sendiri, tambah yang muncul saat Minggu 3–4 (Android/iOS). Final paling lambat 16 Jan 2027.
> Urut prioritas: yang paling ingin kamu tanyakan di atas.

## Konteks & token (materi: model, harness & token)
1. Snapshot MCP di aplikasi SPA (SauceDemo) dua kali mengambil halaman **sebelumnya** sebelum kami menambah aturan "tunggu elemen khas halaman". Bagaimana mentor mengatur konteks/aturan agar AI tidak menebak locator dari snapshot yang basi?
2. Dengan Claude Pro (kuota terbatas), strategi apa yang dipakai mentor: kapan `/compact`, kapan `/clear`, dan berapa banyak MCP tool yang wajar aktif sekaligus?

## Cek hasil AI (materi: jalankan & cek hasil AI)
3. Kami menemukan test lama (CHK-05) yang **tetap hijau walau fiturnya rusak** lewat uji mutasi manual. Apakah mentor memakai mutation testing otomatis (mis. Stryker) untuk test buatan AI, atau cukup checklist review?
4. ✅ _(final 2026-12-30: kalimat user, dirapikan jadi pertanyaan)_ Menurut saya AI sangat membantu menjawab seluruh issue dan kendala yang terjadi, supaya code lebih ringan dan efisien, dari logic hingga implementasinya. Tapi bagaimana membuktikannya dengan angka, bukan hanya perasaan? Di `docs/ai-metrics.md` saya baru mencatat "lolos review pertama" dan "baris diubah manual". Metrik apa yang dipakai di tim mentor untuk menunjukkan AI benar-benar menghemat waktu dan membuat code lebih efisien?
   - Sub-pertanyaan: kalau AI benar soal masalahnya tapi salah soal penyebabnya (contoh: risiko data TextEdit hilang), itu dihitung akurat atau tidak?

## Debug & self-healing
5. AI menebak opsi ESLint dari versi lama (config ditolak). Bagaimana mentor memaksa AI membaca dokumentasi versi yang terpasang dulu: lewat CLAUDE.md, skill, atau MCP dokumentasi?
6. ✅ _(final 2026-12-27: ide dari user, dirapikan bersama Claude, disetujui user)_ Saya ingin AI langsung eksekusi test, dan kalau ketemu error, AI solving sendiri sampai sukses. Tapi di repo saya self-healing dibatasi hanya mengubah locator, supaya bug asli tidak ikut "dihijaukan". Di tim mentor, batasnya di mana: error apa saja yang boleh AI perbaiki sendiri sampai hijau, dan kapan AI harus berhenti lalu melapor sebagai bug ke manusia?
   - Sub-pertanyaan: siapa yang menyetujui perubahan locator hasil AI, dan apakah ada batas berapa kali boleh "heal" sebelum dianggap bug?

## Requirement → bug (materi: workflow)
7. ✅ _(final 2026-12-30: pendapat user, dirapikan jadi pertanyaan)_ Saat requirement tidak menjawab (mis. Q2 "First Name berisi spasi saja dianggap terisi?"), kami menandai `@clarification @skip`. Menurut saya AI boleh membuat draf pertanyaan ke PO, supaya komunikasi AI dan PO lebih enak dan flow, logic bisnis, serta sisi teknisnya jadi satu pemahaman. Di repo saya draf itu tetap dicek QA sebelum dikirim. Di tim mentor, bagaimana alurnya: apakah AI boleh mengirim langsung ke PO (mis. lewat Jira/Trello/Slack), atau selalu lewat QA dulu? Bagaimana jawaban PO dicatat supaya jadi acuan test?

## Performance
8. Threshold k6 untuk server publik kami longgarkan ke p95 1500 ms karena latensi dari Indonesia. Bagaimana mentor menentukan threshold awal kalau belum ada SLA tertulis?

## Mobile (isi setelah Minggu 3–4)
9. _…(contoh: locator Android vs iOS yang berbeda, emulator berat di RAM 8 GB)…_
