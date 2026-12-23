import { App, MarkdownView, Modal, Notice, Platform, sanitizeHTMLToDom, setIcon } from "obsidian";
import { t } from "../i18n";
import { RELEASES, type Release } from "../releases";
import type { TranslatorSettings } from "../settings";
import { FROG_ORB_SVG, FULL_LOGO_SVG } from "./icons";

function commandHint(): string {
  return t("useCommand").replace("{command}", t("cmdToggle"));
}

export function guideSummary(showOrb: boolean): string {
  return showOrb ? t("guideSummary") : `${t("orbHidden")} · ${commandHint()}`;
}

/** Capture the note at display time. A notice can outlive the active tab. */
function readingAction(app: App, view: MarkdownView): () => Promise<void> {
  const file = view.file;
  return async () => {
    if (!file || app.workspace.getActiveViewOfType(MarkdownView) !== view || view.file !== file) return;
    if (view.getMode() === "preview") return;
    try {
      const state = view.leaf.getViewState();
      await view.leaf.setViewState({ ...state, state: { ...state.state, mode: "preview" } });
      // The existing mode observer attaches the orb. Translation stays opt-in.
    } catch {
      new Notice(t("switchFailed"));
    }
  };
}

export function showReadingNotice(app: App, view: MarkdownView): Notice {
  const switchView = readingAction(app, view);
  const fragment = createFragment();
  const body = fragment.createDiv({ cls: "obstr-reading-notice" });
  body.createDiv({ text: t("needsReading") });
  const button = body.createEl("button", { text: t("switchReading") });
  const notice = new Notice(fragment, 10000);
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    button.disabled = true;
    notice.hide();
    void switchView();
  });
  return notice;
}

export type GuidePage = "guide" | "changelog" | Release;

export class OnboardingModal extends Modal {
  constructor(
    app: App,
    private settings: TranslatorSettings,
    private page: GuidePage,
    private onDismiss: () => void
  ) {
    super(app);
  }

  onOpen(): void {
    const { contentEl, page } = this;
    this.modalEl.addClass("obstr-guide");
    if (page === "changelog") {
      this.showHistory();
      return;
    }

    const update = page === "guide" ? null : page;
    this.setTitle(update ? t("updateTitle").replace("{version}", update.version) : t("welcome"));
    if (update?.announcement === "summary") {
      this.showChanges(update);
      const actions = contentEl.createDiv({ cls: "modal-button-container" });
      actions.createEl("button", { text: t("changelog") }).addEventListener("click", () => this.showHistory());
      this.addDoneButton(actions);
      return;
    }
    this.showGuide(update);
  }

  private showChanges(release: Release): void {
    const section = this.contentEl.createEl("section", { cls: "obstr-release" });
    const history = this.page === "changelog";
    section.createEl("strong", { text: history ? `v${release.version}` : t("whatsNew") });
    const list = section.createEl("ul");
    for (const change of release.changes) list.createEl("li", { text: t(change) });
  }

  private showHistory(): void {
    this.page = "changelog";
    this.setTitle(t("changelog"));
    this.contentEl.empty();
    this.contentEl.addClass("obstr-changelog");
    for (const release of RELEASES) this.showChanges(release);
    this.addDoneButton(this.contentEl.createDiv({ cls: "modal-button-container" }));
  }

  private addDoneButton(actions: HTMLElement): void {
    actions.createEl("button", { cls: "mod-cta", text: t("gotIt") })
      .addEventListener("click", () => this.close());
  }

  private showGuide(update: Release | null): void {
    const { contentEl, settings } = this;
    const view = this.app.workspace.getActiveViewOfType(MarkdownView);
    const reading = view?.getMode() === "preview";

    const intro = contentEl.createDiv({ cls: "obstr-guide-intro" });
    const logo = intro.createDiv({ cls: "obstr-settings-hero-logo", attr: { "aria-hidden": "true" } });
    const badge = sanitizeHTMLToDom(FULL_LOGO_SVG);
    // The labelled settings logo can be in the same document, behind the modal.
    badge.querySelectorAll("title, desc").forEach((node) => node.remove());
    badge.querySelector("svg")?.removeAttribute("aria-labelledby");
    logo.append(badge);
    const copy = intro.createDiv();
    copy.createEl("strong", { text: t(settings.showOrb ? "readingOnly" : "orbHidden") });
    copy.createDiv({ cls: "obstr-guide-detail", text: t("editingHint") });

    const steps = contentEl.createEl("ol", { cls: "obstr-guide-steps" });
    const step = (icon: string, title: string) => {
      const row = steps.createEl("li");
      const symbol = row.createSpan({ cls: "obstr-guide-symbol", attr: { "aria-hidden": "true" } });
      if (icon === "frog") symbol.append(sanitizeHTMLToDom(FROG_ORB_SVG));
      else setIcon(symbol, icon);
      const text = row.createDiv();
      text.createDiv({ cls: "obstr-guide-label", text: title });
      return text;
    };
    step("file-text", t("openNote"));
    const mode = step("book-open", t(reading ? "readingReady" : "switchReading"));
    if (!reading) {
      const hint = mode.createDiv({
        cls: "obstr-guide-detail",
        text: t(Platform.isMobile ? "mobileSwitch" : "desktopSwitch"),
      });
      if (!Platform.isMobile) hint.createEl("kbd", { text: Platform.isMacOS ? "⌘ + E" : "Ctrl + E" });
    }

    if (settings.showOrb) {
      const position = settings.orbPosition;
      const label = t(position === "custom" ? "frogCustom" : position === "left-middle" ? "frogLeft" : "frogRight");
      step("frog", label).createDiv({ cls: "obstr-guide-detail", text: t("toggleHint") });
    } else {
      step("terminal", commandHint());
    }

    if (update) this.showChanges(update);
    contentEl.createEl("p", { cls: "obstr-guide-privacy", text: t("providerHint") });
    const actions = contentEl.createDiv({ cls: "modal-button-container" });
    const switchView = view?.file && !reading ? readingAction(this.app, view) : null;
    if (!switchView) {
      this.addDoneButton(actions);
      return;
    }
    actions.createEl("button", { text: t(update ? "gotIt" : "later") })
      .addEventListener("click", () => this.close());
    const primary = actions.createEl("button", { cls: "mod-cta", text: t("switchReading") });
    primary.addEventListener("click", () => {
      this.close();
      void switchView();
    });
  }

  onClose(): void {
    this.contentEl.empty();
    this.onDismiss();
  }
}
