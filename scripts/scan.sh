#!/usr/bin/env bash
# Inventaris kode yang SUDAH ADA di repo ini (bukan asumsi starter).
# Hasil ke stdout dan docs/SCAN.md. Dipakai /cek-kode sebelum eksekusi roadmap.
# Kompatibel dengan bash 3.2 bawaan macOS dan find/grep BSD.
cd "$(dirname "$0")/.." || exit 1
OUT=docs/SCAN.md
mkdir -p docs

PRUNE='\( -name node_modules -o -name .git -o -name venv -o -name .venv -o -name dist -o -name build -o -name Pods -o -name DerivedData -o -name .gradle -o -name playwright-report -o -name test-results -o -name allure-results -o -name allure-report -o -name .next \) -prune'
files() { eval "find . $PRUNE -o -type f $1 -print" 2>/dev/null; }
cnt() { files "$1" | wc -l | tr -d ' '; }
list() { files "$1" | sed 's|^\./||' | head -${2:-15}; }

{
echo "# SCAN — kondisi kode saat ini"
echo
echo "Dibuat: $(date '+%Y-%m-%d %H:%M') oleh scripts/scan.sh"
echo

echo "## Git"
if [ -d .git ]; then
  echo "- Branch: $(git branch --show-current 2>/dev/null)"
  echo "- Jumlah commit: $(git rev-list --count HEAD 2>/dev/null || echo 0)"
  echo "- Remote: $(git remote get-url origin 2>/dev/null || echo 'belum ada')"
  echo "- File belum di-commit: $(git status --porcelain 2>/dev/null | wc -l | tr -d ' ')"
else
  echo "- Belum repo git"
fi
echo

echo "## Bahasa (jumlah file)"
for ext in ts tsx js mjs py java kt swift dart yaml yml feature robot; do
  n=$(cnt "-name '*.$ext'")
  [ "$n" -gt 0 ] && echo "- .$ext: $n"
done
echo

echo "## Project Node (package.json) dan dependensi testing"
for pj in $(files "-name package.json"); do
  deps=$(grep -oE '"(@playwright/test|playwright|cypress|webdriverio|@wdio/[a-z-]+|appium[a-z0-9-]*|selenium-webdriver|jest|mocha|vitest|detox|k6|@axe-core/[a-z]+|allure[a-z-]*|zod|ajv|supertest|axios|@cucumber/cucumber|nightwatch|testcafe|puppeteer)"' "$pj" | tr -d '"' | sort -u | tr '\n' ' ')
  echo "- \`${pj#./}\`: ${deps:-(tidak ada dependensi testing)}"
  scripts=$(command -v node >/dev/null && node -e 'try{const p=require(process.argv[1]);console.log(Object.keys(p.scripts||{}).join(" "))}catch(e){}' "$PWD/${pj#./}" 2>/dev/null)
  [ -n "$scripts" ] && echo "  - scripts: $scripts"
done
echo

echo "## Python / Java / lainnya"
for f in $(files "\\( -name 'requirements*.txt' -o -name pyproject.toml -o -name Pipfile -o -name pom.xml -o -name 'build.gradle*' -o -name pubspec.yaml \\)"); do
  hits=$(grep -oiE 'pytest|playwright|appium|selenium|robotframework|locust|behave|requests|httpx|testng|junit|rest-assured|cucumber|espresso|xcuitest|patrol|integration_test' "$f" | tr 'A-Z' 'a-z' | sort -u | tr '\n' ' ')
  echo "- \`${f#./}\`: ${hits:-(tidak ada kata kunci testing)}"
done
echo

echo "## Config framework yang ditemukan"
list "\\( -name 'playwright.config.*' -o -name 'wdio*.conf.*' -o -name 'cypress.config.*' -o -name 'jest.config.*' -o -name 'vitest.config.*' -o -name pytest.ini -o -name conftest.py -o -name 'testng*.xml' -o -name '.detoxrc*' -o -name 'tsconfig*.json' -o -name 'eslint.config.*' -o -name '.eslintrc*' -o -name '.prettierrc*' \\)" 30 | sed 's/^/- /'
echo

echo "## File test"
echo "| Pola | Jumlah | Contoh |"
echo "| --- | --- | --- |"
for pat in "*.spec.ts" "*.spec.js" "*.test.ts" "*.test.js" "*.cy.ts" "*.cy.js" "test_*.py" "*_test.py" "*Test.java" "*Test.kt" "*.feature" "*.robot"; do
  n=$(cnt "-name '$pat'")
  [ "$n" -gt 0 ] && echo "| \`$pat\` | $n | $(list "-name '$pat'" 3 | tr '\n' ' ') |"
done
k6n=$(grep -rlE "from ['\"]k6" --include=*.js --include=*.ts . 2>/dev/null | grep -v node_modules | wc -l | tr -d ' ')
[ "$k6n" -gt 0 ] && echo "| script k6 | $k6n | $(grep -rlE "from ['\"]k6" --include=*.js --include=*.ts . 2>/dev/null | grep -v node_modules | head -3 | tr '\n' ' ') |"
mn=$(grep -rlE "^appId:" --include=*.yaml --include=*.yml . 2>/dev/null | grep -v node_modules | wc -l | tr -d ' ')
[ "$mn" -gt 0 ] && echo "| flow Maestro | $mn | $(grep -rlE "^appId:" --include=*.yaml --include=*.yml . 2>/dev/null | grep -v node_modules | head -3 | tr '\n' ' ') |"
echo

echo "## Page / screen object"
eval "find . $PRUNE -o -type d \\( -iname pages -o -iname screens -o -iname pageobjects -o -iname page-objects -o -iname po \\) -print" 2>/dev/null | sed 's|^\./||;s/^/- /' | head -10
echo

echo "## CI/CD"
list "\\( -path './.github/workflows/*' -o -name Jenkinsfile -o -name .gitlab-ci.yml -o -name bitbucket-pipelines.yml -o -name 'azure-pipelines*.yml' -o -name .circleci \\)" | sed 's/^/- /'
echo

echo "## File AI / Claude"
for f in CLAUDE.md AGENTS.md GEMINI.md .mcp.json .claude/settings.json .github/copilot-instructions.md .cursorrules .clinerules; do
  [ -e "$f" ] && echo "- $f"
done
for k in $(find . -maxdepth 3 -name "*.kit.*" -not -path "./node_modules/*" 2>/dev/null); do echo "- ${k#./} (versi kit, perlu digabung)"; done
[ -d .claude/commands ] && echo "- .claude/commands: $(ls .claude/commands | tr '\n' ' ')"
[ -d .claude/skills ] && echo "- .claude/skills: $(ls .claude/skills | tr '\n' ' ')"
echo

echo "## Env & rahasia (nama file saja, isi TIDAK dibaca)"
list "-name '.env*'" 20 | sed 's/^/- /'
echo

echo "## Aplikasi yang dites"
list "\\( -name '*.apk' -o -name '*.aab' -o -name '*.ipa' \\)" | sed 's/^/- /'
eval "find . $PRUNE -o -type d -name '*.app' -print" 2>/dev/null | sed 's|^\./||;s/^/- /' | head -5
echo

echo "## Penanda pekerjaan"
echo "- TODO/FIXME di kode test: $(grep -rnE 'TODO|FIXME' --include=*.ts --include=*.js --include=*.py --include=*.java . 2>/dev/null | grep -v node_modules | wc -l | tr -d ' ')"
echo "- Pemakaian sleep/pause/waitForTimeout: $(grep -rnE 'waitForTimeout|\.pause\(|time\.sleep|Thread\.sleep|cy\.wait\([0-9]' --include=*.ts --include=*.js --include=*.py --include=*.java . 2>/dev/null | grep -v node_modules | wc -l | tr -d ' ')"
echo "- Locator XPath: $(grep -rnE "xpath|//[a-zA-Z.*]+\[@" --include=*.ts --include=*.js --include=*.py --include=*.java . 2>/dev/null | grep -v node_modules | wc -l | tr -d ' ')"
} | tee "$OUT"

echo
echo ">> Tersimpan di $OUT"
