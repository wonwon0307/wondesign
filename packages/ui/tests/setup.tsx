vi.mock("shiki/bundle/web", () => ({
  bundledLanguages: { typescript: {}, python: {} },
  bundledLanguagesAlias: { ts: {}, py: {} },
  codeToTokens: vi.fn(),
}));

vi.mock("@wondesign/icons", () => ({
  AppIcon: ({ icon }: { icon: string }) => <span>{icon}-icon</span>,
}));
