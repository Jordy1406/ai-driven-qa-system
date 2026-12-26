---
description: Test gagal -> klasifikasi penyebab + draft bug report
argument-hint: "<nama test atau path log/trace>"
---

Ikuti template @prompts/03-failure-to-bugreport.md untuk kegagalan: $ARGUMENTS

1. Ambil bagian error yang relevan saja (jangan seluruh log).
2. Klasifikasikan: bug aplikasi / test yang salah / masalah environment, dengan alasan.
3. Kalau bug aplikasi: tulis draft mengikuti .github/ISSUE_TEMPLATE/bug.md ke `docs/examples/<nama>-bugreport.md`.
4. Kalau test yang salah: usulkan perbaikan test, jangan langsung ubah tanpa konfirmasi.
5. JANGAN membuat issue GitHub. Tanyakan dulu ke user; kalau setuju dan GitHub MCP aktif, baru buat issue dengan teks yang sudah disetujui.
