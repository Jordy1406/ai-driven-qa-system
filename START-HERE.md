# START HERE

Ada dua cara pakai. Pilih yang sesuai kondisimu. **Di dua cara ini, Claude Code selalu mengecek kode yang ada dulu (`/cek-kode`) sebelum mengerjakan roadmap.**

| Kondisi | Pakai |
| --- | --- |
| Belum punya project testing | **A. Starter baru** |
| Sudah punya project/kode testing (Playwright, Cypress, Appium, Python, dll.) | **B. Pasang kit ke project yang ada** |

## Persiapan (dua cara)

1. Install Homebrew: https://brew.sh (ikuti "Next steps" di akhir instalasi).
2. Install Xcode dari App Store, buka sekali, Agree, tunggu komponen selesai.
3. Install Claude Code, login dengan akun Claude Pro:
   ```bash
   curl -fsSL https://claude.ai/install.sh | bash
   ```

## A. Starter baru

```bash
cd ~/Projects && unzip ~/Downloads/ai-testing-framework.zip
cd ai-testing-framework
git init && git add -A && git commit -m "starter"
claude
```

## B. Pasang kit ke project yang sudah ada

Kit = CLAUDE.md, AGENTS.md, .claude/ (command & skill), .mcp.json, docs/ROADMAP.md, docs/PLAYBOOK.md, prompts/, scripts/.
Kode contoh `projects/` TIDAK ikut, karena kode kamu yang dipakai. Tidak ada file kamu yang ditimpa: kalau namanya sama, versi kit disimpan sebagai `*.kit.*` (mis. `CLAUDE.kit.md`).

```bash
cd ~/Projects && unzip ~/Downloads/ai-testing-framework.zip
cd <project-kamu> && git status          # pastikan semua sudah di-commit dulu, supaya mudah di-review/di-undo
bash ~/Projects/ai-testing-framework/scripts/install-kit.sh .
git add -A && git commit -m "pasang kit roadmap"
claude
```

## Prompt pertama (tempel ke Claude Code, isi bagian < >)

```
Halo! Saya persiapan kelas AI-Assisted Testing (kelas: Minggu, 17 Januari 2027).
Baca CLAUDE.md. Mulai dengan /cek-kode: cek kode saya yang sekarang dulu, jalankan test yang ada,
lalu tulis docs/GAP.md. Jangan ubah kode saya di langkah ini. Setelah saya jawab semua TANYA, lanjut /eksekusi.

Konteks saya:
- Repo ini: <starter baru / project saya sendiri: jelaskan singkat isinya>
- MacBook <Apple Silicon / Intel>, RAM <..> GB, disk kosong <..> GB.
- Homebrew: <sudah/belum>. Xcode: <sudah/belum>.
- iPhone untuk test asli: <ya, model + versi iOS / belum>. HP Android asli: <ya/tidak>.
- Waktu belajar: sekitar <..> jam per hari.

Cara kerja yang saya mau:
- Kode saya yang jadi acuan. Jangan menimpa atau menghapus file saya; perubahan pada file yang sudah ada tunjukkan diff-nya dulu.
- Kerjakan item roadmap berurutan, ikuti docs/PLAYBOOK.md dengan Peta path di docs/GAP.md.
- Kalau butuh langkah manual dari saya, berhenti dan kasih langkah bernomor yang jelas.
- Commit lokal per item boleh. Push, bikin issue, atau kirim apa pun harus tanya saya dulu.
- Jelaskan singkat apa yang kamu kerjakan dan kenapa, karena saya sedang belajar.
- Bahasa Indonesia santai.
```

## Sesi berikutnya

- `/status` → progres tanpa mengubah apa pun.
- `/eksekusi` → lanjut. `/eksekusi F2` → langsung ke fase tertentu.
- `/cek-kode` → jalankan ulang kalau kamu mengubah banyak kode sendiri di luar Claude.
- `/clear` setiap selesai satu fase supaya kuota Claude Pro awet.

## Peta file

| File | Isi |
| --- | --- |
| `docs/SCAN.md` | Inventaris kode kamu (dibuat `scripts/scan.sh`) |
| `docs/GAP.md` | Selisih kode kamu vs roadmap: peta tool, peta path, status tiap item |
| `docs/ROADMAP.md` | Checklist semua item (ID, status, cara cek) |
| `docs/PLAYBOOK.md` | Langkah detail per item untuk Claude dan untuk kamu |
| `docs/PROGRESS.md` | Log item yang selesai |
| `scripts/audit.sh` | Status cepat semua item |
| `CLAUDE.md`, `AGENTS.md` | Aturan kerja Claude dan aturan framework |
