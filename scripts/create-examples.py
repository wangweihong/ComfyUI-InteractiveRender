"""Original geometric assets. No model download or external artwork."""

import json, math
from pathlib import Path
from PIL import Image, ImageDraw

root = Path(__file__).resolve().parents[1]
assets = root / "examples/assets"
assets.mkdir(exist_ok=True)
w, h = 320, 480
for i in range(5):
    im = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    if i == 0:
        for y in range(h):
            d.line(
                (0, y, w, y),
                fill=(12 + int(y / 24), 24 + int(y / 12), 60 + int(y / 7), 255),
            )
        d.ellipse((190, 35, 275, 120), fill=(210, 228, 242, 255))
    if i == 1:
        for x in range(-10, w, 55):
            d.rectangle((x, 180 + (x % 70), x + 40, h), fill=(30, 59, 90, 255))
            d.rectangle((x + 8, 240, x + 14, 290), fill=(97, 165, 184, 255))
    if i == 2:
        d.ellipse((125, 140, 195, 210), fill=(242, 177, 118, 255))
        d.polygon(
            [(145, 205), (175, 205), (225, 405), (95, 405)], fill=(56, 193, 196, 255)
        )
        d.line([(130, 230), (75, 315)], fill=(242, 177, 118, 255), width=14)
    if i == 3:
        d.polygon([(0, 390), (70, 340), (130, 480), (0, 480)], fill=(11, 32, 43, 255))
        d.polygon(
            [(320, 350), (250, 400), (190, 480), (320, 480)], fill=(14, 40, 46, 255)
        )
    if i == 4:
        d.rectangle((8, 8, 311, 471), outline=(181, 222, 219, 180), width=2)
        d.text((22, 440), "INTERACTIVE / 01", fill=(225, 249, 239, 255))
        d.ellipse((25, 25, 33, 33), fill="white")
    im.save(assets / f"layer-{i}.png")
