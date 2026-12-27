import { MultiListboxProvider } from "./Multi";
import { SingleListboxProvider } from "./Single";
import { ListboxContent } from "./Content";
import { ListboxItem } from "./Item";

export const MultiListbox = Object.assign(MultiListboxProvider, {
  Content: ListboxContent,
  Item: ListboxItem,
});

export const SingleListbox = Object.assign(SingleListboxProvider, {
  Content: ListboxContent,
  Item: ListboxItem,
});

export { useMultiListbox } from "./contexts/multi";
export { useSingleListbox } from "./contexts/single";

export { MultiListboxProvider } from "./Multi";
export { SingleListboxProvider } from "./Single";
export { ListboxContent } from "./Content";
export { ListboxItem } from "./Item";
