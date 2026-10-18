# Thuwzq's Personal Website

基于 [Astro](https://astro.build) 构建的单页个人学术主页，部署在 GitHub Pages。

## 网站模块

所有内容位于首页，顶部导航通过锚点跳转：

- **简介**（`#about`）- 个人介绍、照片与联系方式
- **研究方向**（`#research`）- 传输层协议、CDN 架构、视频传输、边缘云模型部署与推理优化
- **经历**（`#experience`）- 工作与教育经历
- **项目**（`#projects`）- 开源项目与工程实践
- **论文**（`#publications`）- 学术论文

原有的 `/about`、`/projects`、`/publications` 路径会跳转到首页对应段落。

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

## 部署

推送到 `main` 分支后，GitHub Actions 会自动构建并部署到 GitHub Pages。

## 自定义

- 个人介绍与页面排版：修改 `src/pages/index.astro`
- 研究方向、经历、项目与论文：修改 `src/data/profile.ts`
- 照片：替换 `public/self_photo.JPG`
- 样式：修改 `src/styles/global.css` 中的 CSS 变量
- 导航：修改 `src/components/Header.astro` 中的 `navItems`
