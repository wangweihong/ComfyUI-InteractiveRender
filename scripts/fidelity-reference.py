"""Independent full-resolution, float64 linear-alpha reference from PNG bytes.

Canvas2D unpremultiply can lose RGB precision at small alpha. Use Pillow's raw
PNG texels instead; references are opaque, so browser readback is lossless.
"""
from pathlib import Path
import numpy as np
from PIL import Image

root = Path(__file__).resolve().parents[1]
source = np.asarray(Image.open(root / "tests/visual/fixtures/qwen-anime-card/assets/subject.png").convert("RGBA"), dtype=np.float64) / 255
color, alpha = source[..., :3], source[..., 3:]
color = np.where(color <= .04045, color / 12.92, ((color + .055) / 1.055) ** 2.4)
out = root / ".local/fix01"
out.mkdir(parents=True, exist_ok=True)
for background in (0, 1):
    composite = color * alpha + background * (1 - alpha)
    display = np.where(composite <= .0031308, composite * 12.92, 1.055 * composite ** (1 / 2.4) - .055)
    Image.fromarray(np.rint(display * 255).astype(np.uint8), "RGB").save(out / f"reference-{background}.png")
