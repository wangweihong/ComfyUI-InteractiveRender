from dataclasses import dataclass
from pathlib import Path
from copy import deepcopy


@dataclass(frozen=True)
class LayerData:
    layer: dict
    assets: dict[str, Path]

    def copy(self):
        return LayerData(deepcopy(self.layer), dict(self.assets))


@dataclass(frozen=True)
class LayersData:
    layers: tuple[LayerData, ...]


@dataclass(frozen=True)
class SceneData:
    manifest: dict
    assets: dict[str, Path]

    def copy(self):
        return SceneData(deepcopy(self.manifest), dict(self.assets))
