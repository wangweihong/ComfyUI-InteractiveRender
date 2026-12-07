import json, os, time, subprocess
from pathlib import Path
from urllib.request import Request, urlopen
import pytest

URL = os.environ.get("IR_COMFY_URL")
pytestmark = pytest.mark.skipif(
    not URL, reason="Set IR_COMFY_URL to execute against real local ComfyUI"
)
ROOT = Path(__file__).resolve().parents[2]


def request(path, body=None):
    data = None if body is None else json.dumps(body).encode()
    with urlopen(
        Request(URL + path, data=data, headers={"Content-Type": "application/json"}),
        timeout=30,
    ) as r:
        return json.load(r)


@pytest.mark.parametrize(
    "name",
    [
        "01_basic_layers",
        "02_parallax_scene",
        "03_holo_card",
        "04_material_holo_card",
        "08_character_viewer",
        "05_lenticular_card",
        "06_motion_lenticular",
        "07_animated_card",
        "09_live_wallpaper_scene",
    ],
)
def test_api_export(name):
    api = json.loads((ROOT / f"examples/workflows/{name}.api.json").read_text())
    answer = request("/prompt", {"prompt": api, "client_id": "ir-acceptance"})
    assert not answer.get("node_errors"), answer
    end = time.monotonic() + 60
    while time.monotonic() < end:
        history = request("/history/" + answer["prompt_id"])
        if history:
            break
        time.sleep(0.3)
    assert history, "Prompt did not complete"
    record = history[answer["prompt_id"]]
    assert record["status"]["status_str"] == "success", record["status"]
    target = ROOT / ".local/acceptance"
    target.mkdir(parents=True, exist_ok=True)
    output_ids = {desc["class_type"]: key for key, desc in api.items()}
    for node, suffix in [
        (output_ids["IRExportHTML"], ".html"),
        (output_ids["IRExportPackage"], ".scene.zip"),
    ]:
        path = record["outputs"][node]["ir_files"][0]
        if os.environ.get("IR_CONTAINER") == "local":
            import shutil

            shutil.copyfile(path, target / (name + suffix))
        else:
            subprocess.run(
                [
                    "docker",
                    "cp",
                    f"{os.environ.get('IR_CONTAINER', 'comfyui-test-cu130-megapak-pt211')}:{path}",
                    str(target / (name + suffix)),
                ],
                check=True,
                capture_output=True,
            )

    (target / (name + ".history.json")).write_text(
        json.dumps(record, ensure_ascii=False, indent=2)
    )
    assert "ir_scene" in record["outputs"][output_ids["IRPreviewScene"]]


def test_shared_sequence_production_record():
    target = ROOT / ".local/acceptance"

    def manifest(name):
        record = json.loads((target / (name + ".history.json")).read_text())
        return next(
            o["ir_scene"][0] for o in record["outputs"].values() if "ir_scene" in o
        )

    angle = manifest("06_motion_lenticular")
    time_scene = manifest("07_animated_card")
    a = next(l for l in angle["layers"] if l["source"]["type"] == "sequence")
    b = next(l for l in time_scene["layers"] if l["source"]["type"] == "sequence")
    assert a["source"] == b["source"] and len(a["source"]["frames"]) == 16
    assert (
        a["behaviors"][-1]["type"] == "lenticular"
        and b["behaviors"][-1]["type"] == "animation"
    )
    wallpaper = manifest("09_live_wallpaper_scene")
    assert wallpaper["canvas"]["width"] / wallpaper["canvas"]["height"] == 9 / 16


def test_actual_load_image_without_alpha_default_mask():
    from io import BytesIO
    from PIL import Image

    api = {
        "1": {
            "class_type": "LoadImage",
            "inputs": {"image": "interactive-render/rgb-test.jpg"},
        },
        "2": {
            "class_type": "IRImageLayer",
            "inputs": {
                "image": ["1", 0],
                "mask": ["1", 1],
                "layer_id": "rgb",
                "mask_mode": "inverted_alpha",
            },
        },
        "3": {"class_type": "IRMergeLayers", "inputs": {"layer": ["2", 0]}},
        "4": {
            "class_type": "IRCreateScene",
            "inputs": {
                "layers": ["3", 0],
                "name": "RGB default mask",
                "width": 8,
                "height": 6,
                "background": "#00000000",
            },
        },
        "5": {"class_type": "IRPreviewScene", "inputs": {"scene": ["4", 0]}},
    }
    answer = request("/prompt", {"prompt": api, "client_id": "ir-rgb-mask-acceptance"})
    end = time.monotonic() + 30
    history = {}
    while time.monotonic() < end:
        history = request("/history/" + answer["prompt_id"])
        if history:
            break
        time.sleep(0.2)
    assert history
    record = history[answer["prompt_id"]]
    assert record["status"]["status_str"] == "success", record["status"]
    out = record["outputs"]["5"]
    path = out["ir_scene"][0]["layers"][0]["source"]["path"]
    url = out["ir_assets"][0][path]
    with urlopen(URL + url, timeout=10) as response:
        image = Image.open(BytesIO(response.read())).convert("RGBA")
    assert image.size == (8, 6) and image.getchannel("A").getextrema() == (255, 255)
