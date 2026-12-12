#!/usr/bin/env bash
set -Eeuo pipefail

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$PROJECT_DIR"
PORT="${PORT:-3000}"
BUILT_DIR="$PROJECT_DIR/dist"
DEPLOYMENT_FILE="/home/runner/work/_temp/omgithub-web/deployment-output.json"

run_timed() {
  /usr/bin/time -p "$@"
}

[[ "$PORT" =~ ^[0-9]+$ ]] || { echo "PORT must be a number: $PORT" >&2; exit 1; }
run_timed mkdir -p "$(dirname "$DEPLOYMENT_FILE")"

WEB_DEPS_DIR="/home/runner/work/_temp/debil-tube-web-deps"
run_timed mkdir -p "$WEB_DEPS_DIR"
run_timed node -e 'const fs=require("node:fs"); const p=JSON.parse(fs.readFileSync(process.argv[1],"utf8")); delete p.workspaces; p.dependencies["react-hot-toast"]="2.5.2"; p.dependencies["@radix-ui/colors"]="^3.0.0"; p.dependencies["@radix-ui/themes"]="^3.2.1"; p.devDependencies={...p.devDependencies,bun:"1.2.17"}; fs.writeFileSync(process.argv[2], JSON.stringify(p, null, 2));' "$PROJECT_DIR/package.json" "$WEB_DEPS_DIR/package.json"
if [[ ! -x "$PROJECT_DIR/node_modules/.bin/expo" || ! -x "$WEB_DEPS_DIR/node_modules/.bin/bun" || ! -d "$WEB_DEPS_DIR/node_modules/react-hot-toast" || ! -d "$WEB_DEPS_DIR/node_modules/@radix-ui/colors" || ! -d "$WEB_DEPS_DIR/node_modules/@radix-ui/themes" ]]; then
  run_timed npm install --prefix "$WEB_DEPS_DIR" --legacy-peer-deps --no-audit --no-fund --no-package-lock --ignore-scripts
fi
if [[ ! -e "$PROJECT_DIR/node_modules" ]]; then
  run_timed ln -s "$WEB_DEPS_DIR/node_modules" "$PROJECT_DIR/node_modules"
elif [[ ! -x "$PROJECT_DIR/node_modules/.bin/expo" ]]; then
  echo "Existing node_modules lacks Expo; refusing to replace it." >&2
  exit 1
fi

run_timed "$WEB_DEPS_DIR/node_modules/.bin/bun" build --target browser "$PROJECT_DIR/content/main.ts" --outfile "$PROJECT_DIR/assets/scripts/main.bjs"
run_timed "$PROJECT_DIR/node_modules/.bin/expo" export --platform web --output-dir "$BUILT_DIR"
[[ -s "$BUILT_DIR/index.html" ]] || { echo "Expo export did not create $BUILT_DIR/index.html" >&2; exit 1; }
run_timed node -e 'const fs=require("node:fs"); fs.writeFileSync(process.argv[1], JSON.stringify({project:process.argv[2],directory:process.argv[3]}));' "$DEPLOYMENT_FILE" "$PROJECT_DIR" "$BUILT_DIR"

export PORT BUILT_DIR
/usr/bin/time -p python3 -u - "$BUILT_DIR" <<'PY'
import http.server
import os
import socketserver
import sys
from functools import partial

root = os.path.realpath(sys.argv[1])

class StaticHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=root, **kwargs)

    def send_head(self):
        path = self.translate_path(self.path.split('?', 1)[0])
        if not os.path.exists(path) and not os.path.splitext(path)[1]:
            self.path = '/index.html'
        return super().send_head()

    def log_message(self, fmt, *args):
        sys.stdout.write('[http] ' + (fmt % args) + '\n')
        sys.stdout.flush()

class Server(socketserver.ThreadingMixIn, http.server.HTTPServer):
    daemon_threads = True
    allow_reuse_address = True

address = ('0.0.0.0', int(os.environ.get('PORT', '3000')))
with Server(address, StaticHandler) as server:
    print(f'Serving {root} on http://0.0.0.0:{address[1]}', flush=True)
    server.serve_forever()
PY
