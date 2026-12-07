# ComfyUI-InteractiveRender — P4.5 渲染质量修复计划

## 1. 修复目标

目标仓库：`https://github.com/wangweihong/ComfyUI-InteractiveRender`

参考仓库：`https://github.com/LerSent001/holo-card`

当前项目已经完成 P0～P4 的功能开发，但实际视觉效果不理想。

本次任务不是继续扩展功能，而是修复现有渲染实现中的视觉退化问题，使其达到原版 Holo Card 的视觉质量，并解决光栅卡的渲染缺陷。

### 执行约束

- 暂停 P5 及后续功能开发。
- 保留现有 Scene Spec、ComfyUI Nodes、SDK 公共接口和 Exporter。
- 优先复用原版 Holo Card 已经验证有效的算法，而不是重新发明简化算法。
- 每次只修复一类问题，完成测试和视觉对比后再进入下一步。
- 不允许以功能测试通过代替视觉质量验收。
- 不允许使用几何测试素材作为唯一的视觉验收依据。
- 不允许通过降低分辨率、减少光效或放宽测试阈值掩盖问题。
- 如果发现问题的实际原因与本计划不一致，以源码分析和实际渲染结果为准，并记录原因。

---

# 2. 修复任务总览

| 任务 ID | 修复内容 | 优先级 | 前置任务 |
|---|---|---|---|
| FIX-00 | 建立原版视觉基线 | P0 | 无 |
| FIX-01 | 基础图像保真与 Alpha 合成 | P0 | FIX-00 |
| FIX-02 | 视差、裁剪与空间层次 | P0 | FIX-01 |
| FIX-03 | 完整全息光效恢复 | P0 | FIX-02 |
| FIX-04 | HDR、Emission、Bloom 管线修复 | P0 | FIX-03 |
| FIX-05 | 光效遮挡与材质作用范围 | P0 | FIX-04 |
| FIX-06 | 卡片外观与交互体验 | P0 | FIX-05 |
| FIX-07 | 光栅卡帧切换与渲染修复 | P0 | FIX-06 |
| FIX-08 | Preview 与 HTML 一致性 | P0 | FIX-07 |
| FIX-09 | 真实素材工作流修复 | P0 | FIX-08 |
| FIX-10 | 完整视觉回归验收 | P0 | FIX-09 |

```mermaid
flowchart TD
    A[建立视觉基线] --> B[基础图像保真]
    B --> C[视差与裁剪]
    C --> D[全息光效]
    D --> E[HDR 与 Bloom]
    E --> F[光效遮挡]
    F --> G[卡片交互]
    G --> H[光栅效果]
    H --> I[预览与导出一致性]
    I --> J[真实素材工作流]
    J --> K[最终视觉验收]
```

---

# 3. FIX-00：建立原版视觉基线

## 问题

当前项目虽然存在大量自动化测试，但没有证明新版 Renderer 的视觉效果达到原版 Holo Card 的水平。

没有基线就无法判断每次修改究竟是在改善还是破坏视觉效果。

## 执行任务

- [ ] 记录两个仓库当前的 commit SHA。
- [ ] 下载并运行原版 Holo Card Renderer。
- [ ] 运行当前 InteractiveRender Renderer。
- [ ] 获取原版可合法使用的完整卡片图层素材。
- [ ] 使用完全相同的素材分别构建两个版本的卡片。
- [ ] 统一输出分辨率、观察角度及能够对应的效果参数。
- [ ] 建立自动化截图工具。
- [ ] 保存修改前的视觉结果。

至少准备以下三组真实素材：

| Fixture | 素材 | 验证重点 |
|---|---|---|
| `anime-card` | 二次元角色卡 | 人物轮廓、镭射效果 |
| `game-card` | 游戏角色卡 | 金属质感、复杂光效 |
| `portrait-card` | 真人摄影卡 | 肤色、细节、透明边缘 |

每组素材应包含背景、主体、结构轮廓、UI、背面等原版所需素材。

## 固定测试角度

