#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
test -f packages/shared/dist/index.js
test -f apps/api/dist/index.js
npx --yes pnpm@10.30.1 --filter '@aegis/api...' --fail-if-no-match install --prod --frozen-lockfile
node apps/api/check-render-v312.mjs
node --check server.mjs
node --check gateway-v30.mjs
