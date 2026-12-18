import {
  Google_Sans,
  JetBrains_Mono,
  Kalam,
  Roboto_Slab,
} from "next/font/google";
import { headers } from "next/headers";
import { LightDarkProvider } from "@wondesign/theme/light-dark";
import { LightDarkScript } from "@wondesign/theme/light-dark/server";
import { wondesignTokenVariables } from "@wondesign/tokens";
import { Alerter } from "@wondesign/ui/Alerter";
import { Toaster } from "@wondesign/ui/Toaster";
import { clsx } from "clsx";

import { RootHeader } from "@/widgets/header";
import { styles } from "./styles.css";
import "@wondesign/reset-css";

const googleSans = Google_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  fallback: ["system-ui"],
  adjustFontFallback: false,
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const kalam = Kalam({
  subsets: ["latin"],
  weight: ["400", "700"],
});

const robotoSlab = Roboto_Slab({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

interface Props {
  children: React.ReactNode;
}

export async function RootLayout({ children }: Readonly<Props>) {
  // Set by proxy.ts for every request
  const nonce = (await headers()).get("x-nonce") ?? undefined;

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <style
          nonce={nonce}
          dangerouslySetInnerHTML={{ __html: wondesignTokenVariables }}
        />
        <LightDarkScript nonce={nonce} />
      </head>
      <LightDarkProvider defaultMode="system">
        <body
          className={clsx(
            googleSans.className,
            jetBrainsMono.className,
            kalam.className,
            robotoSlab.className,
            styles.body,
          )}
        >
          <RootHeader />
          <main className={styles.main} role="main">
            {children}
          </main>
          <footer role="contentinfo">Footer</footer>
          <Alerter />
          <Toaster />
        </body>
      </LightDarkProvider>
    </html>
  );
}
