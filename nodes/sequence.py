from ..scene.assets import image_assets, array, save_image
from ..scene.models import LayerData
from PIL import Image
import numpy as np


class IRSequenceLayer:
    @classmethod
    def INPUT_TYPES(cls):
        return {
            "required": {
                "images": ("IMAGE",),
                "layer_id": ("STRING", {"default": "sequence"}),
                "mask_mode": (["inverted_alpha", "alpha"],),
            },
            "optional": {"mask": ("MASK",)},
        }

    RETURN_TYPES = ("IR_LAYER",)
    FUNCTION = "run"
    CATEGORY = "Interactive Render/Layer"

    def run(self, images, layer_id="sequence", mask_mode="inverted_alpha", mask=None):
        if len(images) > 256:
            raise ValueError("Sequence supports at most 256 frames")
        frames = image_assets(images, mask, mask_mode, sequence=True)
        return (
            LayerData(
                {
                    "id": layer_id,
                    "source": {"type": "sequence", "frames": [p[0] for p in frames]},
                },
                dict(frames),
            ),
        )


class IRLayerLenticular:
    @classmethod
    def INPUT_TYPES(cls):
        return {
            "required": {
                "layer": ("IR_LAYER",),
                "axis": (["yaw", "pitch"],),
                "min_angle": ("FLOAT", {"round": False, "precision": 6, "default": -30, "min": -180, "max": 180}),
                "max_angle": ("FLOAT", {"round": False, "precision": 6, "default": 30, "min": -180, "max": 180}),
                "transition": (["flip", "crossfade", "stripe"],),
                "width_degrees": ("FLOAT", {"round": False, "precision": 6, "default": 6, "min": 0.01, "max": 180}),
                "lens_density": ("FLOAT", {"round": False, "precision": 6, "default": 120, "min": 1, "max": 1000}),
            }
        }

    RETURN_TYPES = ("IR_LAYER",)
    FUNCTION = "run"
    CATEGORY = "Interactive Render/Behavior"

    def run(
        self,
        layer,
        axis="yaw",
        min_angle=-30,
        max_angle=30,
        transition="flip",
        width_degrees=6,
        lens_density=120,
    ):
        if layer.layer["source"]["type"] != "sequence":
            raise ValueError("Lenticular requires Sequence Layer")
        if min_angle >= max_angle:
            raise ValueError("min_angle must be less than max_angle")
        if any(
            b["type"] in ("animation", "lenticular")
            for b in layer.layer.get("behaviors", [])
        ):
            raise ValueError("Layer already has a frame driver")
        out = layer.copy()
        out.layer.setdefault("behaviors", []).append(
            {
                "type": "lenticular",
                "axis": axis,
                "angleRange": [min_angle, max_angle],
                "transition": {
                    "type": transition,
                    "widthDegrees": width_degrees,
                    "lensDensity": lens_density,
                },
            }
        )
        return (out,)


class IRLayerAnimation:
    @classmethod
    def INPUT_TYPES(cls):
        return {
            "required": {
                "layer": ("IR_LAYER",),
                "fps": ("FLOAT", {"round": False, "precision": 6, "default": 12, "min": 0.1, "max": 120}),
                "loop": ("BOOLEAN", {"default": True}),
            }
        }

    RETURN_TYPES = ("IR_LAYER",)
    FUNCTION = "run"
    CATEGORY = "Interactive Render/Behavior"

    def run(self, layer, fps=12, loop=True):
        if layer.layer["source"]["type"] != "sequence":
            raise ValueError("Animation requires Sequence Layer")
        if any(
            b["type"] in ("animation", "lenticular")
            for b in layer.layer.get("behaviors", [])
        ):
            raise ValueError("Layer already has a frame driver")
        out = layer.copy()
        out.layer.setdefault("behaviors", []).append(
            {"type": "animation", "fps": fps, "loop": loop}
        )
        return (out,)


class IRSequenceMaterialMasks:
    """Synchronized auxiliary batch; scalar material effects remain separate."""

    @classmethod
    def INPUT_TYPES(cls):
        return {
            "required": {
                "layer": ("IR_LAYER",),
                "masks": ("MASK",),
                "target": (["emissionFrames", "holographicFrames"],),
                "mask_mode": (["alpha", "inverted_alpha"],),
            }
        }

    RETURN_TYPES = ("IR_LAYER",)
    FUNCTION = "run"
    CATEGORY = "Interactive Render/Effect"

    def run(self, layer, masks, target, mask_mode="alpha"):
        source = layer.layer["source"]
        if source["type"] != "sequence":
            raise ValueError("Requires Sequence Layer")
        a = array(masks)
        count = len(source["frames"])
        with Image.open(layer.assets[source["frames"][0]]) as im:
            w, h = im.size
        if a.shape != (count, h, w) or not np.isfinite(a).all():
            raise ValueError(
                "Auxiliary mask batch must match frame count and dimensions"
            )
        if mask_mode not in ("alpha", "inverted_alpha"):
            raise ValueError("Unknown mask mode")
        if mask_mode == "inverted_alpha":
            a = 1 - a
        out = layer.copy()
        names = []
        for frame in a:
            im = Image.new("RGBA", (w, h), "white")
            im.putalpha(
                Image.fromarray(
                    np.rint(np.clip(frame, 0, 1) * 255).astype(np.uint8), "L"
                )
            )
            name, path = save_image(im)
            names.append(name)
            out.assets[name] = path
        out.layer.setdefault("material", {})[target] = names
        return (out,)
