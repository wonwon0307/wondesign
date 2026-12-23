import { AppIcon, type IconName } from "@wondesign/ui/AppIcon";
import { InlineCode } from "@wondesign/ui/InlineCode";

import { styles } from "./styles.css";

const allIcons: IconName[] = [
  "add",
  "album-fill",
  "album-outline",
  "alert-fill",
  "alert-outline",
  "bell",
  "check",
  "check-fill",
  "check-outline",
  "chevron-down",
  "chevron-left",
  "chevron-right",
  "chevron-up",
  "close",
  "color-theme",
  "copy",
  "copy-code",
  "delete-fill",
  "delete-outline",
  "download",
  "download-code",
  "edit-fill",
  "edit-outline",
  "enter-key",
  "external-link",
  "file-fill",
  "file-outline",
  "help-fill",
  "help-outline",
  "horizontal-line",
  "image",
  "info",
  "loading",
  "loading-bubble",
  "loading-line",
  "loading-tail",
  "lock-fill",
  "lock-outline",
  "lock-open-fill",
  "lock-open-outline",
  "moon-fill",
  "moon-outline",
  "package",
  "palette",
  "play",
  "refresh",
  "remove-fill",
  "remove-outline",
  "search",
  "settings-fill",
  "settings-outline",
  "sidebar",
  "sidebar-arrow",
  "sun-fill",
  "sun-outline",
  "table-fill",
  "table-outline",
  "tag-fill",
  "tag-outline",
  "upload",
  "video-fill",
  "video-outline",
  "warning-fill",
  "warning-outline",
];

export function IconPreview() {
  return (
    <div className={styles.iconGrid}>
      {allIcons.map((icon) => (
        <div key={icon} className={styles.iconBox}>
          <AppIcon icon={icon} size={24} />
          <InlineCode>{icon}</InlineCode>
        </div>
      ))}
    </div>
  );
}
