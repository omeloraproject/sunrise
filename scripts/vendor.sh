#!/bin/sh
# Build Sunrise, pack it, and install the same copy in the site, Bridge and Fundraise.
# Run from the sunrise folder: sh scripts/vendor.sh
set -e
version=$(node -p "require('./package.json').version")
npm run -s build
npm pack --silent >/dev/null
# Each app has its own folder, so the three installs can run at once.
pids=""
for app in omelora-v2 bridge fundraise; do
  (
    mkdir -p "../$app/vendor"
    cp "omelora-sunrise-$version.tgz" "../$app/vendor/"
    cd "../$app"
    npm install --silent --prefer-offline --no-audit --no-fund "@omelora/sunrise@file:vendor/omelora-sunrise-$version.tgz"
    echo "$app now uses Sunrise $version"
  ) &
  pids="$pids $!"
done
for pid in $pids; do wait "$pid"; done
