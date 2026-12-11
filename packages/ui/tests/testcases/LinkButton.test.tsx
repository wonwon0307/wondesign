import { render } from "@testing-library/react";

import { LinkButton } from "@/LinkButton/LinkButton";

describe("LinkButton", () => {
  it("renders all appearances correctly", () => {
    const { getByText } = render(
      <>
        <LinkButton>Default Link Button</LinkButton>
        <LinkButton appearance="primary">Primary Link Button</LinkButton>
        <LinkButton appearance="muted">Muted Link Button</LinkButton>
        <LinkButton appearance="inherit">Inherit Link Button</LinkButton>
      </>,
    );

    const defaultLink = getByText("Default Link Button");
    expect(defaultLink.className).toContain("default");

    const primary = getByText("Primary Link Button");
    expect(primary.className).toContain("primary");

    const muted = getByText("Muted Link Button");
    expect(muted.className).toContain("muted");

    const inherit = getByText("Inherit Link Button");
    expect(inherit.className).toContain("inherit");
  });

  it("renders all variants of underline correctly", () => {
    const { getByText } = render(
      <>
        <LinkButton>Hover</LinkButton>
        <LinkButton underline="always">Always</LinkButton>
        <LinkButton underline="none">Never</LinkButton>
      </>,
    );

    const hover = getByText("Hover");
    expect(hover.className).toContain("hover");

    const always = getByText("Always");
    expect(always.className).toContain("always");

    const none = getByText("Never");
    expect(none.className).toContain("none");
  });
});
