import json
from pathlib import Path

root = Path(__file__).resolve().parents[1]
for count, name in [(3, "01_basic_layers"), (5, "02_parallax_scene")]:
    api = {}
    merges = []
    for i in range(count):
        n = 10 * i + 1
        api[str(n)] = {
            "class_type": "LoadImage",
            "inputs": {"image": f"interactive-render/layer-{i}.png"},
            "_meta": {"title": f"Load Image - 第{i + 1}层素材"},
        }
        api[str(n + 1)] = {
            "class_type": "IRImageLayer",
            "inputs": {
                "image": [str(n), 0],
                "mask": [str(n), 1],
                "layer_id": f"plane_{i}",
                "mask_mode": "inverted_alpha",
            },
            "_meta": {"title": f"IR Image Layer - 第{i + 1}层"},
        }
        api[str(n + 2)] = {
            "class_type": "IRLayerParallax",
            "inputs": {
                "layer": [str(n + 1), 0],
                "strength": [-0.15, -0.08, 0.04, 0.12, 0.02][i],
            },
            "_meta": {"title": "IR Layer Parallax - 独立视差"},
        }
        inputs = {"layer": [str(n + 2), 0]}
        if i:
            inputs["layers"] = [str(10 * (i - 1) + 4), 0]
        api[str(n + 3)] = {
            "class_type": "IRMergeLayers",
            "inputs": inputs,
            "_meta": {"title": "IR Merge Layers - 按顺序叠加"},
        }
    api["100"] = {
        "class_type": "IRCreateScene",
        "inputs": {
            "layers": [str(10 * (count - 1) + 4), 0],
            "name": name,
            "width": 320,
            "height": 480,
            "background": "#00000000",
        },
        "_meta": {"title": "IR Create Scene - 场景尺寸与背景"},
    }
    for id, kind in [
        ("101", "IRPreviewScene"),
        ("102", "IRExportHTML"),
        ("103", "IRExportPackage"),
    ]:
        inputs = {"scene": ["100", 0]}
        if kind != "IRPreviewScene":
            inputs["filename"] = name
        api[id] = {
            "class_type": kind,
            "inputs": inputs,
            "_meta": {
                "title": {
                    "IRPreviewScene": "IR Preview Scene - 实时交互预览",
                    "IRExportHTML": "IR Export HTML - 离线单文件",
                    "IRExportPackage": "IR Export Package - 可移植场景包",
                }[kind]
            },
        }
    (root / f"examples/workflows/{name}.api.json").write_text(
        json.dumps(api, ensure_ascii=False, indent=2)
    )


