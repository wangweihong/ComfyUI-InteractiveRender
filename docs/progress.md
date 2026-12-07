# Development Progress

## Current Phase

P4.5 渲染质量修复 **IN_PROGRESS（工程及桌面自动化已完成，待最终人工视觉确认）**。FIX-00～09 VERIFIED；FIX-10 已完成52项Chromium、18项冻结视觉、28项几何、45项pytest、19项Vitest及11项独立SDK检查。九套真实素材工作流已安装到“002 i2i/交互式引擎/真实素材”。主要基线为本地成熟HoloCard，真人/VLM暂缓，本轮仅Chromium。RTX5090D物理GPU渲染耗时已测；SwiftShader路径显著较慢，其他GPU/手机仍未验收。详见[逐项质量证据](render-quality-progress.md)和[真实工作流说明](../examples/README-real.md)。P5继续暂停。

以下 Phase0–4 数字与Firefox兼容性为历史记录，不替代上述最新P4.5质量结论。

2026-12-07 设计记录：按用户要求整理 [分层交互渲染引擎设计](设计文档/分层交互渲染引擎.md)，明确开放图层、Source/Behavior 分离、材质辅助纹理、行为冲突与用途封装的复用边界。本次仅更新文档，没有新增成品节点、实现规划能力或变更 Scene 1.0；P4.5 人工视觉 Gate 与 P5 暂缓状态不变。

2026-12-07（Asia/Shanghai），0.1.0 本地预览版。Phase 0–4 的实现与桌面基线 Gate VERIFIED；Phase 5/P2 TODO，未启动。

验收范围必须区分：Chromium 完整本地扩展组合已通过代表工作流；Chromium/Firefox 的完整自动化矩阵使用“核心 + 本项目扩展”的测试浏览器配置。Playwright Firefox 完整扩展组合仍有 BLOCKED 兼容问题，不能宣称所有本地扩展/浏览器组合已支持。真实移动设备传感器仍为 IMPLEMENTED / 未验收。

## Completed Tasks

| 阶段/任务 | 状态 | 实际证据 |
|---|---|---|
| T0-01～T0-03 | VERIFIED | 上游 commit、源码/许可与原始 Demo、本地版本/API/GPU 调研 |
| T0-04～T0-08 / Gate 0 | VERIFIED | 本地节点加载、执行结果传递、DOM Canvas、WebGL2 像素；同一 SDK 的离线 HTML |
| T1-01～T1-12 / Gate 1 | VERIFIED | Schema 跨语言一致、独立 SDK 构建测试、RGB/RGBA、透明边缘、顺序/变换、五层差异视差、失败回退、GPU 释放 |
| T2-01～T2-12 / Gate 2 | VERIFIED（上述宿主范围） | 18 节点中的 P0 链路、自定义类型、真实 IMAGE/MASK、工作流导入/恢复、API 导出、HTML 离线、ZIP 离线 Viewer |
| T3-01～T3-08 / Gate 3 | VERIFIED | 7 层示例；局部镭射与轮廓、浮点 HDR、一次全局 Bloom、四种混合、圆角/倾斜/背面 |
| T3-09 | VERIFIED（模拟触摸） | 两浏览器 touchscreen.tap → pointer → 卡片翻面 |
| T3-10 | IMPLEMENTED | 点击后申请权限、拒绝分支自动化 VERIFIED；真实传感器数据/校准尚未设备验收 |
| T4-01～T4-10 / Gate 4 | VERIFIED | 3 帧换装、16 帧 yaw、同组 16 帧 time，三种过渡、辅助帧同步、帧驱动冲突拒绝、预算超限 |

已提供 01–09 UI 工作流和对应 API JSON。06/07 的真实 ComfyUI 生产记录中 Source 完全相同、16 个哈希帧引用一致，仅驱动不同。09 为 360×640 内容，不是系统壁纸宿主。

## Pending Tasks

- BLOCKED：定位 Playwright Firefox 159 完整本地扩展组合的页面初始化卡顿；180 秒复测仍无法完成文件分发。未修改其他节点/扩展开关，未归因某个具体插件。
- TODO：真实 iOS Safari / Android Chromium、触摸拖动体验、设备倾斜权限/方向校准实机验证。
- TODO：物理 GPU 高分辨率性能与大素材长期运行；当前性能数据为软件测试基线。
- TODO：Phase 5 的 Video/Text/Depth/Normal、视频导出；没有占位节点或伪支持。

## Architecture Decisions

- SDK 无 ComfyUI 反向依赖。Image/Sequence、Behavior、Material、PostEffect 均由公共 Manifest 驱动，没有针对人物/背景/边框 ID 的 Renderer 分支。
- WebGL2 + GLSL ES 3.00；Python/TypeScript 使用同一 JSON Schema，浏览器校验器构建时预编译，无 eval。
- sRGB 素材，线性预乘插值/混合；FIX-01 将普通场景附件改为 SRGB8_ALPHA8，HDR 保持 RGBA16F。HDR/Bloom 缺少浮点附件扩展时明确失败。
- Scene ZIP 仅 manifest.json + 引用素材。HTML 与 ZIP Viewer 都自包含，可 file:// 离线打开，零 HTTP 请求。
- 输入/传感器/RAF/CSS presentation 属于共享宿主。资源生命周期和独立 API 由 SDK 控制。
- WEB_DIRECTORY 为 web/comfyui，只有预览脚本自动加载。SDK、ComfyUI 入口、导出宿主和 Viewer 分开构建，发布含预构建制品。
- 文件以哈希持久保存，效果节点复制小型描述；导出文件唯一命名，HTML 缓存还随宿主 bundle 哈希失效。

