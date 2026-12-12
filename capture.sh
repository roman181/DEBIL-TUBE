#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"
: "${CAPTURE_URL:?Set CAPTURE_URL to the public preview URL}"
: "${CAPTURE_DIR:?Set CAPTURE_DIR to an output directory outside project source}"

run_timed() {
  echo "+ $*"
  /usr/bin/time -p "$@"
}

mkdir -p "$CAPTURE_DIR"

if run_timed node "${RUNTIME_DIR:?RUNTIME_DIR is required}/scripts/default-capture.mjs"; then
  for name in desktop mobile; do
    file="$CAPTURE_DIR/final-$name.png"
    if [[ ! -s "$file" ]]; then
      echo "Capture defect: $file was not created or is empty" >&2
      exit 1
    fi
  done
else
  status=$?
  if [[ $status -eq 75 ]]; then
    exit 75
  fi
  exit 1
fi
