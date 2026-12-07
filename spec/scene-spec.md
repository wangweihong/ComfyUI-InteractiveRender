# Scene Spec 1.0

JSON Schema is authoritative for fields/ranges. version must be "1.0"; unknown fields, effects and sources are errors. Ordered layers composite back to front; IDs are unique, opaque identifiers. Origin is top-left, X right, Y down. Position uses logical pixels, anchor [0,1], rotation clockwise degrees, scale relative to native image dimensions. Default position = scene center, anchor = [.5,.5], scale = [1,1], rotation = 0, opacity = 1.

Assets are relative package-root paths restricted to assets/ and PNG/JPEG/WebP. No URLs, absolute paths, traversal, scripts or shaders. Missing assets are errors. Image bytes are straight-alpha sRGB. GPU uploads preserve straight alpha, shader converts RGB using the piecewise IEC sRGB transfer function, composites linear premultiplied values, and final output re-encodes sRGB with premultiplied alpha for browser composition. Transparent texels must have suitable edge RGB; interpolation of contaminated matte colors can cause fringes.

Ordinary intermediate targets are SRGB8_ALPHA8: fragment operations remain linear-premultiplied, attachment encoding and texture decoding retain low-light sRGB precision. P1 HDR requires explicit capability verification. Parallax adds sin(yaw/pitch in degrees) × strength × canvas dimension to position. Multiple offsets sum in array order. Input time unit is seconds. Pixel ratio only changes raster resolution, not logical coordinates.

P4.5 optional geometry fields preserve the existing 2D default: `camera:{type:"perspective",distance:6,framing:1.12}` adds one shared perspective camera, with distance in half-canvas-width units and framing as the canvas fit margin. `transform.z` is signed depth in logical canvas pixels; positive moves toward the camera, never changes layer order. In this mode yaw rotates Y and pitch rotates -X, both geometry and optical view vectors derive from the same camera convention. `clipMask` is an optional relative asset whose Alpha defines the canvas-plane aperture (including the back); without one the canvas rectangle/cornerRadius supplies the boundary. `overflow:"clamp"` extends edge texels beyond a source rectangle for a covered background, preserving its original composition. It does not zoom or blur the source. Default `overflow:"transparent"` keeps normal layer bounds. `clipToCard:false` explicitly permits a foreground plane to break beyond the aperture, while ordinary planes stay clipped. All fields are portable JSON; existing 2D manifests retain their behavior.

Package: manifest.json plus referenced assets/. No workflow, Python objects, tensors or WebGL handles. Workflows are separate production records. SDK accepts a host-supplied AssetResolver, never takes ownership of pointer/sensor input. Offline HTML embeds bytes and a resolver, no fetch required.

P1: 图层 effects 支持 holographic / contourGlow，intensity [0,3]，每种效果至多一次。material 支持 holographicMask / emissionMask，覆盖率为采样 r×a，作用在本层坐标及 Alpha 内。Blend 使用线性颜色的 premultiplied source-over 广义混合：normal、add、multiply、screen。层顺序同样决定材质及发光遮挡。

P4.5 holographic 可选光学参数：`foil` 默认 1、`glitter` 默认 .12、`stars` 默认 .65、`glare` 默认 .12，范围均为 [0,3]；总强度仍由 intensity 控制，0 关闭整个效果。这些默认系数来自冻结上游的完整公式；本地主要参考不含星芒，匹配其默认效果时显式设 stars=0。光谱相位与反射光带分别计算；微颗粒和稀疏十字星芒使用固定 UV 网格及视角光带包络，高光使用原版第五次幂衰减。图层只有明确配置该效果才会参与光学计算；材质 mask 限制所有光学分量，已有 Alpha/堆叠保持有效。

postEffects 支持单个 bloom。HDR 使用两个独立 RGBA16F MRT 附件保存线性基础颜色与发光/可见轮廓覆盖率；发光不混入基础颜色，也不把普通叠加亮色误当作发光。一次场景后处理从可见发光提取 RGB > 1，执行 half-resolution Near Bloom（1.2/1.2 texel）和 quarter-resolution Wide Bloom（5/2.5 source texel），均为原版 9-tap Gaussian；权重 .55/.8，最终映射为 `1-(1-baseLinear)*exp(-(emission*.38+bloom*.85))`。Bloom受可见轮廓覆盖率约束，不以增加 Alpha 制造光晕。RGBA16F 是经过运行验证的 RGBM 等效 HDR 表示，保留 >1 值；积极启用的 HDR/Bloom 要求 EXT_color_buffer_float，缺失明确失败，没有静默降级。所有效果为 0 时保留普通图像附件与精确保真，不要求浮点扩展。

presentation 是可选展示元数据：card/cornerRadius/maxRotation/back。旧 2D 场景的 CSS 倾斜/翻面由共享宿主处理。指定 camera 时，SDK 统一投影图层、Alpha aperture 和背面，宿主不再重复 CSS 投影。Renderer 仍无人物/背景/边框等图层 ID 分支。

Sequence source: `{ "type": "sequence", "frames": ["assets/f-0.png", "assets/f-1.png"] }`，1–256 帧且尺寸一致。`animation` 使用 fps 与 loop（默认 true），time 以秒驱动，非循环时钳到尾帧。`lenticular` 使用 axis（yaw/pitch）、严格递增的 angleRange 与 transition；flip 选择最近帧，crossfade/stripe 在相邻帧边界附近用 widthDegrees（默认 6）定义过渡区，stripe 的 lensDensity（默认 120）为图层宽度上的条纹数量。角度范围外钳制到端点。

一个图层最多有一个帧驱动器。parallax 可以叠加；frameIndex 不允许竞争。material.emissionFrames / holographicFrames 与 source.frames 数量、尺寸一致并同步取帧；标量 mask 应用于全部帧。图层源及辅助帧完整预加载，默认纹理预算 256 MiB，超限报错；当前无流式纹理缓存。切换会先准备新资源再释放旧资源，瞬时分配可能高于单场景预算。
