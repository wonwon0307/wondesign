// @vitest-environment node
import { renderToString } from "react-dom/server";

import { addAlert, addConfirm, addPrompt } from "@/alert/api";
import { TestComponent } from "./test-component";

describe("Alert - SSR", () => {
  beforeEach(() => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
  });

  it("silently resolves immediately in the server in production", async () => {
    vi.stubEnv("NODE_ENV", "production");

    await expect(
      addAlert("Test Alert", "This is a test alert"),
    ).resolves.toBeUndefined();
    await expect(
      addConfirm("Test Confirm", "This is a test confirm"),
    ).resolves.toBe(false);
    await expect(
      addPrompt("Test Prompt", "This is a test prompt"),
    ).resolves.toBe(null);

    expect(console.warn).not.toHaveBeenCalled();
  });

  it("warns in console in non-production environments", async () => {
    vi.stubEnv("NODE_ENV", "development");

    await addAlert("Test Alert", "This is a test alert");
    await addConfirm("Test Confirm", "This is a test confirm");

    expect(console.warn).toHaveBeenCalledTimes(2);
  });

  it("returns null in the server", () => {
    expect(renderToString(<TestComponent />)).toContain("No Active Alert");
  });
});
