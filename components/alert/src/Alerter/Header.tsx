import { AlertTitle } from "@wondesign/headless/Alert";
import { AppIcon } from "@wondesign/icons";
import { Heading } from "@wondesign/texts/Heading";

import { styles } from "./styles.css";
import type { AlertObject } from "./types";

interface Props {
  alert: AlertObject;
}

export function Header({ alert }: Readonly<Props>) {
  const centralize = alert.centralize ?? false;

  return (
    <div className={styles.header({ centralize })}>
      {alert.icon && <AppIcon icon={alert.icon} size={24} />}
      <AlertTitle asChild>
        <Heading level={3} size="smaller">
          {alert.title}
        </Heading>
      </AlertTitle>
    </div>
  );
}
