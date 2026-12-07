class IRLayerParallax:
    @classmethod
    def INPUT_TYPES(cls):
        return {
            "required": {
                "layer": ("IR_LAYER",),
                "strength": (
                    "FLOAT",
                    {"default": 0.08, "min": -3, "max": 3, "step": 0.01},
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


from ..scene.assets import add_material_mask, image_assets


class IRLayerHolographic:
    effect_type = "holographic"
    mask_key = "holographicMask"

    @classmethod
    def INPUT_TYPES(cls):
        return {
            "required": {
                "layer": ("IR_LAYER",),
                "intensity": ("FLOAT", {"default": 0.8, "min": 0, "max": 3}),
                "mask_mode": (["alpha", "inverted_alpha"],),
            },
            "optional": {"mask": ("MASK",)},
        }

    RETURN_TYPES = ("IR_LAYER",)
    FUNCTION = "run"
    CATEGORY = "Interactive Render/Effect"

    def run(self, layer, intensity, mask_mode="alpha", mask=None):
        out = (
            add_material_mask(layer, mask, self.mask_key, mask_mode)
            if mask is not None
            else layer.copy()
        )
        out.layer["effects"] = [
            e for e in out.layer.get("effects", []) if e["type"] != self.effect_type
        ] + [{"type": self.effect_type, "intensity": intensity}]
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
                "blend_mode": (["normal", "add", "multiply", "screen"],),
            }
        }

    RETURN_TYPES = ("IR_LAYER",)
    FUNCTION = "run"
    CATEGORY = "Interactive Render/Effect"

    def run(self, layer, blend_mode):
        out = layer.copy()
        out.layer["blendMode"] = blend_mode
        return (out,)


class IRSceneBloom:
    @classmethod
    def INPUT_TYPES(cls):
        return {
            "required": {
                "scene": ("IR_SCENE",),
                "intensity": ("FLOAT", {"default": 0.4, "min": 0, "max": 3}),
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
                "corner_radius": ("FLOAT", {"default": 20, "min": 0, "max": 4096}),
                "max_rotation": ("FLOAT", {"default": 30, "min": 0, "max": 60}),
            },
            "optional": {"back": ("IMAGE",)},
        }

    RETURN_TYPES = ("IR_SCENE",)
    FUNCTION = "run"
    CATEGORY = "Interactive Render/Scene"

    def run(self, scene, corner_radius=20, max_rotation=30, back=None):
        out = scene.copy()
        out.manifest["presentation"] = {
            "type": "card",
            "cornerRadius": corner_radius,
            "maxRotation": max_rotation,
        }
        if back is not None:
            name, path = image_assets(back)[0]
            out.assets[name] = path
            out.manifest["presentation"]["back"] = name
        return (out,)
