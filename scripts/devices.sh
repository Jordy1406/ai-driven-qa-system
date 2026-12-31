#!/usr/bin/env bash
# Daftar semua device untuk mengisi UDID / AVD / IOS_DEVICE_NAME di file .env
echo "== Android: emulator & HP asli yang terhubung (UDID = kolom pertama) =="
adb devices -l 2>/dev/null || echo "adb belum ada"
echo
echo "== Android: AVD tersedia (isi AVD=...) =="
emulator -list-avds 2>/dev/null || echo "emulator belum ada"
echo
echo "== iOS Simulator (isi IOS_DEVICE_NAME=... dan IOS_VERSION=...) =="
xcrun simctl list devices available 2>/dev/null | grep -E "^-- iOS|iPhone|iPad" || echo "Xcode belum ada"
echo
echo "== iPhone/iPad asli (UDID dalam kurung terakhir) =="
xcrun xctrace list devices 2>/dev/null | sed -n '/== Devices ==/,/== Simulators ==/p' | grep -v "==" | grep -iv "mac"
