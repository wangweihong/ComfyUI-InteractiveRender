class IRLayerTransform:
    @classmethod
    def INPUT_TYPES(cls):
        return {
            "required": {
                "layer": ("IR_LAYER",),
                "x": ("FLOAT", {"round": False, "precision": 6, "default": 160}),
                "y": ("FLOAT", {"round": False, "precision": 6, "default": 240}),
                "scale_x": ("FLOAT", {"round": False, "precision": 6, "default": 1, "min": 0.001, "max": 100}),
                "scale_y": ("FLOAT", {"round": False, "precision": 6, "default": 1, "min": 0.001, "max": 100}),
                "rotation": ("FLOAT", {"round": False, "precision": 6, "default": 0}),
                "anchor_x": ("FLOAT", {"round": False, "precision": 6, "default": 0.5, "min": 0, "max": 1}),
                "anchor_y": ("FLOAT", {"round": False, "precision": 6, "default": 0.5, "min": 0, "max": 1}),
            },
            "optional": {
                "z": ("FLOAT", {"round": False, "precision": 6, "default": 0, "min": -32768, "max": 32768}),
                "overflow": (["transparent", "clamp"],),
                "clip_to_card": ("BOOLEAN", {"default": True}),
            },
        }

    RETURN_TYPES = ("IR_LAYER",)
    FUNCTION = "run"
    CATEGORY = "Interactive Render/Layer"

    def run(self, layer, x, y, scale_x, scale_y, rotation, anchor_x=0.5, anchor_y=0.5, z=0, overflow="transparent", clip_to_card=True):
        out = layer.copy()
        out.layer["transform"] = {
            "position": [x, y],
            "scale": [scale_x, scale_y],
            "rotation": rotation,
            "anchor": [anchor_x, anchor_y],
        }
        if z != 0: out.layer["transform"]["z"] = z
        out.layer["overflow"] = overflow
        out.layer["clipToCard"] = clip_to_card
        return (out,)


class IRLayerOpacity:
    @classmethod
    def INPUT_TYPES(cls):
        return {
            "required": {
                "layer": ("IR_LAYER",),
                "opacity": ("FLOAT", {"round": False, "precision": 6, "default": 1, "min": 0, "max": 1}),
            }
        }

    RETURN_TYPES = ("IR_LAYER",)
    FUNCTION = "run"
    CATEGORY = "Interactive Render/Layer"

    def run(self, layer, opacity):
        out = layer.copy()
        out.layer["opacity"] = opacity
        return (out,)
