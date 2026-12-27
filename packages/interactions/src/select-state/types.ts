export interface UseSingleSelectOptions<T = string> {
  selected?: T | null;
  onSelectedChange?: (selected: T | null) => void;
  defaultSelected?: T | null;
  allowDeselect?: boolean;
  toValue?: (item: T) => string;
}

export interface UseSingleSelectReturn<T> {
  selected: T | null;
  value: string | null;
  isSelected: (item: T) => boolean;
  select: (next: T | null) => void;
  clear: () => void;
}

export interface UseMultiSelectOptions<T = string> {
  selected?: T[];
  onSelectedChange?: (selected: T[]) => void;
  defaultSelected?: T[];
  toValue?: (item: T) => string;
}

export interface UseMultiSelectReturn<T> {
  selected: T[];
  value: string[];
  isSelected: (item: T) => boolean;
  selectOne: (next: T) => void;
  selectMany: (next: T[]) => void;
  clear: () => void;
}
