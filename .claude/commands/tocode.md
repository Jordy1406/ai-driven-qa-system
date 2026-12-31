---
description: Test case -> kode test (Playwright atau WebdriverIO) mengikuti page/screen object
argument-hint: "<path testcases.md> <ID test case> [web|native]"
---

Ikuti template @prompts/02-testcase-to-code.md.
Input: $ARGUMENTS

Langkah:
1. Baca page/screen object yang relevan dulu.
2. Untuk web, pakai Playwright MCP untuk membuka halaman dan memastikan locator benar sebelum menulis.
   Untuk native, pakai mobile MCP (emulator/simulator harus menyala).
3. Tulis test, jalankan hanya test itu, perbaiki sampai hijau.
4. Jalankan checklist review di AGENTS.md dan laporkan hasil tiap poin.
