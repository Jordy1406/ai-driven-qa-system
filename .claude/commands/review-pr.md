---
description: Review test di sebuah PR pakai subagent test-reviewer, lalu posting komentar checklist setelah user setuju
argument-hint: "<nomor PR>"
---

Review PR #$ARGUMENTS di repo ini (versi lokal S-C4, gratis, tanpa API key CI).

1. Ambil daftar file yang berubah: `gh pr diff $ARGUMENTS --name-only` (dan `gh pr view $ARGUMENTS --json title,headRefName,baseRefName`). Saring hanya file test: `*.spec.ts`, `*.feature`, `web/steps/**`, `web/pages/**`, `mobile/screens/**`, `perf/**/*.js`. Kalau tidak ada file test, laporkan itu saja dan berhenti.
2. Panggil subagent `test-reviewer` (plugin qa-kit) dengan daftar file itu plus ringkas diff-nya (`gh pr diff $ARGUMENTS -- <file>`, ambil bagian relevan saja). Subagent read-only: tidak mengedit, tidak commit.
3. Susun draf komentar PR dalam Bahasa Indonesia:
   - Judul: `Review test otomatis (draf AI, diputuskan QA)`
   - Tabel checklist 6 poin dari `AGENTS.md`: `| # | Poin | Lolos/Tidak | Bukti |`
   - Maksimal 5 temuan, urut prioritas, dengan path:baris.
   - Kesimpulan satu kalimat + confidence (tinggi/sedang/rendah).
   - Penutup: "Komentar ini draf AI; keputusan merge tetap di QA (guardrail #1)."
4. Tampilkan draf ke user APA ADANYA dan tanya: "Boleh saya posting komentar ini ke PR #$ARGUMENTS?" JANGAN posting sebelum user setuju atas teksnya.
5. Kalau disetujui: posting lewat GitHub MCP `add_issue_comment` (atau `gh pr comment $ARGUMENTS --body-file <file>` kalau MCP tidak aktif). Laporkan link komentarnya.
6. Jangan approve, request changes, atau merge PR. Jangan menyebut `@username` siapa pun di komentar.
