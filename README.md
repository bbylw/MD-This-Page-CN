# .MD this page

> 一键把任意网页变成干净、LLM 就绪的 Markdown。  
> 剥掉噪音，保留结构，随手复制或下载。

![预览标签页：左侧 Markdown，右侧带公式的实时预览](src/assets/preview-tab.webp)

## 安装

- **Chrome、Edge、Brave、Arc、Opera、Vivaldi：** [Chrome 应用商店](https://chromewebstore.google.com/detail/md-this-page/banfcmclfmmlbkhionmemhibbjedhikm)
- **Firefox、Zen 及其他 Gecko 浏览器：** [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/md-this-page/)
- 也可以从 [GitHub Releases](https://github.com/Ademking/MD-This-Page/releases/latest) 下载压缩包。

### 工作方式

1. 打开任意网页
2. 点工具栏图标、右键选择「打开预览标签页」，或按 `Alt+M`
3. 立刻拿到干净的 Markdown——复制它、作为提示词复制，或下载成 `.md` 文件

## 为什么用 Markdown（以及它对 LLM 意味着什么）

现代 LLM 在处理干净、结构化的 Markdown 时，表现明显优于原始 HTML 或杂乱的网页数据。

HTML 页面带着导航栏、脚本、广告和层层嵌套的 DOM，这些内容增加噪音、吃掉上下文窗口，却不带来任何信息。本扩展把页面转换成简化、结构化的格式，让模型更容易处理和推理。

**对 LLM 工作流的好处：**

- **更少噪音，更多有效信息：** 移除广告、UI 元素和分散注意力的样板内容。
- **更好的结构理解：** 标题、列表和章节以模型天然读得懂的格式保留下来。
- **Token 效率：** Markdown 比 HTML 紧凑得多，同样的上下文窗口能装下更多有用内容。
- **更可靠的推理：** 干净的分层格式让模型更容易总结、抽取和准确作答。
- **解析稳定：** 不像原始 HTML 那样存在深层嵌套或前后不一致的 DOM，提取流程不会被绕晕。

**一句话：** 它把「网页」变成「可以直接交给 LLM 的文档」。

## 功能

- **一键转换：** 点工具栏图标、使用右键菜单，或按 `Alt+M` 转换当前页面。
- **智能提取：** 由 [Defuddle](https://github.com/kepano/defuddle) 找出主体内容，丢掉广告、导航栏和其他杂物。客户端渲染的应用（React、Angular、Vue 等）会在渲染完成后读取；页面不像文章时，回退到整页可见内容。
- **公式与代码：** 公式（MathML、MathJax、KaTeX、维基）转换成 LaTeX（`$…$` / `$$…$$`），代码块保留围栏与语言标记。
- **专用预览标签页：** 干净的编辑器加实时预览（公式会渲染），可以先把 Markdown 改顺再导出。支持分栏、纯 Markdown、纯预览三种布局，明暗主题，token / 词 / 字符统计，以及针对后来才加载出内容的页面提供**重新提取**按钮。
- **可自定义输出：** 逐项决定 Markdown 里放什么：
  - 图片
  - 链接
  - 页面信息（标题、作者、日期）
  - 来源 URL
  - 页面结构树（按标题生成的大纲）
- **导出选项：**
  - 复制到剪贴板（预览里按 `Ctrl/⌘+Shift+C`）
  - 下载为 `.md` 文件（预览里按 `Ctrl/⌘+S`）
  - 作为提示词复制——整段包在 ` ```markdown ` 围栏里，方便直接粘进对话
- **快捷操作：** 在页面上右键，或点工具栏图标，就能选「复制 Markdown」「作为提示词复制」「下载 .MD」，不打开预览标签页也能立刻完成。
- **工具栏一键动作：** 在选项页打开「One-click action」后，左键单击工具栏图标会直接执行你选定的快捷操作。
- **选项页：** 设置默认的输出开关、一键动作、自动复制与主题。设置会跟着已登录的浏览器同步。

## 支持范围与限制

| 浏览器                              | 状态                                |
| ----------------------------------- | ----------------------------------- |
| Chrome、Edge、Brave、Opera、Vivaldi | ✅ Chrome 应用商店版本              |
| Arc                                 | ✅ 新标签被拦下时，预览改用弹窗打开 |
| Firefox、Zen 及其他 Gecko 浏览器    | ✅ Firefox Add-ons 版本             |
| Safari（macOS）                     | 🧪 需要自行构建                     |

- 浏览器不允许扩展读取自己的内部页面（`chrome://`、`about:`、扩展商店、内置 PDF 阅读器）。
- 本地 `file://` 页面需要先在扩展详情里打开「允许访问文件网址」。
- 登录墙后面的正文，得先让页面自己显示出来。

## 隐私与权限

.MD this page 只在你**主动要求**时读取页面。没有任何常驻内容脚本：只有在你点工具栏图标、使用右键菜单或按快捷键之后，提取器才会注入当前标签页。所有处理都在本地完成，页面内容不会发往任何地方。

| 权限             | 用途                                                               |
| ---------------- | ------------------------------------------------------------------ |
| `activeTab`      | 在你刚刚触发扩展的那个标签页上获得临时访问权，没有广泛的主机权限。 |
| `scripting`      | 按需把提取器注入该标签页。                                         |
| `contextMenus`   | 右键菜单里的那几项操作。                                           |
| `storage`        | 保存你的设置，以及交给预览标签页的那次转换结果。                   |
| `clipboardWrite` | 快捷操作直接复制 Markdown。                                        |

## 本地开发

站点用 [Vite+](https://viteplus.dev/)（Vite + Rolldown）与 pnpm 构建，产物是纯静态文件，由 GitHub Actions 发布到 GitHub Pages。

### 前置条件

- Node.js 26.15.1（见 `.nvmrc`）
- pnpm 12（见 `package.json` 里的 `packageManager`）

### 常用命令

```bash
pnpm install       # 安装依赖
pnpm dev           # 本地开发服务器
pnpm build         # 输出到 dist/
pnpm preview       # 预览构建产物
pnpm typecheck     # 类型检查
```

## 技术栈

扩展本体由 [Plasmo](https://plasmo.com/)、[React](https://reactjs.org/)、[Shark UI](https://shark-ui.com/)、[Tailwind CSS](https://tailwindcss.com/)、[Defuddle](https://github.com/kepano/defuddle)、[marked](https://marked.js.org/)、[KaTeX](https://katex.org/) 与 [DOMPurify](https://github.com/cure53/DOMPurify) 构建。

这个页面由 [Vite+](https://viteplus.dev/)、[pnpm](https://pnpm.io/)、原生 TypeScript 与自托管字体（Hanken Grotesk、JetBrains Mono）构建，运行时不请求任何第三方资源。

## 开源协议

MIT License

## 致谢

Adem Kouki - [GitHub](https://github.com/Ademking)
