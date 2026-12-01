<h1 align="center">Hexo Theme Ringo</h1>

<p align="center">
<img alt="Version" src="https://img.shields.io/github/v/release/HeliumOI/hexo-theme-ringo?color=%235755d9&include_prereleases&label=version&style=flat-square">
<a href="https://sophonci117.me" target="_blank"><img alt="Author" src="https://img.shields.io/badge/Author-HeliumOI-b68469.svg?style=flat-square"/></a>
<a href="https://hexo.io" target="_blank"><img alt="Hexo" src="https://img.shields.io/badge/hexo-8.x-0e83cd.svg?style=flat-square"/></a>
<a href="https://nodejs.org/" target="_blank"><img alt="node.js" src="https://img.shields.io/badge/node.js-20.19%2B-43853d.svg?style=flat-square"/></a>
<img alt="GitHub repo size" src="https://img.shields.io/github/repo-size/HeliumOI/hexo-theme-ringo?style=flat-square">
</p>

## Introduction 介绍

一个朴素的 Hexo 主题，移植自 [memset0](https://github.com/memset0) 开发的 Typecho 主题 [typecho-theme-ringo](https://github.com/memset0/typecho-theme-ringo)。

## Preview 预览

- [Hexo-Theme-Ringo](https://ringo.sophonci117.me/)

![](https://cdn.jsdelivr.net/gh/HeliumOI/imghost@latest/ringo-demo.png)

## 安装与使用 / Installation & Usage

### 1. 环境准备

- [Node.js](https://nodejs.org/)：Hexo 8 要求 >= 20.19.0，推荐 Node.js 22 或 24 LTS。
- [Git](https://git-scm.com/)：用于下载和更新主题。
- Hexo：推荐使用 8.x，已确认兼容 Hexo 8.1.2。其他版本的兼容性不作保证。

```bash
node -v
npm -v
git --version
```

### 2. 创建博客（已有 Hexo 博客可跳过）

在准备存放博客的目录中执行：

<!-- test:init -->
```bash
npx --yes --package=hexo-cli@4 hexo init blog
cd blog
npm install
```

除非另有说明，后续命令均在博客根目录（包含 `_config.yml` 和 `package.json` 的目录）中执行。

### 3. 下载主题并安装依赖

<!-- test:install -->
```bash
git clone https://github.com/HeliumOI/hexo-theme-ringo.git themes/ringo
npm install hexo@8.1.2 hexo-renderer-ejs@^2 hexo-renderer-stylus@^3 hexo-renderer-marked@^7 hexo-generator-index@^4 hexo-generator-archive@^2 hexo-generator-category@^2 hexo-generator-tag@^2 hexo-server@^3
```

上述命令适用于新建博客，使用 Hexo 8.1.2 及其配套的渲染器、生成器和本地预览服务器。如果已有 Hexo 博客，只需安装缺少的依赖；升级 Hexo 前请先备份站点并确认现有插件的兼容性。所有依赖均安装在博客根目录，无需在 `themes/ringo` 内执行 `npm install`。

也可以从 [Releases](https://github.com/HeliumOI/hexo-theme-ringo/releases) 下载指定版本的源码压缩包（ZIP），将其内容解压到 `themes/ringo`，再执行上述依赖安装命令。请确保 `themes/ringo/_config.yml` 存在，避免多嵌套一层目录。

### 4. 启用主题

编辑博客根目录的 `_config.yml`，找到并修改对应配置项（不要重复添加同名键）。站点名称、作者和 URL 请替换成自己的信息：

<!-- test:site-config -->
```yaml
title: My Blog
author: Your Name
language: zh-CN
url: https://example.com/
theme: ringo
syntax_highlighter: # 留空，关闭 Hexo 内置代码高亮
```

Ringo 使用客户端 Highlight.js 或 Prettify 进行代码高亮。为避免重复处理代码块，请关闭 Hexo 内置的代码高亮功能：Hexo 7 及以上版本将 `syntax_highlighter` 留空；若使用 Hexo 6 或更早版本，则设置 `highlight.enable: false` 和 `prismjs.enable: false`。建议使用上文推荐的 Hexo 版本。

如果部署到 GitHub Pages 项目站点等子目录，设置实际的站点 URL，例如 `https://username.github.io/repository/`，并确保 `root`（如果显式设置）与子目录一致。

### 5. 自定义主题

推荐在博客根目录创建 `_config.ringo.yml`，仅填写需要自定义的选项。Hexo 会将其与主题默认配置合并，未指定的选项沿用默认值。这样可以在更新主题时保留个人配置。完整选项见 [主题默认配置](_config.yml)。以下是一个配置示例，其中 `footer.owner.since` 可改为博客创建年份。

<!-- test:theme-config -->
```yaml
menu:
  首页: /
  归档: /archives/
  分类: /categories/
  标签: /tags/
  关于: /about/
  友情链接: /friends/

highlight:
  enable: true
  theme: default

prettify:
  enable: false

footer:
  owner:
    enable: true
    since: 2026

busuanzi:
  enable: false

comments:
  use:
```

- **代码高亮**：Highlight.js 和 Prettify 二选一，避免同时开启。
- **数学公式**：将 `mathjax.enable` 设为 `true` 后，`mathjax.per_page: true` 会在全站加载 MathJax；若希望仅在指定文章或页面中加载，请将 `mathjax.per_page` 设为 `false`，并在相应文章或页面的 Front Matter 中添加 `mathjax: true`。
- **图片功能**：使用 `lazyload.enable`、`viewerjs` 和 `fancybox` 控制。
- **评论及统计**：通过 `comments.use` 选择评论系统，并填写对应服务的配置；不需要的服务可留空或关闭。请勿填写不应公开的密钥或其他私密信息，因为相关配置可能出现在生成的 HTML 中。

### 6. 创建文章和独立页面

<!-- test:new -->
```bash
npx hexo new "Hello Ringo"
npx hexo new page about
npx hexo new page categories
npx hexo new page tags
npx hexo new page friends
```

文章存放于 `source/_posts/`，独立页面存放于 `source/<页面名称>/index.md`。对于以下四种专用页面，请在对应文件顶部的 Front Matter（YAML 元数据）中添加 `type` 字段：

| 文件 | type | 访问路径（相对站点根目录） |
| --- | --- | --- |
| `source/about/index.md` | `about` | `/about/` |
| `source/categories/index.md` | `categories` | `/categories/` |
| `source/tags/index.md` | `tags` | `/tags/` |
| `source/friends/index.md` | `friends` | `/friends/` |

例如，关于页面的内容可以写成：

<!-- test:about -->
```markdown
---
title: 关于
type: about
---

你好，这是我的个人博客。
```

分类页和标签页自动读取文章的分类和标签；归档页由 Hexo 生成器创建，不需要手动新建。普通独立页面不需要指定 `type`。

友情链接需要在博客的 `source/_data/links.yml` 中填写数据（如果目录不存在请自行创建）：

<!-- test:links -->
```yaml
示例博客:
  url: https://example.org/
  img: https://example.org/avatar.png
  text: 一个示例友情链接
```

### 7. 本地预览与生成

<!-- test:build -->
```bash
npx hexo clean
npx hexo generate
```

<!-- test:server -->
```bash
npx hexo server
```

在浏览器中打开 [http://localhost:4000/](http://localhost:4000/) 预览博客，按 Ctrl+C 停止本地服务器。生成的静态文件位于博客根目录的 `public/`，可部署至 GitHub Pages、Cloudflare Pages 或其他静态网站托管平台。使用 `hexo deploy` 时需另外安装并配置对应的部署插件，详见 [Hexo 部署文档](https://hexo.io/zh-cn/docs/one-command-deployment)。

### 8. 更新主题

如果通过 Git 克隆主题并跟踪默认分支，在博客根目录执行：

```bash
git -C themes/ringo pull --ff-only
npx hexo clean
npx hexo generate
```

如果使用 ZIP 安装，可从 Releases 下载新版本并替换主题文件；如果使用 Git 检出固定标签，则先获取新标签，再切换至所需版本。更新前请备份个人配置和自行修改的文件。推荐将个人配置保存在 `_config.ringo.yml` 中。

### 9. 常见问题

| 现象 | 排查方法 |
| --- | --- |
| 页面空白或 EJS 渲染错误 | 确认主题目录正确、`theme: ringo` 已设置，且博客安装了 EJS 渲染器 |
| 页面没有样式 | 检查 Stylus 渲染器及 `public/css/ringo.css` 是否存在 |
| 代码块出现重复高亮 | 关闭 Hexo 内置高亮，并在 Ringo 中只启用一个高亮方案 |
| 分类、标签或友链页面无法访问 | 按第 6 步创建页面并设置正确的 `type` |
| 修改配置没有生效 | 检查配置文件的位置及 YAML 缩进，重新执行 clean 和 generate |
| 第三方脚本无法加载 | 检查浏览器控制台、网络及 CDN 或服务配置 |

更多 Hexo 基础操作见 [官方文档](https://hexo.io/zh-cn/docs/)。

## Feature 特性 🕊️

- [x] 归档、标签、分类页面
- [x] i18n 支持
- [x] 访问次数统计
- [x] 回到顶部按钮
- [x] 数学公式（MathJax）
- [x] 代码高亮（Highlight.js / Prettify）
- [x] 图片（Viewer.js）
- [x] 无 jQuery，纯原生 JavaScript
- [x] 评论系统（Gitalk / Disqus / Valine / Livere）
- [x] 页脚备案信息
- [x] Analytics（Google / Baidu / Tencent / CNZZ / Cloudflare / Microsoft Clarity）
- [x] 图片 Lazyload（vanilla-lazyload）
- [x] 站长验证（Site Verification）
- [x] 友情链接页面
- [ ] 文章目录
- [ ] 全局搜索

## License 许可证

[![license](https://img.shields.io/github/license/HeliumOI/hexo-theme-ringo.svg?style=flat-square)](https://github.com/HeliumOI/hexo-theme-ringo/blob/master/LICENSE)

Open sourced under the GPL v3.0 license.

根据 GPL V3.0 许可证开源。

## 开发与测试 / Development & Testing

如果你希望参与主题开发，可在主题仓库根目录运行 `npm test`，检查 Hexo 8.1.2 下的静态站点生成结果。Linux 环境下还可运行 `bash test/install-guide.sh` 检查安装流程与本地预览。两项测试均需要网络连接，并在独立的临时目录中运行，无需准备现有博客。

欢迎通过 [Issues](https://github.com/HeliumOI/hexo-theme-ringo/issues) 反馈问题或提交改进建议。
