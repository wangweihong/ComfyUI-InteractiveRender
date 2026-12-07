# Architecture

总体设计原则与后续扩展方向见 [分层交互渲染引擎设计](设计文档/分层交互渲染引擎.md)。该文档区分现有能力与设计提案，不变更当前 Scene 1.0 协议或开发阶段。

Scene Spec 是公共边界。Python 节点、Exporter、TypeScript SDK 只依赖其内容规范；SDK 不导入 ComfyUI。ComfyUI Preview 和 HTML/ZIP Viewer 使用同一个 renderer 与共享 mountScene 宿主。

- sdk/src/scene.ts：构建时预编译的 JSON Schema + 唯一 ID/驱动器/辅助帧语义校验；无浏览器 eval。
- sdk/src/behavior.ts：输入 yaw/pitch/time → 图层位置与帧索引；按固定数组顺序计算，无节点执行历史。
- sdk/src/renderer.ts：事务式纹理加载、任意图层全屏合成、双缓冲、资源预算、场景级后处理及释放。
- sdk/src/shaders.ts：GLSL ES 3.00；先在线性预乘空间插值，统一混合。静态无光效路径跳过光学计算。
- frontend/viewer/mount.ts：宿主负责 pointer/touch、键盘、权限、时间调度、ResizeObserver、CSS 卡片 presentation 和清理；不是 SDK 强制输入方式。
- scene/、nodes/：小型描述对象采用分支复制；图像只在入口转成哈希文件引用。
- exporters/：安全 JSON/HTML、离线字节 Resolver、只含实际引用资源的 ZIP。

普通图像场景使用 SRGB8_ALPHA8 中间缓冲：Shader 在线性预乘空间合成，附件写入编码、采样自动解码，避免低亮度线性 RGBA8 量化丢失。HDR 场景使用 RGBA16F MRT，独立累积基础色与发光/可见轮廓；浮点附件能力缺失时明确失败，效果全关闭则不要求此扩展。ComfyUI RGBA IMAGE 保留内嵌 Alpha，可选 MASK 与其相乘，不能复活已透明像素。全局 Bloom 复用原版半/四分之一分辨率双尺度 9-tap Gaussian、.55/.8 权重及最终指数映射；Blur 后再次按可见轮廓限制，不改变像素覆盖 Alpha。预算包括两个 MRT ping-pong 目标的所有附件和四个 Bloom 目标；部分分配失败会回收并可重试。

素材源是 Image 或 Sequence；帧由 angle 或 time 选择。Source、Behavior、Material 相互独立，Renderer 没有 character/background/frame 等名称判断。辅助帧与 Source 同步。资产相对路径、场景 JSON 与宿主 Blob Resolver 使内容脱离生产工具运行。

loadScene 先校验并准备新资源；失败清理新资源并保留旧场景。通过初始校验的并发加载由最新请求胜出。dispose 幂等，释放纹理、Framebuffer、Shader、Program、VAO；宿主额外清理监听器、RAF、Observer 和背面 Object URL。

Vite 分别构建 SDK、web/comfyui 入口和自包含 Viewer。只有 web/comfyui 是 WEB_DIRECTORY，避免 ComfyUI 自动加载导出/Viewer 的整包。发布附带所有运行制品。测试静态 HTTP 服务仅服务自动化夹具；产品的 Preview、离线 HTML、离线 ZIP Viewer 均不需要额外服务。

无数据库、任务系统、独立 API Server、Studio、ECS、物理、骨骼、WebGPU、用户系统或模型管理。Phase 5/P2 保留为后续需求，未创建伪支持节点。