m = {
    "version": "1.0",
    "name": "Five-layer night city",
    "canvas": {"width": w, "height": h, "background": "#00000000"},
    "layers": [
        {
            "id": f"plane_{i + 10}",
            "source": {"type": "image", "path": f"assets/layer-{i}.png"},
            "transform": {"scale": [1.18, 1.18]} if i < 2 else {},
            "behaviors": [
                {"type": "parallax", "strength": [-0.15, -0.08, 0.04, 0.12, 0.02][i]}
            ],
        }
        for i in range(5)
    ],
}
(root / "examples/scenes/parallax-scene.json").write_text(
    json.dumps(m, indent=2) + "\n"
)
# P1 fixture plates and masks (original geometry, no upstream artwork).
im = Image.new("RGBA", (w, h), (0, 0, 0, 0))
d = ImageDraw.Draw(im)
d.line([(70, 330), (270, 170)], fill=(180, 245, 255, 230), width=5)
im.save(assets / "weapon.png")
im = Image.new("RGBA", (w, h), (0, 0, 0, 0))
d = ImageDraw.Draw(im)
d.text((30, 48), "IR / LAYERED", fill=(240, 250, 250, 255))
im.save(assets / "type.png")
im = Image.new("RGBA", (w, h), (8, 21, 38, 255))
d = ImageDraw.Draw(im)
d.rectangle((12, 12, w - 12, h - 12), outline=(80, 190, 192, 255), width=4)
d.polygon(
    [(160, 150), (240, 240), (160, 330), (80, 240)],
    outline=(180, 230, 220, 255),
    width=4,
)
im.save(assets / "back.png")
im = Image.new("RGBA", (w, h), (255, 255, 255, 0))
d = ImageDraw.Draw(im)
d.rectangle((0, 0, w // 2, h), fill=(255, 255, 255, 255))
im.save(assets / "foil-mask.png")
paths = [
    "layer-0.png",
    "layer-1.png",
    "layer-2.png",
    "weapon.png",
    "layer-3.png",
    "layer-4.png",
    "type.png",
]
card = {
    "version": "1.0",
    "name": "Seven independent optical planes",
    "canvas": {"width": w, "height": h},
    "presentation": {
        "type": "card",
        "cornerRadius": 16,
        "maxRotation": 25,
        "back": "assets/back.png",
    },
    "layers": [],
    "postEffects": [{"type": "bloom", "intensity": 0.4}],
}
for i, path in enumerate(paths):
    l = {
        "id": f"optical_plane_{i}",
        "source": {"type": "image", "path": "assets/" + path},
        "behaviors": [
            {
                "type": "parallax",
                "strength": [-0.12, -0.06, 0.05, 0.1, 0.14, 0.02, 0.03][i],
            }
        ],
        "effects": [
            {"type": "holographic", "intensity": [0.2, 0.25, 0.4, 0.8, 0.3, 1, 0.5][i]}
        ],
    }
    if i in (2, 3):
        l["effects"].append({"type": "contourGlow", "intensity": 0.5})
    card["layers"].append(l)
(root / "examples/scenes/holo-card.json").write_text(json.dumps(card, indent=2) + "\n")
import copy

masked = copy.deepcopy(card)
masked["name"] = "Masked optical materials"
for l in masked["layers"]:
    l["material"] = {"holographicMask": "assets/foil-mask.png"}
(root / "examples/scenes/material-holo-card.json").write_text(
    json.dumps(masked, indent=2) + "\n"
)
character = copy.deepcopy(card)
character.pop("presentation")
character["name"] = "Character without card"
character["layers"] = [card["layers"][0], card["layers"][2], card["layers"][3]]
(root / "examples/scenes/character-viewer.json").write_text(
    json.dumps(character, indent=2) + "\n"
)
# Shared sequence fixtures: same 16 frames for angle and time drivers.
(assets / "sequence").mkdir(exist_ok=True)
for i in range(16):
    im = Image.new("RGBA", (w, h), (13, 26, 49, 255))
    d = ImageDraw.Draw(im)
    x = 160 + int(math.sin(i * math.tau / 16) * 55)
    y = 240 + int(math.cos(i * math.tau / 16) * 30)
    d.ellipse((x - 45, y - 90, x + 45, y), fill=(235, 180, 125, 255))
    d.polygon(
        [(x - 30, y), (x + 30, y), (x + 65, y + 140), (x - 65, y + 140)],
        fill=(40 + i * 8, 200 - i * 4, 190, 255),
    )
    d.text((22, 30), f"FRAME {i + 1:02d} / 16", fill="white")
    im.save(assets / f"sequence/frame-{i:02d}.png")
for i, color in enumerate(
    [(55, 195, 180, 255), (175, 85, 215, 255), (245, 115, 65, 255)]
):
    im = Image.open(assets / "sequence/frame-00.png")
    d = ImageDraw.Draw(im)
    d.polygon([(130, 240), (190, 240), (225, 380), (95, 380)], fill=color)
    d.text((24, 435), f"COSTUME {i + 1}", fill="white")
    im.save(assets / f"sequence/costume-{i}.png")
frames = [f"assets/sequence/frame-{i:02d}.png" for i in range(16)]


def sequence_scene(name, paths, driver, presentation=True):
    m = {
        "version": "1.0",
        "name": name,
        "canvas": {"width": w, "height": h},
        "layers": [
            {
                "id": "moving_plate",
                "source": {"type": "sequence", "frames": paths},
                "behaviors": [{"type": "parallax", "strength": 0.06}, driver],
            }
        ],
    }
    if presentation:
        m["presentation"] = {
            "type": "card",
            "cornerRadius": 16,
            "maxRotation": 30,
            "back": "assets/back.png",
        }
    return m


flip = {
    "type": "lenticular",
    "axis": "yaw",
    "angleRange": [-30, 30],
    "transition": {"type": "flip", "widthDegrees": 6, "lensDensity": 120},
}
stripe = copy.deepcopy(flip)
stripe["transition"]["type"] = "stripe"
for name, m in [
    (
        "lenticular-card",
        sequence_scene(
            "Three costumes",
            [f"assets/sequence/costume-{i}.png" for i in range(3)],
            flip,
        ),
    ),
    ("motion-lenticular", sequence_scene("Sixteen angle frames", frames, stripe)),
    (
        "animated-card",
        sequence_scene(
            "Shared sixteen time frames",
            frames,
            {"type": "animation", "fps": 12, "loop": True},
        ),
    ),
    (
        "live-wallpaper-scene",
        sequence_scene(
            "Portrait animated scene",
            frames,
            {"type": "animation", "fps": 12, "loop": True},
            False,
        ),
    ),
]:
    (root / f"examples/scenes/{name}.json").write_text(json.dumps(m, indent=2) + "\n")

wallpaper_path = root / "examples/scenes/live-wallpaper-scene.json"
wallpaper = json.loads(wallpaper_path.read_text())
wallpaper["canvas"] = {"width": 360, "height": 640}
wallpaper["layers"][0]["transform"] = {"position": [180, 320], "scale": [1.34, 1.34]}
wallpaper_path.write_text(json.dumps(wallpaper, indent=2) + "\n")

Image.new("RGB", (8, 6), (20, 160, 230)).save(assets / "rgb-test.jpg", quality=95)
