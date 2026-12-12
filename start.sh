#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"
PROJECT_DIR="$(pwd)"
PORT="${PORT:-3000}"
DIST_DIR="$PROJECT_DIR/dist"
DEPLOY_DIR="${OPENCODE_WEB_DIR:-/home/runner/work/_temp/omgithub-web}"
DEPLOY_METADATA="$DEPLOY_DIR/deployment-output.json"

run_timed() {
  echo "+ $*"
  /usr/bin/time -p "$@"
}

mkdir -p "$DEPLOY_DIR"

if [[ -d node_modules/expo && -d node_modules/react-hot-toast && -d node_modules/@radix-ui/colors && -d node_modules/@radix-ui/themes ]]; then
  echo "Dependencies already installed"
else
  cp package.json "$PROJECT_DIR/.package.json.web-install"
  node -e "const fs=require('fs'); const p=JSON.parse(fs.readFileSync('package.json','utf8')); delete p.workspaces; fs.writeFileSync('package.json', JSON.stringify(p,null,2)+'\n')"
  trap 'cp "$PROJECT_DIR/.package.json.web-install" "$PROJECT_DIR/package.json"; rm -f "$PROJECT_DIR/.package.json.web-install"' EXIT
  run_timed npm install --package-lock=false --legacy-peer-deps react-hot-toast@^2.5.2 @radix-ui/colors @radix-ui/themes@^3.2.1
  cp "$PROJECT_DIR/.package.json.web-install" "$PROJECT_DIR/package.json"
  rm -f "$PROJECT_DIR/.package.json.web-install"
  trap - EXIT
fi

if [[ -f content/main.ts && ! -f assets/scripts/main.bjs ]]; then
  mkdir -p assets/scripts
  run_timed npx --yes esbuild content/main.ts --bundle --platform=browser --target=es2020 --outfile=assets/scripts/main.bjs
fi

if [[ ! -d "$DIST_DIR" || ! -f "$DIST_DIR/index.html" ]]; then
  run_timed npx expo export --platform web --output-dir "$DIST_DIR"
fi

mkdir -p "$DIST_DIR"
printf '{"project":"%s","directory":"%s"}\n' "$PROJECT_DIR" "$DIST_DIR" > "$DEPLOY_METADATA"

echo "+ npx serve -l $PORT $DIST_DIR"
exec npx serve -l "$PORT" "$DIST_DIR"
