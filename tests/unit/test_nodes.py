import numpy as np
import pytest
from PIL import Image
from interactive_render.scene.assets import image_assets
from interactive_render.nodes.layer import IRImageLayer, IRMergeLayers
from interactive_render.nodes.effects import IRLayerParallax
from interactive_render.nodes.scene import IRCreateScene
from interactive_render.exporters.html import html_document
from interactive_render.exporters.package import export_package
import zipfile, json


@pytest.fixture(autouse=True)
def output(tmp_path, monkeypatch):
    monkeypatch.setenv("IR_OUTPUT_DIR", str(tmp_path))


@pytest.mark.parametrize(
    "mode,mask,expected", [("alpha", 0.25, 64), ("inverted_alpha", 0.25, 191)]
)
def test_alpha(mode, mask, expected):
    _, p = image_assets(np.ones((1, 4, 5, 3)), np.full((1, 4, 5), mask), mode)[0]
    assert Image.open(p).getpixel((0, 0))[3] == expected


def test_default_mask():
    _, p = image_assets(np.ones((1, 4, 5, 3)), np.zeros((1, 64, 64)))[0]
    assert Image.open(p).getpixel((0, 0))[3] == 255
    with pytest.raises(ValueError):
        image_assets(np.ones((1, 4, 5, 3)), np.zeros((1, 64, 64)), "alpha")


@pytest.mark.parametrize("mode,mask,expected", [("alpha", None, 128), ("alpha", 0.5, 64), ("inverted_alpha", 0.5, 64)])
def test_rgba_preserves_embedded_coverage(mode, mask, expected):
    source = np.ones((1, 2, 3, 4), dtype=np.float32)
    source[..., 3] = 0.5
    source[0, 0, 0, 3] = 0
    coverage = None if mask is None else np.full((1, 2, 3), mask)
    _, path = image_assets(source, coverage, mode)[0]
    result = Image.open(path)
    assert result.getpixel((1, 1))[3] == expected
    assert result.getpixel((0, 0)) == (255, 255, 255, 0)


def test_batch_and_size():
    with pytest.raises(ValueError):
        image_assets(np.ones((2, 4, 5, 3)))
    with pytest.raises(ValueError):
        image_assets(np.ones((1, 4, 5, 3)), np.ones((1, 4, 4)))


def test_immutable_and_exports(tmp_path):
    layer = IRImageLayer().run(np.ones((1, 4, 5, 3)), "plain")[0]
    a = IRLayerParallax().run(layer, 0.1)[0]
    b = IRLayerParallax().run(layer, -0.2)[0]
    assert (
        "behaviors" not in layer.layer and a.layer["behaviors"] != b.layer["behaviors"]
    )
    scene = IRCreateScene().run(
        IRMergeLayers().run(a)[0], "</script><script>alert(1)</script>", 5, 4
    )[0]
    doc = html_document(scene)
    assert "\\u003c/script" in doc and "<title>&lt;/script&gt;" in doc
    path = tmp_path / "a.zip"
    export_package(scene, path)
    with zipfile.ZipFile(path) as z:
        assert set(z.namelist()) == {"manifest.json", layer.layer["source"]["path"]}
        assert json.loads(z.read("manifest.json")) == scene.manifest
    scene.assets.clear()
    with pytest.raises(ValueError, match="Missing asset"):
        html_document(scene)


def test_effect_branch_masks_and_bloom():
    from interactive_render.nodes.effects import (
        IRLayerHolographic,
        IRLayerContourGlow,
        IRSceneBloom,
    )

    layer = IRImageLayer().run(np.ones((1, 4, 5, 3)), "plain")[0]
    holo = IRLayerHolographic().run(layer, 1, mask=np.ones((1, 4, 5)))[0]
    glow = IRLayerContourGlow().run(layer, 0.5, mask=np.ones((1, 4, 5)))[0]
    assert (
        "effects" not in layer.layer
        and holo.layer["effects"][0]["type"] == "holographic"
    )
    assert glow.layer["material"].get("emissionMask")
    scene = IRCreateScene().run(IRMergeLayers().run(glow)[0], "glow", 5, 4)[0]
    bloom = IRSceneBloom().run(scene, 0.4)[0]
    assert (
        "postEffects" not in scene.manifest
        and bloom.manifest["postEffects"][0]["intensity"] == 0.4
    )
    with pytest.raises(ValueError):
        IRLayerHolographic().run(layer, 1, mask=np.ones((1, 5, 4)))


