import sys, json, base64, shutil
from pathlib import Path
from PIL import Image, ImageDraw

root = Path(__file__).resolve().parents[1]
out = root / ".local/phase0"
out.mkdir(parents=True, exist_ok=True)
source = root / "third_party/holo-card-renderer"
for file in ["renderer.js", "viewer.js", "viewer.css", "index.html"]:
    shutil.copyfile(source / file, out / file)
Image.new("RGBA", (256, 384), (15, 30, 60, 255)).save(out / "back.png")
for i, kind in enumerate(["background", "character", "ui", "structure"]):
    im = Image.new("RGBA", (256, 384), (15, 30, 60, 255) if i == 0 else (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    if i == 0:
        d.ellipse((10, 20, 160, 170), fill=(40, 150, 200, 255))
    if i == 1:
        d.polygon([(128, 70), (60, 300), (196, 300)], fill=(240, 150, 45, 255))
    if i == 2:
        d.rectangle((5, 5, 250, 378), outline=(240, 220, 120, 255), width=4)
    if i == 3:
        d.line([(128, 70), (60, 300), (196, 300), (128, 70)], fill="white", width=2)
    im.save(out / (kind + ".png"))
(out / "manifest.json").write_text(
    json.dumps(
        {
            "name": "Original renderer fixture",
            "width": 256,
            "height": 384,
            "assets": {
                k: k + ".png" for k in ["background", "character", "ui", "structure"]
            },
        }
    )
)
data = (
    "data:image/png;base64,"
    + base64.b64encode((out / "background.png").read_bytes()).decode()
)
sdk = (
    root / "sdk/dist/interactive-render.global.js"
).read_text() + "\nconst createRenderer=InteractiveRender.createRenderer;"
(out / "standalone.html").write_text(
    '<!doctype html><canvas width="256" height="384"></canvas><script type="module">'
    + sdk
    + '\nconst r=createRenderer({canvas:document.querySelector("canvas")});await r.loadScene('
    + json.dumps(
        {
            "version": "1.0",
            "name": "Gate0",
            "canvas": {"width": 256, "height": 384},
            "layers": [{"id": "free", "source": {"type": "image", "path": "assets/a.png"}}],
        }
    )
    + ",async()=> (await fetch("
    + json.dumps(data)
    + ")).blob());r.render();window.ready=true;</script>"
)
