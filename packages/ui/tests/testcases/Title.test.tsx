import { render } from "@testing-library/react";

import { Title } from "@/Title/Title";

describe("Title", () => {
  it("renders with default props correctly", () => {
    const { getByText } = render(<Title as="h2">Test Title</Title>);

    const title = getByText("Test Title");
    expect(title).toBeTruthy();
    expect(title.tagName).toBe("H2");
    expect(title.className).toContain("size_medium");
    expect(title.className).toContain("weight_semibold");
    expect(title.className).toContain("tone_default");
    expect(title.className).toContain("clamped_true");
  });

  it("respects size, weight and tone props", () => {
    const { getByText } = render(
      <Title as="h2" size="large" weight="bold" tone="primary">
        Test Title
      </Title>,
    );

    const title = getByText("Test Title");
    expect(title).toBeTruthy();
    expect(title.className).toContain("size_large");
    expect(title.className).toContain("weight_bold");
    expect(title.className).toContain("tone_primary");
  });

  it("does not clamp when maxNumLines is 0", () => {
    const { getByText } = render(
      <Title as="h2" maxNumLines={0}>
        Test Title
      </Title>,
    );

    const title = getByText("Test Title");
    expect(title).toBeTruthy();
    expect(title.className).not.toContain("clamped");
  });
});
