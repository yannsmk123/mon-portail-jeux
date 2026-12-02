#!/usr/bin/env bash
set -euo pipefail
npm install
(cd digimon-arena && bash render-build.sh)
node --check portal-digimon.cjs
node --check server.js
