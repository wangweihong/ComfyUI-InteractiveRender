"""Produce a local installable archive, including prebuilt frontends; no publishing."""

from pathlib import Path
import json, zipfile

root = Path(__file__).resolve().parents[1]
version = json.loads((root / "package.json").read_text())["version"]
dest = root / ".local/releases"
dest.mkdir(parents=True, exist_ok=True)
items = [
    "__init__.py",
    "requirements.txt",
    "pyproject.toml",
    "README.md",
    "LICENSE",
    "THIRD_PARTY_NOTICES.md",
    "AGENTS.md",
    "nodes",
    "scene",
    "spec",
    "exporters",
    "web",
    "sdk",
    "frontend",
    "examples",
    "presets",
    "docs",
    "scripts",
    "tests",
    "third_party",
    "package.json",
    "package-lock.json",
    "tsconfig.json",
    "vitest.config.ts",
    "playwright.config.ts",
]
archive = dest / f"ComfyUI-InteractiveRender-{version}.zip"
with zipfile.ZipFile(archive, "w", zipfile.ZIP_DEFLATED) as z:
    for item in items:
        base = root / item
        for path in [base] if base.is_file() else sorted(base.rglob("*")):
            if not path.is_file() or any(
                part in ("node_modules", "__pycache__", ".pytest_cache", ".local")
                for part in path.relative_to(root).parts
            ):
                continue
            z.write(
                path, "ComfyUI-InteractiveRender/" + path.relative_to(root).as_posix()
            )
print(archive)
