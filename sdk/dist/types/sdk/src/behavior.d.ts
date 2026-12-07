import type { Layer, RenderInput, SceneManifest } from "./types";
export declare function evaluateLayer(l: Layer, m: SceneManifest, input: RenderInput): {
    x: number;
    y: number;
    anchor: [number, number];
    scale: [number, number];
    rotation: number;
    opacity: number;
    frameIndex: number;
    nextFrame: number;
    mix: number;
    stripeDensity: number;
};
