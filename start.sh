#!/usr/bin/env bash
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$PROJECT_DIR"

PORT="${PORT:-3000}"
DIST_DIR="$PROJECT_DIR/dist"

run_timed() {
  echo "+ /usr/bin/time -p $*"
  /usr/bin/time -p "$@"
}

BUN_BIN="$(command -v bun 2>/dev/null || true)"
if [[ -z "$BUN_BIN" && -x node_modules/.bin/expo ]]; then
  echo "Dependencies already installed; skipping dependency installation."
elif [[ -n "$BUN_BIN" ]]; then
  if [[ -f bun.lock || -f bun.lockb ]]; then
    run_timed bun install --frozen-lockfile
  else
    run_timed bun install
  fi
else
  if [[ -f package-lock.json ]]; then
    run_timed npm ci --legacy-peer-deps --no-audit --no-fund
  else
    run_timed npm install --legacy-peer-deps --no-audit --no-fund
  fi
fi

if [[ -x node_modules/.bin/expo ]]; then
  run_timed node_modules/.bin/expo export --platform web --output-dir "$DIST_DIR"
else
  run_timed npx expo export --platform web --output-dir "$DIST_DIR"
fi

mkdir -p "$DIST_DIR"
if [[ ! -f "$DIST_DIR/index.html" ]]; then
  echo "Static build failed: $DIST_DIR/index.html not found" >&2
  exit 1
fi

if [[ -n "${OPENCODE_WEB_DIR:-}" ]]; then
  mkdir -p "$OPENCODE_WEB_DIR"
  printf '{"project":"%s","directory":"%s"}\n' "$PROJECT_DIR" "$DIST_DIR" > "$OPENCODE_WEB_DIR/deployment-output.json"
fi

exec /usr/bin/time -p npx serve "$DIST_DIR" --listen "tcp://0.0.0.0:$PORT" --single
