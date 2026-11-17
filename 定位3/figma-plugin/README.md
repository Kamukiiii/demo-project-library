# PinkLocate Demo Export

这是一个 Figma 开发插件，用于把当前 Demo 的 Map Tracker 页面生成为可编辑图层。

## 在 Figma 中运行

1. 打开目标 Figma 文件，并确保你有编辑权限。
2. 打开 **菜单 → Plugins → Development → Import plugin from manifest...**。
3. 选择本目录下的 `manifest.json`。
4. 在 **Plugins → Development → PinkLocate Demo Export** 中运行插件。

插件会在当前页面创建一个 `Map Tracker - PinkLocate Demo` Frame。地图区域、道路、标题、按钮、Alice 卡片和底部 Tab 都是独立的 Figma 图层，可以分别编辑。

这是基于 Demo 结构的可编辑重建，不是截图导入；地图底图使用可编辑的矢量占位道路和区域。
