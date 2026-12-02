#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
node prepare-render-v313.mjs
node --check server.mjs
node --check gateway-v30.mjs
