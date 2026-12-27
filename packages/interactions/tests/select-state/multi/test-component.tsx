import { useMultiSelect } from "@/select-state/useMultiSelect";
import type { UseMultiSelectOptions } from "@/select-state/types";

export function TestComponent(options: Readonly<UseMultiSelectOptions>) {
  const { selected, value, isSelected, selectOne, selectMany, clear } =
    useMultiSelect(options);

  return (
    <div>
      <p data-testid="selected">
        {selected.length === 0 ? "none" : selected.join(", ")}
      </p>
      <p data-testid="value">
        {value.length === 0 ? "none" : value.join(", ")}
      </p>
      <button data-testid="select-none" onClick={() => selectMany([])} />
      <button
        data-testid="select-both"
        onClick={() => selectMany(["a", "b"])}
      />
      <button
        data-testid="select-a"
        onClick={() => selectOne("a")}
        data-selected={isSelected("a")}
      />
      <button
        data-testid="select-b"
        onClick={() => selectOne("b")}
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
  options: Readonly<UseMultiSelectOptions<TestType>>,
) {
  const { toValue } = options;
  const { selected, value, isSelected, selectOne, selectMany, clear } =
    useMultiSelect(options);

  if (!toValue) return null;

  return (
    <div>
      <p data-testid="selected">
        {selected.length === 0 ? "none" : selected.map(toValue).join(", ")}
      </p>
      <p data-testid="value">
        {value.length === 0 ? "none" : value.join(", ")}
      </p>
      <button data-testid="select-none" onClick={() => selectMany([])} />
      <button
        data-testid="select-both"
        onClick={() => selectMany(testObjects)}
      />
      {testObjects.map((obj) => (
        <button
          key={obj.name}
          data-testid={`select-${obj.name}`}
          onClick={() => selectOne(obj)}
          data-selected={isSelected(obj)}
        />
      ))}
      <button data-testid="clear" onClick={() => clear()} />
    </div>
  );
}
