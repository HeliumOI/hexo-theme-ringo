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
- 本主题以 Hexo 8.1.2 为自动化验收基准。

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

以下所有命令均在博客根目录（包含 `_config.yml` 和 `package.json` 的目录）中执行，而不是在主题目录中执行。

### 3. 下载主题并安装依赖

<!-- test:install -->
```bash
git clone https://github.com/HeliumOI/hexo-theme-ringo.git themes/ringo
npm install hexo@8.1.2 hexo-renderer-ejs@^2 hexo-renderer-stylus@^3 hexo-renderer-marked@^7 hexo-generator-index@^4 hexo-generator-archive@^2 hexo-generator-category@^2 hexo-generator-tag@^2 hexo-server@^3
```

上述依赖组合以已验收的 Hexo 8.1.2 为基准。已有博客若使用其他 Hexo 版本，请先备份并检查插件兼容性，再决定是否升级；已安装的兼容依赖无需重复安装。不需要在 `themes/ringo` 内执行 `npm install`。

也可以从 [Releases](https://github.com/HeliumOI/hexo-theme-ringo/releases) 下载指定版本的 ZIP，解压到 `themes/ringo`，确保 `themes/ringo/_config.yml` 直接存在，不要多嵌套一层目录。

### 4. 启用主题

编辑博客根目录的 `_config.yml`，找到并修改对应配置项（不要重复添加同名键）。站点名称、作者和 URL 请替换成自己的信息：

<!-- test:site-config -->
```yaml
title: My Blog
author: Your Name
language: zh-CN
url: https://example.com/
theme: ringo
syntax_highlighter: # empty
```

Hexo 7 及以上通过留空 `syntax_highlighter` 关闭内置代码高亮，否则可能与 Ringo 的客户端高亮重复处理代码块。Hexo 6 及更早版本使用 `highlight.enable: false` 和 `prismjs.enable: false`，旧版本不在本次验收范围内。

如果部署到 GitHub Pages 项目站点等子目录，设置实际的站点 URL，例如 `https://username.github.io/repository/`，并确保 `root`（如果显式设置）与子目录一致。

### 5. 自定义主题

推荐在博客根目录创建 `_config.ringo.yml`，只写需要覆盖的选项。Hexo 会将其与主题默认配置合并；这样更新主题时不会覆盖自己的配置。完整选项见 [主题默认配置](_config.yml)。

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
- **数学公式**：通过 `mathjax.enable` 控制；全站启用时使用 `per_page: true`，若为 false 则在需要公式的页面 Front Matter 中设置 `mathjax: true`。
- **图片功能**：使用 `lazyload.enable`、`viewerjs` 和 `fancybox` 控制。
- **评论及统计**：按默认配置中的服务名称填写自己的参数；不使用时保持留空或关闭。主题生成的 HTML 是公开的，不要在配置中放入私密凭据。第三方服务可用性取决于服务本身。

### 6. 创建文章和独立页面

<!-- test:new -->
```bash
npx hexo new "Hello Ringo"
npx hexo new page about
npx hexo new page categories
npx hexo new page tags
npx hexo new page friends
```

文章存放于 `source/_posts/`，独立页面存放于 `source/<页面名称>/index.md`。分别编辑对应文件顶部的 Front Matter，保留原有日期等字段并添加下列 `type`：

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

浏览器访问 [http://localhost:4000/](http://localhost:4000/) 查看主题，按 Ctrl+C 停止服务器。静态站点输出在博客根目录的 `public/`，可以将其中的内容部署到 GitHub Pages、Cloudflare Pages 或其他静态托管平台。使用 `hexo deploy` 时需另外安装并配置对应的部署插件，详见 [Hexo 部署文档](https://hexo.io/zh-cn/docs/one-command-deployment)。

### 8. 更新主题

使用 Git 下载主题的用户，在博客根目录执行：

```bash
git -C themes/ringo pull --ff-only
npx hexo clean
npx hexo generate
```

如果使用固定版本或 ZIP 安装，则下载新的 Release 并替换主题文件；更新前备份配置及自行修改的文件。使用 `_config.ringo.yml` 可将个人配置与主题源码分离。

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

## 兼容性测试 / Compatibility test

在主题仓库根目录运行 `npm test`。测试在临时目录安装 Hexo 8.1.2 和必要的渲染器、生成器，创建独立的示例站点并检查静态输出，不修改真实博客；需要联网下载 npm 依赖。

CI 还会根据 README 中的安装命令和配置示例创建全新的 Hexo 博客，验证生成的页面、静态资源以及本地 HTTP 预览。测试脚本：[test/install-guide.sh](test/install-guide.sh)。
