# Thuwzq's Personal Website

基于 [Astro](https://astro.build) 构建的个人学术主页，部署在 GitHub Pages。

## 网站模块

- **首页** - 个人介绍、研究方向、最新动态
- **关于** - 教育经历、工作经历、研究方向
- **博客/知识库** - 技术博客与学习笔记
- **发表论文** - 学术论文与研究成果
- **项目展示** - 开源项目与工程实践

## 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览构建结果
npm run preview
```

## 写博客

在 `src/content/blog/` 目录下创建新的 `.md` 文件：

```markdown
---
title: "文章标题"
description: "文章描述"
pubDate: 2025-01-01
category: "分类名称"
tags: ["标签1", "标签2"]
draft: false
---

文章内容...
```

## 部署

推送到 `main` 分支后，GitHub Actions 会自动构建并部署到 GitHub Pages。

## 自定义

- 个人信息：修改各页面中的占位内容
- 头像：替换 `public/` 目录下的图片文件
- 样式：修改 `src/styles/global.css` 中的 CSS 变量
- 导航：修改 `src/components/Header.astro` 中的 `navItems`
