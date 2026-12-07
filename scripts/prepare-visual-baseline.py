"""Prepare private Qwen fixtures and frozen, test-only renderer snapshots.

Never submits ComfyUI jobs or changes installed nodes. Refuses to replace a
snapshot with different bytes. Source artwork is copied without resizing.
"""
import argparse
import hashlib
import importlib.util
import json
import subprocess
from pathlib import Path

from PIL import Image, ImageChops, ImageFilter, ImageOps

ROOT = Path(__file__).resolve().parents[1]
VISUAL = ROOT / "tests/visual"


def sha(data):
    return hashlib.sha256(data).hexdigest()


def immutable(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    if path.exists():
        if path.read_bytes() != data:
            raise ValueError(f"Frozen baseline differs; refusing overwrite: {path}")
    else:
        with path.open("xb") as stream:
            stream.write(data)
    return sha(data)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--local-holo", type=Path, required=True)
    parser.add_argument("--upstream", type=Path, required=True)
    args = parser.parse_args()
    commit = subprocess.check_output(["git", "-C", str(args.upstream), "rev-parse", "HEAD"], text=True).strip()
    if commit != "9d2b79997c2cb97453777ea6225b369e747cb1ce":
        raise ValueError("Unexpected upstream revision")
    sources = {
        "local-holo/renderer.js": args.local_holo / "renderer/renderer.js",
        "local-holo/engine.py": args.local_holo / "engine.py",
        "local-holo/LICENSE": args.local_holo / "LICENSE",
        "local-holo/THIRD_PARTY_NOTICES.md": args.local_holo / "THIRD_PARTY_NOTICES.md",
        "holo-card/renderer.js": args.upstream / "skills/holo-card/assets/renderer/renderer.js",
        "holo-card/LICENSE": args.upstream / "LICENSE",
    }
    hashes = {}
    for name, source in sources.items():
        hashes[name] = immutable(VISUAL / "reference" / name, source.read_bytes())
    # The initial bundle is a fixed before renderer, separate from each new build.
    before = VISUAL / "baseline/interactive-render/before.js"
    lock_path = VISUAL / "baseline/lock.json"
    previous = json.loads(lock_path.read_text()) if lock_path.exists() else None
    if previous:
        before_hash = sha(before.read_bytes())
        if before_hash != previous["beforeBundle"]:
            raise ValueError("Frozen before bundle was modified")
    else:
        # Reconstruct the real shipped before build even on a later repair
        # branch. Never freeze a repaired current bundle as a new "before".
        original = subprocess.check_output(["git", "show", "bfdf976:sdk/dist/interactive-render.global.js"], cwd=ROOT)
        before_hash = immutable(before, original)
    spec = importlib.util.spec_from_file_location("frozen_holo_engine", VISUAL / "reference/local-holo/engine.py")
    engine = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(engine)
    config = json.loads((VISUAL / "fixtures/local-qwen.json").read_text())
    records = []
    for fixture in config["fixtures"]:
        dest = VISUAL / "fixtures" / fixture["id"]
        assets = dest / "assets"
        layers, provenance = {}, {}
        for role, relative in fixture["files"].items():
            source = Path(config["root"]) / relative
            data = source.read_bytes()
            provenance[role] = {"source": str(source), "sha256": immutable(assets / f"{role}.png", data)}
            layers[role] = Image.open(source).copy()
        width, height = engine.validate_layers(layers)
        alpha = layers["subject"].getchannel("A")
        binary = alpha.point(lambda p: 255 if p >= 128 else 0)
        mask = ImageChops.subtract(binary, binary.filter(ImageFilter.MinFilter(7))).filter(ImageFilter.GaussianBlur(.45))
        structure = Image.new("RGBA", (width, height), "white")
        structure.putalpha(ImageChops.multiply(mask, alpha))
        aperture = engine.frame_aperture(layers["frame"])
        ui = Image.alpha_composite(layers["text"], layers["frame"])
        for role, image in {"structure": structure, "cardMask": aperture, "backMask": ImageOps.mirror(aperture), "ui": ui}.items():
            import io
            stream = io.BytesIO()
            image.save(stream, format="PNG")
            provenance[role] = {"sha256": immutable(assets / f"{role}.png", stream.getvalue()), "derived": "frozen local engine (structure/aperture); text overlaid by frame (ui)"}
        record = {"id": fixture["id"], "category": fixture["category"], "width": width, "height": height, "outputWidth": 1280, "outputHeight": round(1280 * height / width), "assets": provenance}
        encoded = (json.dumps(record, ensure_ascii=False, indent=2) + "\n").encode()
        immutable(dest / "fixture.json", encoded)
        immutable(VISUAL / "baseline/fixture-locks" / (fixture["id"] + ".json"), encoded)
        records.append(record)
    lock = {"interactiveCommit": previous["interactiveCommit"] if previous else subprocess.check_output(["git", "rev-parse", "bfdf976"], cwd=ROOT, text=True).strip(), "upstreamCommit": commit, "localHoloCommit": None, "localHoloIdentity": "No .git present; exact source SHA256 pins installed implementation", "sources": hashes, "beforeBundle": before_hash, "fixtures": records}
    if lock_path.exists():
        previous = json.loads(lock_path.read_text())
        # Additional fixtures get independent append-only locks. The original
        # source/before lock and original fixture records never get replaced.
        for key in lock.keys() - {"fixtures"}:
            if previous[key] != lock[key]:
                raise ValueError("Frozen source identity changed: " + key)
    else:
        immutable(lock_path, (json.dumps(lock, ensure_ascii=False, indent=2) + "\n").encode())
    print("Prepared", len(records), "full-resolution private fixtures; source snapshots frozen. No visual acceptance implied.")


if __name__ == "__main__":
    main()
