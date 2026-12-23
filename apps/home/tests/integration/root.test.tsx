import { render } from "@testing-library/react";
import { headers } from "next/headers";
import * as Navigation from "next/navigation";
import * as LightDark from "@wondesign/theme/light-dark";

import { RootLayout } from "@/app/RootLayout";
import { NotFound } from "@/pages/not-found";

vi.mock(import("@wondesign/theme/light-dark"), async (importOriginal) => {
  const actual = await importOriginal();

  return {
    ...actual,
    useLightDark: vi
      .fn()
      .mockReturnValue({ colorScheme: "light", isReady: true }),
  };
});

describe("RootLayout", () => {
  it("renders header, main and footer correctly", async () => {
    const { getByRole, getByText } = render(
      await RootLayout({ children: <div>Main Content</div> }),
    );

    // header
    expect(getByRole("banner")).toBeTruthy();
    expect(getByText("WonDesign")).toBeTruthy();
    expect(getByText("Foundations")).toBeTruthy();
    expect(getByText("UI")).toBeTruthy();

    expect(getByRole("main")).toBeTruthy(); // main
    expect(getByText("Main Content")).toBeTruthy();
    expect(getByRole("contentinfo")).toBeTruthy(); // footer

    // sun icon by default
    expect(getByText("sun-fill-icon-button")).toBeTruthy();
  });

  it("renders the moon icon in dark mode", async () => {
    vi.spyOn(LightDark, "useLightDark").mockReturnValue({
      mode: "dark",
      themes: { light: ["light"], dark: ["dark"] },
      isReady: true,
      disableSystem: false,
      colorScheme: "dark",
      theme: "dark",
      lightTheme: "light",
      darkTheme: "dark",
      selectDarkTheme: vi.fn(),
      selectLightTheme: vi.fn(),
      selectMode: vi.fn(),
    });

    const { getByText } = render(
      await RootLayout({ children: <div>Main Content</div> }),
    );

    expect(getByText("moon-fill-icon-button")).toBeTruthy();
  });

  it("marks documentation link as active when on a document page", async () => {
    vi.spyOn(Navigation, "usePathname").mockReturnValue(
      "/foundations/test-slug/overview",
    );

    const { getByText } = render(
      await RootLayout({ children: <div>Main Content</div> }),
    );

    const foundationsLink = getByText("Foundations");
    expect(foundationsLink.dataset.active).toBe("true");

    const uiLink = getByText("UI");
    expect(uiLink.dataset.active).toBeFalsy();
  });

  it("passes the request nonce to the inline style and script", async () => {
    render(await RootLayout({ children: <div>Main Content</div> }));

    // <head> content renders into the document's own <head>
    const style = document.head.querySelector("style");
    const script = document.head.querySelector("script");

    expect(style?.getAttribute("nonce")).toBe("test-nonce");
    expect(script?.getAttribute("nonce")).toBe("test-nonce");
  });

  it("omits the nonce when the request has no x-nonce header", async () => {
    vi.mocked(headers).mockResolvedValueOnce(new Headers());

    render(await RootLayout({ children: <div>Main Content</div> }));

    const style = document.head.querySelector("style");
    const script = document.head.querySelector("script");

    expect(style?.hasAttribute("nonce")).toBe(false);
    expect(script?.hasAttribute("nonce")).toBe(false);
  });
});

describe("NotFound", () => {
  it("renders the not-found fallback page correctly", () => {
    const { getByText } = render(<NotFound />);

    expect(getByText("404 - NotFound")).toBeTruthy();
  });
});
