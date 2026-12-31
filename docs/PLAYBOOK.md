# PLAYBOOK — langkah eksekusi detail per item

Dipakai Claude Code saat `/eksekusi`. **Baca hanya bagian item yang sedang dikerjakan** (cari `### <ID>`), bukan seluruh file, supaya hemat kuota.

Format setiap item:
- **Tujuan** — kenapa item ini ada.
- **Claude** — langkah yang dikerjakan Claude Code (perintah persis, file yang dibuat).
- **User** — langkah manual (GUI, password, HP). Claude menampilkan bagian ini apa adanya lalu menunggu.
- **Bukti** — cek yang harus lolos sebelum `[x]` di ROADMAP.md.
- **Kalau gagal** — penyebab umum dan perbaikannya.

Aturan umum:
- Claude tidak menjalankan `sudo`, tidak membaca `.env.*.real`, tidak push / membuat issue / mengirim apa pun tanpa persetujuan user atas isinya.
- Slash command Claude Code (`/context`, `/usage`, `/compact`, `/mcp`) hanya bisa diketik user. Kalau item butuh angkanya, minta user menjalankan dan menempelkan hasilnya.
- Setelah item lolos: centang di `docs/ROADMAP.md`, tambah baris di `docs/PROGRESS.md`, `git add -A && git commit -m "<ID>: <ringkas>"`.
- Locator **tidak pernah ditebak**. Web: cek lewat Playwright MCP (`browser_snapshot`). Native: lewat mobile-mcp (`mobile_list_elements_on_screen`) atau dump page source (lihat F2.2).

- **Kode user dulu.** Semua path di playbook ini memakai struktur starter (`projects/web`, `projects/native`, `projects/api`). Kalau repo ini project user, terjemahkan path lewat tabel **Peta path** di `docs/GAP.md`, dan pakai tool user sesuai **Peta tool** (mis. kalau user memakai Cypress, langkah Playwright dikerjakan dengan Cypress, atau ditanyakan dulu kalau ditandai `TANYA`).

---

## Langkah 0 — Cek kode yang sudah ada

### C0 /cek-kode
**Tujuan:** roadmap menyesuaikan kode yang sudah kamu punya, tidak membangun ulang dari nol dan tidak menimpa pekerjaanmu.
**Claude:**
1. `bash scripts/scan.sh` → `docs/SCAN.md` (bahasa, framework, config, jumlah test, page object, CI, file AI, nama file .env tanpa membaca isinya, sleep/XPath).
2. Baca seperlunya: config tiap framework, 1–2 contoh test, 1 page/screen object, workflow CI.
3. Jalankan test yang ada sekali (versi tercepat per framework) untuk baseline. Catat perintah yang dipakai dan hasilnya.
4. Tulis `docs/GAP.md` mengikuti format di `.claude/commands/cek-kode.md`: Ringkasan, Peta tool, Peta path, Status per item (ADA / SEBAGIAN / BELUM / TIDAK RELEVAN), Temuan kualitas, Rencana penyesuaian.
5. Centang item ROADMAP yang sudah terpenuhi (` (sudah ada: <path>)`), tandai `[-]` yang tidak relevan.
6. Kalau ada file `*.kit.*` dari `install-kit.sh`, usulkan cara menggabungkannya (mis. tambahkan bagian "Cara kerja eksekusi" dari `CLAUDE.kit.md` ke `CLAUDE.md` milik user).
**User:** jawab setiap baris `TANYA` (mis. "tetap pakai Cypress atau tambah Playwright?", "folder test mobile mau di mana?").
**Bukti:** `docs/GAP.md` ada, semua `TANYA` terjawab dan tercatat di GAP.md.
**Kalau gagal:** test lama tidak bisa jalan karena environment (device, env var, dependency) → jangan diperbaiki sekarang; catat sebagai item BELUM di GAP.md, lanjutkan ke Fase 0 yang akan menyiapkan environment-nya.

---

## Fase 0 — Setup Mac

### F0.1 Homebrew [MANUAL]
**Tujuan:** package manager untuk semua tools.
**User:**
1. Buka Terminal, jalankan:
   `/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"`
2. Masukkan password Mac saat diminta.
3. Di akhir, Homebrew menampilkan "Next steps" berisi 2 perintah `echo ... >> ~/.zprofile` dan `eval ...`. Jalankan keduanya.
4. Tutup dan buka lagi Terminal.
**Bukti:** `brew --version` menampilkan versi.
**Kalau gagal:** "command not found: brew" → langkah 3 terlewat; jalankan `eval "$(/opt/homebrew/bin/brew shellenv)"`.

### F0.2 Xcode + iOS Simulator [MANUAL]
**Tujuan:** wajib untuk iOS (simulator & iPhone asli) dan desktop macOS.
**User:**
1. App Store → cari "Xcode" → Get/Install (sekitar 10+ GB, bisa 30–60 menit).
2. Buka Xcode sekali, klik Agree, tunggu "Installing components" selesai.
3. Xcode → Settings → Components → di bagian Platforms, klik Get pada iOS (simulator runtime terbaru).
4. Di Terminal:
   `sudo xcode-select -s /Applications/Xcode.app/Contents/Developer`
   `sudo xcodebuild -license accept`
5. Matikan update otomatis: System Settings → App Store → Automatic Updates OFF (supaya Xcode tidak berubah versi di tengah jalan).
**Claude (setelah user bilang selesai):** jalankan `xcodebuild -version` dan `xcrun simctl list runtimes | grep iOS`, laporkan versinya.
**Bukti:** dua perintah di atas menampilkan versi Xcode dan minimal satu runtime iOS.
**Kalau gagal:** "requires Xcode, but active developer directory is a command line tools instance" → langkah 4 baris pertama belum dijalankan.

### F0.3 `npm run setup`
**Tujuan:** install semua tools CLI sekaligus.
**Claude:**
1. Pastikan berada di root repo dan `.git` ada (kalau belum: `git init && git add -A && git commit -m "starter"`).
2. Jalankan `npm run setup` (lama, 10–20 menit). Kalau meminta password (Homebrew cask), minta user mengetiknya di terminalnya sendiri: beri perintah `npm run setup` untuk dijalankan user, lalu tunggu.
3. Minta user menjalankan `source ~/.zshrc` atau buka terminal baru, lalu jalankan `npm run doctor`.
4. Hasil yang wajar di tahap ini: `adb` dan `emulator` masih MISS (baru ada setelah F0.4). Item lain harus OK.
**Bukti:** `node -v` = v24.x, `appium -v` = 4.x, `appium driver list --installed` berisi uiautomator2, xcuitest, mac2; `k6 version`, `allure --version` jalan.
**Kalau gagal:**
- `nvm: command not found` → `source ~/.zshrc`, atau jalankan ulang setup.
- `npm ci` gagal karena lockfile → `npm install` lalu commit `package-lock.json` baru.
- Driver xcuitest gagal install → pastikan F0.2 selesai, lalu `appium driver install xcuitest`.
- `JAVA_HOME` kosong → `brew install --cask temurin@17`, lalu `export JAVA_HOME=$(/usr/libexec/java_home -v 17)`.

