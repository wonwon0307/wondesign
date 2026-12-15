---
"@wondesign/tokens": minor
---

Rename the font size tokens to a neutral scale. The values are unchanged.

- `tokens.typography.fontSize`: `bodyExtraSmall`, `bodySmall`, `bodyMedium`, `bodyLarge`, `bodyExtraLarge`, `headingSmall`, `headingMedium` and `headingLarge` are
  now `xs`, `sm`, `md`, `lg`, `xl`, `2xl`, `3xl` and `4xl`.
- CSS variables: `--font-size-body-xs` … `--font-size-body-xl` are now `--font-size-xs` … `--font-size-xl`, and `--font-size-heading-sm`, `--font-size-heading-md`
  and `--font-size-heading-lg` are now `--font-size-2xl`, `--font-size-3xl` and `--font-size-4xl`.

If you redeclare the old CSS variables, rename them. Otherwise they're ignored, and the defaults are used instead.
