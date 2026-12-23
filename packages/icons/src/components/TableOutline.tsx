import type { IconProps } from "@wondesign/svg2tsx";
export function TableOutline({ size = "1em", ...props }: Readonly<IconProps>) {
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
        d="M6 2.333v11.334m7.667-7.334H2.333M2 6.267c0-1.494 0-2.24.29-2.811.256-.502.664-.91 1.166-1.165C4.026 2 4.773 2 6.266 2h3.467c1.494 0 2.24 0 2.811.29.502.256.91.664 1.165 1.166.291.57.291 1.317.291 2.81v3.467c0 1.494 0 2.24-.29 2.811-.256.502-.664.91-1.166 1.165-.57.291-1.317.291-2.81.291H6.266c-1.494 0-2.24 0-2.811-.29a2.67 2.67 0 0 1-1.165-1.166C2 11.974 2 11.227 2 9.734z"
      />
    </svg>
  );
}