## Changed Files

新增完整单仓库：nodes/、scene/、spec/、sdk/src 与 dist、frontend/、web/、exporters/、presets/、examples/、tests/、scripts/、docs/、第三方许可、README、工程配置。没有修改 ComfyUI 核心、其他 Custom Nodes、模型或数据库。

本地安装：容器 custom_nodes/ComfyUI-InteractiveRender。工作流目录统一 user/default/workflows/002 i2i/交互式引擎；宿主映射见 README。测试素材 input/interactive-render；产物 output/interactive-render。

## Test Results

最终统一命令：

```bash
IR_COMFY_URL=http://127.0.0.1:8188 \
IR_CLEAN_EXTENSIONS=1 \
IR_PYTHON=/tmp/ir-venv/bin/python \
./scripts/test.sh
```

- TypeScript typecheck / 全部前端构建：通过。
- pytest：**28 passed**，含 9 个真实 API 工作流导出、共享生产 Source 断言、真实 JPEG 无 Alpha 默认 Mask 验证。
- Vitest：**9 passed**，含 Python/TypeScript 非法/合法场景一致性。
- 独立 sdk 目录 npm run build / npm test：通过，**8 passed**，不启动 ComfyUI、不加载 Python 节点。
- Playwright：**46 passed**（Chromium 159.0.8154.6 / Firefox 159.0，核心 + 本项目扩展），包括原始 Holo renderer、当前 SDK、真实节点 UI、离线 HTML、file:// ZIP Viewer、像素、遮罩、序列、资源、触摸与拒绝权限。
- 单独追加 03 七层 / 07 动态卡双浏览器节点 UI 验收通过；06 角度序列 Chromium 节点 UI 通过。
- Chromium 完整本地扩展组合：代表工作流通过，07 在隔离临时导入文件名后原强度的恢复/交互断言通过；未删除断言。
- Firefox 完整扩展组合：60 秒与 180 秒均失败，属于开放兼容问题。测试 profile 的过滤仅作用于该测试浏览器响应，不修改用户配置。
- ComfyUI 重启停服窗口（8188 HTTP 000）实际重开导出 HTML，两个浏览器断网零请求运行通过。

修复并保留回归：低缩放默认隐藏 DOM Widget → hideOnZoom:false；预编译校验器消除 CSP eval 依赖；线性预乘 texel 插值修复透明边缘；HDR 场景切换保持 pixelRatio；内嵌 Viewer 用函数替换避免 JavaScript `$` 片段被替换器重解释。没有以删除失败断言通过验收。

## Performance Results

Chromium 159 / ANGLE Vulkan SwiftShader；320×480、5 层；10 帧预热、100 帧测量；render + 同步 readPixels：中位 **19.9 ms**，p95 **23.1 ms**。

这是软件渲染测试基线，不是 RTX 5090 或手机 FPS。光学关闭路径已跳过不必要计算。尚无用户指定的硬性能门槛，也未据此宣称高分辨率性能达标。默认单场景纹理预算 256 MiB，序列完整预加载，预算失败路径已实际测试。

## Known Issues

- FIX-01 已修复普通场景低亮度量化：[15,30,60] 现在精确还原；256 级色阶和同分辨率真实不透明卡图逐像素一致。真实透明轮廓的黑/白线性合成与独立 float64 PNG 参考最大差异不超过 1 个显示字节。不能将无缩放测试外推为任意缩放均无损。
- FIX-04 已恢复独立浮点 Emission、Near/Wide Bloom 与原版指数显示映射；HDR 探针保留 >1 光值、基础叠加亮色不再误发光。更多材质通道/遮挡组合及最终真实工作流验收仍按 P4.5 后续 Gate 推进，不宣称所有素材逐像素一致。
- 设备传感器与真实手机未验收；传感器按钮等待数据不代表采样已成功。
- WebGL context lost 后需要宿主重建，没有自动恢复。
- 素材缓存不自动清理；序列没有流式/分页纹理缓存，场景切换瞬时资源可能超过单场景预算。

## Compatibility Issues

实际后端 ComfyUI 0.45.0 / Frontend 1.58.5 / Python 3.13.12 / Torch 2.11.0+cu130。原生浏览器版本只读记录为 Chromium 157.0.8103.38、Firefox 158.0；自动化使用 Playwright 的 159，不把测试环境的失败直接等同于原生 Firefox 一定不可用。

完整扩展 Firefox 的根因未定位。核心 + 本项目 profile 通过，不能据此声称完整 profile 通过。没有引入第二套 Renderer 或声称 WebGL1 支持。移动端 Safari/Android Chromium 未做实机验证。

## Next Phase

先审阅真实素材视觉结果；P4.5最终人工Gate仍开放。按用户当前方向保留Chromium验证，不追加Firefox检查。其他设备、更多HDR混合与长时间压力测试按实际需求再进行；P5不启动。
