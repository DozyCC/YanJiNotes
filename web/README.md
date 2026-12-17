# 研迹（YanJi Notes）

本地优先的 Windows 桌面笔记软件。学习本 / 问题本、Markdown 编辑预览、本机自动保存。

## 本地开发（桌面窗口）

```bat
cd web
npm install
npm run dev:desktop
```

## 打包 exe

```bat
cd web
npm install
npm run dist:win
```

输出在 `web/release/`：

- 安装包（NSIS）：安装开始会静默清理旧版，并提供 `uninstall.exe`
- 便携版 / zip：免安装直接运行

## 使用建议

1. 学习：用「学习本」沉淀资料  
2. 排障：用「问题本」写现象 / 环境 / 排查 / 结论  
3. 资料 md 放在仓库根目录 `docs/`（仅本机，不进 GitHub）
