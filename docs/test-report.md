# 0.1.0 验收报告

日期：2026-12-07，Asia/Shanghai。完整命令、限制与性能方法以 progress.md 为准。

| 检查 | 最终结果 |
|---|---|
| Python（17 单元 + 11 实际集成） | 28 passed |
| 仓库 Vitest | 9 passed |
| 独立 SDK 构建及纯 TypeScript 测试 | 构建成功，8 passed |
| Chromium / Firefox 桌面基线 | 46 passed |
| 本地完整扩展 Chromium 动态工作流 | 恢复及交互通过 |
| 本地完整扩展 Firefox | BLOCKED，180 秒仍未完成初始化 |
| 移动真机 / Safari / 实际传感器 | 未验证 |

六类内容均由同一 Renderer 的不同 Manifest 驱动：03 全息闪卡、05 光栅卡、06 动画光栅卡、02 五层 2.5D 场景、08 无卡片角色展示、09 9:16 动态场景。06 与 07 真实生产记录的 16 帧 Source 相同；后者以 time 驱动。

浏览器断言覆盖：顺序及线性混合、Straight Alpha 边缘、旋转/缩放/位置、独立视差、失败加载保留旧场景、释放 GPU 对象、HDR 切换分辨率稳定、镭射遮罩区域、Bloom、角度端点与三种过渡、时间帧、同步辅助遮罩、内存预算、离线请求为零、DOM 可见性和实际触摸事件。Scene Schema 拒绝未知字段/版本/效果、非法路径及竞争帧驱动器；HTML 注入与缺失素材在 Python 测试中被检查。

安全与离线：构建时生成校验器，无 eval；Manifest 不含代码入口；HTML JSON 转义 `< > &`，标题转义；ZIP 不解压到用户文件系统，限制压缩/展开大小；自包含 Viewer 与 HTML 的 CSP 禁止外部连接。Scene Package 不携带 Python、Tensor、Workflow 或 WebGL 对象。

原始 Holo Card 对比使用固定 commit 的原 renderer/viewer 和项目自产几何图。新例子为 7 层通用配置。已检查颜色组合、轮廓/光效和前后面；没有将几何测试夹具描述为商业 AI 画质验收，也不宣称原实现逐像素视觉一致。

所有尚未验证的设备/性能路径仍保留未验证状态；完整扩展 Firefox 的失败没有被忽略或归因某个未经证明的插件。