### F0.4 Android SDK + AVD Pixel_8 [MANUAL sebagian]
**Tujuan:** emulator Android untuk Fase 2.
**User:**
1. Buka Android Studio (sudah terpasang dari Brewfile) → More Actions / Settings → pilih Standard setup → Finish, tunggu download SDK.
2. Settings → Languages & Frameworks → Android SDK → tab SDK Tools → centang **Android SDK Command-line Tools (latest)**, **Android Emulator**, **Android SDK Platform-Tools** → Apply.
3. Tutup Android Studio. Buka terminal baru.
**Claude (setelah user selesai):**
1. Cek: `adb version`, `sdkmanager --version`.
2. Minta user menjalankan `yes | sdkmanager --licenses` (butuh persetujuan lisensi oleh user).
3. Pasang image dan buat AVD:
   ```bash
   sdkmanager "platforms;android-35" "system-images;android-35;google_apis;arm64-v8a"
   echo "no" | avdmanager create avd -n Pixel_8 -k "system-images;android-35;google_apis;arm64-v8a" -d pixel_8
   ```
   (Mac Intel: ganti `arm64-v8a` dengan `x86_64`. Cek dengan `uname -m`.)
4. Tes boot: `emulator -avd Pixel_8 -no-snapshot-save &` lalu tunggu `adb wait-for-device && adb shell getprop sys.boot_completed` = 1. Matikan: `adb emu kill`.
**Bukti:** `emulator -list-avds` berisi `Pixel_8`, dan emulator pernah boot sampai `sys.boot_completed=1`.
**Kalau gagal:** emulator sangat lambat di Apple Silicon → image bukan arm64. `avdmanager: command not found` → langkah User 2 (Command-line Tools) belum dicentang.

### F0.5 Git + husky
**Claude:**
1. Kalau `.git` belum ada: `git init && git add -A && git commit -m "starter"`.
2. `npx husky` (membuat `.husky/_`).
3. Tes hook: ubah spasi di satu file `.ts`, `git commit -am "test hook"`; pastikan lint-staged jalan. Kalau gitleaks belum ada, hook hanya memberi peringatan (normal sebelum F0.3).
**Bukti:** folder `.husky/_` ada; commit memicu lint-staged.

### F0.6 Repo GitHub + remote [MANUAL]
**User:** pilih salah satu.
- Lewat web: github.com → New repository → nama `ai-testing-framework` → Private → **jangan** centang README/.gitignore → Create. Salin URL SSH/HTTPS.
- Lewat CLI (kalau `gh` terpasang dan sudah `gh auth login`): izinkan Claude menjalankan `gh repo create ai-testing-framework --private --source=. --remote=origin`.
**Claude:** kalau user memberi URL: `git remote add origin <URL>`. Push pertama hanya setelah user bilang "push": `git push -u origin main` (atau `master`, cek `git branch --show-current`).
**Bukti:** `git remote -v` menampilkan origin.

### F0.7 MCP aktif di Claude Code
**Claude:**
1. `claude mcp list` (dari terminal) harus menampilkan `playwright` dan `mobile` dari `.mcp.json`. Kalau statusnya butuh persetujuan, minta user mengetik `/mcp` di Claude Code dan approve keduanya.
2. Tes Playwright MCP: buka `https://www.saucedemo.com`, ambil snapshot, sebutkan 3 elemen form login beserta atribut `data-test`.
3. mobile-mcp dites nanti di F2.2 (butuh emulator menyala).
**Bukti:** tes langkah 2 berhasil.
**Kalau gagal:** `npx @playwright/mcp@latest --help` di terminal untuk melihat error npm; pastikan Node 24 aktif.

### F0.8 Catatan dasar AI
**Tujuan:** materi kelas "Model, harness & token".
**User:** jalankan `/context` dan `/usage` di Claude Code, tempelkan hasilnya ke chat.
**Claude:** buat `docs/notes/ai-basics.md` berisi:
1. Definisi singkat (bahasa sendiri, 2–3 kalimat masing-masing): model, harness, tool/MCP, token, context window, kuota.
2. Tabel: komponen → contoh di setup ini (model Claude yang dipakai, harness = Claude Code, MCP = playwright/mobile).
3. Angka nyata dari `/context` (berapa persen terpakai, apa saja isinya: system, CLAUDE.md, MCP tools, percakapan) dan dari `/usage`.
4. 5 kebiasaan hemat token yang dipakai di repo ini (lihat CLAUDE.md).
**Bukti:** file ada dan memuat angka dari user.

---

## Fase 1 — Web

### F1.1 Test bawaan hijau
**Claude:** `npm run test:web`. Kalau semua hijau, lanjut. Lihat report: `npm run report -w projects/web` (opsional, buka browser).
**Bukti:** exit code 0, 7 test chromium + 1 setup lulus.
**Kalau gagal:**
- "Executable doesn't exist" → `npx -w projects/web playwright install chromium`.
- Locator berubah di saucedemo → cek via Playwright MCP, perbaiki di `pages/`, bukan di test.
- Test a11y gagal karena pelanggaran nyata di saucedemo → jangan dimatikan diam-diam; laporkan pelanggarannya ke user dan tanyakan: daftarkan sebagai known issue (filter rule id tertentu dengan komentar) atau biarkan merah.

### F1.2 CartPage + CheckoutPage
**Claude:**
1. Pakai Playwright MCP: login `standard_user`, tambah 1 produk, buka keranjang, Checkout, isi form, Continue, Finish. Di tiap halaman ambil snapshot dan catat atribut `data-test`.
2. Buat `projects/web/pages/CartPage.ts`: `goto()`, `expectItemCount(n)`, `removeItem(slug)`, `checkout()`, `continueShopping()`.
3. Buat `projects/web/pages/CheckoutPage.ts`: `fillInfo(first, last, postal)`, `continue()`, `cancel()`, `expectError(text)`, `summary(): {subtotal, tax, total}` (parse angka dari label), `finish()`, `expectComplete()`.
4. Pakai `getByTestId` (testIdAttribute sudah `data-test`). Tidak ada locator di file test.
**Bukti:** dua file ada, `npm run typecheck` dan `npm run lint` lolos.

