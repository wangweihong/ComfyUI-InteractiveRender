import copy, json
from pathlib import Path
import pytest
from scene.validator import validate_scene

ROOT = Path(__file__).resolve().parents[2]


def fixture():
    return json.loads((ROOT / "examples/scenes/parallax-scene.json").read_text())


def test_fixture():
    validate_scene(fixture())


@pytest.mark.parametrize(
    "path", ["../x.png", "assets/../x.png", "https://x/a.png", "assets/%2e%2e/x.png"]
)
def test_paths(path):
    m = fixture()
    m["layers"][0]["source"]["path"] = path
    with pytest.raises(ValueError):
        validate_scene(m)


def test_duplicate():
    m = fixture()
    m["layers"].append(copy.deepcopy(m["layers"][0]))
    with pytest.raises(ValueError):
        validate_scene(m)


@pytest.mark.parametrize("value", [2, -1, float("nan"), float("inf")])
def test_opacity(value):
    m = fixture()
    m["layers"][0]["opacity"] = value
    with pytest.raises(ValueError):
        validate_scene(m)
