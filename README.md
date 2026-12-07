# ComfyUI-InteractiveRender

面向分层图像和 AI 素材的轻量交互渲染项目：ComfyUI Custom Nodes + 独立 `interactive-render` TypeScript/WebGL2 SDK。

Phase 0–4 的桌面基线已完成实际验收。18 个节点、9 个完整工作流、通用 Scene Manifest、离线 HTML/Scene ZIP、自包含 ZIP Viewer 均已提供。完整扩展环境的兼容性与设备限制见 [验收记录](docs/progress.md)，不宣称移动端硬件已验证。

## P4.5 真实素材修复

当前以本地成熟 ComfyUI-HoloCard 对照修复，新增九套[真实素材工作流](examples/README-real.md)，保留原几何回归示例。本机刷新页面后进入 **002 i2i / 交互式引擎 / 真实素材**。三种插画闪卡、局部镭射、视差、透明主体及1024×1536光栅/动画均有实际导出；真人生成分支按用户指示暂缓。

最新状态与未验收项目见[质量记录](docs/render-quality-progress.md)。功能测试通过不等于素材所有者已经确认最终视觉效果；RTX5090D 的渲染耗时已实测；其他GPU和真实手机仍需另行验收。

## 从 GitHub 安装

在 ComfyUI 的 `custom_nodes` 目录执行：

```bash
git clone https://github.com/wangweihong/ComfyUI-InteractiveRender.git
```

使用 ComfyUI 自己的 Python 安装 `ComfyUI-InteractiveRender/requirements.txt`，重启后端并刷新页面。仓库包含预构建前端，使用节点无需 Node.js。

示例素材：将 `examples/assets/` 的内容复制到 ComfyUI 的 `input/interactive-render/`，保留子目录。将 `examples/workflows/` 中的 01–09 普通 JSON（不带 `.api`）放入 `user/default/workflows/002 i2i/交互式引擎/`；也可以直接从界面导入。

## 本机直接使用

本项目的本地验收实例位于 ComfyUI Docker（8188），节点和工作流已安装。该实例刷新页面后，从工作流菜单进入 **002 i2i/交互式引擎**；其他安装请按上节部署。

| 工作流 | 内容 |
|---|---|
| 01_basic_layers | 三层基础编排、预览、双格式导出 |
| 02_parallax_scene | 五个任意 ID 图层的独立视差 |
| 03_holo_card | 七层光效、轮廓、Bloom、卡片背面 |
| 04_material_holo_card | 明确区域遮罩的镭射材质 |
| 05_lenticular_card | 三张换装图按角度切换 |
| 06_motion_lenticular | 同一组 16 帧按 yaw 驱动、条纹过渡 |
| 07_animated_card | 同一组 16 帧按 time 驱动 |
| 08_character_viewer | 无卡片 presentation 的角色内容 |
| 09_live_wallpaper_scene | 360×640 持续动画场景，仅内容与导出 |

示例全部使用项目原创几何测试素材，不下载模型或调用付费服务。它们验证渲染/编排能力，不是 AI 画质示范。`.api.json` 为无前端执行版本；普通 ComfyUI 导入使用不带 `.api` 的 JSON。

工作流在仓库 examples/workflows 保留发布副本，本机唯一用户目录为：
`/media/wwhvw/备份/comfyui/comfyui-ecosystem/workflows/002 i2i/交互式引擎`。

## 通用安装

将发布包中的 ComfyUI-InteractiveRender 目录放到 ComfyUI/custom_nodes，使用 **ComfyUI 自己的 Python** 执行 `pip install -r requirements.txt`，重启后端并刷新浏览器。发布包包含预构建 web/，普通用户无需 Node.js 或 npm build。

本机开发安装：`./scripts/install-local.sh`，默认容器 comfyui-test-cu130-megapak-pt211，只更新本插件运行文件及 input/interactive-render 示例素材，不改核心、不开新服务、不自动重启。首次安装或 Python 注册变更后需要重启。IR_CONTAINER 可指定其他容器。

## 图层与素材

