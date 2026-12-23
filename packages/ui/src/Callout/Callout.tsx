import { AppIcon } from "@wondesign/icons";
import { clsx } from "clsx";

import { Description } from "@/Description/Description";
import { Title } from "@/Title/Title";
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
        styles.callout({ variant, hasTitle: !!title }),
        className,
      )}
    >
      <div className={styles.icon({ variant, size })}>
        {icon ?? <DefaultIcon variant={variant} />}
      </div>
      {title && (
        <Title
          size={size}
          tone={variant === "info" ? "default" : variant}
          maxNumLines={0}
          className={styles.title}
        >
          {title}
        </Title>
      )}
      <Description
        as="div"
        size={size}
        lineLength="full"
        className={styles.description}
      >
        {children}
      </Description>
      {actions && <div className={styles.actions}>{actions}</div>}
    </div>
  );
}

function DefaultIcon({
  variant,
}: Readonly<{ variant: "info" | "warning" | "error" | "success" }>) {
  if (variant === "info") return <AppIcon icon="info" size="1.25em" />;
  if (variant === "warning")
    return <AppIcon icon="warning-fill" size="1.25em" />;
  if (variant === "error") return <AppIcon icon="alert-fill" size="1.25em" />;
  return <AppIcon icon="check-fill" size="1.25em" />;
}
