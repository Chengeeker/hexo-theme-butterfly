# Butterfly（个人定制分支 `5.7.3-cm.2`）

本分支基于上游 [jerryc127/hexo-theme-butterfly](https://github.com/jerryc127/hexo-theme-butterfly) `5.7.3`（`dev`），保留上游原有许可与文档，仅增量集成通用主题层改进，不包含任何个人文章、壁纸或独立插件源码。

## 环境要求

- **Hexo**：`8.x` 及以上（已于 `8.1.2` 验证，旧版本不保证兼容）
- **Node.js**：`22 LTS` 及以上（CI 已于 `22`、本机已于 `26.x` 验证）
- **渲染器**：`hexo-renderer-pug` `3.x`、`hexo-renderer-stylus` `3.x`

> **安装说明**：本定制分支未发布至 npm，请通过 Git 克隆安装（避免误装上游 `hexo-theme-butterfly`）：
>
> ```bash
> git clone -b dev --depth 1 https://github.com/Chengeeker/hexo-theme-butterfly.git themes/butterfly
> ```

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
4. **移动端 UI 与交互增强**（`_config.yml`：`mobile_ui.enable`，默认 `true`）
   - **侧边栏抽屉重构**：宽度收敛至 `min(76vw, 292px)`，支持 `safe-area-inset-*` 安全区、内联 SVG `×` 关闭按钮、跟手右滑关闭（Swipe-to-Dismiss）、滚动穿透锁定及当前页面高亮
   - **PJAX 安全返回键拦截**：在 `capture` 阶段接管 `popstate`，统一管理侧边栏、本地搜索弹窗、移动端文章目录 TOC 与液态玻璃面板，按返回键只关闭最顶层浮层，不退出网站或误重载
   - **点击响应与跳转提速**：点击即收起抽屉/搜索框，增加顶部加载进度条、`drawer-open` 与 `touchstart` 预取、PJAX HTML 内存缓存及并发请求复用
   - **全站移动端细节与液态玻璃联动**：移动端 TOC 磨砂遮罩、搜索弹窗 `100dvh` 弹性布局、顶栏/分页按钮触控热区扩大、禁用触屏黏滞 hover、短入场动画与 `100dvh` 首屏；自动兼容 `Hexo-Butterfly-Glass` 液态玻璃系统（随开关联动，独立使用时自动回退原生配色）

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
