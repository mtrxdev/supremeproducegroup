#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/../../../.." && pwd)"
PORT="${SPG_VERIFY_PORT:-3017}"
BASE_URL="http://127.0.0.1:${PORT}"
STATE_DIR="${SPG_VERIFY_STATE:-$(mktemp -d /tmp/spg-verify-XXXXXX)}"

mkdir -p "$STATE_DIR"

if curl -fsS --max-time 1 "$BASE_URL/contact" >/dev/null 2>&1; then
  echo "Port $PORT already answers. Refuse to drive a shared instance. Set SPG_VERIFY_PORT to a free port." >&2
  return 2 2>/dev/null || exit 2
fi

cd "$REPO_ROOT"
setsid npm run dev -- --hostname 127.0.0.1 --port "$PORT" >"$STATE_DIR/next.log" 2>&1 < /dev/null &
echo $! >"$STATE_DIR/next.pid"

ready=0
for _ in $(seq 1 90); do
  if curl -fsS --max-time 1 "$BASE_URL/contact" >/dev/null 2>&1; then
    ready=1
    break
  fi
  if ! kill -0 "$(cat "$STATE_DIR/next.pid")" 2>/dev/null; then
    echo "next dev exited before it answered. See $STATE_DIR/next.log" >&2
    return 1 2>/dev/null || exit 1
  fi
  sleep 1
done

if [[ "$ready" -ne 1 ]]; then
  echo "next dev did not answer $BASE_URL/contact in 90s. See $STATE_DIR/next.log" >&2
  return 1 2>/dev/null || exit 1
fi

export SPG_VERIFY_BASE_URL="$BASE_URL"
export SPG_VERIFY_STATE="$STATE_DIR"
{
  echo "export SPG_VERIFY_BASE_URL='$BASE_URL'"
  echo "export SPG_VERIFY_STATE='$STATE_DIR'"
} >"$STATE_DIR/env"

echo "SPG_VERIFY_BASE_URL=$BASE_URL"
echo "SPG_VERIFY_STATE=$STATE_DIR"
echo "source $STATE_DIR/env"
