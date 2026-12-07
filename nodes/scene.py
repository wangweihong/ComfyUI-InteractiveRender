from ..scene.models import SceneData
from ..scene.validator import validate_scene


class IRCreateScene:
    @classmethod
    def INPUT_TYPES(cls):
        return {
            "required": {
                "layers": ("IR_LAYERS",),
                "name": ("STRING", {"default": "Interactive Scene"}),
                "width": ("INT", {"default": 320, "min": 1, "max": 8192}),
                "height": ("INT", {"default": 480, "min": 1, "max": 8192}),
                "background": ("STRING", {"default": "#00000000"}),
            }
        }

    RETURN_TYPES = ("IR_SCENE",)
    FUNCTION = "run"
    CATEGORY = "Interactive Render/Scene"

    def run(self, layers, name, width, height, background="#00000000"):
        copied = [l.copy() for l in layers.layers]
        m = {
            "version": "1.0",
            "name": name,
            "canvas": {"width": width, "height": height, "background": background},
            "layers": [l.layer for l in copied],
        }
        validate_scene(m)
        assets = {}
        for l in copied:
            for k, v in l.assets.items():
                if k in assets and assets[k] != v:
                    raise ValueError("Conflicting asset path: " + k)
                assets[k] = v
        return (SceneData(m, assets),)
