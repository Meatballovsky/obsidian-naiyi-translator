<p align="center">
  <img src="assets/banner.png" alt="Naiyi Translate Banner" width="100%">
</p>

<p align="center">
  <img src="assets/logo.png" alt="Logo" width="130" height="130">
</p>

<h1 align="center">奈译屋 · Naiyi Translate</h1>

<p align="center">
  <strong>身经百战的文献伴读助手。在 Obsidian 阅读视图原文下方就地对照，绝不碰你的一字一句。<br>
  看似 Simple，实则深厚，比同类工具跑得都快。</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Obsidian-Plugin-7C3AED?logo=obsidian" alt="Obsidian Plugin">
  <img src="https://img.shields.io/badge/Privacy-100%25_Local_Friendly-success" alt="Privacy First">
  <img src="https://img.shields.io/badge/Zero_Mutation-Markdown_Untouched-blue" alt="Zero Mutation">
  <img src="https://img.shields.io/badge/License-GPL--3.0-orange" alt="License GPL-3.0">
</p>

---

## English overview

Naiyi Translate adds translations beneath the original text in Reading View without changing your Markdown files. A single frog button toggles the translation layer. Explicit line breaks in Reading View receive their own translations, while natural text wrapping stays together. Translations load as you scroll; switching notes turns the layer off. Supports Google, Microsoft Edge, Bilibili Index-Translate, and OpenAI-compatible cloud or local models.

### Installation

