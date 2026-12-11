import { render } from "@testing-library/react";
import * as Navigation from "next/navigation";
import * as DocsPages from "@wondocs/core/pages";
import * as WondocsSidebar from "@wondocs/core/sidebar";

import { DocumentLayout, DocumentPage } from "@/pages/document";
import { testPageData, testSidebarItems } from "@/tests/testdata";

describe("Document - Normal page integration tests", () => {
  vi.spyOn(console, "warn").mockImplementation(() => {});

  afterAll(() => {
    vi.restoreAllMocks();
  });

  const params = Promise.resolve({
    slug: ["test-slug"],
    collection: "foundations",
  });
  vi.spyOn(DocsPages, "getPage").mockReturnValue(testPageData.normal);

  it("loads and renders document page correctly", async () => {
    const page = await DocumentPage({ params });
    const layout = await DocumentLayout({ children: page, params });
    const { getByTestId, getByText } = render(layout);

    expect(getByText("Example Page Title")).toBeTruthy();
    expect(getByText("Example Page Description")).toBeTruthy();
    expect(getByTestId("page-content")).toBeTruthy();

    // sidebar도 확인
    expect(getByText("Test Link")).toBeTruthy();
    expect(getByText("Test Group")).toBeTruthy();
    expect(getByText("Nested Link 1")).toBeTruthy();
    expect(getByText("Nested Link 2")).toBeTruthy();
  });

  it("warns on console if separator is detected in sidebar", async () => {
    vi.spyOn(WondocsSidebar, "getSidebar").mockReturnValue([
      ...testSidebarItems,
      { type: "separator" },
    ] as WondocsSidebar.DocsItem[]);
    const page = await DocumentPage({ params });
    const layout = await DocumentLayout({ children: page, params });
    render(layout);

    expect(console.warn).toHaveBeenCalledWith(
      expect.stringContaining("Unknown sidebar item"),
      expect.objectContaining({ type: "separator" }),
    );
  });

  it("does not warn on console in production, even if separator is detected", async () => {
    vi.spyOn(WondocsSidebar, "getSidebar").mockReturnValue([
      ...testSidebarItems,
      { type: "separator" },
    ] as WondocsSidebar.DocsItem[]);
    vi.stubEnv("NODE_ENV", "production");
    const page = await DocumentPage({ params });
    const layout = await DocumentLayout({ children: page, params });
    render(layout);

    expect(console.warn).not.toHaveBeenCalled();
    vi.unstubAllEnvs();
  });

  it("redirects to 404 if document is not found on page render", async () => {
    vi.spyOn(DocsPages, "getPage").mockThrowOnce(
      new Error("Document not found"),
    );

    await expect(
      DocumentPage({
        params,
      }),
    ).rejects.toThrow();

    expect(Navigation.notFound).toHaveBeenCalled();
  });

  it("redirects to 404 if user tries to access a non-existent collectiopn", async () => {
    const invalidParams = Promise.resolve({
      slug: ["test-slug"],
      collection: "non-existent-collection",
    });

    const page = await DocumentPage({ params: invalidParams });
    await expect(
      DocumentLayout({
        children: page,
        params: invalidParams,
      }),
    ).rejects.toThrow();

    expect(Navigation.notFound).toHaveBeenCalled();
  });
});
