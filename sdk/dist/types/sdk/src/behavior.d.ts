import type { Layer, RenderInput, SceneManifest } from "./types";
/** Continuous, clamped sequence position. Transition policy is applied separately. */
export declare function mapAngleToFrame(angle: number, minAngle: number, maxAngle: number, frameCount: number): {
    currentFrame: number;
    nextFrame: number;
    progress: number;
};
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
