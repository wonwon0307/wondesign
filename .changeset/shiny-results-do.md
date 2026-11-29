---
"@wondesign/theme": minor
---

Rename the script prop types, so both `/server` entries can be imported together without a name clash.

- `ScriptProps` from `@wondesign/theme/server` is now `ThemeScriptProps`.
- `ScriptProps` from `@wondesign/theme/light-dark/server` is now `LightDarkScriptProps`.

**Breaking:** update any `import type { ScriptProps }` to the new names. The components and their props are unchanged.
