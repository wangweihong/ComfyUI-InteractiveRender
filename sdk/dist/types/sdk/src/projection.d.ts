import type { RenderInput, SceneManifest } from "./types";
export declare function perspective(m: SceneManifest, input: RenderInput, viewportAspect: number): {
    matrix: Float32Array<ArrayBuffer>;
    front: boolean;
    view: [number, number];
};
export interface Plane {
    x: number;
    y: number;
    z?: number;
    rotation: number;
    anchor: readonly number[];
    scale: readonly number[];
}
/** Maps screen UV to source UV using the inverse of the projected plane. */
export declare function planeUV(matrix: ArrayLike<number>, m: SceneManifest, plane: Plane, width: number, height: number): Float32Array<ArrayBuffer> | undefined;
