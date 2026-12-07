import json, zipfile
from ..scene.assets import checked_assets


def export_package(scene, path):
    assets = checked_assets(scene)
    with zipfile.ZipFile(path, "w", zipfile.ZIP_DEFLATED) as archive:
        archive.writestr(
            "manifest.json", json.dumps(scene.manifest, ensure_ascii=False, indent=2)
        )
        for name, data in assets.items():
            archive.writestr(name, data)
    return str(path)
