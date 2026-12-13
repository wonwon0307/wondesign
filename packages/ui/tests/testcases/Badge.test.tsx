import { render } from "@testing-library/react";

import { Badge } from "@/Badge/Badge";

describe("Badge", () => {
  it("renders the badge with correct label and default properties", () => {
    const { getByText } = render(<Badge>Test Badge</Badge>);

    const badge = getByText("Test Badge");
    expect(badge).toBeTruthy();
    expect(badge.className).toContain("size_medium");
    expect(badge.className).toContain("appearance_soft");
    expect(badge.className).toContain("bold_false");
    expect(badge.className).toContain("shape_rounded");
  });

  it("respects appearance, color, size, shape and bold properties", () => {
    const { getByText } = render(
      <Badge color="blue" appearance="solid" size="large" shape="pill" bold>
        Colored Badge
      </Badge>,
    );

    const badge = getByText("Colored Badge");
    expect(badge).toBeTruthy();
    expect(badge.className).toContain("appearance_solid");
    expect(badge.className).toContain("size_large");
    expect(badge.className).toContain("shape_pill");
    expect(badge.className).toContain("bold_true");
  });
});
