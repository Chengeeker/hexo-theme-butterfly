# Butterfly（个人定制分支 `5.7.3-cm.1`）

本分支基于上游 [jerryc127/hexo-theme-butterfly](https://github.com/jerryc127/hexo-theme-butterfly) `5.7.3`（`dev`），保留上游原有许可与文档，仅增量集成通用主题层改进，不包含任何个人文章、壁纸或独立插件源码。

## 环境要求

- **Hexo**：`8.x` 及以上（已于 `8.1.2` 验证，旧版本不保证兼容）
- **Node.js**：`22 LTS` 及以上（CI 已于 `22`、本机已于 `26.x` 验证）
- **渲染器**：`hexo-renderer-pug` `3.x`、`hexo-renderer-stylus` `3.x`

## 相比上游的定制改动

1. **无缝全页壁纸 & 首帧防闪白**（`_config.yml`：`seamless_wallpaper`）
   - 默认 `false`（不影响上游现有站点），设为 `true` 后自动启用：
     - 内联首帧深底防闪（`seamless_wallpaper_fallback_bg`，默认 `#101218`）与 `body` 透明化，`#web_bg` 提到 `z-index: -1`
     - 关闭 `#web_bg.bg-animation`（4 秒 `to_show` 渐显）和 `#page-header` 进场动画
     - 清除 `#page-header.full_page`、`#page-header.not-home-page`、`#footer` 及各自 `::before` 的双重背景叠加（保留文章详情页独立封面 `.post-bg`）
     - 自动预加载远程 `background` 壁纸 URL，并开启 `@view-transition { navigation: auto; }` 平滑跨文档切换
2. **原生「应用中心」标签与样式**（`_config.yml`：`apps_center.enable`）
   - 支持 `{% apps_center %}` 标签，读取站点 `source/_data/apps.yml`（可参考仓库内 `apps.example.yml`）
   - 特性：
     - 按 `category` 自动分组，原生 `<details>` 可折叠 + 「折叠全部 / 展开全部」
     - 内置排序工具栏（默认 **最近更新**，支持切换 `名称 A–Z` / `名称 Z–A` / `最多 Star`，记住用户选择，兼容 PJAX）
     - 右侧上下双按钮：上「详情」跳 GitHub 仓库，下有 `release` 显示「下载」、无 `release` 自动显示「源码」
     - 图标支持 `icon_url` 真实图片或 Font Awesome 徽章回退
3. **图库加载加固**（历史提交 `6ee57a7`）
   - 增强 justified gallery 加载稳定性并补充错误提示

## 独立配套插件（不混入本主题仓库）

以下功能作为独立插件维护，可按需搭配使用：
- [Hexo-Butterfly-Glass](https://github.com/Chengeeker/Hexo-Butterfly-Glass)：模块化液态玻璃系统（含 LucentUI 预设与右侧悬浮自定义面板）
- [New-Aplayer](https://github.com/Chengeeker/New-Aplayer)：支持液态玻璃与边缘停靠的 APlayer 增强版
- [hexo-game-ratings](https://github.com/Chengeeker/hexo-game-ratings)：Steam / Epic / Xbox 玩家评分卡片
- [hexo-cache-refresh](https://github.com/Chengeeker/hexo-cache-refresh)：Hexo + `hexo-offline` 联网优先缓存刷新方案

## 同步上游

```bash
git remote add upstream https://github.com/jerryc127/hexo-theme-butterfly.git
git fetch upstream
git merge upstream/dev
```
