---
"@wondesign/theme": patch
---

- Add `isReady` to `useLightDark` and `useTheme`, which turns `true` once hydration has finished. Until then, the hook returns the defaults.
- Remove the `LightDarkOptions` type export from `@wondesign/theme/light-dark`.
