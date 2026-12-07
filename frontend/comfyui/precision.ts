// Keep calibrated values within this plugin. ComfyUI 1.58's FLOAT factory
// treats round:false as a request for its global rounding default; changing
// the user's global setting would affect unrelated workflows.
export const precisionNodeTypes = new Set([
  "IRLayerTransform",
  "IRLayerOpacity",
  "IRLayerParallax",
  "IRLayerHolographic",
  "IRLayerContourGlow",
  "IRLayerBlend",
  "IRSceneBloom",
  "IRCardPresentation",
  "IRLayerLenticular",
  "IRLayerAnimation",
]);
export function preserveFloatPrecision(node: any, data: any) {
  if (!precisionNodeTypes.has(data.name)) return;
  const inputs = { ...data.input?.required, ...data.input?.optional };
  for (const widget of node.widgets ?? []) {
    const config = inputs[widget.name];
    if (config?.[0] === "FLOAT" && config[1]?.round === false) {
      widget.options = {
        ...widget.options,
        round: 0,
        precision: config[1].precision ?? 6,
      };
    }
  }
}
