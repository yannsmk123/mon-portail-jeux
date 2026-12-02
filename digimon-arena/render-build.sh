#!/usr/bin/env bash
set -euo pipefail
npx --yes pnpm@10.30.1 --filter @aegis/api... install --prod --frozen-lockfile
node --check server.mjs
node --check gateway-v30.mjs
