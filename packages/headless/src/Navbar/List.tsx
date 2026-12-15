import { AsChild } from "@/AsChild/AsChild";
import { ListContext, useNavbarInternal } from "./contexts";

export interface NavbarListProps extends Omit<
  React.ComponentProps<"ul">,
  "children"
> {
  children: React.ReactNode;
  asChild?: boolean;
}

export function NavbarList({
  children,
  asChild,
  ...rest
}: Readonly<NavbarListProps>) {
  const { orientation, scopeKey } = useNavbarInternal();

  const Component = asChild ? AsChild : "ul";

  return (
    <ListContext.Provider value={scopeKey}>
      <Component {...rest} data-orientation={orientation}>
        {children}
      </Component>
    </ListContext.Provider>
  );
}
