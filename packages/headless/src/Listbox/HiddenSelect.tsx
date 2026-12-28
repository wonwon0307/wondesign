import { useListboxInternal } from "./contexts/listbox";
import { useMultiListbox } from "./contexts/multi";
import { useSingleListbox } from "./contexts/single";

interface HiddenSelectProps {
  name?: string;
  form?: string;
}

export function HiddenSelect({ name, form }: Readonly<HiddenSelectProps>) {
  const { multiple } = useListboxInternal();

  if (!name) return null;

  if (multiple) return <MultiSelect name={name} form={form} />;

  return <SingleSelect name={name} form={form} />;
}

function MultiSelect({ name, form }: Readonly<HiddenSelectProps>) {
  const { isDisabled, isRequired, listRef } = useListboxInternal();
  const { value } = useMultiListbox();

  const handleInvalid = (e: React.InvalidEvent<HTMLSelectElement>) => {
    e.preventDefault();
    listRef.current?.focus();
  };

  return (
    <select
      multiple
      key={JSON.stringify(value)}
      name={name}
      form={form}
      defaultValue={value}
      disabled={isDisabled}
      required={isRequired}
      hidden={true}
      aria-hidden="true"
      tabIndex={-1}
      onInvalid={handleInvalid}
    >
      {value.map((v) => (
        <option key={v} value={v} />
      ))}
    </select>
  );
}

function SingleSelect({ name, form }: Readonly<HiddenSelectProps>) {
  const { isDisabled, isRequired, listRef } = useListboxInternal();
  const { value } = useSingleListbox();

  const handleInvalid = (e: React.InvalidEvent<HTMLSelectElement>) => {
    e.preventDefault();
    listRef.current?.focus();
  };

  return (
    <select
      name={name}
      form={form}
      disabled={isDisabled}
      required={isRequired}
      hidden={true}
      aria-hidden="true"
      tabIndex={-1}
      onInvalid={handleInvalid}
    >
      <option value={value ?? ""} />
    </select>
  );
}
