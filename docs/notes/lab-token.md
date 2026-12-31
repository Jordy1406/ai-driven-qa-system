# Lab token (F5.4)

Materi kelas: **Model, harness & token**. Angka diambil dari **log usage asli** sesi Claude Code (`usage` di transcript `.jsonl`),
bukan perkiraan. Context per giliran = `input + cache_read + cache_creation` token. Diolah Claude 2026-12-21 atas izin user.

## 1. Sebelum dan sesudah `/compact`
| Titik | Context (token) |
| --- | --- |
| Awal sesi (biaya tetap) | 36.175 |
| Sebelum `/compact` | 364.572 |
| Sesudah `/compact` | 67.600 (**−81%**) |

## 2. Biaya per aksi (kenaikan context setelah satu aksi, sesudah compact)
| Aksi | +Token | Pelajaran |
| --- | --- | --- |
| Membaca **seluruh** spreadsheet Google (Drive `read_file_content`) | +13.127 | baca seluruh dokumen = mahal |
| Memuat 8 skema tool sekaligus (ToolSearch "google sheets") | ±11.400 | tool yang tidak dipakai tetap makan konteks |
| Membaca konfigurasi native kit (5 file sekaligus) | +4.590 | baca seperlunya |
| Daftar item roadmap yang belum selesai (`grep`) | +3.954 | `grep` terarah sudah jauh lebih murah dari baca file utuh |
| **Prompt pendek terarah**: "tampilkan isi ai-basics.md bagian 3 saja" (`awk` 1 bagian) | **+1.268** | |

**Pendek vs panjang:** permintaan terarah ke 1 bagian file (+1,3 ribu) vs permintaan yang membaca dokumen utuh (+13,1 ribu) → selisih ±10x untuk pertanyaan yang sama-sama "lihat isi dokumen".
Catatan jujur: ini perbandingan dua tugas nyata yang berbeda, bukan eksperimen A/B pada tugas yang identik. Untuk A/B murni, jalankan langkah 6–10 di instruksi lab lalu tempel `/usage`.

## 3. Kesimpulan
1. **Isi file & output tool** adalah pemakan konteks terbesar, bukan prompt-nya. Minta bagian (`grep`, `awk`, `| tail -50`), bukan file utuh.
2. **Tool/MCP yang dimuat tapi tidak dipakai tetap dibayar** setiap giliran. Aktifkan MCP seperlunya.
3. `/compact` memangkas ±80% — pakai saat ganti topik di sesi yang sama; `/clear` saat ganti fase.
4. Ringkasan compact bisa kehilangan detail → keputusan & status ditulis ke repo (`docs/PROGRESS.md`, memory), bukan hanya diobrolkan.
5. Biaya tetap ±36 ribu token per sesi baru → jangan terlalu sering membuka sesi baru untuk tugas sangat kecil; kelompokkan.

## 4. Aturan hemat yang ditambahkan
Sudah ada di `CLAUDE.md` bagian "Hemat kuota Claude Pro" (baca seperlunya, `| tail -50`, subset test). Temuan baru (ToolSearch & dokumen Drive utuh) dicatat di sini; belum perlu aturan baru karena sudah tercakup "baca file seperlunya".
