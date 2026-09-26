#!/usr/bin/env bash
set -euo pipefail

if [[ -z "${SPG_VERIFY_BASE_URL:-}" ]]; then
  echo "Set SPG_VERIFY_BASE_URL. Source scripts/launch.sh or the printed env file first." >&2
  exit 1
fi

if [[ -n "${SPG_VERIFY_STATE:-}" && -f "$SPG_VERIFY_STATE/next.pid" ]]; then
  pid="$(cat "$SPG_VERIFY_STATE/next.pid")"
  if ! kill -0 "$pid" 2>/dev/null; then
    echo "Recorded next pid $pid is not alive. This instance is not worth driving." >&2
    exit 1
  fi
fi

body="$(mktemp)"
trap 'rm -f "$body"' EXIT
code="$(curl -sS -o "$body" -w '%{http_code}' --max-time 5 "$SPG_VERIFY_BASE_URL/contact")"

if [[ "$code" != "200" ]]; then
  echo "GET $SPG_VERIFY_BASE_URL/contact returned HTTP $code" >&2
  exit 1
fi

if ! grep -q "Start an inquiry" "$body"; then
  echo "Contact HTML is missing the page heading Start an inquiry" >&2
  exit 1
fi

if ! grep -q "This form does not email anyone until delivery is connected" "$body"; then
  echo "Contact HTML is missing the honesty banner about email delivery" >&2
  exit 1
fi

echo "doctor ok $SPG_VERIFY_BASE_URL"