Load Image → IR Image Layer → Transform/Parallax/Effect → IR Merge Layers → IR Create Scene → Preview / Export。

Merge 顺序为已有 layers 集合 → layer → 可选 next_layer，可串联任意数量（本版本 Schema 上限 256 层）。效果节点复制描述，不修改上游对象，不反复复制 Tensor。

Image Layer 仅接受 B=1；Sequence Layer 接受最多 256 帧。mask_mode 默认 inverted_alpha，匹配 Load Image 的反转 Alpha；数值直接作为覆盖率时选择 alpha。不连接 Mask 时保留 IMAGE 自带 Alpha，RGB 默认不透明。Mask 尺寸错误默认报错；Load Image 无 Alpha 的 64×64 全零默认 Mask 在 inverted_alpha 下被明确识别为不透明。该路径已通过本地真实 JPEG → LoadImage → IR 节点验证。

稳定 PNG 保存到 output/interactive-render/assets，以内容哈希去重；HTML 和 ZIP 保存到 output/interactive-render/exports，附加唯一后缀防止覆盖。本机 output 对应 `/media/wwhvw/备份/comfyui/output`。缓存素材不自动删除，清理前应确保旧执行缓存不再引用它们。

## 离线交付

- IR Export HTML：一个文件，内嵌同一 SDK 与素材，可直接打开并断网交互。ComfyUI 关闭后仍可运行。
- IR Export Package：仅 manifest.json + 所引用 assets，不包含工作流、Python/Tensor/WebGL 对象。
- web/viewer/index.html：自包含 ZIP Viewer，可直接双击打开，再选择 Scene ZIP；不需要 ComfyUI 或额外 HTTP 服务。
- sdk/dist：独立 ES module、IIFE、TypeScript 声明文件。宿主传入 AssetResolver 与输入，不依赖 ComfyUI。

SDK 采用 WebGL2。HDR/Contour/Bloom 需要 EXT_color_buffer_float，缺失时明确报错。序列完整预加载，SDK 默认纹理预算 256 MiB，共享桌面 Viewer 明确使用 512 MiB，超限失败。当前没有视频、独立文字、深度贴图、系统壁纸安装或自动 WebGL context 恢复。

## 开发与验证

实测 Node.js 24.22.1 / Python 3.12.3（测试）及 3.13.12（ComfyUI）。安装开发依赖：`npm ci`、`pip install -r requirements.txt pytest`、`npx playwright install chromium firefox`。

`npm run build` 分别生成 SDK、ComfyUI 入口和独立 Viewer。`cd sdk && npm run build && npm test` 可单独构建和测试 SDK，无需启动 ComfyUI。

完整本地验收示例：

```bash
IR_COMFY_URL=http://127.0.0.1:8188 \
IR_CLEAN_EXTENSIONS=1 \
IR_PYTHON=/path/to/test-venv/bin/python \
./scripts/test.sh
```

IR_CLEAN_EXTENSIONS=1 **只在自动化浏览器的 /extensions 响应中**保留核心与本项目扩展，不更改用户扩展开关。省略该变量会测试完整扩展环境，其已知问题必须保留。真实 API 测试默认通过 Docker 复制导出制品；后端与测试位于同一文件系统时可用 IR_CONTAINER=local。IR_WORKFLOW_NAME 可选择 UI 恢复验收的工作流，默认 02_parallax_scene。

`python scripts/package-release.py` 生成本地安装 ZIP（含预构建前端）；不发布到任何外部服务。

文档：[节点](docs/node-reference.md)、[SDK](docs/sdk-reference.md)、[Scene Spec](spec/scene-spec.md)、[架构](docs/architecture.md)、[调研](docs/research/holo-card-analysis.md)、[进度与验收](docs/progress.md)。

## 许可

MIT。Holo Card commit、原版权及 fflate 许可见 THIRD_PARTY_NOTICES.md 和 third_party。上游 renderer/viewer 仅用于可复现对比测试；未分发上游 back.png 或宣传画作。示例图均为项目绘制的测试图。
