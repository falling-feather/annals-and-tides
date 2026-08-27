# Annals And Tides · 史海

> Where every age leaves a tide.

“史海”是一部面向现代读者的中国正史阅读器。当前公开版只发布《史记》成品阅读页，
把繁体原文、简体文本、自译白话、人物知识、篇章目录和经来源约束的历史地图放在同一阅读界面中。

在线阅读：[Annals And Tides](https://falling-feather.github.io/annals-and-tides/)

## 当前收录

- 《史记》130 卷，依本纪、表、书、世家、列传组织。
- 629 个阅读篇章、32,067 条正文句。
- 每篇目录提供正文预览；注文已从正文层迁出，并在目录中单列。
- 正文支持简繁切换、逐句译文、人物及别名关联、前后篇连续阅读。
- 已策展地图只展示具有来源和明确可信边界的内容，不以推测路线冒充史实。

当前数据状态为 `AI初筛完成 / 人类待检查`。这是一份可阅读的阶段性成品，仍不是最终学术校勘本；
句读、异文、译文、人物关系和注文将在后续人工复核中继续修订。

## 纯阅读器发布版

本仓库的 `main` 分支是从内部开发项目中剥离出的静态发布快照，只包含网页阅读所需内容：

- Vue 3 阅读器；
- 《史记》130 卷编译运行时；
- 阅读器使用的地图场景与网页资产；
- GitHub Pages 构建和部署配置。

以下内容不会载入，也不随公开发布版分发：编辑工作台、OCR 校对界面、FastAPI 后端、原始书影、
生产队列、内部审核资料及其他史书的开发内容。网页在构建时复制冻结运行时，浏览器无需连接本地服务。

## 本地预览

需要 Node.js 22 或兼容版本：

```powershell
npm --prefix frontend ci
npm --prefix frontend run test
npm --prefix frontend run build:reader
npm --prefix frontend run preview -- --host 127.0.0.1 --port 4173
```

打开 `http://127.0.0.1:4173/` 即可进入第一卷。

## 发布结构

```text
frontend/                                  纯阅读器源码与静态构建脚本
data/content/shiji-application-runtime/    130 卷目录和按篇章拆分的运行时
data/content/shiji-maps/scenes/            已策展地图场景
.github/workflows/deploy-pages.yml          GitHub Pages 自动部署
```

推送到 `main` 后，GitHub Actions 会先执行阅读器契约测试，再生成静态站点并部署到 GitHub Pages。
