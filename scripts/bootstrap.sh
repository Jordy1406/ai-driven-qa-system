#!/usr/bin/env bash
# Setup sekali jalan untuk MacBook. Aman dijalankan ulang.
# Langkah yang HARUS manual (tidak bisa diotomasi): lihat README bagian "Langkah manual".
set -euo pipefail
cd "$(dirname "$0")/.."

step() { printf '\n\033[1;34m==> %s\033[0m\n' "$1"; }

if [[ "$(uname)" != "Darwin" ]]; then
  echo "Script ini untuk macOS." && exit 1
fi

step "Homebrew"
if ! command -v brew >/dev/null; then
  echo "Homebrew belum ada. Install dulu: https://brew.sh lalu jalankan ulang script ini." && exit 1
fi
brew bundle --file=Brewfile

step "Environment variable (~/.zshrc)"
add_line() { grep -qxF "$1" ~/.zshrc 2>/dev/null || echo "$1" >> ~/.zshrc; }
add_line 'export NVM_DIR="$HOME/.nvm"'
add_line '. "$(brew --prefix nvm)/nvm.sh"'
add_line 'export JAVA_HOME=$(/usr/libexec/java_home -v 17 2>/dev/null)'
add_line 'export ANDROID_HOME=$HOME/Library/Android/sdk'
add_line 'export PATH=$PATH:$ANDROID_HOME/platform-tools:$ANDROID_HOME/emulator:$ANDROID_HOME/cmdline-tools/latest/bin:$HOME/.maestro/bin'
export NVM_DIR="$HOME/.nvm"; mkdir -p "$NVM_DIR"
# shellcheck disable=SC1091
. "$(brew --prefix nvm)/nvm.sh"
export JAVA_HOME=$(/usr/libexec/java_home -v 17 2>/dev/null || true)
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/platform-tools:$ANDROID_HOME/emulator:$HOME/.maestro/bin

step "Node.js (versi dari .nvmrc)"
nvm install
nvm use

step "Dependensi project"
npm ci || npm install

step "Appium $(cat .appium-version) + driver"
npm i -g "appium@$(cat .appium-version)"
for d in uiautomator2 xcuitest mac2; do
  appium driver list --installed 2>&1 | grep -q "$d" && appium driver update "$d" || appium driver install "$d" || true
done

step "Maestro"
command -v maestro >/dev/null || curl -fsSL "https://get.maestro.mobile.dev" | bash

step "Browser Playwright"
npx -w projects/web playwright install

step "Git hooks (husky)"
[[ -d .git ]] && npx husky || echo "Belum ada .git - jalankan 'git init' lalu 'npx husky'"

step "Selesai - cek hasil"
bash scripts/doctor.sh || true
echo
echo "Jalankan: source ~/.zshrc"
