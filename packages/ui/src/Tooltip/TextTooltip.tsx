import {
  TooltipProvider,
  type TooltipProps as Props,
} from "@wondesign/headless/Tooltip";

import { Description } from "@/Description/Description";
import { TooltipContent } from "./Content";
import { TooltipArrow } from "./Arrow";
import { TooltipTrigger } from "./Trigger";
import { styles } from "./styles.css";

export interface TextTooltipProps extends Props {
  text: React.ReactNode;
  left?: React.ReactNode;
  right?: React.ReactNode;
  asChild?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export function TextTooltip({
  children,
  text,
  left,
  right,
  asChild,
  className,
  style,
  ...rest
}: Readonly<TextTooltipProps>) {
  return (
    <TooltipProvider {...rest}>
      <TooltipTrigger asChild={asChild} className={className} style={style}>
        {children}
      </TooltipTrigger>
      <TooltipContent className={styles.content}>
        {left}
        <Description size="small" maxNumLines={1} tone="inverted">
          {text}
        </Description>
        {right}
        <TooltipArrow />
      </TooltipContent>
    </TooltipProvider>
  );
}
