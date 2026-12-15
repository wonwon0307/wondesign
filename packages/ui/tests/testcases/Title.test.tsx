import { render } from "@testing-library/react";

import { Title } from "@/Title/Title";

describe("Title", () => {
  it("renders correctly", () => {
    const { getByText } = render(<Title as="h2">Test Title</Title>);

    const title = getByText("Test Title");
    expect(title).toBeTruthy();
    expect(title.tagName).toBe("H2");
  });
});