| 测试名称 | Yaw | Pitch |
|---|---:|---:|
| `front` | 0° | 0° |
| `left` | -15° | 0° |
| `right` | +15° | 0° |
| `top` | 0° | -15° |
| `bottom` | 0° | +15° |
| `diagonal` | +25° | +15° |
| `back` | 180° | 0° |

如果两个项目角度定义不同，需要先统一角度语义。

## 交付物

```text
tests/visual/
├── fixtures/
├── reference/
│   └── holo-card/
├── baseline/
│   └── interactive-render/
├── actual/
├── comparison/
└── visual.spec.ts
```

每个测试角度生成：

```text
reference.png
before.png
after.png
comparison.png
diff.png
```

其中 `reference.png` 必须来自原版实际运行结果，而不是根据预期效果手工制作。

## 验收条件

- 两个 Renderer 均可正常运行。
- 同源素材能够被两个 Renderer 正确加载。
- 可以重复生成固定参数下的截图。
- 已明确记录当前版本的视觉缺陷。
- 原版基线固定后，不得通过修改参考截图使测试通过。

**未完成 FIX-00，不允许开始后续修复。**

---

# 4. FIX-01：基础图像保真与 Alpha 合成

## 问题

在所有光效关闭时，Renderer 必须能够正确还原输入图像。

如果基础颜色、透明度或混合计算存在错误，后续所有光效调试都不可靠。

## 重点检查文件

```text
sdk/src/renderer.ts
sdk/src/shaders.ts
sdk/src/textures/
nodes/layer.py
scene/assets.py
```

以实际仓库结构为准。

## 执行任务

- [ ] 检查 RGB 与 RGBA 纹理加载过程。
- [ ] 检查 ComfyUI IMAGE 到 PNG 的转换。
- [ ] 检查 MASK 的反转逻辑。
- [ ] 检查 Straight Alpha 与 Premultiplied Alpha 是否混用。
- [ ] 检查 WebGL Blend Function。
- [ ] 检查 sRGB 与 Linear RGB 转换是否正确。
- [ ] 检查是否重复执行 Gamma Correction。
- [ ] 检查纹理过滤及采样。
- [ ] 检查透明区域是否产生黑边或白边。
- [ ] 检查逻辑画布尺寸与实际渲染分辨率。
- [ ] 检查所有效果关闭时是否仍存在不必要的颜色变换。

## 验收条件

| 测试 | 通过条件 |
|---|---|
| 单张不透明图片 | 同分辨率下无明显颜色变化 |
| 单张透明图片 | Alpha 正确，无黑边、白边 |
| 多图层叠加 | 顺序与透明度正确 |
| 真人摄影图像 | 无异常偏色、灰蒙、过曝 |
| 高分辨率图片 | 无不必要的模糊 |
| Effect 全关闭 | 输出与参考 Alpha 合成结果一致 |

对于无缩放、无光效的确定性测试，应进行像素级比较；透明边缘和缩放区域单独验证。

---

# 5. FIX-02：修复视差、裁剪与空间层次

## 问题

当前视差实现主要依靠图层平移：

```typescript
x += Math.sin(yaw * Math.PI / 180)
  * strength
  * canvas.width;

y += Math.sin(pitch * Math.PI / 180)
  * strength
  * canvas.height;
```

这种方式能够产生位移，但不等于原版 Holo Card 的空间效果。

需要重点解决背景露边、主体平移感过强、图层深度关系不自然及主体无法突破卡片边缘的问题。

## 重点检查文件

```text
sdk/src/behavior.ts
sdk/src/shaders.ts
sdk/src/renderer.ts
presets/holo-card.json
```

## 执行任务

### 5.1 恢复原版视差算法

- [ ] 提取原版背景、主体、UI 的 UV Mapping 计算。
- [ ] 对比当前视差位移方向及幅度。
- [ ] 恢复原版主体正负深度的差异化计算。
- [ ] 统一观察角度到 Shader View Vector 的映射。
- [ ] 保证不同画布比例下视差行为合理。

### 5.2 修复背景露边

- [ ] 检查背景纹理在最大倾斜角度下的采样范围。
- [ ] 恢复背景 Overscan 或等效 UV 缩放。
- [ ] 避免通过边缘拉伸掩盖露边问题。
- [ ] 保证背景在允许的旋转范围内始终覆盖卡片。

