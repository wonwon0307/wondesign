import { render } from "@testing-library/react";
import * as LightDark from "@wondesign/theme/light-dark";

import { ThemeButton } from "@/features/theme-switch";

vi.mock("@wondesign/ui/Skeleton", () => ({
  Skeleton: () => <div>Skeleton</div>,
}));

describe("ThemeButton", () => {
  const baseTheme = {
    disableSystem: false,
    lightTheme: "light",
    darkTheme: "dark",
    selectDarkTheme: vi.fn(),
    selectLightTheme: vi.fn(),
    selectMode: vi.fn(),
  };

  it("renders the skeleton when the theme is not ready", () => {
    vi.spyOn(LightDark, "useLightDark").mockReturnValue({
      ...baseTheme,
      mode: "light",
      colorScheme: "light",
      theme: "light",
      themes: { light: ["light"], dark: ["dark"] },
      isReady: false,
    });

    const { getByText, queryByText } = render(<ThemeButton />);

    expect(getByText("Skeleton")).toBeTruthy();
    expect(queryByText("sun-fill-icon-button")).toBeNull();
    expect(queryByText("moon-fill-icon-button")).toBeNull();
  });

  it("renders the sun icon in light color scheme", () => {
    vi.spyOn(LightDark, "useLightDark").mockReturnValue({
      ...baseTheme,
      mode: "light",
      colorScheme: "light",
      theme: "light",
      themes: { light: ["light"], dark: ["dark"] },
      isReady: true,
    });

    const { getByText } = render(<ThemeButton />);

    expect(getByText("sun-fill-icon-button")).toBeTruthy();
  });

  it("renders the moon icon in dark color scheme", () => {
    vi.spyOn(LightDark, "useLightDark").mockReturnValue({
      ...baseTheme,
      mode: "dark",
      colorScheme: "dark",
      theme: "dark",
      themes: { light: ["light"], dark: ["dark"] },
      isReady: true,
    });

    const { getByText } = render(<ThemeButton />);

    expect(getByText("moon-fill-icon-button")).toBeTruthy();
  });
});
