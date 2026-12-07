from ..scene.assets import image_assets
from ..scene.models import LayerData, LayersData


class IRImageLayer:
    @classmethod
    def INPUT_TYPES(cls):
        return {
            "required": {
                "image": ("IMAGE",),
                "layer_id": ("STRING", {"default": "layer"}),
                "mask_mode": (["inverted_alpha", "alpha"],),
            },
            "optional": {"mask": ("MASK",)},
        }

    RETURN_TYPES = ("IR_LAYER",)
    FUNCTION = "run"
    CATEGORY = "Interactive Render/Layer"

    def run(self, image, layer_id="layer", mask_mode="inverted_alpha", mask=None):
        name, path = image_assets(image, mask, mask_mode)[0]
        return (
            LayerData(
                {"id": layer_id, "source": {"type": "image", "path": name}},
                {name: path},
            ),
        )


class IRMergeLayers:
    @classmethod
    def INPUT_TYPES(cls):
        return {
            "required": {"layer": ("IR_LAYER",)},
            "optional": {"layers": ("IR_LAYERS",), "next_layer": ("IR_LAYER",)},
        }

    RETURN_TYPES = ("IR_LAYERS",)
    FUNCTION = "run"
    CATEGORY = "Interactive Render/Scene"

    def run(self, layer, layers=None, next_layer=None):
        items = (
            (layers.layers if layers else ())
            + (layer,)
            + ((next_layer,) if next_layer else ())
        )
        return (LayersData(tuple(item.copy() for item in items)),)
