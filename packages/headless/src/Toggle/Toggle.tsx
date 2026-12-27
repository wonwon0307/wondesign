import { useState } from "react";

import { Button, type ButtonProps } from "@/Button/Button";

export interface ToggleProps extends Omit<
  ButtonProps,
  "children" | "type" | "isLoading" | "aria-pressed"
> {
  children: React.ReactNode;
  isPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
  defaultPressed?: boolean;
}

export function Toggle({
  children,
  isPressed,
  onPressedChange,
  defaultPressed = false,
  isDisabled = false,
  onClick,
  ...rest
}: Readonly<ToggleProps>) {
  const [inner, setInner] = useState<boolean>(defaultPressed);
  const isControlled = isPressed !== undefined;
  const finalPressed = isControlled ? isPressed : inner;

  const toggle = () => {
    if (!isControlled) {
      setInner((prev) => !prev);
    }
    onPressedChange?.(!finalPressed);
  };

  const finalOnClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    // isDisabled는 Button에서 처리
    onClick?.(e);

    if (!e.defaultPrevented) toggle();
  };

  return (
    <Button
      {...rest}
      type="button"
      onClick={finalOnClick}
      isDisabled={isDisabled}
      aria-pressed={finalPressed}
      data-state={finalPressed ? "on" : "off"}
    >
      {children}
    </Button>
  );
}