### 5.3 恢复裁剪行为

- [ ] 背景限制在卡片范围内。
- [ ] 普通图层正确执行卡片边缘裁剪。
- [ ] 恢复原版允许主体突破卡片边缘的效果。
- [ ] 检查边框与主体之间的遮挡关系。
- [ ] 检查圆角边界的抗锯齿效果。

仅在现有配置无法表达这些行为时，最小化扩展 Scene Spec。

## 验收条件

| 测试 | 通过条件 |
|---|---|
| 正面视图 | 图层保持正确对齐 |
| 左右倾斜 | 无背景露边 |
| 上下倾斜 | 无背景露边 |
| 最大旋转角度 | 无异常透明区域 |
| 正深度主体 | 可正确突破卡片边缘 |
| 负深度主体 | 产生正确的内部空间感 |
| 边框 | 不发生非预期漂移 |

---

# 6. FIX-03：恢复完整全息光效

## 问题

当前 Holographic Shader 相比原版存在明显简化，导致全息效果可能更接近普通彩虹滤镜，而不是实体镭射卡的光学质感。

## 重点检查文件

```text
sdk/src/shaders.ts
sdk/src/renderer.ts
```

参考原版：

```text
skills/holo-card/assets/renderer/renderer.js
```

## 执行任务

首先将原版完整光学算法迁移至 WebGL2，验证效果后再进行参数泛化。

| 子任务 | 修复内容 |
|---|---|
| FIX-03-01 | 恢复原版光谱颜色计算 |
| FIX-03-02 | 恢复角度相关光带 |
| FIX-03-03 | 恢复 Micro Glitter |
| FIX-03-04 | 恢复 Star Glints |
| FIX-03-05 | 恢复 Glare |
| FIX-03-06 | 恢复结构轮廓光效计算 |
| FIX-03-07 | 恢复统一的光学坐标体系 |
| FIX-03-08 | 恢复原版各项光效的组合关系 |
| FIX-03-09 | 检查 WebGL1 到 WebGL2 的精度差异 |
| FIX-03-10 | 修正默认光效参数 |

每完成一个子任务，使用同一张参考卡片截图并记录差异。

不得仅提取原版的彩虹颜色公式后自行设计其余效果。

## 验收条件

- 镭射反射随观察角度自然变化。
- 微颗粒闪光具有合理的空间分布。
- 星形闪光具有正确的角度响应。
- 高光不会表现为均匀覆盖整张图片的彩虹滤镜。
- 原始人物、文字、服装细节得到保留。
- 与原版相同素材下的光学效果不存在明显退化。

---

# 7. FIX-04：修复 HDR、Emission 与 Bloom 渲染管线

## 问题

当前单尺度 Bloom 和最终 Clamp 的处理方式，与原版 HDR 光效合成存在明显差异。

不能简单提高 Glow 或 Bloom 参数解决视觉质量问题。

## 目标渲染管线

```mermaid
flowchart TD
    A[Layer Sampling] --> B[Base Color]
    A --> C[Material Reflection]
    A --> D[Emission]
    A --> E[Alpha Coverage]

    B --> F[Color Composition]
    C --> F
    E --> F

    D --> G[HDR Emission Composition]
    E --> G

    G --> H[Near Bloom]
    G --> I[Wide Bloom]

    F --> J[Final Composition]
    G --> J
    H --> J
    I --> J

    J --> K[Display Mapping]
    K --> L[Canvas]
```

## 执行任务

- [ ] 分析原版 HDR Emission 数值范围。
- [ ] 检查当前 HDR 数据是否在中间渲染阶段被截断。
- [ ] 恢复独立的 Emission 计算及合成。
- [ ] 检查 Framebuffer 纹理格式及浮点渲染能力。
- [ ] 恢复原版 RGBM 或经过验证的等效 HDR 表示。
- [ ] 恢复 Near Bloom。
- [ ] 恢复 Wide Bloom。
- [ ] 恢复两个 Bloom 尺度的权重关系。
- [ ] 恢复原版非线性亮度映射。
- [ ] 修复最终颜色过度 Clamp 问题。
- [ ] 检查关闭 Bloom 后的颜色是否发生变化。
- [ ] 检查 HDR 与 Alpha 合成的相互影响。