Requires Obsidian 1.8.7 or later. In **Settings → Community plugins → Browse**, search for [Naiyi Translate](https://community.obsidian.md/plugins/naiyi-translate), then install and enable it.

For manual installation, download `main.js`, `manifest.json`, and `styles.css` from the [latest release](https://github.com/Meatballovsky/obsidian-naiyi-translator/releases/latest). Copy them into `<vault>/.obsidian/plugins/naiyi-translate/`, reload the app, and enable the plugin under Community plugins.

### Usage

New installations show a welcome guide. Existing vaults get the guide with a short summary the first time they load 0.1.12. Routine fixes stay silent. You can reopen the guide and browse the offline changelog under **Settings → Naiyi Translate → Quick start**.

The frog stays hidden in Live Preview and Source mode. Use the book icon or the default shortcut (`Ctrl+E` on Windows/Linux, `Cmd+E` on macOS) to switch to Reading view. Running **Toggle translation layer** while editing also offers a switch button. Switching views alone never starts translation.

1. Open the plugin settings and choose a translation engine and target language. For an OpenAI-compatible engine, configure its endpoint, model, and API key when required.
2. Open an English or other foreign-language note in **Reading View**.
3. Click or tap the frog button once to enable translations, then scroll to translate further paragraphs.
4. Click it again to remove translations and cancel pending work. The command palette also provides **Toggle translation layer**.

The frog has no secondary menu or selection-translation action. Notes remain unchanged on disk. Online engines send text to their providers; a locally hosted model keeps translation requests on your own machine.

If you enter an API key, the plugin stores it in plain text in its `data.json` file in the vault. Keep that file private when sharing or syncing the vault.

Translation requests obey both an in-flight concurrency limit and a launch-rate limit, including retries and batch fallbacks. Common code, formulas, link destinations, and hard line breaks are protected and checked before results enter the cache. Long non-Chinese output for a Chinese target is flagged conservatively; this is a basic validation check, not a translation-quality guarantee. Enable Markdown rendering to display restored inline code as formatting. Inline links remain clickable in plain-text mode.

Google uses anonymous Web RPC, with the legacy endpoint reserved for protocol/server failures. It sends one physical request at a time, at least one second apart, and cools down for at least 30 seconds on HTTP 429 (then exponentially, respecting Retry-After for up to 24 hours). It does not rotate hosts on 429 or verification pages. These public endpoints can still throttle shared network/proxy exits; persistent failures may require another source.

The native HTTP transport cannot forcibly abort an already-issued request. Cancelling the layer discards its result and prevents pending attempts from starting; an active request remains counted until its transport settles.

---

## 缘起：从「陪读蛙」到「奈译屋」

本项目的底层思路与设计灵感源自 Chrome 上优秀的沉浸式翻译插件 [read-frog (陪读蛙)](https://github.com/mengxi-ream/read-frog)。

PDF、学术论文、抓取网页与 DOCX 经过清洗后，常以 Markdown 存入知识库——**Markdown 本身承载着高频、严肃的长篇阅读需求。** 阅读外文时，我们希望直接对照译文，同时保留源文件，避免为了伴读而改写笔记或管理额外的翻译副本。奈译屋围绕这个需求，提供轻量的阅读视图翻译，并同时支持免费在线接口与本地大模型。

得益于 Obsidian 基于 Electron 的架构特性，我们决定轻量移植并彻底重塑一个桌面端的轻量化「陪读蛙」。我们剥离了所有非必要的重型外语学习功能，只死磕最核心的阅读心流：**在阅读视图（Reading View）中实现原位即时对照渲染，且绝不碰源文件的一字一句。** 同时原生集成 OpenAI 兼容协议，无论云端 API 还是本地 Ollama / vLLM 离线模型，皆可即插即用。

浏览器里的蛙能伴读，那在沉淀人类严肃知识的 Obsidian 知识库里呢？既然一脉同源，便有了**「奈译屋 (Naiyi Translate)」**。

中文语境下的“奈译”，表面是一座静谧严谨、学贯中西的书斋；实则是对“看似简单（Naive）、实则深谙世理、谈笑风生”的致敬。我们褪去了过于跳脱的年轻气（too young），保留了学者泰斗的硬核底色——**知识涉猎多、响应速度快、阅历深厚且处变不惊。** 这个插件无需花哨包装，只有一个朴素的工程追求：在全世界任何一台电脑上，**它比别的西方同类工具跑得都快。**

---

## 核心设计哲学

### 1. 零侵入渲染：永远不改写任何 `.md` 文件

译文只用于伴读，无需写入笔记或加入版本控制。

* **纯 DOM 层注入**：奈译屋只在阅读视图（Reading View）的渲染管线中工作，将双语对照就地插入段落下方。
* **挥一挥衣袖**：源文件始终保持原样。关闭翻译层会取消未完成的任务，并移除已显示的译文。

### 2. 极致轻量与速度：比同类跑得都快

文献阅读的核心是心流，任何打断（切窗口、复制粘贴、等待卡顿）都是灾难。

* **智能避障与排版兼容**：精准提取正文文本，跳过代码块（CodeBlock）、纯公式块与 Mermaid 图表，提取正文中的内联公式为 LaTeX，同时深度适配列表项与 Markdown 表格单元格。
* **防套娃机制**：注入子树自带隔离标记，译文自身永远不会被重新采集捕获，杜绝递归渲染与算力浪费。

### 3. 本地优先与隐私安全：与 Local LLM 深度契合

如果填写了 API 密钥，插件会将它明文保存在当前笔记库的插件文件 `data.json` 中。共享或同步笔记库时，请保护好这个文件。

* **直连 Node 网络栈**：请求通过 Obsidian 的 `requestUrl` 发出，不受阅读视图渲染进程的 CORS 与私有网络预检限制。
* **内网无缝直连**：本地运行的 Ollama、OMLX、LM Studio、vLLM 等服务监听 `127.0.0.1` 即可直接通讯，无需将端口暴露至局域网，使用本机模型端点时，待译内容留在本机；选择 Google、Microsoft、Bilibili 或云端 AI 时，待译内容会发送至对应服务。

### 4. 译文底纹与原文排版

默认“文字底纹”样式使用浅色模式的微灰／奶白底纹、深色模式的柔和灰底纹，底纹随文字换行，不再使用整块卡片。译文沿用对应原文块的字体、字号、字重、行距、颜色和对齐方式；Markdown 输出中的加粗、链接等仍正常渲染。悬浮球使用 assets 中去掉外圈文字的灰度青蛙看书 SVG。以上仅在阅读视图显示，编辑与实时预览模式暂不显示译文。

---

## 引擎矩阵与架构权衡

| 引擎                 | 特性与适用场景                        | 工程实现细节                                                                  |
|:------------------ |:------------------------------ |:----------------------------------------------------------------------- |
| **Google**         | 免费、免配置、即开即用（默认）                | 所用免费端点会重新切分句子，无法可靠保持批量段落 1:1 对齐，优先使用网页 RPC，逐段串行、请求启动间隔至少 1 秒；旧版接口仅用于协议或服务故障回退。                                    |
| **Microsoft Edge** | 免费、免配置、支持批量请求                  | 支持安全批量翻译，以字符串数组发送请求，并严格校验返回数组长度。                                         |
| **Bilibili Index-Translate** | 官方免费公共接口、无需密钥（实验性） | 固定 35B-A3B 模型、关闭思考，长段受控分块；复用限速、取消和格式校验。 |
| **自定义 AI**         | 本地 Ollama / OMLX / OpenAI 兼容端点 | 兼容本地与云端模型（如 Qwen2.5 / DeepSeek 等）。默认发送关闭思考的参数（是否生效取决于服务端），可单独配置 AI 请求总超时，以适应本地模型加载。 |

---

## 身经百战的流量调度：429 与限速熔断

调用免费翻译端点可能遭遇 Rate Limit。奈译屋继承并重构了自适应退避熔断协议：

* **全局熔断队列**：单次遭遇 `HTTP 429` 立即冻结**调度队列**（基础 5s 起步，指数翻倍，上限 5 分钟），杜绝滚雪球式全线报错；
* **Google 底层冷却**：Google 匿名接口在 429 后也冻结已排队的实际 HTTP 请求，至少等待 30 秒并指数退避；服务端要求更长等待时优先遵守（最多 24 小时）。切换翻译层或修改调度参数不会清掉本次冷却。遇到 429 或验证页面，不轮换域名继续请求；共享网络或代理出口仍可能受限，持续失败时可改用其他翻译源。
* **单探针恢复机制**：退避参考响应携带的 `Retry-After`（通用队列最多 5 分钟，Google 底层冷却可更长）；解冻窗口期仅派出**单个探测请求**，成功后再恢复并发 `capacity`；
* **并发折叠降噪**：同一时间窗口内的并发 429 只计为一次命中，请求成功即清空退避计数器；
* **双轨重试预算**：限流退避重试（每段上限 8 次）与网络故障重试（`maxRetries`）解耦计算，限流不挤占常规重试预算；
* **坏死快速熔断**：连续 5 轮限流窗口未恢复，或遭遇 401/403/404 致命状态码时，立即中止剩余积压任务并弹出全局单次警报。

---

## 快速上手

### 安装方式

在 Obsidian 的 **设置 → 第三方插件 → 浏览** 中搜索 [Naiyi Translate](https://community.obsidian.md/plugins/naiyi-translate)，安装并启用即可。需要 Obsidian 1.8.7 或更高版本。

#### 通过 BRAT 安装测试版本

1. 在 Obsidian 中安装 **BRAT (Beta Reviewer's Auto-update Tester)** 插件。
2. 进入 BRAT 设置，点击 **Add Beta plugin**。
3. 输入：`Meatballovsky/obsidian-naiyi-translator` 并确认。

#### 手动安装

1. 从 [Releases](https://github.com/Meatballovsky/obsidian-naiyi-translator/releases) 页面下载最新发布的 `main.js`、`manifest.json`、`styles.css`。
2. 将文件解压放入笔记库目录：`<YourVault>/.obsidian/plugins/naiyi-translate/`。
3. 在 Obsidian 设置中启用即可。

### 使用指南

首次启用时会显示欢迎指南。已有插件设置或缓存的笔记库首次加载 0.1.12 时，会看到一次附有更新摘要的使用指南。日常修复版本静默更新，重要功能单独提示。随时可在 **设置 → Naiyi Translate → 快速入门** 中重看指南和离线更新日志。

插件在当前笔记库的插件数据中记录是否看过指南、最近看到的公告版本和是否成功显示过译文。这些状态不会上报。

**找不到青蛙？** 实时预览和源码模式都属于编辑视图。点击笔记顶部的书本图标，或使用默认快捷键 `Ctrl+E`（macOS 为 `⌘+E`）切换到阅读视图。在编辑视图中运行「开关当前笔记翻译层」也会提供切换按钮。仅切换视图不会启动翻译。

1. 前往 **Obsidian 设置 → 第三方插件**，启用 **Naiyi Translate**。
2. 打开任意外文笔记切换至 **阅读视图**，右侧边缘将出现交互悬浮球（支持拖拽吸附边缘）。
3. 点击或轻触悬浮球开启当前笔记的翻译层，再次点击关闭：开启后随滚动加载译文，关闭后取消未完成的任务并恢复原文。悬浮球没有二级菜单，也不提供局部翻译。切换笔记后翻译层默认关闭，需要再次点击开启。也可使用快捷命令面板（`Ctrl/Cmd + P`）：
   - `Toggle translation layer`：开关当前笔记的译文层
   - `Clear injected translations`：一键清除当前及所有后台标签页注入的译文
   - `Cycle translation engine`：快速轮换翻译引擎

---

## 开发者备忘

- **全局作用域清除**：清除译文（Clear）会同步清理由插件创建的所有 DOM 节点；插件 Unload/Disable 时同样执行无残留自毁。
- **重复开关与切换笔记**：关闭翻译层或切换笔记会结束当前会话并移除译文，不留下空占位节点。再次开启会按视口重新加载；已有缓存可直接复用。
- **本地源码编译安装**（适用于贡献者与本地调试）：

  ```bash
  npm ci
  npm test
  npm run build
  # 将 main.js、manifest.json、styles.css 复制到
  # <YourVault>/.obsidian/plugins/naiyi-translate/
  ```

---

## 鸣谢与开源协议

- **致谢**：底层限流调度架构与 429 退避协议灵感源自 Chrome 扩展 [read-frog (陪读蛙)](https://github.com/mengxi-ream/read-frog)。
- **开源协议**：本项目基于 [GNU General Public License v3.0 (GPL-3.0)](LICENSE) 开放源代码。

### Bilibili Index-Translate preset

Select **Bilibili Index-Translate 35B (free, experimental)** in the engine dropdown. No API key or local proxy is required by this adapter. It uses the [official public API](https://github.com/bilibili/Index-Translate/blob/main/inference/llm/call_api.py), sends source text to Bilibili, disables thinking, and bounds requests to 2,000 Unicode code points without cutting protection tokens. Truncated or invalid replies are rejected. Public-service availability and quotas are controlled by the provider; small local tests do not establish long-term reliability. Existing engine selections remain unchanged.
