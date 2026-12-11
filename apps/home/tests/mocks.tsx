import {
  testPageChildrenData,
  testPageData,
  testSidebarItems,
} from "./testdata";

vi.mock("next/font/google", () => ({
  Google_Sans: () => ({
    className: "google-sans-class",
  }),
  JetBrains_Mono: () => ({
    className: "jetbrains-mono-class",
  }),
  Kalam: () => ({
    className: "--font-kalam",
  }),
  Roboto_Slab: () => ({
    className: "--font-roboto-slab",
  }),
}));
vi.mock("next/headers", () => ({
  headers: vi.fn().mockResolvedValue(new Headers({ "x-nonce": "test-nonce" })),
}));
vi.mock("next/navigation", () => ({
  notFound: vi.fn().mockThrow(new Error("notFound called")),
  redirect: vi.fn(),
  usePathname: vi.fn().mockReturnValue("/test-link"),
  RedirectType: {
    replace: "replace",
  },
}));
vi.mock("@wondocs/core/pages", () => ({
  getPage: vi.fn().mockReturnValue(testPageData.normal),
  getPageChildren: vi.fn().mockReturnValue(testPageChildrenData),
}));
vi.mock("@wondocs/core/sidebar", () => ({
  getSidebar: vi.fn().mockReturnValue(testSidebarItems),
}));

vi.mock("@wondesign/ui/AppIcon", () => ({
  AppIcon: ({ icon }: { icon: string }) => <div>{icon}-icon</div>,
}));
vi.mock("@wondesign/ui/IconButton", () => ({
  IconButton: ({
    children,
    icon,
  }: {
    children?: React.ReactNode;
    icon?: string;
  }) => <div>{children || icon}-icon-button</div>,
}));

Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: vi.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});
