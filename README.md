# 研迹

Windows 桌面笔记软件。到 [Releases](https://github.com/DozyCC/YanJiNotes/releases/latest) 下载后解压 / 安装即可使用，双击 `研迹.exe`，无需 Node、无需浏览器。

| 文件 | 用法 |
|------|------|
| `研迹-*-win-x64.exe` | 安装包 |
| `研迹-*-win-x64.zip` | 解压后双击 `研迹.exe` |

笔记保存在本机。可选资料放在本机 `docs/`（不上传仓库）。

---

## 仓库结构

```
YanJiNotes/
  README.md          # 给使用者：如何下载安装
  DESIGN.MD          # 界面设计规范
  docs/              # 本机学习资料（仅 .gitkeep 进仓库）
  app/               # 桌面端源码与打包配置（Electron）
    electron/        # 主进程
    src/             # 界面
    build/           # 安装包脚本
    scripts/         # 打包辅助
```

## 开发者打包

```bat
cd app
npm install
npm run dist:win
```

产物在本机 `app\release\`，可发布到 GitHub Releases。
