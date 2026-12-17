# 研迹 · Windows 桌面笔记

本地 Electron 应用（不是网页站点）。学习本 / 问题本、Markdown 编辑、本机自动保存。

`web/` 是桌面端源码目录（界面 + Electron），打包后得到 exe。学习资料放在本机 `docs/`（不上传 GitHub）。

---

## 开发：直接打开桌面窗口

根目录双击 `启动研迹-开发.bat`，或：

```bat
cd web
npm install
npm run dev
```

会打开「研迹」桌面窗口，无需浏览器。

---

## 打包 exe

根目录双击 `打包研迹.bat`，或：

```bat
cd web
npm install
npm run dist:win
```

产物在 **本机** `web\release\`（不提交到 GitHub，体积大）：

| 文件 | 说明 |
|------|------|
| `研迹-*-Setup.exe` | 安装包（快捷方式 + `uninstall.exe`） |
| `研迹-*-portable.exe` | 便携版，双击即用 |
| `研迹-*-win-x64.zip` | 免安装压缩包 |

装好或解压后，日常使用只需要双击 exe / 快捷方式。