def scene_workflow(scene_name, workflow_name):
    m = json.loads((root / f"examples/scenes/{scene_name}.json").read_text())
    api = {}
    counter = 1
    prev = None

    def add(kind, inputs, title, pos):
        nonlocal counter
        key = str(counter)
        counter += 1
        api[key] = {
            "class_type": kind,
            "inputs": inputs,
            "_meta": {"title": title, "ir_pos": pos},
        }
        return key

    running_y = 0
    for i, l in enumerate(m["layers"]):
        y = running_y
        running_y += max(1, len(l["source"].get("frames", []))) * 320 + 100
        if l["source"]["type"] == "image":
            load = add(
                "LoadImage",
                {
                    "image": "interactive-render/"
                    + l["source"]["path"].split("assets/")[1]
                },
                "Load Image - 原创测试素材",
                [0, y],
            )
            current = add(
                "IRImageLayer",
                {
                    "image": [load, 0],
                    "mask": [load, 1],
                    "layer_id": l["id"],
                    "mask_mode": "inverted_alpha",
                },
                "IR Image Layer - 独立图层",
                [340, y],
            )
            col = 680
        else:
            batch = None
            for frame_index, path in enumerate(l["source"]["frames"]):
                load = add(
                    "LoadImage",
                    {"image": "interactive-render/" + path.split("assets/")[1]},
                    f"Load Image - 第{frame_index + 1}帧（共用序列）",
                    [0, y + frame_index * 320],
                )
                batch = (
                    load
                    if batch is None
                    else add(
                        "ImageBatch",
                        {"image1": [batch, 0], "image2": [load, 0]},
                        "Image Batch - 按序组合帧",
                        [340, y + frame_index * 320],
                    )
                )
            current = add(
                "IRSequenceLayer",
                {
                    "images": [batch, 0],
                    "layer_id": l["id"],
                    "mask_mode": "inverted_alpha",
                },
                "IR Sequence Layer - 同一批素材的统一来源",
                [680, y],
            )
            col = 1000
        if l.get("transform"):
            t = l["transform"]
            position = t.get(
                "position", [m["canvas"]["width"] / 2, m["canvas"]["height"] / 2]
            )
            scale = t.get("scale", [1, 1])
            anchor = t.get("anchor", [0.5, 0.5])
            current = add(
                "IRLayerTransform",
                {
                    "layer": [current, 0],
                    "x": position[0],
                    "y": position[1],
                    "scale_x": scale[0],
                    "scale_y": scale[1],
                    "rotation": t.get("rotation", 0),
                    "anchor_x": anchor[0],
                    "anchor_y": anchor[1],
                },
                "IR Layer Transform - 手机画幅填充",
                [col, y],
            )
            col += 320
        for b in l.get("behaviors", []):
            if b["type"] == "parallax":
                kind = "IRLayerParallax"
                inputs = {"layer": [current, 0], "strength": b["strength"]}
                title = "IR Layer Parallax - 图层视差"
            elif b["type"] == "lenticular":
                kind = "IRLayerLenticular"
                inputs = {
                    "layer": [current, 0],
                    "axis": b["axis"],
                    "min_angle": b["angleRange"][0],
                    "max_angle": b["angleRange"][1],
                    "transition": b["transition"]["type"],
                    "width_degrees": b["transition"].get("widthDegrees", 6),
                    "lens_density": b["transition"].get("lensDensity", 120),
                }
                title = "IR Layer Lenticular - 角度驱动统一序列"
            else:
                kind = "IRLayerAnimation"
                inputs = {
                    "layer": [current, 0],
                    "fps": b["fps"],
                    "loop": b.get("loop", True),
                }
                title = "IR Layer Animation - 时间驱动统一序列"
            current = add(kind, inputs, title, [col, y])
            col += 320
        for e in l.get("effects", []):
            inputs = {
                "layer": [current, 0],
                "intensity": e["intensity"],
                "mask_mode": "inverted_alpha",
            }
            key = "holographicMask" if e["type"] == "holographic" else "emissionMask"
            if key in l.get("material", {}):
                aux = add(
                    "LoadImage",
                    {
                        "image": "interactive-render/"
                        + l["material"][key].split("assets/")[1]
                    },
                    "Load Image - 材质区域遮罩",
                    [0, y + 220],
                )
                inputs["mask"] = [aux, 1]
            current = add(
                "IRLayerHolographic"
                if e["type"] == "holographic"
                else "IRLayerContourGlow",
                inputs,
                "IR Layer Holographic - 镭射材质"
                if e["type"] == "holographic"
                else "IR Layer Contour Glow - 独立轮廓发光",
                [col, y],
            )
            col += 320
        inputs = {"layer": [current, 0]}
        if prev:
            inputs["layers"] = [prev, 0]
        prev = add("IRMergeLayers", inputs, "IR Merge Layers - 有序合成", [1800, y])
    current = add(
        "IRCreateScene",
        {
            "layers": [prev, 0],
            "name": m["name"],
            "width": m["canvas"]["width"],
            "height": m["canvas"]["height"],
            "background": m["canvas"].get("background", "#00000000"),
        },
        "IR Create Scene - 画布与场景",
        [2140, 420],
    )
    if m.get("postEffects"):
        current = add(
            "IRSceneBloom",
            {"scene": [current, 0], "intensity": m["postEffects"][0]["intensity"]},
            "IR Scene Bloom - 全局一次后处理",
            [2480, 420],
        )
    if m.get("presentation"):
        p = m["presentation"]
        back = add(
            "LoadImage",
            {"image": "interactive-render/" + p["back"].split("assets/")[1]},
            "Load Image - 原创背面",
            [0, len(m["layers"]) * 420],
        )
        current = add(
            "IRCardPresentation",
            {
                "scene": [current, 0],
                "corner_radius": p["cornerRadius"],
                "max_rotation": p["maxRotation"],
                "back": [back, 0],
            },
            "IR Card Presentation - 圆角倾斜与翻面",
            [2820, 420],
        )
    for j, kind in enumerate(["IRPreviewScene", "IRExportHTML", "IRExportPackage"]):
        inputs = {"scene": [current, 0]}
        if kind != "IRPreviewScene":
            inputs["filename"] = workflow_name
        add(
            kind,
            inputs,
            {
                "IRPreviewScene": "IR Preview Scene - 实时交互预览",
                "IRExportHTML": "IR Export HTML - 离线 HTML",
                "IRExportPackage": "IR Export Package - 可移植 ZIP",
            }[kind],
            [3200, 100 + j * 500],
        )
    (root / f"examples/workflows/{workflow_name}.api.json").write_text(
        json.dumps(api, ensure_ascii=False, indent=2)
    )


for source, name in [
    ("holo-card", "03_holo_card"),
    ("material-holo-card", "04_material_holo_card"),
    ("character-viewer", "08_character_viewer"),
]:
    scene_workflow(source, name)

for source, name in [
    ("lenticular-card", "05_lenticular_card"),
    ("motion-lenticular", "06_motion_lenticular"),
    ("animated-card", "07_animated_card"),
    ("live-wallpaper-scene", "09_live_wallpaper_scene"),
]:
    scene_workflow(source, name)
