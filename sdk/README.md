# interactive-render

A browser TypeScript/WebGL2 layered renderer. No ComfyUI or Python runtime dependency.

```ts
import { createRenderer } from 'interactive-render';
const renderer = createRenderer({ canvas, pixelRatio: devicePixelRatio });
await renderer.loadScene(manifest, async path => {
  const response = await fetch(path);
  if (!response.ok) throw Error(`Asset failed: ${path}`);
  return response.blob();
});
renderer.resize(320, 480);
renderer.setInput({ yaw: 15, pitch: 0, time: 0 });
renderer.render();
// On host unmount:
renderer.dispose();
```

Asset paths are portable relative paths; hosts supply Blob resolvers. Built-in image/sequence sources, ordered linear premultiplied composition, transforms, parallax, angle/time frame selection, holographic/contour materials and optional scene Bloom. HDR needs EXT_color_buffer_float. Default texture budget is 256 MiB; sequences preload all frames and fail clearly when over budget. Hosts own input listeners and render scheduling.

The ES module and declarations are prebuilt in dist; global IIFE is available at interactive-render/global. Source checkout build: from sdk, `npm run build` uses the monorepo Scene Spec and generic build tools, without loading ComfyUI. MIT; embedded shader attribution retains the original Holo Card license.


Optional perspective scenes use `camera:{type:"perspective",distance:6,framing:1.12}`, logical-pixel `transform.z`, alpha `clipMask`, per-layer `overflow` and `clipToCard`. Layers retain explicit composition order regardless of depth. The SDK renders the real back in camera mode; hosts must avoid a second CSS rotation. Default 2D scenes remain available.

Holographic material controls include foil/glitter/stars/glare. Mask channels explicitly select coverage (red×alpha), alpha, or luminance×alpha; each sequence mask becomes scalar coverage before interpolation. A dedicated `shadow` layer uses its source Alpha and optional softness; it cannot combine with other effects on the same layer. HDR stores base and emission separately and uses near/wide Bloom.

`mapAngleToFrame(angle,min,max,count)` returns continuous clamped currentFrame/nextFrame/progress, including one-frame sequences. Crossfade/stripe width is bounded by adjacent frame spacing. Stripe coverage is filtered in card-surface coordinates and shared across transformed layers. Frame sources and masks fully preload; callers needing native16-frame art + masks can explicitly set maxTextureBytes:512*1024*1024. No paging is claimed.

`BUILD_ID` and canvas.dataset.irBuild identify the deterministic production-source build shared by all hosts. Static input scheduling/permissions are host responsibilities; built-in shared host stops RAF after settling. Real mobile sensors and physical-GPU performance are not certified by software browser tests.

The local P4.5 report separately measures an NVIDIA RTX5090D / Chromium159 hardware profile, with synchronous pixel readback. That limited measurement does not certify other GPUs, phones or end-to-end interaction FPS. SwiftShader has substantial overhead for the complete sRGB/HDR/shadow pipeline; see docs/render-quality-progress.md for both profiles.
