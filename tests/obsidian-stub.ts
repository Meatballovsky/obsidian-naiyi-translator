// Minimal stand-in for the Obsidian API module so engine code can be exercised
// in Node; requestUrl is mapped onto global fetch.
let language = "en";
export function getLanguage(): string { return language; }
export function setTestLanguage(value: string): void { language = value; }
export const Platform = { isMobile: false, isMacOS: false };
export function setIcon(el: HTMLElement, icon: string): void { el.dataset.icon = icon; }

export function sanitizeHTMLToDom(html: string): DocumentFragment {
  const parsed = new window.DOMParser().parseFromString(html, "text/html");
  const fragment = document.createDocumentFragment();
  for (const node of Array.from(parsed.body.childNodes)) fragment.append(document.importNode(node, true));
  return fragment;
}

export class Component {
  private disposers: (() => void)[] = [];
  load(): void {}
  register(disposer: () => void): void { this.disposers.push(disposer); }
  unload(): void {
    for (const dispose of this.disposers.splice(0)) dispose();
  }
}
export class Plugin extends Component {}
export class MarkdownView {}
export class PluginSettingTab {}
export class Setting {}
export class App {}
export class Modal {
  modalEl = document.createElement("div");
  titleEl = this.modalEl.createDiv();
  contentEl = this.modalEl.createDiv();
  constructor(public app: App) {}
  setTitle(title: string) { this.titleEl.textContent = title; return this; }
  onOpen() {}
  onClose() {}
  open() { document.body.append(this.modalEl); this.onOpen(); }
  close() { this.modalEl.remove(); this.onClose(); }
}
export class Notice {
  containerEl = document.createElement("div");
  constructor(message: string | DocumentFragment) {
    this.containerEl.className = "notice";
    this.containerEl.append(message);
    document.body.append(this.containerEl);
  }
  hide() { this.containerEl.remove(); }
}
export const MarkdownRenderer = { render: async () => {} };
export interface RequestUrlParam {
  url: string;
  method?: string;
  headers?: Record<string, string>;
  body?: string | ArrayBuffer;
  throw?: boolean;
}

export async function requestUrl(request: RequestUrlParam | string): Promise<{ status: number; text: string; json: unknown; headers: Record<string, string> }> {
  const param = typeof request === "string" ? { url: request } : request;
  const response = await fetch(param.url, {
    method: param.method ?? "GET",
    headers: param.headers,
    body: param.body as string | undefined,
  });
  const text = await response.text();
  let json: unknown = undefined;
  try {
    json = JSON.parse(text);
  } catch {
    /* leave undefined */
  }
  if (!response.ok && param.throw !== false) {
    throw new Error(`HTTP ${response.status}`);
  }
  return { status: response.status, text, json, headers: Object.fromEntries(response.headers) };
}
