import { Anchor, type AnchorProps } from "@/Anchor/Anchor";
import { ListContext, useNavbarInternal } from "./contexts";
import { useContext } from "react";

export interface NavbarLinkProps extends Omit<AnchorProps, "aria-current"> {
  children: React.ReactNode;
  isActive?: boolean;
}

export function NavbarLink({
  children,
  href,
  isActive: manualActive,
  ...rest
}: Readonly<NavbarLinkProps>) {
  const { scopeKey } = useNavbarInternal();
  const isList = useContext(ListContext) === scopeKey;

  if (isList) {
    return (
      <li>
        <Link {...rest} href={href} isActive={manualActive}>
          {children}
        </Link>
      </li>
    );
  }

  return (
    <Link {...rest} href={href} isActive={manualActive}>
      {children}
    </Link>
  );
}

function Link({
  children,
  href,
  isActive: manualActive,
  ...rest
}: Readonly<NavbarLinkProps>) {
  const { orientation, scope, isPathActive } = useNavbarInternal();
  const activeState = scope === "page" ? "page" : "location";
  const isActive =
    manualActive ?? (typeof href === "string" && isPathActive(href));

  return (
    <Anchor
      {...rest}
      href={href}
      aria-current={isActive ? activeState : undefined}
      data-active={isActive || undefined}
      data-orientation={orientation}
    >
      {children}
    </Anchor>
  );
}
