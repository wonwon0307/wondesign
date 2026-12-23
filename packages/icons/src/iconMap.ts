import type { ComponentType } from "react";
import type { IconProps } from "@wondesign/svg2tsx";

import { Add } from "./components/Add";
import { AlbumFill } from "./components/AlbumFill";
import { AlbumOutline } from "./components/AlbumOutline";
import { AlertFill } from "./components/AlertFill";
import { AlertOutline } from "./components/AlertOutline";
import { Bell } from "./components/Bell";
import { CheckFill } from "./components/CheckFill";
import { CheckOutline } from "./components/CheckOutline";
import { Check } from "./components/Check";
import { ChevronDown } from "./components/ChevronDown";
import { ChevronLeft } from "./components/ChevronLeft";
import { ChevronRight } from "./components/ChevronRight";
import { ChevronUp } from "./components/ChevronUp";
import { Close } from "./components/Close";
import { ColorTheme } from "./components/ColorTheme";
import { CopyCode } from "./components/CopyCode";
import { Copy } from "./components/Copy";
import { DeleteFill } from "./components/DeleteFill";
import { DeleteOutline } from "./components/DeleteOutline";
import { DownloadCode } from "./components/DownloadCode";
import { Download } from "./components/Download";
import { EditFill } from "./components/EditFill";
import { EditOutline } from "./components/EditOutline";
import { EnterKey } from "./components/EnterKey";
import { ExternalLink } from "./components/ExternalLink";
import { FileFill } from "./components/FileFill";
import { FileOutline } from "./components/FileOutline";
import { HelpFill } from "./components/HelpFill";
import { HelpOutline } from "./components/HelpOutline";
import { HorizontalLine } from "./components/HorizontalLine";
import { Image } from "./components/Image";
import { Info } from "./components/Info";
import { LoadingBubble } from "./components/LoadingBubble";
import { LoadingLine } from "./components/LoadingLine";
import { LoadingTail } from "./components/LoadingTail";
import { Loading } from "./components/Loading";
import { LockFill } from "./components/LockFill";
import { LockOpenFill } from "./components/LockOpenFill";
import { LockOpenOutline } from "./components/LockOpenOutline";
import { LockOutline } from "./components/LockOutline";
import { MoonFill } from "./components/MoonFill";
import { MoonOutline } from "./components/MoonOutline";
import { Package } from "./components/Package";
import { Palette } from "./components/Palette";
import { Play } from "./components/Play";
import { Refresh } from "./components/Refresh";
import { RemoveFill } from "./components/RemoveFill";
import { RemoveOutline } from "./components/RemoveOutline";
import { Search } from "./components/Search";
import { SettingsFill } from "./components/SettingsFill";
import { SettingsOutline } from "./components/SettingsOutline";
import { SidebarArrow } from "./components/SidebarArrow";
import { Sidebar } from "./components/Sidebar";
import { SunFill } from "./components/SunFill";
import { SunOutline } from "./components/SunOutline";
import { TableFill } from "./components/TableFill";
import { TableOutline } from "./components/TableOutline";
import { TagFill } from "./components/TagFill";
import { TagOutline } from "./components/TagOutline";
import { Upload } from "./components/Upload";
import { VideoFill } from "./components/VideoFill";
import { VideoOutline } from "./components/VideoOutline";
import { WarningFill } from "./components/WarningFill";
import { WarningOutline } from "./components/WarningOutline";

export type IconName =
  | "add"
  | "album-fill"
  | "album-outline"
  | "alert-fill"
  | "alert-outline"
  | "bell"
  | "check-fill"
  | "check-outline"
  | "check"
  | "chevron-down"
  | "chevron-left"
  | "chevron-right"
  | "chevron-up"
  | "close"
  | "color-theme"
  | "copy-code"
  | "copy"
  | "delete-fill"
  | "delete-outline"
  | "download-code"
  | "download"
  | "edit-fill"
  | "edit-outline"
  | "enter-key"
  | "external-link"
  | "file-fill"
  | "file-outline"
  | "help-fill"
  | "help-outline"
  | "horizontal-line"
  | "image"
  | "info"
  | "loading-bubble"
  | "loading-line"
  | "loading-tail"
  | "loading"
  | "lock-fill"
  | "lock-open-fill"
  | "lock-open-outline"
  | "lock-outline"
  | "moon-fill"
  | "moon-outline"
  | "package"
  | "palette"
  | "play"
  | "refresh"
  | "remove-fill"
  | "remove-outline"
  | "search"
  | "settings-fill"
  | "settings-outline"
  | "sidebar-arrow"
  | "sidebar"
  | "sun-fill"
  | "sun-outline"
  | "table-fill"
  | "table-outline"
  | "tag-fill"
  | "tag-outline"
  | "upload"
  | "video-fill"
  | "video-outline"
  | "warning-fill"
  | "warning-outline";

export const iconMap: Record<IconName, ComponentType<IconProps>> = {
  add: Add,
  "album-fill": AlbumFill,
  "album-outline": AlbumOutline,
  "alert-fill": AlertFill,
  "alert-outline": AlertOutline,
  bell: Bell,
  "check-fill": CheckFill,
  "check-outline": CheckOutline,
  check: Check,
  "chevron-down": ChevronDown,
  "chevron-left": ChevronLeft,
  "chevron-right": ChevronRight,
  "chevron-up": ChevronUp,
  close: Close,
  "color-theme": ColorTheme,
  "copy-code": CopyCode,
  copy: Copy,
  "delete-fill": DeleteFill,
  "delete-outline": DeleteOutline,
  "download-code": DownloadCode,
  download: Download,
  "edit-fill": EditFill,
  "edit-outline": EditOutline,
  "enter-key": EnterKey,
  "external-link": ExternalLink,
  "file-fill": FileFill,
  "file-outline": FileOutline,
  "help-fill": HelpFill,
  "help-outline": HelpOutline,
  "horizontal-line": HorizontalLine,
  image: Image,
  info: Info,
  "loading-bubble": LoadingBubble,
  "loading-line": LoadingLine,
  "loading-tail": LoadingTail,
  loading: Loading,
  "lock-fill": LockFill,
  "lock-open-fill": LockOpenFill,
  "lock-open-outline": LockOpenOutline,
  "lock-outline": LockOutline,
  "moon-fill": MoonFill,
  "moon-outline": MoonOutline,
  package: Package,
  palette: Palette,
  play: Play,
  refresh: Refresh,
  "remove-fill": RemoveFill,
  "remove-outline": RemoveOutline,
  search: Search,
  "settings-fill": SettingsFill,
  "settings-outline": SettingsOutline,
  "sidebar-arrow": SidebarArrow,
  sidebar: Sidebar,
  "sun-fill": SunFill,
  "sun-outline": SunOutline,
  "table-fill": TableFill,
  "table-outline": TableOutline,
  "tag-fill": TagFill,
  "tag-outline": TagOutline,
  upload: Upload,
  "video-fill": VideoFill,
  "video-outline": VideoOutline,
  "warning-fill": WarningFill,
  "warning-outline": WarningOutline,
};
