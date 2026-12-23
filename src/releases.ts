import type { TranslationKey } from "./i18n";

export interface Release {
  version: string;
  changes: TranslationKey[];
  announcement?: "guide" | "summary";
}

// Newest first. Ordinary releases have no announcement. Only the most recent
// marked release is shown, even when a vault has skipped several updates.
export const RELEASES: Release[] = [
  { version: "0.1.12", announcement: "guide", changes: ["changeGuide", "changeSwitch", "changeHistory"] },
  { version: "0.1.11", changes: ["changeGoogle"] },
  { version: "0.1.10", changes: ["changeLinks"] },
  { version: "0.1.9", changes: ["changeBilibili"] },
  { version: "0.1.8", changes: ["changeLines"] },
  { version: "0.1.7", changes: ["changeProtection"] },
  { version: "0.1.6", changes: ["changeCleanup"] },
  { version: "0.1.5", changes: ["changeCompatibility"] },
  { version: "0.1.4", changes: ["changeOrb"] },
  { version: "0.1.3", changes: ["changeLanguages"] },
];

export function pendingAnnouncement(lastSeen: string): Release | undefined {
  const current = RELEASES.find((release) => release.announcement);
  if (!current || current.version.localeCompare(lastSeen, "en", { numeric: true }) <= 0) return;
  return current;
}
