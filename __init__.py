from .nodes.layer import IRImageLayer, IRMergeLayers
from .nodes.transform import IRLayerTransform, IRLayerOpacity
from .nodes.effects import (
    IRLayerParallax,
    IRLayerHolographic,
    IRLayerContourGlow,
    IRLayerBlend,
    IRSceneBloom,
    IRCardPresentation,
)
from .nodes.scene import IRCreateScene
from .nodes.sequence import (
    IRSequenceLayer,
    IRLayerLenticular,
    IRLayerAnimation,
    IRSequenceMaterialMasks,
)
from .nodes.preview import IRPreviewScene
from .nodes.export import IRExportHTML, IRExportPackage

CLASSES = [
    IRSequenceLayer,
    IRLayerLenticular,
    IRLayerAnimation,
    IRSequenceMaterialMasks,
    IRLayerHolographic,
    IRLayerContourGlow,
    IRLayerBlend,
    IRSceneBloom,
    IRCardPresentation,
    IRImageLayer,
    IRMergeLayers,
    IRLayerTransform,
    IRLayerOpacity,
    IRLayerParallax,
    IRCreateScene,
    IRPreviewScene,
    IRExportHTML,
    IRExportPackage,
]
NODE_CLASS_MAPPINGS = {c.__name__: c for c in CLASSES}
NODE_DISPLAY_NAME_MAPPINGS = {
    c.__name__: "IR "
    + "".join((" " + ch if ch.isupper() else ch) for ch in c.__name__[2:]).strip()
    for c in CLASSES
}
WEB_DIRECTORY = "./web/comfyui"
__all__ = ["NODE_CLASS_MAPPINGS", "NODE_DISPLAY_NAME_MAPPINGS", "WEB_DIRECTORY"]
