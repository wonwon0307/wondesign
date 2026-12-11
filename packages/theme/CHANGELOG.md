# @wondesign/theme

## 0.2.1

### Patch Changes

- [#175](https://github.com/wonwon0307/wondesign/pull/175) [`c471ff9`](https://github.com/wonwon0307/wondesign/commit/c471ff94e1d5ec26640a1ad3614b02ad7913aef0) Thanks [@wonwon0307](https://github.com/wonwon0307)! - - Add `isReady` to `useLightDark` and `useTheme`, which turns `true` once hydration has finished. Until then, the hook returns the defaults.
  - Remove the `LightDarkOptions` type export from `@wondesign/theme/light-dark`.

## 0.2.0

### Minor Changes

- [#168](https://github.com/wonwon0307/wondesign/pull/168) [`39eb9c9`](https://github.com/wonwon0307/wondesign/commit/39eb9c9e65da0fe46664ea76eff1961ffb66d3e0) Thanks [@wonwon0307](https://github.com/wonwon0307)! - Rename the script prop types, so both `/server` entries can be imported together without a name clash.

  - `ScriptProps` from `@wondesign/theme/server` is now `ThemeScriptProps`.
  - `ScriptProps` from `@wondesign/theme/light-dark/server` is now `LightDarkScriptProps`.

  **Breaking:** update any `import type { ScriptProps }` to the new names. The components and their props are unchanged.

## 0.1.0

### Minor Changes

- [#86](https://github.com/wonwon0307/wondesign/pull/86) [`7315282`](https://github.com/wonwon0307/wondesign/commit/7315282e442fb8685eaf37ac3306b2ebcee60ede) Thanks [@wonwon0307](https://github.com/wonwon0307)! - Initial release of `@wondesign/theme`, a persisted theme switching, synced across tabs with no first-paint flash.

  - **Light-Dark** (`@wondesign/theme/light-dark`): `LightDarkProvider` and `useLightDark` for a light / dark / system switch that follows the OS setting live. Supports one or more themes per side, and `disableSystem` for a light / dark only switch.
  - **Named Themes** (`@wondesign/theme`): `ThemeProvider` and `useTheme` for a flat list of themes, none of them tied to light or dark.
  - **No first-paint flash**: `LightDarkScript` and `ThemeScript` (from the `/server` entries) apply the saved theme in the `<head>`, before the page is painted. Both accept a `nonce` for nonce-based Content
    Security Policies.
  - **Persistence and cross-tab sync**: the user's choice is saved, used again on every visit, and followed by other open tabs right away.
  - **Plain CSS hooks**: the theme is written to `<html>` as `data-theme`, plus `data-color-scheme` and `color-scheme` for Light-Dark, so `light-dark()` colors and attribute selectors follow it.