原版的 HDR Emission 倍率等参数只有在数值空间及后续映射一致时才能直接复用，不能单独复制常量。

## 验收条件

| 测试 | 通过条件 |
|---|---|
| Emission | 发光中心具有明确层次 |
| Near Bloom | 保留清晰的局部光晕 |
| Wide Bloom | 具有自然的大范围光效 |
| 高亮区域 | 不出现异常大片纯白截断 |
| 非发光区域 | 不出现异常整体提亮 |
| 人物细节 | 不因 Bloom 大面积丢失 |
| 关闭 Bloom | 恢复预期基础渲染效果 |

---

# 8. FIX-05：修复光效遮挡与材质作用范围

## 问题

当前通用图层合成需要正确处理不同图层之间的发光、遮挡及材质 Mask。

特别需要检查原版 Structure 的 Alpha 语义与当前红色通道乘 Alpha 的实现差异。

## 执行任务

- [ ] 确认原版 Structure Texture 的实际采样方式。
- [ ] 确认当前 Emission Mask 的采样方式。
- [ ] 修复 Structure 素材兼容性问题。
- [ ] 检查 Holographic Mask 的作用范围。
- [ ] 修复透明区域仍然产生光效的问题。
- [ ] 修复被不透明前景遮挡的发光区域仍被计算的问题。
- [ ] 区分图层遮挡与 Bloom 向周围扩散。
- [ ] 检查边框、文字、装饰层对底层光效的遮挡行为。
- [ ] 保证无材质配置的图层不会被错误添加镭射效果。

## 测试用例

| 场景 | 预期效果 |
|---|---|
| 仅边框设置镭射 | 人物不受镭射影响 |
| 仅人物武器设置发光 | 皮肤及服装无异常发光 |
| 发光图层被不透明图层完全遮挡 | 被遮挡部分不直接发光 |
| 发光图层部分遮挡 | 正确保留可见发光区域 |
| 全黑 Mask | 不产生对应效果 |
| 全白 Mask | 效果覆盖图层有效区域 |
| 半透明 Mask | 效果强度连续变化 |

---

# 9. FIX-06：恢复卡片外观与交互体验

## 问题

当前 Viewer 相比原版缺少平滑的角度变化、回中和翻转过程，影响卡片的实体感。

## 重点检查文件

```text
frontend/viewer/mount.ts
frontend/comfyui/preview.ts
```

参考原版：

```text
skills/holo-card/assets/renderer/viewer.js
skills/holo-card/assets/renderer/viewer.css
```

## 执行任务

| 子任务 | 修复内容 |
|---|---|
| FIX-06-01 | 恢复目标角度与当前角度分离 |
| FIX-06-02 | 恢复角度平滑插值 |
| FIX-06-03 | 恢复鼠标离开后的平滑回中 |
| FIX-06-04 | 恢复完整拖动旋转 |
| FIX-06-05 | 恢复正反面翻转动画 |
| FIX-06-06 | 恢复透视变换及卡片边缘效果 |
| FIX-06-07 | 恢复 RAF 渲染调度 |
| FIX-06-08 | 恢复 Dirty Check |
| FIX-06-09 | 修复触摸交互 |
| FIX-06-10 | 检查设备倾斜与桌面输入的一致性 |

优先复用原版交互逻辑，不重新设计一套交互模型。

平滑插值应考虑帧间时间，避免不同刷新率下产生明显不同的动画速度。

## 验收条件

- 鼠标移动时卡片平滑跟随。
- 鼠标离开后自然回中，无瞬间跳变。
- 卡片翻转过程连续。
- 光效变化与卡片旋转同步。
- 静止时不执行不必要的持续渲染。
- 快速拖动时无异常抖动。

使用相同的模拟输入轨迹录制原版和修复版视频进行比较，不能仅依赖静态截图验收。

---

# 10. FIX-07：修复光栅卡

## 问题