### F1.3 Minimal 10 test web
**Claude:** tambah test di `projects/web/tests/` (tiap test bertag):
1. `checkout.spec.ts`: checkout lengkap sampai halaman konfirmasi `@smoke`.
2. `checkout.spec.ts`: First Name kosong → error, tetap di halaman form `@regression`.
3. `checkout.spec.ts`: Cancel di form → kembali ke keranjang, isi tetap `@regression`.
4. `checkout.spec.ts`: total = subtotal + tax (hitung dari angka di halaman, toleransi 0.01) `@regression`.
5. `cart.spec.ts`: hapus produk dari keranjang → badge hilang `@regression`.
6. `menu.spec.ts`: logout lewat menu samping → kembali ke halaman login `@regression` (test ini pakai `test.use({ storageState: { cookies: [], origins: [] } })` lalu login sendiri, supaya tidak merusak sesi tersimpan).
Jalankan tiap file baru sendiri dulu (`npm run test:web -- checkout.spec.ts`), lalu seluruhnya 3x: `npm run test:web -- --repeat-each=3 --grep-invert @visual`.
**Bukti:** audit F1.3 DONE (>=10), semua hijau 3x.

### F1.4 Satu test lewat /tocode + review
**Claude:**
1. Jalankan alur `/testcase docs/examples/checkout-story.md` (kalau `testcases.md` belum ada).
2. Pilih satu test case yang belum ter-otomasi (mis. "Postal Code kosong"), ikuti `prompts/02-testcase-to-code.md`.
3. Tulis `docs/examples/web-ai-test.md`: test case sumber, kode yang dihasilkan, hasil checklist review AGENTS.md (6 poin, masing-masing lolos/tidak + alasan), perbaikan manual yang perlu dilakukan, hasil run 3x.
4. Kalau AI sempat salah (locator tebakan, assertion lemah), catat di `docs/ai-pitfalls.md`.
**Bukti:** file ada, test baru hijau.

### F1.5 Baseline visual
**Claude:** `VISUAL=1 npm run test:web -- --grep @visual --update-snapshots`, lalu jalankan sekali lagi tanpa `--update-snapshots` untuk memastikan lulus. Commit folder `*-snapshots`.
**Catatan:** baseline ini khusus macOS. Di CI (Linux) test `@visual` tidak dijalankan (grepInvert), jadi aman.
**Bukti:** folder `projects/web/tests/a11y-visual.spec.ts-snapshots/` ada.

---

## Jalur API

### A1 Smoke k6
**Claude:** `npm run test:api`. Baca ringkasan: `checks`, `http_req_failed`, `http_req_duration p(95)`.
**Bukti:** exit 0, semua threshold ✓.
**Kalau gagal:** p95 > 800 ms karena server demo lambat dari Indonesia → jangan longgarkan diam-diam; tanyakan user apakah threshold smoke boleh 1500 ms khusus server publik (lewat `-e P95=1500` dan baca `__ENV.P95` di options).

### A2 API fungsional (Playwright)
**Claude:** `npm run test:api:func`.
**Bukti:** 2 test lulus.

### A3 CRUD lengkap
**Claude:**
1. Playwright (`tests/api/booking.api.spec.ts`): buat helper `getToken(request)` (POST `/auth`), lalu test:
   - PUT `/booking/:id` dengan header `Cookie: token=<token>` → 200, data berubah `@regression`
   - PATCH `/booking/:id` (ubah firstname) → 200 `@regression`
   - DELETE `/booking/:id` → 201 (Restful Booker memang mengembalikan 201), lalu GET → 404 `@regression`
   - PUT tanpa token → 403 `@regression`
2. k6: tambah `put`, `patch`, `del` di `lib/client.js` (pakai `http.put`, `http.patch`, `http.del`, header Cookie), lalu group `update & hapus` di `booking.test.js` yang memakai token dari group auth.
3. Jalankan `npm run test:api:func` dan `npm run test:api`.
**Bukti:** audit A3 DONE, kedua run hijau.

### A4 Dashboard HTML k6
**Claude:** `K6_WEB_DASHBOARD=true K6_WEB_DASHBOARD_EXPORT=projects/api/reports/smoke.html npm run test:api`. Laporkan path file; user bisa membukanya dengan `open projects/api/reports/smoke.html`.
**Bukti:** file html ada (tidak di-commit, sudah di .gitignore).

### A5 k6 dari OpenAPI
**Claude:**
1. Pakai spec publik Swagger Petstore: `https://petstore3.swagger.io/api/v3/openapi.json`. Ambil hanya endpoint `GET /pet/findByStatus` dan `GET /pet/{petId}` (jangan seluruh spec, hemat token: `curl -s ... | jq '.paths["/pet/findByStatus"], .paths["/pet/{petId}"]'`).
2. Jalankan alur `/k6` → `projects/api/tests/petstore.test.js`, `BASE_URL` default `https://petstore3.swagger.io/api/v3`, PROFILE smoke saja.
3. Tulis `docs/examples/k6-openapi.md`: potongan spec, script, hasil run, review (endpoint/field karangan? threshold masuk akal?).
**Bukti:** file ada, run smoke hijau.

---

## Fase 2 — Android

### F2.1 APK My Demo App
**Claude (boleh otomatis, sumber resmi GitHub saucelabs):**
1. `gh release view -R saucelabs/my-demo-app-android --json assets -q '.assets[].name'` untuk melihat nama file. Tanpa `gh`: buka https://github.com/saucelabs/my-demo-app-android/releases di browser user.
2. Unduh `.apk` terbaru: `gh release download -R saucelabs/my-demo-app-android -p '*.apk' -D apps/android` lalu rename ke `apps/android/mydemoapp.apk`.
**User (kalau tanpa gh):** unduh file `.apk` dari halaman Releases, pindahkan ke `apps/android/mydemoapp.apk`.
**Bukti:** file ada, `ls -lh` > 1 MB.

