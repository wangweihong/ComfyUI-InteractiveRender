from urllib.parse import urlencode
from pathlib import Path
from ..scene.assets import checked_assets


class IRPreviewScene:
    @classmethod
    def INPUT_TYPES(cls):
        return {"required": {"scene": ("IR_SCENE",)}}

    RETURN_TYPES = ()
    FUNCTION = "run"
    CATEGORY = "Interactive Render"
    OUTPUT_NODE = True

    def run(self, scene):
        checked_assets(scene)
        import folder_paths

        root = Path(folder_paths.get_output_directory()).resolve()
        urls = {}
        for name, path in scene.assets.items():
            try:
                rel = Path(path).resolve().relative_to(root)
            except ValueError:
                raise ValueError("Preview asset is outside ComfyUI output directory")
            urls[name] = "/view?" + urlencode(
                {"filename": rel.name, "subfolder": str(rel.parent), "type": "output"}
            )
        return {"ui": {"ir_scene": [scene.manifest], "ir_assets": [urls]}}
