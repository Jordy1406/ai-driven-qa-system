# Prompt 01 — Requirement → test case

Peran: kamu QA engineer senior.
Input: user story + acceptance criteria (AC).
Tugas: buat test case dalam tabel dengan kolom:
ID | Judul | Prasyarat | Langkah | Data | Hasil yang diharapkan | Tipe (positif/negatif/edge) | Prioritas (P1/P2/P3) | Tag (@smoke/@regression) | Layer (UI/API)

Aturan:
- Setiap AC minimal 1 test positif + 1 negatif. Tambahkan edge case yang masuk akal (batas nilai, input kosong, karakter khusus).
- Test yang bisa dibuktikan lewat API ditandai Layer = API (lebih cepat dan stabil daripada UI).
- Jangan mengarang fitur, field, atau pesan error yang tidak disebut. Kalau perlu, tulis di bagian "Pertanyaan terbuka".
- Akhiri dengan: jumlah test per tipe, dan daftar pertanyaan terbuka.
