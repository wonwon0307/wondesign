import { act, fireEvent, render } from "@testing-library/react";

import { CodeBlock } from "@/CodeBlock/CodeBlock";

Object.defineProperty(navigator, "clipboard", {
  value: { writeText: vi.fn() },
  configurable: true,
});

vi.mock("@/CodeBlock/Pre", () => ({
  CodeBlockPre: ({ className }: { className?: string }) => (
    <div className={className} data-testid="pre">
      CodeBlockPre
    </div>
  ),
}));

describe("CodeBlock", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("renders header, pre and copy button correctly", async () => {
    const { getByText } = render(
      <CodeBlock code="a" lang="py" icon="upload" title="Test Title" />,
    );

    expect(getByText("upload-icon")).toBeTruthy(); // icon
    expect(getByText("Test Title")).toBeTruthy(); // title
    expect(getByText("CodeBlockPre")).toBeTruthy(); // pre
    expect(getByText("copy-code-icon")).toBeTruthy(); // copy button
  });

  it("handles copy correctly", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.spyOn(navigator.clipboard, "writeText").mockRejectedValueOnce(
      new Error("copy failed"),
    );
    const { getByLabelText, getByText } = render(<CodeBlock code="a" />);

    const button = getByText("copy-code-icon");
    expect(getByLabelText("Copy code")).toBeTruthy();

    // first click fails
    await act(async () => {
      fireEvent.click(button);
    });
    expect(console.error).toHaveBeenCalledWith(
      "[WonDesign UI] CodeBlock: Copy Failed",
      expect.any(Error),
    );

    // second click succeeds
    await act(async () => {
      fireEvent.click(button);
    });
    expect(navigator.clipboard.writeText).toHaveBeenCalledWith("a");
    expect(getByLabelText("Copied")).toBeTruthy();

    act(() => {
      vi.advanceTimersByTime(2000);
    });

    expect(getByLabelText("Copy code")).toBeTruthy();
  });

  it("respects showLineNumbers, size and maxNumLines props", async () => {
    const { getByTestId, rerender } = render(
      <CodeBlock
        code="a\nb\nc"
        lang="py"
        icon="upload"
        showLineNumbers
        size="large"
        maxNumLines={2}
      />,
    );

    const pre = getByTestId("pre");
    expect(pre.className).toContain("large");

    rerender(
      <CodeBlock
        code="a\nb\nc"
        lang="py"
        icon="upload"
        showLineNumbers
        size="small"
        maxNumLines={2}
      />,
    );

    const newPre = getByTestId("pre");
    expect(newPre.className).toContain("small");
  });
});
