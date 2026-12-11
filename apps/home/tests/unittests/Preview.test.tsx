import { render } from "@testing-library/react";

import { IconPreview, Preview } from "@/widgets/preview";

vi.mock("@wondesign/ui/AppIcon", () => ({
  AppIcon: () => <div>AppIcon</div>,
}));

describe("IconPreview", () => {
  it("renders <IconPreview> correctly", () => {
    const { getAllByText } = render(<IconPreview />);

    expect(getAllByText("AppIcon")).toHaveLength(26);
  });
});

describe("Preview", () => {
  it("renders <Preview> correctly", () => {
    const { getByText } = render(
      <Preview>
        <div>Test Content</div>
      </Preview>,
    );

    expect(getByText("Test Content")).toBeTruthy();
  });
});
