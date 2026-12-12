#!/usr/bin/env bash
set -uo pipefail

PROJECT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$PROJECT_DIR"

: "${CAPTURE_URL:?Set CAPTURE_URL to the exact preview URL.}"
: "${CAPTURE_DIR:?Set CAPTURE_DIR to the screenshot output directory.}"

run_timed() {
  echo "+ /usr/bin/time -p $*"
  /usr/bin/time -p "$@"
}

run_timed mkdir -p "$CAPTURE_DIR"

if [[ -z "${RUNTIME_DIR:-}" ]]; then
  echo "CAPTURE_ERROR: RUNTIME_DIR is not set; browser infrastructure unavailable" >&2
  exit 75
fi

if [[ ! -f "$RUNTIME_DIR/scripts/default-capture.mjs" ]]; then
  echo "CAPTURE_ERROR: capture runtime missing; browser infrastructure unavailable" >&2
  exit 75
fi

run_timed node "$RUNTIME_DIR/scripts/default-capture.mjs"
status=$?

if [[ $status -ne 0 ]]; then
  exit "$status"
fi

for shot in final-desktop.png final-mobile.png; do
  if [[ ! -s "$CAPTURE_DIR/$shot" ]]; then
    echo "Rendering defect: missing or empty $CAPTURE_DIR/$shot" >&2
    exit 1
  fi
done

printf 'Captured desktop and mobile views in %s\n' "$CAPTURE_DIR"
