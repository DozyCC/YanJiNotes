# 研迹 · 本地笔记软件

Windows 桌面笔记应用（Electron）。多笔记本、学习本 / 问题本、Markdown 编辑与本地自动保存。

学习资料放在本机 `docs/`（不上传 GitHub）；本地有 md 时，首次启动会作为种子导入。

---

## 本地开发（桌面窗口）

```bat
cd web
npm install
npm run dev:desktop
```

会启动 Vite，并自动打开研迹桌面窗口（无需浏览器）。

---

## 打包 Windows 安装包 / 免安装 exe

```bat
cd web
npm install
npm run dist:win
```

产物在 `web\release\`：

- `研迹-*-Setup.exe`：NSIS 安装包（桌面快捷方式；安装开始会静默清理旧版；目录内有 `uninstall.exe`）
- `研迹-*-portable.exe`：便携版
- `研迹-*-win-x64.zip`：免安装压缩包

每次 `dist:win` 会先清空 `web\release`，再重新生成。

装好或解压后，双击「研迹」即可本地使用。