def test_material_channels_are_portable_metadata_not_asset_paths():
    from interactive_render.nodes.effects import IRLayerContourGlow
    from interactive_render.scene.assets import checked_assets
    layer = IRImageLayer().run(np.ones((1, 4, 5, 3)), "source")[0]
    glow = IRLayerContourGlow().run(layer, .15, mask=np.zeros((1, 4, 5)))[0]
    glow.layer["material"]["emissionChannel"] = "alpha"
    scene = IRCreateScene().run(IRMergeLayers().run(glow)[0], "channels", 5, 4)[0]
    assert set(checked_assets(scene)) == {layer.layer["source"]["path"], glow.layer["material"]["emissionMask"]}
    assert "emissionChannel" in html_document(scene)


def test_sequence_drivers_auxiliary_and_export():
    from interactive_render.nodes.sequence import (
        IRSequenceLayer,
        IRLayerAnimation,
        IRLayerLenticular,
        IRSequenceMaterialMasks,
    )
    from interactive_render.scene.validator import validate_scene

    images = np.stack([np.full((4, 5, 3), i / 3) for i in range(3)])
    layer = IRSequenceLayer().run(images)[0]
    assert len(layer.layer["source"]["frames"]) == 3
    a = IRLayerAnimation().run(layer, 2)[0]
    b = IRLayerLenticular().run(layer)[0]
    assert "behaviors" not in layer.layer
    with pytest.raises(ValueError):
        IRLayerLenticular().run(a)
    with pytest.raises(ValueError):
        IRLayerAnimation().run(b)
    mask = IRSequenceMaterialMasks().run(a, np.ones((3, 4, 5)), "emissionFrames")[0]
    assert len(mask.layer["material"]["emissionFrames"]) == 3
    scene = IRCreateScene().run(IRMergeLayers().run(mask)[0], "seq", 5, 4)[0]
    validate_scene(scene.manifest)
    assert "manifest" in html_document(scene)
    with pytest.raises(ValueError):
        IRSequenceMaterialMasks().run(a, np.ones((2, 4, 5)), "emissionFrames")


def test_calibrated_node_geometry_shadow_and_frame_aperture_are_portable():
    from interactive_render.nodes.transform import IRLayerTransform
    from interactive_render.nodes.effects import IRLayerHolographic, IRLayerBlend, IRCardPresentation
    from interactive_render.scene.validator import validate_scene
    from interactive_render.scene.assets import checked_assets
    image = np.ones((1, 80, 60, 3), dtype=np.float32)
    base = IRImageLayer().run(image, "subject")[0]
    placed = IRLayerTransform().run(base, 30, 40, 1, 1, 0, z=-8, overflow="clamp", clip_to_card=False)[0]
    assert "transform" not in base.layer
    assert placed.layer["transform"]["z"] == -8 and placed.layer["clipToCard"] is False
    lit = IRLayerHolographic().run(placed, 1, foil=0, glitter=0, stars=0, glare=.035)[0]
    shadow = IRLayerBlend().run(lit, "shadow", .32, 4.3)[0]
    assert shadow.layer["effects"] == [{"type":"shadow","intensity":.32,"softness":4.3}]
    assert lit.layer["effects"][0]["type"] == "holographic"
    scene = IRCreateScene().run(IRMergeLayers().run(lit)[0], "camera", 60, 80)[0]
    mask = np.ones((1, 80, 60), dtype=np.float32)
    mask[:, 3:77, 3:57] = 0
    card = IRCardPresentation().run(scene, 0, 32, projection="perspective", frame=image, frame_mask=mask, frame_mask_mode="alpha")[0]
    assert "camera" not in scene.manifest
    assert card.manifest["camera"] == {"type":"perspective","distance":6,"framing":1.12}
    aperture = Image.open(card.assets[card.manifest["clipMask"]])
    assert aperture.getpixel((30,40))[3] == 255
    validate_scene(card.manifest)
    assert card.manifest["clipMask"] in checked_assets(card)
    with pytest.raises(ValueError, match="围合"):
        IRCardPresentation().run(scene, frame=image, frame_mask=np.zeros_like(mask), frame_mask_mode="alpha")
    with pytest.raises(ValueError, match="dimensions"):
        IRCardPresentation().run(scene, frame=np.ones((1,8,6,3)))


def test_float_controls_never_round_calibrated_geometry_or_optics():
    from interactive_render import CLASSES
    for cls in CLASSES:
        for group in cls.INPUT_TYPES().values():
            for name, config in group.items():
                if isinstance(config, tuple) and config[0] == "FLOAT":
                    assert config[1]["round"] is False, (cls.__name__, name)


def test_html_cache_invalidates_when_exporter_changes_without_sdk_rebuild(monkeypatch):
    from pathlib import Path
    from interactive_render.nodes.export import IRExportHTML
    initial = IRExportHTML.IS_CHANGED()
    read = Path.read_bytes
    exporter = Path(__file__).resolve().parents[2]/"exporters/html.py"
    monkeypatch.setattr(Path, "read_bytes", lambda path: read(path) + (b"\n# exporter changed" if path == exporter else b""))
    assert IRExportHTML.IS_CHANGED() != initial
