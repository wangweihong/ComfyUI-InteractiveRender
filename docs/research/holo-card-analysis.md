# Holo Card 技术分析

研究日期：2026-12-07（Asia/Shanghai）。仓库 https://github.com/LerSent001/holo-card ，commit `9d2b79997c2cb97453777ea6225b369e747cb1ce`。

## 可复用

`skills/holo-card/assets/renderer/renderer.js`：rainbow 余弦光谱、角度相关 band、hash 微光、分离高斯模糊（9 taps）、RGBM 编解码（range 64）。保留 MIT 版权；迁移 shader 到 GLSL ES 3.00 的 in/out、texture、显式片元输出。视角经 sin(degrees) 转换为光学偏移，正负深度独立于堆叠顺序。可以抽成每图层效果及行为，无需人物语义。

## 必须重构

固定 art/bg/ui/structure 采样器和一次 shader 合成不可直接作 SDK 核心。其 UV 裁剪、人物结构边缘、UI 遮挡、HDR 和 Bloom 混在一起。改为有序图层、辅助纹理和场景后处理。原代码固定 canvas 宽度、window 尺寸、图片名，应改由宿主 resize 和 AssetResolver 注入。原 `dispose` 释放 GPU 对象值得保留，但异步失败/场景替换也需清理。

`viewer.js` 将鼠标/触摸、点击翻面、键盘、设备权限、回中及惯性调度混合；这些是宿主职责。权限必须点击后申请、校准随屏幕方向调整、隐藏页面暂停、移除监听器。SDK 仅接收 yaw/pitch/time。

`viewer.css` 使用 CSS perspective、preserve-3d 和背面隐藏。保留宿主展示思路，不能把卡片外观变成 Renderer 的必需条件。

`native.py` 用 Pillow 校验和生成 RGBA、内嵌 data URL 与脚本形成离线 HTML。复用其离线打包思路，但不复用固定 KINDS、任务目录/状态、提示词刷新与素材生成业务。

`SKILL.md` 明确前景/背景遮挡区域修补、同画布对齐、结构纹理来自最终人物、透明通道不得由亮度猜测。这些是生产指南，不能强制每个 Scene 固定生成四层。测试素材用项目自产几何图，不调用 AI 或付费服务。

## 不引入

API server、worker、数据库、用户管理、QR 发布服务、旧式四 mask 提取、固定黄色结构自动检测，不属于引擎职责。

`back.png` 是参考图再创作，THIRD_PARTY_NOTICES 明确代码 MIT 不覆盖第三方原画权利。新项目不分发此图，用自产测试背面。原始 demo 验证可以临时读取参考仓库该资源，但不作为发布素材。

## 运行验证

见 docs/progress.md 的 Gate 0 记录和 tests/e2e。运行原 shader 与原 viewer（自产测试图，非原宣传画）并检查控制台、WebGL 像素和视角变化。未运行前不标 VERIFIED。
