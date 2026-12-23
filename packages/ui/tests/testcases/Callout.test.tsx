import { render } from "@testing-library/react";

import { Callout } from "@/Callout/Callout";

describe("Callout", () => {
  it("renders correctly with default props", () => {
    const { getByText } = render(<Callout>Test Content</Callout>);

    expect(getByText("Test Content")).toBeTruthy();
  });

  it("renders correctly with a title, custom message, icon and an action", () => {
    const { getByTestId, getByText } = render(
      <Callout
        title="Test Title"
        icon={<svg data-testid="custom-icon" />}
        actions={<button>Action</button>}
      >
        <span>
          Custom Child <strong>Test Bold</strong>
        </span>
      </Callout>,
    );

    expect(getByText("Test Title")).toBeTruthy();
    expect(getByText("Custom Child")).toBeTruthy();
    expect(getByText("Test Bold")).toBeTruthy();
    expect(getByTestId("custom-icon")).toBeTruthy();
    expect(getByText("Action")).toBeTruthy();
  });

  it("renders all variants correctly", () => {
    const { getByText } = render(
      <>
        <Callout variant="info" title="Info">
          Info Content
        </Callout>
        <Callout variant="success" title="Success">
          Success Content
        </Callout>
        <Callout variant="warning" title="Warning">
          Warning Content
        </Callout>
        <Callout variant="error" title="Error">
          Error Content
        </Callout>
      </>,
    );

    expect(getByText("Info Content")).toBeTruthy();
    expect(getByText("info-icon")).toBeTruthy();
    expect(getByText("Success Content")).toBeTruthy();
    expect(getByText("check-fill-icon")).toBeTruthy();
    expect(getByText("Warning Content")).toBeTruthy();
    expect(getByText("warning-fill-icon")).toBeTruthy();
    expect(getByText("Error Content")).toBeTruthy();
    expect(getByText("alert-fill-icon")).toBeTruthy();
  });
});
