import type { IconProps } from "@wondesign/svg2tsx";
export function HelpOutline({ size = "1em", ...props }: Readonly<IconProps>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 16 16"
      width={size}
      height={size}
    >
      <path
        fill="currentColor"
        d="M8 1.333a6.667 6.667 0 1 1 0 13.333A6.667 6.667 0 0 1 8 1.333m0 1.334a5.333 5.333 0 1 0 0 10.666A5.333 5.333 0 0 0 8 2.667m0 8a.666.666 0 1 1 0 1.332.666.666 0 0 1 0-1.332m0-6.334a2.417 2.417 0 0 1 .899 4.66.5.5 0 0 0-.204.134c-.03.034-.034.076-.033.12l.005.086a.667.667 0 0 1-1.33.078l-.004-.078v-.166c0-.769.62-1.23 1.07-1.411A1.084 1.084 0 1 0 6.917 6.75a.667.667 0 0 1-1.334 0A2.417 2.417 0 0 1 8 4.333"
      />
    </svg>
  );
}
