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
# Android TV banner (320x180, center crop)
banner = src.crop((0, src.height // 2 - src.width * 9 // 32, src.width, src.height // 2 + src.width * 9 // 32))
banner.resize((320, 180), Image.LANCZOS).save(root / "assets/images/tv-banner.png")
tmp.unlink()
print("DEBIL-TUBE icons installed")

# CI fix: the newest build-tools dir may lack lib/apksigner.jar (partial
# install), which breaks the sign step. Link it from an older complete one.
import os

for sdk in (os.environ.get("ANDROID_HOME"), "/usr/local/lib/android/sdk"):
    if not sdk:
        continue
    bt = Path(sdk) / "build-tools"
    if not bt.is_dir():
        continue
    versions = sorted(p for p in bt.iterdir() if p.is_dir())
    donor = next(
        (p / "lib/apksigner.jar" for p in reversed(versions) if (p / "lib/apksigner.jar").exists()),
        None,
    )
    if donor:
        for p in versions:
            jar = p / "lib/apksigner.jar"
            if not jar.exists():
                try:
                    jar.parent.mkdir(parents=True, exist_ok=True)
                    jar.symlink_to(donor)
                    print(f"linked apksigner.jar into {p.name}")
                except OSError as e:
                    print(f"apksigner link failed for {p.name}: {e}")
