#!/usr/bin/env bash
set -euo pipefail

if [[ $# -ne 3 ]]; then
  printf 'Usage: bash deploy.sh DEPLOY_PATH COMMIT_SHA ARCHIVE\n' >&2
  exit 1
fi

deploy_root=$1
commit_sha=$2
archive=$3
service_name=sa-show-explorer-bff

fail() {
  printf '%s\n' "$1" >&2
  exit 1
}

[[ "$deploy_root" == /* && -d "$deploy_root" && -r "$deploy_root/.env" ]] || \
  fail 'DEPLOY_PATH must be an existing absolute path containing a readable .env.'
[[ "$commit_sha" =~ ^[a-f0-9]{40}$ && -f "$archive" ]] || \
  fail 'Provide a commit SHA and an existing release archive.'

state_dir="$deploy_root/.deploy"
current_link="$state_dir/current"
[[ -L "$current_link" && -d "$current_link/apps/bff" ]] || \
  fail 'Create .deploy/current as described in README.md before the first deployment.'
mkdir -p "$state_dir/releases"
exec 9> "$state_dir/deploy.lock"
flock -n 9

expected_directory="$current_link/apps/bff"
[[ "$(systemctl show "$service_name" --property=WorkingDirectory --value)" == "$expected_directory" ]] || \
  fail 'Update the service WorkingDirectory to .deploy/current/apps/bff and run daemon-reload.'
[[ "$(systemctl show "$service_name" --property=ExecStart --value)" == *"$current_link/apps/bff/dist/index.js"* ]] || \
  fail 'Update the service ExecStart to .deploy/current/apps/bff/dist/index.js and run daemon-reload.'
sudo -n -l /usr/bin/systemctl restart "$service_name" > /dev/null

health_url=$(node --env-file="$deploy_root/.env" --input-type=module - <<'NODE'
const port = Number(process.env.BFF_PORT);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("BFF_PORT must be an integer between 1 and 65535");
}
console.log(`http://127.0.0.1:${port}/api/health-checks`);
NODE
)

frontend_origin=$(node --env-file="$deploy_root/.env" --input-type=module - <<'NODE'
const value = process.env.FRONTEND_ORIGIN;
const url = new URL(value);
if (url.protocol !== "https:" || url.origin !== value) {
  throw new Error("FRONTEND_ORIGIN must be an HTTPS origin without a trailing slash");
}
console.log(url.origin);
NODE
)

previous_release=$(cd "$current_link" && pwd -P)
release_dir=$(mktemp -d "$state_dir/releases/$commit_sha.XXXXXXXX")
is_switched=false

switch_release() {
  node --input-type=module - "$1" "$current_link" <<'NODE'
import { renameSync, symlinkSync } from "node:fs";
const [target, current] = process.argv.slice(2);
const next = `${current}.next-${process.pid}`;
symlinkSync(target, next);
renameSync(next, current);
NODE
}

finish_deployment() {
  local exit_code=$?
  trap - EXIT
  if [[ "$exit_code" -ne 0 && "$is_switched" == true ]]; then
    printf 'Deployment failed; restoring %s\n' "$previous_release" >&2
    if switch_release "$previous_release"; then
      sudo -n /usr/bin/systemctl restart "$service_name" || \
        printf 'Could not restart the previous release; inspect the service logs.\n' >&2
    else
      printf 'Could not restore the previous release symlink.\n' >&2
    fi
  fi
  rm -f -- "$archive"
  rmdir -- "$(dirname "$archive")" 2> /dev/null || true
  exit "$exit_code"
}
trap finish_deployment EXIT

tar -xzf "$archive" -C "$release_dir"
[[ -f "$release_dir/apps/bff/dist/index.js" ]] || fail 'The archive does not contain a built BFF.'
[[ -f "$release_dir/scripts/build-frontend.sh" ]] || fail 'The archive does not contain the frontend build script.'
[[ -f "$release_dir/scripts/check-frontend.sh" ]] || fail 'The archive does not contain the frontend health check.'
bash "$release_dir/scripts/build-frontend.sh" "$release_dir"
chmod a+x "$state_dir" "$state_dir/releases"

is_switched=true
switch_release "$release_dir"
sudo -n /usr/bin/systemctl restart "$service_name"

for attempt in {1..20}; do
  if systemctl is-active --quiet "$service_name" && \
    curl --fail --silent --max-time 2 "$health_url" > /dev/null && \
    bash "$release_dir/scripts/check-frontend.sh" "$release_dir" "$frontend_origin"; then
    printf 'Deployed commit %s to %s\n' "$commit_sha" "$release_dir"
    exit 0
  fi
  sleep 1
done

printf 'The frontend or BFF did not become healthy; inspect journalctl -u %s.\n' "$service_name" >&2
exit 1
