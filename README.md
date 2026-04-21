# .MD this page

> 一键将任意网页转换为干净、适合 LLM 的 Markdown。  
> 剥离浏览器噪音，保留内容结构，随时复制或下载。

![](https://raw.githubusercontent.com/Ademking/MD-This-Page/main/screenshot.png)

<div align="center">
  <a href="https://chromewebstore.google.com/detail/md-this-page/banfcmclfmmlbkhionmemhibbjedhikm">
    <img src="https://raw.githubusercontent.com/Ademking/BetterViewer/master/docs/download-chrome.svg">
  </a>
  <a href="https://addons.mozilla.org/en-US/firefox/addon/md-this-page/">
    <img src="https://raw.githubusercontent.com/Ademking/BetterViewer/master/docs/firefox.svg">
  </a>
</div>

<br/>

<div align="center">
  <img src="https://img.shields.io/github/release/Ademking/MD-This-Page?style=for-the-badge&sort=semver">
  <img src="https://img.shields.io/github/stars/Ademking/MD-This-Page?style=for-the-badge&sort=semver">
  <img src="https://img.shields.io/chrome-web-store/rating/banfcmclfmmlbkhionmemhibbjedhikm?style=for-the-badge">
</div>

### 使用方法

1. 打开任意网页  
2. 右键点击 → ".MD this page"（或按 `Alt+M`）  
3. 立即获得干净的 Markdown  

## 为什么使用 Markdown（以及为什么对 LLM 很重要）

现代 LLM 在处理干净、结构化的 Markdown 时，表现明显优于原始 HTML 或杂乱的网页数据。

HTML 页面包含导航栏、脚本、广告和深度嵌套的 DOM 结构，这些都会增加噪音并占用上下文窗口，却不提供实际意义。本扩展通过将页面转换为简化的结构化格式，使其更易于处理和推理，从而解决了这一问题。

**对 LLM 工作流的好处：**

- **更少噪音，更多有效信息：** 移除广告、UI 元素和分散注意力的样板内容。
- **更好的结构理解：** 标题、列表和章节以 LLM 易于解读的格式保留。
- **Token 效率：** Markdown 比 HTML 更紧凑，能在有限的上下文窗口中容纳更多有用内容。
- **提升推理质量：** 清晰的分层格式让模型更容易总结、提取信息并准确回答问题。
- **可靠的解析：** 与原始 HTML 不同，Markdown 避免了可能让提取管道困惑的深度嵌套或不一致的 DOM 结构。

**简而言之：** 本扩展将"网页"变成"LLM 就绪的文档"。

## 功能特性

- **一键转换：** 使用右键菜单或快捷键（`Alt+M`）立即转换当前页面。
- **智能提取：** 基于 Mozilla 的 Readability 库，隔离主要内容并忽略广告、导航栏和不必要的元素。
- **专用预览标签页：** 打开一个干净的界面，你可以查看和优化提取出的 Markdown。
- **可自定义输出：** 切换各种元素，按需定制 Markdown：
  - 移除/保留图片
  - 移除/保留链接
  - 显示/隐藏元数据（标题、作者、日期）
  - 显示/隐藏来源 URL
  - 生成文档结构 / 页面目录
- **导出选项：**
  - 复制到剪贴板
  - 下载为 `.md` 文件
  - 复制为提示词（适用于 AI 工作流）

## 立即试用！

<table align="center">
  <tr>
    <td align="center">
      <a href="https://chromewebstore.google.com/detail/md-this-page/banfcmclfmmlbkhionmemhibbjedhikm">
        <img src="https://raw.githubusercontent.com/Ademking/BetterViewer/master/docs/download-chrome.svg">
      </a>
    </td>
    <td align="center">
      <a href="https://addons.mozilla.org/en-US/firefox/addon/md-this-page/">
        <img src="https://raw.githubusercontent.com/Ademking/BetterViewer/master/docs/firefox.svg">
      </a>
    </td>
  </tr>
</table>

你也可以从 [releases](https://github.com/Ademking/MD-This-Page/releases) 安装扩展，或从源码构建（见下方说明）。安装完成后，只需在任意网页上右键并选择 ".MD this page"，即可体验神奇效果。

<img width="1919" height="1046" alt="image" src="https://github.com/user-attachments/assets/73351a35-bdd2-478d-8b5e-d57bdf9de12f" />

## 开始使用

本扩展使用 [Plasmo](https://docs.plasmo.com/) 和 React 构建。

### 前提条件

- Node.js
- pnpm（或 npm、yarn）

### 安装与开发

1. 克隆仓库并进入项目目录：

   ```bash
   cd md-this-page
   ```

2. 安装依赖：

   ```bash
   pnpm install
   ```

3. 运行开发服务器：

   ```bash
   pnpm dev
   ```

   _这将运行 Plasmo 开发服务器，并生成 `build/chrome-mv3-dev` 目录。_

4. 在 Chrome 中加载扩展：
   - 打开 `chrome://extensions/`
   - 启用 **开发者模式**
   - 点击 **加载已解压的扩展**
   - 选择本项目中的 `build/chrome-mv3-dev` 目录。

### 构建生产版本

要创建扩展的生产构建：

```bash
pnpm build
```

这将输出可用于生产的扩展到 `build/chrome-mv3-prod`。

## 技术栈

- [Plasmo](https://plasmo.com/) - 浏览器扩展框架
- [React](https://reactjs.org/) - UI 库
- [Tailwind CSS](https://tailwindcss.com/) - 样式
- [@mozilla/readability](https://github.com/mozilla/readability) - 内容提取
- [Turndown](https://github.com/mixmark-io/turndown) - HTML 转 Markdown

## 开源协议

MIT License

## 致谢

Adem Kouki - [GitHub](https://github.com/Ademking)

## 说明

汉化自 [MD-This-Page](https://github.com/Ademking/MD-This-Page) 开源项目。
