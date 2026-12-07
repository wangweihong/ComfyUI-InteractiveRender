# 示例工作流

01–09 为完整 ComfyUI UI JSON；对应 .api.json 可用于 /prompt API。项目的 scripts/create-workflows.mjs 使用实际本地 ComfyUI 节点注册创建并序列化 UI 工作流，而非手工猜测端口。

用户目录统一为 002 i2i/交互式引擎。图层/序列素材在 input/interactive-render，源图与帧位于画布最左侧；往右是图层、行为/效果、Merge、Scene、预览与导出。每个节点标题包含简洁中文用途，Note 保存技术来源 URL。

06 和 07 读取同一组 16 帧，分别以 yaw 和 time 驱动；09 为 9:16 内容示例。10_dynamic_poster（视频背景）属于未开始的 P2，不提供占位工作流。

参数仍位于对应功能节点的有效控件中。当前未额外引入独立编辑器或一套无效的装饰参数面板；替换 Load Image 素材需保持辅助 Mask 与源尺寸一致。
