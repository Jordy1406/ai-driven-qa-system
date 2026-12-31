# Kesalahan AI yang pernah terjadi

Tambahkan satu bagian `##` per kejadian (audit F5.2 menghitung jumlah `##`). Format:

```
## <judul singkat>
- Tanggal / fase:
- Yang diminta:
- Yang AI lakukan (salah):
- Kenapa salah:
- Aturan baru di AGENTS.md (kalau terulang 2x):
```

## Snapshot MCP mengambil halaman sebelumnya (SPA)
- Tanggal / fase: 2026-12-20, F1.2
- Yang diminta: catat atribut `data-test` tiap halaman alur checkout lewat Playwright MCP.
- Yang AI lakukan (salah): membaca DOM langsung setelah klik, lalu setelah `waitForURL`; dua kali hasil "overview" berisi field halaman sebelumnya.
- Kenapa salah: SauceDemo = React SPA, URL berubah sebelum halaman baru di-render. `$$eval` tidak auto-wait.
- Aturan baru di AGENTS.md (kalau terulang 2x): terulang 2x → **ditambahkan** (tunggu elemen khas halaman, bukan URL).

## Opsi ESLint plugin ditebak dari versi lama
- Tanggal / fase: 2026-12-20, F0.5
- Yang diminta: buat aturan `no-standalone-expect` mengenali Given/When/Then.
- Yang AI lakukan (salah): memakai opsi `additionalTestBlockFunctions` → ESLint menolak config ("should NOT have more than 0 items").
- Kenapa salah: opsi itu dari versi plugin lama; di eslint-plugin-playwright 2.x diganti `settings.playwright.globalAliases`. Diperbaiki setelah membaca README di `node_modules`.
- Aturan baru di AGENTS.md (kalau terulang 2x): belum (1x).

## Assertion lemah di golden set (CHK-05)
- Tanggal / fase: 2026-12-20, F1.4
- Yang diminta (16 Des): otomasi "Cancel returns to the cart" untuk golden set.
- Yang AI lakukan (salah): hanya mengecek URL + judul halaman keranjang, tidak mengecek isi keranjang (AC5).
- Kenapa salah: saat bug "Cancel mengosongkan keranjang" disimulasikan, CHK-05 tetap hijau (hijau palsu). CHK-09 menutup celah ini.
- Aturan baru di AGENTS.md (kalau terulang 2x): belum (1x; kasus "hijau palsu" pertama tercatat di `docs/error-book.md` 16 Des → dianggap ke-2 → **ditambahkan**: setiap test baru diuji mutasi).

## Keyboard simulator iOS menutupi form (Xcode 27 headless)
- Tanggal / fase: 2026-12-22, F3.5
- Yang diminta: isi form checkout iOS di simulator.
- Yang AI lakukan (salah): menebak keyboard bisa ditutup (Return, `mobile: hideKeyboard`, tap area kosong, scroll, Tab, backgroundApp, `connectHardwareKeyboard`) dan sempat mengetik ke field yang salah ("Bandunge40111jIndonesia").
- Kenapa salah: Xcode 27 di mesin ini tidak punya Simulator.app, jadi toggle hardware keyboard tidak berlaku; app tidak resign first responder. Field Zip/Country dan tombol "To Payment" tertutup keyboard di iPhone 16 Pro.
- Aturan baru di AGENTS.md (kalau terulang 2x): belum (1x). Workaround: test yang butuh mengetik dilewati di simulator (`isIOSSimulator()`), verifikasi di iPhone asli.
- Update 2026-12-22 (1 percobaan Maestro): `inputText` + `hideKeyboard` Maestro berhasil mengisi Full Name/Address/City/Zip/Country walau tertutup keyboard, tapi field Zip memakai keyboard angka tanpa Return -> `hideKeyboard` tidak menutupnya dan `tapOn 'To Payment'` tetap kena keyboard. Belum dicoba: tap di area kosong/judul setelah angka, atau `scroll`. Belum dipakai di wdio.
- Update 2026-12-27 (SELESAI di simulator): setelah `setValue`, kirim satu Tab dari keyboard hardware: `driver.execute('mobile: performIoHidEvent', { page: 0x07, usage: 0x2b, durationSeconds: 0.05 })`. Keyboard software hilang, tombol `To Payment` / `Review Order` bisa di-tap, checkout tembus. Skip checkout di simulator dihapus. Tidak perlu ubah preferensi simulator.
- Jebakan: `driver.isKeyboardShown()` tetap `true` walau keyboard sudah hilang, sehingga event HID sempat dianggap gagal. Cek lewat screenshot atau tampil/tidaknya `XCUIElementTypeKeyboard`, jangan percaya satu API status.
- Jebakan kedua: field expiry iOS menyisipkan "/" sendiri; mengetik "03/29" hanya menyisakan "03" (tanpa error). Ketik "0329".
- Tidak berhasil: Return, `mobile: hideKeyboard`, newline, tap judul/navbar, drag, rotate, lock, preferensi keyboard di simulator, `setHardwareKeyboardEnabled` (CoreSimulator), DeviceHub `alwaysSimulateHardwareKeyboard`.
- Batasan: diverifikasi di Mac dengan DeviceHub berjalan di latar; belum diverifikasi di iPhone asli dan belum di run CI.

## Cek proses emulator memberi positif palsu (`pgrep -f`)
- Tanggal / fase: 2026-12-25, F6.3
- Yang diminta: job iOS hanya boleh mulai kalau emulator Android sudah mati.
- Yang AI lakukan (salah): `pgrep -f qemu-system`, yang mencocokkan seluruh command line semua proses, termasuk shell polling AI sendiri.
- Kenapa salah: job iOS merah (run 51789131886) padahal tidak ada qemu yang hidup. Perbaikan: `pgrep '^qemu-system'` (nama proses saja).
- Aturan baru di AGENTS.md (kalau terulang 2x): belum (1x).
