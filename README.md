# Thuwzq's Personal Website

基于 [Astro](https://astro.build) 构建的单页个人学术主页，部署在 GitHub Pages。

## 网站模块

所有内容位于首页，顶部导航通过锚点跳转。

- **简介**（`#about`）- 个人介绍、照片、联系方式及两项代表工作
- **研究方向**（`#research`）- 传输层协议、CDN 架构、视频传输、边缘云模型部署与推理优化
- **项目**（`#projects`）- 开源项目与工程实践
- **论文**（`#publications`）- 学术论文
- **经历**（`#experience`）- 工作与教育经历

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

- 在 `src/data/profile.ts` 中更新个人信息、代表工作、研究方向、项目、论文和经历。论文的 `venue` 只填会议或期刊名，年份写在 `year` 字段。
- 在 `src/pages/index.astro` 中调整区块顺序，同步更新 `src/components/Header.astro` 中的 `navItems`。
- 替换 `public/self_photo.JPG` 可更新照片。
- 全局样式位于 `src/styles/global.css`，各区块的布局由 `src/components/` 下的同名组件控制。
