# 研迹 · 学习与项目笔记

这是一个可扩展的笔记软件仓库：

- **研迹 App**（`web/`）：多笔记本、学习本 / 问题本、本地保存，可打包 Windows 桌面版
- **学习资料**（`docs/`）：仅保存在本机，不上传 GitHub；本地有内容时首次启动会作为种子导入 App

---

## 快速开始（笔记软件）

```bash
cd web
npm install
npm run dev
```

打开 `http://127.0.0.1:3847`

本地若存在 `docs/*.md`，首次启动会导入对应学习本；已有本地笔记不会被覆盖。你也可以：

- 新建其他主题笔记本
- 用「问题本」记下项目踩坑
- 导出单篇 Markdown

### Windows 桌面安装包

```bat
cd web
npm install
npm run dist:win
```

产物在 `web\release\`。每次打包会先清空该目录；安装包会在安装开始时静默清理旧版本，并提供 `uninstall.exe`。
