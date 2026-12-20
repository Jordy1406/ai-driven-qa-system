#!/usr/bin/env bash
# Cek semua tools. Keluar dengan kode 1 kalau ada yang wajib belum ada.
missing=0
ok()   { printf '  \033[32mOK\033[0m   %-14s %s\n' "$1" "$2"; }
miss() { printf '  \033[31mMISS\033[0m %-14s %s\n' "$1" "$2"; missing=1; }
warn() { printf '  \033[33mWARN\033[0m %-14s %s\n' "$1" "$2"; }

check() { # nama, perintah versi, wajib(1/0), saran
  if command -v "$1" >/dev/null 2>&1; then ok "$1" "$(eval "$2" 2>&1 | head -1)"
  elif [[ "$3" == 1 ]]; then miss "$1" "$4"
  else warn "$1" "$4"; fi
}

echo "== Tools wajib =="
check node     "node -v"                 1 "nvm install (lihat .nvmrc)"
check java     "java -version"           1 "brew install --cask temurin@17"
check adb      "adb version"             1 "Android Studio > SDK Platform-Tools"
check emulator "emulator -version"       1 "Android Studio > SDK Tools > Emulator"
check xcrun    "xcodebuild -version"     1 "Install Xcode dari App Store"
check appium   "appium -v"               1 "npm i -g appium@\$(cat .appium-version)"
check k6       "k6 version"              1 "brew install k6"
check allure   "allure --version"        1 "brew install allure"
echo "== Tools pendukung =="
check maestro  "maestro --version"       0 "curl -fsSL https://get.maestro.mobile.dev | bash"
check gitleaks "gitleaks version"        0 "brew install gitleaks"
check gh       "gh --version"            0 "brew install gh, lalu gh auth login"
check claude   "claude --version"        0 "curl -fsSL https://claude.ai/install.sh | bash"

echo "== Node sesuai .nvmrc =="
want=$(cat "$(dirname "$0")/../.nvmrc" 2>/dev/null)
have=$(node -v 2>/dev/null | sed 's/v\([0-9]*\).*/\1/')
[[ "$want" == "$have" ]] && ok "node" "v$have" || warn "node" "pakai v$want (sekarang v$have): nvm use"

echo "== Driver Appium =="
if command -v appium >/dev/null; then
  for d in uiautomator2 xcuitest mac2; do
    appium driver list --installed 2>&1 | grep -q "$d" && ok "$d" "terpasang" || miss "$d" "appium driver install $d"
  done
fi

echo "== Device terhubung =="
command -v adb >/dev/null && adb devices | tail -n +2 | sed '/^$/d' | sed 's/^/  /'
command -v emulator >/dev/null && echo "  AVD: $(emulator -list-avds 2>/dev/null | tr '\n' ' ')"

exit $missing
