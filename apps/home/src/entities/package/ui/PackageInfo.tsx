import { AppIcon } from "@wondesign/ui/AppIcon";
import { Callout } from "@wondesign/ui/Callout";
import { Heading } from "@wondesign/ui/Heading";
import { IconLink } from "@wondesign/ui/IconLink";
import { TextTooltip } from "@wondesign/ui/Tooltip";

import { GithubLogo, NpmLogo } from "@/shared/ui/Logos";
import { styles } from "./styles.css";

interface Props {
  name: string;
  relPath: string;
  children: React.ReactNode;
}

export function PackageInfo({ name, relPath, children }: Readonly<Props>) {
  return (
    <Callout
      title={<Header name={name} relPath={relPath} />}
      icon="package"
      size="large"
      className={styles.callout}
    >
      {children}
    </Callout>
  );
}

function Header({ name, relPath }: Readonly<Pick<Props, "name" | "relPath">>) {
  return (
    <div className={styles.header}>
      <Heading level={4}>{name}</Heading>
      <div className={styles.right}>
        <TextTooltip
          text="View the package on npm"
          left={<AppIcon icon="external-link" />}
          asChild
        >
          <IconLink
            href={`https://www.npmjs.com/package/${name}`}
            appearance="ghost"
            aria-label="npm"
          >
            <NpmLogo />
          </IconLink>
        </TextTooltip>
        <TextTooltip
          text="View the source code on GitHub"
          left={<AppIcon icon="external-link" />}
          asChild
        >
          <IconLink
            href={`https://github.com/wonwon0307/wondesign/tree/main/${relPath}/`}
            appearance="ghost"
            aria-label="GitHub"
          >
            <GithubLogo />
          </IconLink>
        </TextTooltip>
        <TextTooltip
          text="Report an issue"
          left={<AppIcon icon="external-link" />}
          asChild
        >
          <IconLink
            href={`https://github.com/wonwon0307/wondesign/issues`}
            icon="warning"
            appearance="ghost"
            aria-label="Report an issue"
            size={24}
            className={styles.report}
          />
        </TextTooltip>
      </div>
    </div>
  );
}