### F2.2 Verifikasi locator Android
**Claude:**
1. Nyalakan emulator: `emulator -avd Pixel_8 &`, tunggu boot (`adb wait-for-device`).
2. Pasang & buka app: `adb install -r apps/android/mydemoapp.apk`, lalu cari package & activity: `adb shell cmd package resolve-activity --brief $(adb shell pm list packages | grep -i mydemo | cut -d: -f2) | tail -1`. Isi `ANDROID_APP_PACKAGE` dan `ANDROID_APP_ACTIVITY` di `.env.android.virtual` (opsional, untuk start lebih cepat).
3. Pakai mobile-mcp: `mobile_list_elements_on_screen` di layar katalog, detail produk, dan keranjang. Catat accessibility id / resource-id.
   Alternatif tanpa MCP: buat sementara `specs/android/_dump.spec.ts` berisi `it('dump', async () => { console.log(await driver.getPageSource()); })`, jalankan `npm run test:android -- --spec specs/android/_dump.spec.ts`, cari id di output, lalu HAPUS file dump.
4. Update getter di `screens/CatalogScreen.ts` untuk cabang Android (biarkan cabang iOS sampai F3.5), hapus komentar `TODO(Fase 2/3)` untuk Android; kalau iOS belum, ubah jadi `TODO(Fase 3)`.
**Bukti:** audit F2.2 DONE, locator dipakai di F2.3 dan lolos.

### F2.3 `npm run test:android` hijau
**Claude:** pastikan emulator TIDAK sedang menyala (Appium akan menyalakan dari `AVD`) atau isi `UDID=emulator-5554` di env shell kalau ingin memakai yang menyala: `UDID=emulator-5554 npm run test:android`. Jalankan.
**Bukti:** exit 0, 2 test lulus.
**Kalau gagal:**
- `ECONNREFUSED 127.0.0.1:4723` → Appium tidak start; jalankan `appium` manual di terminal lain untuk melihat error.
- `Could not find a connected Android device` → emulator belum boot; naikkan `avdLaunchTimeout` atau nyalakan manual.
- `ANDROID_HOME` → `source ~/.zshrc`.

### F2.4 Minimal 5 test native
**Claude:** lewat mobile-mcp jelajahi app (menu, login, keranjang, checkout), lalu tambah di `specs/shared/` (logika sama Android & iOS), method baru di screen object (buat `LoginScreen.ts`, `CartScreen.ts`, `CheckoutScreen.ts` sesuai kebutuhan):
1. Detail produk menampilkan nama & harga yang sama dengan di katalog `@regression`
2. Tambah ke keranjang → jumlah di ikon keranjang = 1 `@smoke`
3. Login dengan kredensial demo yang ditampilkan di layar login app `@regression` (baca dari layar, jangan dikarang)
4. Login gagal dengan password salah → pesan error `@regression`
5. Checkout sampai layar konfirmasi `@regression`
Jalankan `npm run test:android` 3x.
**Bukti:** audit F2.4 DONE (>=5 `it(`), hijau 3x.

### F2.5 Tiga flow Maestro
**Claude:**
1. `maestro studio` tidak bisa dipakai Claude; gunakan `maestro hierarchy` (emulator menyala) untuk melihat teks/id elemen.
2. Perbaiki `maestro/flows/smoke_catalog.yaml`, lalu buat `add_to_cart.yaml` dan `login.yaml`.
3. Jalankan: `maestro --device emulator-5554 test -e APP_ID=<package> maestro/flows`.
4. Tulis 3 kalimat perbandingan Maestro vs Appium (waktu bikin, stabilitas, kapan pakai yang mana) di `docs/notes/maestro-vs-appium.md`.
**Bukti:** 3 flow hijau.

### F2.6 HP Android asli (opsional)
**User:** HP Android → Settings → About phone → ketuk Build number 7x → Developer options → USB debugging ON → colok USB → izinkan "Allow USB debugging" di HP. Buat `projects/native/.env.android.real` dari `.env.example` (isi `UDID` dari `adb devices`, `ANDROID_APP`).
**Claude:** `npm run test:android:real`.
**Bukti:** hijau di HP asli.

---

## Fase 3 — iOS

### F3.1 Build simulator My Demo App
**Claude:**
1. `gh release view -R saucelabs/my-demo-app-ios --json assets -q '.assets[].name'` → pilih file yang namanya mengandung "Simulator".
2. Unduh ke `apps/ios/`, `unzip`, pastikan hasilnya folder `.app`, rename jadi `apps/ios/MyDemoApp.app`.
**User (tanpa gh):** unduh asset Simulator dari Releases, extract, pindahkan `.app` ke `apps/ios/MyDemoApp.app`.
**Bukti:** `ls apps/ios/MyDemoApp.app/Info.plist` ada. Ambil bundle id: `/usr/libexec/PlistBuddy -c 'Print CFBundleIdentifier' apps/ios/MyDemoApp.app/Info.plist` (dipakai Maestro & iPhone asli).

### F3.2 Simulator hijau
**Claude:**
1. `xcrun simctl list devices available` → pilih iPhone yang ada beserta versi iOS-nya; update `projects/native/.env.ios.virtual` (`IOS_DEVICE_NAME`, `IOS_VERSION`).
2. `npm run test:ios:sim`. Run pertama lama (WebDriverAgent di-build, 3–5 menit).
**Bukti:** exit 0. Kalau locator iOS belum benar, test boleh gagal di sini; lanjut F3.5 lalu ulangi.
**Kalau gagal:** `xcodebuild failed with code 65` → buka Xcode sekali, pastikan runtime iOS terpasang; `appium driver run xcuitest build-wda` untuk melihat error build.

### F3.3 iPhone asli siap [MANUAL]
**User:**
1. Colok iPhone, buka kunci, pilih **Trust This Computer**, masukkan passcode.
2. iPhone: Settings → Privacy & Security → **Developer Mode** → ON → restart → konfirmasi Turn On. (Menu ini muncul setelah iPhone pernah tersambung ke Xcode; kalau belum ada, buka Xcode → Window → Devices and Simulators dengan iPhone tercolok.)
3. Xcode → Settings → Accounts → **+** → Apple ID → login. Muncul "<Nama> (Personal Team)". Catat Team ID: klik Manage Certificates atau lihat di Signing nanti.
4. Signing WebDriverAgent:
   `open ~/.appium/node_modules/appium-xcuitest-driver/node_modules/appium-webdriveragent/WebDriverAgent.xcodeproj`
   - Pilih target **WebDriverAgentLib** → Signing & Capabilities → Team = Personal Team.
   - Pilih target **WebDriverAgentRunner** → Team = Personal Team → Bundle Identifier ganti jadi unik, mis. `com.<namakamu>.WebDriverAgentRunner`.
   - Di toolbar pilih iPhone kamu sebagai tujuan → menu Product → **Test** (Cmd+U). Tunggu sampai jalan, lalu Stop.
