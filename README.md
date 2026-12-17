# 研迹

Windows 桌面笔记软件。打开 [Releases](https://github.com/DozyCC/YanJiNotes/releases/latest) 下载后即可使用，无需 Node、无需浏览器。

推荐：`YanJiNotes-*-win-x64.zip` → 解压 → 双击 `研迹.exe`。

笔记保存在本机。可选资料放在本机 `docs/`（不上传仓库）。

---

## 仓库结构

```
YanJiNotes/
  README.md       # 下载与使用说明
  DESIGN.MD       # 界面设计规范
  docs/           # 本机学习资料（仓库里只有占位）
  app/            # 桌面端源码（Electron）
    electron/     # 主进程
    src/          # 界面
    build/        # 安装包脚本
    scripts/      # 打包辅助
```

## 开发者打包

```bat
cd app
npm install
npm run dist:win
```

产物在本机 `app\release\`，发布到 GitHub Releases 供下载。
