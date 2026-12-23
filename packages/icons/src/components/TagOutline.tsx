import type { IconProps } from "@wondesign/svg2tsx";
export function TagOutline({ size = "1em", ...props }: Readonly<IconProps>) {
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
        strokeWidth={2}
        d="M4.333 5a.667.667 0 1 0 1.334 0 .667.667 0 0 0-1.334 0"
      />
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M2 4v3.448c0 .354.14.693.39.943l5.14 5.14a1.607 1.607 0 0 0 2.273 0l3.728-3.728a1.607 1.607 0 0 0 0-2.272L8.39 2.39C8.14 2.14 7.8 2 7.448 2H4a2 2 0 0 0-2 2"
      />
    </svg>
  );
}
