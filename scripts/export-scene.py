"""Export an example manifest using the same Python exporter as ComfyUI nodes."""

import sys, json, importlib.util
from pathlib import Path

root = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location(
    "interactive_render", root / "__init__.py", submodule_search_locations=[str(root)]
)
module = importlib.util.module_from_spec(spec)
sys.modules["interactive_render"] = module
spec.loader.exec_module(module)
from interactive_render.scene.models import SceneData
from interactive_render.exporters.html import html_document
from interactive_render.exporters.package import export_package
from interactive_render.scene.assets import checked_assets

for name in sys.argv[1:]:
    m = json.loads((root / f"examples/scenes/{name}.json").read_text())
    assets = {
        p.relative_to(root / "examples").as_posix(): p
        for p in (root / "examples/assets").glob("**/*")
        if p.is_file()
    }
    scene = SceneData(m, assets)
    checked_assets(scene)
    dest = root / ".local/acceptance"
    dest.mkdir(parents=True, exist_ok=True)
    (dest / (name + ".html")).write_text(html_document(scene))
    export_package(scene, dest / (name + ".scene.zip"))
