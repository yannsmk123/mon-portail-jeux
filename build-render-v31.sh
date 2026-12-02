#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
npm install
# Fallback even if npm lifecycle scripts were disabled in the build settings.
node digimon-arena/prepare-render-v313.mjs
node --check portal-digimon.cjs
node --check server.js
