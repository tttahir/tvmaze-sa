#!/usr/bin/env bash
set -euo pipefail

if [[ $# -ne 2 || ! -s "$1/apps/front/dist/index.html" ]]; then
  printf 'Usage: bash check-frontend.sh RELEASE_PATH HTTPS_ORIGIN\n' >&2
  exit 1
fi

frontend_host=$(node --input-type=module - "$2" <<'NODE'
const value = process.argv[2];
const url = new URL(value);
if (url.protocol !== "https:" || url.origin !== value) {
  throw new Error("Provide an HTTPS origin without a trailing slash");
}
console.log(url.hostname);
NODE
)

# Probe the local Nginx listener, including installations with a private TLS CA.
curl --fail --silent --show-error --max-time 2 --insecure --noproxy '*' \
  --connect-to "${frontend_host}::127.0.0.1:" "$2/" | \
  cmp -s "$1/apps/front/dist/index.html" -
