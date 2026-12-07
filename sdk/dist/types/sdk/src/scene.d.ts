import type { SceneManifest, Layer } from "./types";
export declare function validateScene(value: unknown): asserts value is SceneManifest;
export declare function assetPaths(m: SceneManifest): string[];
export declare function materialPaths(material: Layer["material"]): string[];