5. iPhone: Settings → General → **VPN & Device Management** → Developer App → Trust.
6. App yang dites (build simulator tidak bisa dipasang di iPhone):
   - Claude bisa meng-clone: `git clone https://github.com/saucelabs/my-demo-app-ios ~/Projects/my-demo-app-ios`.
   - User buka project-nya di Xcode, target app → Signing: Team = Personal Team, Bundle Identifier unik (mis. `com.<namakamu>.mydemoapp`) → pilih iPhone → Run (Cmd+R).
7. Isi `projects/native/.env.ios.real` (salin dari `.env.example`): `UDID` (dari `npm run devices`), `IOS_VERSION`, `TEAM_ID`, `WDA_BUNDLE_ID`, `IOS_BUNDLE_ID`.
8. Selama test: Auto-Lock = Never, layar tidak terkunci, Do Not Disturb ON.
**Claude:** setelah user bilang selesai, jalankan `npm run devices` dan pastikan iPhone muncul di bagian "iPhone/iPad asli". Jangan membuka `.env.ios.real`; cukup cek file-nya ada (`test -f`).
**Batasan akun gratis:** profil berlaku 7 hari. Kalau test iPhone tiba-tiba gagal "untrusted developer" atau WDA tidak mau start setelah seminggu, ulangi langkah 4 dan 6.

### F3.4 `npm run test:ios` hijau di iPhone
**Claude:** `npm run test:ios`. Run pertama lama (WDA dipasang ke iPhone).
**Bukti:** exit 0.
**Kalau gagal:**
- `xcodebuild error 65` / signing → ulangi F3.3 langkah 4, pastikan `WDA_BUNDLE_ID` sama dengan yang diset di Xcode.
- `Unable to launch WebDriverAgent because of xcodebuild failure: device is locked` → buka kunci iPhone.
- `Could not find a device with UDID` → `npm run devices`, cek kabel / Trust.

### F3.5 Locator iOS
**Claude:** di simulator (lebih cepat dari iPhone), pakai mobile-mcp atau dump page source (cara sama seperti F2.2, file `specs/ios/_dump.spec.ts`, hapus setelahnya). Isi cabang iOS di semua screen object, hapus semua `TODO(Fase 2/3)` / `TODO(Fase 3)`. Jalankan `npm run test:ios:sim` lalu `npm run test:ios`.
**Bukti:** tidak ada TODO locator di `screens/`, dua run hijau.

### F3.6 Pertanyaan untuk kelas
**Claude:** buat `docs/notes/pertanyaan-kelas.md` berisi draft 5–10 pertanyaan dari isi `docs/PROGRESS.md`, `docs/ai-pitfalls.md`, dan item yang sulit (mis. cara mentor mengatur konteks agar AI tidak menebak locator, strategi test flaky, cara memilih model). Minta user menambah/mengubah.
**Bukti:** file ada dan user sudah melihatnya.

---

## Fase 4 — Desktop macOS

### F4.1 Izin otomasi macOS [MANUAL]
**User:**
1. System Settings → Privacy & Security → **Accessibility** → tambahkan dan nyalakan: Terminal (atau iTerm), Visual Studio Code, dan `Xcode Helper` (`/Applications/Xcode.app/Contents/Developer/Applications/Xcode Helper.app`).
2. Terminal: `automationmodetool enable-automation-mode-without-authentication` (masukkan password Mac).
**Bukti:** `npm run test:mac` tidak gagal dengan pesan izin/automation mode.

### F4.2 Calculator hijau
**Claude:**
1. Dump UI: buat sementara `specs/mac/_dump.spec.ts` → `console.log(await driver.getPageSource())`, jalankan `npm run test:mac -- --spec specs/mac/_dump.spec.ts`. Cari `identifier`/`title` tombol 2, 3, +, = dan elemen hasil. Hapus file dump.
2. Update `screens/CalculatorScreen.ts`, hapus `TODO(Fase 4)`.
3. `npm run test:mac`.
**Bukti:** audit F4.2 bukan TODO, test hijau.

### F4.3 Minimal 3 test mac
**Claude:**
1. `calculator.spec.ts`: tambah pengurangan atau perkalian, dan tombol clear (AC) mengosongkan hasil.
2. `textedit.spec.ts`: buka TextEdit di awal test dengan `await driver.execute('macos: launchApp', { bundleId: 'com.apple.TextEdit' })`, buat dokumen baru, ketik teks, cek teks muncul. Jangan menyimpan file ke lokasi user; tutup tanpa simpan (`Cmd+W` lalu "Delete"/"Don't Save").
3. Jalankan `npm run test:mac` 2x.
**Bukti:** audit F4.3 DONE.

---

## Fase 5 — Alur AI + materi kelas

### F5.1 /alur-ai checkout
**Claude:** jalankan langkah di `.claude/commands/alur-ai.md` untuk `docs/examples/checkout-story.md`. Berhenti di langkah 1 untuk persetujuan user atas test case. Hasil di `docs/examples/checkout-story/`.
**Bukti:** `testcases.md`, `review.md`, `run.md`, `bugreport.md` ada.

### F5.2 ai-pitfalls
**Claude:** kumpulkan minimal 3 kejadian nyata dari Fase 1–5 (locator tebakan, assertion lemah, data karangan, test yang lolos padahal fitur rusak, dll.). Untuk yang terulang, tambahkan aturan di `AGENTS.md`.
**Bukti:** audit F5.2 DONE.

### F5.3 AI di SDLC & STLC
**Claude:** buat `docs/notes/ai-stlc.md`: tabel 6 tahap STLC × (bantuan AI di repo ini, command/file yang dipakai, yang tetap keputusan manusia, risiko kalau AI dibiarkan sendiri). Tambah 1 paragraf posisi testing di SDLC (shift-left: test case dari requirement sebelum kode).
**Bukti:** file ada.

### F5.4 Lab token
**User:** di Claude Code: `/context` (catat), kerjakan satu tugas kecil, `/context` lagi, `/compact`, `/context` lagi. Tempel ketiga hasil. Lalu coba prompt pendek vs panjang untuk tugas yang sama dan tempel `/usage` sebelum-sesudah.
**Claude:** tulis `docs/notes/lab-token.md`: tabel angka, kesimpulan 3–5 poin (apa yang paling memakan konteks: MCP tools, file besar, log panjang), dan aturan hemat yang ditambahkan ke CLAUDE.md kalau ada temuan baru.
**Bukti:** file ada dengan angka nyata.

