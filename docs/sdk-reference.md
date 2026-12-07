# SDK API

`import {createRenderer, validateScene, assetPaths} from 'interactive-render'`。包导出类型 SceneManifest、Layer、RenderInput、AssetResolver、RendererOptions、Renderer。

- `createRenderer({canvas,pixelRatio=1,maxTextureBytes=268435456})`：要求 WebGL2；不注册鼠标/传感器监听。
- `await renderer.loadScene(manifest, async path => blob)`：验证 JSON、解码图片、创建纹理；失败保留旧场景，清理新资源。并发请求最新一次生效，旧请求失败。调用方必须捕获拒绝。
- `setInput({yaw,pitch,time,pointer?})`：角度为 degree，time 为秒；仅修改输入，之后调用 render。
- `resize(cssWidth,cssHeight)`：按 pixelRatio 设置分辨率；不改变场景逻辑坐标。预算/最大纹理尺寸超限报错。
- `render()`：同步绘制；没有场景、上下文丢失、已释放时抛错。
- `dispose()`：幂等，释放纹理、Framebuffer、Program、Shader、VAO；异步加载完成时也会检测释放状态。

宿主 `mountScene(container,manifest,resolver)` 负责 Canvas、指针/键盘、ResizeObserver 与生命周期，返回 `{renderer,canvas,dispose}`。ComfyUI 和 HTML 都使用此宿主。删除节点/卸载宿主时必须 dispose。WebGL context lost 后需重建；当前无自动恢复。

独立开发：`cd sdk && npm run build`，产物 ES module、IIFE 和声明文件均在 sdk/dist；不依赖 ComfyUI 或 Python。发布需携带 MIT 与上游许可。

`SceneManifest` 同时描述 image / sequence；内置 Behavior 为 parallax、lenticular、animation。辅助遮罩帧与同一 frameIndex/过渡系数同步。Shader 使用白名单材质效果，没有远程 JavaScript 或任意 Shader 入口。HDR 光效显式要求浮点颜色附件扩展。静态场景按输入/尺寸变化绘制；含 animation 的共享宿主通过 RAF 传入单调递增的秒数，页面隐藏时暂停绘制。

SDK 独立检查已实际执行：在 sdk 目录运行 npm run build 与 npm test，后者 8 项纯 TypeScript 测试不加载 Python/ComfyUI；仓库级测试另外检验 Python/TypeScript Schema 一致性。预构建类型入口在 sdk/dist/types/sdk/src/index.d.ts。

web/viewer/index.html 为自包含 ZIP Viewer，支持 file:// + 文件选择器，整个过程不发起 HTTP 请求。ComfyUI 只自动加载 web/comfyui/preview.js；导出器的 web/lib/host.global.js 与 Viewer 单独构建，不随扩展入口自动执行。

P4.5 的可选透视场景见 `spec/scene-spec.md`：`camera` 使用统一相机，`transform.z` 为画布像素深度，`clipMask` 为相对路径 Alpha aperture，`overflow:"clamp"` 为背景边缘延伸，`clipToCard:false` 允许前景突破边界。没有 camera 的既有场景保持原 2D 行为。指定 camera 后由 SDK 绘制相机投影与背面；共享宿主不会再施加第二次 CSS 投影。
