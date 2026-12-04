#!/usr/bin/env bash
set -euo pipefail

if [[ $# -ne 1 || "$1" != /* || ! -d "$1" ]]; then
  printf 'Usage: bash build-frontend.sh ABSOLUTE_RELEASE_PATH\n' >&2
  exit 1
fi

cd "$1"
HUSKY=0 npm ci --include=dev
npm run build --workspace=apps/front -- --base /
[[ -s apps/front/dist/index.html ]] || {
  printf 'The frontend build did not produce index.html.\n' >&2
  exit 1
}
npm ci --omit=dev --ignore-scripts --workspace=apps/bff
chmod a+x . apps apps/front
chmod -R a+rX apps/front/dist
