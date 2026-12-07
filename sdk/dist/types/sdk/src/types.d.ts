export interface RenderInput {
    yaw: number;
    pitch: number;
    time: number;
    pointer?: {
        x: number;
        y: number;
    };
}
export type AssetResolver = (path: string) => Promise<Blob>;
export interface Transform {
    position?: [number, number];
    anchor?: [number, number];
    scale?: [number, number];
    rotation?: number;
    /** Depth in logical canvas pixels; positive is toward the camera. */
    z?: number;
}
export interface Parallax {
    type: "parallax";
    strength: number;
}
export type Source = {
    type: "image";
    path: string;
} | {
    type: "sequence";
    frames: string[];
};
export type Behavior = Parallax | {
    type: "lenticular";
    axis: "yaw" | "pitch";
    angleRange: [number, number];
    transition: {
        type: "flip" | "crossfade" | "stripe";
        widthDegrees?: number;
        lensDensity?: number;
    };
} | {
    type: "animation";
    fps: number;
    loop?: boolean;
};
export type LayerEffect = {
    type: "holographic";
    intensity: number;
    foil?: number;
    glitter?: number;
    stars?: number;
    glare?: number;
} | {
    type: "contourGlow";
    intensity: number;
} | {
    type: "shadow";
    intensity: number;
    softness?: number;
};
export type MaskChannel = "coverage" | "alpha" | "luminance";
export interface Layer {
    id: string;
    source: Source;
    transform?: Transform;
    /** Extend edge texels beyond the source rectangle, for covered back plates. */
    overflow?: "transparent" | "clamp";
    /** False allows a foreground plane to extend beyond the scene aperture. */
    clipToCard?: boolean;
    opacity?: number;
    blendMode?: "normal" | "add" | "multiply" | "screen";
    behaviors?: Behavior[];
    material?: {
        holographicMask?: string;
        emissionMask?: string;
        emissionFrames?: string[];
        holographicFrames?: string[];
        holographicChannel?: MaskChannel;
        emissionChannel?: MaskChannel;
    };
    effects?: LayerEffect[];
}
export interface SceneManifest {
    version: "1.0";
    name: string;
    canvas: {
        width: number;
        height: number;
        background?: string;
    };
    layers: Layer[];
    camera?: {
        type: "perspective";
        distance?: number;
        framing?: number;
    };
    /** Alpha aperture at the canvas plane; relative portable asset path. */
    clipMask?: string;
    postEffects?: {
        type: "bloom";
        intensity: number;
    }[];
    presentation?: {
        type: "card";
        cornerRadius?: number;
        maxRotation?: number;
        back?: string;
    };
}
export interface RendererOptions {
    canvas: HTMLCanvasElement;
    pixelRatio?: number;
    maxTextureBytes?: number;
}
export interface Renderer {
    loadScene(manifest: SceneManifest, resolve: AssetResolver): Promise<void>;
    setInput(input: Partial<RenderInput>): void;
    resize(width: number, height: number): void;
    render(): void;
    dispose(): void;
}
