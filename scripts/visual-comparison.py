"""Create full-resolution comparison sheets without changing frozen captures."""
import html
import json
import argparse
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw

ROOT = Path(__file__).resolve().parents[1] / "tests/visual"
CONFIG = json.loads((ROOT / "fixtures/local-qwen.json").read_text())
ANGLES = ["front", "left", "right", "top", "bottom", "diagonal", "back"]
SOURCES = [
    ("Local Holo Card (primary reference)", "reference/captures/local"),
    ("Upstream shader (supplemental, no viewer flip)", "reference/captures/upstream"),
    ("InteractiveRender BEFORE (frozen)", "baseline/interactive-render/captures"),
    ("InteractiveRender CURRENT (not yet repaired)", "actual"),
]
sections = []
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("--browser", choices=["chromium", "firefox"], default="chromium")
args = parser.parse_args()
for browser in [args.browser]:
    for fixture in CONFIG["fixtures"]:
        for angle in ANGLES:
            relative = Path(browser) / fixture["id"] / f"{angle}.png"
            files = [ROOT / source / relative for _, source in SOURCES]
            if not all(file.exists() for file in files):
                continue
            images = [Image.open(file).convert("RGB") for file in files]
            if len({image.size for image in images}) != 1:
                raise ValueError(f"Output sizes differ: {relative}")
            width, height = images[0].size
            comparison = Image.new("RGB", (width * 4, height + 36), "#141a23")
            draw = ImageDraw.Draw(comparison)
            for index, (image, (label, _)) in enumerate(zip(images, SOURCES)):
                comparison.paste(image, (index * width, 36))
                draw.text((index * width + 8, 8), label, fill="white")
            dest = ROOT / "comparison" / relative.with_suffix("")
            dest.mkdir(parents=True, exist_ok=True)
            comparison.save(dest / "comparison.png")
            # Unamplified absolute RGB difference, never a quality pass metric.
            ImageChops.difference(images[0], images[3]).save(dest / "diff.png")
            changed = ImageChops.difference(images[2], images[3]).getbbox() is not None
            sections.append(f'<h2>{html.escape(str(relative))}</h2><p>Current differs from before: {changed}. Host projection, optical parameter and aperture differences are included. Not an SSIM or visual acceptance gate.</p><a href="{relative.with_suffix("").as_posix()}/comparison.png"><img loading="lazy" src="{relative.with_suffix("").as_posix()}/comparison.png"></a>')
out = ROOT / "comparison/index.html"
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text('<!doctype html><meta charset="utf-8"><title>P4.5 baseline comparison</title><style>body{background:#141a23;color:#eee;font:16px system-ui;margin:24px}img{width:100%;height:auto}h2{margin-top:48px}</style><h1>P4.5 baseline — no renderer repair claimed</h1><p>Same source textures and output resolution. Local reference uses its perspective camera; InteractiveRender uses shipped defaults and its existing CSS host model. The public spec cannot yet represent equivalent camera/material parameters. Upstream captures are shader-only; its 180° image is not a viewer backside test. Original images remain local and are not cleared or published.</p>' + '\n'.join(sections))
print(out, f"({len(sections)} comparisons)")
