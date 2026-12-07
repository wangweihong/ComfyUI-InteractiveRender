import validate from "./generated-validator";
import type { SceneManifest, Layer } from "./types";
export function validateScene(value: unknown): asserts value is SceneManifest {
  if (!validate(value))
    throw Error("Invalid scene: " + JSON.stringify(validate.errors));
  const m = value as unknown as SceneManifest;
  const ids = new Set<string>();
  for (const l of m.layers) {
    if (ids.has(l.id)) throw Error("Duplicate layer id: " + l.id);
    ids.add(l.id);
    const effects = (l.effects ?? []).map((e) => e.type);
    if (new Set(effects).size !== effects.length)
      throw Error("Duplicate effect: " + l.id);
    if (effects.includes("shadow") && effects.length !== 1)
      throw Error("Shadow requires a dedicated layer");
    const drivers = (l.behaviors ?? []).filter((b) => b.type !== "parallax");
    if (drivers.length > 1)
      throw Error("Only one frame driver per layer: " + l.id);
    if (drivers.length && l.source.type !== "sequence")
      throw Error("Frame driver requires sequence");
    for (const b of drivers)
      if (b.type === "lenticular" && b.angleRange[0] >= b.angleRange[1])
        throw Error("Invalid angleRange");
    for (const paths of [
      l.material?.emissionFrames,
      l.material?.holographicFrames,
    ])
      if (
        paths &&
        (l.source.type !== "sequence" ||
          paths.length !== l.source.frames.length)
      )
        throw Error("Auxiliary frame count mismatch");
  }
}
export function assetPaths(m: SceneManifest): string[] {
  return [
    ...new Set([
      ...m.layers.flatMap((l) => [
        ...(l.source.type === "image" ? [l.source.path] : l.source.frames),
        ...materialPaths(l.material),
      ]),
      ...(m.presentation?.back ? [m.presentation.back] : []),
      ...(m.clipMask ? [m.clipMask] : []),
    ]),
  ];
}

export function materialPaths(material: Layer["material"]): string[] {
  return [
    material?.holographicMask,
    material?.emissionMask,
    ...(material?.holographicFrames ?? []),
    ...(material?.emissionFrames ?? []),
  ].filter((path): path is string => path !== undefined);
}
