#!/usr/bin/env bash
# Bersih-bersih disk, jalankan sebulan sekali. Tidak menghapus AVD atau simulator yang masih valid.
echo "Sebelum:"; du -sh ~/Library/Developer ~/Library/Android ~/.gradle 2>/dev/null
rm -rf ~/Library/Developer/Xcode/DerivedData/*
xcrun simctl delete unavailable 2>/dev/null
brew cleanup -s
npm cache verify >/dev/null
echo "Sesudah:"; du -sh ~/Library/Developer ~/Library/Android ~/.gradle 2>/dev/null
echo "AVD yang tidak dipakai: hapus lewat Android Studio > Device Manager."
