import json
from pathlib import Path
from jsonschema import Draft7Validator

SCHEMA = json.loads(
    (Path(__file__).resolve().parents[1] / "spec/scene.schema.json").read_text()
)
VALIDATOR = Draft7Validator(SCHEMA)


def validate_scene(manifest):
    json.dumps(manifest, allow_nan=False)
    errors = list(VALIDATOR.iter_errors(manifest))
    if errors:
        raise ValueError(
            "Invalid scene: "
            + "; ".join(f"{list(e.path)}: {e.message}" for e in errors)
        )
    ids = [layer["id"] for layer in manifest["layers"]]
    if len(ids) != len(set(ids)):
        raise ValueError("Duplicate layer id")
    for layer in manifest["layers"]:
        effects = [e["type"] for e in layer.get("effects", [])]
        if len(effects) != len(set(effects)):
            raise ValueError("Duplicate effect")
        if "shadow" in effects and len(effects) != 1:
            raise ValueError("Shadow requires a dedicated layer")
        drivers = [b for b in layer.get("behaviors", []) if b["type"] != "parallax"]
        if len(drivers) > 1:
            raise ValueError("Only one frame driver per layer")
        if drivers and layer["source"]["type"] != "sequence":
            raise ValueError("Frame driver requires sequence")
        for b in drivers:
            if b["type"] == "lenticular" and b["angleRange"][0] >= b["angleRange"][1]:
                raise ValueError("Invalid angleRange")
        for key in ("emissionFrames", "holographicFrames"):
            frames = layer.get("material", {}).get(key)
            if frames and (
                layer["source"]["type"] != "sequence"
                or len(frames) != len(layer["source"]["frames"])
            ):
                raise ValueError("Auxiliary frame count mismatch")
    return manifest
