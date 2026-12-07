# Node Reference

| 节点 | 输入/输出 | 规则 |
|---|---|---|
| IR Image Layer | IMAGE + optional MASK → IR_LAYER | 仅 B=1；稳定 PNG 引用 |
| IR Layer Transform | IR_LAYER → IR_LAYER | 逻辑像素、原图尺寸缩放、顺时针角度、anchor |
| IR Layer Parallax | IR_LAYER → IR_LAYER | signed strength；多个位置偏移相加 |
| IR Layer Opacity | IR_LAYER → IR_LAYER | [0,1] |
| IR Merge Layers | layer + optional layers/next_layer → IR_LAYERS | 集合 → layer → next_layer，串联任意数量 |
| IR Create Scene | IR_LAYERS + canvas → IR_SCENE | 唯一 ID、Schema 校验 |
| IR Preview Scene | IR_SCENE → UI | DOM Canvas，同一 SDK，指针/键盘 |
| IR Export HTML | IR_SCENE → STRING + UI path | 单文件离线，内嵌素材，无网络 |
| IR Export Package | IR_SCENE → STRING + UI path | manifest.json + assets，禁止目录穿越 |

节点执行结果通过 UI 返回预览 Manifest/素材 URL 或导出文件路径。Tensor 只在素材入口转换一次；效果描述复制，不复制 Tensor。

P1 光学节点：IR Layer Holographic（可选 MASK，mask_mode 显式解释）、IR Layer Contour Glow（可选 emission mask，未提供则按 Alpha 轮廓）、IR Layer Blend（normal/add/multiply/screen）、IR Scene Bloom（一次场景后处理）、IR Card Presentation（圆角、最大倾斜、可选 IMAGE 背面）。Mask 必须与图层源尺寸一致；材质覆盖率 = red × alpha，ComfyUI 数值 Mask 保存为白色 RGB + 覆盖率 Alpha。

| P1 序列节点 | 行为 |
|---|---|
| IR Sequence Layer | IMAGE Batch 顺序转换为稳定 PNG 帧；MASK 支持 B=1 广播或匹配 B |
| IR Layer Lenticular | yaw/pitch、angleRange、flip/crossfade/stripe；拒绝已有帧驱动器 |
| IR Layer Animation | fps、loop，以宿主 time 驱动同一个 Sequence Source |
| IR Sequence Material Masks | MASK Batch 转 emissionFrames/holographicFrames，数量与尺寸严格同步 |

合计 18 个节点。设备倾斜由共享宿主在点击后申请权限；真实设备采样未验收。09 仅为 9:16 内容及 HTML/ZIP，不是 Android 系统壁纸安装器。P2 的 Video/Text 等节点不提供占位实现。
