# 晚风手记 · FFNight

一个橙色阳光风格的 Astro 个人博客，部署在 GitHub Pages：`https://frostfishc.github.io/`。

站点使用 Astro 静态输出、Markdown 内容集合和原生 CSS 主题变量。内容组件只负责语义结构，主题与布局通过 `data-theme` / `data-layout` 切换。

## 当前包含

- 首页：个人近况项目、单篇精选文章、博客地图、关于我名片
- 文章归档：高频标签、可搜索的完整标签抽屉、按使用次数排序
- 文章详情：目录、阅读进度、上一篇/下一篇
- 关于页：简历式展示，包含项目经历、关键成果、技能栈与教育背景
- 右上角主题按钮：4 套配色 × 3 种布局，选择保存在浏览器本地
- 文章内容：`src/content/blog/` 下的 Markdown 文件，由 Astro Content Collections 管理

## 本地运行

```bash
pnpm install
pnpm dev
```

按项目约定，也可以用后台模式启动开发服务器：

```bash
pnpm astro dev --background
pnpm astro dev status
pnpm astro dev logs
pnpm astro dev stop
```

构建静态站点：

```bash
pnpm build
```

本地预览构建产物：

```bash
pnpm preview
```

## 写新文章

在 `src/content/blog/` 新建 `.md` 文件即可，文件名就是文章 URL 的 slug。frontmatter 示例：

```yaml
---
title: "文章标题"
excerpt: "一句话摘要，用于卡片和首页精选。"
date: 2026-03-12
readMinutes: 6
category: "技术"
tags: ["C++", "算法"]
featured: true
# cover 可省略；不填时会按分类和 slug 自动生成渐变与标记
cover:
  from: "#ffcf66"
  to: "#ff7a45"
  glyph: "☀️"
  image: "/images/example.jpg"
---
```

字段说明：

- `title`：标题
- `excerpt`：摘要
- `date`：发布日期，建议 `YYYY-MM-DD`
- `readMinutes`：预计阅读分钟数
- `category`：分类，用于博客地图
- `tags`：标签数组，用于归档页筛选
- `featured`：可选，设为 `true` 时首页优先展示
- `cover`：可选。`from/to/glyph` 定义渐变和小标记；`image` 可填真实封面图路径；完全不写时自动生成渐变与分类标记
- `slug`：可选，显式指定 URL；不填则使用文件名

新增 Markdown 文件后，开发服务器会自动重新同步内容集合。

## 主题与布局扩展

1. 在 `src/themes/registry.ts` 的 `themes` 数组新增配色项，在 `layouts` 数组新增布局项。
2. 在 `src/styles/global.css` 中添加对应的 `html[data-theme='新id']` 变量组，或 `html[data-layout='新id']` 布局规则。
3. 页面和文章内容无需修改。

主题切换按钮在 `src/components/ThemeSwitcher.astro`，首屏防闪烁脚本在 `src/layouts/Layout.astro`。

首屏 8-bit 文字使用方舟像素字体（Ark Pixel Font）12px 比例/等宽版本，依据 SIL Open Font License 1.1 随站点部署；字体文件在 `public/fonts/`，许可证见 `public/fonts/OFL-ark-pixel.txt`。

## 部署到 GitHub Pages

本仓库是用户站点仓库 `frostfishc.github.io`，部署地址为根路径，因此不需要设置 Astro 的 `base`。

部署步骤：

1. 将本仓库推送到 GitHub：仓库名为 `frostfishc.github.io`，分支为 `main`。
2. 在 GitHub 仓库中打开 **Settings → Pages**。
3. 将 **Build and deployment → Source** 设置为 **GitHub Actions**。
4. 以后每次推送到 `main`，`.github/workflows/deploy.yml` 都会自动构建并发布站点。

工作流使用 Astro 官方 Action `withastro/action`，并通过仓库中的 `pnpm-lock.yaml` 自动识别 pnpm。

## 主要文件

- `src/content.config.ts`：内容集合定义与 frontmatter schema
- `src/content/blog/`：Markdown 文章
- `src/data/posts.ts`：内容集合读取层
- `src/data/resume.ts`：关于页与首页个人内容
- `src/site.config.ts`：站点名称、作者、导航和社交链接
- `src/styles/global.css`：全局样式、主题变量和布局变体
- `astro.config.mjs`：站点地址配置
- `.github/workflows/deploy.yml`：GitHub Pages 部署工作流
