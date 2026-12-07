# Scene Spec 1.0

JSON Schema is authoritative for fields/ranges. version must be "1.0"; unknown fields, effects and sources are errors. Ordered layers composite back to front; IDs are unique, opaque identifiers. Origin is top-left, X right, Y down. Position uses logical pixels, anchor [0,1], rotation clockwise degrees, scale relative to native image dimensions. Default position = scene center, anchor = [.5,.5], scale = [1,1], rotation = 0, opacity = 1.

Assets are relative package-root paths restricted to assets/ and PNG/JPEG/WebP. No URLs, absolute paths, traversal, scripts or shaders. Missing assets are errors. Image bytes are straight-alpha sRGB. GPU uploads preserve straight alpha, shader converts RGB using the piecewise IEC sRGB transfer function, composites linear premultiplied values, and final output re-encodes sRGB with premultiplied alpha for browser composition. Transparent texels must have suitable edge RGB; interpolation of contaminated matte colors can cause fringes.

P0 intermediate targets are RGBA8 linear (quantization limitation); P1 HDR requires explicit capability verification. Parallax adds sin(yaw/pitch in degrees) × strength × canvas dimension to position. Multiple offsets sum in array order. Input time unit is seconds. Pixel ratio only changes raster resolution, not logical coordinates.

Package: manifest.json plus referenced assets/. No workflow, Python objects, tensors or WebGL handles. Workflows are separate production records. SDK accepts a host-supplied AssetResolver, never takes ownership of pointer/sensor input. Offline HTML embeds bytes and a resolver, no fetch required.

P1: 图层 effects 支持 holographic / contourGlow，intensity [0,3]，每种效果至多一次。material 支持 holographicMask / emissionMask，覆盖率为采样 r×a，作用在本层坐标及 Alpha 内。Blend 使用线性颜色的 premultiplied source-over 广义混合：normal、add、multiply、screen。层顺序同样决定材质及发光遮挡。

postEffects 支持单个 bloom，先在完整图层合成后提取 RGB > 1 的亮区，半分辨率两次 9-tap Gaussian blur，再合成一次。HDR 使用 RGBA16F + EXT_color_buffer_float，缺失则明确报错；没有静默 LDR 降级。当前显示映射为线性夹取到 [0,1] 后编码 sRGB，不宣称与原 Holo Card RGBM/多尺度映射逐像素一致。

presentation 是宿主可选展示元数据：card/cornerRadius/maxRotation/back。圆角/3D 倾斜与正反面隔离由共享宿主处理，Renderer 无卡片或特定图层 ID 分支。直接使用 Renderer 的宿主可自行实现 presentation。

Sequence source: `{ "type": "sequence", "frames": ["assets/f-0.png", "assets/f-1.png"] }`，1–256 帧且尺寸一致。`animation` 使用 fps 与 loop（默认 true），time 以秒驱动，非循环时钳到尾帧。`lenticular` 使用 axis（yaw/pitch）、严格递增的 angleRange 与 transition；flip 选择最近帧，crossfade/stripe 在相邻帧边界附近用 widthDegrees（默认 6）定义过渡区，stripe 的 lensDensity（默认 120）为图层宽度上的条纹数量。角度范围外钳制到端点。

一个图层最多有一个帧驱动器。parallax 可以叠加；frameIndex 不允许竞争。material.emissionFrames / holographicFrames 与 source.frames 数量、尺寸一致并同步取帧；标量 mask 应用于全部帧。图层源及辅助帧完整预加载，默认纹理预算 256 MiB，超限报错；当前无流式纹理缓存。切换会先准备新资源再释放旧资源，瞬时分配可能高于单场景预算。
