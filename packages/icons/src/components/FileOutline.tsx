import type { IconProps } from "@wondesign/svg2tsx";
export function FileOutline({ size = "1em", ...props }: Readonly<IconProps>) {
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
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.333}
        d="m12.667 6-4-4h-4a1.333 1.333 0 0 0-1.334 1.333v9.334A1.333 1.333 0 0 0 4.667 14h6.666a1.334 1.334 0 0 0 1.334-1.333zm-4-4v2.667A1.333 1.333 0 0 0 10 6h2.667"
      />
    </svg>
  );
}
