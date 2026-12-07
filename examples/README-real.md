# 真实素材工作流

ComfyUI 工作流面板：`002 i2i / 交互式引擎 / 真实素材`。旧的 01–09 几何回归工作流保留。

| 工作流 | 用途与素材 |
|---|---|
| 03_holo_card_anime_real | 二次元闪卡，原始 832×1232 |
| 03_holo_card_game_style_real | 宽幅插画闪卡，原始 2456×1296；不认定具体游戏版权 |
| 03_holo_card_realistic_real | 写实风插画闪卡，原始 944×1680；不是真人摄影 |
| 04_material_holo_card_real | 仅边框镭射，中央人物维持原色 |
| 02_parallax_scene_real | 无镭射/发光的共享透视与层间投影 |
| 08_character_viewer_real | 原始透明主体细节与边缘 |
| 05_lenticular_card_real | 三张不同插画的条纹光栅，1024×1536，无放大 |
| 06_motion_lenticular_real | 16帧角度光栅，1024×1536，4°连续过渡 |
| 07_animated_card_real | 与06完全同源，12fps时间动画 |

最左侧为原始素材路径与批量目录，中间为各层深度、光效和遮罩，右侧为显式合成顺序、预览及两种导出。输入与可调图层参数集中在左侧“输入与参数”组。三个闪卡的相机、深度、投影、foil/glitter/glare、0.15结构光和双尺度Bloom与已验证的本地成熟节点对照场景一致。所有节点标题保留原名及中文用途；来源链接写在工作流 Note 中。

原始素材通过 tb-media-library → tb-load-image-path 直接引用 ComfyUI output，未重复上传到 input。VHS_LoadImagesPath 只按名称顺序读取必要的派生序列目录，不缩放。结构遮罩和序列位于 `output/images/qwen-image-2.1/interactive-render-quality`；最终 HTML/ZIP 位于 `output/interactive-render/exports`，唯一文件名避免覆盖已有制品。工作流中不运行模型。

16帧是已有1280×1706鸟类素材的连续原生像素相机裁切，主体、背景和结构完全对齐；不是新生成的16姿态人物动画。三人物素材保留宽高比、仅必要时缩小、透明补至1024×1536，未把低分辨率图放大冒充高分辨率源图。二次元与写实风源图的原始尺寸限制仍存在。真人摄影/VLM分支按用户指示暂缓。

Scene ZIP 只包含可移植 JSON 与相对 assets 路径；工作流本身引用本机服务器路径，换机器时需重选素材。原始艺术图片未提交仓库，也未声称可以重新分发。`presets/holo-card-real.json` 是使用通用相对文件名的校准模板，需要对应素材。

复现当前本地实例：先执行 `scripts/prepare-visual-baseline.py`、`scripts/prepare-lenticular-fixtures.py`，再执行 `scripts/create-real-workflows.py` 和 `node scripts/create-real-workflows.mjs`。脚本拒绝覆盖内容不同的运行素材；GUI 工作流由实际 ComfyUI API导入并序列化生成。
