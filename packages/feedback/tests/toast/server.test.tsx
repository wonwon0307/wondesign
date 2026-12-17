// @vitest-environment node
import { renderToString } from "react-dom/server";

import { createToastApi } from "@/toast/api";
import { TestComponent } from "./test-component";

describe("Toast - SSR", () => {
  const toast = createToastApi();

  beforeEach(() => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
  });

  it("silently ignores toast calls in the server in production", () => {
    vi.stubEnv("NODE_ENV", "production");

    toast("Test Toast");

    expect(console.warn).not.toHaveBeenCalled();
  });

  it("warns in console when toast is called in the server in non-production environment", () => {
    vi.stubEnv("NODE_ENV", "development");

    toast("Test Toast");

    expect(console.warn).toHaveBeenCalledWith(
      "[WonDesign Feedback] A Toast cannot be shown in a non-browser environment. Ignoring toast...",
    );
  });

  it("returns null in the server", () => {
    expect(renderToString(<TestComponent />)).toBe("<div></div>");
  });
});
