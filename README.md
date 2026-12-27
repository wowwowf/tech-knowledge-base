# wowwowf 的个人技术知识库

用简体中文记录 AI 与 Agent、Unity 引擎、软件架构与 AI 工程管理三个方向的学习笔记。站点使用 Astro、Starlight 和 Pagefind，在构建时生成静态网页与全文搜索索引。首次访问默认使用深色主题，也可以切换到浅色或跟随系统。

**发布地址**　[https://wowwowf.github.io/tech-knowledge-base/](https://wowwowf.github.io/tech-knowledge-base/)（首次部署成功后可用）

## 本地运行

使用 Node.js 24 和 npm。在仓库根目录执行以下命令。

```sh
npm ci
npm run dev
```

按终端提示打开带有 `/tech-knowledge-base/` 的网址。开发模式会自动刷新页面。要测试全文搜索，请先构建并预览生产版本。

```sh
npm run build
npm run preview
```

预览默认地址为 [http://localhost:4321/tech-knowledge-base/](http://localhost:4321/tech-knowledge-base/)。端口被占用时，以终端输出为准。可用 `Ctrl+C` 停止前台服务。

## 目录

```text
tech-knowledge-base/
├── .github/workflows/deploy.yml    GitHub Pages 构建与部署
├── public/
│   ├── assets/images/stack.svg     首页插图，公共图片目录
│   └── favicon.svg                 浏览器与站点图标
├── src/
│   ├── content/
│   │   ├── docs/
│   │   │   ├── index.md           首页标题与简介
│   │   │   ├── 404.md             找不到页面时返回首页
│   │   │   ├── AI/
│   │   │   │   ├── index.md
│   │   │   │   ├── LLM/index.md
│   │   │   │   └── Agent/index.md
│   │   │   ├── Unity/index.md
│   │   │   ├── Architecture/index.md
│   │   │   └── About/index.md
│   │   └── i18n/zh-CN.json        搜索界面中文文案
│   ├── components/                首页、目录、侧栏、站名和主题
│   ├── styles/site.css            颜色、排版与响应式布局
│   ├── content.config.ts          Markdown 元数据校验
│   └── library.ts                 分类顺序、导航层级与链接
├── astro.config.mjs               网址、项目路径与主题配置
├── package.json
├── package-lock.json
├── tsconfig.json
├── .gitignore
└── README.md
```

## 写一篇笔记

1. 在对应分类内新建 `.md` 文件，例如 `src/content/docs/AI/Agent/my-note.md`。文件名建议用小写英文和连字符。
2. 添加下方的元数据并撰写正文。标题从 `title` 生成，正文从二级标题开始。将 `draft: true` 保留到准备发布时，再改为 `false` 或删除该行。
3. 在开发模式下查看排版。发布前用生产预览检查图片、链接和搜索。

```markdown
---
title: 笔记标题
description: 一句话说明这篇笔记记录了什么
draft: true
---

## 背景

## 操作过程

## 验证结果
```

写普通笔记时只需填写 `title`。如果需要控制排序，可添加 `sidebar.order`，数字越小越靠前。分类下的新笔记在构建时自动进入对应目录和搜索索引。新建子目录时可以添加 `index.md` 作为可点击的目录页。若新建一级分类，还需在 `src/library.ts` 的 `topics` 列表中登记分类路径、图标和颜色。

**草稿可见性**　`draft: true` 只会将页面排除在生产构建之外。公开仓库中的 Markdown 源文件仍然可见，请勿提交敏感内容。

### 首页最近更新

需要展示某篇笔记时，在文件顶部的元数据里增加以下字段，并换成实际日期和变更摘要。首页按日期倒序显示最多五个页面，每页保留一条最新记录。

```yaml
update:
  date: "2026-12-27"
  note: 添加知识库使用指南
```

### 图片和代码

将公共图片放入 `public/assets/images/`。在 Markdown 中使用带仓库前缀的图片路径，例如 `![站点插图](/tech-knowledge-base/assets/images/stack.svg)`。页面间链接可使用相对路径，生成的网址为小写并带末尾斜杠。

使用三个反引号包裹代码，开头注明语言（如 `python`、`ts` 或 `bash`）。Starlight 会生成语法高亮和复制按钮。

## GitHub Pages 部署

1. 在[仓库的 Pages 设置](https://github.com/wowwowf/tech-knowledge-base/settings/pages)中，将 **Build and deployment → Source** 设为 **GitHub Actions**。工作流已包含在仓库中，可以跳过模板。
2. 确认发布内容后，将源文件和 `package-lock.json` 推送到 `main`。工作流会执行 `npm ci` 和 `npm run build`，检查首页与搜索索引，再将 `dist/` 上传至 Pages。
3. 在 [Actions](https://github.com/wowwowf/tech-knowledge-base/actions) 查看 **Deploy to GitHub Pages**。如首次推送后才启用 Pages，可选择 **Run workflow → main** 重新执行。
4. 部署完成后，从工作流的部署链接打开站点，检查首页、子页面和搜索。后续推送到 `main` 会自动重新发布。

构建产物 `dist/`、本地依赖和缓存均由 Git 忽略。发布流程使用 GitHub 提供的凭据，不需要在仓库中存放个人令牌。

[Starlight 写作指南](https://starlight.astro.build/zh-cn/guides/authoring-content/) · [全文搜索](https://starlight.astro.build/zh-cn/guides/site-search/) · [GitHub Pages 发布源设置](https://docs.github.com/zh/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
