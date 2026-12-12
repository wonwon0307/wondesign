import { render } from "@testing-library/react";

import { Callout } from "@/Callout/Callout";

describe("Callout", () => {
  it("renders correctly with default props", () => {
    const { getByText } = render(<Callout>Test Content</Callout>);

    expect(getByText("Test Content")).toBeTruthy();
  });

  it("renders correctly", () => {
    const { getByText } = render(
      <Callout title="Test Title">
        <span>
          Custom Child <strong>Test Bold</strong>
        </span>
      </Callout>,
    );

    expect(getByText("Test Title")).toBeTruthy();
    expect(getByText("Custom Child")).toBeTruthy();
    expect(getByText("Test Bold")).toBeTruthy();
  });

  it("renders correctly with a custom icon and an action", () => {
    const { getByText, getByTestId } = render(
      <Callout
        title="Test Title"
        icon={<svg data-testid="custom-icon" />}
        actions={<button>Action</button>}
      >
        Test Content
      </Callout>,
    );

    expect(getByText("Test Title")).toBeTruthy();
    expect(getByText("Test Content")).toBeTruthy();
    expect(getByTestId("custom-icon")).toBeTruthy();
    expect(getByText("Action")).toBeTruthy();
  });

  it("renders all variants correctly", () => {
    const { getByText } = render(
      <>
        <Callout variant="info">Info Content</Callout>
        <Callout variant="success">Success Content</Callout>
        <Callout variant="warning">Warning Content</Callout>
        <Callout variant="error">Error Content</Callout>
      </>,
    );

    expect(getByText("Info Content")).toBeTruthy();
    expect(getByText("info-icon")).toBeTruthy();
    expect(getByText("Success Content")).toBeTruthy();
    expect(getByText("check-fill-icon")).toBeTruthy();
    expect(getByText("Warning Content")).toBeTruthy();
    expect(getByText("warning-icon")).toBeTruthy();
    expect(getByText("Error Content")).toBeTruthy();
    expect(getByText("alert-icon")).toBeTruthy();
  });

  it("renders correctly with different sizes", () => {
    const { getByTestId } = render(
      <div data-testid="container">
        <Callout size="small" title="Small Title" data-testid="small">
          Small Content
        </Callout>
        <Callout size="medium" title="Medium Title" data-testid="medium">
          Medium Content
        </Callout>
        <Callout size="large" title="Large Title" data-testid="large">
          Large Content
        </Callout>
      </div>,
    );

    // check size
    expect(getByTestId("small").className).toContain("small");
    expect(getByTestId("medium").className).toContain("medium");
    expect(getByTestId("large").className).toContain("large");
  });
});
