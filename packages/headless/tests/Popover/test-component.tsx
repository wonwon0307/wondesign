import { PopoverProvider, type PopoverProps } from "@/Popover/Provider";
import { PopoverContent } from "@/Popover/Content";
import { PopoverTitle } from "@/Popover/Title";
import { PopoverDescription } from "@/Popover/Description";
import { PopoverClose } from "@/Popover/Close";
import { PopoverArrow } from "@/Popover/Arrow";
import { PopoverTrigger } from "@/Popover/Trigger";

export function TestComponent({
  children,
  onClose,
  onTrigger,
  ...rest
}: Readonly<
  PopoverProps & {
    onClose?: (e: React.MouseEvent) => void;
    onTrigger?: (e: React.MouseEvent) => void;
  }
>) {
  return (
    <PopoverProvider {...rest}>
      <PopoverTrigger data-testid="popover-trigger" onClick={onTrigger}>
        Trigger
      </PopoverTrigger>
      <PopoverContent data-testid="popover-content">
        <PopoverTitle data-testid="popover-title">Popover Title</PopoverTitle>
        <PopoverDescription data-testid="popover-description">
          Popover Description
        </PopoverDescription>
        {children}
        <PopoverClose onClick={onClose} data-testid="popover-button">
          Close
        </PopoverClose>
        <PopoverArrow data-testid="popover-arrow" />
      </PopoverContent>
    </PopoverProvider>
  );
}
