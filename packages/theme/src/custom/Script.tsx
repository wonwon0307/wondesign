import { serialize } from "@/core/script";

export interface ThemeScriptProps {
  defaultTheme: string;
  storageKey?: string;
  nonce?: string;
}

/* v8 ignore next */
function applyTheme(storageKey: string, defaultTheme: string) {
  let theme: string | null = null;

  try {
    theme = localStorage.getItem(storageKey);
  } catch {
    // localStorage is unavailable (e.g., private mode)
  }

  document.documentElement.dataset.theme = theme ?? defaultTheme;
}

export function ThemeScript({
  defaultTheme,
  storageKey = "wondesign-theme",
  nonce,
}: Readonly<ThemeScriptProps>) {
  return (
    <script
      nonce={nonce}
      dangerouslySetInnerHTML={{
        __html: `(${applyTheme.toString()})(${serialize(storageKey)},${serialize(defaultTheme)})`,
      }}
    />
  );
}
