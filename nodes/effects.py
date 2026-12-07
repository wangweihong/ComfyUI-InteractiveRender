class IRLayerParallax:
    @classmethod
    def INPUT_TYPES(cls):
        return {
            "required": {
                "layer": ("IR_LAYER",),
                "strength": (
                    "FLOAT",
                    {"round": False, "precision": 6, "default": 0.08, "min": -3, "max": 3, "step": 0.01},
                ),
            }
        }

    RETURN_TYPES = ("IR_LAYER",)
    FUNCTION = "run"
    CATEGORY = "Interactive Render/Behavior"

    def run(self, layer, strength):
        out = layer.copy()
        out.layer.setdefault("behaviors", []).append(
            {"type": "parallax", "strength": strength}
        )
        return (out,)


from ..scene.assets import add_material_mask, image_assets, save_image
from ..scene.aperture import frame_aperture
from PIL import Image


class IRLayerHolographic:
    effect_type = "holographic"
    mask_key = "holographicMask"

    @classmethod
    def INPUT_TYPES(cls):
        return {
            "required": {
                "layer": ("IR_LAYER",),
                "intensity": ("FLOAT", {"round": False, "precision": 6, "default": .15 if cls.effect_type == "contourGlow" else 1, "min": 0, "max": 3}),
                "mask_mode": (["alpha", "inverted_alpha"],),
            },
            "optional": {"mask": ("MASK",), **({
                "foil": ("FLOAT", {"round": False, "precision": 6, "default": 1, "min": 0, "max": 3}),
                "glitter": ("FLOAT", {"round": False, "precision": 6, "default": .12, "min": 0, "max": 3}),
                "stars": ("FLOAT", {"round": False, "precision": 6, "default": 0, "min": 0, "max": 3}),
                "glare": ("FLOAT", {"round": False, "precision": 6, "default": .12, "min": 0, "max": 3}),
            } if cls.effect_type == "holographic" else {})},
        }

    RETURN_TYPES = ("IR_LAYER",)
    FUNCTION = "run"
    CATEGORY = "Interactive Render/Effect"

    def run(self, layer, intensity, mask_mode="alpha", mask=None, foil=1, glitter=.12, stars=0, glare=.12):
        out = (
            add_material_mask(layer, mask, self.mask_key, mask_mode)
            if mask is not None
            else layer.copy()
        )
        out.layer["effects"] = [
            e for e in out.layer.get("effects", []) if e["type"] != self.effect_type
        ] + [{"type": self.effect_type, "intensity": intensity}]
        if self.effect_type == "holographic":
            out.layer["effects"][-1].update(foil=foil, glitter=glitter, stars=stars, glare=glare)
        return (out,)


class IRLayerContourGlow(IRLayerHolographic):
    effect_type = "contourGlow"
    mask_key = "emissionMask"


class IRLayerBlend:
    @classmethod
    def INPUT_TYPES(cls):
        return {
            "required": {
                "layer": ("IR_LAYER",),
                "blend_mode": (["normal", "add", "multiply", "screen", "shadow"],),
            },
            "optional": {
                "shadow_opacity": ("FLOAT", {"round": False, "precision": 6, "default": .32, "min": 0, "max": 1}),
                "shadow_softness": ("FLOAT", {"round": False, "precision": 6, "default": 4, "min": 0, "max": 128}),
            },
        }

    RETURN_TYPES = ("IR_LAYER",)
    FUNCTION = "run"
    CATEGORY = "Interactive Render/Effect"

    def run(self, layer, blend_mode, shadow_opacity=.32, shadow_softness=4):
        out = layer.copy()
        if blend_mode == "shadow":
            out.layer["blendMode"] = "normal"
            out.layer["effects"] = [{"type": "shadow", "intensity": shadow_opacity, "softness": shadow_softness}]
            out.layer.pop("material", None)
        else:
            out.layer["blendMode"] = blend_mode
        return (out,)


class IRSceneBloom:
    @classmethod
    def INPUT_TYPES(cls):
        return {
            "required": {
                "scene": ("IR_SCENE",),
                "intensity": ("FLOAT", {"round": False, "precision": 6, "default": 1, "min": 0, "max": 3}),
            }
        }

    RETURN_TYPES = ("IR_SCENE",)
    FUNCTION = "run"
    CATEGORY = "Interactive Render/Scene"

    def run(self, scene, intensity):
        out = scene.copy()
        out.manifest["postEffects"] = [{"type": "bloom", "intensity": intensity}]
        return (out,)


class IRCardPresentation:
    @classmethod
    def INPUT_TYPES(cls):
        return {
            "required": {
                "scene": ("IR_SCENE",),
                "corner_radius": ("FLOAT", {"round": False, "precision": 6, "default": 20, "min": 0, "max": 4096}),
                "max_rotation": ("FLOAT", {"round": False, "precision": 6, "default": 30, "min": 0, "max": 60}),
            },
            "optional": {
                "back": ("IMAGE",),
                "projection": (["flat", "perspective"],),
                "camera_distance": ("FLOAT", {"round": False, "precision": 6, "default": 6, "min": 2, "max": 100}),
                "framing": ("FLOAT", {"round": False, "precision": 6, "default": 1.12, "min": 1, "max": 3}),
                "frame": ("IMAGE",),
                "frame_mask": ("MASK",),
                "frame_mask_mode": (["inverted_alpha", "alpha"],),
            },
        }

    RETURN_TYPES = ("IR_SCENE",)
    FUNCTION = "run"
    CATEGORY = "Interactive Render/Scene"

    def run(self, scene, corner_radius=20, max_rotation=30, back=None, projection="flat", camera_distance=6, framing=1.12, frame=None, frame_mask=None, frame_mask_mode="inverted_alpha"):
        out = scene.copy()
        out.manifest["presentation"] = {
            "type": "card",
            "cornerRadius": corner_radius,
            "maxRotation": max_rotation,
        }
        if projection == "perspective":
            out.manifest["camera"] = {"type": "perspective", "distance": camera_distance, "framing": framing}
        elif projection != "flat":
            raise ValueError("Unknown projection")
        else:
            out.manifest.pop("camera", None)
        if frame is not None:
            _, frame_path = image_assets(frame, frame_mask, frame_mask_mode)[0]
            with Image.open(frame_path) as im:
                if im.size != (out.manifest["canvas"]["width"], out.manifest["canvas"]["height"]):
                    raise ValueError("Frame aperture dimensions must match canvas")
                name, path = save_image(frame_aperture(im.convert("RGBA")))
            out.assets[name] = path
            out.manifest["clipMask"] = name
        if back is not None:
            name, path = image_assets(back)[0]
            out.assets[name] = path
            out.manifest["presentation"]["back"] = name
        return (out,)
