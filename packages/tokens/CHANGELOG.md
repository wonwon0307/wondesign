# @wondesign/tokens

## 0.3.0

### Minor Changes

- [#190](https://github.com/wonwon0307/wondesign/pull/190) [`906a9b6`](https://github.com/wonwon0307/wondesign/commit/906a9b6349eb1772ec7f24df4d5ae030fcc1671e) Thanks [@wonwon0307](https://github.com/wonwon0307)! - Rename the font size tokens to a neutral scale. The values are unchanged.

  - `tokens.typography.fontSize`: `bodyExtraSmall`, `bodySmall`, `bodyMedium`, `bodyLarge`, `bodyExtraLarge`, `headingSmall`, `headingMedium` and `headingLarge` are
    now `xs`, `sm`, `md`, `lg`, `xl`, `2xl`, `3xl` and `4xl`.
  - CSS variables: `--font-size-body-xs` … `--font-size-body-xl` are now `--font-size-xs` … `--font-size-xl`, and `--font-size-heading-sm`, `--font-size-heading-md`
    and `--font-size-heading-lg` are now `--font-size-2xl`, `--font-size-3xl` and `--font-size-4xl`.

  If you redeclare the old CSS variables, rename them. Otherwise they're ignored, and the defaults are used instead.

## 0.2.0

### Minor Changes

- [#152](https://github.com/wonwon0307/wondesign/pull/152) [`1e88666`](https://github.com/wonwon0307/wondesign/commit/1e88666de39fff65f3f6ff7f6b4f5e08365b9c13) Thanks [@wonwon0307](https://github.com/wonwon0307)! - Add `mediaQueries.reducedMotion`, a ready-made query for users who've asked their system for less motion, to tone down or turn off animations.

  - **Ready to use**: `"(prefers-reduced-motion: reduce)"`, used like any other query in `mediaQueries`.
  - **Kept when customizing**: spreading the default `mediaQueries` into your own keeps `reducedMotion` alongside `hoverable`.

## 0.1.3

### Patch Changes

- [#126](https://github.com/wonwon0307/wondesign/pull/126) [`2ec1ae0`](https://github.com/wonwon0307/wondesign/commit/2ec1ae078c7c76f119b0f1dfbbe11be95d032583) Thanks [@wonwon0307](https://github.com/wonwon0307)! - The `pending` opacity token now defaults to `0.75`, up from `0.6`.

## 0.1.2

### Patch Changes

- [#123](https://github.com/wonwon0307/wondesign/pull/123) [`9f6f9c4`](https://github.com/wonwon0307/wondesign/commit/9f6f9c4e14e300d8398859ffdfa6c0359c6b6a74) Thanks [@wonwon0307](https://github.com/wonwon0307)! - Updates to the opacity tokens.

  - **`hover`**: A new opacity token for elements under the pointer, as `--opacity-hover`. Defaults to `0.85`.
  - **`disabled`**: Now defaults to `0.5`, up from `0.4`.

## 0.1.1

### Patch Changes

- [#121](https://github.com/wonwon0307/wondesign/pull/121) [`3e56e61`](https://github.com/wonwon0307/wondesign/commit/3e56e61a2f2718a009d85a32e5211fadbb9405ae) Thanks [@wonwon0307](https://github.com/wonwon0307)! - Updates to the opacity tokens.

  - **`hover`**: A new opacity token for elements under the pointer, as `--opacity-hover`. Defaults to `0.65`.
  - **`disabled`**: Now defaults to `0.75`, up from `0.4`.

## 0.1.0

### Minor Changes

- [#83](https://github.com/wonwon0307/wondesign/pull/83) [`7046028`](https://github.com/wonwon0307/wondesign/commit/70460286fcef6d4fe96799e214d6f4570da30212) Thanks [@wonwon0307](https://github.com/wonwon0307)! - Initial release of `@wondesign/tokens`, a framework-agnostic token foundation for design systems.

  - **Design tokens**: a semantic vocabulary across seven categories (colors, elevation, opacity, radius, spacing, typography and z-index), exposed as CSS variables
    with built-in fallbacks and mirrored by the typed `tokens` object.
  - **`wondesignTokenVariables`**: the WonDesign preset stylesheet, with light/dark color pairs and the WonDesign web fonts.
  - **`buildCssVariables`**: builds a stylesheet from your own values, scoped to any selector. Any category can be extended with keys of your own.
  - **Default values**: `wondesignLight`, `wondesignDark`, `defaultElevation`, `defaultOpacity`, `defaultRadius`, `defaultSpacing`, `defaultTypography` and
    `defaultZIndex`, to build your own values from.
  - **Color helpers**: `mergeLightDark` merges two palettes into `light-dark()` pairs; `colorWithFade` and `colorWithOpacity` derive tints and translucent colors with
    `color-mix()`, in any color space.
  - **Media queries**: `mediaQueries` provides ready-made breakpoint and hover queries; `createSimpleBreakpointQueries` and `createBreakpointQueries` build
    breakpoints from your own widths.
