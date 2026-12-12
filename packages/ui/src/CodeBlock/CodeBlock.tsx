import { AppIcon, type IconName } from "@wondesign/icons";
import { clsx } from "clsx";

import { CodeBlockPre } from "./Pre";
import { Copy } from "./Copy";
import { styles, vars } from "./styles.css";

export interface CodeBlockProps extends Omit<
  React.ComponentProps<"div">,
  "children"
> {
  code: string;
  lang?: string;
  title?: string;
  icon?: IconName;
  showLineNumbers?: boolean;
  maxNumLines?: number;
  size?: "small" | "medium" | "large";
  timeout?: number;
  copyLabel?: string;
  copiedLabel?: string;
}

export function CodeBlock({
  code,
  lang = "plaintext",
  title,
  icon,
  size = "medium",
  showLineNumbers = false,
  maxNumLines = 0,
  timeout,
  copyLabel,
  copiedLabel,
  className,
  ...rest
}: Readonly<CodeBlockProps>) {
  const hasHeader = Boolean(title || icon);
  const vertical = maxNumLines ? "scroll" : "hidden";

  const iconSize = () => {
    switch (size) {
      case "small":
        return 12;
      case "large":
        return 20;
      default:
        return 16;
    }
  };

  return (
    <div {...rest} className={clsx(styles.wrapper, className)}>
      {hasHeader && (
        <div className={styles.header}>
          {icon && <AppIcon icon={icon} size={iconSize()} />}
          {title && <span className={styles.title({ size })}>{title}</span>}
          <Copy
            code={code}
            timeout={timeout}
            copyLabel={copyLabel}
            copiedLabel={copiedLabel}
          />
        </div>
      )}
      <CodeBlockPre
        code={code}
        lang={lang}
        showLineNumbers={showLineNumbers}
        className={styles.codeBlock({ size, vertical })}
        style={{ [vars.numLines]: maxNumLines }}
      />
      {!hasHeader && (
        <Copy
          code={code}
          timeout={timeout}
          copyLabel={copyLabel}
          copiedLabel={copiedLabel}
          floating
        />
      )}
    </div>
  );
}
