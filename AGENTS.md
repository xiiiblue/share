# AGENTS.md

本仓库用于发布临时 HTML 分享材料（GitHub Pages 从 `main` 分支的 `docs/` 目录发布，入口为 `https://www.bluexiii.com/share/`）。向本仓新增或修改分享页面前，须遵守以下约定。

## 1. 标准化页面模板

新建分享页面默认从 `templates/editorial-brief/` 复制起步，沿用同一套 **浅瓷白极简编辑风** 视觉规范（参考示范页：`docs/brief-60dd220e21a4/`）：

- **色彩与层次**：浅瓷白画布（`#faf9f6`）、半透明磨砂浅色顶栏、深曜石灰正文（`#111318`）、克制的钴蓝交互强调色（`#2f54eb`）与纯白卡片阴影层次。
- **图标规范**：界面与正文章节统一使用 1.75px 线宽的线性内联 SVG 图标，**不使用 Emoji 充当界面图标**。
- **零外部依赖**：所有 CSS、JS、SVG 和图片均随该分享目录本地自包含，不引入外部 CDN 字体、样式或脚本；保留 `@media print` 打印与导出 PDF 支持。
- **交互原型场景**：若页面包含高保真交互原型，可复刻 `docs/brief-60dd220e21a4/` 的展台边框、深浅色切换、全屏演示与窄屏防挤压做法。

## 2. HiveOS 官方 LOGO 硬性要求

- **凡是 `hive-os` 相关的分享材料，必须直接使用 `hive-os` 自己的官方 LOGO，严禁自行绘制、拼凑或重新制作 LOGO。**
- 官方素材已固定保存在 `templates/editorial-brief/assets/hive-os/`，新建 `hive-os` 相关页面时直接复制到目标目录的 `assets/` 下使用：
  - 浅色顶栏 / 浅色背景：`hive-logo.png`
  - 深色背景 / 深色工作台：`hive-logo-dark.png`
  - 浏览器标签页图标：`favicon.svg`
- 非 `hive-os` 主题的材料不得误用 HiveOS LOGO，改用纯文字品牌名或对应项目的正式 LOGO。

## 3. 目录命名、防收录与公开安全

- 新材料放在 `docs/brief-<12位随机十六进制>/index.html`（可用 `openssl rand -hex 6` 生成），目录名不得包含敏感词；推送后直接分享 `https://www.bluexiii.com/share/brief-<标识>/`。
- HTML `<head>` 必须包含 `<meta name="robots" content="noindex, nofollow">` 和 `<meta name="referrer" content="no-referrer">`。
- 更新已有材料时沿用原目录（保持分享链接不变）；撤下材料时直接删除对应目录。
- 本仓为公开仓库，文件与 Git 历史均可查看：**严禁写入内网 IP、真实账号密码/凭据、员工隐私或未脱敏的敏感业务数据**，示例数据统一脱敏处理。
- 修改与提交前先检查 `git status`，只暂存本次目标目录，不批量暂存无关文件；包含脚本时先执行 `node --check`。
