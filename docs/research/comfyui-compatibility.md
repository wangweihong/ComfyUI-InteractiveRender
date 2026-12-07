# 本地 ComfyUI 兼容性

2026-12-07（Asia/Shanghai）读取本地 `http://127.0.0.1:8188/system_stats` 与 `/object_info`，容器 comfyui-test-cu130-megapak-pt211。

| 项目 | 实际环境 |
|---|---|
| ComfyUI | 0.45.0，commit 989d93d0d968e704c589ce0146bb18c77f6b50cc |
| Frontend | 1.58.5 |
| Python | 容器 3.13.12；宿主测试 3.12.3 |
| Torch | 2.11.0+cu130 |
| GPU | NVIDIA RTX 5090 D，32 GB；driver 595.58.03 |
| Node.js | 24.22.1（开发构建依赖，最终用户不需要） |
| Host browsers | Chromium snap、Firefox snap；自动化版本见测试记录 |
| 已有节点 | 6285 个；LoadImage、ImageBatch、ImageScale、JoinImageWithAlpha、ImageToMask、SolidMask、InvertMask、VHS 等图像/视频处理节点及原生 LoadVideo/GetVideoComponents/SaveVideo |

## 机制

Custom Types 使用 INPUT_TYPES / RETURN_TYPES 的 IR_LAYER、IR_LAYERS、IR_SCENE 字符串；Python 内部对象不进入 package。OUTPUT_NODE 保证输出支路执行。WEB_DIRECTORY 注册编译好的 extension。app.registerExtension / beforeRegisterNodeDef 增加 DOM widget；onExecuted 接收返回值的 ui 数据。节点移除时须 dispose。

IMAGE 为 [B,H,W,C] float，MASK 为 [B,H,W]。LoadImage 反转 Alpha；无 Alpha 图片的默认 mask 是 64×64 全零。该特殊值仅在 inverted_alpha 模式下作为“无透明”接受；其他尺寸不匹配报错。单图层拒绝 B>1，序列按 batch 索引存帧，不将 tensor 嵌入前端消息。

## 安装与隔离

本地生产实例原队列为空。根据用户要求使用现有 ComfyUI 验收，节点安装在容器挂载的 custom_nodes/ComfyUI-InteractiveRender；无需改动核心。安装需要后端重启。此前建立的 /tmp 隔离实例不作为最终验收环境。

工作流唯一用户交付目录：`user/default/workflows/002 i2i/交互式引擎`，宿主映射 `/media/wwhvw/备份/comfyui/comfyui-ecosystem/workflows/002 i2i/交互式引擎`。

## 来源

- https://docs.comfy.org/custom-nodes/backend/more_on_inputs
- https://docs.comfy.org/custom-nodes/backend/images_and_masks
- https://docs.comfy.org/custom-nodes/js/javascript_overview
- 本地 folder_paths.py、nodes.py 及上述运行 API。DOM widget 实际验收见 progress.md；不能只凭文档宣称可用。

## 最终实测补充

原生只读版本：Chromium 157.0.8103.38，Firefox 158.0。自动化：Playwright Chromium 159.0.8154.6 / Firefox 159.0。两种自动化浏览器均支持本项目 WebGL2 基线，未出现需要新增 WebGL1 Renderer 的证据。

WEB_DIRECTORY 最终为 ./web/comfyui，仅发布 preview.js 扩展入口；Viewer 为自包含 HTML，可 file:// 选择 ZIP。真实 JPEG 无 Alpha → LoadImage 默认 Mask → IR Image Layer 的 Alpha=255、原尺寸 8×6 已通过 API 与 /view 实测。

本地完整扩展组合的 Firefox 自动化仍无法稳定初始化（180 秒复验失败）；核心+项目扩展 profile 完整通过。不改动其他扩展、不推定某一个插件是根因。Chromium 完整 profile 的代表工作流通过。移动端真实设备与其他 ComfyUI/Frontend 版本未验证。
