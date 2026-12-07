import hashlib
from io import BytesIO
from pathlib import Path
import os, tempfile
import numpy as np
from PIL import Image


def array(value):
    return np.asarray(
        value.detach().cpu().numpy() if hasattr(value, "detach") else value,
        dtype=np.float32,
    )


def store_root():
    try:
        import folder_paths

        return Path(folder_paths.get_output_directory()) / "interactive-render"
    except ImportError:
        return Path(
            os.environ.get(
                "IR_OUTPUT_DIR",
                str(Path(__file__).resolve().parents[1] / ".local/output"),
            )
        )


def save_image(image):
    buf = BytesIO()
    image.save(buf, format="PNG")
    data = buf.getvalue()
    name = hashlib.sha256(data).hexdigest() + ".png"
    path = store_root() / "assets" / name
    path.parent.mkdir(parents=True, exist_ok=True)
    if not path.exists():
        fd, tmp = tempfile.mkstemp(dir=path.parent, suffix=".tmp")
        try:
            with os.fdopen(fd, "wb") as f:
                f.write(data)
            os.replace(tmp, path)
        finally:
            if os.path.exists(tmp):
                os.unlink(tmp)
    return "assets/" + name, path


def image_assets(images, mask=None, mask_mode="inverted_alpha", sequence=False):
    image = array(images)
    if image.ndim != 4 or image.shape[-1] not in (3, 4) or image.shape[0] < 1:
        raise ValueError("IMAGE must be [B,H,W,3 or 4]")
    if not sequence and image.shape[0] != 1:
        raise ValueError(
            "Image Layer requires one image; use Sequence Layer for batches"
        )
    if not np.isfinite(image).all():
        raise ValueError("IMAGE contains non-finite values")
    if mask_mode not in ("alpha", "inverted_alpha"):
        raise ValueError("Unknown mask_mode")
    b, h, w, _ = image.shape
    embedded_alpha = np.clip(image[..., 3], 0, 1) if image.shape[-1] == 4 else None
    if mask is None:
        alpha = np.ones((b, h, w), dtype=np.float32)
    else:
        alpha = array(mask)
        if (
            alpha.ndim != 3
            or alpha.shape[0] not in (1, b)
            or not np.isfinite(alpha).all()
        ):
            raise ValueError("MASK must be finite [1 or B,H,W]")
        if alpha.shape[1:] != (h, w):
            if (
                mask_mode == "inverted_alpha"
                and alpha.shape == (1, 64, 64)
                and not np.any(alpha)
            ):
                alpha = np.zeros((1, h, w), dtype=np.float32)
            else:
                raise ValueError("MASK dimensions must match IMAGE; no implicit resize")
        if mask_mode == "inverted_alpha":
            alpha = 1 - alpha
        alpha = np.broadcast_to(alpha, (b, h, w))
    if embedded_alpha is not None:
        # A MASK can reduce the source's coverage, never resurrect pixels that
        # are already transparent in a real RGBA IMAGE tensor.
        alpha = alpha * embedded_alpha
    results = []
    for i in range(b):
        rgb = np.clip(image[i, :, :, :3], 0, 1)
        rgba = np.concatenate([rgb, np.clip(alpha[i, :, :, None], 0, 1)], axis=-1)
        results.append(
            save_image(Image.fromarray(np.rint(rgba * 255).astype(np.uint8), "RGBA"))
        )
    return results


def checked_assets(scene):
    from .validator import validate_scene

    validate_scene(scene.manifest)
    paths = set()
    for layer in scene.manifest["layers"]:
        source = layer["source"]
        paths.update(
            [source["path"]] if source["type"] == "image" else source["frames"]
        )
        material = layer.get("material", {})
        for key in ("holographicMask", "emissionMask", "holographicFrames", "emissionFrames"):
            value = material.get(key)
            if value is not None:
                paths.update(value if isinstance(value, list) else [value])
    if scene.manifest.get("presentation", {}).get("back"):
        paths.add(scene.manifest["presentation"]["back"])
    if scene.manifest.get("clipMask"):
        paths.add(scene.manifest["clipMask"])
    result = {}
    for name in sorted(paths):
        if name not in scene.assets or not Path(scene.assets[name]).is_file():
            raise ValueError("Missing asset: " + name)
        data = Path(scene.assets[name]).read_bytes()
        if len(data) > 64 * 1024 * 1024:
            raise ValueError("Asset too large: " + name)
        result[name] = data
    return result


def add_material_mask(layer, mask, key, mask_mode="alpha"):
    from .models import LayerData

    out = layer.copy()
    a = array(mask)
    src = out.layer["source"]
    source = out.assets[src["path"] if src["type"] == "image" else src["frames"][0]]
    with Image.open(source) as im:
        w, h = im.size
    if a.shape != (1, h, w) or not np.isfinite(a).all():
        raise ValueError("Material MASK must be [1,H,W] matching source")
    if mask_mode not in ("alpha", "inverted_alpha"):
        raise ValueError("Unknown mask mode")
    if mask_mode == "inverted_alpha":
        a = 1 - a
    im = Image.new("RGBA", (w, h), "white")
    im.putalpha(
        Image.fromarray(np.rint(np.clip(a[0], 0, 1) * 255).astype(np.uint8), "L")
    )
    name, path = save_image(im)
    out.assets[name] = path
    out.layer.setdefault("material", {})[key] = name
    return out
