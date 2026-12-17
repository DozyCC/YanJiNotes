# 研迹

Windows 桌面笔记软件。下载安装包或压缩包后即可使用，无需 Node、无需浏览器。

## 下载安装

打开 [Releases](https://github.com/DozyCC/YanJiNotes/releases/latest)，按需下载：

| 文件 | 用法 |
|------|------|
| `研迹-*-win-x64.exe` | 安装包，装完从开始菜单 / 桌面快捷方式打开 |
| `研迹-*-win-x64.zip` | 解压后双击其中的 `研迹.exe` |

笔记保存在本机。学习资料可放在本机 `docs/`（不上传仓库）；有内容时首次启动会作为种子导入。

---

## 开发者（改代码 / 重新打包）

```bat
cd web
npm install
npm run dist:win
```

产物在本机 `web\release\`。