### F5.5 Connector GitHub MCP [MANUAL]
**User:**
1. github.com → Settings → Developer settings → Personal access tokens → **Fine-grained tokens** → Generate. Repository access: Only select repositories → `ai-testing-framework`. Permissions: Issues = Read and write, Metadata = Read. Expiration 30–90 hari. Salin token.
2. Di terminal (BUKAN di chat Claude):
   `claude mcp add --transport http github https://api.githubcopilot.com/mcp/ --header "Authorization: Bearer <TOKEN>"`
   (cek perintah terbaru di README `github/github-mcp-server` kalau berubah.)
3. Restart Claude Code.
**Claude:** `claude mcp list` → github terhubung. Tes baca saja: daftar issue di repo.
**Bukti:** github muncul di daftar MCP.

### F5.6 Issue dari draft bug report
**Claude:** ambil `docs/examples/checkout-story/bugreport.md` (atau draft lain), tampilkan judul + isi final ke user, **tunggu persetujuan eksplisit**, baru buat issue via GitHub MCP dengan label `bug`. Catat URL issue di `docs/PROGRESS.md`.
**Bukti:** URL issue tercatat.

### F5.7 Skill triage
**Claude:** di branch sementara `git switch -c drill/triage`, rusak satu locator di `CartPage.ts`, jalankan test terkait, pakai skill `test-failure-triage`. Tulis hasil 5 baris + bukti ke `docs/examples/triage.md`. Kembali: `git switch -` lalu `git branch -D drill/triage` (file triage.md di-commit di branch utama).
**Bukti:** file ada.

### F5.8 Plugin Claude Code
**Tujuan:** materi kelas "Plugin, skills, MCP & connector". Plugin = satu folder berisi skill, subagent, hook, dan/atau MCP server yang dipasang sebagai satu paket.
**Claude:**
1. Baca dokumentasi terbaru dulu (format bisa berubah): https://code.claude.com/docs/en/plugins/create.md dan https://code.claude.com/docs/en/plugins/components.md. Ikuti format di sana kalau berbeda dari langkah ini.
2. Buat `plugins/qa-kit/`:
   - `.claude-plugin/plugin.json` → `name: "qa-kit"`, `version`, `description`.
   - `skills/test-failure-triage/SKILL.md` → salin dari `.claude/skills/test-failure-triage/`.
   - `agents/test-reviewer.md` → subagent yang menjalankan checklist review di AGENTS.md atas test baru dan melaporkan lolos/tidak per poin (read-only: tidak mengubah file).
   - `hooks/hooks.json` → satu hook sederhana, mis. setelah Claude mengedit file `*.spec.ts`/`*.ts` jalankan `npx prettier --write` pada file itu; atau hook yang menolak perintah yang membaca `.env.*.real`.
   - `.mcp.json` → Playwright MCP (contoh MCP di dalam plugin).
   - `README.md` → isi plugin dan cara pasang.
3. Minta user menguji: keluar dari Claude, lalu `claude --plugin-dir ./plugins/qa-kit`. Cek skill muncul sebagai `/qa-kit:test-failure-triage`, dan subagent `test-reviewer` bisa dipanggil.
4. Catat di `docs/notes/plugin.md`: beda skill vs command vs subagent vs hook vs MCP vs plugin (1 kalimat masing-masing), dan dampak plugin ke konteks/token (nama + deskripsi skill selalu ada di konteks).
**User:**
1. Jalankan `claude --plugin-dir ./plugins/qa-kit` dan coba `/qa-kit:test-failure-triage` pada test yang gagal.
2. Di Claude Code ketik `/plugin` → tab Discover → pilih satu plugin dari marketplace resmi yang relevan (mis. untuk commit atau review), baca deskripsi & context cost-nya, install, coba, lalu disable kalau tidak dipakai.
**Bukti:** `plugins/qa-kit/.claude-plugin/plugin.json` ada, user konfirmasi skill plugin berjalan, `docs/notes/plugin.md` ada.
**Kalau gagal:** plugin tidak muncul → cek `/plugin` tab Errors atau https://code.claude.com/docs/en/plugins/troubleshooting.md; nama skill bentrok dengan skill proyek → itu normal, skill plugin dipanggil dengan awalan `qa-kit:`.

---

## Fase 6 — CI

### F6.1 Push & CI hijau
**Claude:** minta izin push. Setelah diizinkan: `git push`. Pantau: `gh run watch` (atau minta user membuka tab Actions). Job yang jalan saat push: `web`, `api-func`, `api-k6`.
**Bukti:** tiga job hijau.
**Kalau gagal:** baca log job yang gagal (`gh run view --log-failed | tail -80`), pakai skill triage. Perbedaan umum Mac vs Linux: font/rendering (makanya @visual tidak dijalankan di CI), timeout lebih lama.

### F6.2 Variables & Secrets [MANUAL]
**User:** GitHub repo → Settings → Secrets and variables → Actions:
- Tab Variables → New: `ANDROID_APP_URL` = URL unduh langsung `.apk` dari Releases saucelabs (klik kanan asset → Copy link).
- Variables → `IOS_APP_URL` = URL asset Simulator `.zip`.
- Tab Secrets → `DISCORD_WEBHOOK` (opsional): Discord → Server Settings → Integrations → Webhooks → New → Copy URL.

### F6.3 Job mobile di CI
**Claude:** `gh workflow run tests.yml` lalu `gh run watch`. Job `android` dan `ios` hanya jalan di jadwal/manual.
**Bukti:** dua job hijau. iOS di runner bisa memilih simulator berbeda; itu diatur otomatis oleh step "Pilih simulator".

### F6.4 Latihan debug dari report
**Claude:** branch `drill/debug`, ubah satu assertion web jadi salah, push branch (dengan izin user), biarkan CI merah. Unduh artifact `web-report` (`gh run download`), buka trace/HTML report, jelaskan alur menemukan penyebab. Tulis `docs/examples/debug-drill.md` (langkah, screenshot/trace yang dipakai, waktu yang dibutuhkan). Hapus branch remote dan lokal setelah selesai (dengan izin user).
**Bukti:** file ada.

---

## Fase 7 — Rapikan

