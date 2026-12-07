import type { SceneManifest } from "./types";
export declare function validateScene(value: unknown): asserts value is SceneManifest;
export declare function assetPaths(m: SceneManifest): string[];
