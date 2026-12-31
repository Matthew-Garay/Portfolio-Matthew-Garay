<div align="center">

[![Pruebas](https://github.com/Matthew-Garay/Portfolio-Matthew-Garay/actions/workflows/pruebas.yml/badge.svg)](https://github.com/Matthew-Garay/Portfolio-Matthew-Garay/actions/workflows/pruebas.yml)

<img src="favicon.svg" alt="Matthew Garay OS 标志" width="88" height="88">

# Matthew Garay · 作品集

**一个像 Linux 桌面一样运行的个人作品集：窗口、程序坞、活动视图、GitHub 浏览器、文件、游戏和终端。**

纯 HTML、CSS 和 JavaScript &nbsp;·&nbsp; 无框架，无需构建步骤 &nbsp;·&nbsp; 六种语言

[English](README.en.md) · [Español](README.es.md) · [Português](README.pt.md) · [Français](README.fr.md) · [中文](README.zh.md) · [हिन्दी](README.hi.md)

<br>

<table>
  <tr>
    <td colspan="2" align="center"><a href="https://matthewgaray.dev"><img src="assets/screenshots/desktop.webp" alt="桌面上有关于我窗口、软件中心和程序坞" width="780"></a><br><sub><b>桌面</b> · 在线网站 matthewgaray.dev</sub></td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top"><img src="assets/screenshots/browser.webp" alt="GitHub 浏览器显示个人资料和仓库" width="380"><br><sub><b>GitHub 浏览器</b> · 实时的个人资料、仓库和 README</sub></td>
    <td width="50%" align="center" valign="top"><img src="assets/screenshots/terminal.webp" alt="终端显示帮助列表" width="380"><br><sub><b>终端</b> · 命令、Tab 自动补全和历史记录</sub></td>
  </tr>
</table>

</div>

## 如何打开

1. **访问网站：** [matthewgaray.dev](https://matthewgaray.dev)。启动画面在每个浏览器会话中显示一次，然后打开桌面。
2. **或运行本地副本：** 克隆仓库，或用 **Code → Download ZIP** 下载并解压，然后在该文件夹中打开终端：

```bash
python -m http.server 8000
```

然后打开 `http://localhost:8000`。网站需要 HTTP 服务器，因为部分功能会加载文件和 JSON；直接打开 `index.html` 可能会被浏览器阻止。

> [!IMPORTANT]
> 如果不做设置，联系表单不会发送任何内容。默认情况下，它会打开访问者的邮件应用并填好消息。你可以分两步启用直接投递到你的邮箱（见下文）。

## 功能

| 模块 | 作用 |
|---|---|
| **六种语言** | 西班牙语、英语、葡萄牙语、法语、简体中文和印地语。可在顶部栏或*设置*中选择。选择会保存在浏览器中，并更新 `<html lang>`。 |
| **桌面** | 可拖动、调整大小、最小化、最大化、关闭的窗口，并可贴靠到半个屏幕（`Ctrl+Alt+Shift+←/→`）。程序坞、壁纸、右键菜单和通知。 |
| **活动与启动器** | `Ctrl+Esc` 或 `Ctrl+K` 打开活动视图，用于搜索应用和文件。 |
| **联系** | 联系窗口，包含邮箱、LinkedIn 和 GitHub 链接，并可下载 vCard 名片。写消息会打开一个独立应用**发送消息**（有自己的窗口和 Dock 图标）：三步表单，包括你需要什么（工作机会、自由职业项目、IT 支持、合作）、你的姓名和回复方式（邮件、LinkedIn 或 WhatsApp），然后填写带有建议模板的消息。备用方案是 `mailto:`，并提供复制邮箱的按钮。 |
| **GitHub 浏览器** | 地址栏支持后退、前进、刷新和主页，并带有标签页。显示个人资料、支持即时搜索和语言筛选的仓库列表，以及每个仓库的 README 和文件列表。仅显示公开数据。 |
| **监视器** | 真实的浏览器性能（FPS、内存、连接、延迟、电池）和真实的 GitHub 数据（公开仓库、星标、关注者）。 |
| **文件** | 带有关于我、项目、Skills 和联系路径的资源管理器。文本文档可预览；PDF 显示提示。支持右键菜单和键盘快捷键。 |
| **终端** | `help`、`lang es\|en\|pt\|fr\|zh\|hi`、`github`、`repos`、`gh …`、`contact`、`cv`、`whoami`、`neofetch`、`clear` 等。Tab 补全命令和文件名；方向键调出历史记录。 |
| **设置** | 主题（浅色、深色、经典 Ubuntu）、壁纸、强调色和语言。 |
| **游戏** | 俄罗斯方块、2048、乒乓球、贪吃蛇和扫雷，并保存最高分。 |

## 启用直接投递（可选）

1. 在 [web3forms.com](https://web3forms.com) 免费创建一个**公开访问密钥**，并填写你的邮箱。
2. 将它粘贴到 `js/contacto.js` 顶部 `const WEB3FORMS_KEY = '';` 的引号之间。该密钥按设计是公开的，它不是密码。

没有密钥时，表单使用 `mailto:`，网站本身不发送任何内容。

## 运行测试

测试使用 Node 内置的测试运行器，没有任何依赖：

```bash
node --test
```

测试覆盖终端自动补全、俄罗斯方块规则、2048 的移动以及游戏结束判断。

## 自定义

| 内容 | 位置 |
|---|---|
| 所有界面文字（六种语言） | `js/i18n.js`：每个键一行，顺序为 es、en、pt、fr、zh、hi |
| 项目 | `js/archivos.js` 中的 `PROYECTOS` |
| 表单消息和模板 | `js/i18n.js` 中的 `form.*` 键；逻辑在 `js/contacto.js` |
| 联系方式 | `index.html` 中 `#contacto` 模板里的链接；消息表单位于 `#formulario` 模板 |
| 应用 | `index.html` 中的每个 `<template>` 都是一个应用：`data-title`、`data-icon`、`data-app` |
| 颜色和主题 | `css/tema.css` |
| 简历 | 将 PDF 放在 `assets/cv.pdf`。没有该文件时，查看器会显示“简历准备中”。 |

## 项目结构

```
index.html            桌面、顶部栏、程序坞、活动视图和应用模板
css/tema.css          主题变量：浅色、深色和经典 Ubuntu；中日韩与天城文字体
css/escritorio.css    桌面、顶部栏、程序坞、窗口、活动视图、提示、启动画面和移动端
css/apps.css          应用内容：浏览器标签页、监视器、资源管理器、表单和设置
js/util.js            纯逻辑（自动补全、俄罗斯方块、2048），在 test/ 中测试
js/i18n.js            六种语言的词典、语言选择器和切换
js/escritorio.js      窗口、程序坞、窗口贴靠、活动视图、快捷键和壁纸
js/archivos.js        项目、虚拟文件系统、简历查看器
js/gestion.js         用户文件：保存、回收站、还原和文本编辑器
js/explorador.js      文件应用：工具栏、预览、右键菜单和快捷键
js/barra.js           状态菜单、日历、桌面菜单和关机
js/navegador.js       GitHub 浏览器：标签页、刷新，以及 README 和文件视图
js/github.js          GitHub 数据，缓存 5 分钟
js/apps.js            软件中心、终端、扫雷、画布和设置
js/programas.js       计算器、便签、贪吃蛇和监视器
js/juegos.js          俄罗斯方块、2048 和乒乓球
js/contacto.js        联系窗口和三步消息表单；mailto: 或 Web3Forms
js/boot.js            启动画面（每个会话一次）
test/                 Node 测试
assets/               截图、封面图和简历（可选）
favicon.svg           标签页图标
```

## 注意事项与限制

- **GitHub API：** 浏览器、监视器和终端使用未经身份验证的公开 API，每位访问者每小时约 60 次请求。响应在浏览器中缓存 5 分钟；*刷新*和*更新*会获取最新数据。达到限额时会显示上次保存的数据，并附带 GitHub 个人主页的链接。
- **仅公开数据：** 浏览器只显示公开的个人资料和公开仓库，私有仓库从不显示。
- **语言覆盖：** 界面、应用、终端输出、项目文字和简历摘要都已翻译。仓库描述来自 GitHub，保持其原文。终端路径中使用的文件夹名称保留内部名称，界面中会显示翻译后的名称。
- **中文和印地语字体：** Ubuntu 不包含中日韩字形和天城文字形；页面会对这些文字使用系统的备用字体。
- **保存的数据：** 文件、便签、分数、语言和设置都保存在浏览器的本地存储中。清除网站数据会将其删除。
- **`hire` 命令中的可用性数值**只是示例，发布前请核对。
- **代码注释**为西班牙语。

## 联系方式

<div align="center">

<a href="https://matthewgaray.dev" title="网站"><img src="assets/contact/web.svg" alt="网站" width="52" height="52"></a>&nbsp;&nbsp;&nbsp;&nbsp;<a href="https://github.com/Matthew-Garay" title="GitHub"><img src="assets/contact/github.svg" alt="GitHub" width="52" height="52"></a>&nbsp;&nbsp;&nbsp;&nbsp;<a href="https://www.linkedin.com/in/matthewgarayperez/" title="LinkedIn"><img src="assets/contact/linkedin.svg" alt="LinkedIn" width="52" height="52"></a>&nbsp;&nbsp;&nbsp;&nbsp;<a href="mailto:1911.garay.perez@gmail.com" title="Gmail"><img src="assets/contact/gmail.svg" alt="Gmail" width="52" height="52"></a>

</div>

<br>

---

<div align="center">

<sub><b>Matthew Garay · Portfolio</b> &nbsp;·&nbsp; <a href="LICENSE">MIT 许可证</a></sub>

</div>
