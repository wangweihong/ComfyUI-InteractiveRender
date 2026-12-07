"""Check reference/current alpha away from the one-pixel rasterized boundary.

No resolution reduction or similarity score can excuse an interior hole or
coverage outside the frame. Raw errors/IoU are recorded as diagnostics only.
"""
import json
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter

root = Path(__file__).resolve().parents[1] / "tests/visual"
config = json.loads((root / "fixtures/local-qwen.json").read_text())
rows = []
for fixture in config["fixtures"]:
    for angle in ["front", "left", "right", "top", "bottom", "diagonal", "back"]:
        relative = Path("chromium") / fixture["id"] / f"{angle}.canvas.png"
        reference = Image.open(root / "reference/captures/local" / relative).getchannel("A")
        current = Image.open(root / "actual" / relative).getchannel("A")
        a, b = np.asarray(reference), np.asarray(current)
        assert a.shape == b.shape, relative
        inside = np.asarray(reference.filter(ImageFilter.MinFilter(3))) == 255
        outside = np.asarray(reference.filter(ImageFilter.MaxFilter(3))) == 0
        holes = int(np.count_nonzero(inside & (b != 255)))
        leaks = int(np.count_nonzero(outside & (b != 0)))
        delta = np.abs(a.astype(np.int16) - b.astype(np.int16))
        row = {"case": str(relative), "interiorErrors": holes, "exteriorErrors": leaks,
               "meanAlphaError": float(delta.mean()), "maxAlphaError": int(delta.max()),
               "coverageIoU": float(((a > 127) & (b > 127)).sum() / ((a > 127) | (b > 127)).sum())}
        rows.append(row)
        assert holes == 0 and leaks == 0, row
out = root / "actual/fix02-geometry.json"
out.write_text(json.dumps(rows, indent=2) + "\n")
print(f"{len(rows)} geometry cases passed: exact opaque interiors and transparent exteriors; boundary diagnostics in {out}")