### F7.1 README final
**Claude:** tambah badge di baris pertama README: `![tests](https://github.com/<user>/<repo>/actions/workflows/tests.yml/badge.svg)` (ambil `<user>/<repo>` dari `git remote get-url origin`). Isi bagian "Versi teruji": output `node -v`, `appium -v`, `appium driver list --installed`, `xcodebuild -version`.
**Bukti:** audit F7.1 DONE.

### F7.2 Allure di GitHub Pages
**Claude:**
1. Tambah job `report` di `tests.yml` (needs: web, jalan di push ke branch utama): unduh artifact allure-results, `npx allure-commandline generate` atau install Allure via action, lalu publish dengan `actions/upload-pages-artifact` + `actions/deploy-pages` (permissions: `pages: write`, `id-token: write`).
2. User mengaktifkan: Settings → Pages → Source = GitHub Actions.
**Bukti:** URL Pages menampilkan Allure report.

### F7.3 Portfolio [MANUAL]
**Claude (persiapan):** `gitleaks detect --redact` harus bersih; cek `git log` tidak berisi `.env.*.real`. Draft naskah demo 2–3 menit dan draft post singkat, simpan di `docs/notes/portfolio.md`.
**User:** rekam demo, ubah repo jadi Public (Settings → General → Danger Zone), publikasikan post.

---

## Fase S — Showcase & portfolio

