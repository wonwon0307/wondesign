import { render } from "@testing-library/react";
import * as Navigation from "next/navigation";
import * as DocsPages from "@wondocs/core/pages";

import { DocumentPage } from "@/pages/document";
import { testPageComponent, testPageData } from "@/tests/testdata";

describe("Document - Page with tabs integration tests", () => {
  vi.spyOn(console, "warn").mockImplementation(() => {});

  afterAll(() => {
    vi.restoreAllMocks();
  });

  const indexParams = Promise.resolve({
    slug: ["test-slug"],
    collection: "foundations",
  });
  const tabParams = Promise.resolve({
    slug: ["test-slug", "overview"],
    collection: "foundations",
  });
  vi.spyOn(DocsPages, "getPage").mockImplementation((path) => {
    if (path === "/foundations/test-slug") {
      return testPageData.withTabs;
    }
    return testPageData.tab;
  });

  it("renders a page with tabs correctly", async () => {
    const jsx = await DocumentPage({
      params: tabParams,
    });
    const { getByText } = render(jsx);

    expect(getByText("Example Page Content")).toBeTruthy();
    expect(getByText("Overview")).toBeTruthy();
    expect(getByText("API")).toBeTruthy();

    expect(DocsPages.getPage).toHaveBeenCalledWith(
      "/foundations/test-slug/overview",
    );
    expect(DocsPages.getPage).toHaveBeenCalledWith("/foundations/test-slug");
    expect(DocsPages.getPageChildren).toHaveBeenCalledWith(
      "/foundations/test-slug",
    );
  });

  it("redirects to the overview tab when landing on a tabs index page", async () => {
    await DocumentPage({
      params: indexParams,
    });

    expect(Navigation.redirect).toHaveBeenCalledWith(
      "/foundations/test-slug/overview",
      "replace",
    );
    expect(DocsPages.getPage).toHaveBeenCalledWith("/foundations/test-slug");
    expect(DocsPages.getPageChildren).toHaveBeenCalledWith(
      "/foundations/test-slug",
    );
  });

  it("redirects to the first tab when landing on a tabs index page, and overview doesn't exist", async () => {
    vi.spyOn(DocsPages, "getPageChildren").mockReturnValue([
      {
        url: "/foundations/test-slug/test-tab",
        component: testPageComponent,
        meta: null,
        toc: [],
      },
    ]);
    await DocumentPage({
      params: indexParams,
    });

    expect(Navigation.redirect).toHaveBeenCalledWith(
      "/foundations/test-slug/test-tab",
      "replace",
    );
    expect(DocsPages.getPage).toHaveBeenCalledWith("/foundations/test-slug");
    expect(DocsPages.getPageChildren).toHaveBeenCalledWith(
      "/foundations/test-slug",
    );
  });

  it("redirects to 404 and warns on console when type is tabs, but no children exist", async () => {
    vi.spyOn(DocsPages, "getPageChildren").mockReturnValue([]);

    await expect(() => DocumentPage({ params: indexParams })).rejects.toThrow();

    expect(Navigation.notFound).toHaveBeenCalledOnce();
    expect(console.warn).toHaveBeenCalledWith(
      expect.stringContaining(
        `No children documents found for a tabs page "/foundations/test-slug".`,
      ),
    );
  });

  it("does not warn on console in production environment when type is tabs but no children exist", async () => {
    vi.spyOn(DocsPages, "getPageChildren").mockReturnValue([]);
    vi.stubEnv("NODE_ENV", "production");

    await expect(() => DocumentPage({ params: indexParams })).rejects.toThrow();

    expect(Navigation.notFound).toHaveBeenCalledOnce();
    expect(console.warn).not.toHaveBeenCalled();

    vi.unstubAllEnvs();
  });

  it("redirects to 404 and warns on console when metadata is not available", async () => {
    vi.spyOn(DocsPages, "getPage").mockImplementation((path) => {
      if (path === "/foundations/test-slug") {
        throw new Error("Page does not exist");
      }
      return testPageData.tab;
    });

    await expect(() => DocumentPage({ params: tabParams })).rejects.toThrow();

    expect(Navigation.notFound).toHaveBeenCalledOnce();
    expect(console.warn).toHaveBeenCalledWith(
      expect.stringContaining(
        `No meta found for "/foundations/test-slug/overview".`,
      ),
    );
  });

  it("does not warn on console in production environment when metadata is not available", async () => {
    vi.spyOn(DocsPages, "getPage").mockImplementation((path) => {
      if (path === "/foundations/test-slug") {
        throw new Error("Page does not exist");
      }
      return testPageData.tab;
    });
    vi.stubEnv("NODE_ENV", "production");

    await expect(() => DocumentPage({ params: tabParams })).rejects.toThrow();

    expect(Navigation.notFound).toHaveBeenCalledOnce();
    expect(console.warn).not.toHaveBeenCalled();

    vi.unstubAllEnvs();
  });
});
