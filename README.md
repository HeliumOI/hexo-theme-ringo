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

## Download 下载

```bash
git clone https://github.com/HeliumOI/hexo-theme-ringo.git themes/ringo
```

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

## 安装与配置 / Installation

在博客根目录执行：

```bash
npm install hexo-renderer-ejs@^2 hexo-renderer-stylus@^3
```

站点根目录的 `_config.yml`（不是主题配置文件）中设置：

```yaml
theme: ringo
syntax_highlighter: # empty
```

Hexo 7 及以上通过 `syntax_highlighter` 禁用内置高亮，否则会与主题的客户端 Highlight.js / Prettify 重复处理代码块。Hexo 6 及更早版本使用 `highlight.enable: false` 和 `prismjs.enable: false`；旧版本不在本次验证范围内。

Hexo 8 要求 Node.js >= 20.19.0，建议使用 Node.js 22 或更新的 LTS 版本。

```bash
npx hexo clean
npx hexo generate
npx hexo server
```

## 兼容性测试 / Compatibility test

在主题仓库根目录运行 `npm test`。测试在临时目录安装 Hexo 8.1.2 和必要的渲染器、生成器，创建独立的示例站点并检查静态输出，不修改真实博客；需要联网下载 npm 依赖。
