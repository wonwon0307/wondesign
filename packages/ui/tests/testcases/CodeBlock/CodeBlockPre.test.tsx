import type { Mock } from "vitest";
import { render, waitFor } from "@testing-library/react";
import { codeToTokens } from "shiki/bundle/web";

import { CodeBlockPre } from "@/CodeBlock/Pre";

function mockTokens(lines: string[][]) {
  return {
    tokens: lines.map((line) =>
      line.map((content, offset) => ({ content, offset, htmlStyle: {} })),
    ),
  };
}

describe("CodeBlockPre", () => {
  it("renders highlighted lines once resolved", async () => {
    (codeToTokens as Mock).mockResolvedValue(
      mockTokens([["const a = 1;"], [], ["const b = 2;"]]),
    );

    const { container, findByText, getByRole } = render(
      <CodeBlockPre code={"const a = 1;\nconst b = 2;"} lang="ts" />,
    );
    await findByText("const a = 1;");

    const lines = container.querySelectorAll<HTMLElement>("[data-line]");
    expect(lines).toHaveLength(3);
    expect(lines[0].textContent).toBe("const a = 1;");
    expect(lines[0].dataset.line).toBe("1");
    expect(lines[1].textContent).toBe(" "); // empty lines as a single space
    expect(lines[1].dataset.line).toBe("2");
    expect(lines[2].textContent).toBe("const b = 2;");
    expect(lines[2].dataset.line).toBe("3");

    expect(await findByText("const a = 1;")).toBeTruthy();
    expect(await findByText("const b = 2;")).toBeTruthy();

    const code = getByRole("code");
    expect(code.className).not.toContain("showLineNumbers_true");
  });

  it("respects showLineNumbers prop", async () => {
    (codeToTokens as Mock).mockResolvedValue(mockTokens([["const a = 1;"]]));

    const { getByRole } = render(
      <CodeBlockPre code={"const a = 1;"} lang="ts" showLineNumbers />,
    );

    await waitFor(() => getByRole("code"));

    const code = getByRole("code");
    expect(code.className).toContain("showLineNumbers_true");
  });

  it("forwards ref to the underlying pre element", async () => {
    (codeToTokens as Mock).mockResolvedValue(mockTokens([["a"]]));
    const testRef = vi.fn();

    const { findByText, getByTestId } = render(
      <CodeBlockPre
        code="a"
        ref={testRef}
        lang="py"
        data-testid="code-block"
      />,
    );

    await findByText("a");
    const pre = getByTestId("code-block");
    expect(pre.tagName).toBe("PRE");
    expect(testRef).toHaveBeenCalledWith(pre);
  });
});
