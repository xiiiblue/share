# 临时页面分享

本仓库保存临时分享用的 HTML 材料。GitHub Pages 从 `main` 分支的 `docs/` 目录发布，入口为 `https://www.bluexiii.com/share/`。入口页不展示材料列表。

## 标准化模板与品牌规范

- **标准模板**：默认使用 `templates/editorial-brief/`（浅瓷白极简编辑风，零外部依赖、支持打印/PDF、滚动导航高亮、对比决策表与会中决策卡；带交互原型的示范页见 `docs/brief-60dd220e21a4/`）。完整协作与样式约定见 [AGENTS.md](AGENTS.md)。
- **HiveOS 官方 LOGO 要求**：凡是 `hive-os` 相关的分享材料，**必须直接复用 `templates/editorial-brief/assets/hive-os/` 中的官方 LOGO（`hive-logo.png`、`hive-logo-dark.png`、`favicon.svg`），不要再自行制作或绘制 LOGO**。

## 发布与安全约定

- 新材料放在 `docs/<独立短标识>/index.html`（推荐 `brief-<12位随机十六进制>`）。HTML 必须使用 `noindex, nofollow`，目录名避免包含敏感内容。推送后直接分享对应的 `/share/<独立短标识>/` 链接。
- 更新材料时沿用原目录。撤下材料时删除该目录并确认线上链接已失效。
- 公开仓库的文件与历史可查看。仅存放允许公开访问的脱敏材料，指定人员才能阅读的材料使用带权限的渠道。
