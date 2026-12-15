export interface TypographyTokens {
  fontSize: {
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
    "2xl": string;
    "3xl": string;
    "4xl": string;
  };
  lineHeight: {
    single: string;
    heading: string;
    title: string;
    body: string;
    paragraph: string;
  };
  fontWeight: {
    regular: string;
    medium: string;
    semibold: string;
    bold: string;
  };
  fontFamily: {
    brand: string;
    normal: string;
    code: string;
    quote: string;
  };
}

export const typographyCssVariables: TypographyTokens = {
  fontSize: {
    xs: "--font-size-xs",
    sm: "--font-size-sm",
    md: "--font-size-md",
    lg: "--font-size-lg",
    xl: "--font-size-xl",
    "2xl": "--font-size-2xl",
    "3xl": "--font-size-3xl",
    "4xl": "--font-size-4xl",
  },
  lineHeight: {
    single: "--line-height-single",
    heading: "--line-height-heading",
    title: "--line-height-title",
    body: "--line-height-body",
    paragraph: "--line-height-paragraph",
  },
  fontWeight: {
    regular: "--font-weight-regular",
    medium: "--font-weight-medium",
    semibold: "--font-weight-semibold",
    bold: "--font-weight-bold",
  },
  fontFamily: {
    brand: "--font-family-brand",
    normal: "--font-family-normal",
    code: "--font-family-code",
    quote: "--font-family-quote",
  },
};

export const defaultTypography: TypographyTokens = {
  fontSize: {
    xs: "0.75rem",
    sm: "0.875rem",
    md: "1rem",
    lg: "1.125rem",
    xl: "1.25rem",
    "2xl": "1.5rem",
    "3xl": "1.75rem",
    "4xl": "2rem",
  },
  lineHeight: {
    single: "1",
    heading: "1.2",
    title: "1.35",
    body: "1.5",
    paragraph: "1.7",
  },
  fontWeight: {
    regular: "400",
    medium: "500",
    semibold: "600",
    bold: "700",
  },
  fontFamily: {
    brand: "'Brush Script MT', cursive",
    normal: "Arial, sans-serif",
    code: "'Courier New', monospace",
    quote: "'Georgia', serif",
  },
};

export const typographyTokens: TypographyTokens = {
  fontSize: {
    xs: `var(${typographyCssVariables.fontSize.xs}, ${defaultTypography.fontSize.xs})`,
    sm: `var(${typographyCssVariables.fontSize.sm}, ${defaultTypography.fontSize.sm})`,
    md: `var(${typographyCssVariables.fontSize.md}, ${defaultTypography.fontSize.md})`,
    lg: `var(${typographyCssVariables.fontSize.lg}, ${defaultTypography.fontSize.lg})`,
    xl: `var(${typographyCssVariables.fontSize.xl}, ${defaultTypography.fontSize.xl})`,
    "2xl": `var(${typographyCssVariables.fontSize["2xl"]}, ${defaultTypography.fontSize["2xl"]})`,
    "3xl": `var(${typographyCssVariables.fontSize["3xl"]}, ${defaultTypography.fontSize["3xl"]})`,
    "4xl": `var(${typographyCssVariables.fontSize["4xl"]}, ${defaultTypography.fontSize["4xl"]})`,
  },
  lineHeight: {
    single: `var(${typographyCssVariables.lineHeight.single}, ${defaultTypography.lineHeight.single})`,
    heading: `var(${typographyCssVariables.lineHeight.heading}, ${defaultTypography.lineHeight.heading})`,
    title: `var(${typographyCssVariables.lineHeight.title}, ${defaultTypography.lineHeight.title})`,
    body: `var(${typographyCssVariables.lineHeight.body}, ${defaultTypography.lineHeight.body})`,
    paragraph: `var(${typographyCssVariables.lineHeight.paragraph}, ${defaultTypography.lineHeight.paragraph})`,
  },
  fontWeight: {
    regular: `var(${typographyCssVariables.fontWeight.regular}, ${defaultTypography.fontWeight.regular})`,
    medium: `var(${typographyCssVariables.fontWeight.medium}, ${defaultTypography.fontWeight.medium})`,
    semibold: `var(${typographyCssVariables.fontWeight.semibold}, ${defaultTypography.fontWeight.semibold})`,
    bold: `var(${typographyCssVariables.fontWeight.bold}, ${defaultTypography.fontWeight.bold})`,
  },
  fontFamily: {
    brand: `var(${typographyCssVariables.fontFamily.brand}, ${defaultTypography.fontFamily.brand})`,
    normal: `var(${typographyCssVariables.fontFamily.normal}, ${defaultTypography.fontFamily.normal})`,
    code: `var(${typographyCssVariables.fontFamily.code}, ${defaultTypography.fontFamily.code})`,
    quote: `var(${typographyCssVariables.fontFamily.quote}, ${defaultTypography.fontFamily.quote})`,
  },
};
