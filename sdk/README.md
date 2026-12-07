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