当前光栅卡主要存在以下待验证的问题：

- 多帧序列切换时可能发生不连续跳变。
- 条纹切换缺少抗锯齿。
- 光栅条纹缺乏透镜表面质感。
- 序列切换与辅助纹理可能不同步。

## 重点检查文件

```text
sdk/src/behavior.ts
sdk/src/shaders.ts
sdk/src/renderer.ts
```

## 10.1 修复帧索引映射

首先将角度映射到连续的帧位置。

```typescript
export function mapAngleToFrame(
  angle: number,
  minAngle: number,
  maxAngle: number,
  frameCount: number
) {
  if (!Number.isInteger(frameCount) || frameCount < 1) {
    throw new Error("Invalid frame count");
  }

  if (
    !Number.isFinite(angle) ||
    !Number.isFinite(minAngle) ||
    !Number.isFinite(maxAngle) ||
    maxAngle <= minAngle
  ) {
    throw new Error("Invalid angle range");
  }

  const normalized = Math.max(
    0,
    Math.min(1, (angle - minAngle) / (maxAngle - minAngle))
  );

  const framePosition = normalized * (frameCount - 1);

  const currentFrame = Math.floor(framePosition);

  const nextFrame = Math.min(
    currentFrame + 1,
    frameCount - 1
  );

  return {
    currentFrame,
    nextFrame,
    progress: framePosition - currentFrame
  };
}
```

该函数用于连续帧定位。

Flip、Crossfade、Stripe 应基于连续帧位置实现各自的过渡方式，而不是直接共用未经处理的 `progress`。

## 10.2 修复过渡区间

- [ ] 检查相邻帧角度间隔。
- [ ] 检查 `transitionWidth` 大于帧间隔时的行为。
- [ ] 避免不同帧组之间发生混合比例跳变。
- [ ] 检查第一帧和最后一帧。
- [ ] 检查正向、反向旋转是否一致。
- [ ] 检查连续动画与离散换装素材的区别。

## 10.3 修复 Stripe Shader

当前类似以下计算：

```glsl
step(fract(q.x * stripeDensity), frameMix)
```

需要修正其硬边缘及采样问题。

- [ ] 使用屏幕空间导数进行条纹抗锯齿处理。
- [ ] 检查不同 Canvas 分辨率下的条纹密度。
- [ ] 避免明显摩尔纹。
- [ ] 确保过渡起点完全显示当前帧。
- [ ] 确保过渡终点完全显示下一帧。
- [ ] 增加适量柱状透镜高光。
- [ ] 检查透明图层的条纹合成。

## 10.4 修复序列素材同步

- [ ] Character Frame 与 Structure Frame 同步。
- [ ] Character Frame 与 Material Mask 同步。
- [ ] 当前帧和下一帧的辅助纹理正确参与混合。
- [ ] 纹理加载过程不出现黑帧。
- [ ] 快速往返切换不会错误显示其他帧。

## 验收条件

使用真实图像完成以下测试：

| 测试 | 素材 |
|---|---|
| 离散光栅卡 | 2 张图片 |
| 多形态光栅卡 | 3 张人物图片 |
| 动画光栅卡 | 16 张连续动画帧 |
| 高分辨率序列 | 1024×1536，16 帧 |
| 多图层光栅卡 | 主体与辅助光效同步变化 |

将 `yaw` 从 -30° 连续扫描到 +30°，再反向扫描。

验证不存在非预期跳帧、黑帧、闪烁、过渡重置或光效错位。Flip 模式预期的离散切换不视为缺陷。

---

# 11. FIX-08：修复 Preview 与 HTML 一致性

## 问题

ComfyUI Preview 和导出的 HTML 必须呈现一致的效果，避免用户在工作流中调整参数后得到不同的最终制品。

## 执行任务

