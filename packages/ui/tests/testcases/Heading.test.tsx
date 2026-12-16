import { render } from "@testing-library/react";

import { Heading } from "@/Heading/Heading";

describe("Heading", () => {
  it("renders each level with the correct default tags and styles correctly", () => {
    const { getByText } = render(
      <>
        <Heading level={1}>Level 1</Heading>
        <Heading level={2}>Level 2</Heading>
        <Heading level={3}>Level 3</Heading>
        <Heading level={4}>Level 4</Heading>
        <Heading level={5}>Level 5</Heading>
        <Heading level={6}>Level 6</Heading>
      </>,
    );
    const h1 = getByText("Level 1");
    expect(h1.tagName).toBe("H1");
    expect(h1.className).toContain("size_large");
    expect(h1.className).toContain("weight_bold");

    const h2 = getByText("Level 2");
    expect(h2.className).toContain("size_medium");
    expect(h2.className).toContain("weight_bold");

    const h3 = getByText("Level 3");
    expect(h3.className).toContain("size_small");
    expect(h3.className).toContain("weight_bold");

    const h4 = getByText("Level 4");
    expect(h4.className).toContain("size_small");
    expect(h4.className).toContain("weight_semibold");

    const h5 = getByText("Level 5");
    expect(h5.className).toContain("size_small");
    expect(h5.className).toContain("weight_semibold");

    const h6 = getByText("Level 6");
    expect(h6.className).toContain("size_small");
    expect(h6.className).toContain("weight_semibold");
  });

  it("respects the size and weight props", () => {
    const { getByText } = render(
      <Heading level={1} size="small" weight="semibold">
        Hello World
      </Heading>,
    );

    const heading = getByText("Hello World");
    expect(heading.tagName).toBe("H1");
    expect(heading.className).toContain("size_small");
    expect(heading.className).not.toContain("size_large");
    expect(heading.className).toContain("weight_semibold");
    expect(heading.className).not.toContain("weight_bold");
  });

  it("does not clamp when maxNumLines is 0", () => {
    const { getByText } = render(
      <Heading level={1} maxNumLines={0}>
        Hello World
      </Heading>,
    );

    const heading = getByText("Hello World");
    expect(heading.className).not.toContain("clamped_true");
  });
});
