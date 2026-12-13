import {
  TooltipProvider,
  type TooltipProps as Props,
} from "@wondesign/headless/Tooltip";

import { Description } from "@/Description/Description";
import { TooltipContent } from "./Content";
import { TooltipArrow } from "./Arrow";
import { TooltipTrigger } from "./Trigger";

export interface TooltipProps extends Props {
  text: React.ReactNode;
  left?: React.ReactNode;
  right?: React.ReactNode;
  maxWidth?: string | number;
  asChild?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export function Tooltip({
  children,
  text,
  left,
  right,
  maxWidth,
  asChild,
  className,
  style,
  ...rest
}: Readonly<TooltipProps>) {
  return (
    <TooltipProvider {...rest}>
      <TooltipTrigger asChild={asChild} className={className} style={style}>
        {children}
      </TooltipTrigger>
      <TooltipContent maxWidth={maxWidth}>
        {left}
        <Description as="span" size="small" tone="inverted">
          {text}
        </Description>
        {right}
        <TooltipArrow />
      </TooltipContent>
    </TooltipProvider>
  );
}
