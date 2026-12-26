#!/usr/bin/env bash
# F7.2: terbitkan Allure report ke branch gh-pages (folder allure/) tanpa artifact Actions.
# Pakai: PAGES_REMOTE=<url git> bash scripts/publish-gh-pages.sh <folder allure-report>
# Commit ditumpuk di atas gh-pages (tanpa force push); file lain di branch itu tidak disentuh.
set -euo pipefail
SRC="${1:?Argumen 1 = folder allure-report}"
: "${PAGES_REMOTE:?PAGES_REMOTE belum diisi}"
BRANCH="${PAGES_BRANCH:-gh-pages}"
[ -f "$SRC/index.html" ] || { echo "Tidak ada $SRC/index.html; tidak ada yang diterbitkan." >&2; exit 1; }

tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
git -C "$tmp" init -q
git -C "$tmp" remote add origin "$PAGES_REMOTE"
rc=0
git -C "$tmp" ls-remote --exit-code --heads origin "$BRANCH" >/dev/null || rc=$?
case $rc in
  0) git -C "$tmp" fetch -q --depth 1 origin "$BRANCH" && git -C "$tmp" checkout -q -b "$BRANCH" FETCH_HEAD ;;
  2) git -C "$tmp" checkout -q --orphan "$BRANCH" ;; # branch belum ada
  *) exit "$rc" ;;
esac

rm -rf "$tmp/allure"
cp -R "$SRC" "$tmp/allure"
touch "$tmp/.nojekyll"
[ -f "$tmp/index.html" ] || echo '<meta http-equiv="refresh" content="0; url=allure/">' > "$tmp/index.html"

git -C "$tmp" add -A
if git -C "$tmp" diff --cached --quiet; then echo "Report tidak berubah."; exit 0; fi
git -C "$tmp" -c user.name='github-actions[bot]' -c user.email='41898282+github-actions[bot]@users.noreply.github.com' \
  -c commit.gpgsign=false commit -q -m "Allure report ${GITHUB_SHA:-local}"
git -C "$tmp" push -q origin "HEAD:$BRANCH"
echo "Terbit ke branch $BRANCH (folder allure/)."
