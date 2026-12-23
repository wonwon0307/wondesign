import type { IconProps } from "@wondesign/svg2tsx";
export function AlertOutline({ size = "1em", ...props }: Readonly<IconProps>) {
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
        d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1m0 12.833A5.833 5.833 0 1 1 8 2.167a5.833 5.833 0 0 1 0 11.666"
      />
      <path
        fill="currentColor"
        d="M8 9.208a.76.76 0 0 1-.758-.759v-3.5a.758.758 0 1 1 1.516 0v3.5A.76.76 0 0 1 8 9.207M7.97 11.803a.875.875 0 1 0 0-1.75.875.875 0 0 0 0 1.75"
      />
    </svg>
  );
}
