# 刘锐曦 Lewis Liu — 个人网站

一套可完整运行的个人网站，参考 greymac.com 的极简风格，包含首页、个人介绍、成长路径、四个板块导航（实习经历 / 商业项目经历 / 教育以及论文经历 / 校园经历）和联系方式。

## 文件结构

```text
lewis-site/
├── index.html        # 页面结构
├── styles.css        # 全部样式与响应式布局
├── app.js            # 页面切换、滚动动效、菜单、光标与交互
└── assets/
    └── portrait.jpg  # 个人照片
```

## 本地预览

直接用浏览器打开 `index.html` 即可，不需要安装依赖或启动服务器。

## 部署到国内可直接访问的平台

### 方式一：Gitee Pages（推荐国内访问）

1. 注册并登录 Gitee：https://gitee.com
2. 新建仓库，仓库名建议使用 `lewis-site`。
3. 把 `index.html`、`styles.css`、`app.js`、`assets` 整个上传到仓库根目录。
4. 进入仓库「服务」→「Gitee Pages」，按提示完成实名认证后开启服务。
5. 部署分支选择默认分支，目录留空（代表仓库根目录）。
6. 发布后访问 `https://<你的用户名>.gitee.io/lewis-site/`。

### 方式二：GitHub Pages

1. 把整个文件夹推到 GitHub 仓库。
2. 仓库 `Settings` → `Pages` → `Build and deployment`。
3. Source 选择 `Deploy from a branch`，分支选择 `main`，目录选择 `/`。
4. 保存后访问 `https://<你的用户名>.github.io/<仓库名>/`。

### 方式三：Vercel / Netlify

这两个平台都可以直接导入 GitHub 仓库，或通过网页拖拽上传整个文件夹。项目无需构建命令，直接部署静态文件即可。

## 内容修改

- 个人介绍、成长路径和四个板块的文字都在 `index.html` 中，直接搜索对应中文即可修改。
- 需要更换照片时，把新图片命名为 `portrait.jpg` 并替换 `assets/portrait.jpg`。
- 主色调、字体大小和动效参数集中在 `styles.css` 顶部的 `:root` 变量中。
