#!/usr/bin/env python3
"""Install the DEBIL-TUBE icon (assets/debil-icon.jpg.b64) at every icon path."""
import base64
import subprocess
import sys
from pathlib import Path

try:
    from PIL import Image
except ImportError:
    target = "/tmp/debil-pylibs"
    subprocess.check_call(
        [sys.executable, "-m", "pip", "install", "--quiet", "--target", target, "pillow"]
    )
    sys.path.insert(0, target)
    from PIL import Image

root = Path(__file__).resolve().parent.parent
raw = base64.b64decode((root / "assets/debil-icon.jpg.b64").read_text())
tmp = root / "assets/debil-icon.jpg"
tmp.write_bytes(raw)
src = Image.open(tmp).convert("RGB")
targets = {
    "assets/images/icon.png": 1024,
    "assets/images/adaptive-icon.png": 1024,
    "assets/images/monochrome-icon.png": 1024,
    "assets/images/splash-icon.png": 1024,
    "assets/images/favicon.png": 512,
    "desktop/icon.png": 512,
    "desktop/resources/icon.png": 512,
    "extension/public/icon/128.png": 128,
    "extension/public/icon/48.png": 48,
    "extension/public/icon/32.png": 32,
    "extension/public/icon/16.png": 16,
}
for rel, size in targets.items():
    path = root / rel
    path.parent.mkdir(parents=True, exist_ok=True)
    src.resize((size, size), Image.LANCZOS).save(path)
tmp.unlink()
print("DEBIL-TUBE icons installed")
