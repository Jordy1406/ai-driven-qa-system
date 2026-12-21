# apps/

Aplikasi yang dites tidak di-commit (lihat .gitignore). Unduh sendiri:

| File | Untuk | Sumber |
| --- | --- | --- |
| `android/mydemoapp.apk` | Emulator & HP Android | Releases di GitHub `saucelabs/my-demo-app-android` |
| `ios/MyDemoApp.app` | iOS Simulator | Releases di GitHub `saucelabs/my-demo-app-ios` (build simulator, extract .zip) |
| iPhone asli | iPhone kamu | Build dari source `saucelabs/my-demo-app-ios` di Xcode dengan Personal Team kamu, Run ke iPhone; isi `IOS_BUNDLE_ID` di `.env.ios.real` |

Build simulator (.app) tidak bisa dipasang di iPhone asli.
