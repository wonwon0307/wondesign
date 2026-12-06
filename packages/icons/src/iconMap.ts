import type { ComponentType } from "react";
import type { IconProps } from "@wondesign/svg2tsx";

import { Alert } from "./components/Alert";
import { Bell } from "./components/Bell";
import { CheckCircle } from "./components/CheckCircle";
import { CheckFill } from "./components/CheckFill";
import { Check } from "./components/Check";
import { ChevronDown } from "./components/ChevronDown";
import { ChevronRight } from "./components/ChevronRight";
import { Close } from "./components/Close";
import { ColorTheme } from "./components/ColorTheme";
import { CopyCode } from "./components/CopyCode";
import { Copy } from "./components/Copy";
import { DownloadCode } from "./components/DownloadCode";
import { Download } from "./components/Download";
import { EnterKey } from "./components/EnterKey";
import { ErrorCircle } from "./components/ErrorCircle";
import { ExternalLink } from "./components/ExternalLink";
import { Info } from "./components/Info";
import { LoadingBubble } from "./components/LoadingBubble";
import { LoadingLine } from "./components/LoadingLine";
import { LoadingTail } from "./components/LoadingTail";
import { Loading } from "./components/Loading";
import { Moon } from "./components/Moon";
import { Package } from "./components/Package";
import { Palette } from "./components/Palette";
import { SidebarArrow } from "./components/SidebarArrow";
import { Sidebar } from "./components/Sidebar";
import { Sun } from "./components/Sun";
import { Upload } from "./components/Upload";
import { Warning } from "./components/Warning";

export type IconName =
  | "alert"
  | "bell"
  | "check-circle"
  | "check-fill"
  | "check"
  | "chevron-down"
  | "chevron-right"
  | "close"
  | "color-theme"
  | "copy-code"
  | "copy"
  | "download-code"
  | "download"
  | "enter-key"
  | "error-circle"
  | "external-link"
  | "info"
  | "loading-bubble"
  | "loading-line"
  | "loading-tail"
  | "loading"
  | "moon"
  | "package"
  | "palette"
  | "sidebar-arrow"
  | "sidebar"
  | "sun"
  | "upload"
  | "warning";

export const iconMap: Record<IconName, ComponentType<IconProps>> = {
  alert: Alert,
  bell: Bell,
  "check-circle": CheckCircle,
  "check-fill": CheckFill,
  check: Check,
  "chevron-down": ChevronDown,
  "chevron-right": ChevronRight,
  close: Close,
  "color-theme": ColorTheme,
  "copy-code": CopyCode,
  copy: Copy,
  "download-code": DownloadCode,
  download: Download,
  "enter-key": EnterKey,
  "error-circle": ErrorCircle,
  "external-link": ExternalLink,
  info: Info,
  "loading-bubble": LoadingBubble,
  "loading-line": LoadingLine,
  "loading-tail": LoadingTail,
  loading: Loading,
  moon: Moon,
  package: Package,
  palette: Palette,
  "sidebar-arrow": SidebarArrow,
  sidebar: Sidebar,
  sun: Sun,
  upload: Upload,
  warning: Warning,
};
