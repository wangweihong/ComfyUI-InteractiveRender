from pathlib import Path
import tempfile, os, hashlib
from ..scene.assets import store_root
from ..exporters.html import html_document
from ..exporters.package import export_package


def output_path(filename, suffix):
    if (
        not filename
        or len(filename) > 80
        or any(
            c not in "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_-"
            for c in filename
        )
    ):
        raise ValueError("Filename must contain only letters, digits, _ and -")
    root = store_root() / "exports"
    root.mkdir(parents=True, exist_ok=True)
    # Unique outputs prevent accidental overwrite of existing exports.
    fd, path = tempfile.mkstemp(prefix=filename + "-", suffix=suffix, dir=root)
    os.close(fd)
    return Path(path)


class IRExportHTML:
    @classmethod
    def INPUT_TYPES(cls):
        return {
            "required": {
                "scene": ("IR_SCENE",),
                "filename": ("STRING", {"default": "scene"}),
            }
        }

    @classmethod
    def IS_CHANGED(cls, **kwargs):
        # Rebuilt hosts and exporter changes must invalidate unchanged scene caches.
        bundle = Path(__file__).resolve().parents[1] / "web/lib/host.global.js"
        return (
            hashlib.sha256(bundle.read_bytes() + b"\0" + (Path(__file__).resolve().parents[1] / "exporters/html.py").read_bytes()).hexdigest()
            if bundle.exists()
            else "missing-host"
        )

    RETURN_TYPES = ("STRING",)
    FUNCTION = "run"
    CATEGORY = "Interactive Render/Export"
    OUTPUT_NODE = True

    def run(self, scene, filename="scene"):
        content = html_document(scene)
        path = output_path(filename, ".html")
        path.write_text(content, encoding="utf-8")
        return {
            "ui": {"ir_files": [str(path)], "text": [str(path)]},
            "result": (str(path),),
        }


class IRExportPackage(IRExportHTML):
    def run(self, scene, filename="scene"):
        path = output_path(filename, ".scene.zip")
        try:
            export_package(scene, path)
        except Exception:
            path.unlink(missing_ok=True)
            raise
        return {
            "ui": {"ir_files": [str(path)], "text": [str(path)]},
            "result": (str(path),),
        }
