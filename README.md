# Search Active File

一键搜索当前活动文件，利用 VS Code 内置搜索功能。

## 为什么需要这个插件？

VS Code 内置搜索（`Ctrl+Shift+F`）支持"只搜索打开的文件"，但无法只搜索**当前正在看的那个文件**。手动在 include 中填写文件路径又太麻烦。

这个插件一键解决：把当前活动文件的路径自动填入内置搜索的 include 字段。

## 使用方式

三种触发方式：

1. **命令面板**：`Ctrl+Shift+P` → 输入 `Search Active File`
2. **编辑器标题栏按钮**：右上角搜索图标
3. **状态栏按钮**：底部 `Find in This File` 按钮
4. **快捷键**：`Ctrl+K Ctrl+F`

## 功能

- 自动获取当前活动文件的相对路径
- 填入内置搜索的 `files to include` 字段
- 自动聚焦到搜索输入框，直接输入关键词即可

## 安装

在 VS Code 扩展市场中搜索 `Search Active File`，或手动安装 `.vsix` 文件。

> `npx vsce package --allow-missing-repository -o dist/` 可自行打包 `.vsix` 文件

## 许可证

MIT
