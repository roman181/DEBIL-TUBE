#!/usr/bin/env bash
set -uo pipefail

PROJECT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$PROJECT_DIR"

: "${CAPTURE_URL:?Set CAPTURE_URL}" || exit 1
: "${CAPTURE_DIR:?Set CAPTURE_DIR}" || exit 1
mkdir -p "$CAPTURE_DIR"

run_timed() {
  local label="$1"
  shift
  echo "[capture] $label"
  /usr/bin/time -f '[capture] $label elapsed=%E' "$@"
}

RUNTIME_DIR="${RUNTIME_DIR:-/home/runner/work/_temp/omgithub-runtime}"
if ! run_timed "playwright desktop and mobile capture" node "$RUNTIME_DIR/scripts/default-capture.mjs"; then
  status=$?
  echo "[capture] browser/navigation failure status=$status" >&2
  exit 75
fi

if [[ ! -s "$CAPTURE_DIR/final-desktop.png" || ! -s "$CAPTURE_DIR/final-mobile.png" ]]; then
  echo "[capture] rendering defect: expected screenshots were not created" >&2
  exit 1
fi

exit 0
