import json
from pathlib import Path

root = Path(__file__).resolve().parents[1]


def obj(props, required=()):
    return {
        "type": "object",
        "properties": props,
        "required": list(required),
        "additionalProperties": False,
    }


def num(lo=None, hi=None):
    return {
        "type": "number",
        **({"minimum": lo} if lo is not None else {}),
        **({"maximum": hi} if hi is not None else {}),
    }


def pair(item):
    return {"type": "array", "items": item, "minItems": 2, "maxItems": 2}


path = {
    "type": "string",
    "pattern": r"^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\.(png|webp|jpg|jpeg)$",
    "maxLength": 240,
}
layer = obj(
    {
        "id": {"type": "string", "pattern": "^[A-Za-z0-9_-]+$", "maxLength": 80},
        "source": obj({"type": {"const": "image"}, "path": path}, ["type", "path"]),
        "transform": obj(
            {
                "position": pair(num(-1e6, 1e6)),
                "anchor": pair(num(0, 1)),
                "scale": pair(num(0.001, 100)),
                "rotation": num(-36000, 36000),
            }
        ),
        "opacity": num(0, 1),
        "blendMode": {"enum": ["normal"]},
        "behaviors": {
            "type": "array",
            "maxItems": 16,
            "items": obj(
                {"type": {"const": "parallax"}, "strength": num(-3, 3)},
                ["type", "strength"],
            ),
        },
    },
    ["id", "source"],
)
schema = {
    "$schema": "http://json-schema.org/draft-07/schema#",
    "title": "Interactive Render Scene 1.0",
    **obj(
        {
            "version": {"const": "1.0"},
            "name": {"type": "string", "maxLength": 200},
            "canvas": obj(
                {
                    "width": {"type": "integer", "minimum": 1, "maximum": 8192},
                    "height": {"type": "integer", "minimum": 1, "maximum": 8192},
                    "background": {
                        "type": "string",
                        "pattern": "^#[0-9a-fA-F]{6}([0-9a-fA-F]{2})?$",
                    },
                },
                ["width", "height"],
            ),
            "layers": {
                "type": "array",
                "minItems": 1,
                "maxItems": 256,
                "items": {"$ref": "#/$defs/layer"},
            },
        },
        ["version", "name", "canvas", "layers"],
    ),
    "$defs": {"layer": layer},
}
# P1 optical materials and presentation; built-in effects only.
layer["properties"]["blendMode"] = {"enum": ["normal", "add", "multiply", "screen"]}
layer["properties"]["material"] = obj({"holographicMask": path, "emissionMask": path})
for key in ("holographicChannel", "emissionChannel"):
    layer["properties"]["material"]["properties"][key] = {"enum": ["coverage", "alpha", "luminance"]}
layer["properties"]["effects"] = {
    "type": "array",
    "maxItems": 2,
    "items": {
        "oneOf": [
            obj(
                {"type": {"const": "holographic"}, "intensity": num(0, 3),
                 "foil": num(0, 3), "glitter": num(0, 3), "stars": num(0, 3), "glare": num(0, 3)},
                ["type", "intensity"],
            ),
            obj(
                {"type": {"const": "contourGlow"}, "intensity": num(0, 3)},
                ["type", "intensity"],
            ),
            obj({"type":{"const":"shadow"},"intensity":num(0,1),"softness":num(0,128)},["type","intensity"]),
        ]
    },
}
schema["properties"]["postEffects"] = {
    "type": "array",
    "maxItems": 1,
    "items": obj(
        {"type": {"const": "bloom"}, "intensity": num(0, 3)}, ["type", "intensity"]
    ),
}
schema["properties"]["presentation"] = obj(
    {
        "type": {"const": "card"},
        "cornerRadius": num(0, 4096),
        "maxRotation": num(0, 60),
        "back": path,
    },
    ["type"],
)
# P1 shared frame source and independent frame drivers.
image_source = layer["properties"]["source"]
layer["properties"]["source"] = {
    "oneOf": [
        image_source,
        obj(
            {
                "type": {"const": "sequence"},
                "frames": {
                    "type": "array",
                    "items": path,
                    "minItems": 1,
                    "maxItems": 256,
                },
            },
            ["type", "frames"],
        ),
    ]
}
parallax = layer["properties"]["behaviors"]["items"]
transition = obj(
    {
        "type": {"enum": ["flip", "crossfade", "stripe"]},
        "widthDegrees": num(0.01, 180),
        "lensDensity": num(1, 1000),
    },
    ["type"],
)
lenticular = obj(
    {
        "type": {"const": "lenticular"},
        "axis": {"enum": ["yaw", "pitch"]},
        "angleRange": pair(num(-180, 180)),
        "transition": transition,
    },
    ["type", "axis", "angleRange", "transition"],
)
animation = obj(
    {"type": {"const": "animation"}, "fps": num(0.1, 120), "loop": {"type": "boolean"}},
    ["type", "fps"],
)
layer["properties"]["behaviors"]["items"] = {"oneOf": [parallax, lenticular, animation]}
for key in ["emissionFrames", "holographicFrames"]:
    layer["properties"]["material"]["properties"][key] = {
        "type": "array",
        "items": path,
        "minItems": 1,
        "maxItems": 256,
    }
# P4.5 optional generic camera/plane geometry. Existing 2D manifests stay valid.
schema["properties"]["clipMask"] = path
schema["properties"]["camera"] = obj({
    "type": {"const": "perspective"},
    "distance": num(2, 100),
    "framing": num(1, 3),
}, ["type"])
layer["properties"]["transform"]["properties"]["z"] = num(-32768, 32768)
layer["properties"]["overflow"] = {"enum": ["transparent", "clamp"]}
layer["properties"]["clipToCard"] = {"type": "boolean"}
(root / "spec/scene.schema.json").write_text(json.dumps(schema, indent=2) + "\n")
(root / "spec/layer.schema.json").write_text(
    json.dumps({"$schema": schema["$schema"], **layer}, indent=2) + "\n"
)
