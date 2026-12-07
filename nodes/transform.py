class IRLayerTransform:
    @classmethod
    def INPUT_TYPES(cls):
        return {
            "required": {
                "layer": ("IR_LAYER",),
                "x": ("FLOAT", {"default": 160}),
                "y": ("FLOAT", {"default": 240}),
                "scale_x": ("FLOAT", {"default": 1, "min": 0.001, "max": 100}),
                "scale_y": ("FLOAT", {"default": 1, "min": 0.001, "max": 100}),
                "rotation": ("FLOAT", {"default": 0}),
                "anchor_x": ("FLOAT", {"default": 0.5, "min": 0, "max": 1}),
                "anchor_y": ("FLOAT", {"default": 0.5, "min": 0, "max": 1}),
            }
        }

    RETURN_TYPES = ("IR_LAYER",)
    FUNCTION = "run"
    CATEGORY = "Interactive Render/Layer"

    def run(self, layer, x, y, scale_x, scale_y, rotation, anchor_x=0.5, anchor_y=0.5):
        out = layer.copy()
        out.layer["transform"] = {
            "position": [x, y],
            "scale": [scale_x, scale_y],
            "rotation": rotation,
            "anchor": [anchor_x, anchor_y],
        }
        return (out,)


class IRLayerOpacity:
    @classmethod
    def INPUT_TYPES(cls):
        return {
            "required": {
                "layer": ("IR_LAYER",),
                "opacity": ("FLOAT", {"default": 1, "min": 0, "max": 1}),
            }
        }

    RETURN_TYPES = ("IR_LAYER",)
    FUNCTION = "run"
    CATEGORY = "Interactive Render/Layer"

    def run(self, layer, opacity):
        out = layer.copy()
        out.layer["opacity"] = opacity
        return (out,)
