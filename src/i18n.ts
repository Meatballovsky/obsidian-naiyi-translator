import { getLanguage as getAppLanguage } from "obsidian";

export type LangCode = "zh" | "zh-tw" | "en";

export function getLanguage(): LangCode {
  try {
    const raw = getAppLanguage().toLowerCase();

    if (raw.includes("tw") || raw.includes("hk") || raw.includes("hant")) {
      return "zh-tw";
    }
    if (raw.startsWith("zh")) {
      return "zh";
    }
  } catch {
    // fallback
  }
  return "en";
}

const STRINGS = {
  zh: {
    // Header
    pluginTitle: "奈译屋 · Naiyi Translate",
    pluginSubtitle: "看似 Simple，实则深厚 —— 助你谈笑阅览外文文献的极简翻译助手",

    // Getting started
    welcome: "欢迎使用奈译屋",
    quickStart: "快速入门",
    viewGuide: "查看指南",
    changelog: "更新日志",
    updateTitle: "奈译屋 v{version} 更新",
    whatsNew: "本次更新",
    changeGuide: "新增青蛙悬浮球使用指南。",
    changeSwitch: "编辑时可用翻译命令切换到阅读视图。",
    changeHistory: "在「快速入门」中查看指南和更新日志。",
    changeGoogle: "改进 Google 翻译的请求间隔和限流后的重试策略。",
    changeLinks: "翻译链接文字时保留原网址，纯文本译文也可点击链接。",
    changeBilibili: "新增 B 站 Index-Translate 翻译引擎，无需密钥，仍在实验阶段。",
    changeLines: "按手动换行逐行翻译，自动折行的段落仍整段翻译。",
    changeProtection: "保护代码、公式和链接，改进请求限速和译文检查。",
    changeCleanup: "修复反复开关翻译时的译文残留和悬浮球消失问题。",
    changeCompatibility: "改进设置页和图标渲染，最低支持 Obsidian 1.8.7。",
    changeOrb: "点击青蛙即可开关翻译，切换笔记时自动关闭。",
    changeLanguages: "新增多语言界面、译文样式和青蛙图标。",
    guideSummary: "打开笔记，切换到阅读视图，再点击青蛙悬浮球。编辑时悬浮球会隐藏。",
    readingOnly: "青蛙悬浮球只在阅读视图中显示",
    editingHint: "实时预览和源码模式都属于编辑视图。",
    openNote: "打开一篇 Markdown 笔记",
    switchReading: "切换至阅读视图",
    readingReady: "当前笔记已在阅读视图中",
    desktopSwitch: "点击右上角的书本图标，或按",
    mobileSwitch: "轻触笔记顶部的书本图标。",
    frogRight: "点击右侧的青蛙悬浮球",
    frogLeft: "点击左侧的青蛙悬浮球",
    frogCustom: "点击笔记边缘的青蛙悬浮球",
    toggleHint: "译文显示在原文下方，再点一次收起。",
    orbHidden: "悬浮球已隐藏",
    useCommand: "在阅读视图中打开命令面板，运行「{command}」。",
    providerHint: "开启翻译后，待译文本会发送给所选服务。",
    later: "稍后体验",
    gotIt: "我知道了",
    needsReading: "当前处于编辑视图。请切换到阅读视图后再开启翻译。",
    needsNote: "请先打开一篇 Markdown 笔记。",
    switchFailed: "无法切换阅读视图，请使用笔记顶部的书本图标手动切换。",
    guideSaveFailed: "未能保存引导状态，下次启用时可能再次显示指南。",

    // Engine
    engineHeading: "翻译引擎",
    engineSelect: "当前引擎",
    engineDesc: "选择当前阅读视图使用的翻译服务",
    bilibiliDesc: "B 站官方免费公共接口，无需密钥；待译文本会发送至 B 站。实验性来源，可用性和额度由提供方决定。",
    probeEngine: "连通性测试",
    probeEngineDesc: "向当前配置的引擎发送一个测试句子以校验网络连通性",
    probing: "正在测试连通性…",
    probeSuccess: "引擎测试成功",
    probeFailed: "引擎测试失败",

    // Style
    styleHeading: "排版与译文样式",
    translationStyle: "译文渲染样式",
    translationStyleDesc: "选择就地插入段落下方时的视觉排版风格",
    styleCard: "文字底纹 (灰/奶白底纹，沿用原文排版)",
    styleQuote: "引用边线 (经典段落左侧边线)",
    styleMinimal: "极简弱化 (无底纹虚线分割)",

    // Languages
    langHeading: "语言配置",
    sourceLang: "源语言",
    targetLang: "目标语言",
    autoDetect: "自动检测 (Auto)",

    // AI Endpoint
    aiHeading: "自定义 AI 端点",
    aiBaseUrl: "服务地址 (Base URL)",
    aiBaseUrlDesc: "兼容 OpenAI 格式接口。支持本地 127.0.0.1 直连（Ollama、OMLX、LM Studio 等），无 CORS 限制",
    aiModel: "模型名称 (Model)",
    aiFetchModels: "拉取模型列表",
    aiFetchModelsDesc: "从上方服务地址读取 /v1/models 可选模型",
    aiPickModel: "快速选取模型",
    aiApiKey: "API 密钥 (API Key)",
    aiApiKeyDesc: "仅在服务要求时填写。密钥会明文保存在当前笔记库的插件文件 data.json 中。",
    aiTemperature: "采样温度 (Temperature)",
    aiDisableThinking: "关闭思考链 (Disable CoT)",
    aiDisableThinkingDesc: "传递 reasoning_effort=none。翻译任务无需思考链，关闭可降低一半延迟",
    aiTimeout: "AI 请求超时 (毫秒)",
    aiTimeoutDesc: "本地模型初次请求存在加载开销，此超时与免费网络引擎隔离计算",
    systemPrompt: "系统提示词 (System prompt)",
    systemPromptDesc: "可用占位符：{{targetLang}} {{sourceLang}}",
    userPrompt: "用户提示词 (User prompt)",
    userPromptDesc: "可用占位符：{{input}} {{targetLang}}",

    // Requests
    requestsHeading: "流量调度与防限流",
    preloadBand: "视口预取边界 (像素)",
    preloadBandDesc: "超出当前可是可视窗口多远时触发静默预加载",
    requestCapacity: "最大并发请求数",
    requestCapacityDesc: "令牌桶容量。免费端点建议较小值；Google 额外限制为串行、至少间隔 1 秒",
    requestRate: "每秒请求补充率",
    requestRateDesc: "令牌桶恢复速率",
    batchItems: "单批聚合段落数",
    batchItemsDesc: "Microsoft Edge 与 AI 引擎生效；Google 和 Bilibili 不支持此批量聚合",
    batchChars: "单批字符上限",
    requestTimeout: "单段请求超时 (毫秒)",
    maxRetries: "常规故障重试次数",

    // Filtering
    filterHeading: "段落过滤",
    minChars: "段落最小字符数",
    minWords: "段落最小词数",

    // Cache
    cacheHeading: "本地持久化缓存",
    enableCache: "启用翻译缓存",
    enableCacheDesc: "基于内容哈希的 LRU + 7天 TTL 磁盘缓存，重复阅读 0 流量消耗",
    cacheTtl: "缓存过期天数 (TTL)",
    cacheMax: "最大缓存条数",
    clearCache: "清空本地缓存",
    clearCacheDesc: "清空当前笔记库保存在 data.json 中的所有翻译条目",
    cacheCleared: "本地翻译缓存已清空",

    // Orb
    orbHeading: "交互悬浮球",
    showOrb: "显示阅读视图悬浮球",
    showOrbDesc: "在阅读视图边缘显示青蛙按钮，点击开关当前笔记的翻译层",
    orbOpacity: "静止透明度",
    orbPosition: "停靠位置",
    posRightMiddle: "右侧居中",
    posLeftMiddle: "左侧居中",
    posCustom: "自定义拖拽位置",

    // Markdown
    mdHeading: "Markdown 语法",
    renderMd: "以 Markdown 格式渲染译文",
    renderMdDesc: "保留译文中的加粗、行内代码、链接等排版格式",

    // Orb toggle labels
    orbEnable: "开启翻译层",
    orbDisable: "关闭翻译层",

    // Commands
    cmdToggle: "开关当前笔记翻译层",
    cmdClear: "清除所有注入译文",
    cmdCycle: "快速轮换翻译引擎",
    engineSwitched: "当前翻译引擎已切换为：",
  },

  "zh-tw": {
    // Header
    pluginTitle: "奈譯屋 · Naiyi Translate",
    pluginSubtitle: "看似 Simple，實則深厚 —— 助你談笑閱覽外文文獻的極簡翻譯助手",

    // Getting started
    welcome: "歡迎使用奈譯屋",
    quickStart: "快速入門",
    viewGuide: "查看指南",
    changelog: "更新日誌",
    updateTitle: "奈譯屋 v{version} 更新",
    whatsNew: "本次更新",
    changeGuide: "新增青蛙懸浮球使用指南。",
    changeSwitch: "編輯時可用翻譯命令切換至閱讀檢視。",
    changeHistory: "在「快速入門」中查看指南和更新日誌。",
    changeGoogle: "改善 Google 翻譯的請求間隔和流量受限後的重試策略。",
    changeLinks: "翻譯連結文字時保留原網址，純文字譯文也可點選連結。",
    changeBilibili: "新增 B 站 Index-Translate 翻譯引擎，無需金鑰，仍在實驗階段。",
    changeLines: "依手動換行逐行翻譯，自動折行的段落仍整段翻譯。",
    changeProtection: "保護程式碼、公式和連結，改善請求限速和譯文檢查。",
    changeCleanup: "修正反覆開關翻譯時的譯文殘留和懸浮球消失問題。",
    changeCompatibility: "改善設定頁和圖示顯示，最低支援 Obsidian 1.8.7。",
    changeOrb: "點選青蛙即可開關翻譯，切換筆記時自動關閉。",
    changeLanguages: "新增多語言介面、譯文樣式和青蛙圖示。",
    guideSummary: "開啟筆記，切換至閱讀檢視，再點選青蛙懸浮球。編輯時懸浮球會隱藏。",
    readingOnly: "青蛙懸浮球只在閱讀檢視中顯示",
    editingHint: "即時預覽和原始碼模式都屬於編輯檢視。",
    openNote: "開啟一篇 Markdown 筆記",
    switchReading: "切換至閱讀檢視",
    readingReady: "目前的筆記已在閱讀檢視中",
    desktopSwitch: "點選右上角的書本圖示，或按",
    mobileSwitch: "輕觸筆記頂端的書本圖示。",
    frogRight: "點選右側的青蛙懸浮球",
    frogLeft: "點選左側的青蛙懸浮球",
    frogCustom: "點選筆記邊緣的青蛙懸浮球",
    toggleHint: "譯文顯示在原文下方，再點一次收起。",
    orbHidden: "懸浮球已隱藏",
    useCommand: "在閱讀檢視中開啟命令面板，執行「{command}」。",
    providerHint: "開啟翻譯後，待譯文字會傳送至所選服務。",
    later: "稍後體驗",
    gotIt: "我知道了",
    needsReading: "目前處於編輯檢視。請切換至閱讀檢視後再開啟翻譯。",
    needsNote: "請先開啟一篇 Markdown 筆記。",
    switchFailed: "無法切換閱讀檢視，請使用筆記頂端的書本圖示手動切換。",
    guideSaveFailed: "無法儲存引導狀態，下次啟用時可能再次顯示指南。",

    // Engine
    engineHeading: "翻譯引擎",
    engineSelect: "當前引擎",
    engineDesc: "選擇當前閱讀視圖使用的翻譯服務",
    bilibiliDesc: "B 站官方免費公共介面，無需金鑰；待譯文字會傳送至 B 站。實驗性來源，可用性和額度由提供方決定。",
    probeEngine: "連通性測試",
    probeEngineDesc: "向當前配置的引擎發送一個測試句子以校驗網絡連通性",
    probing: "正在測試連通性…",
    probeSuccess: "引擎測試成功",
    probeFailed: "引擎測試失敗",

    // Style
    styleHeading: "排版與譯文樣式",
    translationStyle: "譯文渲染樣式",
    translationStyleDesc: "選擇就地插入段落下方時的視覺排版風格",
    styleCard: "文字底紋 (灰/奶白底紋，沿用原文排版)",
    styleQuote: "引用邊線 (經典段落左側邊線)",
    styleMinimal: "極簡弱化 (無底紋虛線分割)",

    // Languages
    langHeading: "語言配置",
    sourceLang: "源語言",
    targetLang: "目標語言",
    autoDetect: "自動檢測 (Auto)",

    // AI Endpoint
    aiHeading: "自定義 AI 端點",
    aiBaseUrl: "服務地址 (Base URL)",
    aiBaseUrlDesc: "兼容 OpenAI 格式接口。支持本地 127.0.0.1 直連（Ollama、OMLX、LM Studio 等），無 CORS 限制",
    aiModel: "模型名稱 (Model)",
    aiFetchModels: "獲取模型列表",
    aiFetchModelsDesc: "從上方服務地址讀取 /v1/models 可選模型",
    aiPickModel: "快速選取模型",
    aiApiKey: "API 金鑰 (API Key)",
    aiApiKeyDesc: "僅在服務要求時填寫。金鑰會以純文字儲存在目前筆記庫的外掛檔案 data.json 中。",
    aiTemperature: "採樣溫度 (Temperature)",
    aiDisableThinking: "關閉思考鏈 (Disable CoT)",
    aiDisableThinkingDesc: "傳遞 reasoning_effort=none。翻譯任務無需思考鏈，關閉可降低一半延遲",
    aiTimeout: "AI 請求超時 (毫秒)",
    aiTimeoutDesc: "本地模型初次請求存在加載開銷，此超時與免費網絡引擎隔離計算",
    systemPrompt: "系統提示詞 (System prompt)",
    systemPromptDesc: "可用佔位符：{{targetLang}} {{sourceLang}}",
    userPrompt: "用戶提示詞 (User prompt)",
    userPromptDesc: "可用佔位符：{{input}} {{targetLang}}",

    // Requests
    requestsHeading: "流量調度與防限流",
    preloadBand: "視口預取邊界 (像素)",
    preloadBandDesc: "超出當前可視窗口多遠時觸發靜默預加載",
    requestCapacity: "最大併發請求數",
    requestCapacityDesc: "令牌桶容量。免費端點建議較小值；Google 額外限制為串行、至少間隔 1 秒",
    requestRate: "每秒請求補充率",
    requestRateDesc: "令牌桶恢復速率",
    batchItems: "單批聚合段落數",
    batchItemsDesc: "Microsoft Edge 與 AI 引擎生效；Google 和 Bilibili 不支持此批量聚合",
    batchChars: "單批字符上限",
    requestTimeout: "單段請求超時 (毫秒)",
    maxRetries: "常規故障重試次數",

    // Filtering
    filterHeading: "段落過濾",
    minChars: "段落最小字符數",
    minWords: "段落最小詞數",

    // Cache
    cacheHeading: "本地持久化緩存",
    enableCache: "啟用翻譯緩存",
    enableCacheDesc: "基於內容哈希的 LRU + 7天 TTL 磁盤緩存，重複閱讀 0 流量消耗",
    cacheTtl: "緩存過期天數 (TTL)",
    cacheMax: "最大緩存條數",
    clearCache: "清空本地緩存",
    clearCacheDesc: "清空當前筆記庫保存在 data.json 中的所有翻譯條目",
    cacheCleared: "本地翻譯緩存已清空",

    // Orb
    orbHeading: "交互懸浮球",
    showOrb: "顯示閱讀視圖懸浮球",
    showOrbDesc: "在閱讀視圖邊緣顯示青蛙按鈕，點擊開關當前筆記的翻譯層",
    orbOpacity: "靜止透明度",
    orbPosition: "停靠位置",
    posRightMiddle: "右側居中",
    posLeftMiddle: "左側居中",
    posCustom: "自定義拖拽位置",

    // Markdown
    mdHeading: "Markdown 語法",
    renderMd: "以 Markdown 格式渲染譯文",
    renderMdDesc: "保留譯文中的加粗、行內代碼、鏈接等排版格式",

    // Orb toggle labels
    orbEnable: "開啟翻譯層",
    orbDisable: "關閉翻譯層",

    // Commands
    cmdToggle: "開關當前筆記翻譯層",
    cmdClear: "清除所有注入譯文",
    cmdCycle: "快速輪換翻譯引擎",
    engineSwitched: "當前翻譯引擎已切換為：",
  },

  en: {
    // Header
    pluginTitle: "Naiyi Translate (奈译屋)",
    pluginSubtitle: "A minimal and rapid translation assistant for seamless reading in Obsidian.",

    // Getting started
    welcome: "Welcome to Naiyi",
    quickStart: "Quick start",
    viewGuide: "View guide",
    changelog: "Changelog",
    updateTitle: "Naiyi v{version}",
    whatsNew: "What’s new",
    changeGuide: "A new guide helps you find the frog.",
    changeSwitch: "Switch views from the translation command.",
    changeHistory: "Find the guide and changelog in Quick start.",
    changeGoogle: "Improved Google request pacing and retries after rate limits.",
    changeLinks: "Translated links keep their destinations and work in plain text.",
    changeBilibili: "Added Bilibili Index-Translate as an experimental service that needs no API key.",
    changeLines: "Translate manual line breaks separately and keep wrapped text together.",
    changeProtection: "Protected code, formulas and links. Improved rate limits and translation checks.",
    changeCleanup: "Fixed leftover translations and missing frog buttons after repeated toggles.",
    changeCompatibility: "Improved settings and icon rendering. Requires Obsidian 1.8.7 or later.",
    changeOrb: "Select the frog to toggle translation. Switching notes turns translation off.",
    changeLanguages: "Added localized controls, translation styles and frog artwork.",
    guideSummary: "Open a note in Reading view and select the frog. The button stays hidden while you edit.",
    readingOnly: "The frog only appears in Reading view",
    editingHint: "Live Preview and Source mode are for editing.",
    openNote: "Open a Markdown note",
    switchReading: "Switch to Reading view",
    readingReady: "This note is already in Reading view",
    desktopSwitch: "Select the book icon at the top right or press",
    mobileSwitch: "Tap the book icon above the note.",
    frogRight: "Select the frog on the right",
    frogLeft: "Select the frog on the left",
    frogCustom: "Select the frog at the edge of the note",
    toggleHint: "Translations appear below each paragraph. Select again to hide them.",
    orbHidden: "The frog button is hidden",
    useCommand: "In Reading view, open the command palette and run “{command}”.",
    providerHint: "Your chosen service receives text when you translate.",
    later: "Maybe later",
    gotIt: "Got it",
    needsReading: "You’re editing this note. Switch to Reading view to use translation.",
    needsNote: "Open a Markdown note first.",
    switchFailed: "Couldn’t switch to Reading view. Try the book icon at the top of the note.",
    guideSaveFailed: "Couldn’t save your preference. The guide may appear again next time.",

    // Engine
    engineHeading: "Translation Engine",
    engineSelect: "Translation engine",
    engineDesc: "Choose the active translation provider",
    bilibiliDesc: "Official free public Bilibili endpoint; no key required. Sends source text to Bilibili. Experimental; availability and quotas depend on the provider.",
    probeEngine: "Probe engine",
    probeEngineDesc: "Sends one short sentence to the active engine and verifies connectivity",
    probing: "Probing engine…",
    probeSuccess: "Probe succeeded",
    probeFailed: "Probe failed",

    // Style
    styleHeading: "Appearance & Style",
    translationStyle: "Translation style",
    translationStyleDesc: "How translated text is rendered beneath original paragraphs",
    styleCard: "Text shading (ReadFrog background, original typography)",
    styleQuote: "Blockquote border (Classic left accent border)",
    styleMinimal: "Minimal unbordered (Dashed divider)",

    // Languages
    langHeading: "Languages",
    sourceLang: "Source language",
    targetLang: "Target language",
    autoDetect: "Auto detect",

    // AI Endpoint
    aiHeading: "Custom AI Endpoint",
    aiBaseUrl: "Base URL",
    aiBaseUrlDesc: "Any OpenAI-compatible server. Local endpoints work on 127.0.0.1 directly without CORS preflight",
    aiModel: "Model",
    aiFetchModels: "Fetch model list",
    aiFetchModelsDesc: "Reads /v1/models from the endpoint above",
    aiPickModel: "Pick model",
    aiApiKey: "API key",
    aiApiKeyDesc: "Only needed if your service requires a key. The plugin stores it in plain text in its data.json file.",
    aiTemperature: "Temperature",
    aiDisableThinking: "Disable model thinking",
    aiDisableThinkingDesc: "Sends reasoning_effort=none. Chain of thought doubles latency without improving translation",
    aiTimeout: "AI request timeout (ms)",
    aiTimeoutDesc: "Local models pay loading cost on the first request, isolated from the free-API timeout",
    systemPrompt: "System prompt",
    systemPromptDesc: "Placeholders: {{targetLang}} {{sourceLang}}",
    userPrompt: "User prompt",
    userPromptDesc: "Placeholders: {{input}} {{targetLang}}",

    // Requests
    requestsHeading: "Requests & Rate Limiting",
    preloadBand: "Preload band (px)",
    preloadBandDesc: "How far ahead of the viewport paragraphs get translated",
    requestCapacity: "Max concurrent requests",
    requestCapacityDesc: "Token bucket capacity. Keep this small for free services; Google also enforces one request at a time, at least 1 second apart.",
    requestRate: "Requests per second",
    requestRateDesc: "Token refill rate",
    batchItems: "Batch size (paragraphs)",
    batchItemsDesc: "Active for Microsoft Edge and AI; ignored for Google and Bilibili",
    batchChars: "Batch size (characters)",
    requestTimeout: "Request timeout (ms)",
    maxRetries: "Max retries",

    // Filtering
    filterHeading: "Filtering",
    minChars: "Min characters per paragraph",
    minWords: "Min words per paragraph",

    // Cache
    cacheHeading: "Cache",
    enableCache: "Enable translation cache",
    enableCacheDesc: "Cached hits bypass the network entirely with hash-based LRU + 7-day TTL",
    cacheTtl: "Cache TTL (days)",
    cacheMax: "Max cache entries",
    clearCache: "Clear cache",
    clearCacheDesc: "Empties the disk cache stored in data.json",
    cacheCleared: "Translation cache cleared.",

    // Orb
    orbHeading: "Floating Orb",
    showOrb: "Show floating orb",
    showOrbDesc: "A docked button that toggles translations for the current note",
    orbOpacity: "Orb resting opacity",
    orbPosition: "Orb dock position",
    posRightMiddle: "Right middle",
    posLeftMiddle: "Left middle",
    posCustom: "Custom (draggable)",

    // Markdown
    mdHeading: "Markdown",
    renderMd: "Render translation as Markdown",
    renderMdDesc: "Preserves bold, code, links, etc. in translated text",

    // Orb toggle labels
    orbEnable: "Show translations",
    orbDisable: "Hide translations",

    // Commands
    cmdToggle: "Toggle translation layer",
    cmdClear: "Clear injected translations",
    cmdCycle: "Cycle translation engine",
    engineSwitched: "Switched translation engine to: ",
  },
} as const;

export type TranslationKey = keyof typeof STRINGS["zh"];

export function t(key: TranslationKey): string {
  const lang = getLanguage();
  const dict = STRINGS[lang] || STRINGS.en;
  return (dict as Record<string, string>)[key] || STRINGS.en[key] || key;
}
