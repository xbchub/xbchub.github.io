# Bocheng Xu · Personal Homepage

这是一个可直接部署到 GitHub Pages 的静态学术主页，默认英文，支持中文切换。

## 本地预览

```bash
python -m http.server 4173
```

打开 <http://127.0.0.1:4173/>。

## 发布到 GitHub Pages

1. 在 GitHub 创建一个公开仓库，仓库名必须是 `<你的 GitHub 用户名>.github.io`。
2. 将本目录中的 `index.html`、`styles.css`、`script.js` 和 `assets/` 推送到仓库根目录。
3. 在仓库 `Settings → Pages` 中选择 `Deploy from a branch`、`master`、`/ (root)`。
4. 等待 GitHub Pages 部署完成，访问 `https://<你的 GitHub 用户名>.github.io/`。

这个版本不依赖 Node、Ruby、Jekyll 或构建脚本，GitHub Pages 可以直接提供静态文件。

## 发布前检查

- 确认北大邮箱是否继续作为公开联系方式。
- 确认论文状态和荣誉更新后再同步主页。
- 不要将双盲在投/修回论文、简历 PDF 或内部项目材料放入公开仓库。
- 简历入口保留在页面中，目前标记为 pending。
