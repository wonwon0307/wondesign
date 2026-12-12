import { useEffect, useState } from "react";
import {
  bundledLanguages,
  bundledLanguagesAlias,
  codeToTokens,
  type BundledLanguage,
  type ThemedToken,
} from "shiki/bundle/web";
import { clsx } from "clsx";

import { styles } from "./styles.css";

export interface CodeBlockPreProps extends Omit<
  React.ComponentProps<"pre">,
  "children" | "lang"
> {
  code: string;
  lang?: string;
  showLineNumbers?: boolean;
  reset?: boolean;
}

function resolveLang(lang: string): BundledLanguage | "plaintext" {
  if (lang in bundledLanguages || lang in bundledLanguagesAlias) {
    return lang as BundledLanguage;
  }

  return "plaintext";
}

export function CodeBlockPre({
  code,
  lang = "plaintext",
  showLineNumbers = false,
  reset = false,
  className,
  ...rest
}: Readonly<CodeBlockPreProps>) {
  const [tokens, setTokens] = useState<ThemedToken[][]>();
  const [failed, setFailed] = useState<boolean>(false);
  const resolvedLang = resolveLang(lang);

  useEffect(() => {
    let cancelled = false;

    async function highlight() {
      try {
        const result = await codeToTokens(code, {
          lang: resolvedLang,
          themes: {
            light: "github-light-default",
            dark: "github-dark-default",
          },
          defaultColor: "light-dark()",
        });

        if (cancelled) return;
        setTokens(result.tokens);
        setFailed(false);
      } catch (err) {
        if (cancelled) return;
        console.error(
          "[WonDesign UI] CodeBlock syntax highlighting failed",
          err,
        );
        setFailed(true);
      }
    }

    void highlight();

    return () => {
      cancelled = true;
    };
  }, [code, resolvedLang]);

  useEffect(() => {
    if (
      resolvedLang === "plaintext" &&
      lang !== "plaintext" &&
      process.env.NODE_ENV !== "production"
    ) {
      console.warn(
        `[WonDesign UI] CodeBlock: Unsupported language "${lang}", falling back to plaintext.`,
      );
    }
  }, [lang, resolvedLang]);

  if (failed || !tokens) {
    const lines = code.split("\n");

    return (
      <pre
        {...rest}
        tabIndex={0} // NOSONAR: scrollable region
        className={clsx(styles.pre({ reset }), className)}
      >
        <code className={styles.code({ showLineNumbers })}>
          {lines.map((line, index) => (
            <span
              key={`${index}:${line}`}
              className={styles.line({ showLineNumbers })}
              data-line={index + 1}
            >
              {line || " "}
            </span>
          ))}
        </code>
      </pre>
    );
  }

  return (
    <pre
      {...rest}
      tabIndex={0} // NOSONAR: scrollable region
      className={clsx(styles.pre({ reset }), className)}
    >
      <code className={styles.code({ showLineNumbers })}>
        {tokens.map((line, i) => (
          <span
            key={`${i}-${line.map((token) => token.offset).join(",")}`}
            className={styles.line({ showLineNumbers })}
            data-line={i + 1}
          >
            {line.length === 0
              ? " "
              : line.map((token) => (
                  <span key={`${i}:${token.offset}`} style={token.htmlStyle}>
                    {token.content}
                  </span>
                ))}
          </span>
        ))}
      </code>
    </pre>
  );
}