Aturan fase ini:
- **Cek gerbang dulu** (lihat ROADMAP.md bagian Fase S). Kalau gerbang belum terpenuhi, jangan mulai; tampilkan item gerbang yang masih kurang. Pengecualian: S-B1 dicatat sejak F1.4.
- Status dipantau user di spreadsheet (https://docs.google.com/spreadsheets/d/1oenghfpfY2JUKXRcspxXj_sZijDGKZA612ig8JVYh8k/edit). Claude tidak bisa mengubah spreadsheet itu; setelah item selesai, ingatkan user mengubah kolom Status, dan catat di `docs/PROGRESS.md` seperti biasa.
- Semua bahan demo disimpan di `docs/showcase/`.

### S-B1 Log metrik AI
**Tujuan:** angka nyata tentang kualitas hasil AI untuk demo dan portfolio.
**Claude:** buat `docs/ai-metrics.md` dengan tabel: Tanggal | ID roadmap | Command/prompt | Model | Token (dari `/context` atau `/usage` yang ditempel user) | Lolos review pertama (ya/tidak) | Baris diubah manual (`git diff --stat` antara commit AI dan commit perbaikan) | Jenis kesalahan (locator/assertion/data/lainnya). Setiap kali `/tocode`, `/alur-ai`, atau `/k6` dipakai, tambah satu baris. Di bagian atas: ringkasan otomatis (jumlah baris, % lolos review pertama, kesalahan terbanyak) yang diperbarui saat rekap 9 Januari.
**Bukti:** minimal 5 baris data + ringkasan.

### S-A1 `npm run demo`
**Claude:** tambah `scripts/demo.sh` + script `"demo": "bash scripts/demo.sh"`. Isi: cek emulator (nyalakan kalau perlu), jalankan paralel `npm run test:web:smoke`, `npm run test:api:func`, `npm run test:api`, `GREP=@smoke npm run test:android` (output tiap job ke `demo-logs/<job>.log`), tunggu semua, tampilkan tabel hasil (job, status, durasi), lalu `npm run report`. Gagal satu job tidak menghentikan job lain. Tambah `demo-logs/` ke `.gitignore`.
**Bukti:** `npm run demo` hijau dua kali berturut-turut; catat durasi total di `docs/showcase/demo-alur-ai.md`.

### S-A2 Demo "requirement ke bug dalam 5 menit"
**Claude:** tulis `docs/showcase/demo-alur-ai.md`: user story pendek baru (bukan checkout, mis. "sort produk"), urutan langkah demo dengan perkiraan detik per langkah, kalimat penjelasan singkat per langkah, titik di mana user menyetujui issue, dan rencana cadangan kalau satu langkah gagal (pakai hasil dari `docs/examples/checkout-story/`).
**User:** latihan 2x dengan stopwatch; Claude mencatat waktunya di file yang sama.
**Bukti:** file ada, waktu latihan terbaik ≤ 7 menit.

### S-A3 Demo self-healing locator
**Claude:** tulis `docs/showcase/demo-self-healing.md`: branch `demo/self-healing`, locator yang dirusak (mis. `CartPage` tombol checkout), perintah test, cara memanggil skill `test-failure-triage`, diff perbaikan yang diharapkan. Latih sekali, simpan diff aslinya di file. Jangan merge branch demo ke main.
**Bukti:** file ada berisi diff nyata.

### S-C3 Hook demo
**Claude:** rapikan hook dari F5.8 (di `plugins/qa-kit/hooks/` atau `.claude/settings.json`, ikuti dokumentasi hooks terbaru: https://code.claude.com/docs/en/hooks-guide.md): (1) setelah edit `*.ts` di `projects/`: `npx eslint --fix` file itu; (2) setelah edit `*.spec.ts`: jalankan test file itu saja; (3) sebelum perintah Bash: tolak kalau perintah membaca `.env.*.real`. Pastikan pesan hook singkat dan terbaca di layar demo.
**Bukti:** tunjukkan ketiga hook bekerja (catat di `docs/showcase/demo-self-healing.md` bagian "Hook").

### S-E1 README etalase (versi kelas)
**Claude:** susun ulang README: judul + satu kalimat nilai, GIF demo (user merekam 15 detik dari S-A1, simpan di `docs/showcase/demo.gif`), diagram arsitektur Mermaid (repo → web/native/api → report/CI), tabel metrik dari S-B1 dan jumlah test per platform (hitung dari repo), "Jalankan dalam 3 perintah", bagian "Cara dibangun" (jujur bahwa dibantu Claude Code, lihat catatan portfolio no. 1). Badge CI menyusul di F7.1.
**User:** rekam GIF (QuickTime + konversi, atau aplikasi GIF gratis).
**Bukti:** README berisi blok `mermaid`, tabel metrik, dan GIF.

### S-A5 Video cadangan [MANUAL]
**Claude:** tulis naskah 2–3 menit di `docs/showcase/video.md` (urutan: S-A1 → S-A2 → S-A3 → S-C3, kalimat per adegan).
**User:** rekam layar (QuickTime: File → New Screen Recording), unggah ke Drive/YouTube unlisted, tempel link ke `docs/showcase/video.md`.
**Bukti:** link video ada di file.

### S-E3 Slide show-and-tell
**Claude:** tulis kerangka 5 slide di `docs/showcase/slides.md`: (1) masalah, (2) arsitektur (diagram), (3) demo (link S-A5 sebagai cadangan), (4) angka dari S-B1, (5) pelajaran + pertanyaan. Tawarkan user membuat deck dari kerangka ini di Claude (Slides) atau Google Slides.
**Bukti:** file ada, user menyetujui isinya.

### S-A4 Satu test, empat device
**Claude:** siapkan perintah berurutan untuk spec yang sama di Android emulator, iOS simulator, dan iPhone asli (opsional HP Android asli), plus naskah rekaman grid.
**User:** rekam layar tiap device, gabungkan jadi grid (iMovie atau editor gratis), tambah link ke `docs/showcase/video.md`.
**Bukti:** link rekaman ada.

### S-B3 Allure lengkap
**Claude:** tambah `categories.json` (locator, timing, data, environment, bug aplikasi berdasarkan pola pesan error) dan `environment.properties` (platform, device, versi app, commit) yang disalin ke `allure-results` sebelum generate; di CI simpan dan pulihkan folder `history` antar run.
**Bukti:** report menampilkan Categories, Environment, dan Trend.

### S-B2 Dashboard QA
**Claude:** halaman statis di GitHub Pages (satu `index.html` yang membaca `dashboard.json` hasil job CI): tren lulus/gagal 14 run terakhir, test flaky (lulus setelah retry), durasi per platform, jumlah test per layer, dan ringkasan dari `docs/ai-metrics.md`. Job CI menulis `dashboard.json` dari hasil Playwright/WDIO/k6.
**Bukti:** URL Pages menampilkan data run terbaru.

### S-B4 Tren performa k6
**Claude:** simpan ringkasan k6 (`--summary-export`) sebagai artifact tiap run, gabungkan ke `dashboard.json` (p95, error rate), tampilkan grafik di dashboard S-B2. Threshold tetap memerahkan CI.
**Bukti:** grafik p95 minimal 3 run.

### S-C1 Eval untuk prompt
**Claude:** buat `evals/prompt01/` berisi 3–5 user story + kunci (AC yang harus tercakup, field yang boleh disebut). Script `evals/run.sh` menjalankan Prompt 01 per story (lewat `claude -p` dengan konfirmasi user soal pemakaian kuota), lalu `evals/score.js` menilai: semua AC tercakup, ada test negatif, tidak ada field di luar daftar. Hasil ke `evals/results.md`.
**Bukti:** skor tercatat; satu perbaikan prompt yang menaikkan skor.

### S-C2 Plugin qa-kit dipublikasikan
**Claude:** pindahkan `plugins/qa-kit` ke repo publik sendiri (dengan izin user), tambah `.claude-plugin/marketplace.json` sesuai dokumentasi https://code.claude.com/docs/en/plugins/create-marketplace.md, README cara pasang.
**User:** buat repo publik dan izinkan push.
**Bukti:** di mesin bersih, `/plugin marketplace add <user>/qa-kit` lalu install berhasil.

### S-C4 Subagent reviewer di PR
**Claude:** versi lokal (gratis): command `/review-pr <nomor>` yang memanggil subagent `test-reviewer` atas diff PR lalu memposting komentar lewat GitHub MCP setelah user menyetujui teksnya. Versi CI (opsional, butuh API key berbayar): jelaskan biaya ke user sebelum memasang.
**Bukti:** satu PR berisi komentar checklist.

### S-D1 Skenario mobile nyata
**Claude:** tambah test di `specs/shared/` (atau per platform kalau perilakunya beda): deep link ke halaman produk, dialog izin, dark mode, rotasi layar, internet mati (Android: `adb shell svc wifi disable` / `svc data disable`, kembalikan di `after`), bahasa ID/EN kalau app mendukung. Semua bertag `@regression`.
**Bukti:** minimal 4 test baru hijau.

### S-D2 Contract test API
**Claude:** validasi response terhadap schema OpenAPI (Petstore dari A5, atau API sendiri) memakai validator JSON Schema di Playwright API test.
**Bukti:** test contract hijau dan gagal kalau satu field schema diubah.

### S-D3 OWASP ZAP baseline
**Claude:** job CI `zap-baseline` dengan action resmi ZAP ke URL demo web (hanya situs yang boleh discan; saucedemo publik cukup baseline pasif). Laporan HTML sebagai artifact; job tidak memblokir merge di awal.
**Bukti:** job ada dan menghasilkan laporan.

### S-D4 Lighthouse CI
**Claude:** job `lighthouse` (Lighthouse CI) dengan budget skor minimal (mis. performa 70, aksesibilitas 90) ke halaman demo.
**Bukti:** job ada, skor tercatat.

### S-D5 Test data factory
**Claude:** helper `projects/web/fixtures/data.ts` (fixture Playwright) yang membuat data lewat API sebelum test dan menghapus sesudahnya; pakai di minimal 2 test.
**Bukti:** dua test memakai fixture, tetap hijau 3x.

### S-E4 Repo rapi siap publik
**Claude:** CHANGELOG (dari riwayat commit), LICENSE (tanya user: MIT atau lainnya), CONTRIBUTING singkat, tag `v1.0.0` (dengan izin), `gitleaks detect --redact` bersih, cek tidak ada materi kelas di repo (catatan portfolio no. 3).
**Bukti:** semua file ada, gitleaks bersih. Setelah ini baru F7.3.

### S-E2 Halaman studi kasus
**Claude:** draft studi kasus (masalah, pendekatan, arsitektur, angka, pelajaran, video) di `docs/showcase/case-study.md`; tawarkan versi halaman web lewat GitHub Pages.
**Bukti:** link halaman di README.

### S-E5 Post LinkedIn
**Claude:** draft post + 5–7 slide carousel di `docs/showcase/post.md`. User yang memposting.
**Bukti:** draft disetujui user.

### S-E6 Target app sendiri (opsional)
**Claude:** jalankan `/cek-kode` untuk app user, buat rencana migrasi target (base URL, page object baru) sebagai fase baru di ROADMAP.
**Bukti:** rencana disetujui user.

---

## Optimasi (verifikasi saja)

### O1–O7
**Claude:** jalankan `npm run doctor`, `npm run lint`, `npm run typecheck`, `git ls-files | grep -E '\.env\..*\.real'` (harus kosong), cek audit O2/O5/O7. Centang yang lolos. O7 dicek ulang setiap kali ada file test baru.
