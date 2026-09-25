#!/usr/bin/env bash
set -euo pipefail

if [[ -z "${SPG_VERIFY_STATE:-}" ]]; then
  echo "Set SPG_VERIFY_STATE to the directory launch.sh created. Cleanup will not guess a process by name." >&2
  exit 1
fi

pid_file="$SPG_VERIFY_STATE/next.pid"
if [[ ! -f "$pid_file" ]]; then
  echo "No pid file at $pid_file. Nothing to stop."
  exit 0
fi

pid="$(cat "$pid_file")"
if kill -0 "$pid" 2>/dev/null; then
  kill -- -"$pid" 2>/dev/null || kill "$pid"
  for _ in $(seq 1 20); do
    if ! kill -0 "$pid" 2>/dev/null; then
      break
    fi
    sleep 0.2
  done
  if kill -0 "$pid" 2>/dev/null; then
    kill -9 -- -"$pid" 2>/dev/null || kill -9 "$pid" 2>/dev/null || true
  fi
else
  kill -- -"$pid" 2>/dev/null || true
fi

rm -f "$pid_file"
echo "stopped process group $pid"
echo "evidence stays in $(cd "$(dirname "$0")/../evidence" && pwd)"