- [ ] 检查 Preview 与 Exporter 是否使用同一个 SDK 构建版本。
- [ ] 检查 Scene Manifest 是否存在二次转换。
- [ ] 检查默认参数是否一致。
- [ ] 检查纹理压缩及转换是否一致。
- [ ] 检查颜色空间是否一致。
- [ ] 检查 Alpha 处理是否一致。
- [ ] 检查实际渲染分辨率及 Device Pixel Ratio。
- [ ] 检查 CSS 透视及裁剪规则是否一致。
- [ ] 检查角度输入映射是否一致。
- [ ] 检查导出 HTML 是否使用过期的 SDK Bundle。
- [ ] 检查断网及关闭 ComfyUI 后的 HTML 运行结果。

## 验收条件

```text
同一个 IR_SCENE
    ├── ComfyUI Preview
    ├── Standalone Viewer
    └── Exported HTML
```

在相同渲染分辨率、时间、观察角度及配置下，三者应当产生一致的 Canvas 渲染结果。

对于宿主 CSS 或显示尺寸导致的差异，应单独验证，不能将其与 SDK 渲染差异混为一谈。

---

# 12. FIX-09：修复真实素材示例工作流

## 问题

现有几何图形示例只能证明功能存在，不能证明产品效果可用。

## 执行任务

保留现有几何测试素材用于自动化测试，同时修正已有示例工作流，增加真实视觉素材版本。

| 工作流 | 修复重点 |
|---|---|
| `holo_card` | 达到原版 Holo Card 光学效果 |
| `material_holo_card` | 局部材质与镭射范围 |
| `parallax_scene` | 自然空间层次 |
| `lenticular_card` | 多形态切换 |
| `motion_lenticular` | 连续动画帧切换 |
| `animated_card` | 时间驱动动画 |
| `character_viewer` | 主体细节及透明边缘 |

## 配置修复

- [ ] 修正默认 Parallax 参数。
- [ ] 修正背景缩放及 Overscan。
- [ ] 修正 Holographic 默认参数。
- [ ] 修正 Glow 默认参数。
- [ ] 修正 Bloom 默认参数。
- [ ] 修正光栅过渡宽度。
- [ ] 修正光栅条纹密度。
- [ ] 修正默认画布分辨率。

默认参数必须基于实际效果调校，而不是使用未经验证的经验数值。

真实素材应至少包含 1024×1536 分辨率的版本，不得只使用 320×480 的低分辨率示例进行视觉验收。

本阶段不新增高级组合节点，不重构工作流接口，仅修复已有工作流的效果。

---

# 13. FIX-10：完整视觉回归验收

## 13.1 生成对比报告

每个测试场景生成三组对比：

| Original Holo Card | InteractiveRender Before | InteractiveRender After |
|---|---|---|
| 原版效果 | 修复前效果 | 修复后效果 |

每组对比使用相同素材、观察角度及等效渲染参数。

## 13.2 验收矩阵

| 验收项 | 判定标准 |
|---|---|
| 基础颜色 | 无异常偏色 |
| 图像清晰度 | 无非预期模糊 |
| Alpha | 无黑边、白边 |
| 背景 | 无露边 |
| 主体 | 空间感自然 |
| 边框 | 无异常漂移 |
| 镭射 | 具备角度相关的光学质感 |
| Glitter | 具有合理的颗粒效果 |
| Glare | 高光自然 |
| HDR | 无非预期亮度截断 |
| Bloom | 具有多尺度层次 |
| Mask | 作用范围准确 |
| 遮挡 | 发光及图层遮挡正确 |
| 翻面 | 动画流畅 |
| 光栅 | 无非预期跳帧 |
| Preview | 与导出结果一致 |
| HTML | 可以独立离线运行 |
| 性能 | 无不可接受的回归 |
| 资源释放 | 无持续性资源泄漏 |

## 13.3 验收方式

同时执行：

- 原有 Unit Test、Integration Test、E2E Test。
- 新增 Visual Regression Test。
- 基础图像像素级比较。
- 原版与修复版的 SSIM 辅助比较。
- 连续角度扫描测试。
- 交互过程视频对比。
- 真实素材的人工视觉审核。

SSIM 仅用于辅助判断，不得通过单一相似度指标认定全息光学效果已经恢复。

---

# 14. Agent 执行规则

每个 FIX 任务严格按照以下流程执行：

