#!/usr/bin/env bash
set -euo pipefail

project_root=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd)
tar -czf "$project_root/app-release.tar.gz" -C "$project_root" \
  package.json package-lock.json tsconfig.json \
  apps/front/package.json apps/front/index.html apps/front/vite.config.ts \
  apps/front/tsconfig.json apps/front/tsconfig.app.json apps/front/tsconfig.node.json \
  apps/front/src apps/front/public \
  apps/bff/package.json apps/bff/tsconfig.json apps/bff/tsconfig.build.json apps/bff/dist \
  packages/types/package.json packages/types/tsconfig.json \
  packages/types/src packages/types/dist \
  scripts/build-frontend.sh scripts/check-frontend.sh \
  deploy/nginx/tvmaze-sa.locations.conf
