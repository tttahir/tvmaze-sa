#!/usr/bin/env bash
set -euo pipefail

: "${VPS_HOST:?Set the VPS_HOST repository variable}"
: "${VPS_USER:?Set the VPS_USER repository variable}"
: "${VPS_PORT:?Set the VPS_PORT repository variable}"
: "${VPS_DEPLOY_PATH:?Set the VPS_DEPLOY_PATH repository variable}"
: "${VPS_SSH_KEY:?Set the VPS_SSH_KEY repository secret}"
: "${VPS_KNOWN_HOSTS:?Set the VPS_KNOWN_HOSTS repository secret}"
: "${RUNNER_TEMP:?RUNNER_TEMP must be set}"
: "${GITHUB_SHA:?GITHUB_SHA must be set}"

fail() {
  printf '%s\n' "$1" >&2
  exit 1
}

connection_settings="$VPS_HOST$VPS_USER$VPS_PORT$VPS_DEPLOY_PATH"
if [[ "$connection_settings" == *$'\n'* || "$connection_settings" == *$'\r'* ]]; then
  fail 'VPS connection variables must each contain a single line.'
fi

[[ "$VPS_HOST" =~ ^[a-zA-Z0-9.:-]+$ ]] || fail 'VPS_HOST must be a hostname or IP address.'
[[ "$VPS_USER" =~ ^[a-z_][a-z0-9_-]*$ ]] || fail 'VPS_USER must be a Linux username.'
[[ "$VPS_PORT" =~ ^[0-9]+$ ]] || fail 'VPS_PORT must be a number.'
(( 10#$VPS_PORT >= 1 && 10#$VPS_PORT <= 65535 )) || fail 'VPS_PORT must be between 1 and 65535.'
[[ "$VPS_DEPLOY_PATH" == /* ]] || fail 'VPS_DEPLOY_PATH must be an absolute path.'
[[ -f bff-release.tar.gz ]] || fail 'The BFF release archive is missing.'

umask 077
ssh_dir=$(mktemp -d "$RUNNER_TEMP/bff-ssh.XXXXXXXX")
trap 'rm -rf -- "$ssh_dir"' EXIT
printf '%s\n' "$VPS_SSH_KEY" > "$ssh_dir/key"
printf '%s\n' "$VPS_KNOWN_HOSTS" > "$ssh_dir/known_hosts"

cat > "$ssh_dir/config" <<EOF
Host bff-vps
    HostName $VPS_HOST
    User $VPS_USER
    Port $VPS_PORT
    IdentityFile "$ssh_dir/key"
    UserKnownHostsFile "$ssh_dir/known_hosts"
    IdentitiesOnly yes
    BatchMode yes
    StrictHostKeyChecking yes
    ConnectTimeout 15
    ServerAliveInterval 15
    ServerAliveCountMax 4
EOF

remote_dir=$(ssh -F "$ssh_dir/config" bff-vps \
  'mktemp -d /tmp/sa-show-explorer-bff.XXXXXXXX')
[[ "$remote_dir" =~ ^/tmp/sa-show-explorer-bff\.[a-zA-Z0-9]+$ ]] || \
  fail 'The VPS did not return a valid temporary directory.'
scp -F "$ssh_dir/config" bff-release.tar.gz "bff-vps:$remote_dir/release.tar.gz"
printf -v remote_command 'bash -s -- %q %q %q' \
  "$VPS_DEPLOY_PATH" "$GITHUB_SHA" "$remote_dir/release.tar.gz"
ssh -F "$ssh_dir/config" bff-vps "$remote_command" < apps/bff/scripts/deploy-bff.sh
