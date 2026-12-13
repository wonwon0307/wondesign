import { AppIcon } from "@wondesign/icons";
import { clsx } from "clsx";

import { styles } from "./styles.css";

export interface CalloutProps extends Omit<
  React.ComponentProps<"div">,
  "title"
> {
  children: React.ReactNode; // the message
  title?: string;
  icon?: React.ReactNode;
  actions?: React.ReactNode;
  variant?: "info" | "warning" | "error" | "success";
  size?: "small" | "medium" | "large";
}

export function Callout({
  children,
  title,
  icon,
  actions,
  variant = "info",
  size = "medium",
  className,
  ...rest
}: Readonly<CalloutProps>) {
  return (
    <div
      {...rest}
      className={clsx(
        styles.callout({ variant, size, hasTitle: !!title }),
        className,
      )}
    >
      <div className={styles.icon}>
        {icon ?? <DefaultIcon variant={variant} />}
      </div>
      {title && <div className={styles.title({ size })}>{title}</div>}
      <div className={styles.message}>{children}</div>
      {actions && <div className={styles.actions}>{actions}</div>}
    </div>
  );
}

function DefaultIcon({
  variant,
}: Readonly<{ variant: "info" | "warning" | "error" | "success" }>) {
  if (variant === "info") return <AppIcon icon="info" size="1.25em" />;
  if (variant === "warning") return <AppIcon icon="warning" size="1.25em" />;
  if (variant === "error") return <AppIcon icon="alert" size="1.25em" />;
  return <AppIcon icon="check-fill" size="1.25em" />;
}
