#!/usr/bin/env bash
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$PROJECT_DIR"

PORT="${PORT:-3000}"
export PORT
DEPLOYMENT_OUTPUT="${OPENCODE_WEB_DIR:-/home/runner/work/_temp/omgithub-web}/deployment-output.json"
mkdir -p "$(dirname "$DEPLOYMENT_OUTPUT")"

run_timed() {
  local label="$1"
  shift
  echo "[start] $label"
  /usr/bin/time -f '[start] $label elapsed=%E' "$@"
}

run_timed "install dependencies" bash -lc 'if command -v bun >/dev/null 2>&1; then bun install --frozen-lockfile; else npm install --no-audit --no-fund; fi'
run_timed "bundle content script" npx bun build --target browser content/main.ts --outfile assets/scripts/main.bjs
run_timed "expo static export" npx expo export --platform web --output-dir dist

mkdir -p "$PROJECT_DIR/dist"
cat > "$DEPLOYMENT_OUTPUT" <<JSON
{"project":"$PROJECT_DIR","directory":"$PROJECT_DIR/dist"}
JSON

run_timed "serve dist on port $PORT" npx serve -s dist -l "tcp://0.0.0.0:$PORT"
