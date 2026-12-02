#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
echo '[V31.2] Installation du portail'
npm install
echo '[V31.2] Installation du moteur Digimon et des dependances workspace'
(cd digimon-arena && bash render-build.sh)
node --check portal-digimon.cjs
node --check server.js
echo '[V31.2] Verification du deploiement terminee'
