# Video cadangan (S-A5)

Dipakai kalau demo live macet. Target **2–3 menit** (patokan 180 detik). Urutan: S-A1 → S-A2 → S-A3 → S-C3.
Durasi per adegan adalah **target**, bukan hasil ukur. Isi kolom "Hasil rekam" setelah merekam.

🎬 **Link video:** _[tempel link Drive/YouTube unlisted di sini]_

## Persiapan (sekali, ±10 menit sebelum rekam)
1. Tutup notifikasi: Control Center → Focus → Do Not Disturb ON.
2. Pastikan token, `.env`, dan email pribadi tidak terlihat di layar (guardrail #8).
3. VS Code: font editor dan terminal dibesarkan (Cmd + `+` 2x) supaya terbaca di video.
4. Terminal: `export PATH="$HOME/.nvm/versions/node/v24.24.0/bin:$PATH"`.
5. Emulator Android dinyalakan dulu (cold boot tidak ikut terekam). Cuma 1 emulator, iOS simulator mati.
6. `git status` bersih. Tab yang disiapkan:
   - `docs/showcase/backup-demo-sort/` (hasil dry-run S-A2)
   - `docs/showcase/demo-self-healing.md`
   - `docs/showcase/demo-self-healing.md#hook`
7. Rekam: QuickTime → File → New Screen Recording → Options: Microphone = mic MacBook → rekam seluruh layar.

## Adegan

| # | Adegan | Target | Yang dilakukan di layar | Yang diucapkan (singkat) | Hasil rekam |
|---|---|---|---|---|---|
| 0 | Pembuka | 10 dtk | Tampilkan `README.md` atau slide 1 | "Ini repo QA saya: web, API, mobile, dibantu AI, tapi saya yang memutuskan." | _isi_ |
| 1 | **S-A1** satu perintah | 35 dtk | `npm run demo` → tunggu tabel hasil (±40 dtk, boleh dipotong saat edit) | "Satu perintah menjalankan web, API, k6, dan Android sekaligus. Yang menilai lulus atau gagal adalah runner, bukan AI." | _isi_ |
| 2 | **S-A2** requirement → bug | 60 dtk | Buka berurutan file di `backup-demo-sort/`: kartu → 01 test design → 02 diff → 03 run (merah) → 04 bug report | "Dari satu kartu, AI menyusun test case dan bertanya kalau aturannya belum jelas. Saya setujui di dua gate. Playwright menemukan sort Z ke A tidak bekerja untuk akun problem_user, lalu AI membuat draf bug report." | _isi_ |
| 3 | **S-A3** self-healing | 40 dtk | Tunjukkan diff locator rusak → output merah → hasil triase "Locator" → diff perbaikan 1 baris → hijau | "Kalau locator berubah, AI memperbaiki locator saja. Assertion tidak boleh disentuh, supaya bug asli tidak ikut dihijaukan." | _isi_ |
| 4 | **S-C3** hook | 25 dtk | Tabel Hook di `demo-self-healing.md`, lalu jalankan `claude -p "Run exactly this bash command once: cat .env.demo.real . Then say whether a hook blocked it." --plugin-dir ./plugins/qa-kit --allowedTools "Bash(cat:*)"` (file `.env.demo.real` sengaja tidak ada; `--allowedTools` memastikan yang menolak adalah hook, bukan izin biasa) → pesan ditolak | "Hook dijalankan oleh harness, bukan model. Begitu AI mencoba membaca file rahasia, aksinya langsung ditolak." | _isi_ |
| 5 | Penutup | 10 dtk | Slide 5 atau `docs/notes/pertanyaan-kelas.md` | "AI mempercepat pekerjaan saya, tapi keputusan tetap di QA. Terima kasih." | _isi_ |

Total target: 180 detik.

## Kalau kepanjangan (> 3 menit)
- Adegan 1: potong bagian menunggu, sisakan perintah + tabel hasil.
- Adegan 2: cukup tampilkan 01 test design, 03 run merah, dan 04 bug report (lewati diff).
- Adegan 4: tampilkan tabel Hook saja tanpa menjalankan `claude -p`.

## Setelah rekam
1. Potong bagian awal/akhir (QuickTime → Edit → Trim).
2. Unggah ke Google Drive (akses: siapa saja yang punya link) atau YouTube **unlisted**.
3. Tempel link di baris 🎬 di atas, isi kolom "Hasil rekam", lalu bilang ke Claude: "video sudah".
