import { useSingleSelect } from "@/select-state/useSingleSelect";
import type { UseSingleSelectOptions } from "@/select-state/types";

export function TestComponent(options: Readonly<UseSingleSelectOptions>) {
  const { selected, value, isSelected, select, clear } =
    useSingleSelect(options);

  return (
    <div>
      <p data-testid="selected">{selected ?? "null"}</p>
      <p data-testid="value">{value ?? "null"}</p>
      <button data-testid="select-none" onClick={() => select(null)} />
      <button
        data-testid="select-a"
        onClick={() => select("a")}
        data-selected={isSelected("a")}
      />
      <button
        data-testid="select-b"
        onClick={() => select("b")}
        data-selected={isSelected("b")}
      />
      <button data-testid="clear" onClick={() => clear()} />
    </div>
  );
}

type TestType = {
  name: string;
};

const testObjects = [{ name: "a" }, { name: "b" }];

export function ComplexTestComponent(
  options: Readonly<UseSingleSelectOptions<TestType>>,
) {
  const { toValue } = options;
  const { selected, value, isSelected, select, clear } =
    useSingleSelect(options);

  if (!toValue) return null;

  return (
    <div>
      <p data-testid="selected">
        {selected === null ? "null" : toValue(selected)}
      </p>
      <p data-testid="value">{value ?? "null"}</p>
      {testObjects.map((obj) => (
        <button
          key={obj.name}
          data-testid={`select-${obj.name}`}
          onClick={() => select(obj)}
          data-selected={isSelected(obj)}
        />
      ))}
      <button data-testid="clear" onClick={() => clear()} />
    </div>
  );
}
