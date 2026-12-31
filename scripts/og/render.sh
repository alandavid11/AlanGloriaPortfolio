#!/bin/sh
# Renders the share images into public/. Usage: scripts/og/render.sh
cd "$(dirname "$0")" || exit 1
shot() {
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --hide-scrollbars \
    --allow-file-access-from-files --window-size=1200,630 --virtual-time-budget=4000 \
    --user-data-dir="$(mktemp -d)" --screenshot="$PWD/../../public/$2.png" "file://$PWD/$1" 2>/dev/null
}
shot og.html og &
for app in duogym walletme raro word; do shot "app.html#$app" "og-$app" & done
wait