```mermaid
flowchart TD
    A[读取当前代码] --> B[复现问题]
    B --> C[对比原版算法]
    C --> D[确定根本原因]
    D --> E[保存修复前结果]
    E --> F[最小化修改]
    F --> G[执行自动化测试]
    G --> H[生成视觉对比]
    H --> I{是否达到验收条件}
    I -- 否 --> C
    I -- 是 --> J[提交代码与测试结果]
    J --> K[进入下一项修复]
```

### 每个任务的报告格式

```markdown
## FIX-XX: Task Name

### Status
TODO / IN_PROGRESS / IMPLEMENTED / VERIFIED / BLOCKED

### Problem
实际复现的问题。

### Root Cause
通过源码和测试确认的根本原因。

### Reference Implementation
原版对应文件、函数及算法。

### Changes
实际修改的文件和逻辑。

### Before
修复前截图或视频路径。

### After
修复后截图或视频路径。

### Comparison
原版、修复前、修复后的差异。

### Test Results
实际执行的测试命令及结果。

### Remaining Issues
仍未解决的问题。

### Acceptance
PASS / FAIL
```

### Git 提交规则

每个独立修复任务单独提交，禁止将所有修复混入一次大型重构。

```text
test: establish holo-card visual reference fixtures
fix(renderer): correct alpha composition and color mapping
fix(renderer): restore reference parallax and clipping
fix(shader): restore holographic optical effects
fix(renderer): restore hdr and dual-scale bloom
fix(material): correct emission masks and occlusion
fix(viewer): restore smooth card interaction
fix(lenticular): correct frame mapping and stripe rendering
fix(export): ensure preview and html rendering consistency
fix(examples): calibrate real-world visual workflows
test: complete visual regression validation
```

如果某个任务失败，保留失败记录并停止依赖该任务的后续开发，不得通过增加其他效果补偿未解决的底层问题。

---

# 15. 本阶段禁止事项

| 禁止事项 | 原因 |
|---|---|
| 开发 P5 功能 | 当前渲染质量尚未达标 |
| 重构全部 Scene Spec | 不属于当前问题 |
| 新增大量节点 | 无法解决底层渲染退化 |
| 引入 Three.js 或 PixiJS | 尚未证明现有 WebGL2 无法解决问题 |
| 开发独立编辑器 | 与本次修复无关 |
| 开发动态壁纸宿主 | 与本次修复无关 |
| 增加视频图层 | 与本次修复无关 |
| 增加 Depth Map | 不应用新功能弥补现有视差问题 |
| 新增第二套产品 Renderer | 避免绕过现有通用 Renderer 的缺陷 |
| 修改参考截图以通过测试 | 破坏视觉基线 |
| 仅使用几何素材验收 | 无法证明真实产品质量 |

允许将原版 Renderer 保留在测试目录中作为参考实现，但不得将其作为第二套生产 Renderer 长期维护。

---

# 16. 最终完成标准

P4.5 只有在以下条件全部满足后才能关闭。

- [ ] 原版 Holo Card 视觉基线已建立。
- [ ] 基础图像颜色及 Alpha 正确。
- [ ] 原版视差和裁剪效果得到恢复。
- [ ] 完整全息光学效果得到恢复。
- [ ] HDR、Emission、Near Bloom、Wide Bloom 正常工作。
- [ ] 材质 Mask 与遮挡关系正确。
- [ ] 卡片旋转、回中、翻面交互流畅。
- [ ] 光栅卡不存在非预期帧间跳变。
- [ ] Preview、Standalone Viewer、HTML 渲染一致。
- [ ] 真实素材工作流达到可用视觉质量。
- [ ] 原有功能测试全部通过。
- [ ] 已提供修复前后的视觉对比报告。
- [ ] 最终效果通过人工视觉验收。

**本次修复的核心标准不是新增了多少功能、通过了多少测试，而是使用完全相同的素材，InteractiveRender 能否达到原版 Holo Card 的视觉质量，同时保留现有通用图层架构。**

本计划基于前面已经发现的源码差异制定。具体根因、参数和修复效果仍需要 Agent 在 FIX-00 建立基线后逐项复现确认，不应未经验证直接批量修改所有 Shader。